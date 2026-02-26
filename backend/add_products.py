#!/usr/bin/env python
"""
Add sample products to the database
Run with: python add_products.py
"""

import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'charmcaster.settings')
django.setup()

from products.models import Product

# Sample products data
PRODUCTS = [
    {
        'name': 'Charmcaster Pro RGB Panel 32"',
        'category': 'rgb_panel',
        'price': 4999,
        'discount_price': 3999,
        'description': 'Professional-grade RGB LED panel with 16 million colors, adjustable brightness (10%-100%), and seamless integration. Perfect for content creators and studios.',
        'stock': 50,
        'is_featured': True,
    },
    {
        'name': 'Topstar LED Panel 24"',
        'category': 'led_panel',
        'price': 2999,
        'discount_price': 2499,
        'description': 'Standard LED panel perfect for retail stores, restaurants, and small studios. Bright white light with excellent color accuracy.',
        'stock': 100,
        'is_featured': True,
    },
    {
        'name': 'Smart RGB Panel WiFi 28"',
        'category': 'smart_panel',
        'price': 7999,
        'discount_price': 6999,
        'description': 'WiFi-enabled smart RGB panel with mobile app control, voice commands, and scene presets. Connect with Alexa or Google Home.',
        'stock': 30,
        'is_featured': True,
    },
    {
        'name': 'Decorative Warm Panel 20"',
        'category': 'decorative',
        'price': 1999,
        'discount_price': 1499,
        'description': 'Warm white decorative LED panel perfect for home decoration, living rooms, and bedrooms. Creates ambient lighting.',
        'stock': 75,
        'is_featured': True,
    },
    {
        'name': 'Professional Studio RGB 55"',
        'category': 'rgb_panel',
        'price': 9999,
        'discount_price': 8499,
        'description': 'Large format professional RGB panel for big studios, event spaces, and commercial installations. Studio-grade performance.',
        'stock': 15,
        'is_featured': False,
    },
    {
        'name': 'Compact Travel LED Panel 15"',
        'category': 'led_panel',
        'price': 1499,
        'discount_price': 999,
        'description': 'Portable LED panel perfect for travel, outdoor photography, and small spaces. Lightweight and battery-powered.',
        'stock': 200,
        'is_featured': True,
    },
    {
        'name': 'Smart Outdoor RGB Panel 40"',
        'category': 'smart_panel',
        'price': 5999,
        'discount_price': 4999,
        'description': 'Weather-resistant smart RGB panel for outdoor installations, gardens, and commercial displays. IP65 rated.',
        'stock': 20,
        'is_featured': False,
    },
    {
        'name': 'Mood Light Decorative Panel',
        'category': 'decorative',
        'price': 2499,
        'discount_price': 1999,
        'description': 'Smart decorative panel with color changing modes, perfect for parties, events, and special occasions.',
        'stock': 60,
        'is_featured': True,
    },
]

def add_products():
    """Add products to database"""
    created_count = 0
    existing_count = 0
    
    print("\n" + "="*60)
    print("🚀 Adding Products to Database")
    print("="*60 + "\n")
    
    for data in PRODUCTS:
        product, created = Product.objects.get_or_create(
            name=data['name'],
            defaults=data
        )
        
        if created:
            print(f"✅ Created: {product.name}")
            print(f"   Price: ₹{product.price} → ₹{product.discount_price}")
            print(f"   Stock: {product.stock} units\n")
            created_count += 1
        else:
            print(f"⚠️  Already exists: {product.name}\n")
            existing_count += 1
    
    print("="*60)
    print(f"📊 Summary:")
    print(f"   ✅ Created: {created_count} products")
    print(f"   ⚠️  Existing: {existing_count} products")
    print(f"   📦 Total: {Product.objects.count()} products in database")
    print("="*60 + "\n")

if __name__ == '__main__':
    try:
        add_products()
        print("✅ Product setup complete!\n")
    except Exception as e:
        print(f"❌ Error: {e}\n")
