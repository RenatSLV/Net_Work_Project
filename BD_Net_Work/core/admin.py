from django.contrib import admin
from core.models import Profile, Post, Comment, Follow, Message, Video, Favorite

# admin
# 123
class AdminVideo(admin.ModelAdmin):
    list_display = ('user', 'title', 'description', 'file', 'created_at',)
    
class AdminFavorite(admin.ModelAdmin):
    list_display = ('user', 'post', 'video', 'created_at')


class AdminProfile(admin.ModelAdmin):
    list_display = ('user', 'avatar', 'bio', 'location', 'birthday', 'accepted_privacy_policy')


class AdminPost(admin.ModelAdmin):
    list_display = ('author', 'content', 'image', 'created_at', 'likes_count')

    def likes_count(self, obj):
        return obj.likes.count()
    likes_count.short_description = 'Лайков'


class AdminComment(admin.ModelAdmin):
    list_display = ('author', 'post', 'text', 'created_at', 'likes_count')

    def likes_count(self, obj):
        return obj.likes.count()
    likes_count.short_description = 'Лайков'


class AdminFollow(admin.ModelAdmin):
    list_display = ('follower', 'following', 'created_at')


class AdminMessage(admin.ModelAdmin):
    list_display = ('sender', 'receiver', 'text', 'created_at', 'is_read')

admin.site.register(Profile, AdminProfile)
admin.site.register(Post, AdminPost)
admin.site.register(Comment, AdminComment)
admin.site.register(Follow, AdminFollow)
admin.site.register(Message, AdminMessage)
admin.site.register(Video, AdminVideo)
admin.site.register(Favorite, AdminFavorite)

