from datetime import datetime, timezone
from typing import Any
from uuid import UUID, uuid4

from sqlalchemy import (
    JSON,
    Boolean,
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


class Quiz(Base):
    """Quiz definition inside a workspace; creator attribution survives deletion as 'Deleted User'."""

    __tablename__ = "quizzes"
    __table_args__ = (
        CheckConstraint(
            "quiz_mode IN ('practice', 'exam_simulation', 'weak_topic')",
            name="ck_quizzes_mode",
        ),
        CheckConstraint(
            "output_language IN ('en', 'hi')",
            name="ck_quizzes_language",
        ),
        CheckConstraint(
            "difficulty IN ('easy', 'medium', 'hard', 'mixed')",
            name="ck_quizzes_difficulty",
        ),
        CheckConstraint(
            "time_limit_seconds IS NULL OR time_limit_seconds >= 0",
            name="ck_quizzes_time_limit",
        ),
        CheckConstraint(
            "deletion_state IN ('active', 'pending_purge', 'purged')",
            name="ck_quizzes_deletion_state",
        ),
    )

    quiz_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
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
    quiz_mode: Mapped[str] = mapped_column(String(24), nullable=False, default="practice")
    output_language: Mapped[str] = mapped_column(String(8), nullable=False, default="en")
    difficulty: Mapped[str] = mapped_column(String(16), nullable=False, default="mixed")
    time_limit_seconds: Mapped[int | None] = mapped_column(Integer, nullable=True)
    deletion_state: Mapped[str] = mapped_column(String(24), nullable=False, default="active")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow, onupdate=_utcnow
    )
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class Question(Base):
    """Question bank item enforcing strict provenance separation (MVP-052)."""

    __tablename__ = "questions"
    __table_args__ = (
        CheckConstraint(
            "question_type IN ('mcq', 'true_false', 'short_answer')",
            name="ck_questions_type",
        ),
        CheckConstraint(
            "difficulty IN ('easy', 'medium', 'hard')",
            name="ck_questions_difficulty",
        ),
        CheckConstraint(
            "provenance IN ('verified_pyq', 'ai_generated', 'student_created')",
            name="ck_questions_provenance",
        ),
        # Block AI-generated or unverified student questions from claiming official PYQ status.
        CheckConstraint(
            "(provenance = 'verified_pyq' AND is_official_pyq_verified = true) OR "
            "(provenance != 'verified_pyq' AND is_official_pyq_verified = false)",
            name="ck_questions_pyq_verification",
        ),
    )

    question_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
    workspace_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("workspaces.workspace_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    quiz_id: Mapped[UUID | None] = mapped_column(
        Uuid,
        ForeignKey("quizzes.quiz_id", ondelete="SET NULL"),
        nullable=True,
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
    question_type: Mapped[str] = mapped_column(String(24), nullable=False, default="mcq")
    difficulty: Mapped[str] = mapped_column(String(16), nullable=False, default="medium")
    provenance: Mapped[str] = mapped_column(String(24), nullable=False, default="ai_generated")
    is_official_pyq_verified: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    source_label: Mapped[str | None] = mapped_column(String(160), nullable=True)
    prompt_text: Mapped[str] = mapped_column(Text, nullable=False)
    options_json: Mapped[list[Any] | dict[str, Any] | None] = mapped_column(JSON, nullable=True)
    correct_answer: Mapped[str] = mapped_column(Text, nullable=False)
    explanation: Mapped[str] = mapped_column(Text, nullable=False)
    weak_concept_tag: Mapped[str | None] = mapped_column(String(120), nullable=True)
    extra_practice_hint: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow, onupdate=_utcnow
    )


class QuizAttempt(Base):
    """Strictly user-private quiz attempt record."""

    __tablename__ = "quiz_attempts"
    __table_args__ = (
        CheckConstraint(
            "attempt_mode IN ('practice', 'exam_simulation', 'weak_topic')",
            name="ck_quiz_attempts_mode",
        ),
        CheckConstraint(
            "status IN ('in_progress', 'submitted', 'abandoned')",
            name="ck_quiz_attempts_status",
        ),
        CheckConstraint(
            "total_questions >= 0 AND correct_count >= 0 AND correct_count <= total_questions",
            name="ck_quiz_attempts_counts",
        ),
        CheckConstraint(
            "score_percent IS NULL OR (score_percent >= 0.0 AND score_percent <= 100.0)",
            name="ck_quiz_attempts_score",
        ),
    )

    attempt_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
    user_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("users.user_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    workspace_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("workspaces.workspace_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    quiz_id: Mapped[UUID | None] = mapped_column(
        Uuid,
        ForeignKey("quizzes.quiz_id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )
    attempt_mode: Mapped[str] = mapped_column(String(24), nullable=False, default="practice")
    status: Mapped[str] = mapped_column(String(24), nullable=False, default="in_progress")
    total_questions: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    correct_count: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    score_percent: Mapped[float | None] = mapped_column(Float, nullable=True)
    started_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
    submitted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class AttemptResponse(Base):
    """Per-question response holding immutable attempt-time snapshots for accurate history."""

    __tablename__ = "attempt_responses"
    __table_args__ = (
        UniqueConstraint("attempt_id", "question_id", name="uq_attempt_responses_attempt_question"),
        CheckConstraint(
            "snapshot_provenance IN ('verified_pyq', 'ai_generated', 'student_created')",
            name="ck_attempt_responses_snapshot_provenance",
        ),
    )

    response_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
    attempt_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("quiz_attempts.attempt_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    question_id: Mapped[UUID | None] = mapped_column(
        Uuid,
        ForeignKey("questions.question_id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )
    # Immutable attempt-time snapshot fields so future question edits never rewrite past attempts.
    snapshot_prompt_text: Mapped[str] = mapped_column(Text, nullable=False)
    snapshot_options_json: Mapped[list[Any] | dict[str, Any] | None] = mapped_column(
        JSON, nullable=True
    )
    snapshot_correct_answer: Mapped[str] = mapped_column(Text, nullable=False)
    snapshot_provenance: Mapped[str] = mapped_column(String(24), nullable=False)
    snapshot_source_chunk_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
    snapshot_weak_concept_tag: Mapped[str | None] = mapped_column(String(120), nullable=True)
    submitted_answer: Mapped[str | None] = mapped_column(Text, nullable=True)
    is_correct: Mapped[bool | None] = mapped_column(Boolean, nullable=True)
    feedback_explanation: Mapped[str | None] = mapped_column(Text, nullable=True)
    answered_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
