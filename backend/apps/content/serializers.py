from rest_framework import serializers

from .models import Service, Solution


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = (
            "id",
            "slug",
            "title",
            "summary",
            "body",
            "icon",
            "order",
            "solution",
        )


class SolutionListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Solution
        fields = (
            "id",
            "slug",
            "category",
            "title",
            "summary",
            "icon",
            "accent_color",
            "order",
        )


class SolutionDetailSerializer(serializers.ModelSerializer):
    services = ServiceSerializer(many=True, read_only=True)

    class Meta:
        model = Solution
        fields = (
            "id",
            "slug",
            "category",
            "title",
            "summary",
            "body",
            "icon",
            "accent_color",
            "order",
            "services",
        )
