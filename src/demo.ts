import type { Question } from './types';

// 10 Soal Diagnostik Eksklusif (Public Walkthrough & Conversion Showcase).
// DEMO-1 s.d. DEMO-3 menjaga kontrak pengujian otomatis, sedangkan DEMO-4 s.d. DEMO-10
// memamerkan kualitas bedah soal HOTS SSCASN 2027 (CPNS, PPPK ke ASN, & Non-Guru ke ASN).
export const demo: Question[] = [
  {
    code: 'DEMO-1',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    topic: 'Persentase & Hitung Cepat',
    regulationRef: 'Standar Psikometrik TIU CAT BKN',
    difficulty: 'HOTS',
    stem: 'Sebuah buku berharga Rp80.000 mendapat diskon 25%. Berapa harga yang dibayar?',
    options: [
      { id: 'A', text: 'Rp20.000', score: 0 },
      { id: 'B', text: 'Rp55.000', score: 0 },
      { id: 'C', text: 'Rp60.000', score: 5 },
      { id: 'D', text: 'Rp65.000', score: 0 },
      { id: 'E', text: 'Rp75.000', score: 0 }
    ],
    explanation:
      'Langkah 1: cari potongan, 25% × Rp80.000 = Rp20.000. Langkah 2: kurangi harga awal, Rp80.000 − Rp20.000 = Rp60.000. Jadi, jawaban C. Rp20.000 adalah potongannya, bukan harga akhirnya.',
    tip: 'Trik 5 Detik CAT: Diskon 25% berarti Anda cukup membayar 75% (3/4) dari harga awal → 3/4 × 80.000 = Rp60.000.'
  },
  {
    code: 'DEMO-2',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    topic: 'Musyawarah & Hikmat Kebijaksanaan',
    regulationRef: 'Pancasila Sila Ke-4 & UUD NRI 1945',
    difficulty: 'HOTS',
    stem: 'Dalam rapat, dua usulan memiliki kelebihan berbeda. Langkah terbaik sebelum mengambil keputusan adalah ...',
    options: [
      { id: 'A', text: 'Memilih usulan orang paling senior', score: 0 },
      {
        id: 'B',
        text: 'Membahas manfaat dan dampak kedua usulan untuk kepentingan bersama',
        score: 5
      },
      { id: 'C', text: 'Menghentikan pembicaraan agar cepat selesai', score: 0 },
      { id: 'D', text: 'Menolak semua usulan', score: 0 },
      { id: 'E', text: 'Memilih usulan teman dekat', score: 0 }
    ],
    explanation:
      'Jawaban B. Musyawarah membutuhkan pertimbangan objektif berbasis kemaslahatan publik, bukan sekadar mengikuti senioritas atau kedekatan personal. Dengan membandingkan manfaat dan dampak, keputusan lebih berpihak pada kepentingan bersama.',
    tip: 'Dalam TWK Penalaran, cari pilihan yang membuka ruang dialog rasional dan mengutamakan kepentingan publik di atas relasi personal.'
  },
  {
    code: 'DEMO-3',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    topic: 'Pelayanan Publik Prima',
    regulationRef: 'UU No. 25 Tahun 2009 & Core Values BerAKHLAK',
    difficulty: 'HOTS',
    stem: 'Pemohon belum memahami persyaratan layanan. Anda sedang tidak melayani orang lain. Apa yang Anda lakukan?',
    options: [
      {
        id: 'A',
        text: 'Menyuruhnya membaca papan informasi saja',
        score: 2,
        reason: 'Kurang responsif padahal petugas sedang luang.'
      },
      {
        id: 'B',
        text: 'Memintanya datang besok tanpa penjelasan',
        score: 1,
        reason: 'Mengabaikan kewajiban pelayanan publik.'
      },
      {
        id: 'C',
        text: 'Menjelaskan persyaratan dan memeriksa pemahamannya',
        score: 5,
        reason: 'Tindakan paling tuntas: edukasi aktif disertai verifikasi pemahaman pemohon.'
      },
      {
        id: 'D',
        text: 'Memberikan daftar persyaratan dan menjelaskan singkat',
        score: 4,
        reason: 'Sudah membantu, tetapi belum memastikan pemohon benar-benar paham.'
      },
      {
        id: 'E',
        text: 'Menunjukkan letak formulir yang perlu diisi',
        score: 3,
        reason: 'Membantu secara parsial tanpa menjelaskan substansi syarat.'
      }
    ],
    explanation:
      'Pilihan C paling lengkap: pemohon mendapat penjelasan dan Anda memastikan ia memahaminya. D sudah membantu, tetapi belum mengecek pemahaman. E hanya membantu sebagian. A dan B belum cukup menyelesaikan kesulitan pemohon.',
    tip: 'Dalam TKP, bedakan skor 4 dan skor 5 dari kata kunci "tindak lanjut/verifikasi pemahaman". Bobot demo ini bukan kunci resmi BKN.'
  },
  {
    code: 'DEMO-4',
    category: 'TWK',
    subTrack: 'PPPK_KE_ASN',
    examTrack: 'PPPK_KE_ASN',
    topic: 'Transisi PPPK ke PNS & UU ASN No. 20/2023',
    regulationRef: 'UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara',
    difficulty: 'HOTS',
    stem: 'Seorang Pegawai Pemerintah dengan Perjanjian Kerja (PPPK) yang telah mengabdi dengan predikat kinerja "Sangat Baik" berkeinginan mengikuti seleksi pengangkatan menjadi PNS pada formasi tahun 2027. Berdasarkan UU No. 20 Tahun 2023 dan prinsip Sistem Merit, ketentuan hukum yang berlaku adalah ...',
    options: [
      {
        id: 'A',
        text: 'PPPK otomatis diangkat menjadi PNS tanpa tes setelah masa kontrak 5 tahun berakhir',
        score: 0
      },
      {
        id: 'B',
        text: 'PPPK memiliki hak kesempatan yang setara untuk melamar menjadi PNS sepanjang memenuhi batas usia, kualifikasi pendidikan, izin PPK, dan lulus tahapan seleksi kompetensi CAT secara objektif',
        score: 5
      },
      {
        id: 'C',
        text: 'PPPK dilarang keras melamar formasi CPNS selama seumur hidup meskipun kontraknya telah selesai',
        score: 0
      },
      {
        id: 'D',
        text: 'Pengangkatan PPPK menjadi PNS cukup diputuskan melalui surat rekomendasi kepala dinas tanpa melalui sistem CAT BKN',
        score: 0
      },
      {
        id: 'E',
        text: 'Masa kerja dan pengalaman teknis selama menjadi PPPK dihapus seluruhnya dan tidak boleh dicantumkan dalam portofolio',
        score: 0
      }
    ],
    explanation:
      'Kunci B. Dalam rezim UU No. 20 Tahun 2023, PNS dan PPPK sama-sama berkedudukan sebagai Pegawai ASN. Namun, alih status dari PPPK menjadi PNS tidak berlangsung otomatis tanpa seleksi, melainkan wajib melalui mekanisme seleksi berbasis Sistem Merit (CAT BKN) dengan memenuhi syarat batas usia dan persetujuan Pejabat Pembina Kepegawaian (PPK).',
    tip: 'Pahami fakta penting 2027: Alih status PPPK ke PNS wajib lulus ambang batas seleksi CAT BKN—itulah mengapa penguasaan SKD & Kompetensi Teknis mutlak diperlukan.'
  },
  {
    code: 'DEMO-5',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    topic: 'Non-Guru ke ASN · Penata & Operator Layanan Operasional',
    regulationRef: 'KepmenPANRB Jabatan Pelaksana & Peraturan ANRI No. 5/2021',
    difficulty: 'HOTS',
    stem: 'Pada seleksi pengangkatan tenaga Non-Guru (Teknis, Administrasi, dan Operasional) menjadi ASN pada jabatan Pengelola/Operator Layanan Operasional, seorang petugas menerima surat masuk berklasifikasi "Sangat Segera" yang ditujukan kepada Kepala Badan yang sedang berdinas di luar kota. Tindakan administrasi perkantoran modern yang paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyimpan surat fisik tersebut di dalam laci sampai Kepala Badan kembali minggu depan',
        score: 0
      },
      {
        id: 'B',
        text: 'Membuka, memutus, dan membalas sendiri isi surat tersebut atas nama Kepala Badan tanpa izin',
        score: 0
      },
      {
        id: 'C',
        text: 'Meregistrasi surat ke dalam aplikasi SRIKANDI/e-Office, memindai (scan) sesuai standar autentikasi, lalu meneruskan lembar disposisi elektronik kepada Kepala Badan dan Pelaksana Harian (Plh.) secara real-time',
        score: 5
      },
      {
        id: 'D',
        text: 'Memotret surat menggunakan kamera ponsel lalu mengunggahnya ke media sosial kantor',
        score: 0
      },
      {
        id: 'E',
        text: 'Mengembalikan surat tersebut kepada kurir pengirim karena pimpinan sedang tidak berada di tempat',
        score: 0
      }
    ],
    explanation:
      'Kunci C. Soal seleksi Teknis Non-Guru (Administrasi & Layanan Operasional) tahun 2027 sangat menekankan penguasaan Sistem Pemerintahan Berbasis Elektronik (SPBE), aplikasi kearsipan nasional SRIKANDI, serta alur disposisi berjenjang kepada pejabat definitif maupun Plh.',
    tip: 'Untuk formasi Non-Guru (Teknis/Administrasi/Operasional), kuasai alur aplikasi SRIKANDI, Tata Naskah Dinas (Peraturan ANRI 5/2021), dan SOP Layanan Publik.'
  },
  {
    code: 'DEMO-6',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    topic: 'Jebakan Rata-Rata Harmonik Kecepatan',
    regulationRef: 'KepmenPANRB No. 321/2024 · Numerik HOTS',
    difficulty: 'HOTS',
    stem: 'Tim pemeriksa lapangan menempuh perjalanan pergi-pulang dengan rute dan jarak yang sama persis. Saat berangkat ke lokasi, kecepatan rata-rata mobil dinas adalah 60 km/jam. Saat pulang, karena hujan deras, kecepatan rata-ratanya hanya 40 km/jam. Berapakah kecepatan rata-rata untuk seluruh perjalanan pergi-pulang tersebut?',
    options: [
      { id: 'A', text: '50 km/jam', score: 0 },
      { id: 'B', text: '48 km/jam', score: 5 },
      { id: 'C', text: '45 km/jam', score: 0 },
      { id: 'D', text: '52 km/jam', score: 0 },
      { id: 'E', text: '54 km/jam', score: 0 }
    ],
    explanation:
      'Kunci B (48 km/jam). Lebih dari 70% peserta terjebak memilih A (50 km/jam) karena langsung merata-ratakan (60+40)/2. Padahal karena waktu tempuh saat pergi dan pulang berbeda, Anda wajib memakai Rata-rata Harmonik: V_rata = (2 × V1 × V2) / (V1 + V2) = (2 × 60 × 40) / (60 + 40) = 4.800 / 100 = 48 km/jam.',
    tip: 'Rumus Emas Kecepatan Pergi-Pulang Jarak Sama: V = (2 × V1 × V2) / (V1 + V2). Di akun Premium, terdapat 35+ rumus pintas TIU seperti ini.'
  },
  {
    code: 'DEMO-7',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    topic: 'Integritas & Konflik Kepentingan (UU 30/2014)',
    regulationRef: 'UU No. 30 Tahun 2014 & UU No. 20 Tahun 2023',
    difficulty: 'HOTS',
    stem: 'Anda ditunjuk sebagai anggota tim verifikator bantuan hibah daerah. Saat memeriksa berkas, Anda menemukan salah satu yayasan pemohon diketuai oleh adik kandung Anda sendiri. Berdasarkan UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan terkait Konflik Kepentingan, tindakan hukum yang wajib Anda lakukan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Tetap menilai berkas yayasan adik Anda secara diam-diam sambil berjanji dalam hati akan objektif',
        score: 0
      },
      {
        id: 'B',
        text: 'Mendeklarasikan adanya konflik kepentingan secara tertulis kepada atasan dan mengundurkan diri (recusal) dari proses verifikasi berkas yayasan tersebut',
        score: 5
      },
      {
        id: 'C',
        text: 'Langsung mencoret dan menggugurkan berkas yayasan adik Anda tanpa pemeriksaan agar terlihat tegas',
        score: 0
      },
      {
        id: 'D',
        text: 'Membantu memperbaiki dokumen yayasan adik Anda di luar jam kantor agar lolos verifikasi',
        score: 0
      },
      {
        id: 'E',
        text: 'Meminta imbalan pembagian dana hibah apabila yayasan tersebut berhasil lolos',
        score: 0
      }
    ],
    explanation:
      'Kunci B. Pasal 42–44 UU No. 30 Tahun 2014 mengatur secara tegas bahwa pejabat/aparatur yang memiliki potensi Konflik Kepentingan (termasuk hubungan darah/keluarga) WAJIB melaporkan secara tertulis kepada atasan dan tidak ikut serta dalam pengambilan keputusan kasus tersebut.',
    tip: 'Ingat rumus Konflik Kepentingan di TWK & TKP: Bukan sekadar "berjanji objektif dalam hati", melainkan Wajib Deklarasi Tertulis + Mundur dari Penilaian Terkait.'
  },
  {
    code: 'DEMO-8',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    topic: 'TIK · Tata Kelola AI & UU Pelindungan Data Pribadi',
    regulationRef: 'UU No. 27 Tahun 2022 (UU PDP) & Tata Kelola SPBE 2027',
    difficulty: 'HOTS',
    stem: 'Untuk mengejar tenggat laporan harian, rekan kerja Anda menyarankan agar daftar 5.000 data pemohon layanan yang memuat NIK, nomor telepon, dan riwayat keluhan diunggah ke sebuah situs chatbot AI gratis di internet untuk dirangkum otomatis. Sikap Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menolak pengunggahan data pribadi warga ke AI publik karena melanggar UU PDP, menjelaskan risikonya kepada rekan, dan menggunakan fitur olah data lokal resmi yang terotorisasi',
        score: 5,
        reason: 'Bobot 5/5. Mematuhi UU No. 27 Tahun 2022 (UU PDP), mencegah kebocoran data siber, mengedukasi rekan, dan memberi solusi kerja yang sah.'
      },
      {
        id: 'B',
        text: 'Menyarankan rekan untuk berkonsultasi terlebih dahulu dengan tim keamanan informasi/TI sebelum mengunggah data',
        score: 4,
        reason: 'Bobot 4/5. Berhati-hati sesuai prosedur, tetapi belum langsung mencegah dan menawarkan metode olah data lokal.'
      },
      {
        id: 'C',
        text: 'Menghapus kolom nama warga saja lalu tetap mengunggah kolom NIK dan nomor telepon ke chatbot AI publik',
        score: 3,
        reason: 'Bobot 3/5. NIK dan nomor telepon tetap merupakan Data Pribadi Spesifik/Umum yang dilarang dibocorkan.'
      },
      {
        id: 'D',
        text: 'Mencoba mengunggah 100 baris data warga terlebih dahulu untuk melihat apakah situs AI tersebut aman',
        score: 2,
        reason: 'Bobot 2/5. Membocorkan 100 data warga tetap merupakan pelanggaran hukum UU PDP.'
      },
      {
        id: 'E',
        text: 'Langsung mengunggah seluruh 5.000 data warga ke situs AI publik tersebut agar laporan selesai dalam 5 menit',
        score: 1,
        reason: 'Bobot 1/5. Pelanggaran berat keamanan data negara dan UU Pelindungan Data Pribadi.'
      }
    ],
    explanation:
      'Topik Keamanan Siber, UU PDP (UU No. 27 Tahun 2022), dan Etika Penggunaan AI (AI Governance) merupakan tema baru paling krusial pada TKP dan Kompetensi Teknis 2027. Data pribadi warga tidak boleh pernah dimasukkan ke platform AI publik tak terotorisasi.',
    tip: 'Setiap soal yang menyangkut Data Pribadi Warga (NIK/Rekam Medis/Keuangan) + Platform Pihak Ketiga Gratis = Wajib Tolak & Gunakan Sistem Internal Resmi.'
  },
  {
    code: 'DEMO-9',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    topic: 'Manajerial & Sosiokultural · Mengelola Perubahan',
    regulationRef: 'PermenPANRB No. 38 Tahun 2017 · Standar Kompetensi ASN',
    difficulty: 'HOTS',
    stem: 'Instansi Anda baru saja mengganti proses pelaporan manual menjadi sistem dashboard terintegrasi. Beberapa pegawai senior di ruangan Anda mengeluh kesulitan dan mengajak Anda untuk tetap memakai format kertas lama saja. Sebagai ASN yang memiliki kompetensi Mengelola Perubahan, tindakan Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menjadi teladan penggunaan sistem baru, membuat catatan langkah praktis yang mudah diikuti, serta mendampingi pegawai senior tersebut hingga mahir mengoperasikannya',
        score: 5,
        reason: 'Bobot 5/5. Memenuhi kompetensi Mengelola Perubahan Level 2–3: adaptif secara pribadi sekaligus aktif memfasilitasi transisi rekan kerja.'
      },
      {
        id: 'B',
        text: 'Menjelaskan manfaat efisiensi sistem baru dengan sopan dan menyarankan mereka mengikuti sesi bimbingan teknis TI',
        score: 4,
        reason: 'Bobot 4/5. Mendukung perubahan secara positif, namun belum memberikan pendampingan kolaboratif langsung.'
      },
      {
        id: 'C',
        text: 'Menggunakan sistem baru untuk laporan pribadi Anda sendiri dan membiarkan rekan senior memakai cara lama',
        score: 3,
        reason: 'Bobot 3/5. Hanya patuh secara individu (Level 1) tanpa membangun sinergi perubahan unit.'
      },
      {
        id: 'D',
        text: 'Ikut kembali menggunakan format kertas lama saat bekerja bersama rekan senior agar tidak dianggap sombong',
        score: 2,
        reason: 'Bobot 2/5. Menghambat transformasi digital organisasi.'
      },
      {
        id: 'E',
        text: 'Memimpin aksi penolakan penggunaan aplikasi baru karena dinilai menambah beban belajar pegawai',
        score: 1,
        reason: 'Bobot 1/5. Resisten terhadap kebijakan reformasi birokrasi.'
      }
    ],
    explanation:
      'Pada seleksi PPPK & Pengangkatan Non-ASN, subtes Manajerial-Sosiokultural memiliki bobot penentu kelulusan terbesar bersama Kompetensi Teknis. Kunci meraih skor 5 pada PermenPANRB 38/2017 adalah menjadi penggerak (enabler) bagi rekan sekitar, bukan sekadar patuh sendirian.',
    tip: 'Rumus Skor 5 Manajerial (PermenPANRB 38/2017): Lakukan dengan benar (Level 1) + Bantu/Bimbing rekan kerja menerapkan (Level 2–3).'
  },
  {
    code: 'DEMO-10',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    topic: 'Wawancara CAT · Netralitas ASN & Etika Medsos',
    regulationRef: 'UU No. 20 Tahun 2023 & SKB 5 Lembaga Netralitas ASN',
    difficulty: 'HOTS',
    stem: 'Di luar jam kerja kantor, seorang kerabat yang menjadi tim sukses kandidat kepala daerah meminta Anda menekan tombol "Suka" (Like) dan membagikan unggahan visi-misi kandidat tersebut di akun media sosial pribadi Anda. Sikap yang paling tepat sesuai regulasi Netralitas ASN adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menolak dengan santun sambil menjelaskan bahwa asas netralitas ASN melekat 24 jam termasuk larangan memberikan like, komentar, atau membagikan konten kampanye di akun pribadi',
        score: 5,
        reason: 'Bobot 5/5. Mematuhi secara utuh SKB Netralitas ASN di ruang digital disertai komunikasi edukatif yang tegas dan santun.'
      },
      {
        id: 'B',
        text: 'Mengabaikan permintaan tersebut dan memastikan akun media sosial pribadi tidak berinteraksi dengan akun kampanye mana pun',
        score: 4,
        reason: 'Bobot 4/5. Menjaga netralitas dengan benar, namun belum memberikan edukasi/penjelasan yang meluruskan pemahaman kerabat.'
      },
      {
        id: 'C',
        text: 'Hanya menekan tombol "Suka" (Like) tanpa menulis komentar karena menganggap tanda suka bukan bentuk kampanye',
        score: 3,
        reason: 'Bobot 3/5. Berdasarkan SKB Netralitas ASN, memberikan Like pada unggahan kampanye sudah dikategorikan sebagai pelanggaran netralitas.'
      },
      {
        id: 'D',
        text: 'Membagikan unggahan tersebut pada malam hari karena merasa sedang tidak mengenakan seragam dinas',
        score: 2,
        reason: 'Bobot 2/5. Status netralitas ASN berlaku baik di dalam maupun di luar jam kedinasan.'
      },
      {
        id: 'E',
        text: 'Ikut mengajak rekan-rekan satu kantor di grup WhatsApp untuk mendukung dan memilih kandidat tersebut',
        score: 1,
        reason: 'Bobot 1/5. Pelanggaran berat disiplin dan netralitas ASN.'
      }
    ],
    explanation:
      'Banyak peserta seleksi gugur atau kehilangan poin pada Wawancara CAT karena mengira memberikan "Like" di media sosial pribadi di luar jam kantor diperbolehkan. SKB Netralitas ASN secara eksplisit melarang aktivitas like, comment, share, maupun pose jari kampanye.',
    tip: 'Ingat Aturan Besi Netralitas Medsos ASN: NOL Like, NOL Comment, NOL Share konten kontestasi politik—24 jam sehari, 7 hari seminggu.'
  }
];
