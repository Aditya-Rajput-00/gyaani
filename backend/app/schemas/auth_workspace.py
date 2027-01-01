from datetime import datetime
import re
from typing import Literal
from uuid import UUID

from pydantic import Field, field_validator, model_validator

from app.schemas.common import DeletionState, OutputLanguage, SchemaBase, StudentSegment, WorkspaceRole

_EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

WorkspaceType = Literal["personal", "shared"]
WorkspaceCategory = Literal["subject", "semester", "course", "exam", "general"]
AccountStatus = Literal["active", "deleting"]


class UserCreate(SchemaBase):
    email: str = Field(..., max_length=320)
    display_name: str = Field(..., min_length=1, max_length=120)
    student_segment: StudentSegment | None = None
    # Explicit unchecked consent defaults (PDR-006 / MEM-005 / MVP-046).
    ai_training_opt_in: bool = False
    leaderboard_opt_in: bool = False

    @field_validator("email")
    @classmethod
    def normalize_and_validate_email(cls, value: str) -> str:
        normalized = value.strip().lower()
        if not _EMAIL_RE.match(normalized):
            raise ValueError("Enter a valid email address.")
        return normalized


class UserRead(SchemaBase):
    user_id: UUID
    email: str
    display_name: str
    student_segment: StudentSegment | None = None
    account_status: AccountStatus = "active"
    age_band: str | None = None
    guardian_consent_status: str | None = None
    ai_training_opt_in: bool = False
    leaderboard_opt_in: bool = False
    created_at: datetime
    updated_at: datetime
    deletion_initiated_at: datetime | None = None


class WorkspaceCreate(SchemaBase):
    title: str = Field(..., min_length=1, max_length=200)
    workspace_type: WorkspaceType = "personal"
    category: WorkspaceCategory = "general"
    description: str | None = None
    default_output_language: OutputLanguage = "en"


class WorkspaceUpdate(SchemaBase):
    title: str | None = Field(default=None, min_length=1, max_length=200)
    category: WorkspaceCategory | None = None
    description: str | None = None
    default_output_language: OutputLanguage | None = None


class WorkspaceRead(SchemaBase):
    workspace_id: UUID
    owner_user_id: UUID | None = None
    workspace_type: WorkspaceType
    category: WorkspaceCategory
    title: str
    description: str | None = None
    default_output_language: OutputLanguage
    deletion_state: DeletionState
    created_at: datetime
    updated_at: datetime
    deleted_at: datetime | None = None


class WorkspaceMemberCreate(SchemaBase):
    user_id: UUID
    role: WorkspaceRole = "viewer"
    can_comment: bool = True
    notifications_muted: bool = False

    @model_validator(mode="after")
    def enforce_owner_comment(self) -> "WorkspaceMemberCreate":
        if self.role == "owner" and not self.can_comment:
            raise ValueError("Workspace owner must have can_comment=True.")
        return self


class WorkspaceMemberRead(SchemaBase):
    workspace_member_id: UUID
    workspace_id: UUID
    user_id: UUID
    role: WorkspaceRole
    can_comment: bool
    notifications_muted: bool
    joined_at: datetime
