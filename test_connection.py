#!/usr/bin/env python
"""
Test connection between frontend and backend
Run with: python test_connection.py
"""

import os
import json
import subprocess
from pathlib import Path

def print_section(title):
    print("\n" + "="*60)
    print(f"🔍 {title}")
    print("="*60)

def check_backend_running():
    """Check if Django backend is running"""
    import socket
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    result = sock.connect_ex(('127.0.0.1', 8000))
    sock.close()
    return result == 0

def check_frontend_running():
    """Check if Vite frontend is running"""
    import socket
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    result = sock.connect_ex(('127.0.0.1', 3000))
    sock.close()
    return result == 0

def check_env_file():
    """Check environment files"""
    print_section("Environment Configuration")
    
    backend_env = Path('backend/.env')
    frontend_env = Path('frontend/.env')
    
    if backend_env.exists():
        print("✅ Backend .env found")
        with open(backend_env) as f:
            content = f.read()
            if 'SECRET_KEY' in content:
                print("   ✅ SECRET_KEY configured")
            if 'ALLOWED_HOSTS' in content:
                print("   ✅ ALLOWED_HOSTS configured")
            if 'CORS_ALLOWED_ORIGINS' in content:
                print("   ✅ CORS configured")
    else:
        print("⚠️  Backend .env not found")
    
    if frontend_env.exists():
        print("✅ Frontend .env found")
    else:
        print("⚠️  Frontend .env not found (using defaults)")

def check_backend_health():
    """Check backend health endpoint"""
    print_section("Backend Status")
    
    if check_backend_running():
        print("✅ Backend is running on http://localhost:8000")
        
        try:
            import requests
            response = requests.get('http://localhost:8000/api/products/', timeout=5)
            if response.status_code == 200:
                data = response.json()
                count = len(data.get('results', data)) if isinstance(data, dict) else len(data)
                print(f"✅ API responding (Status: {response.status_code})")
                print(f"   📦 Products found: {count}")
            else:
                print(f"⚠️  API returned status {response.status_code}")
        except Exception as e:
            print(f"❌ Error connecting to API: {e}")
    else:
        print("❌ Backend NOT running on port 8000")
        print("   Run: python manage.py runserver")

def check_frontend_health():
    """Check frontend health"""
    print_section("Frontend Status")
    
    if check_frontend_running():
        print("✅ Frontend is running on http://localhost:3000")
    else:
        print("❌ Frontend NOT running on port 3000")
        print("   Run: npm run dev")

def check_database():
    """Check database configuration"""
    print_section("Database Configuration")
    
    backend_env = Path('backend/.env')
    if backend_env.exists():
        with open(backend_env) as f:
            content = f.read()
            if 'sqlite3' in content or 'DB_ENGINE=sqlite3' not in content:
                print("✅ Using SQLite (Local Development)")
                db_file = Path('backend/db.sqlite3')
                if db_file.exists():
                    size_mb = db_file.stat().st_size / (1024*1024)
                    print(f"   📊 Database size: {size_mb:.2f} MB")
                else:
                    print("   ⚠️  Database file not created yet")
                    print("   Run: python manage.py migrate")
            elif 'postgresql' in content:
                print("✅ Using PostgreSQL")
                # Try to extract DB details from .env
                for line in content.split('\n'):
                    if 'DB_HOST' in line:
                        print(f"   🔗 {line}")

def check_cors():
    """Check CORS configuration"""
    print_section("CORS Configuration")
    
    backend_env = Path('backend/.env')
    if backend_env.exists():
        with open(backend_env) as f:
            for line in f:
                if 'CORS_ALLOWED_ORIGINS' in line:
                    origins = line.split('=')[1].strip()
                    print("✅ CORS Origins configured:")
                    for origin in origins.split(','):
                        print(f"   • {origin.strip()}")

def test_api_endpoints():
    """Test key API endpoints"""
    print_section("API Endpoint Tests")
    
    if not check_backend_running():
        print("❌ Backend not running, skipping tests")
        return
    
    try:
        import requests
        
        endpoints = [
            ('/api/products/', 'GET', 'Products List'),
            ('/api/auth/login/login/', 'POST', 'Login Endpoint'),
            ('/api/auth/register/register/', 'POST', 'Register Endpoint'),
        ]
        
        for endpoint, method, name in endpoints:
            url = f'http://localhost:8000{endpoint}'
            try:
                if method == 'GET':
                    response = requests.get(url, timeout=3)
                else:
                    response = requests.post(url, json={}, timeout=3)
                
                status = f"✅ {response.status_code}"
                print(f"{status} - {name} → {endpoint}")
            except Exception as e:
                print(f"❌ {name} → {endpoint} (Error: {str(e)[:40]})")
    except ImportError:
        print("⚠️  Install requests: pip install requests")

def main():
    print("\n" + "="*60)
    print("🔧 Charmcaster Connection Test Suite")
    print("="*60)
    
    check_env_file()
    check_frontend_health()
    check_backend_health()
    check_database()
    check_cors()
    test_api_endpoints()
    
    print("\n" + "="*60)
    print("✅ Test Complete!")
    print("="*60 + "\n")
    
    # Quick fixes
    if not check_backend_running() and not check_frontend_running():
        print("📌 Quick Start:")
        print("   Terminal 1: cd backend && python manage.py runserver")
        print("   Terminal 2: cd frontend && npm run dev\n")

if __name__ == '__main__':
    main()
