# Comprehensive Setup and Deployment Guide

## Charmcaster - Premium Light Panel Showcase

A full-stack e-commerce platform for Charmcaster and Topstar light panels with admin dashboard, Razorpay payments, and Google Sheets integration.

### Tech Stack

**Backend:**
- Django 4.2
- Django REST Framework
- PostgreSQL (via Supabase)
- Razorpay API
- Google Sheets API

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- Zustand (State Management)
- Axios

**Hosting:**
- Backend: Render (Free Tier)
- Frontend: Vercel (Free Tier)
- Database: Supabase (Free Tier)

---

## 📋 Prerequisites

- Python 3.9+
- Node.js 16+
- npm or yarn
- Git
- Supabase Account (Free)
- Razorpay Account
- Google Sheets & Google Cloud Console Access

---

## 🚀 Quick Start

### Backend Setup (Django)

1. **Create virtual environment:**
```bash
cd backend
python -m venv venv
# Windows
venv\Scripts\activate
# Mac/Linux
source venv/bin/activate
```

2. **Install dependencies:**
```bash
pip install -r requirements.txt
```

3. **Create `.env` file:**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Configure Supabase:**
- Go to [supabase.com](https://supabase.com)
- Create a new project
- Copy connection string to `.env`
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-key
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your-password
DB_HOST=your-project.supabase.co
```

5. **Run migrations:**
```bash
python manage.py migrate
```

6. **Create superuser:**
```bash
python manage.py createsuperuser
```

7. **Start development server:**
```bash
python manage.py runserver
```

Backend runs on: http://localhost:8000

### Frontend Setup (React)

1. **Install dependencies:**
```bash
cd frontend
npm install
```

2. **Create `.env.local`:**
```
VITE_API_URL=http://localhost:8000/api
```

3. **Start development server:**
```bash
npm run dev
```

Frontend runs on: http://localhost:3000

---

## 🔧 Configuration

### Razorpay Setup

1. Create account at [razorpay.com](https://razorpay.com)
2. Get API credentials from Dashboard
3. Add to `.env`:
```
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
```

### Google Sheets Integration

1. Create a project in [Google Cloud Console](https://console.cloud.google.com)
2. Enable Google Sheets API
3. Create Service Account and download JSON
4. Save JSON to `backend/google-credentials.json`
5. Share Google Sheet with service account email
6. Add to `.env`:
```
GOOGLE_SHEETS_KEY_FILE=google-credentials.json
GOOGLE_SHEETS_FORM_ID=your_sheet_id
```

### Admin Panel Setup

After creating superuser, mark as admin:

```python
# In Django shell
python manage.py shell
from django.contrib.auth.models import User
from accounts.models import UserProfile

user = User.objects.get(username='admin')
profile = UserProfile.objects.get(user=user)
profile.is_admin = True
profile.save()
```

---

## 📦 Deployment

### Backend to Render

1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. Create new Web Service
4. Connect GitHub repository
5. Set environment variables matching `.env`
6. Deploy

### Frontend to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import project from GitHub
3. Set `VITE_API_URL` to your Render backend URL
4. Deploy

### Environment Variables

**Backend (.env on Render):**
```
SECRET_KEY=your-long-secret-key
DEBUG=False
ALLOWED_HOSTS=your-domain.onrender.com
DB_HOST=your-db-host
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your-db-password
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret
SUPABASE_URL=your_url
SUPABASE_KEY=your_key
```

**Frontend (Environment in Vercel):**
```
VITE_API_URL=https://your-backend.onrender.com/api
```

---

## 🎨 Features

✅ **Product Showcase**
- Hero section with featured products
- Product filtering by category
- Sample request with popup modal
- Product images gallery

✅ **User Authentication**
- Signup/Login
- User dashboard with order history
- Order tracking

✅ **Admin Dashboard**
- Add/Edit/Delete products
- Manage inventory
- Order management
- Order status tracking

✅ **Shopping & Payment**
- Shopping cart
- Razorpay payment integration
- Order confirmation

✅ **Integration**
- Google Sheets logging
- Email notifications (ready to configure)
- Supabase database

✅ **Responsive Design**
- Mobile-first design
- Premium UI with gradients
- Smooth animations

---

## 📁 Project Structure

```
navbar/
├── backend/
│   ├── charmcaster/          # Main Django project
│   │   ├── settings.py       # Configuration
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── accounts/             # User management
│   ├── products/             # Product management
│   ├── orders/               # Order processing
│   ├── api/                  # API endpoints
│   │   └── services/
│   │       └── google_sheets.py
│   ├── manage.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/            # Page components
│   │   ├── store/            # Zustand store
│   │   ├── services/         # API services
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
```

---

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register/register/` - User registration
- `POST /api/auth/login/login/` - User login
- `POST /api/auth/logout/logout/` - User logout

### Products
- `GET /api/products/` - List products
- `GET /api/products/{id}/` - Product details
- `POST /api/products/{id}/request_sample/` - Request sample
- `POST /api/products/` - Create product (Admin)
- `PATCH /api/products/{id}/` - Update product (Admin)
- `DELETE /api/products/{id}/` - Delete product (Admin)

### Orders
- `POST /api/orders/create_order/` - Create order
- `POST /api/orders/verify_payment/` - Verify payment
- `GET /api/orders/my_orders/` - User's orders
- `POST /api/orders/{id}/update_status/` - Update status (Admin)

---

## 🐛 Troubleshooting

### CORS Issues
- Check `CORS_ALLOWED_ORIGINS` in `settings.py`
- Ensure frontend URL is added

### Database Connection
- Verify Supabase credentials in `.env`
- Check PostgreSQL port (usually 5432)

### Payment Issues
- Verify Razorpay credentials
- Check API keys in settings

### Google Sheets
- Verify service account has sheet access
- Check sheet ID in `.env`

---

## 📞 Support

For issues and features:
1. Check environment variables
2. Review logs in terminal
3. Check Django admin at `/admin/`
4. Verify API endpoints with Postman

---

## 📄 License

Private project - All rights reserved

---

## 🎯 Next Steps

1. ✅ Setup backend and frontend locally
2. ✅ Configure all external APIs
3. ✅ Test all features locally
4. ✅ Deploy to production
5. ✅ Monitor and optimize

For questions or support, contact your development team.
