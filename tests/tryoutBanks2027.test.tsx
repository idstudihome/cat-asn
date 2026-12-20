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
import { PPPK_GURU_2027_PAKET_B } from '../src/data/pppkGuru2027PaketBBank';
import {
  SKB_CPNS_GURU_2026_ALL,
  SKB_CPNS_GURU_2026_PAKET_A,
  SKB_CPNS_GURU_2026_PAKET_B
} from '../src/data/skbCpnsGuru2026Bank';
import { SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026 } from '../src/data/skbNakesPerawat2026Bank';
import { SKB_PPPK_BIDAN_2026 } from '../src/data/skbNakesBidan2026Bank';
import { SKB_PPPK_RADIOGRAFER_2026 } from '../src/data/skbNakesRadiografer2026Bank';
import { PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026 } from '../src/data/pppkNakesManSosWaw2026Bank';
import { PACKAGES_2027, getQuestionsForPackage2027 } from '../src/data/bank2027';
import { evaluateBknAttemptResult } from '../src/engine/bknCompliance2027';
import { getExamCardDetailMeta } from '../src/utils/examDetailMeta';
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

  it('memuat 145 soal PPPK Guru 2027 Paket B lengkap dengan 2 blok resmi (135 + 10) dan isolasi penuh di Latihan Guru', () => {
    expect(PPPK_GURU_2027_PAKET_B).toHaveLength(145);
    const teknis = PPPK_GURU_2027_PAKET_B.filter(q => q.subTrack === 'TEKNIS');
    const manajerial = PPPK_GURU_2027_PAKET_B.filter(q => q.subTrack === 'MANAJERIAL');
    const sosiokultural = PPPK_GURU_2027_PAKET_B.filter(q => q.subTrack === 'SOSIOKULTURAL');
    const wawancara = PPPK_GURU_2027_PAKET_B.filter(q => q.subTrack === 'WAWANCARA');

    expect(teknis).toHaveLength(90);
    expect(manajerial).toHaveLength(25);
    expect(sosiokultural).toHaveLength(20);
    expect(wawancara).toHaveLength(10);

    for (const q of teknis) {
      expect(q.options).toHaveLength(5);
      expect([...q.options.map(o => o.score ?? 0)].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5]);
    }
    for (const q of [...manajerial, ...sosiokultural, ...wawancara]) {
      expect(q.options).toHaveLength(4);
      expect([...q.options.map(o => o.score ?? 0)].sort((a, b) => a - b)).toEqual([1, 2, 3, 4]);
    }

    for (const q of PPPK_GURU_2027_PAKET_B) {
      const combined = [
        q.stem,
        q.topic,
        q.explanation || '',
        q.tip || '',
        ...q.options.map(o => o.text)
      ].join(' ');
      expect(combined).not.toMatch(/belajarbro|scribd/i);
      expect(combined).not.toMatch(/\b(?:opsi|pilihan|jawaban)\s+[A-E]\b/i);
    }

    const paketBQuestions = getQuestionsForPackage2027('pppk-guru-paket-b-2027');
    expect(paketBQuestions.map(q => q.code)).toEqual(
      PPPK_GURU_2027_PAKET_B.map(q => q.code)
    );

    const attempt = startLocalAttempt('pppk-guru-paket-b-2027');
    expect(attempt.package_id).toBe('pppk-guru-paket-b-2027');
    expect(attempt.questions).toHaveLength(145);
    expect(attempt.exam_blocks).toBeDefined();
    expect(attempt.exam_blocks).toHaveLength(2);
    expect(attempt.exam_blocks![0].id).toBe('kompetensi');
    expect(attempt.exam_blocks![0].endIndex - attempt.exam_blocks![0].startIndex + 1).toBe(135);
    expect(attempt.exam_blocks![0].durationSeconds).toBe(7200);
    expect(attempt.exam_blocks![1].id).toBe('wawancara');
    expect(attempt.exam_blocks![1].endIndex - attempt.exam_blocks![1].startIndex + 1).toBe(10);
    expect(attempt.exam_blocks![1].durationSeconds).toBe(600);

    const guruCodes = new Set(
      getOrderedPracticeQuestions('paket-pppk-guru-bidang', { shuffle: false }).map(q => q.code)
    );
    const cpnsCodes = new Set(
      getOrderedPracticeQuestions('paket-cpns-teknis', { shuffle: false }).map(q => q.code)
    );
    const nakesCodes = new Set(
      getOrderedPracticeQuestions('paket-pppk-nakes', { shuffle: false }).map(q => q.code)
    );
    const nonGuruCodes = new Set(
      getOrderedPracticeQuestions('paket-non-guru', { shuffle: false }).map(q => q.code)
    );

    for (const q of PPPK_GURU_2027_PAKET_B) {
      expect(guruCodes.has(q.code)).toBe(true);
      expect(cpnsCodes.has(q.code)).toBe(false);
      expect(nakesCodes.has(q.code)).toBe(false);
      expect(nonGuruCodes.has(q.code)).toBe(false);
    }
  });

  it('memuat 200 soal SKB CAT CPNS Guru 2026/2027 (Paket A & B) biner +5/0, durasi 90 menit, ranking maks 500, dan terisolasi di jalur Guru', () => {
    expect(SKB_CPNS_GURU_2026_PAKET_A).toHaveLength(100);
    expect(SKB_CPNS_GURU_2026_PAKET_B).toHaveLength(100);
    expect(SKB_CPNS_GURU_2026_ALL).toHaveLength(200);

    const codesA = new Set(SKB_CPNS_GURU_2026_PAKET_A.map(q => q.code));
    const codesB = new Set(SKB_CPNS_GURU_2026_PAKET_B.map(q => q.code));
    for (const c of codesA) {
      expect(codesB.has(c)).toBe(false);
    }

    for (const q of SKB_CPNS_GURU_2026_ALL) {
      expect(q.options).toHaveLength(5);
      expect([...q.options.map(o => o.score ?? 0)].sort((a, b) => a - b)).toEqual([0, 0, 0, 0, 5]);
      const combined = [
        q.stem,
        q.topic,
        q.explanation || '',
        q.tip || '',
        ...q.options.map(o => o.text)
      ].join(' ');
      expect(combined).not.toMatch(/belajarbro|scribd/i);
      expect(combined).not.toMatch(/\b(?:opsi|pilihan|jawaban)\s+[A-E]\b/i);
    }

    for (const [pkgId, expectedList] of [
      ['skb-cpns-guru-paket-a', SKB_CPNS_GURU_2026_PAKET_A],
      ['skb-cpns-guru-paket-b', SKB_CPNS_GURU_2026_PAKET_B]
    ] as const) {
      const pkg = PACKAGES_2027.find(p => p.id === pkgId)!;
      expect(pkg).toBeDefined();
      const meta = getExamCardDetailMeta(pkg);
      expect(meta.durationMinutes).toBe(90);
      expect(meta.passingGradeLabel).toBe('Pemeringkatan (Maks 500)');

      const questions = getQuestionsForPackage2027(pkgId);
      expect(questions.map(q => q.code)).toEqual(expectedList.map(q => q.code));

      const attempt = startLocalAttempt(pkgId);
      expect(attempt.questions).toHaveLength(100);
      const durationSec = Math.round(
        (Date.parse(attempt.expires_at) - Date.parse(attempt.started_at)) / 1000
      );
      expect(durationSec).toBe(5400);

      const res = evaluateBknAttemptResult(attempt, expectedList);
      expect(res.maximum).toBe(500);
      expect(res.ranking_mode).toBe(true);
      expect(res.passed).toBeNull();
    }

    const guruCodes = new Set(
      getOrderedPracticeQuestions('paket-pppk-guru-bidang', { shuffle: false }).map(q => q.code)
    );
    const cpnsCodes = new Set(
      getOrderedPracticeQuestions('paket-cpns-teknis', { shuffle: false }).map(q => q.code)
    );
    const nakesCodes = new Set(
      getOrderedPracticeQuestions('paket-pppk-nakes', { shuffle: false }).map(q => q.code)
    );
    const nonGuruCodes = new Set(
      getOrderedPracticeQuestions('paket-non-guru', { shuffle: false }).map(q => q.code)
    );

    for (const q of SKB_CPNS_GURU_2026_ALL) {
      expect(guruCodes.has(q.code)).toBe(true);
      expect(cpnsCodes.has(q.code)).toBe(false);
      expect(nakesCodes.has(q.code)).toBe(false);
      expect(nonGuruCodes.has(q.code)).toBe(false);
    }
  });

  it('memuat 300 soal SKB CAT / Teknis PPPK Nakes 2026/2027 (Perawat, Bidan, Radiografer) biner +5/0, durasi 90 menit, ranking maks 500, dan terisolasi di jalur Nakes', () => {
    const nakesAll = [
      ...SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026,
      ...SKB_PPPK_BIDAN_2026,
      ...SKB_PPPK_RADIOGRAFER_2026
    ];

    expect(SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026).toHaveLength(100);
    expect(SKB_PPPK_BIDAN_2026).toHaveLength(100);
    expect(SKB_PPPK_RADIOGRAFER_2026).toHaveLength(100);
    expect(nakesAll).toHaveLength(300);

    const uniqueCodes = new Set(nakesAll.map(q => q.code));
    expect(uniqueCodes.size).toBe(300);

    for (const q of nakesAll) {
      expect(q.options).toHaveLength(5);
      expect([...q.options.map(o => o.score ?? 0)].sort((a, b) => a - b)).toEqual([0, 0, 0, 0, 5]);
      const combined = [
        q.stem,
        q.topic,
        q.explanation || '',
        q.tip || '',
        ...q.options.map(o => o.text)
      ].join(' ');
      expect(combined).not.toMatch(/belajarbro|scribd/i);
      expect(combined).not.toMatch(/\b(?:opsi|pilihan|jawaban)\s+[A-E]\b/i);
    }

    const specs = [
      {
        id: 'skb-nakes-perawat-2027',
        list: SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026,
        expectedCounts: ['30 soal', '70 soal']
      },
      {
        id: 'skb-nakes-bidan-2027',
        list: SKB_PPPK_BIDAN_2026,
        expectedCounts: ['24 soal', '76 soal']
      },
      {
        id: 'skb-nakes-radiografer-2027',
        list: SKB_PPPK_RADIOGRAFER_2026,
        expectedCounts: ['18 soal', '82 soal']
      }
    ] as const;

    for (const spec of specs) {
      const pkg = PACKAGES_2027.find(p => p.id === spec.id)!;
      expect(pkg).toBeDefined();
      const meta = getExamCardDetailMeta(pkg);
      expect(meta.durationMinutes).toBe(90);
      expect(meta.passingGradeLabel).toBe('Pemeringkatan (Maks 500)');
      expect(meta.materials.map(m => m.countLabel)).toEqual(spec.expectedCounts);

      const questions = getQuestionsForPackage2027(spec.id);
      expect(questions.map(q => q.code)).toEqual(spec.list.map(q => q.code));

      const attempt = startLocalAttempt(spec.id);
      expect(attempt.questions).toHaveLength(100);
      const durationSec = Math.round(
        (Date.parse(attempt.expires_at) - Date.parse(attempt.started_at)) / 1000
      );
      expect(durationSec).toBe(5400);

      const res = evaluateBknAttemptResult(attempt, spec.list);
      expect(res.maximum).toBe(500);
      expect(res.ranking_mode).toBe(true);
      expect(res.passed).toBeNull();
      expect(res.pg_summary).toContain('Nakes');
    }

    const nakesCodes = new Set(
      getOrderedPracticeQuestions('paket-pppk-nakes', { shuffle: false }).map(q => q.code)
    );
    const cpnsCodes = new Set(
      getOrderedPracticeQuestions('paket-cpns-teknis', { shuffle: false }).map(q => q.code)
    );
    const guruCodes = new Set(
      getOrderedPracticeQuestions('paket-pppk-guru-bidang', { shuffle: false }).map(q => q.code)
    );
    const nonGuruCodes = new Set(
      getOrderedPracticeQuestions('paket-non-guru', { shuffle: false }).map(q => q.code)
    );

    for (const q of nakesAll) {
      expect(nakesCodes.has(q.code)).toBe(true);
      expect(cpnsCodes.has(q.code)).toBe(false);
      expect(guruCodes.has(q.code)).toBe(false);
      expect(nonGuruCodes.has(q.code)).toBe(false);
    }
  });

  it('memuat 55 soal Pelengkap Manajerial, Soskul & Wawancara PPPK Nakes (RS & Puskesmas) skala 1–4, 2 blok (45m+10m), maks 220, dan terisolasi di jalur Nakes', () => {
    expect(PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026).toHaveLength(55);
    expect(
      PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026.filter(q => q.subTrack === 'MANAJERIAL')
    ).toHaveLength(25);
    expect(
      PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026.filter(q => q.subTrack === 'SOSIOKULTURAL')
    ).toHaveLength(20);
    expect(
      PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026.filter(q => q.subTrack === 'WAWANCARA')
    ).toHaveLength(10);

    const uniqueCodes = new Set(PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026.map(q => q.code));
    expect(uniqueCodes.size).toBe(55);

    for (const q of PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026) {
      expect(q.options).toHaveLength(4);
      expect([...q.options.map(o => o.score ?? 0)].sort((a, b) => a - b)).toEqual([1, 2, 3, 4]);
      const combined = [
        q.stem,
        q.topic,
        q.explanation || '',
        q.tip || '',
        ...q.options.map(o => o.text)
      ].join(' ');
      expect(combined).not.toMatch(/belajarbro|scribd/i);
      expect(combined).not.toMatch(/\b(?:opsi|pilihan|jawaban)\s+[A-E]\b|\badalah\s+[A-E]\b/i);
    }

    const pkg = PACKAGES_2027.find(p => p.id === 'pppk-nakes-mansoswaw-2027')!;
    expect(pkg).toBeDefined();
    expect(pkg.exam_track).toBe('PPPK');
    expect(pkg.count).toBe(55);
    expect(pkg.duration).toBe(3300);

    const meta = getExamCardDetailMeta(pkg);
    expect(meta.durationMinutes).toBe(55);
    expect(meta.passingGradeLabel).toBe('Pemeringkatan (Maks 220)');
    expect(meta.materials.map(m => m.countLabel)).toEqual([
      '25 soal',
      '20 soal',
      '10 soal'
    ]);

    const questions = getQuestionsForPackage2027('pppk-nakes-mansoswaw-2027');
    expect(questions.map(q => q.code)).toEqual(
      PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026.map(q => q.code)
    );

    const attempt = startLocalAttempt('pppk-nakes-mansoswaw-2027');
    expect(attempt.questions).toHaveLength(55);
    expect(attempt.exam_blocks).toBeDefined();
    expect(attempt.exam_blocks).toHaveLength(2);
    expect(attempt.exam_blocks![0].id).toBe('kompetensi');
    expect(attempt.exam_blocks![0].endIndex - attempt.exam_blocks![0].startIndex + 1).toBe(45);
    expect(attempt.exam_blocks![0].durationSeconds).toBe(2700);
    expect(attempt.exam_blocks![1].id).toBe('wawancara');
    expect(attempt.exam_blocks![1].endIndex - attempt.exam_blocks![1].startIndex + 1).toBe(10);
    expect(attempt.exam_blocks![1].durationSeconds).toBe(600);

    const res = evaluateBknAttemptResult(attempt, PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026);
    expect(res.maximum).toBe(220);
    expect(res.ranking_mode).toBe(true);
    expect(res.passed).toBeNull();
    expect(res.subtest_max?.MANAJERIAL).toBe(100);
    expect(res.subtest_max?.SOSIOKULTURAL).toBe(80);
    expect(res.subtest_max?.WAWANCARA).toBe(40);
    expect(res.pg_summary).toContain('Maks 220');

    const nakesCodes = new Set(
      getOrderedPracticeQuestions('paket-pppk-nakes', { shuffle: false }).map(q => q.code)
    );
    const cpnsCodes = new Set(
      getOrderedPracticeQuestions('paket-cpns-teknis', { shuffle: false }).map(q => q.code)
    );
    const guruCodes = new Set(
      getOrderedPracticeQuestions('paket-pppk-guru-bidang', { shuffle: false }).map(q => q.code)
    );
    const nonGuruCodes = new Set(
      getOrderedPracticeQuestions('paket-non-guru', { shuffle: false }).map(q => q.code)
    );

    for (const q of PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026) {
      expect(nakesCodes.has(q.code)).toBe(true);
      expect(cpnsCodes.has(q.code)).toBe(false);
      expect(guruCodes.has(q.code)).toBe(false);
      expect(nonGuruCodes.has(q.code)).toBe(false);
    }
  });
});
