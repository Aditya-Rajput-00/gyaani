"""Task 4.4 core tables: users, workspaces, materials, jobs, source references

Revision ID: 20261230_0001
Revises:
Create Date: 2026-12-30
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "20261230_0001"
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "users",
        sa.Column("user_id", sa.Uuid(), nullable=False),
        sa.Column("email", sa.String(length=320), nullable=False),
        sa.Column("display_name", sa.String(length=120), nullable=False),
        sa.Column("student_segment", sa.String(length=32), nullable=True),
        sa.Column("account_status", sa.String(length=16), nullable=False),
        sa.Column("age_band", sa.String(length=24), nullable=True),
        sa.Column("guardian_consent_status", sa.String(length=24), nullable=True),
        sa.Column("ai_training_opt_in", sa.Boolean(), nullable=False),
        sa.Column("leaderboard_opt_in", sa.Boolean(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("deletion_initiated_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint(
            "account_status IN ('active', 'deleting')",
            name="ck_users_account_status",
        ),
        sa.CheckConstraint(
            "(account_status = 'active' AND deletion_initiated_at IS NULL) OR "
            "(account_status = 'deleting' AND deletion_initiated_at IS NOT NULL)",
            name="ck_users_deletion_state",
        ),
        sa.CheckConstraint(
            "student_segment IS NULL OR student_segment IN ('school', 'college', 'competitive_exam')",
            name="ck_users_student_segment",
        ),
        sa.PrimaryKeyConstraint("user_id"),
    )
    op.create_index("ix_users_email", "users", ["email"], unique=True)

    op.create_table(
        "workspaces",
        sa.Column("workspace_id", sa.Uuid(), nullable=False),
        sa.Column("owner_user_id", sa.Uuid(), nullable=True),
        sa.Column("workspace_type", sa.String(length=16), nullable=False),
        sa.Column("category", sa.String(length=24), nullable=False),
        sa.Column("title", sa.String(length=200), nullable=False),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column("default_output_language", sa.String(length=8), nullable=False),
        sa.Column("deletion_state", sa.String(length=24), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("deleted_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint(
            "workspace_type IN ('personal', 'shared')",
            name="ck_workspaces_type",
        ),
        sa.CheckConstraint(
            "category IN ('subject', 'semester', 'course', 'exam', 'general')",
            name="ck_workspaces_category",
        ),
        sa.CheckConstraint(
            "default_output_language IN ('en', 'hi')",
            name="ck_workspaces_language",
        ),
        sa.CheckConstraint(
            "deletion_state IN ('active', 'pending_purge', 'purged')",
            name="ck_workspaces_deletion_state",
        ),
        sa.ForeignKeyConstraint(["owner_user_id"], ["users.user_id"], ondelete="SET NULL"),
        sa.PrimaryKeyConstraint("workspace_id"),
    )
    op.create_index("ix_workspaces_owner_user_id", "workspaces", ["owner_user_id"], unique=False)

    op.create_table(
        "workspace_members",
        sa.Column("workspace_member_id", sa.Uuid(), nullable=False),
        sa.Column("workspace_id", sa.Uuid(), nullable=False),
        sa.Column("user_id", sa.Uuid(), nullable=False),
        sa.Column("role", sa.String(length=16), nullable=False),
        sa.Column("can_comment", sa.Boolean(), nullable=False),
        sa.Column("notifications_muted", sa.Boolean(), nullable=False),
        sa.Column("joined_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint(
            "role IN ('owner', 'editor', 'viewer')",
            name="ck_workspace_members_role",
        ),
        sa.CheckConstraint(
            "role != 'owner' OR can_comment = true",
            name="ck_workspace_members_owner_comment",
        ),
        sa.ForeignKeyConstraint(["user_id"], ["users.user_id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["workspace_id"], ["workspaces.workspace_id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("workspace_member_id"),
        sa.UniqueConstraint("workspace_id", "user_id", name="uq_workspace_members_ws_user"),
    )
    op.create_index("ix_workspace_members_user_id", "workspace_members", ["user_id"], unique=False)
    op.create_index(
        "ix_workspace_members_workspace_id", "workspace_members", ["workspace_id"], unique=False
    )

    op.create_table(
        "materials",
        sa.Column("material_id", sa.Uuid(), nullable=False),
        sa.Column("workspace_id", sa.Uuid(), nullable=False),
        sa.Column("created_by_user_id", sa.Uuid(), nullable=True),
        sa.Column("title", sa.String(length=240), nullable=False),
        sa.Column("material_kind", sa.String(length=32), nullable=False),
        sa.Column("output_language", sa.String(length=8), nullable=False),
        sa.Column("provenance", sa.String(length=24), nullable=False),
        sa.Column("content_text", sa.Text(), nullable=True),
        sa.Column("deletion_state", sa.String(length=24), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("deleted_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint(
            "material_kind IN ('summary', 'notes', 'formula_sheet', 'visual', 'study_kit', 'uploaded_doc')",
            name="ck_materials_kind",
        ),
        sa.CheckConstraint(
            "output_language IN ('en', 'hi')",
            name="ck_materials_language",
        ),
        sa.CheckConstraint(
            "provenance IN ('verified_pyq', 'ai_generated', 'student_created')",
            name="ck_materials_provenance",
        ),
        sa.CheckConstraint(
            "deletion_state IN ('active', 'pending_purge', 'purged')",
            name="ck_materials_deletion_state",
        ),
        sa.ForeignKeyConstraint(["created_by_user_id"], ["users.user_id"], ondelete="SET NULL"),
        sa.ForeignKeyConstraint(["workspace_id"], ["workspaces.workspace_id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("material_id"),
    )
    op.create_index(
        "ix_materials_created_by_user_id", "materials", ["created_by_user_id"], unique=False
    )
    op.create_index("ix_materials_workspace_id", "materials", ["workspace_id"], unique=False)

    op.create_table(
        "material_source_assets",
        sa.Column("source_asset_id", sa.Uuid(), nullable=False),
        sa.Column("workspace_id", sa.Uuid(), nullable=False),
        sa.Column("material_id", sa.Uuid(), nullable=True),
        sa.Column("uploaded_by_user_id", sa.Uuid(), nullable=True),
        sa.Column("asset_kind", sa.String(length=32), nullable=False),
        sa.Column("title", sa.String(length=240), nullable=False),
        sa.Column("original_filename", sa.String(length=255), nullable=True),
        sa.Column("mime_type", sa.String(length=128), nullable=True),
        sa.Column("file_size_bytes", sa.Integer(), nullable=True),
        sa.Column("content_sha256", sa.String(length=64), nullable=True),
        sa.Column("youtube_url", sa.Text(), nullable=True),
        sa.Column("retain_original", sa.Boolean(), nullable=False),
        sa.Column("object_storage_key", sa.Text(), nullable=True),
        sa.Column("original_purged_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("extraction_status", sa.String(length=24), nullable=False),
        sa.Column("ocr_applied", sa.Boolean(), nullable=False),
        sa.Column("avg_ocr_confidence", sa.Float(), nullable=True),
        sa.Column("deletion_state", sa.String(length=24), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("deleted_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint(
            "asset_kind IN ('pdf', 'pptx', 'docx', 'pasted_text', 'image', "
            "'handwritten_image', 'doubt_image', 'youtube_video')",
            name="ck_source_assets_kind",
        ),
        sa.CheckConstraint(
            "extraction_status IN ('queued', 'extracting', 'completed', 'failed')",
            name="ck_source_assets_extraction_status",
        ),
        sa.CheckConstraint(
            "deletion_state IN ('active', 'pending_purge', 'purged')",
            name="ck_source_assets_deletion_state",
        ),
        sa.CheckConstraint(
            "avg_ocr_confidence IS NULL OR (avg_ocr_confidence >= 0.0 AND avg_ocr_confidence <= 1.0)",
            name="ck_source_assets_ocr_confidence",
        ),
        sa.ForeignKeyConstraint(["material_id"], ["materials.material_id"], ondelete="SET NULL"),
        sa.ForeignKeyConstraint(["uploaded_by_user_id"], ["users.user_id"], ondelete="SET NULL"),
        sa.ForeignKeyConstraint(["workspace_id"], ["workspaces.workspace_id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("source_asset_id"),
    )
    op.create_index(
        "ix_material_source_assets_material_id",
        "material_source_assets",
        ["material_id"],
        unique=False,
    )
    op.create_index(
        "ix_material_source_assets_uploaded_by_user_id",
        "material_source_assets",
        ["uploaded_by_user_id"],
        unique=False,
    )
    op.create_index(
        "ix_material_source_assets_workspace_id",
        "material_source_assets",
        ["workspace_id"],
        unique=False,
    )

    op.create_table(
        "source_references",
        sa.Column("chunk_id", sa.String(length=64), nullable=False),
        sa.Column("workspace_id", sa.Uuid(), nullable=False),
        sa.Column("source_asset_id", sa.Uuid(), nullable=False),
        sa.Column("location_label", sa.String(length=64), nullable=False),
        sa.Column("excerpt_text", sa.Text(), nullable=False),
        sa.Column("confidence_score", sa.Float(), nullable=True),
        sa.Column("verified", sa.Boolean(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint(
            "confidence_score IS NULL OR (confidence_score >= 0.0 AND confidence_score <= 1.0)",
            name="ck_source_references_confidence",
        ),
        sa.ForeignKeyConstraint(
            ["source_asset_id"],
            ["material_source_assets.source_asset_id"],
            ondelete="CASCADE",
        ),
        sa.ForeignKeyConstraint(["workspace_id"], ["workspaces.workspace_id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("chunk_id"),
    )
    op.create_index(
        "ix_source_references_source_asset_id",
        "source_references",
        ["source_asset_id"],
        unique=False,
    )
    op.create_index(
        "ix_source_references_workspace_id", "source_references", ["workspace_id"], unique=False
    )

    op.create_table(
        "processing_jobs",
        sa.Column("job_id", sa.Uuid(), nullable=False),
        sa.Column("user_id", sa.Uuid(), nullable=True),
        sa.Column("workspace_id", sa.Uuid(), nullable=True),
        sa.Column("job_type", sa.String(length=64), nullable=False),
        sa.Column("status", sa.String(length=24), nullable=False),
        sa.Column("stage", sa.String(length=32), nullable=True),
        sa.Column("progress_percent", sa.Integer(), nullable=False),
        sa.Column("attempt_count", sa.Integer(), nullable=False),
        sa.Column("result_resource_url", sa.Text(), nullable=True),
        sa.Column("error_code", sa.String(length=64), nullable=True),
        sa.Column("error_message", sa.Text(), nullable=True),
        sa.Column("request_id", sa.String(length=128), nullable=False),
        sa.Column("cancel_requested", sa.Boolean(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("completed_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint(
            "status IN ('queued', 'processing', 'completed', 'failed', 'cancelled')",
            name="ck_processing_jobs_status",
        ),
        sa.CheckConstraint(
            "progress_percent >= 0 AND progress_percent <= 100",
            name="ck_processing_jobs_progress",
        ),
        sa.CheckConstraint(
            "attempt_count >= 0",
            name="ck_processing_jobs_attempt_count",
        ),
        sa.ForeignKeyConstraint(["user_id"], ["users.user_id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["workspace_id"], ["workspaces.workspace_id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("job_id"),
    )
    op.create_index("ix_processing_jobs_request_id", "processing_jobs", ["request_id"], unique=False)
    op.create_index("ix_processing_jobs_user_id", "processing_jobs", ["user_id"], unique=False)
    op.create_index(
        "ix_processing_jobs_workspace_id", "processing_jobs", ["workspace_id"], unique=False
    )


def downgrade() -> None:
    op.drop_index("ix_processing_jobs_workspace_id", table_name="processing_jobs")
    op.drop_index("ix_processing_jobs_user_id", table_name="processing_jobs")
    op.drop_index("ix_processing_jobs_request_id", table_name="processing_jobs")
    op.drop_table("processing_jobs")

    op.drop_index("ix_source_references_workspace_id", table_name="source_references")
    op.drop_index("ix_source_references_source_asset_id", table_name="source_references")
    op.drop_table("source_references")

    op.drop_index("ix_material_source_assets_workspace_id", table_name="material_source_assets")
    op.drop_index(
        "ix_material_source_assets_uploaded_by_user_id", table_name="material_source_assets"
    )
    op.drop_index("ix_material_source_assets_material_id", table_name="material_source_assets")
    op.drop_table("material_source_assets")

    op.drop_index("ix_materials_workspace_id", table_name="materials")
    op.drop_index("ix_materials_created_by_user_id", table_name="materials")
    op.drop_table("materials")

    op.drop_index("ix_workspace_members_workspace_id", table_name="workspace_members")
    op.drop_index("ix_workspace_members_user_id", table_name="workspace_members")
    op.drop_table("workspace_members")

    op.drop_index("ix_workspaces_owner_user_id", table_name="workspaces")
    op.drop_table("workspaces")

    op.drop_index("ix_users_email", table_name="users")
    op.drop_table("users")
