# Pathway

Platform pembelajaran berbasis web sebagai media roadmap belajar dan mentoring 1-on-1 bagi mahasiswa dan masyarakat umum di bidang Teknologi Informasi.

- **Aplikasi Produksi:** https://pathwayapp.tech/
- **Repositori:** https://github.com/RyuuShiro30/Pathway
- **Rilis Akhir:** Tag `milestone-3` (Desember 2026)

## Fitur Utama

- **Mentee (Student):** Katalog course & silabus bertahap, ruang belajar dengan progress tracker real-time, forum diskusi per course, direktori & filter mentor, booking sesi gratis/berbayar (DP 50% & pelunasan 50%), penjadwalan ulang (reschedule), pembatalan & refund otomatis 48 jam, laporan no-show, ulasan/rating pasca-sesi, riwayat transaksi, Sharing Journey, dan notifikasi.
- **Mentor:** Pendaftaran & unggah sertifikat, manajemen jadwal ketersediaan mingguan, persetujuan/penolakan booking, pelacakan sesi via ruang Discord, verifikasi pelunasan & proses refund, sistem poin (+100 poin per sesi gratis selesai), serta penukaran poin ke badge dan merchandise.
- **Admin:** Verifikasi mentor & pengelolaan tautan ruang Discord, CRUD course dan materi, moderasi Sharing Journey dan ulasan, penanganan sengketa no-show & suspensi mentor, antrean tinjauan, serta dashboard ringkasan platform.

## Teknologi yang Digunakan

- **Backend:** Laravel 13, PHP, Eloquent ORM, Laravel Socialite (Google OAuth), Laravel Scheduler
- **Frontend:** Inertia.js 2, React 18, Tailwind CSS 4, Vite 8
- **Basis Data:** PostgreSQL (25 tabel domain + 4 tabel pendukung framework)
- **Penyimpanan Media:** `[sesuaikan: Cloudinary atau Laravel Local Storage (storage/app/public)]`
- **Pengujian Otomatis:** PHPUnit (`php artisan test`) & Playwright (E2E/Integration)

## Prasyarat

- PHP >= `[8.3]` beserta ekstensi PostgreSQL (`pdo_pgsql`, `pgsql`)
- Composer
- Node.js >= `[24.20.0]` dan npm
- PostgreSQL

## Cara Menjalankan Produk Secara Lokal

1. **Clone repositori (checkout versi rilis akhir):**
   ```bash
   git clone [https://github.com/RyuuShiro30/Pathway.git](https://github.com/RyuuShiro30/Pathway.git)
   cd Pathway
   git checkout milestone-3
   ```

2. **Pasang dependensi backend dan frontend:**
   ```bash
   composer install
   npm install
   ```

3. **Siapkan berkas environment:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   Sesuaikan konfigurasi berikut di berkas `.env`:
   - `APP_URL=http://127.0.0.1:8000`
   - `APP_TIMEZONE=Asia/Jakarta`
   - `DB_CONNECTION=pgsql`, `DB_HOST`, `DB_PORT=5432`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`

4. **Jalankan migrasi dan seeder basis data:**
   ```bash
   php artisan migrate --seed
   ```

5. **Buat symlink penyimpanan lokal (jika menggunakan Local Storage):**
   ```bash
   php artisan storage:link
   ```

6. **Jalankan server aplikasi dan aset frontend (buka di terminal terpisah):**
   ```bash
   # Terminal 1 - Backend Laravel
   php artisan serve

   # Terminal 2 - Asset bundler Vite
   npm run dev

   # Terminal 3 (Opsional) - Scheduler lokal (auto-cancel, auto-refund, auto-rate)
   php artisan schedule:work
   ```
   Untuk build produksi lokal: `npm run build`.

7. **Akses aplikasi:**
   Buka `http://127.0.0.1:8000` di peramban.

## Akun Uji

Gunakan akun contoh berikut untuk mencoba setiap peran. *(Pastikan kredensial ini hanya berupa akun dummy pengujian dan sudah tersedia di seeder maupun versi produksi.)*

| Peran | Email | Password | Akses Utama |
| --- | --- | --- | --- |
| Admin | `[pathway@admin.com]` | `[password]` | Verifikasi mentor, moderasi, CRUD course, antrean tinjauan |
| Mentor | `[mentor@test.com]` | `[password]` | Portal mentor, jadwal mingguan, tracking sesi, poin & reward |
| Mentee (Student) | `[murid@test.com]` | `[password]` | Katalog course, forum, booking mentor, transaksi & ulasan |

## Menjalankan Pengujian Otomatis

- **Unit & Feature Test (PHPUnit):**
  ```bash
  php artisan test
  ```
- **End-to-End & Integration Test (Playwright):**
  ```bash
  npx playwright install   # jika browser Playwright belum terpasang
  npx playwright test
  ```

Hasil pengujian akhir yang dilaporkan pada Milestone 3: **1.068 / 1.073 skenario lulus (99,53%)** — Playwright 600/600 lulus (100%) dan PHPUnit 468/473 lulus (98,94%).

## Struktur Tim

Kelompok 5 · Kelas SIB-3D · Program Studi D-IV Sistem Informasi Bisnis · Politeknik Negeri Malang

| Nama | NIM |
| --- | --- |
| Muhammad Annora Ega Prasetyo | 244107060069 |
| Fearent Aurellia Permata Sari | 244107060014 |
| Liliyan Pramudita | 244107060096 |
| Triskalimatu Sya’adah | 244107060025 |
