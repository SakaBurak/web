"""Language utilities for DRF views with django-modeltranslation."""
from __future__ import annotations

from contextlib import contextmanager
from typing import Iterator

from django.utils import translation


def resolve_language(request) -> str:
    """Pick a language from `?lang=`, `Accept-Language`, or fallback to TR."""
    raw = (request.query_params.get("lang") or "").lower().strip()
    if raw in ("tr", "en"):
        return raw

    accept = (request.headers.get("Accept-Language") or "").lower()
    if accept.startswith("en"):
        return "en"
    return "tr"


@contextmanager
def use_language(language: str) -> Iterator[None]:
    """Temporarily activate `language` for the lifetime of the context."""
    previous = translation.get_language()
    try:
        translation.activate(language)
        yield
    finally:
        translation.activate(previous or "tr")
