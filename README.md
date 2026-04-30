# FreshCart - Angular E-Commerce App

A full-featured e-commerce application built with **Angular 17**, **Tailwind CSS**, and **Flowbite**.

## 🚀 Setup Instructions

### 1. Copy the `freshcart` folder to your machine

### 2. Install dependencies
```bash
cd freshcart
npm install
```

### 3. Init Tailwind (if not already done)
```bash
npx tailwindcss init
```

### 4. Run the app
```bash
ng serve
```
Open [http://localhost:4200](http://localhost:4200)

---

## 📁 Project Structure

```
src/app/
├── core/
│   ├── guards/         # auth.guard, guest.guard
│   ├── interceptors/   # auth.interceptor (adds token to headers)
│   └── services/       # auth, cart, wishlist, products, categories, brands, orders
├── shared/
│   └── components/
│       ├── navbar/
│       ├── footer/
│       ├── layout/         # main layout (navbar + router-outlet + footer)
│       ├── auth-layout/    # centered layout for auth pages
│       └── product-card/   # reusable product card
└── pages/
    ├── home/
    ├── products/
    ├── product-details/
    ├── cart/
    ├── wishlist/
    ├── categories/
    ├── brands/
    ├── checkout/
    ├── orders/
    ├── login/
    ├── register/
    └── forget-password/
```

## ✅ Features

- 🔐 Auth (Register / Login / Forget Password with 3 steps)
- 🏠 Home (Hero + Categories + Featured Products)
- 🛍️ Products (with search + pagination)
- 📦 Product Details (image gallery + related products)
- 🛒 Cart (update qty / remove / clear)
- ❤️ Wishlist
- 🗂️ Categories
- 🏷️ Brands
- 💳 Checkout (Cash or Online Payment)
- 📋 Orders history
- 🔒 Auth Guard + Guest Guard
- 🔑 HTTP Interceptor (auto token injection)
- 📱 Fully Responsive

## 🛠️ Tech Stack

- Angular 17 (Standalone Components + Signals)
- Tailwind CSS v3
- Flowbite
- Font Awesome 6
- JWT Decode
- Route E-Commerce API
