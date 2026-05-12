# KALE Security — Kurumsal Web Sitesi

> **Secure Today. Defend Tomorrow.**

Blockchain, AI ve savunma sanayi odaklı güvenlik şirketi **KALE Security**'nin kurumsal web sitesi.
Django REST API + Next.js 15 (App Router, TypeScript) tabanlı; siyah/metalik temalı, çift dilli (TR / EN), animasyonlu ve SEO-optimize bir uygulamadır.

---

## Mimari

```
┌─────────────────────┐     HTTP / JSON     ┌──────────────────────┐
│  Next.js 15 (SSR)   │ ──────────────────▶ │  Django REST API     │
│  TS + Tailwind      │                     │  DRF + SQLite        │
│  next-intl (TR/EN)  │ ◀────────────────── │  modeltranslation    │
└─────────────────────┘                     └──────────────────────┘
         ▲                                            │
         │                                            ▼
   Tarayıcı                                  ┌─────────────────┐
                                             │ SQLite (varsayılan) │
                                             │ Postgres (opsiyonel)│
                                             │ Gmail SMTP          │
                                             └─────────────────┘
```

## Teknoloji Yığını

### Backend (`backend/`)

- **Django 5** + **Django REST Framework**
- **SQLite** (varsayılan, sıfır yapılandırma) — `POSTGRES_HOST` set edilirse otomatik **PostgreSQL 16**'ya geçer
- **`django-modeltranslation`** — TR / EN çoklu dil
- **`django-cors-headers`**, **`django-filter`**
- **`Pillow`** — medya yükleme (blog kapakları, ekip fotoğrafları, CV'ler)
- **`python-decouple`** — env tabanlı yapılandırma
- **`gunicorn` + `whitenoise`** — prod servisi
- **`pytest` + `pytest-django` + `ruff`** — test ve lint

### Frontend (`frontend/`)

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** — siyah/metalik gümüş tema, özel renk skalası ve animasyonlar
- **`next-intl`** — `[locale]` segmenti üzerinden TR / EN
- **`framer-motion`** + **`gsap` (ScrollTrigger)** — sayfa geçişleri, reveal'lar, yatay scroll bölümü
- **`@react-three/fiber` + `@react-three/drei`** — anasayfa hero için 3D animasyonlu kalkan
- **`react-hook-form` + `zod`** — form validasyonu
- **`lucide-react`** — ikon seti
- **`next-sitemap`** + Next 15 native `sitemap`/`robots`/`manifest` route'ları
- **`vitest` + `@testing-library/react`** — birim testleri

### Altyapı

- **Docker + Docker Compose** — backend + frontend tek komutla; Postgres ve Mailhog opsiyonel `--profile` ile
- **GitHub Actions CI** — backend (ruff + pytest) + frontend (lint + vitest + build) + docker smoke build
- Healthcheck'ler ile servis bağımlılıkları

---

## Hızlı Başlangıç (Docker)

```bash
cp .env.example .env
docker compose up -d --build

# Demo verisini yükle (çözümler, hizmetler, ekip, blog, iş ilanları)
docker compose exec backend python manage.py seed_demo

# (Opsiyonel) Admin kullanıcısı oluştur
docker compose exec backend python manage.py createsuperuser
```

Opsiyonel servisler:

```bash
# E-postaları gerçek SMTP'ye göndermeden test etmek için Mailhog
docker compose --profile mailhog up -d

# Üretim benzeri Postgres ile çalışmak için
docker compose --profile postgres up -d
```

Erişim adresleri:

- **Site:** <http://localhost:3000/tr> (TR) · <http://localhost:3000/en> (EN)
- **Django Admin:** <http://localhost:8000/admin>
- **REST API:** <http://localhost:8000/api/v1/>
- **Mailhog (opsiyonel):** <http://localhost:8025>

---

## Yerel Geliştirme (Docker'sız)

### Backend

```bash
cd backend
python -m venv .venv
.\.venv\Scripts\activate           # Windows
# source .venv/bin/activate        # macOS / Linux
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py seed_demo
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend `.env.local` dosyasında en az şu değişken ayarlanmalı:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
INTERNAL_API_URL=http://localhost:8000
```

---

## Klasör Yapısı

```
kalesec/
├── backend/                        Django REST API
│   ├── apps/
│   │   ├── content/                Solution / Service modelleri
│   │   ├── blog/                   Post / Category / Tag
│   │   ├── team/                   Üye kartları
│   │   ├── careers/                İş ilanları + başvuru (CV upload)
│   │   ├── contact/                İletişim mesajları
│   │   └── demo/                   Demo talepleri
│   ├── core/                       email helpers, base model, dil çözümleyici
│   ├── kalesec/                    settings, urls, wsgi/asgi
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/                       Next.js 15 uygulaması
│   ├── src/app/[locale]/           tr | en route'ları
│   ├── src/components/             ui, layout, home, forms
│   ├── src/lib/                    api client, queries, types, cn
│   ├── src/i18n/                   next-intl yapılandırması
│   ├── messages/                   tr.json, en.json
│   ├── public/images/              foto/ kopyaları (logo + bannerlar)
│   ├── tailwind.config.ts
│   └── Dockerfile
├── foto/                           Marka görselleri (kaynak)
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## API Yüzeyi

| Yöntem | Yol | Açıklama |
| --- | --- | --- |
| `GET` | `/api/v1/solutions/` | Çözüm listesi (TR / EN) |
| `GET` | `/api/v1/solutions/{slug}/` | Çözüm detayı + ilgili hizmetler |
| `GET` | `/api/v1/services/` | Hizmetler |
| `GET` | `/api/v1/team/` | Ekip üyeleri |
| `GET` | `/api/v1/blog/` | Blog yazıları (sayfalı) |
| `GET` | `/api/v1/blog/{slug}/` | Blog detayı |
| `GET` | `/api/v1/careers/` | Açık pozisyonlar |
| `GET` | `/api/v1/careers/{slug}/` | Pozisyon detayı |
| `POST` | `/api/v1/careers/{slug}/apply/` | Başvuru (multipart, CV) |
| `POST` | `/api/v1/contact/` | İletişim mesajı |
| `POST` | `/api/v1/demo/` | Demo talebi |

Dil tercihi için `?lang=tr|en` veya `Accept-Language` başlığı kullanılır.

---

## Sayfalar

- **Anasayfa** (`/[locale]`) — 3D shield hero, çözümler, sektörler, hizmetler scroll, son blog, demo CTA
- **Hakkımızda** (`/[locale]/about`)
- **Çözümler** (`/[locale]/solutions`, `/[locale]/solutions/[slug]`)
- **Hizmetler** (`/[locale]/services`)
- **Ekip** (`/[locale]/team`)
- **Blog** (`/[locale]/blog`, `/[locale]/blog/[slug]`)
- **Kariyer** (`/[locale]/careers`, `/[locale]/careers/[slug]` + CV başvuru formu)
- **İletişim** (`/[locale]/contact`)
- **Demo Talep** (`/[locale]/demo`)

---

## Tema & Tasarım

- Saf siyah arkaplan (`#000`) + metalik gümüş aksanlar (`#E8E8E8 → #4A5568`)
- Çelik mavisi vurgu rengi (`#3B82F6 → #1E3A8A`)
- Başlıklar: **Orbitron** (Google Fonts, geometrik, savunma/teknoloji havası)
- Gövde: **Inter**
- Animasyonlar: Framer Motion (Reveal, sayfa geçişleri) + GSAP ScrollTrigger (yatay scroll) + three.js (3D shield)

---

## SEO

- Her sayfa için Next 15 Metadata API (title, description, OG, Twitter Card)
- `alternates.languages` ile TR / EN hreflang
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`
- JSON-LD `Organization` markup
- Logo / banner OG görselleri olarak kullanılıyor

---

## E-posta Akışı (Gmail SMTP)

İletişim formu, demo talebi ve iş başvurusu submit edildiğinde:

1. Veri veritabanına kaydedilir
2. Yöneticiye bilgilendirme e-postası (`ADMIN_NOTIFICATION_EMAIL`)
3. Kullanıcıya teyit e-postası (iletişim ve demo formu için)

### Gmail App Password Adımları

1. <https://myaccount.google.com/security> üzerinden **2 Adımlı Doğrulama**'yı açın.
2. <https://myaccount.google.com/apppasswords> sayfasına girin.
3. Uygulama: **Mail** · Cihaz: **Other (Custom name)** → "KaleSec" yazın.
4. Üretilen 16 karakterlik şifreyi (boşluksuz) `.env` dosyasında `EMAIL_HOST_PASSWORD` olarak yapıştırın.
5. `EMAIL_HOST_USER` ve `DEFAULT_FROM_EMAIL`'i kendi Gmail adresinizle güncelleyin.

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=mail@firma.com
EMAIL_HOST_PASSWORD=xxxxxxxxxxxxxxxx
EMAIL_USE_TLS=True
DEFAULT_FROM_EMAIL=KaleSec <mail@firma.com>
ADMIN_NOTIFICATION_EMAIL=mail@firma.com
```

> Lokal test için Gmail yerine Mailhog kullanmak istersek
> `docker compose --profile mailhog up -d` açıp `EMAIL_HOST=mailhog`,
> `EMAIL_PORT=1025`, `EMAIL_USE_TLS=False` yapmak yeterli.

---

## Test & CI

```bash
# Backend
cd backend
pytest                       # tüm pytest suite'i
ruff check .                 # lint

# Frontend
cd frontend
npm test                     # vitest run
npm run lint                 # eslint
npm run build                # next build (prod sanity check)
```

`.github/workflows/ci.yml` her push ve PR'da bu adımların hepsini Ubuntu üzerinde
çalıştırır; `main` branch'i için ayrıca docker imajlarını (backend + frontend)
smoke build eder.

---

## Lisans

Tüm hakları saklıdır © KALE Security.
