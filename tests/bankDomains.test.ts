import { describe, expect, it } from 'vitest';
import {
  classifyQuestionPrimaryDomain,
  computeQuestionDomainStats,
  getDomainForPackageCode,
  getQuestionDomainLabel,
  QUESTION_DOMAINS,
  questionMatchesDomain,
  resolveDomainDefaultsForCreation
} from '../src/engine/bankDomains';
import { ADMIN_DUAL_MODE_QUESTIONS } from '../src/data/dualModeBanks';
import { classifyQuestionSmart } from '../src/utils/questionClassifier';
import { getXlsTemplateFilename, buildQuestionsXlsTemplate } from '../src/utils/xlsQuestions';
import { TRACK_ANALYSIS_2027 } from '../src/data/bank2027';

describe('6 Bidang / Jenis Tes Smart Engine (termasuk UKOM Nakes & Sekolah Kedinasan)', () => {
  it('menyediakan tepat 6 bidang terstruktur dengan kontrak DB SQL aman (4 TrialTrackId)', () => {
    expect(QUESTION_DOMAINS.map(d => d.id)).toEqual([
      'CPNS_UMUM',
      'PPPK_GURU',
      'PPPK_NAKES',
      'PPPK_NONGURU_TEKNIS',
      'UKOM_NAKES',
      'SEKOLAH_KEDINASAN'
    ]);

    const allowedDbTracks = new Set([
      'CPNS_UMUM',
      'PPPK_GURU',
      'PPPK_NAKES',
      'PPPK_NONGURU_TEKNIS'
    ]);
    for (const meta of QUESTION_DOMAINS) {
      expect(allowedDbTracks.has(meta.dbTrackId)).toBe(true);
    }

    expect(getDomainForPackageCode('PKG-05')).toBe('UKOM_NAKES');
    expect(getDomainForPackageCode('PKG-06')).toBe('SEKOLAH_KEDINASAN');
    expect(getQuestionDomainLabel('UKOM_NAKES')).toBe('UKOM Nakes CBT');
    expect(getQuestionDomainLabel('SEKOLAH_KEDINASAN')).toBe('Sekolah Kedinasan');
  });

  it('memetakan soal KED25/KED26 ke PKG-06 dan UKOM24–26 ke PKG-05 secara presisi tanpa salah jalur', () => {
    const ukomItems = ADMIN_DUAL_MODE_QUESTIONS.filter(q =>
      q.code.startsWith('UKOM')
    );
    expect(ukomItems.length).toBeGreaterThanOrEqual(4);
    for (const q of ukomItems) {
      expect(classifyQuestionSmart(q).packageCode).toBe('PKG-05');
      expect(classifyQuestionPrimaryDomain(q)).toBe('UKOM_NAKES');
      expect(questionMatchesDomain(q, 'UKOM_NAKES')).toBe(true);
      expect(questionMatchesDomain(q, 'PPPK_GURU')).toBe(false);
    }

    const kedItems = ADMIN_DUAL_MODE_QUESTIONS.filter(q =>
      /^KED2[4-6]-/i.test(q.code)
    );
    expect(kedItems.length).toBeGreaterThanOrEqual(8);
    for (const q of kedItems) {
      expect(classifyQuestionSmart(q).packageCode).toBe('PKG-06');
      expect(classifyQuestionPrimaryDomain(q)).toBe('SEKOLAH_KEDINASAN');
      expect(questionMatchesDomain(q, 'SEKOLAH_KEDINASAN')).toBe(true);
      expect(questionMatchesDomain(q, 'PPPK_NAKES')).toBe(false);
    }
  });

  it('menghitung statistik 6 bidang secara akurat: UKOM mengecualikan ManSosWaw dan Kedinasan hanya memuat SKD TWK/TIU/TKP', () => {
    const stats = computeQuestionDomainStats(ADMIN_DUAL_MODE_QUESTIONS);

    expect(stats.UKOM_NAKES.direct).toBeGreaterThanOrEqual(4);
    expect(stats.UKOM_NAKES.shared).toBeGreaterThan(200);
    expect(stats.UKOM_NAKES.total).toBe(
      stats.UKOM_NAKES.direct + stats.UKOM_NAKES.shared
    );
    expect(stats.UKOM_NAKES.count2025).toBeGreaterThan(0);
    expect(stats.UKOM_NAKES.count2026).toBeGreaterThan(0);
    expect(stats.UKOM_NAKES.count2027).toBeGreaterThan(0);

    expect(stats.SEKOLAH_KEDINASAN.direct).toBeGreaterThanOrEqual(8);
    expect(stats.SEKOLAH_KEDINASAN.shared).toBeGreaterThan(300);
    expect(stats.SEKOLAH_KEDINASAN.total).toBe(
      stats.SEKOLAH_KEDINASAN.direct + stats.SEKOLAH_KEDINASAN.shared
    );
    expect(stats.SEKOLAH_KEDINASAN.count2025).toBeGreaterThan(0);
    expect(stats.SEKOLAH_KEDINASAN.count2026).toBeGreaterThan(0);
    expect(stats.SEKOLAH_KEDINASAN.count2027).toBeGreaterThan(0);

    // Pastikan tidak ada soal non-klinis Manajerial/Soskul/Wawancara masuk ke UKOM_NAKES
    const ukomPool = ADMIN_DUAL_MODE_QUESTIONS.filter(q =>
      questionMatchesDomain(q, 'UKOM_NAKES')
    );
    expect(
      ukomPool.some(q =>
        ['MANAJERIAL', 'SOSIOKULTURAL', 'WAWANCARA'].includes(
          String(q.subTrack || '').toUpperCase()
        )
      )
    ).toBe(false);

    // Pastikan tidak ada soal TEKNIS/ManSosWaw masuk ke SEKOLAH_KEDINASAN
    const kedPool = ADMIN_DUAL_MODE_QUESTIONS.filter(q =>
      questionMatchesDomain(q, 'SEKOLAH_KEDINASAN')
    );
    expect(
      kedPool.some(q =>
        ['TEKNIS', 'MANAJERIAL', 'SOSIOKULTURAL', 'WAWANCARA'].includes(
          String(q.subTrack || '').toUpperCase()
        )
      )
    ).toBe(false);
  });

  it('menghasilkan default pembuatan soal, template .xls, dan analisis TRACK_ANALYSIS_2027 lengkap 6 bidang', () => {
    const ukomDefaults = resolveDomainDefaultsForCreation('UKOM_NAKES');
    expect(ukomDefaults.packageCode).toBe('PKG-05');
    expect(ukomDefaults.dbTrackId).toBe('PPPK_NAKES');
    expect(ukomDefaults.codePrefix).toBe('UKOM');

    const kedDefaults = resolveDomainDefaultsForCreation('SEKOLAH_KEDINASAN');
    expect(kedDefaults.packageCode).toBe('PKG-06');
    expect(kedDefaults.dbTrackId).toBe('CPNS_UMUM');
    expect(kedDefaults.codePrefix).toBe('KED');

    expect(getXlsTemplateFilename('UKOM_NAKES', 'tryout', '2027')).toBe(
      'template-soal-ukom-nakes-tryout-2027.xls'
    );
    expect(buildQuestionsXlsTemplate('UKOM_NAKES', 'tryout', '2027')).toContain(
      'UKOM-001'
    );
    expect(getXlsTemplateFilename('SEKOLAH_KEDINASAN', 'practice', '2027')).toBe(
      'template-soal-sekolah-kedinasan-latihan-2027.xls'
    );
    expect(
      buildQuestionsXlsTemplate('SEKOLAH_KEDINASAN', 'practice', '2027')
    ).toContain('KepmenPANRB No. 406 Tahun 2026');

    expect(TRACK_ANALYSIS_2027.some(t => t.code === 'UKOM_NAKES')).toBe(true);
    expect(TRACK_ANALYSIS_2027.some(t => t.code === 'SEKOLAH_KEDINASAN')).toBe(true);
  });
});
