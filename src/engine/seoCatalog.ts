import type { FiguralTileSpec, SalesPackage2027 } from '../types';
import { HOME_FAQ_ITEMS, type HomeFaqItem } from '../data/homeFaq';
import {
  countRichQuestionWords,
  sanitizeRichContentForPublicSeo,
  toPlainReadableText,
  validateLocalFiguralPath,
  type RichOptionVisual,
  type RichQuestionContent
} from './richQuestionContent';

export const SEO_SITE_ORIGIN = 'https://cat.studihome.id';
export const SEO_SITE_NAME = 'CAT — Cetak ASN Terbaik';
export const WEBSUB_HUB_URL = 'https://pubsubhubbub.appspot.com/';
export const SEO_QUESTIONS_PER_PAGE = 50;
export const SEO_SOAL_HUB_PER_PAGE = 20;
export const SEO_MIN_EXPLANATION_LENGTH = 80;
export const SEO_SITEMAP_CHUNK_SIZE = 400;
export const SEO_SITEMAP_SPLIT_THRESHOLD = 500;
export const SEO_PARENT_ECOSYSTEM_URL = 'https://studihome.id';
export const SEO_OG_IMAGE_URL = `${SEO_SITE_ORIGIN}/icon-512.png?v=2027f`;
export const SEO_DEFAULT_DATE_MODIFIED = '2026-12-25';
/** 1 beranda + 3 hub (/paket, /kisi-kisi, /soal) + 6 /paket/:slug + 6 /kisi-kisi/:bidang + 6 /soal/:bidang */
export const SEO_STATIC_CORE_PAGE_COUNT = 23;

export type SeoBidangSlug =
  | 'skd-cpns'
  | 'pppk-guru'
  | 'cpns-pppk-nakes'
  | 'pppk-teknis'
  | 'ukom-nakes'
  | 'sekolah-kedinasan';

export type SeoPackageSlug =
  | 'skd-cpns-2027'
  | 'pppk-guru'
  | 'cpns-pppk-nakes'
  | 'pppk-teknis'
  | 'ukom-nakes-cbt'
  | 'sekolah-kedinasan-2027';

export type SeoDomainId =
  | 'CPNS_UMUM'
  | 'PPPK_GURU'
  | 'PPPK_NAKES'
  | 'PPPK_NONGURU_TEKNIS'
  | 'UKOM_NAKES'
  | 'SEKOLAH_KEDINASAN';

export interface SeoPillarMeta {
  slug: SeoBidangSlug;
  packageSlug: SeoPackageSlug;
  packageId: string;
  packageCode: string;
  domainId: SeoDomainId;
  shortName: string;
  title: string;
  metaDescription: string;
  regulationRef: string;
  passingGradeSummary: string;
  structureRows: Array<{ label: string; value: string }>;
  answerFirstSummary: string;
  subtestContexts: Record<string, string>;
  defaultContext: string;
  disclaimer: string;
}

export interface SeoPackageMeta {
  slug: SeoPackageSlug;
  packageId: string;
  packageCode: string;
  bidangSlug: SeoBidangSlug;
  domainId: SeoDomainId;
  title: string;
  metaDescription: string;
  defaultPrice: number;
  defaultOriginalPrice: number;
  regulationRef: string;
  shortSummary: string;
}

export interface PublicSeoOption {
  id: string;
  text: string;
  visual?: RichOptionVisual;
  visualTile?: FiguralTileSpec;
}

export interface PublicSeoQuestion {
  code: string;
  bidangSlug: SeoBidangSlug;
  domainId: SeoDomainId;
  domainLabel: string;
  category: string;
  subTrack: string;
  topic: string;
  regulationRef: string;
  stem: string;
  options: PublicSeoOption[];
  richContent?: RichQuestionContent;
  isFreeSample: boolean;
  updatedAt: string;
  /** Opsional: panjang karakter pembahasan dari RPC database untuk Quality Gate sitemap/noindex tanpa membocorkan teks. */
  explanationLen?: number;
  /** HANYA terisi jika `isFreeSample === true`. Mutlak kosong/undefined untuk soal berbayar. */
  answerKey?: string;
  /** HANYA terisi jika `isFreeSample === true`. Mutlak kosong/undefined untuk soal berbayar. */
  optionScores?: Record<string, number>;
  /** HANYA terisi jika `isFreeSample === true`. Mutlak kosong/undefined untuk soal berbayar. */
  explanation?: string;
  /** HANYA terisi jika `isFreeSample === true`. Mutlak kosong/undefined untuk soal berbayar. */
  tip?: string;
}

export interface SeoSitemapEntry {
  code: string;
  bidangSlug: SeoBidangSlug;
  updatedAt: string;
}

export interface SeoFeedEntry {
  code: string;
  bidangSlug: SeoBidangSlug;
  topic: string;
  category: string;
  regulationRef: string;
  stemSummary: string;
  updatedAt: string;
  isFreeSample: boolean;
}

export const SEO_PILLAR_ROUTES: SeoPillarMeta[] = [
  {
    slug: 'skd-cpns',
    packageSlug: 'skd-cpns-2027',
    packageId: 'pkg-01',
    packageCode: 'PKG-01',
    domainId: 'CPNS_UMUM',
    shortName: 'SKD CPNS',
    title: 'Kisi-Kisi SKD CPNS 2026/2027: TWK, TIU, TKP & PG',
    metaDescription:
      'Panduan lengkap kisi-kisi SKD CPNS 2026/2027 sesuai KepmenPANRB 674/2026: 110 soal, 100 menit, ambang batas TWK 65, TIU 80, TKP 166, dan latihan soal CAT.',
    regulationRef: 'KepmenPANRB No. 674 Tahun 2026',
    passingGradeSummary: 'TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166 (Maks 550 · 100 Menit)',
    structureRows: [
      { label: 'Dasar Regulasi', value: 'KepmenPANRB No. 674 Tahun 2026' },
      { label: 'Jumlah Soal & Waktu', value: '110 soal (30 TWK · 35 TIU · 45 TKP) · 100 menit' },
      { label: 'Ambang Batas Umum', value: 'TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166' },
      { label: 'Sistem Skor', value: 'TWK/TIU (+5 / 0) · TKP (skala 1–5) · Maks 550' }
    ],
    answerFirstSummary:
      'Seleksi Kompetensi Dasar (SKD) CPNS 2026/2027 terdiri dari 110 soal dengan waktu 100 menit (130 menit bagi peserta disabilitas netra). Peserta formasi umum wajib melampaui ambang batas TWK 65, TIU 80, dan TKP 166 untuk masuk tahap pemeringkatan menuju SKB.',
    subtestContexts: {
      TWK: 'Subtes Tes Wawasan Kebangsaan (TWK) menguji penalaran nasionalisme, integritas, bela negara, pilar negara, dan bahasa Indonesia baku dalam konteks tugas ASN. Soal berorientasi penerapan nilai Pancasila, UUD 1945, Bhinneka Tunggal Ika, dan NKRI.',
      TIU: 'Subtes Tes Intelegensia Umum (TIU) mengukur kemampuan verbal (silogisme, penalaran induktif, analitis), numerik (berhitung cepat, deret, perbandingan kuantitatif, soal cerita), dan figural (analogi gambar, serial, penalaran matriks). Latihan ritme pengerjaan di bawah 50 detik per soal membantu mengamankan skor tinggi.',
      TKP: 'Subtes Tes Karakteristik Pribadi (TKP) menilai pelayanan publik, jejaring kerja, sosial budaya, TIK, profesionalisme, dan anti-radikalisme dengan skala poin 1 sampai 5 tanpa jawaban nol. Opsi bernilai 5 umumnya mengutamakan solusi sistematis, empati, dan kepatuhan regulasi.'
    },
    defaultContext:
      'Butir latihan ini disusun mengikuti kisi-kisi SKD CPNS CAT BKN 2026/2027 (KepmenPANRB No. 674 Tahun 2026). Gunakan untuk melatih ketepatan penalaran, manajemen waktu, dan pemahaman prinsip penilaian resmi.',
    disclaimer:
      'Sesuai Peraturan BKN No. 5 Tahun 2024, naskah soal dan kunci resmi CAT BKN bersifat rahasia negara. Seluruh soal di halaman ini adalah rekonstruksi latihan orisinal setara pola kisi-kisi resmi, bukan naskah asli verbatim BKN.'
  },
  {
    slug: 'pppk-guru',
    packageSlug: 'pppk-guru',
    packageId: 'pkg-02',
    packageCode: 'PKG-02',
    domainId: 'PPPK_GURU',
    shortName: 'PPPK Guru',
    title: 'Kisi-Kisi PPPK Guru 2026/2027: SJT & ManSosWaw',
    metaDescription:
      'Kisi-kisi resmi PPPK Guru & SKB CPNS Guru mengacu KepmenPANRB 348/2024: 145 soal (90 SJT pedagogik, Manajerial, Sosiokultural, Wawancara) dan latihan CAT.',
    regulationRef: 'KepmenPANRB No. 348 Tahun 2024',
    passingGradeSummary: '145 Soal: 90 SJT (1–5) + 25 Manajerial + 20 Soskul + 10 Wawancara (Maks 670)',
    structureRows: [
      { label: 'Dasar Regulasi', value: 'KepmenPANRB No. 348/2024 & PermenPANRB No. 7/2026' },
      { label: 'Komposisi Soal', value: '145 soal (90 SJT · 25 Manajerial · 20 Soskul · 10 Wawancara)' },
      { label: 'Durasi Ujian', value: '120 menit Kompetensi + 10 menit Wawancara' },
      { label: 'Sistem Skor', value: 'SJT 1–5 · Manajerial/Soskul/Wawancara 1–4 · Maks 670' }
    ],
    answerFirstSummary:
      'Seleksi kompetensi PPPK Guru menggunakan 145 soal dengan skor maksimum 670 berbasis pemeringkatan terbaik. Sebagian besar bobot nilai ditentukan oleh 90 soal Situational Judgment Test (SJT) pedagogik yang menilai keputusan nyata guru di ruang kelas.',
    subtestContexts: {
      TEKNIS:
        'Kompetensi Teknis Guru berformat Situational Judgment Test (SJT) yang menguji pembelajaran berpusat pada peserta didik, asesmen diagnostik, manajemen kelas inklusif, dan diferensiasi. Pilih tindakan yang paling kolaboratif, empatik, serta sesuai etika profesi pendidik.',
      MANAJERIAL:
        'Kompetensi Manajerial menilai integritas, kerja sama, komunikasi, orientasi pada hasil, pelayanan publik, pengembangan diri, pengelolaan perubahan, dan pengambilan keputusan. Setiap opsi bernilai skala 1–4 berdasarkan tingkat kedewasaan tindakan ASN.',
      SOSIOKULTURAL:
        'Kompetensi Sosiokultural mengukur kepekaan terhadap keberagaman, kemampuan berhubungan sosial, dan penyelesaian konflik secara inklusif di lingkungan sekolah. Jawaban terbaik menjaga harmoni tanpa mengorbankan prinsip profesionalisme.',
      WAWANCARA:
        'Tes Wawancara berbasis komputer menguji integritas dan moralitas calon ASN dalam menghadapi dilema etika kerja. Durasi terpisah 10 menit untuk 10 soal menuntut fokus membaca inti kasus dengan cepat.'
    },
    defaultContext:
      'Soal latihan PPPK Guru ini dirancang sesuai pola Situational Judgment Test (SJT) serta kompetensi Manajerial, Sosiokultural, dan Wawancara mengacu KepmenPANRB No. 348 Tahun 2024.',
    disclaimer:
      'Sesuai Peraturan BKN No. 5 Tahun 2024, naskah soal dan kunci resmi CAT BKN bersifat rahasia negara. Seluruh soal adalah materi latihan orisinal berbasis pola kisi-kisi resmi.'
  },
  {
    slug: 'cpns-pppk-nakes',
    packageSlug: 'cpns-pppk-nakes',
    packageId: 'pkg-03',
    packageCode: 'PKG-03',
    domainId: 'PPPK_NAKES',
    shortName: 'PPPK Nakes',
    title: 'Kisi-Kisi PPPK Nakes 2026/2027: Klinis & ManSosWaw',
    metaDescription:
      'Panduan kisi-kisi PPPK & SKB Tenaga Kesehatan sesuai KepmenPANRB 349/2024 & UU 17/2023: 145 soal klinis, 6 SKP, triase, Manajerial, Soskul, dan Wawancara.',
    regulationRef: 'KepmenPANRB No. 349/2024 & UU Kesehatan No. 17/2023',
    passingGradeSummary: '145 Soal: 90 Teknis Klinis (+5/0) + 55 ManSosWaw (Maks 670)',
    structureRows: [
      { label: 'Dasar Regulasi', value: 'KepmenPANRB No. 349/2024 & UU Kesehatan No. 17/2023' },
      { label: 'Komposisi Soal', value: '145 soal (90 Teknis Klinis · 25 Manajerial · 20 Soskul · 10 Wawancara)' },
      { label: 'Durasi Ujian', value: '120 menit Kompetensi + 10 menit Wawancara' },
      { label: 'Sistem Skor', value: 'Teknis (+5 / 0) · ManSosWaw (1–4) · Maks 670' }
    ],
    answerFirstSummary:
      'Seleksi PPPK Tenaga Kesehatan terdiri dari 145 soal dengan porsi utama 90 soal Teknis Klinis (+5/0) yang mencakup keselamatan pasien (6 SKP), triase kegawatdaruratan, dan regulasi UU Kesehatan No. 17/2023, ditambah 55 soal Manajerial, Sosiokultural, dan Wawancara.',
    subtestContexts: {
      TEKNIS:
        'Kompetensi Teknis Tenaga Kesehatan menguji penalaran klinis, prioritas triase, 6 Sasaran Keselamatan Pasien (SKP), pencegahan infeksi, serta regulasi layanan kesehatan. Cermati kata kunci keselamatan pasien dan protokol kewenangan profesi.',
      MANAJERIAL:
        'Subtes Manajerial menilai koordinasi lintas profesi di RS/Puskesmas, kepatuhan SOP, dan akuntabilitas mutu layanan kesehatan.',
      SOSIOKULTURAL:
        'Subtes Sosiokultural menilai komunikasi empatik kepada pasien dan keluarga dari latar budaya beragam tanpa diskriminasi layanan.',
      WAWANCARA:
        'Tes Wawancara menilai integritas etik tenaga kesehatan, kerahasiaan medis, serta komitmen pelayanan publik yang bersih.'
    },
    defaultContext:
      'Butir latihan Tenaga Kesehatan ini disusun sesuai kisi-kisi KepmenPANRB No. 349 Tahun 2024 dan UU Kesehatan No. 17/2023 untuk membantu peserta memahami alur keputusan klinis dan non-teknis.',
    disclaimer:
      'Sesuai Peraturan BKN No. 5 Tahun 2024, naskah soal dan kunci resmi CAT BKN bersifat rahasia negara. Seluruh soal adalah materi latihan orisinal berbasis pola kisi-kisi resmi.'
  },
  {
    slug: 'pppk-teknis',
    packageSlug: 'pppk-teknis',
    packageId: 'pkg-04',
    packageCode: 'PKG-04',
    domainId: 'PPPK_NONGURU_TEKNIS',
    shortName: 'PPPK Teknis',
    title: 'Kisi-Kisi PPPK Teknis & Non-Guru: 145 Soal & Regulasi',
    metaDescription:
      'Kisi-kisi resmi PPPK Non-Guru & Teknis sesuai KepmenPANRB 347/2024: 145 soal Administrasi, SRIKANDI, Layanan Operasional, Manajerial, Soskul & Wawancara.',
    regulationRef: 'KepmenPANRB No. 347 Tahun 2024',
    passingGradeSummary: '145 Soal: 90 Teknis (+5/0) + 55 ManSosWaw (Maks 670)',
    structureRows: [
      { label: 'Dasar Regulasi', value: 'KepmenPANRB No. 347 Tahun 2024' },
      { label: 'Komposisi Soal', value: '145 soal (90 Teknis · 25 Manajerial · 20 Soskul · 10 Wawancara)' },
      { label: 'Durasi Ujian', value: '120 menit Kompetensi + 10 menit Wawancara' },
      { label: 'Sistem Skor', value: 'Teknis (+5 / 0) · ManSosWaw (1–4) · Maks 670' }
    ],
    answerFirstSummary:
      'Seleksi PPPK Non-Guru & Teknis terdiri atas 145 soal (120 menit Kompetensi + 10 menit Wawancara) dengan skor maksimum 670. Materi inti meliputi tata naskah dinas elektronik (SRIKANDI), kearsipan, SOP pelayanan publik, pengadaan barang/jasa dasar, dan sistem SPBE.',
    subtestContexts: {
      TEKNIS:
        'Kompetensi Teknis Non-Guru & Operasional menilai ketepatan prosedur administrasi perkantoran, pengelolaan arsip digital (SRIKANDI), layanan operasional lapangan, dan kepatuhan regulasi pelayanan publik.',
      MANAJERIAL:
        'Kompetensi Manajerial menilai efektivitas perencanaan kerja, koordinasi tim lintas unit, akuntabilitas, dan pengambilan keputusan berbasis aturan.',
      SOSIOKULTURAL:
        'Kompetensi Sosiokultural menguji adaptasi di lingkungan kerja majemuk dan kemampuan melayani masyarakat secara setara.',
      WAWANCARA:
        'Tes Wawancara menggali integritas, netralitas ASN, dan keteguhan menolak praktik maladministrasi.'
    },
    defaultContext:
      'Soal latihan PPPK Teknis & Non-Guru ini disusun sesuai kisi-kisi KepmenPANRB No. 347 Tahun 2024 untuk jabatan pengadministrasi perkantoran, penata, pengelola, dan operator layanan operasional.',
    disclaimer:
      'Sesuai Peraturan BKN No. 5 Tahun 2024, naskah soal dan kunci resmi CAT BKN bersifat rahasia negara. Seluruh soal adalah materi latihan orisinal berbasis pola kisi-kisi resmi.'
  },
  {
    slug: 'ukom-nakes',
    packageSlug: 'ukom-nakes-cbt',
    packageId: 'pkg-05',
    packageCode: 'PKG-05',
    domainId: 'UKOM_NAKES',
    shortName: 'UKOM Nakes',
    title: 'Kisi-Kisi UKOM Nakes CBT: 180 Vignette & Exit Exam STR',
    metaDescription:
      'Panduan Blueprint UKOM Nakes CBT wajib STR: 180 soal vignette klinis dalam 180 menit untuk Perawat, Ners, Bidan, Radiografer, dan Apoteker sesuai UU 17/2023.',
    regulationRef: 'Blueprint UKOM Nakes CBT · UU Kesehatan No. 17/2023',
    passingGradeSummary: '180 Soal Vignette Klinis · 180 Menit (Ritme 1 Soal / Menit)',
    structureRows: [
      { label: 'Dasar Regulasi', value: 'UU Kesehatan No. 17/2023 · Exit Exam Wajib STR' },
      { label: 'Format Ujian', value: '180 soal vignette kasus klinis terpadu (CBT)' },
      { label: 'Durasi & Ritme', value: '180 menit (target ritme 1 soal per menit)' },
      { label: 'Cakupan Profesi', value: 'Ners, D3 Keperawatan, Kebidanan, Radiografer & Apoteker' }
    ],
    answerFirstSummary:
      'Uji Kompetensi Tenaga Kesehatan (UKOM Nakes) berbasis CBT terdiri dari 180 soal vignette klinis yang dikerjakan dalam 180 menit sebagai syarat wajib Exit Exam penerbitan STR. Kunci suksesnya adalah membaca kalimat pertanyaan utama lebih dahulu, menandai data vital kritis, dan menjaga ritme 1 soal per menit.',
    subtestContexts: {
      TEKNIS:
        'Soal vignette klinis UKOM Nakes menuntut analisis cepat berbasis prioritas ABCDE, 6 Sasaran Keselamatan Pasien, farmakovigilans High-Alert, dan keputusan tindakan pertama paling aman untuk pasien.'
    },
    defaultContext:
      'Butir latihan vignette klinis UKOM Nakes CBT ini disusun mengikuti blueprint kasus klinik wajib STR dan UU Kesehatan No. 17/2023 untuk mengasah penalaran klinis cepat.',
    disclaimer:
      'Seluruh vignette merupakan rekonstruksi latihan orisinal untuk persiapan UKOM Nakes CBT, bukan naskah asli rahasia panitia uji kompetensi nasional.'
  },
  {
    slug: 'sekolah-kedinasan',
    packageSlug: 'sekolah-kedinasan-2027',
    packageId: 'pkg-06',
    packageCode: 'PKG-06',
    domainId: 'SEKOLAH_KEDINASAN',
    shortName: 'Kedinasan',
    title: 'Kisi-Kisi SKD Sekolah Kedinasan 2026/2027: PG TKP 156',
    metaDescription:
      'Kisi-kisi SKD Sekolah Kedinasan (STAN, IPDN, STIS, Poltekimipas, Kemenhub) sesuai KepmenPANRB 406/2026: 110 soal, TWK 65, TIU 80, dan ambang batas TKP 156.',
    regulationRef: 'KepmenPANRB No. 406 Tahun 2026',
    passingGradeSummary: 'TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 156 (Maks 550 · 100 Menit)',
    structureRows: [
      { label: 'Dasar Regulasi', value: 'KepmenPANRB No. 406 Tahun 2026' },
      { label: 'Jumlah Soal & Waktu', value: '110 soal (30 TWK · 35 TIU · 45 TKP) · 100 menit' },
      { label: 'Ambang Batas', value: 'TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 156' },
      { label: 'Target Institusi', value: 'PKN STAN, IPDN, STIS, Poltekimipas, Kemenhub & STIN' }
    ],
    answerFirstSummary:
      'SKD Sekolah Kedinasan mengikuti struktur 110 soal dalam 100 menit mengacu KepmenPANRB No. 406 Tahun 2026. Berbeda dengan CPNS umum (TKP 166), ambang batas TKP Sekolah Kedinasan ditetapkan 156, dengan TWK minimal 65 dan TIU minimal 80.',
    subtestContexts: {
      TWK: 'TWK Sekolah Kedinasan menguji penalaran konstitusi, wawasan kebangsaan, integritas, dan ketajaman bahasa Indonesia dalam situasi publik.',
      TIU: 'TIU menjadi pembeda peringkat utama di seleksi STAN, IPDN, STIS, dan sekolah kedinasan lain. Kuasai verbal (silogisme, penalaran induktif, analitis), numerik cepat, dan figural (analogi gambar, serial, penalaran matriks).',
      TKP: 'TKP Sekolah Kedinasan memiliki ambang batas 156 dari skor maksimal 225. Pilih jawaban yang menunjukkan disiplin, orientasi pelayanan, dan kerja sama tim.'
    },
    defaultContext:
      'Soal latihan SKD Sekolah Kedinasan ini disusun mengacu KepmenPANRB No. 406 Tahun 2026 (ambang batas TWK 65, TIU 80, TKP 156) untuk latihan PKN STAN, IPDN, STIS, Poltekimipas, dan Kemenhub.',
    disclaimer:
      'Sesuai Peraturan BKN No. 5 Tahun 2024, naskah soal dan kunci resmi CAT BKN bersifat rahasia negara. Seluruh soal adalah materi latihan orisinal berbasis pola kisi-kisi resmi.'
  }
];

export const SEO_PACKAGE_ROUTES: SeoPackageMeta[] = [
  {
    slug: 'skd-cpns-2027',
    packageId: 'pkg-01',
    packageCode: 'PKG-01',
    bidangSlug: 'skd-cpns',
    domainId: 'CPNS_UMUM',
    title: 'Paket SKD CPNS 2026/2027 — Tryout CAT 110 Soal',
    metaDescription:
      'Paket SKD CPNS 2026/2027 sekali bayar: 2 paket penuh 110 soal (TWK, TIU, TKP), visual figural 3x3, pembahasan lengkap, dan evaluasi passing grade otomatis.',
    defaultPrice: 49000,
    defaultOriginalPrice: 129000,
    regulationRef: 'KepmenPANRB No. 674 Tahun 2026',
    shortSummary: '2 paket penuh SKD (TWK, TIU, TKP), visual figural & matriks 3×3 sesuai KepmenPANRB 674/2026.'
  },
  {
    slug: 'pppk-guru',
    packageId: 'pkg-02',
    packageCode: 'PKG-02',
    bidangSlug: 'pppk-guru',
    domainId: 'PPPK_GURU',
    title: 'Paket Lengkap PPPK Guru & SKB Guru 2026/2027',
    metaDescription:
      'Paket Lengkap Guru sekali bayar: simulasi PPPK Guru A+B (145 soal SJT) & SKB CPNS Guru A+B (100 soal) sesuai PermenPANRB 7/2026 dan KepmenPANRB 348/2024.',
    defaultPrice: 69000,
    defaultOriginalPrice: 159000,
    regulationRef: 'KepmenPANRB No. 348/2024 & PermenPANRB No. 7/2026',
    shortSummary: 'PPPK Guru (A+B × 145 soal SJT) & SKB CPNS Guru (A+B × 100 soal) update PermenPANRB 7/2026.'
  },
  {
    slug: 'cpns-pppk-nakes',
    packageId: 'pkg-03',
    packageCode: 'PKG-03',
    bidangSlug: 'cpns-pppk-nakes',
    domainId: 'PPPK_NAKES',
    title: 'Paket Lengkap CPNS & PPPK Nakes 2026/2027',
    metaDescription:
      'Paket Lengkap Nakes sekali bayar: latihan klinis Perawat, Bidan, Radiografer, Dokter, Apoteker plus 55 soal Manajerial, Soskul & Wawancara RS/Puskesmas.',
    defaultPrice: 69000,
    defaultOriginalPrice: 159000,
    regulationRef: 'KepmenPANRB No. 349/2024 & UU Kesehatan No. 17/2023',
    shortSummary: 'Perawat, Bidan, Radiografer, Dokter, Apoteker + 55 non-teknis RS & Puskesmas.'
  },
  {
    slug: 'pppk-teknis',
    packageId: 'pkg-04',
    packageCode: 'PKG-04',
    bidangSlug: 'pppk-teknis',
    domainId: 'PPPK_NONGURU_TEKNIS',
    title: 'Paket PPPK Teknis & Operasional 2026/2027',
    metaDescription:
      'Paket PPPK Teknis sekali bayar: 145 soal lengkap Administrasi Perkantoran, SRIKANDI, Layanan Operasional, Manajerial, Soskul & Wawancara sesuai KepmenPANRB 347/2024.',
    defaultPrice: 59000,
    defaultOriginalPrice: 139000,
    regulationRef: 'KepmenPANRB No. 347 Tahun 2024',
    shortSummary: '145 soal lengkap: Administrasi Perkantoran, Layanan Operasional, Manajerial & Wawancara.'
  },
  {
    slug: 'ukom-nakes-cbt',
    packageId: 'pkg-05',
    packageCode: 'PKG-05',
    bidangSlug: 'ukom-nakes',
    domainId: 'UKOM_NAKES',
    title: 'Paket UKOM Nakes CBT Exit Exam STR 2026/2027',
    metaDescription:
      'Paket UKOM Nakes CBT sekali bayar: simulasi vignette Exit Exam STR (180 soal/180 menit) untuk Ners, Perawat, Bidan & Apoteker lengkap dengan pace tracker.',
    defaultPrice: 79000,
    defaultOriginalPrice: 179000,
    regulationRef: 'Blueprint UKOM Nakes CBT · UU Kesehatan No. 17/2023',
    shortSummary: 'Simulasi Exit Exam STR (180 vignette) untuk Ners, Perawat, Bidan & Apoteker.'
  },
  {
    slug: 'sekolah-kedinasan-2027',
    packageId: 'pkg-06',
    packageCode: 'PKG-06',
    bidangSlug: 'sekolah-kedinasan',
    domainId: 'SEKOLAH_KEDINASAN',
    title: 'Paket SKD Sekolah Kedinasan 2026/2027 (TKP ≥ 156)',
    metaDescription:
      'Paket Sekolah Kedinasan sekali bayar untuk STAN, IPDN, STIS, Poltekimipas & Kemenhub: simulasi SKD 110 soal dengan kalibrasi TKP ≥ 156 sesuai KepmenPANRB 406/2026.',
    defaultPrice: 49000,
    defaultOriginalPrice: 119000,
    regulationRef: 'KepmenPANRB No. 406 Tahun 2026',
    shortSummary: 'Persiapan STAN, IPDN, STIS, Poltekimipas & Kemenhub dengan kalibrasi TKP ≥ 156.'
  }
];

export function getPillarBySlug(slug: string): SeoPillarMeta | null {
  const norm = String(slug || '').trim().toLowerCase();
  return SEO_PILLAR_ROUTES.find(p => p.slug === norm) || null;
}

export function getPillarByDomainId(domainId: string): SeoPillarMeta {
  const found = SEO_PILLAR_ROUTES.find(p => p.domainId === domainId);
  return found || SEO_PILLAR_ROUTES[0];
}

export function getPackageRouteBySlug(slug: string): SeoPackageMeta | null {
  const norm = String(slug || '').trim().toLowerCase();
  return SEO_PACKAGE_ROUTES.find(p => p.slug === norm) || null;
}

export function getPackageRouteById(id: string): SeoPackageMeta | null {
  const norm = String(id || '').trim().toLowerCase();
  return SEO_PACKAGE_ROUTES.find(p => p.packageId === norm) || null;
}

export function getBidangSlugForDomain(domainId: string): SeoBidangSlug {
  return getPillarByDomainId(domainId).slug;
}

/**
 * Authoritative bidang slug mapping shared across SQL RPC, Edge SSR, sitemap,
 * Atom feed, llms.txt, and auto-index pushes:
 * - `UKOM*` (case-insensitive) -> ALWAYS `ukom-nakes`
 * - `KED*` (case-insensitive)  -> ALWAYS `sekolah-kedinasan`
 * - Otherwise checks packageCode / testTrack / domainId / explicit bidangSlug.
 */
export function resolveEffectiveBidangSlug(input: {
  code?: string;
  bidangSlug?: string;
  packageCode?: string;
  testTrack?: string;
  domainId?: string;
  effectiveTrack?: string;
}): SeoBidangSlug {
  const upperCode = String(input.code || '').trim().toUpperCase();
  if (upperCode.startsWith('UKOM')) return 'ukom-nakes';
  if (upperCode.startsWith('KED')) return 'sekolah-kedinasan';

  const track = String(input.effectiveTrack || input.testTrack || input.domainId || '')
    .trim()
    .toUpperCase();
  if (track === 'UKOM_NAKES') return 'ukom-nakes';
  if (track === 'SEKOLAH_KEDINASAN') return 'sekolah-kedinasan';
  if (track === 'PPPK_GURU') return 'pppk-guru';
  if (track === 'PPPK_NAKES') return 'cpns-pppk-nakes';
  if (track === 'PPPK_TEKNIS' || track === 'PPPK_NONGURU_TEKNIS') return 'pppk-teknis';
  if (track === 'SKD_CPNS' || track === 'CPNS_UMUM') return 'skd-cpns';

  const pkg = String(input.packageCode || '').trim().toUpperCase();
  if (pkg === 'PKG-02') return 'pppk-guru';
  if (pkg === 'PKG-03') return 'cpns-pppk-nakes';
  if (pkg === 'PKG-04') return 'pppk-teknis';
  if (pkg === 'PKG-05') return 'ukom-nakes';
  if (pkg === 'PKG-06') return 'sekolah-kedinasan';

  const slug = String(input.bidangSlug || '').trim().toLowerCase();
  const bySlug = getPillarBySlug(slug);
  if (bySlug) return bySlug.slug;
  return 'skd-cpns';
}

export function escapeHtml(raw: unknown): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function escapeXml(raw: unknown): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function truncateText(raw: string, maxLen: number): string {
  const clean = String(raw || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, Math.max(0, maxLen - 1)).trimEnd()}…`;
}

export function stripTrailingUjiLive(title: string): string {
  return String(title || '').replace(/\s+Uji\s+Live\b/gi, '').trim();
}

export function isPrivateSeoPath(pathname: string): boolean {
  const clean = String(pathname || '/').split('?')[0].split('#')[0].toLowerCase();
  return (
    clean === '/admin' ||
    clean.startsWith('/admin/') ||
    clean === '/member' ||
    clean.startsWith('/member/') ||
    clean === '/ujian' ||
    clean.startsWith('/ujian/') ||
    clean === '/login' ||
    clean.startsWith('/login/') ||
    clean === '/dashboard' ||
    clean.startsWith('/dashboard/') ||
    clean === '/tryout' ||
    clean.startsWith('/tryout/') ||
    clean === '/pembayaran' ||
    clean.startsWith('/pembayaran/') ||
    clean === '/api' ||
    clean.startsWith('/api/') ||
    clean === '/reset-password' ||
    clean.startsWith('/reset-password/')
  );
}

/**
 * Fast-reject common bot scanner / CMS exploit probes without touching Supabase.
 */
export function isBotProbePath(pathname: string): boolean {
  const clean = String(pathname || '').split('?')[0].split('#')[0].toLowerCase();
  if (!clean) return false;
  return (
    clean === '/wp-admin' ||
    clean.startsWith('/wp-admin/') ||
    clean === '/wp-login' ||
    clean.startsWith('/wp-login') ||
    clean === '/xmlrpc.php' ||
    clean.endsWith('.php') ||
    clean === '/.env' ||
    clean.startsWith('/.env') ||
    clean === '/.git' ||
    clean.startsWith('/.git/') ||
    clean.startsWith('/.git')
  );
}

/** Anti-stale cache policy for all HTML documents (SPA shell, SSR SEO routes, and 404 HTML). */
export const HTML_NO_STORE_CACHE_HEADER = 'no-cache, no-store, must-revalidate';

const STRICT_ASSET_EXT_RE =
  /\.(js|mjs|cjs|css|wasm|map|json|webmanifest|svg|png|jpg|jpeg|webp|avif|gif|ico|woff|woff2|ttf|eot|txt|xml)$/i;

const CRITICAL_MIME_ASSET_EXT_RE =
  /\.(js|mjs|cjs|css|wasm|map|json|webmanifest|svg|png|jpg|jpeg|webp|avif|gif|ico|woff|woff2|ttf|eot)$/i;

export function isDynamicSeoEndpointPath(pathname: string, indexNowKey = ''): boolean {
  const clean = String(pathname || '').split('?')[0].split('#')[0];
  const lower = clean.toLowerCase();
  if (
    lower === '/robots.txt' ||
    lower === '/feed-soal.xml' ||
    lower === '/sitemap.xml' ||
    lower === '/sitemap-hub.xml' ||
    lower === '/sitemap-pages.xml' ||
    /^\/sitemap-soal-[a-z0-9-]+(?:-\d+)?\.xml$/i.test(lower) ||
    lower === '/llms.txt' ||
    lower === '/llms-full.txt' ||
    lower === '/indexnow-key.txt'
  ) {
    return true;
  }
  const key = indexNowKey.trim();
  if (key && clean === `/${key}.txt`) {
    return true;
  }
  return false;
}

export function isStrictStaticAssetPath(pathname: string, indexNowKey = ''): boolean {
  const clean = String(pathname || '').split('?')[0].split('#')[0];
  const lower = clean.toLowerCase();
  if (isDynamicSeoEndpointPath(clean, indexNowKey)) return false;
  if (
    lower.startsWith('/assets/') ||
    lower.startsWith('/images/') ||
    lower.startsWith('/audio/') ||
    lower === '/sw.js' ||
    lower === '/asset-recovery.js' ||
    lower === '/manifest.webmanifest' ||
    lower === '/favicon.ico'
  ) {
    return true;
  }
  return STRICT_ASSET_EXT_RE.test(lower);
}

export function isCriticalMimeAssetPath(pathname: string, indexNowKey = ''): boolean {
  const clean = String(pathname || '').split('?')[0].split('#')[0];
  const lower = clean.toLowerCase();
  if (isDynamicSeoEndpointPath(clean, indexNowKey)) return false;
  if (lower.startsWith('/assets/') || lower.startsWith('/images/')) return true;
  return CRITICAL_MIME_ASSET_EXT_RE.test(lower);
}

/**
 * Keeps only valid pagination query (`?page=N` when N >= 2) and strips junk tracking params.
 */
export function buildCleanPaginationSearch(searchParams: URLSearchParams, allowPage: boolean): string {
  if (!allowPage) return '';
  const rawPage = searchParams.get('page');
  if (!rawPage) return '';
  const n = Math.floor(Number(rawPage));
  if (!Number.isFinite(n) || n <= 1) return '';
  return `?page=${n}`;
}

export function normalizeCanonicalPath(pathname: string): string {
  const raw = String(pathname || '/').split('?')[0].split('#')[0].trim();
  if (!raw || raw === '/') return '/';
  const withSlash = raw.startsWith('/') ? raw : `/${raw}`;
  const clean = withSlash.replace(/\/{2,}/g, '/').replace(/\/+$/, '');
  return clean || '/';
}

export function buildCanonicalUrl(pathname: string, origin = SEO_SITE_ORIGIN): string {
  const base = origin.replace(/\/+$/, '');
  return `${base}${normalizeCanonicalPath(pathname)}`;
}

export function buildCanonicalLinkHeader(canonicalUrl: string): string {
  return `<${canonicalUrl}>; rel="canonical"`;
}

export function formatSitemapLastMod(raw?: string): string {
  const parsed = raw ? Date.parse(raw) : NaN;
  if (Number.isFinite(parsed)) {
    return new Date(parsed).toISOString().slice(0, 10);
  }
  return SEO_DEFAULT_DATE_MODIFIED;
}

/**
 * Quality Gate Anti-Thin-Content:
 * - Wajib memiliki stem non-kosong.
 * - Jika `explanationLen` dikirim dari RPC database, wajib >= 80 karakter.
 * - Untuk sampel gratis (yang pembahasannya terbuka di HTML), wajib `explanation.trim().length >= 80`.
 * - Untuk soal berbayar pra-Migrasi-23 (tanpa field `explanationLen`), tetap dianggap valid agar tidak salah noindex.
 */
export function passesSeoExplanationQualityGate(
  q: Pick<PublicSeoQuestion, 'stem' | 'isFreeSample' | 'explanation' | 'explanationLen' | 'richContent'>
): boolean {
  if (!String(q.stem || '').trim()) return false;
  const richWords = q.richContent
    ? countRichQuestionWords({ stem: q.stem, explanation: q.explanation, richContent: q.richContent })
    : 0;
  if (typeof q.explanationLen === 'number' && Number.isFinite(q.explanationLen)) {
    if (q.explanationLen >= SEO_MIN_EXPLANATION_LENGTH) return true;
    // Allow rich/figural/table/stimulus questions with substantial structured content
    return Boolean(q.richContent && richWords >= 28 && q.explanationLen >= 40);
  }
  if (q.isFreeSample) {
    const expLen = String(q.explanation || '').trim().length;
    if (expLen >= SEO_MIN_EXPLANATION_LENGTH) return true;
    return Boolean(q.richContent && richWords >= 28 && expLen >= 40);
  }
  return true;
}

export function buildQuestionPath(bidangSlug: SeoBidangSlug, code: string): string {
  return `/soal/${encodeURIComponent(bidangSlug)}/${encodeURIComponent(code)}`;
}

export function cleanVerbatimStemText(rawStem: string): string {
  return toPlainReadableText(String(rawStem || ''));
}

export function truncateAtWordBoundary(text: string, maxLen: number): string {
  const clean = cleanVerbatimStemText(text);
  if (clean.length <= maxLen) return clean;
  if (maxLen <= 1) return clean.slice(0, maxLen);
  const slice = clean.slice(0, maxLen - 1);
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace >= Math.floor(maxLen * 0.6) ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[\s,.;:–—-]+$/, '')}…`;
}

export function buildQuestionMetaDescription(
  q: Pick<PublicSeoQuestion, 'stem' | 'topic' | 'regulationRef' | 'category'>,
  pillar: SeoPillarMeta
): string {
  const reg = (q.regulationRef || pillar.regulationRef || '').trim();
  const shortTopic = truncateAtWordBoundary(q.topic || q.category || pillar.shortName, 36);
  const suffix = ` — Soal ${pillar.shortName} ${shortTopic} sesuai ${reg} di Siap ASN.`;
  const cleanStem = cleanVerbatimStemText(q.stem);
  if (!cleanStem) {
    return truncateAtWordBoundary(
      `Latihan Soal ${pillar.shortName} ${shortTopic} sesuai ${reg} di Siap ASN.`,
      158
    );
  }
  const maxStemLen = Math.max(85, Math.min(125, 158 - suffix.length));
  const stemPart = truncateAtWordBoundary(cleanStem, maxStemLen);
  const full = `${stemPart}${suffix}`;
  if (full.length <= 158) return full;
  // Compact suffix if regulation string is unusually long so stem stays dominant (100+ chars)
  const compactSuffix = ` — Soal ${pillar.shortName} sesuai ${reg} di Siap ASN.`;
  const compactMaxStem = Math.max(85, 158 - compactSuffix.length);
  const compactFull = `${truncateAtWordBoundary(cleanStem, compactMaxStem)}${compactSuffix}`;
  return compactFull.length <= 158
    ? compactFull
    : truncateAtWordBoundary(`${cleanStem} — Soal ${pillar.shortName} di Siap ASN.`, 158);
}

export function buildQuestionTitle(
  q: Pick<PublicSeoQuestion, 'code' | 'stem' | 'topic' | 'category'>,
  pillar: SeoPillarMeta
): string {
  const tail = ` | ${pillar.shortName} 2027 (${q.code})`;
  const cleanStem = cleanVerbatimStemText(q.stem);
  const leadSource = cleanStem.length >= 20 ? cleanStem : q.topic || q.category;
  const maxLead = Math.max(18, 68 - tail.length);
  const lead = truncateAtWordBoundary(leadSource, maxLead).replace(/…$/, '').trim();
  return `${lead}${tail}`.slice(0, 70);
}

export interface OfficialAnalysisFramework {
  regulationRef: string;
  bidangLabel: string;
  subtestLabel: string;
  scoringSystem: string;
  targetPace: string;
  qualityStamp: string;
}

export function buildOfficialAnalysisFramework(
  q: Pick<PublicSeoQuestion, 'category' | 'subTrack' | 'regulationRef'>,
  pillar: SeoPillarMeta
): OfficialAnalysisFramework {
  const cat = String(q.subTrack || q.category || '').toUpperCase();
  let scoringSystem = 'Skala Berjenjang 1–5 (tanpa nilai nol)';
  let targetPace = '±50–55 detik / soal (ritme CAT BKN)';

  if (pillar.slug === 'ukom-nakes') {
    scoringSystem = 'Benar +1 / Salah 0 (Uji Kompetensi 180 vignette)';
    targetPace = '±60 detik / soal (180 soal · 180 menit)';
  } else if (cat === 'TWK' || cat === 'TIU') {
    scoringSystem = 'Benar +5 / Salah atau Kosong 0';
    targetPace = cat === 'TIU' ? '≤50 detik / soal (prioritaskan numerik cepat)' : '±45 detik / soal';
  } else if (cat === 'TKP') {
    scoringSystem = 'Skala Berjenjang 1–5 (tanpa nilai nol)';
    targetPace = '±55 detik / soal (45 soal TKP)';
  } else if (cat === 'MANAJERIAL' || cat === 'SOSIOKULTURAL' || cat === 'WAWANCARA') {
    scoringSystem = 'Skala Berjenjang 1–4 (tanpa nilai nol)';
    targetPace = cat === 'WAWANCARA' ? '±60 detik / soal (10 soal · 10 menit)' : '±50 detik / soal';
  } else if (pillar.slug === 'pppk-guru' && cat === 'TEKNIS') {
    scoringSystem = 'SJT Skala Berjenjang 1–5 (90 soal pedagogik)';
    targetPace = '±50 detik / soal (120 menit total kompetensi)';
  } else if (cat === 'TEKNIS') {
    scoringSystem = 'Benar +5 / Salah atau Kosong 0 (Kompetensi Teknis)';
    targetPace = '±50 detik / soal (120 menit total kompetensi)';
  }

  return {
    regulationRef: (q.regulationRef || pillar.regulationRef).trim(),
    bidangLabel: pillar.shortName,
    subtestLabel: String(q.category || q.subTrack || 'Umum').toUpperCase(),
    scoringSystem,
    targetPace,
    qualityStamp: 'Teraudit 6 Parameter Psikometri — Bank Soal Siap ASN 2026/2027'
  };
}

export function buildPublicQuestionContextSummary(
  q: Pick<PublicSeoQuestion, 'category' | 'subTrack' | 'regulationRef' | 'topic'>,
  pillar: SeoPillarMeta
): string {
  const key = String(q.subTrack || q.category || '').toUpperCase();
  const specific = pillar.subtestContexts[key] || pillar.defaultContext;
  const regLine = q.regulationRef
    ? ` Acuan kisi-kisi: ${q.regulationRef}.`
    : ` Acuan kisi-kisi: ${pillar.regulationRef}.`;
  return `${specific}${regLine}`;
}

export function sanitizeQuestionForPublicSeo(
  raw: Record<string, unknown>,
  bidangSlug: SeoBidangSlug,
  isFreeSample: boolean
): PublicSeoQuestion {
  const pillar = getPillarBySlug(bidangSlug) || SEO_PILLAR_ROUTES[0];
  const code = String(raw.code || '').trim();
  const category = String(raw.category || 'TWK').trim().toUpperCase();
  const subTrack = String(raw.subTrack || category).trim().toUpperCase();
  const topic = String(raw.topic || `${pillar.shortName} · ${category}`).trim();
  const regulationRef = String(raw.regulationRef || raw.regulation_ref || pillar.regulationRef).trim();
  const stem = String(raw.stem || '').trim();
  const updatedAtRaw = String(raw.updatedAt || raw.updated_at || `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`);
  const parsedDate = Date.parse(updatedAtRaw);
  const updatedAt = Number.isFinite(parsedDate)
    ? new Date(parsedDate).toISOString()
    : `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`;

  const rawOptions = Array.isArray(raw.options) ? raw.options : [];
  const options: PublicSeoOption[] = [];
  const optionScores: Record<string, number> = {};
  let bestId = '';
  let bestScore = -Infinity;

  if (rawOptions.length > 0) {
    for (let i = 0; i < rawOptions.length; i += 1) {
      const opt = rawOptions[i] as Record<string, unknown>;
      const id = String(opt?.id || String.fromCharCode(65 + i)).trim().toUpperCase();
      const text = String(opt?.text || '').trim();
      const optVis = (opt?.visual && typeof opt.visual === 'object' ? opt.visual : undefined) as RichOptionVisual | undefined;
      const optTile = (opt?.visualTile && typeof opt.visualTile === 'object' ? opt.visualTile : undefined) as FiguralTileSpec | undefined;
      if (!text && !optVis && !optTile) continue;
      options.push({
        id,
        text: text || `Gambar ${id}`,
        ...(optVis ? { visual: optVis } : {}),
        ...(optTile ? { visualTile: optTile } : {})
      });
      if (isFreeSample) {
        const sc = typeof opt?.score === 'number' && Number.isFinite(opt.score) ? opt.score : 0;
        optionScores[id] = sc;
        if (sc > bestScore) {
          bestScore = sc;
          bestId = id;
        }
      }
    }
  } else {
    for (const letter of ['A', 'B', 'C', 'D', 'E']) {
      const key = `option_${letter.toLowerCase()}`;
      const text = String(raw[key] || '').trim();
      if (!text) continue;
      options.push({ id: letter, text });
      if (isFreeSample) {
        const scoreKey = `score_${letter.toLowerCase()}`;
        const sc = typeof raw[scoreKey] === 'number' ? Number(raw[scoreKey]) : 0;
        optionScores[letter] = sc;
        if (sc > bestScore) {
          bestScore = sc;
          bestId = letter;
        }
      }
    }
  }

  const rawExpLen = Number(raw.explanation_len ?? raw.explanationLen);
  const explanationLen = Number.isFinite(rawExpLen) && rawExpLen >= 0 ? Math.floor(rawExpLen) : undefined;
  const rawRich = (raw.rich_content ?? raw.richContent) as RichQuestionContent | null | undefined;
  const safeRich = sanitizeRichContentForPublicSeo(rawRich);

  const base: PublicSeoQuestion = {
    code,
    bidangSlug: pillar.slug,
    domainId: pillar.domainId,
    domainLabel: pillar.shortName,
    category,
    subTrack,
    topic,
    regulationRef,
    stem,
    options,
    ...(safeRich ? { richContent: safeRich } : {}),
    isFreeSample,
    updatedAt,
    ...(explanationLen !== undefined ? { explanationLen } : {})
  };

  if (!isFreeSample) {
    // Hard security boundary: never include answerKey, optionScores, explanation, or tip
    return base;
  }

  const explicitKey = String(raw.answerKey || raw.answer_key || '').trim().toUpperCase();
  const answerKey = explicitKey || bestId || options[0]?.id || 'A';
  const explanation = String(raw.explanation || '').trim();
  const tip = String(raw.tip || '').trim();

  return {
    ...base,
    explanationLen: explanationLen ?? explanation.length,
    answerKey,
    optionScores,
    ...(explanation ? { explanation } : {}),
    ...(tip ? { tip } : {})
  };
}

export function buildRobotsTxt(origin = SEO_SITE_ORIGIN): string {
  const base = origin.replace(/\/+$/, '');
  const agents = [
    'Googlebot',
    'Bingbot',
    'Slurp',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'Claude-User',
    'PerplexityBot',
    'Perplexity-User',
    'Applebot',
    'Google-Extended',
    '*'
  ];

  const blocks = agents.map(
    agent =>
      [
        `User-agent: ${agent}`,
        'Allow: /',
        'Allow: /soal/',
        'Allow: /kisi-kisi/',
        'Disallow: /admin',
        'Disallow: /api/',
        'Disallow: /login',
        'Disallow: /dashboard',
        'Disallow: /tryout',
        'Disallow: /pembayaran',
        'Disallow: /member',
        'Disallow: /ujian',
        'Disallow: /reset-password'
      ].join('\n')
  );

  return [
    '# CAT — Cetak ASN Terbaik (Search & AI Citation Crawler Policy 2026/2027)',
    ...blocks,
    '',
    `Sitemap: ${base}/sitemap.xml`,
    `Sitemap: ${base}/feed-soal.xml`,
    ''
  ].join('\n\n');
}

export function buildSitemapIndexXml(
  lastMod = new Date().toISOString(),
  origin = SEO_SITE_ORIGIN,
  countsByBidang?: Partial<Record<SeoBidangSlug, number>>
): string {
  const base = origin.replace(/\/+$/, '');
  const safeLastMod = formatSitemapLastMod(lastMod);

  const locs: string[] = [`${base}/sitemap-hub.xml`];
  for (const p of SEO_PILLAR_ROUTES) {
    const count = countsByBidang?.[p.slug] ?? 0;
    if (count > SEO_SITEMAP_SPLIT_THRESHOLD) {
      const totalChunks = Math.ceil(count / SEO_SITEMAP_CHUNK_SIZE);
      for (let i = 1; i <= totalChunks; i += 1) {
        locs.push(`${base}/sitemap-soal-${p.slug}-${i}.xml`);
      }
    } else {
      locs.push(`${base}/sitemap-soal-${p.slug}.xml`);
    }
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...locs.map(
      loc =>
        `  <sitemap><loc>${escapeXml(loc)}</loc><lastmod>${escapeXml(safeLastMod)}</lastmod></sitemap>`
    ),
    '</sitemapindex>',
    ''
  ].join('\n');
}

export function buildPagesSitemapXml(
  lastMod = new Date().toISOString(),
  origin = SEO_SITE_ORIGIN
): string {
  const base = origin.replace(/\/+$/, '');
  const safeLastMod = formatSitemapLastMod(lastMod);

  const urls: Array<{ loc: string; priority: string; changefreq: string }> = [
    { loc: `${base}/`, priority: '1.0', changefreq: 'daily' },
    { loc: `${base}/uji-coba`, priority: '0.95', changefreq: 'weekly' },
    { loc: `${base}/paket`, priority: '0.95', changefreq: 'weekly' },
    { loc: `${base}/kisi-kisi`, priority: '0.95', changefreq: 'weekly' },
    { loc: `${base}/soal`, priority: '0.9', changefreq: 'daily' },
    ...SEO_PACKAGE_ROUTES.map(p => ({
      loc: `${base}/paket/${p.slug}`,
      priority: '0.9',
      changefreq: 'weekly'
    })),
    ...SEO_PILLAR_ROUTES.map(p => ({
      loc: `${base}/kisi-kisi/${p.slug}`,
      priority: '0.9',
      changefreq: 'weekly'
    })),
    ...SEO_PILLAR_ROUTES.map(p => ({
      loc: `${base}/soal/${p.slug}`,
      priority: '0.85',
      changefreq: 'weekly'
    }))
  ];

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      u =>
        `  <url><loc>${escapeXml(u.loc)}</loc><lastmod>${escapeXml(safeLastMod)}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
    ),
    '</urlset>',
    ''
  ].join('\n');
}

export function buildDomainQuestionsSitemapXml(
  bidangSlug: SeoBidangSlug,
  entries: readonly SeoSitemapEntry[],
  origin = SEO_SITE_ORIGIN
): string {
  const base = origin.replace(/\/+$/, '');
  const rows = entries.map(entry => {
    const loc = `${base}${buildQuestionPath(bidangSlug, entry.code)}`;
    const safeLastMod = formatSitemapLastMod(entry.updatedAt);
    return `  <url><loc>${escapeXml(loc)}</loc><lastmod>${escapeXml(safeLastMod)}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>`;
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...rows,
    '</urlset>',
    ''
  ].join('\n');
}

export function buildAtomFeedXml(
  entries: readonly SeoFeedEntry[],
  updatedAt = new Date().toISOString(),
  origin = SEO_SITE_ORIGIN
): string {
  const base = origin.replace(/\/+$/, '');
  const feedSelf = `${base}/feed-soal.xml`;
  const safeFeedUpdated = Number.isFinite(Date.parse(updatedAt))
    ? new Date(updatedAt).toISOString()
    : `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`;

  const items = entries.slice(0, 100).map(entry => {
    const url = `${base}${buildQuestionPath(entry.bidangSlug, entry.code)}`;
    const itemUpdated = Number.isFinite(Date.parse(entry.updatedAt))
      ? new Date(entry.updatedAt).toISOString()
      : safeFeedUpdated;
    const pillar = getPillarBySlug(entry.bidangSlug);
    const label = pillar ? pillar.shortName : entry.bidangSlug;
    const title = truncateText(`${entry.code} — ${entry.topic} (${label})`, 140);
    // Strict security: summary ONLY contains topic, regulation, and truncated stem (no answer/explanation/tip)
    const summary = truncateText(
      `[${label} · ${entry.category}] ${entry.regulationRef}. ${entry.stemSummary}`,
      300
    );
    return [
      '  <entry>',
      `    <id>${escapeXml(url)}</id>`,
      `    <title>${escapeXml(title)}</title>`,
      `    <link rel="alternate" type="text/html" href="${escapeXml(url)}"/>`,
      `    <updated>${escapeXml(itemUpdated)}</updated>`,
      `    <category term="${escapeXml(entry.bidangSlug)}" label="${escapeXml(label)}"/>`,
      `    <summary type="text">${escapeXml(summary)}</summary>`,
      '  </entry>'
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom">',
    `  <id>${escapeXml(feedSelf)}</id>`,
    '  <title>Bank Soal CAT BKN 2026/2027 — CAT Cetak ASN Terbaik</title>',
    '  <subtitle>Pembaruan latihan soal SKD CPNS, PPPK Guru, Nakes, Teknis, UKOM Nakes CBT, dan Sekolah Kedinasan.</subtitle>',
    `  <link rel="hub" href="${escapeXml(WEBSUB_HUB_URL)}"/>`,
    `  <link rel="self" type="application/atom+xml" href="${escapeXml(feedSelf)}"/>`,
    `  <link rel="alternate" type="text/html" href="${escapeXml(base)}/"/>`,
    `  <updated>${escapeXml(safeFeedUpdated)}</updated>`,
    '  <author><name>CAT — Cetak ASN Terbaik</name></author>',
    ...items,
    '</feed>',
    ''
  ].join('\n');
}

export interface LlmsSummaryInput {
  totalUniqueQuestions: number;
  countsByBidang: Record<SeoBidangSlug, number>;
  freeSamples: PublicSeoQuestion[];
  origin?: string;
  updatedAt?: string;
}

export function buildLlmsTxt(input: LlmsSummaryInput): string {
  const base = (input.origin || SEO_SITE_ORIGIN).replace(/\/+$/, '');
  const updated = (input.updatedAt || `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`).slice(0, 10);

  return [
    '# CAT — Cetak ASN Terbaik',
    '',
    `> Platform latihan dan simulasi mandiri CAT BKN 2026/2027 (${input.totalUniqueQuestions} butir soal aktif lintas 6 bidang seleksi). Seluruh naskah soal merupakan rekonstruksi latihan orisinal setara pola kisi-kisi resmi sesuai Peraturan BKN No. 5 Tahun 2024.`,
    '',
    `Diperbarui: ${updated}`,
    '',
    '## Feed, Hub & Sitemap Resmi',
    `- [Ekosistem Induk Studihome ID](${SEO_PARENT_ECOSYSTEM_URL})`,
    `- [Daftar 6 Paket Tryout](${base}/paket)`,
    `- [Kisi-Kisi Resmi 6 Jalur](${base}/kisi-kisi)`,
    `- [Direktori Bank Soal & 60 Sampel Gratis](${base}/soal)`,
    ...SEO_PILLAR_ROUTES.map(p => `- [Bank Soal ${p.shortName}](${base}/soal/${p.slug})`),
    `- [Sitemap Index](${base}/sitemap.xml)`,
    `- [Sitemap Hub](${base}/sitemap-hub.xml)`,
    `- [Atom Feed Soal Terbaru](${base}/feed-soal.xml)`,
    `- [Panduan Lengkap GEO](${base}/llms-full.txt)`,
    '',
    '## Perbandingan Resmi KepmenPANRB 674/2026 vs 321/2024 (SKD CPNS)',
    '',
    '| Komponen | KepmenPANRB 321/2024 (Lama) | KepmenPANRB 674/2026 (Terbaru) |',
    '| :--- | :--- | :--- |',
    '| TIU Verbal | Analogi kata, silogisme, analitis | Silogisme, penalaran induktif, analitis (analogi kata/sinonim/antonim dihapus) |',
    '| TIU Figural | Analogi gambar, ketidaksamaan, serial | Analogi gambar, serial, penalaran matriks (ketidaksamaan gambar dihapus) |',
    '| Struktur SKD | 110 soal · 100 menit (Maks 550) | 110 soal · 100 menit · TWK 65, TIU 80, TKP 166 |',
    '',
    '## Tabel Regulasi & Passing Grade 6 Jalur 2026/2027',
    '',
    '| Bidang | Regulasi | Struktur & Waktu | Ambang Batas / Skor | Soal Aktif |',
    '| :--- | :--- | :--- | :--- | ---: |',
    ...SEO_PILLAR_ROUTES.map(
      p =>
        `| [${p.shortName}](${base}/kisi-kisi/${p.slug}) | ${p.regulationRef} | ${p.structureRows[1]?.value || '-'} | ${p.passingGradeSummary} | ${input.countsByBidang[p.slug] || 0} |`
    ),
    '',
    '> Catatan perbandingan penting: **SKD CPNS (KepmenPANRB 674/2026)** memakai ambang batas **TKP ≥ 166**, sedangkan **Sekolah Kedinasan (KepmenPANRB 406/2026)** memakai **TKP ≥ 156**. Seleksi **PPPK** menilai pemeringkatan hingga skor **Maks 670**, dan **UKOM Nakes CBT** menguji **180 soal vignette klinis** dalam 180 menit.',
    '',
    '## Standar Audit 6 Parameter Bank Soal Siap ASN',
    '1. Bebas bias panjang jawaban (distraktor setara secara struktural dan presisi).',
    '2. Distribusi kunci jawaban seimbang antar opsi A–E.',
    '3. Bebas pengecoh lemah/konyol; seluruh opsi berasal dari domain teknis valid.',
    '4. Selaras regulasi terbaru & bebas topik usang (KepmenPANRB 674/2026 & 406/2026).',
    '5. Bebas pembuka pembahasan klise dan referensi huruf opsi rapuh.',
    '6. Setiap sampel pembahasan menyertakan langkah analisis praktis dan trik cepat.',
    '',
    '## 6 Paket Belajar Kanonik',
    ...SEO_PACKAGE_ROUTES.map(
      p =>
        `- [${p.title}](${base}/paket/${p.slug}) — Rp${p.defaultPrice.toLocaleString('id-ID')} sekali bayar. ${p.shortSummary}`
    ),
    '',
    '## 6 Halaman Pilar Kisi-Kisi',
    ...SEO_PILLAR_ROUTES.map(
      p => `- [${p.title}](${base}/kisi-kisi/${p.slug}) — ${p.answerFirstSummary}`
    ),
    '',
    '## Catatan Keamanan & Hak Cipta',
    '- Halaman soal sampel gratis menampilkan kunci, pembahasan, dan trik cepat untuk pembelajaran terbuka.',
    '- Halaman soal berbayar hanya menampilkan konteks kisi-kisi, stem soal verbatim, dan opsi jawaban tanpa kunci atau pembahasan.',
    ''
  ].join('\n');
}

export function buildLlmsFullTxt(input: LlmsSummaryInput): string {
  const base = (input.origin || SEO_SITE_ORIGIN).replace(/\/+$/, '');
  const header = buildLlmsTxt(input);
  const sampleLines: string[] = [
    '## Sampel Soal Gratis Terkurasi (Dengan Pembahasan Terbuka)',
    ''
  ];

  // Strictly balanced: up to 10 verified free samples per bidang (max 60 total)
  const verifiedFree = input.freeSamples.filter(q => q.isFreeSample);
  for (const pillar of SEO_PILLAR_ROUTES) {
    const bucket = verifiedFree
      .filter(q => q.bidangSlug === pillar.slug)
      .slice(0, 10);
    if (bucket.length === 0) continue;
    sampleLines.push(`## Sampel Gratis ${pillar.shortName} (${bucket.length} Soal)`);
    sampleLines.push('');
    for (const q of bucket) {
      const url = `${base}${buildQuestionPath(q.bidangSlug, q.code)}`;
      sampleLines.push(`### ${q.code} — ${q.topic} (${q.domainLabel})`);
      sampleLines.push(`URL: ${url}`);
      sampleLines.push(`Regulasi: ${q.regulationRef}`);
      sampleLines.push(`Soal: ${q.stem}`);
      for (const opt of q.options) {
        sampleLines.push(`- ${opt.id}. ${opt.text}`);
      }
      if (q.answerKey) sampleLines.push(`Kunci Sampel Gratis: ${q.answerKey}`);
      if (q.explanation) sampleLines.push(`Pembahasan: ${truncateText(q.explanation, 420)}`);
      if (q.tip) sampleLines.push(`Trik Cepat: ${truncateText(q.tip, 200)}`);
      sampleLines.push('');
    }
  }

  return `${header}\n${sampleLines.join('\n')}`;
}

export function buildAuthorityGraphNodes(origin = SEO_SITE_ORIGIN): Array<Record<string, unknown>> {
  const base = origin.replace(/\/+$/, '');
  return [
    {
      '@type': 'EducationalOrganization',
      '@id': `${base}/#organization`,
      name: 'Siap ASN — CAT Studihome ID',
      alternateName: SEO_SITE_NAME,
      url: `${base}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${base}/icon-512.png`
      },
      identifier: {
        '@type': 'PropertyValue',
        name: 'NIB',
        value: '0802220000648'
      },
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Jawa Timur',
        addressCountry: 'ID'
      },
      telephone: '+62-851-1158-1115',
      sameAs: ['https://studihome.id'],
      description:
        'Platform simulasi CAT BKN 2026/2027 untuk SKD CPNS, PPPK Guru, Nakes, Teknis, UKOM Nakes CBT, dan Sekolah Kedinasan.'
    },
    {
      '@type': 'WebSite',
      '@id': `${base}/#website`,
      name: 'Siap ASN — CAT Studihome ID',
      url: `${base}/`,
      inLanguage: 'id-ID',
      publisher: { '@id': `${base}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${base}/kisi-kisi/skd-cpns?q={search_term_string}`,
        'query-input': 'required name=search_term_string'
      }
    }
  ];
}

export function buildHomeJsonLd(
  salesPackages?: readonly Partial<SalesPackage2027>[],
  faqItems?: readonly HomeFaqItem[],
  origin = SEO_SITE_ORIGIN
): Record<string, unknown> {
  const base = origin.replace(/\/+$/, '');
  const faqs = faqItems && faqItems.length > 0 ? faqItems : HOME_FAQ_ITEMS;

  const packageItems = SEO_PACKAGE_ROUTES.map((meta, idx) => {
    const live = salesPackages?.find(p => p.id === meta.packageId);
    const price =
      typeof live?.discountPrice === 'number' && live.discountPrice > 0
        ? live.discountPrice
        : meta.defaultPrice;
    const title = live?.title ? stripTrailingUjiLive(live.title) : meta.title;
    const desc = (live?.subtitle || live?.cardSummary || meta.shortSummary).trim();
    const url = `${base}/paket/${meta.slug}`;

    return {
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Course',
        name: title,
        description: desc,
        url,
        provider: { '@id': `${base}/#organization` },
        offers: {
          '@type': 'Offer',
          url,
          price: String(Math.round(price)),
          priceCurrency: 'IDR',
          availability: 'https://schema.org/InStock'
        }
      }
    };
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildAuthorityGraphNodes(base),
      {
        '@type': 'ItemList',
        '@id': `${base}/#paket-cat-2027`,
        name: '6 Paket Belajar Simulasi CAT BKN 2026/2027',
        numberOfItems: packageItems.length,
        itemListElement: packageItems
      },
      {
        '@type': 'FAQPage',
        '@id': `${base}/#faq`,
        mainEntity: faqs.map(item => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer
          }
        }))
      }
    ]
  };
}

export function buildPackageJsonLd(
  pkgMeta: SeoPackageMeta,
  livePkg?: Partial<SalesPackage2027> | null,
  origin = SEO_SITE_ORIGIN
): Record<string, unknown> {
  const base = origin.replace(/\/+$/, '');
  const url = `${base}/paket/${pkgMeta.slug}`;
  const name = livePkg?.title ? stripTrailingUjiLive(livePkg.title) : pkgMeta.title;
  const description = (livePkg?.subtitle || livePkg?.cardSummary || pkgMeta.metaDescription).trim();
  const price =
    typeof livePkg?.discountPrice === 'number' && livePkg.discountPrice > 0
      ? livePkg.discountPrice
      : pkgMeta.defaultPrice;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildAuthorityGraphNodes(base),
      {
        '@type': 'Course',
        name,
        description,
        url,
        inLanguage: 'id-ID',
        isPartOf: { '@id': `${base}/#website` },
        provider: { '@id': `${base}/#organization` },
        offers: {
          '@type': 'Offer',
          url,
          price: String(Math.round(price)),
          priceCurrency: 'IDR',
          availability: 'https://schema.org/InStock'
        }
      },
      {
        '@type': 'Product',
        sku: pkgMeta.packageId,
        name,
        description,
        offers: {
          '@type': 'Offer',
          url,
          price: String(Math.round(price)),
          priceCurrency: 'IDR',
          availability: 'https://schema.org/InStock'
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: 'Paket Tryout', item: `${base}/paket` },
          { '@type': 'ListItem', position: 3, name, item: url }
        ]
      }
    ]
  };
}

export function buildKisiKisiHubJsonLd(
  countsByBidang: Record<SeoBidangSlug, number>,
  dateModified = new Date().toISOString(),
  origin = SEO_SITE_ORIGIN
): Record<string, unknown> {
  const base = origin.replace(/\/+$/, '');
  const safeDate = Number.isFinite(Date.parse(dateModified))
    ? new Date(dateModified).toISOString()
    : `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`;
  const url = `${base}/kisi-kisi`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildAuthorityGraphNodes(base),
      {
        '@type': 'CollectionPage',
        name: 'Kisi-Kisi Resmi CAT BKN & UKOM 2026/2027 (6 Jalur Lengkap)',
        description:
          'Perbandingan lengkap kisi-kisi, regulasi, durasi, jumlah soal live, dan ambang batas 6 jalur seleksi CAT BKN & UKOM Nakes CBT 2026/2027.',
        url,
        inLanguage: 'id-ID',
        dateModified: safeDate,
        isPartOf: { '@id': `${base}/#website` },
        publisher: { '@id': `${base}/#organization` }
      },
      {
        '@type': 'ItemList',
        name: '6 Jalur Kisi-Kisi CAT BKN & UKOM 2026/2027',
        numberOfItems: SEO_PILLAR_ROUTES.length,
        itemListElement: SEO_PILLAR_ROUTES.map((pillar, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: pillar.title,
          url: `${base}/kisi-kisi/${pillar.slug}`,
          description: `${pillar.regulationRef} · ${countsByBidang[pillar.slug] || 0} soal aktif · ${pillar.passingGradeSummary}`
        }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: 'Kisi-Kisi', item: url }
        ]
      }
    ]
  };
}

export function buildPaketHubJsonLd(
  salesPackages?: readonly Partial<SalesPackage2027>[],
  origin = SEO_SITE_ORIGIN
): Record<string, unknown> {
  const base = origin.replace(/\/+$/, '');
  const url = `${base}/paket`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildAuthorityGraphNodes(base),
      {
        '@type': 'CollectionPage',
        name: 'Daftar 6 Paket Tryout CAT BKN & UKOM 2026/2027',
        description:
          'Katalog lengkap 6 paket simulasi tryout CAT BKN & UKOM Nakes CBT sekali bayar sesuai kisi-kisi resmi 2026/2027.',
        url,
        inLanguage: 'id-ID',
        isPartOf: { '@id': `${base}/#website` },
        publisher: { '@id': `${base}/#organization` }
      },
      {
        '@type': 'ItemList',
        name: '6 Paket Tryout CAT BKN & UKOM 2026/2027',
        numberOfItems: SEO_PACKAGE_ROUTES.length,
        itemListElement: SEO_PACKAGE_ROUTES.map((meta, idx) => {
          const live = salesPackages?.find(p => p.id === meta.packageId);
          const title = live?.title ? stripTrailingUjiLive(live.title) : meta.title;
          const desc = (live?.subtitle || live?.cardSummary || meta.shortSummary).trim();
          const price =
            typeof live?.discountPrice === 'number' && live.discountPrice > 0
              ? live.discountPrice
              : meta.defaultPrice;
          const pkgUrl = `${base}/paket/${meta.slug}`;
          return {
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'Course',
              name: title,
              description: desc,
              url: pkgUrl,
              provider: { '@id': `${base}/#organization` },
              offers: {
                '@type': 'Offer',
                url: pkgUrl,
                price: String(Math.round(price)),
                priceCurrency: 'IDR',
                availability: 'https://schema.org/InStock'
              }
            }
          };
        })
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: 'Paket Tryout', item: url }
        ]
      }
    ]
  };
}

export function buildSoalHubJsonLd(
  countsByBidang: Record<SeoBidangSlug, number>,
  freeSamples: readonly PublicSeoQuestion[],
  dateModified = new Date().toISOString(),
  origin = SEO_SITE_ORIGIN
): Record<string, unknown> {
  const base = origin.replace(/\/+$/, '');
  const safeDate = Number.isFinite(Date.parse(dateModified))
    ? new Date(dateModified).toISOString()
    : `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`;
  const url = `${base}/soal`;
  const total = SEO_PILLAR_ROUTES.reduce((acc, p) => acc + (countsByBidang[p.slug] || 0), 0);
  const safeFree = freeSamples.filter(q => q.isFreeSample).slice(0, 60);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildAuthorityGraphNodes(base),
      {
        '@type': 'CollectionPage',
        name: 'Bank Soal Latihan CAT BKN & UKOM 2026/2027',
        description: `Direktori ${total.toLocaleString('id-ID')} butir soal latihan CAT BKN & UKOM Nakes CBT lintas 6 jalur seleksi beserta 60 sampel gratis terbuka.`,
        url,
        inLanguage: 'id-ID',
        dateModified: safeDate,
        isPartOf: { '@id': `${base}/#website` },
        publisher: { '@id': `${base}/#organization` }
      },
      {
        '@type': 'ItemList',
        name: 'Direktori Sampel Gratis & Jalur Bank Soal',
        numberOfItems: safeFree.length > 0 ? safeFree.length : SEO_PILLAR_ROUTES.length,
        itemListElement:
          safeFree.length > 0
            ? safeFree.map((q, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: `${q.code} — ${q.topic}`,
                url: `${base}${buildQuestionPath(q.bidangSlug, q.code)}`
              }))
            : SEO_PILLAR_ROUTES.map((pillar, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: `Bank Soal ${pillar.shortName} (${countsByBidang[pillar.slug] || 0} soal)`,
                url: `${base}/kisi-kisi/${pillar.slug}`
              }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: 'Bank Soal', item: url }
        ]
      }
    ]
  };
}

export function buildPillarJsonLd(
  pillar: SeoPillarMeta,
  totalQuestions: number,
  dateModified = new Date().toISOString(),
  origin = SEO_SITE_ORIGIN
): Record<string, unknown> {
  const base = origin.replace(/\/+$/, '');
  const url = `${base}/kisi-kisi/${pillar.slug}`;
  const safeDate = Number.isFinite(Date.parse(dateModified))
    ? new Date(dateModified).toISOString()
    : `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildAuthorityGraphNodes(base),
      {
        '@type': 'Article',
        headline: pillar.title,
        description: pillar.metaDescription,
        inLanguage: 'id-ID',
        dateModified: safeDate,
        mainEntityOfPage: url,
        isPartOf: { '@id': `${base}/#website` },
        author: { '@id': `${base}/#organization` },
        publisher: { '@id': `${base}/#organization` }
      },
      {
        '@type': 'LearningResource',
        name: pillar.title,
        description: `${pillar.answerFirstSummary} Mencakup ${totalQuestions} butir latihan.`,
        educationalLevel: 'Seleksi ASN / Exit Exam',
        inLanguage: 'id-ID',
        dateModified: safeDate,
        url,
        isPartOf: { '@id': `${base}/#website` },
        publisher: { '@id': `${base}/#organization` },
        isAccessibleForFree: true
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: 'Kisi-Kisi', item: `${base}/kisi-kisi` },
          { '@type': 'ListItem', position: 3, name: `Kisi-Kisi ${pillar.shortName}`, item: url }
        ]
      }
    ]
  };
}

export function buildSoalBidangHubJsonLd(
  pillar: SeoPillarMeta,
  totalQuestions: number,
  dateModified = new Date().toISOString(),
  origin = SEO_SITE_ORIGIN
): Record<string, unknown> {
  const base = origin.replace(/\/+$/, '');
  const url = `${base}/soal/${pillar.slug}`;
  const safeDate = Number.isFinite(Date.parse(dateModified))
    ? new Date(dateModified).toISOString()
    : `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildAuthorityGraphNodes(base),
      {
        '@type': 'CollectionPage',
        name: `Bank Soal ${pillar.shortName} 2026/2027`,
        description: `Kumpulan ${totalQuestions.toLocaleString('id-ID')} soal latihan ${pillar.shortName} sesuai ${pillar.regulationRef} dengan navigasi per halaman.`,
        url,
        inLanguage: 'id-ID',
        dateModified: safeDate,
        isPartOf: { '@id': `${base}/#website` },
        publisher: { '@id': `${base}/#organization` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: 'Soal', item: `${base}/soal` },
          { '@type': 'ListItem', position: 3, name: pillar.shortName, item: url }
        ]
      }
    ]
  };
}

export function buildQuestionJsonLd(
  q: PublicSeoQuestion,
  pillar: SeoPillarMeta,
  origin = SEO_SITE_ORIGIN
): Record<string, unknown> {
  const base = origin.replace(/\/+$/, '');
  const url = `${base}${buildQuestionPath(pillar.slug, q.code)}`;
  const framework = buildOfficialAnalysisFramework(q, pillar);

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${base}/` },
      { '@type': 'ListItem', position: 2, name: 'Soal', item: `${base}/soal` },
      {
        '@type': 'ListItem',
        position: 3,
        name: pillar.shortName,
        item: `${base}/soal/${pillar.slug}`
      },
      { '@type': 'ListItem', position: 4, name: q.code, item: url }
    ]
  };

  const faqNode = {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: [
      {
        '@type': 'Question',
        name: `Apa acuan regulasi dan target waktu untuk soal ${q.code} (${pillar.shortName})?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Soal ${q.code} mengacu pada ${framework.regulationRef} untuk subtes ${framework.subtestLabel}. Target waktu pengerjaan ideal adalah ${framework.targetPace} dengan sistem skor ${framework.scoringSystem}.`
        }
      },
      {
        '@type': 'Question',
        name: `Bagaimana strategi mengerjakan soal ${framework.subtestLabel} ${pillar.shortName} secara efektif?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            q.isFreeSample && q.tip
              ? `${q.tip} Pelajari pula kumpulan soal sejenis di ${base}/soal/${pillar.slug}.`
              : `Baca kalimat pertanyaan utama terlebih dahulu, tandai kata kunci regulasi/konteks, eliminasi opsi yang paling tidak relevan, dan jaga ritme ${framework.targetPace}. Lihat kisi-kisi lengkap di ${base}/kisi-kisi/${pillar.slug}.`
        }
      }
    ]
  };

  const safeDate = Number.isFinite(Date.parse(q.updatedAt))
    ? new Date(q.updatedAt).toISOString()
    : `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`;
  const cleanStem = cleanVerbatimStemText(q.stem);
  const metaDesc = buildQuestionMetaDescription(q, pillar);
  const imageNode = (() => {
    if (q.richContent?.visual_type !== 'image_path') return null;
    const rawPath =
      typeof q.richContent.visual_payload === 'string'
        ? q.richContent.visual_payload
        : String((q.richContent.visual_payload as { path?: unknown })?.path || '');
    const check = validateLocalFiguralPath(rawPath);
    if (!check.valid || !check.path) return null;
    return {
      '@type': 'ImageObject',
      '@id': `${url}#image`,
      url: `${base}${check.path}`,
      contentUrl: `${base}${check.path}`,
      caption: toPlainReadableText(q.richContent.visual_alt || `Diagram soal ${q.code}`)
    };
  })();

  if (q.isFreeSample && q.answerKey) {
    const accepted = q.options.find(o => o.id === q.answerKey);
    const suggested = q.options
      .filter(o => o.id !== q.answerKey)
      .map(o => ({
        '@type': 'Answer',
        text: `${o.id}. ${toPlainReadableText(o.text)}`
      }));

    return {
      '@context': 'https://schema.org',
      '@graph': [
        ...buildAuthorityGraphNodes(base),
        {
          '@type': 'Quiz',
          '@id': `${url}#quiz`,
          name: buildQuestionTitle(q, pillar),
          description: metaDesc,
          url,
          inLanguage: 'id-ID',
          dateModified: safeDate,
          isAccessibleForFree: true,
          isPartOf: { '@id': `${base}/#website` },
          publisher: { '@id': `${base}/#organization` },
          ...(imageNode ? { image: { '@id': `${url}#image` } } : {}),
          educationalAlignment: {
            '@type': 'AlignmentObject',
            alignmentType: 'teaches',
            targetName: q.topic
          },
          hasPart: [
            {
              '@type': 'Question',
              name: `${q.code}: ${q.topic}`,
              text: cleanStem,
              eduQuestionType: 'Multiple choice',
              acceptedAnswer: {
                '@type': 'Answer',
                text: `${q.answerKey}. ${toPlainReadableText(accepted?.text || '')}${q.explanation ? ` — ${toPlainReadableText(q.explanation)}` : ''}`
              },
              suggestedAnswer: suggested
            }
          ]
        },
        ...(imageNode ? [imageNode] : []),
        faqNode,
        breadcrumb
      ]
    };
  }

  // Paid question: strict Google Paywalled Content schema (no answers, no scores, no explanation, class selector only)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...buildAuthorityGraphNodes(base),
      {
        '@type': ['WebPage', 'LearningResource'],
        '@id': `${url}#resource`,
        name: buildQuestionTitle(q, pillar),
        description: metaDesc,
        url,
        inLanguage: 'id-ID',
        dateModified: safeDate,
        isAccessibleForFree: false,
        isPartOf: { '@id': `${base}/#website` },
        publisher: { '@id': `${base}/#organization` },
        mainEntity: {
          '@type': 'Question',
          name: `${q.code}: ${q.topic}`,
          text: cleanStem,
          eduQuestionType: 'Multiple choice',
          suggestedAnswer: q.options.map(o => ({
            '@type': 'Answer',
            text: `${o.id}. ${o.text}`
          }))
        },
        ...(imageNode ? { image: { '@id': `${url}#image` } } : {}),
        hasPart: [
          {
            '@type': 'WebPageElement',
            isAccessibleForFree: false,
            cssSelector: '.paywall-locked-explanation'
          }
        ]
      },
      ...(imageNode ? [imageNode] : []),
      breadcrumb
    ]
  };
}

export const SSR_SEO_DATA_SCRIPT_ID = '__CAT_SSR_SEO_DATA__';

export interface PublicSeoHydrationItem {
  code: string;
  bidangSlug: SeoBidangSlug;
  topic: string;
  category?: string;
  regulationRef?: string;
  isFreeSample: boolean;
}

export type PublicSeoHydrationPayload =
  | {
      kind: 'kisiHub';
      path: string;
      totalUnique: number;
      countsByBidang: Record<SeoBidangSlug, number>;
      updatedAt: string;
    }
  | {
      kind: 'paketHub';
      path: string;
      totalUnique: number;
      countsByBidang: Record<SeoBidangSlug, number>;
      updatedAt: string;
    }
  | {
      kind: 'soalHub';
      path: string;
      totalUnique: number;
      countsByBidang: Record<SeoBidangSlug, number>;
      updatedAt: string;
      freeSamples: PublicSeoHydrationItem[];
    }
  | {
      kind: 'paket';
      path: string;
      slug: string;
      totalForPillar: number;
      sampleItems: PublicSeoHydrationItem[];
    }
  | {
      kind: 'kisi';
      path: string;
      slug: SeoBidangSlug;
      page: number;
      total: number;
      totalPages: number;
      items: PublicSeoHydrationItem[];
    }
  | {
      kind: 'soalBidang';
      path: string;
      slug: SeoBidangSlug;
      page: number;
      total: number;
      totalPages: number;
      items: PublicSeoHydrationItem[];
    }
  | {
      kind: 'soal';
      path: string;
      slug: SeoBidangSlug;
      code: string;
      question: PublicSeoQuestion;
      prev: { code: string; topic: string } | null;
      next: { code: string; topic: string } | null;
      related: Array<{ code: string; topic: string }>;
    }
  | {
      kind: 'notfound';
      path: string;
    };

export function sanitizePublicSeoQuestionForHydration(
  q: PublicSeoQuestion
): PublicSeoQuestion {
  const isFree = Boolean(q.isFreeSample);
  const pillar = getPillarBySlug(q.bidangSlug);
  const safeOptions = (q.options || []).map(opt => ({
    id: String(opt.id || ''),
    text: String(opt.text || ''),
    ...(opt.visual ? { visual: opt.visual } : {}),
    ...(opt.visualTile ? { visualTile: opt.visualTile } : {})
  }));
  const safeRich = sanitizeRichContentForPublicSeo(q.richContent);
  const clean: PublicSeoQuestion = {
    code: String(q.code || ''),
    bidangSlug: q.bidangSlug,
    domainId: q.domainId || pillar?.domainId || 'CPNS_UMUM',
    domainLabel: String(q.domainLabel || pillar?.shortName || q.bidangSlug || ''),
    category: String(q.category || ''),
    subTrack: String(q.subTrack || q.category || ''),
    topic: String(q.topic || ''),
    regulationRef: String(q.regulationRef || pillar?.regulationRef || ''),
    stem: String(q.stem || ''),
    options: safeOptions,
    ...(safeRich ? { richContent: safeRich } : {}),
    isFreeSample: isFree,
    updatedAt: String(q.updatedAt || '')
  };
  if (isFree) {
    if (q.answerKey) clean.answerKey = String(q.answerKey);
    if (q.explanation) clean.explanation = String(q.explanation);
    if (q.tip) clean.tip = String(q.tip);
    if (q.optionScores && typeof q.optionScores === 'object') {
      clean.optionScores = { ...q.optionScores };
    }
  }
  if (typeof q.explanationLen === 'number' && Number.isFinite(q.explanationLen)) {
    clean.explanationLen = Math.floor(q.explanationLen);
  }
  return clean;
}

export function serializeSafeJsonForScript(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function readSsrSeoHydrationData(): PublicSeoHydrationPayload | null {
  if (typeof document === 'undefined') return null;
  try {
    const el = document.getElementById(SSR_SEO_DATA_SCRIPT_ID);
    if (!el || !el.textContent) return null;
    const parsed = JSON.parse(el.textContent) as PublicSeoHydrationPayload;
    if (!parsed || typeof parsed !== 'object' || typeof parsed.kind !== 'string') {
      return null;
    }
    if (parsed.kind === 'soal' && parsed.question) {
      return {
        ...parsed,
        question: sanitizePublicSeoQuestionForHydration(parsed.question)
      };
    }
    return parsed;
  } catch {
    return null;
  }
}

export interface EdgeSeoInjectionInput {
  title: string;
  description: string;
  canonicalUrl: string;
  robots?: string;
  ogType?: 'website' | 'article';
  jsonLd: Record<string, unknown>;
  bodyHtml?: string;
  prevUrl?: string;
  nextUrl?: string;
  extraLinks?: Array<{ rel: string; type?: string; href: string; title?: string }>;
  hydrationData?: PublicSeoHydrationPayload;
}

export function injectEdgeSeoIntoHtml(
  baseHtml: string,
  meta: EdgeSeoInjectionInput
): string {
  let html = baseHtml || '<!doctype html><html lang="id"><head><meta charset="UTF-8" /><title>CAT — Cetak ASN Terbaik</title></head><body><div id="root"></div></body></html>';

  const safeTitle = escapeHtml(truncateAtWordBoundary(meta.title, 70));
  const safeDesc = escapeHtml(truncateAtWordBoundary(meta.description, 160));
  const safeCanonical = escapeHtml(meta.canonicalUrl);
  const safeRobots = escapeHtml(
    meta.robots || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  );
  const safeOgType = escapeHtml(meta.ogType || 'website');
  const safeOgImage = escapeHtml(SEO_OG_IMAGE_URL);
  const safeJsonLd = serializeSafeJsonForScript(meta.jsonLd);

  const headExtras: string[] = [];

  // Replace existing core tags safely (or append if absent from base template)
  if (/<title>[\s\S]*?<\/title>/i.test(html)) {
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  } else {
    headExtras.push(`<title>${safeTitle}</title>`);
  }
  if (/<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i.test(html)) {
    html = html.replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    );
  } else {
    headExtras.push(`<meta name="description" content="${safeDesc}" />`);
  }
  if (/<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/i.test(html)) {
    html = html.replace(
      /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="robots" content="${safeRobots}" />`
    );
  } else {
    headExtras.push(`<meta name="robots" content="${safeRobots}" />`);
  }
  if (/<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i.test(html)) {
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
      `<link rel="canonical" href="${safeCanonical}" />`
    );
  } else {
    headExtras.push(`<link rel="canonical" href="${safeCanonical}" />`);
  }

  const upsertMeta = (attr: 'property' | 'name', key: string, value: string) => {
    const re = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[\\s\\S]*?"\\s*\\/?>`, 'i');
    const tag = `<meta ${attr}="${key}" content="${value}" />`;
    if (re.test(html)) {
      html = html.replace(re, tag);
    } else {
      headExtras.push(tag);
    }
  };

  upsertMeta('property', 'og:site_name', escapeHtml('Siap ASN — CAT Studihome ID'));
  upsertMeta('property', 'og:locale', 'id_ID');
  upsertMeta('property', 'og:type', safeOgType);
  upsertMeta('property', 'og:title', safeTitle);
  upsertMeta('property', 'og:description', safeDesc);
  upsertMeta('property', 'og:url', safeCanonical);
  if (!/<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/?>/i.test(html)) {
    headExtras.push(`<meta property="og:image" content="${safeOgImage}" />`);
  }
  if (!/<meta\s+name="twitter:card"\s+content="[\s\S]*?"\s*\/?>/i.test(html)) {
    headExtras.push(`<meta name="twitter:card" content="summary_large_image" />`);
  }
  upsertMeta('name', 'twitter:title', safeTitle);
  upsertMeta('name', 'twitter:description', safeDesc);

  // Replace %VITE_SITE_URL% placeholders if present
  html = html.replace(/%VITE_SITE_URL%/g, SEO_SITE_ORIGIN);

  if (!/\/feed-soal\.xml/i.test(html)) {
    headExtras.push(
      `<link rel="alternate" type="application/atom+xml" title="Feed Soal CAT BKN" href="${SEO_SITE_ORIGIN}/feed-soal.xml" />`
    );
  }
  if (!/\/llms\.txt/i.test(html)) {
    headExtras.push(
      `<link rel="alternate" type="text/markdown" title="Ringkasan LLM GEO" href="${SEO_SITE_ORIGIN}/llms.txt" />`
    );
  }
  if (meta.prevUrl) headExtras.push(`<link rel="prev" href="${escapeHtml(meta.prevUrl)}" />`);
  if (meta.nextUrl) headExtras.push(`<link rel="next" href="${escapeHtml(meta.nextUrl)}" />`);
  if (meta.extraLinks) {
    for (const l of meta.extraLinks) {
      headExtras.push(
        `<link rel="${escapeHtml(l.rel)}"${l.type ? ` type="${escapeHtml(l.type)}"` : ''} href="${escapeHtml(l.href)}"${l.title ? ` title="${escapeHtml(l.title)}"` : ''} />`
      );
    }
  }

  const hydrationTag = meta.hydrationData
    ? `<script id="${SSR_SEO_DATA_SCRIPT_ID}" type="application/json">${serializeSafeJsonForScript(
        meta.hydrationData.kind === 'soal'
          ? {
              ...meta.hydrationData,
              question: sanitizePublicSeoQuestionForHydration(meta.hydrationData.question)
            }
          : meta.hydrationData
      )}</script>`
    : '';

  if (hydrationTag) {
    headExtras.push(hydrationTag);
  }

  const ldTag = `<script type="application/ld+json">${safeJsonLd}</script>`;
  if (/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i.test(html)) {
    html = html.replace(
      /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `${ldTag}\n    ${headExtras.join('\n    ')}`
    );
  } else {
    html = html.replace(/<\/head>/i, `    ${ldTag}\n    ${headExtras.join('\n    ')}\n  </head>`);
  }

  if (meta.bodyHtml) {
    html = html.replace(
      /<div\s+id="root">\s*<\/div>/i,
      `<div id="root">${meta.bodyHtml}</div>`
    );
  }

  return html;
}
