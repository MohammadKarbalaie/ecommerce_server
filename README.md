# 🛒 E-commerce RESTful API

این پروژه یک **API فروشگاه اینترنتی** است که با استفاده از **Node.js, Express, MongoDB** و **Swagger** ساخته شده است.  
امکانات اصلی شامل مدیریت کاربران، احراز هویت، محصولات، دسته‌بندی‌ها، سفارش‌ها و سبد خرید می‌باشد.

---

## 🚀 امکانات
- احراز هویت با JWT (ثبت‌نام، ورود، پروفایل، تغییر و ریست پسورد)
- مدیریت کاربران (بروزرسانی، حذف حساب)
- مدیریت دسته‌بندی‌ها (CRUD + ایجاد چندتایی)
- مدیریت محصولات (CRUD + آپلود تصویر)
- مدیریت سفارش‌ها (CRUD + بروزرسانی وضعیت سفارش)
- مدیریت سبد خرید (افزودن، بروزرسانی، حذف، خالی کردن)
- مستندسازی کامل با Swagger

---

## 📂 ساختار پروژه
```
ecommerce_server/
│── src/
│   ├── app.js              # راه‌اندازی اصلی برنامه
│   ├── server.js           # اجرای سرور
│   ├── config/
│   │   └── db.js           # اتصال به دیتابیس MongoDB
│   ├── controllers/        # کنترلرهای مربوط به هر ماژول
│   ├── middlewares/        # میان‌افزارها (Auth, Role, Upload)
│   ├── models/             # مدل‌های Mongoose
│   ├── routes/             # مسیرهای API (auth, products, categories, orders, cart)
│   ├── uploads/            # آپلود فایل‌ها (تصاویر پروفایل و محصولات)
│   └── docs/               # تنظیمات Swagger
│
├── package.json
├── .env
└── README.md
```

---

## ⚙️ نصب و راه‌اندازی

### 1️⃣ کلون کردن پروژه
```bash
git clone https://github.com/MohammadKarbalaie/ecommerce_server.git
cd ecommerce_server
```

### 2️⃣ نصب وابستگی‌ها
```bash
npm install
```

### 3️⃣ تنظیم فایل محیطی `.env`
یک فایل به نام `.env` در ریشه پروژه ایجاد کنید و مقادیر زیر را قرار دهید:
```
PORT=5000
MONGO_URL=mongodb://127.0.0.1:27017/myapidb
JWT_SECRET=یک_کلید_امن_برای_JWT
```

## Environment Variables

⚠️ فایل `.env` در مخزن وجود ندارد چون شامل اطلاعات حساس است.  
اما یک فایل نمونه به نام `.env.example` قرار داده شده است.  

برای راه‌اندازی پروژه:  
1. یک کپی از فایل نمونه بسازید:
   ```bash
   cp .env.example .env
   ```
2. مقادیر مورد نیاز (مانند `MONGO_URL` و `JWT_SECRET`) را در فایل `.env` خود وارد کنید.
3. سپس پروژه را اجرا کنید.

### 4️⃣ اجرای سرور
```bash
npm start
```
خروجی:
```
Server is running on port 5000
MongoDB Connected
```

---

## 📖 مستندات API

بعد از اجرای پروژه، مستندات Swagger در این مسیر در دسترس است:
```
http://localhost:5000/api-docs
```

---

## 🔑 مسیرهای اصلی API

### Auth (احراز هویت)
- `POST /api/auth/register` → ثبت‌نام کاربر (با آپلود آواتار)
- `POST /api/auth/login` → ورود و دریافت توکن JWT
- `GET /api/auth/profile` → دریافت پروفایل کاربر لاگین کرده
- `PATCH /api/auth/update` → بروزرسانی اطلاعات کاربر
- `DELETE /api/auth/delete` → حذف حساب کاربری
- `PATCH /api/auth/change-password` → تغییر رمز عبور توسط کاربر
- `PATCH /api/auth/reset-password/:id` → ریست پسورد توسط ادمین

### Categories (دسته‌بندی‌ها)
- `POST /api/categories` → ایجاد دسته‌بندی جدید (فقط ادمین)
- `POST /api/categories/bulk` → ایجاد چند دسته‌بندی همزمان (فقط ادمین)
- `GET /api/categories` → دریافت همه دسته‌بندی‌ها به صورت درختی
- `GET /api/categories/:id` → دریافت یک دسته‌بندی خاص
- `PATCH /api/categories/:id` → بروزرسانی دسته‌بندی (فقط ادمین)
- `DELETE /api/categories/:id` → حذف دسته‌بندی (فقط ادمین)

### Products (محصولات)
- `POST /api/products` → ایجاد محصول جدید (فقط ادمین، با آپلود تصویر)
- `GET /api/products` → دریافت همه محصولات (با صفحه‌بندی)
- `GET /api/products/:id` → دریافت یک محصول
- `PATCH /api/products/:id` → بروزرسانی محصول (فقط ادمین)
- `DELETE /api/products/:id` → حذف محصول (فقط ادمین)

### Orders (سفارش‌ها)
- `POST /api/orders` → ایجاد سفارش جدید
- `GET /api/orders/my` → دریافت سفارش‌های کاربر جاری
- `GET /api/orders` → دریافت همه سفارش‌ها (فقط ادمین)
- `GET /api/orders/:id` → دریافت جزئیات سفارش
- `PATCH /api/orders/:id` → بروزرسانی سفارش (فقط ادمین)
- `PATCH /api/orders/:id/status` → تغییر وضعیت سفارش (فقط ادمین)
- `DELETE /api/orders/:id` → حذف سفارش (فقط ادمین)

### Cart (سبد خرید)
- `GET /api/cart` → دریافت سبد خرید کاربر
- `POST /api/cart` → افزودن محصول به سبد خرید
- `PATCH /api/cart/:itemId` → بروزرسانی تعداد آیتم
- `DELETE /api/cart/:itemId` → حذف آیتم
- `DELETE /api/cart` → خالی کردن کل سبد خرید

---

## 🛠️ تکنولوژی‌ها
- Node.js
- Express
- MongoDB + Mongoose
- JWT (Json Web Token)
- Multer (آپلود فایل)
- Swagger (مستندسازی API)

---

## ✨ نویسنده
Developed by **Mohammad Karbalaie**
