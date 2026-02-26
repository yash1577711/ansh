# Deployment Configuration Guide

## 🚀 Deployment Checklist

### Step 1: Backend Deployment (Render)

1. **Create Render Account**
   - Go to https://render.com
   - Sign up with GitHub

2. **Create PostgreSQL Database**
   - Create new PostgreSQL
   - Note the connection string

3. **Create Web Service**
   - Connect GitHub repository
   - Select `backend` directory as root
   - Runtime: Python 3.9
   - Build Command: `pip install -r requirements.txt && python manage.py migrate`
   - Start Command: `gunicorn charmcaster.wsgi:application`

4. **Environment Variables**
   ```
   SECRET_KEY=generate-long-random-key-here
   DEBUG=False
   ALLOWED_HOSTS=your-app.onrender.com
   
   DB_HOST=your-postgres-host
   DB_NAME=postgres
   DB_USER=postgres
   DB_PASSWORD=your-db-password
   DB_PORT=5432
   
   RAZORPAY_KEY_ID=your_production_key
   RAZORPAY_KEY_SECRET=your_production_secret
   
   SUPABASE_URL=your-supabase-url
   SUPABASE_KEY=your-supabase-key
   
   GOOGLE_SHEETS_KEY_FILE=google-credentials.json
   GOOGLE_SHEETS_FORM_ID=your-sheet-id
   
   CORS_ALLOWED_ORIGINS=https://your-frontend-url.vercel.app,https://your-domain.com
   ```

5. **Upload Google Credentials**
   - Create `google-credentials.json` file
   - Keep it in root directory (add to .gitignore)
   - Or use environment variable for key content

### Step 2: Frontend Deployment (Vercel)

1. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up with GitHub

2. **Create Project**
   - Import GitHub repository
   - Select `frontend` directory
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

3. **Environment Variables**
   ```
   VITE_API_URL=https://your-backend.onrender.com/api
   ```

4. **Deploy**
   - Vercel automatically deploys on push to main

### Step 3: Database Setup (Supabase)

1. **Create Project**
   - Go to https://supabase.com
   - Create new project
   - Wait for setup (5-10 minutes)

2. **Get Credentials**
   - Copy Database URL
   - Copy API URL and API Key
   - Add to backend environment variables

3. **Initialize Database**
   ```bash
   # After deployment, remote run migrations
   cd backend
   python manage.py migrate --settings=charmcaster.settings
   ```

### Step 4: Media Storage (Optional - Advanced)

For production image hosting, use one of:

**Option A: Supabase Storage**
```python
# Add to settings.py
STORAGES = {
    'default': {
        'BACKEND': 'storages.backends.s3boto3.S3Boto3Storage',
        'OPTIONS': {
            'AWS_STORAGE_BUCKET_NAME': 'your-bucket',
            'AWS_S3_REGION_NAME': 'auto',
            'AWS_S3_ENDPOINT_URL': 'your-supabase-url/storage',
        }
    }
}
```

**Option B: Cloudinary**
```
pip install django-cloudinary-storage
# Add settings in settings.py
CLOUDINARY_STORAGE = {
    'CLOUD_NAME': 'your-cloud-name',
    'API_KEY': 'your-api-key',
    'API_SECRET': 'your-api-secret',
}
```

**Option C: AWS S3**
```
pip install django-storages[s3]
# Configure in settings.py
```

### Step 5: Domain Management

1. **Point Domain to Vercel**
   - Add domain in Vercel dashboard
   - Update DNS records with Vercel settings

2. **SSL Certificate**
   - Vercel: Automatic
   - Render: Automatic

3. **Update CORS**
   - Add production domain to `CORS_ALLOWED_ORIGINS`
   - Update Razorpay callback URLs
   - Update Google Sheets authorized URIs

### Step 6: Final Checks

- [ ] Test user signup/login
- [ ] Test product listing
- [ ] Test admin dashboard (create product)
- [ ] Test payment flow (Razorpay test transaction)
- [ ] Check Google Sheets logging
- [ ] Test email notifications
- [ ] Monitor performance
- [ ] Check logs for errors

## 🔍 Monitoring

**Render Dashboard**
- Check server logs
- Monitor resource usage
- Review deployment history

**Supabase Dashboard**
- Check database size
- Monitor API requests
- View real-time database activity

**Razorpay Dashboard**
- Monitor transactions
- Check payment settlement
- Review failed payments

**Vercel Dashboard**
- Check build logs
- Monitor serverless functions
- Check analytics

## 🐛 Troubleshooting

**502 Bad Gateway**
- Check backend server status
- Review error logs on Render
- Verify environment variables
- Check database connection

**CORS Error**
- Verify CORS_ALLOWED_ORIGINS
- Check frontend URL
- Clear browser cache

**Database Connection Failed**
- Verify connection string
- Check credentials
- Ensure database is running
- Check firewall/security groups

**Payment not working**
- Verify Razorpay keys
- Check callback URL
- Review Razorpay logs
- Test with test credentials first

## 💡 Performance Optimization

1. **Caching**
   ```python
   from django.views.decorators.cache import cache_page
   @cache_page(60 * 15)  # 15 minutes
   ```

2. **Database Optimization**
   - Use select_related() for foreign keys
   - Use prefetch_related() for reverse relations
   - Add database indexes

3. **Image Optimization**
   - Use WebP format
   - Compress images
   - Use CDN

4. **Frontend Optimization**
   - Code splitting
   - Tree shaking
   - Lazy loading

## 🔐 Security in Production

1. **Environment Variables**
   - Never commit .env to Git
   - Use platform-provided secret management
   - Rotate secrets regularly

2. **HTTPS Only**
   - Enforce HTTPS redirect
   - Set HSTS headers
   - Use secure cookies

3. **API Security**
   - Rate limiting
   - Input validation
   - SQL injection prevention
   - CSRF protection

4. **Database**
   - Regular backups
   - Strong passwords
   - Access control
   - Encryption

## 📊 Scaling Strategy

- Monitor metrics continuously
- Upgrade tier if needed
- Implement caching layer (Redis)
- Use CDN for static files
- Consider load balancing

---

**Deployment Cost Estimate (Free Tier)**
- Render: Free Web Service (limited)
- Vercel: Free Tier
- Supabase: Free Database (500MB)
- Razorpay: No setup fee (transaction-based)

**Estimated Production Cost**
- Render: $7-20/month
- Vercel: Free-$20/month
- Supabase: $25+/month
- Total: $50-100/month for mid-tier
