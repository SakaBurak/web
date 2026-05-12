"""Team member models."""
from django.db import models

from core.models import TimeStampedModel


class Member(TimeStampedModel):
    name = models.CharField(max_length=120)
    role = models.CharField(max_length=160)
    bio = models.TextField(blank=True)
    photo = models.ImageField(upload_to="team/", blank=True, null=True)
    linkedin = models.URLField(blank=True)
    twitter = models.URLField(blank=True)
    github = models.URLField(blank=True)
    order = models.PositiveSmallIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ("order", "id")
        verbose_name = "Ekip Üyesi"
        verbose_name_plural = "Ekip"

    def __str__(self) -> str:  # pragma: no cover
        return f"{self.name} — {self.role}"
