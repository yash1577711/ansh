from rest_framework import serializers
from products.models import Product, ProductImage, Company, ProductSampleView

class CompanySerializer(serializers.ModelSerializer):
    class Meta:
        model = Company
        fields = '__all__'


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ['id', 'image', 'alt_text', 'is_sample', 'display_order']


class ProductSerializer(serializers.ModelSerializer):
    images = ProductImageSerializer(many=True, read_only=True)
    company_name = serializers.CharField(source='company.name', read_only=True)
    
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'category', 'description', 'price',
            'discount_price', 'discount_percentage', 'stock', 'dimensions',
            'power_consumption', 'warranty', 'featured_image', 'images',
            'company_name', 'is_active', 'created_at'
        ]
        read_only_fields = ['slug', 'created_at']


class ProductDetailSerializer(ProductSerializer):
    company = CompanySerializer(read_only=True)
    
    class Meta(ProductSerializer.Meta):
        fields = ProductSerializer.Meta.fields + ['company']


class ProductCreateUpdateSerializer(serializers.ModelSerializer):
    images = serializers.PrimaryKeyRelatedField(
        many=True, queryset=ProductImage.objects.all(), required=False
    )
    
    class Meta:
        model = Product
        fields = [
            'name', 'category', 'description', 'price', 'discount_price',
            'stock', 'dimensions', 'power_consumption', 'warranty',
            'featured_image', 'is_active', 'company'
        ]


class ProductSampleViewSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductSampleView
        fields = ['id', 'email', 'phone', 'message', 'viewed_at']
