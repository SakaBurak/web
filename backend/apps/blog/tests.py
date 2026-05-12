"""Tests for the blog API."""
import pytest
from django.utils import timezone

from apps.blog.models import Category, Post


@pytest.mark.django_db
class TestBlogApi:
    def test_unpublished_posts_are_hidden(self, api_client):
        cat = Category.objects.create(name="News", slug="news")
        Post.objects.create(
            title="Visible",
            slug="visible",
            body="x",
            is_published=True,
            published_at=timezone.now(),
            category=cat,
        )
        Post.objects.create(
            title="Draft",
            slug="draft",
            body="x",
            is_published=False,
            published_at=timezone.now(),
            category=cat,
        )

        response = api_client.get("/api/v1/blog/")

        slugs = [item["slug"] for item in response.json()["results"]]
        assert "visible" in slugs
        assert "draft" not in slugs

    def test_post_detail_returns_body(self, api_client):
        post = Post.objects.create(
            title="A long article",
            slug="a-long-article",
            body="long body content",
            published_at=timezone.now(),
        )

        response = api_client.get(f"/api/v1/blog/{post.slug}/")

        assert response.status_code == 200
        assert response.json()["body"] == "long body content"
