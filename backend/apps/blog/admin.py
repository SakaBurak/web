from django.contrib import admin
from modeltranslation.admin import TranslationAdmin

from .models import Category, Post, Tag


@admin.register(Category)
class CategoryAdmin(TranslationAdmin):
    list_display = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Tag)
class TagAdmin(TranslationAdmin):
    list_display = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Post)
class PostAdmin(TranslationAdmin):
    list_display = ("title", "category", "is_published", "published_at")
    list_filter = ("is_published", "category", "tags")
    search_fields = ("title", "excerpt", "body")
    prepopulated_fields = {"slug": ("title",)}
    filter_horizontal = ("tags",)
    list_editable = ("is_published",)
    date_hierarchy = "published_at"
