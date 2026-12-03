from datetime import datetime, timedelta, timezone
import jwt
from django.conf import settings
from django.contrib.auth.hashers import check_password, make_password
from django.contrib.auth.models import User
from django.db import IntegrityError
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

@api_view(["GET"])
def health(request):
    return Response({"status": "ok"})

@api_view(["POST"])
def register(request):
    username, email, password = request.data.get("username", ""), request.data.get("email", ""), request.data.get("password", "")
    if not username or not password:
        return Response({"error": "Username e senha são obrigatórios."}, status=status.HTTP_400_BAD_REQUEST)
    try:
        User.objects.create(username=username, email=email, password=make_password(password))
    except IntegrityError:
        return Response({"username": ["Este nome de usuário já está em uso."]}, status=status.HTTP_400_BAD_REQUEST)
    return Response({"message": "Usuário criado com sucesso!"}, status=status.HTTP_201_CREATED)

@api_view(["POST"])
def login(request):
    user = User.objects.filter(username=request.data.get("username", "")).first()
    if not user or not check_password(request.data.get("password", ""), user.password):
        return Response({"error": "Usuário ou senha inválidos."}, status=status.HTTP_401_UNAUTHORIZED)
    token = jwt.encode({"user_id": user.id, "exp": datetime.now(timezone.utc) + timedelta(hours=1)}, settings.JWT_SECRET, algorithm="HS256")
    return Response({"message": "Login realizado com sucesso!", "username": user.username, "email": user.email, "user_id": user.id, "token": token})
