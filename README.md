# AutoLux Showroom Management System

Website showroom mobil modern dengan **Landing Page** untuk pengunjung dan **Dashboard Admin** untuk mengelola seluruh data website — dibangun dengan React + TypeScript + Vite + Tailwind CSS.

## ✨ Fitur Utama

### Landing Page (Publik)
- Navbar responsif, Hero section, Statistik animasi
- Katalog mobil: search, filter merek/harga/tahun, sorting, pagination
- Halaman detail mobil: galeri foto, spesifikasi, booking test drive, kontak sales via WhatsApp
- Promo, Testimoni, Tentang Kami, Kontak (dengan Google Maps embed)

### Dashboard Admin (Terproteksi)
- Login dengan role **Admin** & **Staff** (protected routes + session via localStorage)
- Dashboard overview: kartu statistik + chart (mobil terjual & booking per bulan)
- CRUD lengkap: **Mobil**, **Brand**, **Promo**, **Testimoni**, **Booking**, **User**
- Pengaturan Website (khusus Admin) — semua perubahan langsung tampil di Landing Page
- Export data mobil ke **PDF** dan **Excel**
- Dark mode, notifikasi, activity log, toast & dialog konfirmasi (SweetAlert2)

## 🛠️ Teknologi

React 18 · TypeScript · Vite · Tailwind CSS · React Router v6 · Axios · TanStack Query · React Hook Form · Framer Motion · Recharts · SweetAlert2 · jsPDF · SheetJS (xlsx) · JSON Server (dummy backend)

## 📁 Struktur Folder

```
src/
├── assets/
├── components/
│   ├── ui/          # Button, Input, Modal, Badge, dll
│   ├── forms/
│   ├── tables/
│   ├── charts/       # StatCard, DashboardCharts
│   └── layout/        # Navbar, Footer, Sidebar, Topbar
├── pages/
│   ├── public/        # Home, Catalog, CarDetail, Promo, About, Testimonials, Contact
│   ├── admin/          # Dashboard, ManageCars, ManageBrands, dst
│   └── auth/            # Login
├── routes/             # ProtectedRoute
├── services/            # axios instance + service per resource
├── hooks/                # useDebounce, useClickOutside, useSettings
├── context/               # AuthContext, ThemeContext, ToastContext
├── store/                  # queryClient
├── types/                   # TypeScript interfaces
├── data/
└── utils/                    # format, exportData
db/
├── db.json              # dummy database (JSON Server)
└── routes.json           # rewrite /api/* → /*
```

## 🚀 Cara Menjalankan Project

### 1. Install dependencies
```bash
npm install
```

### 2. Jalankan dummy API (JSON Server) — terminal 1
```bash
npm run server
```
API akan berjalan di `http://localhost:4000` (diakses lewat prefix `/api`, contoh: `http://localhost:4000/api/cars`).

### 3. Jalankan aplikasi React — terminal 2
```bash
npm run dev
```
Aplikasi akan berjalan di `http://localhost:5173`.

> **Tips:** Anda juga bisa menjalankan keduanya sekaligus dengan satu perintah:
> ```bash
> npm run dev:full
> ```

### 4. Buka di browser
```
http://localhost:5173
```

## 🔑 Akun Demo

| Role  | Email             | Password  |
|-------|-------------------|-----------|
| Admin | admin@autolux.id  | admin123  |
| Staff | staff@autolux.id  | staff123  |

Login admin dapat diakses lewat tombol **Login Admin** di navbar, atau langsung ke `/login`.

## ⚙️ Environment Variable

Salin `.env.example` menjadi `.env` jika ingin mengubah base URL API:
```
VITE_API_BASE_URL=http://localhost:4000
```

## 📦 Build untuk Produksi

```bash
npm run build
npm run preview
```

## 🔗 Menghubungkan ke Backend Sungguhan

Project ini didesain agar mudah dikembangkan menjadi fullstack:
1. Ganti `VITE_API_BASE_URL` di `.env` dengan URL API backend Anda (Node/Express, Laravel, dll).
2. Pastikan endpoint REST backend mengikuti pola yang sama dengan `db/db.json` (resource: `cars`, `brands`, `promos`, `testimonials`, `bookings`, `users`, `settings`, `activityLogs`, `notifications`).
3. Ganti logika autentikasi dummy di `src/services/authService.ts` dengan pemanggilan endpoint login backend yang mengembalikan JWT asli.
4. Seluruh service di `src/services/` sudah terpisah rapi per resource sehingga tinggal disesuaikan endpoint-nya tanpa menyentuh komponen UI.

## 📝 Catatan

- Password pada `db/db.json` disimpan plaintext **khusus untuk keperluan demo**. Pada backend produksi, gunakan hashing (bcrypt/argon2) dan JWT yang ditandatangani server.
- Upload gambar pada form (foto mobil, logo brand, banner promo, dll) menggunakan **input URL** karena JSON Server tidak mendukung file upload. Saat terhubung ke backend asli, ganti dengan komponen upload (multipart/form-data) ke storage (S3, Cloudinary, dll).
