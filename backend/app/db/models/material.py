from datetime import datetime, timezone
from uuid import UUID, uuid4

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
    Text,
    Uuid,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


class Material(Base):
    """Editable study material; shared attribution survives user deletion as 'Deleted User'."""

    __tablename__ = "materials"
    __table_args__ = (
        CheckConstraint(
            "material_kind IN ('summary', 'notes', 'formula_sheet', 'visual', 'study_kit', 'uploaded_doc')",
            name="ck_materials_kind",
        ),
        CheckConstraint(
            "output_language IN ('en', 'hi')",
            name="ck_materials_language",
        ),
        CheckConstraint(
            "provenance IN ('verified_pyq', 'ai_generated', 'student_created')",
            name="ck_materials_provenance",
        ),
        CheckConstraint(
            "deletion_state IN ('active', 'pending_purge', 'purged')",
            name="ck_materials_deletion_state",
        ),
    )

    material_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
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
    material_kind: Mapped[str] = mapped_column(String(32), nullable=False, default="study_kit")
    output_language: Mapped[str] = mapped_column(String(8), nullable=False, default="en")
    provenance: Mapped[str] = mapped_column(String(24), nullable=False, default="ai_generated")
    content_text: Mapped[str | None] = mapped_column(Text, nullable=True)
    deletion_state: Mapped[str] = mapped_column(String(24), nullable=False, default="active")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow, onupdate=_utcnow
    )
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class MaterialSourceAsset(Base):
    """Original source asset separated from generated materials for MVP-041 deletion safety."""

    __tablename__ = "material_source_assets"
    __table_args__ = (
        CheckConstraint(
            "asset_kind IN ('pdf', 'pptx', 'docx', 'pasted_text', 'image', "
            "'handwritten_image', 'doubt_image', 'youtube_video')",
            name="ck_source_assets_kind",
        ),
        CheckConstraint(
            "extraction_status IN ('queued', 'extracting', 'completed', 'failed')",
            name="ck_source_assets_extraction_status",
        ),
        CheckConstraint(
            "deletion_state IN ('active', 'pending_purge', 'purged')",
            name="ck_source_assets_deletion_state",
        ),
        CheckConstraint(
            "avg_ocr_confidence IS NULL OR (avg_ocr_confidence >= 0.0 AND avg_ocr_confidence <= 1.0)",
            name="ck_source_assets_ocr_confidence",
        ),
    )

    source_asset_id: Mapped[UUID] = mapped_column(Uuid, primary_key=True, default=uuid4)
    workspace_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("workspaces.workspace_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    # Deleting a generated material never auto-deletes a separately retained original.
    material_id: Mapped[UUID | None] = mapped_column(
        Uuid,
        ForeignKey("materials.material_id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )
    uploaded_by_user_id: Mapped[UUID | None] = mapped_column(
        Uuid,
        ForeignKey("users.user_id", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )
    asset_kind: Mapped[str] = mapped_column(String(32), nullable=False)
    title: Mapped[str] = mapped_column(String(240), nullable=False)
    original_filename: Mapped[str | None] = mapped_column(String(255), nullable=True)
    mime_type: Mapped[str | None] = mapped_column(String(128), nullable=True)
    file_size_bytes: Mapped[int | None] = mapped_column(Integer, nullable=True)
    content_sha256: Mapped[str | None] = mapped_column(String(64), nullable=True)
    youtube_url: Mapped[str | None] = mapped_column(Text, nullable=True)
    retain_original: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    object_storage_key: Mapped[str | None] = mapped_column(Text, nullable=True)
    original_purged_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    extraction_status: Mapped[str] = mapped_column(String(24), nullable=False, default="queued")
    ocr_applied: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    avg_ocr_confidence: Mapped[float | None] = mapped_column(Float, nullable=True)
    deletion_state: Mapped[str] = mapped_column(String(24), nullable=False, default="active")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class SourceReference(Base):
    """Normalized extracted chunk used for validated chunk_id citations (no pgvector dimension locked yet)."""

    __tablename__ = "source_references"
    __table_args__ = (
        CheckConstraint(
            "confidence_score IS NULL OR (confidence_score >= 0.0 AND confidence_score <= 1.0)",
            name="ck_source_references_confidence",
        ),
    )

    chunk_id: Mapped[str] = mapped_column(String(64), primary_key=True)
    workspace_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("workspaces.workspace_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    source_asset_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("material_source_assets.source_asset_id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    location_label: Mapped[str] = mapped_column(String(64), nullable=False)
    excerpt_text: Mapped[str] = mapped_column(Text, nullable=False)
    confidence_score: Mapped[float | None] = mapped_column(Float, nullable=True)
    verified: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=_utcnow
    )
