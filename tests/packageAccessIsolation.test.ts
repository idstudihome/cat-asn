// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_SALES_PACKAGES_2027,
  getSalesPackages,
  saveSalesPackages
} from '../src/engine/localCatStorage';
import { PACKAGES_2027 } from '../src/data/bank2027';
import {
  getOrderedPracticeQuestions,
  getOrderedSimulationPackages,
  getPackagePracticeMeta,
  mapSalesPackageToTrack
} from '../src/data/memberPracticeBanks';
import type { SalesPackage2027 } from '../src/types';

const CPNS_ONLY_MODULE_IDS = new Set([
  'simulasi-110',
  'skd-cpns-paket-a',
  'skd-cpns-paket-b',
  'twk-30',
  'tiu-35',
  'tkp-45',
  'latihan-100'
]);

const PPPK_ONLY_MODULE_IDS = new Set([
  'pppk-guru-2027',
  'pppk-guru-paket-2',
  'pppk-guru-paket-b-2027',
  'skb-cpns-guru-paket-a',
  'skb-cpns-guru-paket-b',
  'pppk-nakes-2027',
  'pppk-nakes-paket-2',
  'skb-nakes-perawat-2027',
  'skb-nakes-bidan-2027',
  'skb-nakes-radiografer-2027',
  'pppk-nakes-mansoswaw-2027',
  'non-guru-ke-asn-2027',
  'teknis-lainnya-2027',
  'pppk-resmi-145',
  'pppk-kompetensi-25'
]);

describe('Isolasi Paket, Hak Akses Bidang & Regulasi CAT 2027', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('DEFAULT_SALES_PACKAGES_2027 memisahkan modul CPNS dan PPPK secara ketat tanpa bocor lintas bidang', () => {
    const byId = new Map(DEFAULT_SALES_PACKAGES_2027.map(p => [p.id, p]));
    const cpns = byId.get('pkg-01');
    const guru = byId.get('pkg-02');
    const nakes = byId.get('pkg-03');
    const nonGuru = byId.get('pkg-04');
    const ukom = byId.get('pkg-05');
    const kedinasan = byId.get('pkg-06');

    expect(cpns?.bankTrackId).toBe('CPNS_UMUM');
    expect(guru?.bankTrackId).toBe('PPPK_GURU');
    expect(nakes?.bankTrackId).toBe('PPPK_NAKES');
    expect(nonGuru?.bankTrackId).toBe('PPPK_NONGURU_TEKNIS');
    expect(ukom?.bankTrackId).toBe('PPPK_NAKES');
    expect(kedinasan?.bankTrackId).toBe('CPNS_UMUM');

    // CPNS & Kedinasan tidak boleh memuat modul PPPK
    for (const pkg of [cpns, kedinasan]) {
      for (const mid of pkg?.examPackageIds || []) {
        expect(PPPK_ONLY_MODULE_IDS.has(mid)).toBe(false);
      }
    }

    // Semua paket PPPK & UKOM Nakes tidak boleh memuat modul SKD CPNS
    for (const pkg of [guru, nakes, nonGuru, ukom]) {
      expect(pkg).toBeDefined();
      for (const mid of pkg?.examPackageIds || []) {
        expect(CPNS_ONLY_MODULE_IDS.has(mid)).toBe(false);
      }
    }

    // Modul inti masing-masing bidang wajib ada di paketnya sendiri
    expect(guru?.examPackageIds).toContain('pppk-guru-2027');
    expect(guru?.examPackageIds).not.toContain('pppk-nakes-2027');
    expect(nakes?.examPackageIds).toContain('pppk-nakes-2027');
    expect(nakes?.examPackageIds).not.toContain('pppk-guru-2027');
    expect(nonGuru?.examPackageIds).toContain('non-guru-ke-asn-2027');
    expect(nonGuru?.examPackageIds).toContain('teknis-lainnya-2027');
    expect(cpns?.examPackageIds).toContain('simulasi-110');
    expect(ukom?.examPackageIds).toContain('skb-nakes-perawat-2027');
    expect(kedinasan?.examPackageIds).toContain('skd-cpns-paket-a');
  });

  it('getOrderedSimulationPackages menolak fallback bocor saat paket kosong atau undefined', () => {
    expect(getOrderedSimulationPackages(undefined, PACKAGES_2027)).toEqual([]);

    const emptyPkg: SalesPackage2027 = {
      ...DEFAULT_SALES_PACKAGES_2027[0],
      examPackageIds: []
    };
    expect(getOrderedSimulationPackages(emptyPkg, PACKAGES_2027)).toEqual([]);

    const unknownPkg: SalesPackage2027 = {
      ...DEFAULT_SALES_PACKAGES_2027[0],
      examPackageIds: ['modul-tidak-ada']
    };
    expect(getOrderedSimulationPackages(unknownPkg, PACKAGES_2027)).toEqual([]);
  });

  it('mapSalesPackageToTrack, getOrderedPracticeQuestions, dan metadata menghormati bankTrackId pilihan Admin', () => {
    const customNakesMapped: SalesPackage2027 = {
      ...DEFAULT_SALES_PACKAGES_2027[0],
      id: 'paket-pppk-guru-bidang',
      bankTrackId: 'PPPK_NAKES',
      regulationLabel: 'Seleksi Kompetensi PPPK Tenaga Kesehatan · Uji Custom'
    };

    expect(mapSalesPackageToTrack(customNakesMapped.id, customNakesMapped)).toBe(
      'PPPK_NAKES'
    );

    const meta = getPackagePracticeMeta(customNakesMapped);
    expect(meta.trackId).toBe('PPPK_NAKES');
    expect(meta.frSubtitle).toBe(
      'Seleksi Kompetensi PPPK Tenaga Kesehatan · Uji Custom'
    );

    const nakesDefaultPool = getOrderedPracticeQuestions('paket-pppk-nakes', {
      shuffle: false
    });
    const remappedPool = getOrderedPracticeQuestions('paket-pppk-guru-bidang', {
      shuffle: false,
      bankTrackId: 'PPPK_NAKES'
    });
    expect(remappedPool.map(q => q.code)).toEqual(
      nakesDefaultPool.map(q => q.code)
    );

    // Pastikan persistensi saveSalesPackages mempertahankan bankTrackId (termasuk resolusi legacy ID)
    const savedList = getSalesPackages().map(p =>
      p.id === 'pkg-04'
        ? { ...p, bankTrackId: 'CPNS_UMUM' as const }
        : p
    );
    saveSalesPackages(savedList);
    expect(mapSalesPackageToTrack('pkg-04')).toBe('CPNS_UMUM');
    expect(mapSalesPackageToTrack('paket-non-guru')).toBe('CPNS_UMUM');
  });

  it('format paket regulasi CAT 2027 akurat: SKD CPNS 110 soal/100m & Seleksi Kompetensi PPPK 145 soal (120m+10m)', () => {
    const cpnsFull = PACKAGES_2027.find(p => p.id === 'simulasi-110');
    expect(cpnsFull?.count).toBe(110);
    expect(cpnsFull?.duration).toBe(6000);
    expect(cpnsFull?.exam_track).toBe('CPNS');

    for (const pppkId of [
      'pppk-guru-2027',
      'pppk-nakes-2027',
      'non-guru-ke-asn-2027',
      'teknis-lainnya-2027'
    ]) {
      const mod = PACKAGES_2027.find(p => p.id === pppkId);
      expect(mod?.count).toBe(145);
      expect(mod?.duration).toBe(7200);
      expect(mod?.supports_two_stage_blocks).toBe(true);
    }
  });

  it('migrasi schema v11 ke v18 mengupgrade katalog ke 6 paket bersih & membersihkan examPackageIds lama yang bocor lintas bidang', () => {
    const legacyPackages = DEFAULT_SALES_PACKAGES_2027.map(p => {
      if (p.id === 'pkg-02') {
        return {
          ...p,
          id: 'paket-pppk-guru-bidang',
          bankTrackId: undefined,
          examPackageIds: ['pppk-guru-2027', 'tkp-45']
        };
      }
      if (p.id === 'pkg-04') {
        return {
          ...p,
          id: 'paket-non-guru',
          bankTrackId: undefined,
          examPackageIds: ['simulasi-110', 'tkp-45', 'non-guru-ke-asn-2027']
        };
      }
      return p;
    });

    window.localStorage.setItem(
      'cat_siap_asn_2027_v1',
      JSON.stringify({
        schemaVersion: 11,
        salesPackages: legacyPackages
      })
    );

    const migrated = getSalesPackages();
    expect(migrated).toHaveLength(6);
    const migratedGuru = migrated.find(p => p.id === 'pkg-02');
    const migratedNonGuru = migrated.find(p => p.id === 'pkg-04');

    expect(migratedGuru?.bankTrackId).toBe('PPPK_GURU');
    expect(migratedGuru?.examPackageIds).not.toContain('tkp-45');

    expect(migratedNonGuru?.bankTrackId).toBe('PPPK_NONGURU_TEKNIS');
    expect(migratedNonGuru?.examPackageIds).not.toContain('simulasi-110');
    expect(migratedNonGuru?.examPackageIds).not.toContain('tkp-45');
  });
});
