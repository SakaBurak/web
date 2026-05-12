"""Email helpers for KaleSec form submissions."""
from __future__ import annotations

import logging
from typing import Iterable

from django.conf import settings
from django.core.mail import EmailMultiAlternatives

logger = logging.getLogger(__name__)


def send_email(
    *,
    subject: str,
    text_body: str,
    html_body: str | None = None,
    to: Iterable[str],
    reply_to: Iterable[str] | None = None,
) -> None:
    """Send an email, swallowing errors to never break a form submit."""
    try:
        message = EmailMultiAlternatives(
            subject=subject,
            body=text_body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=list(to),
            reply_to=list(reply_to) if reply_to else None,
        )
        if html_body:
            message.attach_alternative(html_body, "text/html")
        message.send(fail_silently=False)
    except Exception:  # noqa: BLE001 — never break submit on email errors
        logger.exception("Failed to send email to %s", list(to))


def notify_admin(subject: str, text_body: str, html_body: str | None = None) -> None:
    send_email(
        subject=f"[KaleSec] {subject}",
        text_body=text_body,
        html_body=html_body,
        to=[settings.ADMIN_NOTIFICATION_EMAIL],
    )


def confirm_to_user(*, to_email: str, subject: str, text_body: str, html_body: str | None = None) -> None:
    send_email(
        subject=subject,
        text_body=text_body,
        html_body=html_body,
        to=[to_email],
    )
