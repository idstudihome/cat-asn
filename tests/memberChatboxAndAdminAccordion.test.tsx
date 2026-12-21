// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import MemberTestimonialChatbox from '../src/components/MemberTestimonialChatbox';
import Admin from '../src/Admin';
import { getTestimonials } from '../src/engine/localCatStorage';

describe('Member Testimonial Chatbox & Admin Accordion Workspace', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('memvalidasi, mengirim, dan menyimpan testimoni member dari kolom chatbox akun', () => {
    const onSubmitted = vi.fn();
    render(
      <MemberTestimonialChatbox
        displayName="Budi Santoso"
        packageTitle="Lengkap Guru"
        defaultRole="PPPK Guru Matematika"
        onTestimonialSubmitted={onSubmitted}
      />
    );

    const chatbox = screen.getByTestId('member-testimonial-chatbox');
    expect(chatbox).toBeTruthy();

    const textarea = screen.getByLabelText('Tulis pesan testimoni Anda') as HTMLTextAreaElement;
    const sendBtn = screen.getByTestId('member-testi-send-btn') as HTMLButtonElement;

    // Tombol Kirim nonaktif saat teks kurang dari 10 karakter
    fireEvent.change(textarea, { target: { value: 'Bagus' } });
    expect(sendBtn.disabled).toBe(true);

    // Pilih 5 bintang, isi ulasan valid, lalu kirim
    fireEvent.click(screen.getByLabelText('Beri 5 bintang'));
    fireEvent.change(textarea, {
      target: {
        value: 'Soal pedagogik SJT sangat mirip dengan ujian CAT asli dan pembahasannya mudah dipahami.'
      }
    });
    expect(sendBtn.disabled).toBe(false);
    fireEvent.click(sendBtn);

    // Muncul bubble keluar & callback tersinkron ke penyimpanan testimoni
    const sentBubbles = screen.getAllByTestId('member-testi-sent-bubble');
    expect(sentBubbles.length).toBe(1);
    expect(sentBubbles[0].textContent).toContain('Soal pedagogik SJT sangat mirip');
    expect(onSubmitted).toHaveBeenCalledTimes(1);

    const saved = getTestimonials();
    expect(saved[0].name).toContain('Budi Santoso');
    expect(saved[0].text).toContain('Soal pedagogik SJT sangat mirip');
  });

  it('menampilkan navigasi sub-menu kontekstual admin serta membuka kartu Paket & Testimoni satu per satu', () => {
    render(<Admin hasServerSession={false} onError={vi.fn()} />);

    // Sub-menu kontekstual awal mengikuti grup Operasional
    const subnav = screen.getByTestId('admin-contextual-subnav');
    expect(subnav.textContent).toContain('Operasional');
    expect(subnav.textContent).toContain('Order & Akun');
    expect(subnav.textContent).toContain('Hasil Ujian');

    // Klik tab sidebar Paket & QRIS -> sub-menu berubah ke Etalase Publik
    fireEvent.click(screen.getByRole('tab', { name: /Edit Paket & QRIS Per Paket/i }));
    expect(screen.getByTestId('admin-contextual-subnav').textContent).toContain('Etalase Publik');

    // Semua kartu paket tertutup awalnya, klik kartu 1 -> hanya kartu 1 terbuka
    const togglePkg1 = screen.getByTestId('admin-toggle-pkg-pkg-01');
    const togglePkg2 = screen.getByTestId('admin-toggle-pkg-pkg-02');
    expect(togglePkg1.getAttribute('aria-expanded')).toBe('false');
    expect(togglePkg2.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(togglePkg1);
    expect(togglePkg1.getAttribute('aria-expanded')).toBe('true');
    expect(togglePkg2.getAttribute('aria-expanded')).toBe('false');

    // Klik kartu 2 -> kartu 1 otomatis tertutup, hanya kartu 2 terbuka
    fireEvent.click(togglePkg2);
    expect(togglePkg1.getAttribute('aria-expanded')).toBe('false');
    expect(togglePkg2.getAttribute('aria-expanded')).toBe('true');

    // Pindah ke Testimoni lewat sub-menu kontekstual
    const testiSubBtn = screen
      .getByTestId('admin-contextual-subnav')
      .querySelectorAll('button')[2];
    fireEvent.click(testiSubBtn);
    expect(screen.getByTestId('admin-testimonials-section')).toBeTruthy();

    // Kartu Testimoni pertama terbuka default, pindah ke kartu kedua menutup kartu pertama
    const toggleT0 = screen.getByTestId('admin-toggle-testi-0');
    const toggleT1 = screen.getByTestId('admin-toggle-testi-1');
    expect(toggleT0.getAttribute('aria-expanded')).toBe('true');
    expect(toggleT1.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(toggleT1);
    expect(toggleT0.getAttribute('aria-expanded')).toBe('false');
    expect(toggleT1.getAttribute('aria-expanded')).toBe('true');
  });
});
