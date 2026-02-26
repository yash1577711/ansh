# Complete Production Deployment Guide
## Charmcaster & Topstar E-Commerce Platform

This guide covers deploying to **Render** (Backend), **Vercel** (Frontend), and **Supabase** (Database) - all with free tiers.

---

## 📋 Table of Contents
1. [Supabase Setup (Database)](#supabase-setup)
2. [Environment Variables](#environment-variables)
3. [Backend Deployment (Render)](#backend-deployment-render)
4. [Frontend Deployment (Vercel)](#frontend-deployment-vercel)
5. [Razorpay Configuration](#razorpay-configuration)
6. [Google Sheets Integration](#google-sheets-integration)
7. [Local Testing](#local-testing)
8. [Troubleshooting](#troubleshooting)

---

## 🗄️ Supabase Setup

### Step 1: Create Supabase Account
1. Go to https://supabase.com
2. Click "Start your project"
3. Sign up with GitHub or email
4. Create a new project:
   - **Name**: `charmcaster-topstar` (or your choice)
   - **Region**: Choose closest to your users (e.g., `us-west-1`)
   - **Password**: Save securely
   - **Pricing Plan**: Free

### Step 2: Get Database Credentials
After project creation, go to **Project Settings** → **Database**:

```
Connection String (PostgreSQL):
postgresql://postgres:[YOUR_PASSWORD]@[YOUR_HOST]:5432/postgres

Save these values:
- DB_HOST: [YOUR_HOST].supabase.co
- DB_USER: postgres
- DB_PASSWORD: [YOUR_PASSWORD]
- DB_NAME: postgres
- DB_PORT: 5432
```

### Step 3: Enable Required Extensions
Go to **SQL Editor** and run:

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
```

### Step 4: Get API Keys
Go to **Settings** → **API Keys**:

```
Store these:
- SUPABASE_URL: [Project URL]
- SUPABASE_KEY: [Anon Public Key]
- SUPABASE_JWT_SECRET: [JWT Secret from Settings]
```

---

## 🔐 Environment Variables

### Backend (.env file)
Create `backend/.env`:

```env
# ========== DJANGO CORE ==========
SECRET_KEY=django-insecure-your-secret-key-here-change-in-production
DEBUG=False
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com,your-app.onrender.com,localhost,127.0.0.1

# ========== DATABASE (SUPABASE PostgreSQL) ==========
DB_ENGINE=postgresql
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your_supabase_password_here
DB_HOST=your-project.supabase.co
DB_PORT=5432

# ========== SUPABASE ==========
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_anon_public_key_here
SUPABASE_JWT_SECRET=your_jwt_secret_here

# ========== CORS CONFIGURATION ==========
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:8000,https://yourdomain.vercel.app,https://yourdomain.com

# ========== RAZORPAY (Payment Gateway) ==========
# Get from: https://dashboard.razorpay.com/app/keys
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_key_secret_here

# For production, use live keys:
# RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxx
# RAZORPAY_KEY_SECRET=your_live_key_secret_here

# ========== GOOGLE SHEETS INTEGRATION ==========
GOOGLE_SHEETS_KEY_FILE=google-credentials.json
GOOGLE_SHEETS_FORM_ID=your_google_sheets_id_here

# ========== EMAIL CONFIGURATION ==========
EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your_app_password_here
```

### Frontend (.env.local file)
Create `frontend/.env.local`:

```env
# API Configuration
VITE_API_URL=http://localhost:8000/api
VITE_API_TIMEOUT=30000

# For production:
# VITE_API_URL=https://your-app.onrender.com/api

# Razorpay (same as backend)
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx

# App Configuration
VITE_APP_NAME=Charmcaster & Topstar
VITE_APP_URL=http://localhost:3000

# For production:
# VITE_APP_URL=https://yourdomain.vercel.app
```

---

## 🚀 Backend Deployment (Render)

### Step 1: Prepare Render Deployment

**Option A: Using Existing Configuration**
Backend already has `Procfile` and `app.json` configured.

**Option B: Manual Configuration**
Files should be:
- `Procfile` in backend root:
  ```
  web: gunicorn charmcaster.wsgi:application
  release: python manage.py migrate
  ```

- `render.yaml` in project root:
  ```yaml
  services:
    - type: web
      name: charmcaster-api
      env: python
      buildCommand: pip install -r requirements.txt
      startCommand: gunicorn charmcaster.wsgi:application
      envVars:
        - key: PYTHON_VERSION
          value: 3.13
  ```

### Step 2: Create Render Account
1. Go to https://render.com
2. Sign up (use GitHub for easier deployment)
3. Click "New +" → "Web Service"

### Step 3: Connect Repository
1. Select "Connect Repository" (GitHub)
2. Choose your repository
3. Select branch: `main` or `master`

### Step 4: Configure Service
```
Name: charmcaster-api
Environment: Python 3
Region: (pick closest region)
Root Directory: backend
Build Command: pip install -r requirements.txt
Start Command: gunicorn charmcaster.wsgi:application --workers 4 --timeout 120
```

### Step 5: Add Environment Variables
In Render Dashboard:
1. Go to your service
2. Environment
3. Add each variable from backend `.env`:

| Key | Value |
|-----|-------|
| `SECRET_KEY` | (generate new one) |
| `DEBUG` | `False` |
| `DB_ENGINE` | `postgresql` |
| `DB_NAME` | postgres |
| `DB_USER` | postgres |
| `DB_PASSWORD` | (from Supabase) |
| `DB_HOST` | (from Supabase) |
| `DB_PORT` | 5432 |
| `SUPABASE_URL` | (your Supabase URL) |
| `SUPABASE_KEY` | (your Supabase key) |
| `RAZORPAY_KEY_ID` | (your Razorpay ID) |
| `RAZORPAY_KEY_SECRET` | (your Razorpay secret) |
| `CORS_ALLOWED_ORIGINS` | (your Vercel domain + localhost) |

### Step 6: Deploy
1. Click "Deploy"
2. Wait for build to complete (5-10 minutes)
3. Your API will be at: `https://charmcaster-api.onrender.com`

### Step 7: Run Migrations (After First Deploy)
In Render Shell:
```bash
python manage.py migrate
python manage.py createsuperuser
```

---

## 🌐 Frontend Deployment (Vercel)

### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Sign up with GitHub

### Step 2: Deploy Project
1. Click "Add New..." → "Project"
2. Import your GitHub repository
3. Select: `frontend` as root directory

### Step 3: Configure Build & Deployment
```
Framework: Vite
Build Command: npm run build
Output Directory: dist
```

### Step 4: Add Environment Variables
In Vercel Dashboard → Project Settings → Environment Variables:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://charmcaster-api.onrender.com/api` |
| `VITE_RAZORPAY_KEY_ID` | (your Razorpay test/live key) |
| `VITE_APP_URL` | (your Vercel URL) |

### Step 5: Deploy
1. Click "Deploy"
2. Vercel will auto-deploy on every push to main branch
3. Your site will be at: `https://yourdomain.vercel.app`

### Step 6: Configure Custom Domain (Optional)
1. In Vercel Dashboard → Project Settings → Domains
2. Add your custom domain
3. Follow DNS instructions for your domain registrar

---

## 💳 Razorpay Configuration

### Step 1: Create Razorpay Account
1. Go to https://razorpay.com
2. Sign up with email and phone
3. Dashboard → Account Settings → API Keys

### Test Keys (Development)
```
Key ID: rzp_test_xxxxxxxxxxxx
Key Secret: Get from dashboard
```

### Live Keys (Production)
1. Complete KYC verification
2. Activate live mode
3. Copy live keys (starts with `rzp_live_`)

### Integration in Code
Backend already uses these from `.env`:
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`

Frontend uses from `.env.local`:
- `VITE_RAZORPAY_KEY_ID`

---

## 📧 Google Sheets Integration

### Step 1: Create Google Cloud Project
1. Go to https://console.cloud.google.com
2. Create new project: "Charmcaster API"
3. Enable APIs:
   - Google Sheets API
   - Google Drive API

### Step 2: Create Service Account
1. Go to Credentials
2. Create Service Account
3. Create JSON key file
4. Download and save as `google-credentials.json` in backend root

### Step 3: Create Google Sheet
1. Create spreadsheet titled "Charmcaster Form Submissions"
2. Add columns: timestamp, name, email, phone, message, company_type
3. Share with service account email (from JSON file)

### Step 4: Configure Backend
In `backend/.env`:
```env
GOOGLE_SHEETS_KEY_FILE=google-credentials.json
GOOGLE_SHEETS_FORM_ID=your_sheet_id_from_url
```

### Step 5: Deploy to Render
1. Add `google-credentials.json` to backend root
2. In Render, set:
```env
GOOGLE_SHEETS_KEY_FILE=/opt/render/project/src/google-credentials.json
GOOGLE_SHEETS_FORM_ID=your_sheet_id
```

---

## 🧪 Local Testing

### Test Backend + Supabase
```bash
# Navigate to backend
cd backend

# Update .env with Supabase credentials
# DB_ENGINE=postgresql
# DB_HOST=your-project.supabase.co
# DB_PASSWORD=your_password
# etc.

# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Start server
python manage.py runserver
```

### Test Frontend
```bash
# Navigate to frontend
cd frontend

# Update .env.local with backend URL
# VITE_API_URL=http://localhost:8000/api

# Install dependencies
npm install

# Start dev server
npm run dev
```

### Test Full Stack
1. Backend running: http://localhost:8000
2. Frontend running: http://localhost:3000
3. API endpoint: http://localhost:8000/api
4. Test login at: http://localhost:3000/login

---

## 📝 Important Deployment Steps

### Before Going Live:

1. **Generate New Secret Key**
   ```bash
   python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
   ```

2. **Update DEBUG = False** in production

3. **Configure ALLOWED_HOSTS** with your domain

4. **Add CORS Origins** for your frontend URL

5. **Use Live Razorpay Keys** (not test keys)

6. **Set up Email Service** (Gmail or SendGrid)

7. **Enable HTTPS** everywhere

8. **Backup Database Regularly** (Supabase daily backups included in free tier)

---

## 🔗 Important Links

| Service | Link | Notes |
|---------|------|-------|
| Supabase | https://supabase.com | Database hosting |
| Render | https://render.com | Backend hosting |
| Vercel | https://vercel.com | Frontend hosting |
| Razorpay | https://razorpay.com | Payment gateway |
| Google Cloud | https://console.cloud.google.com | Google Sheets API |

---

## 🐛 Troubleshooting

### Backend Issues

**Error: "Could not connect to database"**
- Check Supabase credentials in `.env`
- Verify IP whitelist in Supabase settings
- Ensure `DB_ENGINE=postgresql`

**Error: "Migration failed"**
```bash
# Reset database (careful!)
python manage.py migrate accounts zero
```

**502 Gateway Error on Render**
- Check Render logs: `$ render logs`
- Verify all env variables are set
- Check if migrations ran: `$ render run python manage.py migrate`

### Frontend Issues

**Error: "Cannot reach API"**
- Check `VITE_API_URL` in `.env.local`
- Verify backend is running and accessible
- Check CORS_ALLOWED_ORIGINS on backend

**Build fails on Vercel**
```bash
# Test locally first
npm run build
npm run preview
```

**Razorpay payment fails**
- Use test keys for development
- Verify `RAZORPAY_KEY_ID` is correct
- Check payment amount is in paise (multiply by 100)

### Supabase Issues

**Cannot connect from Render**
- Add Render service IP to Supabase IP whitelist
- Or disable IP restrictions temporarily
- Check database password for special characters

---

## 📞 Quick Start Commands

### Local Development
```bash
# Backend
cd backend
python -m venv .venv
source .venv/bin/activate  # or .venv\Scripts\activate on Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

### Deploy to Production
```bash
# Push code to GitHub
git add .
git commit -m "Deployment configuration"
git push origin main

# Render auto-deploys on push
# Monitor: https://dashboard.render.com

# Vercel auto-deploys on push
# Monitor: https://vercel.com/dashboard
```

### Monitor Live Site
```bash
# Backend logs (Render)
render logs --service charmcaster-api

# Frontend logs (Vercel)
# View in Vercel Dashboard → Deployments → Details
```

---

## ✅ Post-Deployment Checklist

- [ ] Backend deployed and running on Render
- [ ] Frontend deployed and running on Vercel
- [ ] Database connected to Supabase
- [ ] All environment variables configured
- [ ] Migrations run successfully
- [ ] Razorpay keys active
- [ ] Email service configured
- [ ] CORS properly set up
- [ ] Domain name configured (optional)
- [ ] SSL/TLS certificates auto-renewed
- [ ] Daily backups enabled
- [ ] Error monitoring set up (Sentry recommended)
- [ ] Analytics configured (Google Analytics)

---

## 📚 Additional Resources

- Django Deployment: https://docs.djangoproject.com/en/4.2/howto/deployment/
- React Deployment: https://vitejs.dev/guide/static-deploy.html
- DRF Setup: https://www.django-rest-framework.org/topics/deployment/
- PostgreSQL Best Practices: https://supabase.com/docs/guides/self-hosting/postgres

---

**Last Updated**: February 24, 2026  
**Version**: 1.0
