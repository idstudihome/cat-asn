// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  CATALOG_UPDATED_EVENT_NAME,
  DEFAULT_SALES_PACKAGES_2027,
  getPromoConfig,
  getSalesPackages,
  saveSalesPackages,
  authenticateLocalUser
} from '../src/engine/localCatStorage';
import App from '../src/App';

describe('Admin-to-Public Sync & Redesigned Admin Dashboard', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('persists package deletion (< 6 items), custom ordering, cardSummary, promoPrice, and QRIS image without resetting to defaults', () => {
    const events: string[] = [];
    const listener = (e: Event) => {
      const detail = (e as CustomEvent<{ scope?: string }>).detail;
      events.push(detail?.scope || 'unknown');
    };
    window.addEventListener(CATALOG_UPDATED_EVENT_NAME, listener);

    const customQris = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    const reorderedSubset = [
      {
        ...DEFAULT_SALES_PACKAGES_2027[1],
        title: 'Lengkap Guru Edisi Baru',
        subtitle: 'Deskripsi baru Guru langsung tayang di publik.',
        cardSummary: 'Deskripsi baru Guru langsung tayang di publik.',
        discountPrice: 77000,
        qrisImageUrl: customQris
      },
      {
        ...DEFAULT_SALES_PACKAGES_2027[0],
        discountPrice: 55000
      }
    ];

    saveSalesPackages(reorderedSubset);

    // Reload from localStorage (simulates fresh public tab/reload)
    const loaded = getSalesPackages();
    expect(loaded).toHaveLength(2);
    expect(loaded[0].id).toBe(DEFAULT_SALES_PACKAGES_2027[1].id);
    expect(loaded[0].title).toBe('Lengkap Guru Edisi Baru');
    expect(loaded[0].cardSummary).toBe('Deskripsi baru Guru langsung tayang di publik.');
    expect(loaded[0].discountPrice).toBe(77000);
    expect(loaded[0].promoPrice).toBe(77000);
    expect(loaded[0].qrisImageUrl).toBe(customQris);
    expect(getPromoConfig().discountPrice).toBe(77000);
    expect(events).toContain('salesPackages');

    // Verify resetting QRIS to empty string persists cleanly
    saveSalesPackages(loaded.map((p, idx) => (idx === 0 ? { ...p, qrisImageUrl: '' } : p)));
    expect(getSalesPackages()[0].qrisImageUrl).toBe('');

    window.removeEventListener(CATALOG_UPDATED_EVENT_NAME, listener);
  });

  it('removes Dashboard Pengelola header and renders minimalist Hasil Ujian Per Member & modern Modul Latihan & Tryout cards', async () => {
    expect(authenticateLocalUser('admin.demo@siapasn.local', 'DEV-ADMIN-2027')).toBeTruthy();
    render(<App />);

    expect(await screen.findByTestId('admin-contextual-subnav')).toBeTruthy();
    expect(screen.queryByText(/Dashboard Pengelola/i)).toBeNull();
    expect(screen.queryByText(/Panel Admin \/ Order & Akun/i)).toBeNull();

    // Open Hasil Ujian
    fireEvent.click(screen.getAllByRole('button', { name: /Hasil Ujian/i })[0]);
    expect(await screen.findByTestId('admin-member-reports-section')).toBeTruthy();
    expect(screen.getByText('Hasil Ujian Per Member')).toBeTruthy();

    // Open Modul Latihan & Tryout
    const modNav = await screen.findAllByRole('tab', { name: /Paket Ujian|Modul Ujian/i });
    fireEvent.click(modNav[0]);
    expect(await screen.findByTestId('admin-modules-section')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Modul Baru/i })).toBeTruthy();
    expect(screen.getByRole('tab', { name: /^Tryout/i })).toBeTruthy();
    expect(screen.getByRole('tab', { name: /^Latihan/i })).toBeTruthy();

    // Quick publish/draft toggle on first card
    const toggleBtn = document.querySelector('.adm-mod-status-toggle') as HTMLButtonElement | null;
    expect(toggleBtn).toBeTruthy();
    if (toggleBtn) {
      const before = toggleBtn.textContent?.trim();
      fireEvent.click(toggleBtn);
      expect(toggleBtn.textContent?.trim()).not.toBe(before);
    }
  });
});
