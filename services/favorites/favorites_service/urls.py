from django.urls import include, path
from api import views
urlpatterns = [path("", include("django_prometheus.urls")), path("health/", views.health), path("api/favorites/", views.list_favorites), path("api/favorites/add/", views.add_favorite), path("api/favorites/<int:favorite_id>/update/", views.update_favorite), path("api/favorites/<int:favorite_id>/", views.remove_favorite)]
