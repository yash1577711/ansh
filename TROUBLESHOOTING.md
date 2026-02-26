# 🔧 Troubleshooting Guide

## Common Issues & Solutions

### Backend Issues

#### 1. ModuleNotFoundError: No module named 'django'
**Problem:** Django not installed
```bash
# Solution:
pip install -r requirements.txt
```

#### 2. psycopg2.OperationalError: Could not connect to server
**Problem:** Database connection failed
```bash
# Check .env file has correct credentials
# Verify Supabase connection string
DB_HOST=your-project.supabase.co
DB_USER=postgres
DB_PASSWORD=your_password

# Test connection
python manage.py dbshell
```

#### 3. Django.db.utils.ProgrammingError: relation "auth_user" does not exist
**Problem:** Database not migrated
```bash
# Solution:
python manage.py migrate
```

#### 4. ModuleNotFoundError: No module named 'accounts'
**Problem:** App not added to INSTALLED_APPS
```python
# Check settings.py - these should be included:
INSTALLED_APPS = [
    ...
    'accounts',
    'products',
    'orders',
    'api',
]
```

#### 5. CORS policy: Cross-Origin Request Blocked
**Problem:** Frontend and backend URLs not matching in CORS settings
```python
# In settings.py, update:
CORS_ALLOWED_ORIGINS = [
    'http://localhost:3000',  # Add your frontend URL
    'https://yourdomain.com',
]
```

#### 6. Razorpay Payment Error
**Problem:** Invalid API keys
```
# Check RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env
# Use test keys for development
# Use live keys for production
```

#### 7. Google Sheets: File not found
**Problem:** google-credentials.json missing
```bash
# Place the JSON file in backend root directory
# Or set path in GOOGLE_SHEETS_KEY_FILE
# Make sure file is in .gitignore
```

---

### Frontend Issues

#### 1. npm ERR! code ERESOLVE
**Problem:** Dependency conflict
```bash
# Solution:
npm install --legacy-peer-deps
# or
npm install --force
```

#### 2. Cannot find module 'react-router-dom'
**Problem:** Dependency not installed
```bash
npm install
```

#### 3. VITE_API_URL is undefined
**Problem:** Environment variable not set
```bash
# Create .env.local in frontend directory
VITE_API_URL=http://localhost:8000/api
```

#### 4. Blank page on http://localhost:3000
**Problem:** Build failed or port in use
```bash
# Check if port 3000 is already in use
# On Windows: netstat -ano | findstr :3000
# On Mac/Linux: lsof -i :3000

# Kill process and restart
npm run dev
```

#### 5. Tailwind CSS not working
**Problem:** CSS not compiled
```bash
# Make sure tailwind.config.js is correct
# Restart dev server
npm run dev
```

#### 6. 404 errors on API calls
**Problem:** Backend not running or wrong URL
```bash
# Check if backend is running on 8000
python manage.py runserver

# Verify VITE_API_URL in .env.local
# Default should be: http://localhost:8000/api
```

---

### Payment Issues

#### 1. Razorpay button not appearing
**Problem:** Script not loaded
```html
<!-- Check if script is in Cart.jsx -->
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
```

#### 2. Payment verification failed
**Problem:** Invalid signature
```bash
# Check Razorpay keys in .env
# Make sure backend is receiving correct data
# Check payment gateway logs
```

#### 3. Order created but payment not processed
**Problem:** Payment flow interrupted
```bash
# Check browser console for JavaScript errors
# Verify API endpoint response
# Check Razorpay logs
```

---

### Database Issues

#### 1. Database size exceeded (Supabase Free Tier)
**Problem:** Free tier limit (500MB)
```bash
# Solution:
# 1. Delete old test data
# 2. Upgrade to paid plan
# 3. Move to another provider (AWS RDS, etc.)
```

#### 2. Slow queries
**Problem:** Missing indexes
```python
# Add index in models.py
class Meta:
    indexes = [
        models.Index(fields=['created_at']),
        models.Index(fields=['category']),
    ]
```

#### 3. Connection timeout
**Problem:** Database query too slow
```bash
# Check query performance in Supabase
# Add pagination: page_size = 20
# Use select_related() and prefetch_related()
```

---

### Authentication Issues

#### 1. "Invalid credentials" on login
**Problem:** User doesn't exist or password wrong
```bash
# Check if user exists in Django admin
python manage.py shell
from django.contrib.auth.models import User
User.objects.filter(username='youruser').exists()
```

#### 2. Token not saving on login
**Problem:** localStorage not configured
```javascript
// Check browser DevTools > Application > Local Storage
// Verify cookies are being saved
```

#### 3. 401 Unauthorized on protected routes
**Problem:** Token not being sent
```javascript
// In api.js, check if token is attached:
api.interceptors.request.use((config) => {
  const token = Cookies.get('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

---

### Admin Issues

#### 1. Admin panel not appearing
**Problem:** User not marked as admin
```bash
python manage.py shell
from django.contrib.auth.models import User
from accounts.models import UserProfile

user = User.objects.get(username='yourname')
profile = UserProfile.objects.get(user=user)
profile.is_admin = True
profile.save()
```

#### 2. Cannot add products
**Problem:** Missing required fields
```bash
# Check Product model requirements in products/models.py
# All required fields must be provided
```

#### 3. Order status not updating
**Problem:** Permission denied
```bash
# Only admin can update orders
# Verify user is marked as admin
# Check API permission settings
```

---

### Performance Issues

#### 1. Slow page load
**Problem:** Large images
```bash
# Compress images using: tinypng.com
# Or use image optimization library
# Consider using CDN
```

#### 2. Slow API response
**Problem:** Slow database queries
```python
# Use Django Debug Toolbar to identify slow queries
pip install django-debug-toolbar
# Add to INSTALLED_APPS and MIDDLEWARE
```

#### 3. High CPU usage
**Problem:** Inefficient code
```bash
# Profile with:
python manage.py runprofileserver
# Optimize identified bottlenecks
```

---

### Deployment Issues

#### 1. Deploy fails on Render
**Problem:** Build command error
```
# Check build logs on Render dashboard
# Common fixes:
# - Clear cache
# - Update requirements.txt
# - Check Python version
```

#### 2. Static files not loading
**Problem:** CSS/JS not found
```bash
# Run collectstatic:
python manage.py collectstatic --noinput
# Configure whitenoise in settings.py
```

#### 3. Environment variables not working
**Problem:** Not set in platform
```
# Go to platform dashboard (Render/Vercel)
# Add all variables from .env.example
# Restart application
```

---

## 🧪 Testing Checklist

### Before Deployment
- [ ] Test user signup
- [ ] Test user login
- [ ] Test product listing
- [ ] Test product detail view
- [ ] Test add to cart
- [ ] Test checkout process
- [ ] Test payment with test card (4111 1111 1111 1111)
- [ ] Test admin add product
- [ ] Test admin update status
- [ ] Check responsive on mobile
- [ ] Check all links work
- [ ] Test form submissions
- [ ] Check API endpoints with Postman
- [ ] Verify database is backed up

---

## 📞 Support Resources

### Documentation
- Django: https://docs.djangoproject.com/
- React: https://react.dev/
- Tailwind: https://tailwindcss.com/docs
- Razorpay: https://razorpay.com/docs/

### Services
- Supabase: https://supabase.com/docs
- Render: https://render.com/docs
- Vercel: https://vercel.com/docs

---

## 🆘 Emergency Contacts

If you encounter an issue not listed here:

1. Check the logs:
   - Django: Terminal
   - Frontend: Browser console (F12)
   - Backend: Render/Heroku logs

2. Search error message on:
   - Stack Overflow
   - GitHub Issues
   - Official Documentation

3. Popular Django/React forums:
   - Reddit: r/django, r/reactjs
   - Discord: Python/JavaScript communities

---

## 💡 Prevention Tips

1. **Regular Backups**
   - Use Supabase automated backups
   - Export data monthly

2. **Monitor Logs**
   - Check error logs weekly
   - Set up alerts on Render

3. **Keep Dependencies Updated**
   - Update packages regularly
   - Check for security patches

4. **Test Before Deploy**
   - Run full test suite
   - Test on staging environment
   - Use test payment gateways

5. **Secure Configuration**
   - Never commit .env
   - Use strong passwords
   - Rotate API keys periodically
