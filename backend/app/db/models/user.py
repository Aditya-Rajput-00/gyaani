from datetime import datetime, timezone
from uuid import UUID, uuid4

from sqlalchemy import Boolean, CheckConstraint, DateTime, String, Uuid
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


class User(Base):
    """Student account prepared for physical deletion (no permanent tombstone row)."""

    __tablename__ = "users"
    __table_args__ = (
        CheckConstraint(
            "account_status IN ('active', 'deleting')",
            name="ck_users_account_status",
        ),
        CheckConstraint(
            "(account_status = 'active' AND deletion_initiated_at IS NULL) OR "
            "(account_status = 'deleting' AND deletion_initiated_at IS NOT NULL)",
            name="ck_users_deletion_state",
        ),
        CheckConstraint(
            "student_segment IS NULL OR student_segment IN ('school', 'college', 'competitive_exam')",
            name="ck_users_student_segment",
        ),
    )

    user_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
    email: Mapped[str] = mapped_column(String(320), nullable=False, unique=True, index=True)
    display_name: Mapped[str] = mapped_column(String(120), nullable=False)
    student_segment: Mapped[str | None] = mapped_column(String(32), nullable=True)
    account_status: Mapped[str] = mapped_column(String(16), nullable=False, default="active")
    # Reserved hooks pending TU-OQ-06 legal/policy review.
    age_band: Mapped[str | None] = mapped_column(String(24), nullable=True)
    guardian_consent_status: Mapped[str | None] = mapped_column(String(24), nullable=True)
    # Explicit unchecked consent defaults (PDR-006 / MEM-005 / MVP-046).
    ai_training_opt_in: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    leaderboard_opt_in: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow, onupdate=_utcnow
    )
    deletion_initiated_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
