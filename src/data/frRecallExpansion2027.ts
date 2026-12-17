import type { Question } from '../types';

/**
 * Ekspansi Bank Soal Recall, FR (2024–2026) & Prediksi Kisi-kisi CAT BKN 2027
 * 52 soal terkurasi lintas 4 bidang seleksi ASN:
 * - SKD CPNS Umum (12 soal: 4 TWK, 5 TIU, 3 TKP)
 * - CPNS - PPPK Guru (14 soal: 8 SJT Pedagogik 1–5, 2 Manajerial, 2 Sosiokultural, 2 Wawancara 1–4)
 * - CPNS - PPPK Nakes (14 soal: 8 Teknis Klinis/Kesmas +5/0, 2 Manajerial, 2 Sosiokultural, 2 Wawancara 1–4)
 * - PPPK Non-Guru & Teknis (12 soal: 6 Teknis Administrasi/Operasional/PBJ/BMN/SPBE +5/0, 2 Manajerial, 2 Sosiokultural, 2 Wawancara 1–4)
 *
 * Kepatuhan Ketat Anti-Generik CAT BKN:
 * - Panjang & struktur opsi seimbang (lulus auditOptionLengthBias).
 * - Pembahasan bebas referensi huruf opsi (A–E) karena urutan opsi diacak adil.
 */
export const FR_RECALL_EXPANSION_2027: Question[] = [
  // ==========================================================================
  // 1. SKD CPNS UMUM — 12 SOAL (4 TWK · 5 TIU · 3 TKP)
  // ==========================================================================
  {
    code: 'EXP27-CPNS-TWK01',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'TWK · Nasionalisme & Pengamalan Sila ke-3 di Ruang Digital',
    regulationRef: 'KepmenPANRB No. 321/2024 & Kisi-kisi TWK Penalaran 2027',
    difficulty: 'HOTS',
    stem: 'Menjelang pemilihan kepala daerah, beredar potongan video provokatif yang menyudutkan budaya daerah tertentu di grup percakapan warga. Tindakan ASN yang paling mencerminkan semangat nasionalisme dan Sila ke-3 Pancasila adalah ...',
    options: [
      {
        id: 'A',
        text: 'Memverifikasi fakta terlebih dahulu lalu mengajak anggota grup menjaga kerukunan tanpa menyebar konten provokatif tersebut.',
        score: 5,
        reason: 'Tepat. Menghentikan disinformasi pemecah belah sekaligus merawat persatuan secara tenang dan objektif.'
      },
      {
        id: 'B',
        text: 'Membalas unggahan tersebut dengan kritik keras agar penyebarnya segera malu dan keluar dari grup percakapan.',
        score: 0,
        reason: 'Balasan emosional memperkeruh polarisasi dan tidak menyelesaikan akar disinformasi.'
      },
      {
        id: 'C',
        text: 'Meneruskan potongan video itu ke grup lain disertai pertanyaan terbuka supaya masyarakat dapat menilai sendiri kebenarannya.',
        score: 0,
        reason: 'Meneruskan konten provokatif tetap memperluas dampak perpecahan meski disertai pertanyaan.'
      },
      {
        id: 'D',
        text: 'Langsung keluar dari seluruh grup percakapan warga agar tidak perlu berurusan dengan perdebatan isu daerah mana pun.',
        score: 0,
        reason: 'Sikap apatis tidak berkontribusi meredam ancaman disintegrasi sosial di masyarakat.'
      },
      {
        id: 'E',
        text: 'Meminta admin grup menghapus seluruh diskusi kebudayaan daerah agar percakapan hanya membahas urusan pribadi.',
        score: 0,
        reason: 'Melarang diskusi budaya secara menyeluruh bukan solusi edukatif bagi kebhinekaan.'
      }
    ],
    explanation:
      'Penalaran Sila ke-3 di era digital menuntut ASN aktif memutus rantai disinformasi SARA melalui verifikasi fakta dan ajakan sejuk menjaga persatuan, bukan bersikap apatis atau membalas secara emosional.',
    tip: 'TWK Sila ke-3 HOTS: Pilih tindakan aktif yang meredam perpecahan berbasis verifikasi fakta dan persatuan.'
  },
  {
    code: 'EXP27-CPNS-TWK02',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'TWK · Kewenangan BPK & Akuntabilitas Keuangan Negara',
    regulationRef: 'Pasal 23E UUD NRI Tahun 1945 (FR TWK Konstitusi 2025–2026)',
    difficulty: 'Sedang',
    stem: 'Berdasarkan Pasal 23E ayat (2) UUD NRI Tahun 1945, hasil pemeriksaan pengelolaan dan tanggung jawab keuangan negara yang dilakukan oleh Badan Pemeriksa Keuangan (BPK) diserahkan kepada lembaga ...',
    options: [
      {
        id: 'A',
        text: 'DPR, DPD, dan DPRD sesuai dengan kewenangan masing-masing.',
        score: 5,
        reason: 'Tepat. Pasal 23E ayat (2) menetapkan hasil pemeriksaan BPK diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya.'
      },
      {
        id: 'B',
        text: 'Presiden, Menteri Keuangan, dan DPR sebagai bahan penyusunan APBN.',
        score: 0,
        reason: 'BPK menyerahkan hasil pemeriksaan kepada lembaga perwakilan (DPR, DPD, DPRD), bukan Presiden dan Menkeu.'
      },
      {
        id: 'C',
        text: 'Mahkamah Agung, Kejaksaan Agung, dan Komisi Pemberantasan Korupsi.',
        score: 0,
        reason: 'Penyerahan ke penegak hukum hanya bila ada indikasi tindak pidana, bukan bunyi Pasal 23E ayat (2).'
      },
      {
        id: 'D',
        text: 'MPR, DPR, dan Mahkamah Konstitusi secara bersamaan tiap semester.',
        score: 0,
        reason: 'MPR dan MK bukan penerima utama laporan hasil pemeriksaan keuangan negara menurut Pasal 23E.'
      },
      {
        id: 'E',
        text: 'Presiden, Badan Pengawasan Keuangan dan Pembangunan, serta Inspektorat.',
        score: 0,
        reason: 'BPKP dan Inspektorat adalah aparat pengawas intern pemerintah (APIP), bukan penerima laporan Pasal 23E.'
      }
    ],
    explanation:
      'Pasal 23E ayat (2) UUD 1945 secara tegas menetapkan bahwa hasil pemeriksaan keuangan negara oleh BPK diserahkan kepada Dewan Perwakilan Rakyat, Dewan Perwakilan Daerah, dan Dewan Perwakilan Rakyat Daerah sesuai kewenangannya.',
    tip: 'Hafalan cepat Pasal 23E UUD 1945: BPK menyerahkan hasil audit ke 3 lembaga perwakilan = DPR, DPD, DPRD.'
  },
  {
    code: 'EXP27-CPNS-TWK03',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'TWK · Netralitas ASN & Sanksi Disiplin (UU 20/2023 & PP 94/2021)',
    regulationRef: 'UU No. 20/2023 tentang ASN & SKB Netralitas ASN',
    difficulty: 'HOTS',
    stem: 'Seorang ASN menghadiri kegiatan sosialisasi pasangan calon kepala daerah di luar jam kerja dengan mengenakan pakaian bebas, lalu mengunggah foto pose jari simbol nomor urut calon disertai ajakan memilih di akun media sosial pribadinya. Penilaian yang paling tepat terhadap perbuatan tersebut adalah ...',
    options: [
      {
        id: 'A',
        text: 'Melanggar asas netralitas ASN karena memberi dukungan terbuka kepada peserta pemilihan meskipun dilakukan di luar jam kerja.',
        score: 5,
        reason: 'Tepat. Kewajiban netralitas ASN melekat penuh termasuk di media sosial pribadi dan di luar jam dinas.'
      },
      {
        id: 'B',
        text: 'Diperbolehkan sepenuhnya selama yang bersangkutan tidak mengenakan seragam dinas dan tidak memakai fasilitas kantor.',
        score: 0,
        reason: 'Ketentuan netralitas melarang dukungan terbuka ASN baik di dalam maupun di luar jam kerja.'
      },
      {
        id: 'C',
        text: 'Hanya dianggap pelanggaran etika ringan jika unggahan media sosial tersebut menggunakan pengaturan privasi khusus teman.',
        score: 0,
        reason: 'Pengaturan privasi akun tidak menghapus pelanggaran netralitas ASN dalam kampanye.'
      },
      {
        id: 'D',
        text: 'Sah secara hukum sepanjang ASN tersebut telah mengajukan izin cuti tahunan pada hari pelaksanaan kegiatan.',
        score: 0,
        reason: 'Status cuti tidak melepaskan kewajiban netralitas sebagai Aparatur Sipil Negara.'
      },
      {
        id: 'E',
        text: 'Dapat dibenarkan sebagai hak kebebasan berpendapat warga negara apabila tidak mencantumkan nama instansi kerja.',
        score: 0,
        reason: 'Hak pilih ASN hanya disalurkan secara rahasia di bilik suara, bukan melalui ajakan terbuka.'
      }
    ],
    explanation:
      'Sesuai UU ASN No. 20/2023 dan SKB Netralitas ASN, pegawai ASN dilarang membuat unggahan, komentar, membagikan, menyukai, atau berpose simbol dukungan calon pada media sosial pribadi meskipun di luar jam kerja.',
    tip: 'Prinsip Netralitas ASN: Hak pilih hanya di bilik suara; dilarang memberi simbol dukungan di medsos kapan pun.'
  },
  {
    code: 'EXP27-CPNS-TWK04',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'TWK · Bahasa Indonesia EYD V & Gagasan Utama Paragraf',
    regulationRef: 'EYD Edisi V & Kisi-kisi TWK Bahasa Negara 2026–2027',
    difficulty: 'Sedang',
    stem: 'Bacalah kutipan berikut: "Integrasi layanan kependudukan berbasis identitas digital memangkas waktu verifikasi berkas hingga tujuh puluh persen. Selain mempercepat pelayanan, sistem terpadu juga menekan potensi duplikasi data penerima bantuan sosial. Namun, keberhasilannya sangat bergantung pada literasi digital masyarakat serta perlindungan data pribadi yang ketat." Gagasan utama paragraf tersebut adalah ...',
    options: [
      {
        id: 'A',
        text: 'Manfaat integrasi identitas digital dalam layanan publik beserta prasyarat keberhasilannya.',
        score: 5,
        reason: 'Tepat. Merangkum secara utuh pokok bahasan manfaat percepatan/akurasi sekaligus prasyarat literasi dan perlindungan data.'
      },
      {
        id: 'B',
        text: 'Penghapusan seluruh loket layanan tatap muka kependudukan akibat rendahnya literasi warga.',
        score: 0,
        reason: 'Teks tidak menyebutkan penghapusan loket tatap muka.'
      },
      {
        id: 'C',
        text: 'Kegagalan program bantuan sosial karena tingginya angka duplikasi data di daerah terpencil.',
        score: 0,
        reason: 'Teks membahas potensi pencegahan duplikasi, bukan kegagalan program.'
      },
      {
        id: 'D',
        text: 'Perbandingan kecepatan layanan kependudukan antara pemerintah pusat dan pemerintah daerah.',
        score: 0,
        reason: 'Tidak ada perbandingan antara pusat dan daerah dalam paragraf.'
      },
      {
        id: 'E',
        text: 'Aturan pidana bagi pelaku kebocoran basis data kependudukan pada instansi pemerintah.',
        score: 0,
        reason: 'Paragraf tidak membahas sanksi pidana secara spesifik.'
      }
    ],
    explanation:
      'Gagasan utama paragraf campuran (deduktif-induktif) menyatukan kalimat awal mengenai manfaat integrasi identitas digital dan kalimat akhir mengenai faktor penentu keberhasilannya.',
    tip: 'FR TWK Bahasa Indonesia: Jika ada konjungsi pertentangan di akhir paragraf, pastikan gagasan utama mencakup kedua sisi.'
  },
  {
    code: 'EXP27-CPNS-TIU01',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'TIU · Verbal Analogi Hubungan Profesi & Rancangan',
    regulationRef: 'KepmenPANRB No. 321/2024 (FR TIU Analogi 2025–2026)',
    difficulty: 'Sedang',
    stem: 'ARSITEK : DENAH : GEDUNG memiliki hubungan makna yang paling setara dengan pasangan kata ...',
    options: [
      {
        id: 'A',
        text: 'KOREOGRAFER : POLA GERAK : PENTAS TARI',
        score: 5,
        reason: 'Tepat. Arsitek merancang denah untuk mewujudkan gedung, setara dengan koreografer merancang pola gerak untuk mewujudkan pentas tari.'
      },
      {
        id: 'B',
        text: 'HAKIM : PALU : PENGADILAN',
        score: 0,
        reason: 'Palu adalah alat fisik hakim di ruang pengadilan, bukan rancangan yang diwujudkan menjadi pengadilan.'
      },
      {
        id: 'C',
        text: 'PETANI : CANGKUL : PASAR',
        score: 0,
        reason: 'Cangkul adalah alat kerja dan pasar adalah tempat jual beli, bukan karya rancangan.'
      },
      {
        id: 'D',
        text: 'APOTEKER : OBAT : APOTEK',
        score: 0,
        reason: 'Apotek adalah tempat praktik, bukan hasil akhir yang dibangun berdasarkan obat.'
      },
      {
        id: 'E',
        text: 'NAKHODA : KOMPAS : PELABUHAN',
        score: 0,
        reason: 'Kompas adalah alat navigasi menuju pelabuhan, bukan rancangan pembuat pelabuhan.'
      }
    ],
    explanation:
      'Pola hubungannya adalah [Perancang] membuat [Rancangan] untuk menghasilkan [Karya Akhir]. Arsitek membuat denah untuk membangun gedung; koreografer menyusun pola gerak untuk menghasilkan pentas tari.',
    tip: 'Buat kalimat penghubung satu arah yang ketat: "[X] merancang [Y] untuk mewujudkan [Z]".'
  },
  {
    code: 'EXP27-CPNS-TIU02',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'TIU · Penalaran Analitis Jadwal Audit Lapangan',
    regulationRef: 'FR TIU Analitis Urutan CAT BKN 2025–2026',
    difficulty: 'HOTS',
    stem: 'Tim inspektorat memeriksa lima unit kerja (P, Q, R, S, T) mulai Senin sampai Jumat, tepat satu unit per hari. Unit T diperiksa pada hari Senin dan Unit Q pada hari Jumat. Unit P diperiksa tepat sehari sebelum Unit S, sedangkan Unit R diperiksa sebelum Unit P. Unit kerja yang diperiksa pada hari Rabu adalah ...',
    options: [
      {
        id: 'A',
        text: 'Unit P',
        score: 5,
        reason: 'Tepat. Urutan pasti adalah Senin T, Selasa R, Rabu P, Kamis S, Jumat Q sehingga hari Rabu adalah Unit P.'
      },
      {
        id: 'B',
        text: 'Unit R',
        score: 0,
        reason: 'Unit R harus sebelum pasangan berurutan P–S, sehingga R wajib berada di hari Selasa.'
      },
      {
        id: 'C',
        text: 'Unit S',
        score: 0,
        reason: 'Unit S tepat setelah Unit P, sehingga S jatuh pada hari Kamis.'
      },
      {
        id: 'D',
        text: 'Unit Q',
        score: 0,
        reason: 'Unit Q sudah ditetapkan pada hari Jumat.'
      },
      {
        id: 'E',
        text: 'Unit T',
        score: 0,
        reason: 'Unit T sudah ditetapkan pada hari Senin.'
      }
    ],
    explanation:
      'Senin diisi Unit T dan Jumat diisi Unit Q. Sisa hari Selasa, Rabu, Kamis harus diisi oleh R, P, dan S. Karena P tepat sebelum S (pasangan P–S) dan R sebelum P, satu-satunya urutan sah adalah Selasa = R, Rabu = P, Kamis = S.',
    tip: 'Langsung tulis slot 1–5 (Sen–Jum), isi posisi tetap (T=1, Q=5), lalu kunci blok berurutan P–S.'
  },
  {
    code: 'EXP27-CPNS-TIU03',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'TIU · Deret Bilangan Bertingkat Aritmetika',
    regulationRef: 'FR TIU Deret Angka CAT BKN 2025–2026',
    difficulty: 'Sedang',
    stem: 'Tentukan dua bilangan berikutnya dari pola deret: 3, 7, 15, 27, 43, 63, ..., ...',
    options: [
      { id: 'A', text: '87 dan 115', score: 5, reason: 'Tepat. Selisih bertingkat +4, +8, +12, +16, +20, +24, +28 sehingga 63 + 24 = 87 dan 87 + 28 = 115.' },
      { id: 'B', text: '85 dan 111', score: 0, reason: 'Kenaikan selisih kelipatan 4, bukan +22.' },
      { id: 'C', text: '87 dan 111', score: 0, reason: 'Suku ketujuh benar 87, tetapi suku kedelapan harus 87 + 28 = 115.' },
      { id: 'D', text: '83 dan 107', score: 0, reason: 'Memakai selisih tetap +20 padahal selisih naik +4 tiap langkah.' },
      { id: 'E', text: '89 dan 119', score: 0, reason: 'Selisih tidak mengikuti kelipatan 4.' }
    ],
    explanation:
      'Hitung selisih antar suku berurutan: 7−3=4, 15−7=8, 27−15=12, 43−27=16, 63−43=20. Pola selisih selalu naik +4. Maka dua selisih berikutnya adalah +24 dan +28: 63 + 24 = 87 dan 87 + 28 = 115.',
    tip: 'Jika deret naik mulus tanpa lompat, langsung tulis selisih lapis pertama (+4, +8, +12, ...).'
  },
  {
    code: 'EXP27-CPNS-TIU04',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'TIU · Soal Cerita Diskon Bertingkat Pengadaan',
    regulationRef: 'FR TIU Numerik Aritmetika Sosial 2025–2026',
    difficulty: 'Sedang',
    stem: 'Sebuah perangkat pemindai arsip berharga Rp1.500.000 memperoleh potongan harga pertama sebesar 20%, lalu dari harga setelah potongan tersebut diberikan tambahan diskon tunai 10%. Harga akhir yang harus dibayar adalah ...',
    options: [
      { id: 'A', text: 'Rp1.080.000', score: 5, reason: 'Tepat. Setelah diskon 20% = Rp1.200.000; setelah diskon tambahan 10% = 0,9 × Rp1.200.000 = Rp1.080.000.' },
      { id: 'B', text: 'Rp1.050.000', score: 0, reason: 'Jebakan klasik menjumlahkan langsung 20% + 10% = 30%.' },
      { id: 'C', text: 'Rp1.100.000', score: 0, reason: 'Kurang tepat dalam menghitung 10% dari Rp1.200.000.' },
      { id: 'D', text: 'Rp1.120.000', score: 0, reason: 'Tidak sesuai hasil perkalian berjenjang 0,8 × 0,9.' },
      { id: 'E', text: 'Rp1.150.000', score: 0, reason: 'Selisih potongan belum dikurangkan secara penuh.' }
    ],
    explanation:
      'Diskon bertingkat tidak boleh dijumlahkan langsung. Harga tahap pertama = 80% × Rp1.500.000 = Rp1.200.000. Harga akhir = 90% × Rp1.200.000 = Rp1.080.000 (diskon efektif 28%, bukan 30%).',
    tip: 'Rumus kilat diskon bertingkat: langsung kalikan persentase bayarnya (0,8 × 0,9 = 0,72 × harga awal).'
  },
  {
    code: 'EXP27-CPNS-TIU05',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'TIU · Perbandingan Kuantitatif Pecahan & Persen',
    regulationRef: 'Kisi-kisi TIU Perbandingan Kuantitatif 2027',
    difficulty: 'Sedang',
    stem: 'Diketahui X adalah 2/3 dari 180, sedangkan Y adalah 35% dari 360. Hubungan yang tepat antara nilai X dan Y adalah ...',
    options: [
      { id: 'A', text: 'X < Y', score: 5, reason: 'Tepat. X = (2/3) × 180 = 120, sedangkan Y = 35% × 360 = 126, sehingga X < Y.' },
      { id: 'B', text: 'X > Y', score: 0, reason: 'Nilai 120 lebih kecil daripada 126.' },
      { id: 'C', text: 'X = Y', score: 0, reason: 'Terdapat selisih 6 poin antara X dan Y.' },
      { id: 'D', text: '2X = Y', score: 0, reason: '2X = 240, tidak sama dengan 126.' },
      { id: 'E', text: 'Hubungan X dan Y tidak dapat ditentukan', score: 0, reason: 'Kedua kuantitas bernilai pasti.' }
    ],
    explanation:
      'Hitung cepat: X = (2/3) × 180 = 2 × 60 = 120. Untuk Y = 35% × 360 = (30% × 360) + (5% × 360) = 108 + 18 = 126. Karena 120 < 126, maka X < Y.',
    tip: 'Pecah persen ganjil menjadi kelipatan 10% + 5% agar hitung mental selesai di bawah 10 detik.'
  },
  {
    code: 'EXP27-CPNS-TKP01',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'TKP · Jejaring Kerja & Koordinasi Lintas Instansi',
    regulationRef: 'KepmenPANRB No. 321/2024 & Kisi-kisi TKP 2027',
    difficulty: 'HOTS',
    stem: 'Tim Anda sedang menyusun dashboard data terpadu bersama dua dinas lain, namun terjadi perbedaan format kolom data sehingga proses integrasi terhambat mendekati tenggat pimpinan. Langkah yang paling efektif Anda lakukan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menginisiasi rapat koordinasi singkat untuk menyepakati kamus data bersama lalu membagi peran penyesuaian format secara jelas.',
        score: 5,
        reason: 'Bobot 5/5. Proaktif membangun kesepakatan standar lintas unit dan kolaborasi terukur agar tenggat tercapai.'
      },
      {
        id: 'B',
        text: 'Mengirimkan surat resmi ke dua dinas tersebut agar segera mengubah format datanya mengikuti standar unit Anda.',
        score: 4,
        reason: 'Bobot 4/5. Tegas dan formal, namun kurang kolaboratif dalam mencari kesepakatan cepat bersama.'
      },
      {
        id: 'C',
        text: 'Mengolah seluruh data dari dua dinas lain secara manual oleh tim Anda sendiri tanpa melibatkan petugas dinas terkait.',
        score: 3,
        reason: 'Bobot 3/5. Inisiatif tinggi tetapi berisiko salah tafsir data dan tidak membangun sinergi kerja.'
      },
      {
        id: 'D',
        text: 'Menunda proses integrasi sambil menunggu arahan tertulis pimpinan mengenai format baku yang wajib dipakai.',
        score: 2,
        reason: 'Bobot 2/5. Pasif menunggu sehingga berisiko melampaui tenggat penyelesaian.'
      },
      {
        id: 'E',
        text: 'Melaporkan kepada pimpinan bahwa keterlambatan proyek disebabkan ketidaksiapan dua dinas mitra tersebut.',
        score: 1,
        reason: 'Bobot 1/5. Menyalahkan mitra kerja merusak jejaring kolaborasi antarinstansi.'
      }
    ],
    explanation:
      'Aspek Jejaring Kerja pada TKP menilai kemampuan membangun komunikasi setara, menyepakati standar bersama, dan memecahkan hambatan lintas instansi tanpa menyalahkan pihak lain.',
    tip: 'Pola skor 5 TKP Jejaring Kerja: Inisiasi koordinasi + sepakati standar bersama + bagi peran adil.'
  },
  {
    code: 'EXP27-CPNS-TKP02',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'TKP · TIK, Keamanan Informasi & Phishing Perkantoran',
    regulationRef: 'UU No. 27/2022 (UU PDP) & Kisi-kisi TKP TIK 2027',
    difficulty: 'HOTS',
    stem: 'Anda menerima surel berlogo instansi pusat yang meminta Anda segera memasukkan kata sandi akun SSO kepegawaian melalui tautan eksternal agar tunjangan tidak terblokir. Tindakan yang paling tepat Anda lakukan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Tidak mengeklik tautan tersebut, memverifikasi alamat pengirim, lalu melaporkan indikasi phishing ke tim keamanan TI instansi.',
        score: 5,
        reason: 'Bobot 5/5. Melindungi kredensial pribadi sekaligus mencegah rekan kerja lain menjadi korban serangan siber.'
      },
      {
        id: 'B',
        text: 'Langsung menghapus surel mencurigakan tersebut dari kotak masuk tanpa membukanya dan melanjutkan pekerjaan rutin.',
        score: 4,
        reason: 'Bobot 4/5. Aman untuk diri sendiri, tetapi belum melaporkan potensi ancaman kepada tim TI untuk proteksi massal.'
      },
      {
        id: 'C',
        text: 'Menanyakan kebenaran surel itu di grup kantor dengan melampirkan tautan lengkap agar rekan lain ikut mengecek.',
        score: 3,
        reason: 'Bobot 3/5. Berniat konfirmasi, namun menyebarkan tautan phishing berisiko diklik rekan kerja.'
      },
      {
        id: 'D',
        text: 'Membuka tautannya melalui ponsel pribadi terlebih dahulu untuk memastikan apakah halaman loginnya tampak resmi.',
        score: 2,
        reason: 'Bobot 2/5. Mengeklik tautan phishing tetap membahayakan keamanan perangkat.'
      },
      {
        id: 'E',
        text: 'Segera mengisi kata sandi akun SSO pada tautan tersebut lalu mengganti sandi di portal resmi setelah selesai.',
        score: 1,
        reason: 'Bobot 1/5. Menyerahkan kredensial dinas langsung membuka akses peretasan sistem instansi.'
      }
    ],
    explanation:
      'Dalam kisi-kisi TKP TIK 2027, ASN wajib menerapkan kesadaran keamanan siber (cyber hygiene): tidak mengeklik tautan phishing, memverifikasi sumber resmi, dan melapor ke tim CSIRT/TI agar seluruh pegawai terlindungi.',
    tip: 'TKP TIK Keamanan Data: Tolak klik + verifikasi sumber resmi + lapor tim TI/keamanan.'
  },
  {
    code: 'EXP27-CPNS-TKP03',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'TKP · Anti-Radikalisme & Penguatan Wawasan Kebangsaan',
    regulationRef: 'KepmenPANRB No. 321/2024 (Subtes TKP Anti-Radikalisme)',
    difficulty: 'HOTS',
    stem: 'Di sela jam istirahat kantor, seorang rekan kerja baru secara rutin mengajak pegawai muda mengikuti kajian tertutup yang terang-terangan menolak dasar negara Pancasila dan menyarankan tidak menghormati bendera saat upacara. Respons terbaik Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menolak ajakan secara tegas, mengingatkan komitmen sumpah ASN terhadap Pancasila, serta melaporkan indikasi intoleransi ke atasan berwenang.',
        score: 5,
        reason: 'Bobot 5/5. Tegas menolak ideologi anti-Pancasila, memberi pengingat konstruktif, dan menempuh jalur pembinaan resmi.'
      },
      {
        id: 'B',
        text: 'Menolak halus ajakan tersebut dan mengingatkan rekan-rekan dekat agar berhati-hati memilih forum diskusi di luar kantor.',
        score: 4,
        reason: 'Bobot 4/5. Menjaga diri dan rekan dekat, namun belum melaporkan potensi penyebaran paham radikal di lingkungan kerja.'
      },
      {
        id: 'C',
        text: 'Menolak ajakan secara pribadi lalu menjaga jarak sepenuhnya dari rekan kerja tersebut dalam kegiatan kantor.',
        score: 3,
        reason: 'Bobot 3/5. Tidak terpengaruh, tetapi membiarkan ajakan tersebut terus menyasar pegawai lain.'
      },
      {
        id: 'D',
        text: 'Menegur rekan tersebut dengan nada tinggi di ruang kerja umum agar seluruh pegawai mengetahui pandangannya.',
        score: 2,
        reason: 'Bobot 2/5. Pendekatan emosional di depan umum berisiko memicu konflik tanpa penyelesaian pembinaan yang tepat.'
      },
      {
        id: 'E',
        text: 'Mengikuti kajian tersebut sekali saja demi menjaga keakraban dengan rekan baru sekaligus mendengar langsung materinya.',
        score: 1,
        reason: 'Bobot 1/5. Ikut serta dalam kegiatan yang jelas menolak Pancasila bertentangan dengan loyalitas ASN.'
      }
    ],
    explanation:
      'TKP Anti-Radikalisme menuntut sikap tegas terhadap ajakan yang menentang Pancasila dan NKRI, disertai langkah pembinaan melalui jalur atasan/unit berwenang agar lingkungan kerja tetap bersih dari paparan radikalisme.',
    tip: 'Pola skor 5 Anti-Radikalisme: Tolak tegas + pegang teguh Pancasila + eskalasi ke jalur pembinaan resmi.'
  },

  // ==========================================================================
  // 2. CPNS - PPPK GURU — 14 SOAL (8 SJT PEDAGOGIK 1–5 · 2 MAN · 2 SOS · 2 WAW)
  // ==========================================================================
  {
    code: 'EXP27-GURU-SJT01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'SJT Guru · Deep Learning (Berkesadaran, Bermakna, Menggembirakan)',
    regulationRef: 'Naskah Akademik Pembelajaran Mendalam Kemendikdasmen 2025–2027',
    difficulty: 'HOTS',
    stem: 'Saat mengajarkan topik perubahan iklim pada siswa SMP, sebagian besar murid hanya menyalin definisi dari buku teks tanpa memahami dampaknya bagi lingkungan sekitar. Penerapan prinsip Pembelajaran Mendalam (Deep Learning) yang paling tepat Anda lakukan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengajak murid menginvestigasi isu sampah dan suhu lokal, mendiskusikan akar penyebabnya, lalu merancang aksi nyata hemat energi di sekolah.',
        score: 5,
        reason: 'Bobot 5/5. Mewujudkan pembelajaran berkesadaran, bermakna, dan aplikatif melalui inkuiri kontekstual serta refleksi aksi.'
      },
      {
        id: 'B',
        text: 'Menayangkan video dokumenter perubahan iklim global lalu meminta murid merangkum poin penting ke dalam buku catatan masing-masing.',
        score: 4,
        reason: 'Bobot 4/5. Meningkatkan visualisasi, namun masih kurang melibatkan pengalaman kontekstual dan transfer aplikasi murid.'
      },
      {
        id: 'C',
        text: 'Menyusun kuis pilihan ganda interaktif berbasis gim daring agar murid antusias menghafal istilah perubahan iklim di kelas.',
        score: 3,
        reason: 'Bobot 3/5. Menyenangkan, tetapi masih berfokus pada hafalan permukaan (surface learning).'
      },
      {
        id: 'D',
        text: 'Menambah latihan soal esai definisi dari buku paket supaya seluruh murid terbiasa menjawab ujian tulis dengan tepat.',
        score: 2,
        reason: 'Bobot 2/5. Hanya memperkuat hafalan tanpa membangun pemahaman mendalam.'
      },
      {
        id: 'E',
        text: 'Meminta murid membaca ulang bab perubahan iklim di rumah lalu langsung mengadakan ulangan harian pada pertemuan berikutnya.',
        score: 1,
        reason: 'Bobot 1/5. Tidak memfasilitasi proses memahami, mengaplikasi, dan merefleksi.'
      }
    ],
    explanation:
      'Kerangka Pembelajaran Mendalam (Deep Learning) Kemendikdasmen 2025–2027 menekankan siklus Memahami → Mengaplikasi → Merefleksi dengan suasana berkesadaran, bermakna, dan menggembirakan yang terhubung ke konteks nyata murid.',
    tip: 'SJT Guru Deep Learning 2027: Pilih strategi inkuiri kontekstual + aplikasi nyata + refleksi, bukan sekadar hafalan/kuis.'
  },
  {
    code: 'EXP27-GURU-SJT02',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'SJT Guru · Asesmen Awal & Teaching at the Right Level (TaRL)',
    regulationRef: 'KepmenPANRB No. 348/2024 & Panduan Pembelajaran Asesmen Kurikulum Merdeka',
    difficulty: 'HOTS',
    stem: 'Hasil asesmen awal di kelas IV SD menunjukkan kemampuan membaca pemahaman murid terbagi tiga tingkat: 6 anak masih mengeja, 16 anak membaca lancar, dan 6 anak sudah mampu menganalisis teks bacaan. Rancangan pembelajaran sesuai pendekatan TaRL adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengelompokkan kegiatan membaca sesuai kesiapan belajar, memberi pendampingan fonik pada kelompok pemula, dan tantangan analisis bagi kelompok mahir.',
        score: 5,
        reason: 'Bobot 5/5. Inti Teaching at the Right Level (TaRL): menyesuaikan layanan ajar berdasarkan tingkat capaian aktual setiap kelompok.'
      },
      {
        id: 'B',
        text: 'Menggunakan teks bacaan standar kelas IV untuk seluruh murid sambil menyisihkan waktu sepuluh menit akhir bagi enam anak pemula.',
        score: 4,
        reason: 'Bobot 4/5. Ada upaya pendampingan tambahan, namun materi inti belum terdiferensiasi sesuai kebutuhan tiga tingkat.'
      },
      {
        id: 'C',
        text: 'Memasangkan murid mahir dengan murid pemula di setiap bangku tanpa menyiapkan lembar kerja bertingkat khusus.',
        score: 3,
        reason: 'Bobot 3/5. Tutor sebaya membantu, tetapi tanpa instrumen terstruktur murid mahir kurang tertantang dan guru lepas kontrol.'
      },
      {
        id: 'D',
        text: 'Menurunkan target bacaan seluruh kelas ke level paling dasar agar enam anak yang masih mengeja tidak tertinggal.',
        score: 2,
        reason: 'Bobot 2/5. Mengorbankan hak berkembang 22 murid lain yang sudah siap melangkah lebih jauh.'
      },
      {
        id: 'E',
        text: 'Tetap mengajar sesuai urutan buku paket kelas IV sambil meminta orang tua enam anak pemula melatih membaca di rumah.',
        score: 1,
        reason: 'Bobot 1/5. Mengabaikan hasil asesmen awal dan melempar tanggung jawab belajar.'
      }
    ],
    explanation:
      'Pendekatan Teaching at the Right Level (TaRL) memanfaatkan asesmen awal untuk menyesuaikan proses dan bahan ajar berdasarkan fase kemampuan aktual murid, bukan semata-mata keseragaman usia atau tingkat kelas.',
    tip: 'SJT Guru TaRL: Kelompokkan sesuai kesiapan aktual + pendampingan intensif pemula + tantangan bagi yang mahir.'
  },
  {
    code: 'EXP27-GURU-SJT03',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'SJT Guru · Pendidikan Inklusif & Akomodasi Layak PDBK',
    regulationRef: 'Permendikbudristek No. 48/2023 tentang Akomodasi yang Layak bagi PDBK',
    difficulty: 'HOTS',
    stem: 'Di kelas Anda terdapat seorang peserta didik penyandang disabilitas penglihatan ringan (low vision) yang sering tertinggal mencatat materi dari papan tulis dan terlihat sungkan bertanya. Tindakan akomodasi layak yang paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menempatkannya di bangku depan, menyediakan bahan ajar cetak huruf besar berkontras tinggi, serta memverifikasi pemahamannya secara berkala.',
        score: 5,
        reason: 'Bobot 5/5. Memberikan akomodasi layak konkret sesuai kebutuhan khusus secara bermartabat dan inklusif.'
      },
      {
        id: 'B',
        text: 'Memindahkan tempat duduknya ke baris paling depan dan membacakan tulisan papan tulis dengan suara lebih lantang.',
        score: 4,
        reason: 'Bobot 4/5. Membantu, tetapi belum menyediakan adaptasi bahan ajar tertulis yang mudah diakses mandiri.'
      },
      {
        id: 'C',
        text: 'Meminta teman sebangkunya meminjamkan buku catatan setiap selesai jam pelajaran agar ia dapat menyalin di rumah.',
        score: 3,
        reason: 'Bobot 3/5. Membebani siswa dan membuat murid PDBK tertinggal saat proses belajar berlangsung.'
      },
      {
        id: 'D',
        text: 'Mengurangi separuh jumlah tugas tertulisnya dibandingkan teman sekelas supaya ia tidak mengalami kelelahan mata.',
        score: 2,
        reason: 'Bobot 2/5. Memangkas target tanpa adaptasi media justru membatasi potensi belajarnya.'
      },
      {
        id: 'E',
        text: 'Menyarankan orang tuanya memindahkan anak tersebut ke sekolah luar biasa agar mendapatkan fasilitas yang lebih sesuai.',
        score: 1,
        reason: 'Bobot 1/5. Bertentangan dengan prinsip pendidikan inklusif dan hak PDBK di sekolah reguler.'
      }
    ],
    explanation:
      'Permendikbudristek No. 48/2023 mewajibkan satuan pendidikan memberi akomodasi layak bagi PDBK, termasuk penyesuaian posisi duduk, media huruf besar/kontras tinggi, serta pendampingan tanpa diskriminasi.',
    tip: 'SJT Guru Inklusif (PDBK): Jangan sarankan pindah ke SLB; hadirkan adaptasi media + posisi belajar + pendampingan setara.'
  },
  {
    code: 'EXP27-GURU-SJT04',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'SJT Guru · Etika Pemanfaatan AI Generatif dalam Tugas Murid',
    regulationRef: 'Panduan Literasi Digital & Etika AI Pendidikan Kemendikdasmen 2026–2027',
    difficulty: 'HOTS',
    stem: 'Anda mendapati beberapa murid SMA menyerahkan esai tugas bahasa Indonesia yang seluruh paragrafnya disalin mentah dari aplikasi kecerdasan buatan (AI) tanpa mampu menjelaskan isinya saat ditanya. Respons pedagogik paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Berdialog reflektif soal kejujuran akademik, mengajarkan cara pakai AI sebagai teman curah gagasan, lalu meminta revisi disertai presentasi lisan.',
        score: 5,
        reason: 'Bobot 5/5. Menguatkan integritas akademik, melatih literasi AI secara etis, dan memastikan pemahaman otentik murid.'
      },
      {
        id: 'B',
        text: 'Mengembalikan tugas tersebut untuk ditulis ulang dengan tangan di kelas agar murid tidak lagi menyalin dari perangkat digital.',
        score: 4,
        reason: 'Bobot 4/5. Mencegah plagiarisme sesaat, namun belum mengajarkan literasi pemanfaatan AI yang bertanggung jawab.'
      },
      {
        id: 'C',
        text: 'Memberi nilai batas minimal lalu memperingatkan seluruh kelas bahwa penggunaan alat bantu digital dilarang pada tugas berikutnya.',
        score: 3,
        reason: 'Bobot 3/5. Melarang total teknologi tanpa edukasi literasi digital kurang adaptif dengan tantangan zaman.'
      },
      {
        id: 'D',
        text: 'Langsung memberi nilai nol permanen dan mengumumkan nama murid tersebut di grup kelas supaya menjadi pelajaran bagi lainnya.',
        score: 2,
        reason: 'Bobot 2/5. Mempermalukan murid di depan umum merusak kepercayaan dan motivasi perbaikan.'
      },
      {
        id: 'E',
        text: 'Tetap menilai esai tersebut apa adanya sesuai kelengkapan struktur tulisan karena hasil akhirnya terbaca rapi dan sistematis.',
        score: 1,
        reason: 'Bobot 1/5. Membiarkan plagiarisme mencederai integritas dan tujuan asesmen otentik.'
      }
    ],
    explanation:
      'Kisi-kisi Guru 2027 menguji literasi AI di kelas: guru tidak bersikap permisif terhadap salin-tempel AI, juga tidak sekadar menghukum, melainkan membina kejujuran akademik, literasi penggunaan AI etis, dan asesmen proses/lisan.',
    tip: 'SJT Guru Etika AI 2027: Edukasi integritas + latih AI sebagai alat bantu berpikir + verifikasi pemahaman otentik.'
  },
  {
    code: 'EXP27-GURU-SJT05',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'SJT Guru · Umpan Balik Asesmen Formatif yang Konstruktif',
    regulationRef: 'FR PPPK Guru 2024–2025 · Standar Penilaian Pendidikan',
    difficulty: 'Sedang',
    stem: 'Seorang siswa terlihat kecewa setelah menerima hasil latihan soal IPA yang masih rendah meskipun ia sudah belajar keras semalaman. Pemberian umpan balik formatif yang paling mendukung pola pikir bertumbuh (growth mindset) adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengapresiasi usahanya, menunjukkan bagian konsep yang sudah benar dan yang perlu diperbaiki, lalu menyusun latihan bertahap bersama.',
        score: 5,
        reason: 'Bobot 5/5. Umpan balik spesifik, menghargai proses belajar, dan langsung menawarkan langkah perbaikan terarah.'
      },
      {
        id: 'B',
        text: 'Memberikan kata penyemangat agar ia tidak putus asa dan menuliskan catatan singkat di lembar kerja untuk belajar lebih teliti.',
        score: 4,
        reason: 'Bobot 4/5. Suportif secara emosional, tetapi belum spesifik menunjukkan titik miskonsepsi dan rencana latihan.'
      },
      {
        id: 'C',
        text: 'Menyerahkan lembar kunci jawaban lengkap kepadanya agar ia memeriksa sendiri bagian mana saja yang keliru di rumah.',
        score: 3,
        reason: 'Bobot 3/5. Membantu koreksi hasil, namun kurang mendampingi perbaikan pemahaman konsep.'
      },
      {
        id: 'D',
        text: 'Membandingkan hasil kerjanya dengan catatan teman yang nilainya tinggi supaya ia mengetahui cara belajar yang efektif.',
        score: 2,
        reason: 'Bobot 2/5. Membandingkan dengan teman lain menurunkan rasa percaya diri siswa.'
      },
      {
        id: 'E',
        text: 'Menyampaikan bahwa bakatnya mungkin lebih kuat di mata pelajaran lain sehingga ia tidak perlu terbebani oleh nilai IPA.',
        score: 1,
        reason: 'Bobot 1/5. Menanamkan pola pikir tetap (fixed mindset) yang membatasi potensi siswa.'
      }
    ],
    explanation:
      'Umpan balik formatif efektif berorientasi growth mindset: mengapresiasi usaha, memetakan kekuatan dan miskonsepsi secara spesifik, lalu menindaklanjuti dengan rencana perbaikan konkret.',
    tip: 'Kunci SJT Umpan Balik Guru: Apresiasi usaha + tunjukkan bagian spesifik yang perlu diperbaiki + langkah tindak lanjut.'
  },
  {
    code: 'EXP27-GURU-SJT06',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'SJT Guru · Pemanfaatan Data Rapor Pendidikan untuk Numerasi',
    regulationRef: 'Kebijakan Perencanaan Berbasis Data & Rapor Pendidikan 2025–2027',
    difficulty: 'HOTS',
    stem: 'Data Rapor Pendidikan sekolah Anda menunjukkan capaian numerasi murid pada domain pengolahan data masih di bawah kompetensi minimum. Langkah paling berdampak yang dapat Anda lakukan sebagai guru mata pelajaran non-matematika adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengintegrasikan aktivitas membaca grafik, tabel, dan perbandingan data nyata sesuai konteks mata pelajaran Anda secara rutin.',
        score: 5,
        reason: 'Bobot 5/5. Numerasi adalah tanggung jawab lintas mata pelajaran yang paling kuat bila diterapkan pada konteks autentik.'
      },
      {
        id: 'B',
        text: 'Mengusulkan penambahan jam bimbingan khusus berhitung bersama guru matematika sebelum pelaksanaan asesmen nasional.',
        score: 4,
        reason: 'Bobot 4/5. Mendukung perbaikan, tetapi belum mengoptimalkan penguatan numerasi lintas pelajaran di kelas sendiri.'
      },
      {
        id: 'C',
        text: 'Menempelkan poster rumus statistika dasar di dinding kelas agar murid terbiasa melihat simbol perhitungan setiap hari.',
        score: 3,
        reason: 'Bobot 3/5. Membantu pengenalan visual, namun tidak melatih penalaran interpretasi data.'
      },
      {
        id: 'D',
        text: 'Memberikan soal latihan hitungan cepat selama lima menit awal pelajaran meskipun tidak berhubungan dengan topik ajar.',
        score: 2,
        reason: 'Bobot 2/5. Hitung mekanis lepas konteks tidak membangun kecakapan numerasi pemecahan masalah.'
      },
      {
        id: 'E',
        text: 'Menyerahkan perbaikan skor numerasi sepenuhnya kepada tim guru matematika agar fokus kurikulum mapel Anda tidak terganggu.',
        score: 1,
        reason: 'Bobot 1/5. Keliru menganggap numerasi hanya tugas guru matematika.'
      }
    ],
    explanation:
      'Dalam kebijakan Rapor Pendidikan dan ANBK/TKA, literasi dan numerasi merupakan kompetensi lintas disiplin. Guru non-matematika berperan besar dengan membiasakan murid menafsirkan grafik, tabel, dan data kontekstual.',
    tip: 'Kisi-kisi Numerasi Lintas Mapel: Integrasikan baca grafik/tabel/data pada konteks mapel sendiri.'
  },
  {
    code: 'EXP27-GURU-SJT07',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'SJT Guru · Penguatan 8 Dimensi Profil Lulusan & Kolaborasi Orang Tua',
    regulationRef: 'Kebijakan Penguatan Karakter & Catur Pusat Pendidikan 2025–2027',
    difficulty: 'Sedang',
    stem: 'Seorang wali murid mengirim pesan bernada kesal di grup WhatsApp orang tua karena menilai tugas projek kolaborasi terlalu merepotkan anak di rumah. Cara komunikasi kemitraan yang paling profesional adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menghubungi wali murid secara pribadi dengan tenang, mendengarkan keluhannya, menjelaskan tujuan belajar projek, serta menyesuaikan porsi pengerjaan di sekolah.',
        score: 5,
        reason: 'Bobot 5/5. Meredam eskalasi di grup publik, menghormati suara orang tua, dan memastikan projek tetap berpusat pada murid di sekolah.'
      },
      {
        id: 'B',
        text: 'Membalas di grup WhatsApp dengan bahasa sopan bahwa tugas projek tersebut merupakan kewajiban kurikulum yang harus diselesaikan bersama.',
        score: 4,
        reason: 'Bobot 4/5. Santun, namun kurang menggali kendala konkret orang tua dan belum mengevaluasi beban rumah.'
      },
      {
        id: 'C',
        text: 'Meminta ketua paguyuban kelas menjelaskan maksud tugas projek tersebut kepada wali murid agar tidak terjadi salah paham.',
        score: 3,
        reason: 'Bobot 3/5. Mengalihkan komunikasi yang seharusnya ditangani langsung oleh guru.'
      },
      {
        id: 'D',
        text: 'Langsung membatalkan tugas projek untuk seluruh kelas dan menggantinya dengan soal latihan buku paket agar semua pihak tenang.',
        score: 2,
        reason: 'Bobot 2/5. Menghilangkan kesempatan belajar kolaboratif tanpa meninjau solusi proporsional.'
      },
      {
        id: 'E',
        text: 'Mengabaikan pesan tersebut di grup agar tidak memperpanjang perdebatan dengan orang tua yang dianggap kurang kooperatif.',
        score: 1,
        reason: 'Bobot 1/5. Mengabaikan keluhan merusak kepercayaan dan kemitraan sekolah–keluarga.'
      }
    ],
    explanation:
      'Kemitraan guru dan orang tua menuntut komunikasi empatik secara personal saat muncul keluhan di grup publik, sekaligus refleksi agar tugas projek dikerjakan dominan di sekolah tanpa membebani orang tua secara berlebihan.',
    tip: 'SJT Komunikasi Wali Murid: Pindahkan ke jalur personal + dengarkan empatik + jelaskan tujuan + sesuaikan porsi secara wajar.'
  },
  {
    code: 'EXP27-GURU-SJT08',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'SJT Guru · Keamanan Fisik & Emosional Saat Praktikum/Aktivitas',
    regulationRef: 'Permendikbudristek No. 46/2023 (PPKSP) & Keselamatan Belajar',
    difficulty: 'Sedang',
    stem: 'Ketika kegiatan praktikum laboratorium IPA berlangsung, dua siswa bercanda saling mendorong di dekat meja berisi larutan kimia dan alat kaca. Tindakan prioritas pertama Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Segera menghentikan aktivitas di meja tersebut, menjauhkan keduanya dari bahan berbahaya, lalu mengingatkan kembali prosedur keselamatan laboratorium.',
        score: 5,
        reason: 'Bobot 5/5. Keselamatan fisik peserta didik selalu menjadi prioritas pertama sebelum pembinaan disiplin.'
      },
      {
        id: 'B',
        text: 'Menegur keduanya dari depan kelas dengan suara lantang agar langsung berhenti bercanda sebelum ada alat yang pecah.',
        score: 4,
        reason: 'Bobot 4/5. Cepat memperingatkan, namun lebih aman memastikan jarak fisik mereka dari bahan kimia secara langsung.'
      },
      {
        id: 'C',
        text: 'Meminta ketua kelompok keduanya mencatat nama mereka untuk diberikan pengurangan nilai sikap seusai praktikum.',
        score: 3,
        reason: 'Bobot 3/5. Terlambat mencegah potensi kecelakaan kerja yang sedang berlangsung.'
      },
      {
        id: 'D',
        text: 'Menunggu selesai menjelaskan petunjuk percobaan baru menghampiri meja kedua siswa tersebut untuk menasihatinya.',
        score: 2,
        reason: 'Bobot 2/5. Menunda intervensi di dekat bahan kimia sangat membahayakan keselamatan.'
      },
      {
        id: 'E',
        text: 'Membiarkan dulu karena keduanya biasanya hanya bergurau sebentar dan belum memecahkan peralatan apa pun.',
        score: 1,
        reason: 'Bobot 1/5. Lalai terhadap kewajiban perlindungan keselamatan murid.'
      }
    ],
    explanation:
      'Dalam prinsip keselamatan satuan pendidikan, pencegahan bahaya fisik adalah prioritas absolut: hentikan risiko segera, amankan posisi murid dari bahan berbahaya, lalu tegakkan kembali kesepakatan K3 laboratorium.',
    tip: 'SJT Keselamatan Murid: Selalu utamakan aksi pengamanan fisik langsung sebelum sanksi atau teori.'
  },
  {
    code: 'EXP27-GURU-MAN01',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Manajerial Guru · Pengambilan Keputusan & Manajemen Konflik Tim',
    regulationRef: 'PermenPANRB No. 38/2017 & KepmenPANRB No. 348/2024 (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Dalam rapat persiapan ujian sekolah, dua koordinator mata pelajaran bersitegang mengenai jadwal penggunaan laboratorium komputer karena jadwal ujian mereka bentrok. Sebagai ketua panitia, tindakan terbaik Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Memfasilitasi keduanya melihat kapasitas perangkat dan menyusun skema sesi bergilir yang adil sesuai jumlah peserta tiap mapel.',
        score: 4,
        reason: 'Bobot 4/4. Objektif berbasis data, menengahi konflik secara konstruktif, dan menghasilkan solusi menang-menang.'
      },
      {
        id: 'B',
        text: 'Memutuskan jadwal melalui undian terbuka di ruang rapat agar tidak ada pihak yang merasa diistimewakan.',
        score: 3,
        reason: 'Bobot 3/4. Netral, namun belum mempertimbangkan rasionalitas kapasitas ruang dan jumlah peserta.'
      },
      {
        id: 'C',
        text: 'Menyerahkan keputusan sepenuhnya kepada kepala sekolah karena kedua koordinator sama-sama senior.',
        score: 2,
        reason: 'Bobot 2/4. Menghindari tanggung jawab pengambilan keputusan sebagai ketua panitia.'
      },
      {
        id: 'D',
        text: 'Menunda rapat hingga kedua koordinator sepakat sendiri di luar forum agar suasana tidak memanas.',
        score: 1,
        reason: 'Bobot 1/4. Membiarkan masalah berlarut dan menghambat kesiapan jadwal ujian.'
      }
    ],
    explanation:
      'Kompetensi Manajerial Pengambilan Keputusan menuntut ketua tim menyelesaikan konflik berbasis data objektif (kapasitas ruang & jumlah peserta) secara adil dan terukur, bukan melempar tanggung jawab.',
    tip: 'Manajerial PPPK (4 Opsi, Maks 4): Pilih solusi objektif berbasis data + fasilitasi musyawarah adil.'
  },
  {
    code: 'EXP27-GURU-MAN02',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Manajerial Guru · Orientasi pada Hasil & Pengembangan Diri',
    regulationRef: 'PermenPANRB No. 38/2017 · Kompetensi Mengelola Perubahan (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Sekolah menetapkan sistem perencanaan dan refleksi kinerja guru berbasis platform digital baru mulai semester ini. Langkah paling tepat Anda lakukan agar target kinerja tercapai optimal adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mempelajari panduan sistem baru secara mandiri, menyusun target ajar terukur, lalu berbagi praktik baik di komunitas belajar sekolah.',
        score: 4,
        reason: 'Bobot 4/4. Adaptif terhadap perubahan, berorientasi hasil terukur, sekaligus menggerakkan rekan sejawat.'
      },
      {
        id: 'B',
        text: 'Mengikuti sosialisasi resmi sekolah dan langsung mengisi seluruh format perencanaan sesuai tenggat waktu yang ditetapkan.',
        score: 3,
        reason: 'Bobot 3/4. Patuh dan tertib tenggat, namun belum berperan mendorong pembelajaran kolektif rekan kerja.'
      },
      {
        id: 'C',
        text: 'Menunggu contoh pengisian dari rekan sejawat yang sudah selesai lebih dulu supaya tidak melakukan kesalahan input.',
        score: 2,
        reason: 'Bobot 2/4. Cenderung pasif menunggu inisiatif orang lain.'
      },
      {
        id: 'D',
        text: 'Tetap memakai format dokumen lama terlebih dahulu sampai sistem baru terbukti berjalan tanpa kendala teknis.',
        score: 1,
        reason: 'Bobot 1/4. Resisten terhadap perubahan kebijakan organisasi.'
      }
    ],
    explanation:
      'Kompetensi Mengelola Perubahan dan Pengembangan Diri pada level tertinggi ditunjukkan oleh inisiatif adaptasi cepat, penetapan target terukur, dan kesediaan berbagi pengetahuan kepada komunitas kerja.',
    tip: 'Manajerial Perubahan: Inisiatif pelajari cepat + eksekusi terukur + tularkan ke tim.'
  },
  {
    code: 'EXP27-GURU-SOS01',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Sosiokultural Guru · Perekat Bangsa di Kelas Multikultural',
    regulationRef: 'PermenPANRB No. 38/2017 · Kompetensi Perekat Bangsa (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Seorang siswa pindahan dari luar provinsi kerap ditertawakan logat bicaranya oleh beberapa teman sekelas sehingga ia enggan maju presentasi. Langkah terbaik Anda sebagai pendidik adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menguatkan rasa percaya diri siswa tersebut, menegur ejekan secara edukatif, dan mengangkat kekayaan bahasa daerah dalam pembelajaran kelas.',
        score: 4,
        reason: 'Bobot 4/4. Aktif melindungi keberagaman, membina empati kelas, dan mengubah perbedaan menjadi kekuatan belajar.'
      },
      {
        id: 'B',
        text: 'Menegur siswa yang mengejek saat itu juga dan meminta seluruh kelas menghormati teman baru tanpa membeda-bedakan.',
        score: 3,
        reason: 'Bobot 3/4. Tegas menghentikan ejekan, namun belum membangun apresiasi budaya secara berkelanjutan.'
      },
      {
        id: 'C',
        text: 'Menyarankan siswa pindahan tersebut berlatih berbicara menggunakan logat setempat agar lebih cepat diterima teman sekelas.',
        score: 2,
        reason: 'Bobot 2/4. Membebankan penyesuaian sepihak pada korban tanpa mendidik sikap inklusif kelas.'
      },
      {
        id: 'D',
        text: 'Memberikan keringanan kepada siswa baru itu untuk tidak perlu tampil presentasi lisan sampai ia merasa nyaman.',
        score: 1,
        reason: 'Bobot 1/4. Tidak menyelesaikan akar diskriminasi dan membatasi partisipasi siswa.'
      }
    ],
    explanation:
      'Kompetensi Sosiokultural Perekat Bangsa menuntut ASN tidak sekadar melarang ejekan, melainkan aktif menumbuhkan penghargaan terhadap keragaman bahasa dan budaya di lingkungan sekolah.',
    tip: 'Sosiokultural PPPK (4 Opsi): Pilih aksi aktif yang merawat keberagaman dan empati lintas latar belakang.'
  },
  {
    code: 'EXP27-GURU-SOS02',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Sosiokultural Guru · Inklusivitas Kegiatan Sekolah & Toleransi',
    regulationRef: 'Kisi-kisi Sosiokultural CAT BKN 2025–2027 (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Anda ditugaskan mengoordinasikan kegiatan pentas seni sekolah yang melibatkan murid dari beragam agama dan latar belakang ekonomi. Pertimbangan utama dalam merancang kegiatan agar inklusif adalah ...',
    options: [
      {
        id: 'A',
        text: 'Memilih jadwal yang menghormati waktu ibadah semua agama, biaya nol rupiah bagi murid, serta ruang tampil setara bagi ragam budaya.',
        score: 4,
        reason: 'Bobot 4/4. Menjamin keadilan akses ekonomi, toleransi beragama, dan kesetaraan ekspresi budaya.'
      },
      {
        id: 'B',
        text: 'Menetapkan jadwal di hari libur nasional dan meminta iuran sukarela dari orang tua untuk menyewa kostum seragam.',
        score: 3,
        reason: 'Bobot 3/4. Cukup baik, tetapi tetap berpotensi menimbulkan kecanggungan sosial bagi keluarga kurang mampu.'
      },
      {
        id: 'C',
        text: 'Menyerahkan konsep acara sepenuhnya kepada pengurus OSIS agar sesuai minat sebagian besar murid.',
        score: 2,
        reason: 'Bobot 2/4. Tanpa pendampingan inklusivitas, kebutuhan kelompok minoritas rentan terabaikan.'
      },
      {
        id: 'D',
        text: 'Membatasi peserta pentas seni hanya bagi murid yang mampu menyediakan perlengkapan tampil secara mandiri.',
        score: 1,
        reason: 'Bobot 1/4. Diskriminatif berdasarkan kemampuan ekonomi.'
      }
    ],
    explanation:
      'Kepekaan terhadap perbedaan budaya dan sosial-ekonomi diwujudkan melalui rancangan kegiatan sekolah yang ramah seluruh keyakinan, bebas hambatan biaya, dan memberi panggung setara bagi semua murid.',
    tip: 'Sosiokultural: Pastikan keputusan ramah seluruh keyakinan, latar budaya, dan kondisi ekonomi.'
  },
  {
    code: 'EXP27-GURU-WAW01',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Wawancara Guru · Integritas Penilaian & Penolakan Gratifikasi',
    regulationRef: 'KepmenPANRB No. 348/2024 · Wawancara Integritas & Moralitas (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Menjelang pembagian rapor kenaikan kelas, seorang orang tua siswa datang membawa bingkisan bernilai mahal dan meminta Anda menaikkan nilai anaknya agar memenuhi syarat masuk jalur prestasi. Sikap berintegritas Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menolak bingkisan secara santun namun tegas, menjelaskan bahwa nilai berbasis capaian objektif, dan menawarkan jadwal remedial sesuai aturan.',
        score: 4,
        reason: 'Bobot 4/4. Menjaga integritas mutlak tanpa kompromi, tetap santun, serta memberi solusi perbaikan belajar yang sah.'
      },
      {
        id: 'B',
        text: 'Menolak bingkisan tersebut dan langsung mengakhiri pertemuan agar tidak muncul salah tafsir dari rekan guru lain.',
        score: 3,
        reason: 'Bobot 3/4. Berintegritas menolak gratifikasi, namun belum memberikan edukasi konstruktif kepada orang tua.'
      },
      {
        id: 'C',
        text: 'Menerima bingkisan sekadar menghormati tamu, tetapi tetap memberikan nilai asli siswa apa adanya pada rapor.',
        score: 2,
        reason: 'Bobot 2/4. Menerima pemberian terkait jabatan tetap melanggar kode etik dan aturan gratifikasi.'
      },
      {
        id: 'D',
        text: 'Menyetujui menaikkan sedikit nilai siswa demi menjaga hubungan baik dengan orang tua tanpa menerima bingkisannya.',
        score: 1,
        reason: 'Bobot 1/4. Memanipulasi nilai mencederai kejujuran akademik dan keadilan bagi siswa lain.'
      }
    ],
    explanation:
      'Wawancara PPPK (10 soal, 10 menit, skala 1–4) mengukur Integritas dan Moralitas. Penolakan gratifikasi harus dilakukan tegas dan santun, disertai komitmen penilaian objektif dan opsi perbaikan sesuai prosedur resmi.',
    tip: 'Wawancara Integritas (Skala 1–4): Tolak pemberian secara tegas & santun + pegang objektivitas + tawarkan prosedur resmi.'
  },
  {
    code: 'EXP27-GURU-WAW02',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Wawancara Guru · Komitmen Pengabdian & Penempatan Daerah 3T',
    regulationRef: 'Kisi-kisi Wawancara PPPK Guru 2026–2027 (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Jika setelah lulus seleksi PPPK Anda ditempatkan di sekolah negeri pelosok dengan keterbatasan sinyal internet dan akses transportasi, bagaimana sikap serta langkah awal Anda?',
    options: [
      {
        id: 'A',
        text: 'Menerima penempatan dengan penuh tanggung jawab, beradaptasi dengan budaya warga setempat, dan merancang media ajar kontekstual tanpa bergantung internet.',
        score: 4,
        reason: 'Bobot 4/4. Menunjukkan komitmen pengabdian ASN yang tulus, ketangguhan adaptasi, dan kreativitas melayani murid.'
      },
      {
        id: 'B',
        text: 'Menjalani penempatan sesuai masa kontrak sambil rutin mengajukan usulan perbaikan sarana jaringan kepada dinas pendidikan.',
        score: 3,
        reason: 'Bobot 3/4. Bertanggung jawab, namun kurang menonjolkan solusi kreatif langsung di kelas.'
      },
      {
        id: 'C',
        text: 'Menerima penugasan sementara waktu sambil mencari informasi peluang mutasi ke sekolah terdekat dari domisili keluarga.',
        score: 2,
        reason: 'Bobot 2/4. Komitmen pengabdian di lokasi penempatan masih rendah.'
      },
      {
        id: 'D',
        text: 'Meminta peninjauan ulang lokasi penempatan sebelum menandatangani perjanjian kerja karena kendala sarana.',
        score: 1,
        reason: 'Bobot 1/4. Tidak siap memenuhi kesanggupan penempatan sebagai aparatur negara.'
      }
    ],
    explanation:
      'Soal Wawancara komitmen pengabdian menilai kesediaan melayani di mana pun ditugaskan, berbaur dengan masyarakat, dan tetap menghadirkan pembelajaran bermutu di tengah keterbatasan fasilitas.',
    tip: 'Wawancara Komitmen Pengabdian: Terima penuh tanggung jawab + adaptasi lokal + solusi kreatif tanpa mengeluh.'
  },

  // ==========================================================================
  // 3. CPNS - PPPK NAKES — 14 SOAL (8 TEKNIS +5/0 · 2 MAN · 2 SOS · 2 WAW)
  // ==========================================================================
  {
    code: 'EXP27-NAKES-TEK01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Teknis Nakes · UU Kesehatan 17/2023 (STR Seumur Hidup & SIP Berbasis SKP)',
    regulationRef: 'UU No. 17/2023 tentang Kesehatan (FR PPPK Nakes 2025–2026)',
    difficulty: 'Sedang',
    stem: 'Sesuai pembaruan regulasi dalam Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan, ketentuan masa berlaku Surat Tanda Registrasi (STR) dan syarat perpanjangan Surat Izin Praktik (SIP) bagi tenaga medis serta tenaga kesehatan adalah ...',
    options: [
      {
        id: 'A',
        text: 'STR berlaku seumur hidup, sedangkan SIP berlaku lima tahun dan diperpanjang melalui pemenuhan kecukupan SKP serta tempat praktik.',
        score: 5,
        reason: 'Tepat. UU No. 17/2023 menetapkan STR berlaku seumur hidup dan SIP diperpanjang setiap 5 tahun dengan pemenuhan SKP.'
      },
      {
        id: 'B',
        text: 'STR wajib diperpanjang setiap lima tahun dengan rekomendasi organisasi profesi, sedangkan SIP berlaku seumur hidup.',
        score: 0,
        reason: 'Terbalik. Dalam UU 17/2023 justru STR berlaku seumur hidup dan SIP diperpanjang tiap 5 tahun.'
      },
      {
        id: 'C',
        text: 'Baik STR maupun SIP berlaku seumur hidup tanpa kewajiban pemenuhan Satuan Kredit Profesi berkala.',
        score: 0,
        reason: 'SIP tetap memiliki masa berlaku 5 tahun dan mensyaratkan pemenuhan kecukupan SKP.'
      },
      {
        id: 'D',
        text: 'STR dan SIP sama-sama diperpanjang setiap tiga tahun sekali melalui uji kompetensi ulang nasional.',
        score: 0,
        reason: 'Tidak sesuai ketentuan masa berlaku pada UU Kesehatan No. 17/2023.'
      },
      {
        id: 'E',
        text: 'STR hanya berlaku selama masa kontrak PPPK di faskes pemerintah dan gugur otomatis saat mutasi.',
        score: 0,
        reason: 'STR berlaku seumur hidup dan tidak terikat masa kontrak tempat kerja.'
      }
    ],
    explanation:
      'UU No. 17 Tahun 2023 tentang Kesehatan menyederhanakan perizinan tenaga medis/kesehatan: STR kini berlaku seumur hidup (terbit lewat Konsil), sementara SIP berlaku 5 tahun dan diperpanjang melalui pemenuhan kecukupan SKP tanpa syarat rekomendasi organisasi profesi.',
    tip: 'FR Wajib Nakes UU 17/2023: STR = Seumur hidup | SIP = 5 tahun + cukup SKP (tanpa rekomendasi OP).'
  },
  {
    code: 'EXP27-NAKES-TEK02',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'Teknis Nakes · SKP 2 Komunikasi Efektif (SBAR & TBaK)',
    regulationRef: 'Permenkes No. 11/2017 tentang Keselamatan Pasien (FR Nakes 2025)',
    difficulty: 'Sedang',
    stem: 'Saat menerima instruksi terapi obat secara lisan melalui telepon dari dokter jaga pada malam hari, langkah verifikasi komunikasi efektif yang wajib dilakukan perawat sesuai Sasaran Keselamatan Pasien ke-2 (SKP 2) adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menulis instruksi di rekam medis, membacakan ulang lengkap termasuk ejaan obat LASA, lalu meminta konfirmasi dokter (TBaK).',
        score: 5,
        reason: 'Tepat. Protokol TBaK (Tulis, Baca ulang, Konfirmasi kembali) mencegah kesalahan instruksi verbal.'
      },
      {
        id: 'B',
        text: 'Langsung menyiapkan dan memberikan obat kepada pasien agar cepat, lalu mencatat instruksi setelah shift berakhir.',
        score: 0,
        reason: 'Melanggar prinsip verifikasi TBaK dan berisiko tinggi menimbulkan medication error.'
      },
      {
        id: 'C',
        text: 'Merekam percakapan telepon di ponsel pribadi tanpa perlu membacakan ulang dosis kepada dokter pengirim instruksi.',
        score: 0,
        reason: 'Tidak menggantikan kewajiban baca ulang dan konfirmasi langsung serta berisiko privasi pasien.'
      },
      {
        id: 'D',
        text: 'Meminta keluarga pasien ikut mendengarkan sambungan telepon sebagai saksi pemberian obat injeksi.',
        score: 0,
        reason: 'Bukan prosedur standar verifikasi klinis SKP 2.'
      },
      {
        id: 'E',
        text: 'Menunda seluruh terapi darurat sampai dokter jaga datang langsung menandatangani resep keesokan paginya.',
        score: 0,
        reason: 'Penundaan terapi darurat membahayakan pasien; instruksi verbal sah dilakukan dengan TBaK dan stempel verifikasi ≤24 jam.'
      }
    ],
    explanation:
      'SKP 2 (Peningkatan Komunikasi Efektif) mewajibkan metode SBAR saat melapor kondisi pasien dan TBaK (Tulis, Baca ulang/Read-back, Konfirmasi kembali) saat menerima perintah lisan/telepon, dilengkapi konfirmasi tanda tangan dokter dalam 1×24 jam.',
    tip: 'Hafalan SKP 2 Nakes: Lapor kondisi = SBAR | Terima instruksi telepon = TBaK (Tulis–Baca–Konfirmasi).'
  },
  {
    code: 'EXP27-NAKES-TEK03',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Teknis Nakes · Bantuan Hidup Dasar (RJP Dewasa Standar AHA)',
    regulationRef: 'Pedoman BHD/RJP AHA & FR Kegawatdaruratan Nakes 2025–2026',
    difficulty: 'Sedang',
    stem: 'Seorang pasien dewasa ditemukan tidak sadar, tidak bernapas normal, dan nadi karotis tidak teraba dalam 10 detik. Kualitas kompresi dada Resusitasi Jantung Paru (RJP) berkualitas tinggi menurut pedoman AHA adalah ...',
    options: [
      {
        id: 'A',
        text: 'Kecepatan 100–120 kali per menit, kedalaman 5–6 cm, recoil dada penuh, dan rasio kompresi–ventilasi 30:2.',
        score: 5,
        reason: 'Tepat. Standar High-Quality CPR dewasa: 100–120x/menit, kedalaman 5–6 cm, complete chest recoil, minim interupsi, rasio 30:2.'
      },
      {
        id: 'B',
        text: 'Kecepatan 80–100 kali per menit, kedalaman 3–4 cm, tanpa jeda ventilasi, dan rasio 15:2 untuk satu penolong.',
        score: 0,
        reason: 'Terlalu lambat dan terlalu dangkal; rasio 15:2 hanya untuk 2 penolong pada anak/bayi.'
      },
      {
        id: 'C',
        text: 'Kecepatan 120–140 kali per menit, kedalaman lebih dari 7 cm, dengan jeda kompresi 15 detik tiap siklus.',
        score: 0,
        reason: 'Kedalaman >6 cm berisiko cedera toraks dan jeda kompresi >10 detik menurunkan perfusi koroner.'
      },
      {
        id: 'D',
        text: 'Kecepatan 60–80 kali per menit, kedalaman 4–5 cm, didahului pemberian dua napas bantuan sebelum kompresi.',
        score: 0,
        reason: 'Algoritma AHA menggunakan C-A-B (Compression first), bukan A-B-C, serta kecepatan wajib 100–120/menit.'
      },
      {
        id: 'E',
        text: 'Kecepatan 100–120 kali per menit, kedalaman 2–3 cm, dan rasio 5:1 sambil menunggu tim medis lanjutan.',
        score: 0,
        reason: 'Kedalaman 2–3 cm tidak memadai untuk perfusi pasien dewasa dan rasio 5:1 keliru.'
      }
    ],
    explanation:
      'Kunci High-Quality CPR dewasa (AHA): urutan C-A-B, kecepatan kompresi 100–120x/menit, kedalaman 5–6 cm (2–2,4 inci), recoil dada penuh, interupsi <10 detik, dan rasio 30 kompresi : 2 ventilasi.',
    tip: 'Angka emas RJP Dewasa: 100–120/menit · 5–6 cm · Recoil penuh · Rasio 30:2 · Urutan C-A-B.'
  },
  {
    code: 'EXP27-NAKES-TEK04',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Teknis Nakes · Integrasi Layanan Primer (ILP 5 Klaster Puskesmas)',
    regulationRef: 'KMK No. HK.01.07/MENKES/2015/2023 tentang ILP (Kisi-kisi 2026–2027)',
    difficulty: 'HOTS',
    stem: 'Dalam transformasi layanan primer berbasis siklus hidup (ILP) di Puskesmas, pembagian klaster pelayanan yang tepat untuk menangani ibu hamil, bersalin, nifas, balita, anak prasekolah, serta remaja berada pada ...',
    options: [
      {
        id: 'A',
        text: 'Klaster 2 (Kesehatan Ibu dan Anak) yang melayani siklus hidup ibu hingga remaja.',
        score: 5,
        reason: 'Tepat. Klaster 1 Manajemen, Klaster 2 Ibu & Anak, Klaster 3 Usia Dewasa & Lansia, Klaster 4 Penanggulangan Penyakit Menular, Klaster 5 Lintas Klaster.'
      },
      {
        id: 'B',
        text: 'Klaster 1 (Manajemen Puskesmas) yang menaungi seluruh pelayanan poli KIA dan remaja.',
        score: 0,
        reason: 'Klaster 1 berfokus pada manajemen ketatausahaan, sumber daya, mutu, dan sistem informasi Puskesmas.'
      },
      {
        id: 'C',
        text: 'Klaster 3 (Kesehatan Usia Dewasa dan Lanjut Usia) yang mencakup seluruh pelayanan keluarga.',
        score: 0,
        reason: 'Klaster 3 khusus untuk sasaran usia dewasa/produktif dan lanjut usia.'
      },
      {
        id: 'D',
        text: 'Klaster 4 (Penanggulangan Penyakit Menular) karena berkaitan dengan imunisasi dasar balita.',
        score: 0,
        reason: 'Klaster 4 berfokus pada pencegahan, kewaspadaan dini, dan respons penyakit menular serta kesehatan lingkungan.'
      },
      {
        id: 'E',
        text: 'Klaster 5 (Lintas Klaster) karena mencakup pemeriksaan laboratorium dan kegawatdaruratan ibu.',
        score: 0,
        reason: 'Klaster 5 adalah layanan penunjang lintas klaster seperti UGD, farmasi, laboratorium, dan rawat inap.'
      }
    ],
    explanation:
      'Struktur 5 Klaster ILP Puskesmas (KMK 2015/2023): Klaster 1 = Manajemen; Klaster 2 = Ibu dan Anak (bumil, bulin, bufas, bayi, balita, prasekolah, usia sekolah & remaja); Klaster 3 = Usia Dewasa & Lansia; Klaster 4 = Penanggulangan Penyakit Menular; Klaster 5 = Lintas Klaster (UGD, Farmasi, Lab, Rawat Inap).',
    tip: 'Hafalan 5 Klaster ILP: 1 Manajemen · 2 Ibu-Anak-Remaja · 3 Dewasa-Lansia · 4 Penyakit Menular · 5 Lintas Klaster.'
  },
  {
    code: 'EXP27-NAKES-TEK05',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'Teknis Nakes · PPI 5 Moments Cuci Tangan WHO & Pengelolaan Limbah Medis',
    regulationRef: 'Permenkes No. 27/2017 (PPI) & PermenLHK P.56/2015 (FR Nakes 2025)',
    difficulty: 'Sedang',
    stem: 'Pada pemilahan limbah medis padat di fasilitas pelayanan kesehatan sesuai kode warna kantong standar, limbah infeksius (seperti kasa berdarah dan sarung tangan terkontaminasi) serta limbah sitotoksik masing-masing dibuang ke kantong berwarna ...',
    options: [
      {
        id: 'A',
        text: 'Kuning untuk limbah infeksius dan ungu untuk limbah sitotoksik.',
        score: 5,
        reason: 'Tepat. Kode warna baku: Kuning = infeksius/patologis, Ungu = sitotoksik, Cokelat = farmasi/kimia, Merah = radioaktif, Hitam = domestik non-medis.'
      },
      {
        id: 'B',
        text: 'Merah untuk limbah infeksius dan kuning untuk limbah sitotoksik.',
        score: 0,
        reason: 'Kantong merah diperuntukkan bagi limbah radioaktif, bukan limbah infeksius.'
      },
      {
        id: 'C',
        text: 'Kuning untuk limbah infeksius dan hitam untuk limbah sitotoksik.',
        score: 0,
        reason: 'Kantong hitam khusus untuk sampah domestik non-medis.'
      },
      {
        id: 'D',
        text: 'Cokelat untuk limbah infeksius dan ungu untuk limbah sitotoksik.',
        score: 0,
        reason: 'Kantong cokelat khusus untuk limbah farmasi/bahan kimia kedaluwarsa.'
      },
      {
        id: 'E',
        text: 'Ungu untuk limbah infeksius dan kuning untuk limbah benda tajam.',
        score: 0,
        reason: 'Limbah benda tajam wajib masuk safety box tahan tusuk, bukan kantong plastik biasa.'
      }
    ],
    explanation:
      'Kode warna pemilahan limbah faskes: Kuning = Infeksius/Patologis; Ungu = Sitotoksik; Cokelat = Farmasi/Kimia; Merah = Radioaktif; Hitam = Domestik/Non-infeksius; Safety Box = Benda tajam/jarum.',
    tip: 'Hafalan kilat limbah medis: Kuning=Infeksius · Ungu=Sitotoksik · Cokelat=Farmasi · Merah=Radioaktif · Hitam=Domestik.'
  },
  {
    code: 'EXP27-NAKES-TEK06',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Teknis Nakes · Intervensi Spesifik Stunting & 1000 HPK',
    regulationRef: 'Perpres No. 72/2021 tentang Percepatan Penurunan Stunting',
    difficulty: 'Sedang',
    stem: 'Dalam kerangka Perpres No. 72 Tahun 2021 tentang Percepatan Penurunan Stunting, manakah kelompok kegiatan yang termasuk INTERVENSI SPESIFIK sektor kesehatan pada periode 1000 Hari Pertama Kehidupan (HPK)?',
    options: [
      {
        id: 'A',
        text: 'Pemberian tablet tambah darah remaja putri/ibu hamil, promosi ASI eksklusif, MP-ASI kaya protein hewani, dan pemantauan tumbuh kembang.',
        score: 5,
        reason: 'Tepat. Intervensi spesifik menyasar langsung penyebab gizi dan infeksi pada ibu hamil, menyusui, dan balita (sektor kesehatan).'
      },
      {
        id: 'B',
        text: 'Pembangunan sarana air bersih pedesaan, penyediaan jamban sehat keluarga, dan perluasan jaminan bantuan sosial pangan.',
        score: 0,
        reason: 'Air bersih, sanitasi, dan bansos termasuk Intervensi Sensitif (lintas sektor di luar layanan klinis langsung).'
      },
      {
        id: 'C',
        text: 'Peningkatan akses pendidikan anak usia dini, pelatihan wirausaha keluarga, dan sertifikasi lahan pertanian desa.',
        score: 0,
        reason: 'Merupakan program dukungan sosial ekonomi (intervensi sensitif/umum), bukan intervensi spesifik kesehatan.'
      },
      {
        id: 'D',
        text: 'Pengadaan kendaraan operasional posyandu, renovasi balai desa, dan pemasangan papan informasi kependudukan.',
        score: 0,
        reason: 'Sarana fisik desa bukan intervensi gizi spesifik.'
      },
      {
        id: 'E',
        text: 'Pemberian subsidi bahan bakar nelayan dan pembangunan jalan penghubung antar kecamatan.',
        score: 0,
        reason: 'Infrastruktur umum bukan bagian intervensi gizi spesifik 1000 HPK.'
      }
    ],
    explanation:
      'Bedakan dua pilar penurunan stunting: Intervensi Spesifik dilakukan sektor kesehatan langsung ke sasaran (TTD, ANC minimal 6 kali, ASI eksklusif, MP-ASI protein hewani, imunisasi, tata laksana gizi kurang); Intervensi Sensitif dilakukan lintas sektor (air bersih, sanitasi, bansos, KB, ketahanan pangan).',
    tip: 'FR Stunting Nakes: Spesifik = langsung ke tubuh/gizi/klinis ibu & anak | Sensitif = lingkungan, air bersih, sanitasi, bansos.'
  },
  {
    code: 'EXP27-NAKES-TEK07',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Teknis Nakes · Kegawatdaruratan Syok Anafilaktik Pasca Imunisasi/Obat',
    regulationRef: 'Pedoman Penanganan KIPI & Kegawatdaruratan Klinis Kemenkes',
    difficulty: 'HOTS',
    stem: 'Sepuluh menit setelah penyuntikan antibiotik intravena, seorang pasien mengeluh sesak napas mendadak, suara serak (stridor), urtikaria menyeluruh, dan tekanan darah turun menjadi 78/50 mmHg. Terapi farmakologis lini pertama yang paling prioritas diberikan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Injeksi Epinefrin (Adrenalin) 1:1000 secara intramuskular pada paha anterolateral segera diikuti oksigenasi dan cairan kristaloid.',
        score: 5,
        reason: 'Tepat. Epinefrin IM paha anterolateral (vastus lateralis) adalah obat lini pertama penyelamat nyawa pada syok anafilaktik.'
      },
      {
        id: 'B',
        text: 'Pemberian antihistamin oral dan kortikosteroid tablet lalu mengobservasi pasien selama tiga puluh menit di ruang tunggu.',
        score: 0,
        reason: 'Antihistamin dan steroid adalah terapi tambahan onset lambat, tidak boleh menunda Epinefrin IM pada syok anafilaktik.'
      },
      {
        id: 'C',
        text: 'Pemberian salep hidrokortison topikal pada area ruam kulit sambil memasang kompres dingin di leher pasien.',
        score: 0,
        reason: 'Tidak mengatasi obstruksi jalan napas dan kolaps hemodinamik.'
      },
      {
        id: 'D',
        text: 'Pemberian parasetamol infus cepat untuk meredakan reaksi inflamasi sebelum mengevaluasi jalan napas pasien.',
        score: 0,
        reason: 'Parasetamol bukan terapi syok anafilaktik.'
      },
      {
        id: 'E',
        text: 'Memposisikan pasien duduk tegak penuh sambil menunggu hasil pemeriksaan laboratorium darah lengkap keluar.',
        score: 0,
        reason: 'Pasien hipotensi berat harus dibaringkan (posisi syok/tungkai sedikit ditinggikan) dan ditangani segera tanpa menunggu lab.'
      }
    ],
    explanation:
      'Syok anafilaktik adalah kegawatdaruratan mengancam nyawa (obstruksi saluran napas + hipotensi). Terapi lini pertama mutlak adalah Epinefrin (Adrenalin) 1:1000 intramuskular di sepertiga tengah paha anterolateral, diikuti manajemen jalan napas, oksigen, dan resusitasi cairan.',
    tip: 'Hafalan klinis wajib: Syok Anafilaktik = Epinefrin (Adrenalin) 1:1000 IM paha anterolateral DULU, baru lainnya!'
  },
  {
    code: 'EXP27-NAKES-TEK08',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Teknis Nakes · Rekam Medis Elektronik (RME) & Integrasi SATUSEHAT',
    regulationRef: 'Permenkes No. 24/2022 tentang Rekam Medis & UU No. 27/2022 (UU PDP)',
    difficulty: 'Sedang',
    stem: 'Sesuai Permenkes No. 24 Tahun 2022 tentang Rekam Medis Elektronik (RME), aturan mengenai kepemilikan dokumen rekam medis, kerahasiaan isi, dan masa penyimpanan data elektronik di fasilitas pelayanan kesehatan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Dokumen RME milik faskes, isi rekam medis milik pasien yang wajib dijaga kerahasiaannya, dan disimpan minimal 25 tahun sejak kunjungan terakhir.',
        score: 5,
        reason: 'Tepat. Permenkes 24/2022 menetapkan penyimpanan data RME minimal 25 tahun sejak tanggal kunjungan terakhir pasien.'
      },
      {
        id: 'B',
        text: 'Dokumen maupun isi RME sepenuhnya milik dokter pemeriksa dan boleh dihapus otomatis setelah dua tahun tidak aktif.',
        score: 0,
        reason: 'Isi rekam medis adalah milik pasien dan masa penyimpanan RME minimal 25 tahun.'
      },
      {
        id: 'C',
        text: 'Isi RME boleh dibagikan terbuka kepada pihak asuransi atau atasan kantor pasien tanpa persetujuan tertulis pasien.',
        score: 0,
        reason: 'Pelepasan informasi medis wajib berdasarkan persetujuan pasien atau ketentuan peraturan perundang-undangan.'
      },
      {
        id: 'D',
        text: 'Faskes hanya wajib menyimpan RME selama lima tahun sebelum seluruh datanya dimusnahkan dari server SATUSEHAT.',
        score: 0,
        reason: 'Lima tahun adalah aturan lama rekam medis kertas non-RS tertentu; pada Permenkes 24/2022 RME minimal 25 tahun.'
      },
      {
        id: 'E',
        text: 'Pasien tidak memiliki hak meminta ringkasan isi rekam medisnya karena seluruh data sudah terenkripsi di sistem.',
        score: 0,
        reason: 'Pasien berhak mengakses dan memperoleh salinan ringkasan isi rekam medisnya.'
      }
    ],
    explanation:
      'Permenkes No. 24 Tahun 2022 menegaskan: dokumen RME adalah milik faskes, isi rekam medis adalah milik pasien, terintegrasi dengan platform SATUSEHAT Kemenkes, dijaga kerahasiaannya, dan disimpan paling singkat 25 tahun sejak kunjungan terakhir.',
    tip: 'Angka kunci Permenkes 24/2022 RME: Berkas milik faskes · Isi milik pasien · Simpan minimal 25 tahun.'
  },
  {
    code: 'EXP27-NAKES-MAN01',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Manajerial Nakes · Koordinasi Tim Shift & Manajemen Beban IGD',
    regulationRef: 'KepmenPANRB No. 349/2024 · Manajerial Kerja Sama (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Pada shift malam di IGD terjadi lonjakan pasien secara tiba-tiba sementara satu perawat sedang menangani kasus resusitasi kritis. Sebagai rekan satu tim, langkah kerja sama yang paling efektif adalah ...',
    options: [
      {
        id: 'A',
        text: 'Segera mengambil alih pemantauan pasien prioritas berikutnya, mengatur alur triase cepat, dan mengabarkan koordinator jaga untuk dukungan tenaga.',
        score: 4,
        reason: 'Bobot 4/4. Tanggap darurat, menjaga kesinambungan layanan aman, dan mengaktifkan eskalasi tim tepat waktu.'
      },
      {
        id: 'B',
        text: 'Tetap fokus menyelesaikan administrasi rekam medis pasien yang sudah ditangani agar tidak menumpuk saat operan pagi.',
        score: 2,
        reason: 'Bobot 2/4. Kurang peka terhadap prioritas keselamatan pasien saat lonjakan kasus.'
      },
      {
        id: 'C',
        text: 'Membantu menjaga ketenangan ruang tunggu sambil menunggu perawat senior selesai menangani pasien resusitasi.',
        score: 3,
        reason: 'Bobot 3/4. Membantu situasi, namun kurang proaktif mengambil peran klinis dan eskalasi sumber daya.'
      },
      {
        id: 'D',
        text: 'Menyarankan pasien non-kritis yang baru datang untuk berpindah ke rumah sakit lain karena ruang IGD sedang penuh.',
        score: 1,
        reason: 'Bobot 1/4. Menolak pasien tanpa skrining triase melanggar standar layanan kegawatdaruratan.'
      }
    ],
    explanation:
      'Kerja sama tim klinis menuntut kepekaan mengambil peran prioritas keselamatan pasien sekaligus mengaktifkan eskalasi koordinator jaga saat beban IGD melonjak.',
    tip: 'Manajerial Nakes: Dahulukan keselamatan pasien + ambil peran aktif + koordinasi eskalasi tim.'
  },
  {
    code: 'EXP27-NAKES-MAN02',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Manajerial Nakes · Pelayanan Publik & Perbaikan Mutu Faskes',
    regulationRef: 'PermenPANRB No. 38/2017 · Pelayanan Publik (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Hasil survei kepuasan pasien Puskesmas menunjukkan keluhan utama berupa lamanya waktu tunggu pengambilan obat di instalasi farmasi pada jam puncak pagi hari. Usulan perbaikan terukur yang paling tepat Anda sampaikan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menganalisis titik hambatan alur resep, memisahkan loket obat racikan dan non-racikan, serta menata ulang jadwal petugas di jam puncak.',
        score: 4,
        reason: 'Bobot 4/4. Berbasis analisis akar masalah dan memberikan perbaikan sistem layanan yang langsung terasa pasien.'
      },
      {
        id: 'B',
        text: 'Memasang papan pemberitahuan di ruang tunggu agar pasien bersabar menunggu panggilan obat sesuai urutan antrean.',
        score: 2,
        reason: 'Bobot 2/4. Tidak memperbaiki akar keterlambatan layanan.'
      },
      {
        id: 'C',
        text: 'Mengusulkan penambahan jumlah kursi tunggu dan pendingin ruangan supaya pasien lebih nyaman saat menunggu lama.',
        score: 3,
        reason: 'Bobot 3/4. Meningkatkan kenyamanan, tetapi belum memangkas waktu tunggu pelayanan.'
      },
      {
        id: 'D',
        text: 'Membatasi kuota pendaftaran pasien harian agar beban kerja loket farmasi tidak melampaui kapasitas normal.',
        score: 1,
        reason: 'Bobot 1/4. Mengurangi akses layanan kesehatan masyarakat.'
      }
    ],
    explanation:
      'Pelayanan Publik level unggul pada Manajerial PPPK berfokus mencari akar hambatan proses (bottleneck) dan menata ulang alur kerja agar waktu tunggu pasien turun nyata.',
    tip: 'Manajerial Pelayanan Publik: Identifikasi bottleneck + perbaiki alur proses, bukan sekadar minta warga sabar.'
  },
  {
    code: 'EXP27-NAKES-SOS01',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Sosiokultural Nakes · Menghormati Kearifan Lokal Ibu Hamil & Edukasi Gizi',
    regulationRef: 'KepmenPANRB No. 349/2024 · Perekat Bangsa (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Di wilayah binaan Anda, tradisi setempat melarang ibu nifas mengonsumsi ikan dan telur karena dipercaya membuat luka persalinan sulit sembuh. Pendekatan edukasi kesehatan yang paling efektif dan menghargai budaya adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menghormati niat baik keluarga menjaga ibu, lalu menjelaskan dengan bahasa sederhana manfaat protein bagi penyembuhan luka bersama bidan desa dan tokoh adat.',
        score: 4,
        reason: 'Bobot 4/4. Empatik terhadap niat budaya setempat, komunikatif, dan kolaboratif bersama tokoh lokal.'
      },
      {
        id: 'B',
        text: 'Memberikan selebaran menu gizi ibu nifas dan meminta ibu tersebut mengonsumsi telur secara diam-diam tanpa sepengetahuan keluarga.',
        score: 2,
        reason: 'Bobot 2/4. Memicu konflik keluarga dan tidak membangun pemahaman bersama.'
      },
      {
        id: 'C',
        text: 'Menjelaskan langsung bukti medis di ruang periksa bahwa pantangan ikan dan telur hanyalah mitos keliru yang harus ditinggalkan.',
        score: 3,
        reason: 'Bobot 3/4. Benar secara medis, tetapi gaya bahasa yang menghakimi tradisi berisiko memicu penolakan.'
      },
      {
        id: 'D',
        text: 'Membiarkan pantangan tersebut berjalan apa adanya karena menyangkut keyakinan turun-temurun warga desa.',
        score: 1,
        reason: 'Bobot 1/4. Mengabaikan risiko malnutrisi ibu nifas dan keterlambatan penyembuhan luka.'
      }
    ],
    explanation:
      'Kompetensi Sosiokultural tenaga kesehatan mengutamakan komunikasi lintas budaya yang menghargai niat baik keluarga, tidak merendahkan tradisi, dan menggandeng tokoh setempat untuk meluruskan informasi gizi secara persuasif.',
    tip: 'Sosiokultural Nakes: Hargai niat baik budaya + edukasi bahasa sederhana + libatkan keluarga/tokoh lokal.'
  },
  {
    code: 'EXP27-NAKES-SOS02',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Sosiokultural Nakes · Layanan Setara bagi Pasien Disabilitas & Bahasa Daerah',
    regulationRef: 'Kisi-kisi Sosiokultural Nakes 2026–2027 (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Seorang pasien lansia dari suku pedalaman yang hanya fasih berbahasa daerah datang ke poli umum tanpa pendamping dan tampak bingung menjelaskan keluhan sakitnya. Tindakan terbaik Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menenangkan pasien dengan sikap ramah, menggunakan alat bantu visual sederhana, serta meminta bantuan rekan petugas yang memahami bahasanya.',
        score: 4,
        reason: 'Bobot 4/4. Menjamin hak layanan kesehatan setara, empatik, dan akurat dalam menggali anamnesis.'
      },
      {
        id: 'B',
        text: 'Berbicara dengan suara lebih keras dan pelan dalam bahasa Indonesia sambil menunjuk bagian tubuh pasien.',
        score: 3,
        reason: 'Bobot 3/4. Berusaha membantu, tetapi kurang efektif dan berisiko salah tangkap gejala klinis.'
      },
      {
        id: 'C',
        text: 'Meminta pasien pulang terlebih dahulu agar kembali besok bersama anggota keluarga yang bisa berbahasa Indonesia.',
        score: 2,
        reason: 'Bobot 2/4. Menunda layanan kesehatan bagi pasien lansia rentan.'
      },
      {
        id: 'D',
        text: 'Langsung meresepkan obat pereda nyeri umum agar pasien segera selesai diperiksa tanpa hambatan bahasa.',
        score: 1,
        reason: 'Bobot 1/4. Sangat berbahaya memberikan terapi tanpa anamnesis akurat.'
      }
    ],
    explanation:
      'Pelayanan kesehatan inklusif menjamin komunikasi efektif lintas bahasa dan kelompok rentan melalui empati, media bantu visual, serta pelibatan penerjemah internal tanpa menunda hak berobat pasien.',
    tip: 'Sosiokultural Layanan Pasien: Jangan tunda layanan; gunakan empati + bantuan penerjemah/visual untuk akurasi.'
  },
  {
    code: 'EXP27-NAKES-WAW01',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Wawancara Nakes · Kerahasiaan Medis & Etika Media Sosial',
    regulationRef: 'UU Kesehatan 17/2023 & Wawancara Integritas Nakes (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Seorang rekan kerja mengajak Anda membuat video pendek edukasi di ruang perawatan dengan latar belakang pasien rawat inap yang wajah dan gelang identitasnya terlihat jelas agar konten terasa nyata. Sikap Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menolak pengambilan gambar yang memperlihatkan pasien dan mengingatkan kewajiban hukum menjaga kerahasiaan medis serta privasi pasien.',
        score: 4,
        reason: 'Bobot 4/4. Menegakkan etika profesi, hak privasi pasien, dan kepatuhan hukum secara tegas.'
      },
      {
        id: 'B',
        text: 'Menyarankan untuk tetap merekam video tersebut lalu memburamkan bagian wajah pasien sebelum diunggah ke media sosial.',
        score: 3,
        reason: 'Bobot 3/4. Berusaha melindungi wajah, namun merekam pasien tanpa persetujuan tertulis tetap melanggar etika privasi.'
      },
      {
        id: 'C',
        text: 'Memilih tidak ikut tampil di kamera tetapi membiarkan rekan tersebut melanjutkan perekaman di ruang perawatan.',
        score: 2,
        reason: 'Bobot 2/4. Membiarkan pelanggaran privasi pasien terjadi di lingkungan kerja.'
      },
      {
        id: 'D',
        text: 'Ikut membantu merekam dengan syarat konten tersebut ditujukan murni untuk edukasi kesehatan masyarakat.',
        score: 1,
        reason: 'Bobot 1/4. Tujuan edukasi tidak membenarkan pelanggaran rahasia dan martabat pasien.'
      }
    ],
    explanation:
      'Moralitas dan Integritas tenaga kesehatan menempatkan rahasia medis dan martabat pasien sebagai harga mati. Pembuatan konten edukasi harus dilakukan di luar area pasien atau menggunakan pemeran pengganti tanpa mengekspos pasien.',
    tip: 'Wawancara Nakes Privasi: Tolak tegas merekam pasien/rekam medis + ingatkan etika & hukum rahasia medis.'
  },
  {
    code: 'EXP27-NAKES-WAW02',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Wawancara Nakes · Integritas Pelaporan Insiden Keselamatan Pasien',
    regulationRef: 'Permenkes No. 11/2017 · Budaya Keselamatan Pasien (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Anda menyadari terjadi kejadian nyaris cedera (KNC) berupa kekeliruan penyiapan dosis obat yang berhasil dicegah sebelum diberikan kepada pasien. Langkah berintegritas yang wajib Anda ambil adalah ...',
    options: [
      {
        id: 'A',
        text: 'Segera melaporkannya melalui sistem pelaporan insiden keselamatan pasien secara jujur agar menjadi bahan evaluasi perbaikan sistem.',
        score: 4,
        reason: 'Bobot 4/4. Menjalankan budaya keselamatan pasien (just culture) dan kejujuran profesi tanpa menyembunyikan risiko.'
      },
      {
        id: 'B',
        text: 'Mencatat kejadian tersebut di buku catatan pribadi untuk mengingatkan diri sendiri agar lebih teliti pada shift berikutnya.',
        score: 3,
        reason: 'Bobot 3/4. Reflektif secara pribadi, namun tidak membantu perbaikan sistem keselamatan bagi seluruh tim.'
      },
      {
        id: 'C',
        text: 'Membicarakannya secara lisan hanya kepada rekan satu shift tanpa mengisi formulir laporan insiden resmi.',
        score: 2,
        reason: 'Bobot 2/4. Menghindari pelaporan resmi sehingga pola kesalahan sistemik tidak terdeteksi komite mutu.'
      },
      {
        id: 'D',
        text: 'Tidak perlu melaporkan karena obat belum sempat diberikan kepada pasien dan tidak menimbulkan kerugian apa pun.',
        score: 1,
        reason: 'Bobot 1/4. Menyembunyikan KNC berisiko menyebabkan kejadian serupa terulang hingga mencelakai pasien.'
      }
    ],
    explanation:
      'Permenkes No. 11/2017 mewajibkan pelaporan insiden keselamatan pasien termasuk Kejadian Nyaris Cedera (KNC) secara jujur dan non-punitif demi memperbaiki sistem pencegahan kesalahan.',
    tip: 'Wawancara Keselamatan Pasien: KNC pun WAJIB dilaporkan jujur ke sistem insiden demi perbaikan mutu.'
  },

  // ==========================================================================
  // 4. PPPK NON-GURU & TEKNIS — 12 SOAL (6 TEKNIS +5/0 · 2 MAN · 2 SOS · 2 WAW)
  // ==========================================================================
  {
    code: 'EXP27-TEK-ADM01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Teknis Non-Guru · Tata Naskah Dinas & Tanda Tangan Elektronik (ANRI 5/2021)',
    regulationRef: 'Peraturan ANRI No. 5/2021 & Perpres SPBE (FR Operator/Penata Layanan)',
    difficulty: 'Sedang',
    stem: 'Sesuai Peraturan ANRI No. 5 Tahun 2021 tentang Pedoman Umum Tata Naskah Dinas, naskah dinas elektronik yang diterbitkan melalui aplikasi SRIKANDI memiliki kekuatan pembuktian dan akibat hukum yang sah apabila dilengkapi ...',
    options: [
      {
        id: 'A',
        text: 'Tanda Tangan Elektronik (TTE) tersertifikasi dari penyelenggara sertifikasi elektronik resmi seperti BSrE BSSN.',
        score: 5,
        reason: 'Tepat. Naskah dinas elektronik SRIKANDI sah secara hukum bila ditandatangani dengan TTE tersertifikasi (BSrE).'
      },
      {
        id: 'B',
        text: 'Gambar pindaian tanda tangan basah dan stempel instansi yang ditempelkan pada berkas PDF surat.',
        score: 0,
        reason: 'Pindaian gambar tanda tangan bukan TTE tersertifikasi dan tidak menjamin keutuhan integritas dokumen.'
      },
      {
        id: 'C',
        text: 'Persetujuan pesan singkat WhatsApp dari pimpinan unit kerja yang dilampirkan pada arsip surat.',
        score: 0,
        reason: 'Pesan singkat tidak menggantikan mekanisme pengesahan naskah dinas elektronik.'
      },
      {
        id: 'D',
        text: 'Nomor registrasi manual yang ditulis tangan setelah surat dicetak dan difotokopi rangkap tiga.',
        score: 0,
        reason: 'Tidak sesuai konsep tata naskah dinas elektronik SRIKANDI.'
      },
      {
        id: 'E',
        text: 'Keterangan nama pejabat pada kaki halaman dokumen tanpa perlu sertifikat elektronik resmi.',
        score: 0,
        reason: 'Tanpa TTE tersertifikasi, autentikasi penandatangan dan keutuhan dokumen tidak terverifikasi.'
      }
    ],
    explanation:
      'Peraturan ANRI No. 5/2021 dan UU ITE menetapkan bahwa naskah dinas elektronik pada aplikasi umum SRIKANDI sah secara hukum bila menggunakan Tanda Tangan Elektronik (TTE) tersertifikasi (BSrE BSSN), bukan tempelan gambar pindaian.',
    tip: 'FR Wajib SRIKANDI: Pengesahan sah = TTE Tersertifikasi BSrE BSSN (bukan scan gambar tanda tangan).'
  },
  {
    code: 'EXP27-TEK-ADM02',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'Teknis Non-Guru · 14 Komponen Standar Pelayanan Publik (UU 25/2009)',
    regulationRef: 'UU No. 25/2009 & PermenPANRB No. 15/2014 (FR Pelayanan Publik)',
    difficulty: 'HOTS',
    stem: 'Menurut PermenPANRB No. 15 Tahun 2014 tentang Pedoman Standar Pelayanan, komponen Standar Pelayanan yang termasuk kelompok penyampaian layanan (service delivery) dan wajib dipublikasikan terbuka kepada masyarakat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Persyaratan, mekanisme prosedur, jangka waktu penyelesaian, biaya/tarif, produk pelayanan, serta penanganan pengaduan.',
        score: 5,
        reason: 'Tepat. Enam komponen service delivery adalah hal-hal yang langsung berhubungan dengan masyarakat pengguna layanan.'
      },
      {
        id: 'B',
        text: 'Dasar hukum internal, sarana prasarana belakang layar, kompetensi pelaksana, pengawasan internal, dan evaluasi kinerja.',
        score: 0,
        reason: 'Kelompok tersebut adalah komponen pengelolaan pelayanan di internal (manufacturing), bukan service delivery.'
      },
      {
        id: 'C',
        text: 'Daftar gaji pelaksana layanan, rincian pengadaan alat tulis kantor, dan jadwal cuti tahunan pegawai loket.',
        score: 0,
        reason: 'Bukan bagian dari 6 komponen service delivery Standar Pelayanan.'
      },
      {
        id: 'D',
        text: 'Struktur eselonisasi kementerian, jumlah anggaran perjalanan dinas, dan daftar aset kendaraan dinas instansi.',
        score: 0,
        reason: 'Bukan komponen penyampaian layanan publik kepada warga.'
      },
      {
        id: 'E',
        text: 'Riwayat mutasi kepala dinas, daftar vendor aplikasi kantor, dan arsip notula rapat internal unit.',
        score: 0,
        reason: 'Tidak termasuk unsur standar pelayanan yang diumumkan kepada pemohon layanan.'
      }
    ],
    explanation:
      'PermenPANRB No. 15/2014 membagi 14 komponen Standar Pelayanan menjadi 6 komponen Service Delivery (Persyaratan, Prosedur, Waktu, Biaya/Tarif, Produk, Pengaduan) dan 8 komponen Manufacturing (Dasar Hukum, Sarpras, Kompetensi, Pengawasan Internal, Jumlah Pelaksana, Jaminan Pelayanan, Jaminan Keamanan, Evaluasi Kinerja).',
    tip: 'Hafalan 6 Service Delivery UU 25/2009: Syarat · Prosedur · Waktu · Biaya · Produk · Aduan.'
  },
  {
    code: 'EXP27-TEK-ADM03',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Teknis Non-Guru · Pengadaan Barang/Jasa Pemerintah (Perpres 12/2021)',
    regulationRef: 'Perpres No. 16/2018 jo. Perpres No. 12/2021 tentang PBJP',
    difficulty: 'Sedang',
    stem: 'Sesuai Perpres No. 12 Tahun 2021 tentang Pengadaan Barang/Jasa Pemerintah, metode pemilihan penyedia untuk pengadaan barang/pekerjaan konstruksi/jasa lainnya yang bernilai paling banyak Rp200.000.000 adalah ...',
    options: [
      {
        id: 'A',
        text: 'Pengadaan Langsung melalui pembelian atau permintaan penawaran kepada penyedia yang memenuhi kualifikasi.',
        score: 5,
        reason: 'Tepat. Batas nilai Pengadaan Langsung untuk barang/konstruksi/jasa lainnya adalah paling banyak Rp200 juta (jasa konsultansi Rp100 juta).'
      },
      {
        id: 'B',
        text: 'Tender Terbuka Internasional yang wajib diumumkan pada portal pengadaan lintas negara.',
        score: 0,
        reason: 'Tender internasional hanya untuk nilai sangat besar (konstruksi >Rp1 triliun, barang/jasa lainnya >Rp50 miliar).'
      },
      {
        id: 'C',
        text: 'Seleksi Umum dua tahap sebagaimana pengadaan jasa konsultansi strategis bernilai miliaran rupiah.',
        score: 0,
        reason: 'Seleksi merupakan metode untuk jasa konsultansi bernilai di atas Rp100 juta.'
      },
      {
        id: 'D',
        text: 'Penunjukan Langsung darurat yang hanya boleh digunakan saat terjadi bencana alam nasional.',
        score: 0,
        reason: 'Penunjukan langsung mensyaratkan keadaan tertentu, berbeda dengan Pengadaan Langsung berdasarkan batas nilai.'
      },
      {
        id: 'E',
        text: 'Swakelola Tipe IV yang seluruh pelaksanaannya diserahkan penuh kepada kelompok masyarakat tanpa PPK.',
        score: 0,
        reason: 'Swakelola bukan metode pemilihan penyedia komersial dan tetap berada dalam kendali PPK/PA.'
      }
    ],
    explanation:
      'Berdasarkan Perpres No. 16/2018 jo. Perpres No. 12/2021: Pengadaan Langsung untuk Barang/Pekerjaan Konstruksi/Jasa Lainnya bernilai paling banyak Rp200 juta, sedangkan untuk Jasa Konsultansi paling banyak Rp100 juta. E-Purchasing (Katalog Elektronik) tetap diutamakan bila produk tersedia.',
    tip: 'Angka emas PBJ Perpres 12/2021: Pengadaan Langsung Barang/Konstruksi/Jasa Lain ≤ 200 jt | Konsultansi ≤ 100 jt.'
  },
  {
    code: 'EXP27-TEK-ADM04',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'Teknis Non-Guru · Penyusutan Arsip & Jadwal Retensi Arsip (UU 43/2009)',
    regulationRef: 'UU No. 43/2009 tentang Kearsipan (FR Pengadministrasi & Arsiparis)',
    difficulty: 'Sedang',
    stem: 'Dalam Undang-Undang No. 43 Tahun 2009 tentang Kearsipan, kegiatan pengurangan jumlah arsip yang meliputi pemindahan arsip inaktif, pemusnahan arsip tak bernilai guna, dan penyerahan arsip statis disebut ...',
    options: [
      {
        id: 'A',
        text: 'Penyusutan arsip yang wajib berpedoman pada Jadwal Retensi Arsip (JRA).',
        score: 5,
        reason: 'Tepat. Penyusutan arsip terdiri dari 3 kegiatan baku: pemindahan arsip inaktif, pemusnahan arsip, dan penyerahan arsip statis berdasarkan JRA.'
      },
      {
        id: 'B',
        text: 'Penciptaan arsip yang dilakukan sejak tahap pengetikan konsep hingga pengiriman surat keluar.',
        score: 0,
        reason: 'Penciptaan arsip adalah tahap awal siklus hidup arsip, bukan pengurangan jumlah arsip.'
      },
      {
        id: 'C',
        text: 'Pemberkasan arsip aktif yang hanya dilakukan di unit pengolah berdasarkan klasifikasi masalah.',
        score: 0,
        reason: 'Pemberkasan adalah penataan arsip aktif, bukan penyusutan.'
      },
      {
        id: 'D',
        text: 'Preservasi preventif arsip yang bertujuan memperpanjang usia fisik kertas dan media simpan.',
        score: 0,
        reason: 'Preservasi adalah upaya pemeliharaan dan pelestarian, bukan penyusutan.'
      },
      {
        id: 'E',
        text: 'Autentikasi salinan arsip yang dilakukan untuk menerbitkan duplikat resmi bagi pemohon.',
        score: 0,
        reason: 'Autentikasi berkaitan dengan keabsahan salinan arsip, bukan pemindahan/pemusnahan/penyerahan.'
      }
    ],
    explanation:
      'Pasal 47 UU No. 43/2009 menetapkan Penyusutan Arsip wajib berpedoman pada JRA dan mencakup tiga aksi: (1) pemindahan arsip inaktif dari unit pengolah ke unit kearsipan, (2) pemusnahan arsip yang habis retensi dan tidak bernilai guna, serta (3) penyerahan arsip statis ke lembaga kearsipan.',
    tip: 'Hafalan 3 P Penyusutan Arsip (berbasis JRA): Pemindahan (inaktif) · Pemusnahan · Penyerahan (statis).'
  },
  {
    code: 'EXP27-TEK-ADM05',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Teknis Non-Guru · SPBE, INA Digital & Satu Data Indonesia (Perpres 82/2023)',
    regulationRef: 'Perpres No. 95/2018 (SPBE) & Perpres No. 82/2023 (Transformasi Digital)',
    difficulty: 'HOTS',
    stem: 'Tujuan utama penerapan prinsip interoperabilitas layanan publik melalui arsitektur SPBE dan portal layanan terpadu INA Digital sesuai Perpres No. 82 Tahun 2023 adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyatukan layanan prioritas agar warga cukup mengisi data sekali (once-only) dengan pertukaran data aman antarinstansi.',
        score: 5,
        reason: 'Tepat. Interoperabilitas SPBE/INA Digital menghapus silo aplikasi dan beban warga mengunggah ulang berkas identik di banyak instansi.'
      },
      {
        id: 'B',
        text: 'Mewajibkan setiap dinas daerah membangun aplikasi seluler sendiri-sendiri agar inovasi daerah meningkat.',
        score: 0,
        reason: 'Justru kebijakan SPBE 2024–2027 menghentikan duplikasi ribuan aplikasi terpisah menuju keterpaduan.'
      },
      {
        id: 'C',
        text: 'Menghapus seluruh kewenangan pemerintah daerah dalam memverifikasi berkas layanan masyarakat setempat.',
        score: 0,
        reason: 'Interoperabilitas mempermudah pertukaran data, bukan menghapus kewenangan substantif daerah.'
      },
      {
        id: 'D',
        text: 'Membuka seluruh data kependudukan warga secara publik tanpa autentikasi agar mudah diakses semua pihak.',
        score: 0,
        reason: 'Pertukaran data wajib menerapkan prinsip keamanan, persetujuan, dan perlindungan data pribadi.'
      },
      {
        id: 'E',
        text: 'Menggantikan seluruh petugas loket administrasi dengan jawaban otomatis tanpa jalur pengaduan manusia.',
        score: 0,
        reason: 'Transformasi digital tetap menjamin layanan inklusif dan dukungan manusia bagi warga membutuhkan.'
      }
    ],
    explanation:
      'Perpres No. 82 Tahun 2023 tentang Percepatan Transformasi Digital dan Keterpaduan Layanan Digital Nasional menekankan interoperabilitas sistem, identitas digital terpadu, dan prinsip once-only agar layanan publik efisien serta ramah warga.',
    tip: 'Kisi-kisi SPBE/INA Digital 2027: Cari konsep keterpaduan, interoperabilitas, once-only data, dan keamanan UU PDP.'
  },
  {
    code: 'EXP27-TEK-ADM06',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Teknis Non-Guru · Pengelolaan BMN (Pemanfaatan vs Pemindahtanganan)',
    regulationRef: 'PP No. 27/2014 jo. PP No. 28/2020 tentang Pengelolaan BMN/BMD',
    difficulty: 'Sedang',
    stem: 'Sesuai PP No. 28 Tahun 2020, perbedaan mendasar antara PEMANFAATAN dan PEMINDAHTANGANAN Barang Milik Negara/Daerah (BMN/BMD) terletak pada ...',
    options: [
      {
        id: 'A',
        text: 'Pemanfaatan tidak mengubah status kepemilikan negara (sewa/pinjam pakai/KSP), sedangkan pemindahtanganan mengalihkan kepemilikan (penjualan/hibah).',
        score: 5,
        reason: 'Tepat. Pemanfaatan mendayagunakan BMN idle tanpa melepas kepemilikan; pemindahtanganan mengalihkan hak milik negara.'
      },
      {
        id: 'B',
        text: 'Pemanfaatan hanya berlaku untuk barang bergerak seperti kendaraan, sedangkan pemindahtanganan khusus tanah dan gedung.',
        score: 0,
        reason: 'Keduanya dapat berlaku untuk tanah/bangunan maupun selain tanah/bangunan sesuai ketentuan.'
      },
      {
        id: 'C',
        text: 'Pemanfaatan wajib dilelang melalui KPKNL setiap tahun, sedangkan pemindahtanganan cukup disetujui kepala bidang.',
        score: 0,
        reason: 'Pemindahtanganan justru mensyaratkan persetujuan ketat pengelola barang/Presiden/DPR sesuai nilai.'
      },
      {
        id: 'D',
        text: 'Pemanfaatan berarti memusnahkan barang rusak berat, sedangkan pemindahtanganan berarti memindahkan barang antar ruangan.',
        score: 0,
        reason: 'Pemusnahan adalah penghapusan fisik, dan pemindahan antar ruangan hanyalah mutasi penggunaan internal.'
      },
      {
        id: 'E',
        text: 'Pemanfaatan tidak perlu dicatat dalam laporan keuangan, sedangkan pemindahtanganan wajib diinventarisasi lima tahunan.',
        score: 0,
        reason: 'Seluruh transaksi BMN wajib tercatat akuntabel dalam penatausahaan dan pelaporan.'
      }
    ],
    explanation:
      'Dalam PP No. 28/2020: Pemanfaatan = pendayagunaan BMN yang tidak digunakan tugas fungsi TANPA mengubah status kepemilikan (Sewa, Pinjam Pakai, KSP, BGS/BSG, KSPI). Pemindahtanganan = pengalihan kepemilikan BMN (Penjualan, Tukar Menukar, Hibah, Penyertaan Modal).',
    tip: 'Pembeda kilat BMN: Pemanfaatan = Tetap milik negara (Sewa/Pinjam Pakai/KSP) | Pemindahtanganan = Pindah milik (Jual/Hibah).'
  },
  {
    code: 'EXP27-TEK-MAN01',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Manajerial Non-Guru · Komunikasi & Penanganan Antrean Layanan Gangguan Sistem',
    regulationRef: 'KepmenPANRB No. 347/2024 · Manajerial Pelayanan Publik (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Sistem antrean daring di loket pelayanan publik mengalami gangguan jaringan selama setengah jam sehingga puluhan pemohon mulai gelisah. Langkah terbaik Anda sebagai petugas layanan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyampaikan permohonan maaf dan estimasi perbaikan secara terbuka, mengaktifkan pencatatan antrean manual sementara, serta berkoordinasi dengan tim TI.',
        score: 4,
        reason: 'Bobot 4/4. Transparan, menjaga ketertiban layanan lewat rencana kontingensi manual, dan aktif mendorong pemulihan.'
      },
      {
        id: 'B',
        text: 'Menempelkan pengumuman gangguan sistem di kaca loket lalu menunggu jaringan kembali normal di ruang belakang.',
        score: 2,
        reason: 'Bobot 2/4. Kurang empatik dan meninggalkan pemohon tanpa kejelasan komunikasi langsung.'
      },
      {
        id: 'C',
        text: 'Meminta pemohon tetap duduk tenang sambil mengabari tim TI melalui pesan singkat tanpa membuka alternatif pencatatan.',
        score: 3,
        reason: 'Bobot 3/4. Cukup sopan, namun belum menjalankan prosedur layanan cadangan agar antrean tidak menumpuk.'
      },
      {
        id: 'D',
        text: 'Meminta seluruh pemohon pulang dan datang kembali esok hari karena komputer loket tidak dapat diakses.',
        score: 1,
        reason: 'Bobot 1/4. Merugikan warga yang sudah meluangkan waktu tanpa upaya solusi sementara.'
      }
    ],
    explanation:
      'Kompetensi Pelayanan Publik & Komunikasi menuntut petugas tetap tenang saat gangguan teknis: beri informasi jujur, jalankan contingency plan manual agar proses tetap bergerak, dan kawal perbaikan TI.',
    tip: 'Manajerial Gangguan Layanan: Minta maaf terbuka + aktifkan prosedur cadangan + koordinasi tim teknis.'
  },
  {
    code: 'EXP27-TEK-MAN02',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Manajerial Non-Guru · Orientasi pada Hasil & Ketelitian Dokumen',
    regulationRef: 'PermenPANRB No. 38/2017 · Orientasi pada Hasil (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Dua jam sebelum batas pengiriman laporan realisasi anggaran triwulan, Anda menemukan selisih angka kecil antara rekapitulasi bagian keuangan dan lampiran bukti belanja. Tindakan paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Segera menelusuri sumber selisih bersama staf keuangan, memperbaiki lampiran secara akurat, dan mengirim laporan tepat waktu.',
        score: 4,
        reason: 'Bobot 4/4. Menjaga akurasi data tanpa mengorbankan ketepatan waktu pengiriman.'
      },
      {
        id: 'B',
        text: 'Tetap mengirim laporan apa adanya lebih dulu agar tidak terlambat lalu berencana membuat surat ralat minggu depan.',
        score: 2,
        reason: 'Bobot 2/4. Mengorbankan integritas data padahal masih tersedia dua jam untuk rekonsiliasi.'
      },
      {
        id: 'C',
        text: 'Mengembalikan seluruh berkas kepada staf keuangan agar mereka memperbaikinya sendiri sebelum dikirimkan.',
        score: 3,
        reason: 'Bobot 3/4. Menjaga ketelitian, tetapi kurang kolaboratif dalam mengejar tenggat ketat.'
      },
      {
        id: 'D',
        text: 'Menyesuaikan angka lampiran secara sepihak agar cocok dengan rekapitulasi utama tanpa mengecek kuitansi asli.',
        score: 1,
        reason: 'Bobot 1/4. Memanipulasi data laporan keuangan melanggar integritas dan akuntabilitas.'
      }
    ],
    explanation:
      'Orientasi pada Hasil level tinggi memadukan akurasi standar mutu, kerja sama cepat saat menemukan penyimpangan, dan ketepatan tenggat waktu tanpa pernah merekayasa angka.',
    tip: 'Manajerial Akurasi & Tenggat: Lakukan rekonsiliasi cepat bersama tim -> akurat + tepat waktu.'
  },
  {
    code: 'EXP27-TEK-SOS01',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Sosiokultural Non-Guru · Menengahi Perselisihan Lintas Latar Belakang di Unit',
    regulationRef: 'KepmenPANRB No. 347/2024 · Perekat Bangsa (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Di unit kerja Anda terjadi salah paham antara dua pegawai berbeda daerah asal akibat perbedaan intonasi bicara yang dianggap kasar, sehingga komunikasi kerja tim terganggu. Sikap terbaik Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menjadi penengah yang netral, menjelaskan perbedaan gaya komunikasi budaya masing-masing, dan mendorong keduanya fokus pada target layanan tim.',
        score: 4,
        reason: 'Bobot 4/4. Aktif membangun saling pengertian lintas budaya dan memulihkan harmoni kerja.'
      },
      {
        id: 'B',
        text: 'Menasihati rekan yang bersuara keras secara pribadi agar menyesuaikan intonasinya di lingkungan kantor.',
        score: 3,
        reason: 'Bobot 3/4. Berniat baik, namun kurang berimbang karena tidak meluruskan persepsi kedua belah pihak.'
      },
      {
        id: 'C',
        text: 'Memilih tidak ikut campur karena menganggap salah paham pribadi tersebut akan mereda sendiri seiring waktu.',
        score: 2,
        reason: 'Bobot 2/4. Pasif saat keharmonisan dan kinerja tim sedang terganggu.'
      },
      {
        id: 'D',
        text: 'Memihak rekan yang gaya bicaranya lebih lembut karena dinilai lebih sesuai dengan etika perkantoran.',
        score: 1,
        reason: 'Bobot 1/4. Bersikap berat sebelah memperuncing konflik antarbudaya.'
      }
    ],
    explanation:
      'Kompetensi Perekat Bangsa dalam lingkungan kerja majemuk diwujudkan dengan berperan sebagai mediator netral yang menjembatani pemahaman perbedaan budaya demi produktivitas bersama.',
    tip: 'Sosiokultural Konflik Budaya: Jadi mediator netral + bangun saling paham + kembalikan fokus kerja tim.'
  },
  {
    code: 'EXP27-TEK-SOS02',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Sosiokultural Non-Guru · Prioritas Layanan Ramah Kelompok Rentan',
    regulationRef: 'UU No. 25/2009 Pasal 29 & Kisi-kisi Sosiokultural 2027 (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Saat antrean loket perizinan sedang padat, seorang warga pengguna kursi roda dan ibu menyusui kesulitan menjangkau meja pendaftaran yang tinggi serta ruang tunggu yang penuh. Tindakan terbaik Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menghampiri keduanya dengan ramah, mengarahkan ke jalur prioritas kelompok rentan, dan membantu proses pendaftaran langsung dari kursi mereka.',
        score: 4,
        reason: 'Bobot 4/4. Mengimplementasikan asas perlakuan khusus kelompok rentan secara sigap, bermartabat, dan solutif.'
      },
      {
        id: 'B',
        text: 'Meminta petugas keamanan mencarikan kursi kosong lalu tetap meminta mereka menunggu giliran nomor antrean reguler.',
        score: 3,
        reason: 'Bobot 3/4. Membantu tempat duduk, namun belum menerapkan hak layanan prioritas kelompok rentan.'
      },
      {
        id: 'C',
        text: 'Menyarankan keduanya mengajukan permohonan melalui layanan daring dari rumah agar tidak perlu datang ke kantor.',
        score: 2,
        reason: 'Bobot 2/4. Tidak menyelesaikan kebutuhan warga yang sudah hadir langsung di loket.'
      },
      {
        id: 'D',
        text: 'Tetap memanggil antrean sesuai urutan angka komputer agar warga lain tidak merasa diperlakukan berbeda.',
        score: 1,
        reason: 'Bobot 1/4. Mengabaikan kewajiban hukum pelayanan khusus bagi penyandang disabilitas dan ibu menyusui.'
      }
    ],
    explanation:
      'Pasal 29 UU No. 25/2009 mewajibkan penyelenggara pelayanan publik memberikan perlakuan khusus dan aksesibilitas bagi kelompok rentan (disabilitas, lansia, ibu hamil/menyusui) tanpa biaya tambahan.',
    tip: 'Sosiokultural Layanan Publik: Kelompok rentan (disabilitas/lansia/ibu hamil) berhak mendapat jalur prioritas & bantuan aktif.'
  },
  {
    code: 'EXP27-TEK-WAW01',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Wawancara Non-Guru · Konflik Kepentingan & Penolakan Nepotisme',
    regulationRef: 'KepmenPANRB No. 347/2024 · Wawancara Integritas (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Saudara kandung Anda mendaftar sebagai penyedia barang pada paket pengadaan sederhana di unit tempat Anda bertugas sebagai tim verifikasi berkas. Langkah berintegritas yang wajib Anda lakukan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Melaporkan adanya hubungan keluarga secara tertulis kepada pimpinan dan mengundurkan diri dari tim verifikasi paket tersebut.',
        score: 4,
        reason: 'Bobot 4/4. Mencegah konflik kepentingan secara transparan dan menjaga objektivitas pengadaan pemerintah.'
      },
      {
        id: 'B',
        text: 'Tetap berada dalam tim verifikasi namun berjanji memeriksa berkas saudara sendiri secara lebih ketat dari peserta lain.',
        score: 3,
        reason: 'Bobot 3/4. Berniat objektif, tetapi secara hukum potensi konflik kepentingan tetap melekat dan mencederai kepercayaan.'
      },
      {
        id: 'C',
        text: 'Meminta saudara kandung menarik berkasnya secara diam-diam tanpa memberitahu ketua tim verifikasi.',
        score: 2,
        reason: 'Bobot 2/4. Tidak transparan terhadap mekanisme deklarasi konflik kepentingan instansi.'
      },
      {
        id: 'D',
        text: 'Tetap memproses verifikasi seperti biasa selama kelengkapan administrasi perusahaan saudara tersebut memenuhi syarat.',
        score: 1,
        reason: 'Bobot 1/4. Mengabaikan larangan benturan kepentingan dalam tata kelola pemerintahan bersih.'
      }
    ],
    explanation:
      'Prinsip pencegahan benturan kepentingan (conflict of interest) mewajibkan ASN mendeklarasikan hubungan keluarga secara terbuka kepada atasan dan menarik diri dari proses pengambilan keputusan/verifikasi terkait.',
    tip: 'Wawancara Konflik Kepentingan: Deklarasi terbuka ke pimpinan + tarik diri dari tim penilai.'
  },
  {
    code: 'EXP27-TEK-WAW02',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Wawancara Non-Guru · Penggunaan Aset Negara & Kedisiplinan ASN',
    regulationRef: 'PP No. 94/2021 tentang Disiplin PNS & Etika ASN (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Pada akhir pekan, seorang kerabat meminjam kendaraan dinas operasional yang sedang dititipkan kepada Anda untuk keperluan acara keluarga di luar kota dengan janji menanggung penuh bahan bakarnya. Sikap Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menolak permintaan tersebut dengan sopan karena kendaraan dinas adalah aset negara yang hanya boleh digunakan untuk tugas kedinasan.',
        score: 4,
        reason: 'Bobot 4/4. Teguh menjaga integritas pemanfaatan aset negara dan kepatuhan aturan tanpa kompromi.'
      },
      {
        id: 'B',
        text: 'Menolak dengan alasan kendaraan sedang dalam jadwal perawatan bengkel agar tidak menyinggung perasaan kerabat.',
        score: 3,
        reason: 'Bobot 3/4. Mencegah penyalahgunaan aset, namun kurang jujur mengedukasi prinsip aturan kedinasan.'
      },
      {
        id: 'C',
        text: 'Mengizinkan pemakaian hanya di dalam kota selama tidak memakai atribut instansi dan segera dikembalikan sore hari.',
        score: 2,
        reason: 'Bobot 2/4. Tetap melanggar ketentuan penggunaan Barang Milik Negara untuk kepentingan pribadi.'
      },
      {
        id: 'D',
        text: 'Meminjamkannya karena kerabat bersedia menanggung seluruh biaya bahan bakar dan menjaga kondisi kendaraan.',
        score: 1,
        reason: 'Bobot 1/4. Penyalahgunaan aset negara merupakan pelanggaran disiplin serius.'
      }
    ],
    explanation:
      'Kendaraan dinas operasional adalah Barang Milik Negara/Daerah yang penggunaannya dibatasi untuk kepentingan kedinasan. ASN berintegritas menolak peminjaman untuk urusan pribadi secara sopan, jujur, dan tegas.',
    tip: 'Wawancara Aset Negara: Tolak jujur & sopan penggunaan aset dinas untuk urusan pribadi dalam kondisi apa pun.'
  }
];
