from rest_framework import serializers
from .models import Favorite
class FavoriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Favorite
        fields = "__all__"
class FavoriteCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Favorite
        fields = ["game_id", "game_title", "thumbnail", "genre", "platform"]
class FavoriteUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Favorite
        fields = ["rating", "comment"]
