"""
URL Configuration for accounts app
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from accounts.views import (
    RegisterViewSet, LoginViewSet, LogoutViewSet, UserProfileViewSet
)

router = DefaultRouter()
router.register(r'register', RegisterViewSet, basename='register')
router.register(r'login', LoginViewSet, basename='login')
router.register(r'logout', LogoutViewSet, basename='logout')
router.register(r'profile', UserProfileViewSet, basename='profile')

urlpatterns = [
    path('', include(router.urls)),
]
