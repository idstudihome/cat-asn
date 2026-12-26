import type { Package, Question, SalesPackage2027, TrialTrackId } from '../types';
import {
  ADMIN_DUAL_MODE_QUESTIONS,
  classifyQuestionTrack,
  getTrackLabel
} from './dualModeBanks';
import { PACKAGES_2027 } from './bank2027';
import { CAT_2025_2026_2027_DEEP_BANK } from './cat2025_2026_2027Bank';
import { FR_PREDIKSI_2027_BANK } from './frPrediksi2027Bank';
import {
  FR_RECALL_CPNS_2025_BANK,
  matchesLatihanSourceFilter
} from './frRecallCpns2025Bank';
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
  getCustomAdminQuestions,
  getDeletedAdminQuestionCodes,
  getSalesPackages
} from '../engine/localCatStorage';
import { shuffleQuestionOptionsFairly } from '../engine/questionQuality';
import { resolvePackageIdWithLegacy } from '../engine/packageCatalog';
import {
  questionMatchesDomain,
  resolvePackageDomainId,
  toDbTrackId,
  type QuestionDomainId
} from '../engine/bankDomains';

/**
 * Mapping resmi antara SalesPackage2027 yang diorder user dengan TrialTrackId bank soal.
 */
export function mapSalesPackageToTrack(
  packageId?: string | null,
  salesPkg?: SalesPackage2027
): TrialTrackId {
  if (salesPkg?.bankTrackId) {
    return salesPkg.bankTrackId;
  }
  if (packageId) {
    try {
      const resolvedId = resolvePackageIdWithLegacy(packageId);
      const saved = getSalesPackages().find(
        p => p.id === packageId || p.id === resolvedId
      );
      if (saved?.bankTrackId) return saved.bankTrackId;
    } catch {
      // Fallback safely in non-storage environments
    }
  }
  switch (packageId) {
    case 'pkg-02':
    case 'paket-pppk-guru-bidang':
      return 'PPPK_GURU';
    case 'pkg-03':
    case 'pkg-05':
    case 'paket-pppk-nakes':
      return 'PPPK_NAKES';
    case 'pkg-04':
    case 'paket-non-guru':
      return 'PPPK_NONGURU_TEKNIS';
    case 'pkg-01':
    case 'pkg-06':
    case 'paket-cpns-teknis':
      return 'CPNS_UMUM';
    default:
      return 'CPNS_UMUM';
  }
}

/**
 * Bank Soal FR (Field Report) Akurat CAT BKN 2024 & 2025
 * Disusun langsung dari pola soal aktual yang paling sering keluar,
 * lengkap dengan cara tercepat tanpa basa-basi teori.
 */
export const FR_2024_2025_PRACTICE_BANK: Question[] = [
  // ==================== 1. CPNS UMUM (FR 2024 & 2025) ====================
  {
    code: 'FR24-CPNS-01',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'FR 2024/2025 · Perbandingan Berbalik Nilai (Proyek Terhenti)',
    regulationRef: 'FR TIU Numerik CAT BKN 2024–2025',
    difficulty: 'Sedang',
    stem: 'Suatu proyek direncanakan selesai dalam 30 hari oleh 15 pekerja. Setelah bekerja 6 hari, proyek terhenti selama 4 hari karena cuaca ekstrem. Agar proyek selesai tepat waktu, berapa tambahan pekerja yang dibutuhkan?',
    options: [
      { id: 'A', text: '2 orang', score: 0, reason: 'Salah hitung sisa hari kerja efektif.' },
      { id: 'B', text: '3 orang', score: 5, reason: 'Tepat: Tambahan = (Pekerja × Hari Berhenti) / Sisa Hari Efektif = (15 × 4) / (30 - 6 - 4) = 60 / 20 = 3 orang.' },
      { id: 'C', text: '4 orang', score: 0, reason: 'Membagi 60 dengan 15 bukan 20.' },
      { id: 'D', text: '5 orang', score: 0, reason: 'Lupa mengurangi 6 hari yang sudah dikerjakan.' },
      { id: 'E', text: '18 orang', score: 0, reason: '18 adalah total pekerja baru, bukan tambahan pekerja.' }
    ],
    explanation:
      'Gunakan rumus kilat proyek berhenti: Tambahan Pekerja = (Pekerja Awal × Lama Berhenti) ÷ Sisa Hari Efektif. Sisa hari efektif = 30 − 6 − 4 = 20 hari. Maka tambahan = (15 × 4) ÷ 20 = 60 ÷ 20 = 3 orang. Jangan terkecoh pengecoh (18 orang adalah total pekerja, bukan tambahan).',
    tip: 'Trik 5 detik: Tambahan = (Pekerja × Libur) ÷ Sisa Hari. Fokus baca kata "tambahan" vs "total" di akhir kalimat.'
  },
  {
    code: 'FR24-CPNS-02',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'FR 2024/2025 · Silogisme Kuantor & Negasi',
    regulationRef: 'FR TIU Verbal Silogisme CAT BKN 2024–2025',
    difficulty: 'Sedang',
    stem: 'Semua ASN yang lulus seleksi wajib mengikuti pelatihan dasar. Sebagian peserta yang hadir di aula hari ini tidak wajib mengikuti pelatihan dasar. Simpulan yang paling tepat adalah ...',
    options: [
      { id: 'A', text: 'Semua peserta yang hadir di aula hari ini bukan ASN yang lulus seleksi.', score: 0, reason: 'Premis kedua pakai kata "Sebagian", tidak boleh disimpulkan "Semua".' },
      { id: 'B', text: 'Sebagian peserta yang hadir di aula hari ini memang ASN yang lulus seleksi.', score: 0, reason: 'Tidak bisa dipastikan dari kedua premis tanpa data tambahan.' },
      { id: 'C', text: 'Sebagian ASN yang lulus seleksi juga tidak hadir di aula hari ini.', score: 0, reason: 'Tidak ada premis yang meniadakan kehadiran ASN di aula.' },
      { id: 'D', text: 'Sebagian peserta yang hadir di aula hari ini bukan ASN lulus seleksi.', score: 5, reason: 'Tepat: Modus Tollens + kuantor "Sebagian" menghasilkan simpulan "Sebagian ... bukan ...".' },
      { id: 'E', text: 'Semua peserta yang wajib ikut pelatihan dasar pasti hadir di aula ini.', score: 0, reason: 'Membalik implikasi secara tidak sah.' }
    ],
    explanation:
      'Cara Cepat: Ada kata "sebagian" di premis? Coret semua opsi "semua" (A dan E), lalu cari pasangan "sebagian. bukan". Penjelasan Sederhana: Lulus seleksi = wajib Latsar. Jika sebagian tamu aula tidak wajib Latsar, otomatis mereka bukan ASN lulus seleksi. Pengecoh utama salah karena soal tidak pernah membahas siapa yang absen.',
    tip: 'Trik 5 detik: Premis memuat "Sebagian" → langsung eliminasi semua opsi "Semua".'
  },
  {
    code: 'FR24-CPNS-03',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'FR 2024/2025 · Integritas & Pelaporan Gratifikasi KPK',
    regulationRef: 'UU No. 20/2001 Pasal 12B & FR TWK Integritas 2024–2025',
    difficulty: 'Standar',
    stem: 'Seorang pejabat pengadaan menerima bingkisan bernilai jutaan rupiah dari rekanan yang dikirim diam-diam ke rumahnya saat hari raya. Agar tidak terjerat pidana suap/gratifikasi, batas maksimal pelaporan ke KPK sejak tanggal diterima adalah ...',
    options: [
      { id: 'A', text: '7 hari kalender', score: 0, reason: 'Bukan batas resmi pelaporan ke KPK.' },
      { id: 'B', text: '14 hari kerja', score: 0, reason: '14 hari kerja adalah batas umum internal beberapa instansi, bukan batas UU KPK.' },
      { id: 'C', text: '30 hari kerja', score: 5, reason: 'Tepat: Pasal 12C UU Tipikor menetapkan batas maksimal 30 hari kerja sejak gratifikasi diterima.' },
      { id: 'D', text: '30 hari kalender', score: 0, reason: 'Jebakan klasik FR: undang-undang menyebut hari KERJA, bukan hari kalender.' },
      { id: 'E', text: '60 hari kerja', score: 0, reason: 'Terlalu lama dan melampaui ketentuan UU.' }
    ],
    explanation:
      'Jawaban tepat: 30 hari kerja. Berdasarkan Pasal 12C UU No. 20 Tahun 2001, ancaman pidana gratifikasi gugur jika penerima melapor ke KPK paling lambat 30 hari kerja sejak diterima. Perhatikan jebakan klasik pada pengecoh ("30 hari kalender").',
    tip: 'Hafalan kilat FR TWK: Lapor Gratifikasi = 30 HARI KERJA (bukan kalender). KPK menetapkan status kepemilikan paling lama 30 hari kerja juga.'
  },
  {
    code: 'FR24-CPNS-04',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'FR 2024/2025 · Deret Bilangan Dua Larik',
    regulationRef: 'FR TIU Deret CAT BKN 2024–2025',
    difficulty: 'Sedang',
    stem: 'Tentukan dua angka selanjutnya dari deret: 4, 9, 7, 13, 10, 17, 13, ..., ...',
    options: [
      { id: 'A', text: '20, 16', score: 0, reason: 'Larik genap bertambah +4 (17 + 4 = 21, bukan 20).' },
      { id: 'B', text: '21, 16', score: 5, reason: 'Tepat: Larik ganjil (4, 7, 10, 13 → +3 = 16) dan larik genap (9, 13, 17 → +4 = 21).' },
      { id: 'C', text: '21, 17', score: 0, reason: 'Larik ganjil bertambah +3 (13 + 3 = 16, bukan 17).' },
      { id: 'D', text: '19, 16', score: 0, reason: 'Pola larik genap salah.' },
      { id: 'E', text: '22, 15', score: 0, reason: 'Tidak mengikuti beda tetap +4 dan +3.' }
    ],
    explanation:
      'Deret naik-turun hampir pasti pola lompat 1 angka (dua larik). Larik 1 (posisi ganjil): 4, 7, 10, 13 → selalu +3, jadi angka berikutnya 16. Larik 2 (posisi genap): 9, 13, 17 → selalu +4, jadi angka sebelumnya 21. Urutannya: 21, 16.',
    tip: 'Trik 5 detik: Lihat angka naik-turun (9 turun ke 7, 13 turun ke 10)? Langsung loncat 1 angka! Cek larik genap dulu (17 + 4 = 21) untuk mengeliminasi opsi selain B dan C.'
  },
  {
    code: 'FR24-CPNS-05',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'FR 2024/2025 · TKP Profesionalisme & Pelayanan Publik',
    regulationRef: 'FR TKP CAT BKN 2024–2025',
    difficulty: 'Sedang',
    stem: 'Loket pelayanan sudah tutup 5 menit lalu saat seorang lansia dari desa terpencil datang mengurus surat rujukan mendesak yang seluruh berkasnya ternyata sudah lengkap. Sikap Anda yang paling tepat adalah ...',
    options: [
      { id: 'A', text: 'Menolak halus dan meminta beliau kembali besok pagi sesuai jam kerja loket.', score: 2, reason: 'Kaku secara prosedural tanpa empati layanan.' },
      { id: 'B', text: 'Meminta petugas keamanan menjelaskan kepada beliau bahwa jam loket sudah selesai.', score: 1, reason: 'Skor 1: Melempar tanggung jawab pelayanan.' },
      { id: 'C', text: 'Menerima berkasnya untuk diletakkan di meja dan diproses besok pagi saja.', score: 4, reason: 'Skor 4: Solutif, namun belum menyelesaikan kebutuhan mendesak hari itu.' },
      { id: 'D', text: 'Melayani beliau dengan syarat mau menunggu sampai laporan harian selesai dibereskan.', score: 3, reason: 'Skor 3: Bersedia membantu tapi kurang memprioritaskan kelompok rentan.' },
      { id: 'E', text: 'Tetap melayani berkas beliau sampai selesai ramah karena kondisi mendesak.', score: 5, reason: 'Skor 5: Berorientasi pelayanan publik prima, empatik, dan solutif tanpa melanggar aturan.' }
    ],
    explanation:
      'Cara Cepat: Kelompok rentan (lansia/disabilitas) + berkas lengkap + mendesak → selesaikan hari ini juga. Penjelasan Sederhana: Ibarat apotek baru tutup gerbang tetapi ada orang butuh obat darurat dan resep lengkap, kita tetap layani dengan ramah. Pengecoh utama kalah tipis karena menunda sampai besok padahal urusannya mendesak.',
    tip: 'Pola skor 5 TKP Layanan: Kelompok rentan + berkas lengkap → layani tuntas sekarang, jangan lempar ke petugas lain.'
  },

  // ==================== 2. PPPK GURU (FR 2024 & 2025) ====================
  {
    code: 'FR24-GURU-01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'FR 2024/2025 · SJT Guru · Penanganan Siswa Lambat Paham',
    regulationRef: 'FR SJT PPPK Guru 2024–2025 · Permendikbudristek Asesmen',
    difficulty: 'Sedang',
    stem: 'Setelah asesmen formatif matematika, 4 dari 32 siswa masih belum menguasai konsep dasar pecahan, sedangkan 28 siswa lain siap lanjut ke materi baru. Tindakan pedagogik terbaik Anda adalah ...',
    options: [
      { id: 'A', text: 'Mengulang materi pecahan bagi seluruh kelas hingga keempat siswa tersebut benar-benar paham.', score: 2, reason: 'Menghambat perkembangan 28 siswa yang sudah siap lanjut.' },
      { id: 'B', text: 'Menurunkan standar nilai ketuntasan kelas lalu meminta keempat siswa belajar mandiri di rumah.', score: 1, reason: 'Menurunkan mutu capaian dan mengabaikan kebutuhan siswa yang tertinggal.' },
      { id: 'C', text: 'Memberi latihan pengayaan mandiri ke 28 siswa sambil membimbing empat siswa.', score: 5, reason: 'Skor 5: Pembelajaran berdiferensiasi yang adil bagi kedua kelompok siswa.' },
      { id: 'D', text: 'Melanjutkan materi baru bersama mayoritas siswa sambil memberi lembar tugas remedial tambahan.', score: 4, reason: 'Skor 4: Cukup adil, tetapi kurang pendampingan langsung bagi empat siswa.' },
      { id: 'E', text: 'Menghubungi orang tua keempat siswa agar mencarikan les privat tambahan di luar sekolah.', score: 3, reason: 'Mengalihkan tanggung jawab pembelajaran ke luar jam sekolah.' }
    ],
    explanation:
      'Cara Cepat: Kelas terbelah 2 kelompok → cari opsi diferensiasi + bimbingan langsung guru. Penjelasan Sederhana: Ibarat naik sepeda, yang sudah lancar diberi tantangan baru, yang belum lancar dipegangi guru sebentar supaya ikut maju. Pengecoh utama kalah karena hanya memberi tugas kertas tanpa pendampingan langsung.',
    tip: 'SJT Guru: Pilih diferensiasi + bimbingan langsung (scaffolding), hindari lempar les luar atau turunkan standar.'
  },
  {
    code: 'FR24-GURU-02',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'FR 2024/2025 · SJT Guru · Penanganan Dugaan Perundungan (TPPK)',
    regulationRef: 'Permendikbudristek No. 46/2023 (PPKSP) · FR PPPK Guru 2024–2025',
    difficulty: 'HOTS',
    stem: 'Anda melihat seorang siswa kelas VII terus-menerus diejek fisiknya oleh teman sekelompoknya hingga tampak murung dan enggan masuk kelas. Langkah prioritas Anda sebagai guru adalah ...',
    options: [
      { id: 'A', text: 'Mendampingi korban, menghentikan pelaku secara privat, serta melibatkan BK dan TPPK.', score: 5, reason: 'Skor 5: Melindungi korban, disiplin positif privat, dan eskalasi tepat ke BK/TPPK.' },
      { id: 'B', text: 'Memarahi pelaku di depan seluruh kelas supaya menimbulkan efek jera kepada siswa lain.', score: 2, reason: 'Skor 2: Mempermalukan di depan umum bukan pendekatan disiplin positif.' },
      { id: 'C', text: 'Menasihati korban supaya lebih kuat mental dan tidak mudah tersinggung saat diejek.', score: 1, reason: 'Skor 1: Menyalahkan korban (victim blaming) tanpa menghentikan perundungan.' },
      { id: 'D', text: 'Menegur pelaku secara langsung di kelas namun menunda pencatatan kasus sampai muncul laporan.', score: 3, reason: 'Skor 3: Mulai bertindak tetapi belum melindungi korban dan melibatkan TPPK.' },
      { id: 'E', text: 'Memanggil orang tua kedua pihak setelah meminta klarifikasi tertulis dari ketua kelas.', score: 4, reason: 'Skor 4: Terstruktur melibatkan pihak sekolah, tetapi belum mengamankan korban dan koordinasi BK/TPPK.' }
    ],
    explanation:
      'Cara Cepat: Rumus 3 langkah anti-bullying = Lindungi korban + Bina pelaku privat + Libatkan BK/TPPK. Penjelasan Sederhana: Kalau ada teman diejek, tenangkan dulu yang sedih, ajak bicara pelaku secara baik-baik tanpa teriak di depan kelas, lalu sampaikan ke guru BK agar tuntas. Pengecoh utama kalah karena melewati pendampingan awal korban dan TPPK.',
    tip: 'Kasus perundungan SJT Guru: Cari unsur lindungi korban + disiplin positif privat + koordinasi BK/TPPK.'
  },
  {
    code: 'FR24-GURU-03',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'FR 2024/2025 · Manajerial & Kolaborasi Komunitas Belajar Guru',
    regulationRef: 'FR Manajerial PPPK Guru 2024–2025',
    difficulty: 'Sedang',
    stem: 'Rekan guru senior di sekolah Anda enggan memakai aplikasi rapor digital karena merasa kesulitan dan terbiasa menulis manual, padahal tenggat pengisian tinggal 3 hari. Sikap terbaik Anda adalah ...',
    options: [
      { id: 'A', text: 'Mengambil alih seluruh input nilai beliau agar rapor sekolah selesai tepat waktu.', score: 3, reason: 'Membantu cepat tapi tidak memberdayakan rekan kerja.' },
      { id: 'B', text: 'Melaporkan kepada kepala sekolah bahwa beliau menolak perubahan dan menghambat kerja.', score: 2, reason: 'Menimbulkan konflik sebelum ada upaya pendampingan.' },
      { id: 'C', text: 'Mengirimkan tautan video tutorial panjang ke grup sekolah agar beliau belajar mandiri.', score: 4, reason: 'Baik, tetapi kurang efektif untuk rekan yang gagap teknologi dengan tenggat ketat.' },
      { id: 'D', text: 'Mendampingi beliau praktik bertahap agar mandiri mengisi rapor sebelum tenggat.', score: 5, reason: 'Skor 5: Menggabungkan empati, hormat pada senior, kerja sama, dan pemberdayaan kompetensi.' },
      { id: 'E', text: 'Fokus menyelesaikan rapor kelas sendiri karena setiap guru punya tugas masing-masing.', score: 1, reason: 'Individualistis dan abai pada target tim sekolah.' }
    ],
    explanation:
      'Cara Cepat: Rekan kesulitan teknologi → pilih "dampingi sampai bisa mandiri". Penjelasan Sederhana: Daripada mengerjakan semua tugasnya (A) atau membiarkannya (E), jauh lebih berguna menemani langkah demi langkah sampai beliau lancar sendiri. Pengecoh utama kalah karena hanya mengirim tautan video saat tenggat tinggal 3 hari.',
    tip: 'Aturan emas Manajerial: "Dampingi sampai mandiri" selalu mengalahkan "ambil alih pekerjaannya".'
  },

  // ==================== 3. PPPK NAKES (FR 2024 & 2025) ====================
  {
    code: 'FR24-NAKES-01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'FR 2024/2025 · Triase Gawat Darurat (START / Prioritas Merah)',
    regulationRef: 'FR Kompetensi Teknis Nakes 2024–2025 · Kemenkes RI',
    difficulty: 'HOTS',
    stem: 'Pada insiden kecelakaan massal di IGD, datang 4 korban bersamaan. Korban mana yang WAJIB diberi label MERAH (Immediate / Prioritas 1) menurut algoritma triase START?',
    options: [
      { id: 'A', text: 'Korban sadar penuh, bisa berjalan, luka lecet di lengan.', score: 0, reason: 'Kategori HIJAU (Minor / Walking wounded).' },
      { id: 'B', text: 'Korban tidak bernapas meskipun jalan napas sudah dibuka (head tilt-chin lift).', score: 0, reason: 'Kategori HITAM (Expectant / meninggal) pada bencana massal START.' },
      { id: 'C', text: 'Korban frekuensi napas 34 kali/menit, CRT > 2 detik, dan kesadaran menurun.', score: 5, reason: 'Tepat: RR > 30x/menit atau CRT > 2 detik atau tidak mampu mengikuti perintah sederhana = MERAH (Prioritas 1).' },
      { id: 'D', text: 'Korban fraktur tertutup tungkai bawah, napas 20x/menit, nadi radialis teraba kuat, mampu mengikuti perintah.', score: 0, reason: 'Kategori KUNING (Delayed).' },
      { id: 'E', text: 'Korban cemas berlebih namun tanda vital stabil dan bisa berjalan sendiri.', score: 0, reason: 'Kategori HIJAU.' }
    ],
    explanation:
      'Jawaban tepat adalah C. Patokan cepat algoritma START untuk label MERAH cukup ingat angka "30-2-Bisa": Napas > 30x/menit, atau perfusi CRT > 2 detik (nadi radialis tak teraba), atau tidak bisa ikuti perintah sederhana. Salah satu saja terpenuhi → langsung MERAH.',
    tip: 'Hafalan 3 detik Triase START (RPM 30-2-Can Do): RR > 30, Perfusi CRT > 2 detik, Mental tidak bisa ikuti perintah → MERAH!'
  },
  {
    code: 'FR24-NAKES-02',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'FR 2024/2025 · 6 Sasaran Keselamatan Pasien (Identifikasi Pasien)',
    regulationRef: 'Permenkes No. 11/2017 & FR Nakes CAT BKN 2024–2025',
    difficulty: 'Standar',
    stem: 'Sebelum memberikan obat injeksi kepada pasien rawat inap, perawat wajib melakukan identifikasi pasien secara akurat. Kombinasi minimal dua penanda identitas yang SAH sesuai Sasaran Keselamatan Pasien (SKP 1) adalah ...',
    options: [
      { id: 'A', text: 'Nama lengkap pasien serta nomor kamar atau tempat tidur ruang rawat inap.', score: 0, reason: 'Nomor kamar/bed DILARANG dipakai sebagai penanda identitas karena pasien bisa pindah bed.' },
      { id: 'B', text: 'Nama lengkap pasien serta tanggal lahir atau nomor rekam medis resmi.', score: 5, reason: 'Tepat: Minimal 2 dari 3 identitas sah — Nama lengkap, Tanggal lahir, atau Nomor Rekam Medis/NIK.' },
      { id: 'C', text: 'Nomor tempat tidur pasien beserta jenis diagnosis penyakit utamanya saat masuk.', score: 0, reason: 'Keduanya bukan identitas unik pasien.' },
      { id: 'D', text: 'Nama panggilan sehari-hari pasien beserta nama dokter penanggung jawab perawatan.', score: 0, reason: 'Tidak memenuhi standar SKP 1.' },
      { id: 'E', text: 'Mencocokkan wajah pasien yang sudah dikenal akrab sejak giliran jaga pagi.', score: 0, reason: 'Sangat berisiko kesalahan obat (medication error).' }
    ],
    explanation:
      'Cara Cepat: Lihat frasa "nomor kamar" atau "tempat tidur"? Coret seketika! Penjelasan Sederhana: Orang bisa pindah kamar, tetapi nama lengkap dan tanggal lahir tidak pernah pindah. Pengecoh utama adalah jebakan paling umum karena nomor kamar terlihat resmi.',
    tip: 'Eliminasi cepat SKP 1: Coret nomor kamar, nomor bed, dan nama panggilan.'
  },
  {
    code: 'FR24-NAKES-03',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'FR 2024/2025 · Komunikasi Efektif & Edukasi Imunisasi Warga',
    regulationRef: 'FR Sosiokultural PPPK Nakes 2024–2025',
    difficulty: 'Sedang',
    stem: 'Di wilayah kerja Puskesmas Anda, sejumlah keluarga menolak imunisasi dasar anak karena terpengaruh hoaks media sosial dan keraguan adat setempat. Pendekatan terbaik Anda sebagai tenaga kesehatan adalah ...',
    options: [
      { id: 'A', text: 'Meminta orang tua membuat surat pernyataan resmi yang menolak seluruh layanan imunisasi.', score: 2, reason: 'Skor 2: Kaku dan defensif tanpa dialog edukatif untuk mengatasi hoaks.' },
      { id: 'B', text: 'Menghentikan layanan posyandu sementara waktu hingga warga sepakat menerima imunisasi.', score: 1, reason: 'Skor 1: Melanggar hak pelayanan kesehatan dasar masyarakat.' },
      { id: 'C', text: 'Menyampaikan materi imunisasi lewat kader desa dengan pengawasan jarak jauh rutin.', score: 3, reason: 'Skor 3: Mulai melibatkan komunitas tetapi tenaga kesehatan belum turun berdialog.' },
      { id: 'D', text: 'Membuka sesi tanya jawab langsung bersama warga memakai bahasa awam dan data resmi.', score: 4, reason: 'Skor 4: Edukatif dan ramah, namun belum menggandeng tokoh masyarakat/agama setempat.' },
      { id: 'E', text: 'Mendengar warga, menggandeng tokoh lokal, lalu mengedukasi memakai bahasa sederhana.', score: 5, reason: 'Skor 5: Persuasif, menghormati budaya lokal, kolaboratif lintas tokoh, dan berbasis edukasi.' }
    ],
    explanation:
      'Cara Cepat: Penolakan warga akibat hoaks/adat → dengar + tokoh lokal + bahasa sederhana. Penjelasan Sederhana: Warga lebih percaya penjelasan hangat lewat tokoh yang mereka hormati dibanding paksaan atau brosur kaku. Pengecoh utama kalah tipis karena belum menggandeng tokoh setempat.',
    tip: 'Sosiokultural Nakes: Selalu cari kombinasi empati + tokoh lokal + bahasa mudah dipahami.'
  },
  {
    code: 'FR24-UKOM-01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    packageCode: 'PKG-05',
    packageCodes: ['PKG-05'],
    examEdition: '2025',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    topic: 'Pola UKOM CBT · High-Alert Medication (SKP 3 KCl Pekat)',
    regulationRef: 'Permenkes No. 11/2017 (SKP 3) · Rekonstruksi Pola UKOM Nakes CBT',
    difficulty: 'HOTS',
    stem: 'Pasien dewasa dengan hipokalemia berat (K+ 2,4 mEq/L) mendapat instruksi koreksi KCl pekat intravena. Saat mengecek troli obat, Anda melihat vial KCl konsentrat berada di samping vial NaCl 0,9% dengan label hampir mirip. Tindakan pertama paling aman sesuai Sasaran Keselamatan Pasien (SKP 3) adalah ...',
    options: [
      { id: 'A', text: 'Segera menyuntikkan KCl konsentrat secara bolus perlahan agar kadar kalium cepat naik.', score: 0, reason: 'Berbahaya fatal: KCl konsentrat TIDAK BOLEH diberikan bolus IV langsung karena risiko henti jantung.' },
      { id: 'B', text: 'Mengencerkan KCl sendiri tanpa verifikasi ulang selama dosis sudah tertera pada resep.', score: 0, reason: 'Melanggar prinsip independent double-check untuk obat High-Alert.' },
      { id: 'C', text: 'Meminta pasien menandatangani persetujuan lalu memberikan cairan tanpa label tambahan.', score: 0, reason: 'Obat High-Alert wajib diberi label kewaspadaan tinggi dan tidak boleh tanpa verifikasi.' },
      { id: 'D', text: 'Verifikasi ganda dua petugas, encerkan sesuai protokol, dan pisahkan berlabel High-Alert.', score: 5, reason: 'Tepat: Obat High-Alert/LASA wajib disimpan terpisah berlabel khusus, diencerkan sesuai protokol, dan diverifikasi ganda secara independen.' },
      { id: 'E', text: 'Menunda seluruh terapi kalium sampai pergantian shift berikutnya tanpa melaporkan ke DPJP.', score: 0, reason: 'Hipokalemia berat berisiko aritmia; tindakan tepat adalah verifikasi aman dan pelaksanaan sesuai protokol, bukan penundaan pasif.' }
    ],
    explanation:
      'Jawaban tepat adalah D. Kalium klorida (KCl) konsentrat termasuk obat High-Alert (SKP 3) dan Look-Alike Sound-Alike (LASA) yang berpotensi fatal bila diberikan bolus IV langsung. Protokol keselamatan wajib mencakup pemisahan penyimpanan berlabel High-Alert, pengenceran sesuai panduan, serta independent double-check oleh dua tenaga kesehatan kompeten sebelum pemberian infus.',
    tip: 'Prinsip SKP 3 High-Alert: KCl pekat dilarang bolus langsung — selalu Encerkan + Label Tinggi + Double-Check 2 Petugas.'
  },

  // ==================== 4. PPPK NON-GURU & TEKNIS (FR 2024 & 2025) ====================
  {
    code: 'FR24-TEKNIS-01',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'FR 2024/2025 · Kearsipan Dinamis & Jadwal Retensi Arsip (JRA)',
    regulationRef: 'UU No. 43/2009 tentang Kearsipan & FR Operator/Penata Layanan 2024–2025',
    difficulty: 'Sedang',
    stem: 'Arsip dinamis yang frekuensi penggunaannya sudah menurun namun masih memiliki nilai guna hukum/administrasi sehingga dipindahkan dari unit pengolah ke unit kearsipan disebut ...',
    options: [
      { id: 'A', text: 'Arsip Aktif', score: 0, reason: 'Arsip aktif masih tinggi frekuensi penggunaannya di unit pengolah.' },
      { id: 'B', text: 'Arsip Inaktif', score: 5, reason: 'Tepat: Arsip inaktif adalah arsip dinamis yang frekuensi penggunaannya telah menurun dan dikelola unit kearsipan.' },
      { id: 'C', text: 'Arsip Statis', score: 0, reason: 'Arsip statis sudah habis retensi dinamisnya dan diserahkan ke lembaga kearsipan (ANRI/Disarpus) karena bernilai kesejarahan.' },
      { id: 'D', text: 'Arsip Vital', score: 0, reason: 'Arsip vital adalah arsip persyaratan dasar keberlangsungan organisasi yang tidak dapat diperbarui.' },
      { id: 'E', text: 'Arsip Musnah', score: 0, reason: 'Bukan kategori penyimpanan arsip.' }
    ],
    explanation:
      'Jawaban tepat B (Arsip Inaktif). Bedakan 3 istilah paling sering keluar di FR Non-Guru: Aktif = sering dipakai (masih di unit pengolah); Inaktif = jarang dipakai/menurun (pindah ke unit kearsipan/record center); Statis = nilai sejarah permanen (diserahkan ke ANRI/Lembaga Kearsipan).',
    tip: 'Trik 3 detik Kearsipan: Sering = Aktif | Menurun = Inaktif | Sejarah/ANRI = Statis | Tak tergantikan = Vital.'
  },
  {
    code: 'FR24-TEKNIS-02',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'FR 2024/2025 · Standar Pelayanan Publik & SP4N-LAPOR!',
    regulationRef: 'UU No. 25/2009 Pelayanan Publik & FR Penata Layanan 2024–2025',
    difficulty: 'Standar',
    stem: 'Pernyataan tertulis yang berisi keseluruhan rincian kewajiban dan janji penyelenggara pelayanan publik untuk melaksanakan pelayanan sesuai standar serta siap menerima sanksi bila melanggar disebut ...',
    options: [
      { id: 'A', text: 'Standar Operasional Prosedur (SOP)', score: 0, reason: 'SOP adalah urutan langkah kerja internal.' },
      { id: 'B', text: 'Maklumat Pelayanan', score: 5, reason: 'Tepat: Pasal 22 UU No. 25/2009 mendefinisikan pernyataan tertulis kesanggupan & janji layanan sebagai Maklumat Pelayanan.' },
      { id: 'C', text: 'Pakta Integritas', score: 0, reason: 'Komitmen anti-KKN personal pegawai/penyedia.' },
      { id: 'D', text: 'Survei Kepuasan Masyarakat (SKM)', score: 0, reason: 'Instrumen pengukuran kepuasan warga.' },
      { id: 'E', text: 'Nota Kesepahaman (MoU)', score: 0, reason: 'Kesepakatan kerja sama antar instansi.' }
    ],
    explanation:
      'Jawaban tepat B (Maklumat Pelayanan). Setiap soal FR menyebut "pernyataan tertulis berisi janji/kesanggupan melayani sesuai standar + siap menerima sanksi", istilah hukumnya di UU No. 25/2009 pasti Maklumat Pelayanan.',
    tip: 'Kata kunci 2 detik UU 25/2009: "Janji tertulis + siap sanksi" = Maklumat Pelayanan.'
  },
  {
    code: 'FR24-TEKNIS-03',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'FR 2024/2025 · Wawancara CAT Integritas & Anti-Pungli Loket',
    regulationRef: 'FR Wawancara PPPK Non-Guru & Teknis 2024–2025',
    difficulty: 'Sedang',
    stem: 'Seorang pemohon menyelipkan uang Rp100.000 di dalam map berkas sambil berbisik agar permohonannya dipercepat melewati antrean warga lain. Sikap berintegritas paling tepat adalah ...',
    options: [
      { id: 'A', text: 'Menerima uang tersebut untuk dimasukkan ke kas kegiatan sosial kantor.', score: 1, reason: 'Skor 1: Tetap termasuk penerimaan gratifikasi terlarang meski untuk kegiatan sosial.' },
      { id: 'B', text: 'Menolak tegas di depan antrean dan membatalkan pemrosesan berkas milik pemohon.', score: 2, reason: 'Skor 2: Emosional dan menghilangkan hak warga memperoleh layanan sah.' },
      { id: 'C', text: 'Mengembalikan uang tersebut secara tenang sambil meminta rekan lain melayani berkas.', score: 3, reason: 'Skor 3: Menolak uang tapi kurang edukatif dan melempar tugas.' },
      { id: 'D', text: 'Mengembalikan uang dengan sopan lalu memproses berkasnya sesuai antrean resmi.', score: 4, reason: 'Skor 4: Berintegritas dan tetap melayani, namun belum mengedukasi soal layanan bebas pungli.' },
      { id: 'E', text: 'Mengembalikan uang sopan, menegaskan layanan gratis, dan memproses sesuai antrean.', score: 5, reason: 'Skor 5: Menolak tegas pungli secara santun, mengedukasi, dan tetap melayani sesuai prosedur.' }
    ],
    explanation:
      'Cara Cepat: Anti-pungli = tolak sopan + edukasi gratis + tetap proses antrean. Penjelasan Sederhana: Uangnya dikembalikan dengan ramah, beri tahu bahwa semua layanan tanpa biaya, lalu berkas tetap diproses adil sesuai nomor urut. Pengecoh utama kalah tipis karena tidak memberi edukasi aturan anti-pungli.',
    tip: 'Wawancara Integritas: Tolak santun + edukasi bebas pungli + tetap layani sesuai antrean.'
  }
];

/**
 * Fisher-Yates fair shuffle (pure, non-mutating).
 * Supports optional deterministic PRNG seed for unit testing.
 */
export function fairShuffleQuestions<T>(items: readonly T[], seed?: number): T[] {
  const arr = [...items];
  let rngState = typeof seed === 'number' ? seed >>> 0 : null;
  const nextRand = (): number => {
    if (rngState === null) {
      return Math.random();
    }
    // Mulberry32 deterministic PRNG for reproducible tests
    rngState = (rngState + 0x6d2b79f5) >>> 0;
    let t = Math.imul(rngState ^ (rngState >>> 15), 1 | rngState);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Mengambil bank soal LATIHAN khusus untuk paket yang diorder user:
 * Menggabungkan soal FR 2024–2025 terkurasi + bank soal terklasifikasi sesuai jenis paket.
 * Dijamin tanpa duplikasi kode dan diacak adil jika shuffle = true.
 */
export function getOrderedPracticeQuestions(
  packageId: string | null | undefined,
  options?: {
    shuffle?: boolean;
    shuffleOptions?: boolean;
    seed?: number;
    subtestFilter?: string;
    sourceFilter?: 'ALL' | 'FR_2025' | 'POTENSI_2027';
    bankTrackId?: TrialTrackId;
    domainId?: QuestionDomainId;
  }
): Question[] {
  const inferredPkg = (() => {
    if (!packageId) return undefined;
    try {
      const resolvedId = resolvePackageIdWithLegacy(packageId);
      return getSalesPackages().find(
        p => p.id === packageId || p.id === resolvedId
      );
    } catch {
      return undefined;
    }
  })();
  const resolvedDomain: QuestionDomainId | null =
    options?.domainId ||
    (!options?.bankTrackId && inferredPkg ? resolvePackageDomainId(inferredPkg) : null);
  const track =
    options?.bankTrackId ||
    (resolvedDomain ? toDbTrackId(resolvedDomain) : mapSalesPackageToTrack(packageId));
  const deletedCodes = new Set(
    getDeletedAdminQuestionCodes().map(c => c.toUpperCase())
  );
  const seen = new Set<string>();
  const combined: Question[] = [];

  const pushUnique = (q: Question) => {
    const codeKey = q.code.toUpperCase();
    if (deletedCodes.has(codeKey)) return;
    if (q.questionPool === 'tryout') return;
    if (seen.has(codeKey)) return;
    seen.add(codeKey);
    combined.push(q);
  };

  // 1. Soal Latihan baru yang ditambahkan Admin langsung muncul otomatis sesuai bidangnya
  getCustomAdminQuestions()
    .filter(q => classifyQuestionTrack(q) === track && q.questionPool !== 'tryout')
    .forEach(pushUnique);

  // 2. Bank Recall/FR CPNS–PPPK 2025 menyeluruh & saringan Potensi Tinggi 2027 per bidang
  FR_RECALL_CPNS_2025_BANK.filter(
    q => classifyQuestionTrack(q) === track && q.questionPool !== 'tryout'
  ).forEach(pushUnique);

  FR_RECALL_EXPANSION_2027.filter(
    q => classifyQuestionTrack(q) === track && q.questionPool !== 'tryout'
  ).forEach(pushUnique);

  FR_PREDIKSI_2027_BANK.filter(
    q => classifyQuestionTrack(q) === track && q.questionPool !== 'tryout'
  ).forEach(pushUnique);

  // 3. Bank soal KepmenPANRB 674 SKD (220 butir) & Bank Kompetensi PPPK 2027 (62 butir) + Riset Figural
  SKD_CPNS_KEPMEN674_ALL.filter(
    q => classifyQuestionTrack(q) === track && q.questionPool !== 'tryout'
  ).forEach(pushUnique);

  if (track === 'PPPK_GURU') {
    PPPK_GURU_2027_PAKET_B.filter(q => q.questionPool !== 'tryout').forEach(
      pushUnique
    );
    SKB_CPNS_GURU_2026_ALL.filter(q => q.questionPool !== 'tryout').forEach(
      pushUnique
    );
  }

  if (track === 'PPPK_NAKES') {
    SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026.filter(
      q => q.questionPool !== 'tryout'
    ).forEach(pushUnique);
    SKB_PPPK_BIDAN_2026.filter(q => q.questionPool !== 'tryout').forEach(
      pushUnique
    );
    SKB_PPPK_RADIOGRAFER_2026.filter(q => q.questionPool !== 'tryout').forEach(
      pushUnique
    );
    PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026.filter(
      q => q.questionPool !== 'tryout'
    ).forEach(pushUnique);
  }

  if (
    track === 'PPPK_GURU' ||
    track === 'PPPK_NAKES' ||
    track === 'PPPK_NONGURU_TEKNIS'
  ) {
    PPPK_KEPMEN_2027_BANK.filter(
      q =>
        q.questionPool !== 'tryout' &&
        (q.testTrack === track || q.source_type === 'PPPK_KOMPETENSI_UMUM')
    ).forEach(pushUnique);
  }

  CAT_2025_2026_2027_DEEP_BANK.filter(q => classifyQuestionTrack(q) === track).forEach(
    pushUnique
  );

  // 4. FR 2024–2025 khusus paket yang diorder
  FR_2024_2025_PRACTICE_BANK.filter(q => classifyQuestionTrack(q) === track).forEach(
    pushUnique
  );

  // 5. Lengkapi dengan seluruh bank soal terklasifikasi yang cocok dengan paket
  ADMIN_DUAL_MODE_QUESTIONS.filter(q =>
    resolvedDomain
      ? questionMatchesDomain(q, resolvedDomain)
      : classifyQuestionTrack(q) === track
  ).forEach(pushUnique);

  // Saring ketat khusus UKOM Nakes (tanpa ManSosWaw) & Sekolah Kedinasan (hanya SKD TWK/TIU/TKP)
  const domainScoped =
    resolvedDomain === 'UKOM_NAKES' || resolvedDomain === 'SEKOLAH_KEDINASAN'
      ? combined.filter(q => questionMatchesDomain(q, resolvedDomain))
      : combined;

  // Pilah berurutan per jenis soal agar grup subtes di Latihan rapi dan tidak terpecah
  const subtestOrderRank = (q: Question): number => {
    const key = String(q.subTrack || q.category || 'UMUM').toUpperCase();
    const orderMap: Record<string, number> = {
      TEKNIS: 0,
      PPPK_KE_ASN: 1,
      NON_GURU_ASN: 2,
      MANAJERIAL: 3,
      SOSIOKULTURAL: 4,
      WAWANCARA: 5,
      TWK: 6,
      TIU: 7,
      TKP: 8
    };
    return orderMap[key] ?? 99;
  };
  const groupedCombined = [...domainScoped].sort(
    (a, b) => subtestOrderRank(a) - subtestOrderRank(b)
  );

  const bySubtest =
    options?.subtestFilter && options.subtestFilter !== 'ALL'
      ? groupedCombined.filter(
          q =>
            q.subTrack === options.subtestFilter ||
            q.category === options.subtestFilter
        )
      : groupedCombined;

  const filtered =
    options?.sourceFilter && options.sourceFilter !== 'ALL'
      ? bySubtest.filter(q =>
          matchesLatihanSourceFilter(q, options.sourceFilter!)
        )
      : bySubtest;

  const ordered = options?.shuffle
    ? fairShuffleQuestions(filtered, options.seed)
    : filtered;

  if (options?.shuffleOptions) {
    return ordered.map((q, idx) =>
      shuffleQuestionOptionsFairly(
        q,
        typeof options.seed === 'number' ? options.seed + idx * 17 : undefined
      )
    );
  }
  return ordered;
}

/**
 * Mengambil daftar paket SIMULASI CAT 2027 khusus yang termasuk dalam paket yang diorder user.
 */
export function getOrderedSimulationPackages(
  salesPkg: SalesPackage2027 | undefined,
  allPackages: Package[] = PACKAGES_2027
): Package[] {
  if (!salesPkg) {
    return [];
  }
  const allowed = new Set(salesPkg.examPackageIds || []);
  if (allowed.size === 0) return [];
  const scoped = allPackages.filter(p => allowed.has(p.id));
  if (scoped.length === 0) return [];
  // Pastikan semua paket simulasi diprioritaskan tampil dalam mode ujian CAT BKN 2027
  return scoped.map(pkg => ({
    ...pkg,
    mode: 'exam',
    official_format: true
  }));
}

/**
 * Membangun naskah audio tutor wanita Indonesia yang praktis, to the point,
 * tanpa basa-basi klise dan tanpa teori bertele-tele — langsung cara tercepat & jawaban tepat.
 */
export function buildPracticalAudioScript(q: Question): string {
  const best = [...q.options].sort((a, b) => (b.score ?? 0) - (a.score ?? 0))[0];
  const isGraduated =
    q.category === 'TKP' ||
    q.subTrack === 'MANAJERIAL' ||
    q.subTrack === 'SOSIOKULTURAL' ||
    q.subTrack === 'WAWANCARA' ||
    q.subTrack === 'TEKNIS';

  const cleanExplanation = (q.explanation || '')
    .replace(/\s+/g, ' ')
    .trim();
  const cleanTip = (q.tip || '').replace(/\s+/g, ' ').trim();

  const lead = best
    ? isGraduated && q.options.some(o => (o.score ?? 0) > 0 && (o.score ?? 0) < 5)
      ? `Jawaban poin tertinggi 5 adalah opsi ${best.id}, yaitu ${best.text}.`
      : `Jawaban yang benar adalah opsi ${best.id}, yaitu ${best.text}.`
    : 'Berikut pembahasan cepat soal ini.';

  const parts = [lead];
  if (cleanTip) {
    parts.push(`Cara tercepatnya: ${cleanTip}`);
  }
  if (cleanExplanation) {
    parts.push(`Pembahasan praktis: ${cleanExplanation}`);
  }

  return parts.join(' ').slice(0, 1200);
}

export function getPackagePracticeMeta(
  salesPkg: SalesPackage2027 | undefined
): {
  trackId: TrialTrackId;
  trackLabel: string;
  packageTitle: string;
  frSubtitle: string;
} {
  const trackId = mapSalesPackageToTrack(salesPkg?.id, salesPkg);
  const trackLabel = getTrackLabel(trackId);
  return {
    trackId,
    trackLabel,
    packageTitle: salesPkg?.title || trackLabel,
    frSubtitle: salesPkg?.regulationLabel || ''
  };
}
