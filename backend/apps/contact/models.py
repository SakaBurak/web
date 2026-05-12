from django.db import models

from core.models import TimeStampedModel


class Message(TimeStampedModel):
    full_name = models.CharField(max_length=160)
    email = models.EmailField()
    phone = models.CharField(max_length=40, blank=True)
    company = models.CharField(max_length=160, blank=True)
    subject = models.CharField(max_length=200)
    body = models.TextField()
    is_handled = models.BooleanField(default=False)

    class Meta:
        ordering = ("-created_at",)
        verbose_name = "İletişim Mesajı"
        verbose_name_plural = "İletişim Mesajları"

    def __str__(self) -> str:  # pragma: no cover
        return f"{self.full_name} — {self.subject}"
