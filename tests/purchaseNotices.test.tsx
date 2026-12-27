// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  DEFAULT_PURCHASE_NOTICES,
  MAX_PURCHASE_NOTICES,
  buildShuffledNoticeQueue,
  classifyNoticePackageGroup,
  getNextNoticeTiming,
  isLegacy35PurchaseNoticesSeed,
  maskBuyerName,
  sanitizePurchaseNotices
} from '../src/engine/purchaseNotices';
import {
  computePublicCatalogDigest,
  sanitizePublicCatalogPayload
} from '../src/engine/publicCatalogSync';
import { SIX_SALES_PACKAGES_2027 } from '../src/engine/packageCatalog';
import PurchaseNoticeToast from '../src/components/PurchaseNoticeToast';
import AdminPurchaseNoticesPanel from '../src/components/admin/AdminPurchaseNoticesPanel';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('purchaseNotices engine', () => {
  it('menyediakan tepat 65 pembeli default (35 awal + 30 acak baru: 5 per paket untuk seluruh 6 paket)', () => {
    expect(DEFAULT_PURCHASE_NOTICES).toHaveLength(65);
    expect(MAX_PURCHASE_NOTICES).toBeGreaterThanOrEqual(65);

    const byGroup = (group: string) =>
      DEFAULT_PURCHASE_NOTICES.filter(
        n => classifyNoticePackageGroup(n.packageName) === group
      );

    expect(byGroup('skd')).toHaveLength(25);
    expect(byGroup('guru')).toHaveLength(13);
    expect(byGroup('nakes')).toHaveLength(12);
    expect(byGroup('teknis')).toHaveLength(5);
    expect(byGroup('ukom')).toHaveLength(5);
    expect(byGroup('kedinasan')).toHaveLength(5);

    // Seluruh nama harus tersensor dan unik
    const names = DEFAULT_PURCHASE_NOTICES.map(n => n.buyerName);
    expect(new Set(names).size).toBe(65);
    for (const name of names) {
      expect(name).toContain('*');
    }

    // Bebas nama AI / generik yang umum
    const bannedPrefixes = [
      'budi',
      'siti',
      'andi',
      'rizky',
      'putri',
      'rina',
      'dewi',
      'dimas',
      'fajar',
      'sarah',
      'john',
      'alex',
      'michael',
      'aulia'
    ];
    for (const name of names) {
      const lower = name.toLowerCase();
      for (const banned of bannedPrefixes) {
        expect(lower.includes(banned)).toBe(false);
      }
    }
  });

  it('mendeteksi seed lama 35 item tanpa menimpa daftar kustom admin', () => {
    const legacy35 = DEFAULT_PURCHASE_NOTICES.slice(0, 35);
    expect(isLegacy35PurchaseNoticesSeed(legacy35)).toBe(true);

    const customized = legacy35.map((item, idx) =>
      idx === 0 ? { ...item, buyerName: 'Zulf*****' } : item
    );
    expect(isLegacy35PurchaseNoticesSeed(customized)).toBe(false);
    expect(isLegacy35PurchaseNoticesSeed(DEFAULT_PURCHASE_NOTICES)).toBe(false);
  });

  it('menjalankan maskBuyerName dengan tetap mempertahankan gelar depan', () => {
    expect(maskBuyerName('Moh. Ridwan')).toBe('Moh. Rid*****');
    expect(maskBuyerName('Suharmanto')).toBe('Suhar******');
    expect(maskBuyerName('Ns. Irfan')).toBe('Ns. Irf****');
    expect(maskBuyerName('Enda*****')).toBe('Enda*****');
    expect(maskBuyerName('   ')).toBe('');
  });

  it('menyaring payload invalid dan membatasi hingga 100 item', () => {
    const cleaned = sanitizePurchaseNotices([
      { id: 'a', buyerName: '  Moh. R***** \u0007 ', packageName: 'SKD CPNS 2027' },
      { id: 'bad', buyerName: '', packageName: 'SKD CPNS 2027' },
      { id: 'bad2', buyerName: 'Suhar*****', packageName: '' },
      null
    ]);
    expect(cleaned).toEqual([
      { id: 'a', buyerName: 'Moh. R*****', packageName: 'SKD CPNS 2027' }
    ]);
    expect(sanitizePurchaseNotices('not-array')).toBeUndefined();
  });

  it('mengacak antrean tanpa pengulangan dalam satu siklus dan durasi dalam rentang realistis', () => {
    const queue = buildShuffledNoticeQueue(DEFAULT_PURCHASE_NOTICES, () => 0.37);
    expect(queue).toHaveLength(65);
    expect(new Set(queue.map(i => i.id)).size).toBe(65);

    const initLow = getNextNoticeTiming(true, () => 0);
    const initHigh = getNextNoticeTiming(true, () => 1);
    expect(initLow.delayBeforeShowMs).toBe(3200);
    expect(initHigh.delayBeforeShowMs).toBe(5800);
    expect(initLow.visibleDurationMs).toBe(5000);
    expect(initHigh.visibleDurationMs).toBe(7500);

    const nextLow = getNextNoticeTiming(false, () => 0);
    const nextHigh = getNextNoticeTiming(false, () => 1);
    expect(nextLow.delayBeforeShowMs).toBe(10000);
    expect(nextHigh.delayBeforeShowMs).toBe(24000);
  });

  it('menjaga kompatibilitas mundur publicCatalogSync saat purchaseNotices dikirim atau kosong', () => {
    const sanitized = sanitizePublicCatalogPayload({
      version: 1,
      updatedAt: '2026-12-26T00:00:00.000Z',
      salesPackages: SIX_SALES_PACKAGES_2027,
      promoConfig: { merchantName: 'CAT SIAP ASN' },
      purchaseNotices: DEFAULT_PURCHASE_NOTICES
    });
    expect(sanitized?.purchaseNotices).toHaveLength(65);

    const d1 = computePublicCatalogDigest(SIX_SALES_PACKAGES_2027, {});
    const d2 = computePublicCatalogDigest(SIX_SALES_PACKAGES_2027, {}, {
      purchaseNotices: [
        { id: 'pn-01', buyerName: 'Moh. R*****', packageName: 'SKD CPNS 2027' }
      ]
    });
    expect(d1).not.toBe(d2);
  });
});

describe('PurchaseNoticeToast', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('menampilkan notice setelah jeda awal, menyembunyikan saat ditutup, dan tidak tampil jika visible=false', () => {
    const sample = [
      { id: 'pn-01', buyerName: 'Moh. R*****', packageName: 'SKD CPNS 2027' }
    ];
    const { rerender } = render(<PurchaseNoticeToast items={sample} visible={true} />);
    expect(screen.queryByTestId('purchase-notice-toast')).toBeNull();

    act(() => {
      vi.advanceTimersByTime(6000);
    });
    const toast = screen.getByTestId('purchase-notice-toast');
    expect(toast.textContent).toContain('Moh. R*****');
    expect(toast.textContent).toContain('telah membeli paket');
    expect(toast.textContent).toContain('SKD CPNS 2027');

    fireEvent.click(screen.getByRole('button', { name: 'Tutup pemberitahuan' }));
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.queryByTestId('purchase-notice-toast')).toBeNull();

    rerender(<PurchaseNoticeToast items={sample} visible={false} />);
    act(() => {
      vi.advanceTimersByTime(10000);
    });
    expect(screen.queryByTestId('purchase-notice-toast')).toBeNull();
  });
});

describe('AdminPurchaseNoticesPanel', () => {
  it('menampilkan filter 6 paket (65 default), memungkinkan edit nama & paket, dan menyimpan perubahan', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined);
    render(
      <AdminPurchaseNoticesPanel
        items={DEFAULT_PURCHASE_NOTICES}
        onSave={onSave}
      />
    );

    expect(screen.getByTestId('admin-purchase-notices-panel')).toBeTruthy();
    expect(screen.getByRole('tab', { name: /SKD \(25\)/ })).toBeTruthy();
    expect(screen.getByRole('tab', { name: /Guru \(13\)/ })).toBeTruthy();
    expect(screen.getByRole('tab', { name: /Nakes \(12\)/ })).toBeTruthy();
    expect(screen.getByRole('tab', { name: /Teknis \(5\)/ })).toBeTruthy();
    expect(screen.getByRole('tab', { name: /UKOM \(5\)/ })).toBeTruthy();
    expect(screen.getByRole('tab', { name: /Kedinasan \(5\)/ })).toBeTruthy();

    const nameInput = screen.getByLabelText('Nama pembeli notice 1') as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: 'Moh. Ridwan' } });
    fireEvent.click(screen.getByLabelText('Sensor otomatis nama pembeli 1'));
    expect(nameInput.value).toBe('Moh. Rid*****');

    const pkgSelect = screen.getByLabelText('Paket notice 1') as HTMLSelectElement;
    fireEvent.change(pkgSelect, { target: { value: 'PPPK Guru 2027' } });

    await act(async () => {
      fireEvent.click(screen.getByTestId('admin-purchase-notices-save'));
    });

    expect(onSave).toHaveBeenCalledTimes(1);
    const savedArg = onSave.mock.calls[0][0];
    expect(savedArg).toHaveLength(65);
    expect(savedArg[0]).toEqual({
      id: 'pn-01',
      buyerName: 'Moh. Rid*****',
      packageName: 'PPPK Guru 2027'
    });
  });
});
