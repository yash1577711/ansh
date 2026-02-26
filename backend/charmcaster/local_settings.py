# Development settings - for local development only

DEBUG = True
ALLOWED_HOSTS = ['*']

# Disable security checks in development
SECURE_SSL_REDIRECT = False
SESSION_COOKIE_SECURE = False
CSRF_COOKIE_SECURE = False
