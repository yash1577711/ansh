#!/bin/bash
# Backend startup script for Unix/Linux/Mac

echo "🚀 Starting Charmcaster Backend..."

# Activate virtual environment
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Collect static files
python manage.py collectstatic --noinput

# Start server
python manage.py runserver 0.0.0.0:8000

echo "✅ Server running on http://localhost:8000"
