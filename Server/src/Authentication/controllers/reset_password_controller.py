
from fastapi import HTTPException
from sqlalchemy.orm import Session
from jose import jwt, JWTError

from src.Authentication.models.models import UserModel
from src.Authentication.utils.password_utils import hash_password
from src.config.settings import settings


def reset_password_service(
    db: Session,
    token: str,
    new_password: str,
    confirm_password: str
):

    # Check password confirmation
    if new_password != confirm_password:
        raise HTTPException(
            status_code=400,
            detail="Passwords do not match"
        )

    # Decode and verify reset token
    try:
        payload = jwt.decode(
            token,
            settings.JWT_SECRET_KEY,
            algorithms=[settings.JWT_ALGORITHM]
        )

        if payload.get("type") != "password_reset":
            raise HTTPException(
                status_code=400,
                detail="Invalid password reset token"
            )

        user_id = int(payload.get("sub"))

    except (JWTError, ValueError, TypeError):
        raise HTTPException(
            status_code=400,
            detail="Invalid or expired password reset link"
        )

    # Find user
    user = db.query(UserModel).filter(
        UserModel.id == user_id
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    # Update password
    try:
        user.password = hash_password(new_password)
        db.commit()

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Password reset failed"
        )

    return {
        "message": "Password reset successfully"
    }
