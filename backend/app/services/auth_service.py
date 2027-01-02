from sqlalchemy.orm import Session

from app.core.security import SessionHeaderContext
from app.schemas import (
    AuthLoginRequest,
    AuthRegisterRequest,
    AuthSessionResponse,
    CurrentUserProfile,
)


def register_user(db: Session, payload: AuthRegisterRequest) -> AuthSessionResponse:
    """Register an email/password account (vendor-neutral stub pending OQ-02 / OQ-03)."""
    # Domain guards: normalize email, hash password with scrypt/Argon2, enforce unchecked
    # consent defaults, create personal workspace, and issue HttpOnly refresh cookie.
    raise NotImplementedError("User registration is not implemented yet (OQ-02 / OQ-03 open).")


def login_user(db: Session, payload: AuthLoginRequest) -> AuthSessionResponse:
    """Authenticate an email/password account (vendor-neutral stub pending OQ-02 / OQ-03)."""
    # Domain guards: constant-time password check, non-enumerating invalid-credentials error,
    # active account_status check, rate limiting, and session issuance.
    raise NotImplementedError("User login is not implemented yet (OQ-02 / OQ-03 open).")


def refresh_session(db: Session, session_ctx: SessionHeaderContext) -> AuthSessionResponse:
    """Rotate refresh cookie and issue a fresh access token (stub pending OQ-02 / OQ-03)."""
    # Domain guards: verify Origin/Referer + X-CSRF-Token + refresh cookie, rotate within
    # token_family_id, and revoke entire family on reuse (401 AUTH_SESSION_REVOKED).
    raise NotImplementedError("Session refresh is not implemented yet (OQ-02 / OQ-03 open).")


def logout_current_session(db: Session, session_ctx: SessionHeaderContext) -> None:
    """Revoke the current session token family and clear auth cookies (stub pending OQ-02)."""
    # Domain guards: verify CSRF + session ownership, revoke token_family_id, close WS.
    raise NotImplementedError("Session logout is not implemented yet (OQ-02 / OQ-03 open).")


def logout_all_sessions(db: Session, session_ctx: SessionHeaderContext) -> None:
    """Revoke all active session families for the authenticated user (stub pending OQ-02)."""
    # Domain guards: verify CSRF + active access token, revoke every token_family_id for user.
    raise NotImplementedError("Global session logout is not implemented yet (OQ-02 / OQ-03 open).")


def get_current_user(db: Session, session_ctx: SessionHeaderContext) -> CurrentUserProfile:
    """Return the authenticated user's profile (stub pending OQ-02 / OQ-03)."""
    # Domain guards: validate Bearer access token signature/exp and require active account_status.
    raise NotImplementedError("Current-user lookup is not implemented yet (OQ-02 / OQ-03 open).")
