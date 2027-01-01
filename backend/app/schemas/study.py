from datetime import datetime
from typing import Any, Literal
from uuid import UUID

from pydantic import Field

from app.schemas.common import DeletionState, OutputLanguage, Provenance, SchemaBase

DeckOrigin = Literal["manual", "ai_recommended", "ai_generated"]
CardOrigin = Literal["manual", "ai_recommended"]
RecallRating = Literal["again", "hard", "good", "easy"]


class FlashcardDeckCreate(SchemaBase):
    workspace_id: UUID
    title: str = Field(..., min_length=1, max_length=240)
    description: str | None = None
    output_language: OutputLanguage = "en"
    origin: DeckOrigin = "manual"


class FlashcardDeckUpdate(SchemaBase):
    title: str | None = Field(default=None, min_length=1, max_length=240)
    description: str | None = None
    output_language: OutputLanguage | None = None


class FlashcardDeckRead(SchemaBase):
    deck_id: UUID
    workspace_id: UUID
    created_by_user_id: UUID | None = None
    title: str
    description: str | None = None
    output_language: OutputLanguage
    origin: DeckOrigin
    deletion_state: DeletionState
    created_at: datetime
    updated_at: datetime
    deleted_at: datetime | None = None


class FlashcardCreate(SchemaBase):
    deck_id: UUID
    workspace_id: UUID
    source_chunk_id: str | None = Field(default=None, max_length=64)
    front_text: str = Field(..., min_length=1)
    back_text: str = Field(..., min_length=1)
    provenance: Provenance = "student_created"
    origin: CardOrigin = "manual"
    why_recommended: str | None = None


class FlashcardUpdate(SchemaBase):
    front_text: str | None = Field(default=None, min_length=1)
    back_text: str | None = Field(default=None, min_length=1)
    change_summary: str | None = None


class FlashcardRead(SchemaBase):
    flashcard_id: UUID
    deck_id: UUID
    workspace_id: UUID
    created_by_user_id: UUID | None = None
    source_chunk_id: str | None = None
    front_text: str
    back_text: str
    provenance: Provenance
    origin: CardOrigin
    why_recommended: str | None = None
    current_version: int = Field(..., ge=1)
    created_at: datetime
    updated_at: datetime


class FlashcardRevisionRead(SchemaBase):
    revision_id: UUID
    flashcard_id: UUID
    edited_by_user_id: UUID | None = None
    version_number: int = Field(..., ge=1)
    front_text: str
    back_text: str
    change_summary: str | None = None
    created_at: datetime


class RevisionScheduleRead(SchemaBase):
    schedule_id: UUID
    user_id: UUID
    flashcard_id: UUID
    workspace_id: UUID
    # Provisional baseline pending OQ-08 spaced-repetition policy resolution.
    scheduler_algorithm: str = "sm2_baseline"
    ease_factor: float = Field(default=2.5, ge=1.0)
    interval_days: int = Field(default=0, ge=0)
    repetitions: int = Field(default=0, ge=0)
    last_rating: RecallRating | None = None
    due_at: datetime
    last_reviewed_at: datetime | None = None
    updated_at: datetime


class LearningEventCreate(SchemaBase):
    workspace_id: UUID | None = None
    event_type: str = Field(..., min_length=1, max_length=64)
    client_event_id: str | None = Field(default=None, max_length=128)
    payload_json: dict[str, Any] | None = None
    occurred_at: datetime | None = None


class LearningEventRead(SchemaBase):
    event_id: UUID
    user_id: UUID
    workspace_id: UUID | None = None
    event_type: str
    client_event_id: str | None = None
    payload_json: dict[str, Any] | None = None
    occurred_at: datetime
    recorded_at: datetime
