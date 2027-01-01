from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import Field

from app.schemas.common import DeletionState, JobStatus, OutputLanguage, Provenance, SchemaBase

MaterialKind = Literal["summary", "notes", "formula_sheet", "visual", "study_kit", "uploaded_doc"]
AssetKind = Literal[
    "pdf",
    "pptx",
    "docx",
    "pasted_text",
    "image",
    "handwritten_image",
    "doubt_image",
    "youtube_video",
]
ExtractionStatus = Literal["queued", "extracting", "completed", "failed"]


class MaterialCreate(SchemaBase):
    workspace_id: UUID
    title: str = Field(..., min_length=1, max_length=240)
    material_kind: MaterialKind = "study_kit"
    output_language: OutputLanguage = "en"
    provenance: Provenance = "ai_generated"
    content_text: str | None = None


class MaterialRead(SchemaBase):
    material_id: UUID
    workspace_id: UUID
    created_by_user_id: UUID | None = None
    title: str
    material_kind: MaterialKind
    output_language: OutputLanguage
    provenance: Provenance
    content_text: str | None = None
    deletion_state: DeletionState
    created_at: datetime
    updated_at: datetime
    deleted_at: datetime | None = None


class MaterialSourceAssetCreate(SchemaBase):
    workspace_id: UUID
    material_id: UUID | None = None
    asset_kind: AssetKind
    title: str = Field(..., min_length=1, max_length=240)
    original_filename: str | None = Field(default=None, max_length=255)
    mime_type: str | None = Field(default=None, max_length=128)
    file_size_bytes: int | None = Field(default=None, ge=0)
    content_sha256: str | None = Field(default=None, max_length=64)
    youtube_url: str | None = None
    retain_original: bool = True


class MaterialSourceAssetRead(SchemaBase):
    source_asset_id: UUID
    workspace_id: UUID
    material_id: UUID | None = None
    uploaded_by_user_id: UUID | None = None
    asset_kind: AssetKind
    title: str
    original_filename: str | None = None
    mime_type: str | None = None
    file_size_bytes: int | None = None
    content_sha256: str | None = None
    youtube_url: str | None = None
    retain_original: bool
    object_storage_key: str | None = None
    original_purged_at: datetime | None = None
    extraction_status: ExtractionStatus
    ocr_applied: bool
    avg_ocr_confidence: float | None = Field(default=None, ge=0.0, le=1.0)
    deletion_state: DeletionState
    created_at: datetime
    deleted_at: datetime | None = None


class SourceReferenceRead(SchemaBase):
    chunk_id: str = Field(..., min_length=1, max_length=64)
    workspace_id: UUID
    source_asset_id: UUID
    location_label: str = Field(..., min_length=1, max_length=64)
    excerpt_text: str
    confidence_score: float | None = Field(default=None, ge=0.0, le=1.0)
    verified: bool = True
    created_at: datetime


class ProcessingJobRead(SchemaBase):
    job_id: UUID
    user_id: UUID | None = None
    workspace_id: UUID | None = None
    job_type: str = Field(..., min_length=1, max_length=64)
    status: JobStatus
    stage: str | None = None
    progress_percent: int = Field(..., ge=0, le=100)
    attempt_count: int = Field(..., ge=0)
    result_resource_url: str | None = None
    error_code: str | None = None
    error_message: str | None = None
    request_id: str
    cancel_requested: bool = False
    created_at: datetime
    completed_at: datetime | None = None
