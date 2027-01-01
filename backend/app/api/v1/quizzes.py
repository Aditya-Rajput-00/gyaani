from uuid import UUID

from fastapi import APIRouter, Depends, Request
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

from app.api.v1 import id_mismatch_response, not_implemented_response
from app.db.session import get_db
from app.schemas import (
    ApiErrorResponse,
    ApiSuccessResponse,
    AttemptResponseCreate,
    AttemptResponseRead,
    QuestionCreate,
    QuestionRead,
    QuizAttemptRead,
    QuizCreate,
    QuizRead,
)
from app.services import quiz_service

router = APIRouter(
    prefix="/quizzes",
    tags=["quizzes"],
    responses={
        400: {"model": ApiErrorResponse},
        501: {"model": ApiErrorResponse},
    },
)


@router.post(
    "/attempts/{attempt_id}/responses",
    status_code=201,
    response_model=ApiSuccessResponse[AttemptResponseRead],
)
def submit_attempt_response(
    attempt_id: UUID,
    payload: AttemptResponseCreate,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[AttemptResponseRead] | JSONResponse:
    if payload.attempt_id != attempt_id:
        return id_mismatch_response(request, "attempt_id")
    try:
        quiz_service.submit_attempt_response(db, attempt_id, payload)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Submitting attempt responses is not implemented yet.")


@router.post("", status_code=201, response_model=ApiSuccessResponse[QuizRead])
def create_quiz(
    payload: QuizCreate,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[QuizRead] | JSONResponse:
    try:
        quiz_service.create_quiz(db, payload)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Quiz creation is not implemented yet.")


@router.get("/{quiz_id}", response_model=ApiSuccessResponse[QuizRead])
def get_quiz(
    quiz_id: UUID,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[QuizRead] | JSONResponse:
    try:
        quiz_service.get_quiz(db, quiz_id)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Quiz lookup is not implemented yet.")


@router.post("/{quiz_id}/questions", status_code=201, response_model=ApiSuccessResponse[QuestionRead])
def create_question(
    quiz_id: UUID,
    payload: QuestionCreate,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[QuestionRead] | JSONResponse:
    if payload.quiz_id is not None and payload.quiz_id != quiz_id:
        return id_mismatch_response(request, "quiz_id")
    try:
        quiz_service.create_question(db, quiz_id, payload)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Question creation is not implemented yet.")


@router.post(
    "/{quiz_id}/attempts",
    status_code=201,
    response_model=ApiSuccessResponse[QuizAttemptRead],
)
def start_quiz_attempt(
    quiz_id: UUID,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[QuizAttemptRead] | JSONResponse:
    try:
        quiz_service.start_quiz_attempt(db, quiz_id)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Starting quiz attempts is not implemented yet.")
