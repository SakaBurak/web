"""WSGI entrypoint for KaleSec."""
import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "kalesec.settings")

application = get_wsgi_application()
