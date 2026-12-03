from django.urls import include, path
from api.views import health, login, register
urlpatterns = [path("", include("django_prometheus.urls")), path("health/", health), path("api/auth/register/", register), path("api/auth/login/", login)]
