"""
Quick Start Guide for Charmcaster Project
"""

## 🎯 Initial Setup (5 minutes)

### Backend
1. Create virtual environment: `python -m venv venv`
2. Activate: `venv\Scripts\activate` (Windows)
3. Install: `pip install -r requirements.txt`
4. Copy .env: `cp .env.example .env` (add your credentials)
5. Migrate: `python manage.py migrate`
6. Create admin: `python manage.py createsuperuser`
7. Run: `python manage.py runserver`

### Frontend
1. Navigate: `cd frontend`
2. Install: `npm install`
3. Create .env.local: `VITE_API_URL=http://localhost:8000/api`
4. Start: `npm run dev`

## ✅ Features implemented

✓ User authentication (signup/login/logout)
✓ Product listing with filtering
✓ Shopping cart
✓ Razorpay payment integration
✓ Order tracking
✓ Admin dashboard (add/edit/delete products)
✓ Sample request form (logs to Google Sheets)
✓ Responsive design
✓ Dark theme with premium UI

## 🚀 Next Steps

1. Upload light panel images
2. Set up Razorpay account
3. Configure Google Sheets
4. Customize company information
5. Deploy to production

## 📚 File Structure

- Backend: Django REST API
- Frontend: React with Vite
- Database: PostgreSQL (Supabase)
- Storage: Supabase, cloudinary, or AWS S3 (optional)

## 🔒 Security

- CORS configured
- JWT authentication ready
- Password hashing
- Form validation
- SQL injection protection (ORM)

## 📞 API Base URL

Development: `http://localhost:8000/api`
Production: `https://your-domain.onrender.com/api`
