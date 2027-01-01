from uuid import UUID

from sqlalchemy.orm import Session

from app.schemas import (
    AttemptResponseCreate,
    AttemptResponseRead,
    QuestionCreate,
    QuestionRead,
    QuizAttemptRead,
    QuizCreate,
    QuizRead,
)


def create_quiz(db: Session, payload: QuizCreate) -> QuizRead:
    raise NotImplementedError("Quiz creation is not implemented yet.")


def get_quiz(db: Session, quiz_id: UUID) -> QuizRead:
    raise NotImplementedError("Quiz lookup is not implemented yet.")


def create_question(db: Session, quiz_id: UUID, payload: QuestionCreate) -> QuestionRead:
    raise NotImplementedError("Question creation is not implemented yet.")


def start_quiz_attempt(db: Session, quiz_id: UUID) -> QuizAttemptRead:
    raise NotImplementedError("Starting quiz attempts is not implemented yet.")


def submit_attempt_response(
    db: Session,
    attempt_id: UUID,
    payload: AttemptResponseCreate,
) -> AttemptResponseRead:
    raise NotImplementedError("Submitting attempt responses is not implemented yet.")
