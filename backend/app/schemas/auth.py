from typing import Literal

from pydantic import ConfigDict, Field, field_validator

from app.schemas.auth_workspace import UserRead, _EMAIL_RE
from app.schemas.common import SchemaBase, StudentSegment


def _validate_email(value: str) -> str:
    normalized = value.strip().lower()
    if not _EMAIL_RE.match(normalized):
        raise ValueError("Enter a valid email address.")
    return normalized


class CurrentUserProfile(UserRead):
    """Authenticated user profile preserving ai_training_opt_in=False and leaderboard_opt_in=False."""


class AuthRegisterRequest(SchemaBase):
    # Preserve exact password characters (no silent trimming).
    model_config = ConfigDict(from_attributes=True, str_strip_whitespace=False)

    email: str = Field(..., max_length=320)
    # Provisional bounds pending SEC-OQ-03 password policy review.
    password: str = Field(..., min_length=8, max_length=128, repr=False)
    display_name: str = Field(..., min_length=1, max_length=120)
    student_segment: StudentSegment | None = None
    # Explicit unchecked consent defaults (PDR-006 / MEM-005 / MVP-046).
    ai_training_opt_in: bool = False
    leaderboard_opt_in: bool = False

    @field_validator("email")
    @classmethod
    def normalize_and_validate_email(cls, value: str) -> str:
        return _validate_email(value)

    @field_validator("display_name")
    @classmethod
    def strip_and_require_display_name(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Display name must not be blank.")
        return cleaned

    @field_validator("password")
    @classmethod
    def reject_whitespace_only_password(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Password must not be blank.")
        return value


class AuthLoginRequest(SchemaBase):
    # Preserve exact password characters (no silent trimming).
    model_config = ConfigDict(from_attributes=True, str_strip_whitespace=False)

    email: str = Field(..., max_length=320)
    password: str = Field(..., min_length=1, max_length=128, repr=False)

    @field_validator("email")
    @classmethod
    def normalize_and_validate_email(cls, value: str) -> str:
        return _validate_email(value)


class AuthSessionResponse(SchemaBase):
    """Session payload for in-memory access token; refresh token stays in HttpOnly cookie."""

    access_token: str = Field(..., min_length=1, repr=False)
    token_type: Literal["Bearer"] = "Bearer"
    expires_in: int = Field(..., gt=0)
    user: CurrentUserProfile
