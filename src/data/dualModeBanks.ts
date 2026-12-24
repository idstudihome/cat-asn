import type { ExamEdition, Question, TrialTrackId } from '../types';
import { ALL_2027_QUESTIONS } from './bank2027';
import { CAT_2025_2026_2027_DEEP_BANK } from './cat2025_2026_2027Bank';
import { FR_PREDIKSI_2027_BANK } from './frPrediksi2027Bank';
import { FR_RECALL_CPNS_2025_BANK } from './frRecallCpns2025Bank';
import { FR_RECALL_EXPANSION_2027 } from './frRecallExpansion2027';
import { PPPK_KEPMEN_2027_BANK } from './pppkKepmen2027Bank';
import { PPPK_GURU_2027_PAKET_B } from './pppkGuru2027PaketBBank';
import { SKB_CPNS_GURU_2026_ALL } from './skbCpnsGuru2026Bank';
import { SKB_PPPK_BIDAN_2026 } from './skbNakesBidan2026Bank';
import { SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026 } from './skbNakesPerawat2026Bank';
import { PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026 } from './pppkNakesManSosWaw2026Bank';
import { SKB_PPPK_RADIOGRAFER_2026 } from './skbNakesRadiografer2026Bank';
import { SKD_CPNS_KEPMEN674_ALL } from './skdCpnsKepmen674Bank';
import {
  shuffleTrialQuestions,
  TRIAL_QUESTIONS_BY_TRACK
} from './trialBank2027';

export { shuffleTrialQuestions, TRIAL_QUESTIONS_BY_TRACK };

export interface TrialTrackMeta {
  id: TrialTrackId;
  label: string;
  shortLabel: string;
  subtitle: string;
  blueprintRef: string;
  subtestsLabel: string;
  passingSummary: string;
}

export const TRIAL_TRACKS: TrialTrackMeta[] = [
  {
    id: 'CPNS_UMUM',
    label: 'SKD CPNS Umum',
    shortLabel: 'SKD CPNS Umum',
    subtitle: 'TWK, TIU, dan TKP standar CAT BKN (2025 · 2026 · Prediksi 2027)',
    blueprintRef: 'KepmenPANRB No. 674 Tahun 2026 & Kisi-kisi SKD 2027',
    subtestsLabel: 'TWK · TIU · TKP',
    passingSummary: 'Ambang Batas: TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166'
  },
  {
    id: 'PPPK_GURU',
    label: 'CPNS - PPPK Guru',
    shortLabel: 'CPNS - PPPK Guru',
    subtitle: 'SJT Pedagogik, Manajerial, Sosiokultural & Wawancara',
    blueprintRef: 'KepmenPANRB No. 348/2024 & Kebijakan Kemendikdasmen 2027',
    subtestsLabel: 'SJT Guru · Manajerial · Sosiokultural · Wawancara',
    passingSummary: 'Fokus: SJT Pedagogik, Deep Learning 2027 & PPKSP'
  },
  {
    id: 'PPPK_NAKES',
    label: 'CPNS - PPPK Nakes',
    shortLabel: 'CPNS - PPPK Nakes',
    subtitle: 'Teknis Klinis, Keselamatan Pasien, ManSos & Wawancara',
    blueprintRef: 'KepmenPANRB No. 349/2024 & UU Kesehatan No. 17/2023',
    subtestsLabel: 'Teknis Klinis · Manajerial · Sosiokultural · Wawancara',
    passingSummary: 'Fokus: 6 SKP, Triase, ILP 5 Klaster & SATUSEHAT 2027'
  },
  {
    id: 'PPPK_NONGURU_TEKNIS',
    label: 'PPPK Non-Guru & Teknis',
    shortLabel: 'PPPK Teknis & Non-Guru',
    subtitle: 'Teknis Administrasi, Layanan Operasional, ManSos & Wawancara',
    blueprintRef: 'KepmenPANRB No. 347/2024 & Arsitektur SPBE / INA Digital 2027',
    subtestsLabel: 'Teknis Operasional · Manajerial · Sosiokultural · Wawancara',
    passingSummary: 'Fokus: SRIKANDI, Pelayanan Publik, PBJ & INA Digital 2027'
  }
];

/* Soal Uji Coba 4 jalur (CAT 2025 · CAT 2026 · Prediksi CAT 2027) dikelola di ./trialBank2027.ts */

/* ============================================================================
   5. BANK SOAL TAMBAHAN SIAP PAKAI ADMIN (MODE CAT 2025 & MODE CAT 2027)
   Memastikan setiap jenis tes di Dashboard Admin memiliki bank soal mendalam
   untuk kedua mode: Mode CAT 2025 (aktual/FR) & Mode CAT 2027 (kisi-kisi 2027)
   ============================================================================ */
const EXTRA_ADMIN_DUAL_MODE_BANK: Question[] = [
  // --- SKD CPNS UMUM · MODE CAT 2025 (FR AKTUAL 2025) ---
  {
    code: 'CPNS25-B01',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TIU · Rata-rata Harmonik Kecepatan (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 674 Tahun 2026 (FR TIU Soal Cerita 2025)',
    difficulty: 'Sedang',
    stem: 'Sebuah mobil dinas menempuh perjalanan dari Kota A ke Kota B sejauh 120 km dengan kecepatan rata-rata 60 km/jam, lalu kembali ke Kota A melalui rute yang sama dengan kecepatan rata-rata 40 km/jam. Berapakah kecepatan rata-rata seluruh perjalanan pergi-pulang tersebut?',
    options: [
      { id: 'A', text: '50 km/jam', score: 0, reason: '50 km/jam adalah rata-rata aritmetika (60+40)/2 yang keliru karena waktu tempuh pergi dan pulang berbeda.' },
      { id: 'B', text: '48 km/jam', score: 5, reason: 'Tepat. Total jarak = 240 km; total waktu = (120/60) + (120/40) = 2 + 3 = 5 jam → 240 / 5 = 48 km/jam.' },
      { id: 'C', text: '46 km/jam', score: 0, reason: 'Hasil pembagian 240 km / 5 jam adalah 48 km/jam, bukan 46.' },
      { id: 'D', text: '52 km/jam', score: 0, reason: 'Kecepatan rata-rata harmonik selalu lebih kecil dari rata-rata aritmetika.' },
      { id: 'E', text: '45 km/jam', score: 0, reason: 'Tidak sesuai perhitungan jarak total dibagi waktu total.' }
    ],
    explanation:
      'Waktu pergi = 120/60 = 2 jam. Waktu pulang = 120/40 = 3 jam. Kecepatan rata-rata = Total Jarak / Total Waktu = 240 km / 5 jam = 48 km/jam (atau rumus cepat 2·v1·v2 / (v1+v2) = 2×60×40 / 100 = 48).',
    tip: 'Rumus kilat FR TIU 2025 jarak pergi-pulang sama: v_rata = (2 × v1 × v2) / (v1 + v2).'
  },
  {
    code: 'CPNS25-B02',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TIU · Perbandingan Berbalik Nilai Proyek (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 674 Tahun 2026 (FR TIU Numerik 2025)',
    difficulty: 'Sedang',
    stem: 'Sebuah proyek renovasi gedung layanan direncanakan selesai dalam 20 hari oleh 12 pekerja. Jika pimpinan menghendaki proyek tersebut selesai dalam 15 hari, berapakah jumlah TAMBAHAN pekerja yang diperlukan dengan asumsi kemampuan kerja setiap orang sama?',
    options: [
      { id: 'A', text: '3 orang', score: 0, reason: '15 pekerja membutuhkan 16 hari, belum cukup untuk 15 hari.' },
      { id: 'B', text: '4 orang', score: 5, reason: 'Tepat. Total pekerja = (12 × 20) / 15 = 16 orang → tambahan pekerja = 16 − 12 = 4 orang.' },
      { id: 'C', text: '5 orang', score: 0, reason: 'Melebihi kebutuhan tambahan 4 orang.' },
      { id: 'D', text: '16 orang', score: 0, reason: '16 orang adalah total pekerja, sedangkan yang ditanyakan adalah jumlah TAMBAHAN pekerja.' },
      { id: 'E', text: '6 orang', score: 0, reason: 'Tidak sesuai hasil perbandingan berbalik nilai.' }
    ],
    explanation:
      'Masalah ini adalah perbandingan berbalik nilai: 12 × 20 = P × 15 → P = 240 / 15 = 16 pekerja. Karena sudah tersedia 12 pekerja, tambahan yang diperlukan adalah 16 − 12 = 4 orang.',
    tip: 'Jebakan klasik FR TIU 2025: perhatikan kata "TAMBAHAN pekerja" (kurangi dengan pekerja awal).'
  },
  {
    code: 'CPNS25-B03',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TIU · Silogisme Kategoris (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 674 Tahun 2026 (FR TIU Verbal Silogisme 2025)',
    difficulty: 'Sedang',
    stem: 'Premis 1: Semua Aparatur Sipil Negara wajib menjunjung tinggi asas netralitas. Premis 2: Sebagian warga Desa Maju adalah Aparatur Sipil Negara. Kesimpulan yang paling tepat dan sahih secara logika adalah ...',
    options: [
      { id: 'A', text: 'Semua warga Desa Maju wajib menjunjung tinggi asas netralitas', score: 0, reason: 'Premis partikular ("Sebagian") tidak dapat menghasilkan kesimpulan universal ("Semua").' },
      { id: 'B', text: 'Sebagian warga Desa Maju wajib menjunjung tinggi asas netralitas', score: 5, reason: 'Tepat. Jika Semua A adalah B dan Sebagian C adalah A, maka kesimpulan sahih adalah Sebagian C adalah B.' },
      { id: 'C', text: 'Sebagian Aparatur Sipil Negara tidak tinggal di Desa Maju', score: 0, reason: 'Tidak dapat disimpulkan pasti dari kedua premis tanpa asumsi luar.' },
      { id: 'D', text: 'Semua yang menjunjung tinggi asas netralitas adalah warga Desa Maju', score: 0, reason: 'Pembalikan premis universal (fallacy of converse).' },
      { id: 'E', text: 'Tidak ada warga Desa Maju yang bukan ASN', score: 0, reason: 'Bertentangan dengan premis "Sebagian warga Desa Maju".' }
    ],
    explanation:
      'Dalam aturan silogisme, jika salah satu premis bersifat partikular ("Sebagian") dan premis lainnya universal ("Semua"), maka kesimpulan yang sahih wajib bersifat partikular ("Sebagian").',
    tip: 'Hukum Silogisme FR 2025: Semua + Sebagian = Sebagian.'
  },
  {
    code: 'CPNS25-B04',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TWK · Bahasa Negara & EYD V (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 674 Tahun 2026 & EYD Edisi V (FR TWK Bahasa 2025)',
    difficulty: 'Sedang',
    stem: 'Manakah di antara kalimat dinas berikut yang penulisannya PALING BAKU sesuai kaidah Ejaan Bahasa Indonesia yang Disempurnakan (EYD Edisi V) dan kalimat efektif?',
    options: [
      { id: 'A', text: 'Para hadirin sekalian dimohon untuk berdiri di dalam ruangan.', score: 0, reason: 'Terdapat pleonasme (pemborosan kata): "Para hadirin sekalian".' },
      { id: 'B', text: 'Kepada Bapak Kepala Dinas, waktu dan tempat kami persilakan.', score: 0, reason: 'Tidak logis mempersilakan "waktu dan tempat"; seharusnya mempersilakan pejabatnya.' },
      { id: 'C', text: 'Peserta seleksi wajib menyerahkan fotokopi ijazah yang telah dilegalisasi sebelum pukul 15.00 WIB.', score: 5, reason: 'Tepat. Kata baku "fotokopi" (bukan foto copy/photocopy) dan "dilegalisasi" (bukan dilegalisir), serta struktur kalimat efektif.' },
      { id: 'D', text: 'Kami menghimbau agar seluruh pegawai segera merubah jadwal antrian loket.', score: 0, reason: 'Bentuk baku yang benar adalah "mengimbau", "mengubah", dan "antrean".' },
      { id: 'E', text: 'Sistem pelayanan publik tersebut sudah di analisa secara kwalitatif oleh tim.', score: 0, reason: 'Imbuhan "di-" pada kata kerja harus serangkai ("dianalisis") dan bentuk baku adalah "kualitatif".' }
    ],
    explanation:
      'Kata baku menurut KBBI & EYD V: fotokopi (bukan photocopy), legalisasi (bukan legalisir), mengimbau (bukan menghimbau), mengubah (bukan merubah), antrean (bukan antrian), dianalisis (serangkai, bukan di analisa), kualitatif (bukan kwalitatif).',
    tip: 'Daftar kata baku langganan FR TWK Bahasa 2025: fotokopi, legalisasi, antrean, analisis, sistem, risiko, karier, napas, apotek.'
  },
  {
    code: 'CPNS25-B05',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TIU · Susul-Menyusul Kecepatan (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 674 Tahun 2026 (FR TIU Jarak-Waktu 2025)',
    difficulty: 'HOTS',
    stem: 'Mobil A berangkat dari kantor menuju lokasi dinas pada pukul 08.00 WIB dengan kecepatan rata-rata 60 km/jam. Pada pukul 08.30 WIB, Mobil B berangkat dari kantor yang sama melalui rute sama dengan kecepatan 75 km/jam. Pada pukul berapakah Mobil B berhasil menyusul Mobil A?',
    options: [
      { id: 'A', text: '09.30 WIB', score: 0, reason: 'Pada pukul 09.30 WIB, Mobil B baru menempuh 75 km sedangkan Mobil A sudah 90 km.' },
      { id: 'B', text: '10.00 WIB', score: 0, reason: 'Pada pukul 10.00 WIB, Mobil B menempuh 112,5 km dan Mobil A 120 km.' },
      { id: 'C', text: '10.30 WIB', score: 5, reason: 'Tepat. Selisih jarak awal = 0,5 jam × 60 = 30 km; selisih kecepatan = 75 − 60 = 15 km/jam → waktu susul = 30/15 = 2 jam setelah 08.30 = 10.30 WIB.' },
      { id: 'D', text: '11.00 WIB', score: 0, reason: 'Pada pukul 11.00 WIB Mobil B sudah mendahului Mobil A sejauh 7,5 km.' },
      { id: 'E', text: '10.15 WIB', score: 0, reason: 'Tidak sesuai waktu susul 2 jam.' }
    ],
    explanation:
      'Jarak yang sudah ditempuh Mobil A saat Mobil B berangkat (selisih 0,5 jam) = 0,5 × 60 = 30 km. Waktu menyusul = Selisih Jarak / Selisih Kecepatan = 30 / (75 − 60) = 30 / 15 = 2 jam. Jadi pukul menyusul = 08.30 + 2 jam = 10.30 WIB (keduanya di km 150).',
    tip: 'Rumus Susul-Menyusul FR TIU: t_susul = (v_awal × Δt) / (v_susul − v_awal), lalu tambahkan ke jam berangkat kendaraan kedua.'
  },
  // --- SKD CPNS UMUM · MODE CAT 2027 (KISI-KISI 2027) ---
  {
    code: 'CPNS27-B01',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TIU · Perbandingan Kuantitatif Persentase & Pecahan (CAT 2027)',
    regulationRef: 'Kisi-kisi TIU Numerik Perbandingan Kuantitatif 2027',
    difficulty: 'Sedang',
    stem: 'Diketahui nilai x adalah 3/4 dari 120 dan nilai y adalah 45% dari 200. Manakah hubungan yang TEPAT antara kuantitas x dan y?',
    options: [
      { id: 'A', text: 'x > y', score: 0, reason: 'x = 90 dan y = 90, tidak lebih besar.' },
      { id: 'B', text: 'x < y', score: 0, reason: 'x dan y memiliki nilai yang sama persis.' },
      { id: 'C', text: 'x = y', score: 5, reason: 'Tepat. x = (3/4) × 120 = 90 dan y = (45/100) × 200 = 90, sehingga x = y.' },
      { id: 'D', text: 'x = 2y', score: 0, reason: '90 bukan dua kali 90.' },
      { id: 'E', text: 'Hubungan x dan y tidak dapat ditentukan', score: 0, reason: 'Kedua nilai dapat dihitung secara pasti.' }
    ],
    explanation:
      'Hitung masing-masing kuantitas: x = (3/4) × 120 = 3 × 30 = 90. Sementara y = 45% × 200 = 45 × 2 = 90. Oleh karena itu, x = y.',
    tip: 'Trik cepat TIU 2027: ubah persen kelipatan 100 langsung dengan mencoret dua nol (45% × 200 = 45 × 2 = 90).'
  },
  {
    code: 'CPNS27-B02',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TIU · Soal Cerita Alokasi Anggaran Digitalisasi (CAT 2027)',
    regulationRef: 'Kisi-kisi TIU Numerik Soal Cerita HOTS 2027',
    difficulty: 'HOTS',
    stem: 'Sebuah instansi mengalokasikan Rp240.000.000 untuk program digitalisasi arsip. Tahap I menyerap 35% dari total anggaran, dan Tahap II menyerap 1/4 dari SISA anggaran setelah Tahap I. Berapakah sisa anggaran yang tersedia untuk Tahap III?',
    options: [
      { id: 'A', text: 'Rp96.000.000', score: 0, reason: 'Rp96 juta keliru karena menghitung 1/4 dari total awal (Rp60 juta), bukan 1/4 dari sisa.' },
      { id: 'B', text: 'Rp117.000.000', score: 5, reason: 'Tepat. Tahap I = 35% × 240 jt = 84 jt; sisa = 156 jt. Tahap II = 1/4 × 156 jt = 39 jt. Sisa Tahap III = 156 − 39 = Rp117.000.000.' },
      { id: 'C', text: 'Rp120.000.000', score: 0, reason: 'Tidak sesuai hasil pengurangan bertahap.' },
      { id: 'D', text: 'Rp108.000.000', score: 0, reason: 'Salah hitung pada bagian 3/4 × Rp156 juta.' },
      { id: 'E', text: 'Rp156.000.000', score: 0, reason: 'Rp156 juta adalah sisa setelah Tahap I saja, belum dikurangi Tahap II.' }
    ],
    explanation:
      'Sisa setelah Tahap I = (100% − 35%) × Rp240 juta = 65% × Rp240 juta = Rp156 juta. Tahap II menyerap 1/4 dari sisa, sehingga sisa untuk Tahap III adalah 3/4 × Rp156 juta = 3 × Rp39 juta = Rp117.000.000.',
    tip: 'Trik cepat: langsung kalikan porsi sisanya → 0,65 × (3/4) × 240 = 0,65 × 180 = 117 juta.'
  },
  // --- CPNS - PPPK GURU · MODE CAT 2025 & 2027 TAMBAHAN ---
  {
    code: 'GURU25-B01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'SJT Guru · Pengelolaan Kelas & Disiplin Positif (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 348/2024 (FR Disiplin Positif Guru 2025)',
    difficulty: 'Sedang',
    stem: 'Dua siswa di barisan belakang kerap berbicara sendiri saat diskusi kelompok sehingga mengganggu konsentrasi teman sebangkunya. Penerapan disiplin positif (segitiga restitusi) yang paling tepat Anda lakukan adalah ...',
    options: [
      { id: 'A', text: 'Mendekati keduanya secara tenang, mengingatkan kesepakatan kelas yang telah dibuat bersama, menanyakan kendala mereka memahami tugas kelompok, dan mengarahkan peran aktif keduanya dalam diskusi', score: 5, reason: 'Bobot 5/5. Menerapkan disiplin positif berbasis kesepakatan kelas dan solusi produktif tanpa mempermalukan siswa.' },
      { id: 'B', text: 'Mengusir keduanya keluar kelas hingga jam pelajaran berakhir agar suasana hening', score: 1, reason: 'Bobot 1/5. Menghilangkan hak belajar murid dan berisiko menurunkan keamanan pengawasan.' },
      { id: 'C', text: 'Memarahi keduanya dengan suara keras di depan seluruh kelas agar jera', score: 2, reason: 'Bobot 2/5. Teguran emosional di depan umum memicu rasa malu dan resistensi.' },
      { id: 'D', text: 'Memisahkan tempat duduk keduanya saat itu juga tanpa menanyakan kendala belajarnya', score: 4, reason: 'Bobot 4/5. Menghentikan gangguan secara cepat, namun kurang menggali penyebab serta menguatkan tanggung jawab internal.' },
      { id: 'E', text: 'Mengabaikan mereka selama mayoritas kelas masih mendengarkan penjelasan guru', score: 3, reason: 'Bobot 3/5. Membiarkan gangguan kecil berisiko meluas dan mengganggu teman sekitar.' }
    ],
    explanation:
      'Pendekatan Disiplin Positif dan Segitiga Restitusi menekankan pemulihan tanggung jawab murid merujuk pada keyakinan/kesepakatan kelas, bukan hukuman yang mempermalukan.',
    tip: 'SJT Disiplin Positif Guru 2025: Ingatkan kesepakatan kelas + Gali alasan + Beri peran aktif.'
  },
  {
    code: 'GURU27-B01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    topic: 'SJT Guru · 7 Kebiasaan Anak Indonesia Hebat & Kesejahteraan Murid (CAT 2027)',
    regulationRef: 'Program Penguatan Karakter Kemendikdasmen 2025–2027',
    difficulty: 'Sedang',
    stem: 'Sekolah Anda mengimplementasikan pembiasaan karakter melalui Gerakan 7 Kebiasaan Anak Indonesia Hebat (bangun pagi, beribadah, berolahraga, makan sehat bergizi, gemar belajar, bermasyarakat, tidur cepat). Anda mendapati seorang siswa sering mengantuk di jam pertama karena terbiasa begadang bermain gim daring. Pendekatan edukatif yang paling tepat adalah ...',
    options: [
      { id: 'A', text: 'Mengajak siswa berdialog personal secara empatik mengenai pentingnya tidur cukup bagi kesehatan dan konsentrasi, menyusun jurnal refleksi kebiasaan harian yang realistis, serta menjalin komunikasi suportif dengan orang tua di rumah', score: 5,
        reason: 'Bobot 5/5. Menguatkan Dimensi Kesehatan dan Kemandirian melalui pembiasaan reflektif dan kolaborasi keluarga.' },
      { id: 'B', text: 'Menyuruh siswa mencuci muka dan langsung memberinya hukuman mencatat 5 halaman buku jika mengantuk lagi', score: 2, reason: 'Bobot 2/5. Hukuman mekanis tidak memperbaiki pola tidur anak di rumah.' },
      { id: 'C', text: 'Memanggil orang tua ke sekolah lalu menyalahkan pola asuh keluarga di depan guru lain', score: 1, reason: 'Bobot 1/5. Tidak menjaga martabat dan merusak kemitraan sekolah–orang tua.' },
      { id: 'D', text: 'Memberikan nasihat singkat di kelas agar tidak begadang tanpa tindak lanjut bersama orang tua', score: 4, reason: 'Bobot 4/5. Cukup baik, namun kebiasaan tidur cepat memerlukan sinergi orang tua di rumah.' },
      { id: 'E', text: 'Membiarkan siswa tidur di kelas asal tidak mengganggu teman lain', score: 3, reason: 'Bobot 3/5. Kurang membimbing pembiasaan karakter dan kesehatan.' }
    ],
    explanation:
      'Penguatan karakter Kemendikdasmen 2025–2027 melalui 7 Kebiasaan Anak Indonesia Hebat membutuhkan pendekatan reflektif, bukan hukuman, serta kemitraan Catur Pusat Pendidikan (sekolah, keluarga, masyarakat, media).',
    tip: 'Kisi-kisi Guru 2027: Penguatan karakter mengutamakan pembiasaan positif + refleksi murid + sinergi orang tua (Catur Pusat Pendidikan).'
  },
  // --- CPNS - PPPK NAKES · MODE CAT 2025 & 2027 TAMBAHAN ---
  {
    code: 'NAKES25-B01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'Teknis Nakes · Keamanan Obat High-Alert & LASA (CAT 2025)',
    regulationRef: 'Permenkes No. 11/2017 (SKP 3 Obat Kewaspadaan Tinggi)',
    difficulty: 'Sedang',
    stem: 'Sesuai Sasaran Keselamatan Pasien ke-3 (SKP 3) tentang keamanan obat yang perlu diwaspadai (High-Alert Medications), langkah penyimpanan dan penandaan standar untuk elektrolit konsentrat seperti Kalium Klorida (KCl 7,46%) adalah ...',
    options: [
      { id: 'A', text: 'Disimpan terpisah di ruang perawatan umum agar mudah diambil cepat saat darurat', score: 0, reason: 'Elektrolit pekat tidak boleh disimpan sembarangan di unit perawatan umum kecuali area khusus yang ditetapkan dengan pengamanan ketat.' },
      { id: 'B', text: 'Disimpan di area akses terbatas (farmasi/unit khusus yang diizinkan), diberi stiker merah "HIGH ALERT", wajib diencerkan sebelum pemberian, dan dilakukan pengecekan ganda (double check) oleh dua petugas sebelum diberikan', score: 5, reason: 'Tepat. Standar SKP 3 mewajibkan akses terbatas, label High-Alert, pengenceran wajib, dan independent double check.' },
      { id: 'C', text: 'Disimpan bersebelahan dengan NaCl 0,9% karena bentuk ampulnya serupa', score: 0, reason: 'Obat LASA/NORUM dilarang diletakkan bersebelahan dan harus memakai Tall Man Lettering.' },
      { id: 'D', text: 'Diberikan secara bolus intravena cepat tanpa pengenceran', score: 0, reason: 'Injeksi KCl pekat secara bolus IV berakibat fatal (henti jantung).' },
      { id: 'E', text: 'Tidak perlu label khusus asalkan perawat sudah berpengalaman', score: 0, reason: 'Keselamatan pasien mengandalkan sistem pengaman baku, bukan sekadar ingatan individu.' }
    ],
    explanation:
      'SKP 3 mengatur pengamanan obat High-Alert (seperti elektrolit pekat KCl, MgSO4 ≥ 40%, insulin, antikoagulan) dan obat LASA (Look Alike Sound Alike): akses terbatas, label jelas, pemisahan penyimpanan dengan Tall Man Lettering, dan verifikasi ganda (double check).',
    tip: 'FR Nakes 2025 SKP 3: Elektrolit pekat (KCl) = Akses terbatas + Stiker High Alert + Wajib diencerkan + Double Check.'
  },
  {
    code: 'NAKES27-B01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    topic: 'Teknis Nakes · Percepatan Eliminasi TB 2030 & Skrining ILP (CAT 2027)',
    regulationRef: 'Perpres No. 67/2021 (Penanggulangan TB) & Pilar Transformasi Kesehatan 2027',
    difficulty: 'HOTS',
    stem: 'Dalam strategi nasional Eliminasi Tuberkulosis (TB) 2030 pada layanan primer (ILP Klaster 4), selain penemuan kasus aktif dan pengobatan OAT tuntas, intervensi pencegahan prioritas bagi kontak serumah pasien TB paru terkonfirmasi bakteriologis yang terbukti tidak sakit TB aktif adalah ...',
    options: [
      { id: 'A', text: 'Pemberian Terapi Pencegahan Tuberkulosis (TPT) setelah dipastikan tidak ada TB aktif, disertai investigasi kontak dan edukasi etika batuk/ventilasi rumah', score: 5, reason: 'Tepat. Investigasi kontak + pemberian TPT (Terapi Pencegahan TB) merupakan standar kunci percepatan eliminasi TB Kemenkes.' },
      { id: 'B', text: 'Memberikan antibiotik spektrum luas sembarang selama 3 hari tanpa pemeriksaan skrining', score: 0, reason: 'Tidak sesuai pedoman penanggulangan TB dan memicu resistensi antimikroba.' },
      { id: 'C', text: 'Mengisolasi seluruh anggota keluarga sehat selama 6 bulan penuh tanpa terapi pencegahan', score: 0, reason: 'Tidak proporsional dan bukan protokol eliminasi TB.' },
      { id: 'D', text: 'Menunggu hingga anggota keluarga menunjukkan gejala batuk berdarah baru dilakukan pemeriksaan', score: 0, reason: 'Pendekatan pasif memperluas penularan TB di komunitas.' },
      { id: 'E', text: 'Menghentikan pengobatan OAT pasien utama setelah batuk berkurang di minggu ketiga', score: 0, reason: 'Penghentian OAT sebelum tuntas memicu TB Resistan Obat (TB-RO).' }
    ],
    explanation:
      'Strategi Eliminasi TB 2030 Kemenkes menekankan TOSS TB (Temukan, Obati Sampai Sembuh), investigasi kontak serumah/erat, dan pemberian Terapi Pencegahan Tuberkulosis (TPT) pada kelompok berisiko (balita, ODHA, dan kontak serumah tanpa TB aktif).',
    tip: 'Kisi-kisi Nakes 2027 (TB): Investigasi kontak serumah + TPT (Terapi Pencegahan TB) + Pantau kepatuhan OAT hingga tuntas.'
  },
  // --- PPPK NON-GURU & TEKNIS · MODE CAT 2025 & 2027 TAMBAHAN ---
  {
    code: 'TEKNIS25-B01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'Teknis Pengelolaan BMN · Inventarisasi & Penggunaan Aset (CAT 2025)',
    regulationRef: 'PP No. 27/2014 jo. PP No. 28/2020 tentang Pengelolaan BMN/D',
    difficulty: 'Sedang',
    stem: 'Sesuai PP No. 28 Tahun 2020 tentang Pengelolaan Barang Milik Negara/Daerah (BMN/BMD), kegiatan pendataan, pencatatan, dan pelaporan hasil pendataan BMN secara berkala untuk menjamin tertib fisik, tertib administrasi, dan tertib hukum disebut ...',
    options: [
      { id: 'A', text: 'Inventarisasi BMN', score: 5, reason: 'Tepat. Inventarisasi meliputi pendataan, pencatatan, dan pelaporan hasil pendataan BMN secara berkala (sensus BMN minimal 5 tahun sekali).' },
      { id: 'B', text: 'Penghapusan BMN', score: 0, reason: 'Penghapusan adalah tindakan menghapus BMN dari daftar barang setelah ada keputusan penetapan.' },
      { id: 'C', text: 'Pemindahtanganan BMN', score: 0, reason: 'Pemindahtanganan adalah pengalihan kepemilikan BMN (penjualan, tukar-menukar, hibah, penyertaan modal).' },
      { id: 'D', text: 'Pemanfaatan BMN', score: 0, reason: 'Pemanfaatan adalah pendayagunaan BMN yang tidak digunakan untuk tugas fungsi (sewa, pinjam pakai, KSP).' },
      { id: 'E', text: 'Pemusnahan BMN', score: 0, reason: 'Pemusnahan dilakukan terhadap barang yang tidak dapat digunakan/dimanfaatkan/dipindahtangankan.' }
    ],
    explanation:
      'Dalam siklus pengelolaan BMN (PP 27/2014 jo. PP 28/2020), Penatausahaan terdiri dari pembukuan, inventarisasi, dan pelaporan. Inventarisasi bertujuan mewujudkan 3 tertib BMN: tertib fisik, tertib administrasi, dan tertib hukum.',
    tip: 'Hafalan FR Teknis BMN 2025: Penatausahaan = Pembukuan + Inventarisasi + Pelaporan (3 Tertib: Fisik, Administrasi, Hukum).'
  },
  {
    code: 'TEKNIS27-B01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    topic: 'Teknis Operasional · Pengelolaan Pengaduan Terintegrasi SP4N-LAPOR! & SLA (CAT 2027)',
    regulationRef: 'Perpres No. 76/2013 & PermenPANRB No. 62/2018 (SP4N-LAPOR!)',
    difficulty: 'HOTS',
    stem: 'Unit layanan Anda menerima pengaduan warga melalui kanal nasional SP4N-LAPOR! mengenai keterlambatan penerbitan surat rekomendasi yang telah melewati batas waktu standar layanan (SLA). Sebagai petugas admin penghubung pengaduan, tindakan yang paling tepat adalah ...',
    options: [
      { id: 'A', text: 'Segera memverifikasi berkas pengaduan, berkoordinasi dengan unit teknis untuk mempercepat penyelesaian dokumen, memberikan tanggapan resmi berbasis status penyelesaian pada sistem SP4N-LAPOR! sesuai tenggat waktu, serta mencatat akar keterlambatan sebagai bahan evaluasi SLA', score: 5, reason: 'Bobot 5/5. Responsif, akuntabel pada sistem pengaduan nasional, dan mendorong perbaikan berkelanjutan.' },
      { id: 'B', text: 'Menutup tiket pengaduan dengan status selesai secara sepihak agar nilai indeks kepuasan unit tetap tinggi', score: 1, reason: 'Bobot 1/5. Manipulasi status pengaduan merusak akuntabilitas pelayanan publik.' },
      { id: 'C', text: 'Menghubungi pelapor lewat telepon pribadi dan memintanya mencabut laporan dari SP4N-LAPOR!', score: 2, reason: 'Bobot 2/5. Bertentangan dengan prinsip keterbukaan dan perlindungan pelapor.' },
      { id: 'D', text: 'Membalas laporan dengan kalimat permohonan maaf normatif tanpa menindaklanjuti dokumen yang tertunda', score: 3, reason: 'Bobot 3/5. Hanya formalitas tanpa penyelesaian substansi.' },
      { id: 'E', text: 'Meneruskan laporan ke bagian teknis lalu membiarkan bagian tersebut menyelesaikan tanpa pemantauan tenggat respon', score: 4, reason: 'Bobot 4/5. Meneruskan ke unit teknis tepat, namun admin penghubung tetap wajib memantau progres hingga tuntas.' }
    ],
    explanation:
      'Dalam tata kelola pelayanan publik modern 2027 berbasis SP4N-LAPOR!, petugas wajib melakukan verifikasi, koordinasi penyelesaian substansial, memberi respon terukur dalam sistem sesuai tenggat, dan menjadikan aduan sebagai masukan perbaikan standar layanan.',
    tip: 'Pola Teknis SP4N-LAPOR! 2027: Verifikasi cepat + Selesaikan substansi + Respon resmi di kanal + Evaluasi SLA.'
  }
];

/* ============================================================================
   6. KLASIFIKASI & PENGELOLAAN BANK SOAL ADMIN (4 JENIS TES × 2 MODE: 2025 & 2027)
   ============================================================================ */
export function classifyQuestionTrack(q: Question): TrialTrackId {
  if (q.testTrack) return q.testTrack;
  const hay = `${q.code} ${q.topic} ${q.stem} ${q.regulationRef || ''}`.toLowerCase();
  if (
    q.examTrack === 'CPNS' &&
    !hay.includes('guru') &&
    !hay.includes('pedagogik') &&
    !hay.includes('nakes') &&
    !hay.includes('pasien')
  ) {
    return 'CPNS_UMUM';
  }
  if (
    q.examTrack === 'NON_GURU_ASN' ||
    q.subTrack === 'NON_GURU_ASN' ||
    hay.includes('non-guru') ||
    hay.includes('non guru')
  ) {
    return 'PPPK_NONGURU_TEKNIS';
  }
  if (
    hay.includes('guru') ||
    hay.includes('pedagogik') ||
    hay.includes('peserta didik') ||
    hay.includes('kurikulum') ||
    hay.includes('pembelajaran') ||
    hay.includes('murid') ||
    hay.includes('ppksp') ||
    hay.includes('sekolah')
  ) {
    return 'PPPK_GURU';
  }
  if (
    hay.includes('nakes') ||
    hay.includes('kesehatan') ||
    hay.includes('pasien') ||
    hay.includes('puskesmas') ||
    hay.includes('klinis') ||
    hay.includes('medis') ||
    hay.includes('triase') ||
    hay.includes('imunisasi') ||
    hay.includes('stunting') ||
    hay.includes('satusehat')
  ) {
    return 'PPPK_NAKES';
  }
  if (q.examTrack === 'PPPK' || q.examTrack === 'PPPK_KE_ASN') {
    return 'PPPK_NONGURU_TEKNIS';
  }
  return 'CPNS_UMUM';
}

export function classifyQuestionEdition(q: Question): ExamEdition {
  if (q.examEdition) return q.examEdition;
  const hay = `${q.code} ${q.topic} ${q.regulationRef || ''} ${q.stem}`.toLowerCase();
  if (
    q.code.includes('26-') ||
    q.code.startsWith('CAT26-') ||
    hay.includes('cat 2026') ||
    hay.includes('fr 2026')
  ) {
    return '2026';
  }
  if (
    q.code.includes('25-') ||
    q.code.startsWith('DEMO-') ||
    hay.includes('cat 2025') ||
    hay.includes('2025')
  ) {
    return '2025';
  }
  // Distribusi realistis untuk bank SKD 110 butir existing:
  // Nomor 1..55 pada SKD dasar (KepmenPANRB 674/2026) merupakan arsip standar CAT 2025,
  // sedangkan soal berbasis regulasi baru (UU ASN 20/2023, UU PDP, SPBE/INA Digital, 2027, serta PPPK 2027)
  // masuk ke Mode CAT 2027.
  if (
    hay.includes('2027') ||
    hay.includes('20/2023') ||
    hay.includes('17/2023') ||
    hay.includes('27/2022') ||
    hay.includes('deep learning') ||
    hay.includes('pembelajaran mendalam') ||
    hay.includes('ina digital') ||
    hay.includes('satusehat') ||
    hay.includes('ilp') ||
    hay.includes('spbe') ||
    hay.includes('ai ') ||
    hay.includes('siber')
  ) {
    return '2027';
  }
  // Kode SKD001..SKD060 adalah soal referensi standar CAT 2025, SKD061..SKD110 adalah paket CAT 2027
  const skdMatch = q.code.match(/^(?:TWK|TIU|TKP|SKD)0*(\d+)$/i);
  if (skdMatch) {
    const num = Number(skdMatch[1]);
    if (num > 0 && num <= 20) return '2025';
    return '2027';
  }
  return '2027';
}

export function enrichQuestionMetadata(q: Question): Question {
  return {
    ...q,
    testTrack: classifyQuestionTrack(q),
    examEdition: classifyQuestionEdition(q),
    questionPool: q.questionPool || 'both'
  };
}

/**
 * Bank Soal Lengkap & Terkurasi Khusus Dashboard Admin:
 * Menggabungkan seluruh soal FR/Recall/Prediksi 2025–2027, 150 soal dasar,
 * 40 soal Uji Coba 4-jalur, dan soal tambahan Dual-Mode (deduplikasi ketat berdasarkan `code`).
 */
export const ADMIN_DUAL_MODE_QUESTIONS: Question[] = (() => {
  const byCode = new Map<string, Question>();
  const add = (list: Question[]) => {
    list.forEach(item => {
      const enriched = enrichQuestionMetadata(item);
      if (!byCode.has(enriched.code)) {
        byCode.set(enriched.code, enriched);
      }
    });
  };

  // Prioritaskan bank Recall/FR 2024–2026 & Prediksi 2027 terbaru, lalu bank Kepmen 674/2026 & PPPK 2027, Uji Coba, Riset, & 150 Bank Utama
  add(FR_RECALL_EXPANSION_2027);
  add(FR_RECALL_CPNS_2025_BANK);
  add(FR_PREDIKSI_2027_BANK);
  add(SKD_CPNS_KEPMEN674_ALL);
  add(SKB_CPNS_GURU_2026_ALL);
  add(SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026);
  add(SKB_PPPK_BIDAN_2026);
  add(SKB_PPPK_RADIOGRAFER_2026);
  add(PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026);
  add(PPPK_GURU_2027_PAKET_B);
  add(PPPK_KEPMEN_2027_BANK);
  add(TRIAL_QUESTIONS_BY_TRACK.CPNS_UMUM);
  add(TRIAL_QUESTIONS_BY_TRACK.PPPK_GURU);
  add(TRIAL_QUESTIONS_BY_TRACK.PPPK_NAKES);
  add(TRIAL_QUESTIONS_BY_TRACK.PPPK_NONGURU_TEKNIS);
  add(CAT_2025_2026_2027_DEEP_BANK);
  add(EXTRA_ADMIN_DUAL_MODE_BANK);
  add(ALL_2027_QUESTIONS);

  return Array.from(byCode.values());
})();

export function getQuestionsByTrackAndEdition(
  list: Question[],
  track: TrialTrackId | 'ALL',
  edition: ExamEdition | 'ALL'
): Question[] {
  return list.filter(q => {
    const t = classifyQuestionTrack(q);
    const e = classifyQuestionEdition(q);
    if (track !== 'ALL' && t !== track) return false;
    if (edition !== 'ALL' && e !== edition) return false;
    return true;
  });
}

export function getTrackLabel(track: TrialTrackId): string {
  return TRIAL_TRACKS.find(t => t.id === track)?.label || 'SKD CPNS Umum';
}
