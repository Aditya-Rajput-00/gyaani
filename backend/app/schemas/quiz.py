from datetime import datetime
from typing import Any, Literal
from uuid import UUID

from pydantic import Field, model_validator

from app.schemas.common import DeletionState, OutputLanguage, Provenance, SchemaBase

QuizMode = Literal["practice", "exam_simulation", "weak_topic"]
QuizDifficulty = Literal["easy", "medium", "hard", "mixed"]
QuestionDifficulty = Literal["easy", "medium", "hard"]
QuestionType = Literal["mcq", "true_false", "short_answer"]
AttemptStatus = Literal["in_progress", "submitted", "abandoned"]


class QuizCreate(SchemaBase):
    workspace_id: UUID
    title: str = Field(..., min_length=1, max_length=240)
    quiz_mode: QuizMode = "practice"
    output_language: OutputLanguage = "en"
    difficulty: QuizDifficulty = "mixed"
    time_limit_seconds: int | None = Field(default=None, ge=0)


class QuizUpdate(SchemaBase):
    title: str | None = Field(default=None, min_length=1, max_length=240)
    quiz_mode: QuizMode | None = None
    output_language: OutputLanguage | None = None
    difficulty: QuizDifficulty | None = None
    time_limit_seconds: int | None = Field(default=None, ge=0)


class QuizRead(SchemaBase):
    quiz_id: UUID
    workspace_id: UUID
    created_by_user_id: UUID | None = None
    title: str
    quiz_mode: QuizMode
    output_language: OutputLanguage
    difficulty: QuizDifficulty
    time_limit_seconds: int | None = None
    deletion_state: DeletionState
    created_at: datetime
    updated_at: datetime
    deleted_at: datetime | None = None


class QuestionCreate(SchemaBase):
    workspace_id: UUID
    quiz_id: UUID | None = None
    source_chunk_id: str | None = Field(default=None, max_length=64)
    question_type: QuestionType = "mcq"
    difficulty: QuestionDifficulty = "medium"
    provenance: Provenance = "ai_generated"
    is_official_pyq_verified: bool = False
    source_label: str | None = Field(default=None, max_length=160)
    prompt_text: str = Field(..., min_length=1)
    options_json: list[Any] | dict[str, Any] | None = None
    correct_answer: str = Field(..., min_length=1)
    explanation: str = Field(..., min_length=1)
    weak_concept_tag: str | None = Field(default=None, max_length=120)
    extra_practice_hint: str | None = None

    @model_validator(mode="after")
    def validate_pyq_provenance(self) -> "QuestionCreate":
        if self.provenance == "verified_pyq" and not self.is_official_pyq_verified:
            raise ValueError("verified_pyq questions must have is_official_pyq_verified=True.")
        if self.provenance != "verified_pyq" and self.is_official_pyq_verified:
            raise ValueError(
                "Only verified_pyq questions may set is_official_pyq_verified=True."
            )
        return self

    @model_validator(mode="after")
    def validate_options_for_type(self) -> "QuestionCreate":
        if self.question_type == "mcq":
            if not self.options_json or len(self.options_json) < 2:
                raise ValueError("MCQ questions require options_json with at least 2 options.")
        elif self.question_type == "true_false":
            if self.options_json is not None and len(self.options_json) != 2:
                raise ValueError("true_false questions accept None or exactly 2 options.")
        elif self.question_type == "short_answer" and self.options_json is not None:
            raise ValueError("short_answer questions must not include options_json.")
        return self


class QuestionRead(SchemaBase):
    question_id: UUID
    workspace_id: UUID
    quiz_id: UUID | None = None
    created_by_user_id: UUID | None = None
    source_chunk_id: str | None = None
    question_type: QuestionType
    difficulty: QuestionDifficulty
    provenance: Provenance
    is_official_pyq_verified: bool
    source_label: str | None = None
    prompt_text: str
    options_json: list[Any] | dict[str, Any] | None = None
    correct_answer: str
    explanation: str
    weak_concept_tag: str | None = None
    extra_practice_hint: str | None = None
    created_at: datetime
    updated_at: datetime


class QuizAttemptRead(SchemaBase):
    attempt_id: UUID
    user_id: UUID
    workspace_id: UUID
    quiz_id: UUID | None = None
    attempt_mode: QuizMode
    status: AttemptStatus
    total_questions: int = Field(..., ge=0)
    correct_count: int = Field(..., ge=0)
    score_percent: float | None = Field(default=None, ge=0.0, le=100.0)
    started_at: datetime
    submitted_at: datetime | None = None

    @model_validator(mode="after")
    def validate_counts(self) -> "QuizAttemptRead":
        if self.correct_count > self.total_questions:
            raise ValueError("correct_count cannot exceed total_questions.")
        return self


class AttemptResponseCreate(SchemaBase):
    attempt_id: UUID
    question_id: UUID | None = None
    snapshot_prompt_text: str = Field(..., min_length=1)
    snapshot_options_json: list[Any] | dict[str, Any] | None = None
    snapshot_correct_answer: str = Field(..., min_length=1)
    snapshot_provenance: Provenance
    snapshot_source_chunk_id: str | None = Field(default=None, max_length=64)
    snapshot_weak_concept_tag: str | None = Field(default=None, max_length=120)
    submitted_answer: str | None = None
    is_correct: bool | None = None
    feedback_explanation: str | None = None


class AttemptResponseRead(SchemaBase):
    response_id: UUID
    attempt_id: UUID
    question_id: UUID | None = None
    snapshot_prompt_text: str
    snapshot_options_json: list[Any] | dict[str, Any] | None = None
    snapshot_correct_answer: str
    snapshot_provenance: Provenance
    snapshot_source_chunk_id: str | None = None
    snapshot_weak_concept_tag: str | None = None
    submitted_answer: str | None = None
    is_correct: bool | None = None
    feedback_explanation: str | None = None
    answered_at: datetime
