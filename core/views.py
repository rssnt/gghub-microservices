from django.contrib.auth import authenticate

from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Favorite
from .serializers import (
    FavoriteCreateSerializer,
    FavoriteSerializer,
    FavoriteUpdateSerializer,
    RegisterSerializer,
)


@api_view(["GET"])
def api_home(request):
    return Response({
        "message": "GGHub API funcionando!"
    })


@api_view(["GET"])
def list_favorites(request):
    user_id = request.GET.get("user_id")

    if not user_id:
        return Response(
            {
                "error":
                "O user_id é obrigatório."
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    favorites = Favorite.objects.filter(
        user_id=user_id
    )

    serializer = FavoriteSerializer(
        favorites,
        many=True,
    )

    return Response(serializer.data)


@api_view(["POST"])
def add_favorite(request):
    serializer = FavoriteCreateSerializer(
        data=request.data
    )

    if serializer.is_valid():
        serializer.save()

        return Response(
            {
                "message":
                "Jogo adicionado aos favoritos!"
            },
            status=status.HTTP_201_CREATED,
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST,
    )


@api_view(["PATCH"])
def update_favorite(
    request,
    favorite_id,
):
    try:
        favorite = Favorite.objects.get(
            id=favorite_id
        )
    except Favorite.DoesNotExist:
        return Response(
            {
                "error":
                "Favorito não encontrado."
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    serializer = FavoriteUpdateSerializer(
        favorite,
        data=request.data,
        partial=True,
    )

    if serializer.is_valid():
        serializer.save()

        return Response({
            "message":
            "Avaliação atualizada com sucesso!",
            "favorite":
            FavoriteSerializer(favorite).data,
        })

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST,
    )


@api_view(["DELETE"])
def remove_favorite(
    request,
    favorite_id,
):
    try:
        favorite = Favorite.objects.get(
            id=favorite_id
        )
    except Favorite.DoesNotExist:
        return Response(
            {
                "error":
                "Favorito não encontrado."
            },
            status=status.HTTP_404_NOT_FOUND,
        )

    favorite.delete()

    return Response({
        "message":
        "Jogo removido dos favoritos!"
    })


@api_view(["POST"])
def register(request):
    serializer = RegisterSerializer(
        data=request.data
    )

    if serializer.is_valid():
        serializer.save()

        return Response(
            {
                "message":
                "Usuário criado com sucesso!"
            },
            status=status.HTTP_201_CREATED,
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST,
    )


@api_view(["POST"])
def login(request):
    username = request.data.get(
        "username"
    )

    password = request.data.get(
        "password"
    )

    user = authenticate(
        username=username,
        password=password,
    )

    if user is not None:
        return Response({
            "message": "Login realizado com sucesso!",
            "username": user.username,
            "email": user.email,
            "user_id": user.id,
        })

    return Response(
        {
            "error":
            "Usuário ou senha inválidos."
        },
        status=status.HTTP_401_UNAUTHORIZED,
    )