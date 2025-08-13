from django.urls import path, include
from core.views import RegisterView
from rest_framework.routers import DefaultRouter
from core.views import PostViewSet, CommentViewSet, FollowViewSet, MessageViewSet, ProfileViewSet

router = DefaultRouter()
router.register(r'profile', ProfileViewSet, basename='profile')
router.register(r'post', PostViewSet, basename='post')
router.register(r'comments', CommentViewSet, basename='comments')
router.register(r'follows', FollowViewSet, basename='follows')
router.register(r'message', MessageViewSet, basename='message')

urlpatterns = [

    path('register/', RegisterView.as_view(), name='register'),
    path('', include(router.urls)),
]
