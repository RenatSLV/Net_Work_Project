from rest_framework.permissions import BasePermission, SAFE_METHODS

class isOwnerOrReadOnky(BasePermission):
    """
    Разрешает редактирование и удаление только владельцу объекта.
    Чтение (GET, HEAD, OPTIONS) разрешено всем.
    """
    def has_object_permission(self, request, view, obj):
        if request.method == SAFE_METHODS:
            return True
        return obj.author == request.user or getattr(obj, 'follower', None) == request.user or getattr(obj, 'sendere', None) == request.user
    

class IsAuthorOrReadOnly(BasePermission):
    def has_object_permission(self, request, view, obj):
        # Только автор может изменять/удалять
        return obj.author == request.user or request.method in ['GET', 'HEAD', 'OPTIONS']