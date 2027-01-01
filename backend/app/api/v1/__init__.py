from uuid import uuid4

from fastapi import Request
from fastapi.responses import JSONResponse

from app.schemas import ApiError, ApiErrorResponse


def not_implemented_response(request: Request, message: str) -> JSONResponse:
    request_id = request.headers.get("X-Request-ID") or str(uuid4())
    body = ApiErrorResponse(
        error=ApiError(
            code="NOT_IMPLEMENTED",
            message=message,
            request_id=request_id,
            retryable=False,
        )
    )
    return JSONResponse(
        status_code=501,
        content=body.model_dump(mode="json"),
        headers={"X-Request-ID": request_id},
    )


__all__ = ["not_implemented_response"]
