// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import Admin from '../src/Admin';

describe('Admin Accordion Workspace & Etalase Testimoni', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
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
