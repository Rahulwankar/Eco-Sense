
from fastapi import HTTPException
from sqlalchemy.orm import Session

from src.Authentication.models.models import UserModel
from src.Authentication.utils.password_utils import verify_password
from src.Authentication.utils.jwt_utils import create_access_token


def login_service(db: Session, email: str, password: str):

    user = db.query(UserModel).filter(
        UserModel.email == email
    ).first()

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(password, user.password):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(user.id)

    return {
        "message": "Login successful",
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "role": user.role
        }
    }
