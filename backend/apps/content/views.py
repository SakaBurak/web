from rest_framework import viewsets

from core.language import resolve_language, use_language

from .models import Service, Solution
from .serializers import (
    ServiceSerializer,
    SolutionDetailSerializer,
    SolutionListSerializer,
)


class LanguageAwareViewSet(viewsets.ReadOnlyModelViewSet):
    """Activates the request's language so modeltranslation returns TR/EN copy."""

    def list(self, request, *args, **kwargs):
        with use_language(resolve_language(request)):
            return super().list(request, *args, **kwargs)

    def retrieve(self, request, *args, **kwargs):
        with use_language(resolve_language(request)):
            return super().retrieve(request, *args, **kwargs)


class SolutionViewSet(LanguageAwareViewSet):
    queryset = Solution.objects.filter(is_active=True).prefetch_related("services")
    lookup_field = "slug"
    filterset_fields = ("category",)
    ordering_fields = ("order", "id")
    search_fields = ("title", "summary")

    def get_serializer_class(self):
        if self.action == "list":
            return SolutionListSerializer
        return SolutionDetailSerializer


class ServiceViewSet(LanguageAwareViewSet):
    queryset = Service.objects.filter(is_active=True).select_related("solution")
    serializer_class = ServiceSerializer
    lookup_field = "slug"
    filterset_fields = ("solution",)
    ordering_fields = ("order", "id")
    search_fields = ("title", "summary")
