# syntax=docker/dockerfile:1.7

# --- Builder ---------------------------------------------------------------
FROM python:3.13-slim AS builder

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        build-essential \
        libpq-dev \
        gettext \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY requirements.txt ./
RUN pip install --upgrade pip setuptools wheel \
    && pip install --prefix=/install --no-warn-script-location -r requirements.txt

# --- Runtime --------------------------------------------------------------
FROM python:3.13-slim AS runtime

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PATH="/install/bin:$PATH"

# Runtime libs only (libpq5 is the C client, not -dev) and unprivileged user.
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        libpq5 \
        gettext \
        curl \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --system --gid 1001 django \
    && useradd --system --uid 1001 --gid django --no-create-home --shell /usr/sbin/nologin django

COPY --from=builder /install /install

WORKDIR /app
COPY --chown=django:django . .
RUN mkdir -p /app/media /app/staticfiles \
    && chown -R django:django /app

USER django

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
    CMD curl -fsS http://localhost:8000/admin/login/ || exit 1

# Default command is production-grade Gunicorn; docker-compose overrides this
# for local development to use `runserver` with auto-reload.
CMD ["gunicorn", "kalesec.wsgi:application", \
     "--bind", "0.0.0.0:8000", \
     "--workers", "3", \
     "--timeout", "60", \
     "--access-logfile", "-", \
     "--error-logfile", "-"]
