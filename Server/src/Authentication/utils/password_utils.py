
from passlib.context import CryptContext


password_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


# Hash password
def hash_password(password: str):
    return password_context.hash(password)


# Verify password
def verify_password(password: str, password_hash: str):
    return password_context.verify(password, password_hash)
