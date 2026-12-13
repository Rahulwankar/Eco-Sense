
from datetime import datetime, timedelta, timezone

from fastapi import HTTPException
from sqlalchemy.orm import Session
from jose import jwt

from src.Authentication.models.models import UserModel
from src.config.settings import settings
from src.Authentication.utils.email_utils import send_password_reset_email


def forgot_password_service(db: Session, email: str):

    user = db.query(UserModel).filter(
        UserModel.email == email
    ).first()

    # Use the same response whether the email exists or not.
    if not user:
        return {
            "message": "If this email is registered, a password reset link will be sent."
        }

    expire = datetime.now(timezone.utc) + timedelta(minutes=15)

    payload = {
        "sub": str(user.id),
        "exp": expire,
        "type": "password_reset"
    }

    reset_token = jwt.encode(
        payload,
        settings.JWT_SECRET_KEY,
        algorithm=settings.JWT_ALGORITHM
    )

    reset_link = (
        f"{settings.FRONTEND_URL}/reset-password"
        f"?token={reset_token}"
    )

    try:
        send_password_reset_email(user.email, reset_link)
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to send password reset email"
        )

    return {
        "message": "If this email is registered, a password reset link will be sent."
    }
