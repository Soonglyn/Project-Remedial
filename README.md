# Remedial PAW 2026 — Manajemen Menu & Stok Kafe

Stack: Node.js 22, Express, TypeScript, TypeORM, PostgreSQL, JWT, SvelteKit, Svelte 5.

## Persiapan
1. Install Node.js 22 LTS dan PostgreSQL 16.
2. Buat database `kafe_db` melalui pgAdmin atau `CREATE DATABASE kafe_db;`.
3. Atur `DB_PASSWORD` pada `remedial-api-kafe/.env` sesuai password PostgreSQL lokal.
4. Buka dua terminal pada folder proyek.

## Menjalankan backend
```bash
cd remedial-api-kafe
npm install
npm run dev
```
API: http://localhost:4000/api/health

Akun admin awal dibuat melalui endpoint register:
```bash
curl -X POST http://localhost:4000/api/auth/register -H "Content-Type: application/json" -d "{\"email\":\"admin@kafe.com\",\"password\":\"rahasia123\"}"
```

## Menjalankan frontend
```bash
cd remedial-web-kafe
npm install
npm run dev
```
Buka http://localhost:5173

## Pengujian
- `/menu`: katalog publik, pencarian, filter, dan status stok.
- `/login`: login admin.
- `/admin/menu`: CRUD menu (harus login).
- Matikan backend lalu refresh `/menu` untuk menguji data cadangan.
- Build: `npm run check`, `npm run build`, `npm run preview`.

## Catatan
TypeORM `synchronize: true` digunakan untuk praktikum agar tabel dibuat otomatis. Untuk produksi, gunakan migrations dan jangan aktifkan synchronize.
Jangan mengunggah file `.env` ke GitHub. Sesuaikan kredensial database sebelum menjalankan.
"# Project-Remedial" 
