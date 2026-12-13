from datetime import datetime, timezone

from fastapi import HTTPException
from sqlalchemy.orm import Session

from src.Authentication.models.models import EmailOTPModel
from src.Authentication.utils.otp_utils import verify_otp


def verification_service(db: Session, email: str, otp: str):

    # Find OTP record
    otp_record = db.query(EmailOTPModel).filter(
        EmailOTPModel.email == email
    ).first()

    if not otp_record:
        raise HTTPException(404, "OTP not found")

    # Check expiration
    current_time = datetime.now(timezone.utc).replace(tzinfo=None)

    if current_time > otp_record.expires_at:
        raise HTTPException(400, "OTP Expired")

    # Check maximum attempts
    if otp_record.attempts >= 5:
        raise HTTPException(429, "Maximum Attempts Reached")

    # Verify OTP
    if not verify_otp(otp, otp_record.otp):

        otp_record.attempts += 1
        db.commit()

        raise HTTPException(400, "Invalid OTP")

    # Mark email as verified
    otp_record.is_verified = True
    db.commit()

    return {"message": "Email verified successfully"}