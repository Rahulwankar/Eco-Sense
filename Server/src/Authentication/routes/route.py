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

from src.Authentication.controllers.login_controller import login_service
from src.Authentication.controllers.forgot_password_controller import forgot_password_service
from src.Authentication.controllers.reset_password_controller import reset_password_service
from src.Authentication.dtos.dtos import (
    Login,
    ForgotPassword,
    ResetPassword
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

# Login
@router.post("/login")
def login(data: Login, db: Session = Depends(get_db)):
    return login_service(db, data.email, data.password)


# Forgot Password
@router.post("/forgot-password")
def forgot_password(
    data: ForgotPassword,
    db: Session = Depends(get_db)
):
    return forgot_password_service(db, data.email)


# Reset Password
@router.post("/reset-password")
def reset_password(
    data: ResetPassword,
    db: Session = Depends(get_db)
):
    return reset_password_service(
        db,
        data.token,
        data.new_password,
        data.confirm_password
    )