# RotaGlobal Boilerplate

Full-stack auth boilerplate. Yeni bir projeye başlarken buradan kopyala.

## İçindekiler

- JWT access token (15 dakika) + refresh token (7 gün, DB'de hash'li)
- Email doğrulama
- Brute-force koruması (15dk'da 10 hatalı giriş → engel)
- RBAC — `user`, `moderator`, `admin` rolleri
- React frontend — login, register, dashboard, admin panel
- Auto refresh — token süresi dolunca interceptor otomatik yeniler

## Yapı

```
rotaglobal-boilerplate/
├── backend/
│   ├── src/
│   │   ├── config/       db.js, email.js
│   │   ├── middleware/   auth.js, rateLimiter.js
│   │   ├── models/       user.js
│   │   ├── routes/       auth.js
│   │   └── utils/        jwt.js
│   ├── index.js
│   ├── schema.sql
│   └── .env.example
└── frontend/
    └── src/
        ├── api/          auth.js (axios + interceptors)
        ├── context/      AuthContext.jsx
        ├── components/   ProtectedRoute.jsx
        └── pages/        Login, Register, Dashboard, AdminDashboard
```

## Kurulum

```bash
# 1. PostgreSQL'de veritabanı oluştur
psql -U postgres -c "CREATE DATABASE myproject_db;"
psql -U postgres -d myproject_db -f backend/schema.sql

# 2. Backend
cd backend
cp .env.example .env   # .env'yi doldur
npm install
npm run dev

# 3. Frontend
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Auth | Açıklama |
|--------|----------|------|----------|
| POST | `/api/auth/register` | — | Kayıt |
| GET | `/api/auth/verify-email?token=` | — | Email doğrula |
| POST | `/api/auth/login` | — | Giriş (JWT döner) |
| POST | `/api/auth/refresh` | — | Token yenile |
| POST | `/api/auth/logout` | Bearer | Çıkış |
| GET | `/api/auth/me` | Bearer | Mevcut kullanıcı |
| GET | `/api/auth/admin/users` | Bearer + admin | Tüm kullanıcılar |

## Yeni Projeye Entegre Et

```bash
# Yeni projeyi aç
cd my-new-project

# Backend klasörünü kopyala
cp -r ../rotaglobal-boilerplate/backend ./backend

# Frontend auth dosyalarını kopyala
cp -r ../rotaglobal-boilerplate/frontend/src/api ./frontend/src/
cp -r ../rotaglobal-boilerplate/frontend/src/context ./frontend/src/
cp -r ../rotaglobal-boilerplate/frontend/src/components ./frontend/src/
```
