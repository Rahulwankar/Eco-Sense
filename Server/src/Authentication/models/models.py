
from sqlalchemy import Column, Integer, String, DateTime, Boolean
from src.config.database import Base


# User Table
class UserModel(Base):

    __tablename__ = "user_table"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(
        String(255),
        unique=True,
        index=True,
        nullable=False
    )
    password = Column(String(255), nullable=False)
    role = Column(
        String(20),
        nullable=False
    )

# Email OTP Table
class EmailOTPModel(Base):

    __tablename__ = "email_otp"

    id = Column(Integer, primary_key=True, index=True)

    email = Column(
        String(255),
        unique=True,
        index=True,
        nullable=False
    )

    otp = Column(String(255), nullable=False)
    expires_at = Column(DateTime, nullable=False)
    is_verified = Column(Boolean, default=False)
    attempts = Column(Integer, default=0)