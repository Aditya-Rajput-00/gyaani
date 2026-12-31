"""Task 4.5 quiz tables: quizzes, questions, quiz attempts, attempt responses

Revision ID: 20261230_0002
Revises: 20261230_0001
Create Date: 2026-12-30
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "20261230_0002"
down_revision: Union[str, Sequence[str], None] = "20261230_0001"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "quizzes",
        sa.Column("quiz_id", sa.Uuid(), nullable=False),
        sa.Column("workspace_id", sa.Uuid(), nullable=False),
        sa.Column("created_by_user_id", sa.Uuid(), nullable=True),
        sa.Column("title", sa.String(length=240), nullable=False),
        sa.Column("quiz_mode", sa.String(length=24), nullable=False),
        sa.Column("output_language", sa.String(length=8), nullable=False),
        sa.Column("difficulty", sa.String(length=16), nullable=False),
        sa.Column("time_limit_seconds", sa.Integer(), nullable=True),
        sa.Column("deletion_state", sa.String(length=24), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("deleted_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint(
            "quiz_mode IN ('practice', 'exam_simulation', 'weak_topic')",
            name="ck_quizzes_mode",
        ),
        sa.CheckConstraint(
            "output_language IN ('en', 'hi')",
            name="ck_quizzes_language",
        ),
        sa.CheckConstraint(
            "difficulty IN ('easy', 'medium', 'hard', 'mixed')",
            name="ck_quizzes_difficulty",
        ),
        sa.CheckConstraint(
            "time_limit_seconds IS NULL OR time_limit_seconds >= 0",
            name="ck_quizzes_time_limit",
        ),
        sa.CheckConstraint(
            "deletion_state IN ('active', 'pending_purge', 'purged')",
            name="ck_quizzes_deletion_state",
        ),
        sa.ForeignKeyConstraint(["created_by_user_id"], ["users.user_id"], ondelete="SET NULL"),
        sa.ForeignKeyConstraint(["workspace_id"], ["workspaces.workspace_id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("quiz_id"),
    )
    op.create_index("ix_quizzes_created_by_user_id", "quizzes", ["created_by_user_id"], unique=False)
    op.create_index("ix_quizzes_workspace_id", "quizzes", ["workspace_id"], unique=False)

    op.create_table(
        "questions",
        sa.Column("question_id", sa.Uuid(), nullable=False),
        sa.Column("workspace_id", sa.Uuid(), nullable=False),
        sa.Column("quiz_id", sa.Uuid(), nullable=True),
        sa.Column("created_by_user_id", sa.Uuid(), nullable=True),
        sa.Column("source_chunk_id", sa.String(length=64), nullable=True),
        sa.Column("question_type", sa.String(length=24), nullable=False),
        sa.Column("difficulty", sa.String(length=16), nullable=False),
        sa.Column("provenance", sa.String(length=24), nullable=False),
        sa.Column("is_official_pyq_verified", sa.Boolean(), nullable=False),
        sa.Column("source_label", sa.String(length=160), nullable=True),
        sa.Column("prompt_text", sa.Text(), nullable=False),
        sa.Column("options_json", sa.JSON(), nullable=True),
        sa.Column("correct_answer", sa.Text(), nullable=False),
        sa.Column("explanation", sa.Text(), nullable=False),
        sa.Column("weak_concept_tag", sa.String(length=120), nullable=True),
        sa.Column("extra_practice_hint", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint(
            "question_type IN ('mcq', 'true_false', 'short_answer')",
            name="ck_questions_type",
        ),
        sa.CheckConstraint(
            "difficulty IN ('easy', 'medium', 'hard')",
            name="ck_questions_difficulty",
        ),
        sa.CheckConstraint(
            "provenance IN ('verified_pyq', 'ai_generated', 'student_created')",
            name="ck_questions_provenance",
        ),
        sa.CheckConstraint(
            "(provenance = 'verified_pyq' AND is_official_pyq_verified = true) OR "
            "(provenance != 'verified_pyq' AND is_official_pyq_verified = false)",
            name="ck_questions_pyq_verification",
        ),
        sa.ForeignKeyConstraint(["created_by_user_id"], ["users.user_id"], ondelete="SET NULL"),
        sa.ForeignKeyConstraint(["quiz_id"], ["quizzes.quiz_id"], ondelete="SET NULL"),
        sa.ForeignKeyConstraint(
            ["source_chunk_id"], ["source_references.chunk_id"], ondelete="SET NULL"
        ),
        sa.ForeignKeyConstraint(["workspace_id"], ["workspaces.workspace_id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("question_id"),
    )
    op.create_index(
        "ix_questions_created_by_user_id", "questions", ["created_by_user_id"], unique=False
    )
    op.create_index("ix_questions_quiz_id", "questions", ["quiz_id"], unique=False)
    op.create_index("ix_questions_source_chunk_id", "questions", ["source_chunk_id"], unique=False)
    op.create_index("ix_questions_workspace_id", "questions", ["workspace_id"], unique=False)

    op.create_table(
        "quiz_attempts",
        sa.Column("attempt_id", sa.Uuid(), nullable=False),
        sa.Column("user_id", sa.Uuid(), nullable=False),
        sa.Column("workspace_id", sa.Uuid(), nullable=False),
        sa.Column("quiz_id", sa.Uuid(), nullable=True),
        sa.Column("attempt_mode", sa.String(length=24), nullable=False),
        sa.Column("status", sa.String(length=24), nullable=False),
        sa.Column("total_questions", sa.Integer(), nullable=False),
        sa.Column("correct_count", sa.Integer(), nullable=False),
        sa.Column("score_percent", sa.Float(), nullable=True),
        sa.Column("started_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("submitted_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint(
            "attempt_mode IN ('practice', 'exam_simulation', 'weak_topic')",
            name="ck_quiz_attempts_mode",
        ),
        sa.CheckConstraint(
            "status IN ('in_progress', 'submitted', 'abandoned')",
            name="ck_quiz_attempts_status",
        ),
        sa.CheckConstraint(
            "total_questions >= 0 AND correct_count >= 0 AND correct_count <= total_questions",
            name="ck_quiz_attempts_counts",
        ),
        sa.CheckConstraint(
            "score_percent IS NULL OR (score_percent >= 0.0 AND score_percent <= 100.0)",
            name="ck_quiz_attempts_score",
        ),
        sa.ForeignKeyConstraint(["quiz_id"], ["quizzes.quiz_id"], ondelete="SET NULL"),
        sa.ForeignKeyConstraint(["user_id"], ["users.user_id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["workspace_id"], ["workspaces.workspace_id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("attempt_id"),
    )
    op.create_index("ix_quiz_attempts_quiz_id", "quiz_attempts", ["quiz_id"], unique=False)
    op.create_index("ix_quiz_attempts_user_id", "quiz_attempts", ["user_id"], unique=False)
    op.create_index(
        "ix_quiz_attempts_workspace_id", "quiz_attempts", ["workspace_id"], unique=False
    )

    op.create_table(
        "attempt_responses",
        sa.Column("response_id", sa.Uuid(), nullable=False),
        sa.Column("attempt_id", sa.Uuid(), nullable=False),
        sa.Column("question_id", sa.Uuid(), nullable=True),
        sa.Column("snapshot_prompt_text", sa.Text(), nullable=False),
        sa.Column("snapshot_options_json", sa.JSON(), nullable=True),
        sa.Column("snapshot_correct_answer", sa.Text(), nullable=False),
        sa.Column("snapshot_provenance", sa.String(length=24), nullable=False),
        sa.Column("snapshot_source_chunk_id", sa.String(length=64), nullable=True),
        sa.Column("snapshot_weak_concept_tag", sa.String(length=120), nullable=True),
        sa.Column("submitted_answer", sa.Text(), nullable=True),
        sa.Column("is_correct", sa.Boolean(), nullable=True),
        sa.Column("feedback_explanation", sa.Text(), nullable=True),
        sa.Column("answered_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint(
            "snapshot_provenance IN ('verified_pyq', 'ai_generated', 'student_created')",
            name="ck_attempt_responses_snapshot_provenance",
        ),
        sa.ForeignKeyConstraint(["attempt_id"], ["quiz_attempts.attempt_id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["question_id"], ["questions.question_id"], ondelete="SET NULL"),
        sa.PrimaryKeyConstraint("response_id"),
        sa.UniqueConstraint("attempt_id", "question_id", name="uq_attempt_responses_attempt_question"),
    )
    op.create_index(
        "ix_attempt_responses_attempt_id", "attempt_responses", ["attempt_id"], unique=False
    )
    op.create_index(
        "ix_attempt_responses_question_id", "attempt_responses", ["question_id"], unique=False
    )


def downgrade() -> None:
    op.drop_index("ix_attempt_responses_question_id", table_name="attempt_responses")
    op.drop_index("ix_attempt_responses_attempt_id", table_name="attempt_responses")
    op.drop_table("attempt_responses")

    op.drop_index("ix_quiz_attempts_workspace_id", table_name="quiz_attempts")
    op.drop_index("ix_quiz_attempts_user_id", table_name="quiz_attempts")
    op.drop_index("ix_quiz_attempts_quiz_id", table_name="quiz_attempts")
    op.drop_table("quiz_attempts")

    op.drop_index("ix_questions_workspace_id", table_name="questions")
    op.drop_index("ix_questions_source_chunk_id", table_name="questions")
    op.drop_index("ix_questions_quiz_id", table_name="questions")
    op.drop_index("ix_questions_created_by_user_id", table_name="questions")
    op.drop_table("questions")

    op.drop_index("ix_quizzes_workspace_id", table_name="quizzes")
    op.drop_index("ix_quizzes_created_by_user_id", table_name="quizzes")
    op.drop_table("quizzes")
