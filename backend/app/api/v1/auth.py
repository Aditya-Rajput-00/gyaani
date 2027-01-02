from fastapi import APIRouter, Depends, Request
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

from app.api.v1 import error_response
from app.core.security import extract_session_headers
from app.db.session import get_db
from app.schemas import (
    ApiErrorResponse,
    ApiSuccessResponse,
    AuthLoginRequest,
    AuthRegisterRequest,
    AuthSessionResponse,
    CurrentUserProfile,
)
from app.services import auth_service

router = APIRouter(
    prefix="/auth",
    tags=["auth"],
    responses={501: {"model": ApiErrorResponse}},
)


def _auth_not_implemented(request: Request, message: str) -> JSONResponse:
    return error_response(request, 501, "NOT_IMPLEMENTED", message)


@router.post("/register", status_code=201, response_model=ApiSuccessResponse[AuthSessionResponse])
def register_user(
    payload: AuthRegisterRequest,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[AuthSessionResponse] | JSONResponse:
    try:
        auth_service.register_user(db, payload)
    except NotImplementedError as exc:
        return _auth_not_implemented(request, str(exc))
    return _auth_not_implemented(request, "User registration is not implemented yet.")


@router.post("/login", response_model=ApiSuccessResponse[AuthSessionResponse])
def login_user(
    payload: AuthLoginRequest,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[AuthSessionResponse] | JSONResponse:
    try:
        auth_service.login_user(db, payload)
    except NotImplementedError as exc:
        return _auth_not_implemented(request, str(exc))
    return _auth_not_implemented(request, "User login is not implemented yet.")


@router.post("/refresh", response_model=ApiSuccessResponse[AuthSessionResponse])
def refresh_session(
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[AuthSessionResponse] | JSONResponse:
    session_ctx = extract_session_headers(request.headers, request.cookies)
    try:
        auth_service.refresh_session(db, session_ctx)
    except NotImplementedError as exc:
        return _auth_not_implemented(request, str(exc))
    return _auth_not_implemented(request, "Session refresh is not implemented yet.")


@router.post("/logout", response_model=ApiSuccessResponse[dict[str, bool]])
def logout_current_session(
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[dict[str, bool]] | JSONResponse:
    session_ctx = extract_session_headers(request.headers, request.cookies)
    try:
        auth_service.logout_current_session(db, session_ctx)
    except NotImplementedError as exc:
        return _auth_not_implemented(request, str(exc))
    return _auth_not_implemented(request, "Session logout is not implemented yet.")


@router.post("/logout-all", response_model=ApiSuccessResponse[dict[str, bool]])
def logout_all_sessions(
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[dict[str, bool]] | JSONResponse:
    session_ctx = extract_session_headers(request.headers, request.cookies)
    try:
        auth_service.logout_all_sessions(db, session_ctx)
    except NotImplementedError as exc:
        return _auth_not_implemented(request, str(exc))
    return _auth_not_implemented(request, "Global session logout is not implemented yet.")


@router.get("/me", response_model=ApiSuccessResponse[CurrentUserProfile])
def get_current_user(
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[CurrentUserProfile] | JSONResponse:
    session_ctx = extract_session_headers(request.headers, request.cookies)
    try:
        auth_service.get_current_user(db, session_ctx)
    except NotImplementedError as exc:
        return _auth_not_implemented(request, str(exc))
    return _auth_not_implemented(request, "Current-user lookup is not implemented yet.")
