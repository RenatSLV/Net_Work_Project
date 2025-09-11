from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class LoginSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        username_or_email = attrs.get("username")  # ⚡️ используем стандартное поле
        password = attrs.get("password")

        # Пробуем как username
        user = authenticate(username=username_or_email, password=password)

        # Если не найден — пробуем как email
        if user is None:
            try:
                u = User.objects.get(email__iexact=username_or_email)
                user = authenticate(username=u.username, password=password)
            except User.DoesNotExist:
                user = None

        if user is None:
            raise serializers.ValidationError({"detail": "Неверные данные для входа"})

        refresh = self.get_token(user)
        data = {
            "refresh": str(refresh),
            "access": str(refresh.access_token),
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email
            }
        }
        return data
