from rest_framework import serializers

from .models import Message


class ContactSubmitSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = ("id", "full_name", "email", "phone", "company", "subject", "body")
        read_only_fields = ("id",)
