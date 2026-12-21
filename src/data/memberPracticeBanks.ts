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
      'Gunakan rumus kilat proyek berhenti: Tambahan Pekerja = (Pekerja Awal × Lama Berhenti) ÷ Sisa Hari Efektif. Sisa hari efektif = 30 − 6 − 4 = 20 hari. Maka tambahan = (15 × 4) ÷ 20 = 60 ÷ 20 = 3 orang. Jangan terkecoh opsi E (18 orang adalah total pekerja, bukan tambahan).',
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
      { id: 'B', text: 'Sebagian peserta yang hadir di aula hari ini bukan ASN yang lulus seleksi.', score: 5, reason: 'Tepat: Modus Tollens + kuantor "Sebagian" menghasilkan simpulan "Sebagian ... bukan ...".' },
      { id: 'C', text: 'Sebagian ASN yang lulus seleksi tidak hadir di aula hari ini.', score: 0, reason: 'Tidak ada premis yang meniadakan kehadiran ASN di aula.' },
      { id: 'D', text: 'Semua yang wajib pelatihan dasar hadir di aula hari ini.', score: 0, reason: 'Membalik implikasi secara tidak sah.' },
      { id: 'E', text: 'Tidak dapat ditarik kesimpulan yang sah.', score: 0, reason: 'Kesimpulan sah tetap bisa ditarik via Modus Tollens.' }
    ],
    explanation:
      'Premis 1 berbentuk P → Q (Lulus → Wajib Latsar). Premis 2 menyebut sebagian peserta ~Q (Tidak wajib Latsar). Maka dengan Modus Tollens, sebagian peserta itu pasti ~P (bukan ASN yang lulus seleksi). Opsi B tepat.',
    tip: 'Trik 7 detik: Jika ada kata "Sebagian" di salah satu premis, langsung coret semua opsi yang diawali kata "Semua". Lalu cari pasangan "Sebagian ... bukan ...".'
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
      'Kunci jawaban C (30 hari kerja). Berdasarkan Pasal 12C UU No. 20 Tahun 2001, ancaman pidana gratifikasi gugur jika penerima melapor ke KPK paling lambat 30 hari kerja sejak diterima. Perhatikan jebakan klasik di opsi D ("30 hari kalender").',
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
      { id: 'A', text: 'Menolak halus dan meminta beliau kembali besok pagi sesuai jam operasional.', score: 2, reason: 'Kaku secara prosedural tanpa empati layanan.' },
      { id: 'B', text: 'Tetap melayani pengurusan berkas beliau hingga selesai dengan ramah karena berkas sudah lengkap dan kondisinya mendesak.', score: 5, reason: 'Skor 5: Berorientasi pelayanan publik prima, empatik, dan solutif tanpa melanggar aturan.' },
      { id: 'C', text: 'Menerima berkasnya untuk diletakkan di meja dan diproses besok pagi agar beliau tidak perlu mengantre ulang.', score: 4, reason: 'Skor 4: Solutif, namun belum menyelesaikan kebutuhan mendesak hari itu.' },
      { id: 'D', text: 'Meminta petugas keamanan menjelaskan bahwa loket sudah tutup.', score: 1, reason: 'Skor 1: Melempar tanggung jawab pelayanan.' },
      { id: 'E', text: 'Melayani beliau dengan syarat beliau mau menunggu sampai saya selesai membereskan laporan.', score: 3, reason: 'Skor 3: Bersedia membantu tapi kurang memprioritaskan kelompok rentan.' }
    ],
    explanation:
      'Skor 5 adalah opsi B. Pada FR TKP Pelayanan Publik 2024–2025, setiap ada kelompok rentan (lansia, ibu hamil, disabilitas) dengan berkas lengkap dan mendesak, pilih tindakan yang langsung menyelesaikan kebutuhan warga secara ramah tanpa melanggar prosedur.',
    tip: 'Pola skor 5 TKP Layanan: Kelompok rentan + berkas lengkap → langsung layani tuntas sekarang, jangan ditunda besok dan jangan lempar ke satpam.'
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
      { id: 'A', text: 'Mengulang materi pecahan untuk seluruh kelas hingga keempat siswa tersebut paham.', score: 2, reason: 'Menghambat perkembangan 28 siswa yang sudah siap.' },
      { id: 'B', text: 'Tetap melanjutkan materi baru bagi seluruh kelas dan meminta 4 siswa belajar sendiri di rumah.', score: 1, reason: 'Mengabaikan kebutuhan belajar siswa yang tertinggal.' },
      { id: 'C', text: 'Memberikan tugas pengayaan mandiri terstruktur bagi 28 siswa sambil memberikan bimbingan intensif/scaffolding kelompok kecil kepada 4 siswa tersebut.', score: 5, reason: 'Skor 5: Menerapkan pembelajaran berdiferensiasi yang adil bagi kedua kelompok.' },
      { id: 'D', text: 'Meminta orang tua keempat siswa mencarikan les privat di luar sekolah.', score: 3, reason: 'Mengalihkan tanggung jawab pembelajaran ke luar sekolah.' },
      { id: 'E', text: 'Menurunkan standar nilai KKM agar keempat siswa tetap lulus.', score: 1, reason: 'Menurunkan mutu capaian belajar.' }
    ],
    explanation:
      'Skor 5 adalah opsi C. Kunci SJT Guru FR 2024–2025 ketika kemampuan kelas terbelah: jangan korbankan yang sudah paham, dan jangan tinggalkan yang tertinggal. Beri aktivitas bermakna bagi mayoritas, lalu beri pendampingan langsung ke kelompok kecil yang butuh bantuan.',
    tip: 'Kunci skor 5 SJT Guru: Selalu pilih aksi diferensiasi + bimbingan langsung guru (scaffolding), bukan menyuruh les luar atau menunda seluruh kelas.'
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
      { id: 'A', text: 'Mengamankan dan mendampingi siswa korban secara empatik, menghentikan perilaku pelaku secara tegas tanpa mempermalukan di depan umum, serta berkoordinasi dengan guru BK/TPPK sekolah.', score: 5, reason: 'Skor 5: Melindungi korban, menghentikan kekerasan tanpa kekerasan balik, dan melibatkan tim resmi TPPK/BK.' },
      { id: 'B', text: 'Memarahi para pelaku di depan seluruh kelas agar menimbulkan efek jera.', score: 2, reason: 'Mempermalukan di depan umum bukan pendekatan disiplin positif.' },
      { id: 'C', text: 'Menasihati korban agar lebih kuat mental dan tidak mudah tersinggung.', score: 1, reason: 'Menyalahkan korban (victim blaming).' },
      { id: 'D', text: 'Membiarkan dulu karena dianggap candaan biasa anak remaja.', score: 1, reason: 'Pembiaran kekerasan verbal.' },
      { id: 'E', text: 'Langsung memanggil orang tua pelaku dan mengusulkan skorsing tanpa memeriksa kronologi.', score: 3, reason: 'Terlalu reaktif tanpa asesmen kasus dan pendampingan korban.' }
    ],
    explanation:
      'Skor 5 adalah opsi A. Pada FR SJT Guru tentang perundungan (Permendikbudristek 46/2023), urutan wajibnya: (1) lindungi & tenangkan korban dulu, (2) hentikan pelaku dengan disiplin positif secara privat, (3) libatkan BK dan Tim Pencegahan dan Penanganan Kekerasan (TPPK).',
    tip: 'Trik 5 detik kasus bullying SJT Guru: Cari 3 unsur sekaligus — lindungi korban + bina pelaku tanpa mempermalukan + koordinasi BK/TPPK.'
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
      { id: 'A', text: 'Mengambil alih seluruh input nilai beliau agar sekolah tidak terlambat.', score: 3, reason: 'Membantu cepat tapi tidak memberdayakan rekan kerja.' },
      { id: 'B', text: 'Melaporkan kepada kepala sekolah bahwa beliau menghambat pekerjaan.', score: 2, reason: 'Menimbulkan konflik sebelum ada upaya pendampingan.' },
      { id: 'C', text: 'Mendekati beliau dengan sopan, menawarkan pendampingan praktik langkah demi langkah di waktu luang agar beliau mandiri menginput nilai sebelum tenggat.', score: 5, reason: 'Skor 5: Menggabungkan empati, hormat pada senior, kerja sama, dan pemberdayaan kompetensi.' },
      { id: 'D', text: 'Mengirimkan link video tutorial panjang lewat grup WhatsApp dan membiarkannya belajar sendiri.', score: 4, reason: 'Baik, tetapi kurang efektif untuk rekan yang gagap teknologi dengan tenggat ketat.' },
      { id: 'E', text: 'Fokus menyelesaikan rapor kelas sendiri karena itu tanggung jawab masing-masing.', score: 1, reason: 'Individualistis dan abai pada target tim sekolah.' }
    ],
    explanation:
      'Skor 5 adalah opsi C. Pada soal Manajerial "Mengelola Perubahan & Kerja Sama", jangan mengerjakan tugas orang lain (opsi A) dan jangan membiarkan (opsi E). Opsi terbaik selalu mendampingi secara sopan hingga rekan kerja mampu menyelesaikan sendiri.',
    tip: 'Aturan emas Manajerial PPPK: "Dampingi sampai bisa mandiri" selalu menang (skor 5) dibanding "kerjakan semuanya untuk dia" (skor 3).'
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
      { id: 'C', text: 'Korban dengan frekuensi napas 34 kali/menit, CRT > 2 detik, dan penurunan kesadaran.', score: 5, reason: 'Tepat: RR > 30x/menit atau CRT > 2 detik atau tidak mampu mengikuti perintah sederhana = MERAH (Prioritas 1).' },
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
      { id: 'A', text: 'Nama lengkap pasien dan nomor kamar/tempat tidur.', score: 0, reason: 'Nomor kamar/bed DILARANG dipakai sebagai penanda identitas karena pasien bisa pindah bed.' },
      { id: 'B', text: 'Nama lengkap pasien dan tanggal lahir (atau nomor rekam medis).', score: 5, reason: 'Tepat: Minimal 2 dari 3 identitas sah — Nama lengkap, Tanggal lahir, atau Nomor Rekam Medis/NIK.' },
      { id: 'C', text: 'Nomor tempat tidur dan jenis diagnosis penyakit.', score: 0, reason: 'Keduanya bukan identitas unik pasien.' },
      { id: 'D', text: 'Nama panggilan pasien dan nama dokter penanggung jawab.', score: 0, reason: 'Tidak memenuhi standar SKP 1.' },
      { id: 'E', text: 'Cukup mencocokkan wajah pasien yang sudah dikenal sejak shift pagi.', score: 0, reason: 'Sangat berisiko kesalahan obat (medication error).' }
    ],
    explanation:
      'Jawaban tepat B. Aturan mutlak SKP 1 Keselamatan Pasien: wajib pakai minimal 2 identitas unik (Nama Lengkap + Tanggal Lahir / No. RM / NIK). Nomor kamar dan nomor tempat tidur HARAM dijadikan identitas karena pasien sering berpindah ruangan.',
    tip: 'Trik eliminasi cepat soal SKP 1: Begitu lihat frasa "nomor kamar" atau "nomor tempat tidur", langsung coret opsi itu!'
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
      { id: 'A', text: 'Memaksa orang tua menandatangani surat pernyataan bersalah jika anak sakit nanti.', score: 1, reason: 'Mengintimidasi warga dan merusak kepercayaan.' },
      { id: 'B', text: 'Mendengarkan kekhawatiran warga dengan empati, menggandeng tokoh masyarakat/tokoh agama setempat, dan menjelaskan manfaat serta keamanan imunisasi dengan bahasa sederhana.', score: 5, reason: 'Skor 5: Persuasif, menghormati budaya lokal, kolaboratif lintas tokoh, dan berbasis edukasi.' },
      { id: 'C', text: 'Menghentikan layanan posyandu di dusun tersebut sampai warga mau berubah pikiran.', score: 1, reason: 'Melanggar hak pelayanan kesehatan masyarakat.' },
      { id: 'D', text: 'Membagikan brosur medis berbahasa ilmiah lalu langsung meninggalkan lokasi.', score: 2, reason: 'Komunikasi satu arah dan sulit dipahami awam.' },
      { id: 'E', text: 'Menyerahkan urusan edukasi sepenuhnya kepada kader desa tanpa ikut turun.', score: 3, reason: 'Kurang peran aktif tenaga kesehatan.' }
    ],
    explanation:
      'Skor 5 adalah opsi B. Pada FR Sosiokultural Nakes 2024–2025, setiap menghadapi penolakan warga berbasis budaya/hoaks, rumus jawaban poin 5 selalu: dengarkan empatik + libatkan tokoh masyarakat/agama lokal + edukasi bahasa sederhana.',
    tip: 'Kata kunci skor 5 Nakes Komunitas: "Gandeng tokoh masyarakat/agama" + "bahasa sederhana" + "empati tanpa memaksa".'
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
      { id: 'A', text: 'Mengembalikan uang tersebut dengan sopan namun tegas, menjelaskan bahwa seluruh layanan tanpa pungutan sesuai antrean, dan tetap memproses berkas sesuai prosedur.', score: 5, reason: 'Skor 5: Menolak tegas gratifikasi/pungli secara santun tanpa menelantarkan hak pelayanan warga.' },
      { id: 'B', text: 'Memarahi pemohon di depan antrean dan menolak memproses berkasnya.', score: 2, reason: 'Emosional dan menghilangkan hak warga memperoleh layanan sah.' },
      { id: 'C', text: 'Menerima uangnya lalu memasukkannya ke kotak amal kantor.', score: 1, reason: 'Tetap termasuk penerimaan gratifikasi terlarang.' },
      { id: 'D', text: 'Menyimpan uangnya dulu lalu memproses berkasnya sesuai antrean biasa.', score: 1, reason: 'Tidak menolak pemberian tidak sah.' },
      { id: 'E', text: 'Mengembalikan uangnya tanpa bicara apa pun lalu meminta rekan lain melayaninya.', score: 3, reason: 'Menolak uang tapi kurang edukatif dan melempar tugas.' }
    ],
    explanation:
      'Skor 5 adalah opsi A. Rumus pasti soal Wawancara Integritas FR 2024–2025: tolak uang secara sopan + tegas + edukasi bahwa layanan sesuai prosedur + tetap layani hak warga tersebut tanpa diskriminasi.',
    tip: 'Pola skor 5 Wawancara Anti-Pungli: Tolak sopan & tegas + tetap proses sesuai antrean (jangan marah-marah dan jangan tolak berkas sahnya).'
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
  }
): Question[] {
  const track = options?.bankTrackId || mapSalesPackageToTrack(packageId);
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
  ADMIN_DUAL_MODE_QUESTIONS.filter(q => classifyQuestionTrack(q) === track).forEach(
    pushUnique
  );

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
  const groupedCombined = [...combined].sort(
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
