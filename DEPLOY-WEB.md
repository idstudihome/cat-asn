# Panduan Rilis Produksi: GitHub -> Cloudflare Pages + Supabase (Region Singapore)

Dokumen teknis ringkas dan terverifikasi untuk merilis **CAT Siap ASN 2027** secara publik menggunakan **GitHub**, **Cloudflare Pages** (termasuk Custom Subdomain seperti `cat.domainutama.com` dan Cloudflare Pages Functions `/api/tts`), **Supabase** (Region **Southeast Asia / Singapore**), serta otomatisasi **GitHub Actions**.

---

## 1. Persiapan Database & Edge Function di Supabase (Region Singapore)

1. Buat project baru di [Supabase Dashboard](https://supabase.com/dashboard) dan pilih region **Southeast Asia (Singapore / `ap-southeast-1`)** agar latensi minimum bagi peserta di Indonesia.
2. Buka **Authentication -> Users -> Add user** untuk membuat akun pemilik (*owner*) terlebih dahulu, lalu salin **User UID**-nya.
3. Buka **SQL Editor -> New query**, lalu jalankan isi file berikut secara berurutan:
   - `install/01-database.sql` (skema terisolasi `cat_private`, tabel `public.exam_attempts`, RLS ketat, indeks performa, proteksi lockout login 5x/15 menit, dan RPC `public.cat_api`).
   - `install/02-seed.sql` (seed 110 soal awal TWK 30, TIU 35, TKP 45 beserta 5 paket ujian).
   - `install/03-owner.sql` (ganti `OWNER_UUID` dengan User UID akun pemilik dari langkah 2, lalu jalankan untuk menetapkan `role = 'owner'` dan `enabled = true` pada `cat_private.users`).
   - `install/04-verify.sql` (pastikan hasil akhir menunjukkan `total_questions = 110` dan seluruh kolom pemeriksaan keamanan bernilai `true`).
4. Masuk ke **Project Settings -> API**, lalu catat:
   - **Project URL** (`https://<project-ref>.supabase.co`)
   - **Anon / Publishable Key** (kunci publik frontend; **jangan** pernah menaruh `service_role` di frontend).
5. Masuk ke **Edge Functions**, buat function bernama `cat-api`, lalu tempel kode dari `install/functions/index.ts` dan deploy.
   - **Penting:** Pada pengaturan Edge Function `cat-api`, **matikan (OFF)** opsi Gateway **Verify JWT with legacy secret / Enforce JWT**. Autentikasi JWT sudah diverifikasi langsung oleh fungsi `cat-api` melalui `auth.getUser(token)`, sedangkan `login_guard` perlu dapat dipanggil sebelum token sesi terbit.
6. Tambahkan **Edge Function Secrets** di Supabase (**Project Settings -> Edge Functions -> Secrets**):
   - `ALLOWED_ORIGINS` = `https://cat.domainutama.com,https://<nama-proyek>.pages.dev` (pisahkan koma tanpa spasi, tanpa tanda `/` di akhir).
7. Masuk ke **Authentication -> URL Configuration**:
   - **Site URL**: `https://cat.domainutama.com`
   - **Redirect URLs**: `https://cat.domainutama.com/**` dan `https://<nama-proyek>.pages.dev/**`

---

## 2. Integrasi Repository GitHub ke Cloudflare Pages

1. Push seluruh kode proyek ini ke repository **GitHub** Anda.
2. Buka [Cloudflare Dashboard](https://dash.cloudflare.com) -> **Workers & Pages** -> **Create** -> tab **Pages** -> **Connect to Git**.
3. Pilih repository GitHub Anda, lalu atur konfigurasi **Build settings**:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment variable build**: `NODE_VERSION = 22`

> File `public/_redirects` (`/* /index.html 200`), `public/_headers` (Security Headers & Cache Control), `public/robots.txt`, `public/sitemap.xml`, dan `public/llms.txt` akan otomatis disalin ke folder `dist/`. Folder `functions/api/` akan otomatis aktif sebagai **Cloudflare Pages Functions** untuk endpoint `/api/health` dan `/api/tts`.

---

## 3. Daftar Environment Variables di Cloudflare Pages

Pada halaman proyek Cloudflare Pages, buka **Settings -> Environment variables** (untuk **Production** dan **Preview**), lalu tambahkan:

| Nama Variabel | Tipe | Contoh Nilai Produksi | Keterangan |
| :--- | :--- | :--- | :--- |
| `NODE_VERSION` | Plaintext | `22` | **Wajib.** Versi Node.js untuk build Vite 8. |
| `VITE_SUPABASE_URL` | Plaintext | `https://xyzcompany.supabase.co` | **Wajib.** URL Project Supabase (Singapore). |
| `VITE_SUPABASE_ANON_KEY` | Plaintext | `eyJhbGciOiJIUzI1NiIs...` | **Wajib.** Kunci publik Anon / Publishable Supabase. |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Plaintext | `sb_publishable_...` | Opsional (pendamping `VITE_SUPABASE_ANON_KEY`). |
| `VITE_API_FUNCTION_URL` | Plaintext | `https://xyzcompany.supabase.co/functions/v1/cat-api` | **Wajib.** URL Edge Function `cat-api`. |
| `VITE_SITE_URL` | Plaintext | `https://cat.domainutama.com` | URL subdomain produksi untuk canonical, OpenGraph, dan JSON-LD. |
| `VITE_ADMIN_WHATSAPP` | Plaintext | `6285111581115` | Nomor WhatsApp Admin penerima konfirmasi QRIS. |
| `GEMINI_API_KEY` | **Secret (Encrypt)** | `AIza...` | Opsional (hanya server-side Cloudflare Pages Function `/api/tts` untuk suara Gemini 3.8 TTS; jika kosong otomatis memakai suara perangkat Indonesia). |

> **Catatan Keamanan:** Jangan pernah menambahkan `SUPABASE_SERVICE_ROLE_KEY` atau menaruh `GEMINI_API_KEY` dengan awalan `VITE_` di Cloudflare Pages.

> **Catatan SEO & Sitemap Subdomain:** Saat subdomain resmi Anda aktif, sesuaikan juga domain placeholder `https://cat.domainutama.com` di dalam `public/robots.txt` dan `public/sitemap.xml` dengan URL subdomain produksi Anda.

---

## 4. Daftar GitHub Secrets Wajib (Otomatisasi GitHub Actions & Auto-Deploy Cloudflare)

Workflow `.github/workflows/deploy-cloudflare.yml` dan `wrangler.toml` sudah terpasang otomatis di proyek ini. Setiap kali Anda melakukan **push ke branch `main` atau `master`**, GitHub Actions akan menjalankan typecheck, unit test, build `dist/`, lalu otomatis melakukan deploy ke **Cloudflare Pages** (beserta `functions/api/*`).

Buka repository GitHub Anda -> **Settings -> Secrets and variables -> Actions -> New repository secret**, lalu tambahkan secret berikut:

| Nama GitHub Secret | Contoh Format Nilai | Digunakan Oleh Workflow | Fungsi Utama |
| :--- | :--- | :--- | :--- |
| `CLOUDFLARE_API_TOKEN` | `cf_api_token_...` (permission: *Cloudflare Pages: Edit*) | `deploy-cloudflare.yml` | **Auto-deploy utama** `dist/` + `functions/` langsung via Wrangler ke Cloudflare Pages pada setiap push (`main`/`master`) maupun preview PR. |
| `CLOUDFLARE_ACCOUNT_ID` | `32-hex-account-id` | `deploy-cloudflare.yml` | ID akun Cloudflare Anda (terlihat di kanan bawah halaman **Workers & Pages** di Cloudflare Dashboard). |
| `CLOUDFLARE_PAGES_PROJECT` | `cat-siap-asn` *(opsional)* | `deploy-cloudflare.yml` | Nama proyek Cloudflare Pages target (default: `cat-siap-asn`; boleh disimpan di tab **Variables**). |
| `CLOUDFLARE_DEPLOY_HOOK_URL` | `https://api.cloudflare.com/client/v4/pages/webhooks/deploy_hooks/...` *(opsional)* | `deploy-cloudflare.yml` | Alternatif jika Anda memilih memicu build di Cloudflare Pages tanpa `CLOUDFLARE_API_TOKEN` (cukup salah satu metode). |
| `SUPABASE_ACCESS_TOKEN` | `sbp_...` *(opsional)* | `deploy-cloudflare.yml` | Jika diisi, setiap perubahan `install/functions/index.ts` otomatis di-deploy ke Supabase Edge Function `cat-api --no-verify-jwt`. |
| `SUPABASE_PROJECT_REF` | `xyzcompany` *(opsional)* | `deploy-cloudflare.yml` | ID project Supabase untuk auto-deploy Edge Function (otomatis terbaca dari `SUPABASE_URL` jika kosong). |
| `SUPABASE_URL` | `https://xyzcompany.supabase.co` | `supabase-keepalive.yml` & `deploy-cloudflare.yml` | Endpoint REST & Auth health check setiap 3 hari sekali agar Supabase Free tidak pernah auto-pause, sekaligus fallback `VITE_SUPABASE_URL` saat build. |
| `SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIs...` | `supabase-keepalive.yml` & `deploy-cloudflare.yml` | Header autentikasi `apikey` & `Bearer` untuk ping ringan ke PostgREST setiap 3 hari, sekaligus fallback `VITE_SUPABASE_ANON_KEY` saat build. |
| `SUPABASE_DB_URL` | `postgresql://postgres.[ref]:[PASS]@aws-1-ap-southeast-1.pooler.supabase.com:5432/postgres` | `supabase-backup.yml` | Connection string PostgreSQL (**salin persis dari tombol Connect -> Session Pooler di Supabase**, karena cluster Singapore bisa `aws-0` atau `aws-1`) untuk `pg_dump` mingguan skema `public` & `cat_private`. |
| `BACKUP_ENCRYPTION_PASSPHRASE` | `Frasa-Sandi-Enkripsi-Sangat-Kuat-Minimal-32-Karakter!` | `supabase-backup.yml` | Passphrase enkripsi simetris GPG AES-256 sebelum file `.sql.gz.gpg` disimpan sebagai GitHub Actions Artifact (retensi 90 hari). |

> **Catatan Build Env (`VITE_*`):** Anda juga dapat menambahkan `VITE_SITE_URL`, `VITE_API_FUNCTION_URL`, dan `VITE_ADMIN_WHATSAPP` di **GitHub Settings -> Secrets and variables -> Actions -> tab Variables** agar ikut tertanam saat GitHub Actions mem-build `dist/` untuk Wrangler.

### Cara Mendekripsi File Backup `.sql.gz.gpg` (Jika Diperlukan Pemulihan)
Unduh artifact dari tab **Actions -> Supabase Encrypted Database Backup**, lalu jalankan perintah berikut di terminal lokal:

```bash
gpg --decrypt cat-siap-asn-YYYYMMDDTHHMMSSZ.sql.gz.gpg | gunzip > restore.sql
```

---

## 5. Konfigurasi Custom Subdomain (`cat.domainutama.com`)

1. Di proyek Cloudflare Pages Anda, buka tab **Custom domains -> Set up a custom domain**.
2. Masukkan subdomain Anda, misalnya `cat.domainutama.com`, lalu klik **Continue**.
3. Jika domain utama berada di Cloudflare DNS, record `CNAME` (`cat` -> `<nama-proyek>.pages.dev`) akan dibuat otomatis beserta sertifikat SSL/TLS.
4. Setelah status domain **Active**, pastikan `ALLOWED_ORIGINS` di Supabase Edge Function Secrets sudah memuat `https://cat.domainutama.com`, lalu lakukan **Retry deployment** di Cloudflare Pages.

---

## 6. Aktivasi Akun Pemilik & Peserta di Supabase

### Mengaktifkan Akun Pemilik / Admin
Setelah membuat user di menu **Authentication -> Users**, jalankan perintah berikut di **Supabase SQL Editor** (atau gunakan file `install/03-owner.sql`):

```sql
insert into cat_private.users (id, role, enabled)
select id, 'owner', true
from auth.users
where email = 'admin@domainutama.com'
on conflict (id) do update
set role = 'owner', enabled = true;
```

### Mengaktifkan Akun Peserta (Member VIP)
Saat peserta membayar melalui QRIS dan melakukan konfirmasi WhatsApp:
1. Buat akun peserta di **Authentication -> Users** dengan email peserta dan **8 Angka Kode Masuk** sebagai password.
2. Aktifkan akses peserta melalui SQL Editor (atau menu **Pengelola -> Akses Peserta** di aplikasi):

```sql
insert into cat_private.users (id, role, enabled)
select id, 'participant', true
from auth.users
where email = 'emailpeserta@contoh.com'
on conflict (id) do update
set role = 'participant', enabled = true;
```
