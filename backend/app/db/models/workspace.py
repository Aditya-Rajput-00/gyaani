from datetime import datetime, timezone
from uuid import UUID, uuid4

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    DateTime,
    ForeignKey,
    String,
    Text,
    UniqueConstraint,
    Uuid,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


class Workspace(Base):
    __tablename__ = "workspaces"
    __table_args__ = (
        CheckConstraint(
            "workspace_type IN ('personal', 'shared')",
            name="ck_workspaces_type",
        ),
        CheckConstraint(
            "category IN ('subject', 'semester', 'course', 'exam', 'general')",
            name="ck_workspaces_category",
        ),
        CheckConstraint(
            "default_output_language IN ('en', 'hi')",
            name="ck_workspaces_language",
        ),
        CheckConstraint(
            "deletion_state IN ('active', 'pending_purge', 'purged')",
            name="ck_workspaces_deletion_state",
        ),
    )

    workspace_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
    owner_user_id: Mapped[UUID | None] = mapped_column(
        Uuid,
        ForeignKey("users.user_id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )
    workspace_type: Mapped[str] = mapped_column(String(16), nullable=False, default="personal")
    category: Mapped[str] = mapped_column(String(24), nullable=False, default="general")
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    default_output_language: Mapped[str] = mapped_column(String(8), nullable=False, default="en")
    deletion_state: Mapped[str] = mapped_column(String(24), nullable=False, default="active")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow, onupdate=_utcnow
    )
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class WorkspaceMember(Base):
    __tablename__ = "workspace_members"
    __table_args__ = (
        UniqueConstraint("workspace_id", "user_id", name="uq_workspace_members_ws_user"),
        CheckConstraint(
            "role IN ('owner', 'editor', 'viewer')",
            name="ck_workspace_members_role",
        ),
        CheckConstraint(
            "role != 'owner' OR can_comment = true",
            name="ck_workspace_members_owner_comment",
        ),
    )

    workspace_member_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
    workspace_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("workspaces.workspace_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    user_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("users.user_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    role: Mapped[str] = mapped_column(String(16), nullable=False, default="viewer")
    can_comment: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    notifications_muted: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    joined_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
