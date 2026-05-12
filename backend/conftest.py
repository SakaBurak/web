"""Project-wide pytest fixtures."""
import pytest
from rest_framework.test import APIClient


@pytest.fixture
def api_client() -> APIClient:
    return APIClient()


@pytest.fixture(autouse=True)
def use_in_memory_email(settings):
    """Capture sent emails in `django.core.mail.outbox` instead of hitting SMTP."""
    settings.EMAIL_BACKEND = "django.core.mail.backends.locmem.EmailBackend"
    return settings
