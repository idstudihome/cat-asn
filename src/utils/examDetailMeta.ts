import {
  CPNS_FORMATION_RULES,
  getCpnsDurationSeconds,
  isPppkTrack
} from '../engine/bknCompliance2027';
import type { CpnsFormationCategory, Package } from '../types';

export interface ExamMaterialRow {
  label: string;
  countLabel: string;
}

export interface ExamCardDetailMeta {
  durationMinutes: number;
  durationLabel: string;
  availableDatesLabel: string;
  totalQuestionsLabel: string;
  totalQuestionsShort: string;
  passingGradeLabel: string;
  description: string;
  materials: ExamMaterialRow[];
}

export const DEFAULT_EXAM_AVAILABILITY_RANGE = '01/04/2026 - 31/12/2027';

export function getPackageEffectiveMinutes(
  pkg: Package,
  cpnsFormation: CpnsFormationCategory = 'UMUM'
): number {
  const isPppk = isPppkTrack(pkg.exam_track, pkg.id);
  if (isPppk) {
    if (pkg.supports_two_stage_blocks && pkg.count === 145) {
      return 130;
    }
    return Math.max(1, Math.round(pkg.duration / 60));
  }
  if (pkg.official_format) {
    return Math.max(
      1,
      Math.round(getCpnsDurationSeconds(cpnsFormation, pkg.duration) / 60)
    );
  }
  return Math.max(1, Math.round(pkg.duration / 60));
}

export function getPackagePassingGradeDisplay(
  pkg: Package,
  cpnsFormation: CpnsFormationCategory = 'UMUM'
): string {
  const isPppk = isPppkTrack(pkg.exam_track, pkg.id);
  if (!isPppk && pkg.official_format) {
    const rule = CPNS_FORMATION_RULES[cpnsFormation];
    if (rule.cumulativeMin !== null) {
      return `${rule.cumulativeMin.toFixed(2)}`;
    }
    return '311.00';
  }
  if (isPppk) {
    return pkg.count === 145 ? 'Pemeringkatan (Maks 670)' : 'Pemeringkatan Terbaik';
  }
  if (pkg.id === 'twk-30') return '65.00';
  if (pkg.id === 'tiu-35') return '80.00';
  if (pkg.id === 'tkp-45') return '166.00';
  return 'Evaluasi Skor';
}

export function getPackageMaterialBreakdown(pkg: Package): ExamMaterialRow[] {
  const isPppk = isPppkTrack(pkg.exam_track, pkg.id);
  if (!isPppk && (pkg.id === 'simulasi-110' || pkg.count === 110)) {
    return [
      { label: 'Tes Wawasan Kebangsaan (TWK)', countLabel: '30 soal' },
      { label: 'Tes Intelegensi Umum (TIU)', countLabel: '35 soal' },
      { label: 'Tes Karakteristik Pribadi (TKP)', countLabel: '45 soal' }
    ];
  }

  if (isPppk && pkg.count === 145) {
    const teknisLabel =
      pkg.pppk_teknis_mode === 'GURU_SJT_1_5' || pkg.id === 'pppk-guru-2027'
        ? 'Kompetensi Teknis (SJT Pedagogik)'
        : 'Kompetensi Teknis';
    return [
      { label: teknisLabel, countLabel: '90 soal' },
      { label: 'Manajerial', countLabel: '25 soal' },
      { label: 'Sosial Kultural', countLabel: '20 soal' },
      { label: 'Wawancara (Blok 2)', countLabel: '10 soal' }
    ];
  }

  if (pkg.id === 'pppk-kompetensi-25') {
    return [
      { label: 'Kompetensi Teknis', countLabel: '10 soal' },
      { label: 'Manajerial & Sosial Kultural', countLabel: '10 soal' },
      { label: 'Wawancara (Blok 2)', countLabel: '5 soal' }
    ];
  }

  if (pkg.id === 'pppk-ke-pns-2027' || pkg.id === 'pppk-ke-pns-15') {
    return [
      { label: 'Regulasi & Alih Status ASN', countLabel: '12 soal' },
      { label: 'Manajerial & Sosial Kultural', countLabel: `${Math.max(1, pkg.count - 12)} soal` }
    ];
  }

  if (pkg.id === 'twk-30') {
    return [{ label: 'Tes Wawasan Kebangsaan (TWK)', countLabel: '30 soal' }];
  }
  if (pkg.id === 'tiu-35') {
    return [{ label: 'Tes Intelegensi Umum (TIU)', countLabel: '35 soal' }];
  }
  if (pkg.id === 'tkp-45') {
    return [{ label: 'Tes Karakteristik Pribadi (TKP)', countLabel: '45 soal' }];
  }
  if (pkg.id === 'latihan-100') {
    return [
      { label: 'Tes Wawasan Kebangsaan (TWK)', countLabel: '30 soal' },
      { label: 'Tes Intelegensi Umum (TIU)', countLabel: '35 soal' },
      { label: 'Tes Karakteristik Pribadi (TKP)', countLabel: '35 soal' }
    ];
  }

  return [
    { label: pkg.title, countLabel: `${pkg.count} soal` }
  ];
}

export function getExamCardDetailMeta(
  pkg: Package,
  cpnsFormation: CpnsFormationCategory = 'UMUM'
): ExamCardDetailMeta {
  const durationMinutes = getPackageEffectiveMinutes(pkg, cpnsFormation);
  return {
    durationMinutes,
    durationLabel: `${durationMinutes} menit`,
    availableDatesLabel: DEFAULT_EXAM_AVAILABILITY_RANGE,
    totalQuestionsLabel: `${pkg.count} soal`,
    totalQuestionsShort: `${pkg.count}`,
    passingGradeLabel: getPackagePassingGradeDisplay(pkg, cpnsFormation),
    description: pkg.description || pkg.title,
    materials: getPackageMaterialBreakdown(pkg)
  };
}
