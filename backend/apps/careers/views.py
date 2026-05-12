from django.shortcuts import get_object_or_404
from rest_framework import generics, status
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.response import Response

from apps.content.views import LanguageAwareViewSet
from core.email import notify_admin

from .models import Application, Job
from .serializers import (
    ApplicationCreateSerializer,
    JobDetailSerializer,
    JobListSerializer,
)


class JobViewSet(LanguageAwareViewSet):
    queryset = Job.objects.filter(is_open=True)
    lookup_field = "slug"
    filterset_fields = ("department", "location_type", "employment_type")
    ordering_fields = ("order", "created_at")
    search_fields = ("title", "department", "description")

    def get_serializer_class(self):
        if self.action == "list":
            return JobListSerializer
        return JobDetailSerializer


class JobApplicationCreateView(generics.CreateAPIView):
    serializer_class = ApplicationCreateSerializer
    parser_classes = (MultiPartParser, FormParser)

    def create(self, request, *args, **kwargs):
        job = get_object_or_404(Job, slug=kwargs["slug"], is_open=True)
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        application: Application = serializer.save(job=job)

        notify_admin(
            subject=f"Yeni başvuru — {job.title}",
            text_body=(
                f"Aday: {application.full_name}\n"
                f"E-posta: {application.email}\n"
                f"Telefon: {application.phone}\n"
                f"LinkedIn: {application.linkedin}\n\n"
                f"Pozisyon: {job.title} ({job.department})\n\n"
                f"Ön yazı:\n{application.cover_letter}\n"
            ),
        )
        return Response(serializer.data, status=status.HTTP_201_CREATED)
