from pydantic import BaseModel, EmailStr, Field
from typing import Literal

# Send OTP
class SendOTP(BaseModel):

    email: EmailStr


# Verify OTP
class VerifyOTP(BaseModel):

    email: EmailStr
    otp: str = Field(
        pattern=r"^\d{6}$"
    )


# Create Account
class CreateAccount(BaseModel):

    name: str = Field(
        min_length=2,
        max_length=100
    )

    email: EmailStr

    password: str = Field(
        min_length=8
    )

    role: Literal["user", "technician", "admin"]
