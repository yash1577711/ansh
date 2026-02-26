# 🚀 Quick Start Guide - Charmcaster Platform

## ⚡ 5-Minute Local Setup

### Prerequisites
- Python 3.9+ installed
- Node.js 16+ installed
- Git installed

### Step 1: Clone & Setup Backend (2 min)
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate  # On PowerShell

pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser  # Create admin account
```

### Step 2: Setup Frontend (1 min)
```bash
cd frontend
npm install
```

### Step 3: Start Both Servers (2 min)

**Terminal 1 - Backend:**
```bash
cd backend
.venv\Scripts\activate
python manage.py runserver
# Output: Starting development server at http://127.0.0.1:8000/
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Output: VITE v4.5.14  ready in 245 ms
#         ➜ Local:   http://localhost:3000/
```

### Step 4: Access Application
- 🌐 Frontend: http://localhost:3000
- 🔧 Admin: http://localhost:8000/admin
- 📡 API: http://localhost:8000/api

---

## 🛒 Adding Products (Quickest Way)

### Method 1: Admin Panel (1 minute)
1. Go to http://localhost:8000/admin
2. Login with your superuser credentials
3. Click **Products** → **+ Add Product**
4. Fill in details and save

### Method 2: Automated Script (30 seconds)
```bash
cd backend
python add_products.py
# Creates 8 sample products automatically
```

---

## ✅ Verify Everything Works

### Test Connection
```bash
# From project root
python test_connection.py

# Should show:
# ✅ Backend is running
# ✅ Frontend is running  
# ✅ API responding
# ✅ Database configured
```

### Manual Testing
Open browser console and run:
```javascript
// Test API
fetch('http://localhost:8000/api/products/')
  .then(r => r.json())
  .then(d => console.log('✅ Connected!', d.count, 'products'))
  .catch(e => console.log('❌ Error:', e))
```

---

## 🌐 Free Hosting Options Summary

| Component | Option | Setup Time | Cost | Link |
|-----------|--------|-----------|------|------|
| **Backend** | Railway + Postgres | 10 min | FREE (until Sept 2024) | railway.app |
| **Backend** | Render | 10 min | FREE tier | render.com |
| **Frontend** | Vercel | 2 min | FREE | vercel.com |
| **Frontend** | Netlify | 2 min | FREE | netlify.com |
| **Database** | Supabase | 5 min | FREE (500MB) | supabase.com |
| **Total Setup** | Full Stack | **27 min** | **FREE** | ✅ |

---

## 🚀 Deploy to Production (30 minutes)

### Step 1: Setup Supabase Database (5 min)
```
1. Go to supabase.com → Create account
2. New project → Choose region → Wait for creation
3. Settings → Database → Copy connection string
```

### Step 2: Deploy Backend on Railway (10 min)
```
1. Go to railway.app → New Project → Deploy from GitHub
2. Select your navbar repository
3. Add environment variables (see DEPLOYMENT_AND_SETUP_GUIDE.md)
4. Deploy! Your URL: https://your-app-name.railway.app/api
```

### Step 3: Deploy Frontend on Vercel (5 min)
```
1. Go to vercel.com → New Project → Select GitHub repo
2. Add VITE_API_URL = your-railway-url/api
3. Deploy! Your URL: https://your-site.vercel.app
```

### Step 4: Update CORS on Backend
```
In Railway environment variables:
CORS_ALLOWED_ORIGINS=https://your-site.vercel.app,https://your-app-name.railway.app
```

**Done!** 🎉 Your site is live at `https://your-site.vercel.app`

---

## 📦 Project Structure

```
navbar/
├── backend/                 # Django REST API
│   ├── charmcaster/        # Main Django project
│   ├── products/           # Product models & APIs
│   ├── accounts/           # User authentication
│   ├── orders/             # Order management
│   ├── add_products.py     # Script to add products
│   ├── manage.py           # Django CLI
│   ├── requirements.txt    # Python dependencies
│   └── .env                # Environment variables
│
├── frontend/               # React + Vite
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── services/      # API services
│   │   ├── store/         # State management
│   │   └── App.jsx
│   ├── package.json       # npm dependencies
│   ├── vite.config.js     # Vite configuration
│   └── .env.example       # Environment template
│
├── DEPLOYMENT_AND_SETUP_GUIDE.md  # Detailed guide
├── test_connection.py              # Connection test script
└── README.md (this file)
```

---

## 🔑 Key Features Already Built

✅ **Backend (Django)**
- User authentication (Register/Login)
- Product management
- Shopping cart
- Order processing
- Razorpay payment integration
- PostgreSQL + SQLite support
- CORS configured
- Admin dashboard

✅ **Frontend (React)**
- Modern Nexcent-style design (light green theme)
- Responsive mobile/tablet/desktop
- Product listing & filtering
- Shopping cart
- Checkout & payment
- Admin dashboard
- Authentication pages

✅ **Database**
- SQLite (local development)
- PostgreSQL (production via Supabase)
- 8 sample products included

---

## 🐛 Common Issues & Solutions

### Issue: Backend connection error
```bash
# Check backend is running
curl http://localhost:8000/api/products/

# If failed, restart:
python manage.py runserver
```

### Issue: CORS error in console
```
Solution: Check CORS_ALLOWED_ORIGINS in .env
Should include: http://localhost:3000
```

### Issue: Database error
```bash
# Reset database
rm backend/db.sqlite3
python manage.py migrate
```

### Issue: Module not found error
```bash
# Reinstall dependencies
pip install -r backend/requirements.txt
npm install --prefix frontend
```

---

## 📞 Support

For detailed information, see: **DEPLOYMENT_AND_SETUP_GUIDE.md**

Key sections:
- ✅ Verifying Backend-Frontend Connection
- 📦 Adding Products (3 methods)
- 🚀 Hosting Backend for Free (Railway/Render)
- 🌐 Hosting Frontend for Free (Vercel/Netlify)
- 🗄️  Setting up Database (Supabase)
- 🔗 Connecting Everything Together

---

## 🎯 Next Steps

1. ✅ Start local servers
2. ✅ Add products via admin
3. ✅ Test checkout flow
4. ✅ Deploy to Railway (backend)
5. ✅ Deploy to Vercel (frontend)
6. ✅ Configure Supabase
7. ✅ Update payment keys (Razorpay)
8. 🚀 Go live!

---

**Ready to go live?** Check out DEPLOYMENT_AND_SETUP_GUIDE.md for step-by-step production deployment!

Last Updated: February 26, 2026
