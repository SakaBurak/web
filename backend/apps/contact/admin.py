from django.contrib import admin

from .models import Message


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ("full_name", "email", "subject", "is_handled", "created_at")
    list_filter = ("is_handled",)
    search_fields = ("full_name", "email", "subject", "body")
    readonly_fields = ("created_at", "updated_at")
    list_editable = ("is_handled",)
