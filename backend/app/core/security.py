from collections.abc import Mapping
from dataclasses import dataclass
from datetime import datetime
import hashlib
import hmac
import secrets
from typing import Literal
from uuid import UUID

REFRESH_COOKIE_NAME = "gyaani_refresh_token"
CSRF_HEADER_NAME = "X-CSRF-Token"

_SCRYPT_PREFIX = "scrypt"
_SCRYPT_N = 2**14
_SCRYPT_R = 8
_SCRYPT_P = 1
_SCRYPT_SALT_BYTES = 16
_SCRYPT_DKLEN = 32
_SCRYPT_MAXMEM = 32 * 1024 * 1024


@dataclass(frozen=True)
class TokenClaims:
    """Vendor-neutral token claims contract (OQ-02 remains open)."""

    sub: UUID
    session_id: UUID
    token_family_id: UUID
    issued_at: datetime
    expires_at: datetime
    token_type: Literal["access", "refresh"] = "access"
    issuer: str | None = None
    audience: str | None = None


@dataclass(frozen=True)
class SessionTokens:
    """Server-side issued token pair; refresh tokens belong in HttpOnly cookies."""

    access_token: str
    refresh_token: str
    token_family_id: UUID
    expires_in: int
    token_type: Literal["Bearer"] = "Bearer"

    def __repr__(self) -> str:
        return (
            f"SessionTokens(token_type={self.token_type!r}, "
            f"token_family_id={self.token_family_id!r}, "
            f"expires_in={self.expires_in!r}, access_token='***', refresh_token='***')"
        )


@dataclass(frozen=True)
class SessionHeaderContext:
    """Extracted request auth credentials for service/middleware consumption."""

    bearer_token: str | None = None
    csrf_token: str | None = None
    refresh_token: str | None = None


def hash_password(password: str) -> str:
    """Hash a password with stdlib scrypt and a random 128-bit salt."""
    # shortcut: stdlib hashlib.scrypt until OQ-02 locks argon2-cffi vs. managed auth provider.
    if not password:
        raise ValueError("Password must not be empty.")
    salt = secrets.token_bytes(_SCRYPT_SALT_BYTES)
    digest = hashlib.scrypt(
        password.encode("utf-8"),
        salt=salt,
        n=_SCRYPT_N,
        r=_SCRYPT_R,
        p=_SCRYPT_P,
        maxmem=_SCRYPT_MAXMEM,
        dklen=_SCRYPT_DKLEN,
    )
    return f"{_SCRYPT_PREFIX}${_SCRYPT_N}${_SCRYPT_R}${_SCRYPT_P}${salt.hex()}${digest.hex()}"


def verify_password(password: str, stored_hash: str) -> bool:
    """Verify a password against a stored scrypt hash in constant time."""
    if not password or not stored_hash:
        return False
    parts = stored_hash.split("$")
    if len(parts) != 6 or parts[0] != _SCRYPT_PREFIX:
        return False
    try:
        n, r, p = int(parts[1]), int(parts[2]), int(parts[3])
        salt_hex, digest_hex = parts[4], parts[5]
        salt = bytes.fromhex(salt_hex)
        expected = bytes.fromhex(digest_hex)
    except ValueError:
        return False
    if salt_hex != salt.hex() or digest_hex != expected.hex():
        return False
    if n < 2 or (n & (n - 1)) != 0 or n > 2**20 or not (1 <= r <= 16) or not (1 <= p <= 4):
        return False
    if not (16 <= len(salt) <= 64) or not (16 <= len(expected) <= 64):
        return False
    # Bound memory to prevent crafted hash strings from triggering OOM.
    if (128 * n * r + 128 * r * p) >= _SCRYPT_MAXMEM:
        return False
    try:
        derived = hashlib.scrypt(
            password.encode("utf-8"),
            salt=salt,
            n=n,
            r=r,
            p=p,
            maxmem=_SCRYPT_MAXMEM,
            dklen=len(expected),
        )
    except ValueError:
        return False
    return hmac.compare_digest(derived, expected)


def _get_header_ci(headers: Mapping[str, str], name: str) -> str | None:
    target = name.lower()
    raw = next((value for key, value in headers.items() if key.lower() == target), None)
    return raw.strip() or None if raw else None


def extract_bearer_token(authorization: str | None) -> str | None:
    """Return the token from a well-formed Bearer Authorization header, else None."""
    if not authorization:
        return None
    scheme, sep, raw_token = authorization.strip().partition(" ")
    token = raw_token.strip()
    if not sep or scheme.lower() != "bearer" or not token or any(ch.isspace() for ch in token):
        return None
    return token


def extract_csrf_token(
    headers: Mapping[str, str],
    header_name: str = CSRF_HEADER_NAME,
) -> str | None:
    """Return the X-CSRF-Token header value (case-insensitive), else None."""
    return _get_header_ci(headers, header_name)


def extract_refresh_cookie(
    cookies: Mapping[str, str],
    cookie_name: str = REFRESH_COOKIE_NAME,
) -> str | None:
    """Return the refresh cookie value if present and non-blank, else None."""
    raw = cookies.get(cookie_name)
    return raw.strip() or None if raw else None


def extract_session_headers(
    headers: Mapping[str, str],
    cookies: Mapping[str, str] | None = None,
) -> SessionHeaderContext:
    """Extract Bearer token, CSRF token, and refresh cookie from request mappings."""
    return SessionHeaderContext(
        bearer_token=extract_bearer_token(_get_header_ci(headers, "Authorization")),
        csrf_token=extract_csrf_token(headers),
        refresh_token=extract_refresh_cookie(cookies) if cookies is not None else None,
    )
