from django.contrib import admin
from products.models import Company, Product, ProductImage, ProductSampleView

@admin.register(Company)
class CompanyAdmin(admin.ModelAdmin):
    list_display = ['name', 'company_type', 'email']
    list_filter = ['company_type']
    search_fields = ['name', 'email']

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['name', 'company', 'category', 'price', 'stock', 'is_active', 'created_at']
    list_filter = ['category', 'is_active', 'company', 'created_at']
    search_fields = ['name', 'description']
    readonly_fields = ['slug', 'created_at', 'updated_at']
    fieldsets = (
        ('Basic Information', {'fields': ('name', 'slug', 'company', 'category', 'description')}),
        ('Pricing', {'fields': ('price', 'discount_price')}),
        ('Details', {'fields': ('dimensions', 'power_consumption', 'warranty')}),
        ('Inventory', {'fields': ('stock', 'is_active')}),
        ('Media', {'fields': ('featured_image',)}),
        ('Timestamps', {'fields': ('created_at', 'updated_at'), 'classes': ('collapse',)}),
    )

@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):
    list_display = ['product', 'alt_text', 'is_sample', 'display_order']
    list_filter = ['product', 'is_sample']
    search_fields = ['product__name', 'alt_text']

@admin.register(ProductSampleView)
class ProductSampleViewAdmin(admin.ModelAdmin):
    list_display = ['product', 'email', 'phone', 'viewed_at']
    list_filter = ['product', 'viewed_at']
    search_fields = ['email', 'phone', 'product__name']
    readonly_fields = ['viewed_at']
