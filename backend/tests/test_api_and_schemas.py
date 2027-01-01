import asyncio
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
from app.db.session import get_db
from app.main import app


def _asgi_request(
    method: str,
    path: str,
    *,
    json_body: dict | None = None,
    headers: dict[str, str] | None = None,
) -> tuple[int, dict[bytes, bytes], bytes]:
    body_bytes = b""
    req_headers = {k.lower(): v for k, v in (headers or {}).items()}
    if json_body is not None:
        body_bytes = json.dumps(json_body).encode("utf-8")
        req_headers.setdefault("content-type", "application/json")
    raw_headers = [(k.encode("latin-1"), v.encode("latin-1")) for k, v in req_headers.items()]

    async def _run() -> tuple[int, dict[bytes, bytes], bytes]:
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
        return start["status"], dict(start.get("headers", [])), body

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


def test_health_ok():
    status, _, body = _asgi_request("GET", "/health")
    assert status == 200
    assert json.loads(body.decode("utf-8")) == {"status": "ok"}


def test_openapi_paths_count():
    paths = app.openapi()["paths"]
    v1_paths = [p for p in paths if p.startswith("/api/v1")]
    assert "/health" in paths
    assert len(v1_paths) == 18
    assert len(paths) == 19


def test_stub_returns_501_with_request_id(override_db):
    status, headers, body = _asgi_request(
        "GET",
        "/api/v1/workspaces",
        headers={"X-Request-ID": "req-smoke-501"},
    )
    payload = json.loads(body.decode("utf-8"))
    assert status == 501
    assert payload["ok"] is False
    assert payload["error"]["code"] == "NOT_IMPLEMENTED"
    assert payload["error"]["request_id"] == "req-smoke-501"
    assert headers[b"x-request-id"] == b"req-smoke-501"


def test_quiz_question_path_body_id_guard(override_db):
    path_quiz_id = uuid4()
    other_quiz_id = uuid4()
    base_body = {
        "workspace_id": str(uuid4()),
        "question_type": "mcq",
        "prompt_text": "Unit of charge?",
        "options_json": ["Coulomb", "Joule"],
        "correct_answer": "Coulomb",
        "explanation": "SI unit of electric charge.",
    }

    status, headers, body = _asgi_request(
        "POST",
        f"/api/v1/quizzes/{path_quiz_id}/questions",
        json_body={**base_body, "quiz_id": str(other_quiz_id)},
        headers={"X-Request-ID": "req-quiz-mismatch"},
    )
    payload = json.loads(body.decode("utf-8"))
    assert status == 400
    assert payload["ok"] is False
    assert payload["error"]["code"] == "PATH_BODY_ID_MISMATCH"
    assert payload["error"]["request_id"] == "req-quiz-mismatch"
    assert headers[b"x-request-id"] == b"req-quiz-mismatch"

    ok_status, _, _ = _asgi_request(
        "POST",
        f"/api/v1/quizzes/{path_quiz_id}/questions",
        json_body={**base_body, "quiz_id": str(path_quiz_id)},
    )
    assert ok_status == 501

    none_status, _, _ = _asgi_request(
        "POST",
        f"/api/v1/quizzes/{path_quiz_id}/questions",
        json_body=base_body,
    )
    assert none_status == 501


def test_attempt_response_path_body_id_guard(override_db):
    path_attempt_id = uuid4()
    base_body = {
        "snapshot_prompt_text": "Prompt?",
        "snapshot_correct_answer": "Answer",
        "snapshot_provenance": "ai_generated",
    }

    status, headers, body = _asgi_request(
        "POST",
        f"/api/v1/quizzes/attempts/{path_attempt_id}/responses",
        json_body={**base_body, "attempt_id": str(uuid4())},
        headers={"X-Request-ID": "req-attempt-mismatch"},
    )
    payload = json.loads(body.decode("utf-8"))
    assert status == 400
    assert payload["error"]["code"] == "PATH_BODY_ID_MISMATCH"
    assert headers[b"x-request-id"] == b"req-attempt-mismatch"

    ok_status, _, _ = _asgi_request(
        "POST",
        f"/api/v1/quizzes/attempts/{path_attempt_id}/responses",
        json_body={**base_body, "attempt_id": str(path_attempt_id)},
    )
    assert ok_status == 501


def test_flashcard_path_body_id_guard(override_db):
    path_deck_id = uuid4()
    base_body = {
        "workspace_id": str(uuid4()),
        "front_text": "F = ?",
        "back_text": "ma",
    }

    status, headers, body = _asgi_request(
        "POST",
        f"/api/v1/study/decks/{path_deck_id}/cards",
        json_body={**base_body, "deck_id": str(uuid4())},
        headers={"X-Request-ID": "req-deck-mismatch"},
    )
    payload = json.loads(body.decode("utf-8"))
    assert status == 400
    assert payload["error"]["code"] == "PATH_BODY_ID_MISMATCH"
    assert headers[b"x-request-id"] == b"req-deck-mismatch"

    ok_status, _, _ = _asgi_request(
        "POST",
        f"/api/v1/study/decks/{path_deck_id}/cards",
        json_body={**base_body, "deck_id": str(path_deck_id)},
    )
    assert ok_status == 501


def test_question_options_and_provenance_validation():
    wid = uuid4()
    q_mcq = schemas.QuestionCreate(
        workspace_id=wid,
        question_type="mcq",
        options_json={"A": "1", "B": "2"},
        prompt_text="Pick one",
        correct_answer="A",
        explanation="Because.",
    )
    assert q_mcq.question_type == "mcq"

    with pytest.raises(ValidationError):
        schemas.QuestionCreate(
            workspace_id=wid,
            question_type="mcq",
            options_json=["Only one"],
            prompt_text="Bad MCQ",
            correct_answer="Only one",
            explanation="Needs >= 2 options.",
        )

    with pytest.raises(ValidationError):
        schemas.QuestionCreate(
            workspace_id=wid,
            question_type="mcq",
            options_json=None,
            prompt_text="Missing options",
            correct_answer="A",
            explanation="Needs >= 2 options.",
        )

    tf_ok = schemas.QuestionCreate(
        workspace_id=wid,
        question_type="true_false",
        options_json=["True", "False"],
        prompt_text="Is sky blue?",
        correct_answer="True",
        explanation="Rayleigh scattering.",
    )
    assert tf_ok.question_type == "true_false"

    with pytest.raises(ValidationError):
        schemas.QuestionCreate(
            workspace_id=wid,
            question_type="true_false",
            options_json=["True", "False", "Maybe"],
            prompt_text="Bad T/F",
            correct_answer="True",
            explanation="Only 2 options allowed.",
        )

    sa_ok = schemas.QuestionCreate(
        workspace_id=wid,
        question_type="short_answer",
        options_json=None,
        prompt_text="Define force.",
        correct_answer="Mass times acceleration.",
        explanation="Newton's second law.",
    )
    assert sa_ok.options_json is None

    with pytest.raises(ValidationError):
        schemas.QuestionCreate(
            workspace_id=wid,
            question_type="short_answer",
            options_json=["A", "B"],
            prompt_text="Bad SA",
            correct_answer="A",
            explanation="Must omit options_json.",
        )

    with pytest.raises(ValidationError):
        schemas.QuestionCreate(
            workspace_id=wid,
            question_type="short_answer",
            provenance="ai_generated",
            is_official_pyq_verified=True,
            prompt_text="Bad PYQ claim",
            correct_answer="A",
            explanation="Blocked.",
        )


def test_youtube_url_validation():
    wid = uuid4()
    yt_ok = schemas.MaterialSourceAssetCreate(
        workspace_id=wid,
        asset_kind="youtube_video",
        title="Lecture 1",
        youtube_url="https://youtu.be/dQw4w9WgXcQ",
    )
    assert yt_ok.youtube_url == "https://youtu.be/dQw4w9WgXcQ"

    yt_www = schemas.MaterialSourceAssetCreate(
        workspace_id=wid,
        asset_kind="youtube_video",
        title="Lecture 2",
        youtube_url="https://www.youtube.com/watch?v=abc123",
    )
    assert yt_www.asset_kind == "youtube_video"

    with pytest.raises(ValidationError):
        schemas.MaterialSourceAssetCreate(
            workspace_id=wid,
            asset_kind="youtube_video",
            title="Missing URL",
        )

    with pytest.raises(ValidationError):
        schemas.MaterialSourceAssetCreate(
            workspace_id=wid,
            asset_kind="youtube_video",
            title="Wrong host",
            youtube_url="https://evil.example/watch?v=123",
        )

    with pytest.raises(ValidationError):
        schemas.MaterialSourceAssetCreate(
            workspace_id=wid,
            asset_kind="youtube_video",
            title="Bad scheme",
            youtube_url="javascript:alert(1)",
        )

    with pytest.raises(ValidationError):
        schemas.MaterialSourceAssetCreate(
            workspace_id=wid,
            asset_kind="pdf",
            title="PDF with YT URL",
            youtube_url="https://www.youtube.com/watch?v=abc123",
        )


def test_new_update_and_delete_schemas_and_exports():
    assert len(schemas.__all__) == 44
    ws_upd = schemas.WorkspaceUpdate(title="Updated Title")
    mat_upd = schemas.MaterialUpdate(output_language="hi")
    quiz_upd = schemas.QuizUpdate(difficulty="hard")
    deck_upd = schemas.FlashcardDeckUpdate(title="New Deck Name")
    card_upd = schemas.FlashcardUpdate(front_text="E = ?", change_summary="Typo fix")
    deleted = schemas.DeleteResponse(resource_id=uuid4(), deletion_state="pending_purge")
    assert ws_upd.title == "Updated Title"
    assert mat_upd.output_language == "hi"
    assert quiz_upd.difficulty == "hard"
    assert deck_upd.title == "New Deck Name"
    assert card_upd.front_text == "E = ?"
    assert deleted.deleted is True
