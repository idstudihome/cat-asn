// @vitest-environment jsdom
import { afterEach, describe, it, expect } from 'vitest';
import React from 'react';
import { render, screen, cleanup, fireEvent, within } from '@testing-library/react';
import App from '../src/App';
import { authenticateLocalUser, getOrders } from '../src/engine/localCatStorage';
import { ALL_2027_QUESTIONS } from '../src/data/bank2027';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  window.history.replaceState({}, '', '/');
});

describe('Learner walkthrough', () => {
  it('shows honest public dashboard without text above hero and moves learning steps into Modul', () => {
    render(<App />);
    expect(screen.queryByText('Selangkah lebih siap.')).toBeNull();
    expect(screen.getByTestId('hero-testimonial-carousel')).toBeTruthy();
    expect(screen.getByText(/peringkat 1 Guru PPPK/i)).toBeTruthy();
    expect(screen.getByTestId('hero-package-cta')).toBeTruthy();
    expect(screen.queryByText('Format Standar CAT BKN')).toBeNull();
    expect(screen.getByText('Jalur Terpercaya Lulus CPNS Nomor 1 di Indonesia')).toBeTruthy();
    expect(screen.queryByText(/Bukan aplikasi resmi BKN/)).toBeNull();
    expect(screen.getByRole('button', { name: /Akun Saya/ })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Portal Akun & Kode Login/ })).toBeNull();
    expect(document.querySelectorAll('.pkg6-card').length).toBe(6);
    expect(document.querySelectorAll('.pkg6-card-top').length).toBe(6);
    expect(document.querySelector('.step-card-4.soft-yellow-card')).toBeNull();

    // Klik tombol tunggal di Hero -> menyorot kartu paket yang sesuai testimoni
    fireEvent.click(screen.getByTestId('hero-package-cta'));
    expect(
      document.getElementById('pkg-card-pkg-02')?.classList.contains('is-hero-focused')
    ).toBe(true);

    // Buka menu Modul (Kisi-kisi 2027): "Pilih langkah belajar Anda" sudah dibersihkan dan judul direktori diperbarui
    fireEvent.click(screen.getAllByRole('button', { name: /Kisi-kisi 2027|Modul/ })[0]);
    expect(screen.queryByText('Pilih langkah belajar Anda')).toBeNull();
    expect(document.querySelector('.step-card-4.soft-yellow-card')).toBeNull();
    expect(
      screen.getByText('Soal Recall, FR (Field Report), Prediksi, Kisi-kisi, & Ambang Batas')
    ).toBeTruthy();
  });

  it('checks an answer on randomized 2025-2027 Uji Coba questions, shows explanation, and locks radio choices', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /Uji Coba/ })[0]);
    // Harus memilih bidang terlebih dahulu sebelum soal tampil
    expect(screen.queryByRole('button', { name: /Simpan & Lanjut/ })).toBeNull();
    expect(screen.getByTestId('trial-track-btn-UKOM_NAKES')).toBeTruthy();
    expect(screen.getByTestId('trial-track-btn-KEDINASAN')).toBeTruthy();
    fireEvent.click(screen.getByTestId('trial-track-btn-CPNS_UMUM'));
    const saveNext = screen.getByRole('button', { name: /Simpan & Lanjut/ }) as HTMLButtonElement;
    expect(saveNext.disabled).toBe(true);
    expect(screen.getByRole('button', { name: 'Lewati' })).toBeTruthy();
    expect(screen.queryByText(/Ragu-ragu/i)).toBeNull();
    const radios = screen.getAllByRole('radio') as HTMLInputElement[];
    expect(radios.length).toBe(5);
    fireEvent.click(radios[0]);
    fireEvent.click(saveNext);
    expect(screen.getByText(/Jawaban telah diperiksa/)).toBeTruthy();
    expect(screen.getByTestId('exam-explanation-box')).toBeTruthy();
    expect((screen.getAllByRole('radio')[0] as HTMLInputElement).disabled).toBe(true);
  });

  it('moves through randomized Uji Coba questions, reveals option weights, and returns to package selection', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /Uji Coba/ })[0]);
    fireEvent.click(screen.getByTestId('trial-track-btn-CPNS_UMUM'));
    expect(screen.getByTestId('demo-subtest-dropdown')).toBeTruthy();
    let foundGraduatedWeights = false;
    for (let i = 0; i < 10; i++) {
      fireEvent.click(screen.getAllByRole('radio')[0]);
      const saveNext = screen.getByRole('button', { name: /Simpan & Lanjut/ });
      fireEvent.click(saveNext);
      if (screen.queryByText(/Lihat bobot dan alasan setiap pilihan|Alasan tiap pilihan/)) {
        foundGraduatedWeights = true;
        break;
      }
      fireEvent.click(screen.getByRole('button', { name: /Simpan & Lanjut/ }));
    }
    expect(foundGraduatedWeights).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: /Pilih paket belajar/ }));
    expect(screen.getByTestId('hero-testimonial-carousel')).toBeTruthy();
  });

  it('opens secure login modal from topbar Masuk button', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^Masuk/ }));
    expect(screen.getByRole('dialog')).toBeTruthy();
    expect(
      screen.getByText(
        /Aman — kami tidak pernah minta password SSCASN\./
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
    expect(screen.getByTestId('hero-testimonial-carousel')).toBeTruthy();
    expect(screen.queryByText('Format Standar CAT BKN')).toBeNull();
    expect(screen.queryByText(/SKD 110 soal/)).toBeNull();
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

  it('modal login bersih hanya berisi tombol Google (Daftar & Masuk) dan promo, tanpa input password/kode', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^Masuk/ }));
    expect(screen.queryByText(/Koneksi belum dikonfigurasi/)).toBeNull();
    expect(screen.queryByText(/PORTAL AKSES TERENKRIPSI/)).toBeNull();
    expect(screen.queryByText(/Akses Cepat Akun Simulasi Terverifikasi/)).toBeNull();
    expect(document.querySelector('.clean-quick-fill')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Buka Panel Admin' })).toBeNull();
    expect(
      screen.getByText(
        /Aman — kami tidak pernah minta password SSCASN\./
      )
    ).toBeTruthy();

    // Hanya tombol Google (tidak ada input Email/WA, password/kode, atau tombol lupa kode)
    expect(screen.getByTestId('google-oauth-login-btn')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Lanjutkan dengan Google/ })).toBeTruthy();
    expect(document.querySelector('#login-identifier-input')).toBeNull();
    expect(document.querySelector('#login-code-input')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Lupa kode / password?' })).toBeNull();
    expect(screen.getAllByRole('button', { name: /Dapatkan Promo!/ }).length).toBeGreaterThan(0);
  });
});

describe('SSCASN 2027 CAT BKN Simulation, 10-Soal Demo & Strict Premium Gate', () => {
  it('menampilkan pilihan 6 bidang Uji Coba sesuai paket, bersih dari Ragu-ragu, dan membuka soal sesuai pilihan', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /Uji Coba/ })[0]);
    // Tahap 1: tampil pemilih bidang dulu, soal belum langsung muncul
    expect(screen.getByTestId('trial-track-selector')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Simpan & Lanjut/ })).toBeNull();
    expect(screen.queryByText(/UJI COBA GRATIS · 4 JENIS TES/)).toBeNull();
    expect(screen.queryByText('6 Soal CAT 2025')).toBeNull();
    expect(screen.queryByText('4 Soal Terbaru CAT 2027')).toBeNull();

    // Verifikasi 6 kartu Uji Coba memakai tema navy + tombol mulai amber
    expect(
      screen
        .getByTestId('trial-track-btn-CPNS_UMUM')
        .classList.contains('trial-picker-card-navy')
    ).toBe(true);
    expect(screen.getByTestId('trial-track-btn-UKOM_NAKES')).toBeTruthy();
    expect(screen.getByTestId('trial-track-btn-KEDINASAN')).toBeTruthy();

    // Pilih CPNS Umum -> masuk ke soal
    fireEvent.click(screen.getByTestId('trial-track-btn-CPNS_UMUM'));
    expect(screen.queryByText('1 / 10')).toBeNull();
    expect(screen.queryByText(/Ragu-ragu/i)).toBeNull();
    expect(screen.getByTestId('demo-subtest-dropdown')).toBeTruthy();
    expect(screen.getByTestId('demo-promo-card')).toBeTruthy();
    expect(screen.getAllByRole('button', { name: /Dapatkan Promo!/ }).length).toBeGreaterThan(0);

    // Tombol Daftar Soal berada di bar atas dan membuka drawer tanpa Ragu-ragu
    const daftarBtn = screen.getByTestId('trial-top-daftar-btn');
    expect(daftarBtn.textContent?.trim()).toBe('Daftar Soal');
    fireEvent.click(daftarBtn);
    expect(screen.getByTestId('demo-drawer-status-summary')).toBeTruthy();
    expect(screen.queryByText(/Ragu-ragu/i)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Tutup daftar soal' }));

    // Kembali pilih bidang -> pilih CPNS - PPPK Guru
    fireEvent.click(screen.getByTestId('trial-change-track-btn'));
    fireEvent.click(screen.getByTestId('trial-track-btn-PPPK_GURU'));
    expect(screen.getByText('CPNS - PPPK Guru')).toBeTruthy();
    expect(screen.getAllByRole('radio').length).toBe(5);

    // Kembali pilih bidang -> pilih CPNS - PPPK Nakes
    fireEvent.click(screen.getByTestId('trial-change-track-btn'));
    fireEvent.click(screen.getByTestId('trial-track-btn-PPPK_NAKES'));
    expect(screen.getByText('CPNS - PPPK Nakes')).toBeTruthy();
    expect(screen.getAllByRole('radio').length).toBe(5);

    // Kembali pilih bidang -> pilih PPPK Non-Guru & Teknis
    fireEvent.click(screen.getByTestId('trial-change-track-btn'));
    fireEvent.click(screen.getByTestId('trial-track-btn-PPPK_NONGURU_TEKNIS'));
    expect(screen.getByText('PPPK Non-Guru & Teknis')).toBeTruthy();
    expect(screen.getAllByRole('radio').length).toBe(5);
  });

  it('menyembunyikan jumlah bank soal di publik, mengganti teks menjadi Kisi-kisi 2027, membuka popup QRIS dari Login, serta menampilkan total Butir di Dashboard VIP & Admin', () => {
    render(<App />);
    // Verifikasi hero testimoni Raydiant (1 CTA paket, tanpa navigasi) & harga paket Rp139.000
    expect(screen.getByTestId('hero-testimonial-carousel')).toBeTruthy();
    expect(screen.getByTestId('hero-package-cta')).toBeTruthy();
    expect(screen.getAllByText('Rp59.000').length).toBeGreaterThan(0);
    expect(screen.queryByText(/RISET LOWONGAN FORMASI TERBANYAK/)).toBeNull();
    expect(screen.queryByText(/ALUR BELAJAR TERSTRUKTUR · SISTEM CAT BKN 2027/)).toBeNull();

    // Di tampilan publik, keterangan jumlah bank soal ("150 Butir") disembunyikan
    expect(screen.queryByText(`${ALL_2027_QUESTIONS.length} Butir`)).toBeNull();
    expect(screen.queryByText('150 Butir')).toBeNull();
    expect(document.querySelectorAll('.pkg6-card').length).toBe(6);
    expect(document.querySelectorAll('.pkg6-glass-overlay').length).toBe(6);
    expect(document.querySelectorAll('.pkg6-mobile-actions').length).toBe(6);

    // Buka halaman Kisi-kisi 2027 di publik melalui menu Modul
    fireEvent.click(screen.getAllByRole('button', { name: /Kisi-kisi 2027|Modul/ })[0]);
    expect(screen.queryByText(`${ALL_2027_QUESTIONS.length} Butir`)).toBeNull();
    expect(screen.queryByText('150 Butir')).toBeNull();
    expect(screen.queryByText(/KISI-KISI & MODUL SSCASN 2027/)).toBeNull();
    expect(screen.queryByText('150 Soal')).toBeNull();
    expect(screen.queryByText('Promo Batch Persiapan 2027')).toBeNull();
    expect(screen.queryByText('Status Akses Anda')).toBeNull();
    expect(screen.queryByText('Kurikulum & Sampel Soal 2027')).toBeNull();
    expect(
      screen.getByText('Soal Recall, FR (Field Report), Prediksi, Kisi-kisi, & Ambang Batas')
    ).toBeTruthy();
    expect(screen.getAllByRole('button', { name: /Dapatkan Promo!/ }).length).toBeGreaterThan(0);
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

    // Klik tombol Masuk untuk membuka modal Login (hanya tombol Google), lalu klik tombol Dapatkan Promo! di dalam dialog
    fireEvent.click(screen.getByRole('button', { name: /^Masuk/ }));
    const loginDialog = screen.getByRole('dialog');
    expect(within(loginDialog).getByTestId('google-oauth-login-btn')).toBeTruthy();
    const loginPromoBox = loginDialog.querySelector('.clean-login-buy');
    expect(loginPromoBox?.textContent || '').not.toMatch(/Rp\s*\d/);
    const buyInLoginBtn = Array.from(loginDialog.querySelectorAll('button')).find(btn =>
      /Dapatkan Promo Terbatas!/.test(btn.textContent || '')
    ) as HTMLButtonElement;
    expect(buyInLoginBtn).toBeTruthy();
    fireEvent.click(buyInLoginBtn);

    // Popup QRIS tampil ringkas tanpa duplikasi info header, tanpa "Isi data singkat...", tanpa Rp499.000, dan kolom order kosong
    const qrisDialog = screen.getByRole('dialog');
    expect(within(qrisDialog).queryByText(/LANGKAH 1/i)).toBeNull();
    expect(within(qrisDialog).queryByText(/Isi data singkat untuk aktivasi akun/i)).toBeNull();
    expect(within(qrisDialog).queryByText(/Rp499\.000/)).toBeNull();
    expect((within(qrisDialog).getByLabelText('Nama Lengkap Peserta') as HTMLInputElement).value).toBe('');
    expect((within(qrisDialog).getByLabelText('Email Aktif Pemesan') as HTMLInputElement).value).toBe('');
    expect((within(qrisDialog).getByLabelText('Nomor WhatsApp Peserta') as HTMLInputElement).value).toBe('');
    expect(within(qrisDialog).getAllByText(/Rp49\.000|Rp69\.000/).length).toBeGreaterThan(0);

    // Tombol duplikat bawah "Konfirmasi Admin" & "Masuk dengan Google" sudah dihapus dari footer popup
    expect(within(qrisDialog).queryByTestId('qris-confirm-admin-wa-link')).toBeNull();
    expect(within(qrisDialog).queryByRole('button', { name: /^Masuk dengan Google$/ })).toBeNull();
    // Step 1 tetap memiliki tombol "Lanjutkan dengan Google"
    expect(within(qrisDialog).getByTestId('qris-google-login-btn')).toBeTruthy();

    // Simulasikan sesi member terverifikasi (fixture dev-only) setelah login Google disetujui Admin
    cleanup();
    expect(authenticateLocalUser('rina.guru@siapasn.local', 'DEV-GURU-01')).toBeTruthy();
    render(<App />);
    expect(screen.getAllByText(`${ALL_2027_QUESTIONS.length} Butir`).length).toBeGreaterThan(0);

    // Pastikan navigasi member hanya 4 menu: Beranda, Latihan, Tryout, Akun
    const topNav = document.querySelector('.desktop-top-nav')!;
    const topNavLabels = Array.from(topNav.querySelectorAll('button')).map(b =>
      b.textContent?.trim()
    );
    expect(topNavLabels).toEqual(['Beranda', 'Latihan', 'Tryout', 'Akun']);

    // 1. Buka Menu Latihan: tanpa timer, tanpa teks klise, tombol audio hanya icon setelah menjawab
    fireEvent.click(topNav.querySelectorAll('button')[1]);
    expect(screen.getByTestId('member-latihan-view')).toBeTruthy();
    expect(screen.queryByTestId('exam-timer-pill')).toBeNull();
    expect(screen.queryByText(/Mode Latihan Tanpa Batas Waktu/i)).toBeNull();
    expect(screen.queryByText(/Bank Soal FR 2024–2025 Pedagogik SJT/i)).toBeNull();
    const firstPracticeOpt = document.querySelector('.member-latihan-shell .opt') as HTMLButtonElement;
    expect(firstPracticeOpt).toBeTruthy();
    fireEvent.click(firstPracticeOpt);
    fireEvent.click(screen.getByRole('button', { name: /Periksa Jawaban/i }));
    const ttsBtn = screen.getByTestId('latihan-tts-play-btn');
    expect(ttsBtn).toBeTruthy();
    expect(ttsBtn.textContent?.trim()).toBe('');

    // 2. Kembali ke beranda dari layar bersih Latihan, lalu buka Menu Tryout
    fireEvent.click(screen.getByTestId('latihan-back-home-btn'));
    const topNavAfter = document.querySelector('.desktop-top-nav')!;
    fireEvent.click(topNavAfter.querySelectorAll('button')[2]);
    expect(screen.getByTestId('member-simulasi-view')).toBeTruthy();
    expect(screen.queryByText(/Simulasi ujian resmi berwaktu sesuai paket/i)).toBeNull();
    expect(screen.queryByTestId('simulasi-info-modal')).toBeNull();
    const infoBtn = screen.getByTestId('simulasi-info-popup-btn');
    expect(infoBtn.textContent?.trim()).toBe('');
    fireEvent.click(infoBtn);
    expect(screen.getByTestId('simulasi-info-modal')).toBeTruthy();
    expect(screen.getByText('Layar Penuh Otomatis')).toBeTruthy();
    expect(screen.getByText('Jeda & Lanjut Otomatis')).toBeTruthy();
    expect(screen.getByText('Passing Grade 2027')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Tutup info tryout' }));
    expect(screen.getAllByText(/Detail Simulasi :/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Tanggal Tersedia:/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Passing Grade:/i).length).toBeGreaterThan(0);
    const detailBtns = screen.getAllByRole('button', { name: /Lihat Detail & Mulai Ujian/i });
    expect(detailBtns.length).toBeGreaterThan(0);
    fireEvent.click(detailBtns[0]);
    expect(screen.getByTestId('exam-detail-prepare-view')).toBeTruthy();
    expect(screen.getByText('Perhatian Penting')).toBeTruthy();
    fireEvent.click(screen.getByTestId('exam-detail-back-btn'));

    // 3. Buka Menu Akun: informasi akun, tanpa fitur unduh soal PDF, riwayat belajar, hubungi admin, keluar
    fireEvent.click(topNavAfter.querySelectorAll('button')[3]);
    expect(screen.getByTestId('member-account-view')).toBeTruthy();
    expect(screen.queryByTestId('download-practice-pdf-btn')).toBeNull();
    expect(screen.getByTestId('member-learning-history')).toBeTruthy();
    expect(screen.getByTestId('account-contact-admin-btn')).toBeTruthy();
    expect(screen.getByTestId('account-logout-btn')).toBeTruthy();
  }, 15000);

  it('menampilkan popup khusus hanya paket yang dipilih saat tombol DAPATKAN ditekan, pesan WA format baru, notice "Mohon tunggu konfirmasi admin ya." dengan auto-close Step 2, dan persetujuan Admin', async () => {
    render(<App />);
    // Pastikan 6 paket bersih tampil di halaman publik
    expect(screen.getAllByText('Lengkap Guru').length).toBeGreaterThan(0);
    expect(screen.getAllByText('PPPK Teknis & Operasional').length).toBeGreaterThan(0);

    // Klik Pilih & Aktifkan Paket pada kartu PKG-04 -> membuka popup yang HANYA berisi PPPK Teknis & Operasional
    const pkg04Card = document.getElementById('pkg-card-pkg-04')!;
    const pkg04BuyBtn = pkg04Card.querySelector('.pkg6-btn-overlay-primary') as HTMLButtonElement;
    fireEvent.click(pkg04BuyBtn);
    expect(screen.queryByText(/LANGKAH 1/i)).toBeNull();
    const pkgTabs = document.querySelectorAll('.qris-pkg-tab');
    expect(pkgTabs.length).toBe(1);
    expect(pkgTabs[0].textContent).toContain('PPPK Teknis & Operasional');

    // Footer duplikat bawah sudah dihapus; Step 1 tetap bersih dengan tombol Google
    expect(screen.queryByTestId('qris-confirm-admin-wa-link')).toBeNull();
    expect(screen.queryByRole('button', { name: /^Masuk dengan Google$/ })).toBeNull();

    // Step 1: Tombol login Google tampil di popup order paket + form konfirmasi nama/email sesuai paket
    expect(screen.getByTestId('qris-google-login-btn')).toBeTruthy();

    // Isi Nama Lengkap, Email, dan Nomor WhatsApp lalu wajib centang konfirmasi identitas sesuai paket
    const nameInput = screen.getByLabelText('Nama Lengkap Peserta') as HTMLInputElement;
    const emailInput = screen.getByLabelText('Email Aktif Pemesan') as HTMLInputElement;
    const waInput = screen.getByLabelText('Nomor WhatsApp Peserta') as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: 'Andi Pratama' } });
    fireEvent.change(emailInput, { target: { value: 'andi.pratama@peserta.id' } });
    fireEvent.change(waInput, { target: { value: '081299887766' } });

    // Tanpa centang konfirmasi identitas, sistem menolak lanjut ke pembayaran
    fireEvent.click(screen.getByRole('button', { name: /^Pembayaran/ }));
    expect(screen.queryByTestId('qris-image-card')).toBeNull();

    // Centang konfirmasi nama & email sesuai paket yang diorder lalu lanjut ke Step 2
    fireEvent.click(screen.getByTestId('qris-identity-confirm-checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /^Pembayaran/ }));
    const step2Flow = screen.getByTestId('qris-step2-instructions');
    expect(step2Flow).toBeTruthy();
    expect(step2Flow.textContent).not.toContain('Cara Pembayaran QRIS & Konfirmasi Admin');
    expect(step2Flow.textContent).not.toContain('8 Angka Kode Masuk');
    expect(document.body.textContent).not.toContain('Cara Pembayaran QRIS & Konfirmasi Admin');
    expect(document.body.textContent).not.toContain('menerima 8 Angka Kode Masuk');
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
      'Halo Admin, saya sudah melakukan pembayaran. Produk: PPPK Teknis & Operasional Nama: Andi Pratama Email Login: andi.pratama@peserta.id No. WhatsApp: 081299887766 Berikut saya lampirkan bukti pembayaran:'
    );
    expect(decodedUrl).toContain('Terima kasih.');

    // Ketika tombol Konfirmasi ditekan, muncul modern callout popup dialog "Mohon tunggu konfirmasi admin ya." dan popup Langkah 2 tertutup otomatis
    fireEvent.click(waLink);
    expect(screen.queryByTestId('qris-image-card')).toBeNull();
    const notice = screen.getByTestId('confirm-admin-notice');
    expect(notice).toBeTruthy();
    expect(notice.getAttribute('role')).toBe('dialog');
    expect(notice.textContent).toContain('Mohon tunggu konfirmasi admin ya.');
    expect(notice.textContent).toContain('PPPK Teknis & Operasional');
    expect(notice.textContent).toContain('Andi Pratama');
    expect(notice.textContent).toContain('andi.pratama@peserta.id');

    // Tutup callout popup dengan tombol "Mengerti"
    fireEvent.click(screen.getByTestId('confirm-admin-notice-ok'));
    expect(screen.queryByTestId('confirm-admin-notice')).toBeNull();

    // Klik tombol Masuk di topbar untuk memastikan modal Google-only login tetap berfungsi normal
    fireEvent.click(screen.getByRole('button', { name: /^Masuk/ }));
    expect(screen.getByTestId('google-oauth-login-btn')).toBeTruthy();

    // Simulasikan sesi Admin sandbox (dev-only fixture) untuk menguji persetujuan order
    cleanup();
    expect(authenticateLocalUser('admin.demo@siapasn.local', 'DEV-ADMIN-2027')).toBeTruthy();
    render(<App />);

    // Tunggu lazy component Admin selesai dimuat: tombol & kolom Kode sudah dihapus, persetujuan langsung untuk Gmail
    const approveBtns = await screen.findAllByRole(
      'button',
      { name: /Setujui/ },
      { timeout: 5000 }
    );
    expect(approveBtns.length).toBeGreaterThan(0);
    expect(screen.queryByRole('button', { name: /^Kode$/i })).toBeNull();
    expect(screen.queryByTestId('user-login-code')).toBeNull();

    // Klik Setujui pada order teratas -> banner Akses Gmail Disetujui + tombol WA otomatis ke Customer muncul
    fireEvent.click(approveBtns[0]);
    expect(screen.getByTestId('approved-access-badge').textContent).toContain('Login via Google');

    const customerWaBtn = screen.getByTestId('send-wa-customer-btn') as HTMLAnchorElement;
    expect(customerWaBtn).toBeTruthy();
    const decodedCustomerWa = decodeURIComponent(customerWaBtn.href);
    expect(decodedCustomerWa).toContain('andi.pratama@peserta.id');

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

    // Verifikasi 6 kartu paket modern bersih dengan tombol desktop overlay & mobile direct touch
    expect(screen.queryByText(/KUOTA #1 · WAJIB CAT · ~410\.000\+ LOWONGAN/)).toBeNull();
    expect(screen.queryByText('Formasi Terkait')).toBeNull();
    expect(screen.queryByText(/145 soal · 130 menit · SJT Guru 1–5/i)).toBeNull();
    expect(document.querySelectorAll('.pkg6-card').length).toBe(6);
    const overlayBuyBtns = document.querySelectorAll('.pkg6-btn-overlay-primary');
    expect(overlayBuyBtns.length).toBe(6);
    overlayBuyBtns.forEach(btn => {
      expect(btn.textContent?.trim()).toBe('Beli Paket');
    });
    const mobileBuyBtns = document.querySelectorAll('.pkg6-btn-buy-mobile');
    expect(mobileBuyBtns.length).toBe(6);
    mobileBuyBtns.forEach(btn => {
      expect(btn.textContent?.trim()).toBe('Beli Paket Ini');
    });

    const testiCard = screen.getByTestId('active-testimonial-card');
    expect(testiCard).toBeTruthy();
    expect(testiCard.classList.contains('speech-bubble-card')).toBe(true);
    expect(testiCard.classList.contains('callout-testimonial-card')).toBe(true);
    expect(testiCard.querySelector('.callout-speech-bubble')).toBeTruthy();
    expect(testiCard.querySelector('.callout-counter-badge')).toBeNull();
    expect(testiCard.querySelector('.callout-verified-badge')?.textContent).toContain(
      'ULASAN PESERTA TERVERIFIKASI'
    );
    expect(testiCard.querySelector('.ugc-testimonial-text')?.textContent).toContain(
      'Awalnya bingung soal SJT pedagogik'
    );
    expect(testiCard.querySelector('.ugc-author-icon')).toBeTruthy();
    expect(testiCard.querySelector('.ugc-author-person')?.textContent).toBe('Rina Marlina, S.Pd.');
    expect(testiCard.querySelector('.ugc-author-profession')?.textContent).toContain('PPPK Guru SD');
    expect(screen.getByTestId('dual-testimonial-grid')).toBeTruthy();
    const secondaryCard = screen.getByTestId('active-testimonial-card-secondary');
    expect(secondaryCard).toBeTruthy();
    expect(secondaryCard.classList.contains('is-side-right')).toBe(true);
    expect(secondaryCard.querySelector('.ugc-testimonial-text')?.textContent).not.toBe(
      testiCard.querySelector('.ugc-testimonial-text')?.textContent
    );

    // Verifikasi popup login bersih, modern, profesional dengan tombol Google-only
    fireEvent.click(screen.getByRole('button', { name: /^Masuk/ }));
    expect(document.querySelector('.clean-secure-login-modal')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Masuk' })).toBeTruthy();
    expect(screen.getByTestId('google-oauth-login-btn')).toBeTruthy();
    expect(document.querySelector('#login-code-input')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Tutup login' }));

    const faqSection = screen.getByTestId('home-faq-section');
    expect(faqSection).toBeTruthy();
    expect(faqSection.querySelectorAll('.home-faq-card').length).toBe(6);
    expect(faqSection.textContent).toContain('Pertanyaan Umum');
    expect(faqSection.textContent).toContain('Apakah harus membayar bulanan?');
    expect(faqSection.textContent).toContain('sesuai CAT BKN terbaru');
    expect(faqSection.textContent).toContain('dipakai di HP dan laptop');
    expect(faqSection.textContent).not.toContain('Kode Masuk 8 Angka');

    const footer = screen.getByTestId('single-line-footer');
    expect(footer).toBeTruthy();
    expect(footer.classList.contains('navy-framed-footer')).toBe(true);
    expect(footer.textContent).toContain('Cetak');
    expect(footer.textContent).toContain('ASN');
    expect(footer.textContent).toContain('Terba');
    expect(footer.querySelector('.abw-variant-footer')).toBeTruthy();

    // Masuk ke Uji Coba, pilih jalur tes, dan pastikan kolom promo + testimoni balon kata tampil bersama
    fireEvent.click(screen.getAllByRole('button', { name: /Uji Coba/ })[0]);
    fireEvent.click(screen.getByTestId('trial-track-btn-CPNS_UMUM'));
    const demoPromoCol = screen.getByTestId('demo-promo-testimonial-col');
    expect(demoPromoCol).toBeTruthy();
    expect(screen.getByTestId('demo-promo-card')).toBeTruthy();
    expect(screen.getByTestId('demo-testimonial-section')).toBeTruthy();
    expect(screen.getByTestId('demo-active-testimonial-card')).toBeTruthy();
    expect(
      screen.getByTestId('demo-testimonial-section').querySelector('[data-testid="dual-testimonial-grid"]')
    ).toBeNull();
  });

  it('menerapkan mode Fail-Closed pada production build: memblokir fallback demo/bypass admin sementara 10 soal diagnostik publik tetap berjalan normal', async () => {
    const { setProdModeForTesting } = await import('../src/api');
    setProdModeForTesting(true);
    try {
      render(<App />);

      // Fitur publik 10 soal diagnostik gratis tetap berjalan normal tanpa login di mode produksi
      fireEvent.click(screen.getAllByRole('button', { name: /Uji Coba/ })[0]);
      expect(screen.getByTestId('trial-track-selector')).toBeTruthy();
      fireEvent.click(screen.getByTestId('trial-track-btn-CPNS_UMUM'));
      expect(screen.getByText(/SOAL NO\. 1/)).toBeTruthy();

      // Buka modal login di mode produksi ketika env Supabase belum dikonfigurasi
      fireEvent.click(screen.getByRole('button', { name: /^Masuk/ }));
      expect(screen.getByTestId('prod-maintenance-status')).toBeTruthy();

      // Pastikan akun uji 1-klik dan tombol bypass "Buka Panel Admin" benar-benar hilang di mode produksi
      expect(screen.queryByText(/PPPK Guru \(84920173\)/)).toBeNull();
      expect(screen.queryByText(/Admin Utama \(ADMIN-2027\)/)).toBeNull();
      expect(screen.queryByRole('button', { name: 'Buka Panel Admin' })).toBeNull();

      // Tombol Google terkunci (fail-closed)
      const googleBtn = screen.getByTestId(
        'google-oauth-login-btn'
      ) as HTMLButtonElement;
      expect(googleBtn.disabled).toBe(true);
    } finally {
      setProdModeForTesting(null);
    }
  });

  it('memisahkan Dashboard Admin (semua fitur kelola) dan Dashboard Pengguna (hanya produk terverifikasi admin) dengan alur order realtime', async () => {
    render(<App />);

    // 1. Pengunjung order PPPK Teknis & Operasional (PKG-04)
    fireEvent.click(document.getElementById('pkg-card-pkg-04')!.querySelector('.pkg6-btn-overlay-primary') as HTMLButtonElement);
    fireEvent.change(screen.getByLabelText('Nama Lengkap Peserta'), {
      target: { value: 'Dewi Sartika' }
    });
    fireEvent.change(screen.getByLabelText('Email Aktif Pemesan'), {
      target: { value: 'dewi.sartika@peserta.id' }
    });
    fireEvent.change(screen.getByLabelText('Nomor WhatsApp Peserta'), {
      target: { value: '081344556677' }
    });
    fireEvent.click(screen.getByTestId('qris-identity-confirm-checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /^Pembayaran/ }));
    fireEvent.click(screen.getByTestId('whatsapp-confirm-link'));

    // 2. Sesi Admin (dev-only fixture) -> wajib langsung masuk panel Admin (tanpa menu Latihan/Tryout peserta)
    cleanup();
    expect(authenticateLocalUser('admin.demo@siapasn.local', 'DEV-ADMIN-2027')).toBeTruthy();
    render(<App />);

    expect(await screen.findByTestId('admin-contextual-subnav')).toBeTruthy();
    expect(screen.queryByText(/Dashboard Pengelola/i)).toBeNull();
    expect(screen.queryByRole('button', { name: /^Tryout$/ })).toBeNull();
    expect(screen.queryByRole('button', { name: /^Latihan$/ })).toBeNull();

    // Order realtime Dewi Sartika langsung muncul dan disetujui Admin tanpa tombol Kode
    expect(screen.getAllByText('Dewi Sartika').length).toBeGreaterThan(0);
    const approveBtns = await screen.findAllByRole('button', { name: /Setujui/ });
    fireEvent.click(approveBtns[0]);
    expect(screen.getByTestId('approved-access-badge').textContent).toContain('Login via Google');
    const approvedOrder = getOrders().find(
      o => o.buyerEmail.toLowerCase() === 'dewi.sartika@peserta.id' && o.status === 'approved'
    );
    expect(approvedOrder?.loginCode).toMatch(/^\d{8}$/);

    // 3. Keluar dari Dashboard Admin lalu simulasikan sesi Peserta terverifikasi (dev-only fixture)
    const logoutBtn = screen.getAllByRole('button', { name: /Keluar/i })[0];
    fireEvent.click(logoutBtn);

    cleanup();
    expect(
      authenticateLocalUser('dewi.sartika@peserta.id', approvedOrder?.loginCode || '')
    ).toBeTruthy();
    render(<App />);

    // 4. Modul Aktif HANYA menampilkan modul dari produk terverifikasi (PPPK Teknis & Operasional)
    expect(await screen.findByText(/Produk Terverifikasi Admin/i)).toBeTruthy();
    const modulesCard = document.querySelector('.mhd-modules-card');
    expect(modulesCard?.textContent).toContain('Tryout CAT BKN PPPK Teknis & Fungsional');
    expect(modulesCard?.textContent).not.toContain('Lengkap Guru');
    expect(modulesCard?.textContent).not.toContain('Lengkap Nakes');
    expect(screen.queryByText(/Dashboard Pengelola/i)).toBeNull();
    expect(screen.queryByRole('button', { name: /Dashboard Admin/i })).toBeNull();
    // Katalog minimalis di atas footer menampilkan paket lain untuk dibeli member
    const catalog = screen.getByTestId('member-package-catalog');
    expect(catalog.textContent).toContain('Lengkap Guru');
    expect(catalog.textContent).toContain('Lengkap Nakes');
  });
});





