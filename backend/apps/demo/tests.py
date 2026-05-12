"""Tests for the demo request submit flow."""
import pytest
from django.core import mail

from apps.demo.models import Request as DemoRequest


@pytest.mark.django_db
class TestDemoSubmit:
    payload = {
        "company": "Acme Defense",
        "contact_name": "Grace Hopper",
        "role": "CISO",
        "email": "grace@acme.test",
        "phone": "+90 312 000 0000",
        "sector": "defense",
        "project_size": "large",
        "interest": "blockchain",
        "brief": "We need an audit for our internal token bridge.",
    }

    def test_creates_request_and_emails(self, api_client):
        response = api_client.post("/api/v1/demo/", self.payload, format="json")

        assert response.status_code == 201
        assert DemoRequest.objects.count() == 1
        assert len(mail.outbox) == 2

    def test_brief_minimum_length_enforced(self, api_client):
        bad = {**self.payload, "brief": ""}

        response = api_client.post("/api/v1/demo/", bad, format="json")

        assert response.status_code == 400
        assert DemoRequest.objects.count() == 0
