from uuid import UUID

from fastapi import APIRouter, Depends, Request
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

from app.api.v1 import not_implemented_response
from app.db.session import get_db
from app.schemas import (
    ApiErrorResponse,
    ApiSuccessResponse,
    MaterialCreate,
    MaterialRead,
    MaterialSourceAssetCreate,
    MaterialSourceAssetRead,
    ProcessingJobRead,
    SourceReferenceRead,
)
from app.services import material_service

router = APIRouter(
    tags=["materials"],
    responses={501: {"model": ApiErrorResponse}},
)


@router.post(
    "/materials/source-assets",
    status_code=202,
    response_model=ApiSuccessResponse[MaterialSourceAssetRead],
)
def create_source_asset(
    payload: MaterialSourceAssetCreate,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[MaterialSourceAssetRead] | JSONResponse:
    try:
        material_service.create_source_asset(db, payload)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Source asset ingestion is not implemented yet.")


@router.get(
    "/materials/source-assets/{source_asset_id}/references",
    response_model=ApiSuccessResponse[list[SourceReferenceRead]],
)
def list_source_references(
    source_asset_id: UUID,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[list[SourceReferenceRead]] | JSONResponse:
    try:
        material_service.list_source_references(db, source_asset_id)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Source reference listing is not implemented yet.")


@router.post("/materials", status_code=201, response_model=ApiSuccessResponse[MaterialRead])
def create_material(
    payload: MaterialCreate,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[MaterialRead] | JSONResponse:
    try:
        material_service.create_material(db, payload)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Material creation is not implemented yet.")


@router.get("/materials/{material_id}", response_model=ApiSuccessResponse[MaterialRead])
def get_material(
    material_id: UUID,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[MaterialRead] | JSONResponse:
    try:
        material_service.get_material(db, material_id)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Material lookup is not implemented yet.")


@router.get("/jobs/{job_id}", tags=["jobs"], response_model=ApiSuccessResponse[ProcessingJobRead])
def get_processing_job(
    job_id: UUID,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[ProcessingJobRead] | JSONResponse:
    try:
        material_service.get_processing_job(db, job_id)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Processing job lookup is not implemented yet.")
