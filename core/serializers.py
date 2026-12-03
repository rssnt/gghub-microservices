from django.contrib.auth.models import User
from rest_framework import serializers

from .models import Favorite


class FavoriteSerializer(
    serializers.ModelSerializer
):
    class Meta:
        model = Favorite
        fields = "__all__"


class FavoriteCreateSerializer(
    serializers.ModelSerializer
):
    class Meta:
        model = Favorite
        fields = [
            "user",
            "game_id",
            "game_title",
            "thumbnail",
            "genre",
            "platform",
        ]


class FavoriteUpdateSerializer(
    serializers.ModelSerializer
):
    class Meta:
        model = Favorite
        fields = [
            "rating",
            "comment",
        ]


class RegisterSerializer(
    serializers.ModelSerializer
):
    password = serializers.CharField(
        write_only=True
    )

    class Meta:
        model = User
        fields = [
            "username",
            "email",
            "password",
        ]

    def create(self, validated_data):
        return User.objects.create_user(
            username=validated_data[
                "username"
            ],
            email=validated_data["email"],
            password=validated_data[
                "password"
            ],
        )