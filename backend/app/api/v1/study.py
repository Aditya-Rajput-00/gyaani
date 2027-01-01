from uuid import UUID

from fastapi import APIRouter, Depends, Request
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

from app.api.v1 import id_mismatch_response, not_implemented_response
from app.db.session import get_db
from app.schemas import (
    ApiErrorResponse,
    ApiSuccessResponse,
    FlashcardCreate,
    FlashcardDeckCreate,
    FlashcardDeckRead,
    FlashcardRead,
    FlashcardRevisionRead,
    LearningEventCreate,
    LearningEventRead,
    RevisionScheduleRead,
)
from app.services import study_service

router = APIRouter(
    prefix="/study",
    tags=["study"],
    responses={
        400: {"model": ApiErrorResponse},
        501: {"model": ApiErrorResponse},
    },
)


@router.post("/decks", status_code=201, response_model=ApiSuccessResponse[FlashcardDeckRead])
def create_flashcard_deck(
    payload: FlashcardDeckCreate,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[FlashcardDeckRead] | JSONResponse:
    try:
        study_service.create_flashcard_deck(db, payload)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Flashcard deck creation is not implemented yet.")


@router.post(
    "/decks/{deck_id}/cards",
    status_code=201,
    response_model=ApiSuccessResponse[FlashcardRead],
)
def create_flashcard(
    deck_id: UUID,
    payload: FlashcardCreate,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[FlashcardRead] | JSONResponse:
    if payload.deck_id != deck_id:
        return id_mismatch_response(request, "deck_id")
    try:
        study_service.create_flashcard(db, deck_id, payload)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Flashcard creation is not implemented yet.")


@router.get(
    "/cards/{flashcard_id}/revisions",
    response_model=ApiSuccessResponse[list[FlashcardRevisionRead]],
)
def list_flashcard_revisions(
    flashcard_id: UUID,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[list[FlashcardRevisionRead]] | JSONResponse:
    try:
        study_service.list_flashcard_revisions(db, flashcard_id)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Flashcard revision listing is not implemented yet.")


@router.get("/revisions/due", response_model=ApiSuccessResponse[list[RevisionScheduleRead]])
def list_due_revisions(
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[list[RevisionScheduleRead]] | JSONResponse:
    try:
        study_service.list_due_revisions(db)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Due revision scheduling is not implemented yet.")


@router.post("/events", status_code=201, response_model=ApiSuccessResponse[LearningEventRead])
def record_learning_event(
    payload: LearningEventCreate,
    request: Request,
    db: Session = Depends(get_db),
) -> ApiSuccessResponse[LearningEventRead] | JSONResponse:
    try:
        study_service.record_learning_event(db, payload)
    except NotImplementedError as exc:
        return not_implemented_response(request, str(exc))
    return not_implemented_response(request, "Learning event recording is not implemented yet.")
