from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
class Favorite(models.Model):
    user_id = models.IntegerField()
    game_id = models.IntegerField()
    game_title = models.CharField(max_length=200)
    thumbnail = models.URLField()
    genre = models.CharField(max_length=100)
    platform = models.CharField(max_length=100)
    rating = models.PositiveSmallIntegerField(default=0, validators=[MinValueValidator(0), MaxValueValidator(5)])
    comment = models.CharField(max_length=500, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta:
        unique_together = ("user_id", "game_id")
