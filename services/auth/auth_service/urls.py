from django.urls import path
from api.views import health, login, register
urlpatterns = [path("health/", health), path("api/auth/register/", register), path("api/auth/login/", login)]
