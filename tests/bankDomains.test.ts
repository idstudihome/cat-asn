import { describe, expect, it } from 'vitest';
import {
  classifyQuestionPrimaryDomain,
  computeQuestionDomainStats,
  DOMAIN_DEFAULT_MODULE_IDS,
  DOMAIN_DEFAULT_REGULATION,
  domainIdToTrackType,
  getDomainForPackageCode,
  getQuestionDomainLabel,
  isCrossDomainModuleConflict,
  QUESTION_DOMAINS,
  questionMatchesDomain,
  resolveDomainDefaultsForCreation,
  resolvePackageDomainId,
  toDbTrackId
} from '../src/engine/bankDomains';
import { ADMIN_DUAL_MODE_QUESTIONS } from '../src/data/dualModeBanks';
import { getOrderedPracticeQuestions } from '../src/data/memberPracticeBanks';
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

  it('memetakan Kategori Bank Soal (Bidang) paket 6 domain, konflik modul lintas bidang, dan filter soal latihan dengan aman SQL', () => {
    expect(
      resolvePackageDomainId({
        id: 'pkg-05',
        packageCode: 'PKG-05',
        trackType: 'ukom_nakes',
        bankTrackId: 'PPPK_NAKES'
      })
    ).toBe('UKOM_NAKES');
    expect(
      resolvePackageDomainId({
        id: 'pkg-06',
        packageCode: 'PKG-06',
        trackType: 'kedinasan',
        bankTrackId: 'CPNS_UMUM'
      })
    ).toBe('SEKOLAH_KEDINASAN');
    expect(domainIdToTrackType('UKOM_NAKES')).toBe('ukom_nakes');
    expect(domainIdToTrackType('SEKOLAH_KEDINASAN')).toBe('kedinasan');
    expect(toDbTrackId('UKOM_NAKES')).toBe('PPPK_NAKES');
    expect(toDbTrackId('SEKOLAH_KEDINASAN')).toBe('CPNS_UMUM');
    expect(DOMAIN_DEFAULT_REGULATION.UKOM_NAKES).toContain('UKOM Nakes');
    expect(DOMAIN_DEFAULT_REGULATION.SEKOLAH_KEDINASAN).toContain('406/2026');

    expect(
      isCrossDomainModuleConflict('UKOM_NAKES', DOMAIN_DEFAULT_MODULE_IDS.UKOM_NAKES)
    ).toBe(false);
    expect(isCrossDomainModuleConflict('UKOM_NAKES', ['simulasi-110'])).toBe(true);
    expect(
      isCrossDomainModuleConflict(
        'SEKOLAH_KEDINASAN',
        DOMAIN_DEFAULT_MODULE_IDS.SEKOLAH_KEDINASAN
      )
    ).toBe(false);
    expect(
      isCrossDomainModuleConflict('SEKOLAH_KEDINASAN', ['pppk-nakes-2027'])
    ).toBe(true);

    const ukomPractice = getOrderedPracticeQuestions('pkg-05', {
      shuffle: false,
      bankTrackId: 'PPPK_NAKES',
      domainId: 'UKOM_NAKES'
    });
    expect(ukomPractice.length).toBeGreaterThan(200);
    expect(
      ukomPractice.some(q =>
        ['MANAJERIAL', 'SOSIOKULTURAL', 'WAWANCARA'].includes(
          String(q.subTrack || '').toUpperCase()
        )
      )
    ).toBe(false);

    const kedPractice = getOrderedPracticeQuestions('pkg-06', {
      shuffle: false,
      bankTrackId: 'CPNS_UMUM',
      domainId: 'SEKOLAH_KEDINASAN'
    });
    expect(kedPractice.length).toBeGreaterThan(300);
    expect(
      kedPractice.some(q =>
        ['TEKNIS', 'MANAJERIAL', 'SOSIOKULTURAL', 'WAWANCARA'].includes(
          String(q.subTrack || '').toUpperCase()
        )
      )
    ).toBe(false);
  });
});

