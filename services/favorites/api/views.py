import jwt
from django.conf import settings
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Favorite
from .serializers import FavoriteCreateSerializer, FavoriteSerializer, FavoriteUpdateSerializer

def token_user(request):
    header = request.headers.get("Authorization", "")
    if not header.startswith("Bearer "):
        return None
    try:
        return int(jwt.decode(header[7:], settings.JWT_SECRET, algorithms=["HS256"])["user_id"])
    except (jwt.InvalidTokenError, KeyError, TypeError, ValueError):
        return None

def auth_error():
    return Response({"error": "Token inválido ou ausente."}, status=status.HTTP_401_UNAUTHORIZED)

@api_view(["GET"])
def health(request):
    return Response({"status": "ok"})

@api_view(["GET"])
def list_favorites(request):
    user_id = token_user(request)
    if user_id is None: return auth_error()
    return Response(FavoriteSerializer(Favorite.objects.filter(user_id=user_id), many=True).data)

@api_view(["POST"])
def add_favorite(request):
    user_id = token_user(request)
    if user_id is None: return auth_error()
    serializer = FavoriteCreateSerializer(data=request.data)
    if serializer.is_valid():
        favorite = serializer.save(user_id=user_id)
        return Response({"message": "Jogo adicionado aos favoritos!", "favorite": FavoriteSerializer(favorite).data}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(["PATCH"])
def update_favorite(request, favorite_id):
    user_id = token_user(request)
    if user_id is None: return auth_error()
    favorite = Favorite.objects.filter(id=favorite_id, user_id=user_id).first()
    if favorite is None: return Response({"error": "Favorito não encontrado."}, status=status.HTTP_404_NOT_FOUND)
    serializer = FavoriteUpdateSerializer(favorite, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Avaliação atualizada com sucesso!", "favorite": FavoriteSerializer(favorite).data})
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(["DELETE"])
def remove_favorite(request, favorite_id):
    user_id = token_user(request)
    if user_id is None: return auth_error()
    favorite = Favorite.objects.filter(id=favorite_id, user_id=user_id).first()
    if favorite is None: return Response({"error": "Favorito não encontrado."}, status=status.HTTP_404_NOT_FOUND)
    favorite.delete()
    return Response({"message": "Jogo removido dos favoritos!"})
