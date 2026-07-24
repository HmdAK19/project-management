# 🚀 Jira Project Manager – Backend API

یک بک‌اند کامل و مستقل برای نرم‌افزار مدیریت پروژه Jira (فرانت‌اند React) که با **Express + Prisma + SQLite** ساخته شده است.

## ✨ ویژگی‌ها

- 📦 **Express.js** – فریم‌ورک ساده و سریع برای REST API
- 🗄️ **Prisma ORM** – ORM مدرن با type-safety کامل
- 💾 **SQLite** – دیتابیس سبک بدون نیاز به تنظیمات سرور
- 🔐 احراز هویت مبتنی بر email (auto-create کاربر)
- 📋 پشتیبانی کامل از: پروژه‌ها، تسک‌ها، بردها، اسپرینت‌ها، کاربران، کامنت‌ها، ساب‌تسک‌ها، ویکی و لاگ‌های فعالیت
- 🌱 داده‌های اولیه (seed) منطبق با فرانت‌اند
- 🛡️ مدیریت خطای متمرکز و CORS پیکربندی شده
- 📊 endpoint تک‌مرحله‌ای `/api/init` برای بارگذاری کل state فرانت‌اند

## 📂 ساختار

```
server/
├── prisma/
│   ├── schema.prisma      # اسکیمای دیتابیس
│   └── seed.ts            # داده‌های اولیه
├── src/
│   ├── config/            # تنظیمات Prisma و محیط
│   ├── controllers/       # کنترلرهای API
│   ├── middleware/        # میان‌افزارها (خطا و ...)
│   ├── routes/            # تعریف مسیرها
│   ├── utils/             # توابع کمکی
│   └── index.ts           # نقطه ورود سرور
├── .env                   # متغیرهای محیط
└── package.json
```

## 🛠️ نصب و راه‌اندازی

```bash
cd server
npm install
npm run generate      # ساخت Prisma Client
npm run migrate:deploy # اعمال migrationهای دیتابیس
npm run seed          # درج داده‌های اولیه
npm run dev           # اجرای سرور (http://localhost:4000)
```

## 📡 Endpoint های اصلی

| متد | مسیر | توضیح |
|-----|------|--------|
| GET | `/api/health` | بررسی سلامت سرور |
| GET | `/api/init` | کل داده‌ها برای init فرانت‌اند |
| POST | `/api/auth/login` | ورود با email |
| GET/POST/PUT/DELETE | `/api/projects` | مدیریت پروژه‌ها |
| GET/POST/PUT/DELETE | `/api/tasks` | مدیریت تسک‌ها |
| PATCH | `/api/tasks/:id/move` | جابجایی تسک بین ستون‌ها |
| POST | `/api/tasks/:id/subtasks` | افزودن ساب‌تسک |
| POST | `/api/tasks/:id/comments` | افزودن کامنت |
| GET/POST/PUT/DELETE | `/api/boards` | مدیریت بردها |
| GET/POST/PUT/DELETE | `/api/sprints` | مدیریت اسپرینت‌ها |
| POST | `/api/sprints/:id/complete` | تکمیل اسپرینت |
| GET/POST/PUT/DELETE | `/api/users` | مدیریت کاربران |
| GET/POST | `/api/activity` | لاگ‌های فعالیت |
| GET/POST/PUT/DELETE | `/api/wiki` | صفحات ویکی |

## 🔧 دستورات

| دستور | توضیح |
|-------|--------|
| `npm run dev` | اجرای سرور در حالت توسعه (hot-reload) |
| `npm run build` | کامپایل TypeScript |
| `npm run start` | اجرای نسخه production |
| `npm run seed` | درج داده‌های اولیه |
| `npm run studio` | باز کردن Prisma Studio (رابط گرافیکی) |
| `npm run migrate` | ساخت migration |

## 🔗 اتصال به فرانت‌اند

فرانت‌اند باید از طریق endpoint زیر کل state اولیه را بارگذاری کند:

```typescript
const res = await fetch('http://localhost:4000/api/init');
const { data } = await res.json();
// data.tasks, data.projects, data.sprints, data.users, data.boards, data.logs
```

## Create the first system administrator

Public registration always creates a standard user. To create the first
administrator, set a long random `ADMIN_BOOTSTRAP_SECRET`, register the user,
and call the one-time endpoint:

```bash
curl -X POST http://localhost:4000/api/auth/bootstrap-admin \
  -H "Content-Type: application/json" \
  -H "x-bootstrap-secret: YOUR_SECRET" \
  -d "{\"email\":\"admin@example.com\"}"
```

The endpoint is disabled after the first system administrator exists. Remove
the secret afterward. Further administrators can be managed from
**Account menu → User administration**.
