import asyncio
from datetime import datetime, timezone
import json
import sys
from pathlib import Path
from uuid import uuid4

import pytest
from pydantic import ValidationError

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

import app.schemas as schemas
from app.core.security import (
    REFRESH_COOKIE_NAME,
    SessionTokens,
    TokenClaims,
    extract_bearer_token,
    extract_csrf_token,
    extract_refresh_cookie,
    extract_session_headers,
    hash_password,
    verify_password,
)
from app.db.session import get_db
from app.main import app


def _asgi_request(
    method: str,
    path: str,
    *,
    json_body: dict | None = None,
    headers: dict[str, str] | None = None,
) -> tuple[int, dict[bytes, bytes], dict]:
    body_bytes = b""
    req_headers = {k.lower(): v for k, v in (headers or {}).items()}
    if json_body is not None:
        body_bytes = json.dumps(json_body).encode("utf-8")
        req_headers.setdefault("content-type", "application/json")
    raw_headers = [(k.encode("latin-1"), v.encode("latin-1")) for k, v in req_headers.items()]

    async def _run() -> tuple[int, dict[bytes, bytes], dict]:
        scope = {
            "type": "http",
            "asgi": {"version": "3.0"},
            "http_version": "1.1",
            "method": method,
            "scheme": "http",
            "path": path,
            "raw_path": path.encode("ascii"),
            "query_string": b"",
            "headers": raw_headers,
            "client": ("127.0.0.1", 12345),
            "server": ("127.0.0.1", 8000),
        }
        messages = []

        async def receive():
            return {"type": "http.request", "body": body_bytes, "more_body": False}

        async def send(message):
            messages.append(message)

        await app(scope, receive, send)
        start = next(m for m in messages if m["type"] == "http.response.start")
        body = b"".join(m.get("body", b"") for m in messages if m["type"] == "http.response.body")
        return start["status"], dict(start.get("headers", [])), json.loads(body.decode("utf-8"))

    return asyncio.run(_run())


@pytest.fixture
def override_db():
    def _fake_db():
        yield None

    app.dependency_overrides[get_db] = _fake_db
    try:
        yield
    finally:
        app.dependency_overrides.clear()


def test_password_hash_and_verify_round_trip():
    first = hash_password("  Passw0rd!  ")
    second = hash_password("  Passw0rd!  ")
    assert first != second
    assert first.startswith("scrypt$")
    assert verify_password("  Passw0rd!  ", first) is True
    assert verify_password("Passw0rd!", first) is False
    assert verify_password("wrong", first) is False
    assert verify_password("", first) is False
    with pytest.raises(ValueError):
        hash_password("")


@pytest.mark.parametrize(
    "bad_hash",
    [
        "",
        "not-a-hash",
        "bcrypt$12$salt$digest",
        "scrypt$16384$8$1$short",
        f"scrypt$notint$8$1${'aa' * 16}${'bb' * 32}",
        f"scrypt$16384$8$1${'AA' * 16}${'bb' * 32}",  # non-canonical hex
        f"scrypt$10000$8$1${'aa' * 16}${'bb' * 32}",  # non-power-of-two N
        f"scrypt$32768$16$1${'aa' * 16}${'bb' * 32}",  # exceeds maxmem bound
        f"scrypt$16384$8$1${'aa' * 8}${'bb' * 32}",  # short salt
        f"scrypt$16384$8$1${'aa' * 16}${'bb' * 8}",  # short digest
    ],
)
def test_verify_password_rejects_malformed_hashes(bad_hash):
    assert verify_password("Passw0rd!", bad_hash) is False


@pytest.mark.parametrize(
    ("header", "expected"),
    [
        ("Bearer abc.123", "abc.123"),
        ("bearer  xyz", "xyz"),
        ("Basic abc", None),
        ("Bearer a b", None),
        ("Bearer\nabc", None),
        ("Bearer", None),
        ("Bearer   ", None),
        ("", None),
        (None, None),
    ],
)
def test_extract_bearer_token(header, expected):
    assert extract_bearer_token(header) == expected


def test_extract_csrf_cookie_and_session_headers():
    assert extract_csrf_token({"x-csrf-token": " csrf-1 "}) == "csrf-1"
    assert extract_csrf_token({"X-CSRF-Token": "   "}) is None
    assert extract_csrf_token({}) is None

    assert extract_refresh_cookie({REFRESH_COOKIE_NAME: " rt-1 "}) == "rt-1"
    assert extract_refresh_cookie({REFRESH_COOKIE_NAME: "  "}) is None
    assert extract_refresh_cookie({}) is None

    ctx = extract_session_headers(
        {"Authorization": "Bearer access-1", "x-csrf-token": " csrf-1 "},
        {REFRESH_COOKIE_NAME: " rt-1 "},
    )
    assert ctx.bearer_token == "access-1"
    assert ctx.csrf_token == "csrf-1"
    assert ctx.refresh_token == "rt-1"

    no_cookies = extract_session_headers({"authorization": "Bearer access-2"})
    assert no_cookies.bearer_token == "access-2"
    assert no_cookies.csrf_token is None
    assert no_cookies.refresh_token is None


def test_token_dataclasses_and_masked_repr():
    now = datetime.now(timezone.utc)
    tokens = SessionTokens("secret-access-tok", "secret-refresh-tok", uuid4(), 900)
    rendered = repr(tokens)
    assert "secret-access-tok" not in rendered
    assert "secret-refresh-tok" not in rendered
    assert "***" in rendered

    claims = TokenClaims(
        sub=uuid4(),
        session_id=uuid4(),
        token_family_id=uuid4(),
        issued_at=now,
        expires_at=now,
    )
    assert claims.token_type == "access"
    assert claims.issuer is None
    assert claims.audience is None


def test_auth_schemas_validation_and_consent_defaults():
    reg = schemas.AuthRegisterRequest(
        email="  Student@Example.COM ",
        password="  ab123456  ",
        display_name="  Asha  ",
    )
    assert reg.email == "student@example.com"
    assert reg.password == "  ab123456  "
    assert reg.display_name == "Asha"
    assert reg.ai_training_opt_in is False
    assert reg.leaderboard_opt_in is False
    assert "ab123456" not in repr(reg)

    for bad_kwargs in [
        {"email": "bad-email", "password": "password123", "display_name": "Asha"},
        {"email": "a@b.in", "password": "short", "display_name": "Asha"},
        {"email": "a@b.in", "password": "        ", "display_name": "Asha"},
        {"email": "a@b.in", "password": "password123", "display_name": "   "},
    ]:
        with pytest.raises(ValidationError):
            schemas.AuthRegisterRequest(**bad_kwargs)

    login = schemas.AuthLoginRequest(email="  User@Test.IN ", password=" x ")
    assert login.email == "user@test.in"
    assert login.password == " x "
    assert " x " not in repr(login)

    with pytest.raises(ValidationError):
        schemas.AuthLoginRequest(email="a@b.in", password="")

    now = datetime.now(timezone.utc)
    profile = schemas.CurrentUserProfile(
        user_id=uuid4(),
        email="student@example.com",
        display_name="Asha",
        created_at=now,
        updated_at=now,
    )
    assert profile.ai_training_opt_in is False
    assert profile.leaderboard_opt_in is False

    session = schemas.AuthSessionResponse(
        access_token="access-secret-999",
        expires_in=900,
        user=profile,
    )
    assert session.token_type == "Bearer"
    assert "access-secret-999" not in repr(session)
    assert "refresh_token" not in schemas.AuthSessionResponse.model_fields

    with pytest.raises(ValidationError):
        schemas.AuthSessionResponse(access_token="tok", expires_in=0, user=profile)


@pytest.mark.parametrize(
    ("method", "path", "body"),
    [
        (
            "POST",
            "/api/v1/auth/register",
            {
                "email": "student@example.com",
                "password": "  secret123  ",
                "display_name": "Asha",
            },
        ),
        (
            "POST",
            "/api/v1/auth/login",
            {"email": "student@example.com", "password": "x"},
        ),
        ("POST", "/api/v1/auth/refresh", None),
        ("POST", "/api/v1/auth/logout", None),
        ("POST", "/api/v1/auth/logout-all", None),
        ("GET", "/api/v1/auth/me", None),
    ],
)
def test_auth_stubs_return_501_with_request_id(override_db, method, path, body):
    rid = f"req-auth-{method.lower()}-{path.rsplit('/', 1)[-1]}"
    status, headers, payload = _asgi_request(
        method,
        path,
        json_body=body,
        headers={
            "X-Request-ID": rid,
            "Authorization": "Bearer stub-tok",
            "X-CSRF-Token": "stub-csrf",
            "Cookie": f"{REFRESH_COOKIE_NAME}=stub-rt",
        },
    )
    assert status == 501
    assert payload["ok"] is False
    assert payload["error"]["code"] == "NOT_IMPLEMENTED"
    assert payload["error"]["request_id"] == rid
    assert headers[b"x-request-id"] == rid.encode("latin-1")


def test_auth_stub_generates_request_id_when_missing(override_db):
    status, headers, payload = _asgi_request("GET", "/api/v1/auth/me")
    assert status == 501
    generated = payload["error"]["request_id"]
    assert generated
    assert headers[b"x-request-id"].decode("latin-1") == generated
