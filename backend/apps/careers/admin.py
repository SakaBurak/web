from django.contrib import admin
from modeltranslation.admin import TranslationAdmin

from .models import Application, Job


@admin.register(Job)
class JobAdmin(TranslationAdmin):
    list_display = ("title", "department", "location_type", "employment_type", "is_open", "order")
    list_filter = ("is_open", "location_type", "employment_type")
    search_fields = ("title", "department", "description")
    prepopulated_fields = {"slug": ("title",)}
    list_editable = ("is_open", "order")


@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = ("full_name", "job", "email", "created_at")
    search_fields = ("full_name", "email")
    list_filter = ("job",)
    readonly_fields = ("created_at", "updated_at")
