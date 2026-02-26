"""
ASGI config for charmcaster project.
"""

import os

from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'charmcaster.settings')

application = get_asgi_application()
