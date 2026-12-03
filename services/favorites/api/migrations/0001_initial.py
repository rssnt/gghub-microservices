from django.db import migrations, models
import django.core.validators

class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [migrations.CreateModel(name="Favorite", fields=[("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")), ("user_id", models.IntegerField()), ("game_id", models.IntegerField()), ("game_title", models.CharField(max_length=200)), ("thumbnail", models.URLField()), ("genre", models.CharField(max_length=100)), ("platform", models.CharField(max_length=100)), ("rating", models.PositiveSmallIntegerField(default=0, validators=[django.core.validators.MinValueValidator(0), django.core.validators.MaxValueValidator(5)])), ("comment", models.CharField(blank=True, default="", max_length=500)), ("created_at", models.DateTimeField(auto_now_add=True))], options={"unique_together": {("user_id", "game_id")}})]
