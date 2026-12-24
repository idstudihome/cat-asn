// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import {
  DEFAULT_SALES_PACKAGES_2027,
  formatRupiahDot,
  isPackagePromoActive,
  parseRupiahInput
} from '../src/engine/localCatStorage';
import { AdminCurrencyInput } from '../src/components/admin/AdminCurrencyInput';
import { PackageShowcase } from '../src/components/PackageShowcase';
import type { SalesPackage2027 } from '../src/types';

describe('formatRupiahDot, parseRupiahInput & isPackagePromoActive', () => {
  it('memformat angka dengan titik setelah Rp secara akurat', () => {
    expect(formatRupiahDot(0)).toBe('Rp.0');
    expect(formatRupiahDot(49000)).toBe('Rp.49.000');
    expect(formatRupiahDot(129000)).toBe('Rp.129.000');
    expect(formatRupiahDot(1500000)).toBe('Rp.1.500.000');
    expect(formatRupiahDot(Number.NaN)).toBe('Rp.0');
  });

  it('mengekstrak angka bersih dari input/paste ramah manusia', () => {
    expect(parseRupiahInput('49000')).toBe(49000);
    expect(parseRupiahInput('49.000')).toBe(49000);
    expect(parseRupiahInput('Rp. 129.000')).toBe(129000);
    expect(parseRupiahInput('Rp129,000')).toBe(129000);
    expect(parseRupiahInput('abc')).toBe(0);
    expect(parseRupiahInput('')).toBe(0);
  });

  it('menilai status promo aktif secara ketat dan backward-compatible', () => {
    const legacyPromo: SalesPackage2027 = {
      ...DEFAULT_SALES_PACKAGES_2027[0],
      originalPrice: 129000,
      discountPrice: 59000,
      promoEnabled: undefined
    };
    const legacyNoPromo: SalesPackage2027 = {
      ...DEFAULT_SALES_PACKAGES_2027[1],
      originalPrice: 129000,
      discountPrice: 129000,
      promoEnabled: undefined
    };
    const explicitOff: SalesPackage2027 = {
      ...DEFAULT_SALES_PACKAGES_2027[0],
      originalPrice: 129000,
      discountPrice: 49000,
      promoEnabled: false
    };
    const explicitOnInvalid: SalesPackage2027 = {
      ...DEFAULT_SALES_PACKAGES_2027[0],
      originalPrice: 129000,
      discountPrice: 129000,
      promoEnabled: true
    };
    expect(isPackagePromoActive(legacyPromo)).toBe(true);
    expect(isPackagePromoActive(legacyNoPromo)).toBe(false);
    expect(isPackagePromoActive(explicitOff)).toBe(false);
    expect(isPackagePromoActive(explicitOnInvalid)).toBe(false);
  });
});

describe('AdminCurrencyInput', () => {
  it('memformat ribuan otomatis saat mengetik dan paste teks bertanda Rp.', () => {
    const Harness: React.FC = () => {
      const [val, setVal] = React.useState(0);
      return (
        <div>
          <AdminCurrencyInput
            value={val}
            onChange={setVal}
            ariaLabel="Harga Uji"
            testId="currency-test-input"
          />
          <span data-testid="currency-raw-value">{val}</span>
        </div>
      );
    };

    render(<Harness />);
    const input = screen.getByTestId('currency-test-input') as HTMLInputElement;
    expect(input.value).toBe('');

    fireEvent.change(input, { target: { value: '49000', selectionStart: 5 } });
    expect(input.value).toBe('49.000');
    expect(screen.getByTestId('currency-raw-value').textContent).toBe('49000');

    fireEvent.paste(input, {
      clipboardData: {
        getData: () => 'Rp. 129.000'
      }
    });
    expect(input.value).toBe('129.000');
    expect(screen.getByTestId('currency-raw-value').textContent).toBe('129000');
  });

  it('menampilkan status terkunci dan hint khusus saat disabled', () => {
    render(
      <AdminCurrencyInput
        value={129000}
        disabled
        onChange={vi.fn()}
        ariaLabel="Harga Promo Nonaktif"
        testId="currency-disabled-input"
        hint="Promo nonaktif — publik menampilkan Harga Normal"
      />
    );
    const input = screen.getByTestId('currency-disabled-input') as HTMLInputElement;
    expect(input.disabled).toBe(true);
    expect(screen.getByText('Promo nonaktif — publik menampilkan Harga Normal')).toBeTruthy();
  });
});

describe('PackageShowcase desktop 3D card & strict promo logic', () => {
  it('menampilkan harga coret + Hemat + timer Promo Berakhir hanya saat promo aktif, dan menyembunyikannya saat promo nonaktif', () => {
    const promoPkg: SalesPackage2027 = {
      ...DEFAULT_SALES_PACKAGES_2027[0],
      id: 'uji-promo-on',
      originalPrice: 120000,
      discountPrice: 60000,
      promoEnabled: true
    };
    const normalPkg: SalesPackage2027 = {
      ...DEFAULT_SALES_PACKAGES_2027[1],
      id: 'uji-promo-off',
      originalPrice: 150000,
      discountPrice: 49000,
      promoEnabled: false
    };

    const onBuy = vi.fn();
    render(
      <PackageShowcase
        packages={[promoPkg, normalPkg]}
        onBuyPackage={onBuy}
      />
    );

    const promoPriceBox = screen.getByTestId('pkg-desktop-price-uji-promo-on');
    expect(promoPriceBox.getAttribute('data-promo-active')).toBe('true');
    expect(promoPriceBox.textContent).toContain('Rp.120.000');
    expect(promoPriceBox.textContent).toContain('Rp.60.000');
    expect(promoPriceBox.textContent).toContain('Hemat 50%');

    const promoTimerBox = screen.getByTestId('pkg-desktop-timer-uji-promo-on');
    expect(promoTimerBox.textContent).toContain('Promo Berakhir');

    const normalPriceBox = screen.getByTestId('pkg-desktop-price-uji-promo-off');
    expect(normalPriceBox.getAttribute('data-promo-active')).toBe('false');
    expect(normalPriceBox.textContent).toContain('Rp.150.000');
    expect(normalPriceBox.textContent).not.toContain('Hemat');
    expect(normalPriceBox.querySelector('del')).toBeNull();

    const normalTimerBox = screen.getByTestId('pkg-desktop-timer-uji-promo-off');
    expect(normalTimerBox.textContent).toBe('Akses Permanen');
    expect(normalTimerBox.textContent).not.toContain('Harga Resmi');

    // Exact 5 checkmark highlights + single-row Beli Paket & Detail buttons + classic icon + conic border beam
    const realCard = document.getElementById('pkg-card-uji-promo-on')!;
    expect(realCard.querySelectorAll('.pkg6-desktop-highlights li').length).toBe(5);
    expect(realCard.querySelector('.pkg6-desktop-icon-badge')).toBeTruthy();
    expect(realCard.querySelector('.pkg6-conic-beam')).toBeTruthy();
    expect(realCard.querySelector('.pkg6-3d-icon-scene')).toBeNull();
    expect(realCard.querySelector('.pkg6-btn-overlay-primary')?.textContent?.trim()).toBe('Beli Paket');
    expect(realCard.querySelector('.pkg6-btn-overlay-secondary')?.textContent?.trim()).toBe('Detail');
  });
});
