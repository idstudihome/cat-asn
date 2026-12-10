// @vitest-environment jsdom
import { afterEach, describe, it, expect } from 'vitest';
import React from 'react';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import App from '../src/App';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe('Learner walkthrough', () => {
  it('shows honest public dashboard without text above hero and moves learning steps into Modul', () => {
    render(<App />);
    expect(screen.queryByText('Selangkah lebih siap.')).toBeNull();
    expect(screen.getByText(/Selisih 1 Poin Menentukan NIP Anda di 2027/)).toBeTruthy();
    expect(screen.getByText('Mulai sesi pertama Anda')).toBeTruthy();
    expect(screen.getAllByText(/Bukan aplikasi resmi BKN/).length).toBeGreaterThan(0);
    expect(document.querySelectorAll('.sales-package-card.pkg-modern-card').length).toBe(4);
    expect(document.querySelector('.step-card-4.soft-yellow-card')).toBeNull();

    // Buka menu Modul (Kisi-kisi 2027) dan pastikan "Pilih langkah belajar Anda" tampil di sana
    fireEvent.click(screen.getAllByRole('button', { name: /Kisi-kisi 2027|Modul/ })[0]);
    expect(screen.getByText('Pilih langkah belajar Anda')).toBeTruthy();
    expect(document.querySelector('.step-card-4.soft-yellow-card')).toBeTruthy();
    expect(document.querySelector('.step-card-5.navy-blue-card')).toBeTruthy();
  });

  it('checks a wrong answer, explains discount step by step, locks choice', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Coba latihan gratis/ }));
    const check = screen.getByRole('button', { name: /Periksa jawaban/ }) as HTMLButtonElement;
    expect(check.disabled).toBe(true);
    fireEvent.click(screen.getByRole('radio', { name: /A Rp20.000/ }));
    fireEvent.click(check);
    expect(screen.getByText(/Langkah 1: cari potongan/)).toBeTruthy();
    expect(screen.getByText(/Belum tepat/)).toBeTruthy();
    expect((screen.getAllByRole('radio')[0] as HTMLInputElement).disabled).toBe(true);
  });

  it('moves through all three demo items and reveals TKP weights', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Coba latihan gratis/ }));
    for (let i = 0; i < 3; i++) {
      fireEvent.click(screen.getAllByRole('radio')[i]);
      fireEvent.click(screen.getByRole('button', { name: /Periksa jawaban/ }));
      if (i < 2) fireEvent.click(screen.getByRole('button', { name: /Soal berikutnya/ }));
    }
    expect(screen.getByText(/Bobot pilihan Anda: 5\/5/)).toBeTruthy();
    fireEvent.click(screen.getByText('Lihat bobot dan alasan setiap pilihan'));
    expect(screen.getByText('C · 5/5')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Pilih paket belajar/ }));
    expect(screen.getByText(/Selisih 1 Poin Menentukan NIP Anda di 2027/)).toBeTruthy();
  });

  it('gates actual session in Modul behind login', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /Kisi-kisi 2027|Modul/ })[0]);
    fireEvent.click(screen.getByRole('button', { name: 'Mulai simulasi' }));
    expect(screen.getByRole('dialog')).toBeTruthy();
    expect(
      screen.getByText(
        /Data sesi terproteksi dan tidak memerlukan kredensial akun SSCASN BKN Anda\./
      )
    ).toBeTruthy();
  });
});

describe('Kerapian UI dan aksesibilitas', () => {
  it('render di StrictMode tanpa error konsol di luar peringatan act', () => {
    const errors: string[] = [];
    const original = console.error;
    console.error = (...args: unknown[]) => {
      errors.push(String(args[0]));
    };
    try {
      render(
        <React.StrictMode>
          <App />
        </React.StrictMode>
      );
    } finally {
      console.error = original;
    }
    expect(screen.getByText(/Selisih 1 Poin Menentukan NIP Anda di 2027/)).toBeTruthy();
    expect(screen.getByText('110')).toBeTruthy();
    expect(errors.filter(e => !/not wrapped in act/i.test(e))).toEqual([]);
  });

  it('menu mobile punya nama aksesibel dan membuka sidebar', () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: 'Buka menu' });
    const sidebar = document.querySelector('.sidebar') as HTMLElement;
    expect(sidebar).toBeTruthy();
    expect(sidebar.classList.contains('open')).toBe(false);
    fireEvent.click(toggle);
    expect(sidebar.classList.contains('open')).toBe(true);
  });

  it('sidebar auto-hidden: scrim menutup drawer dan aria-expanded ikut berubah', () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: 'Buka menu' });
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(toggle.getAttribute('aria-controls')).toBe('app-sidebar');
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    const scrim = document.querySelector('.scrim') as HTMLElement;
    expect(scrim).toBeTruthy();
    fireEvent.click(scrim);
    expect(document.querySelector('.sidebar') as HTMLElement).toBeTruthy();
    expect((document.querySelector('.sidebar') as HTMLElement).classList.contains('open')).toBe(false);
    expect(document.querySelector('.scrim')).toBeNull();
  });

  it('Escape dan tombol tutup panel menutup sidebar', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Buka menu' }));
    fireEvent.keyDown(window, { key: 'Escape' });
    expect((document.querySelector('.sidebar') as HTMLElement).classList.contains('open')).toBe(false);
    fireEvent.click(document.querySelector('.mobile-menu') as HTMLElement);
    expect((document.querySelector('.sidebar') as HTMLElement).classList.contains('open')).toBe(true);
    fireEvent.click(document.querySelector('.nav-close') as HTMLElement);
    expect((document.querySelector('.sidebar') as HTMLElement).classList.contains('open')).toBe(false);
  });

  it('menyediakan tautan lewati ke konten utama', () => {
    render(<App />);
    const skip = screen.getByRole('link', { name: /Lewati ke konten/ }) as HTMLAnchorElement;
    expect(skip.getAttribute('href')).toBe('#konten-utama');
    expect(document.querySelector('main#konten-utama')).toBeTruthy();
  });

  it('modal login aksesibel dan fokus berpindah ke dalam dialog', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^Masuk/ }));
    const dialog = screen.getByRole('dialog');
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.getAttribute('aria-labelledby')).toBe('login-title');
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  it('modal login bersih hanya berisi email/WA, kode masuk, promo, dan lupa kode, serta terkunci saat kosong', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^Masuk/ }));
    expect(screen.queryByText(/Koneksi belum dikonfigurasi/)).toBeNull();
    expect(screen.queryByText(/PORTAL AKSES TERENKRIPSI/)).toBeNull();
    expect(screen.queryByText(/Akses Cepat Akun Simulasi Terverifikasi/)).toBeNull();
    expect(document.querySelector('.clean-quick-fill')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Buka Panel Admin' })).toBeNull();
    expect(
      screen.getByText(
        /Data sesi terproteksi dan tidak memerlukan kredensial akun SSCASN BKN Anda\./
      )
    ).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Lupa kode / password?' })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Dapatkan Akun VIP \(QRIS\)/ })).toBeTruthy();
    const submit = screen.getByRole('button', { name: /Masuk ke ruang belajar/ }) as HTMLButtonElement;
    expect(submit.disabled).toBe(true);
  });
});

describe('SSCASN 2027 CAT BKN Simulation, 10-Soal Demo & Strict Premium Gate', () => {
  it('menyediakan 10 soal diagnostik gratis lintas jalur 2027 dengan UI identik CAT BKN dan kartu promo "Dapatkan Promo Terbatas!" di bawah nomor kanan', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Coba latihan gratis/ }));
    expect(screen.getByText('1 / 10')).toBeTruthy();
    expect(screen.getByTestId('demo-promo-card')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Dapatkan Promo Terbatas!/ })).toBeTruthy();

    // Pindah langsung ke soal 4 (Alih Status PPPK ke PNS) lewat stepper
    fireEvent.click(screen.getByRole('button', { name: /4 PPPK→PNS/ }));
    expect(screen.getByText('4 / 10')).toBeTruthy();
    expect(screen.getByText(/Transisi PPPK ke PNS & UU ASN No\. 20\/2023/)).toBeTruthy();

    // Pindah ke soal 5 (Non-Guru Teknis/Operasional ke ASN)
    fireEvent.click(screen.getByRole('button', { name: /5 Non-Guru/ }));
    expect(screen.getByText('5 / 10')).toBeTruthy();
    expect(screen.getByText(/Non-Guru ke ASN · Penata & Operator Layanan Operasional/)).toBeTruthy();
  });

  it('menyembunyikan jumlah bank soal di publik, mengganti teks menjadi Kisi-kisi 2027, membuka popup QRIS dari Login, serta menampilkan 150 Butir di Dashboard VIP & Admin', () => {
    render(<App />);
    // Verifikasi hero banner baru & penghapusan tag berlebih
    expect(screen.getByText('PILIHAN PAKET TERBARU SESUAI BIDANG')).toBeTruthy();
    expect(screen.getByText('Uji coba dulu soal gratis tanpa akun!')).toBeTruthy();
    expect(screen.queryByText(/RISET LOWONGAN FORMASI TERBANYAK/)).toBeNull();
    expect(screen.queryByText(/ALUR BELAJAR TERSTRUKTUR · SISTEM CAT BKN 2027/)).toBeNull();

    // Di tampilan publik, keterangan jumlah bank soal ("150 Butir") disembunyikan
    expect(screen.queryByText('150 Butir')).toBeNull();
    expect(screen.getAllByText('Informasi Formasi Lengkap').length).toBeGreaterThan(0);

    // Buka halaman Kisi-kisi 2027 di publik: tag KISI-KISI & MODUL SSCASN 2027 dan 150 Soal dihapus, tombol promo terbatas tampil di tengah
    fireEvent.click(screen.getAllByRole('button', { name: /Kisi-kisi 2027/ })[0]);
    expect(screen.queryByText('150 Butir')).toBeNull();
    expect(screen.queryByText(/KISI-KISI & MODUL SSCASN 2027/)).toBeNull();
    expect(screen.queryByText('150 Soal')).toBeNull();
    expect(screen.queryByText('Promo Batch Persiapan 2027')).toBeNull();
    expect(screen.queryByText('Status Akses Anda')).toBeNull();
    expect(screen.queryByText('Kurikulum & Sampel Soal 2027')).toBeNull();
    expect(screen.queryByText(/Prediksi/i)).toBeNull();
    expect(screen.getByRole('button', { name: /Dapatkan Promo Terbatas!/ })).toBeTruthy();
    expect(document.querySelector('.promo-center-cta-wrap .centered-cool-promo')).toBeTruthy();
    expect(screen.getByTestId('smart-filter-card')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Cari/i })).toBeTruthy();
    expect(screen.getByLabelText('Filter Jalur Seleksi')).toBeTruthy();
    expect(screen.getByLabelText('Filter Subtes')).toBeTruthy();
    expect(screen.queryByText(/Buka Semua Kunci \(VIP\)/)).toBeNull();
    expect(screen.queryByText(/Unduh JSON \(VIP\)/)).toBeNull();
    expect(screen.queryByText(/Unduh CSV Aman/)).toBeNull();
    expect(screen.getByText('CAT001')).toBeTruthy();
    const lockedCards = screen.getAllByTestId('locked-question-card');
    expect(lockedCards.length).toBeGreaterThan(0);
    expect(lockedCards[0].textContent).toContain('Bedah penalaran konstitusi & jebakan opsi');

    // Klik tombol Masuk untuk membuka modal Login, lalu klik tombol Dapatkan Akun VIP (QRIS)
    fireEvent.click(screen.getByRole('button', { name: /^Masuk/ }));
    const buyInLoginBtn = screen.getByRole('button', { name: /Dapatkan Akun VIP \(QRIS\)/ });
    expect(buyInLoginBtn).toBeTruthy();
    fireEvent.click(buyInLoginBtn);

    // Popup QRIS tampil otomatis dengan nama produk, harga coret, dan harga diskon promo terbatas
    expect(screen.getAllByText(/Rp149\.000/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Rp499\.000/).length).toBeGreaterThan(0);

    // Aktifkan akses VIP dari tombol baris bawah "Konfirmasi Admin" -> masuk ke Dashboard VIP Pengguna
    fireEvent.click(screen.getByRole('button', { name: /Konfirmasi Admin/ }));
    // Sekarang di dalam Dashboard VIP, keterangan jumlah bank soal "150 Butir" tampil
    expect(screen.getAllByText('150 Butir').length).toBeGreaterThan(0);

    // Buka Bank Soal (150) dari dalam dashboard VIP dan filter jalur 2027 via dropdown
    fireEvent.click(screen.getByRole('button', { name: /Bank Soal \(150\)/ }));
    fireEvent.change(screen.getByLabelText('Filter Jalur Seleksi'), { target: { value: 'PPPK_KE_ASN' } });
    expect(screen.getByText('PPPK026')).toBeTruthy();

    fireEvent.change(screen.getByLabelText('Filter Jalur Seleksi'), { target: { value: 'NON_GURU_ASN' } });
    expect(screen.getByText('PPPK033')).toBeTruthy();
  });

  it('menampilkan popup khusus hanya paket yang dipilih saat tombol DAPATKAN ditekan, pesan WA format baru, notice "Mohon tunggu konfirmasi admin ya." dengan auto-close Step 2, dan persetujuan Admin', async () => {
    render(<App />);
    // Pastikan paket utama sesuai bidang tampil di halaman publik
    expect(screen.getAllByText('Paket PPPK Guru & Bidang Lainnya').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Paket Non-Guru').length).toBeGreaterThan(0);

    // Klik DAPATKAN Paket Non-Guru -> membuka popup yang HANYA berisi Paket Non-Guru
    fireEvent.click(screen.getByRole('button', { name: /DAPATKAN Paket Non-Guru/i }));
    const pkgTabs = document.querySelectorAll('.qris-pkg-tab');
    expect(pkgTabs.length).toBe(1);
    expect(pkgTabs[0].textContent).toContain('Paket Non-Guru');

    // Step 1: Isi Nama Lengkap, Email, dan Nomor WhatsApp lalu klik tombol "Pembayaran"
    const nameInput = screen.getByLabelText('Nama Lengkap Peserta') as HTMLInputElement;
    const emailInput = screen.getByLabelText('Email Aktif Pemesan') as HTMLInputElement;
    const waInput = screen.getByLabelText('Nomor WhatsApp Peserta') as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: 'Andi Pratama' } });
    fireEvent.change(emailInput, { target: { value: 'andi.pratama@peserta.id' } });
    fireEvent.change(waInput, { target: { value: '081299887766' } });

    // Klik tombol selanjutnya "Pembayaran" -> masuk ke Langkah 2 berisi instruksi QRIS, Nama, WA, Produk, Gambar QRIS beserta Harga
    fireEvent.click(screen.getByRole('button', { name: /^Pembayaran/ }));
    expect(screen.getByTestId('qris-step2-instructions')).toBeTruthy();
    expect(screen.getByTestId('qris-image-card')).toBeTruthy();
    expect(screen.getAllByText('Andi Pratama').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/081299887766/).length).toBeGreaterThan(0);

    // Muncul tombol "Konfirmasi" yang mengarah ke WhatsApp Admin 6285111581115 dengan format pesan baru
    const waLink = screen.getByTestId('whatsapp-confirm-link') as HTMLAnchorElement;
    expect(waLink).toBeTruthy();
    expect(waLink.textContent).toContain('Konfirmasi');
    expect(waLink.href).toContain('https://wa.me/6285111581115?text=');
    const decodedUrl = decodeURIComponent(waLink.href);
    expect(decodedUrl).toContain(
      'Halo Admin, saya sudah melakukan pembayaran. Produk: Paket Non-Guru Nama: Andi Pratama Email Login: andi.pratama@peserta.id No. WhatsApp: 081299887766 Berikut saya lampirkan bukti pembayaran:'
    );
    expect(decodedUrl).toContain('Terima kasih.');

    // Ketika tombol Konfirmasi ditekan, muncul notice "Mohon tunggu konfirmasi admin ya." dan popup Langkah 2 tertutup otomatis
    fireEvent.click(waLink);
    expect(screen.queryByTestId('qris-image-card')).toBeNull();
    const notice = screen.getByTestId('confirm-admin-notice');
    expect(notice).toBeTruthy();
    expect(notice.textContent).toContain('Mohon tunggu konfirmasi admin ya.');

    // Buka kembali popup paket lalu klik "Sudah Punya Kode" untuk menuju 1 Pop-up Login Minimalis
    fireEvent.click(screen.getByRole('button', { name: /DAPATKAN Paket Non-Guru/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Sudah Punya Kode$/ }));
    // Login Admin menggunakan kolom login yang sama dengan email idstudihome@gmail.com dan kode 858585
    const loginIdentifier = screen.getByLabelText(/Email \/ Nomor WhatsApp Terdaftar/i);
    const loginCode = screen.getByLabelText(/Kode Masuk \(8 Angka\) \/ Password/i);
    fireEvent.change(loginIdentifier, { target: { value: 'idstudihome@gmail.com' } });
    fireEvent.change(loginCode, { target: { value: '858585' } });
    fireEvent.click(screen.getByRole('button', { name: /Masuk ke ruang belajar/ }));

    // Tunggu lazy component Admin selesai dimuat, lalu verifikasi tabel Riwayat Order & Kode Masuk setiap user
    const approveBtns = await screen.findAllByRole('button', { name: /Setujui/ });
    expect(approveBtns.length).toBeGreaterThan(0);
    expect(screen.getAllByTestId('user-login-code').length).toBeGreaterThan(0);

    // Klik Setujui pada order teratas -> Kode Masuk 8 angka acak otomatis terbit + tombol WA otomatis ke Customer muncul
    fireEvent.click(approveBtns[0]);
    const generatedCode = screen.getByTestId('auto-generated-code');
    expect(generatedCode.textContent).toMatch(/^\d{8}$/);

    const customerWaBtn = screen.getByTestId('send-wa-customer-btn') as HTMLAnchorElement;
    expect(customerWaBtn).toBeTruthy();
    const decodedCustomerWa = decodeURIComponent(customerWaBtn.href);
    expect(decodedCustomerWa).toContain('andi.pratama@peserta.id');
    expect(decodedCustomerWa).toContain(generatedCode.textContent || '');

    // Verifikasi kelola 16 Testimoni di Admin Panel
    const testiTab = screen.getByRole('tab', { name: /Testimoni \(16\)/ });
    expect(testiTab).toBeTruthy();
    fireEvent.click(testiTab);
    expect(screen.getByTestId('admin-testimonials-section')).toBeTruthy();
    expect(screen.getByDisplayValue(/Rina Marlina, S\.Pd\. — PPPK Guru SD/)).toBeTruthy();
  });

  it('menampilkan kanvas testimoni callout balon kata dengan ikon nama biru navy & profesi abu-abu, chip lowongan formasi 2027, popup login aman dengan toggle kode, serta promo + testimoni di Ruang Belajar', () => {
    render(<App />);
    const topbarRightHamburger = document.querySelector(
      '.topbar-right .mobile-menu.transparent-hamburger'
    );
    expect(topbarRightHamburger).toBeTruthy();
    expect(document.querySelector('.topbar-left .mobile-menu')).toBeNull();

    // Verifikasi hasil riset 4 lowongan terbesar wajib CAT 2027 & chip formasi di kartu paket
    expect(screen.getByText(/KUOTA #1 · WAJIB CAT · ~410\.000\+ LOWONGAN/)).toBeTruthy();
    expect(screen.getByText(/KUOTA #2 · WAJIB CAT · ~265\.000\+ LOWONGAN/)).toBeTruthy();
    expect(screen.getByText(/KUOTA TERBESAR · SMA\/D3\/S1 · ~480\.000\+ LOWONGAN/)).toBeTruthy();
    expect(screen.getByText(/FAVORIT CPNS 2027 · WAJIB CAT · ~320\.000\+ LOWONGAN/)).toBeTruthy();
    expect(document.querySelectorAll('.pkg-vacancy-chip').length).toBeGreaterThanOrEqual(12);

    const testiCard = screen.getByTestId('active-testimonial-card');
    expect(testiCard).toBeTruthy();
    expect(testiCard.classList.contains('speech-bubble-card')).toBe(true);
    expect(testiCard.classList.contains('callout-testimonial-card')).toBe(true);
    expect(testiCard.querySelector('.callout-speech-bubble')).toBeTruthy();
    expect(testiCard.querySelector('.callout-verified-badge')?.textContent).toContain(
      'ULASAN PESERTA TERVERIFIKASI'
    );
    expect(testiCard.querySelector('.ugc-testimonial-text')?.textContent).toContain(
      'Awalnya bingung soal SJT pedagogik'
    );
    expect(testiCard.querySelector('.ugc-author-icon')).toBeTruthy();
    expect(testiCard.querySelector('.ugc-author-person')?.textContent).toBe('Rina Marlina, S.Pd.');
    expect(testiCard.querySelector('.ugc-author-profession')?.textContent).toContain('PPPK Guru SD');

    // Verifikasi popup login bersih, modern, profesional, dan aman dengan tombol tampilkan/sembunyikan kode
    fireEvent.click(screen.getByRole('button', { name: /^Masuk/ }));
    expect(document.querySelector('.clean-secure-login-modal')).toBeTruthy();
    const pwdInput = screen.getByLabelText(/Kode Masuk \(8 Angka\)/i) as HTMLInputElement;
    expect(pwdInput.type).toBe('password');
    const toggleEyeBtn = screen.getByRole('button', { name: /Tampilkan kode masuk/i });
    fireEvent.click(toggleEyeBtn);
    expect(pwdInput.type).toBe('text');
    fireEvent.click(screen.getByRole('button', { name: 'Tutup login' }));

    const footer = screen.getByTestId('single-line-footer');
    expect(footer).toBeTruthy();
    expect(footer.textContent).toContain('Kenapa pakai CAT Siap ASN?');

    // Masuk ke Ruang Belajar dan pastikan kolom promo + testimoni balon kata tampil bersama
    fireEvent.click(screen.getByRole('button', { name: /Coba latihan gratis/ }));
    const demoPromoCol = screen.getByTestId('demo-promo-testimonial-col');
    expect(demoPromoCol).toBeTruthy();
    expect(screen.getByTestId('demo-promo-card')).toBeTruthy();
    expect(screen.getByTestId('demo-testimonial-section')).toBeTruthy();
    expect(screen.getByTestId('demo-active-testimonial-card')).toBeTruthy();
  });

  it('menerapkan mode Fail-Closed pada production build: memblokir fallback demo/bypass admin sementara 10 soal diagnostik publik tetap berjalan normal', async () => {
    const { setProdModeForTesting } = await import('../src/api');
    setProdModeForTesting(true);
    try {
      render(<App />);

      // Fitur publik 10 soal diagnostik gratis tetap berjalan normal tanpa login di mode produksi
      fireEvent.click(screen.getByRole('button', { name: /Coba latihan gratis/ }));
      expect(screen.getByText('1 / 10')).toBeTruthy();

      // Buka modal login di mode produksi ketika env Supabase belum dikonfigurasi
      fireEvent.click(screen.getByRole('button', { name: /^Masuk/ }));
      expect(screen.getByTestId('prod-maintenance-status')).toBeTruthy();

      // Pastikan akun uji 1-klik dan tombol bypass "Buka Panel Admin" benar-benar hilang di mode produksi
      expect(screen.queryByText(/PPPK Guru \(84920173\)/)).toBeNull();
      expect(screen.queryByText(/Admin Utama \(ADMIN-2027\)/)).toBeNull();
      expect(screen.queryByRole('button', { name: 'Buka Panel Admin' })).toBeNull();

      // Tombol submit terkunci (fail-closed)
      const submit = screen.getByRole('button', {
        name: /Masuk ke ruang belajar/
      }) as HTMLButtonElement;
      expect(submit.disabled).toBe(true);
    } finally {
      setProdModeForTesting(null);
    }
  });
});





