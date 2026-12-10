# CAT Siap ASN 2027

Aplikasi Web & PWA simulasi mandiri **CAT BKN SSCASN 2027** (CPNS & PPPK) dengan arsitektur **Local-First IndexedDB + 2-Request Batch Sync**, timer otoritatif server anti-manipulasi jam perangkat, uji coba 10 soal diagnostik gratis tanpa login, serta backend **Supabase (PostgreSQL + RLS + Edge Function)** yang di-deploy pada **Cloudflare Pages**.

## Jalur Rilis Produksi (Cloudflare Pages + Supabase Singapore)

1. Buat project baru di **Supabase** (Region **Southeast Asia / Singapore**).
2. Buka **SQL Editor > New query**, jalankan `install/01-database.sql`, lalu `install/02-seed.sql`.
3. Buat akun pemilik di **Authentication > Users > Add user**. Salin User UID, ganti `OWNER_UUID` pada `install/03-owner.sql`, lalu jalankan file tersebut.
4. Jalankan `install/04-verify.sql` untuk memverifikasi 110 soal SKD, paket ujian, akun owner, serta tabel sesi & anti-curang.
5. Di **Edge Functions > Create function**, buat function bernama `cat-api`, tempel isi `install/functions/index.ts`, dan atur secrets `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, serta `ALLOWED_ORIGINS`.
6. Di **Cloudflare Pages**, hubungkan repository GitHub Anda, pilih preset **Vite**, perintah build `npm run build`, dan direktori output `dist`.
7. Tambahkan Environment Variables di Cloudflare Pages sesuai `.env.example` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_API_FUNCTION_URL`, `VITE_SITE_URL`, `VITE_ADMIN_WHATSAPP`), lalu hubungkan Custom Subdomain Anda. Lihat panduan lengkap di `DEPLOY-WEB.md`.

> **Keamanan Zero-Trust:** Jangan pernah memasukkan `SUPABASE_SERVICE_ROLE_KEY` ke variabel `VITE_*` di Cloudflare Pages atau kode browser.

## Perintah Lokal

```bash
npm install
npm run build
npm test
npm run dev
```
