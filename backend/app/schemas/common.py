from datetime import datetime
from typing import Any, Generic, Literal, TypeVar
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field

T = TypeVar("T")

OutputLanguage = Literal["en", "hi"]
DeletionState = Literal["active", "pending_purge", "purged"]
Provenance = Literal["verified_pyq", "ai_generated", "student_created"]
JobStatus = Literal["queued", "processing", "completed", "failed", "cancelled"]
WorkspaceRole = Literal["owner", "editor", "viewer"]
StudentSegment = Literal["school", "college", "competitive_exam"]


class SchemaBase(BaseModel):
    model_config = ConfigDict(from_attributes=True, str_strip_whitespace=True)


class ApiMeta(SchemaBase):
    request_id: str = Field(..., min_length=1, max_length=128)
    timestamp: datetime


class ApiError(SchemaBase):
    code: str = Field(..., min_length=1, max_length=64)
    message: str = Field(..., min_length=1)
    request_id: str = Field(..., min_length=1, max_length=128)
    retryable: bool = False
    details: dict[str, Any] | list[Any] | None = None


class ApiSuccessResponse(SchemaBase, Generic[T]):
    ok: Literal[True] = True
    data: T
    meta: ApiMeta


class ApiErrorResponse(SchemaBase):
    ok: Literal[False] = False
    error: ApiError


class DeleteResponse(SchemaBase):
    deleted: bool = True
    resource_id: UUID
    deletion_state: DeletionState | None = None
