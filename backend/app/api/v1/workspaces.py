from uuid import UUID

from fastapi import APIRouter, Depends, Request
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

from app.api.v1 import not_implemented_response
from app.db.session import get_db
from app.schemas import (
    ApiErrorResponse,
    ApiSuccessResponse,
    WorkspaceCreate,
    WorkspaceMemberCreate,
    WorkspaceMemberRead,
    WorkspaceRead,
)
from app.services import workspace_service

router = APIRouter(
    prefix="/workspaces",
    tags=["workspaces"],
    responses={501: {"model": ApiErrorResponse}},
)


@router.post("", status_code=201, response_model=ApiSuccessResponse[WorkspaceRead])
def create_workspace(
    payload: WorkspaceCreate,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[WorkspaceRead] | JSONResponse:
    try:
        workspace_service.create_workspace(db, payload)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Workspace creation is not implemented yet.")


@router.get("", response_model=ApiSuccessResponse[list[WorkspaceRead]])
def list_workspaces(
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[list[WorkspaceRead]] | JSONResponse:
    try:
        workspace_service.list_workspaces(db)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Workspace listing is not implemented yet.")


@router.get("/{workspace_id}", response_model=ApiSuccessResponse[WorkspaceRead])
def get_workspace(
    workspace_id: UUID,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[WorkspaceRead] | JSONResponse:
    try:
        workspace_service.get_workspace(db, workspace_id)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Workspace lookup is not implemented yet.")


@router.post(
    "/{workspace_id}/members",
    status_code=201,
    response_model=ApiSuccessResponse[WorkspaceMemberRead],
)
def add_workspace_member(
    workspace_id: UUID,
    payload: WorkspaceMemberCreate,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[WorkspaceMemberRead] | JSONResponse:
    try:
        workspace_service.add_workspace_member(db, workspace_id, payload)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Adding workspace members is not implemented yet.")
