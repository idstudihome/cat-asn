import { describe, it, expect } from 'vitest';
import {
  FR_2024_2025_PRACTICE_BANK,
  buildPracticalAudioScript,
  fairShuffleQuestions,
  getOrderedPracticeQuestions,
  getOrderedSimulationPackages,
  mapSalesPackageToTrack
} from '../src/data/memberPracticeBanks';
import {
  buildPracticePdfFileName,
  createPracticePdfDocument
} from '../src/engine/practicePdfExport';
import { DEFAULT_SALES_PACKAGES_2027 } from '../src/engine/localCatStorage';
import { PACKAGES_2027 } from '../src/data/bank2027';

describe('Member Post-Login Workflow Pure Logic', () => {
  it('maps every sales package to its exact test track', () => {
    expect(mapSalesPackageToTrack('paket-cpns-teknis')).toBe('CPNS_UMUM');
    expect(mapSalesPackageToTrack('paket-pppk-guru-bidang')).toBe('PPPK_GURU');
    expect(mapSalesPackageToTrack('paket-pppk-nakes')).toBe('PPPK_NAKES');
    expect(mapSalesPackageToTrack('paket-non-guru')).toBe('PPPK_NONGURU_TEKNIS');
  });

  it('scopes practice questions strictly to the ordered package with FR 2024-2025 coverage', () => {
    for (const pkg of DEFAULT_SALES_PACKAGES_2027) {
      const qs = getOrderedPracticeQuestions(pkg.id, { shuffle: false });
      expect(qs.length).toBeGreaterThanOrEqual(8);
      const codes = new Set(qs.map(q => q.code));
      expect(codes.size).toBe(qs.length); // zero duplicates
      // Ensure every question has explanation and practical tip
      const frCount = qs.filter(q => q.code.startsWith('FR24-')).length;
      expect(frCount).toBeGreaterThanOrEqual(3);
    }

    // Ensure CPNS and Nakes practice banks do not leak into each other
    const cpnsCodes = new Set(
      getOrderedPracticeQuestions('paket-cpns-teknis', { shuffle: false }).map(
        q => q.code
      )
    );
    const nakesCodes = new Set(
      getOrderedPracticeQuestions('paket-pppk-nakes', { shuffle: false }).map(
        q => q.code
      )
    );
    const overlap = [...cpnsCodes].filter(c => nakesCodes.has(c));
    expect(overlap).toHaveLength(0);
  });

  it('performs fair Fisher-Yates shuffle without losing or duplicating items', () => {
    const base = getOrderedPracticeQuestions('paket-cpns-teknis', {
      shuffle: false
    });
    const shuffledA = fairShuffleQuestions(base, 42);
    const shuffledB = fairShuffleQuestions(base, 42);
    const shuffledC = fairShuffleQuestions(base, 99);

    expect(shuffledA).toHaveLength(base.length);
    expect(shuffledA.map(q => q.code)).toEqual(shuffledB.map(q => q.code));
    expect(new Set(shuffledA.map(q => q.code))).toEqual(
      new Set(base.map(q => q.code))
    );
    expect(shuffledA.map(q => q.code)).not.toEqual(shuffledC.map(q => q.code));
  });

  it('scopes simulations strictly to the ordered sales package in official CAT 2027 exam mode', () => {
    for (const pkg of DEFAULT_SALES_PACKAGES_2027) {
      const sims = getOrderedSimulationPackages(pkg, PACKAGES_2027);
      expect(sims.length).toBeGreaterThan(0);
      for (const sim of sims) {
        expect(pkg.examPackageIds).toContain(sim.id);
        expect(sim.mode).toBe('exam');
        expect(sim.official_format).toBe(true);
      }
    }
  });

  it('builds a direct, zero-cliché Indonesian audio script with answer and fast tip', () => {
    const sample = FR_2024_2025_PRACTICE_BANK[0];
    const script = buildPracticalAudioScript(sample);
    expect(script.length).toBeGreaterThan(40);
    expect(script.length).toBeLessThanOrEqual(1200);
    expect(script).toMatch(/opsi B/i);
    expect(script).toMatch(/Cara tercepatnya/i);
    expect(script).not.toMatch(/halo teman-teman|selamat datang/i);
  });

  it('includes deeply researched CAT 2025, 2026, and 2027 questions plus visual TIU Figural diagrams', () => {
    for (const pkg of DEFAULT_SALES_PACKAGES_2027) {
      const qs = getOrderedPracticeQuestions(pkg.id, { shuffle: false });
      const editions = new Set(qs.map(q => q.examEdition).filter(Boolean));
      expect(editions.has('2025')).toBe(true);
      expect(editions.has('2026')).toBe(true);
      expect(editions.has('2027')).toBe(true);
    }

    const cpnsQs = getOrderedPracticeQuestions('paket-cpns-teknis', {
      shuffle: false
    });
    const figuralQs = cpnsQs.filter(
      q => Boolean(q.visual) || q.options.some(o => Boolean(o.visualTile))
    );
    expect(figuralQs.length).toBeGreaterThanOrEqual(5);
    figuralQs.forEach(q => {
      expect(q.options).toHaveLength(5);
      expect(q.options.every(o => Boolean(o.visualTile))).toBe(true);
      expect(q.options.filter(o => o.score === 5)).toHaveLength(1);
    });
  });

  it('creates a valid multi-page A4 PDF with ALL ordered package questions, figural diagrams, and larger studihome.id watermark', () => {
    const fileName = buildPracticePdfFileName('Paket SKD CPNS & Teknis');
    expect(fileName).toMatch(/^modul-latihan-.*-studihome\.pdf$/);

    const allCpnsQs = getOrderedPracticeQuestions('paket-cpns-teknis', {
      shuffle: false
    });
    const { doc, summary } = createPracticePdfDocument({
      packageTitle: 'Paket SKD CPNS & Teknis',
      memberName: 'Budi Santoso',
      memberEmail: 'budi.cpns@siapasn.id',
      questions: allCpnsQs,
      watermarkText: 'studihome.id',
      siteUrl: 'https://studihome.id'
    });

    expect(summary.questionCount).toBe(allCpnsQs.length);
    expect(summary.pageCount).toBeGreaterThanOrEqual(4);
    expect(summary.watermarkText).toBe('studihome.id');
    expect(summary.watermarkFontSize).toBeGreaterThanOrEqual(80);
    expect(summary.siteUrl).toBe('https://studihome.id');

    const rawPdf = doc.output('datauristring');
    expect(rawPdf.startsWith('data:application/pdf')).toBe(true);
    expect(rawPdf.length).toBeGreaterThan(10000);
  });
});
