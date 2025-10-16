import random
from datetime import timedelta

from django.shortcuts import render, get_object_or_404
from django.contrib.auth.models import User
from django.utils.timezone import now
from django.core.mail import send_mail
from django.core.exceptions import ObjectDoesNotExist

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.serializers import ModelSerializer
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser

from core.models import Profile, Post, Comment, Follow, Message, Video, Favorite
from core.serializers import (
    ProfileSerializer, PostSerializer, CommentSerializer, 
    FollowSerializer, MessageSerializer, VideoSerializer, FavoriteSerializer
)
from core.models import PasswordResetCode
from core.permissions import IsAuthorOrReadOnly


class RegisterSerializer(ModelSerializer):

    
    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'username', 'email', 'password']
        extra_kwargs = {'password': {'write_only': True}}
    
    def create(self, validated_data):
        user = User.objects.create_user(
            first_name=validated_data['first_name'],    
            last_name=validated_data['last_name'],    
            username=validated_data['username'],    
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user
    

class RegisterView(generics.CreateAPIView):
    permission_classes = [AllowAny]
    queryset = User.objects.all()
    serializer_class = RegisterSerializer


# --- Профили ---
class ProfileViewSet(viewsets.ModelViewSet):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    parser_classes = [MultiPartParser, FormParser]

    @action(detail=False, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def me(self, request):
        """Получить свой профиль"""
        try:
            profile = request.user.profile
            serializer = self.get_serializer(profile)
            return Response(serializer.data)
        except ObjectDoesNotExist:
            # Если профиля нет — возвращаем None или пустой словарь
            return Response(None, status=status.HTTP_200_OK)

    @action(detail=False, methods=['post'])
    def create_profile(self, request):
        """Создание профиля для пользователя"""
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['put', 'patch'])
    def update_profile(self, request):
        """Обновление профиля пользователя"""
        try:
            profile = self.get_queryset().get(user=request.user)
        except ObjectDoesNotExist:
            return Response({"detail": "Профиль не найден"}, status=status.HTTP_404_NOT_FOUND)
        
        serializer = self.get_serializer(profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# --- Посты ---
class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all().order_by('-created_at')
    serializer_class = PostSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

    @action(detail=True, methods=['post'])
    def like(self, request, pk=None):
        post = self.get_object()
        post.likes.add(request.user)
        return Response({"status": "liked"})

    @action(detail=True, methods=['post'])
    def unlike(self, request, pk=None):
        post = self.get_object()
        post.likes.remove(request.user)
        return Response({"status": "unliked"})

    @action(detail=False, methods=['get'])
    def my_posts(self, request):
        """Мои посты"""
        posts = Post.objects.filter(author=request.user)
        serializer = self.get_serializer(posts, many=True)
        return Response(serializer.data)

# --- Комментарии ---
class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.all().order_by('-created_at')
    serializer_class = CommentSerializer
    permission_classes = [IsAuthorOrReadOnly]

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context.update({'request': self.request})
        return context

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

    @action(detail=True, methods=['post'])
    def like(self, request, pk=None):
        comment = self.get_object()
        comment.likes.add(request.user)
        return Response({"status": "liked"})

    @action(detail=True, methods=['post'])
    def unlike(self, request, pk=None):
        comment = self.get_object()
        comment.likes.remove(request.user)
        return Response({"status": "unliked"})

    @action(detail=False, methods=['get'])
    def post_comments(self, request):
        """Комментарии конкретного поста"""
        post_id = request.query_params.get('post_id')
        comments = Comment.objects.filter(post_id=post_id).order_by('-created_at')
        serializer = self.get_serializer(comments, many=True)
        return Response(serializer.data)

# --- Подписки ---
class FollowViewSet(viewsets.ModelViewSet):
    queryset = Follow.objects.all()
    serializer_class = FollowSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(follower=self.request.user)

    @action(detail=False, methods=['post'])
    def follow(self, request):
        user_id = request.data.get('user_id')
        if user_id == request.user.id:
            return Response({"error": "Нельзя подписаться на себя"}, status=400)
        follow, created = Follow.objects.get_or_create(follower=request.user, following_id=user_id)
        if created:
            return Response({"status": "подписка добавлена"})
        return Response({"status": "уже подписаны"})

    @action(detail=False, methods=['post'])
    def unfollow(self, request):
        user_id = request.data.get('user_id')
        Follow.objects.filter(follower=request.user, following_id=user_id).delete()
        return Response({"status": "подписка удалена"})

    @action(detail=False, methods=['get'])
    def my_followers(self, request):
        followers = Follow.objects.filter(following=request.user)
        serializer = self.get_serializer(followers, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def my_following(self, request):
        following = Follow.objects.filter(follower=request.user)
        serializer = self.get_serializer(following, many=True)
        return Response(serializer.data)

# --- Сообщения ---
class MessageViewSet(viewsets.ModelViewSet):
    queryset = Message.objects.all().order_by('-created_at')
    serializer_class = MessageSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(sender=self.request.user)

    @action(detail=False, methods=['get'])
    def inbox(self, request):
        messages = Message.objects.filter(receiver=request.user)
        serializer = self.get_serializer(messages, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def sent(self, request):
        messages = Message.objects.filter(sender=request.user)
        serializer = self.get_serializer(messages, many=True)
        return Response(serializer.data)
    
    
class RequestPasswordResetView(APIView):
    def post(self, request):
        email = request.data.get('email')
        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({'error': 'Пользователя с таким Email нет'}, status=status.HTTP_404_NOT_FOUND)
        
        code = str(random.randint(100000, 999999))
        PasswordResetCode.objects.create(
            user=user,
            code=code,
            expires_at=now() + timedelta(minutes=10)
        )
        
        send_mail(
            subject="🔐 Восстановление пароля — NAME",
            message=(
                f"Здравствуйте, {user.first_name or user.username}!\n\n"
                f"Вы запросили восстановление пароля для своей учетной записи в NAME.\n\n"
                f"Ваш код для восстановления: {code}\n\n"
                f"⚠️ Код действителен в течение 10 минут.\n"
                f"Если вы не запрашивали восстановление пароля, просто проигнорируйте это письмо.\n\n"
                f"С уважением,\n"
                f"Команда NAME"
            ),
            from_email="NAME@mail.com",
            recipient_list=[email]
        )
        
        return Response({'message': "Сообщение отправлено"})

    
    
class VirifyCodeView(APIView):
    def post (self, request):
        email = request.data.get('email')
        code = request.data.get('code')
        
        try:
            user = User.objects.get(email=email)
            reset_code = PasswordResetCode.objects.filter(user=user, code=code).last()
            
            if not reset_code or reset_code.expires_at < now():
                return Response({'error': 'Код неверный или уже не действительный'}, status=status.HTTP_400_BAD_REQUEST)
            
            return Response({'message': "Код верный"})
        
        except User.DoesNotExist:
            return Response({"error": 'Пользователь не найден с таким Email'}, status=status.HTTP_404_NOT_FOUND)
        
        
class ResetPasswordView(APIView):
    def post(self, request):
        email = request.data.get('email')
        code = request.data.get('code')
        new_password = request.data.get('new_password')
        
        try: 
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({'error': "Пользователь не найден с таким Email"}, status=status.HTTP_404_NOT_FOUND)
        
        try:
            reset_code = PasswordResetCode.objects.get(user=user, code=code)
        except PasswordResetCode.DoesNotExist:
            return Response({'error': "Код не валидный"}, status=status.HTTP_400_BAD_REQUEST)
        
        if reset_code.expires_at < now():
            return Response({'error': 'Код уже не действителен'}, status=status.HTTP_400_BAD_REQUEST)
        
        if len(new_password) < 6:
            return Response({'error': "Пароль должен быть больше 6 символов"})
        
        user.set_password(new_password)
        user.save()
        
        reset_code.delete()
        
        return Response({'message': "пароль успешно  изминен"})
    

class VideoViewSet(viewsets.ModelViewSet):
    queryset = Video.objects.all().order_by('-created_at')
    serializer_class = VideoSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    parser_classes = [MultiPartParser, FormParser]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=True, methods=['post'])
    def like(self, request, pk=None):
        """Лайкнуть видео"""
        video = self.get_object()
        video.likes.add(request.user)
        return Response({'status': 'liked'})

    @action(detail=True, methods=['post'])
    def unlike(self, request, pk=None):
        """Убрать лайк"""
        video = self.get_object()
        video.likes.remove(request.user)
        return Response({'status': 'unliked'})

    @action(detail=False, methods=['get'])
    def my_videos(self, request):
        """Мои видео"""
        videos = Video.objects.filter(user=request.user)
        serializer = self.get_serializer(videos, many=True)
        return Response(serializer.data)
    
    
# --- Избранное ---
class FavoriteViewSet(viewsets.ModelViewSet):
    queryset = Favorite.objects.all().order_by('-created_at')
    serializer_class = FavoriteSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        """Показываем только избранное текущего пользователя"""
        return Favorite.objects.filter(user=self.request.user)

    @action(detail=False, methods=['post'])
    def add(self, request):
        """Добавить пост или видео в избранное"""
        post_id = request.data.get('post_id')
        video_id = request.data.get('video_id')

        if not post_id and not video_id:
            return Response({'error': 'Укажите post_id или video_id'}, status=400)

        favorite, created = Favorite.objects.get_or_create(
            user=request.user,
            post_id=post_id,
            video_id=video_id
        )
        if not created:
            return Response({'status': 'уже в избранном'})
        return Response({'status': 'добавлено в избранное'})

    @action(detail=False, methods=['post'])
    def remove(self, request):
        """Удалить пост или видео из избранного"""
        post_id = request.data.get('post_id')
        video_id = request.data.get('video_id')

        favorite = Favorite.objects.filter(
            user=request.user,
            post_id=post_id,
            video_id=video_id
        )
        if favorite.exists():
            favorite.delete()
            return Response({'status': 'удалено из избранного'})
        return Response({'status': 'не найдено в избранном'})

    @action(detail=False, methods=['get'])
    def my_favorites(self, request):
        """Посмотреть избранное"""
        favorites = Favorite.objects.filter(user=request.user)
        serializer = self.get_serializer(favorites, many=True)
        return Response(serializer.data)
