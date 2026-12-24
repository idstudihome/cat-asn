import type { PackageCode, SalesPackage2027, TrialTrackId } from '../types';

export const PACKAGE_CODES: PackageCode[] = [
  'PKG-01',
  'PKG-02',
  'PKG-03',
  'PKG-04',
  'PKG-05',
  'PKG-06'
];

/**
 * Pemetaan kompatibilitas agar order & akun member lama tetap aktif penuh
 * saat katalog beralih ke 6 paket bersih (PKG-01 s.d. PKG-06).
 */
export const LEGACY_TO_NEW_PACKAGE_ID: Record<string, string> = {
  'paket-cpns-teknis': 'pkg-01',
  'paket-pppk-guru-bidang': 'pkg-02',
  'paket-pppk-nakes': 'pkg-03',
  'paket-non-guru': 'pkg-04',
  'pkg-01': 'pkg-01',
  'pkg-02': 'pkg-02',
  'pkg-03': 'pkg-03',
  'pkg-04': 'pkg-04',
  'pkg-05': 'pkg-05',
  'pkg-06': 'pkg-06'
};

export const NEW_ID_TO_PACKAGE_CODE: Record<string, PackageCode> = {
  'pkg-01': 'PKG-01',
  'pkg-02': 'PKG-02',
  'pkg-03': 'PKG-03',
  'pkg-04': 'PKG-04',
  'pkg-05': 'PKG-05',
  'pkg-06': 'PKG-06',
  'paket-cpns-teknis': 'PKG-01',
  'paket-pppk-guru-bidang': 'PKG-02',
  'paket-pppk-nakes': 'PKG-03',
  'paket-non-guru': 'PKG-04'
};

export const PACKAGE_CODE_META: Record<
  PackageCode,
  {
    code: PackageCode;
    id: string;
    shortName: string;
    title: string;
    badge: string;
    bankTrackId: TrialTrackId;
    accentHex: string;
  }
> = {
  'PKG-01': {
    code: 'PKG-01',
    id: 'pkg-01',
    shortName: 'SKD CPNS',
    title: 'SKD CPNS 2026/2027',
    badge: 'Paling Laris',
    bankTrackId: 'CPNS_UMUM',
    accentHex: '#F59E0B'
  },
  'PKG-02': {
    code: 'PKG-02',
    id: 'pkg-02',
    shortName: 'Lengkap Guru',
    title: 'Lengkap Guru',
    badge: 'Pilihan Favorit',
    bankTrackId: 'PPPK_GURU',
    accentHex: '#F59E0B'
  },
  'PKG-03': {
    code: 'PKG-03',
    id: 'pkg-03',
    shortName: 'Lengkap Nakes',
    title: 'Lengkap Nakes',
    badge: 'Paling Lengkap',
    bankTrackId: 'PPPK_NAKES',
    accentHex: '#F59E0B'
  },
  'PKG-04': {
    code: 'PKG-04',
    id: 'pkg-04',
    shortName: 'PPPK Teknis',
    title: 'PPPK Teknis & Operasional',
    badge: 'Peluang Terbesar',
    bankTrackId: 'PPPK_NONGURU_TEKNIS',
    accentHex: '#F59E0B'
  },
  'PKG-05': {
    code: 'PKG-05',
    id: 'pkg-05',
    shortName: 'UKOM Nakes',
    title: 'UKOM Nakes CBT',
    badge: 'Rekomendasi STR',
    bankTrackId: 'PPPK_NAKES',
    accentHex: '#F59E0B'
  },
  'PKG-06': {
    code: 'PKG-06',
    id: 'pkg-06',
    shortName: 'Kedinasan 2027',
    title: 'Sekolah Kedinasan 2027',
    badge: 'Terpopuler 2027',
    bankTrackId: 'CPNS_UMUM',
    accentHex: '#F59E0B'
  }
};

export function resolvePackageIdWithLegacy(rawId?: string | null): string {
  const key = (rawId || '').trim().toLowerCase();
  if (!key) return '';
  return LEGACY_TO_NEW_PACKAGE_ID[key] || key;
}

export function resolvePackageCode(rawId?: string | null): PackageCode | null {
  const key = (rawId || '').trim().toLowerCase();
  if (!key) return null;
  if (key.startsWith('pkg-')) {
    const upper = key.toUpperCase() as PackageCode;
    if (PACKAGE_CODES.includes(upper)) return upper;
  }
  return NEW_ID_TO_PACKAGE_CODE[key] || null;
}

export function expandVerifiedPackageIdsWithLegacy(ids: string[]): string[] {
  const out = new Set<string>();
  ids.forEach(raw => {
    const clean = (raw || '').trim().toLowerCase();
    if (!clean) return;
    out.add(clean);
    const mapped = LEGACY_TO_NEW_PACKAGE_ID[clean];
    if (mapped) out.add(mapped);
  });
  return Array.from(out);
}

export const SIX_SALES_PACKAGES_2027: SalesPackage2027[] = [
  {
    id: 'pkg-01',
    packageCode: 'PKG-01',
    trackType: 'cpns_teknis',
    badge: 'Paling Laris',
    title: 'SKD CPNS 2026/2027',
    subtitle:
      '2 paket penuh SKD (TWK, TIU, TKP), visual figural & matriks 3×3 sesuai KepmenPANRB 674/2026.',
    cardSummary:
      '2 paket penuh SKD (TWK, TIU, TKP), visual figural & matriks 3×3 sesuai KepmenPANRB 674/2026.',
    targetFields:
      'Seluruh Formasi CPNS Pusat & Daerah · Lulusan SMA/D3/D4/S1 Semua Jurusan',
    originalPrice: 129000,
    discountPrice: 49000,
    promoPrice: 39000,
    qrisImageUrl: '',
    questionCountLabel: '2 Paket Penuh SKD 110 Soal + Visual Figural',
    passingGradeSummary:
      'TWK min. 65 · TIU min. 80 · TKP min. 166 (Total Maks 550 · 100 Menit).',
    bestStrategy:
      'Amankan skor tinggi TKP (45 soal) dan latih ketepatan visual figural serta matriks 3×3.',
    formationResearch2027:
      'Sesuai KepmenPANRB 674/2026 untuk seleksi SKD CPNS semua formasi dengan aset diagram figural asli.',
    folderSubtracks: [
      'SKD Paket A (110 Soal)',
      'SKD Paket B (110 Soal)',
      'Latihan TWK · TIU · TKP',
      'Figural & Matriks 3×3'
    ],
    features: [
      '2 paket penuh SKD CPNS (Paket A + Paket B × 110 soal)',
      '100% kisi-kisi KepmenPANRB 674/2026 + Adaptasi TIK',
      'Aset visual figural, analogi & matriks 3×3 tajam',
      'Pembahasan terstruktur + hitung ambang batas otomatis',
      'Akses latihan per subtes (TWK, TIU, TKP) bebas ulang'
    ],
    bankTrackId: 'CPNS_UMUM',
    demoTrackId: 'CPNS_UMUM',
    regulationLabel: 'SKD CPNS KepmenPANRB 674/2026 · 110 Soal (100m)',
    examPackageIds: [
      'simulasi-110',
      'skd-cpns-paket-a',
      'skd-cpns-paket-b',
      'cpns-fr-2024-set',
      'cpns-prediksi-2026-2027',
      'twk-30',
      'tiu-35',
      'tkp-45',
      'latihan-100'
    ]
  },
  {
    id: 'pkg-02',
    packageCode: 'PKG-02',
    trackType: 'pppk_guru_bidang',
    badge: 'Pilihan Favorit',
    title: 'Lengkap Guru',
    subtitle:
      'PPPK Guru (A+B × 145 soal SJT) & SKB CPNS Guru (A+B × 100 soal) update PermenPANRB 7/2026.',
    cardSummary:
      'PPPK Guru (A+B × 145 soal SJT) & SKB CPNS Guru (A+B × 100 soal) update PermenPANRB 7/2026.',
    targetFields:
      'Guru Kelas SD · Guru Mapel SMP/SMA/SMK · Lulusan PPG & Guru Honorer Negeri',
    originalPrice: 159000,
    discountPrice: 69000,
    promoPrice: 59000,
    qrisImageUrl: '',
    questionCountLabel: 'PPPK Guru A+B (145 Soal) & SKB Guru A+B (100 Soal)',
    passingGradeSummary:
      'PPPK Guru: SJT 1–5 + ManSosWaw 1–4 · SKB CPNS Guru: Biner +5/0 (Maks 500).',
    bestStrategy:
      'Kuasai studi kasus kelas berpusat pada siswa, asesmen diagnostik, dan pemetaan pedagogik TPACK.',
    formationResearch2027:
      'Menggabungkan paket lengkap PPPK Guru & SKB CPNS Guru sesuai update PermenPANRB 7/2026.',
    folderSubtracks: [
      'PPPK Guru Paket A (145 Soal)',
      'PPPK Guru Paket B (145 Soal)',
      'SKB CPNS Guru Paket A (100 Soal)',
      'SKB CPNS Guru Paket B (100 Soal)'
    ],
    features: [
      'PPPK Guru Paket A & B masing-masing 145 soal (SJT 1–5)',
      'SKB CPNS Guru Paket A & B masing-masing 100 soal (+5/0)',
      'Non-teknis Manajerial, Sosiokultural & Wawancara lengkap',
      'Update regulasi PermenPANRB 7/2026 & kasus pembelajaran',
      'Folder terpisah per jalur di dalam dasbor member'
    ],
    bankTrackId: 'PPPK_GURU',
    demoTrackId: 'PPPK_GURU',
    regulationLabel: 'PPPK Guru & SKB CPNS Guru · PermenPANRB 7/2026',
    examPackageIds: [
      'pppk-resmi-145',
      'pppk-guru-2027',
      'pppk-guru-paket-2',
      'pppk-guru-paket-b-2027',
      'pppk-guru-2024-2026-set',
      'skb-cpns-guru-paket-a',
      'skb-cpns-guru-paket-b',
      'pppk-ke-pns-2027'
    ]
  },
  {
    id: 'pkg-03',
    packageCode: 'PKG-03',
    trackType: 'pppk_nakes',
    badge: 'Paling Lengkap',
    title: 'Lengkap Nakes',
    subtitle:
      'Perawat, Bidan, Radiografer, Dokter, Apoteker + 55 non-teknis RS & Puskesmas.',
    cardSummary:
      'Perawat, Bidan, Radiografer, Dokter, Apoteker + 55 non-teknis RS & Puskesmas.',
    targetFields:
      'Perawat · Bidan · Radiografer · Dokter Umum · Dokter Gigi · Apoteker · RS & Puskesmas',
    originalPrice: 159000,
    discountPrice: 69000,
    promoPrice: 59000,
    qrisImageUrl: '',
    questionCountLabel: '6 Profesi Klinis + 55 Non-Teknis RS/Puskesmas',
    passingGradeSummary:
      'SKB/Teknis Nakes: Biner +5/0 (100 Soal · Maks 500) · Pelengkap ManSosWaw 55 Soal.',
    bestStrategy:
      'Prioritaskan keselamatan pasien (6 SKP), triase darurat, dan protokol klinis UU 17/2023.',
    formationResearch2027:
      'Dirancang untuk 6 profesi kesehatan utama dengan folder terpisah per profesi di dalam dasbor.',
    folderSubtracks: [
      'Perawat & Kesehatan Umum (100 Soal)',
      'Khusus Bidan (100 Soal)',
      'Radiografer Terampil (100 Soal)',
      'Dokter Umum · Gigi · Apoteker',
      'Non-Teknis RS/Puskesmas (55 Soal)'
    ],
    features: [
      'SKB Kesehatan Umum + Perawat (100 soal, 90 menit)',
      'SKB Khusus Bidan Ahli Pertama & Terampil (100 soal)',
      'SKB Khusus Radiografer Terampil (100 soal)',
      'Latihan Dokter Umum, Dokter Gigi & Apoteker',
      'Pelengkap 55 soal Manajerial, Soskul & Wawancara RS/Puskesmas'
    ],
    bankTrackId: 'PPPK_NAKES',
    demoTrackId: 'PPPK_NAKES',
    regulationLabel: 'SKB & PPPK Nakes · UU 17/2023 & PMK 19/2024',
    examPackageIds: [
      'pppk-resmi-145',
      'pppk-nakes-2027',
      'pppk-nakes-paket-2',
      'pppk-nakes-2024-2026-set',
      'skb-nakes-perawat-2027',
      'skb-nakes-bidan-2027',
      'skb-nakes-radiografer-2027',
      'pppk-nakes-mansoswaw-2027',
      'pppk-ke-pns-2027'
    ]
  },
  {
    id: 'pkg-04',
    packageCode: 'PKG-04',
    trackType: 'non_guru',
    badge: 'Peluang Terbesar',
    title: 'PPPK Teknis & Operasional',
    subtitle:
      '145 soal lengkap: Administrasi Perkantoran, Layanan Operasional, Manajerial & Wawancara.',
    cardSummary:
      '145 soal lengkap: Administrasi Perkantoran, Layanan Operasional, Manajerial & Wawancara.',
    targetFields:
      'Pengadministrasi Perkantoran · Penata/Pengelola/Operator Layanan Operasional (SMA/D3/S1)',
    originalPrice: 139000,
    discountPrice: 59000,
    promoPrice: 49000,
    qrisImageUrl: '',
    questionCountLabel: '145 Soal Lengkap Teknis + ManSosWaw',
    passingGradeSummary:
      'Format 145 Soal (Maks 670): Teknis (+5/0) · Manajerial, Soskul & Wawancara (1–4).',
    bestStrategy:
      'Fokus tata naskah dinas elektronik (SRIKANDI), kearsipan, SOP layanan publik, dan pengelolaan BMN.',
    formationResearch2027:
      'Jalur kuota PPPK terbesar untuk lulusan SMA/SMK, D3, hingga S1 semua jurusan di pusat dan daerah.',
    folderSubtracks: [
      'Pengadministrasi Perkantoran',
      'Penata & Pengelola Layanan',
      'Operator Layanan Operasional',
      'Manajerial, Soskul & Wawancara'
    ],
    features: [
      'Simulasi penuh 145 soal (120m Kompetensi + 10m Wawancara)',
      'Studi kasus Pengadministrasi Perkantoran & SRIKANDI',
      'Materi Penata, Pengelola & Operator Layanan Operasional',
      'Manajerial, Sosiokultural & Wawancara terkalibrasi',
      'Pembahasan praktis mudah dipahami pemula'
    ],
    bankTrackId: 'PPPK_NONGURU_TEKNIS',
    demoTrackId: 'PPPK_NONGURU_TEKNIS',
    regulationLabel: 'PPPK Teknis & Operasional · 145 Soal (120m+10m)',
    examPackageIds: [
      'pppk-resmi-145',
      'non-guru-ke-asn-2027',
      'teknis-lainnya-2027',
      'pppk-teknis-2024-2026-set'
    ]
  },
  {
    id: 'pkg-05',
    packageCode: 'PKG-05',
    trackType: 'ukom_nakes',
    badge: 'Rekomendasi STR',
    title: 'UKOM Nakes CBT',
    subtitle:
      'Simulasi Exit Exam STR (180 vignette) untuk Ners, Perawat, Bidan & Apoteker.',
    cardSummary:
      'Simulasi Exit Exam STR (180 vignette) untuk Ners, Perawat, Bidan & Apoteker.',
    targetFields:
      'Mahasiswa & Lulusan Ners · D3 Keperawatan · Kebidanan · Apoteker (Exit Exam STR)',
    originalPrice: 179000,
    discountPrice: 79000,
    promoPrice: 69000,
    qrisImageUrl: '',
    questionCountLabel: 'Simulasi Vignette CBT + Pace Tracker 1 Soal/Menit',
    passingGradeSummary:
      'Target ritme ujian 1 soal/menit (180 vignette / 180 menit) berbasis kasus klinis terpadu.',
    bestStrategy:
      'Biasakan membaca kalimat pertanyaan di akhir vignette terlebih dahulu lalu fokus data vital kunci.',
    formationResearch2027:
      'Jadwal Uji Kompetensi nasional berlangsung rutin hingga 4 periode per tahun sebagai syarat wajib STR.',
    folderSubtracks: [
      'Vignette Ners & D3 Perawat',
      'Vignette Kebidanan',
      'Vignette Farmasi & Apoteker',
      'Klinik Terpadu & Pace 1m/Soal'
    ],
    features: [
      'Simulasi CBT model vignette exit exam wajib STR',
      'Berbagi bank klinis Nakes lintas profesi (Perawat, Bidan, Radiografer)',
      'Timer ritme ketat mendekati 1 soal per menit',
      'Pembahasan penalaran klinis ringkas & tepat sasaran',
      'Akses sepanjang tahun untuk persiapan 4× periode UKOM'
    ],
    bankTrackId: 'PPPK_NAKES',
    demoTrackId: 'PPPK_NAKES',
    regulationLabel: 'UKOM Nakes CBT · Exit Exam Wajib STR',
    examPackageIds: [
      'skb-nakes-perawat-2027',
      'skb-nakes-bidan-2027',
      'skb-nakes-radiografer-2027',
      'pppk-nakes-2027',
      'ukom-nakes-2024-2026-set'
    ]
  },
  {
    id: 'pkg-06',
    packageCode: 'PKG-06',
    trackType: 'kedinasan',
    badge: 'Terpopuler 2027',
    title: 'Sekolah Kedinasan 2027',
    subtitle:
      'Persiapan STAN, IPDN, STIS, Poltekimipas & Kemenhub dengan kalibrasi TKP ≥ 156.',
    cardSummary:
      'Persiapan STAN, IPDN, STIS, Poltekimipas & Kemenhub dengan kalibrasi TKP ≥ 156.',
    targetFields:
      'Pejuang PKN STAN · IPDN · Politeknik Statistika STIS · Poltekimipas · Kemenhub & STIN',
    originalPrice: 119000,
    discountPrice: 49000,
    promoPrice: 39000,
    qrisImageUrl: '',
    questionCountLabel: 'SKD 110 Soal · Kalibrasi PG Kedinasan (TKP 156)',
    passingGradeSummary:
      'Ambang Batas Kedinasan: TWK min. 65 · TIU min. 80 · TKP min. 156 (Total 110 Soal / 100 Menit).',
    bestStrategy:
      'Kejar skor TIU tinggi sebagai penentu peringkat sekaligus pastikan TKP menembus ambang batas 156.',
    formationResearch2027:
      'Mengacu KepmenPANRB No. 406 Tahun 2026 untuk seleksi SKD Sekolah Kedinasan (TWK 65, TIU 80, TKP 156) dengan struktur materi selaras KepmenPANRB No. 674 Tahun 2026.',
    folderSubtracks: [
      'SKD Kedinasan Paket A (110 Soal)',
      'SKD Kedinasan Paket B (110 Soal)',
      'Drill Cepat TWK & TIU Numerik',
      'Kalibrasi TKP ≥ 156'
    ],
    features: [
      '2 paket penuh SKD 110 soal (100 menit) + aset visual figural',
      'Kalibrasi ambang batas Kedinasan: TWK 65, TIU 80, TKP 156',
      'Cocok untuk persiapan PKN STAN, IPDN, STIS, Poltekimipas & Kemenhub',
      'Drill intensif kecepatan hitung TIU & penalaran wacana TWK',
      'Pembahasan sistematis & riwayat progres belajar'
    ],
    bankTrackId: 'CPNS_UMUM',
    demoTrackId: 'CPNS_UMUM',
    regulationLabel: 'KepmenPANRB No. 406 Tahun 2026 · PG TWK 65 / TIU 80 / TKP 156',
    examPackageIds: [
      'simulasi-110',
      'skd-cpns-paket-a',
      'skd-cpns-paket-b',
      'kedinasan-2024-2025-set',
      'kedinasan-2026-set',
      'twk-30',
      'tiu-35',
      'tkp-45',
      'latihan-100'
    ]
  }
];
