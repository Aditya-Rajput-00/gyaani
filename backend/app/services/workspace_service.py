from uuid import UUID

from sqlalchemy.orm import Session

from app.schemas import WorkspaceCreate, WorkspaceMemberCreate, WorkspaceMemberRead, WorkspaceRead


def create_workspace(db: Session, payload: WorkspaceCreate) -> WorkspaceRead:
    raise NotImplementedError("Workspace creation is not implemented yet.")


def list_workspaces(db: Session) -> list[WorkspaceRead]:
    raise NotImplementedError("Workspace listing is not implemented yet.")


def get_workspace(db: Session, workspace_id: UUID) -> WorkspaceRead:
    raise NotImplementedError("Workspace lookup is not implemented yet.")


def add_workspace_member(
    db: Session,
    workspace_id: UUID,
    payload: WorkspaceMemberCreate,
) -> WorkspaceMemberRead:
    raise NotImplementedError("Adding workspace members is not implemented yet.")
