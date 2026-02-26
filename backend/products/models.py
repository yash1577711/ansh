from django.db import models
from django.utils.text import slugify
from accounts.models import UserProfile

class Company(models.Model):
    """Company information"""
    COMPANY_TYPES = [
        ('topstar', 'Topstar - Wholesale'),
        ('charmcaster', 'Charmcaster'),
    ]
    
    name = models.CharField(max_length=100)
    company_type = models.CharField(max_length=20, choices=COMPANY_TYPES)
    description = models.TextField()
    logo = models.ImageField(upload_to='company_logos/')
    banner = models.ImageField(upload_to='company_banners/')
    whatsapp = models.CharField(max_length=20, blank=True)
    instagram = models.CharField(max_length=100, blank=True)
    email = models.EmailField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'company'
        verbose_name_plural = 'companies'
    
    def __str__(self):
        return self.name


class Product(models.Model):
    """Light panel products"""
    CATEGORY_CHOICES = [
        ('led_panel', 'LED Panel'),
        ('rgb_panel', 'RGB Panel'),
        ('smart_panel', 'Smart Panel'),
        ('decorative', 'Decorative Light'),
    ]
    
    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name='products')
    name = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    discount_price = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    stock = models.IntegerField(default=0)
    
    # Specifications
    dimensions = models.CharField(max_length=100, blank=True)
    power_consumption = models.CharField(max_length=100, blank=True)
    warranty = models.CharField(max_length=100, blank=True)
    
    # Images
    featured_image = models.ImageField(upload_to='products/featured/')
    
    # Availability
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'product'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['slug']),
            models.Index(fields=['company']),
        ]
    
    def __str__(self):
        return self.name
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)
    
    @property
    def discount_percentage(self):
        if self.discount_price:
            return int(((self.price - self.discount_price) / self.price) * 100)
        return 0


class ProductImage(models.Model):
    """Multiple images for each product"""
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='products/images/')
    alt_text = models.CharField(max_length=255, blank=True)
    is_sample = models.BooleanField(default=False)  # For product samples/use cases
    display_order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'product_image'
        ordering = ['display_order']
    
    def __str__(self):
        return f"Image for {self.product.name}"


class ProductSampleView(models.Model):
    """Track sample views and inquiries"""
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    message = models.TextField(blank=True)
    viewed_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'product_sample_view'
        ordering = ['-viewed_at']
    
    def __str__(self):
        return f"Sample view: {self.product.name} - {self.email}"
