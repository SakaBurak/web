"""Career listings and applications."""
from django.db import models
from django.utils.text import slugify

from core.models import TimeStampedModel


class Job(TimeStampedModel):
    EMPLOYMENT_CHOICES = [
        ("full_time", "Tam Zamanlı"),
        ("part_time", "Yarı Zamanlı"),
        ("contract", "Sözleşmeli"),
        ("intern", "Stajyer"),
    ]
    LOCATION_CHOICES = [
        ("remote", "Uzaktan"),
        ("hybrid", "Hibrit"),
        ("on_site", "Ofis"),
    ]

    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True)
    department = models.CharField(max_length=120)
    location = models.CharField(max_length=160, default="İstanbul, Türkiye")
    location_type = models.CharField(max_length=20, choices=LOCATION_CHOICES, default="hybrid")
    employment_type = models.CharField(
        max_length=20, choices=EMPLOYMENT_CHOICES, default="full_time"
    )
    description = models.TextField()
    requirements = models.TextField(blank=True)
    nice_to_have = models.TextField(blank=True)
    is_open = models.BooleanField(default=True)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ("order", "-created_at")
        verbose_name = "İş İlanı"
        verbose_name_plural = "İş İlanları"

    def __str__(self) -> str:  # pragma: no cover
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)[:220]
        super().save(*args, **kwargs)


class Application(TimeStampedModel):
    job = models.ForeignKey(Job, on_delete=models.CASCADE, related_name="applications")
    full_name = models.CharField(max_length=160)
    email = models.EmailField()
    phone = models.CharField(max_length=40, blank=True)
    cv_file = models.FileField(upload_to="cv/")
    cover_letter = models.TextField(blank=True)
    linkedin = models.URLField(blank=True)

    class Meta:
        ordering = ("-created_at",)
        verbose_name = "Başvuru"
        verbose_name_plural = "Başvurular"

    def __str__(self) -> str:  # pragma: no cover
        return f"{self.full_name} → {self.job.title}"
