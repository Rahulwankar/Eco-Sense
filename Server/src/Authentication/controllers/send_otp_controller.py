from datetime import datetime, timedelta, timezone

from fastapi import HTTPException
from sqlalchemy.orm import Session

from src.Authentication.models.models import UserModel, EmailOTPModel

from src.Authentication.utils.otp_utils import generate_otp, hash_otp
from src.Authentication.utils.email_utils import send_otp_email


def send_otp_service(db: Session, email: str):

    # Check existing user
    user = db.query(UserModel).filter(
        UserModel.email == email
    ).first()

    if user:
        raise HTTPException(409, "Email already registered")

    # Generate OTP
    otp = generate_otp()
    otp_hash = hash_otp(otp)

    expires_at = (
        datetime.now(timezone.utc).replace(tzinfo=None)
        + timedelta(minutes=5)
    )

    # Find existing OTP
    otp_record = db.query(EmailOTPModel).filter(
        EmailOTPModel.email == email
    ).first()

    if otp_record:
        otp_record.otp = otp_hash
        otp_record.expires_at = expires_at
        otp_record.is_verified = False
        otp_record.attempts = 0

    else:
        otp_record = EmailOTPModel(
            email=email,
            otp=otp_hash,
            expires_at=expires_at,
            is_verified=False,
            attempts=0
        )

        db.add(otp_record)

    try:
        send_otp_email(email, otp)
        db.commit()

    except Exception:
        db.rollback()
        raise HTTPException(500, "Failed to send OTP")

    return {"message": "OTP sent successfully"}