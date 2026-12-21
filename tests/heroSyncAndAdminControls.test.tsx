// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import MemberHomeDashboard from '../src/components/MemberHomeDashboard';
import HeroTestimonialCarousel from '../src/components/HeroTestimonialCarousel';
import Admin from '../src/Admin';
import {
  getCustomAdminQuestions,
  getHeroSlides,
  getSalesPackages
} from '../src/engine/localCatStorage';
import { SIX_SALES_PACKAGES_2027 } from '../src/engine/packageCatalog';

describe('Member Hero Fix, Live Hero Sync, Single-Package Save & Exact Track Saving', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('merender strip folder sub-bidang di luar banner hero member agar tidak ada tombol di belakang latar', () => {
    render(
      <MemberHomeDashboard
        participantName="Rina Marlina"
        activeSalesPkg={SIX_SALES_PACKAGES_2027[0]}
        verifiedSalesPackages={[SIX_SALES_PACKAGES_2027[0]]}
        scopedModules={[]}
        history={[]}
        onGoLatihan={vi.fn()}
        onGoTryout={vi.fn()}
        onStartModule={vi.fn()}
        onOpenHistory={vi.fn()}
        onOrderPackage={vi.fn()}
      />
    );

    const heroSection = screen.getByLabelText('Ringkasan paket dan akses cepat');
    const folderStrip = screen.getByTestId('mhd-folder-strip');
    expect(heroSection.contains(folderStrip)).toBe(false);
    expect(folderStrip.textContent).toContain('SKD Paket A');
  });

  it('menampilkan tepat 6 paket publik dan menyimpan satu produk secara mandiri tanpa mengubah produk lain', () => {
    const onSalesUpdated = vi.fn();
    render(
      <Admin
        hasServerSession={false}
        onError={vi.fn()}
        onSalesPackagesUpdated={onSalesUpdated}
      />
    );

    // Pastikan bottom nav mobile-first tersedia dengan penanda warna kategori
    const bnav = screen.getByTestId('admin-mobile-bottom-nav');
    expect(bnav.querySelectorAll('button').length).toBe(5);
    expect(bnav.querySelector('[data-admin-cat="sales"]')).toBeTruthy();

    fireEvent.click(screen.getByRole('tab', { name: /Edit Paket & QRIS Per Paket/i }));

    // Tepat 6 produk kanonikal sesuai etalase publik
    SIX_SALES_PACKAGES_2027.forEach(pkg => {
      expect(screen.getByTestId(`admin-sales-pkg-card-${pkg.id}`)).toBeTruthy();
    });

    // Buka hanya paket pertama, ubah judulnya, dan klik "Simpan Paket Ini"
    fireEvent.click(screen.getByTestId('admin-toggle-pkg-pkg-01'));
    const titleInput = screen.getByLabelText('Judul Paket 1') as HTMLInputElement;
    fireEvent.change(titleInput, { target: { value: 'SKD CPNS 2027 Edisi Khusus' } });
    fireEvent.click(screen.getByTestId('admin-save-pkg-pkg-01'));

    expect(onSalesUpdated).toHaveBeenCalled();
    const saved = getSalesPackages();
    expect(saved.length).toBe(6);
    expect(saved[0].title).toBe('SKD CPNS 2027 Edisi Khusus');
    expect(saved[1].title).toBe(SIX_SALES_PACKAGES_2027[1].title);
  });

  it('menyinkronkan perubahan slide Hero dari Admin langsung ke HeroTestimonialCarousel', () => {
    const onHeroUpdated = vi.fn();
    render(
      <Admin
        hasServerSession={false}
        onError={vi.fn()}
        onHeroSlidesUpdated={onHeroUpdated}
      />
    );

    fireEvent.click(screen.getByRole('tab', { name: /Edit Hero Banner & Publik/i }));
    expect(screen.getByTestId('admin-hero-slides-section')).toBeTruthy();
    expect(screen.getByTestId('admin-hero-slide-card-1')).toBeTruthy();
    expect(screen.getByTestId('admin-hero-slide-card-5')).toBeTruthy();

    const nameInput = screen.getByTestId('admin-hero-name-1') as HTMLInputElement;
    const quoteInput = screen.getByTestId('admin-hero-quote-1') as HTMLTextAreaElement;
    fireEvent.change(nameInput, { target: { value: 'Dewi Anggraini' } });
    fireEvent.change(quoteInput, {
      target: { value: 'Latihan rutin CAT Siap ASN bikin saya tembus peringkat 1 PPPK Guru.' }
    });
    fireEvent.click(screen.getByTestId('admin-save-hero-slide-1'));

    expect(onHeroUpdated).toHaveBeenCalled();
    const updatedSlides = getHeroSlides();
    expect(updatedSlides[0].signatureName).toBe('Dewi Anggraini');

    cleanup();
    render(
      <HeroTestimonialCarousel
        slides={updatedSlides}
        onSelectPackage={vi.fn()}
        autoRotateMs={0}
      />
    );
    expect(screen.getByTestId('hero-active-signature').textContent).toContain('Dewi Anggraini');
    expect(screen.getByTestId('hero-slide-1').textContent).toContain(
      'Latihan rutin CAT Siap ASN bikin saya tembus peringkat 1 PPPK Guru.'
    );
  });

  it('menyimpan soal baru ke bidang dan paket produk tujuan secara tepat', async () => {
    const onError = vi.fn();
    render(<Admin hasServerSession={false} onError={onError} />);

    fireEvent.click(screen.getByRole('tab', { name: /Bank soal/i }));
    fireEvent.click(screen.getByTestId('admin-add-single-question-btn'));

    // Pilih Paket PKG-03 (Lengkap Nakes) -> otomatis mengunci track PPPK_NAKES
    fireEvent.change(screen.getByTestId('admin-edit-package-code'), {
      target: { value: 'PKG-03' }
    });
    fireEvent.change(screen.getByTestId('admin-edit-code'), {
      target: { value: 'NAKES-TEST-901' }
    });
    fireEvent.change(screen.getByTestId('admin-edit-topic'), {
      target: { value: 'Keselamatan Pasien Triase IGD' }
    });
    fireEvent.change(screen.getByTestId('admin-edit-stem'), {
      target: { value: 'Pada kondisi triase gawat darurat, prioritas pasien merah diberikan kepada kasus apa?' }
    });
    fireEvent.change(screen.getByTestId('admin-edit-opt-A'), {
      target: { value: 'Pasien dengan ancaman jalan napas dan syok berat segera' }
    });
    fireEvent.change(screen.getByTestId('admin-edit-opt-B'), {
      target: { value: 'Pasien dengan luka lecet ringan di jari tangan kiri' }
    });
    fireEvent.change(screen.getByTestId('admin-edit-opt-C'), {
      target: { value: 'Pasien yang datang untuk kontrol rutin obat bulanan' }
    });
    fireEvent.change(screen.getByTestId('admin-edit-opt-D'), {
      target: { value: 'Pasien dengan nyeri kepala ringan selama dua hari' }
    });
    fireEvent.change(screen.getByTestId('admin-edit-opt-E'), {
      target: { value: 'Pasien tanpa tanda vital abnormal yang stabil penuh' }
    });
    fireEvent.change(screen.getByTestId('admin-edit-explanation'), {
      target: { value: 'Label merah pada triase IGD menandakan kondisi mengancam jiwa yang membutuhkan tindakan segera.' }
    });

    const saveBtn = screen.getByTestId('admin-edit-save-btn') as HTMLButtonElement;
    await waitFor(() => expect(saveBtn.disabled).toBe(false));
    fireEvent.submit(saveBtn.closest('form') as HTMLFormElement);

    await waitFor(() => {
      expect(screen.queryByTestId('admin-single-question-modal')).toBeNull();
    });
    expect(onError.mock.calls.filter(c => c[0])).toEqual([]);
    const saved = getCustomAdminQuestions().find(q => q.code === 'NAKES-TEST-901');
    expect(saved).toBeTruthy();
    expect(saved?.testTrack).toBe('PPPK_NAKES');
    expect(saved?.examTrack).toBe('PPPK');
    expect(saved?.packageCode).toBe('PKG-03');
    expect(saved?.packageCodes).toContain('PKG-03');
    expect(document.body.textContent).toContain('NAKES-TEST-901');
  });
});
