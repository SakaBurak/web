from apps.content.views import LanguageAwareViewSet

from .models import Post
from .serializers import PostDetailSerializer, PostListSerializer


class PostViewSet(LanguageAwareViewSet):
    queryset = (
        Post.objects.filter(is_published=True)
        .select_related("category")
        .prefetch_related("tags")
    )
    lookup_field = "slug"
    filterset_fields = ("category__slug", "tags__slug")
    ordering_fields = ("published_at",)
    search_fields = ("title", "excerpt", "body")

    def get_serializer_class(self):
        if self.action == "list":
            return PostListSerializer
        return PostDetailSerializer
