"""Task 4.6 tables: flashcards, revisions, revision schedules, learning events

Revision ID: 20261231_0003
Revises: 20261230_0002
Create Date: 2026-12-31
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "20261231_0003"
down_revision: Union[str, Sequence[str], None] = "20261230_0002"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "flashcard_decks",
        sa.Column("deck_id", sa.Uuid(), nullable=False),
        sa.Column("workspace_id", sa.Uuid(), nullable=False),
        sa.Column("created_by_user_id", sa.Uuid(), nullable=True),
        sa.Column("title", sa.String(length=240), nullable=False),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column("output_language", sa.String(length=8), nullable=False),
        sa.Column("origin", sa.String(length=24), nullable=False),
        sa.Column("deletion_state", sa.String(length=24), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("deleted_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint(
            "output_language IN ('en', 'hi')",
            name="ck_flashcard_decks_language",
        ),
        sa.CheckConstraint(
            "origin IN ('manual', 'ai_recommended', 'ai_generated')",
            name="ck_flashcard_decks_origin",
        ),
        sa.CheckConstraint(
            "deletion_state IN ('active', 'pending_purge', 'purged')",
            name="ck_flashcard_decks_deletion_state",
        ),
        sa.ForeignKeyConstraint(["created_by_user_id"], ["users.user_id"], ondelete="SET NULL"),
        sa.ForeignKeyConstraint(["workspace_id"], ["workspaces.workspace_id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("deck_id"),
    )
    op.create_index(
        "ix_flashcard_decks_created_by_user_id",
        "flashcard_decks",
        ["created_by_user_id"],
        unique=False,
    )
    op.create_index(
        "ix_flashcard_decks_workspace_id", "flashcard_decks", ["workspace_id"], unique=False
    )

    op.create_table(
        "flashcards",
        sa.Column("flashcard_id", sa.Uuid(), nullable=False),
        sa.Column("deck_id", sa.Uuid(), nullable=False),
        sa.Column("workspace_id", sa.Uuid(), nullable=False),
        sa.Column("created_by_user_id", sa.Uuid(), nullable=True),
        sa.Column("source_chunk_id", sa.String(length=64), nullable=True),
        sa.Column("front_text", sa.Text(), nullable=False),
        sa.Column("back_text", sa.Text(), nullable=False),
        sa.Column("provenance", sa.String(length=24), nullable=False),
        sa.Column("origin", sa.String(length=24), nullable=False),
        sa.Column("why_recommended", sa.Text(), nullable=True),
        sa.Column("current_version", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint(
            "provenance IN ('verified_pyq', 'ai_generated', 'student_created')",
            name="ck_flashcards_provenance",
        ),
        sa.CheckConstraint(
            "origin IN ('manual', 'ai_recommended')",
            name="ck_flashcards_origin",
        ),
        sa.CheckConstraint("current_version >= 1", name="ck_flashcards_version"),
        sa.ForeignKeyConstraint(["created_by_user_id"], ["users.user_id"], ondelete="SET NULL"),
        sa.ForeignKeyConstraint(["deck_id"], ["flashcard_decks.deck_id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(
            ["source_chunk_id"], ["source_references.chunk_id"], ondelete="SET NULL"
        ),
        sa.ForeignKeyConstraint(["workspace_id"], ["workspaces.workspace_id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("flashcard_id"),
    )
    op.create_index(
        "ix_flashcards_created_by_user_id", "flashcards", ["created_by_user_id"], unique=False
    )
    op.create_index("ix_flashcards_deck_id", "flashcards", ["deck_id"], unique=False)
    op.create_index(
        "ix_flashcards_source_chunk_id", "flashcards", ["source_chunk_id"], unique=False
    )
    op.create_index("ix_flashcards_workspace_id", "flashcards", ["workspace_id"], unique=False)

    op.create_table(
        "flashcard_revisions",
        sa.Column("revision_id", sa.Uuid(), nullable=False),
        sa.Column("flashcard_id", sa.Uuid(), nullable=False),
        sa.Column("edited_by_user_id", sa.Uuid(), nullable=True),
        sa.Column("version_number", sa.Integer(), nullable=False),
        sa.Column("front_text", sa.Text(), nullable=False),
        sa.Column("back_text", sa.Text(), nullable=False),
        sa.Column("change_summary", sa.String(length=200), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint("version_number >= 1", name="ck_flashcard_revisions_version"),
        sa.ForeignKeyConstraint(["edited_by_user_id"], ["users.user_id"], ondelete="SET NULL"),
        sa.ForeignKeyConstraint(["flashcard_id"], ["flashcards.flashcard_id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("revision_id"),
        sa.UniqueConstraint(
            "flashcard_id", "version_number", name="uq_flashcard_revisions_card_version"
        ),
    )
    op.create_index(
        "ix_flashcard_revisions_edited_by_user_id",
        "flashcard_revisions",
        ["edited_by_user_id"],
        unique=False,
    )
    op.create_index(
        "ix_flashcard_revisions_flashcard_id",
        "flashcard_revisions",
        ["flashcard_id"],
        unique=False,
    )

    op.create_table(
        "revision_schedules",
        sa.Column("schedule_id", sa.Uuid(), nullable=False),
        sa.Column("user_id", sa.Uuid(), nullable=False),
        sa.Column("flashcard_id", sa.Uuid(), nullable=False),
        sa.Column("workspace_id", sa.Uuid(), nullable=False),
        sa.Column("scheduler_algorithm", sa.String(length=32), nullable=False),
        sa.Column("ease_factor", sa.Float(), nullable=False),
        sa.Column("interval_days", sa.Integer(), nullable=False),
        sa.Column("repetitions", sa.Integer(), nullable=False),
        sa.Column("last_rating", sa.String(length=16), nullable=True),
        sa.Column("due_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("last_reviewed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint("ease_factor >= 1.0", name="ck_revision_schedules_ease"),
        sa.CheckConstraint("interval_days >= 0", name="ck_revision_schedules_interval"),
        sa.CheckConstraint("repetitions >= 0", name="ck_revision_schedules_repetitions"),
        sa.CheckConstraint(
            "last_rating IS NULL OR last_rating IN ('again', 'hard', 'good', 'easy')",
            name="ck_revision_schedules_rating",
        ),
        sa.ForeignKeyConstraint(["flashcard_id"], ["flashcards.flashcard_id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["user_id"], ["users.user_id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["workspace_id"], ["workspaces.workspace_id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("schedule_id"),
        sa.UniqueConstraint("user_id", "flashcard_id", name="uq_revision_schedules_user_card"),
    )
    op.create_index("ix_revision_schedules_due_at", "revision_schedules", ["due_at"], unique=False)
    op.create_index(
        "ix_revision_schedules_flashcard_id", "revision_schedules", ["flashcard_id"], unique=False
    )
    op.create_index(
        "ix_revision_schedules_user_id", "revision_schedules", ["user_id"], unique=False
    )
    op.create_index(
        "ix_revision_schedules_workspace_id", "revision_schedules", ["workspace_id"], unique=False
    )

    op.create_table(
        "learning_events",
        sa.Column("event_id", sa.Uuid(), nullable=False),
        sa.Column("user_id", sa.Uuid(), nullable=False),
        sa.Column("workspace_id", sa.Uuid(), nullable=True),
        sa.Column("event_type", sa.String(length=64), nullable=False),
        sa.Column("client_event_id", sa.String(length=128), nullable=True),
        sa.Column("payload_json", sa.JSON(), nullable=True),
        sa.Column("occurred_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("recorded_at", sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(["user_id"], ["users.user_id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["workspace_id"], ["workspaces.workspace_id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("event_id"),
        sa.UniqueConstraint("user_id", "client_event_id", name="uq_learning_events_user_client_id"),
    )
    op.create_index(
        "ix_learning_events_event_type", "learning_events", ["event_type"], unique=False
    )
    op.create_index("ix_learning_events_user_id", "learning_events", ["user_id"], unique=False)
    op.create_index(
        "ix_learning_events_workspace_id", "learning_events", ["workspace_id"], unique=False
    )


def downgrade() -> None:
    op.drop_index("ix_learning_events_workspace_id", table_name="learning_events")
    op.drop_index("ix_learning_events_user_id", table_name="learning_events")
    op.drop_index("ix_learning_events_event_type", table_name="learning_events")
    op.drop_table("learning_events")

    op.drop_index("ix_revision_schedules_workspace_id", table_name="revision_schedules")
    op.drop_index("ix_revision_schedules_user_id", table_name="revision_schedules")
    op.drop_index("ix_revision_schedules_flashcard_id", table_name="revision_schedules")
    op.drop_index("ix_revision_schedules_due_at", table_name="revision_schedules")
    op.drop_table("revision_schedules")

    op.drop_index("ix_flashcard_revisions_flashcard_id", table_name="flashcard_revisions")
    op.drop_index("ix_flashcard_revisions_edited_by_user_id", table_name="flashcard_revisions")
    op.drop_table("flashcard_revisions")

    op.drop_index("ix_flashcards_workspace_id", table_name="flashcards")
    op.drop_index("ix_flashcards_source_chunk_id", table_name="flashcards")
    op.drop_index("ix_flashcards_deck_id", table_name="flashcards")
    op.drop_index("ix_flashcards_created_by_user_id", table_name="flashcards")
    op.drop_table("flashcards")

    op.drop_index("ix_flashcard_decks_workspace_id", table_name="flashcard_decks")
    op.drop_index("ix_flashcard_decks_created_by_user_id", table_name="flashcard_decks")
    op.drop_table("flashcard_decks")
