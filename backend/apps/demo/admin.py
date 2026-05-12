from django.contrib import admin

from .models import Request


@admin.register(Request)
class DemoRequestAdmin(admin.ModelAdmin):
    list_display = (
        "company",
        "contact_name",
        "email",
        "sector",
        "project_size",
        "interest",
        "is_handled",
        "created_at",
    )
    list_filter = ("is_handled", "sector", "project_size", "interest")
    search_fields = ("company", "contact_name", "email", "brief")
    readonly_fields = ("created_at", "updated_at")
    list_editable = ("is_handled",)
