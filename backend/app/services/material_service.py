from uuid import UUID

from sqlalchemy.orm import Session

from app.schemas import (
    MaterialCreate,
    MaterialRead,
    MaterialSourceAssetCreate,
    MaterialSourceAssetRead,
    ProcessingJobRead,
    SourceReferenceRead,
)


def create_material(db: Session, payload: MaterialCreate) -> MaterialRead:
    raise NotImplementedError("Material creation is not implemented yet.")


def get_material(db: Session, material_id: UUID) -> MaterialRead:
    raise NotImplementedError("Material lookup is not implemented yet.")


def create_source_asset(
    db: Session,
    payload: MaterialSourceAssetCreate,
) -> MaterialSourceAssetRead:
    raise NotImplementedError("Source asset ingestion is not implemented yet.")


def list_source_references(db: Session, source_asset_id: UUID) -> list[SourceReferenceRead]:
    raise NotImplementedError("Source reference listing is not implemented yet.")


def get_processing_job(db: Session, job_id: UUID) -> ProcessingJobRead:
    raise NotImplementedError("Processing job lookup is not implemented yet.")
