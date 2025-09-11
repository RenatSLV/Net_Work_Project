from django.shortcuts import render, get_object_or_404
from rest_framework import generics
from django.contrib.auth.models import User
from rest_framework.serializers import ModelSerializer

# New
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from core.models import Profile, Post, Comment, Follow, Message
from core.serializers import (
    ProfileSerializer, PostSerializer, CommentSerializer, 
    FollowSerializer, MessageSerializer
)


class RegisterSerializer(ModelSerializer):
    class Meta:
        model = User
        fields = ['username', 'email', 'password']
        extra_kwargs = {'password': {'write_only': True}}
    
    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],    
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user
    

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer


# --- Профили ---
class ProfileViewSet(viewsets.ModelViewSet):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    @action(detail=False, methods=['get'])
    def me(self, request):
        """Получить свой профиль"""
        profile = request.user.profile
        serializer = self.get_serializer(profile)
        return Response(serializer.data)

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
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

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