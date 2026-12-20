// @vitest-environment jsdom
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  SKD_CPNS_KEPMEN674_ALL,
  SKD_CPNS_KEPMEN674_PAKET_A,
  SKD_CPNS_KEPMEN674_PAKET_B
} from '../src/data/skdCpnsKepmen674Bank';
import { PPPK_KEPMEN_2027_BANK } from '../src/data/pppkKepmen2027Bank';
import { PACKAGES_2027, getQuestionsForPackage2027 } from '../src/data/bank2027';
import {
  getOrderedPracticeQuestions,
  getOrderedSimulationPackages
} from '../src/data/memberPracticeBanks';
import {
  DEFAULT_SALES_PACKAGES_2027,
  startLocalAttempt
} from '../src/engine/localCatStorage';
import { SscasnQuestionBody } from '../src/components/SscasnExamView';
import MemberLatihanView from '../src/components/MemberLatihanView';
import type { Question } from '../src/types';

describe('Database Bank Soal Tryout Kepmen 674 (220 SKD) & PPPK (62 Soal) + Multi-Tryout per Bidang', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('memuat 220 soal SKD CPNS Kepmen 674 (110 Paket A + 110 Paket B) lengkap dengan 12 PNG figural di public/', () => {
    expect(SKD_CPNS_KEPMEN674_PAKET_A).toHaveLength(110);
    expect(SKD_CPNS_KEPMEN674_PAKET_B).toHaveLength(110);
    expect(SKD_CPNS_KEPMEN674_ALL).toHaveLength(220);

    const checkPacketComposition = (items: Question[]) => {
      expect(items.filter(q => q.category === 'TWK')).toHaveLength(30);
      expect(items.filter(q => q.category === 'TIU')).toHaveLength(35);
      expect(items.filter(q => q.category === 'TKP')).toHaveLength(45);
    };

    checkPacketComposition(SKD_CPNS_KEPMEN674_PAKET_A);
    checkPacketComposition(SKD_CPNS_KEPMEN674_PAKET_B);

    const codesA = new Set(SKD_CPNS_KEPMEN674_PAKET_A.map(q => q.code));
    const codesB = new Set(SKD_CPNS_KEPMEN674_PAKET_B.map(q => q.code));
    for (const c of codesA) {
      expect(codesB.has(c)).toBe(false);
    }

    const withImages = SKD_CPNS_KEPMEN674_ALL.filter(q => Boolean(q.imageUrl));
    expect(withImages).toHaveLength(12);
    for (const item of withImages) {
      expect(item.imageUrl).toMatch(/^\/assets\/aistudio\/SKD26B?-TIU-03[0-5]_/);
      expect(item.stem).not.toMatch(/\[.*Siap Render\]/i);
      const diskPath = join(process.cwd(), 'public', item.imageUrl!.replace(/^\//, ''));
      expect(existsSync(diskPath)).toBe(true);
    }
  });

  it('memuat 62 soal PPPK terkurasi skala 1-4 murni tanpa istilah BelajarBro/Scribd atau huruf opsi hardcoded', () => {
    expect(PPPK_KEPMEN_2027_BANK).toHaveLength(62);
    expect(PPPK_KEPMEN_2027_BANK.filter(q => q.subTrack === 'MANAJERIAL')).toHaveLength(33);
    expect(PPPK_KEPMEN_2027_BANK.filter(q => q.subTrack === 'SOSIOKULTURAL')).toHaveLength(15);
    expect(PPPK_KEPMEN_2027_BANK.filter(q => q.subTrack === 'WAWANCARA')).toHaveLength(14);

    for (const q of PPPK_KEPMEN_2027_BANK) {
      expect(q.options).toHaveLength(4);
      expect([...q.options.map(o => o.score ?? 0)].sort((a, b) => a - b)).toEqual([1, 2, 3, 4]);
      const combined = [
        q.stem,
        q.topic,
        q.explanation || '',
        q.tip || '',
        ...q.options.map(o => `${o.text} ${o.reason || ''}`)
      ].join(' ');
      expect(combined).not.toMatch(/belajarbro|scribd/i);
      expect(combined).not.toMatch(/\b(?:opsi|pilihan)\s+[A-E]\b|\badalah\s+[A-E]\b/i);
    }
  });

  it('menyediakan minimal 2 paket tryout resmi untuk setiap bidang tanpa bocor lintas bidang', () => {
    for (const salesPkg of DEFAULT_SALES_PACKAGES_2027) {
      const mods = getOrderedSimulationPackages(salesPkg, PACKAGES_2027);
      const examMods = mods.filter(m => m.mode === 'exam');
      expect(examMods.length).toBeGreaterThanOrEqual(2);

      const firstId = examMods[0].id;
      const secondId = examMods[1].id;
      const pool1 = getQuestionsForPackage2027(firstId);
      const pool2 = getQuestionsForPackage2027(secondId);

      expect(pool1.length).toBe(examMods[0].count);
      expect(pool2.length).toBe(examMods[1].count);
      // Pastikan Paket 1 & Paket 2/A bukan salinan identik urutan & soalnya
      expect(pool1.map(q => q.code)).not.toEqual(pool2.map(q => q.code));
    }
  });

  it('mempertahankan diagram PNG figural saat Tryout SKD Paket A & B dimulai secara aktif', () => {
    for (const pkgId of ['skd-cpns-paket-a', 'skd-cpns-paket-b']) {
      const attempt = startLocalAttempt(pkgId);
      expect(attempt.package_id).toBe(pkgId);
      const figuralImgs = attempt.questions.filter(q => Boolean(q.imageUrl));
      expect(figuralImgs).toHaveLength(6);
    }
  });

  it('menyertakan seluruh 220 SKD di Latihan CPNS & 62 PPPK di Latihan PPPK tersusun rapi per jenis soal', () => {
    const cpnsLatihan = getOrderedPracticeQuestions('paket-cpns-teknis', { shuffle: false });
    const cpnsCodes = new Set(cpnsLatihan.map(q => q.code));
    for (const q of SKD_CPNS_KEPMEN674_ALL) {
      expect(cpnsCodes.has(q.code)).toBe(true);
    }
    for (const q of PPPK_KEPMEN_2027_BANK) {
      expect(cpnsCodes.has(q.code)).toBe(false);
    }

    const guruLatihan = getOrderedPracticeQuestions('paket-pppk-guru-bidang', { shuffle: false });
    const guruCodes = new Set(guruLatihan.map(q => q.code));
    for (const q of PPPK_KEPMEN_2027_BANK) {
      if (q.testTrack === 'PPPK_GURU' || q.source_type === 'PPPK_KOMPETENSI_UMUM') {
        expect(guruCodes.has(q.code)).toBe(true);
      } else {
        expect(guruCodes.has(q.code)).toBe(false);
      }
    }

    const nakesLatihan = getOrderedPracticeQuestions('paket-pppk-nakes', { shuffle: false });
    const nakesCodes = new Set(nakesLatihan.map(q => q.code));
    for (const q of PPPK_KEPMEN_2027_BANK) {
      if (q.testTrack === 'PPPK_NAKES' || q.source_type === 'PPPK_KOMPETENSI_UMUM') {
        expect(nakesCodes.has(q.code)).toBe(true);
      } else {
        expect(nakesCodes.has(q.code)).toBe(false);
      }
    }

    const nonGuruLatihan = getOrderedPracticeQuestions('paket-non-guru', { shuffle: false });
    const nonGuruCodes = new Set(nonGuruLatihan.map(q => q.code));
    for (const q of PPPK_KEPMEN_2027_BANK) {
      if (q.source_type === 'PPPK_KOMPETENSI_UMUM') {
        expect(nonGuruCodes.has(q.code)).toBe(true);
      } else {
        expect(nonGuruCodes.has(q.code)).toBe(false);
      }
    }

    // Cek urutan kelompok jenis soal di CPNS Latihan: TWK -> TIU -> TKP
    const seq: string[] = [];
    for (const q of cpnsLatihan) {
      const k = q.subTrack || q.category;
      if (seq[seq.length - 1] !== k) seq.push(k);
    }
    expect(seq).toEqual(['TWK', 'TIU', 'TKP']);
  });

  it('merender gambar PNG figural di SscasnQuestionBody dan MemberLatihanView', () => {
    const sampleFigural = SKD_CPNS_KEPMEN674_PAKET_A.find(q => q.code === 'SKD26-TIU-030')!;
    expect(sampleFigural).toBeDefined();

    render(
      <SscasnQuestionBody
        q={sampleFigural}
        picked=""
        disabled={false}
        onPick={() => {}}
      />
    );
    const img = screen.getByRole('img', { name: /SKD26-TIU-030/i });
    expect(img.getAttribute('src')).toBe(sampleFigural.imageUrl);
    cleanup();

    const cpnsSales = DEFAULT_SALES_PACKAGES_2027.find(p => p.id === 'paket-cpns-teknis')!;
    render(
      <MemberLatihanView
        orderedPackage={cpnsSales}
        allSalesPackages={DEFAULT_SALES_PACKAGES_2027}
        isAdmin={false}
        textScale="comfort"
        onStepTextScale={() => {}}
      />
    );
    expect(screen.getByTestId('latihan-question-stem')).toBeTruthy();
  });
});
