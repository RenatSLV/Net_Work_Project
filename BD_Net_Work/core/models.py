from django.db import models
from django.contrib.auth.models import User

class PasswordResetCode(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    code = models.CharField(max_length=6)
    expires_at = models.DateTimeField()

# === Профиль ===
class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True, max_length=255)
    bio = models.TextField(blank=True)
    location = models.CharField(max_length=100, blank=True)
    birthday = models.DateField(blank=True, null=True)
    accepted_privacy_policy = models.BooleanField(default=False)

    def __str__(self):
        return self.user.username

    @property
    def is_filled(self):
        return bool(self.bio and self.birthday)


# === Пост ===
class Post(models.Model):
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='posts')
    content = models.TextField(blank=True)
    image = models.ImageField(upload_to='posts/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    likes = models.ManyToManyField(User, related_name='liked_posts', blank=True)
    tag_someone = models.ForeignKey(User, related_name='tag_someone', null=True, blank=True, on_delete=models.CASCADE   )

    def __str__(self):
        return f'{self.author.username} — {self.created_at.strftime("%Y-%m-%d %H:%M")}'


# === Комментарий к посту ===
class Comment(models.Model):
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='comments')
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='comments')
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    likes = models.ManyToManyField(User, related_name='liked_comments', blank=True)

    def __str__(self):
        return f'Комментарий от {self.author.username}'


# === Подписки ===
class Follow(models.Model):
    follower = models.ForeignKey(User, on_delete=models.CASCADE, related_name='following')
    following = models.ForeignKey(User, on_delete=models.CASCADE, related_name='followers')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('follower', 'following')

    def __str__(self):
        return f'{self.follower.username} → {self.following.username}'


# === Личные сообщения ===
class Message(models.Model):
    sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name='sent_messages')
    receiver = models.ForeignKey(User, on_delete=models.CASCADE, related_name='received_messages')
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    def __str__(self):
        return f'От {self.sender.username} к {self.receiver.username}'


# === 🎬 Видео ===
class Video(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="videos")
    title = models.CharField(max_length=150, blank=True)
    description = models.TextField(blank=True)
    file = models.FileField(upload_to="videos/")
    created_at = models.DateTimeField(auto_now_add=True)
    likes = models.ManyToManyField(User, related_name="liked_videos", blank=True)

    def __str__(self):
        return f"Видео от {self.user.username}"


# === ⭐ Избранное (посты и видео) ===
class Favorite(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="favorites")
    post = models.ForeignKey(Post, on_delete=models.CASCADE, null=True, blank=True)
    video = models.ForeignKey(Video, on_delete=models.CASCADE, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'post', 'video')

    def __str__(self):
        if self.post:
            return f"⭐ {self.user.username} → Пост {self.post.id}"
        elif self.video:
            return f"⭐ {self.user.username} → Видео {self.video.id}"
        return f"⭐ {self.user.username}"
