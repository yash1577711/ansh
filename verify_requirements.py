#!/usr/bin/env python
"""
Verify all system requirements are installed
Run with: python verify_requirements.py
"""

import sys
import subprocess
from pathlib import Path

def print_header(text):
    print("\n" + "="*60)
    print(f"✓ {text}")
    print("="*60)

def check_python_version():
    """Check Python version"""
    version = sys.version_info
    min_version = (3, 9)
    
    if version >= min_version:
        print(f"✅ Python {version.major}.{version.minor}.{version.micro}")
        return True
    else:
        print(f"❌ Python {version.major}.{version.minor} (Required: 3.9+)")
        return False

def check_pip_packages():
    """Check backend dependencies"""
    print_header("Backend Dependencies (Python)")
    
    requirements_file = Path('backend/requirements.txt')
    if not requirements_file.exists():
        print("⚠️  requirements.txt not found")
        return False
    
    required = {}
    with open(requirements_file) as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith('#'):
                pkg = line.split('==')[0].split('>=')[0].split('<')[0].strip()
                version = line.split('==')[1] if '==' in line else 'any'
                required[pkg.lower()] = version
    
    # Get installed packages
    result = subprocess.run(
        [sys.executable, '-m', 'pip', 'list', '--format=json'],
        capture_output=True,
        text=True
    )
    
    if result.returncode != 0:
        print("❌ Could not read installed packages")
        return False
    
    import json
    installed = {pkg['name'].lower(): pkg['version'] for pkg in json.loads(result.stdout)}
    
    missing = []
    for pkg, version in required.items():
        if pkg in installed:
            print(f"✅ {pkg} ({installed[pkg]})")
        else:
            print(f"❌ {pkg} (Missing - Required: {version})")
            missing.append(pkg)
    
    if missing:
        print(f"\n⚠️  Missing packages: {', '.join(missing)}")
        print("Run: pip install -r backend/requirements.txt")
        return False
    
    return True

def check_npm_packages():
    """Check frontend dependencies"""
    print_header("Frontend Dependencies (Node.js)")
    
    # Check if node_modules exists
    node_modules = Path('frontend/node_modules')
    
    if not node_modules.exists():
        print("⚠️  node_modules not found")
        print("Run: cd frontend && npm install")
        return False
    
    # Count packages
    package_count = sum(1 for _ in node_modules.iterdir())
    print(f"✅ node_modules exists ({package_count} packages)")
    
    # Check package.json
    package_json = Path('frontend/package.json')
    if package_json.exists():
        import json
        with open(package_json) as f:
            data = json.load(f)
            key_deps = ['react', 'vite', 'tailwindcss', 'axios']
            print("\n📦 Key Dependencies:")
            for dep in key_deps:
                deps = data.get('dependencies', {})
                if dep in deps:
                    print(f"   ✅ {dep} ({deps[dep]})")
                else:
                    print(f"   ❌ {dep} (Missing)")
    
    return True

def check_files():
    """Check important files"""
    print_header("Project Files")
    
    files_to_check = [
        ('backend/.env', 'Backend environment'),
        ('backend/manage.py', 'Django management'),
        ('backend/requirements.txt', 'Python dependencies'),
        ('frontend/package.json', 'Node dependencies'),
        ('frontend/src/App.jsx', 'React app'),
        ('DEPLOYMENT_AND_SETUP_GUIDE.md', 'Deployment guide'),
        ('QUICK_START.md', 'Quick start guide'),
    ]
    
    all_exist = True
    for file_path, description in files_to_check:
        path = Path(file_path)
        if path.exists():
            print(f"✅ {description:<25} ({file_path})")
        else:
            print(f"❌ {description:<25} (Missing: {file_path})")
            all_exist = False
    
    return all_exist

def check_database():
    """Check database setup"""
    print_header("Database Configuration")
    
    db_file = Path('backend/db.sqlite3')
    
    if db_file.exists():
        size_mb = db_file.stat().st_size / (1024*1024)
        print(f"✅ SQLite database exists")
        print(f"   📊 Size: {size_mb:.2f} MB")
        
        # Try to check tables
        try:
            import sqlite3
            conn = sqlite3.connect(str(db_file))
            cursor = conn.cursor()
            cursor.execute("SELECT name FROM sqlite_master WHERE type='table'")
            tables = cursor.fetchall()
            print(f"   📋 Tables: {len(tables)}")
            if len(tables) > 0:
                print(f"      {', '.join([t[0] for t in tables[:5]])}")
            conn.close()
        except Exception as e:
            print(f"   ⚠️  Could not read database: {e}")
    else:
        print("⚠️  SQLite database not created")
        print("   Run: python manage.py migrate")
    
    return db_file.exists()

def check_venv():
    """Check if virtual environment is active"""
    print_header("Virtual Environment")
    
    if hasattr(sys, 'real_prefix') or (hasattr(sys, 'base_prefix') and sys.base_prefix != sys.prefix):
        print("✅ Virtual environment is active")
        print(f"   📍 Location: {sys.prefix}")
        return True
    else:
        print("⚠️  Virtual environment NOT active")
        print("   Run: .venv\\Scripts\\activate (PowerShell)")
        return False

def main():
    print("\n" + "="*60)
    print("📋 Charmcaster Requirements Verification")
    print("="*60)
    
    results = {
        'Python Version': check_python_version(),
        'Virtual Env': check_venv(),
        'Python Packages': check_pip_packages(),
        'Node Packages': check_npm_packages(),
        'Project Files': check_files(),
        'Database': check_database(),
    }
    
    print_header("Summary")
    
    for check, result in results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status} - {check}")
    
    all_pass = all(results.values())
    
    print("\n" + "="*60)
    if all_pass:
        print("✅ All requirements verified! Ready to start development.")
        print("\nNext steps:")
        print("1. Terminal 1: cd backend && python manage.py runserver")
        print("2. Terminal 2: cd frontend && npm run dev")
        print("3. Open: http://localhost:3000")
    else:
        print("❌ Some requirements are missing. See above for details.")
        print("\nTo fix:")
        print("1. Backend: pip install -r backend/requirements.txt")
        print("2. Frontend: npm install --prefix frontend")
        print("3. Database: python backend/manage.py migrate")
    print("="*60 + "\n")

if __name__ == '__main__':
    main()
