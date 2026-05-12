"""Content models: Solutions and Services published on the marketing site."""
from django.db import models
from django.utils.text import slugify

from core.models import TimeStampedModel


class Solution(TimeStampedModel):
    """A high-level offering area: Blockchain, AI Security, Defense Systems, etc."""

    SLUG_CHOICES = [
        ("blockchain", "Blockchain"),
        ("ai", "AI"),
        ("defense", "Defense"),
    ]

    slug = models.SlugField(max_length=80, unique=True)
    category = models.CharField(max_length=20, choices=SLUG_CHOICES, default="blockchain")
    title = models.CharField(max_length=160)
    summary = models.CharField(max_length=320)
    body = models.TextField(blank=True)
    icon = models.CharField(max_length=40, default="shield", help_text="Lucide icon name")
    accent_color = models.CharField(
        max_length=20,
        default="silver",
        help_text="Tema aksanı: silver | blue | steel",
    )
    order = models.PositiveSmallIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ("order", "id")
        verbose_name = "Çözüm"
        verbose_name_plural = "Çözümler"

    def __str__(self) -> str:  # pragma: no cover
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)[:80]
        super().save(*args, **kwargs)


class Service(TimeStampedModel):
    """A specific service offered under one of the broad solution areas."""

    slug = models.SlugField(max_length=80, unique=True)
    title = models.CharField(max_length=160)
    summary = models.CharField(max_length=320)
    body = models.TextField(blank=True)
    icon = models.CharField(max_length=40, default="lock")
    solution = models.ForeignKey(
        Solution,
        on_delete=models.SET_NULL,
        related_name="services",
        null=True,
        blank=True,
    )
    order = models.PositiveSmallIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ("order", "id")
        verbose_name = "Hizmet"
        verbose_name_plural = "Hizmetler"

    def __str__(self) -> str:  # pragma: no cover
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)[:80]
        super().save(*args, **kwargs)
