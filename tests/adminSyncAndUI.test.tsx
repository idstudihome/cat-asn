// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import {
  CATALOG_UPDATED_EVENT_NAME,
  DEFAULT_SALES_PACKAGES_2027,
  DEFAULT_PARTICIPANT_2027,
  DEFAULT_PROMO_CONFIG_2027,
  buildAdminConfirmPackageWaUrl,
  buildCustomerGoogleApprovalWaUrl,
  getPromoConfig,
  getSalesPackages,
  saveSalesPackages,
  authenticateLocalUser
} from '../src/engine/localCatStorage';
import {
  canonicalPackageDigest,
  computePublicCatalogDigest,
  fetchRemotePublicCatalog,
  isGoogleDriveOrShareUrl,
  isSafeCatalogImageUrl,
  normalizeCatalogImageUrl,
  pushRemotePublicCatalog,
  sanitizePublicCatalogPayload
} from '../src/engine/publicCatalogSync';
import { isAllowedCatProxyOrigin } from '../src/engine/catProxyHelpers';
import BankExplorer2027 from '../src/components/BankExplorer2027';
import PackageShowcase from '../src/components/PackageShowcase';
import QrisCheckoutModal from '../src/components/QrisCheckoutModal';
import { AdminLiveQualityAuditPanel } from '../src/components/admin/AdminLiveQualityAuditPanel';
import { AdminXlsImportModal } from '../src/components/AdminXlsImportModal';
import { auditQuestionBankQuality } from '../src/engine/questionQualityAudit';
import {
  buildQuestionsXlsExport,
  buildXlsImportDryRunPreview,
  extractQuestionRecordsFromText
} from '../src/utils/xlsQuestions';
import App from '../src/App';

describe('Admin-to-Public Sync & Redesigned Admin Dashboard', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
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

    expect(await screen.findByTestId('admin-contextual-subnav', {}, { timeout: 5000 })).toBeTruthy();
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

  it('sanitizes public catalog payloads safely and preserves title, merchantName, NMID, and safe QRIS images', () => {
    const safeDataUri = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    const sanitized = sanitizePublicCatalogPayload({
      salesPackages: [
        {
          ...DEFAULT_SALES_PACKAGES_2027[0],
          title: 'SKD CPNS Spesial 2027',
          qrisImageUrl: safeDataUri
        },
        {
          ...DEFAULT_SALES_PACKAGES_2027[1],
          qrisImageUrl: 'javascript:alert(1)'
        }
      ],
      promoConfig: {
        merchantName: 'CAT ASN Nusantara',
        nmid: 'ID2027999888777'
      }
    });
    expect(sanitized).toBeTruthy();
    expect(sanitized?.salesPackages[0].title).toBe('SKD CPNS Spesial 2027');
    expect(sanitized?.salesPackages[0].qrisImageUrl).toBe(safeDataUri);
    expect(sanitized?.salesPackages[1].qrisImageUrl).toBe('');
    expect(sanitized?.promoConfig.merchantName).toBe('CAT ASN Nusantara');
    expect(sanitized?.promoConfig.nmid).toBe('ID2027999888777');
  });

  it('updates Public Modul filters dynamically from salesPackages with verified passing grades & ranking rules', () => {
    const customPackages = DEFAULT_SALES_PACKAGES_2027.map(p =>
      p.id === 'pkg-02' ? { ...p, title: 'Guru PPPK & SKB Update' } : p
    );
    render(
      <BankExplorer2027
        participant={DEFAULT_PARTICIPANT_2027}
        onUpdateParticipant={() => {}}
        onStartLocalPackage={() => {}}
        isPremiumUser={false}
        onRequireAccount={() => {}}
        promo={DEFAULT_PROMO_CONFIG_2027}
        salesPackages={customPackages}
        onOpenQris={() => {}}
      />
    );

    const jalurSelect = screen.getByLabelText('Filter Jalur Seleksi') as HTMLSelectElement;
    expect(jalurSelect.textContent).toContain('Guru PPPK & SKB Update');

    // Switch to Kedinasan -> shows TKP >= 156
    fireEvent.change(jalurSelect, { target: { value: 'pkg-06' } });
    expect(screen.getByTestId('modul-threshold-banner').textContent).toContain('TKP ≥ 156');

    // Switch to Guru -> shows ranking system (no absolute passing grade)
    fireEvent.change(jalurSelect, { target: { value: 'pkg-02' } });
    expect(screen.getByTestId('modul-threshold-banner').textContent).toMatch(/peringkat terbaik/i);

    // Subtest dropdown updates dynamically for PPPK Guru
    const subSelect = screen.getByLabelText('Filter Subtes') as HTMLSelectElement;
    expect(subSelect.textContent).not.toContain('TWK (Wawasan Kebangsaan)');

    // Blueprint tab shows no "Ambang 0 /"
    fireEvent.click(screen.getByRole('tab', { name: /Ambang Batas & Kisi-Kisi/i }));
    expect(screen.queryByText(/Ambang 0 \//i)).toBeNull();
    expect(screen.getAllByText(/Peringkat Terbaik/i).length).toBeGreaterThan(0);
  });

  it('removes user-facing Gmail wording from WhatsApp confirmation and approval templates', () => {
    const confirmUrl = decodeURIComponent(
      buildAdminConfirmPackageWaUrl({
        packageTitle: 'SKD CPNS 2026/2027',
        amount: 49000,
        buyerName: 'Dina',
        buyerEmail: 'dina@example.com'
      })
    );
    const approveUrl = decodeURIComponent(
      buildCustomerGoogleApprovalWaUrl({
        customerName: 'Dina',
        customerEmail: 'dina@example.com',
        customerWhatsapp: '081234567890',
        packageTitle: 'SKD CPNS 2026/2027'
      })
    );
    expect(confirmUrl.toLowerCase()).not.toContain('gmail');
    expect(approveUrl.toLowerCase()).not.toContain('gmail');
  });

  it('normalizes Google Drive and Dropbox QRIS share links and accepts gif/avif data URLs safely', () => {
    const gdriveShare = 'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view?usp=sharing';
    expect(isGoogleDriveOrShareUrl(gdriveShare)).toBe(true);
    expect(normalizeCatalogImageUrl(gdriveShare)).toBe(
      'https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUvWxYz'
    );
    expect(isSafeCatalogImageUrl(gdriveShare)).toBe(true);

    const dropboxShare = 'https://www.dropbox.com/s/xyz123abc/qris.png?dl=0';
    expect(isGoogleDriveOrShareUrl(dropboxShare)).toBe(true);
    expect(normalizeCatalogImageUrl(dropboxShare)).toContain('raw=1');

    const avifData = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAG1pZjE=';
    expect(isSafeCatalogImageUrl(avifData)).toBe(true);
    expect(isSafeCatalogImageUrl('javascript:alert(1)')).toBe(false);
  });

  it('computes stable canonicalPackageDigest (no false dirty badge) and surfaces pushRemotePublicCatalog failures honestly', async () => {
    const base = { ...DEFAULT_SALES_PACKAGES_2027[0], title: '  SKD CPNS 2027  ', qrisImageUrl: 'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view' };
    const normalized = {
      ...DEFAULT_SALES_PACKAGES_2027[0],
      title: 'SKD CPNS 2027',
      promoPrice: DEFAULT_SALES_PACKAGES_2027[0].discountPrice,
      qrisImageUrl: 'https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUvWxYz'
    };
    expect(canonicalPackageDigest(base)).toBe(canonicalPackageDigest(normalized));

    const d1 = computePublicCatalogDigest(DEFAULT_SALES_PACKAGES_2027, { merchantName: 'Toko A' });
    const d2 = computePublicCatalogDigest(DEFAULT_SALES_PACKAGES_2027, { merchantName: 'Toko B' });
    expect(d1).not.toBe(d2);

    const origFetch = globalThis.fetch;
    try {
      globalThis.fetch = (async () =>
        new Response(JSON.stringify({ error: 'ORIGIN_NOT_ALLOWED' }), {
          status: 403,
          headers: { 'Content-Type': 'application/json' }
        })) as typeof fetch;
      const result = await pushRemotePublicCatalog({
        salesPackages: DEFAULT_SALES_PACKAGES_2027,
        promoConfig: DEFAULT_PROMO_CONFIG_2027
      });
      expect(result.ok).toBe(false);
      expect(result.status).toBe(403);
      expect(result.error).toMatch(/403/);
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it('preserves all 6 PackageShowcase product cards and required DOM hooks after redesign', () => {
    const { container } = render(
      <PackageShowcase
        packages={DEFAULT_SALES_PACKAGES_2027}
        onBuyPackage={() => {}}
        onTryFreeDemo={() => {}}
      />
    );
    expect(container.querySelectorAll('.pkg6-card')).toHaveLength(6);
    expect(container.querySelectorAll('.pkg6-deck-clone')).toHaveLength(6);
    expect(container.querySelectorAll('.pkg6-card-top')).toHaveLength(6);
    expect(container.querySelectorAll('.pkg6-glass-overlay')).toHaveLength(6);
    expect(container.querySelectorAll('.pkg6-btn-overlay-primary')).toHaveLength(6);
    expect(container.querySelectorAll('.pkg6-mobile-actions')).toHaveLength(6);
    expect(container.querySelectorAll('.pkg6-btn-buy-mobile')).toHaveLength(6);
    expect(container.querySelectorAll('.pkg6-btn-detail-mobile')).toHaveLength(6);
    expect(container.querySelector('#pkg-card-pkg-01')).toBeTruthy();
    expect(container.querySelector('#pkg-card-pkg-06')).toBeTruthy();
  });

  it('allows matching x-forwarded-host behind reverse proxy in dev while keeping strictOrigin fail-closed', () => {
    expect(
      isAllowedCatProxyOrigin({
        origin: 'https://ais-dev-example.asia-southeast1.run.app',
        host: 'localhost:3000',
        forwardedHost: 'ais-dev-example.asia-southeast1.run.app',
        allowedOriginsEnv: 'https://cat.studihome.id',
        strictOrigin: false
      })
    ).toBe(true);

    expect(
      isAllowedCatProxyOrigin({
        origin: 'https://evil.example.com',
        host: 'localhost:3000',
        forwardedHost: 'evil.example.com',
        allowedOriginsEnv: 'https://cat.studihome.id',
        strictOrigin: true
      })
    ).toBe(false);
  });

  it('renders updated title, price, merchantName, NMID, normalized QRIS image and load-failure notice in QrisCheckoutModal', () => {
    const customPkgs = DEFAULT_SALES_PACKAGES_2027.map(p =>
      p.id === 'pkg-01'
        ? {
            ...p,
            title: 'Paket SKD CPNS Super Baru',
            discountPrice: 67000,
            originalPrice: 199000,
            qrisImageUrl: 'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view?usp=sharing'
          }
        : p
    );
    const customPromo = {
      ...DEFAULT_PROMO_CONFIG_2027,
      merchantName: 'CAT NUSANTARA OFFICIAL',
      nmid: 'ID2027111222333'
    };

    render(
      <QrisCheckoutModal
        promo={customPromo}
        salesPackages={customPkgs}
        initialPackageId="pkg-01"
        onClose={() => {}}
        onOpenLogin={() => {}}
      />
    );

    expect(screen.getAllByText('Paket SKD CPNS Super Baru').length).toBeGreaterThan(0);
    fireEvent.change(screen.getByLabelText('Nama Lengkap Peserta'), { target: { value: 'Rina Saputri' } });
    fireEvent.change(screen.getByLabelText('Email Aktif Pemesan'), { target: { value: 'rina@example.com' } });
    fireEvent.change(screen.getByLabelText('Nomor WhatsApp Peserta'), { target: { value: '081234567890' } });
    fireEvent.click(screen.getByTestId('qris-identity-confirm-checkbox'));
    const dialog = screen.getByRole('dialog');
    fireEvent.click(within(dialog).getByRole('button', { name: /^Pembayaran$/i }));

    expect(within(dialog).getByTestId('qris-merchant-name').textContent).toBe('CAT NUSANTARA OFFICIAL');
    expect(within(dialog).getByTestId('qris-nmid-label').textContent).toContain('ID2027111222333');
    const qrisImg = within(dialog).getByTestId('qris-custom-img') as HTMLImageElement;
    expect(qrisImg.getAttribute('src')).toBe('https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUvWxYz');

    // Simulate broken external URL -> shows honest fallback notice
    fireEvent.error(qrisImg);
    expect(within(dialog).getByTestId('qris-custom-img-error').textContent).toMatch(/gagal dimuat/i);
  });

  it('live-updates an already open PackageShowcase detail modal and supports Supabase fallback fetch + authHeaders push', async () => {
    const { rerender } = render(
      <PackageShowcase
        packages={DEFAULT_SALES_PACKAGES_2027}
        onBuyPackage={() => {}}
      />
    );
    const detailBtns = document.querySelectorAll('.pkg6-btn-detail-mobile');
    fireEvent.click(detailBtns[0]);
    expect(document.getElementById('pkg6-detail-title')?.textContent).toBe(DEFAULT_SALES_PACKAGES_2027[0].title);

    const updatedPkgs = DEFAULT_SALES_PACKAGES_2027.map((p, i) =>
      i === 0 ? { ...p, title: 'SKD CPNS Live Modal Update' } : p
    );
    rerender(<PackageShowcase packages={updatedPkgs} onBuyPackage={() => {}} />);
    expect(document.getElementById('pkg6-detail-title')?.textContent).toBe('SKD CPNS Live Modal Update');

    const origFetch = globalThis.fetch;
    let capturedAuth = '';
    try {
      globalThis.fetch = (async (_url: RequestInfo | URL, init?: RequestInit) => {
        if ((init?.method || 'GET').toUpperCase() === 'GET') {
          return new Response('<html>not found</html>', { status: 404, headers: { 'Content-Type': 'text/html' } });
        }
        const headers = init?.headers as Record<string, string> | undefined;
        capturedAuth = headers?.Authorization || '';
        return new Response(JSON.stringify({ error: 'AUTH_REQUIRED' }), {
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        });
      }) as typeof fetch;

      const fallbackSnap = sanitizePublicCatalogPayload({
        revision: 4,
        salesPackages: updatedPkgs,
        promoConfig: DEFAULT_PROMO_CONFIG_2027
      })!;
      const fetched = await fetchRemotePublicCatalog({
        fallbackFetcher: async () => fallbackSnap
      });
      expect(fetched?.salesPackages[0].title).toBe('SKD CPNS Live Modal Update');

      const pushed = await pushRemotePublicCatalog({
        salesPackages: updatedPkgs,
        promoConfig: DEFAULT_PROMO_CONFIG_2027,
        authHeaders: { Authorization: 'Bearer test-admin-jwt' }
      });
      expect(capturedAuth).toBe('Bearer test-admin-jwt');
      expect(pushed.ok).toBe(false);
      expect(pushed.status).toBe(401);
      expect(pushed.error).toMatch(/401/);
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it('merender panel Audit Mutu Live, mengekspor .xls aman (anti formula-injection), dan memproses Upsert In-Place by code tanpa duplikat', () => {
    const sampleBank = [
      {
        code: 'LIVE-BAD-01',
        category: 'TWK' as const,
        subTrack: 'TWK' as const,
        topic: 'TWK · Integritas',
        regulationRef: 'KepmenPANRB No. 321/2024',
        stem: '=SUM(1,2) Manakah sikap integritas ASN saat menerima bingkisan dari rekanan?',
        options: [
          { id: 'A', text: 'Menyimpan bingkisan tersebut diam-diam', score: 0 },
          { id: 'B', text: 'Menolak dan melaporkan gratifikasi resmi', score: 5 },
          { id: 'C', text: 'Membagikan bingkisan ke seluruh staf', score: 0 },
          { id: 'D', text: 'Membiarkan saja tanpa pencatatan resmi', score: 0 },
          { id: 'E', text: 'Menerima dulu lalu mengembalikan nanti', score: 0 }
        ],
        explanation: 'Berdasarkan soal di atas, opsi B benar.',
        tip: 'Pendek'
      }
    ];

    const audit = auditQuestionBankQuality(sampleBank);
    expect(audit.summary.obsoleteRegulationCount).toBe(1);
    expect(audit.summary.clicheExplanationCount).toBe(1);
    expect(audit.summary.optionLetterRefCount).toBe(1);
    expect(audit.summary.weakTipCount).toBe(1);

    let selectedFilter = 'ALL';
    let exportedCount = 0;
    render(
      <AdminLiveQualityAuditPanel
        summary={audit.summary}
        activeFilter="ALL"
        onSelectFilter={f => { selectedFilter = f; }}
        onExportProblematic={() => { exportedCount += 1; }}
      />
    );
    expect(screen.getByTestId('admin-live-quality-audit-panel')).toBeTruthy();
    fireEvent.click(screen.getByTestId('admin-audit-filter-obsolete_regulation'));
    expect(selectedFilter).toBe('OBSOLETE_REGULATION');
    fireEvent.click(screen.getByTestId('admin-export-problematic-xls-btn'));
    expect(exportedCount).toBe(1);

    // Export XML preserves 18 columns & neutralizes leading "=" formula injection
    const xml = buildQuestionsXlsExport(sampleBank, 'Test_Live');
    expect(xml).toContain('&#39;=SUM(1,2)'.replace('&#39;', '&apos;'));
    const extracted = extractQuestionRecordsFromText(xml);
    expect(extracted.kind).toBe('rows');
    if (extracted.kind === 'rows') {
      expect(extracted.rows).toHaveLength(1);
      expect(extracted.rows[0].code).toBe('LIVE-BAD-01');
      // Edit regulation & explanation, re-upload with updateIfSameCode: true -> update_code (0 duplicates!)
      extracted.rows[0].regulation_ref = 'KepmenPANRB No. 674/2026';
      extracted.rows[0].explanation = 'Penerimaan dari rekanan termasuk gratifikasi yang wajib ditolak dan dilaporkan resmi.';
      extracted.rows[0].tip = 'Tolak langsung dan lapor resmi ke UPG atau KPK maksimal 30 hari kerja.';

      const preview = buildXlsImportDryRunPreview(extracted.rows, {
        targetMode: 'AUTO',
        existingQuestions: sampleBank,
        updateIfSameCode: true
      });
      expect(preview.readyUpdateCount).toBe(1);
      expect(preview.readyNewCount).toBe(0);
      expect(preview.duplicateSkippedCount).toBe(0);
      expect(preview.items[0].status).toBe('update_code');
      expect(preview.items[0].question?.code).toBe('LIVE-BAD-01');
    }

    // Verify AdminXlsImportModal defaults to Upsert In-Place checkbox checked
    cleanup();
    render(
      <AdminXlsImportModal
        existingQuestions={sampleBank}
        onClose={() => {}}
        onConfirmImport={async () => {}}
      />
    );
    const checkbox = screen.getByRole('checkbox') as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
    expect(screen.getByText(/Upsert by code/i)).toBeTruthy();
  });
});
