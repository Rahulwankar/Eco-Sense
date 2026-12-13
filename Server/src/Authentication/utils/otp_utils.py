
import secrets
from passlib.context import CryptContext


otp_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


# Generate 6-digit OTP
def generate_otp():
    return str(secrets.randbelow(900000) + 100000)


# Hash OTP
def hash_otp(otp: str):
    return otp_context.hash(otp)


# Verify OTP
def verify_otp(otp: str, otp_hash: str):
    return otp_context.verify(otp, otp_hash)
