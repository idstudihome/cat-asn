// @vitest-environment jsdom
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  computePublicCatalogDigest,
  diagnoseCatalogSyncError,
  isSafeCatalogImageUrl,
  isSafeHeroAssetUrl,
  pushRemotePublicCatalog,
  sanitizePublicCatalogPayload
} from '../src/engine/publicCatalogSync';
import {
  DEFAULT_SALES_PACKAGES_2027,
  getFaqItems,
  saveFaqItems,
  savePromoConfig,
  saveSalesPackages
} from '../src/engine/localCatStorage';
import { HomeFaqSection } from '../src/components/HomeFaqSection';

describe('Stage 1 — SERVER_ERROR diagnostics, retry contract, and security hardening', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('maps SERVER_ERROR, MIGRATION_REQUIRED/PGRST202, payload limits, and auth errors to clear Indonesian messages', () => {
    expect(diagnoseCatalogSyncError({ code: 'SERVER_ERROR', status: 500 })).toMatch(
      /18-public-catalog\.sql|cat-api/i
    );
    expect(diagnoseCatalogSyncError({ code: 'MIGRATION_REQUIRED', status: 503 })).toMatch(
      /18-public-catalog\.sql/i
    );
    expect(diagnoseCatalogSyncError({ message: 'PGRST202 function not found' })).toMatch(
      /18-public-catalog\.sql/i
    );
    expect(diagnoseCatalogSyncError({ code: 'UNKNOWN_ACTION' })).toMatch(
      /index\.ts|cat-api/i
    );
    expect(diagnoseCatalogSyncError({ code: 'PAYLOAD_TOO_LARGE', status: 413 })).toMatch(
      /terlalu besar/i
    );
    expect(diagnoseCatalogSyncError({ code: 'INVALID_PRICE_RANGE' })).toMatch(
      /harga promo tidak boleh lebih besar/i
    );
    expect(diagnoseCatalogSyncError({ code: 'AUTH_REQUIRED', status: 401 })).toMatch(
      /sesi admin sudah berakhir/i
    );
    expect(diagnoseCatalogSyncError({ code: 'FORBIDDEN', status: 403 })).toMatch(
      /owner\/admin|ALLOWED_ORIGINS/i
    );
    expect(diagnoseCatalogSyncError({ code: 'DB_TIMEOUT', status: 504 })).toMatch(
      /504|Coba Sinkronkan Ulang/i
    );
    expect(diagnoseCatalogSyncError({ code: 'UPSTREAM_UNREACHABLE', status: 502 })).toMatch(
      /502|Coba Sinkronkan Ulang/i
    );
  });

  it('blocks SVG data URLs and javascript: URLs while allowing raster QRIS and HTTPS links', () => {
    const svgPayload = 'data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9YWxlcnQoMSk+PC9zdmc+';
    expect(isSafeCatalogImageUrl(svgPayload)).toBe(false);
    expect(isSafeHeroAssetUrl(svgPayload)).toBe(false);
    expect(isSafeCatalogImageUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeCatalogImageUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeCatalogImageUrl('data:image/png;base64,iVBORw0KGgo=')).toBe(true);
    expect(isSafeCatalogImageUrl('https://example.com/qris.png')).toBe(true);
  });

  it('clamps discountPrice <= originalPrice and persists full landing content contract', () => {
    const badPkg = {
      ...DEFAULT_SALES_PACKAGES_2027[0],
      originalPrice: 100000,
      discountPrice: 250000,
      qrisImageUrl: 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4='
    };

    const sanitized = sanitizePublicCatalogPayload({
      version: 1,
      updatedAt: '2026-12-24T00:00:00.000Z',
      salesPackages: [badPkg],
      promoConfig: {
        originalPrice: 100000,
        discountPrice: 180000,
        merchantName: 'CAT OFFICIAL',
        qrisImageUrl: 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4='
      },
      publicContent: {
        heroTitle: 'Siap Lulus ASN 2027',
        whatsappAdmin: '0812-3456-7890'
      },
      heroSlides: [
        {
          id: 'slide-1',
          signatureName: 'Budi Santoso',
          initials: 'BS',
          quote: 'Latihan sangat membantu.',
          packageId: 'pkg-01',
          ctaLabel: 'Mulai',
          uniformAlt: 'Potret Budi',
          imageSrc: 'https://example.com/hero.webp'
        }
      ],
      testimonials: [{ id: 't1', name: 'Ani', text: 'Mantap dan akurat.' }],
      faqItems: [{ id: 'faq-custom', question: 'Ada promo?', answer: 'Ya, tersedia.' }],
      passingGradeInfo: [
        {
          id: 'pg-skd',
          trackLabel: 'SKD CPNS Umum',
          summary: 'TWK 65, TIU 80, TKP 166',
          legalBasis: 'KepmenPANRB Terbaru'
        }
      ]
    });

    expect(sanitized).not.toBeNull();
    expect(sanitized!.salesPackages[0].discountPrice).toBe(100000);
    expect(sanitized!.salesPackages[0].qrisImageUrl).toBe('');
    expect(sanitized!.promoConfig.discountPrice).toBe(100000);
    expect(sanitized!.promoConfig.qrisImageUrl).toBeUndefined();
    expect(sanitized!.publicContent?.heroTitle).toBe('Siap Lulus ASN 2027');
    expect(sanitized!.publicContent?.whatsappAdmin).toBe('081234567890');
    expect(sanitized!.heroSlides?.[0].signatureName).toBe('Budi Santoso');
    expect(sanitized!.testimonials?.[0].name).toBe('Ani');
    expect(sanitized!.faqItems?.[0].question).toBe('Ada promo?');
    expect(sanitized!.passingGradeInfo?.[0].trackLabel).toBe('SKD CPNS Umum');

    const digestA = computePublicCatalogDigest(sanitized!.salesPackages, sanitized!.promoConfig, {
      faqItems: [{ id: 'faq-1', question: 'Q1', answer: 'A1' }]
    });
    const digestB = computePublicCatalogDigest(sanitized!.salesPackages, sanitized!.promoConfig, {
      faqItems: [{ id: 'faq-1', question: 'Q2', answer: 'A1' }]
    });
    expect(digestA).not.toBe(digestB);
  });

  it('rejects oversized catalog payloads (>2MB), reports SERVER_ERROR/MIGRATION_REQUIRED, and retries cleanly', async () => {
    // 5 packages with ~450KB valid raster data URLs => >2.2MB total serialized JSON (each < 550KB single-image cap)
    const validLargePng = `data:image/png;base64,${'A'.repeat(450_000)}`;
    const oversized = await pushRemotePublicCatalog({
      salesPackages: Array.from({ length: 5 }, (_, idx) => ({
        ...DEFAULT_SALES_PACKAGES_2027[idx % DEFAULT_SALES_PACKAGES_2027.length],
        id: `pkg-big-${idx + 1}`,
        qrisImageUrl: validLargePng
      })),
      promoConfig: { merchantName: 'Test' }
    });
    expect(oversized.ok).toBe(false);
    expect(oversized.status).toBe(413);
    expect(oversized.code).toBe('PAYLOAD_TOO_LARGE');

    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ error: 'SERVER_ERROR' }), {
          status: 500,
          headers: { 'content-type': 'application/json' }
        })
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ error: 'MIGRATION_REQUIRED' }), {
          status: 503,
          headers: { 'content-type': 'application/json' }
        })
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            catalog: {
              version: 1,
              revision: 2,
              updatedAt: '2026-12-24T00:01:00.000Z',
              salesPackages: [DEFAULT_SALES_PACKAGES_2027[0]],
              promoConfig: { merchantName: 'CAT RESMI' }
            }
          }),
          {
            status: 200,
            headers: { 'content-type': 'application/json' }
          }
        )
      );
    vi.stubGlobal('fetch', fetchMock);

    const firstAttempt = await pushRemotePublicCatalog({
      salesPackages: [DEFAULT_SALES_PACKAGES_2027[0]],
      promoConfig: { merchantName: 'CAT RESMI' }
    });
    expect(firstAttempt.ok).toBe(false);
    expect(firstAttempt.status).toBe(500);
    expect(firstAttempt.code).toBe('SERVER_ERROR');
    expect(firstAttempt.error).toMatch(/18-public-catalog\.sql|cat-api/i);

    const secondAttempt = await pushRemotePublicCatalog({
      salesPackages: [DEFAULT_SALES_PACKAGES_2027[0]],
      promoConfig: { merchantName: 'CAT RESMI' }
    });
    expect(secondAttempt.ok).toBe(false);
    expect(secondAttempt.status).toBe(503);
    expect(secondAttempt.code).toBe('MIGRATION_REQUIRED');

    const retryAttempt = await pushRemotePublicCatalog({
      salesPackages: [DEFAULT_SALES_PACKAGES_2027[0]],
      promoConfig: { merchantName: 'CAT RESMI' }
    });
    expect(retryAttempt.ok).toBe(true);
    expect(retryAttempt.catalog?.revision).toBe(2);
  });

  it('clamps prices in localCatStorage and persists custom FAQ items rendered by HomeFaqSection', () => {
    const savedPkgs = saveSalesPackages([
      {
        ...DEFAULT_SALES_PACKAGES_2027[0],
        originalPrice: 120000,
        discountPrice: 300000
      }
    ]);
    expect(savedPkgs[0].discountPrice).toBe(120000);

    const savedPromo = savePromoConfig({ originalPrice: 90000, discountPrice: 150000 });
    expect(savedPromo.discountPrice).toBe(90000);

    const customFaq = [
      { id: 'faq-live-1', question: 'Apakah materi update 2027?', answer: 'Ya, selalu diperbarui.' }
    ];
    saveFaqItems(customFaq);
    expect(getFaqItems()[0].question).toBe('Apakah materi update 2027?');

    render(React.createElement(HomeFaqSection, { items: getFaqItems() }));
    expect(screen.getByText('Apakah materi update 2027?')).toBeTruthy();
    expect(screen.getByText('Ya, selalu diperbarui.')).toBeTruthy();
  });

  it('enforces Stage 1 backend/proxy/SQL/Admin contracts with zero legacy manual code routes', () => {
    const root = process.cwd();
    const sql18 = fs.readFileSync(path.join(root, 'install/sql/18-public-catalog.sql'), 'utf8');
    const edgeFn = fs.readFileSync(path.join(root, 'install/functions/index.ts'), 'utf8');
    const cfFn = fs.readFileSync(path.join(root, 'functions/api/public-catalog.ts'), 'utf8');
    const serverTs = fs.readFileSync(path.join(root, 'server.ts'), 'utf8');
    const adminDir = path.join(root, 'src/components/admin');
    const adminParts = fs.existsSync(adminDir)
      ? fs
          .readdirSync(adminDir)
          .filter(f => f.endsWith('.ts') || f.endsWith('.tsx'))
          .map(f => fs.readFileSync(path.join(adminDir, f), 'utf8'))
      : [];
    const adminTsx = [
      fs.readFileSync(path.join(root, 'src/Admin.tsx'), 'utf8'),
      ...adminParts
    ].join('\n');

    // SQL 18 contracts
    expect(sql18).toContain('2000000');
    expect(sql18).toContain('PAYLOAD_TOO_LARGE');
    expect(sql18).toContain('INVALID_PRICE_RANGE');
    expect(sql18).toContain("u.role not in ('owner', 'admin')");
    expect(sql18).toContain('data:image/svg\\+xml');
    expect(sql18).toContain('faqItems');

    // Edge Function contracts
    expect(edgeFn).toContain('MIGRATION_REQUIRED');
    expect(edgeFn).toContain('PGRST202');
    expect(edgeFn).toContain('2_050_000');
    expect(edgeFn).toContain('isSafeServerImageUrl');
    expect(edgeFn).not.toContain('admin_regenerate_code');
    expect(edgeFn).not.toContain('generate_legacy_code');

    // Proxy limits aligned
    expect(cfFn).toContain('2_000_000');
    expect(serverTs).toContain("limit: '2mb'");

    // Admin Single Source of Truth + honest retry UI
    expect(adminTsx).toContain('admin-retry-public-sync');
    expect(adminTsx).toContain('Coba Sinkronkan Ulang');
    expect(adminTsx).toContain("setPublicSyncState('partial')");
    expect(adminTsx).toContain("file.type === 'image/svg+xml'");
  });
});
