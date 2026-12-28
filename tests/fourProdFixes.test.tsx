// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ALL_2027_QUESTIONS, PACKAGES_2027 } from '../src/data/bank2027';
import { ADMIN_DUAL_MODE_QUESTIONS } from '../src/data/dualModeBanks';
import { CAT_2025_2026_2027_DEEP_BANK } from '../src/data/cat2025_2026_2027Bank';
import {
  buildOrganizerDryRunReport,
  classifyQuestionSmart
} from '../src/utils/questionClassifier';
import { SIX_SALES_PACKAGES_2027 } from '../src/engine/packageCatalog';
import {
  smartAlignAllPackages,
  summarizeFleetHealth
} from '../src/engine/smartPackageAudit';
import {
  DEFAULT_PURCHASE_NOTICE_MODE,
  DEFAULT_PURCHASE_NOTICES,
  buildRealOrderPurchaseNotices,
  sanitizePurchaseNoticeMode
} from '../src/engine/purchaseNotices';
import {
  computePublicCatalogDigest,
  sanitizePublicCatalogPayload
} from '../src/engine/publicCatalogSync';
import { buildPagesSitemapXml, HTML_NO_STORE_CACHE_HEADER } from '../src/engine/seoCatalog';
import { handleSeoEdgeRequest } from '../functions/_lib/seoEdge';
import PurchaseNoticeToast from '../src/components/PurchaseNoticeToast';
import AdminPurchaseNoticesPanel from '../src/components/admin/AdminPurchaseNoticesPanel';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('Four Production Fixes Regression Suite', () => {
  it('1) classifies 100% of bundled & live code patterns with 0 UNMAPPED while keeping MISC-999 quarantined', () => {
    const combined = [
      ...ALL_2027_QUESTIONS,
      ...ADMIN_DUAL_MODE_QUESTIONS,
      ...CAT_2025_2026_2027_DEEP_BANK
    ];
    const seen = new Set<string>();
    const unique = combined.filter(q => {
      if (seen.has(q.code)) return false;
      seen.add(q.code);
      return true;
    });

    const report = buildOrganizerDryRunReport(unique);
    expect(report.unmappedCount).toBe(0);

    const livePatterns = [
      'CAT001',
      'CAT110',
      'TO3-TWK-01',
      'TO3-TIU-02',
      'TO3-TKP-03',
      'TO3-001',
      'CAT27-TWK-01',
      'CAT27-GURU-01',
      'CAT27-NAKES-01',
      'CAT27-TEK-01',
      'CAT27-NONGURU-01',
      'SKD-01',
      'PPPK001',
      'PPPK025',
      'PPPK-GURU-01',
      'PPPK-NAKES-01',
      'PPPK-TEKNIS-01',
      'SKB-GURU-01',
      'SKB-NAKES-01',
      'SKB-TEK-01',
      'LAT-CPNS-01',
      'LAT-P3KPNS-01',
      'LAT-P3KGURU-01',
      'LAT-PPPK-01',
      'FR-CPNS-01',
      'FR-GURU-01',
      'FR-TEK-01',
      'EXP-CPNS-01',
      'EXP-GURU-01',
      'EXP-TEK-01',
      'UC-CPNS-01',
      'UC-GURU-01',
      'UC-TEKNIS-01',
      'BIDAN-01',
      'RAD-01',
      'DOK-01',
      'APT-01',
      'PERAWAT-01',
      'UKOM-01',
      'KED-01',
      'DIKDIN-01'
    ];
    for (const code of livePatterns) {
      const classified = classifyQuestionSmart({
        code,
        category: 'TWK',
        stem: 'Soal latihan umum ASN',
        options: ['A', 'B', 'C', 'D', 'E'],
        correct: 0
      } as never);
      expect(classified.packageCode, `Expected ${code} to map cleanly`).not.toBe('UNMAPPED');
    }

    const misc = classifyQuestionSmart({
      code: 'MISC-999',
      category: 'TKP',
      subTrack: 'TEKNIS',
      topic: 'Lain-lain',
      stem: 'Pertanyaan uji netral tanpa kata kunci spesifik bidang mana pun.',
      options: [
        { id: 'A', text: 'Satu', score: 5 },
        { id: 'B', text: 'Dua', score: 4 },
        { id: 'C', text: 'Tiga', score: 3 },
        { id: 'D', text: 'Empat', score: 2 },
        { id: 'E', text: 'Lima', score: 1 }
      ]
    });
    expect(misc.packageCode).toBe('UNMAPPED');
  });

  it('2) reports 6 sinkron · 0 perlu diselaraskan · 0 konflik lintas bidang for SIX_SALES_PACKAGES_2027', () => {
    const health = summarizeFleetHealth(SIX_SALES_PACKAGES_2027, PACKAGES_2027);
    expect(health).toEqual({
      total: 6,
      synced: 6,
      needsSync: 0,
      conflict: 0
    });

    const aligned = smartAlignAllPackages(SIX_SALES_PACKAGES_2027);
    const alignedAgain = smartAlignAllPackages(aligned.nextPackages);
    expect(alignedAgain.changedCount).toBe(0);
    expect(summarizeFleetHealth(aligned.nextPackages, PACKAGES_2027)).toEqual({
      total: 6,
      synced: 6,
      needsSync: 0,
      conflict: 0
    });
  });

  it('3) serves /uji-coba and /uji-coba?utm_* with HTTP 200, clean canonical, no-store cache, 301 trailing slash, and sitemap entry', async () => {
    const baseTemplate =
      '<!doctype html><html lang="id"><head><title>Default</title></head><body><div id="root"></div></body></html>';

    const res = await handleSeoEdgeRequest(
      new Request('https://cat.studihome.id/uji-coba?utm_source=tiktok&utm_campaign=asn2027'),
      {},
      async () => baseTemplate
    );
    expect(res).not.toBeNull();
    expect(res!.status).toBe(200);
    expect(res!.headers.get('cache-control')).toBe(HTML_NO_STORE_CACHE_HEADER);
    expect(res!.headers.get('link')).toContain('<https://cat.studihome.id/uji-coba>; rel="canonical"');
    const html = await res!.text();
    expect(html).toContain('https://cat.studihome.id/uji-coba');
    expect(html).not.toContain('utm_source=tiktok');
    expect(html).toContain('application/ld+json');
    expect(html).toContain('Uji Coba CAT BKN Gratis');

    const slashRes = await handleSeoEdgeRequest(
      new Request('https://cat.studihome.id/uji-coba/'),
      {},
      async () => baseTemplate
    );
    expect(slashRes).not.toBeNull();
    expect(slashRes!.status).toBe(301);
    expect(slashRes!.headers.get('location')).toBe('https://cat.studihome.id/uji-coba');

    const sitemapXml = buildPagesSitemapXml('2026-12-28T00:00:00Z', 'https://cat.studihome.id');
    expect(sitemapXml).toContain('<loc>https://cat.studihome.id/uji-coba</loc>');
  });

  it('4) enforces 3-mode Purchase Notice toggle with safe default off and zero leakage of unpaid orders or PII', async () => {
    expect(DEFAULT_PURCHASE_NOTICE_MODE).toBe('off');
    expect(sanitizePurchaseNoticeMode('invalid')).toBe('off');
    expect(sanitizePurchaseNoticeMode('real_orders_only')).toBe('real_orders_only');
    expect(sanitizePurchaseNoticeMode('custom_list')).toBe('custom_list');

    const realOrders = buildRealOrderPurchaseNotices([
      {
        id: 'ord-1',
        status: 'approved',
        buyerName: 'Suharmanto Pratama',
        packageTitle: 'SKD CPNS 2027',
        buyerEmail: 'secret@example.com',
        buyerWhatsapp: '081234567890',
        createdAt: '2026-12-28T01:00:00Z'
      },
      {
        id: 'ord-2',
        status: 'pending',
        buyerName: 'Belum Bayar',
        packageTitle: 'PPPK Guru 2027',
        createdAt: '2026-12-28T02:00:00Z'
      },
      {
        id: 'ord-3',
        status: 'paid',
        buyerName: 'leak@email.com',
        packageTitle: 'SKD CPNS 2027',
        createdAt: '2026-12-28T03:00:00Z'
      },
      {
        id: 'ord-4',
        status: 'rejected',
        buyerName: 'Ditolak Admin',
        packageTitle: 'PPPK Teknis 2027',
        createdAt: '2026-12-28T04:00:00Z'
      }
    ]);
    expect(realOrders).toHaveLength(1);
    expect(realOrders[0].buyerName).toContain('*');
    expect(realOrders[0].buyerName).not.toContain('secret@example.com');
    expect(realOrders[0].buyerName).not.toContain('081234567890');
    expect(realOrders[0].packageName).toBe('SKD CPNS 2027');

    // Toast must never appear when mode='off' even with 65 items
    vi.useFakeTimers();
    render(
      <PurchaseNoticeToast
        items={DEFAULT_PURCHASE_NOTICES}
        visible={true}
        mode="off"
      />
    );
    act(() => {
      vi.advanceTimersByTime(30_000);
    });
    expect(screen.queryByTestId('purchase-notice-toast')).toBeNull();
    vi.useRealTimers();

    // Digest & catalog sanitization preserve mode + realPurchaseNotices
    const sanitized = sanitizePublicCatalogPayload({
      version: 1,
      updatedAt: '2026-12-28T00:00:00Z',
      salesPackages: SIX_SALES_PACKAGES_2027,
      promoConfig: {},
      purchaseNoticeMode: 'real_orders_only',
      realPurchaseNotices: realOrders
    });
    expect(sanitized?.purchaseNoticeMode).toBe('real_orders_only');
    expect(sanitized?.realPurchaseNotices).toEqual(realOrders);

    const dOff = computePublicCatalogDigest(SIX_SALES_PACKAGES_2027, {}, {
      purchaseNoticeMode: 'off'
    });
    const dReal = computePublicCatalogDigest(SIX_SALES_PACKAGES_2027, {}, {
      purchaseNoticeMode: 'real_orders_only',
      realPurchaseNotices: realOrders
    });
    expect(dOff).not.toBe(dReal);

    // Admin panel switches mode cleanly without deleting 65 manual items
    const onModeChange = vi.fn();
    render(
      <AdminPurchaseNoticesPanel
        items={DEFAULT_PURCHASE_NOTICES}
        mode="off"
        realOrderCount={realOrders.length}
        onModeChange={onModeChange}
        onSave={vi.fn()}
      />
    );
    fireEvent.click(screen.getByTestId('admin-notice-mode-real_orders_only'));
    expect(onModeChange).toHaveBeenCalledWith('real_orders_only');
    expect(screen.getByText(/65 daftar manual di bawah tetap tersimpan utuh/i)).toBeTruthy();
  });
});
