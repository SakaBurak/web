from django.db import models

from core.models import TimeStampedModel


class Request(TimeStampedModel):
    SECTOR_CHOICES = [
        ("defense", "Savunma Sanayi"),
        ("finance", "Finans / Bankacılık"),
        ("government", "Kamu / Devlet"),
        ("energy", "Enerji"),
        ("blockchain", "Blockchain / Web3"),
        ("technology", "Teknoloji"),
        ("other", "Diğer"),
    ]
    PROJECT_SIZE_CHOICES = [
        ("small", "Küçük (< 50K USD)"),
        ("medium", "Orta (50K — 250K USD)"),
        ("large", "Büyük (250K — 1M USD)"),
        ("enterprise", "Kurumsal (1M+ USD)"),
    ]
    INTEREST_CHOICES = [
        ("blockchain", "Blockchain Güvenliği"),
        ("ai", "AI / ML Güvenliği"),
        ("defense", "Savunma Sistemleri"),
        ("audit", "Güvenlik Denetimi"),
        ("other", "Diğer"),
    ]

    company = models.CharField(max_length=200)
    contact_name = models.CharField(max_length=160)
    role = models.CharField(max_length=120, blank=True)
    email = models.EmailField()
    phone = models.CharField(max_length=40, blank=True)
    sector = models.CharField(max_length=20, choices=SECTOR_CHOICES, default="defense")
    project_size = models.CharField(
        max_length=20, choices=PROJECT_SIZE_CHOICES, default="medium"
    )
    interest = models.CharField(
        max_length=20, choices=INTEREST_CHOICES, default="blockchain"
    )
    brief = models.TextField()
    is_handled = models.BooleanField(default=False)

    class Meta:
        ordering = ("-created_at",)
        verbose_name = "Demo Talebi"
        verbose_name_plural = "Demo Talepleri"

    def __str__(self) -> str:  # pragma: no cover
        return f"{self.company} — {self.contact_name}"
