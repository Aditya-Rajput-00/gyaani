from uuid import UUID

from sqlalchemy.orm import Session

from app.schemas import (
    FlashcardCreate,
    FlashcardDeckCreate,
    FlashcardDeckRead,
    FlashcardRead,
    FlashcardRevisionRead,
    LearningEventCreate,
    LearningEventRead,
    RevisionScheduleRead,
)


def create_flashcard_deck(db: Session, payload: FlashcardDeckCreate) -> FlashcardDeckRead:
    raise NotImplementedError("Flashcard deck creation is not implemented yet.")


def create_flashcard(db: Session, deck_id: UUID, payload: FlashcardCreate) -> FlashcardRead:
    raise NotImplementedError("Flashcard creation is not implemented yet.")


def list_flashcard_revisions(db: Session, flashcard_id: UUID) -> list[FlashcardRevisionRead]:
    raise NotImplementedError("Flashcard revision listing is not implemented yet.")


def list_due_revisions(db: Session) -> list[RevisionScheduleRead]:
    raise NotImplementedError("Due revision scheduling is not implemented yet.")


def record_learning_event(db: Session, payload: LearningEventCreate) -> LearningEventRead:
    raise NotImplementedError("Learning event recording is not implemented yet.")
