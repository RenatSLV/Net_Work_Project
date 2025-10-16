from django.urls import path, include
from core.views import RegisterView
from rest_framework.routers import DefaultRouter
from core.views import (
    PostViewSet, CommentViewSet, FollowViewSet,
    MessageViewSet, ProfileViewSet, RequestPasswordResetView,
    VirifyCodeView, ResetPasswordView, VideoViewSet, FavoriteViewSet)

router = DefaultRouter()
router.register(r'profile', ProfileViewSet, basename='profile')
router.register(r'post', PostViewSet, basename='post')
router.register(r'comments', CommentViewSet, basename='comments')
router.register(r'follows', FollowViewSet, basename='follows')
router.register(r'message', MessageViewSet, basename='message')
router.register(r'videos', VideoViewSet, basename='videos')
router.register(r'favorites', FavoriteViewSet, basename='favorites')

urlpatterns = [

    path('register/', RegisterView.as_view(), name='register'),
    path('request-password-reset/', RequestPasswordResetView.as_view(), name='request-reset'),
    path('virify-code/', VirifyCodeView.as_view(), name='virify-code'),
    path('reset-password/', ResetPasswordView.as_view(), name='reset-password'),
    path('', include(router.urls)),
]
