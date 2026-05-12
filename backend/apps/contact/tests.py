"""Tests for the contact form submit flow."""
import pytest
from django.core import mail

from apps.contact.models import Message


@pytest.mark.django_db
class TestContactSubmit:
    payload = {
        "full_name": "Ada Lovelace",
        "email": "ada@example.com",
        "phone": "+90 555 000 0000",
        "company": "Analytical Engines",
        "subject": "Demo Request",
        "body": "We are interested in a security audit.",
    }

    def test_creates_message_in_db(self, api_client):
        response = api_client.post("/api/v1/contact/", self.payload, format="json")

        assert response.status_code == 201
        assert Message.objects.count() == 1
        message = Message.objects.first()
        assert message.email == "ada@example.com"
        assert not message.is_handled

    def test_sends_admin_and_user_emails(self, api_client):
        api_client.post("/api/v1/contact/", self.payload, format="json")

        assert len(mail.outbox) == 2
        recipients = {recipient for email in mail.outbox for recipient in email.to}
        assert "ada@example.com" in recipients

    def test_validation_rejects_invalid_email(self, api_client):
        bad = {**self.payload, "email": "not-an-email"}

        response = api_client.post("/api/v1/contact/", bad, format="json")

        assert response.status_code == 400
        assert Message.objects.count() == 0
