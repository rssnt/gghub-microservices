from django.urls import path

from .views import (
    add_favorite,
    api_home,
    list_favorites,
    login,
    register,
    remove_favorite,
    update_favorite,
)


urlpatterns = [
    path(
        "",
        api_home,
    ),

    path(
        "favorites/",
        list_favorites,
    ),

    path(
        "favorites/add/",
        add_favorite,
    ),

    path(
        "favorites/<int:favorite_id>/update/",
        update_favorite,
    ),

    path(
        "favorites/<int:favorite_id>/",
        remove_favorite,
    ),

    path(
        "register/",
        register,
    ),

    path(
        "login/",
        login,
    ),
]