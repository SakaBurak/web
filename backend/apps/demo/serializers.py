from rest_framework import serializers

from .models import Request


class DemoRequestSubmitSerializer(serializers.ModelSerializer):
    class Meta:
        model = Request
        fields = (
            "id",
            "company",
            "contact_name",
            "role",
            "email",
            "phone",
            "sector",
            "project_size",
            "interest",
            "brief",
        )
        read_only_fields = ("id",)
