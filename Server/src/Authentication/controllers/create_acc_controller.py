
from fastapi import HTTPException
from sqlalchemy.orm import Session
import traceback

from src.Authentication.models.models import UserModel, EmailOTPModel
from src.Authentication.utils.password_utils import hash_password
from src.Authentication.utils.jwt_utils import create_access_token


def create_acc_service(
    db: Session,
    name: str,
    email: str,
    password: str,
    role: str
):
    # Check existing user
    user = db.query(UserModel).filter(
        UserModel.email == email
    ).first()

    if user:
        raise HTTPException(
            status_code=409,
            detail="Email already registered"
        )

    # Check email verification
    otp_record = db.query(EmailOTPModel).filter(
        EmailOTPModel.email == email
    ).first()

    if not otp_record or not otp_record.is_verified:
        raise HTTPException(
            status_code=400,
            detail="Please verify your email first"
        )

    # Validate role
    allowed_roles = ["user", "technician", "admin"]

    if role not in allowed_roles:
        raise HTTPException(
            status_code=400,
            detail="Invalid role selected"
        )

    try:
        # Hash password
        password_hash = hash_password(password)

        # Create new user
        new_user = UserModel(
            name=name,
            email=email,
            password=password_hash,
            role=role
        )

        db.add(new_user)

        # Save user to MySQL
        db.flush()

        # Generate JWT access token
        access_token = create_access_token(new_user.id)

        # Remove verified OTP record
        db.delete(otp_record)

        # Commit transaction
        db.commit()

        # Refresh user data
        db.refresh(new_user)

        return {
            "message": "Account created successfully",
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": new_user.id,
                "email": new_user.email,
                "name": new_user.name,
                "role": new_user.role
            }
        }

    except HTTPException:
        db.rollback()
        raise

    except Exception as e:
        db.rollback()

        print(" ACCOUNT CREATION ERROR ")
        traceback.print_exc()
        print("Actual error:", str(e))

        raise HTTPException(
            status_code=500,
            detail="Account creation failed"
        )
