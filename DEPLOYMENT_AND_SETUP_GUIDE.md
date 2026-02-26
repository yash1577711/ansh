# Charmcaster E-Commerce Platform - Complete Setup & Deployment Guide

## 📋 Table of Contents
1. [Verifying Backend-Frontend Connection](#1-verifying-backend-frontend-connection)
2. [Adding Products](#2-adding-products)
3. [Hosting Backend for Free](#3-hosting-backend-for-free)
4. [Hosting Frontend for Free](#4-hosting-frontend-for-free)
5. [Setting up Database (Supabase)](#5-setting-up-database-supabase)
6. [Connecting Everything Together](#6-connecting-everything-together)

---

## 1. Verifying Backend-Frontend Connection ✅

### Check Backend Status
```bash
# Terminal 1 - Backend
cd c:\Users\yk157\navbar\backend
source .venv/Scripts/activate  # or .venv\Scripts\Activate.ps1 on PowerShell
python manage.py runserver
# Should show "Starting development server at http://127.0.0.1:8000/"
```

### Check Frontend Connection
```bash
# Terminal 2 - Frontend
cd c:\Users\yk157\navbar\frontend
npm run dev
# Should show "Local: http://localhost:3000"
```

### Verify API Connection
Open browser console (F12) and run:
```javascript
// Test backend connection
fetch('http://localhost:8000/api/products/')
  .then(r => r.json())
  .then(d => console.log('✅ Backend Connected!', d))
  .catch(e => console.log('❌ Backend Error:', e))
```

### Check Network Requests
In browser DevTools:
1. Open Network tab
2. Navigate through pages
3. Look for API requests starting with `/api/`
4. Status should be **200** (success) or **201** (created)

**Current Configuration:**
- Backend: `http://localhost:8000/api`
- Frontend: `http://localhost:3000`
- Database: SQLite (local development)
- CORS: Configured ✅

---

## 2. Adding Products 📦

### Method 1: Admin Dashboard (Recommended for Testing)

#### Step 1: Create Admin User
```bash
cd c:\Users\yk157\navbar\backend
python manage.py createsuperuser
# Follow prompts:
# Username: admin
# Email: admin@charmcaster.com
# Password: yourpassword123
```

#### Step 2: Access Admin Panel
1. Go to `http://localhost:8000/admin`
2. Login with admin credentials
3. Click on **Products** → **Add Product**

#### Step 3: Fill Product Details
```
Name: Charmcaster Pro RGB Panel
Category: rgb_panel
Price: 4999
Discount Price: 3999
Description: Professional-grade RGB LED panel with 16 million colors
Featured Image: (Upload image file)
Stock: 50
Is Featured: ✓ (check if you want on homepage)
```

#### Step 4: Save Product
Click **Save and continue editing** to add more

### Method 2: API (Programmatic)

Create `add_products.py` in backend root:

```python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'charmcaster.settings')
django.setup()

from products.models import Product

products_data = [
    {
        'name': 'Charmcaster Pro RGB Panel',
        'category': 'rgb_panel',
        'price': 4999,
        'discount_price': 3999,
        'description': 'Professional-grade RGB LED panel with 16 million colors',
        'stock': 50,
        'is_featured': True,
    },
    {
        'name': 'Topstar LED Panel Basic',
        'category': 'led_panel',
        'price': 2999,
        'discount_price': 2499,
        'description': 'Standard LED panel perfect for retail stores',
        'stock': 100,
        'is_featured': True,
    },
    {
        'name': 'Smart RGB Panel',
        'category': 'smart_panel',
        'price': 7999,
        'discount_price': 6999,
        'description': 'WiFi-enabled smart RGB panel with app control',
        'stock': 30,
        'is_featured': False,
    },
    {
        'name': 'Decorative Warm Panel',
        'category': 'decorative',
        'price': 1999,
        'discount_price': 1499,
        'description': 'Warm white decorative LED panel for homes',
        'stock': 75,
        'is_featured': True,
    },
]

for data in products_data:
    product, created = Product.objects.get_or_create(
        name=data['name'],
        defaults=data
    )
    if created:
        print(f"✅ Created: {product.name}")
    else:
        print(f"⚠️  Already exists: {product.name}")

print("✅ Product setup complete!")
```

Run it:
```bash
python add_products.py
```

### Method 3: CSV Import (Bulk Upload)

Create `products.csv`:
```csv
name,category,price,discount_price,description,stock,is_featured
"Charmcaster Pro RGB Panel","rgb_panel",4999,3999,"Professional-grade RGB LED panel",50,true
"Topstar LED Panel","led_panel",2999,2499,"Standard LED panel for retail",100,true
"Smart RGB Panel","smart_panel",7999,6999,"WiFi-enabled smart panel",30,false
```

Then create `import_products.py`:
```python
import csv
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'charmcaster.settings')
django.setup()

from products.models import Product

with open('products.csv') as f:
    reader = csv.DictReader(f)
    for row in reader:
        Product.objects.get_or_create(
            name=row['name'],
            defaults={
                'category': row['category'],
                'price': int(row['price']),
                'discount_price': int(row['discount_price']),
                'description': row['description'],
                'stock': int(row['stock']),
                'is_featured': row['is_featured'].lower() == 'true',
            }
        )

print("✅ Products imported!")
```

---

## 3. Hosting Backend for Free 🚀

### Option A: Railway (Recommended - Postgres Included)

#### Step 1: Create Railway Account
- Go to [railway.app](https://railway.app)
- Sign up with GitHub
- Connect your GitHub

#### Step 2: Create New Project
- Click **New Project**
- Select **Deploy from GitHub**
- Choose your navbar repository
- Railway will detect Django automatically

#### Step 3: Add PostgreSQL Database
- In Railway dashboard, click **+ Add**
- Select **Postgres**
- Click **Create**

#### Step 4: Configure Environment Variables
In Railway **Variables** tab, add:
```
DEBUG=False
SECRET_KEY=your-secure-secret-key-here
ALLOWED_HOSTS=your-app-name.railway.app
DB_ENGINE=postgresql
DB_NAME=railway
DB_USER=${{Postgres.PGUSER}}
DB_PASSWORD=${{Postgres.PGPASSWORD}}
DB_HOST=${{Postgres.PGHOST}}
DB_PORT=${{Postgres.PGPORT}}
CORS_ALLOWED_ORIGINS=https://your-frontend-url.vercel.app,https://your-app-name.railway.app
```

#### Step 5: Set Build & Start Commands
- Build: `pip install -r requirements.txt && python manage.py migrate && python manage.py collectstatic --noinput`
- Start: `gunicorn charmcaster.wsgi`

#### Step 6: Deploy
- Choose branch (main/master)
- Click **Deploy**
- Railway will build and launch automatically
- Your backend URL: `https://your-app-name.railway.app/api`

### Option B: Render (Good Alternative)

#### Step 1: Create Render Account
- Go to [render.com](https://render.com)
- Sign up with GitHub

#### Step 2: Create Web Service
- Click **New +** → **Web Service**
- Connect GitHub repository
- Select Django option

#### Step 3: Environment Setup
```
PYTHON_VERSION=3.9
DJANGO_SETTINGS_MODULE=charmcaster.settings
SECRET_KEY=your-secret-key
DEBUG=False
ALLOWED_HOSTS=your-service.onrender.com
```

#### Step 4: Build & Start Commands
- Build: `pip install -r requirements.txt && python manage.py migrate && python manage.py collectstatic --noinput`
- Start: `gunicorn charmcaster.wsgi:application`

#### Step 5: Add PostgreSQL
- Create Postgres database in Render dashboard
- Copy connection string
- Add to Web Service environment

### Option C: Heroku (Free tier removed, but still an option with paid plan)

---

## 4. Hosting Frontend for Free 🌐

### Option A: Vercel (Recommended - Optimized for Vite)

#### Step 1: Create Vercel Account
- Go to [vercel.com](https://vercel.com)
- Sign in with GitHub

#### Step 2: Deploy Project
- Click **New Project**
- Select your NavBar repository from GitHub
- Vercel auto-detects Vite

#### Step 3: Environment Variables
- Go to Settings → Environment Variables
- Add:
```
VITE_API_URL=https://your-backend.railway.app/api
```

#### Step 4: Deploy
- Click **Deploy**
- Your frontend URL: `https://your-frontend.vercel.app`

### Option B: Netlify

#### Step 1: Create Netlify Account
- Go to [netlify.com](https://netlify.com)
- Sign in with GitHub

#### Step 2: Connect Site
- Click **New site from Git**
- Select repository
- Choose branch (main)

#### Step 3: Build Settings
- Build command: `npm run build`
- Publish directory: `dist`
- Environment: `VITE_API_URL=https://your-backend.railway.app/api`

#### Step 4: Deploy
- Netlify starts building automatically
- Your frontend URL: `https://your-site.netlify.app`

### Option C: GitHub Pages (Static Only - Not Recommended for SPAs)

---

## 5. Setting up Database (Supabase) 🗄️

### Why Supabase?
- Free PostgreSQL database (up to 500MB)
- Built-in authentication (optional)
- Realtime database
- Easy to scale

### Step 1: Create Supabase Account
- Go to [supabase.com](https://supabase.com)
- Sign up with GitHub

### Step 2: Create New Project
- Click **New project**
- Choose region (closest to your users)
- Set database password (save it!)
- Wait for database creation (~2 minutes)

### Step 3: Get Connection String
- Go to **Settings** → **Database**
- Copy **Connection string** (URI format)

### Step 4: Update Backend Environment
In your hosting platform (Railway/Render), update:
```
DB_ENGINE=postgresql
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your-supabase-password
DB_HOST=your-project.c.supabase.co
DB_PORT=5432
```

Or update `backend/.env` locally:
```env
DB_ENGINE=postgresql
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your-password-here
DB_HOST=your-project-ref.c.supabase.co
DB_PORT=5432
```

### Step 5: Run Migrations
On Railway/Render, migrations run automatically during deployment.

Locally:
```bash
python manage.py migrate
```

---

## 6. Connecting Everything Together 🔗

### Final Checklist

#### Local Development (Current)
```
✅ Backend: http://localhost:8000
✅ Frontend: http://localhost:3000
✅ Database: SQLite (local)
✅ API Connection: Tested
```

#### Production Setup

```
Backend Deployment (Railway/Render)
│
├─ Django Application
├─ Supabase PostgreSQL Database
├─ Static Files (WhiteNoise + S3 optional)
└─ CORS configured for frontend domain

                    ↓ (HTTPS API calls)

Frontend Deployment (Vercel/Netlify)
│
├─ React + Vite App
├─ Environment: VITE_API_URL = Backend URL
└─ Responsive Design (Mobile/Tablet/Desktop)

                    ↓ (User Access)

Your Domain
└─ https://yourdomain.com (Vercel/Netlify auto-configurable)
```

### Environment Variables Checklist

**Frontend (.env or in Vercel/Netlify):**
```
VITE_API_URL=https://your-backend-url/api
```

**Backend (.env or in Railway/Render):**
```
SECRET_KEY=your-secure-key
DEBUG=False
ALLOWED_HOSTS=your-backend-domain
DB_ENGINE=postgresql
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your-pass
DB_HOST=your-supabase-host
DB_PORT=5432
CORS_ALLOWED_ORIGINS=https://your-frontend-domain
RAZORPAY_KEY_ID=your-key
RAZORPAY_KEY_SECRET=your-secret
```

### Testing Connection After Deployment

```bash
# From frontend (DevTools console)
fetch('https://your-backend-url/api/products/')
  .then(r => r.json())
  .then(d => console.log('✅ Connected!', d.count, 'products'))
  .catch(e => console.log('❌ Error:', e.message))
```

---

## Quick Start Commands Summary 🎯

### Local Setup (First Time)
```bash
# Backend
cd backend
python -m venv .venv
.venv\Scripts\activate  # PowerShell
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

### Add Products Locally
```bash
# Option 1: Admin Dashboard
# Go to http://localhost:8000/admin

# Option 2: Script
python add_products.py
```

### Deploy Updates
```bash
# For Railway/Render - just push to GitHub
git add .
git commit -m "Update products and styling"
git push origin main  # they'll auto-deploy
```

---

## Troubleshooting 🔧

### Backend Connection Error
```
Error: Failed to fetch from http://localhost:8000/api
```
**Solution:**
- Check backend is running: `python manage.py runserver`
- Check CORS in settings.py: `CORS_ALLOWED_ORIGINS`
- Check .env `ALLOWED_HOSTS`

### Database Connection Error
```
Error: could not connect to server: No such file or directory
```
**Solution:**
- Verify Supabase connection string
- Check DB_HOST, DB_USER, DB_PASSWORD
- Test locally with: `psql "your-connection-string"`

### Static Files Not Loading on Production
**Solution:**
```bash
# In production deployment settings:
python manage.py collectstatic --noinput
# And enable WhiteNoise in middleware (already done)
```

### CORS Error in Browser
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
- Add frontend domain to `CORS_ALLOWED_ORIGINS`
- Example: `CORS_ALLOWED_ORIGINS=https://mysite.vercel.app`

---

## Next Steps 📚

1. **Add More Products** using admin panel or scripts
2. **Set up Email Notifications** for orders
3. **Configure Payment Gateway** (Razorpay already integrated)
4. **Set up CDN** for images (Cloudinary/S3)
5. **Enable Analytics** (Google Analytics)
6. **Configure Email** (SendGrid/Mailgun)

---

## Support & Resources 📖

- [Django Documentation](https://docs.djangoproject.com)
- [React Docs](https://react.dev)
- [Railway Docs](https://docs.railway.app)
- [Vercel Docs](https://vercel.com/docs)
- [Supabase Docs](https://supabase.com/docs)

---

**Last Updated:** February 26, 2026
**Project:** Charmcaster E-Commerce Platform
**Status:** Ready for Deployment ✅

