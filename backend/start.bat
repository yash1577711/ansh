@echo off
REM Backend startup script for Windows

echo 🚀 Starting Charmcaster Backend...

REM Activate virtual environment
call venv\Scripts\activate

REM Install dependencies
pip install -r requirements.txt

REM Run migrations
python manage.py migrate

REM Collect static files
python manage.py collectstatic --noinput

REM Start server
python manage.py runserver 0.0.0.0:8000

echo ✅ Server running on http://localhost:8000
