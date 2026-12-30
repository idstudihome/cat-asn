import { getQuestionsForPackage2027, PACKAGES_2027 } from '../data/bank2027';
import {
  ADMIN_DUAL_MODE_QUESTIONS,
  classifyQuestionTrack,
  enrichQuestionMetadata
} from '../data/dualModeBanks';
import { FR_PREDIKSI_2027_BANK } from '../data/frPrediksi2027Bank';
import {
  FR_RECALL_CPNS_2025_BANK,
  getHighProbability2027FromFr2025
} from '../data/frRecallCpns2025Bank';
import { FR_RECALL_EXPANSION_2027 } from '../data/frRecallExpansion2027';
import { isProdMode } from '../api';
import {
  advanceToNextExamBlock,
  buildPppkTwoStageBlocks,
  evaluateBknAttemptResult,
  getCpnsDurationSeconds,
  hasNextExamBlock,
  isPppkTrack,
  isQuestionInActiveBlock,
  isSkbRankingPackage,
  normalizeCpnsFormation
} from './bknCompliance2027';
import { stripQuestionSecretsForActiveExam } from './catExamEngine';
import {
  rehydrateShuffledQuestion,
  shuffleTryoutWithinBlocks
} from './questionQuality';
import type {
  Attempt,
  CpnsFormationCategory,
  HeroSlideConfig,
  ManagedUser2027,
  OrderRecord2027,
  ParticipantProfile2027,
  PppkTeknisScoringMode,
  PromoConfig2027,
  PublicContent2027,
  PurchaseNoticeItem,
  PurchaseNoticeMode,
  Question,
  Result,
  SalesPackage2027,
  Testimonial2027,
  TrialTrackId
} from '../types';

import { HOME_FAQ_ITEMS, type HomeFaqItem } from '../data/homeFaq';
import {
  resolvePackageIdWithLegacy,
  SIX_SALES_PACKAGES_2027
} from './packageCatalog';
import {
  DEFAULT_PURCHASE_NOTICE_MODE,
  cloneDefaultPurchaseNotices,
  isLegacy35PurchaseNoticesSeed,
  sanitizePurchaseNoticeMode,
  sanitizePurchaseNotices
} from './purchaseNotices';

const CUSTOM_BANK_STORAGE_KEY = 'cat_siap_asn_custom_bank_v1';
const QUESTIONS_SYNC_CHANNEL = 'cat_siap_asn_questions_sync';
const QUESTIONS_UPDATED_EVENT = 'cat-questions-updated';

const STORAGE_KEY = 'cat_siap_asn_2027_v1';
const SCHEMA_VERSION = 18;

export const ADMIN_WHATSAPP_NUMBER =
  (import.meta.env.VITE_ADMIN_WHATSAPP || '6285111581115').replace(
    /[^0-9]/g,
    ''
  ) || '6285111581115';

export type LocalCatState = {
  schemaVersion: number;
  profile: ParticipantProfile2027;
  promoConfig: PromoConfig2027;
  salesPackages: SalesPackage2027[];
  publicContent: PublicContent2027;
  heroSlides: HeroSlideConfig[];
  testimonials: Testimonial2027[];
  faqItems?: HomeFaqItem[];
  purchaseNotices?: PurchaseNoticeItem[];
  purchaseNoticeMode?: PurchaseNoticeMode;
  realPurchaseNotices?: PurchaseNoticeItem[];
  orders: OrderRecord2027[];
  managedUsers: ManagedUser2027[];
  activeMemberEmail: string | null;
  activePackageId: string | null;
  localVipRole: 'participant' | 'admin' | null;
  attempts: Record<string, Attempt>;
  flagsByAttempt: Record<string, Record<string, boolean>>;
};

export const DEFAULT_PARTICIPANT_2027: ParticipantProfile2027 = {
  fullName: 'PESERTA TRYOUT ASN 2027',
  nik: '3171012708990001',
  participantNumber: '27-3001-1945-0082',
  formation: 'Analis Kebijakan Ahli Pertama / Fungsional',
  agency: 'Instansi Pusat & Daerah (Tryout SSCASN 2027)',
  location: 'Tilok Mandiri CAT BKN · Stasiun Tryout Web',
  pinSession: '202788'
};

export const DEFAULT_PROMO_CONFIG_2027: PromoConfig2027 = {
  promoTitle: 'Paket Fokus Sesuai Lowongan Formasi Terbanyak Wajib Tes CAT BKN 2027',
  originalPrice: 499000,
  discountPrice: 149000,
  discountBadge: 'HEMAT 70% · PROMO BATCH TERBATAS',
  urgencyNote:
    'Pembayaran QRIS sekali bayar. Kode masuk 8 angka dikirim via WhatsApp setelah pembayaran diverifikasi.',
  merchantName: 'CAT SIAP ASN OFFICIAL EDU',
  nmid: 'ID2027089945110',
  qrisImageUrl: '',
  whatsappNumber: ADMIN_WHATSAPP_NUMBER,
  quotaRemaining: 9
};

export const DEFAULT_SALES_PACKAGES_2027: SalesPackage2027[] =
  SIX_SALES_PACKAGES_2027;

export const DEFAULT_PUBLIC_CONTENT_2027: PublicContent2027 = {
  pageEyebrow: 'PERSIAPAN TERKALIBRASI SSCASN 2027 · CPNS & PPPK-PNS',
  pageHeadline: 'Selangkah lebih siap.',
  pageSubheadline:
    'Pilih paket sesuai lowongan formasi terbanyak yang wajib tes CAT BKN 2027: Guru, Tenaga Kesehatan, Non-Guru (SMA/D3/S1 Umum), atau CPNS & Teknis.',
  heroBadge: 'Batch Terbatas',
  heroTitle:
    'Selisih 1 Poin Menentukan NIP Anda di 2027. Fokus di Paket Bidang Formasi Anda.',
  heroDescription:
    'Tryout CAT BKN CPNS dan PPPK dengan timer asli, hitung ambang batas otomatis, dan pembahasan ringkas sesuai formasi yang Anda lamar.',
  heroFootnote: 'Uji coba soal diagnostik langsung tanpa akun.',
  heroTargetScore: '458 / 550',
  whatsappAdmin: ADMIN_WHATSAPP_NUMBER
};

export const DEFAULT_HERO_SLIDES_2027: HeroSlideConfig[] = [
  {
    id: 'alumni-1',
    signatureName: 'Rina Marlina',
    initials: 'RM',
    quote:
      'Dulu saya sudah coba tiga bimbel dan aplikasi tryout lain, tapi soal pedagogiknya masih hafalan teori. Di Siap ASN kasus kelasnya persis layar BKN, trik bedah opsi bobot 5-nya yang bikin saya lolos peringkat 1 Guru PPPK.',
    packageId: 'pkg-02',
    ctaLabel: 'Lihat Lengkap Guru',
    uniformAlt: 'Potret Rina Marlina mengenakan seragam batik KORPRI ASN',
    imageSrc: '/images/testimoni-1.webp'
  },
  {
    id: 'alumni-2',
    signatureName: 'Agus Setiawan',
    initials: 'AS',
    quote:
      'Saya sempat langganan platform lain yang isinya ribuan soal acak sampai bingung mulai dari mana. Pindah ke Siap ASN baru terasa terarah, rutin latihan 30 menit tiap malam sepulang kerja malah bikin skor teknis saya melonjak dan lolos.',
    packageId: 'pkg-04',
    ctaLabel: 'Lihat PPPK Teknis',
    uniformAlt: 'Potret Agus Setiawan mengenakan seragam PDH khaki ASN',
    imageSrc: '/images/testimoni-2.webp'
  },
  {
    id: 'alumni-3',
    signatureName: 'Sari Rahmawati',
    initials: 'SR',
    quote:
      'Beda jauh sama website tryout biasa yang sering macet dan pembahasannya cuma kunci jawaban singkat. Di sini rumus cepat TIU-nya langsung ke inti, ritme 110 soal jadi kebiasa, alhamdulillah SKD saya tembus 458.',
    packageId: 'pkg-01',
    ctaLabel: 'Lihat SKD CPNS',
    uniformAlt: 'Potret Sari Rahmawati mengenakan kemeja putih tes CPNS',
    imageSrc: '/images/testimoni-3.webp'
  },
  {
    id: 'alumni-4',
    signatureName: 'Budi Santoso',
    initials: 'BS',
    quote:
      'Kebiasaan yang paling ngaruh buat saya: tiap selesai tryout langsung ulang soal yang ragu di pembahasan Siap ASN. Dibanding dua aplikasi lain yang pernah saya beli, timer dua tahap di sini paling bikin tenang pas hari H.',
    packageId: 'pkg-02',
    ctaLabel: 'Lihat Lengkap Guru',
    uniformAlt: 'Potret Budi Santoso mengenakan kemeja batik kerja guru',
    imageSrc: '/images/testimoni-4.webp'
  },
  {
    id: 'alumni-5',
    signatureName: 'Sari Nuraini',
    initials: 'SN',
    quote:
      'Jadwal shift rumah sakit bikin susah ikut kelas live di platform lain. Enaknya di Siap ASN bisa nyicil latihan kasus triase dari HP sepulang jaga, soalnya langsung ke keselamatan pasien bukan teori panjang, akhirnya diangkat PPPK.',
    packageId: 'pkg-03',
    ctaLabel: 'Lihat Lengkap Nakes',
    uniformAlt: 'Potret Sari Nuraini mengenakan seragam putih tenaga kesehatan dan stetoskop',
    imageSrc: '/images/testimoni-5.webp'
  }
];

function isSafeHeroImageUrl(raw: string): boolean {
  const val = (raw || '').trim();
  if (!val) return false;
  if (val.startsWith('/') && !val.startsWith('//')) return true;
  if (/^data:image\/svg\+xml/i.test(val)) return false;
  if (/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,/i.test(val)) return true;
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

// Dev-only sandbox accounts & sample orders — strictly tree-shaken out of production bundles (import.meta.env.DEV === false in prod build)
export const DEFAULT_MANAGED_USERS_2027: ManagedUser2027[] = import.meta.env.DEV
  ? [
      {
        id: 'usr-admin-1',
        name: 'Administrator Sandbox',
        email: 'admin.demo@siapasn.local',
        whatsapp: '6281200000000',
        role: 'admin',
        packageId: 'pkg-02',
        packageTitle: 'Akses Penuh Administrator',
        loginCode: 'DEV-ADMIN-2027',
        enabled: true,
        approvedAt: '2026-11-26T10:00:00.000Z'
      },
      {
        id: 'usr-guru-1',
        name: 'Rina Kartika, S.Pd.',
        email: 'rina.guru@siapasn.local',
        whatsapp: '6281234567801',
        role: 'participant',
        packageId: 'pkg-02',
        packageTitle: 'Lengkap Guru',
        ownedPackageIds: ['pkg-02'],
        loginCode: 'DEV-GURU-01',
        enabled: true,
        approvedAt: '2026-11-26T15:10:00.000Z'
      },
      {
        id: 'usr-nakes-1',
        name: 'dr. Sinta Wulandari',
        email: 'sinta.nakes@siapasn.local',
        whatsapp: '6281234567803',
        role: 'participant',
        packageId: 'pkg-03',
        packageTitle: 'Lengkap Nakes',
        ownedPackageIds: ['pkg-03'],
        loginCode: 'DEV-NAKES-01',
        enabled: true,
        approvedAt: '2026-11-26T16:20:00.000Z'
      },
      {
        id: 'usr-nonguru-1',
        name: 'Budi Santoso, S.AP.',
        email: 'budi.teknis@siapasn.local',
        whatsapp: '6281234567802',
        role: 'participant',
        packageId: 'pkg-04',
        packageTitle: 'PPPK Teknis & Operasional',
        ownedPackageIds: ['pkg-04'],
        loginCode: 'DEV-NONGURU-01',
        enabled: true,
        approvedAt: '2026-11-26T12:45:00.000Z'
      },
      {
        id: 'usr-cpns-1',
        name: 'Dimas Pratama, S.Kom.',
        email: 'dimas.cpns@siapasn.local',
        whatsapp: '6281234567804',
        role: 'participant',
        packageId: 'pkg-01',
        packageTitle: 'SKD CPNS 2026/2027',
        ownedPackageIds: ['pkg-01'],
        loginCode: 'DEV-CPNS-01',
        enabled: true,
        approvedAt: '2026-11-26T17:00:00.000Z'
      }
    ]
  : [];

export const DEFAULT_ORDERS_2027: OrderRecord2027[] = import.meta.env.DEV
  ? [
      {
        id: 'ORD-2027-903',
        buyerName: 'Dewi Lestari, S.Pd.',
        buyerEmail: 'dewi.lestari@siapasn.local',
        buyerWhatsapp: '081298765432',
        packageId: 'pkg-02',
        packageTitle: 'Lengkap Guru',
        amount: 69000,
        status: 'pending',
        loginCode: '',
        createdAt: '2026-11-26T19:30:00.000Z'
      },
      {
        id: 'ORD-2027-902',
        buyerName: 'Rina Kartika, S.Pd.',
        buyerEmail: 'rina.guru@siapasn.local',
        buyerWhatsapp: '081234567801',
        packageId: 'pkg-02',
        packageTitle: 'Lengkap Guru',
        amount: 69000,
        status: 'approved',
        loginCode: 'DEV-GURU-01',
        createdAt: '2026-11-26T15:10:00.000Z'
      },
      {
        id: 'ORD-2027-901',
        buyerName: 'Budi Santoso, S.AP.',
        buyerEmail: 'budi.teknis@siapasn.local',
        buyerWhatsapp: '081234567802',
        packageId: 'pkg-04',
        packageTitle: 'PPPK Teknis & Operasional',
        amount: 59000,
        status: 'approved',
        loginCode: 'DEV-NONGURU-01',
        createdAt: '2026-11-26T12:45:00.000Z'
      }
    ]
  : [];

export const DEFAULT_TESTIMONIALS_2027: Testimonial2027[] = [
  {
    id: 'testi-1',
    name: 'Rina Marlina, S.Pd. — PPPK Guru SD',
    text: 'Awalnya bingung soal SJT pedagogik yg opsinya mirip banget 😅. Alhamdulillah habis rutin latihan malem di sini, sekarang udah kebaca pola jawaban bobot 5 yg fokus ke murid.'
  },
  {
    id: 'testi-2',
    name: 'Fajar Nugroho, S.Kom. — CPNS Pranata Komputer',
    text: 'Min mau cerita dong, tryout SKD-nya beneran bikin melek. TWK penalaran sama TKP dilema birokrasinya mirip bgt rasanya pas ujian. Skor TIU ku jg pelan2 naik gara2 timer 100 menitnya.'
  },
  {
    id: 'testi-3',
    name: 'Ns. Fitri Handayani, S.Kep. — PPPK Perawat RSUD',
    text: 'Jujur terbantu bgt sih. Pulang shift malem tinggal buka HP latihan 15 menit udah dapet pembahasan triase sama 6 SKP yg ringkas, ga bikin ngantuk baca teori panjang.'
  },
  {
    id: 'testi-4',
    name: 'Budi Santoso, S.AP. — PPPK Penata Layanan Operasional',
    text: 'Akhirnya nemu latihan teknis non-guru yg nyambung sm kerjaan kantor. Soal tata naskah SRIKANDI sm arsip digitalnya rapi, enak bgt buat ngejar formasi tahun ini.'
  },
  {
    id: 'testi-5',
    name: 'Apt. Nabila Putri, S.Farm. — UKOM Nakes Apoteker CBT',
    text: 'Gila sih vignette UKOM-nya berasa banget vibes exit exam beneran 😭. Tadi latihan 1 soal 1 menit awalnya keteteran, seminggu dibiasain akhirnya lebih kalem ngejar target STR.'
  },
  {
    id: 'testi-6',
    name: 'Raka Pratama — Calon Taruna PKN STAN (Kedinasan)',
    text: 'Keren min paket Kedinasan-nya udah dipisah PG TKP 156 sesuai aturan baru. Kemarin sempat nge-stuck di deret & silogisme, untung pembahasan cepatnya gampang diikutin.'
  },
  {
    id: 'testi-7',
    name: 'Dedi Kurniawan, S.Pd. — PPPK Guru Matematika SMP',
    text: 'Simulasi CAT-nya ringan bgt dibuka di HP kentang sekalipun wkwk. Habis ngajar sore tinggal cicil 1 paket, pembahasan kasus kelasnya to the point ga muter-muter.'
  },
  {
    id: 'testi-8',
    name: 'Salsa Aulia, S.E. — CPNS Analis Kebijakan',
    text: 'Dulu tiap TO SKD selalu gugur di TKP padahal TWK TIU aman. Pas baca evaluasi passing grade otomatis di sini baru ngeh mana aspek yg sering kepeleset, ngebantu pol!'
  },
  {
    id: 'testi-9',
    name: 'dr. Maya Putri — PPPK Dokter Puskesmas',
    text: 'Kasus keselamatan pasien sama regulasi UU Kesehatan terbaru di paket Nakes ini akurat bgt sih. Ga campur aduk sm soal bidang lain, jadi hemat waktu buat yg praktek tiap hari.'
  },
  {
    id: 'testi-10',
    name: 'Rizky Ramadhan — PPPK Operator Layanan Operasional',
    text: 'Awalnya minder sm soal manajerial & sosiokultural krn baru pertama daftar. Ternyata setelah dibedah per opsi nilainya di sini jadi tau kenapa opsi A skor 4 bukan yg B.'
  },
  {
    id: 'testi-11',
    name: 'Bdn. Intan Permata, S.Tr.Keb. — UKOM Nakes Bidan CBT',
    text: 'Temen satu angkatan pada nyaranin buat persiapan UKOM Nakes, ternyata beneran ngena. Soal kasus kebidanan & kegawatdaruratannya jelas alur ABCDE-nya, bismillah sekali uji langsung kompeten!'
  },
  {
    id: 'testi-12',
    name: 'Dimas Saputra — Pejuang STIS & IPDN (Kedinasan)',
    text: 'Serius enak bgt ritme latihannya buat anak sekolah kedinasan. Pulang bimbel tinggal ulang soal yg masih merah aja, jadi ga capek ngulang dari nol lagi.'
  },
  {
    id: 'testi-13',
    name: 'Lilis Suryani, S.Pd. — PPPK Guru BK SMP',
    text: 'Yang paling kepake buat aku fitur pembahasan tiap opsinya sih. Dulu sering nebak doang di soal SJT & wawancara integritas, sekarang jauh lebih pede pas klik simpan.'
  },
  {
    id: 'testi-14',
    name: 'Andi Wijaya, S.T. — CPNS Pengawas Jalan & Jembatan',
    text: 'Suka karena ga banyak iklan atau tombol ribet. Login langsung latihan SKD 110 soal, timer jalan rapi, habis selesai langsung keluar ranking sm evaluasi subtes.'
  },
  {
    id: 'testi-15',
    name: 'Ratna Komala, A.Md.Kes. — PPPK Radiografer RS',
    text: 'Cocok banget buat nakes yg jadwalnya ga tentu. Ga perlu buka laptop terus, pas jam istirahat jaga bisa kerjain 10-15 soal klinis dari HP dan progresnya langsung kesimpen.'
  },
  {
    id: 'testi-16',
    name: 'Taufik Hidayat, S.Sos. — PPPK Teknis Administrasi',
    text: 'Terima kasih min, buat kita pejuang teknis non-guru bahasanya enak dibaca ga kaku kayak modul diktat. Dari skor awal masih mepet sekarang TO udah aman terus di atas target.'
  }
];

const DEFAULT_STATE: LocalCatState = {
  schemaVersion: SCHEMA_VERSION,
  profile: DEFAULT_PARTICIPANT_2027,
  promoConfig: DEFAULT_PROMO_CONFIG_2027,
  salesPackages: DEFAULT_SALES_PACKAGES_2027,
  publicContent: DEFAULT_PUBLIC_CONTENT_2027,
  heroSlides: DEFAULT_HERO_SLIDES_2027,
  testimonials: DEFAULT_TESTIMONIALS_2027,
  orders: DEFAULT_ORDERS_2027,
  managedUsers: DEFAULT_MANAGED_USERS_2027,
  activeMemberEmail: null,
  activePackageId: null,
  localVipRole: null,
  attempts: {},
  flagsByAttempt: {}
};

export function generateEightDigitLoginCode(): string {
  const range = 90000000;
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    // Rejection sampling eliminates modulo bias for cryptographically uniform 8-digit codes
    const limit = 0x100000000 - (0x100000000 % range);
    const buf = new Uint32Array(1);
    let value = 0;
    do {
      crypto.getRandomValues(buf);
      value = buf[0];
    } while (value >= limit);
    return String(10000000 + (value % range));
  }
  return String(Math.floor(10000000 + Math.random() * range));
}

export function generateLoginCodeForPackage(
  _packageId?: string,
  _seedName = ''
): string {
  return generateEightDigitLoginCode();
}

export function normalizeWhatsappPhone(raw: string): string {
  const digits = (raw || '').replace(/[^0-9]/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) {
    return '62' + digits.slice(1);
  }
  if (digits.startsWith('8')) {
    return '62' + digits;
  }
  return digits;
}

export function buildWhatsAppConfirmationUrl(params: {
  buyerName: string;
  buyerEmail?: string;
  buyerWhatsapp?: string;
  packageTitle: string;
  amount: number;
  whatsappNumber?: string;
}): string {
  const targetPhone =
    normalizeWhatsappPhone(params.whatsappNumber || ADMIN_WHATSAPP_NUMBER) ||
    ADMIN_WHATSAPP_NUMBER;
  const nameText = (params.buyerName || 'Peserta CAT ASN 2027').trim();
  const emailText = (params.buyerEmail || '-').trim();
  const waText = (params.buyerWhatsapp || '-').trim();
  const message =
    `Halo Admin, saya sudah melakukan pembayaran. Produk: ${params.packageTitle} Nama: ${nameText} Email Login: ${emailText} No. WhatsApp: ${waText} Berikut saya lampirkan bukti pembayaran:\n\n` +
    `Terima kasih.`;
  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
}

export function buildAdminConfirmPackageWaUrl(params: {
  packageTitle: string;
  amount: number;
  buyerName?: string;
  buyerEmail?: string;
  buyerWhatsapp?: string;
  whatsappNumber?: string;
}): string {
  const targetPhone =
    normalizeWhatsappPhone(params.whatsappNumber || ADMIN_WHATSAPP_NUMBER) ||
    ADMIN_WHATSAPP_NUMBER;
  const cleanName = (params.buyerName || '').trim();
  const cleanEmail = (params.buyerEmail || '').trim();
  const cleanWa = (params.buyerWhatsapp || '').trim();
  const detailParts: string[] = [];
  if (cleanName) detailParts.push(`Nama: ${cleanName}`);
  if (cleanEmail) detailParts.push(`Email: ${cleanEmail}`);
  if (cleanWa) detailParts.push(`No. HP/WA: ${cleanWa}`);
  const detailLine = detailParts.length > 0 ? `\n${detailParts.join('\n')}` : '';
  const message =
    `Halo Admin CAT Siap ASN, saya ingin konfirmasi pembayaran & aktivasi akun untuk:\n` +
    `Paket: ${params.packageTitle}\n` +
    `Nominal Promo: ${formatRupiah(params.amount)}${detailLine}\n\n` +
    `Mohon bantu verifikasi & aktivasi akun Google saya. Terima kasih.`;
  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
}

export function buildCustomerWhatsAppApprovalUrl(params: {
  customerName: string;
  customerEmail: string;
  customerWhatsapp: string;
  packageTitle: string;
  loginCode: string;
}): string {
  const targetPhone =
    normalizeWhatsappPhone(params.customerWhatsapp) || '6281234567890';
  const message =
    `Halo ${params.customerName}, pembayaran Anda untuk *${params.packageTitle}* telah *DISETUJUI* oleh Admin CAT Siap ASN.\n\n` +
    `Akun Anda kini sudah *AKTIF*. Silakan masuk menggunakan data login berikut:\n` +
    `Email / No. WA: ${params.customerEmail}${
      params.customerWhatsapp ? ` / ${params.customerWhatsapp}` : ''
    }\n` +
    `Kode Masuk (8 Angka): *${params.loginCode}*\n\n` +
    `Selamat belajar dan semoga sukses lulus ASN 2027!`;
  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
}

export function buildCustomerGoogleApprovalWaUrl(params: {
  customerName: string;
  customerEmail: string;
  customerWhatsapp: string;
  packageTitle: string;
}): string {
  const targetPhone =
    normalizeWhatsappPhone(params.customerWhatsapp) || '6281234567890';
  const message =
    `Halo ${params.customerName}, pembayaran Anda untuk *${params.packageTitle}* telah *DISETUJUI* oleh Admin CAT Siap ASN.\n\n` +
    `Akun Google Anda (*${params.customerEmail}*) kini sudah *AKTIF*.\n` +
    `Silakan buka website CAT Siap ASN lalu klik tombol *Lanjutkan dengan Google* menggunakan akun tersebut untuk langsung mengakses paket Anda.\n\n` +
    `Selamat belajar dan semoga sukses lulus ASN 2027!`;
  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
}

export function migrateState(raw: unknown): LocalCatState {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(DEFAULT_STATE);
  }
  const obj = raw as Partial<LocalCatState>;
  const profile: ParticipantProfile2027 = {
    ...DEFAULT_PARTICIPANT_2027,
    ...(obj.profile && typeof obj.profile === 'object' ? obj.profile : {})
  };
  const promoRaw: Partial<PromoConfig2027> =
    obj.promoConfig && typeof obj.promoConfig === 'object' ? obj.promoConfig : {};
  const promoConfig: PromoConfig2027 = {
    ...DEFAULT_PROMO_CONFIG_2027,
    ...promoRaw,
    originalPrice:
      Number.isFinite(Number(promoRaw.originalPrice)) &&
      Number(promoRaw.originalPrice) > 0
        ? Number(promoRaw.originalPrice)
        : DEFAULT_PROMO_CONFIG_2027.originalPrice,
    discountPrice:
      Number.isFinite(Number(promoRaw.discountPrice)) &&
      Number(promoRaw.discountPrice) > 0
        ? Number(promoRaw.discountPrice)
        : DEFAULT_PROMO_CONFIG_2027.discountPrice,
    quotaRemaining:
      Number.isFinite(Number(promoRaw.quotaRemaining)) &&
      Number(promoRaw.quotaRemaining) >= 1
        ? Number(promoRaw.quotaRemaining)
        : DEFAULT_PROMO_CONFIG_2027.quotaRemaining
  };

  let salesPackages: SalesPackage2027[];
  const isOlderSchema = (obj.schemaVersion ?? 0) < SCHEMA_VERSION;
  if (isOlderSchema) {
    // Migrasi aman v18: selalu tampilkan tepat 6 paket bersih (PKG-01..PKG-06) tanpa menghapus order/akses lama
    const savedByNewId = new Map<string, SalesPackage2027>();
    if (Array.isArray(obj.salesPackages)) {
      obj.salesPackages.forEach(sp => {
        const mappedId = resolvePackageIdWithLegacy(sp.id);
        if (mappedId && !savedByNewId.has(mappedId)) {
          savedByNewId.set(mappedId, sp);
        }
      });
    }
    salesPackages = DEFAULT_SALES_PACKAGES_2027.map(def => {
      const saved = savedByNewId.get(def.id);
      return {
        ...structuredClone(def),
        qrisImageUrl: saved?.qrisImageUrl || def.qrisImageUrl
      };
    });
  } else if (Array.isArray(obj.salesPackages) && obj.salesPackages.length > 0) {
    // Preserve exact Admin order & deletions on current schema version (never resurrect deleted defaults)
    const seenIds = new Set<string>();
    const normalized: SalesPackage2027[] = [];
    obj.salesPackages.forEach((sp, idx) => {
      if (!sp || typeof sp !== 'object') return;
      const mappedId = resolvePackageIdWithLegacy(sp.id);
      if (!mappedId || seenIds.has(mappedId)) return;
      seenIds.add(mappedId);
      const fallback =
        DEFAULT_SALES_PACKAGES_2027.find(d => d.id === mappedId) ||
        DEFAULT_SALES_PACKAGES_2027[idx] ||
        DEFAULT_SALES_PACKAGES_2027[0];
      const origPrice =
        Number.isFinite(Number(sp.originalPrice)) && Number(sp.originalPrice) > 0
          ? Number(sp.originalPrice)
          : fallback.originalPrice;
      const discPrice =
        Number.isFinite(Number(sp.discountPrice)) && Number(sp.discountPrice) > 0
          ? Number(sp.discountPrice)
          : fallback.discountPrice;
      normalized.push({
        ...fallback,
        ...sp,
        id: mappedId,
        packageCode: sp.packageCode || fallback.packageCode,
        originalPrice: origPrice,
        discountPrice: discPrice,
        promoPrice:
          Number.isFinite(Number(sp.promoPrice)) && Number(sp.promoPrice) > 0
            ? Number(sp.promoPrice)
            : discPrice,
        cardSummary:
          typeof sp.cardSummary === 'string' && sp.cardSummary.trim()
            ? sp.cardSummary
            : sp.subtitle || fallback.cardSummary,
        folderSubtracks:
          Array.isArray(sp.folderSubtracks) && sp.folderSubtracks.length > 0
            ? sp.folderSubtracks
            : fallback.folderSubtracks,
        qrisImageUrl:
          typeof sp.qrisImageUrl === 'string'
            ? sp.qrisImageUrl
            : fallback.qrisImageUrl,
        examPackageIds:
          Array.isArray(sp.examPackageIds) && sp.examPackageIds.length > 0
            ? sp.examPackageIds
            : fallback.examPackageIds,
        features:
          Array.isArray(sp.features) && sp.features.length > 0
            ? sp.features
            : fallback.features
      });
    });
    salesPackages =
      normalized.length > 0
        ? normalized
        : structuredClone(DEFAULT_SALES_PACKAGES_2027);
  } else {
    salesPackages = structuredClone(DEFAULT_SALES_PACKAGES_2027);
  }

  const publicContent: PublicContent2027 = {
    ...DEFAULT_PUBLIC_CONTENT_2027,
    ...(obj.publicContent && typeof obj.publicContent === 'object'
      ? obj.publicContent
      : {}),
    heroDescription: isOlderSchema
      ? DEFAULT_PUBLIC_CONTENT_2027.heroDescription
      : obj.publicContent?.heroDescription ||
        DEFAULT_PUBLIC_CONTENT_2027.heroDescription,
    heroFootnote: isOlderSchema
      ? DEFAULT_PUBLIC_CONTENT_2027.heroFootnote
      : obj.publicContent?.heroFootnote ||
        DEFAULT_PUBLIC_CONTENT_2027.heroFootnote
  };

  let heroSlides: HeroSlideConfig[];
  if (Array.isArray(obj.heroSlides) && obj.heroSlides.length > 0) {
    heroSlides = obj.heroSlides
      .filter(s => s && typeof s === 'object' && typeof s.signatureName === 'string' && typeof s.quote === 'string')
      .map((s, idx) => {
        const fallback = DEFAULT_HERO_SLIDES_2027[idx] || DEFAULT_HERO_SLIDES_2027[0];
        const cleanName = s.signatureName.trim() || fallback.signatureName;
        const cleanImg = typeof s.imageSrc === 'string' && isSafeHeroImageUrl(s.imageSrc)
          ? s.imageSrc.trim()
          : fallback.imageSrc;
        return {
          id: typeof s.id === 'string' && s.id.trim() ? s.id.trim() : fallback.id,
          signatureName: cleanName,
          initials: (typeof s.initials === 'string' && s.initials.trim()
            ? s.initials.trim()
            : cleanName.split(/\s+/).map(p => p[0] || '').join('')
          ).slice(0, 3).toUpperCase() || fallback.initials,
          quote: s.quote.trim() || fallback.quote,
          packageId: typeof s.packageId === 'string' && s.packageId.trim()
            ? resolvePackageIdWithLegacy(s.packageId)
            : fallback.packageId,
          ctaLabel: typeof s.ctaLabel === 'string' && s.ctaLabel.trim()
            ? s.ctaLabel.trim()
            : fallback.ctaLabel,
          uniformAlt: typeof s.uniformAlt === 'string' && s.uniformAlt.trim()
            ? s.uniformAlt.trim()
            : fallback.uniformAlt,
          imageSrc: cleanImg
        };
      });
    if (heroSlides.length === 0) {
      heroSlides = structuredClone(DEFAULT_HERO_SLIDES_2027);
    }
  } else {
    heroSlides = structuredClone(DEFAULT_HERO_SLIDES_2027);
  }

  let testimonials: Testimonial2027[];
  if (Array.isArray(obj.testimonials) && obj.testimonials.length > 0) {
    testimonials = obj.testimonials
      .filter(
        t =>
          t &&
          typeof t === 'object' &&
          typeof t.name === 'string' &&
          typeof t.text === 'string' &&
          t.name.trim().length > 0 &&
          t.text.trim().length > 0
      )
      .map((t, idx) => ({
        id: typeof t.id === 'string' && t.id ? t.id : `testi-${idx + 1}`,
        name: t.name.trim(),
        text: t.text.trim()
      }));
    if (testimonials.length === 0) {
      testimonials = structuredClone(DEFAULT_TESTIMONIALS_2027);
    }
  } else {
    testimonials = structuredClone(DEFAULT_TESTIMONIALS_2027);
  }

  const rawOrders: OrderRecord2027[] = isProdMode()
    ? []
    : Array.isArray(obj.orders)
      ? obj.orders
          .filter(o => o && typeof o === 'object' && typeof o.id === 'string' && o.id.trim())
          .map(o => {
            const mappedPkgId = resolvePackageIdWithLegacy(o.packageId);
            const canonicalPkg = DEFAULT_SALES_PACKAGES_2027.find(p => p.id === mappedPkgId);
            const wasLegacyId = mappedPkgId !== o.packageId;
            return {
              ...o,
              id: o.id.trim(),
              packageId: canonicalPkg ? canonicalPkg.id : o.packageId,
              packageTitle:
                wasLegacyId && canonicalPkg
                  ? canonicalPkg.title
                  : o.packageTitle || canonicalPkg?.title || '',
              buyerWhatsapp: o.buyerWhatsapp || ''
            };
          })
      : structuredClone(DEFAULT_ORDERS_2027);

  const ordersMap = new Map<string, OrderRecord2027>();
  for (const ord of rawOrders) {
    ordersMap.set(ord.id, ord);
  }
  const orders: OrderRecord2027[] = Array.from(ordersMap.values());

  let managedUsers: ManagedUser2027[];
  if (isProdMode()) {
    // Produksi menggunakan autentikasi server Supabase — jangan menyuntikkan akun default lokal
    managedUsers = [];
  } else if (Array.isArray(obj.managedUsers) && obj.managedUsers.length > 0) {
    const defaultByEmail = new Map(
      DEFAULT_MANAGED_USERS_2027.map(d => [d.email.toLowerCase(), d])
    );
    const defaultById = new Map(
      DEFAULT_MANAGED_USERS_2027.map(d => [d.id, d])
    );
    const existingList = obj.managedUsers
      .filter(u => u && typeof u === 'object' && typeof u.id === 'string' && u.id.trim())
      .map(u => {
        const cleanId = u.id.trim();
        const emailLower = (u.email || '').trim().toLowerCase();
        const def = defaultByEmail.get(emailLower) || defaultById.get(cleanId);
        const isSandboxAdmin =
          def?.role === 'admin' || cleanId === 'usr-admin-1';
        if (isSandboxAdmin && def) {
          return {
            ...def,
            ...u,
            id: def.id,
            email: def.email,
            role: 'admin' as const,
            enabled: true,
            whatsapp: u.whatsapp || def.whatsapp,
            loginCode:
              typeof u.loginCode === 'string' && u.loginCode.trim().length >= 6
                ? u.loginCode.trim()
                : def.loginCode,
            approvedAt:
              typeof u.approvedAt === 'string' && u.approvedAt.trim()
                ? u.approvedAt
                : def.approvedAt
          };
        }
        const hasLegacyActiveCode =
          Boolean(u.enabled) &&
          typeof u.loginCode === 'string' &&
          u.loginCode.trim().length >= 6;
        const mappedPkgId = resolvePackageIdWithLegacy(u.packageId);
        const canonicalPkg = DEFAULT_SALES_PACKAGES_2027.find(p => p.id === mappedPkgId);
        const mappedOwnedIds = Array.isArray(u.ownedPackageIds)
          ? Array.from(
              new Set(
                u.ownedPackageIds
                  .map(pid => resolvePackageIdWithLegacy(pid))
                  .filter(Boolean)
              )
            )
          : undefined;
        return {
          ...u,
          id: cleanId,
          packageId: canonicalPkg ? canonicalPkg.id : u.packageId,
          packageTitle:
            mappedPkgId !== u.packageId && canonicalPkg
              ? canonicalPkg.title
              : u.packageTitle,
          ownedPackageIds: mappedOwnedIds,
          whatsapp: u.whatsapp || '',
          approvedAt:
            typeof u.approvedAt === 'string' && u.approvedAt.trim()
              ? u.approvedAt
              : hasLegacyActiveCode
                ? def?.approvedAt || new Date().toISOString()
                : ''
        };
      });

    // Deduplicate existing entries by id (prefer canonical sandbox email if same id existed twice in legacy storage)
    const dedupedById = new Map<string, ManagedUser2027>();
    for (const u of existingList) {
      const prev = dedupedById.get(u.id);
      if (!prev) {
        dedupedById.set(u.id, u);
        continue;
      }
      const canonical = defaultById.get(u.id);
      const uMatchesCanonical =
        canonical && u.email.toLowerCase() === canonical.email.toLowerCase();
      const prevMatchesCanonical =
        canonical && prev.email.toLowerCase() === canonical.email.toLowerCase();
      if (uMatchesCanonical && !prevMatchesCanonical) {
        dedupedById.set(u.id, u);
      } else if (!prevMatchesCanonical && u.enabled && !prev.enabled) {
        dedupedById.set(u.id, u);
      }
    }

    const uniqueExisting = Array.from(dedupedById.values());
    const existingIds = new Set(uniqueExisting.map(u => u.id));
    const existingEmails = new Set(
      uniqueExisting.map(u => (u.email || '').toLowerCase())
    );
    const missingDefaults = DEFAULT_MANAGED_USERS_2027.filter(
      d => !existingIds.has(d.id) && !existingEmails.has(d.email.toLowerCase())
    );
    managedUsers = [...uniqueExisting, ...missingDefaults];
  } else {
    managedUsers = structuredClone(DEFAULT_MANAGED_USERS_2027);
  }

  const localVipRole =
    obj.localVipRole === 'participant' || obj.localVipRole === 'admin'
      ? obj.localVipRole
      : null;

  const activeMemberEmail =
    typeof obj.activeMemberEmail === 'string' ? obj.activeMemberEmail : null;
  const activePackageId =
    typeof obj.activePackageId === 'string' ? obj.activePackageId : null;

  const attempts: Record<string, Attempt> =
    obj.attempts && typeof obj.attempts === 'object' && !Array.isArray(obj.attempts)
      ? obj.attempts
      : {};
  const flagsByAttempt: Record<string, Record<string, boolean>> =
    obj.flagsByAttempt &&
    typeof obj.flagsByAttempt === 'object' &&
    !Array.isArray(obj.flagsByAttempt)
      ? obj.flagsByAttempt
      : {};

  const faqItems: HomeFaqItem[] =
    Array.isArray(obj.faqItems) && obj.faqItems.length > 0
      ? obj.faqItems
          .filter(
            (f): f is HomeFaqItem =>
              Boolean(f) &&
              typeof f === 'object' &&
              typeof f.question === 'string' &&
              typeof f.answer === 'string' &&
              f.question.trim().length > 0 &&
              f.answer.trim().length > 0
          )
          .slice(0, 24)
          .map((f, idx) => ({
            id: (typeof f.id === 'string' && f.id.trim() ? f.id.trim() : `faq-${idx + 1}`).slice(0, 60),
            question: f.question.trim().slice(0, 220),
            answer: f.answer.trim().slice(0, 600)
          }))
      : structuredClone(HOME_FAQ_ITEMS);

  const sanitizedNotices = sanitizePurchaseNotices(obj.purchaseNotices);
  const purchaseNotices =
    !sanitizedNotices || isLegacy35PurchaseNoticesSeed(sanitizedNotices)
      ? cloneDefaultPurchaseNotices()
      : sanitizedNotices;
  const purchaseNoticeMode = sanitizePurchaseNoticeMode(obj.purchaseNoticeMode);
  const realPurchaseNotices = sanitizePurchaseNotices(obj.realPurchaseNotices) ?? [];

  return {
    schemaVersion: SCHEMA_VERSION,
    profile,
    promoConfig,
    salesPackages,
    publicContent,
    heroSlides,
    testimonials,
    faqItems,
    purchaseNotices,
    purchaseNoticeMode,
    realPurchaseNotices,
    orders,
    managedUsers,
    activeMemberEmail,
    activePackageId,
    localVipRole,
    attempts,
    flagsByAttempt
  };
}

export function loadLocalCatState(): LocalCatState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return migrateState({});
    return migrateState(JSON.parse(raw));
  } catch {
    return migrateState({});
  }
}

export const CATALOG_SYNC_CHANNEL_NAME = 'cat_siap_asn_catalog_sync';
export const CATALOG_UPDATED_EVENT_NAME = 'cat-catalog-updated';

let lastLocalSaveError: string | null = null;

export function getLastLocalSaveError(): string | null {
  return lastLocalSaveError;
}

export function emitCatalogUpdated(
  scope:
    | 'all'
    | 'promo'
    | 'salesPackages'
    | 'publicContent'
    | 'heroSlides'
    | 'testimonials'
    | 'faqItems'
    | 'purchaseNotices' = 'all'
): void {
  try {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent(CATALOG_UPDATED_EVENT_NAME, { detail: { scope, at: Date.now() } })
      );
    }
  } catch {
    // Ignore in restricted environments
  }
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(CATALOG_SYNC_CHANNEL_NAME);
      ch.postMessage({ scope, at: Date.now() });
      ch.close();
    }
  } catch {
    // Ignore if BroadcastChannel is unavailable
  }
}

export function saveLocalCatState(state: LocalCatState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    lastLocalSaveError = null;
    return true;
  } catch (err) {
    lastLocalSaveError =
      err instanceof Error && /quota/i.test(err.name + ' ' + err.message)
        ? 'Memori browser penuh. Gunakan gambar QRIS lebih kecil (atau URL gambar) lalu simpan ulang.'
        : 'Gagal menyimpan perubahan ke penyimpanan browser.';
    return false;
  }
}

export function getParticipantProfile(): ParticipantProfile2027 {
  return loadLocalCatState().profile;
}

export function saveParticipantProfile(
  patch: Partial<ParticipantProfile2027>
): ParticipantProfile2027 {
  const state = loadLocalCatState();
  state.profile = { ...state.profile, ...patch };
  saveLocalCatState(state);
  return state.profile;
}

export function getPromoConfig(): PromoConfig2027 {
  return loadLocalCatState().promoConfig;
}

export function savePromoConfig(
  patch: Partial<PromoConfig2027>,
  options?: { silentEvent?: boolean }
): PromoConfig2027 {
  const state = loadLocalCatState();
  const merged = { ...state.promoConfig, ...patch };
  const orig = Math.max(1000, Math.round(Number(merged.originalPrice) || 499000));
  const disc = Math.min(orig, Math.max(1000, Math.round(Number(merged.discountPrice) || 149000)));
  state.promoConfig = {
    ...merged,
    originalPrice: orig,
    discountPrice: disc,
    quotaRemaining: Math.max(1, Math.min(999, Math.round(Number(merged.quotaRemaining) || 9)))
  };
  if (saveLocalCatState(state) && !options?.silentEvent) {
    emitCatalogUpdated('promo');
  }
  return state.promoConfig;
}

export function getSalesPackages(): SalesPackage2027[] {
  return loadLocalCatState().salesPackages;
}

export function saveSalesPackages(
  packages: SalesPackage2027[],
  options?: { silentEvent?: boolean }
): SalesPackage2027[] {
  const state = loadLocalCatState();
  state.salesPackages = packages.map(p => {
    const orig = Math.max(1000, Math.round(Number(p.originalPrice) || 499000));
    const promoExplicit = typeof p.promoEnabled === 'boolean' ? p.promoEnabled : undefined;
    const rawDisc = Math.max(1000, Math.round(Number(p.discountPrice) || orig));
    const disc = promoExplicit === false ? orig : Math.min(orig, rawDisc);
    const resolvedPromoEnabled =
      promoExplicit !== undefined ? promoExplicit : orig > disc;
    return {
      ...p,
      originalPrice: orig,
      discountPrice: disc,
      promoPrice: disc,
      promoEnabled: resolvedPromoEnabled,
      cardSummary:
        typeof p.cardSummary === 'string' && p.cardSummary.trim()
          ? p.cardSummary.trim()
          : (p.subtitle || '').trim()
    };
  });
  if (state.salesPackages[0]) {
    state.promoConfig = {
      ...state.promoConfig,
      originalPrice: state.salesPackages[0].originalPrice,
      discountPrice: state.salesPackages[0].discountPrice
    };
  }
  if (saveLocalCatState(state) && !options?.silentEvent) {
    emitCatalogUpdated('salesPackages');
  }
  return state.salesPackages;
}

export function getPublicContent(): PublicContent2027 {
  return loadLocalCatState().publicContent;
}

export function savePublicContent(
  patch: Partial<PublicContent2027>
): PublicContent2027 {
  const state = loadLocalCatState();
  state.publicContent = { ...state.publicContent, ...patch };
  if (saveLocalCatState(state)) {
    emitCatalogUpdated('publicContent');
  }
  return state.publicContent;
}

export function getHeroSlides(): HeroSlideConfig[] {
  return loadLocalCatState().heroSlides;
}

export function saveHeroSlides(slides: HeroSlideConfig[]): HeroSlideConfig[] {
  const state = loadLocalCatState();
  const cleaned = slides
    .map((s, idx) => {
      const fallback = DEFAULT_HERO_SLIDES_2027[idx] || DEFAULT_HERO_SLIDES_2027[0];
      const signatureName = (s.signatureName || '').trim();
      const quote = (s.quote || '').trim();
      if (!signatureName || !quote) return null;
      const autoInitials = signatureName
        .split(/\s+/)
        .map(w => w[0] || '')
        .join('')
        .slice(0, 3)
        .toUpperCase();
      return {
        id: (s.id || `alumni-${idx + 1}`).trim(),
        signatureName,
        initials: ((s.initials || autoInitials).trim() || fallback.initials).slice(0, 3).toUpperCase(),
        quote,
        packageId: resolvePackageIdWithLegacy(s.packageId) || fallback.packageId,
        ctaLabel: (s.ctaLabel || fallback.ctaLabel).trim(),
        uniformAlt: (s.uniformAlt || `Potret ${signatureName}`).trim(),
        imageSrc: isSafeHeroImageUrl(s.imageSrc) ? s.imageSrc.trim() : fallback.imageSrc
      };
    })
    .filter((item): item is HeroSlideConfig => Boolean(item));
  state.heroSlides =
    cleaned.length > 0 ? cleaned : structuredClone(DEFAULT_HERO_SLIDES_2027);
  if (saveLocalCatState(state)) {
    emitCatalogUpdated('heroSlides');
  }
  return state.heroSlides;
}

export function isStaleLegacyTestimonialsSeed(list: Testimonial2027[]): boolean {
  return (
    list.length === 16 &&
    list.some(
      t =>
        t.id === 'testi-2' &&
        /Dedi Kurniawan/i.test(t.name) &&
        /Tryout CAT-nya beneran mirip/i.test(t.text)
    ) &&
    !list.some(t =>
      /\b(ukom|kedinasan|stan|ipdn|stis)\b/i.test(`${t.name} ${t.text}`)
    )
  );
}

export function getTestimonials(): Testimonial2027[] {
  const stored = loadLocalCatState().testimonials;
  if (isStaleLegacyTestimonialsSeed(stored)) {
    return structuredClone(DEFAULT_TESTIMONIALS_2027);
  }
  return stored;
}

export function saveTestimonials(list: Testimonial2027[]): Testimonial2027[] {
  const state = loadLocalCatState();
  const cleaned = list
    .map((t, idx) => ({
      id: (t.id || `testi-${Date.now()}-${idx}`).trim(),
      name: (t.name || '').trim(),
      text: (t.text || '').trim()
    }))
    .filter(t => t.name.length > 0 && t.text.length > 0);
  state.testimonials =
    cleaned.length > 0 ? cleaned : structuredClone(DEFAULT_TESTIMONIALS_2027);
  if (saveLocalCatState(state)) {
    emitCatalogUpdated('testimonials');
  }
  return state.testimonials;
}

export function getFaqItems(): HomeFaqItem[] {
  const items = loadLocalCatState().faqItems;
  return Array.isArray(items) && items.length > 0
    ? items
    : structuredClone(HOME_FAQ_ITEMS);
}

export function saveFaqItems(
  list: HomeFaqItem[],
  options?: { silentEvent?: boolean }
): HomeFaqItem[] {
  const state = loadLocalCatState();
  const cleaned = list
    .slice(0, 24)
    .map((f, idx) => ({
      id: (f.id || `faq-${idx + 1}`).trim().slice(0, 60),
      question: (f.question || '').trim().slice(0, 220),
      answer: (f.answer || '').trim().slice(0, 600)
    }))
    .filter(f => f.question.length > 0 && f.answer.length > 0);
  state.faqItems =
    cleaned.length > 0 ? cleaned : structuredClone(HOME_FAQ_ITEMS);
  if (saveLocalCatState(state) && !options?.silentEvent) {
    emitCatalogUpdated('faqItems');
  }
  return state.faqItems;
}

export function getPurchaseNotices(): PurchaseNoticeItem[] {
  const cleaned = sanitizePurchaseNotices(loadLocalCatState().purchaseNotices);
  if (!cleaned || isLegacy35PurchaseNoticesSeed(cleaned)) {
    return cloneDefaultPurchaseNotices();
  }
  return cleaned;
}

export function savePurchaseNotices(
  list: PurchaseNoticeItem[],
  options?: { silentEvent?: boolean }
): PurchaseNoticeItem[] {
  const state = loadLocalCatState();
  const cleaned = sanitizePurchaseNotices(list);
  state.purchaseNotices = cleaned ?? cloneDefaultPurchaseNotices();
  if (saveLocalCatState(state) && !options?.silentEvent) {
    emitCatalogUpdated('purchaseNotices');
  }
  return state.purchaseNotices;
}

export function getPurchaseNoticeMode(): PurchaseNoticeMode {
  return sanitizePurchaseNoticeMode(
    loadLocalCatState().purchaseNoticeMode ?? DEFAULT_PURCHASE_NOTICE_MODE
  );
}

export function savePurchaseNoticeMode(
  mode: PurchaseNoticeMode,
  options?: { silentEvent?: boolean }
): PurchaseNoticeMode {
  const state = loadLocalCatState();
  const safe = sanitizePurchaseNoticeMode(mode);
  state.purchaseNoticeMode = safe;
  if (saveLocalCatState(state) && !options?.silentEvent) {
    emitCatalogUpdated('purchaseNotices');
  }
  return safe;
}

export function getRealPurchaseNotices(): PurchaseNoticeItem[] {
  return sanitizePurchaseNotices(loadLocalCatState().realPurchaseNotices) ?? [];
}

export function saveRealPurchaseNotices(
  list: PurchaseNoticeItem[],
  options?: { silentEvent?: boolean }
): PurchaseNoticeItem[] {
  const state = loadLocalCatState();
  state.realPurchaseNotices = sanitizePurchaseNotices(list) ?? [];
  if (saveLocalCatState(state) && !options?.silentEvent) {
    emitCatalogUpdated('purchaseNotices');
  }
  return state.realPurchaseNotices;
}

export function getOrders(): OrderRecord2027[] {
  return loadLocalCatState().orders;
}

export function createOrder(input: {
  buyerName: string;
  buyerEmail: string;
  buyerWhatsapp?: string;
  packageId: string;
  packageTitle: string;
  amount: number;
}): OrderRecord2027 {
  const state = loadLocalCatState();
  const id = `ORD-2027-${Math.floor(1000 + Math.random() * 9000)}`;
  const cleanName = input.buyerName.trim() || 'Peserta Baru ASN 2027';
  const cleanEmail =
    input.buyerEmail.trim().toLowerCase() || 'peserta@siapasn.id';
  const cleanWa = (input.buyerWhatsapp || '').trim();
  const canonicalPkgId = resolvePackageIdWithLegacy(input.packageId);
  const canonicalPkg = state.salesPackages.find(p => p.id === canonicalPkgId);
  const resolvedPkgId = canonicalPkg?.id || canonicalPkgId || input.packageId;
  const resolvedPkgTitle =
    (canonicalPkgId !== input.packageId && canonicalPkg?.title) ||
    input.packageTitle ||
    canonicalPkg?.title ||
    resolvedPkgId;

  // Deduplikasi order pending identik (email + paket sama) agar tidak menumpuk di Admin
  const existingPendingIdx = state.orders.findIndex(
    o =>
      o.status === 'pending' &&
      o.buyerEmail.toLowerCase() === cleanEmail &&
      resolvePackageIdWithLegacy(o.packageId) === resolvedPkgId
  );

  let record: OrderRecord2027;
  if (existingPendingIdx >= 0) {
    record = {
      ...state.orders[existingPendingIdx],
      buyerName: cleanName,
      buyerWhatsapp: cleanWa || state.orders[existingPendingIdx].buyerWhatsapp,
      packageId: resolvedPkgId,
      packageTitle: resolvedPkgTitle,
      amount: input.amount
    };
    state.orders = state.orders.map((o, i) =>
      i === existingPendingIdx ? record : o
    );
  } else {
    record = {
      id,
      buyerName: cleanName,
      buyerEmail: cleanEmail,
      buyerWhatsapp: cleanWa,
      packageId: resolvedPkgId,
      packageTitle: resolvedPkgTitle,
      amount: input.amount,
      status: 'pending',
      loginCode: '',
      createdAt: new Date().toISOString()
    };
    state.orders = [record, ...state.orders];
  }

  // Daftarkan pengguna dalam status belum aktif (enabled: false) sampai Admin klik Setujui.
  // PENTING: bila user sudah ada & aktif pada paket lain, JANGAN ubah ownedPackageIds-nya!
  const existingIdx = state.managedUsers.findIndex(
    u => u.email.toLowerCase() === cleanEmail
  );
  if (existingIdx === -1) {
    state.managedUsers = [
      {
        id: `usr-pending-${Date.now()}`,
        name: cleanName,
        email: cleanEmail,
        whatsapp: cleanWa,
        role: 'participant',
        authProvider: 'google',
        packageId: resolvedPkgId,
        packageTitle: resolvedPkgTitle,
        ownedPackageIds: [],
        loginCode: '',
        enabled: false,
        approvedAt: ''
      },
      ...state.managedUsers
    ];
  } else {
    const prev = state.managedUsers[existingIdx];
    state.managedUsers[existingIdx] = {
      ...prev,
      name: cleanName || prev.name,
      whatsapp: cleanWa || prev.whatsapp
    };
  }

  saveLocalCatState(state);
  return record;
}

export function updateMemberContactInfo(input: {
  email: string;
  fullName: string;
  whatsapp: string;
}): { fullName: string; whatsapp: string } {
  const cleanEmail = (input.email || '').trim().toLowerCase();
  const cleanName = (input.fullName || '').trim().slice(0, 120);
  const cleanWa = normalizeWhatsappPhone(input.whatsapp || '');
  const state = loadLocalCatState();

  if (cleanName) {
    state.profile = {
      ...state.profile,
      fullName: cleanName
    };
  }
  if (cleanEmail) {
    state.managedUsers = state.managedUsers.map(u =>
      u.email.toLowerCase() === cleanEmail
        ? {
            ...u,
            name: cleanName || u.name,
            whatsapp: cleanWa || u.whatsapp
          }
        : u
    );
    state.orders = state.orders.map(o =>
      o.buyerEmail.toLowerCase() === cleanEmail && o.status === 'pending'
        ? {
            ...o,
            buyerName: cleanName || o.buyerName,
            buyerWhatsapp: cleanWa || o.buyerWhatsapp
          }
        : o
    );
  }
  saveLocalCatState(state);
  return { fullName: cleanName, whatsapp: cleanWa };
}

export function approveOrder(orderId: string): {
  order: OrderRecord2027;
  user: ManagedUser2027;
  orders: OrderRecord2027[];
  users: ManagedUser2027[];
} {
  const state = loadLocalCatState();
  const target = state.orders.find(o => o.id === orderId);
  if (!target) {
    throw new Error('Data order tidak ditemukan.');
  }
  const code =
    /^\d{8}$/.test(target.loginCode)
      ? target.loginCode
      : generateEightDigitLoginCode();
  const approvedAt = new Date().toISOString();

  const updatedOrder: OrderRecord2027 = {
    ...target,
    status: 'approved',
    loginCode: code,
    approvedAt: target.approvedAt || approvedAt
  };

  state.orders = state.orders.map(o => (o.id === orderId ? updatedOrder : o));

  // Akumulasi seluruh paket yang telah disetujui untuk email pembeli ini
  const emailLower = target.buyerEmail.toLowerCase();
  const allApprovedPackageIds = Array.from(
    new Set(
      state.orders
        .filter(
          o =>
            o.status === 'approved' &&
            o.buyerEmail.toLowerCase() === emailLower &&
            Boolean(o.packageId)
        )
        .map(o => o.packageId)
    )
  );

  const existingUserIdx = state.managedUsers.findIndex(
    u => u.email.toLowerCase() === emailLower
  );

  let savedUser: ManagedUser2027;
  if (existingUserIdx >= 0) {
    const prev = state.managedUsers[existingUserIdx];
    const mergedOwned = Array.from(
      new Set([
        ...(prev.ownedPackageIds || []),
        ...(prev.packageId && prev.enabled ? [prev.packageId] : []),
        ...allApprovedPackageIds
      ])
    );
    savedUser = {
      ...prev,
      name: target.buyerName || prev.name,
      whatsapp: target.buyerWhatsapp || prev.whatsapp || '081234567890',
      // Jaga agar role admin tidak pernah turun menjadi participant
      role: prev.role === 'admin' ? 'admin' : 'participant',
      authProvider: prev.authProvider || 'google',
      packageId: target.packageId,
      packageTitle: target.packageTitle,
      ownedPackageIds: mergedOwned,
      loginCode: code,
      enabled: true,
      approvedAt: prev.approvedAt || approvedAt
    };
    state.managedUsers[existingUserIdx] = savedUser;
  } else {
    savedUser = {
      id: `usr-${Date.now()}`,
      name: target.buyerName,
      email: emailLower,
      whatsapp: target.buyerWhatsapp || '081234567890',
      role: 'participant',
      authProvider: 'google',
      packageId: target.packageId,
      packageTitle: target.packageTitle,
      ownedPackageIds: allApprovedPackageIds,
      loginCode: code,
      enabled: true,
      approvedAt
    };
    state.managedUsers = [savedUser, ...state.managedUsers];
  }

  saveLocalCatState(state);
  return {
    order: updatedOrder,
    user: savedUser,
    orders: state.orders,
    users: state.managedUsers
  };
}

export function rejectOrder(orderId: string): {
  orders: OrderRecord2027[];
  users: ManagedUser2027[];
  keptActive: boolean;
} {
  const state = loadLocalCatState();
  const target = state.orders.find(o => o.id === orderId);
  if (!target) {
    throw new Error('Data order tidak ditemukan.');
  }
  state.orders = state.orders.map(o =>
    o.id === orderId ? { ...o, status: 'rejected', loginCode: '' } : o
  );

  const emailLower = target.buyerEmail.toLowerCase();
  const remainingApproved = state.orders
    .filter(
      o =>
        o.id !== orderId &&
        o.status === 'approved' &&
        o.buyerEmail.toLowerCase() === emailLower
    )
    .sort((a, b) =>
      (b.approvedAt || b.createdAt).localeCompare(a.approvedAt || a.createdAt)
    );
  const keptActive = remainingApproved.length > 0;
  const remainingPkgIds = Array.from(
    new Set(remainingApproved.map(o => o.packageId).filter(Boolean))
  );

  state.managedUsers = state.managedUsers.map(u => {
    if (u.email.toLowerCase() !== emailLower || u.role === 'admin') {
      return u;
    }
    if (keptActive) {
      const latest = remainingApproved[0];
      return {
        ...u,
        enabled: true,
        packageId: latest.packageId,
        packageTitle: latest.packageTitle,
        ownedPackageIds: remainingPkgIds,
        loginCode: latest.loginCode || u.loginCode
      };
    }
    return {
      ...u,
      enabled: false,
      ownedPackageIds: [],
      loginCode: ''
    };
  });

  saveLocalCatState(state);
  return { orders: state.orders, users: state.managedUsers, keptActive };
}

/**
 * Hapus permanen satu order berstatus 'rejected' dari cache/storage lokal.
 * Tidak pernah menghapus akun member maupun order lain yang disetujui.
 */
export function deleteRejectedOrder(orderId: string): {
  deletedOrderId: string;
  orders: OrderRecord2027[];
} {
  const cleanId = (orderId || '').trim();
  const state = loadLocalCatState();
  const target = state.orders.find(o => o.id === cleanId);
  if (!target) {
    throw new Error('Data order tidak ditemukan.');
  }
  if (target.status !== 'rejected') {
    throw new Error('Hanya order berstatus ditolak yang dapat dihapus.');
  }
  state.orders = state.orders.filter(o => o.id !== cleanId);
  saveLocalCatState(state);
  return { deletedOrderId: cleanId, orders: state.orders };
}

/**
 * Ganti cache order lokal secara otoritatif dengan daftar dari server
 * agar order yang telah dihapus permanen tidak hidup kembali.
 */
export function replaceOrdersFromServer(
  serverOrders: OrderRecord2027[]
): OrderRecord2027[] {
  const state = loadLocalCatState();
  const deduped = new Map<string, OrderRecord2027>();
  for (const ord of serverOrders || []) {
    if (ord && typeof ord.id === 'string' && ord.id.trim()) {
      deduped.set(ord.id.trim(), { ...ord, id: ord.id.trim() });
    }
  }
  state.orders = Array.from(deduped.values());
  saveLocalCatState(state);
  return state.orders;
}

/**
 * Pangkas order lokal milik email member tertentu yang tidak lagi ada di server
 * (mencegah "zombie order" muncul kembali di riwayat akun member).
 */
export function pruneMemberLocalOrdersFromServer(
  emailInput: string,
  serverOrders: ReadonlyArray<{ id?: string | null }>
): OrderRecord2027[] {
  const cleanEmail = (emailInput || '').trim().toLowerCase();
  if (!cleanEmail) return [];
  const serverIds = new Set(
    (serverOrders || [])
      .map(o => String(o?.id || '').trim())
      .filter(Boolean)
  );
  const state = loadLocalCatState();
  let changed = false;
  state.orders = state.orders.filter(o => {
    if ((o.buyerEmail || '').trim().toLowerCase() !== cleanEmail) {
      return true;
    }
    const keep = serverIds.has(o.id);
    if (!keep) changed = true;
    return keep;
  });
  if (changed) {
    saveLocalCatState(state);
  }
  return state.orders.filter(
    o => (o.buyerEmail || '').trim().toLowerCase() === cleanEmail
  );
}

export function toggleManagedUserEnabled(
  userId: string,
  enabled: boolean
): ManagedUser2027[] {
  const state = loadLocalCatState();
  const target = state.managedUsers.find(u => u.id === userId);
  if (!target) {
    throw new Error('Data pengguna tidak ditemukan.');
  }
  if (target.role === 'admin') {
    throw new Error('Akun Administrator tidak dapat dinonaktifkan.');
  }
  state.managedUsers = state.managedUsers.map(u =>
    u.id === userId ? { ...u, enabled } : u
  );
  saveLocalCatState(state);
  return state.managedUsers;
}

export function getLocalOrdersByEmail(emailInput: string): OrderRecord2027[] {
  const clean = (emailInput || '').trim().toLowerCase();
  if (!clean) return [];
  const state = loadLocalCatState();
  return state.orders.filter(o => o.buyerEmail.toLowerCase() === clean);
}

export function getManagedUsers(): ManagedUser2027[] {
  return loadLocalCatState().managedUsers;
}

export function saveManagedUsers(users: ManagedUser2027[]): ManagedUser2027[] {
  const state = loadLocalCatState();
  const byId = new Map<string, ManagedUser2027>();
  for (const u of users) {
    if (u && typeof u.id === 'string' && u.id.trim()) {
      byId.set(u.id.trim(), { ...u, id: u.id.trim() });
    }
  }
  state.managedUsers = Array.from(byId.values());
  saveLocalCatState(state);
  return state.managedUsers;
}

export function resetUserDeviceQuota(userId: string): {
  user: ManagedUser2027;
  users: ManagedUser2027[];
} {
  const state = loadLocalCatState();
  const target = state.managedUsers.find(u => u.id === userId);
  if (!target) {
    throw new Error('Data pengguna tidak ditemukan.');
  }
  if (target.role === 'admin') {
    throw new Error('Akun Administrator tidak terkena batas perangkat.');
  }
  const updatedUser: ManagedUser2027 = {
    ...target,
    activeDeviceLabel: '',
    deviceSwitchCount: 0,
    deviceSwitchWindowStart: null,
    lastDeviceSwitchAt: null,
    registeredDeviceCount: 0
  };
  state.managedUsers = state.managedUsers.map(u =>
    u.id === userId ? updatedUser : u
  );
  saveLocalCatState(state);
  return { user: updatedUser, users: state.managedUsers };
}

export function isValidLoginIdentifier(identifierInput: string): boolean {
  const trimmed = (identifierInput || '').trim();
  if (!trimmed) return false;
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  if (isEmail) return true;
  const looksLikePhone = /^[+0-9\s()-]+$/.test(trimmed);
  const normWa = normalizeWhatsappPhone(trimmed);
  return looksLikePhone && normWa.length >= 9 && normWa.length <= 15;
}

export function isPendingApprovalUser(identifierInput: string): boolean {
  if (!isValidLoginIdentifier(identifierInput)) return false;
  const state = loadLocalCatState();
  const cleanId = identifierInput.trim().toLowerCase();
  const normWa = normalizeWhatsappPhone(identifierInput);
  const isPhone = /^[+0-9\s()-]+$/.test(identifierInput.trim());

  const pendingUser = state.managedUsers.some(
    u =>
      (!u.enabled || !u.approvedAt?.trim() || !u.loginCode?.trim()) &&
      (u.email.toLowerCase() === cleanId ||
        (isPhone && normWa.length >= 9 && normalizeWhatsappPhone(u.whatsapp) === normWa))
  );
  if (pendingUser) return true;

  return state.orders.some(
    o =>
      o.status === 'pending' &&
      (o.buyerEmail.toLowerCase() === cleanId ||
        (isPhone && normWa.length >= 9 && normalizeWhatsappPhone(o.buyerWhatsapp) === normWa))
  );
}

export function authenticateLocalUser(
  identifierInput: string,
  codeInput: string
): ManagedUser2027 | null {
  if (isProdMode()) return null;
  if (!isValidLoginIdentifier(identifierInput)) return null;

  const state = loadLocalCatState();
  const cleanId = identifierInput.trim().toLowerCase();
  const isPhone = /^[+0-9\s()-]+$/.test(identifierInput.trim());
  const normWa = isPhone ? normalizeWhatsappPhone(identifierInput) : '';
  const cleanCode = codeInput.trim().toUpperCase();
  if (!cleanId || cleanCode.length < 6) return null;

  const matched = state.managedUsers.find(u => {
    // Wajib sudah diaktivasi oleh Admin (enabled === true, approvedAt terisi, dan kode masuk aktif)
    if (!u.enabled || !u.approvedAt?.trim()) return false;
    const storedCode = u.loginCode.trim().toUpperCase();
    if (!storedCode || storedCode !== cleanCode) return false;

    const emailMatches = u.email.toLowerCase() === cleanId;
    const phoneMatches =
      isPhone &&
      normWa.length >= 9 &&
      normalizeWhatsappPhone(u.whatsapp) === normWa;

    if (u.role === 'admin') {
      return emailMatches || phoneMatches;
    }

    if (!emailMatches && !phoneMatches) return false;

    // Jika peserta memiliki catatan order, pastikan ada order berstatus approved dengan kode cocok
    const userOrders = state.orders.filter(
      o =>
        o.buyerEmail.toLowerCase() === u.email.toLowerCase() ||
        (u.whatsapp &&
          normalizeWhatsappPhone(o.buyerWhatsapp) ===
            normalizeWhatsappPhone(u.whatsapp))
    );
    if (userOrders.length > 0) {
      const hasApprovedOrder = userOrders.some(
        o =>
          o.status === 'approved' &&
          o.loginCode.trim().toUpperCase() === storedCode
      );
      if (!hasApprovedOrder) return false;
    }

    return true;
  });
  if (!matched) return null;

  state.localVipRole = matched.role;
  state.activeMemberEmail = matched.email;
  state.activePackageId = matched.packageId;
  state.profile = {
    ...state.profile,
    fullName: matched.name.toUpperCase(),
    formation: matched.packageTitle
  };
  saveLocalCatState(state);
  return matched;
}

export function getActiveManagedUser(): ManagedUser2027 | null {
  if (isProdMode()) return null;
  const state = loadLocalCatState();
  if (!state.localVipRole || !state.activeMemberEmail) return null;
  const found = state.managedUsers.find(
    u =>
      u.email.toLowerCase() === state.activeMemberEmail?.toLowerCase() &&
      u.enabled &&
      Boolean(u.approvedAt?.trim()) &&
      Boolean(u.loginCode?.trim())
  );
  if (!found) return null;
  if (state.activePackageId && found.role === 'admin') {
    const pkg = state.salesPackages.find(p => p.id === state.activePackageId);
    if (pkg) {
      return { ...found, packageId: pkg.id, packageTitle: pkg.title };
    }
  }
  return found;
}

export function getLocalVipRole(): 'participant' | 'admin' | null {
  if (isProdMode()) return null;
  const active = getActiveManagedUser();
  return active ? active.role : null;
}

export function setAdminPreviewPackage(packageId: string): ManagedUser2027 | null {
  if (isProdMode()) return null;
  const state = loadLocalCatState();
  const active = getActiveManagedUser();
  if (!active || active.role !== 'admin') return null;
  state.activePackageId = packageId;
  saveLocalCatState(state);
  return getActiveManagedUser();
}

export function setLocalVipRole(
  role: 'participant' | 'admin' | null,
  packageId?: string
): void {
  if (isProdMode() && role !== null) return;
  const state = loadLocalCatState();
  if (!role) {
    state.localVipRole = null;
    state.activeMemberEmail = null;
    state.activePackageId = null;
    saveLocalCatState(state);
    return;
  }
  // Hanya izinkan perubahan paket jika sudah ada sesi admin aktif; jangan pernah auto-login peserta tanpa kode aktivasi
  if (role === 'admin') {
    const currentAdmin = getActiveManagedUser();
    if (currentAdmin?.role === 'admin') {
      state.activePackageId = packageId || currentAdmin.packageId;
      saveLocalCatState(state);
    }
  }
}

export function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return 'Rp' + safe.toLocaleString('id-ID');
}

export function formatRupiahDot(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return 'Rp.' + safe.toLocaleString('id-ID');
}

export function parseRupiahInput(raw: string): number {
  const digits = String(raw || '').replace(/[^0-9]/g, '');
  if (!digits) return 0;
  const parsed = Number.parseInt(digits, 10);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

export function isPackagePromoActive(pkg: {
  originalPrice: number;
  discountPrice: number;
  promoEnabled?: boolean;
}): boolean {
  if (pkg.promoEnabled === false) return false;
  const orig = Number(pkg.originalPrice);
  const disc = Number(pkg.discountPrice);
  if (!Number.isFinite(orig) || !Number.isFinite(disc)) return false;
  return disc > 0 && orig > disc;
}

export function calculateDiscountPercent(
  originalPrice: number,
  discountPrice: number
): number {
  if (!Number.isFinite(originalPrice) || originalPrice <= 0) return 0;
  if (!Number.isFinite(discountPrice) || discountPrice >= originalPrice) return 0;
  return Math.round(((originalPrice - discountPrice) / originalPrice) * 100);
}

export function getAttemptFlags(attemptId: string): Record<string, boolean> {
  if (!attemptId) return {};
  const state = loadLocalCatState();
  return state.flagsByAttempt[attemptId] || {};
}

export function setAttemptFlags(
  attemptId: string,
  flags: Record<string, boolean>
): void {
  if (!attemptId) return;
  const state = loadLocalCatState();
  state.flagsByAttempt[attemptId] = flags;
  saveLocalCatState(state);
}

export function calculateAttemptResult(attempt: Attempt, fullQuestions: Question[]): Result {
  return evaluateBknAttemptResult(attempt, fullQuestions);
}

/* ============================================================================
   BANK SOAL KUSTOM ADMIN (TERISOLASI DARI DRAFT UJIAN + AUTO-SYNC LATIHAN/TRYOUT)
   ============================================================================ */
type CustomBankPayload = {
  schemaVersion: number;
  questions: Question[];
  deletedCodes?: string[];
};

function notifyQuestionsUpdated(): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent(QUESTIONS_UPDATED_EVENT));
  } catch {
    // Ignore CustomEvent failure in constrained test environments
  }
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(QUESTIONS_SYNC_CHANNEL);
      ch.postMessage({ type: 'questions-updated', at: Date.now() });
      ch.close();
    }
  } catch {
    // Graceful fallback when BroadcastChannel is unsupported
  }
}

function readCustomBankPayload(): CustomBankPayload {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { schemaVersion: 1, questions: [], deletedCodes: [] };
    }
    const raw = window.localStorage.getItem(CUSTOM_BANK_STORAGE_KEY);
    if (!raw) return { schemaVersion: 1, questions: [], deletedCodes: [] };
    const parsed = JSON.parse(raw) as Partial<CustomBankPayload>;
    const questions = Array.isArray(parsed.questions)
      ? parsed.questions
          .filter(
            (q): q is Question =>
              Boolean(
                q &&
                  typeof q === 'object' &&
                  typeof q.code === 'string' &&
                  q.code.trim().length > 0 &&
                  typeof q.stem === 'string' &&
                  q.stem.trim().length > 0 &&
                  Array.isArray(q.options) &&
                  q.options.length >= 2
              )
          )
          .map(q => enrichQuestionMetadata(q))
      : [];
    const deletedCodes = Array.isArray(parsed.deletedCodes)
      ? parsed.deletedCodes.filter((c): c is string => typeof c === 'string' && c.trim().length > 0)
      : [];
    return { schemaVersion: 1, questions, deletedCodes };
  } catch {
    return { schemaVersion: 1, questions: [], deletedCodes: [] };
  }
}

function writeCustomBankPayload(payload: CustomBankPayload): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(CUSTOM_BANK_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Graceful fallback when storage quota is full
  }
  notifyQuestionsUpdated();
}

export function getCustomAdminQuestions(): Question[] {
  return readCustomBankPayload().questions;
}

export function getDeletedAdminQuestionCodes(): string[] {
  return readCustomBankPayload().deletedCodes || [];
}

export function upsertCustomAdminQuestion(question: Question): Question[] {
  const enriched = enrichQuestionMetadata({
    ...question,
    code: question.code.trim().toUpperCase(),
    questionPool: question.questionPool || 'both'
  });
  const payload = readCustomBankPayload();
  const next = [
    enriched,
    ...payload.questions.filter(q => q.code.toUpperCase() !== enriched.code)
  ];
  const deletedCodes = (payload.deletedCodes || []).filter(
    c => c.toUpperCase() !== enriched.code
  );
  writeCustomBankPayload({ schemaVersion: 1, questions: next, deletedCodes });
  return next;
}

export function upsertBulkCustomAdminQuestions(list: Question[]): Question[] {
  if (!Array.isArray(list) || list.length === 0) {
    return getCustomAdminQuestions();
  }
  const payload = readCustomBankPayload();
  const byCode = new Map<string, Question>(
    payload.questions.map(q => [q.code.toUpperCase(), q])
  );
  const restoredCodes = new Set<string>();
  const orderedNewCodes: string[] = [];

  for (const item of list) {
    if (!item || !item.code?.trim() || !item.stem?.trim()) continue;
    const code = item.code.trim().toUpperCase();
    const enriched = enrichQuestionMetadata({
      ...item,
      code,
      questionPool: item.questionPool || 'both'
    });
    byCode.set(code, enriched);
    restoredCodes.add(code);
    if (!orderedNewCodes.includes(code)) {
      orderedNewCodes.push(code);
    }
  }

  const orderedNew = orderedNewCodes
    .map(c => byCode.get(c))
    .filter((q): q is Question => Boolean(q));
  const remaining = payload.questions.filter(
    q => !restoredCodes.has(q.code.toUpperCase())
  );
  const next = [...orderedNew, ...remaining];
  const deletedCodes = (payload.deletedCodes || []).filter(
    c => !restoredCodes.has(c.toUpperCase())
  );
  writeCustomBankPayload({ schemaVersion: 1, questions: next, deletedCodes });
  return next;
}

export function deleteCustomAdminQuestion(code: string): Question[] {
  const cleanCode = (code || '').trim().toUpperCase();
  if (!cleanCode) return getCustomAdminQuestions();
  const payload = readCustomBankPayload();
  const next = payload.questions.filter(q => q.code.toUpperCase() !== cleanCode);
  const deletedSet = new Set((payload.deletedCodes || []).map(c => c.toUpperCase()));
  deletedSet.add(cleanCode);
  writeCustomBankPayload({
    schemaVersion: 1,
    questions: next,
    deletedCodes: Array.from(deletedSet)
  });
  return next;
}

export function subscribeQuestionsUpdated(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onEvent = () => listener();
  const onStorage = (e: StorageEvent) => {
    if (e.key === CUSTOM_BANK_STORAGE_KEY || e.key === null) {
      listener();
    }
  };
  window.addEventListener(QUESTIONS_UPDATED_EVENT, onEvent);
  window.addEventListener('storage', onStorage);
  let channel: BroadcastChannel | null = null;
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel(QUESTIONS_SYNC_CHANNEL);
      channel.onmessage = () => listener();
    }
  } catch {
    channel = null;
  }
  return () => {
    window.removeEventListener(QUESTIONS_UPDATED_EVENT, onEvent);
    window.removeEventListener('storage', onStorage);
    try {
      channel?.close();
    } catch {
      // ignore close error
    }
  };
}

function getQuestionScoringSignature(q: Question): string {
  const scores = q.options
    .map(o => Number(o.score ?? 0))
    .sort((a, b) => a - b)
    .join(',');
  return `${q.options.length}:${scores}`;
}

function inferTryoutTrackForPackage(packageId: string): TrialTrackId | null {
  switch (packageId) {
    case 'simulasi-110':
    case 'skd-cpns-paket-a':
    case 'skd-cpns-paket-b':
    case 'twk-30':
    case 'tiu-35':
    case 'tkp-45':
    case 'latihan-100':
      return 'CPNS_UMUM';
    case 'pppk-guru-2027':
    case 'pppk-guru-paket-2':
    case 'pppk-guru-paket-b-2027':
    case 'skb-cpns-guru-paket-a':
    case 'skb-cpns-guru-paket-b':
      return 'PPPK_GURU';
    case 'pppk-nakes-2027':
    case 'pppk-nakes-paket-2':
    case 'skb-nakes-perawat-2027':
    case 'skb-nakes-bidan-2027':
    case 'skb-nakes-radiografer-2027':
    case 'pppk-nakes-mansoswaw-2027':
      return 'PPPK_NAKES';
    case 'non-guru-ke-asn-2027':
    case 'teknis-lainnya-2027':
      return 'PPPK_NONGURU_TEKNIS';
    default:
      return null;
  }
}

function blendFreshTryoutQuestions(
  packageId: string,
  baseQuestions: Question[]
): Question[] {
  const targetTrack = inferTryoutTrackForPackage(packageId);
  const customTryout = getCustomAdminQuestions().filter(
    q => q.questionPool !== 'practice'
  );
  // Paket kurasi Kepmen 674 A & B serta PPPK Guru Paket B mempertahankan komposisi soal murni masing-masing paket (hanya menerima tambahan soal kustom Admin)
  const isDedicatedCuratedSet =
    packageId === 'skd-cpns-paket-a' ||
    packageId === 'skd-cpns-paket-b' ||
    packageId === 'pppk-guru-paket-b-2027' ||
    packageId === 'skb-cpns-guru-paket-a' ||
    packageId === 'skb-cpns-guru-paket-b' ||
    packageId === 'skb-nakes-perawat-2027' ||
    packageId === 'skb-nakes-bidan-2027' ||
    packageId === 'skb-nakes-radiografer-2027' ||
    packageId === 'pppk-nakes-mansoswaw-2027';
  const frTryout = isDedicatedCuratedSet
    ? []
    : [
        ...getHighProbability2027FromFr2025(),
        ...FR_RECALL_EXPANSION_2027,
        ...FR_PREDIKSI_2027_BANK
      ].filter(q => q.questionPool !== 'practice');
  const candidates = [...customTryout, ...frTryout].filter(q => {
    if (!targetTrack) return false;
    return classifyQuestionTrack(q) === targetTrack;
  });

  if (candidates.length === 0) return baseQuestions;

  const result = structuredClone(baseQuestions);
  const usedCodes = new Set(result.map(q => q.code));
  const usedStems = new Set(
    result.map(q => (q.stem || '').trim().toLowerCase())
  );
  const replacedIndices = new Set<number>();

  for (const candidate of candidates) {
    if (usedCodes.has(candidate.code)) continue;
    const candStemKey = (candidate.stem || '').trim().toLowerCase();
    if (candStemKey && usedStems.has(candStemKey)) continue;
    const candSub = candidate.subTrack || candidate.category;
    const candSig = getQuestionScoringSignature(candidate);
    const slotIdx = result.findIndex((existing, idx) => {
      if (replacedIndices.has(idx)) return false;
      // Jangan menimpa slot soal figural bergambar
      if (existing.imageUrl || existing.visual) return false;
      const existSub = existing.subTrack || existing.category;
      if (existSub !== candSub) return false;
      return getQuestionScoringSignature(existing) === candSig;
    });
    if (slotIdx >= 0) {
      usedCodes.delete(result[slotIdx].code);
      result[slotIdx] = structuredClone(candidate);
      usedCodes.add(candidate.code);
      if (candStemKey) usedStems.add(candStemKey);
      replacedIndices.add(slotIdx);
    }
  }

  return result;
}

function hydrateFullQuestionsForAttempt(attempt: Attempt): Question[] {
  const bankQuestions = attempt.package_id
    ? getQuestionsForPackage2027(attempt.package_id, {
        pppkTeknisMode: attempt.pppk_teknis_mode
      })
    : [];
  const byCode = new Map<string, Question>();
  ADMIN_DUAL_MODE_QUESTIONS.forEach(q => byCode.set(q.code, q));
  FR_RECALL_CPNS_2025_BANK.forEach(q => byCode.set(q.code, q));
  FR_RECALL_EXPANSION_2027.forEach(q => byCode.set(q.code, q));
  FR_PREDIKSI_2027_BANK.forEach(q => byCode.set(q.code, q));
  bankQuestions.forEach(q => byCode.set(q.code, q));
  getCustomAdminQuestions().forEach(q => byCode.set(q.code, q));

  return attempt.questions.map(q => {
    const full = byCode.get(q.code);
    return full ? rehydrateShuffledQuestion(q, full) : q;
  });
}

function verifyCanonicalFinishedResult(attempt: Attempt): boolean {
  if (attempt.status === 'active' || !attempt.package_id) {
    return false;
  }
  const hasBank = PACKAGES_2027.some(p => p.id === attempt.package_id);
  if (!hasBank) return false;
  const fullQuestions = hydrateFullQuestionsForAttempt(attempt);
  const canonical = calculateAttemptResult(attempt, fullQuestions);
  const preservedFinishedAt = attempt.result?.finished_at || canonical.finished_at;
  const expected: Result = { ...canonical, finished_at: preservedFinishedAt };
  const current = attempt.result;
  const tampered =
    !current ||
    current.total !== expected.total ||
    current.maximum !== expected.maximum ||
    current.passed !== expected.passed ||
    current.TWK !== expected.TWK ||
    current.TIU !== expected.TIU ||
    current.TKP !== expected.TKP ||
    current.TEKNIS !== expected.TEKNIS ||
    current.MANAJERIAL !== expected.MANAJERIAL ||
    current.SOSIOKULTURAL !== expected.SOSIOKULTURAL ||
    current.WAWANCARA !== expected.WAWANCARA;
  if (!tampered) return false;
  attempt.questions = fullQuestions;
  attempt.result = expected;
  return true;
}

function resolveExpiredOrAdvanceBlock(attempt: Attempt, nowMs: number): boolean {
  if (attempt.status !== 'active' || Date.parse(attempt.expires_at) > nowMs) {
    return false;
  }

  // If Block 1 (Kompetensi) expired and Block 2 (Wawancara) exists, auto-advance & lock Block 1!
  if (hasNextExamBlock(attempt)) {
    const advanced = advanceToNextExamBlock(attempt, nowMs);
    if (advanced) {
      attempt.exam_blocks = advanced.exam_blocks;
      attempt.active_block_index = advanced.active_block_index;
      attempt.expires_at = advanced.expires_at;
      attempt.server_now = advanced.server_now;
      return true;
    }
  }

  const fullQuestions = hydrateFullQuestionsForAttempt(attempt);
  attempt.status = 'expired';
  attempt.questions = fullQuestions;
  attempt.result = calculateAttemptResult(attempt, fullQuestions);
  return true;
}

export type StartLocalAttemptOptions = {
  cpnsFormation?: CpnsFormationCategory;
  pppkTeknisMode?: PppkTeknisScoringMode;
};

export function startLocalAttempt(
  packageId: string,
  options?: StartLocalAttemptOptions
): Attempt {
  const state = loadLocalCatState();
  const pkg = PACKAGES_2027.find(p => p.id === packageId) || PACKAGES_2027[0];
  const isPppk = isPppkTrack(pkg.exam_track, pkg.id);
  const cpnsFormation = normalizeCpnsFormation(options?.cpnsFormation);
  const pppkTeknisMode: PppkTeknisScoringMode | undefined = isPppk
    ? options?.pppkTeknisMode || pkg.pppk_teknis_mode || 'BINARY_5_0'
    : undefined;

  const baseQuestions = structuredClone(
    getQuestionsForPackage2027(pkg.id, { pppkTeknisMode })
  );
  const rawQuestions =
    pkg.mode === 'exam'
      ? shuffleTryoutWithinBlocks(blendFreshTryoutQuestions(pkg.id, baseQuestions))
      : baseQuestions;
  const questions =
    pkg.mode === 'exam'
      ? stripQuestionSecretsForActiveExam(rawQuestions)
      : rawQuestions;
  const nowMs = Date.now();
  const rawId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${nowMs.toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  const id = `local-${rawId}`;

  // Official BKN duration & 2-stage locked blocks
  const examBlocks =
    isPppk && pkg.mode === 'exam' && pkg.supports_two_stage_blocks
      ? buildPppkTwoStageBlocks(rawQuestions, nowMs, {
          block1DurationSeconds:
            pkg.count === 145 || pkg.id === 'pppk-resmi-145'
              ? 7200
              : Math.max(600, pkg.duration - 600),
          block2DurationSeconds: 600
        })
      : undefined;

  const durationSeconds = isPppk
    ? examBlocks?.[0]?.durationSeconds ?? pkg.duration
    : isSkbRankingPackage(pkg.id)
      ? pkg.duration
      : pkg.official_format
        ? getCpnsDurationSeconds(cpnsFormation, pkg.duration)
        : pkg.duration;

  const attempt: Attempt = {
    id,
    package_id: pkg.id,
    title: pkg.title,
    mode: pkg.mode,
    status: 'active',
    started_at: new Date(nowMs).toISOString(),
    expires_at: new Date(nowMs + durationSeconds * 1000).toISOString(),
    server_now: new Date(nowMs).toISOString(),
    revision: 0,
    questions,
    answers: {},
    result: null,
    official_format: pkg.official_format,
    is_local: true,
    exam_track: pkg.exam_track || 'CPNS',
    cpns_formation: isPppk ? undefined : cpnsFormation,
    pppk_teknis_mode: pppkTeknisMode,
    exam_blocks: examBlocks,
    active_block_index: examBlocks ? 0 : undefined,
    pin_session: state.profile.pinSession
  };

  state.attempts[id] = attempt;
  state.flagsByAttempt[id] = {};
  saveLocalCatState(state);
  return structuredClone(attempt);
}

export function advanceLocalAttemptBlock(attemptId: string): Attempt {
  const state = loadLocalCatState();
  const attempt = state.attempts[attemptId];
  if (!attempt) {
    throw new Error('Sesi simulasi lokal tidak ditemukan.');
  }
  const nowMs = Date.now();
  attempt.server_now = new Date(nowMs).toISOString();
  if (attempt.status !== 'active') {
    return structuredClone(attempt);
  }
  const advanced = advanceToNextExamBlock(attempt, nowMs);
  if (!advanced) {
    return finalizeLocalAttempt(attemptId);
  }
  state.attempts[attemptId] = advanced;
  saveLocalCatState(state);
  return structuredClone(advanced);
}

export function getLocalAttempt(attemptId: string): Attempt {
  const state = loadLocalCatState();
  const attempt = state.attempts[attemptId];
  if (!attempt) {
    throw new Error('Sesi simulasi lokal tidak ditemukan.');
  }
  const nowMs = Date.now();
  attempt.server_now = new Date(nowMs).toISOString();
  let mutated = resolveExpiredOrAdvanceBlock(attempt, nowMs);
  if (attempt.status !== 'active' && verifyCanonicalFinishedResult(attempt)) {
    mutated = true;
  }
  if (mutated) {
    state.attempts[attemptId] = attempt;
    saveLocalCatState(state);
  }
  return structuredClone(attempt);
}

export function resumeLocalAttemptWithRemainingSeconds(
  attemptId: string,
  remainingSeconds: number,
  options?: { allowExtendPastCurrentExpiry?: boolean }
): Attempt | null {
  const state = loadLocalCatState();
  const attempt = state.attempts[attemptId];
  if (!attempt || attempt.status !== 'active') {
    return null;
  }
  const nowMs = Date.now();
  const pkg = PACKAGES_2027.find(p => p.id === attempt.package_id);
  const activeBlock = attempt.exam_blocks?.[attempt.active_block_index ?? 0];
  const maxDuration =
    activeBlock?.durationSeconds ||
    (attempt.cpns_formation === 'DISABILITAS_NETRA' ? 7800 : pkg?.duration || 7800);
  const requestedSeconds = Math.max(
    1,
    Math.floor(Number.isFinite(remainingSeconds) ? remainingSeconds : 1)
  );
  let ceilingSeconds = maxDuration;
  if (!options?.allowExtendPastCurrentExpiry) {
    const existingExpiryMs = Date.parse(attempt.expires_at);
    if (Number.isFinite(existingExpiryMs)) {
      const authoritativeRemaining = Math.ceil((existingExpiryMs - nowMs) / 1000);
      if (authoritativeRemaining <= 0) {
        if (resolveExpiredOrAdvanceBlock(attempt, nowMs)) {
          state.attempts[attemptId] = attempt;
          saveLocalCatState(state);
        }
        return attempt.status === 'active' ? structuredClone(attempt) : null;
      }
      ceilingSeconds = Math.min(maxDuration, authoritativeRemaining);
    }
  }
  const safeSeconds = Math.min(ceilingSeconds, requestedSeconds);
  attempt.server_now = new Date(nowMs).toISOString();
  attempt.expires_at = new Date(nowMs + safeSeconds * 1000).toISOString();
  state.attempts[attemptId] = attempt;
  saveLocalCatState(state);
  return structuredClone(attempt);
}

export function saveLocalAnswer(attemptId: string, code: string, option: string): Attempt {
  const state = loadLocalCatState();
  const attempt = state.attempts[attemptId];
  if (!attempt) {
    throw new Error('Sesi simulasi lokal tidak ditemukan.');
  }
  const nowMs = Date.now();
  attempt.server_now = new Date(nowMs).toISOString();
  if (resolveExpiredOrAdvanceBlock(attempt, nowMs)) {
    state.attempts[attemptId] = attempt;
    saveLocalCatState(state);
    if (attempt.status !== 'active') {
      return structuredClone(attempt);
    }
  }
  if (attempt.status !== 'active') {
    return structuredClone(attempt);
  }
  // Enforce locked-block discipline: answers outside the currently active block cannot be modified
  if (!isQuestionInActiveBlock(attempt, code)) {
    throw new Error('Blok soal sebelumnya sudah dikunci dan tidak dapat diubah lagi.');
  }
  if (attempt.mode === 'learn' && attempt.answers[code]) {
    throw new Error('Jawaban latihan sudah diperiksa dan tidak dapat diubah.');
  }
  attempt.answers[code] = {
    option,
    saved_at: new Date(nowMs).toISOString()
  };
  attempt.revision += 1;
  state.attempts[attemptId] = attempt;
  saveLocalCatState(state);
  return structuredClone(attempt);
}

export function finalizeLocalAttempt(attemptId: string): Attempt {
  const state = loadLocalCatState();
  const attempt = state.attempts[attemptId];
  if (!attempt) {
    throw new Error('Sesi simulasi lokal tidak ditemukan.');
  }
  const nowMs = Date.now();
  attempt.server_now = new Date(nowMs).toISOString();
  if (attempt.status === 'active') {
    const fullQuestions = hydrateFullQuestionsForAttempt(attempt);
    attempt.status = 'submitted';
    attempt.questions = fullQuestions;
    attempt.result = calculateAttemptResult(attempt, fullQuestions);
    state.attempts[attemptId] = attempt;
    saveLocalCatState(state);
  }
  return structuredClone(attempt);
}

export function getLocalHistory(): Attempt[] {
  const state = loadLocalCatState();
  const nowMs = Date.now();
  let mutated = false;
  const list = Object.values(state.attempts).map(a => {
    if (resolveExpiredOrAdvanceBlock(a, nowMs)) {
      mutated = true;
    }
    if (a.status !== 'active' && verifyCanonicalFinishedResult(a)) {
      mutated = true;
    }
    return a;
  });
  if (mutated) {
    saveLocalCatState(state);
  }
  return list.sort((a, b) => Date.parse(b.started_at) - Date.parse(a.started_at));
}

export function clockHMS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(totalSeconds) ? totalSeconds : 0));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return `${String(hours).padStart(2, '0')} : ${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`;
}

export function sanitizeCsvCell(value: unknown): string {
  const raw = String(value ?? '').replace(/\r?\n/g, ' ').trim();
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  const escaped = neutralized.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function buildSafeCsvFromQuestions(questions: Question[]): string {
  const headers = [
    'code',
    'exam_track',
    'category',
    'sub_track',
    'topic',
    'regulation_ref',
    'stem',
    'option_a',
    'score_a',
    'option_b',
    'score_b',
    'option_c',
    'score_c',
    'option_d',
    'score_d',
    'option_e',
    'score_e',
    'explanation',
    'tip'
  ];

  const rows = questions.map(q => {
    const byId = Object.fromEntries(q.options.map(o => [o.id, o]));
    return [
      q.code,
      q.examTrack || 'CPNS',
      q.category,
      q.subTrack || q.category,
      q.topic,
      q.regulationRef || '',
      q.stem,
      byId.A?.text || '',
      byId.A?.score ?? 0,
      byId.B?.text || '',
      byId.B?.score ?? 0,
      byId.C?.text || '',
      byId.C?.score ?? 0,
      byId.D?.text || '',
      byId.D?.score ?? 0,
      byId.E?.text || '',
      byId.E?.score ?? 0,
      q.explanation || '',
      q.tip || ''
    ]
      .map(sanitizeCsvCell)
      .join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}
