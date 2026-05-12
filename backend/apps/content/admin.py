from django.contrib import admin
from modeltranslation.admin import TranslationAdmin

from .models import Service, Solution


@admin.register(Solution)
class SolutionAdmin(TranslationAdmin):
    list_display = ("title", "category", "order", "is_active", "updated_at")
    list_filter = ("category", "is_active")
    search_fields = ("title", "summary", "slug")
    prepopulated_fields = {"slug": ("title",)}
    list_editable = ("order", "is_active")


@admin.register(Service)
class ServiceAdmin(TranslationAdmin):
    list_display = ("title", "solution", "order", "is_active", "updated_at")
    list_filter = ("is_active", "solution")
    search_fields = ("title", "summary", "slug")
    prepopulated_fields = {"slug": ("title",)}
    list_editable = ("order", "is_active")
