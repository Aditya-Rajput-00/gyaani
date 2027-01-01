from uuid import uuid4

from fastapi import Request
from fastapi.responses import JSONResponse

from app.schemas import ApiError, ApiErrorResponse


def error_response(
    request: Request,
    status_code: int,
    code: str,
    message: str,
) -> JSONResponse:
    request_id = request.headers.get("X-Request-ID") or str(uuid4())
    body = ApiErrorResponse(
        error=ApiError(
            code=code,
            message=message,
            request_id=request_id,
            retryable=False,
        )
    )
    return JSONResponse(
        status_code=status_code,
        content=body.model_dump(mode="json"),
        headers={"X-Request-ID": request_id},
    )


def not_implemented_response(request: Request, message: str) -> JSONResponse:
    return error_response(request, 501, "NOT_IMPLEMENTED", message)


def id_mismatch_response(request: Request, field_name: str) -> JSONResponse:
    return error_response(
        request,
        400,
        "PATH_BODY_ID_MISMATCH",
        f"Path {field_name} does not match request body {field_name}.",
    )


__all__ = ["error_response", "id_mismatch_response", "not_implemented_response"]
