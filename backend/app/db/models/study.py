from datetime import datetime, timezone
from typing import Any
from uuid import UUID, uuid4

from sqlalchemy import (
    JSON,
    CheckConstraint,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
    Text,
    UniqueConstraint,
    Uuid,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


class FlashcardDeck(Base):
    """Workspace flashcard deck; shared creator attribution survives deletion as 'Deleted User'."""

    __tablename__ = "flashcard_decks"
    __table_args__ = (
        CheckConstraint(
            "output_language IN ('en', 'hi')",
            name="ck_flashcard_decks_language",
        ),
        CheckConstraint(
            "origin IN ('manual', 'ai_recommended', 'ai_generated')",
            name="ck_flashcard_decks_origin",
        ),
        CheckConstraint(
            "deletion_state IN ('active', 'pending_purge', 'purged')",
            name="ck_flashcard_decks_deletion_state",
        ),
    )

    deck_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
    workspace_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("workspaces.workspace_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    created_by_user_id: Mapped[UUID | None] = mapped_column(
        Uuid,
        ForeignKey("users.user_id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )
    title: Mapped[str] = mapped_column(String(240), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    output_language: Mapped[str] = mapped_column(String(8), nullable=False, default="en")
    origin: Mapped[str] = mapped_column(String(24), nullable=False, default="manual")
    deletion_state: Mapped[str] = mapped_column(String(24), nullable=False, default="active")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow, onupdate=_utcnow
    )
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class Flashcard(Base):
    """Stable flashcard entity preserving flashcard_id and revision-schedule continuity on edit."""

    __tablename__ = "flashcards"
    __table_args__ = (
        CheckConstraint(
            "provenance IN ('verified_pyq', 'ai_generated', 'student_created')",
            name="ck_flashcards_provenance",
        ),
        CheckConstraint(
            "origin IN ('manual', 'ai_recommended')",
            name="ck_flashcards_origin",
        ),
        CheckConstraint(
            "current_version >= 1",
            name="ck_flashcards_version",
        ),
    )

    flashcard_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
    deck_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("flashcard_decks.deck_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    workspace_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("workspaces.workspace_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    created_by_user_id: Mapped[UUID | None] = mapped_column(
        Uuid,
        ForeignKey("users.user_id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )
    source_chunk_id: Mapped[str | None] = mapped_column(
        String(64),
        ForeignKey("source_references.chunk_id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )
    front_text: Mapped[str] = mapped_column(Text, nullable=False)
    back_text: Mapped[str] = mapped_column(Text, nullable=False)
    provenance: Mapped[str] = mapped_column(String(24), nullable=False, default="student_created")
    origin: Mapped[str] = mapped_column(String(24), nullable=False, default="manual")
    why_recommended: Mapped[str | None] = mapped_column(Text, nullable=True)
    current_version: Mapped[int] = mapped_column(Integer, nullable=False, default=1)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow, onupdate=_utcnow
    )


class FlashcardRevision(Base):
    """Lightweight per-card edit history preserving stable flashcard_id and schedule continuity."""

    __tablename__ = "flashcard_revisions"
    __table_args__ = (
        UniqueConstraint(
            "flashcard_id",
            "version_number",
            name="uq_flashcard_revisions_card_version",
        ),
        CheckConstraint(
            "version_number >= 1",
            name="ck_flashcard_revisions_version",
        ),
    )

    revision_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
    flashcard_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("flashcards.flashcard_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    edited_by_user_id: Mapped[UUID | None] = mapped_column(
        Uuid,
        ForeignKey("users.user_id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )
    version_number: Mapped[int] = mapped_column(Integer, nullable=False)
    front_text: Mapped[str] = mapped_column(Text, nullable=False)
    back_text: Mapped[str] = mapped_column(Text, nullable=False)
    change_summary: Mapped[str | None] = mapped_column(String(200), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )


class RevisionSchedule(Base):
    """Strictly user-private spaced-repetition schedule (exact SR policy remains open in OQ-08)."""

    __tablename__ = "revision_schedules"
    __table_args__ = (
        UniqueConstraint(
            "user_id",
            "flashcard_id",
            name="uq_revision_schedules_user_card",
        ),
        CheckConstraint(
            "ease_factor >= 1.0",
            name="ck_revision_schedules_ease",
        ),
        CheckConstraint(
            "interval_days >= 0",
            name="ck_revision_schedules_interval",
        ),
        CheckConstraint(
            "repetitions >= 0",
            name="ck_revision_schedules_repetitions",
        ),
        CheckConstraint(
            "last_rating IS NULL OR last_rating IN ('again', 'hard', 'good', 'easy')",
            name="ck_revision_schedules_rating",
        ),
    )

    schedule_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
    user_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("users.user_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    flashcard_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("flashcards.flashcard_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    workspace_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("workspaces.workspace_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    scheduler_algorithm: Mapped[str] = mapped_column(
        String(32), nullable=False, default="sm2_baseline"
    )
    ease_factor: Mapped[float] = mapped_column(Float, nullable=False, default=2.5)
    interval_days: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    repetitions: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    last_rating: Mapped[str | None] = mapped_column(String(16), nullable=True)
    due_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow, index=True
    )
    last_reviewed_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow, onupdate=_utcnow
    )


class LearningEvent(Base):
    """Strictly user-private study/offline-sync activity event log."""

    __tablename__ = "learning_events"
    __table_args__ = (
        UniqueConstraint(
            "user_id",
            "client_event_id",
            name="uq_learning_events_user_client_id",
        ),
    )

    event_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
    user_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("users.user_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    workspace_id: Mapped[UUID | None] = mapped_column(
        Uuid,
        ForeignKey("workspaces.workspace_id", ondelete="CASCADE"),
        nullable=True,
        index=True,
    )
    event_type: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    # Optional client-generated idempotency key for safe offline reconnect sync.
    client_event_id: Mapped[str | None] = mapped_column(String(128), nullable=True)
    payload_json: Mapped[dict[str, Any] | None] = mapped_column(JSON, nullable=True)
    occurred_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
    recorded_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
