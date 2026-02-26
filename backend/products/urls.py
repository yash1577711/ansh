"""
URL Configuration for products app
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from products.views import ProductViewSet, CompanyViewSet

router = DefaultRouter()
router.register(r'products', ProductViewSet, basename='product')
router.register(r'companies', CompanyViewSet, basename='company')

urlpatterns = [
    path('', include(router.urls)),
]
