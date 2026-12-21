// @vitest-environment jsdom
import React from 'react';
import * as XLSX from 'xlsx';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  SIX_SALES_PACKAGES_2027,
  expandVerifiedPackageIdsWithLegacy,
  resolvePackageCode,
  resolvePackageIdWithLegacy
} from '../src/engine/packageCatalog';
import {
  applySmartOrganizationToQuestions,
  buildOrganizerDryRunReport,
  classifyQuestionSmart,
  computeStemHash
} from '../src/utils/questionClassifier';
import {
  buildXlsImportDryRunPreview,
  parseSpreadsheetBufferToRows
} from '../src/utils/xlsQuestions';
import { ADMIN_DUAL_MODE_QUESTIONS } from '../src/data/dualModeBanks';
import PackageShowcase, {
  PROMO_COUNTDOWN_SECONDS,
  formatPromoCountdown,
  getCircularOffset
} from '../src/components/PackageShowcase';
import BrandLogoMark from '../src/components/BrandLogoMark';
import type { Question } from '../src/types';

afterEach(() => {
  cleanup();
  window.sessionStorage.clear();
});

describe('6-Package Catalog (PKG-01..PKG-06), Smart Classifier & Upgraded XLS/XLSX Importer', () => {
  it('defines exact 6 flat packages, prices, promo prices, and legacy ID compatibility', () => {
    expect(SIX_SALES_PACKAGES_2027).toHaveLength(6);
    const snapshot = SIX_SALES_PACKAGES_2027.map(p => ({
      code: p.packageCode,
      id: p.id,
      title: p.title,
      badge: p.badge,
      orig: p.originalPrice,
      norm: p.discountPrice,
      promo: p.promoPrice
    }));
    expect(snapshot).toEqual([
      { code: 'PKG-01', id: 'pkg-01', title: 'SKD CPNS 2026/2027', badge: 'Paling Laris', orig: 129000, norm: 49000, promo: 39000 },
      { code: 'PKG-02', id: 'pkg-02', title: 'Lengkap Guru', badge: 'Pilihan Favorit', orig: 159000, norm: 69000, promo: 59000 },
      { code: 'PKG-03', id: 'pkg-03', title: 'Lengkap Nakes', badge: 'Paling Lengkap', orig: 159000, norm: 69000, promo: 59000 },
      { code: 'PKG-04', id: 'pkg-04', title: 'PPPK Teknis & Operasional', badge: 'Peluang Terbesar', orig: 139000, norm: 59000, promo: 49000 },
      { code: 'PKG-05', id: 'pkg-05', title: 'UKOM Nakes CBT', badge: 'Rekomendasi STR', orig: 179000, norm: 79000, promo: 69000 },
      { code: 'PKG-06', id: 'pkg-06', title: 'Sekolah Kedinasan 2027', badge: 'Terpopuler 2027', orig: 119000, norm: 49000, promo: 39000 }
    ]);

    expect(resolvePackageIdWithLegacy('paket-cpns-teknis')).toBe('pkg-01');
    expect(resolvePackageIdWithLegacy('paket-pppk-guru-bidang')).toBe('pkg-02');
    expect(resolvePackageIdWithLegacy('paket-pppk-nakes')).toBe('pkg-03');
    expect(resolvePackageIdWithLegacy('paket-non-guru')).toBe('pkg-04');
    expect(resolvePackageCode('paket-pppk-nakes')).toBe('PKG-03');

    const expanded = expandVerifiedPackageIdsWithLegacy(['paket-pppk-guru-bidang']);
    expect(expanded).toContain('paket-pppk-guru-bidang');
    expect(expanded).toContain('pkg-02');
  });

  it('classifies all 1,348 real questions deterministically with 0 UNMAPPED, 0 duplicates, and preserves PK codes', () => {
    const report = buildOrganizerDryRunReport(ADMIN_DUAL_MODE_QUESTIONS);
    expect(report.total).toBe(ADMIN_DUAL_MODE_QUESTIONS.length);
    expect(report.total).toBeGreaterThanOrEqual(1300);
    expect(report.unmappedCount).toBe(0);
    expect(report.byPackage['PKG-01']).toBeGreaterThan(300);
    expect(report.byPackage['PKG-02']).toBeGreaterThan(300);
    expect(report.byPackage['PKG-03']).toBeGreaterThan(300);
    expect(report.byPackage['PKG-04']).toBeGreaterThan(100);
    expect(report.duplicateRowsCount).toBe(0);

    // Ensure ambiguous PPPK question without keywords safely routes to UNMAPPED quarantine
    const ambiguous: Question = {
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
    };
    expect(classifyQuestionSmart(ambiguous).packageCode).toBe('UNMAPPED');

    // Applying organization NEVER overwrites original PK `code`
    const { organized } = applySmartOrganizationToQuestions(ADMIN_DUAL_MODE_QUESTIONS.slice(0, 20));
    expect(organized.map(q => q.code)).toEqual(
      ADMIN_DUAL_MODE_QUESTIONS.slice(0, 20).map(q => q.code)
    );
    expect(organized.every(q => Boolean(q.packageCode) && Boolean(q.stemHash))).toBe(true);
    expect(computeStemHash('Halo  Dunia!')).toBe(computeStemHash('halo dunia'));
  });

  it('parses real binary .xlsx via SheetJS, tolerates empty option_e for Manajerial/Soskul/Wawancara, flags row errors, and deduplicates by stem_hash', () => {
    const existingSample: Question = {
      code: 'EXISTING-001',
      category: 'TWK',
      topic: 'Pancasila',
      stem: 'Pertanyaan duplikat yang sudah tersimpan di bank soal sebelumnya',
      options: [
        { id: 'A', text: 'Opsi A', score: 5 },
        { id: 'B', text: 'Opsi B', score: 0 },
        { id: 'C', text: 'Opsi C', score: 0 },
        { id: 'D', text: 'Opsi D', score: 0 },
        { id: 'E', text: 'Opsi E', score: 0 }
      ],
      stemHash: computeStemHash('Pertanyaan duplikat yang sudah tersimpan di bank soal sebelumnya')
    };

    const rows = [
      // Valid 4-option Manajerial row (empty option_e allowed!)
      {
        code: 'MAN-NEW-001',
        sub_track: 'MANAJERIAL',
        category: 'TKP',
        topic: 'Integritas ASN',
        stem: 'Anda melihat rekan kerja memanipulasi absensi harian di kantor. Sikap terbaik adalah...',
        option_a: 'Melapor sesuai prosedur resmi dengan bukti objektif',
        score_a: '4',
        option_b: 'Mengingatkan langsung secara pribadi terlebih dahulu',
        score_b: '3',
        option_c: 'Meminta saran rekan lain sebelum bertindak',
        score_c: '2',
        option_d: 'Membiarkan saja karena bukan tugas pengawasan',
        score_d: '1',
        option_e: '',
        score_e: ''
      },
      // Duplicate by stem_hash
      {
        code: 'DUP-002',
        category: 'TWK',
        topic: 'Pancasila',
        stem: 'Pertanyaan duplikat yang sudah tersimpan di bank soal sebelumnya!',
        option_a: 'Opsi A',
        score_a: '5',
        option_b: 'Opsi B',
        score_b: '0',
        option_c: 'Opsi C',
        score_c: '0',
        option_d: 'Opsi D',
        score_d: '0',
        option_e: 'Opsi E',
        score_e: '0'
      },
      // Error: empty stem
      {
        code: 'ERR-003',
        category: 'TWK',
        topic: 'Kosong',
        stem: '',
        option_a: 'A',
        score_a: '5',
        option_b: 'B',
        score_b: '0',
        option_c: 'C',
        score_c: '0',
        option_d: 'D',
        score_d: '0',
        option_e: 'E',
        score_e: '0'
      },
      // Error: all scores 0
      {
        code: 'ERR-004',
        category: 'TIU',
        topic: 'Nol semua',
        stem: 'Soal uji validasi seluruh skor nol tanpa kunci benar',
        option_a: 'Satu',
        score_a: '0',
        option_b: 'Dua',
        score_b: '0',
        option_c: 'Tiga',
        score_c: '0',
        option_d: 'Empat',
        score_d: '0',
        option_e: 'Lima',
        score_e: '0'
      },
      // Error: duplicate option texts
      {
        code: 'ERR-005',
        category: 'TIU',
        topic: 'Opsi kembar',
        stem: 'Soal uji validasi teks opsi jawaban yang kembar persis',
        option_a: 'Jawaban sama',
        score_a: '5',
        option_b: 'jawaban sama',
        score_b: '0',
        option_c: 'Tiga',
        score_c: '0',
        option_d: 'Empat',
        score_d: '0',
        option_e: 'Lima',
        score_e: '0'
      }
    ];

    const sheet = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, sheet, 'Soal');
    const binary = XLSX.write(wb, { type: 'array', bookType: 'xlsx' }) as ArrayBuffer;

    const parsedRows = parseSpreadsheetBufferToRows(binary);
    expect(parsedRows).toHaveLength(5);

    const preview = buildXlsImportDryRunPreview(parsedRows, {
      targetMode: 'PKG-04',
      existingQuestions: [existingSample],
      updateIfSameCode: false
    });

    expect(preview.totalRows).toBe(5);
    expect(preview.readyNewCount).toBe(1);
    expect(preview.duplicateSkippedCount).toBe(1);
    expect(preview.errorCount).toBe(3);

    const firstReady = preview.items.find(i => i.status === 'new')?.question!;
    expect(firstReady.packageCode).toBe('PKG-04');
    expect(firstReady.options).toHaveLength(4);
    expect(preview.items.filter(r => r.status === 'error').map(r => r.excelRow)).toEqual([
      4, 5, 6
    ]);

    // updateIfSameCode allows updating an existing code cleanly
    const sameCodeRows = [
      {
        ...rows[1],
        code: 'EXISTING-001'
      }
    ];
    const updatePreview = buildXlsImportDryRunPreview(sameCodeRows, {
      targetMode: 'AUTO',
      existingQuestions: [existingSample],
      updateIfSameCode: true
    });
    expect(updatePreview.readyUpdateCount).toBe(1);
    expect(updatePreview.duplicateSkippedCount).toBe(0);
    expect(updatePreview.items[0].status).toBe('update_code');
  });

  it('renders 6 PackageShowcase cards, opens Detail Materi modal, supports Escape close, and routes buy/demo actions', () => {
    const onBuyPackage = vi.fn();
    const onTryFreeDemo = vi.fn();
    render(
      <PackageShowcase
        packages={SIX_SALES_PACKAGES_2027}
        highlightedPkgId="pkg-02"
        onBuyPackage={onBuyPackage}
        onTryFreeDemo={onTryFreeDemo}
      />
    );

    expect(document.querySelectorAll('.pkg6-card')).toHaveLength(6);
    expect(document.querySelectorAll('.pkg6-deck-clone')).toHaveLength(6);
    expect(document.getElementById('pkg-card-pkg-02')?.classList.contains('is-hero-focused')).toBe(true);

    // No cliché copy or visible PKG-01..PKG-06 prefixes in rendered UI
    const section = screen.getByTestId('sales-packages-section');
    expect(section.textContent).not.toContain('Katalog Resmi');
    expect(section.textContent).not.toContain('Enam paket fokus tanpa varian rumit');
    expect(section.textContent).not.toContain('Promo 24 jam');
    expect(section.textContent).not.toContain('PKG-01');
    expect(section.textContent).not.toContain('PKG-06');

    // Countdown timer starts from 04:21:54 (15714 seconds) without extra price inside timer line
    expect(PROMO_COUNTDOWN_SECONDS).toBe(15714);
    expect(formatPromoCountdown(15714)).toBe('04:21:54');
    expect(formatPromoCountdown(0)).toBe('00:00:00');
    expect(formatPromoCountdown(-5)).toBe('00:00:00');
    const timerText = screen.getByTestId('pkg-promo-timer-pkg-01').textContent || '';
    expect(timerText).toMatch(/04:21:5[34]/);
    expect(timerText).not.toMatch(/Rp\s*\d/);

    // Symmetric circular offset math for 6-package 3D stacked depth blur carousel
    expect([0, 1, 2, 3, 4, 5].map(i => getCircularOffset(i, 0, 6))).toEqual([0, 1, 2, 3, -2, -1]);
    expect([0, 1, 2, 3, 4, 5].map(i => getCircularOffset(i, 5, 6))).toEqual([1, 2, -3, -2, -1, 0]);
    expect(document.getElementById('pkg-card-pkg-02')?.parentElement?.getAttribute('data-stack-offset')).toBe('0');
    expect(document.getElementById('pkg-card-pkg-01')?.parentElement?.getAttribute('data-stack-offset')).toBe('-1');
    expect(document.getElementById('pkg-card-pkg-06')?.parentElement?.getAttribute('data-stack-offset')).toBe('-2');
    expect(document.getElementById('pkg-card-pkg-03')?.parentElement?.getAttribute('data-stack-offset')).toBe('1');
    expect(document.getElementById('pkg-card-pkg-04')?.parentElement?.getAttribute('data-stack-offset')).toBe('2');

    // Continuous rolling carousel arrows wrap smoothly 1 -> 0 -> 5 -> 0
    const prevBtn = screen.getByTestId('pkg-carousel-prev');
    const nextBtn = screen.getByTestId('pkg-carousel-next');
    const tabs = screen.getAllByRole('tab');
    expect(tabs[1].getAttribute('aria-selected')).toBe('true'); // highlighted pkg-02
    fireEvent.click(prevBtn); // -> 0 (pkg-01)
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    fireEvent.click(prevBtn); // wraps seamlessly -> 5 (pkg-06 clone left of pkg-01)
    expect(tabs[5].getAttribute('aria-selected')).toBe('true');
    fireEvent.click(nextBtn); // wraps seamlessly -> 0 (pkg-01)
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');

    const detailBtn = document.querySelector('#pkg-card-pkg-03 .pkg6-btn-detail-mobile') as HTMLButtonElement;
    fireEvent.click(detailBtn);
    const dialog = screen.getByRole('dialog');
    expect(dialog.textContent).toContain('Lengkap Nakes');
    expect(dialog.textContent).not.toContain('PKG-03');
    expect(dialog.textContent).toContain('Khusus Bidan (100 Soal)');
    expect(document.body.style.overflow).toBe('hidden');
    expect(screen.getByRole('button', { name: 'Aktifkan Paket' })).toBeTruthy();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.body.style.overflow).toBe('');

    // Reopen and click Coba Gratis
    fireEvent.click(detailBtn);
    fireEvent.click(screen.getByRole('button', { name: 'Coba Gratis' }));
    expect(onTryFreeDemo).toHaveBeenCalledWith('PPPK_NAKES');

    // Direct mobile buy button
    const buyMobile = document.querySelector('#pkg-card-pkg-05 .pkg6-btn-buy-mobile') as HTMLButtonElement;
    fireEvent.click(buyMobile);
    expect(onBuyPackage).toHaveBeenCalledWith('pkg-05');
  });

  it('renders BrandLogoMark SVG with navy rounded box, white C, and amber focus dot', () => {
    render(<BrandLogoMark size={40} />);
    const logo = screen.getByRole('img', { name: /Logo CAT Cetak ASN Terbaik/i });
    expect(logo.getAttribute('viewBox')).toBe('0 0 256 256');
    expect(logo.querySelector('rect')?.getAttribute('fill')).toBe('#0F294A');
    expect(logo.querySelector('path')?.getAttribute('fill')).toBe('#FFFFFF');
    expect(logo.querySelector('circle')?.getAttribute('fill')).toBe('#F59E0B');
  });
});
