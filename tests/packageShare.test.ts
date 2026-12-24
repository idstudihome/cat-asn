// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  buildPackageSharePayload,
  formatShareCountId,
  getBasePackageShareCount,
  getPackageShareCount,
  PACKAGE_BASE_SHARE_COUNTS,
  PACKAGE_SHARE_STORAGE_KEY,
  recordPackageShare,
  sharePackageLink
} from '../src/engine/packageShare';

describe('Package Share Engine & Organic Share Counter (700–3500)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('menyiapkan jumlah share organik dalam rentang 700–3500 dan terurut dari paling diminati', () => {
    const orderedIds = ['pkg-01', 'pkg-02', 'pkg-03', 'pkg-04', 'pkg-06', 'pkg-05'];
    const counts = orderedIds.map(id => PACKAGE_BASE_SHARE_COUNTS[id]);

    for (const c of counts) {
      expect(c).toBeGreaterThanOrEqual(700);
      expect(c).toBeLessThanOrEqual(3500);
    }

    // Pastikan menurun ketat dari paling banyak ke lebih spesifik
    for (let i = 0; i < counts.length - 1; i += 1) {
      expect(counts[i]).toBeGreaterThan(counts[i + 1]);
    }

    expect(formatShareCountId(3428)).toBe('3.428');
    expect(formatShareCountId(784)).toBe('784');
    const customBase = getBasePackageShareCount({ id: 'paket-kustom-2027' });
    expect(customBase).toBeGreaterThanOrEqual(700);
    expect(customBase).toBeLessThanOrEqual(3500);
  });

  it('menyimpan penambahan share secara persisten di localStorage saat pengguna berbagi', () => {
    const pkg = { id: 'pkg-01', packageCode: 'PKG-01' as const, trackType: 'cpns_teknis' as const };
    const initial = getPackageShareCount(pkg);
    expect(initial).toBe(PACKAGE_BASE_SHARE_COUNTS['pkg-01']);

    const after1 = recordPackageShare(pkg);
    expect(after1).toBe(initial + 1);
    expect(getPackageShareCount(pkg)).toBe(initial + 1);
    expect(window.localStorage.getItem(PACKAGE_SHARE_STORAGE_KEY)).toContain('"pkg-01":1');
  });

  it('membangun payload share aman dan mendukung clipboard fallback serta pembatalan native share', async () => {
    const payload = buildPackageSharePayload(
      {
        id: 'pkg-06',
        title: 'Sekolah Kedinasan 2027',
        subtitle: 'SKD STAN, IPDN, STIS'
      },
      'https://cat.siapasn.id'
    );
    expect(payload.url).toBe('https://cat.siapasn.id/#paket-belajar');
    expect(payload.text).toContain('Sekolah Kedinasan 2027');

    // Uji fallback clipboard
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'share', { value: undefined, configurable: true });
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    });

    const pkg = {
      id: 'pkg-06',
      packageCode: 'PKG-06' as const,
      trackType: 'kedinasan' as const,
      title: 'Sekolah Kedinasan 2027',
      subtitle: 'SKD STAN, IPDN, STIS'
    };
    const res = await sharePackageLink(pkg);
    expect(res.status).toBe('copied');
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(res.count).toBe(PACKAGE_BASE_SHARE_COUNTS['pkg-06'] + 1);
    expect(res.message).toContain(formatShareCountId(res.count));

    // Uji pembatalan native share (AbortError tidak boleh menambah counter)
    const abortErr = Object.assign(new Error('cancelled'), { name: 'AbortError' });
    Object.defineProperty(navigator, 'share', {
      value: vi.fn().mockRejectedValue(abortErr),
      configurable: true
    });
    const cancelledRes = await sharePackageLink(pkg);
    expect(cancelledRes.status).toBe('cancelled');
    expect(cancelledRes.count).toBe(res.count);
  });
});
