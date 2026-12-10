# Panduan Rilis Produksi: GitHub -> Cloudflare Pages (Custom Subdomain) + Supabase (Region Singapore)

Dokumen teknis ringkas untuk merilis **CAT Siap ASN 2027** secara publik menggunakan **GitHub**, **Cloudflare Pages** (dengan Custom Subdomain seperti `cat.domainutama.com`), **Supabase** (Region **Southeast Asia / Singapore**), serta otomatisasi **GitHub Actions** dan optimasi **SEO & GEO (Generative Engine Optimization)**.

---

## 1. Persiapan Database & Edge Function di Supabase (Region Singapore)

1. Buat project baru di [Supabase Dashboard](https://supabase.com/dashboard) dan pilih region **Southeast Asia (Singapore / `ap-southeast-1`)** agar latensi minimum bagi peserta di Indonesia.
2. Buka **SQL Editor** -> **New query**, lalu jalankan isi file berikut secara berurutan:
   - `install/01-database.sql` (skema tabel, RLS ketat, RPC `start_cat_attempt`, `save_cat_answer`, `finalize_cat_attempt`, dan `check_cat_rate`).
   - `install/02-contoh-soal-dan-paket.sql` (seed bank soal dan paket ujian awal).
3. Masuk ke **Project Settings** -> **API**, lalu catat:
   - **Project URL** (`https://<project-ref>.supabase.co`)
   - **Anon / Publishable Key** (kunci publik frontend; **jangan** pernah menaruh `service_role` di frontend).
4. Masuk ke **Edge Functions**, buat function bernama `cat-api`, lalu tempel kode dari `install/03-edge-function-cat-api.ts`.
5. Tambahkan **Edge Function Secrets** di Supabase:
   - `ALLOWED_ORIGINS` = `https://cat.domainutama.com,https://<nama-proyek>.pages.dev`
6. Masuk ke **Authentication** -> **URL Configuration**:
   - **Site URL**: `https://cat.domainutama.com`
   - **Redirect URLs**: `https://cat.domainutama.com/reset-password`

---

## 2. Integrasi Repository GitHub ke Cloudflare Pages

1. Push seluruh kode proyek ini ke repository **GitHub** Anda.
2. Buka [Cloudflare Dashboard](https://dash.cloudflare.com) -> **Workers & Pages** -> **Create** -> tab **Pages** -> **Connect to Git**.
3. Pilih repository GitHub Anda, lalu atur konfigurasi **Build settings**:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node.js version**: `20` (atau tambahkan variabel `NODE_VERSION = 20`)

> File `public/_redirects` (`/* /index.html 200`), `public/_headers` (Security Headers & Cache Control), `public/robots.txt`, `public/sitemap.xml`, dan `public/llms.txt` akan otomatis disalin oleh Vite ke dalam folder `dist/`.

---

## 3. Daftar Environment Variables Wajib di Cloudflare Pages

Pada halaman proyek Cloudflare Pages, buka **Settings** -> **Environment variables** (untuk **Production** dan **Preview**), lalu tambahkan:

| Nama Variabel | Contoh Nilai Produksi | Keterangan |
| :--- | :--- | :--- |
| `VITE_SUPABASE_URL` | `https://xyzcompany.supabase.co` | **Wajib.** URL Project Supabase (Singapore). |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIs...` | **Wajib.** Kunci publik Anon / Publishable Supabase. |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_...` | Opsional (alternatif/pendamping `VITE_SUPABASE_ANON_KEY`). |
| `VITE_API_FUNCTION_URL` | `https://xyzcompany.supabase.co/functions/v1/cat-api` | URL Edge Function `cat-api`. |
| `VITE_SITE_URL` | `https://cat.domainutama.com` | URL subdomain produksi (otomatis mengisi `<link rel="canonical">`, `og:url`, `og:image`, dan Schema.org JSON-LD saat `npm run build`). |
| `VITE_ADMIN_WHATSAPP` | `6285111581115` | Nomor WhatsApp Admin penerima konfirmasi QRIS. |

> **Catatan SEO & Sitemap Subdomain:** Saat subdomain resmi Anda aktif, sesuaikan juga domain placeholder `https://cat.domainutama.com` di dalam `public/robots.txt` dan `public/sitemap.xml` dengan URL subdomain produksi Anda.

---

## 4. Daftar GitHub Secrets Wajib (Otomatisasi GitHub Actions)

Buka repository GitHub Anda -> **Settings** -> **Secrets and variables** -> **Actions** -> **New repository secret**, lalu tambahkan 4 secret berikut agar workflow di `.github/workflows/` berjalan otomatis:

| Nama GitHub Secret | Contoh Format Nilai | Digunakan Oleh Workflow | Fungsi Utama |
| :--- | :--- | :--- | :--- |
| `SUPABASE_URL` | `https://xyzcompany.supabase.co` | `supabase-keepalive.yml` | Endpoint REST & Auth health check setiap 3 hari sekali agar Supabase Free tidak pernah auto-pause. |
| `SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIs...` | `supabase-keepalive.yml` | Header autentikasi `apikey` & `Bearer` untuk ping ringan ke PostgREST setiap 3 hari. |
| `SUPABASE_DB_URL` | `postgresql://postgres.[ref]:[PASS]@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres` | `supabase-backup.yml` | Connection string PostgreSQL (Session Pooler IPv4 / port 5432) untuk `pg_dump` mingguan skema `public` & `cat_private`. |
| `BACKUP_ENCRYPTION_PASSPHRASE` | `Frasa-Sandi-Enkripsi-Sangat-Kuat-Minimal-32-Karakter!` | `supabase-backup.yml` | Passphrase enkripsi simetris GPG AES-256 sebelum file `.sql.gz.gpg` disimpan sebagai GitHub Actions Artifact (retensi 90 hari). |

### Cara Mendekripsi File Backup `.sql.gz.gpg` (Jika Diperlukan Pemulihan)
Unduh artifact dari tab **Actions -> Supabase Encrypted Database Backup**, lalu jalankan perintah berikut di terminal lokal:

```bash
gpg --decrypt cat-siap-asn-YYYYMMDDTHHMMSSZ.sql.gz.gpg | gunzip > restore.sql
```

---

## 5. Konfigurasi Custom Subdomain (`cat.domainutama.com`)

1. Di proyek Cloudflare Pages Anda, buka tab **Custom domains** -> **Set up a custom domain**.
2. Masukkan subdomain Anda, misalnya `cat.domainutama.com`, lalu klik **Continue**.
3. Jika domain utama berada di Cloudflare DNS, record `CNAME` (`cat` -> `<nama-proyek>.pages.dev`) akan dibuat otomatis beserta sertifikat SSL/TLS.
4. Setelah status domain **Active**, lakukan **Retry deployment** (atau push commit baru ke GitHub) agar seluruh variabel `VITE_*` terkompilasi ke dalam bundle produksi.

---

## 6. Aktivasi Akun Admin & Member di Supabase

### Mengaktifkan Akun Admin Pertama
Jalankan perintah berikut di **Supabase SQL Editor** setelah membuat user admin di menu **Authentication -> Users**:

```sql
insert into public.cat_profiles (user_id, role, enabled)
select id, 'admin', true
from auth.users
where email = 'admin@domainutama.com'
on conflict (user_id) do update
set role = 'admin', enabled = true;
```

### Mengaktifkan Akun Peserta (Member VIP)
Saat peserta membayar melalui QRIS dan melakukan konfirmasi WhatsApp:
1. Buat akun peserta di **Authentication -> Users** dengan email peserta dan **8 Angka Kode Masuk** sebagai password.
2. Aktifkan akses peserta melalui SQL Editor:

```sql
insert into public.cat_profiles (user_id, role, enabled)
select id, 'participant', true
from auth.users
where email = 'emailpeserta@contoh.com'
on conflict (user_id) do update
set role = 'participant', enabled = true;
```
