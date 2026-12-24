import rawSkdBank from '../../install/bank-soal.json';
import { CAT_2025_2026_2027_DEEP_BANK } from './cat2025_2026_2027Bank';
import { FR_PREDIKSI_2027_BANK } from './frPrediksi2027Bank';
import { getHighProbability2027FromFr2025 } from './frRecallCpns2025Bank';
import { FR_RECALL_EXPANSION_2027 } from './frRecallExpansion2027';
import { PPPK_KEPMEN_2027_BANK } from './pppkKepmen2027Bank';
import { PPPK_GURU_2027_PAKET_B } from './pppkGuru2027PaketBBank';
import {
  SKB_CPNS_GURU_2026_PAKET_A,
  SKB_CPNS_GURU_2026_PAKET_B
} from './skbCpnsGuru2026Bank';
import { SKB_PPPK_BIDAN_2026 } from './skbNakesBidan2026Bank';
import { SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026 } from './skbNakesPerawat2026Bank';
import { PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026 } from './pppkNakesManSosWaw2026Bank';
import { SKB_PPPK_RADIOGRAFER_2026 } from './skbNakesRadiografer2026Bank';
import {
  SKD_CPNS_KEPMEN674_PAKET_A,
  SKD_CPNS_KEPMEN674_PAKET_B
} from './skdCpnsKepmen674Bank';
import {
  KEDINASAN_FR_2024_2025_BANK,
  KEDINASAN_FR_2026_BANK,
  SKD_CPNS_FR_2024_BANK,
  SKD_CPNS_PREDIKSI_2026_2027_BANK
} from './cpnsKedinasanProvenanceBanks';
import {
  PPPK_GURU_FR_2024_2026_BANK,
  PPPK_NAKES_FR_2024_2026_BANK,
  PPPK_TEKNIS_FR_2024_2026_BANK,
  UKOM_NAKES_FR_2024_2026_BANK
} from './pppkUkomProvenanceBanks';
import {
  buildOfficialPppk145Questions,
  normalizeQuestionToBknScale
} from '../engine/bknCompliance2027';
import type {
  Blueprint2027Item,
  Package,
  PppkTeknisScoringMode,
  Question,
  TrackAnalysis2027
} from '../types';

export const TRACK_ANALYSIS_2027: TrackAnalysis2027[] = [
  {
    id: 'track-pppk-ke-asn',
    code: 'PPPK_KE_ASN',
    badge: 'TREN PRIORITAS 2027',
    title: 'Alih Status / Karier PPPK ke PNS & Mobilitas Talenta ASN',
    targetAudience: 'Pegawai PPPK Aktif (Teknis, Guru, Nakes) yang melamar kenaikan status menjadi PNS / Jabatan Manajerial 2027',
    legalBasis: 'UU No. 20 Tahun 2023 tentang ASN, PP Manajemen ASN, & PermenPANRB No. 6 Tahun 2022',
    examMechanism: 'Wajib Lulus Seleksi CAT BKN (SKD & SKB / Uji Kompetensi Sistem Merit) + Verifikasi Predikat Kinerja Kuadran BerAKHLAK & Persetujuan PPK',
    coreSubjects: [
      'Hukum Kepegawaian & Kesetaraan Hak/Kewajiban ASN dalam UU No. 20 Tahun 2023',
      'Evaluasi Kinerja Kuadran Hasil Kerja × Perilaku BerAKHLAK (PermenPANRB No. 6/2022)',
      'Manajemen Talenta Nasional (Nine-Box Talent Matrix), Suksesi, & Disiplin ASN (PP No. 94/2021)',
      'Penalaran SKD HOTS (TWK Konstitusi, TIU Analitis-Numerik, TKP Dilema Birokrasi Digital)'
    ],
    strategicInsight2027:
      'Berdasarkan UU No. 20 Tahun 2023, alih status PPPK ke PNS TIDAK otomatis tanpa tes, melainkan wajib melewati ambang batas (Passing Grade) seleksi CAT BKN secara objektif. Banyak PPPK aktif gagal di TIU Numerik & TWK Penalaran karena sudah lama tidak berlatih soal berbatas waktu.'
  },
  {
    id: 'track-non-guru-asn',
    code: 'NON_GURU_ASN',
    badge: 'FORMASI TERBESAR 2027',
    title: 'Jalur Non-Guru ke ASN (Teknis, Administrasi & Layanan Operasional)',
    targetAudience: 'Tenaga Non-ASN / Honorer Teknis, Administrasi Perkantoran, Penata/Pengelola/Operator Layanan Operasional & Pelamar Umum Non-Guru',
    legalBasis: 'KepmenPANRB No. 347 Tahun 2024, Peraturan ANRI No. 5/2021, & Perpres No. 12 Tahun 2021 (PBJ)',
    examMechanism: 'Seleksi Kompetensi CAT BKN: Kompetensi Teknis Jabatan Pelaksana/Fungsional + Manajerial + Sosiokultural + Wawancara CAT',
    coreSubjects: [
      'Tata Naskah Dinas Elektronik & Aplikasi SRIKANDI (Peraturan ANRI No. 5 Tahun 2021)',
      'Pengelolaan Kearsipan Dinamis Aktif/Inaktif & Penyusutan Arsip (UU No. 43 Tahun 2009)',
      'Pengadaan Barang/Jasa Pemerintah, e-Purchasing Katalog Elektronik, & TKDN (Perpres No. 12/2021)',
      'Standar Pelayanan Publik, Maklumat Pelayanan, & Penanganan Pengaduan SP4N-LAPOR! (UU No. 25/2009)',
      'Penatausahaan Barang Milik Negara (BMN) & Pertanggungjawaban Keuangan Daerah/Negara'
    ],
    strategicInsight2027:
      'Formasi Non-Guru (Penata Layanan Operasional, Pengelola Layanan Operasional, Operator Layanan Operasional, dan Pengadministrasi Perkantoran) menyerap porsi kuota terbesar. Soal teknisnya 100% berbasis studi kasus operasional perkantoran digital (SPBE), bukan hafalan teori umum.'
  },
  {
    id: 'track-cpns-skd',
    code: 'CPNS',
    badge: 'JALUR REGULER & TALENTA DIGITAL',
    title: 'Seleksi CPNS 2027 (SKD: TWK · TIU · TKP & SKB CAT)',
    targetAudience: 'Fresh Graduate, Pelamar Umum S1/D4/D3/SMA, & Talenta Digital GovTech / IKN',
    legalBasis: 'KepmenPANRB No. 674 Tahun 2026 & UU No. 27 Tahun 2022 (UU PDP)',
    examMechanism: 'Sistem Gugur Ambang Batas (Passing Grade) 3 Subtes Sekaligus dalam 100 Menit (110 Soal · Skor Maks 550)',
    coreSubjects: [
      'TWK (30 Soal · PG 65): Penalaran Pancasila, Konstitusi UUD 1945, Bela Negara Siber, Integritas, & Bahasa Indonesia',
      'TIU (35 Soal · PG 80): Silogisme Kuantor, Penalaran Analitis, Deret, Perbandingan Kuantitatif X-Y, & Figural',
      'TKP (45 Soal · PG 166): Pelayanan Publik Inklusif, Jejaring Kerja, Keamanan Siber/UU PDP/Tata Kelola AI, & Anti-Radikalisme'
    ],
    strategicInsight2027:
      'Passing Grade SKD bersifat mutlak di setiap subtes: skor total 450 sekalipun tetap GUGUR bila salah satu subtes kurang 1 poin dari ambang batas (TWK < 65, TIU < 80, atau TKP < 166).'
  },
  {
    id: 'track-pppk-fungsional',
    code: 'PPPK',
    badge: 'FUNGSIONAL & KOMPETENSI',
    title: 'Seleksi Kompetensi PPPK Fungsional & SJT (Manajerial · Sosiokultural · Wawancara)',
    targetAudience: 'Pelamar Jabatan Fungsional Teknis, Tenaga Kesehatan, & Pendidik',
    legalBasis: 'PermenPANRB No. 38 Tahun 2017 & KepmenPANRB No. 348/349 Tahun 2024',
    examMechanism: 'Situational Judgment Test (SJT) & Pembobotan Gradasi 1–5 tanpa Pengurangan Nilai',
    coreSubjects: [
      '8 Kompetensi Manajerial (Integritas, Kerja Sama, Komunikasi, Orientasi Hasil, Pelayanan Publik, Pengembangan Diri, Mengelola Perubahan, Pengambilan Keputusan)',
      'Kompetensi Sosiokultural Level 1–4 (Perekat Bangsa, Mediasi Konflik, & Inklusivitas)',
      'Wawancara Berbasis Komputer (Integritas Anti-Gratifikasi, Loyalitas NKRI, & Netralitas Medsos)'
    ],
    strategicInsight2027:
      'Kunci menembus peringkat teratas PPPK adalah menguasai pola Situational Judgment Test (SJT) di mana opsi skor 5 selalu memuat tindakan kolaboratif, sistemik, dan sesuai kewenangan.'
  },
  {
    id: 'track-ukom-nakes',
    code: 'UKOM_NAKES',
    badge: 'EXIT EXAM WAJIB STR',
    title: 'UKOM Nakes CBT (Vignette Klinis Perawat, Bidan, Radiografer & Apoteker)',
    targetAudience: 'Mahasiswa & Lulusan Ners, D3 Keperawatan, Kebidanan, Radiografer, dan Apoteker',
    legalBasis: 'UU No. 17 Tahun 2023 tentang Kesehatan & Standar Uji Kompetensi Nasional Nakes',
    examMechanism: 'Exit Exam CBT Berbasis Kasus Klinis (Vignette): 180 Soal dalam 180 Menit (Target Ritme 1 Soal / Menit)',
    coreSubjects: [
      'Kegawatdaruratan ABCDE, Stabilisasi Servikal, dan Triase Bencana (START)',
      '6 Sasaran Keselamatan Pasien (SKP), Identifikasi Aktif, dan Keamanan Obat High-Alert',
      'Pencegahan & Pengendalian Infeksi (PPI) serta Asuhan Keperawatan, Kebidanan & Radiografi Berbasis Kasus'
    ],
    strategicInsight2027:
      'Kunci menembus UKOM Nakes adalah membaca kalimat tanya di akhir vignette terlebih dahulu lalu menyaring data vital penentu prioritas tindakan klinis.'
  },
  {
    id: 'track-sekolah-kedinasan',
    code: 'SEKOLAH_KEDINASAN',
    badge: 'STAN · IPDN · STIS · POLTEKIMIPAS',
    title: 'Seleksi Sekolah Kedinasan 2026/2027 (SKD: TWK · TIU · TKP ≥ 156)',
    targetAudience: 'Pejuang PKN STAN, IPDN, Politeknik Statistika STIS, Poltekimipas, Kemenhub, dan STIN',
    legalBasis: 'KepmenPANRB No. 406 Tahun 2026 (PG Kedinasan) & struktur materi selaras KepmenPANRB No. 674 Tahun 2026',
    examMechanism: 'Sistem Gugur Ambang Batas 3 Subtes Sekaligus dalam 100 Menit (110 Soal · Skor Maks 550 · TKP ≥ 156)',
    coreSubjects: [
      'TWK (30 Soal · PG 65): Konstitusi UUD 1945, Integritas, Nasionalisme, Bela Negara, & Bahasa Negara',
      'TIU (35 Soal · PG 80): Penalaran Verbal/Silogisme, Numerik Cepat, Perbandingan Kuantitatif, & Figural',
      'TKP (45 Soal · PG 156): Profesionalisme, Pelayanan Publik, Jejaring Kerja, Sosial Budaya, & Anti-Radikalisme'
    ],
    strategicInsight2027:
      'Berbeda dari CPNS Umum (TKP ≥ 166), SKD Sekolah Kedinasan memakai ambang TKP ≥ 156 sesuai KepmenPANRB No. 406 Tahun 2026 sehingga kecepatan dan ketepatan TIU menjadi penentu utama peringkat.'
  }
];

export const BLUEPRINT_2027: Blueprint2027Item[] = [
  {
    id: 'cpns-twk',
    track: 'CPNS',
    subtest: 'TWK',
    title: 'Tes Wawasan Kebangsaan (TWK) — SKD CPNS',
    questionCount: 30,
    passingGrade: 65,
    maxScore: 150,
    scoringRule: 'Benar +5 · Salah / Kosong 0 · Total 110 Soal (100 Menit)',
    legalBasis: 'KepmenPANRB No. 674 Tahun 2026 (Standar Resmi CAT BKN) & UU No. 20/2023 tentang ASN',
    indicators: [
      'Ambang batas Umum: TWK ≥ 65 (wajib terpenuhi bersamaan dengan TIU ≥ 80, TKP ≥ 166, dan total minimal 311)',
      'Nasionalisme: Mewujudkan kepentingan nasional melalui pengabdian dan pelayanan publik berkeadilan',
      'Integritas: Kejujuran, anti-korupsi, pengelolaan konflik kepentingan (UU 30/2014), dan kepatuhan BMN',
      'Bela Negara: Ketahanan siber, literasi informasi, dan pengabdian sesuai profesi (UU 23/2019)',
      'Pilar Negara & Bahasa Indonesia: Pengamalan Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika, serta EYD V / KBBI VI'
    ]
  },
  {
    id: 'cpns-tiu',
    track: 'CPNS',
    subtest: 'TIU',
    title: 'Tes Intelegensi Umum (TIU) — SKD CPNS',
    questionCount: 35,
    passingGrade: 80,
    maxScore: 175,
    scoringRule: 'Benar +5 · Salah / Kosong 0 · Khusus Cumlaude TIU ≥ 85',
    legalBasis: 'KepmenPANRB No. 674/2026 · Standar Psikometrik CAT BKN',
    indicators: [
      'Umum: TIU ≥ 80 | Cumlaude & Diaspora: TIU ≥ 85 (Total ≥ 311) | Disabilitas, Putra/Putri Papua & Daerah Tertinggal: TIU ≥ 60 (Total ≥ 286)',
      'Kemampuan Verbal: Penalaran Induktif berbasis data, Silogisme 2–3 premis & kuantor, Penalaran Analitis penjadwalan',
      'Kemampuan Numerik: Deret bilangan/huruf bertingkat, Aritmetika persentase & pecahan, Perbandingan X vs Y, Soal cerita kerja',
      'Kemampuan Figural & Spasial: Analogi gambar, serial pola, dan Penalaran Matriks 3×3'
    ]
  },
  {
    id: 'cpns-tkp',
    track: 'CPNS',
    subtest: 'TKP',
    title: 'Tes Karakteristik Pribadi (TKP) — SKD CPNS',
    questionCount: 45,
    passingGrade: 166,
    maxScore: 225,
    scoringRule: 'Skala 1–5 (Kosong 0) · Total Kumulatif Umum Min. 311',
    legalBasis: 'KepmenPANRB No. 674 Tahun 2026 · Core Values ASN BerAKHLAK & UU PDP',
    indicators: [
      'Ambang batas TKP Umum: ≥ 166 | Khusus Disabilitas/Netra: durasi ujian 130 menit dengan total kumulatif ≥ 286',
      'Pelayanan Publik: Responsivitas, kepastian standar layanan (UU 25/2009), dan inklusivitas disabilitas/lansia',
      'Jejaring Kerja & Sosial Budaya: Kolaborasi lintas bidang, empati, dan akomodasi keberagaman',
      'TIK & Anti-Radikalisme: Perlindungan data pribadi (UU 27/2022), keamanan siber, tata kelola AI, dan pencegahan intoleransi'
    ]
  },
  {
    id: 'kedinasan-skd',
    track: 'CPNS',
    subtest: 'TKP',
    title: 'SKD Sekolah Kedinasan (STAN, IPDN, STIS, Poltekimipas, Kemenhub)',
    questionCount: 110,
    passingGrade: 156,
    maxScore: 550,
    scoringRule: 'TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 156 (100 Menit)',
    legalBasis: 'KepmenPANRB No. 406 Tahun 2026 · Ketentuan SKD Sekolah Kedinasan KemenPANRB & BKN (Ambang TKP 156)',
    indicators: [
      'Komposisi sama dengan SKD CPNS: 30 TWK (+5/0), 35 TIU (+5/0), 45 TKP (skala 1–5), durasi 100 menit',
      'Perbedaan utama ada pada ambang batas TKP sebesar 156 (lebih rendah dari CPNS umum 166)',
      'Formasi afirmasi / pembibitan mengikuti ketentuan nilai minimal instansi kedinasan terkait'
    ]
  },
  {
    id: 'pppk-teknis',
    track: 'PPPK',
    subtest: 'TEKNIS',
    title: 'Seleksi Kompetensi Teknis PPPK (Guru, Nakes & Teknis)',
    questionCount: 90,
    passingGrade: 0,
    maxScore: 450,
    scoringRule: 'Tanpa Ambang Batas Absolut · Sistem Peringkat Terbaik (Ranking)',
    legalBasis: 'KepmenPANRB No. 347/348/349 Tahun 2024 & UU No. 20/2023 tentang ASN',
    indicators: [
      'Kelulusan PPPK TIDAK memakai ambang batas (passing grade) absolut — ditentukan peringkat terbaik per formasi',
      'Teknis Umum/Nakes/Operasional: Benar +5, Salah/Kosong 0 | SJT Guru Daerah: Gradasi 1–5, Kosong 0',
      'Prioritas pengisian formasi: eks THK-II → non-ASN terdata database BKN → non-ASN aktif di instansi pemerintah',
      'Total 145 soal CAT PPPK (Maks 670 poin) termasuk Manajerial, Sosiokultural, dan Wawancara'
    ]
  },
  {
    id: 'pppk-mansos',
    track: 'PPPK',
    subtest: 'MANAJERIAL',
    title: 'Kompetensi Manajerial (25) & Sosiokultural (20) PPPK',
    questionCount: 45,
    passingGrade: 0,
    maxScore: 180,
    scoringRule: '4 Opsi (A–D) · Skala 1–4 · Kosong 0 · Sistem Peringkat (Ranking)',
    legalBasis: 'PermenPANRB No. 38/2017 & KepmenPANRB No. 347/348/349 Tahun 2024',
    indicators: [
      '8 Kompetensi Manajerial (25 soal · Maks 100): Integritas, Kerja Sama, Komunikasi, Orientasi Hasil, Pelayanan Publik, Pengembangan Diri, Mengelola Perubahan, Pengambilan Keputusan',
      'Kompetensi Sosiokultural / Perekat Bangsa (20 soal · Maks 80): Sikap inklusif, resolusi konflik, dan kepekaan keberagaman',
      'Dikerjakan bersama Kompetensi Teknis dalam Blok 1 (120 menit total 135 soal)'
    ]
  },
  {
    id: 'pppk-wawancara',
    track: 'PPPK',
    subtest: 'WAWANCARA',
    title: 'Wawancara Berbasis Komputer (CAT PPPK · Blok 2)',
    questionCount: 10,
    passingGrade: 0,
    maxScore: 40,
    scoringRule: '4 Opsi (A–D) · Skala 1–4 · Kosong 0 · Blok 2 Terpisah (10 Menit)',
    legalBasis: 'KepmenPANRB No. 347/348/349 Tahun 2024 & SE MenPANRB No. 20/2021 (BerAKHLAK)',
    indicators: [
      'Menilai integritas dan moralitas sebagai bagian dari akumulasi skor pemeringkatan akhir',
      'Komitmen pengabdian, konsistensi etika kerja, dan penolakan suap maupun benturan kepentingan',
      'Internalisasi 7 nilai inti ASN BerAKHLAK dalam situasi kerja nyata'
    ]
  },
  {
    id: 'ukom-nakes-cbt',
    track: 'PPPK',
    subtest: 'TEKNIS',
    title: 'UKOM Nakes CBT — Exit Exam Wajib STR',
    questionCount: 180,
    passingGrade: 0,
    maxScore: 180,
    scoringRule: '180 Vignette Klinis · 180 Menit (Target 1 Soal / Menit)',
    legalBasis: 'UU No. 17/2023 tentang Kesehatan & Standar Uji Kompetensi Nasional Nakes',
    indicators: [
      'Mengukur kesiapan praktik klinis (Perawat/Ners, Bidan, Apoteker, Radiografer) sebagai syarat wajib STR',
      'Berfokus pada keselamatan pasien (6 SKP), triase darurat, etiologi, dan penalaran asuhan terpadu',
      'Nilai batas lulus ditetapkan secara nasional melalui metode standar setting tiap periode ujian'
    ]
  }
];

function inferRegulation(cat: string, topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('pancasila') || t.includes('musyawarah') || t.includes('gotong')) return 'Pancasila & Tap MPR / BPIP';
  if (t.includes('konstitusi') || t.includes('negara hukum') || t.includes('pasal') || t.includes('demokrasi')) return 'UUD NRI Tahun 1945 Amandemen I–IV';
  if (t.includes('integritas') || t.includes('netralitas') || t.includes('berakhlak')) return 'UU No. 20 Tahun 2023 tentang ASN & UU No. 30/2014';
  if (t.includes('bela negara') || t.includes('literasi')) return 'UU No. 23 Tahun 2019 (PSDN Pertahanan Negara)';
  if (t.includes('bahasa')) return 'EYD Edisi V & KBBI Edisi VI Badan Bahasa';
  if (t.includes('pdp') || t.includes('teknologi') || t.includes('ai') || t.includes('phishing')) return 'UU No. 27 Tahun 2022 (UU PDP) & Perpres SPBE';
  if (t.includes('pelayanan') || t.includes('disabilitas')) return 'UU No. 25 Tahun 2009 (Pelayanan Publik) & UU No. 8/2016';
  if (cat === 'TIU') return 'KepmenPANRB No. 674 Tahun 2026 · Standar Psikometrik TIU';
  return 'KepmenPANRB No. 674 Tahun 2026 & Core Values ASN BerAKHLAK';
}

export const SKD_CPNS_2027_QUESTIONS: Question[] = (rawSkdBank as Question[]).map(q => ({
  ...q,
  examTrack: 'CPNS',
  subTrack: q.category,
  difficulty: 'HOTS',
  regulationRef: inferRegulation(q.category, q.topic)
}));

export const PPPK_2027_QUESTIONS: Question[] = [
  // ================= KOMPETENSI TEKNIS PPPK (10 Soal · Bobot 0 / 5) =================
  {
    code: 'PPPK001',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    topic: 'Manajemen ASN · UU No. 20 Tahun 2023',
    regulationRef: 'UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara',
    difficulty: 'HOTS',
    stem: 'Berdasarkan Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara, transformasi pengelolaan manajemen ASN secara nasional dilaksanakan dengan berbasis pada ...',
    options: [
      { id: 'A', text: 'Sistem merit dan digitalisasi manajemen ASN yang terintegrasi secara nasional', score: 5 },
      { id: 'B', text: 'Senioritas masa kerja semata tanpa memperhitungkan kualifikasi dan kinerja tahunan', score: 0 },
      { id: 'C', text: 'Diskresi mutlak pejabat pembina kepegawaian daerah tanpa standar kompetensi jabatan', score: 0 },
      { id: 'D', text: 'Pemisahan hak pengembangan kompetensi antara PNS dan PPPK secara permanen', score: 0 },
      { id: 'E', text: 'Penilaian tertutup yang hanya dilakukan menjelang batas usia pensiun pegawai', score: 0 }
    ],
    explanation: 'Kunci A. UU No. 20 Tahun 2023 memperkuat Sistem Merit (kualifikasi, kompetensi, dan kinerja secara adil dan wajar) serta mengamanatkan Digitalisasi Manajemen ASN untuk menjamin efisiensi, integrasi data, dan akuntabilitas nasional.',
    tip: 'Dua pilar utama reformasi manajemen ASN dalam UU No. 20 Tahun 2023 adalah Sistem Merit dan Digitalisasi Manajemen ASN.'
  },
  {
    code: 'PPPK002',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    topic: 'Tata Naskah Dinas · Peraturan ANRI',
    regulationRef: 'Peraturan ANRI No. 5 Tahun 2021 tentang Pedoman Umum Tata Naskah Dinas',
    difficulty: 'HOTS',
    stem: 'Dalam penyelenggaraan komunikasi kedinasan elektronik, naskah dinas yang memuat kebijakan pokok atau aturan pelaksanaan yang bersifat mengatur (regeling) dan mengikat secara umum diklasifikasikan sebagai ...',
    options: [
      { id: 'A', text: 'Naskah Dinas Pengumuman Informasi Umum', score: 0 },
      { id: 'B', text: 'Naskah Dinas Arahan yang berbentuk Peraturan', score: 5 },
      { id: 'C', text: 'Naskah Dinas Korespondensi Internal berbentuk Nota Dinas', score: 0 },
      { id: 'D', text: 'Naskah Dinas Khusus berbentuk Surat Perjanjian', score: 0 },
      { id: 'E', text: 'Naskah Dinas Penugasan berbentuk Surat Perintah', score: 0 }
    ],
    explanation: 'Kunci B. Menurut Peraturan ANRI No. 5 Tahun 2021, Naskah Dinas Arahan terdiri atas: (1) Naskah Dinas Pengaturan (Peraturan, Instruksi, SOP), (2) Naskah Dinas Penetapan (Keputusan/beschikking), dan (3) Naskah Dinas Penugasan (Surat Perintah/Surat Tugas).',
    tip: 'Bedakan Regeling (mengatur umum = Peraturan) dengan Beschikking (penetapan konkret/individual = Keputusan).'
  },
  {
    code: 'PPPK003',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    topic: 'Pengadaan Barang/Jasa Pemerintah',
    regulationRef: 'Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021',
    difficulty: 'HOTS',
    stem: 'Dalam pelaksanaan Pengadaan Barang/Jasa Pemerintah sesuai Perpres No. 12 Tahun 2021, apabila terdapat produk dalam negeri yang telah memiliki penjumlahan nilai Tingkat Komponen Dalam Negeri (TKDN) dan nilai Bobot Manfaat Perusahaan (BMP) paling sedikit 40%, maka kewajiban instansi adalah ...',
    options: [
      { id: 'A', text: 'Menunda pengadaan hingga batas nilai TKDN dihapuskan oleh kementerian teknis', score: 0 },
      { id: 'B', text: 'Melakukan penunjukan langsung kepada distributor barang impor tanpa tender', score: 0 },
      { id: 'C', text: 'Wajib menggunakan produk dalam negeri tersebut dan mengutamakan e-Purchasing melalui Katalog Elektronik', score: 5 },
      { id: 'D', text: 'Tetap membuka pengadaan barang impor karena harga barang impor sedikit lebih murah', score: 0 },
      { id: 'E', text: 'Mengabaikan nilai TKDN dan memilih barang berdasarkan merek luar negeri yang populer', score: 0 }
    ],
    explanation: 'Kunci C. Pasal 66 Perpres 16/2018 jo. Perpres 12/2021 mewajibkan penggunaan produk dalam negeri apabila terdapat produk yang memiliki penjumlahan nilai TKDN + BMP minimal 40% (dengan nilai TKDN minimal 25%).',
    tip: 'Ambang batas wajib Produk Dalam Negeri (PDN) dalam PBJ Pemerintah: TKDN + BMP >= 40% (dengan TKDN >= 25%).'
  },
  {
    code: 'PPPK004',
    category: 'TIU',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    topic: 'Manajemen Kinerja ASN · PermenPANRB 6/2022',
    regulationRef: 'PermenPANRB No. 6 Tahun 2022 tentang Pengelolaan Kinerja Pegawai ASN',
    difficulty: 'HOTS',
    stem: 'Dalam penyusunan Sasaran Kinerja Pegawai (SKP) berdasarkan PermenPANRB Nomor 6 Tahun 2022, evaluasi kinerja pegawai tidak lagi semata-mata menilai hasil kerja (ekspektasi hasil), melainkan wajib mengintegrasikan penilaian terhadap ...',
    options: [
      { id: 'A', text: 'Kedekatan personal pegawai dengan pejabat penilai kinerja di luar kantor', score: 0 },
      { id: 'B', text: 'Lamanya waktu duduk di meja kerja tanpa melihat ketercapaian indikator kinerja', score: 0 },
      { id: 'C', text: 'Banyaknya perjalanan dinas luar kota yang diikuti selama satu tahun anggaran', score: 0 },
      { id: 'D', text: 'Perilaku kerja pegawai yang berlandaskan pada Core Values ASN BerAKHLAK', score: 5 },
      { id: 'E', text: 'Jumlah lembar kertas laporan fisik yang dicetak setiap akhir pekan', score: 0 }
    ],
    explanation: 'Kunci D. PermenPANRB No. 6 Tahun 2022 menetapkan bahwa predikat kinerja pegawai diperoleh dari kuadran gabungan antara Evaluasi Hasil Kerja (di atas/sesuai/di bawah ekspektasi) dan Evaluasi Perilaku Kerja berbasis BerAKHLAK.',
    tip: 'Matriks Kuadran Kinerja ASN (PermenPANRB 6/2022) = Hasil Kerja (Output/Outcome) × Perilaku Kerja (BerAKHLAK).'
  },
  {
    code: 'PPPK005',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    topic: 'Kearsipan Digital & SPBE',
    regulationRef: 'UU No. 43 Tahun 2009 tentang Kearsipan & Perpres No. 95 Tahun 2018 (SPBE)',
    difficulty: 'HOTS',
    stem: 'Suatu arsip elektronik yang frekuensi penggunaannya untuk penyelenggaraan administrasi sehari-hari telah menurun dan telah melewati masa retensi aktif, namun masih diperlukan sebagai referensi sesekali sebelum dimusnahkan atau dipermanenkan, dikategorikan sebagai ...',
    options: [
      { id: 'A', text: 'Arsip Statis Permanen', score: 0 },
      { id: 'B', text: 'Arsip Vital Negara', score: 0 },
      { id: 'C', text: 'Arsip Terjaga Rahasia', score: 0 },
      { id: 'D', text: 'Dokumen Non-Arsip Sementara', score: 0 },
      { id: 'E', text: 'Arsip Dinamis Inaktif', score: 5 }
    ],
    explanation: 'Kunci E. Menurut UU No. 43 Tahun 2009, Arsip Dinamis terbagi atas Arsip Aktif (frekuensi penggunaan tinggi/terus-menerus) dan Arsip Inaktif (frekuensi penggunaannya telah menurun dan disimpan di pusat arsip/record center sesuai Jadwal Retensi Arsip).',
    tip: 'Siklus hidup arsip: Arsip Dinamis Aktif → Arsip Dinamis Inaktif → Penyusutan (Musnah atau menjadi Arsip Statis di ANRI/LKD).'
  },
  {
    code: 'PPPK006',
    category: 'TIU',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    topic: 'Akuntabilitas Kinerja (SAKIP)',
    regulationRef: 'Perpres No. 29 Tahun 2014 tentang SAKIP',
    difficulty: 'HOTS',
    stem: 'Dalam penyusunan indikator kinerja program pada dokumen perencanaan strategis instansi, sebuah indikator dinyatakan memenuhi kriteria SMART-C (Specific, Measurable, Achievable, Relevant, Time-bound, Challenging) apabila ...',
    options: [
      { id: 'A', text: 'Mengukur perubahan manfaat nyata (outcome) dengan satuan kuantitatif dan target waktu', score: 5 },
      { id: 'B', text: 'Hanya menuliskan kalimat umum "Meningkatnya kualitas pelayanan" tanpa angka target maupun baseline', score: 0 },
      { id: 'C', text: 'Mengukur besarnya persentase anggaran yang habis dibelanjakan tanpa melihat manfaat program', score: 0 },
      { id: 'D', text: 'Menetapkan target yang sudah pasti tercapai 100% pada bulan pertama tanpa upaya perbaikan', score: 0 },
      { id: 'E', text: 'Menggunakan indikator yang tidak memiliki kaitan logis dengan tugas dan fungsi unit kerja', score: 0 }
    ],
    explanation: 'Kunci A. Dalam SAKIP, Indikator Kinerja Utama (IKU) harus spesifik, terukur secara kuantitatif (memiliki baseline dan target), berorientasi pada hasil/manfaat (outcome), relevan dengan mandat organisasi, dan terikat kerangka waktu.',
    tip: 'IKU yang berkualitas dalam SAKIP mengukur Outcome (dampak/manfaat nyata bagi publik), bukan sekadar Input (serapan dana).'
  },
  {
    code: 'PPPK007',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    topic: 'Keterbukaan Informasi Publik',
    regulationRef: 'UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik (KIP)',
    difficulty: 'HOTS',
    stem: 'Berdasarkan Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik, informasi mengenai laporan keuangan tahunan yang telah diaudit, profil badan publik, serta ringkasan kinerja program termasuk dalam klasifikasi ...',
    options: [
      { id: 'A', text: 'Informasi Pribadi yang membutuhkan izin tertulis pengadilan untuk dilihat', score: 0 },
      { id: 'B', text: 'Informasi yang Wajib Disediakan dan Diumumkan Secara Berkala', score: 5 },
      { id: 'C', text: 'Informasi yang Dikecualikan secara permanen dari akses masyarakat', score: 0 },
      { id: 'D', text: 'Informasi yang Wajib Diumumkan Secara Serta-Merta saat darurat bencana', score: 0 },
      { id: 'E', text: 'Informasi Rahasia Negara di bidang pertahanan dan intelijen', score: 0 }
    ],
    explanation: 'Kunci B. Pasal 9 UU No. 14 Tahun 2008 menetapkan bahwa informasi profil badan publik, ringkasan program/kinerja, dan laporan keuangan yang telah diaudit merupakan Informasi yang Wajib Disediakan dan Diumumkan Secara Berkala (minimal 6 bulan/1 tahun sekali).',
    tip: 'Tiga jenis informasi publik terbuka di UU KIP: Berkala (profil, LHKPN/keuangan, kinerja), Serta-Merta (ancaman hajat hidup/bencana), dan Setiap Saat.'
  },
  {
    code: 'PPPK008',
    category: 'TIU',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    topic: 'Analisis Kebijakan Publik · RIA',
    regulationRef: 'LAN RI · Pedoman Analisis Kebijakan & Regulatory Impact Assessment',
    difficulty: 'HOTS',
    stem: 'Sebelum sebuah rancangan peraturan daerah atau kebijakan publik ditetapkan, analis kebijakan menyusun kajian yang membandingkan proyeksi biaya ekonomi-sosial (cost) dengan kemanfaatan publik (benefit) dari beberapa alternatif solusi termasuk opsi "tidak membuat regulasi baru". Metode analisis ini disebut ...',
    options: [
      { id: 'A', text: 'Penetapan regulasi darurat tanpa identifikasi akar masalah publik', score: 0 },
      { id: 'B', text: 'Penghapusan seluruh tahapan konsultasi publik demi percepatan administrasi', score: 0 },
      { id: 'C', text: 'Regulatory Impact Assessment (RIA) berbasis analisis manfaat dan biaya', score: 5 },
      { id: 'D', text: 'Pengarsipan kronologis surat keputusan masa lampau tanpa evaluasi dampak', score: 0 },
      { id: 'E', text: 'Sosialisasi satu arah setelah peraturan selesai ditandatangani pimpinan', score: 0 }
    ],
    explanation: 'Kunci C. Regulatory Impact Assessment (RIA) adalah metode sistematis berbasis bukti untuk menilai dampak positif dan negatif dari regulasi yang diusulkan maupun yang sedang berjalan, selalu menyertakan opsi status quo (do nothing) dan Cost-Benefit Analysis.',
    tip: 'Kata kunci RIA: perumusan masalah → opsi kebijakan (termasuk non-regulasi) → Cost-Benefit Analysis → konsultasi publik.'
  },
  {
    code: 'PPPK009',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    topic: 'Standar Pelayanan & Maklumat Pelayanan',
    regulationRef: 'UU No. 25 Tahun 2009 & PermenPANRB No. 15 Tahun 2014',
    difficulty: 'HOTS',
    stem: 'Pernyataan tertulis yang berisi keseluruhan rincian kewajiban dan janji penyelenggara pelayanan publik untuk memenuhi standar pelayanan, serta kesiapan menerima sanksi atau memberikan kompensasi apabila layanan tidak sesuai standar, disebut ...',
    options: [
      { id: 'A', text: 'Berita Acara Rekonsiliasi', score: 0 },
      { id: 'B', text: 'Surat Tanggung Jawab Mutlak', score: 0 },
      { id: 'C', text: 'Piagam Audit Internal', score: 0 },
      { id: 'D', text: 'Maklumat Pelayanan Standar', score: 5 },
      { id: 'E', text: 'Pakta Integritas Pengadaan', score: 0 }
    ],
    explanation: 'Kunci D. Pasal 1 angka 8 dan Pasal 22 UU No. 25 Tahun 2009 mendefinisikan Maklumat Pelayanan sebagai pernyataan tertulis yang memuat kewajiban dan janji penyelenggara untuk memberikan layanan sesuai Standar Pelayanan.',
    tip: 'Maklumat Pelayanan = janji tertulis penyelenggara kepada masyarakat + komitmen sanksi/perbaikan bila melanggar Standar Pelayanan.'
  },
  {
    code: 'PPPK010',
    category: 'TIU',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    topic: 'Arsitektur SPBE & Satu Data Indonesia',
    regulationRef: 'Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia & Perpres No. 95/2018',
    difficulty: 'HOTS',
    stem: 'Untuk mewujudkan keterpaduan perencanaan dan evaluasi pembangunan nasional berdasarkan Perpres Nomor 39 Tahun 2019 tentang Satu Data Indonesia, setiap data yang dihasilkan oleh Produsen Data wajib memenuhi empat prinsip utama, yaitu ...',
    options: [
      { id: 'A', text: 'Disimpan dalam format gambar tertutup, tanpa metadata, dikelola terpisah per bidang, dan dirahasiakan dari walidata', score: 0 },
      { id: 'B', text: 'Menggunakan kode wilayah buatan sendiri yang berbeda dengan kode referensi nasional', score: 0 },
      { id: 'C', text: 'Dihapus setiap akhir bulan agar kapasitas penyimpanan server tetap kosong', score: 0 },
      { id: 'D', text: 'Hanya boleh diakses melalui surat permohonan fisik bermeterai antar-kementerian', score: 0 },
      { id: 'E', text: 'Memenuhi Standar Data, Metadata baku, Interoperabilitas, serta Kode Referensi nasional', score: 5 }
    ],
    explanation: 'Kunci E. Pasal 2 dan Pasal 5 Perpres No. 39 Tahun 2019 menetapkan 4 prinsip Satu Data Indonesia: (1) Standar Data, (2) Metadata, (3) Interoperabilitas Data, dan (4) Kode Referensi dan/atau Data Induk.',
    tip: '4 Pilar Satu Data Indonesia (Perpres 39/2019): Standar Data + Metadata + Interoperabilitas + Kode Referensi/Data Induk.'
  },

  // ================= KOMPETENSI MANAJERIAL & SOSIOKULTURAL PPPK (10 Soal · Gradasi 1-5) =================
  {
    code: 'PPPK011',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    topic: 'Manajerial · Integritas (PermenPANRB 38/2017)',
    regulationRef: 'PermenPANRB No. 38 Tahun 2017 · Kompetensi Integritas Level 2–3',
    difficulty: 'HOTS',
    stem: 'Saat melakukan pemeriksaan stok logistik bantuan sosial di gudang unit kerja, Anda mendapati seorang rekan senior menyisihkan beberapa paket bantuan untuk dibawa pulang dengan alasan sebagai kompensasi kerja lembur yang belum dibayar. Tindakan Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengingatkan rekan dengan tegas, mencegah pengeluaran tanpa berita acara, dan melaporkan ke atasan',
        score: 5,
        reason: 'Bobot 5/5. Memenuhi indikator Kompetensi Integritas Level 3: berani mengingatkan rekan dan mencegah pelanggaran aturan secara langsung disertai penguatan sistem pengawasan.'
      },
      {
        id: 'B',
        text: 'Menegur rekan senior tersebut secara pribadi agar mengembalikan paket bantuan ke tumpukan semula sesuai catatan stok',
        score: 4,
        reason: 'Bobot 4/5. Sudah mencegah pelanggaran secara langsung, namun belum melakukan pelaporan/perbaikan sistemik pengawasan gudang.'
      },
      {
        id: 'C',
        text: 'Mencatat selisih jumlah paket pada buku logistik tanpa berani menegur rekan senior tersebut secara langsung',
        score: 3,
        reason: 'Bobot 3/5. Menjaga akurasi catatan pribadi tetapi membiarkan penyimpangan terjadi di depan mata.'
      },
      {
        id: 'D',
        text: 'Pura-pura tidak melihat kejadian tersebut karena menghormati senioritas rekan kerja',
        score: 2,
        reason: 'Bobot 2/5. Sikap permisif terhadap pelanggaran integritas.'
      },
      {
        id: 'E',
        text: 'Ikut mengambil satu paket bantuan karena Anda juga ikut bekerja lembur pada hari itu',
        score: 1,
        reason: 'Bobot 1/5. Melakukan pelanggaran integritas dan penyalahgunaan wewenang.'
      }
    ],
    explanation: 'Kompetensi Integritas dalam PermenPANRB No. 38 Tahun 2017 menuntut konsistensi perilaku yang selaras dengan nilai, norma, dan etika organisasi, termasuk keberanian mencegah serta mengoreksi penyimpangan di lingkungan kerja.',
    tip: 'Pada soal Manajerial Integritas, pilih tindakan yang MENCEGAH penyimpangan saat itu juga + menjaga akuntabilitas sistem.'
  },
  {
    code: 'PPPK012',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    topic: 'Manajerial · Kerja Sama',
    regulationRef: 'PermenPANRB No. 38 Tahun 2017 · Kompetensi Kerja Sama',
    difficulty: 'HOTS',
    stem: 'Anda ditunjuk menjadi anggota tim penyusun laporan evaluasi lintas unit. Di tengah jalan, dua anggota tim terlibat kesalahpahaman komunikasi sehingga berhenti saling berbagi data dan mengancam ketepatan waktu laporan. Langkah Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Memihak salah satu anggota yang lebih dekat dengan Anda dan menyalahkan pihak lainnya',
        score: 1,
        reason: 'Bobot 1/5. Memperkeruh konflik dan merusak kohesi tim.'
      },
      {
        id: 'B',
        text: 'Memfasilitasi dialog terbuka berfokus target tim, memperjelas pembagian data, dan menyepakati sinkronisasi',
        score: 5,
        reason: 'Bobot 5/5. Menunjukkan indikator Kerja Sama aktif: membangun komitmen tim, menjembatani konflik secara konstruktif, dan memastikan pencapaian target.'
      },
      {
        id: 'C',
        text: 'Menjadi perantara pengumpulan data dari kedua anggota tersebut agar penyusunan laporan tetap berjalan',
        score: 4,
        reason: 'Bobot 4/5. Membantu kelancaran tugas tetapi belum memulihkan kolaborasi langsung antaranggota.'
      },
      {
        id: 'D',
        text: 'Melaporkan perselisihan kedua anggota tersebut kepada ketua tim agar diambil tindakan',
        score: 3,
        reason: 'Bobot 3/5. Eskalasi pasif tanpa upaya mediasi sejawat terlebih dahulu.'
      },
      {
        id: 'E',
        text: 'Mengerjakan bagian tugas Anda sendiri saja dan membiarkan bagian mereka kosong',
        score: 2,
        reason: 'Bobot 2/5. Mengabaikan keberhasilan kolektif tim.'
      }
    ],
    explanation: 'Kompetensi Kerja Sama menilai kemampuan menjalin, membina, dan mempertahankan hubungan kerja yang efektif serta menyelesaikan hambatan interpersonal demi tercapainya sasaran organisasi.',
    tip: 'Dalam Kompetensi Kerja Sama, pilih opsi yang memulihkan sinergi tim dan mengunci komitmen pada tujuan bersama.'
  },
  {
    code: 'PPPK013',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    topic: 'Manajerial · Orientasi pada Hasil',
    regulationRef: 'PermenPANRB No. 38 Tahun 2017 · Kompetensi Orientasi pada Hasil',
    difficulty: 'HOTS',
    stem: 'Target waktu penyelesaian verifikasi 500 berkas pendaftaran layanan di unit Anda dimajukan dua hari lebih cepat oleh pimpinan karena adanya agenda nasional, padahal kapasitas verifikasi normal tim hanya 100 berkas per hari. Tindakan Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Meloloskan seluruh berkas tanpa pemeriksaan kelengkapan agar target kuantitas 500 berkas selesai dalam sehari',
        score: 2,
        reason: 'Bobot 2/5. Mengorbankan kualitas dan akuntabilitas demi angka kuantitas semu.'
      },
      {
        id: 'B',
        text: 'Mengajukan protes dan menolak memproses berkas karena jadwal diubah secara mendadak',
        score: 1,
        reason: 'Bobot 1/5. Tidak memiliki komitmen pada pencapaian hasil kerja.'
      },
      {
        id: 'C',
        text: 'Merancang alur verifikasi paralel berbasis checklist terstandar sambil menjaga akurasi dan pemantauan tim',
        score: 5,
        reason: 'Bobot 5/5. Mencerminkan Orientasi pada Hasil tingkat tinggi: meningkatkan efisiensi metode kerja untuk melampaui target dengan tetap menjaga standar kualitas.'
      },
      {
        id: 'D',
        text: 'Mengusulkan penambahan jam kerja terukur bersama tim untuk mengejar sisa target berkas tepat waktu',
        score: 4,
        reason: 'Bobot 4/5. Berkomitmen pada penyelesaian target, namun belum mengoptimalkan inovasi proses kerja.'
      },
      {
        id: 'E',
        text: 'Tetap memproses berkas dengan kecepatan normal 100 berkas per hari sebisanya hingga batas waktu berakhir',
        score: 3,
        reason: 'Bobot 3/5. Bekerja rutin namun gagal beradaptasi dengan target baru organisasi.'
      }
    ],
    explanation: 'Kompetensi Orientasi pada Hasil menuntut kemampuan mempertahankan komitmen pribadi yang tinggi untuk menyelesaikan tugas, dapat diandalkan, bertanggung jawab, serta mampu secara sistematis mengoptimalkan sumber daya untuk mencapai standar mutu.',
    tip: 'Orientasi pada Hasil = Target Tercapai Tepat Waktu + Kualitas/Akurasi Terjaga + Inovasi Cara Kerja.'
  },
  {
    code: 'PPPK014',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    topic: 'Manajerial · Mengelola Perubahan',
    regulationRef: 'PermenPANRB No. 38 Tahun 2017 · Kompetensi Mengelola Perubahan',
    difficulty: 'HOTS',
    stem: 'Ketika instansi menerapkan kebijakan paperless office (kantor tanpa kertas) dan arsip elektronik penuh, sejumlah pegawai di unit Anda mengeluh dan masih terbiasa mencetak seluruh draf surat untuk dikoreksi manual. Sebagai agen perubahan di unit tersebut, langkah Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menerapkan kebijakan paperless untuk pekerjaan pribadi Anda sendiri tanpa mencampuri kebiasaan rekan lain',
        score: 3,
        reason: 'Bobot 3/5. Patuh secara individu (Level 1), tetapi belum mendorong adopsi perubahan di tingkat unit.'
      },
      {
        id: 'B',
        text: 'Ikut mencetak draf surat ketika berkoordinasi dengan rekan yang enggan memakai sistem elektronik',
        score: 2,
        reason: 'Bobot 2/5. Kembali ke cara lama dan menghambat transisi perubahan.'
      },
      {
        id: 'C',
        text: 'Mendukung keluhan rekan-rekan tersebut agar kebijakan paperless dibatalkan oleh pimpinan',
        score: 1,
        reason: 'Bobot 1/5. Resisten terhadap perubahan organisasi.'
      },
      {
        id: 'D',
        text: 'Memberi teladan koreksi digital, membuat panduan ringkas, serta mendampingi rekan beradaptasi',
        score: 5,
        reason: 'Bobot 5/5. Mengelola Perubahan Level 2–3: proaktif menyesuaikan diri dan membantu orang lain beradaptasi secara efektif terhadap perubahan.'
      },
      {
        id: 'E',
        text: 'Menjelaskan manfaat efisiensi dan penghematan anggaran dari kebijakan paperless pada forum rapat unit',
        score: 4,
        reason: 'Bobot 4/5. Mendukung perubahan secara komunikatif, namun belum memberikan pendampingan teknis praktis.'
      }
    ],
    explanation: 'Kompetensi Mengelola Perubahan menilai kemampuan beradaptasi dengan situasi baru dan tidak bergantung pada metode lama, serta kemampuan memimpin dan memfasilitasi rekan kerja dalam melewati masa transisi.',
    tip: 'Level tertinggi Mengelola Perubahan pada seleksi PPPK/CPNS: Adaptif sendiri + Memfasilitasi/Membimbing transisi rekan kerja.'
  },
  {
    code: 'PPPK015',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    topic: 'Manajerial · Pengambilan Keputusan',
    regulationRef: 'PermenPANRB No. 38 Tahun 2017 · Kompetensi Pengambilan Keputusan',
    difficulty: 'HOTS',
    stem: 'Dalam kondisi darurat gangguan listrik lokal di kantor pelayanan kecamatan, Anda sebagai penanggung jawab harian harus memilih antara menutup layanan sama sekali atau menjalankan skema pencatatan kontingensi terverifikasi yang membutuhkan pemeriksaan ulang saat sistem menyala. Keputusan Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menghubungi pimpinan di kabupaten terlebih dahulu untuk meminta izin mengaktifkan layanan manual darurat',
        score: 4,
        reason: 'Bobot 4/5. Berhati-hati secara hierarkis, namun sedikit menunda respons cepat atas SOP kontingensi yang sudah ada.'
      },
      {
        id: 'B',
        text: 'Meminta warga menunggu di ruang pelayanan sampai listrik kembali menyala tanpa kepastian waktu',
        score: 3,
        reason: 'Bobot 3/5. Ragu mengambil keputusan operasional sehingga merugikan waktu warga.'
      },
      {
        id: 'C',
        text: 'Menerima berkas warga tanpa memberikan tanda terima atau pencatatan nomor kendali apa pun',
        score: 2,
        reason: 'Bobot 2/5. Keputusan gegabah yang menimbulkan risiko kehilangan berkas warga.'
      },
      {
        id: 'D',
        text: 'Menutup pintu kantor layanan secara sepihak dan memulangkan seluruh petugas lebih awal',
        score: 1,
        reason: 'Bobot 1/5. Mengabaikan tanggung jawab pelayanan publik.'
      },
      {
        id: 'E',
        text: 'Menganalisis risiko dokumen, mengaktifkan SOP kontingensi bernomor kendali, lalu menjadwalkan sinkronisasi data',
        score: 5,
        reason: 'Bobot 5/5. Pengambilan keputusan cepat, terukur, memperhitungkan risiko serta tetap berorientasi pada keberlangsungan pelayanan publik.'
      }
    ],
    explanation: 'Kompetensi Pengambilan Keputusan mengukur kemampuan membuat keputusan yang baik secara tepat waktu dan dengan keyakinan diri setelah mempertimbangkan prinsip kehati-hatian, dirumuskan secara sistematis berdasarkan berbagai informasi, alternatif, dan konsekuensi.',
    tip: 'Keputusan terbaik = Tepat Waktu + Berbasis SOP/Analisis Risiko + Menjaga Keberlangsungan Layanan.'
  },
  {
    code: 'PPPK016',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    topic: 'Manajerial · Komunikasi Publik',
    regulationRef: 'PermenPANRB No. 38 Tahun 2017 · Kompetensi Komunikasi',
    difficulty: 'HOTS',
    stem: 'Anda ditugaskan menyosialisasikan peraturan teknis perpajakan daerah yang baru kepada komunitas pedagang pasar tradisional yang sebagian besar belum terbiasa dengan istilah hukum dan akuntansi. Strategi komunikasi Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menerjemahkan pasal teknis ke bahasa sederhana dengan simulasi hitungan, infografik, dan tanya-jawab',
        score: 5,
        reason: 'Bobot 5/5. Menyesuaikan gaya, bahasa, dan media komunikasi dengan karakteristik audiens serta memastikan pesan dipahami secara dua arah.'
      },
      {
        id: 'B',
        text: 'Menjelaskan pokok-pokok aturan secara lisan dengan bahasa yang santun dan menjawab pertanyaan pedagang yang hadir',
        score: 4,
        reason: 'Bobot 4/5. Komunikasi santun dan terbuka, namun belum dilengkapi alat bantu konkret/simulasi visual.'
      },
      {
        id: 'C',
        text: 'Membagikan salinan fotokopi naskah peraturan daerah setebal 60 halaman kepada setiap pedagang di pasar',
        score: 3,
        reason: 'Bobot 3/5. Menyampaikan informasi secara formal namun tidak efektif bagi pemahaman audiens.'
      },
      {
        id: 'D',
        text: 'Membacakan seluruh teks pasal demi pasal menggunakan istilah hukum formal tanpa jeda diskusi',
        score: 2,
        reason: 'Bobot 2/5. Komunikasi satu arah yang kaku dan mengabaikan daya tangkap audiens.'
      },
      {
        id: 'E',
        text: 'Meminta pedagang membaca sendiri pengumuman di situs web pemerintah daerah tanpa mengadakan penjelasan',
        score: 1,
        reason: 'Bobot 1/5. Mengabaikan tugas komunikasi publik.'
      }
    ],
    explanation: 'Kompetensi Komunikasi menuntut kemampuan menerangkan pandangan dan gagasan secara jelas, sistematis disertai argumentasi yang logis dengan cara-cara yang sesuai baik secara lisan maupun tertulis, serta mendengarkan secara aktif.',
    tip: 'Kunci Kompetensi Komunikasi: adaptasi bahasa sesuai profil audiens + ilustrasi konkret + verifikasi pemahaman dua arah.'
  },
  {
    code: 'PPPK017',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    topic: 'Sosiokultural · Perekat Bangsa (Resolusi Konflik)',
    regulationRef: 'PermenPANRB No. 38 Tahun 2017 · Kompetensi Perekat Bangsa Level 2–3',
    difficulty: 'HOTS',
    stem: 'Di wilayah penugasan Anda yang multikultural, muncul ketegangan antara dua kelompok warga akibat kesalahpahaman jadwal pemanfaatan balai warga untuk kegiatan adat dan kegiatan kepemudaan. Sebagai aparatur yang bertugas di wilayah tersebut, tindakan Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Membiarkan kedua kelompok berdebat sendiri karena menganggap hal itu urusan internal warga',
        score: 1,
        reason: 'Bobot 1/5. Abai terhadap fungsi ASN sebagai perekat dan pemersatu bangsa.'
      },
      {
        id: 'B',
        text: 'Menginisiasi mediasi netral bersama tokoh kedua kelompok dan menyusun kesepakatan jadwal tertulis',
        score: 5,
        reason: 'Bobot 5/5. Indikator Perekat Bangsa Level 3: aktif memediasi konflik sosial secara netral, menghormati keberagaman, dan menciptakan mekanisme harmoni jangka panjang.'
      },
      {
        id: 'C',
        text: 'Mendengarkan aspirasi perwakilan kedua kelompok secara berimbang dan mengusulkan pembagian waktu penggunaan balai',
        score: 4,
        reason: 'Bobot 4/5. Bersikap netral dan solutif, namun belum mengikatnya dalam forum kesepakatan berkelanjutan.'
      },
      {
        id: 'D',
        text: 'Mengunci balai warga untuk sementara waktu agar kedua kelompok sama-sama tidak dapat menggunakannya',
        score: 3,
        reason: 'Bobot 3/5. Mencegah bentrokan sesaat namun menghentikan manfaat fasilitas publik dan tidak menyelesaikan akar kesalahpahaman.'
      },
      {
        id: 'E',
        text: 'Menyerahkan penggunaan balai sepenuhnya kepada kelompok yang jumlah anggotanya lebih banyak',
        score: 2,
        reason: 'Bobot 2/5. Keputusan tidak adil yang memicu kecemburuan sosial.'
      }
    ],
    explanation: 'Kompetensi Sosiokultural (Perekat Bangsa) mengukur kemampuan dalam mempromosikan sikap toleransi, keterbukaan, peka terhadap perbedaan individu/kelompok masyarakat, serta mampu menjadi penengah (mediator) yang menyatukan masyarakat.',
    tip: 'Dalam soal Sosiokultural PPPK, peran ASN adalah Mediator Netral, Fasilitator Dialog Setara, dan Penjaga Kohesi Sosial.'
  },
  {
    code: 'PPPK018',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    topic: 'Sosiokultural · Kepekaan Kearifan Lokal',
    regulationRef: 'PermenPANRB No. 38 Tahun 2017 · Kompetensi Perekat Bangsa',
    difficulty: 'HOTS',
    stem: 'Anda baru saja dimutasi ke daerah kepulauan yang memiliki tradisi adat musyawarah kampung sebelum memulai program pembangunan fisik. Apabila Anda langsung memaksakan jadwal survei teknis tanpa koordinasi adat, warga cenderung menutup diri. Langkah Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Tetap memaksakan pelaksanaan survei teknis sesuai jadwal kota tanpa menghiraukan keberatan warga adat',
        score: 2,
        reason: 'Bobot 2/5. Pendekatan kaku yang memicu resistensi sosial masyarakat.'
      },
      {
        id: 'B',
        text: 'Meremehkan tradisi musyawarah kampung tersebut di hadapan warga karena dianggap menghambat modernisasi',
        score: 1,
        reason: 'Bobot 1/5. Sikap etnosentris yang merusak kepercayaan publik terhadap pemerintah.'
      },
      {
        id: 'C',
        text: 'Menghormati kearifan lokal lewat dialog pemuka adat guna menyelaraskan tahapan program sesuai regulasi',
        score: 5,
        reason: 'Bobot 5/5. Memadukan penghormatan tulus terhadap budaya lokal dengan pencapaian sasaran program pemerintah secara harmonis.'
      },
      {
        id: 'D',
        text: 'Mempelajari adat istiadat setempat dari pegawai lokal dan menyesuaikan cara berkomunikasi saat turun ke lapangan',
        score: 4,
        reason: 'Bobot 4/5. Menunjukkan kepekaan budaya yang baik, namun belum secara aktif merangkul forum musyawarah warga.'
      },
      {
        id: 'E',
        text: 'Meminta pegawai asli daerah tersebut saja yang turun ke lapangan sementara Anda bekerja di balik meja kantor',
        score: 3,
        reason: 'Bobot 3/5. Menghindari potensi gesekan namun gagal membangun kapasitas adaptasi lintas budaya.'
      }
    ],
    explanation: 'ASN yang memiliki kompetensi Sosiokultural tinggi mampu menghargai perbedaan budaya dan memanfaatkan kearifan lokal sebagai modal sosial untuk menyukseskan program pemerintah.',
    tip: 'Kearifan lokal bukan penghambat, melainkan mitra strategis dalam komunikasi pembangunan yang inklusif.'
  },
  {
    code: 'PPPK019',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    topic: 'Sosiokultural · Kesetaraan Gender & Inklusivitas',
    regulationRef: 'PermenPANRB No. 38 Tahun 2017 & Inpres Pengarusutamaan Gender',
    difficulty: 'HOTS',
    stem: 'Dalam pemilihan ketua tim teknis lapangan, muncul pandangan dari beberapa pegawai bahwa pegawai perempuan yang sudah berkeluarga sebaiknya tidak dicalonkan meskipun ia memiliki skor kompetensi tertinggi dan menyatakan siap bertugas. Sikap Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengusulkan agar posisi ketua tim diberikan kepada kandidat peringkat kedua untuk menghindari perdebatan',
        score: 3,
        reason: 'Bobot 3/5. Mengompromikan prinsip meritokrasi demi menghindari diskusi.'
      },
      {
        id: 'B',
        text: 'Menyetujui pembatasan tersebut karena menganggap tugas lapangan hanya cocok bagi pegawai laki-laki',
        score: 2,
        reason: 'Bobot 2/5. Melanggengkan diskriminasi dan stereotip gender dalam birokrasi.'
      },
      {
        id: 'C',
        text: 'Membuat aturan internal unit yang melarang pegawai perempuan mengikuti seleksi ketua tim lapangan',
        score: 1,
        reason: 'Bobot 1/5. Pelanggaran langsung terhadap asas nondiskriminasi dan UU ASN.'
      },
      {
        id: 'D',
        text: 'Menegaskan penunjukan ketua tim wajib berdasar sistem merit, kompetensi, dan tanpa bias gender',
        score: 5,
        reason: 'Bobot 5/5. Menjunjung tinggi kesetaraan, sistem merit, dan memberantas bias/stereotip gender di tempat kerja.'
      },
      {
        id: 'E',
        text: 'Mendukung pencalonan pegawai perempuan tersebut karena hasil penilaian kompetensinya memang paling unggul',
        score: 4,
        reason: 'Bobot 4/5. Bersikap objektif pada individu tersebut, namun belum meluruskan prinsip sistem merit kepada forum.'
      }
    ],
    explanation: 'Inklusivitas dan kesetaraan kesempatan berdasarkan kompetensi (sistem merit) merupakan fondasi sosiokultural birokrasi modern.',
    tip: 'Tolak segala bentuk stereotip (suku, agama, ras, gender); kembalikan selalu pada parameter kompetensi objektif.'
  },
  {
    code: 'PPPK020',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    topic: 'Manajerial · Pengembangan Diri & Orang Lain',
    regulationRef: 'PermenPANRB No. 38 Tahun 2017 · Pengembangan Diri dan Orang Lain',
    difficulty: 'HOTS',
    stem: 'Anda baru saja menyelesaikan pelatihan sertifikasi analisis data kebijakan tingkat lanjut yang dibiayai oleh instansi. Sekembalinya ke unit kerja, langkah yang paling berdampak tinggi bagi organisasi adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menerapkan keterampilan analisis data tersebut untuk meningkatkan kualitas laporan yang menjadi tugas pokok Anda',
        score: 4,
        reason: 'Bobot 4/5. Bermanfaat bagi kinerja individu, namun belum mendiseminasikan ilmu kepada tim (multiplier effect).'
      },
      {
        id: 'B',
        text: 'Mengunggah sertifikat kelulusan pelatihan ke sistem kepegawaian untuk syarat angka kredit tanpa mengubah cara kerja',
        score: 3,
        reason: 'Bobot 3/5. Hanya berorientasi administratif tanpa dampak substantif pada kinerja.'
      },
      {
        id: 'C',
        text: 'Menyimpan materi pelatihan untuk diri sendiri agar hanya Anda yang menguasai keahlian tersebut di kantor',
        score: 2,
        reason: 'Bobot 2/5. Sikap tertutup yang menghambat pertumbuhan kompetensi organisasi.'
      },
      {
        id: 'D',
        text: 'Merasa sudah paling ahli sehingga menolak mengikuti perkembangan metode analisis baru lainnya di masa depan',
        score: 1,
        reason: 'Bobot 1/5. Berhenti belajar (fixed mindset) yang bertentangan dengan nilai Kompeten.'
      },
      {
        id: 'E',
        text: 'Menyusun modul ringkas, menggelar sesi berbagi pengetahuan rekan unit, dan menerapkannya pada proyek evaluasi',
        score: 5,
        reason: 'Bobot 5/5. Mengintegrasikan penerapan ilmu baru pada kinerja nyata sekaligus melakukan transfer pengetahuan kepada rekan kerja.'
      }
    ],
    explanation: 'Dalam nilai Kompeten (BerAKHLAK) dan Kompetensi Pengembangan Diri & Orang Lain, keberhasilan pelatihan diukur dari implementasi nyata dan diseminasi pengetahuan (coaching/knowledge sharing) kepada organisasi.',
    tip: 'Siklus emas pasca-pelatihan ASN: Terapkan pada tugas nyata + Bagikan ilmu (Knowledge Sharing) ke rekan kerja.'
  },

  // ================= WAWANCARA BERBASIS KOMPUTER PPPK (5 Soal · Gradasi 1-5) =================
  {
    code: 'PPPK021',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    topic: 'Wawancara CAT · Integritas & Anti-Suap',
    regulationRef: 'KepmenPANRB Seleksi PPPK · Wawancara Integritas & Moralitas',
    difficulty: 'HOTS',
    stem: 'Seorang warga yang permohonan izinnya baru saja selesai Anda bantu sesuai prosedur standar datang kembali ke meja Anda dan menyelipkan amplop berisi uang tunai ke bawah map dokumen sebagai "tanda terima kasih yang ikhlas". Sikap moral dan tindakan Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menolak amplop dengan santun, menjelaskan layanan resmi tanpa biaya tambahan, dan mengarahkan survei kepuasan',
        score: 5,
        reason: 'Bobot 5/5. Menunjukkan integritas tanpa kompromi, edukasi publik yang santun, dan pengalihan apresiasi ke kanal evaluasi resmi.'
      },
      {
        id: 'B',
        text: 'Menolak pemberian uang tersebut dengan sopan dan menegaskan bahwa pegawai dilarang menerima imbalan dalam bentuk apa pun',
        score: 4,
        reason: 'Bobot 4/5. Penolakan tegas dan patuh aturan, namun belum disertai edukasi kanal apresiasi resmi.'
      },
      {
        id: 'C',
        text: 'Menerima amplop tersebut agar warga tidak tersinggung lalu memasukkannya ke kotak amal masjid kantor',
        score: 3,
        reason: 'Bobot 3/5. Tetap melanggar larangan penerimaan gratifikasi layanan publik meskipun disumbangkan.'
      },
      {
        id: 'D',
        text: 'Menerima uang tersebut untuk membeli konsumsi bagi seluruh rekan petugas di ruang pelayanan',
        score: 2,
        reason: 'Bobot 2/5. Gratifikasi yang dinikmati bersama tetap merupakan pelanggaran integritas.'
      },
      {
        id: 'E',
        text: 'Menerima dan menyimpan uang tersebut karena diberikan setelah layanan selesai tanpa diminta',
        score: 1,
        reason: 'Bobot 1/5. Pelanggaran berat kode etik dan ketentuan pidana gratifikasi.'
      }
    ],
    explanation: 'Wawancara berbasis komputer pada seleksi PPPK menggali keteguhan moralitas dan integritas. Gratifikasi layanan publik wajib ditolak sejak awal meskipun diberikan pasca-layanan tanpa diminta.',
    tip: 'Dalam Wawancara Integritas: Tolak setiap pemberian uang/barang terkait jabatan (meski untuk amal/konsumsi kantor) + Edukasi warga dengan santun.'
  },
  {
    code: 'PPPK022',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    topic: 'Wawancara CAT · Komitmen Pengabdian & Loyalitas',
    regulationRef: 'KepmenPANRB Seleksi PPPK · Nilai Loyal & Kontrak Kerja PPPK',
    difficulty: 'HOTS',
    stem: 'Setelah dinyatakan lulus dan menandatangani perjanjian kerja sebagai PPPK pada unit layanan di kecamatan pinggiran, Anda mendapati fasilitas ruang kerja masih sederhana dan jarak tempuh dari domisili cukup jauh. Sikap komitmen Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengundurkan diri secara sepihak setelah dilantik karena lokasi penempatan tidak sesuai ekspektasi kenyamanan pribadi',
        score: 1,
        reason: 'Bobot 1/5. Tidak bertanggung jawab dan merugikan formasi pelayanan publik.'
      },
      {
        id: 'B',
        text: 'Melaksanakan tugas sesuai perjanjian kerja, mengoptimalkan fasilitas secara kreatif, dan disiplin waktu perjalanan',
        score: 5,
        reason: 'Bobot 5/5. Menunjukkan komitmen pengabdian tinggi, daya juang, dan loyalitas pada sumpah/kontrak jabatan.'
      },
      {
        id: 'C',
        text: 'Tetap hadir tepat waktu dan menjalankan seluruh uraian tugas sesuai target kinerja yang ditetapkan pimpinan',
        score: 4,
        reason: 'Bobot 4/5. Disiplin dan patuh kontrak kerja, namun belum menonjolkan inisiatif optimalisasi layanan.'
      },
      {
        id: 'D',
        text: 'Bekerja seadanya sambil terus-menerus mengajukan permohonan pindah unit ke pusat kota sejak bulan pertama',
        score: 3,
        reason: 'Bobot 3/5. Komitmen pengabdian rendah terhadap formasi yang telah dipilih sendiri.'
      },
      {
        id: 'E',
        text: 'Sering datang terlambat dengan alasan jarak rumah yang jauh dan fasilitas kantor yang kurang memadai',
        score: 2,
        reason: 'Bobot 2/5. Pelanggaran disiplin jam kerja.'
      }
    ],
    explanation: 'Wawancara PPPK menilai kematangan komitmen pelamar terhadap formasi dan lokasi penempatan yang dilamarnya demi pemerataan pelayanan publik nasional.',
    tip: 'Pilih sikap yang menunjukkan kesiapan mengabdi penuh di lokasi formasi dan fokus pada solusi pelayanan, bukan mengeluhkan fasilitas.'
  },
  {
    code: 'PPPK023',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    topic: 'Wawancara CAT · Etika Kerahasiaan Jabatan',
    regulationRef: 'UU No. 20 Tahun 2023 · Nilai Loyal & Kode Etik ASN',
    difficulty: 'HOTS',
    stem: 'Sebagai pegawai yang memiliki akses pada draf kebijakan penyesuaian tarif layanan daerah yang masih dalam tahap pembahasan internal (belum final), seorang teman jurnalis maupun kerabat bisnis menghubungi Anda untuk meminta bocoran draf tersebut. Sikap Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Memperlihatkan foto salah satu halaman draf melalui layar ponsel tanpa mengirimkan berkas aslinya',
        score: 2,
        reason: 'Bobot 2/5. Pelanggaran kerahasiaan dokumen kedinasan.'
      },
      {
        id: 'B',
        text: 'Mengirimkan salinan penuh draf kebijakan tersebut kepada kerabat bisnis agar mereka dapat mengambil keuntungan lebih dulu',
        score: 1,
        reason: 'Bobot 1/5. Penyalahgunaan informasi orang dalam (insider information) dan pelanggaran berat sumpah ASN.'
      },
      {
        id: 'C',
        text: 'Menjaga rahasia kedinasan dari bocoran draf internal dan mengarahkan menunggu rilis resmi PPID',
        score: 5,
        reason: 'Bobot 5/5. Menjaga rahasia jabatan secara mutlak sekaligus memberikan rujukan kanal informasi publik yang sah (PPID).'
      },
      {
        id: 'D',
        text: 'Menolak memberikan draf dokumen tersebut karena statusnya masih dalam pembahasan internal pimpinan',
        score: 4,
        reason: 'Bobot 4/5. Menjaga kerahasiaan dengan baik, namun belum mengarahkan ke kanal informasi resmi PPID.'
      },
      {
        id: 'E',
        text: 'Menceritakan gambaran umumnya secara lisan kepada kerabat dengan pesan agar jangan disebarkan ke orang lain',
        score: 3,
        reason: 'Bobot 3/5. Membocorkan informasi internal secara lisan tetap melanggar kode etik kerahasiaan.'
      }
    ],
    explanation: 'Nilai Loyal dan Kode Etik ASN mewajibkan pegawai menjaga rahasia jabatan dan negara, serta hanya menyalurkan informasi publik melalui prosedur resmi PPID setelah kebijakan sah.',
    tip: 'Kerahasiaan draf kebijakan belum final adalah mutlak; arahkan semua permintaan informasi eksternal ke PPID/Juru Bicara resmi.'
  },
  {
    code: 'PPPK024',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    topic: 'Wawancara CAT · Kejujuran Akademik & Kualifikasi',
    regulationRef: 'KepmenPANRB Seleksi PPPK · Kejujuran & Akuntabilitas',
    difficulty: 'HOTS',
    stem: 'Dalam suatu penugasan tim khusus, pimpinan mengira Anda telah memiliki sertifikasi teknis bidang tertentu karena kemiripan judul pelatihan pada CV Anda, lalu hendak menunjuk Anda sebagai penanggung jawab tunggal penandatangan berita acara ahli. Sikap jujur Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menerima penunjukan tersebut terlebih dahulu sambil berharap tidak ada pihak yang memeriksa nomor sertifikasi ahli',
        score: 3,
        reason: 'Bobot 3/5. Menyembunyikan fakta kualifikasi yang berisiko membatalkan keabsahan hukum dokumen.'
      },
      {
        id: 'B',
        text: 'Tetap menandatangani berita acara sebagai tenaga ahli bersertifikat karena merasa mampu mengerjakan tugasnya',
        score: 2,
        reason: 'Bobot 2/5. Pelanggaran wewenang formal dan ketidakjujuran kualifikasi.'
      },
      {
        id: 'C',
        text: 'Membuat nomor sertifikat palsu agar sesuai dengan anggapan pimpinan',
        score: 1,
        reason: 'Bobot 1/5. Pemalsuan dokumen yang merupakan tindak pidana dan pelanggaran berat.'
      },
      {
        id: 'D',
        text: 'Mengklarifikasi jujur cakupan sertifikasi agar berita acara sah sambil berkoordinasi dengan pejabat bersertifikat',
        score: 5,
        reason: 'Bobot 5/5. Kejujuran profesional tertinggi yang melindungi keabsahan hukum produk instansi sekaligus tetap proaktif membantu tim.'
      },
      {
        id: 'E',
        text: 'Memberitahukan kepada pimpinan bahwa sertifikasi yang Anda miliki berbeda dengan syarat formal penandatangan berita acara ahli tersebut',
        score: 4,
        reason: 'Bobot 4/5. Jujur dan mencegah kesalahan administratif, namun belum menyertakan solusi kontribusi dan koordinasi pengganti.'
      }
    ],
    explanation: 'Integritas moral seorang ASN mencakup kejujuran atas batas kewenangan dan sertifikasi formal agar setiap produk hukum/administrasi instansi sah dan dapat dipertanggungjawabkan.',
    tip: 'Jangan pernah mengklaim kewenangan/sertifikasi formal yang belum dimiliki; klarifikasi jujur di awal menyelamatkan organisasi dari cacat hukum.'
  },
  {
    code: 'PPPK025',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    topic: 'Wawancara CAT · Netralitas & Etika Media Sosial',
    regulationRef: 'UU No. 20 Tahun 2023 & SKB Pembinaan Pengawasan Netralitas Pegawai ASN',
    difficulty: 'HOTS',
    stem: 'Pada masa kampanye pemilihan kepala daerah, seorang tokoh yang pernah membantu karier Anda di masa lalu meminta Anda menyukai (like), membagikan, atau memberikan komentar dukungan pada unggahan kampanye resminya melalui akun media sosial pribadi Anda di luar jam kantor. Sikap Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Tidak memberikan tanda suka, komentar, maupun membagikan unggahan kampanye tersebut untuk menjaga netralitas sebagai aparatur',
        score: 4,
        reason: 'Bobot 4/5. Patuh pada aturan netralitas, namun belum memberikan penjelasan edukatif yang santun kepada pihak yang meminta.'
      },
      {
        id: 'B',
        text: 'Hanya menekan tombol suka (like) tanpa menuliskan komentar karena menganggap tanda suka tidak termasuk kampanye',
        score: 3,
        reason: 'Bobot 3/5. Dalam SKB Netralitas ASN, memberikan like/reaksi pada unggahan kampanye kandidat termasuk bentuk pelanggaran kode etik netralitas.'
      },
      {
        id: 'C',
        text: 'Membagikan unggahan kampanye tersebut menggunakan akun media sosial pribadi karena dilakukan pada malam hari di luar jam dinas',
        score: 2,
        reason: 'Bobot 2/5. Netralitas melekat pada status ASN 24 jam, baik di dalam maupun di luar jam kerja.'
      },
      {
        id: 'D',
        text: 'Ikut berkampanye aktif mengajak rekan-rekan pegawai lain di kantor untuk memilih tokoh tersebut',
        score: 1,
        reason: 'Bobot 1/5. Pelanggaran berat disiplin dan netralitas ASN.'
      },
      {
        id: 'E',
        text: 'Menolak santun dengan menjelaskan kewajiban netralitas ASN luar-dalam jam kerja dan menjaga medsos tetap netral',
        score: 5,
        reason: 'Bobot 5/5. Mematuhi SKB Netralitas ASN secara utuh (termasuk larangan like/comment/share atribut kampanye di medsos pribadi) dengan komunikasi yang dewasa.'
      }
    ],
    explanation: 'Berdasarkan UU No. 20 Tahun 2023 dan SKB 5 Lembaga tentang Netralitas ASN, pegawai ASN dilarang menunjukkan keberpihakan di media sosial (termasuk like, comment, share, atau menggunakan latar/atribut pasangan calon) baik di dalam maupun di luar jam kerja.',
    tip: 'Ingat aturan SKB Netralitas ASN di media sosial: NOL Like, NOL Comment, NOL Share, dan NOL Foto berpose jari dukungan kandidat.'
  },

  // ================= JALUR KHUSUS 2027: TRANSISI PPPK KE PNS/ASN (7 Soal · PPPK026 - PPPK032) =================
  {
    code: 'PPPK026',
    category: 'TWK',
    subTrack: 'PPPK_KE_ASN',
    examTrack: 'PPPK_KE_ASN',
    topic: 'Transisi PPPK ke PNS · Kedudukan Hukum UU 20/2023',
    regulationRef: 'UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara',
    difficulty: 'HOTS',
    stem: 'Seorang PPPK Fungsional Teknis yang telah bekerja selama 3 tahun dengan predikat kinerja tahunan "Sangat Baik" berencana mengikuti seleksi CPNS tahun 2027 untuk beralih status menjadi PNS. Berdasarkan regulasi manajemen ASN terbaru, mekanisme yang sah dan sesuai Sistem Merit adalah ...',
    options: [
      {
        id: 'A',
        text: 'Memperoleh persetujuan PPK, memenuhi batas usia dan kualifikasi formasi, serta lulus CAT BKN',
        score: 5
      },
      {
        id: 'B',
        text: 'Langsung diangkat menjadi PNS melalui SK internal kepala dinas tanpa perlu mengikuti ujian CAT BKN',
        score: 0
      },
      {
        id: 'C',
        text: 'Menggunakan nilai ujian PPPK tiga tahun lalu untuk menggantikan kewajiban mengikuti SKD CPNS 2027',
        score: 0
      },
      {
        id: 'D',
        text: 'Menunggu pengangkatan otomatis karena setiap PPPK pasti berubah status menjadi PNS setelah tahun ketiga',
        score: 0
      },
      {
        id: 'E',
        text: 'Membuat akun SSCASN baru dengan menggunakan NIK anggota keluarga lain agar tidak terdeteksi sistem BKN',
        score: 0
      }
    ],
    explanation: 'Kunci A. Dalam sistem manajemen ASN terpadu (UU No. 20 Tahun 2023), perpindahan status dari PPPK ke PNS merupakan hak konstitusional pengembangan karier yang wajib ditempuh melalui prosedur izin PPK, pemenuhan syarat administratif formasi (termasuk usia), dan kelulusan murni pada seleksi CAT BKN.',
    tip: 'Prinsip Transisi PPPK ke PNS 2027: Tidak otomatis, Wajib Izin PPK, Memenuhi Syarat Usia/Kualifikasi, dan Wajib Lulus Passing Grade CAT BKN.'
  },
  {
    code: 'PPPK027',
    category: 'TIU',
    subTrack: 'PPPK_KE_ASN',
    examTrack: 'PPPK_KE_ASN',
    topic: 'Manajemen Talenta Nasional · Nine-Box Matrix',
    regulationRef: 'UU No. 20 Tahun 2023 & PermenPANRB No. 3 Tahun 2020 (Manajemen Talenta ASN)',
    difficulty: 'HOTS',
    stem: 'Dalam pemetaan Manajemen Talenta ASN menggunakan Matriks 9 Kotak (Nine-Box Talent Matrix) yang mengombinasikan sumbu Kinerja (Performance) dan sumbu Potensi/Kompetensi (Potential), pegawai ASN yang menempati Kotak 9 (Kinerja Di Atas Ekspektasi DAN Potensi Tinggi) diprioritaskan untuk ...',
    options: [
      {
        id: 'A',
        text: 'Dijatuhi sanksi pembinaan ulang karena melampaui target rata-rata rekan kerjanya',
        score: 0
      },
      {
        id: 'B',
        text: 'Masuk Kelompok Rencana Suksesi (Talent Pool) untuk promosi dan akselerasi karier',
        score: 5
      },
      {
        id: 'C',
        text: 'Diberhentikan dengan hormat karena dianggap sudah tidak membutuhkan pembinaan lagi',
        score: 0
      },
      {
        id: 'D',
        text: 'Dipindahkan ke jabatan non-aktif tanpa penugasan untuk memberi ruang bagi pegawai di Kotak 1',
        score: 0
      },
      {
        id: 'E',
        text: 'Dikecualikan dari kewajiban menyusun Sasaran Kinerja Pegawai (SKP) selama lima tahun',
        score: 0
      }
    ],
    explanation: 'Kunci B. Berdasarkan PermenPANRB No. 3 Tahun 2020 dan mandat Mobilitas Talenta UU No. 20 Tahun 2023, Kotak 9 adalah kategori tertinggi (High Potential - Above Expectation Performance) yang menjadi kandidat utama Rencana Suksesi (Talent Pool) pengisian jabatan target.',
    tip: 'Ingat Matriks 9 Kotak Talenta ASN: Kotak 9 = Puncak Talent Pool (Promosi & Suksesi); Kotak 1 = Kinerja & Potensi Rendah (Perlu Pembinaan/Evaluasi).'
  },
  {
    code: 'PPPK028',
    category: 'TWK',
    subTrack: 'PPPK_KE_ASN',
    examTrack: 'PPPK_KE_ASN',
    topic: 'Penyetaraan Hak & Jaminan Sosial ASN (UU 20/2023)',
    regulationRef: 'Pasal 21 UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara',
    difficulty: 'HOTS',
    stem: 'Salah satu terobosan paling fundamental dalam Undang-Undang Nomor 20 Tahun 2023 tentang ASN yang menyamakan payung penghargaan dan pengakuan antara PNS dan PPPK adalah komponen Jaminan Sosial yang mencakup ...',
    options: [
      {
        id: 'A',
        text: 'Penghapusan seluruh evaluasi kinerja tahunan sebagai syarat penerimaan tunjangan',
        score: 0
      },
      {
        id: 'B',
        text: 'Pemberian hak imunitas hukum dari pemeriksaan tindak pidana korupsi',
        score: 0
      },
      {
        id: 'C',
        text: 'Jaminan kesehatan, kecelakaan kerja, kematian, pensiun, dan hari tua sesuai PP',
        score: 5
      },
      {
        id: 'D',
        text: 'Pembebasan pajak penghasilan seumur hidup bagi seluruh anggota keluarga pegawai ASN',
        score: 0
      },
      {
        id: 'E',
        text: 'Hak kepemilikan pribadi atas rumah dinas dan kendaraan operasional negara setelah masa kerja 2 tahun',
        score: 0
      }
    ],
    explanation: 'Kunci C. Pasal 21 ayat (6) UU No. 20 Tahun 2023 menetapkan secara eksplisit 5 komponen Jaminan Sosial bagi Pegawai ASN (PNS dan PPPK): (1) jaminan kesehatan, (2) jaminan kecelakaan kerja, (3) jaminan kematian, (4) jaminan pensiun, dan (5) jaminan hari tua.',
    tip: 'Hafalkan 5 Jaminan Sosial ASN di Pasal 21 ayat (6) UU 20/2023: Kesehatan + Kecelakaan Kerja + Kematian + Pensiun + Hari Tua.'
  },
  {
    code: 'PPPK029',
    category: 'TWK',
    subTrack: 'PPPK_KE_ASN',
    examTrack: 'PPPK_KE_ASN',
    topic: 'Disiplin & Kewajiban Pegawai ASN',
    regulationRef: 'UU No. 20 Tahun 2023 & PP No. 94 Tahun 2021 tentang Disiplin PNS/ASN',
    difficulty: 'HOTS',
    stem: 'Berdasarkan ketentuan disiplin pegawai ASN (PP No. 94 Tahun 2021 jo. UU No. 20 Tahun 2023), seorang pegawai ASN yang tidak masuk kerja tanpa alasan yang sah secara kumulatif selama 28 hari kerja atau lebih dalam 1 (satu) tahun, atau 10 hari kerja berturut-turut tanpa keterangan sah, dijatuhi hukuman disiplin berupa ...',
    options: [
      {
        id: 'A',
        text: 'Hukuman disiplin berat berupa pemberhentian tidak atas permintaan sendiri',
        score: 5
      },
      {
        id: 'B',
        text: 'Teguran lisan oleh atasan langsung tanpa pemotongan tunjangan kinerja',
        score: 0
      },
      {
        id: 'C',
        text: 'Pernyataan tidak puas secara tertulis yang disimpan di arsip unit kerja',
        score: 0
      },
      {
        id: 'D',
        text: 'Penundaan kenaikan gaji berkala selama 3 bulan saja',
        score: 0
      },
      {
        id: 'E',
        text: 'Pemindahan lokasi meja kerja di dalam ruangan yang sama',
        score: 0
      }
    ],
    explanation: 'Kunci A. Pasal 11 ayat (2) huruf d angka 3 dan 4 PP No. 94 Tahun 2021 mengatur tegas: pegawai yang bolos kerja tanpa alasan sah selama 10 hari kerja terus-menerus ATAU kumulatif 28 hari kerja dalam 1 tahun dijatuhi Hukuman Disiplin Berat berupa Pemberhentian dengan Hormat Tidak Atas Permintaan Sendiri.',
    tip: 'Angka keramat PP 94/2021 tentang Disiplin ASN yang sering keluar di CAT: Bolos 10 hari berturut-turut ATAU 28 hari kumulatif setahun = Pemberhentian!'
  },
  {
    code: 'PPPK030',
    category: 'TIU',
    subTrack: 'PPPK_KE_ASN',
    examTrack: 'PPPK_KE_ASN',
    topic: 'Pengembangan Kompetensi Terintegrasi (Corporate University)',
    regulationRef: 'UU No. 20 Tahun 2023 & Peraturan LAN tentang ASN Corporate University',
    difficulty: 'HOTS',
    stem: 'Dalam paradigma baru pengembangan kompetensi ASN pasca-UU No. 20 Tahun 2023 melalui pendekatan ASN Corporate University (pembelajaran terintegrasi 10 : 20 : 70), porsi pembelajaran terbesar sebesar 70% dilaksanakan melalui ...',
    options: [
      {
        id: 'A',
        text: 'Menghafal diktat peraturan cetak tanpa mempraktikkannya pada layanan',
        score: 0
      },
      {
        id: 'B',
        text: 'Mengikuti seminar daring pasif tanpa evaluasi hasil maupun penugasan',
        score: 0
      },
      {
        id: 'C',
        text: 'Cuti belajar penuh di luar negeri untuk seluruh pegawai setiap tahun',
        score: 0
      },
      {
        id: 'D',
        text: 'Pembelajaran pengalaman kerja langsung (on-the-job learning) melalui penugasan proyek unit',
        score: 5
      },
      {
        id: 'E',
        text: 'Ceramah tatap muka klasikal di dalam gedung diklat di luar kota',
        score: 0
      }
    ],
    explanation: 'Kunci D. Model pembelajaran ASN Corporate University (10-20-70) terdiri atas: 10% pembelajaran terstruktur/klasikal/e-learning, 20% pembelajaran sosial melalui coaching/mentoring/community of practice, dan 70% pembelajaran terintegrasi di tempat kerja (experiential learning).',
    tip: 'Rumus 10-20-70 ASN CorpU: 10% Pelatihan Formal, 20% Coaching/Mentoring, 70% Praktik Langsung di Tempat Kerja (On-the-Job).'
  },
  {
    code: 'PPPK031',
    category: 'TKP',
    subTrack: 'PPPK_KE_ASN',
    examTrack: 'PPPK_KE_ASN',
    topic: 'Transisi Karier · Etika & Kinerja Selama Persiapan Seleksi',
    regulationRef: 'UU No. 20 Tahun 2023 · Core Values BerAKHLAK (Akuntabel & Kompeten)',
    difficulty: 'HOTS',
    stem: 'Sebagai pegawai PPPK aktif yang telah mendapat izin resmi pimpinan untuk mengikuti seleksi CPNS tahun 2027, jadwal ujian CAT Anda jatuh pada pekan yang sama dengan tenggat penyelesaian laporan triwulan unit kerja Anda. Sikap profesional Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyelesaikan tugas laporan tepat waktu dan belajar soal-soal simulasi hanya pada malam hari setelah pulang kantor',
        score: 4,
        reason: 'Bobot 4/5. Disiplin memisahkan waktu kerja dan belajar, namun belum merencanakan antisipasi serah terima pada hari-H sesi ujian.'
      },
      {
        id: 'B',
        text: 'Menggunakan waktu jam kerja di kantor untuk latihan tryout CAT sambil menunda pengerjaan laporan triwulan',
        score: 3,
        reason: 'Bobot 3/5. Menyalahgunakan jam kerja kedinasan untuk kepentingan seleksi pribadi.'
      },
      {
        id: 'C',
        text: 'Meminta rekan kerja lain membuatkan seluruh laporan triwulan Anda agar Anda bisa fokus belajar penuh di kantor',
        score: 2,
        reason: 'Bobot 2/5. Melimpahkan beban tugas pokok secara tidak bertanggung jawab.'
      },
      {
        id: 'D',
        text: 'Meninggalkan kantor selama seminggu penuh tanpa izin untuk mengikuti bimbingan belajar intensif',
        score: 1,
        reason: 'Bobot 1/5. Pelanggaran disiplin jam kerja dan pengabaian kontrak kinerja.'
      },
      {
        id: 'E',
        text: 'Menyusun jadwal menuntaskan laporan lebih awal, belajar di luar jam dinas, dan izin resmi ujian',
        score: 5,
        reason: 'Bobot 5/5. Menjaga integritas jam kerja dan tanggung jawab kinerja aktif 100% sembari mempersiapkan pengembangan karier secara tertib.'
      }
    ],
    explanation: 'Integritas seorang PPPK yang melamar kenaikan status menjadi PNS diuji dari konsistensinya menjaga kualitas kinerja pada jabatan saat ini tanpa menggunakan jam/fasilitas dinas untuk persiapan pribadi.',
    tip: 'Dalam soal etika pengembangan karier ASN: Tugas pokok di jam dinas harus tetap TUNTAS 100%, persiapan seleksi dilakukan di luar jam kerja.'
  },
  {
    code: 'PPPK032',
    category: 'TKP',
    subTrack: 'PPPK_KE_ASN',
    examTrack: 'PPPK_KE_ASN',
    topic: 'Kolaborasi Harmonis PNS dan PPPK dalam Satu Tim',
    regulationRef: 'UU No. 20 Tahun 2023 · Nilai Harmonis & Kolaboratif',
    difficulty: 'HOTS',
    stem: 'Di unit kerja Anda, terkadang masih muncul dikotomi informal antara pegawai berstatus PNS dan PPPK dalam pembagian kepanitiaan strategis. Ketika Anda ditunjuk menjadi koordinator subtim yang beranggotakan PNS dan PPPK, langkah Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Membangun budaya setara berbasis kompetensi dan membagi tugas proporsional tanpa membedakan PNS/PPPK',
        score: 5,
        reason: 'Bobot 5/5. Mengimplementasikan semangat kesetaraan Pegawai ASN dalam UU 20/2023 secara konkret melalui meritokrasi dan kolaborasi inklusif.'
      },
      {
        id: 'B',
        text: 'Membagi tugas tim berdasarkan keahlian masing-masing anggota dan mengajak seluruh anggota berdiskusi secara setara',
        score: 4,
        reason: 'Bobot 4/5. Pembagian tugas sudah objektif, namun belum secara aktif mengedukasi penghapusan sekat budaya kerja.'
      },
      {
        id: 'C',
        text: 'Menyerahkan seluruh tugas konseptual kepada PNS dan tugas teknis lapangan hanya kepada PPPK',
        score: 3,
        reason: 'Bobot 3/5. Masih mempertahankan dikotomi peran berbasis status kepegawaian, bukan kompetensi.'
      },
      {
        id: 'D',
        text: 'Membiarkan anggota PNS dan PPPK bekerja dalam dua kelompok terpisah agar tidak perlu berinteraksi',
        score: 2,
        reason: 'Bobot 2/5. Memperlebar silo dan merusak kolaborasi tim.'
      },
      {
        id: 'E',
        text: 'Hanya melibatkan salah satu status pegawai dalam rapat pengambilan keputusan tim',
        score: 1,
        reason: 'Bobot 1/5. Diskriminatif dan bertentangan dengan nilai Harmonis serta Kolaboratif.'
      }
    ],
    explanation: 'UU No. 20 Tahun 2023 melebur dikotomi lama dengan menegaskan bahwa PNS dan PPPK adalah satu kesatuan korps Pegawai ASN yang dikelola berdasarkan kompetensi dan kinerja.',
    tip: 'Dalam kepemimpinan tim ASN 2027: Hilangkan dikotomi PNS vs PPPK; tempatkan setiap anggota berdasarkan Kompetensi & Kinerja.'
  },

  // ================= JALUR KHUSUS 2027: NON-GURU KE ASN (TEKNIS, ADMINISTRASI & LAYANAN OPERASIONAL) (8 Soal · PPPK033 - PPPK040) =================
  {
    code: 'PPPK033',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    topic: 'Non-Guru ke ASN · Nomenklatur Jabatan Pelaksana 2027',
    regulationRef: 'KepmenPANRB No. 11 Tahun 2024 tentang Nomenklatur Jabatan Pelaksana ASN',
    difficulty: 'HOTS',
    stem: 'Dalam penyederhanaan birokrasi dan penataan tenaga Non-ASN (Non-Guru) menjadi ASN sesuai KepmenPANRB terbaru, ribuan nomenklatur jabatan pelaksana lama disederhanakan menjadi klasifikasi jabatan pelaksana utama yang lincah (agile). Jabatan pelaksana bagi kualifikasi S-1/D-4 yang bertugas melakukan penataan dan analisis operasional layanan teknis pada unit kerja adalah ...',
    options: [
      {
        id: 'A',
        text: 'Widyaswara Ahli Utama',
        score: 0
      },
      {
        id: 'B',
        text: 'Jabatan Penata Layanan Operasional',
        score: 5
      },
      {
        id: 'C',
        text: 'Juru Ketik Manual Kelas III',
        score: 0
      },
      {
        id: 'D',
        text: 'Pejabat Pimpinan Tinggi Madya',
        score: 0
      },
      {
        id: 'E',
        text: 'Staf Khusus Non-Struktural Politik',
        score: 0
      }
    ],
    explanation: 'Kunci B. Dalam skema penataan Non-ASN Teknis/Administrasi ke ASN, empat nomenklatur jabatan pelaksana utama yang paling banyak dibuka adalah: (1) Penata Layanan Operasional (S-1/D-4), (2) Pengelola Layanan Operasional (D-3), (3) Operator Layanan Operasional (SLTA/Sederajat), dan (4) Pengadministrasi Perkantoran (SLTA/Sederajat).',
    tip: 'Hafalkan 4 Jabatan Pelaksana Non-Guru 2027: Penata Layanan Operasional (S1/D4), Pengelola Layanan Operasional (D3), Operator Layanan Operasional (SMA), Pengadministrasi Perkantoran (SMA).'
  },
  {
    code: 'PPPK034',
    category: 'TIU',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    topic: 'Non-Guru ke ASN · Keamanan & Kode Klasifikasi Arsip SRIKANDI',
    regulationRef: 'Peraturan ANRI No. 5 Tahun 2021 & Kepmendagri/Peraturan Klasifikasi Arsip',
    difficulty: 'HOTS',
    stem: 'Sebagai Pengadministrasi Perkantoran / Penata Layanan Operasional yang mengelola aplikasi SRIKANDI (Sistem Informasi Kearsipan Dinamis Terintegrasi), Anda menyusun naskah dinas yang berisi data hasil pemeriksaan disiplin pegawai yang apabila diketahui oleh pihak tidak berhak dapat merugikan kehormatan dan privasi pegawai. Klasifikasi keamanan dan akses surat tersebut wajib ditetapkan sebagai ...',
    options: [
      {
        id: 'A',
        text: 'Siaran Pers Massal ke seluruh media sosial instansi',
        score: 0
      },
      {
        id: 'B',
        text: 'Surat Edaran Umum bagi seluruh masyarakat pemohon layanan',
        score: 0
      },
      {
        id: 'C',
        text: 'Terbatas atau rahasia dan hanya diakses pejabat berwenang terenkripsi',
        score: 5
      },
      {
        id: 'D',
        text: 'Biasa / Terbuka untuk dipublikasikan di papan pengumuman lobi kantor',
        score: 0
      },
      {
        id: 'E',
        text: 'Bebas Tanpa Nomor Agenda dan Tanpa Kode Klasifikasi Arsip',
        score: 0
      }
    ],
    explanation: 'Kunci C. Dalam tata naskah dinas dan SRIKANDI, klasifikasi keamanan naskah dinas terdiri atas: Sangat Rahasia, Rahasia, Terbatas, dan Biasa/Terbuka. Dokumen pemeriksaan kepegawaian/data pribadi wajib diberi klasifikasi Rahasia/Terbatas sesuai Jadwal Klasifikasi Keamanan dan Akses Arsip.',
    tip: '4 Tingkat Klasifikasi Keamanan Naskah Dinas di SRIKANDI: Sangat Rahasia → Rahasia → Terbatas → Biasa/Terbuka.'
  },
  {
    code: 'PPPK035',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    topic: 'Non-Guru ke ASN · Penatausahaan Barang Milik Negara/Daerah (BMN/BMD)',
    regulationRef: 'PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020 & Permendagri No. 19/2016',
    difficulty: 'HOTS',
    stem: 'Seorang Pengelola Layanan Operasional ditugaskan melakukan inventarisasi fisik aset peralatan komputer dan mesin di gedung kantor. Ia menemukan 12 unit komputer generasi lama yang sudah rusak berat dan secara ekonomis lebih mahal biaya perbaikannya daripada membeli baru. Langkah prosedur pengelolaan BMN/BMD yang sah adalah ...',
    options: [
      {
        id: 'A',
        text: 'Membuang komputer tersebut ke tempat pembuangan sampah akhir tanpa berita acara agar gudang bersih',
        score: 0
      },
      {
        id: 'B',
        text: 'Membagikan komponen komputer tersebut kepada petugas kebersihan dan keamanan kantor sebagai bonus',
        score: 0
      },
      {
        id: 'C',
        text: 'Menghapus sendiri baris data aset tersebut di aplikasi SIMAK-BMN/SAKTI tanpa persetujuan Pengelola Barang',
        score: 0
      },
      {
        id: 'D',
        text: 'Mendata aset rusak berat, mengusulkan penghapusan ke Pengelola Barang, lalu menerbitkan SK Penghapusan',
        score: 5
      },
      {
        id: 'E',
        text: 'Langsung menjual ke-12 komputer tersebut ke pedagang barang rongsokan keliling dan memasukkan uangnya ke kas kecil ruangan',
        score: 0
      }
    ],
    explanation: 'Kunci D. Penghapusan Barang Milik Negara/Daerah (BMN/BMD) dari daftar barang tidak boleh dilakukan sepihak; wajib melalui tahapan: inventarisasi kondisi (Rusak Berat), pembentukan panitia/penilaian, persetujuan Pengelola Barang (pemindahtanganan/lelang atau pemusnahan dengan Berita Acara), baru kemudian diterbitkan Keputusan Penghapusan.',
    tip: 'Urutan Penghapusan BMN/BMD Rusak Berat: Inventarisasi Kondisi RB → Persetujuan Pengelola Barang → Lelang/Pemusnahan (Berita Acara) → SK Penghapusan.'
  },
  {
    code: 'PPPK036',
    category: 'TIU',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    topic: 'Non-Guru ke ASN · Pengelolaan Pengaduan Publik SP4N-LAPOR!',
    regulationRef: 'UU No. 25 Tahun 2009 & PermenPANRB No. 46 Tahun 2020 (SP4N-LAPOR!)',
    difficulty: 'HOTS',
    stem: 'Sebagai petugas Penata/Pengelola Layanan Operasional yang menangani kanal pengaduan nasional SP4N-LAPOR! di instansi Anda, masuk sebuah laporan warga berkategori "Permintaan Informasi dan Keluhan Layanan Administrasi" yang telah terverifikasi lengkap. Berdasarkan standar pengelolaan pengaduan pelayanan publik, prinsip "No Wrong Door Policy" mengharuskan admin instansi untuk ...',
    options: [
      {
        id: 'A',
        text: 'Langsung menutup laporan warga dengan balasan "Silakan datang langsung ke kantor" tanpa memeriksa substansi aduan',
        score: 0
      },
      {
        id: 'B',
        text: 'Menolak setiap pengaduan yang dikirimkan oleh warga pada akhir pekan',
        score: 0
      },
      {
        id: 'C',
        text: 'Meminta warga membayar biaya administrasi verifikasi pengaduan terlebih dahulu',
        score: 0
      },
      {
        id: 'D',
        text: 'Mempublikasikan identitas lengkap dan nomor telepon pelapor anonim ke halaman depan situs instansi',
        score: 0
      },
      {
        id: 'E',
        text: 'Menerima dan mendisposisikan laporan ke unit teknis terkait atau instansi berwenang tepat waktu',
        score: 5
      }
    ],
    explanation: 'Kunci E. SP4N-LAPOR! menerapkan prinsip No Wrong Door Policy (jaminan hak masyarakat agar pengaduan dari mana pun dan jenis apa pun pasti diteruskan kepada penyelenggara yang berwenang) disertai perlindungan kerahasiaan pelapor (whistleblower/anonim) dan kepastian batas waktu tindak lanjut (SLA).',
    tip: 'Kata kunci SP4N-LAPOR! untuk ujian Teknis Non-Guru: No Wrong Door Policy + Perlindungan Identitas Pelapor + Disposisi Terukur Sesuai SLA.'
  },
  {
    code: 'PPPK037',
    category: 'TIU',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    topic: 'Non-Guru ke ASN · Pertanggungjawaban Keuangan & Pajak Bendahara',
    regulationRef: 'UU No. 1 Tahun 2004 tentang Perbendaharaan Negara & PMK Penatausahaan',
    difficulty: 'HOTS',
    stem: 'Dalam pelaksanaan belanja barang/jasa operasional kantor menggunakan mekanisme Uang Persediaan (UP), petugas pengelola administrasi keuangan wajib memastikan bahwa setiap bukti pengeluaran kas telah diverifikasi kebenaran perhitungan dan kelengkapan dokumennya oleh ...',
    options: [
      {
        id: 'A',
        text: 'PPK, PPSPM, dan Bendahara Pengeluaran bekerja sesuai kewenangan',
        score: 5
      },
      {
        id: 'B',
        text: 'Petugas keamanan gerbang depan kantor sebelum toko penyedia tutup',
        score: 0
      },
      {
        id: 'C',
        text: 'Pihak perusahaan penyedia barang secara sepihak tanpa pemeriksaan instansi',
        score: 0
      },
      {
        id: 'D',
        text: 'Pegawai magang tanpa surat keputusan penunjukan pengelola keuangan',
        score: 0
      },
      {
        id: 'E',
        text: 'Asosiasi pedagang luar daerah yang tidak terkait kontrak',
        score: 0
      }
    ],
    explanation: 'Kunci A. Dalam tata kelola Perbendaharaan Negara (UU No. 1 Tahun 2004), terdapat pemisahan fungsi (segregation of duties) yang ketat antara Kuasa Pengguna Anggaran (KPA), Pejabat Pembuat Komitmen (PPK — penguji materiil/kontrak), PPSPM (penguji formal SPM), dan Bendahara Pengeluaran.',
    tip: 'Prinsip Pemisahan Kewenangan Keuangan Negara: KPA (Otorisator), PPK (Komitmen & Penguji Materiil), PPSPM (Penguji SPP/SPM), Bendahara (Pembayar/Pemungut Pajak).'
  },
  {
    code: 'PPPK038',
    category: 'TKP',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    topic: 'Non-Guru ke ASN · SJT Operator Layanan Operasional & K3 Gedung',
    regulationRef: 'KepmenPANRB Jabatan Pelaksana · Keselamatan & Operasional Layanan',
    difficulty: 'HOTS',
    stem: 'Sebagai Operator Layanan Operasional yang bertugas memelihara kesiapan sarana ruang pelayanan publik, Anda mencium bau kabel terbakar dan melihat percikan asap tipis dari panel distribusi listrik di dekat ruang tunggu warga yang sedang penuh. Tindakan darurat yang paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Membiarkan asap tersebut karena menganggap pelayanan loket tidak boleh berhenti sebentar pun',
        score: 1,
        reason: 'Bobot 1/5. Mengabaikan keselamatan jiwa (K3) pengunjung dan pegawai.'
      },
      {
        id: 'B',
        text: 'Memutus sakelar induk (MCB), mengevakuasi warga, memakai APAR CO2, dan menghubungi pemadam',
        score: 5,
        reason: 'Bobot 5/5. Mematuhi prosedur K3 darurat kelistrikan secara presisi: isolasi sumber arus, keselamatan jiwa warga, penggunaan APAR non-air yang tepat, dan pelaporan teknis.'
      },
      {
        id: 'C',
        text: 'Meminta warga menjauh dari panel listrik dan segera memanggil teknisi gedung untuk memeriksa kabel tersebut',
        score: 4,
        reason: 'Bobot 4/5. Mengamankan warga dan memanggil ahli, namun belum memutus sumber arus MCB dan menyiapkan APAR.'
      },
      {
        id: 'D',
        text: 'Mencari atasan terlebih dahulu di lantai tiga untuk melapor sebelum meminta warga menjauh dari panel',
        score: 3,
        reason: 'Bobot 3/5. Menunda tindakan penyelamatan darurat yang berisiko membahayakan warga.'
      },
      {
        id: 'E',
        text: 'Menyiram panel listrik yang masih bertegangan tinggi dengan seember air keran',
        score: 2,
        reason: 'Bobot 2/5. Sangat berbahaya karena air menghantarkan listrik dan memicu sengatan/korsleting hebat.'
      }
    ],
    explanation: 'Bagi jabatan Operator/Pengelola Layanan Operasional, penguasaan Standar Keselamatan dan Kesehatan Kerja (K3) gedung pelayanan publik adalah kompetensi wajib. Kebakaran listrik (Kelas C) harus ditangani dengan memutus arus (MCB), evakuasi warga, dan APAR CO2/Dry Chemical Powder (pantang disiram air).',
    tip: 'Ingat prosedur K3 Kebakaran Listrik (Kelas C): Putus Arus MCB + Evakuasi Warga + Gunakan APAR CO2/Dry Powder (JANGAN pakai air!).'
  },
  {
    code: 'PPPK039',
    category: 'TKP',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    topic: 'Non-Guru ke ASN · SJT Pengadministrasi Perkantoran & Kerahasiaan Data',
    regulationRef: 'UU No. 27 Tahun 2022 (UU PDP) & Etika Administrasi Perkantoran',
    difficulty: 'HOTS',
    stem: 'Sebagai Pengadministrasi Perkantoran di bagian kepegawaian, Anda menemukan tumpukan kertas bekas cetak draf SK yang memuat tabel NIK, gaji, dan alamat rumah pegawai di dekat mesin fotokopi. Seorang petugas menawarkan untuk menggunakan bagian belakang kertas tersebut sebagai kertas buram di meja tamu umum. Tindakan Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Membuang lembaran draf tersebut secara utuh ke tempat sampah terbuka di halaman depan kantor',
        score: 2,
        reason: 'Bobot 2/5. Memicu risiko dumpster diving (pencurian dokumen data pribadi dari tempat sampah).'
      },
      {
        id: 'B',
        text: 'Menyetujui kertas tersebut diletakkan di meja tamu umum demi menghemat anggaran pembelian kertas',
        score: 1,
        reason: 'Bobot 1/5. Membocorkan data pribadi ratusan pegawai kepada publik.'
      },
      {
        id: 'C',
        text: 'Menolak pemakaian kertas data pribadi, menghancurkannya dengan mesin penghancur, lalu menyediakan kertas bersih tamu',
        score: 5,
        reason: 'Bobot 5/5. Mencegah kebocoran fisik data pribadi (clean desk & secure disposal policy) sesuai UU PDP sekaligus tetap melayani kebutuhan meja tamu.'
      },
      {
        id: 'D',
        text: 'Mengamankan tumpukan kertas tersebut kembali ke lemari bagian kepegawaian agar tidak dibaca oleh pengunjung umum',
        score: 4,
        reason: 'Bobot 4/5. Mengamankan dokumen dari publik, namun belum memusnahkan draf gagal (shredding) sesuai prosedur.'
      },
      {
        id: 'E',
        text: 'Mencoret kolom nama pegawai dengan spidol lalu tetap meletakkan kertas yang masih memuat NIK tersebut di meja tamu',
        score: 3,
        reason: 'Bobot 3/5. NIK dan alamat rumah tetap dapat diidentifikasi dan melanggar privasi data.'
      }
    ],
    explanation: 'Perlindungan Data Pribadi (UU No. 27 Tahun 2022) tidak hanya berlaku pada file digital, tetapi juga dokumen fisik (hardcopy). Kertas draf yang memuat NIK/data pribadi wajib dimusnahkan dengan paper shredder (secure disposal), bukan dijadikan kertas buram publik.',
    tip: 'Dalam soal Administrasi Perkantoran 2027: Dokumen fisik gagal cetak yang memuat NIK/Data Pribadi WAJIB di-shredder (dimusnahkan), dilarang jadi kertas buram publik.'
  },
  {
    code: 'PPPK040',
    category: 'TKP',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    topic: 'Non-Guru ke ASN · SJT Penata Layanan Operasional & Integrasi Data',
    regulationRef: 'Perpres No. 95 Tahun 2018 (SPBE) & Perpres No. 39 Tahun 2019 (Satu Data)',
    difficulty: 'HOTS',
    stem: 'Sebagai Penata Layanan Operasional, Anda mendapati bahwa warga yang mengurus layanan di loket Anda masih diminta mengisi formulir fisik berisi 20 kolom data identitas yang sama persis dengan data yang sebenarnya sudah mereka input di portal pendaftaran daring. Langkah perbaikan operasional yang paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Tetap meminta warga menulis ulang ke-20 kolom tersebut sambil meminta maaf atas aturan yang berlaku',
        score: 3,
        reason: 'Bobot 3/5. Sopan dalam pelayanan tetapi pasif terhadap inefisiensi proses bisnis.'
      },
      {
        id: 'B',
        text: 'Menyuruh warga mengisi sebagian kolom saja sesuka hati tanpa keseragaman data',
        score: 2,
        reason: 'Bobot 2/5. Menimbulkan ketidaklengkapan dan inkonsistensi basis data.'
      },
      {
        id: 'C',
        text: 'Memarahi warga yang mengeluh lelah menulis ulang formulir fisik di loket',
        score: 1,
        reason: 'Bobot 1/5. Sikap buruk yang melanggar kode etik pelayanan publik.'
      },
      {
        id: 'D',
        text: 'Mengusulkan integrasi tarik data otomatis NIK (prinsip Once-Only) agar warga cukup verifikasi',
        score: 5,
        reason: 'Bobot 5/5. Menerapkan prinsip SPBE (Once-Only Principle) yang memangkas birokrasi berbelit, mempercepat layanan, dan akurat secara administrasi.'
      },
      {
        id: 'E',
        text: 'Membantu mencetakkan data dari sistem daring di loket sehingga warga tinggal memeriksa dan menandatanganinya',
        score: 4,
        reason: 'Bobot 4/5. Sangat membantu mengurangi beban warga saat ini, namun belum mengubah desain prosedur secara permanen.'
      }
    ],
    explanation: 'Jabatan Penata Layanan Operasional (S-1/D-4) dituntut mampu menganalisis dan menyederhanakan proses bisnis layanan (prinsip Once-Only dalam SPBE: warga tidak boleh diminta menyerahkan data yang sama berulang kali ke instansi yang sama).',
    tip: 'Prinsip Utama Penata Layanan Operasional 2027: Pangkas duplikasi input data (Once-Only Principle / Integrasi SPBE) dengan tetap patuh SOP.'
  }
];

export const PROVENANCE_2024_2027_QUESTIONS: Question[] = [
  ...SKD_CPNS_FR_2024_BANK,
  ...SKD_CPNS_PREDIKSI_2026_2027_BANK,
  ...KEDINASAN_FR_2024_2025_BANK,
  ...KEDINASAN_FR_2026_BANK,
  ...PPPK_GURU_FR_2024_2026_BANK,
  ...PPPK_NAKES_FR_2024_2026_BANK,
  ...PPPK_TEKNIS_FR_2024_2026_BANK,
  ...UKOM_NAKES_FR_2024_2026_BANK
];

export const ALL_2027_QUESTIONS: Question[] = [
  ...SKD_CPNS_2027_QUESTIONS,
  ...PPPK_2027_QUESTIONS,
  ...PROVENANCE_2024_2027_QUESTIONS
];

export const PACKAGES_2027: Package[] = [
  {
    id: 'simulasi-110',
    title: 'Tryout SKD CPNS 2027 · 110 Soal (Standar CAT BKN)',
    mode: 'exam',
    duration: 6000,
    count: 110,
    official_format: true,
    exam_track: 'CPNS',
    badge: 'BEST SELLER · WAJIB CPNS & TRANSISI',
    premium_highlight: '110 Soal HOTS + 4 Kategori Formasi (Umum, Cumlaude, Disabilitas/Papua, Netra 130m)',
    description: 'Tryout penuh 110 soal (30 TWK, 35 TIU, 45 TKP) durasi 100 menit (130 menit khusus Disabilitas Netra) identik layar CAT BKN.',
    passing_grade_note: 'PG Umum: TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166 | Cumlaude ≥ 311 (TIU ≥ 85) | Disabilitas/Papua ≥ 286 (TIU ≥ 60)'
  },
  {
    id: 'skd-cpns-paket-a',
    title: 'Tryout SKD CPNS · KepmenPANRB 674 Paket A (110 Soal)',
    mode: 'exam',
    duration: 6000,
    count: 110,
    official_format: true,
    exam_track: 'CPNS',
    badge: 'BARU · KEPMENPANRB 674 · PAKET A',
    premium_highlight: '30 TWK + 35 TIU (6 Figural Bergambar) + 45 TKP · Timer 100 Menit Resmi CAT BKN',
    description: 'Tryout SKD CPNS Paket A berstandar KepmenPANRB 674 lengkap dengan soal Figural bergambar (analogi, matriks 3x3, dan serial pola) serta pemetaan skor otomatis.',
    passing_grade_note: 'PG Umum: TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166 | Cumlaude ≥ 311 (TIU ≥ 85) | Disabilitas/Papua ≥ 286 (TIU ≥ 60)'
  },
  {
    id: 'skd-cpns-paket-b',
    title: 'Tryout SKD CPNS · KepmenPANRB 674 Paket B (110 Soal)',
    mode: 'exam',
    duration: 6000,
    count: 110,
    official_format: true,
    exam_track: 'CPNS',
    badge: 'BARU · KEPMENPANRB 674 · PAKET B',
    premium_highlight: '30 TWK + 35 TIU (6 Figural Bergambar) + 45 TKP · Variasi HOTS Paket B',
    description: 'Tryout SKD CPNS Paket B dengan set soal HOTS terpisah (tanpa pengulangan Paket A), lengkap dengan 6 soal Figural bergambar dan evaluasi ambang batas.',
    passing_grade_note: 'PG Umum: TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166 | Cumlaude ≥ 311 (TIU ≥ 85) | Disabilitas/Papua ≥ 286 (TIU ≥ 60)'
  },
  {
    id: 'pppk-resmi-145',
    title: 'Tryout PPPK CAT BKN · 145 Soal (2 Blok: 120m + 10m)',
    mode: 'exam',
    duration: 7200,
    count: 145,
    official_format: true,
    exam_track: 'PPPK',
    supports_two_stage_blocks: true,
    badge: 'FORMAT BKN · 145 SOAL · MAKS 670',
    premium_highlight: 'Blok 1 (135 Soal · 120m: Teknis 90 + Manajerial 25 + Sosiokultural 20) → Blok 2 Terkunci (Wawancara 10 · 10m)',
    description: 'Tryout penuh Seleksi Kompetensi PPPK sesuai standar BKN 2025–2027: Manajerial/Sosiokultural/Wawancara 4 opsi skala 1–4, opsi SJT Guru 1–5 atau Teknis +5/0, dan pemeringkatan (ranking terbaik).',
    passing_grade_note: 'Skor Maks 670 (Teknis 450 · ManSos 180 · Wawancara 40) · Kelulusan Berbasis Pemeringkatan (Ranking Terbaik)'
  },
  {
    id: 'pppk-guru-2027',
    title: 'Tryout CAT BKN PPPK Guru Paket 1 · 145 Soal (2 Blok: 120m + 10m)',
    mode: 'exam',
    duration: 7200,
    count: 145,
    official_format: true,
    exam_track: 'PPPK_KE_ASN',
    supports_two_stage_blocks: true,
    pppk_teknis_mode: 'GURU_SJT_1_5',
    badge: 'FORMAT BKN GURU · 145 SOAL · MAKS 670',
    premium_highlight: '90 SJT Pedagogik Guru (1–5) + 25 Manajerial + 20 Sosiokultural (120m) → 10 Wawancara Terkunci (10m)',
    description: 'Tryout penuh 145 soal Seleksi Kompetensi PPPK Guru Paket 1 sesuai standar CAT BKN 2025–2027 dengan soal Recall, FR, dan Prediksi Deep Learning, TaRL, PDBK & PPKSP.',
    passing_grade_note: 'Skor Maks 670 · SJT Guru (1–5) · ManSos & Wawancara (1–4) · Evaluasi Pemeringkatan (Ranking Terbaik)'
  },
  {
    id: 'pppk-guru-paket-2',
    title: 'Tryout CAT BKN PPPK Guru Paket 2 · 145 Soal (2 Blok: 120m + 10m)',
    mode: 'exam',
    duration: 7200,
    count: 145,
    official_format: true,
    exam_track: 'PPPK_KE_ASN',
    supports_two_stage_blocks: true,
    pppk_teknis_mode: 'GURU_SJT_1_5',
    badge: 'BARU · GURU PAKET 2 · 145 SOAL',
    premium_highlight: '90 SJT Guru + 25 Manajerial + 20 Sosiokultural + 10 Wawancara Terkunci (Bank Terbaru 2027)',
    description: 'Tryout penuh PPPK Guru Paket 2 dengan susunan kasus pedagogik berbeda serta bank Manajerial, Sosial Kultural, dan Wawancara terbaru 2027.',
    passing_grade_note: 'Skor Maks 670 · SJT Guru (1–5) · ManSos & Wawancara (1–4) · Evaluasi Pemeringkatan (Ranking Terbaik)'
  },
  {
    id: 'pppk-guru-paket-b-2027',
    title: 'Tryout CAT BKN PPPK Guru 2027 · Paket B · 145 Soal (2 Blok: 120m + 10m)',
    mode: 'exam',
    duration: 7200,
    count: 145,
    official_format: true,
    exam_track: 'PPPK_KE_ASN',
    supports_two_stage_blocks: true,
    pppk_teknis_mode: 'GURU_SJT_1_5',
    badge: 'BARU · GURU PAKET B · 145 SOAL',
    premium_highlight: '90 SJT Pedagogik Guru (1–5) + 25 Manajerial + 20 Sosiokultural (120m) → 10 Wawancara Terkunci (10m)',
    description: 'Tryout penuh 145 soal Seleksi Kompetensi PPPK Guru 2027 Paket B (kurasi murni tanpa pengulangan): 90 SJT Pedagogik skala 1–5, 25 Manajerial, 20 Sosial Kultural, dan 10 Wawancara skala 1–4.',
    passing_grade_note: 'Skor Maks 670 · SJT Guru (1–5) · ManSos & Wawancara (1–4) · Evaluasi Pemeringkatan (Ranking Terbaik)'
  },
  {
    id: 'skb-cpns-guru-paket-a',
    title: 'Tryout SKB CAT CPNS Guru 2026/2027 · Paket A (100 Soal)',
    mode: 'exam',
    duration: 5400,
    count: 100,
    official_format: true,
    exam_track: 'CPNS',
    badge: 'BARU · SKB GURU PAKET A · 100 SOAL',
    premium_highlight: '100 Soal Pedagogik, Teori Belajar, Asesmen & Regulasi Terbaru (+5/0 · 90 Menit)',
    description: 'Tryout resmi SKB CAT CPNS Guru 2026/2027 Paket A (KepmenPANRB 674/2026, Perdirjen GTK 2626/2023, PP 13/2020, PermenPANRB 7/2026 & UU 20/2023).',
    passing_grade_note: 'Benar +5 / Salah 0 · Skor Maks 500 · Integrasi 40% SKD + 60% SKB (Pemeringkatan)'
  },
  {
    id: 'skb-cpns-guru-paket-b',
    title: 'Tryout SKB CAT CPNS Guru 2026/2027 · Paket B (100 Soal)',
    mode: 'exam',
    duration: 5400,
    count: 100,
    official_format: true,
    exam_track: 'CPNS',
    badge: 'BARU · SKB GURU PAKET B · 100 SOAL',
    premium_highlight: '100 Soal Variasi Baru Tanpa Pengulangan Paket A (+5/0 · 90 Menit)',
    description: 'Tryout penuh SKB CAT CPNS Guru 2026/2027 Paket B mencakup Taksonomi SOLO, Pembelajaran Mendalam, Desain ASSURE/PjBL, Restitusi, dan Pengadaan SNT.',
    passing_grade_note: 'Benar +5 / Salah 0 · Skor Maks 500 · Integrasi 40% SKD + 60% SKB (Pemeringkatan)'
  },
  {
    id: 'pppk-nakes-2027',
    title: 'Tryout CAT BKN PPPK Tenaga Kesehatan Paket 1 · 145 Soal (2 Blok: 120m + 10m)',
    mode: 'exam',
    duration: 7200,
    count: 145,
    official_format: true,
    exam_track: 'PPPK',
    supports_two_stage_blocks: true,
    pppk_teknis_mode: 'BINARY_5_0',
    badge: 'FORMAT BKN NAKES · 145 SOAL · MAKS 670',
    premium_highlight: '90 Teknis Klinis/Kesmas (+5/0) + 25 Manajerial + 20 Sosiokultural (120m) → 10 Wawancara Terkunci (10m)',
    description: 'Tryout penuh 145 soal Seleksi Kompetensi PPPK Tenaga Kesehatan Paket 1 sesuai standar CAT BKN 2025–2027 mencakup UU 17/2023, 6 SKP, Triase, BHD, ILP 5 Klaster & SATUSEHAT.',
    passing_grade_note: 'Skor Maks 670 · Teknis (+5/0) · ManSos & Wawancara (1–4) · Evaluasi Pemeringkatan (Ranking Terbaik)'
  },
  {
    id: 'pppk-nakes-paket-2',
    title: 'Tryout CAT BKN PPPK Tenaga Kesehatan Paket 2 · 145 Soal (2 Blok: 120m + 10m)',
    mode: 'exam',
    duration: 7200,
    count: 145,
    official_format: true,
    exam_track: 'PPPK',
    supports_two_stage_blocks: true,
    pppk_teknis_mode: 'BINARY_5_0',
    badge: 'BARU · NAKES PAKET 2 · 145 SOAL',
    premium_highlight: '90 Teknis Faskes (+5/0) + 25 Manajerial + 20 Sosiokultural + 10 Wawancara Terkunci (Bank Terbaru 2027)',
    description: 'Tryout penuh PPPK Tenaga Kesehatan Paket 2 dengan variasi kasus klinis darurat serta bank Manajerial, Sosial Kultural, dan Wawancara terbaru 2027.',
    passing_grade_note: 'Skor Maks 670 · Teknis (+5/0) · ManSos & Wawancara (1–4) · Evaluasi Pemeringkatan (Ranking Terbaik)'
  },
  {
    id: 'skb-nakes-perawat-2027',
    title: 'Tryout SKB CAT / Teknis PPPK Kesehatan Umum + Perawat 2026/2027 (100 Soal)',
    mode: 'exam',
    duration: 5400,
    count: 100,
    official_format: true,
    exam_track: 'CPNS',
    badge: 'BARU · SKB PERAWAT · 100 SOAL',
    premium_highlight: '30 Kesehatan Umum + 70 Teknis & SKB Keperawatan (+5/0 · 90 Menit)',
    description: 'Tryout resmi SKB CAT / Teknis PPPK 2026/2027 mencakup PMK 12/2025, ILP 5 Klaster, UU 17/2023, Perpres 59/2024 (KRIS), 6 SKP, PPI, SDKI/SIKI, KMB, Gadar, Maternitas, Anak, Jiwa & Komunitas.',
    passing_grade_note: 'Benar +5 / Salah 0 · Skor Maks 500 · Evaluasi Pemeringkatan SKB CAT / Teknis BKN'
  },
  {
    id: 'skb-nakes-bidan-2027',
    title: 'Tryout SKB CAT / Teknis PPPK Khusus Bidan 2026/2027 (100 Soal)',
    mode: 'exam',
    duration: 5400,
    count: 100,
    official_format: true,
    exam_track: 'CPNS',
    badge: 'BARU · SKB BIDAN · 100 SOAL',
    premium_highlight: '24 Kebidanan Umum + 76 Kebidanan Khusus (+5/0 · 90 Menit)',
    description: 'Tryout resmi SKB CAT / Teknis PPPK Khusus Bidan (Ahli Pertama & Terampil) 2026/2027 mencakup Kepmenkes 320/2020, Permenkes 21/2021, MMS, ANC 10T, Partograf, PONEK, Nifas, SHK/S-PJB, KB & PWS KIA.',
    passing_grade_note: 'Benar +5 / Salah 0 · Skor Maks 500 · Evaluasi Pemeringkatan SKB CAT / Teknis BKN'
  },
  {
    id: 'skb-nakes-radiografer-2027',
    title: 'Tryout SKB CAT / Teknis PPPK Khusus Radiografer Terampil 2026/2027 (100 Soal)',
    mode: 'exam',
    duration: 5400,
    count: 100,
    official_format: true,
    exam_track: 'CPNS',
    badge: 'BARU · SKB RADIOGRAFER · 100 SOAL',
    premium_highlight: '18 Radiologi Klinik Umum + 82 Proteksi, Fisika, Posisi, Kontras, CT/MRI & QC (+5/0 · 90 Menit)',
    description: 'Tryout resmi SKB CAT / Teknis PPPK Khusus Radiografer Terampil 2026/2027 mencakup Permenkes 24/2020, Kepmenkes 316/2020, PP 45/2023, BAPETEN 4/2020 & 2/2022, posisi radiografi, media kontras, CT/MRI & QA/QC.',
    passing_grade_note: 'Benar +5 / Salah 0 · Skor Maks 500 · Evaluasi Pemeringkatan SKB CAT / Teknis BKN'
  },
  {
    id: 'pppk-nakes-mansoswaw-2027',
    title: 'Pelengkap Manajerial, Soskul & Wawancara PPPK Nakes (RS & Puskesmas · 55 Soal)',
    mode: 'exam',
    duration: 3300,
    count: 55,
    official_format: true,
    exam_track: 'PPPK',
    supports_two_stage_blocks: true,
    badge: 'BARU · RS & PUSKESMAS · 55 SOAL',
    premium_highlight: '25 Manajerial + 20 Sosial Kultural (45m) → 10 Wawancara Terkunci (10m) · Skala 1–4',
    description: 'Paket pelengkap resmi konteks Rumah Sakit & Puskesmas: 25 soal Manajerial, 20 Sosial Kultural, dan 10 Wawancara (4 opsi A–D skala 1–4, Maks 220) berbasis PermenPANRB 38/2017, KepmenPANRB 349/2024, UU 17/2023 & Permenkes 11/2017.',
    passing_grade_note: 'Skala 1–4 · Skor Maks 220 (Manajerial 100 · Soskul 80 · Wawancara 40) · Pemeringkatan'
  },
  {
    id: 'pppk-ke-pns-2027',
    title: 'Paket Khusus Alih Status PPPK ke PNS/ASN 2027',
    mode: 'exam',
    duration: 2400,
    count: 32,
    official_format: false,
    exam_track: 'PPPK_KE_ASN',
    badge: 'BARU · UU ASN NO. 20/2023',
    premium_highlight: 'Bedah Regulasi Alih Karier, Manajemen Talenta 9-Box, & SJT Kompetensi',
    description: 'Dirancang khusus bagi PPPK aktif yang membidik alih status ke PNS maupun promosi talenta ASN 2027.',
    passing_grade_note: 'Evaluasi Pemeringkatan Kompetensi Alih Status & ManSos Skala 1–4'
  },
  {
    id: 'non-guru-ke-asn-2027',
    title: 'Tryout CAT BKN PPPK Non-Guru & Layanan · 145 Soal (2 Blok: 120m + 10m)',
    mode: 'exam',
    duration: 7200,
    count: 145,
    official_format: true,
    exam_track: 'NON_GURU_ASN',
    supports_two_stage_blocks: true,
    pppk_teknis_mode: 'BINARY_5_0',
    badge: 'FORMAT BKN NON-GURU · 145 SOAL · MAKS 670',
    premium_highlight: '90 Teknis Operasional (+5/0) + 25 Manajerial + 20 Sosiokultural (120m) → 10 Wawancara Terkunci (10m)',
    description: 'Tryout penuh 145 soal CAT BKN bagi Penata/Pengelola/Operator Layanan Operasional & Pengadministrasi Perkantoran (SRIKANDI, ANRI, BMN, PBJ, SP4N-LAPOR!, INA Digital).',
    passing_grade_note: 'Skor Maks 670 · Teknis (+5/0) · ManSos & Wawancara (1–4) · Evaluasi Pemeringkatan (Ranking Terbaik)'
  },
  {
    id: 'teknis-lainnya-2027',
    title: 'Tryout CAT BKN PPPK Teknis & Fungsional · 145 Soal (2 Blok: 120m + 10m)',
    mode: 'exam',
    duration: 7200,
    count: 145,
    official_format: true,
    exam_track: 'PPPK',
    supports_two_stage_blocks: true,
    pppk_teknis_mode: 'BINARY_5_0',
    badge: 'FORMAT BKN TEKNIS · 145 SOAL · MAKS 670',
    premium_highlight: '90 Teknis Fungsional (+5/0) + 25 Manajerial + 20 Sosiokultural (120m) → 10 Wawancara Terkunci (10m)',
    description: 'Tryout penuh 145 soal CAT BKN untuk Jabatan Fungsional Teknis (Analis Kebijakan, Pranata Komputer, Arsiparis, Auditor, Perencana, & SDM Aparatur).',
    passing_grade_note: 'Skor Maks 670 · Teknis (+5/0) · ManSos & Wawancara (1–4) · Evaluasi Pemeringkatan (Ranking Terbaik)'
  },
  {
    id: 'pppk-kompetensi-25',
    title: 'Tryout Seleksi Kompetensi PPPK 2027 · Ringkas 25 Soal',
    mode: 'exam',
    duration: 2400,
    count: 25,
    official_format: false,
    exam_track: 'PPPK',
    supports_two_stage_blocks: true,
    pppk_teknis_mode: 'BINARY_5_0',
    badge: 'FUNGSIONAL & SJT',
    premium_highlight: 'Teknis (+5/0) + Manajerial & Sosiokultural (1–4) + Wawancara Terkunci (1–4)',
    description: 'Tryout ringkas Seleksi Kompetensi PPPK 2025–2027 berbasis PermenPANRB No. 38/2017 & KepmenPANRB 347/348/349.',
    passing_grade_note: 'Teknis 10 (+5/0) · ManSos 10 (1–4) · Wawancara 5 (1–4) · Pemeringkatan (Ranking Terbaik)'
  },
  {
    id: 'twk-30',
    title: 'Fokus TWK · Kebangsaan & Pilar Negara HOTS',
    mode: 'learn',
    duration: 2700,
    count: 30,
    official_format: false,
    exam_track: 'CPNS',
    badge: 'ANTI-GUGUR PG TWK',
    premium_highlight: '30 Studi Kasus Penalaran Konstitusi, Integritas & Bahasa Indonesia',
    description: '30 soal penalaran Nasionalisme, Integritas, Bela Negara, Pilar Negara, dan Bahasa Indonesia Kedinasan.',
    passing_grade_note: 'Target Latihan: ≥ 65 dari 150 poin'
  },
  {
    id: 'tiu-35',
    title: 'Fokus TIU · Logika, Numerik & Analitis HOTS',
    mode: 'learn',
    duration: 3000,
    count: 35,
    official_format: false,
    exam_track: 'CPNS',
    badge: 'RUMUS CEPAT 30 DETIK',
    premium_highlight: 'Silogisme Kuantor, Deret, Perbandingan X-Y, & Rata-rata Harmonik',
    description: '35 soal Analogi, Silogisme Kuantor, Penalaran Analitis, Deret, Perbandingan Kuantitatif, dan Figural.',
    passing_grade_note: 'Target Latihan: ≥ 80 dari 175 poin'
  },
  {
    id: 'tkp-45',
    title: 'Fokus TKP · Situasi Kerja, UU PDP & BerAKHLAK',
    mode: 'learn',
    duration: 3300,
    count: 45,
    official_format: false,
    exam_track: 'CPNS',
    badge: 'TARGET SKOR 200+ TKP',
    premium_highlight: 'Bedah Alasan Skor 1 s.d. 5 pada Setiap Opsi Pilihan',
    description: '45 studi kasus dilema kerja: Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK/AI Governance, & Profesionalisme.',
    passing_grade_note: 'Target Latihan: ≥ 166 dari 225 poin'
  },
  {
    id: 'latihan-100',
    title: 'Latihan Lengkap SKD · 100 Soal + Pembahasan Instan',
    mode: 'learn',
    duration: 6000,
    count: 100,
    official_format: false,
    exam_track: 'CPNS',
    badge: 'INTENSIF',
    premium_highlight: 'Kunci & Pembahasan Langsung Terbuka Setiap Selesai Menjawab 1 Soal',
    description: 'Latihan komprehensif 100 soal dengan penguncian per soal dan bedah alasan jawaban secara langsung.',
    passing_grade_note: 'Mode Belajar Terarah (Skor Maks 500)'
  },
  {
    id: 'cpns-fr-2024-set',
    title: 'Pola FR SKD CPNS 2024 · Kurasi Terstruktur',
    mode: 'learn',
    duration: 1200,
    count: SKD_CPNS_FR_2024_BANK.length,
    official_format: false,
    exam_track: 'CPNS',
    examYear: '2024',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    regulationRef: 'KepmenPANRB No. 674 Tahun 2026',
    provenanceLabel: 'Pola FR 2024',
    badge: 'POLA FR 2024',
    premium_highlight: 'Rekonstruksi pola TWK, TIU (Silogisme, Numerik, Figural) & TKP Adaptasi TIK 2024',
    description: 'Rekonstruksi pola soal FR SKD CPNS 2024 (bukan naskah verbatim BKN) selaras struktur KepmenPANRB No. 674 Tahun 2026.',
    passing_grade_note: 'Target Latihan: ≥ 80% jawaban tepat / skor TKP 4–5'
  },
  {
    id: 'cpns-prediksi-2026-2027',
    title: 'Prediksi Resmi SKD CPNS 2026/2027 · Kisi-Kisi 674/2026',
    mode: 'learn',
    duration: 1200,
    count: SKD_CPNS_PREDIKSI_2026_2027_BANK.length,
    official_format: false,
    exam_track: 'CPNS',
    examYear: '2026/2027',
    sourceType: 'OFFICIAL_BLUEPRINT_2026_2027',
    regulationRef: 'KepmenPANRB No. 674 Tahun 2026',
    provenanceLabel: 'Kisi-Kisi 674/2026',
    badge: 'KISI-KISI 674/2026',
    premium_highlight: 'Penalaran Induktif, Matriks 3×3, Empat Konsensus, Bahasa Indonesia & TKP AI/TIK',
    description: 'Latihan prediksi berbasis kisi-kisi resmi KepmenPANRB No. 674 Tahun 2026 untuk seleksi SKD CPNS mendatang (dijadwalkan Feb 2027).',
    passing_grade_note: 'Standar PG Umum: TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166'
  },
  {
    id: 'pppk-guru-2024-2026-set',
    title: 'Pola FR PPPK Guru 2024–2025 & Pemutakhiran 2026',
    mode: 'learn',
    duration: 900,
    count: PPPK_GURU_FR_2024_2026_BANK.length,
    official_format: false,
    exam_track: 'PPPK',
    pppk_teknis_mode: 'GURU_SJT_1_5',
    examYear: '2026',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    regulationRef: 'KepmenPANRB No. 348/2024 & PermenPANRB No. 7/2026',
    provenanceLabel: 'Pola FR 2024–2026',
    badge: 'POLA FR 2024–2026',
    premium_highlight: 'SJT Diferensiasi, Kemitraan Orang Tua, Asesmen Diagnostik & Manajerial 1–4',
    description: 'Rekonstruksi pola FR Guru 2024–2025 ditambah pemutakhiran Kurikulum & Asesmen 2026 (bukan naskah verbatim BKN).',
    passing_grade_note: 'SJT Guru (1–5) · Manajerial (1–4) · Evaluasi Pemeringkatan'
  },
  {
    id: 'pppk-nakes-2024-2026-set',
    title: 'Pola FR PPPK Nakes 2024–2025 & Pemutakhiran 2026',
    mode: 'learn',
    duration: 900,
    count: PPPK_NAKES_FR_2024_2026_BANK.length,
    official_format: false,
    exam_track: 'PPPK',
    pppk_teknis_mode: 'BINARY_5_0',
    examYear: '2026',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    regulationRef: 'KepmenPANRB No. 349/2024 & UU No. 17/2023',
    provenanceLabel: 'Pola FR 2024–2026',
    badge: 'POLA FR 2024–2026',
    premium_highlight: '6 SKP, PPI Hand Hygiene, ILP 5 Klaster & Wawancara Integritas RS/Puskesmas',
    description: 'Rekonstruksi pola FR PPPK Nakes 2024–2025 ditambah pemutakhiran protokol klinis & SOP 2026.',
    passing_grade_note: 'Teknis (+5/0) · Wawancara (1–4) · Evaluasi Pemeringkatan'
  },
  {
    id: 'pppk-teknis-2024-2026-set',
    title: 'Pola FR PPPK Teknis & Operasional 2024–2026',
    mode: 'learn',
    duration: 900,
    count: PPPK_TEKNIS_FR_2024_2026_BANK.length,
    official_format: false,
    exam_track: 'NON_GURU_ASN',
    pppk_teknis_mode: 'BINARY_5_0',
    examYear: '2026',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    regulationRef: 'KepmenPANRB No. 347/2024 & Perpres SPBE',
    provenanceLabel: 'Pola FR 2024–2026',
    badge: 'POLA FR 2024–2026',
    premium_highlight: 'SRIKANDI/TTE, Kearsipan JRA, SP4N-LAPOR! & Mediasi Sosiokultural 2026',
    description: 'Rekonstruksi pola FR Administrasi & Layanan Operasional 2024–2025 serta pemutakhiran tata kelola digital 2026.',
    passing_grade_note: 'Teknis (+5/0) · Sosiokultural (1–4) · Evaluasi Pemeringkatan'
  },
  {
    id: 'ukom-nakes-2024-2026-set',
    title: 'Pola FR UKOM Nakes CBT 2024–2026 (Vignette Klinis)',
    mode: 'learn',
    duration: 900,
    count: UKOM_NAKES_FR_2024_2026_BANK.length,
    official_format: false,
    exam_track: 'PPPK',
    pppk_teknis_mode: 'BINARY_5_0',
    examYear: '2026',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    regulationRef: 'UU No. 17 Tahun 2023 tentang Kesehatan',
    provenanceLabel: 'Pola FR 2024–2026',
    badge: 'VIGNETTE STR 2024–2026',
    premium_highlight: 'Kasus IGD ABCDE, Preeklamsia Berat, High-Alert Insulin & Triase START',
    description: 'Latihan vignette klinis pola UKOM Exit Exam STR 2024–2025 serta kasus terpadu 2026.',
    passing_grade_note: 'Pace target 1 soal/menit · Standar setting nasional STR'
  },
  {
    id: 'kedinasan-2024-2025-set',
    title: 'Pola FR Sekolah Kedinasan 2024–2025 (406/2026)',
    mode: 'learn',
    duration: 900,
    count: KEDINASAN_FR_2024_2025_BANK.length,
    official_format: false,
    exam_track: 'CPNS',
    examYear: '2025',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    regulationRef: 'KepmenPANRB No. 406 Tahun 2026',
    provenanceLabel: 'Pola FR 2024–2025 · 406/2026',
    badge: 'POLA FR 2024–2025',
    premium_highlight: 'TWK Konstitusi, Numerik Rasio Waktu, Deret & TKP Asrama/Diklat (PG ≥ 156)',
    description: 'Rekonstruksi pola FR Sekolah Kedinasan 2024–2025 dikalibrasi dengan KepmenPANRB No. 406 Tahun 2026 (TKP ≥ 156).',
    passing_grade_note: 'PG Kedinasan: TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 156'
  },
  {
    id: 'kedinasan-2026-set',
    title: 'Pola FR Sekolah Kedinasan 2026 · KepmenPANRB 406/2026',
    mode: 'learn',
    duration: 900,
    count: KEDINASAN_FR_2026_BANK.length,
    official_format: false,
    exam_track: 'CPNS',
    examYear: '2026',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    regulationRef: 'KepmenPANRB No. 406 Tahun 2026',
    provenanceLabel: 'Pola FR 2026 · 406/2026',
    badge: 'KEDINASAN 2026 · 406/2026',
    premium_highlight: 'Integritas Anggaran, Perbandingan Berbalik Nilai, Silogisme & TKP PG ≥ 156',
    description: 'Rekonstruksi pola FR SKD Sekolah Kedinasan 2026 mengacu KepmenPANRB No. 406 Tahun 2026 (STAN, IPDN, STIS, Poltekimipas, Kemenhub).',
    passing_grade_note: 'PG Kedinasan: TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 156'
  }
];

function orderPppkWithWawancaraLast(
  questions: Question[],
  teknisMode: PppkTeknisScoringMode
): Question[] {
  const nonWawancara = questions.filter(q => q.subTrack !== 'WAWANCARA');
  const wawancara = questions.filter(q => q.subTrack === 'WAWANCARA');
  return [...nonWawancara, ...wawancara].map(q =>
    normalizeQuestionToBknScale(q, teknisMode)
  );
}

const CURATED_DOMAIN_POOL: Question[] = [
  ...getHighProbability2027FromFr2025(),
  ...FR_RECALL_EXPANSION_2027,
  ...FR_PREDIKSI_2027_BANK,
  ...CAT_2025_2026_2027_DEEP_BANK
];

function getPppkCompetencyForTrack(
  track: 'PPPK_GURU' | 'PPPK_NAKES' | 'PPPK_NONGURU_TEKNIS',
  reverseOrder = false
): Question[] {
  const list = PPPK_KEPMEN_2027_BANK.filter(
    q => q.testTrack === track || q.source_type === 'PPPK_KOMPETENSI_UMUM'
  );
  return reverseOrder ? [...list].reverse() : list;
}

export function getQuestionsForPackage2027(
  packageId: string,
  options?: { pppkTeknisMode?: PppkTeknisScoringMode }
): Question[] {
  const defaultTeknisMode: PppkTeknisScoringMode =
    options?.pppkTeknisMode ||
    (packageId === 'pppk-guru-2027' ||
    packageId === 'pppk-guru-paket-2' ||
    packageId === 'pppk-guru-paket-b-2027'
      ? 'GURU_SJT_1_5'
      : 'BINARY_5_0');

  switch (packageId) {
    case 'pppk-guru-paket-b-2027':
      return PPPK_GURU_2027_PAKET_B;
    case 'skb-cpns-guru-paket-a':
      return SKB_CPNS_GURU_2026_PAKET_A;
    case 'skb-cpns-guru-paket-b':
      return SKB_CPNS_GURU_2026_PAKET_B;
    case 'skb-nakes-perawat-2027':
      return SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026;
    case 'skb-nakes-bidan-2027':
      return SKB_PPPK_BIDAN_2026;
    case 'skb-nakes-radiografer-2027':
      return SKB_PPPK_RADIOGRAFER_2026;
    case 'pppk-nakes-mansoswaw-2027':
      return PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026;
    case 'skd-cpns-paket-a':
      return SKD_CPNS_KEPMEN674_PAKET_A;
    case 'skd-cpns-paket-b':
      return SKD_CPNS_KEPMEN674_PAKET_B;
    case 'cpns-fr-2024-set':
      return SKD_CPNS_FR_2024_BANK;
    case 'cpns-prediksi-2026-2027':
      return SKD_CPNS_PREDIKSI_2026_2027_BANK;
    case 'pppk-guru-2024-2026-set':
      return PPPK_GURU_FR_2024_2026_BANK;
    case 'pppk-nakes-2024-2026-set':
      return PPPK_NAKES_FR_2024_2026_BANK;
    case 'pppk-teknis-2024-2026-set':
      return PPPK_TEKNIS_FR_2024_2026_BANK;
    case 'ukom-nakes-2024-2026-set':
      return UKOM_NAKES_FR_2024_2026_BANK;
    case 'kedinasan-2024-2025-set':
      return KEDINASAN_FR_2024_2025_BANK;
    case 'kedinasan-2026-set':
      return KEDINASAN_FR_2026_BANK;
    case 'twk-30':
      return SKD_CPNS_2027_QUESTIONS.slice(0, 30);
    case 'tiu-35':
      return SKD_CPNS_2027_QUESTIONS.slice(30, 65);
    case 'tkp-45':
      return SKD_CPNS_2027_QUESTIONS.slice(65, 110);
    case 'latihan-100':
      return SKD_CPNS_2027_QUESTIONS.slice(0, 100);
    case 'pppk-resmi-145':
      return buildOfficialPppk145Questions(
        PPPK_2027_QUESTIONS,
        SKD_CPNS_2027_QUESTIONS,
        defaultTeknisMode,
        getPppkCompetencyForTrack('PPPK_NONGURU_TEKNIS')
      );
    case 'pppk-kompetensi-25':
      return orderPppkWithWawancaraLast(
        PPPK_2027_QUESTIONS.slice(0, 25),
        defaultTeknisMode
      );
    case 'pppk-guru-2027':
      return buildOfficialPppk145Questions(
        PPPK_2027_QUESTIONS,
        SKD_CPNS_2027_QUESTIONS,
        defaultTeknisMode,
        [
          ...CURATED_DOMAIN_POOL.filter(q => q.testTrack === 'PPPK_GURU'),
          ...getPppkCompetencyForTrack('PPPK_GURU', false)
        ],
        'GURU145'
      );
    case 'pppk-guru-paket-2':
      return buildOfficialPppk145Questions(
        PPPK_2027_QUESTIONS,
        SKD_CPNS_2027_QUESTIONS,
        defaultTeknisMode,
        [
          ...CURATED_DOMAIN_POOL.filter(q => q.testTrack === 'PPPK_GURU').reverse(),
          ...getPppkCompetencyForTrack('PPPK_GURU', true)
        ],
        'GURU2-145'
      );
    case 'pppk-nakes-2027':
      return buildOfficialPppk145Questions(
        PPPK_2027_QUESTIONS,
        SKD_CPNS_2027_QUESTIONS,
        defaultTeknisMode,
        [
          ...CURATED_DOMAIN_POOL.filter(q => q.testTrack === 'PPPK_NAKES'),
          ...getPppkCompetencyForTrack('PPPK_NAKES', false)
        ],
        'NAKES145'
      );
    case 'pppk-nakes-paket-2':
      return buildOfficialPppk145Questions(
        PPPK_2027_QUESTIONS,
        SKD_CPNS_2027_QUESTIONS,
        defaultTeknisMode,
        [
          ...CURATED_DOMAIN_POOL.filter(q => q.testTrack === 'PPPK_NAKES').reverse(),
          ...getPppkCompetencyForTrack('PPPK_NAKES', true)
        ],
        'NAKES2-145'
      );
    case 'teknis-lainnya-2027':
      return buildOfficialPppk145Questions(
        PPPK_2027_QUESTIONS,
        SKD_CPNS_2027_QUESTIONS,
        defaultTeknisMode,
        [
          ...CURATED_DOMAIN_POOL.filter(q => q.testTrack === 'PPPK_NONGURU_TEKNIS').reverse(),
          ...getPppkCompetencyForTrack('PPPK_NONGURU_TEKNIS', true)
        ],
        'TEKNIS145'
      );
    case 'pppk-ke-pns-2027':
    case 'pppk-ke-pns-15':
      return orderPppkWithWawancaraLast(
        [
          ...PPPK_2027_QUESTIONS.filter(q => q.subTrack === 'PPPK_KE_ASN'),
          ...PPPK_2027_QUESTIONS.slice(0, 25)
        ],
        defaultTeknisMode
      );
    case 'non-guru-ke-asn-2027':
    case 'non-guru-asn-15':
      return buildOfficialPppk145Questions(
        PPPK_2027_QUESTIONS,
        SKD_CPNS_2027_QUESTIONS,
        defaultTeknisMode,
        [
          ...CURATED_DOMAIN_POOL.filter(q => q.testTrack === 'PPPK_NONGURU_TEKNIS'),
          ...getPppkCompetencyForTrack('PPPK_NONGURU_TEKNIS', false)
        ],
        'NONGURU145'
      );
    case 'simulasi-110':
    default:
      return SKD_CPNS_2027_QUESTIONS;
  }
}

export function getShowcaseQuestionsForProduct(params: {
  id?: string;
  trackType?: string;
  bankTrackId?: string;
}): Question[] {
  const { id, trackType, bankTrackId } = params;
  const dedupe = (list: Question[]) => {
    const seen = new Set<string>();
    return list.filter(q => {
      if (!q?.code || seen.has(q.code)) return false;
      seen.add(q.code);
      return true;
    });
  };

  if (id === 'pkg-06' || trackType === 'kedinasan') {
    return dedupe([
      ...KEDINASAN_FR_2026_BANK,
      ...KEDINASAN_FR_2024_2025_BANK,
      ...SKD_CPNS_2027_QUESTIONS
    ]);
  }
  if (id === 'pkg-01' || trackType === 'cpns_teknis') {
    return dedupe([
      ...SKD_CPNS_PREDIKSI_2026_2027_BANK,
      ...SKD_CPNS_FR_2024_BANK,
      ...SKD_CPNS_2027_QUESTIONS
    ]);
  }
  if (id === 'pkg-02' || trackType === 'pppk_guru_bidang' || bankTrackId === 'PPPK_GURU') {
    return dedupe([
      ...PPPK_GURU_FR_2024_2026_BANK,
      ...PPPK_GURU_2027_PAKET_B.slice(0, 12),
      ...SKB_CPNS_GURU_2026_PAKET_A.slice(0, 8),
      ...PPPK_2027_QUESTIONS.filter(q => q.examTrack === 'PPPK' || q.examTrack === 'PPPK_KE_ASN')
    ]);
  }
  if (id === 'pkg-05' || trackType === 'ukom_nakes') {
    return dedupe([
      ...UKOM_NAKES_FR_2024_2026_BANK,
      ...SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026.slice(0, 12),
      ...SKB_PPPK_BIDAN_2026.slice(0, 8),
      ...SKB_PPPK_RADIOGRAFER_2026.slice(0, 6)
    ]);
  }
  if (id === 'pkg-03' || trackType === 'pppk_nakes' || bankTrackId === 'PPPK_NAKES') {
    return dedupe([
      ...PPPK_NAKES_FR_2024_2026_BANK,
      ...SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026.slice(0, 10),
      ...SKB_PPPK_BIDAN_2026.slice(0, 6),
      ...PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026.slice(0, 10),
      ...PPPK_2027_QUESTIONS.filter(q => q.examTrack === 'PPPK' || q.examTrack === 'PPPK_KE_ASN')
    ]);
  }
  if (id === 'pkg-04' || trackType === 'non_guru' || bankTrackId === 'PPPK_NONGURU_TEKNIS') {
    return dedupe([
      ...PPPK_TEKNIS_FR_2024_2026_BANK,
      ...PPPK_2027_QUESTIONS.filter(q => q.examTrack === 'NON_GURU_ASN'),
      ...PPPK_2027_QUESTIONS.filter(q => q.examTrack === 'PPPK' || q.examTrack === 'PPPK_KE_ASN')
    ]);
  }
  return ALL_2027_QUESTIONS;
}
