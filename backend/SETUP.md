# Charmcaster Backend API Documentation

## Setup Instructions

### 1. Database Migration (First Time)
```bash
python manage.py migrate
```

### 2. Create Admin User
```bash
python manage.py createsuperuser
```

### 3. Initialize Companies
```bash
python manage.py shell
```

In shell:
```python
from products.models import Company

# Create Topstar Company
Company.objects.create(
    name='Topstar - Wholesale',
    company_type='topstar',
    description='Premium wholesale light panels for retailers',
    logo='company_logos/topstar.jpg',
    banner='company_banners/topstar.jpg',
    whatsapp='+919876543210',
    instagram='topstar_lights',
    email='sales@topstar.com'
)

# Create Charmcaster Company
Company.objects.create(
    name='Charmcaster',
    company_type='charmcaster',
    description='Premium light panel solutions for every need',
    logo='company_logos/charmcaster.jpg',
    banner='company_banners/charmcaster.jpg',
    whatsapp='+919876543210',
    instagram='charmcaster_lights',
    email='info@charmcaster.com'
)
```

### 4. Admin Configuration

Mark user as admin:
```python
from accounts.models import UserProfile
profile = UserProfile.objects.get(user__username='admin')
profile.is_admin = True
profile.save()
```

## Project Configuration

All configuration is through environment variables. Copy `.env.example` to `.env` and update values.

### Key Settings Explained

- `SECRET_KEY`: Django secret key (change in production!)
- `DEBUG`: Set to False in production
- `ALLOWED_HOSTS`: Add your domain
- `SUPABASE_URL/KEY`: Database connection
- `RAZORPAY_*`: Payment gateway credentials
- `GOOGLE_SHEETS_*`: Google Sheets integration
- `CORS_ALLOWED_ORIGINS`: Frontend URL

## API Response Format

### Success Response
```json
{
  "id": 1,
  "name": "Product Name",
  "price": "5000.00",
  ...
}
```

### Error Response
```json
{
  "error": "Error message",
  "details": {...}
}
```

## Common Tasks

### Adding Products Programmatically
```python
from products.models import Product, Company

company = Company.objects.get(company_type='charmcaster')
product = Product.objects.create(
    company=company,
    name='RGB LED Panel',
    category='rgb_panel',
    description='Vibrant RGB LED panels',
    price=15000,
    discount_price=12000,
    stock=50,
    dimensions='60x40cm',
    power_consumption='50W',
    warranty='2 Years'
)
```

### Processing Orders
- View all orders: Django admin at `/admin/`
- Update status: Use admin dashboard or API
- Export orders: Django admin has export feature

## Performance Tips

1. Use select_related() for foreign keys in queries
2. Add caching for product listings
3. Use pagination (default: 20 items)
4. Monitor database with Supabase dashboard
5. Use CDN for images (Cloudinary/AWS S3 recommended)

## Security

- Always use HTTPS in production
- Keep SECRET_KEY secure
- Rotate Razorpay keys regularly
- Use environment variables for all secrets
- Enable CSRF protection
- Validate all user inputs

## Monitoring

- Check server logs: Render dashboard
- Database stats: Supabase dashboard
- Payment logs: Razorpay dashboard
- Google Sheets: Check for data logging errors
