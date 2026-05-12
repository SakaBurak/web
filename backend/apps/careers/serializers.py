from rest_framework import serializers

from .models import Application, Job


class JobListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = (
            "id",
            "slug",
            "title",
            "department",
            "location",
            "location_type",
            "employment_type",
            "is_open",
        )


class JobDetailSerializer(JobListSerializer):
    class Meta(JobListSerializer.Meta):
        fields = JobListSerializer.Meta.fields + (
            "description",
            "requirements",
            "nice_to_have",
        )


class ApplicationCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Application
        fields = (
            "id",
            "full_name",
            "email",
            "phone",
            "cv_file",
            "cover_letter",
            "linkedin",
        )
        read_only_fields = ("id",)
