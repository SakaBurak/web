"""Shared base models used across KaleSec apps."""
from django.db import models


class TimeStampedModel(models.Model):
    """Adds self-managed `created_at` and `updated_at` fields."""

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True
        ordering = ("-created_at",)
