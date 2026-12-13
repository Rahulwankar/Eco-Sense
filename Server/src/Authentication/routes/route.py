from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from src.config.database import get_db
from src.Authentication.controllers.send_otp_controller import send_otp_service
from src.Authentication.controllers.verification_controller import verification_service
from src.Authentication.controllers.create_acc_controller import create_acc_service
from src.Authentication.dtos.dtos import (
    SendOTP,
    VerifyOTP,
    CreateAccount
)

router = APIRouter(prefix="/auth")


# Send OTP
@router.post("/send-otp")
def send_otp(
    data: SendOTP,
    db: Session = Depends(get_db)
):

    return send_otp_service(db, data.email)


# Verify OTP
@router.post("/verify-otp")
def verify_otp(
    data: VerifyOTP,
    db: Session = Depends(get_db)
):

    return verification_service(
        db,
        data.email,
        data.otp
    )


# Create Account
@router.post("/create-account", status_code=201)
def create_account(
    data: CreateAccount,
    db: Session = Depends(get_db)
):

    return create_acc_service(
        db,
        data.name,
        data.email,
        data.password,
        data.role
    )
