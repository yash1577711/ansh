"""
API views for products
"""
from rest_framework import viewsets, status, permissions, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from products.models import Product, ProductImage, Company, ProductSampleView
from products.serializers import (
    ProductSerializer, ProductDetailSerializer,
    ProductCreateUpdateSerializer, CompanySerializer,
    ProductImageSerializer, ProductSampleViewSerializer
)
from api.services.google_sheets import GoogleSheetsService


class CompanyViewSet(viewsets.ReadOnlyModelViewSet):
    """Company information"""
    queryset = Company.objects.all()
    serializer_class = CompanySerializer
    permission_classes = [permissions.AllowAny]


class ProductViewSet(viewsets.ModelViewSet):
    """Product listing and management"""
    queryset = Product.objects.filter(is_active=True)
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['company', 'category']
    search_fields = ['name', 'description']
    ordering_fields = ['price', 'created_at']
    ordering = ['-created_at']
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return ProductDetailSerializer
        elif self.action in ['create', 'update', 'partial_update', 'destroy']:
            return ProductCreateUpdateSerializer
        return ProductSerializer
    
    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            permission_classes = [permissions.IsAuthenticated]
        else:
            permission_classes = [permissions.AllowAny]
        return [permission() for permission in permission_classes]
    
    @action(detail=True, methods=['post'], permission_classes=[permissions.AllowAny])
    def request_sample(self, request, pk=None):
        """Request product sample - create inquiry"""
        product = self.get_object()
        serializer = ProductSampleViewSerializer(data=request.data)
        if serializer.is_valid():
            sample_view = serializer.save()
            sample_view.product = product
            sample_view.save()
            
            # Log to Google Sheets
            gs_service = GoogleSheetsService()
            gs_service.log_sample_request(
                product_name=product.name,
                email=sample_view.email,
                phone=sample_view.phone,
                message=sample_view.message
            )
            
            return Response({
                'message': 'Sample request recorded. We will contact you soon!',
                'inquiry_id': sample_view.id
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=False, methods=['get'])
    def featured(self, request):
        """Get featured/hero products"""
        featured = Product.objects.filter(is_active=True)[:3]
        serializer = ProductSerializer(featured, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def upload_images(self, request, pk=None):
        """Upload multiple product images"""
        product = self.get_object()
        images = request.FILES.getlist('images')
        
        for img in images:
            ProductImage.objects.create(
                product=product,
                image=img,
                is_sample=request.data.get('is_sample', False) == 'true'
            )
        
        return Response({
            'message': f'{len(images)} images uploaded successfully'
        }, status=status.HTTP_201_CREATED)


class AdminProductViewSet(ProductViewSet):
    """Admin-only product management"""
    queryset = Product.objects.all()
    permission_classes = [permissions.IsAuthenticated]
    
    def get_permissions(self):
        permission_classes = [permissions.IsAuthenticated]
        return [permission() for permission in permission_classes]
