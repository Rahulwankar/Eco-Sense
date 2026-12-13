
import smtplib
from email.message import EmailMessage
from email.mime.text import MIMEText

from src.config.settings import settings


def send_otp_email(email: str, otp: str):

    message = EmailMessage()

    message["Subject"] = "Eco-Sense - Email Verification"
    message["From"] = settings.SMTP_EMAIL
    message["To"] = email

    message.set_content(f"""
Hello,

Your Eco-Sense verification OTP is: {otp}

This OTP is valid for 5 minutes.

Please do not share this OTP with anyone.

Thank you,
Eco-Sense Team
""")

    with smtplib.SMTP(
        settings.SMTP_HOST,
        settings.SMTP_PORT
    ) as server:

        server.starttls()

        server.login(
            settings.SMTP_EMAIL,
            settings.SMTP_APP_PASSWORD.replace(" ", "")
        )

        server.send_message(message)


def send_password_reset_email(email: str, reset_link: str):

    subject = "Reset Your Password"

    body = f"""
    Hello,

    We received a request to reset your password.

    Click the link below to reset your password:

    {reset_link}

    This link will expire in 15 minutes.

    If you did not request a password reset, ignore this email.

    Thank you.
    """

    message = MIMEText(body)
    message["Subject"] = subject
    message["From"] = settings.SMTP_EMAIL
    message["To"] = email

    with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
        server.starttls()
        server.login(
            settings.SMTP_EMAIL,
            settings.SMTP_APP_PASSWORD
        )
        server.send_message(message)

