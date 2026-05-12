from rest_framework import serializers

from .models import Member


class MemberSerializer(serializers.ModelSerializer):
    photo = serializers.ImageField(read_only=True)

    class Meta:
        model = Member
        fields = (
            "id",
            "name",
            "role",
            "bio",
            "photo",
            "linkedin",
            "twitter",
            "github",
            "order",
        )
