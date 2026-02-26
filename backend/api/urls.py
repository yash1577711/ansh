"""
URL configuration for API
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from accounts.views import RegisterViewSet, LoginViewSet, LogoutViewSet, UserProfileViewSet
from products.views import ProductViewSet, CompanyViewSet
from orders.views import OrderViewSet
from api.contact_views import ContactViewSet

router = DefaultRouter()
router.register(r'auth/register', RegisterViewSet, basename='register')
router.register(r'auth/login', LoginViewSet, basename='login')
router.register(r'auth/logout', LogoutViewSet, basename='logout')
router.register(r'users/profile', UserProfileViewSet, basename='profile')
router.register(r'companies', CompanyViewSet, basename='company')
router.register(r'products', ProductViewSet, basename='product')
router.register(r'orders', OrderViewSet, basename='order')
router.register(r'contact', ContactViewSet, basename='contact')

urlpatterns = [
    path('', include(router.urls)),
]
