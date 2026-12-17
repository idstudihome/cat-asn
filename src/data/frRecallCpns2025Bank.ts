import type { Question, TrialTrackId } from '../types';

/**
 * Bank Soal Recall & FR CPNS–PPPK 2025 Menyeluruh (60 Butir Terverifikasi)
 * + Saringan Potensi Tertinggi Keluar di CAT BKN 2027.
 *
 * Prinsip kurasi:
 * - Mengacu pada KepmenPANRB No. 321/2024 (SKD CPNS) & KepmenPANRB No. 347/348/349/2024 (PPPK)
 *   serta pemetaan pola kisi-kisi CAT BKN 2027.
 * - Panjang seluruh opsi dijaga seimbang (anti-generik, bebas bias jawaban terpanjang).
 * - Pembahasan & tips bebas huruf opsi statis (aman saat pengacakan posisi opsi).
 * - Soal berpotensi tinggi keluar di 2027 diberi `questionPool: 'both'` dan terdata pada
 *   `FR_2025_HIGH_PROBABILITY_2027_CODES` agar langsung tersedia di Latihan maupun Tryout 2027.
 */
export const FR_RECALL_CPNS_2025_BANK: Question[] = [
  // ============================================================================
  // 1. SKD CPNS UMUM — TWK RECALL / FR 2025 (12 SOAL · 5 SUB-INDIKATOR LENGKAP)
  // ============================================================================
  {
    code: 'FR25-CPNS-TWK01',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Nasionalisme & Prioritas Produk Dalam Negeri (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · Indikator Nasionalisme (TKDN)',
    difficulty: 'Sedang',
    stem: 'Sebuah instansi daerah hendak mengadakan perangkat komputer pelayanan publik. Produk lokal bersertifikat TKDN memenuhi seluruh spesifikasi teknis meski mereknya kurang populer dibanding produk impor seharga sama. Sikap pejabat pengadaan yang mencerminkan nasionalisme konstitusional adalah ...',
    options: [
      {
        id: 'A',
        text: 'Memilih produk dalam negeri bersertifikat TKDN karena kualitasnya memenuhi standar spesifikasi instansi',
        score: 5,
        reason: 'Memprioritaskan produk dalam negeri yang memenuhi mutu adalah wujud nyata nasionalisme ekonomi dan kebijakan TKDN.'
      },
      {
        id: 'B',
        text: 'Memilih produk impor bermerek terkenal agar citra ruang pelayanan terlihat lebih modern bagi pengunjung',
        score: 0,
        reason: 'Mengutamakan prestise merek asing mengabaikan keberpihakan pada kemandirian industri nasional.'
      },
      {
        id: 'C',
        text: 'Menunda pengadaan hingga tahun anggaran berikutnya sampai produk lokal memiliki merek berskala global',
        score: 0,
        reason: 'Menghambat pelayanan publik dengan syarat merek global yang tidak diperlukan secara teknis.'
      },
      {
        id: 'D',
        text: 'Membagi anggaran pengadaan secara acak antara barang impor dan lokal tanpa kajian pemenuhan TKDN',
        score: 0,
        reason: 'Tidak konsisten dengan kewajiban afirmasi produk dalam negeri pada belanja pemerintah.'
      },
      {
        id: 'E',
        text: 'Mengubah spesifikasi teknis tender agar hanya merek asing tertentu yang dapat lolos verifikasi administrasi',
        score: 0,
        reason: 'Mengarahkan spesifikasi pada merek tertentu melanggar prinsip persaingan sehat dan pengadaan berintegritas.'
      }
    ],
    explanation:
      'Nasionalisme dalam FR TWK BKN 2025–2027 diuji lewat keputusan konkret, bukan hafalan definisi. Ketika produk dalam negeri bersertifikat TKDN telah memenuhi seluruh spesifikasi teknis, memilih produk nasional memperkuat ekonomi bangsa sekaligus patuh pada regulasi belanja negara.',
    tip: 'Pola FR TWK Nasionalisme: pilih tindakan nyata yang membela kemandirian bangsa tanpa mengorbankan standar kualitas dan aturan.'
  },
  {
    code: 'FR25-CPNS-TWK02',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'practice',
    topic: 'FR 2025 · Nasionalisme vs Etnosentrisme di Birokrasi',
    regulationRef: 'KepmenPANRB No. 321/2024 · Indikator Nasionalisme',
    difficulty: 'Sedang',
    stem: 'Dalam seleksi ketua tim proyek lintas daerah, seorang pegawai mengusulkan agar posisi tersebut selalu diisi pegawai yang berasal dari suku mayoritas setempat supaya koordinasi lebih mudah. Pandangan tersebut keliru secara kebangsaan karena ...',
    options: [
      {
        id: 'A',
        text: 'Mengutamakan sentimen kedaerahan sempit dibanding kompetensi objektif dan prinsip kesetaraan warga negara',
        score: 5,
        reason: 'Usulan tersebut adalah bentuk etnosentrisme yang bertentangan dengan semangat persatuan dan sistem merit ASN.'
      },
      {
        id: 'B',
        text: 'Membuat anggaran rapat koordinasi lintas daerah menjadi lebih besar akibat perbedaan bahasa daerah pegawai',
        score: 0,
        reason: 'Inti persoalan bukan biaya rapat, melainkan diskriminasi berbasis asal daerah yang melanggar prinsip kebangsaan.'
      },
      {
        id: 'C',
        text: 'Menghambat pegawai senior memperoleh tunjangan jabatan tambahan pada proyek strategis kementerian',
        score: 0,
        reason: 'Tidak menyentuh nilai dasar nasionalisme dan persatuan dalam pelayanan publik.'
      },
      {
        id: 'D',
        text: 'Mengurangi kecepatan penyusunan laporan administrasi harian di tingkat unit kerja kecamatan',
        score: 0,
        reason: 'Fokus sempit pada urusan teknis laporan, bukan akar pelanggaran nilai kebangsaan.'
      },
      {
        id: 'E',
        text: 'Mengharuskan seluruh anggota tim mempelajari seluruh adat istiadat daerah sebelum proyek dimulai',
        score: 0,
        reason: 'Mengenal budaya lokal justru positif, sedangkan masalah utamanya adalah pengutamaan suku secara eksklusif.'
      }
    ],
    explanation:
      'Etnosentrisme dan primordialisme sempit melemahkan integrasi nasional. Dalam birokrasi NKRI, kepemimpinan tim wajib didasarkan pada kompetensi, integritas, dan kesetaraan seluruh anak bangsa tanpa membeda-bedakan suku atau daerah asal.',
    tip: 'Bedakan Nasionalisme (persatuan setara lintas daerah) dengan Etnosentrisme/Chauvinisme (mengunggulkan kelompok sendiri secara eksklusif).'
  },
  {
    code: 'FR25-CPNS-TWK03',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Integritas & Benturan Kepentingan Rekanan (Potensi 2027)',
    regulationRef: 'UU No. 20/2001 & UU ASN No. 20/2023 · Indikator Integritas',
    difficulty: 'Sedang',
    stem: 'Panitia seleksi vendor mengetahui bahwa salah satu perusahaan peserta lelang dimiliki oleh adik kandungnya sendiri. Meskipun perusahaan tersebut berpengalaman baik, langkah paling berintegritas yang wajib diambil panitia itu adalah ...',
    options: [
      {
        id: 'A',
        text: 'Melaporkan potensi benturan kepentingan secara tertulis kepada atasan dan mengundurkan diri dari tim penilai',
        score: 5,
        reason: 'Deklarasi konflik kepentingan dan penarikan diri menjaga objektivitas serta kepercayaan publik terhadap hasil lelang.'
      },
      {
        id: 'B',
        text: 'Tetap menjadi penilai sambil berjanji dalam hati akan memberikan skor objektif tanpa memihak keluarga',
        score: 0,
        reason: 'Janji pribadi tidak menghapus konflik kepentingan struktural maupun persepsi ketidakadilan di mata publik.'
      },
      {
        id: 'C',
        text: 'Langsung menggugurkan perusahaan adiknya sejak tahap pendaftaran agar terhindar dari kecurigaan rekan kerja',
        score: 0,
        reason: 'Menggugurkan peserta tanpa dasar hukum juga melanggar asas keadilan; yang wajib mundur adalah penilai yang berkonflik.'
      },
      {
        id: 'D',
        text: 'Meminta rekan sesama panitia merahasiakan hubungan keluarga tersebut sampai pemenang lelang diumumkan resmi',
        score: 0,
        reason: 'Menyembunyikan konflik kepentingan merupakan pelanggaran serius terhadap etika dan transparansi pengadaan.'
      },
      {
        id: 'E',
        text: 'Mengizinkan adiknya tetap ikut lelang dengan syarat seluruh komunikasi teknis hanya dilakukan melalui pesan pribadi',
        score: 0,
        reason: 'Komunikasi pribadi di luar kanal resmi justru memperbesar risiko kolusi dan ketidakwajaran proses lelang.'
      }
    ],
    explanation:
      'Dalam tata kelola pemerintahan bersih, konflik kepentingan tidak diselesaikan dengan "janji netral" atau mendiskualifikasi peserta secara sepihak. Solusi berintegritas adalah deklarasi tertulis (disclosure) dan menarik diri dari proses penilaian (recusal).',
    tip: 'Kata kunci FR TWK Integritas saat ada hubungan keluarga/rekanan: DEKLARASI TERTULIS + MUNDUR DARI PENILAIAN.'
  },
  {
    code: 'FR25-CPNS-TWK04',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'practice',
    topic: 'FR 2025 · Integritas Pertanggungjawaban Anggaran Dinas',
    regulationRef: 'KepmenPANRB No. 321/2024 · Indikator Integritas (Akuntabilitas)',
    difficulty: 'Standar',
    stem: 'Seorang staf selesai melaksanakan perjalanan dinas lebih cepat satu hari dari jadwal surat tugas sehingga sisa uang penginapan masih utuh. Rekan kerjanya menyarankan agar kuitansi hotel tetap dibuat penuh sesuai pagu. Tindakan berintegritas staf tersebut adalah ...',
    options: [
      {
        id: 'A',
        text: 'Melaporkan realisasi biaya sesuai bukti pengeluaran sebenarnya dan mengembalikan sisa anggaran ke kas negara',
        score: 5,
        reason: 'Prinsip at-cost dan akuntabilitas keuangan negara menuntut pertanggungjawaban riil tanpa mark-up kuitansi.'
      },
      {
        id: 'B',
        text: 'Mengikuti saran rekan kerja agar realisasi penyerapan anggaran unit kerja mencapai seratus persen',
        score: 0,
        reason: 'Membuat kuitansi fiktif demi target serapan merupakan tindak pidana korupsi manipulasi pertanggungjawaban.'
      },
      {
        id: 'C',
        text: 'Menggunakan sisa uang hotel untuk membeli oleh-oleh bagi seluruh staf kantor sebagai bentuk kebersamaan',
        score: 0,
        reason: 'Penggunaan uang negara di luar peruntukan sah tetap merupakan penyimpangan anggaran.'
      },
      {
        id: 'D',
        text: 'Memperpanjang masa tinggal pribadi satu malam di kota tujuan agar kuitansi sesuai jadwal surat tugas awal',
        score: 0,
        reason: 'Memakai biaya negara untuk kepentingan pribadi setelah tugas dinas selesai melanggar etika integritas.'
      },
      {
        id: 'E',
        text: 'Menyimpan sisa dana tersebut di rekening pribadi sementara waktu sebagai cadangan kegiatan kantor berikutnya',
        score: 0,
        reason: 'Dana negara wajib disetor kembali sesuai mekanisme bendahara, bukan disimpan pada rekening pribadi.'
      }
    ],
    explanation:
      'Kejujuran dalam laporan keuangan dinas (prinsip at-cost) adalah indikator inti integritas ASN. Realisasi wajib sesuai bukti pengeluaran sah, dan setiap kelebihan wajib disetorkan kembali ke kas negara melalui bendahara pengeluaran.',
    tip: 'Tolak segala bentuk kuitansi fiktif atau pembenaran "untuk kebersamaan kantor"; kunci integritas selalu laporan riil + setor sisa dana.'
  },
  {
    code: 'FR25-CPNS-TWK05',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · 5 Nilai Dasar Bela Negara (UU 23/2019 PSDN · Potensi 2027)',
    regulationRef: 'UU No. 23/2019 Pasal 7 · Indikator Bela Negara',
    difficulty: 'Sedang',
    stem: 'Seorang tenaga kesehatan sukarela bertugas di posko pengungsian bencana pada hari libur nasional meski harus menunda rencana liburan bersama keluarganya. Dalam kerangka nilai dasar Bela Negara menurut UU PSDN, tindakan tersebut paling tepat mencerminkan ...',
    options: [
      {
        id: 'A',
        text: 'Rela berkorban untuk bangsa dan negara dengan mendahulukan kepentingan keselamatan masyarakat luas',
        score: 5,
        reason: 'Menunda kepentingan pribadi demi membantu warga terdampak bencana adalah inti nilai rela berkorban untuk bangsa.'
      },
      {
        id: 'B',
        text: 'Kemampuan awal bela negara yang diwujudkan melalui kebugaran jasmani dan latihan baris-berbaris rutin',
        score: 0,
        reason: 'Fokus kasus bukan kebugaran fisik/latihan dasar, melainkan pengorbanan waktu pribadi untuk kepentingan publik.'
      },
      {
        id: 'C',
        text: 'Cinta tanah air yang diwujudkan melalui pelestarian kekayaan alam serta kebanggaan terhadap warisan budaya',
        score: 0,
        reason: 'Cinta tanah air menitikberatkan pelestarian wilayah, budaya, dan produk bangsa, bukan pengorbanan kepentingan pribadi.'
      },
      {
        id: 'D',
        text: 'Kesadaran berbangsa dan bernegara melalui kepatuhan membayar pajak serta menaati peraturan lalu lintas',
        score: 0,
        reason: 'Sadar berbangsa menonjolkan hak-kewajiban warga negara secara tertib, sedangkan kasus ini menyoroti pengorbanan sukarela.'
      },
      {
        id: 'E',
        text: 'Setia pada Pancasila sebagai ideologi negara melalui pengamalan nilai musyawarah di lingkungan tempat tinggal',
        score: 0,
        reason: 'Setia pada Pancasila fokus pada pengamalan ideologi dasar, sedangkan sorotan utama soal adalah menunda liburan pribadi.'
      }
    ],
    explanation:
      'UU No. 23 Tahun 2019 Pasal 7 ayat (3) merinci 5 nilai dasar Bela Negara: (1) Cinta Tanah Air, (2) Sadar Berbangsa dan Bernegara, (3) Setia pada Pancasila sebagai Ideologi Negara, (4) Rela Berkorban untuk Bangsa dan Negara, dan (5) Kemampuan Awal Bela Negara. Menunda kepentingan pribadi demi membantu sesama saat bencana merupakan indikator khas Rela Berkorban.',
    tip: 'Peta cepat FR Bela Negara: Pengorbanan waktu/harta/kenyamanan pribadi = Rela Berkorban; Produk/budaya/wilayah = Cinta Tanah Air; Tertib hukum/pajak = Sadar Berbangsa.'
  },
  {
    code: 'FR25-CPNS-TWK06',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Bela Negara Menghadapi Ancaman Non-Militer Siber (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · Bela Negara Era Digital',
    difficulty: 'Sedang',
    stem: 'Menjelang agenda nasional, beredar pesan berantai provokatif tanpa sumber resmi yang menuduh instansi publik memanipulasi data kependudukan dan mengajak warga memboikot layanan. Peran bela negara non-militer paling tepat yang dilakukan ASN adalah ...',
    options: [
      {
        id: 'A',
        text: 'Memverifikasi fakta melalui kanal resmi instansi lalu membagikan klarifikasi akurat secara tenang kepada lingkungan sekitar',
        score: 5,
        reason: 'Literasi digital, verifikasi fakta, dan diseminasi klarifikasi resmi memutus rantai disinformasi tanpa memicu kegaduhan.'
      },
      {
        id: 'B',
        text: 'Meneruskan pesan tersebut ke seluruh grup lingkungan sambil menambahkan pertanyaan apakah isinya benar atau salah',
        score: 0,
        reason: 'Ikut menyebarkan hoaks meski dibubuhi tanda tanya tetap memperluas kepanikan dan disinformasi.'
      },
      {
        id: 'C',
        text: 'Membalas pengirim pesan menggunakan komentar bernada emosi agar masyarakat takut ikut menyebarkan isu tersebut',
        score: 0,
        reason: 'Respons emosional memperkeruh suasana dan tidak mencerminkan etika komunikasi publik ASN.'
      },
      {
        id: 'D',
        text: 'Mengabaikan pesan tersebut sepenuhnya karena urusan klarifikasi informasi hanya menjadi tugas humas pemerintah pusat',
        score: 0,
        reason: 'Sikap apatis membiarkan hoaks merusak kepercayaan masyarakat terhadap layanan negara.'
      },
      {
        id: 'E',
        text: 'Menutup sementara seluruh akun media sosial pribadi agar tidak pernah menerima pesan informasi apa pun dari masyarakat',
        score: 0,
        reason: 'Menarik diri dari ruang digital tidak membantu mengedukasi masyarakat menghadapi ancaman disinformasi.'
      }
    ],
    explanation:
      'Disinformasi dan polarisasi digital termasuk ancaman non-militer berdimensi ideologi dan informasi. Bela negara ASN di era digital diwujudkan melalui saring sebelum berbagi, verifikasi kanal resmi, dan edukasi klarifikasi secara santun dan berbasis data.',
    tip: 'Pada soal ancaman non-militer/hoaks: pilih VERIFIKASI RESMI + KLARIFIKASI TENANG, hindari meneruskan mentah atau bersikap pasif.'
  },
  {
    code: 'FR25-CPNS-TWK07',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Pilar Negara: Pembedaan Sila ke-2 dan Sila ke-5 Pancasila (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · Pilar Negara (Pancasila)',
    difficulty: 'HOTS',
    stem: 'Pemerintah daerah membangun akses jalan, subsidi listrik, dan jaringan internet merata hingga desa terluar agar pelaku UMKM desa memperoleh peluang pemasaran yang setara dengan wilayah perkotaan. Kebijakan tersebut paling kuat mencerminkan pengamalan Pancasila sila ...',
    options: [
      {
        id: 'A',
        text: 'Kelima, karena menitikberatkan pemerataan kesejahteraan ekonomi dan keadilan distributif bagi seluruh lapisan masyarakat',
        score: 5,
        reason: 'Pemerataan infrastruktur ekonomi dan kesejahteraan publik lintas wilayah merupakan esensi Sila ke-5 (Keadilan Sosial).'
      },
      {
        id: 'B',
        text: 'Kedua, karena seluruh program pembangunan pemerintah pada dasarnya menyangkut martabat kemanusiaan warga negara',
        score: 0,
        reason: 'Sila ke-2 berfokus pada harkat, HAM, dan perlakuan manusiawi individu; pemerataan akses ekonomi merujuk Sila ke-5.'
      },
      {
        id: 'C',
        text: 'Ketiga, karena pembangunan jalan desa otomatis menyatukan keragaman adat dan bahasa antarkecamatan setempat',
        score: 0,
        reason: 'Tujuan utama pada soal adalah kesetaraan peluang ekonomi UMKM, bukan semata penyatuan budaya.'
      },
      {
        id: 'D',
        text: 'Keempat, karena setiap proyek daerah harus melalui pembahasan anggaran dan persetujuan lembaga legislatif daerah',
        score: 0,
        reason: 'Sila ke-4 menekankan mekanisme musyawarah/demokrasi, bukan substansi pemerataan kesejahteraan ekonomi.'
      },
      {
        id: 'E',
        text: 'Kesatu, karena semangat berbagi rezeki antardaerah selaras dengan ajaran moral seluruh agama yang diakui di Indonesia',
        score: 0,
        reason: 'Sila ke-1 menitikberatkan kebebasan dan kerukunan beragama, bukan kebijakan pemerataan ekonomi wilayah.'
      }
    ],
    explanation:
      'Jebakan paling sering di FR TWK adalah membedakan Sila ke-2 dan Sila ke-5. Sila ke-2 menyoroti perlakuan setara atas harkat kemanusiaan, anti-diskriminasi, dan empati kemanusiaan. Sila ke-5 menyoroti pemerataan akses sumber daya, keseimbangan hak-kewajiban, dan kesejahteraan ekonomi sosial bagi seluruh rakyat.',
    tip: 'Trik pembeda FR Pancasila: HAM/empati/non-diskriminasi individu = Sila 2; Pemerataan fasilitas/ekonomi/kesejahteraan sosial = Sila 5.'
  },
  {
    code: 'FR25-CPNS-TWK08',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Pilar Negara: Pengujian Undang-Undang di UUD NRI 1945 (Potensi 2027)',
    regulationRef: 'UUD NRI 1945 Pasal 24A & 24C · Pilar Negara',
    difficulty: 'Sedang',
    stem: 'Sebuah kelompok masyarakat menilai terdapat pasal dalam Peraturan Pemerintah yang bertentangan dengan Undang-Undang di atasnya. Berdasarkan pembagian kewenangan kekuasaan kehakiman dalam UUD NRI 1945, permohonan uji materiil tersebut diajukan kepada ...',
    options: [
      {
        id: 'A',
        text: 'Mahkamah Agung, karena berwenang menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang',
        score: 5,
        reason: 'Pasal 24A ayat (1) UUD 1945 menetapkan uji peraturan di bawah UU terhadap UU adalah kewenangan Mahkamah Agung.'
      },
      {
        id: 'B',
        text: 'Mahkamah Konstitusi, karena berwenang mengadili seluruh jenis pengujian peraturan negara pada tingkat pertama dan terakhir',
        score: 0,
        reason: 'MK hanya menguji Undang-Undang terhadap UUD 1945 (Pasal 24C), bukan Peraturan Pemerintah terhadap UU.'
      },
      {
        id: 'C',
        text: 'Dewan Perwakilan Rakyat, karena memegang fungsi legislasi sehingga berwenang membatalkan seluruh peraturan pelaksana',
        score: 0,
        reason: 'DPR menjalankan fungsi legislasi dan pengawasan, bukan lembaga yudisial penguji materiil peraturan.'
      },
      {
        id: 'D',
        text: 'Komisi Yudisial, karena berperan menjaga keluhuran martabat hakim serta keselarasan norma hukum di Indonesia',
        score: 0,
        reason: 'KY berwenang mengusulkan hakim agung dan menjaga kode etik hakim, bukan menguji peraturan.'
      },
      {
        id: 'E',
        text: 'Majelis Permusyawaratan Rakyat, karena merupakan lembaga pengubah dan penetap konstitusi tertinggi di Indonesia',
        score: 0,
        reason: 'MPR berwenang mengubah/menetapkan UUD, bukan menguji Peraturan Pemerintah.'
      }
    ],
    explanation:
      'Ini salah satu soal pilar UUD 1945 yang paling sering keluar karena peserta kerap tertukar antara MA dan MK. Berdasarkan Pasal 24A ayat (1), Mahkamah Agung menguji peraturan di bawah UU (PP, Perpres, Permen, Perda) terhadap UU. Sementara Pasal 24C ayat (1) menetapkan Mahkamah Konstitusi menguji UU terhadap UUD NRI 1945.',
    tip: 'Rumus hafal anti-tertukar: UU vs UUD → MK (Pasal 24C); Di bawah UU (PP/Perpres/Perda) vs UU → MA (Pasal 24A).'
  },
  {
    code: 'FR25-CPNS-TWK09',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'practice',
    topic: 'FR 2025 · Pilar Negara: Urusan Pemerintahan Absolut Pusat (NKRI)',
    regulationRef: 'UU No. 23/2014 Pasal 10 · Pilar Negara (NKRI)',
    difficulty: 'Standar',
    stem: 'Dalam sistem otonomi daerah di Negara Kesatuan Republik Indonesia, pemerintah daerah berwenang mengelola berbagai urusan pelayanan dasar, namun terdapat enam urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan pemerintah pusat. Manakah yang termasuk urusan absolut tersebut?',
    options: [
      {
        id: 'A',
        text: 'Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama',
        score: 5,
        reason: 'Keenam bidang tersebut adalah daftar lengkap urusan pemerintahan absolut menurut Pasal 10 UU No. 23/2014.'
      },
      {
        id: 'B',
        text: 'Pertahanan, keamanan, pendidikan menengah, kesehatan rujukan, moneter nasional, serta agama',
        score: 0,
        reason: 'Pendidikan dan kesehatan termasuk urusan pemerintahan konkuren (dibagi pusat dan daerah), bukan absolut.'
      },
      {
        id: 'C',
        text: 'Politik luar negeri, pertahanan, perhubungan darat, pekerjaan umum, fiskal nasional, serta yustisi',
        score: 0,
        reason: 'Perhubungan dan pekerjaan umum merupakan urusan konkuren, bukan urusan absolut pusat.'
      },
      {
        id: 'D',
        text: 'Keamanan, yustisi, ketenagakerjaan, lingkungan hidup, moneter nasional, serta politik luar negeri',
        score: 0,
        reason: 'Ketenagakerjaan dan lingkungan hidup termasuk urusan pemerintahan konkuren.'
      },
      {
        id: 'E',
        text: 'Politik luar negeri, pertahanan, pariwisata nasional, kelautan, yustisi, serta agama',
        score: 0,
        reason: 'Pariwisata dan kelautan merupakan urusan konkuren pilihan, bukan urusan absolut.'
      }
    ],
    explanation:
      'Berdasarkan Pasal 10 ayat (1) UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, 6 urusan pemerintahan absolut yang sepenuhnya dikelola pemerintah pusat adalah: (1) Politik luar negeri, (2) Pertahanan, (3) Keamanan, (4) Yustisi, (5) Moneter dan fiskal nasional, serta (6) Agama.',
    tip: 'Jembatan keledai 6 Urusan Absolut NKRI: "Po-Per-Ke-Yus-Mo-A" (Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter/fiskal, Agama).'
  },
  {
    code: 'FR25-CPNS-TWK10',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'practice',
    topic: 'FR 2025 · Pilar Negara: Bhinneka Tunggal Ika & Integrasi Sosial',
    regulationRef: 'KepmenPANRB No. 321/2024 · Pilar Negara (Bhinneka Tunggal Ika)',
    difficulty: 'Sedang',
    stem: 'Prinsip Bhinneka Tunggal Ika menolak penyeragaman budaya secara paksa sekaligus menolak pemisahan kelompok yang memicu disintegrasi. Kebijakan layanan publik daerah yang paling selaras dengan prinsip tersebut adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyediakan informasi layanan dalam bahasa Indonesia baku disertai pendampingan bahasa lokal bagi warga yang membutuhkan',
        score: 5,
        reason: 'Menjaga bahasa pemersatu nasional sambil tetap inklusif terhadap keragaman lokal agar semua warga terlayani setara.'
      },
      {
        id: 'B',
        text: 'Mewajibkan seluruh warga pendatang meninggalkan tradisi daerah asalnya agar tercipta keseragaman identitas tunggal',
        score: 0,
        reason: 'Penyeragaman paksa bertentangan dengan semangat penghormatan terhadap keberagaman Bhinneka Tunggal Ika.'
      },
      {
        id: 'C',
        text: 'Memisahkan loket pelayanan masyarakat berdasarkan latar belakang suku agar proses komunikasi berlangsung lebih akrab',
        score: 0,
        reason: 'Segregasi layanan berbasis suku menciptakan eksklusivitas dan bertentangan dengan asas persatuan nasional.'
      },
      {
        id: 'D',
        text: 'Menghapus penggunaan bahasa Indonesia pada papan pengumuman resmi kantor daerah demi mengutamakan identitas lokal',
        score: 0,
        reason: 'Bahasa Indonesia wajib digunakan dalam administrasi dan informasi resmi negara sesuai UU No. 24/2009.'
      },
      {
        id: 'E',
        text: 'Memberikan prioritas waktu pelayanan lebih cepat kepada kelompok masyarakat yang berdomisili paling lama di wilayah itu',
        score: 0,
        reason: 'Diskriminasi berdasarkan lama domisili melanggar prinsip kesetaraan pelayanan publik.'
      }
    ],
    explanation:
      'Bhinneka Tunggal Ika menyeimbangkan kesatuan nasional (Tunggal Ika) dengan penghormatan keragaman (Bhinneka). Menggunakan bahasa Indonesia sebagai standar resmi sekaligus menyediakan pendampingan bahasa lokal menjaga persatuan dan keadilan akses.',
    tip: 'Pola FR Bhinneka Tunggal Ika: tolak penyeragaman paksa (asimilasi ekstrem) dan tolak pemisahan eksklusif (segregasi).'
  },
  {
    code: 'FR25-CPNS-TWK11',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Bahasa Negara: Kalimat Efektif & Kehematan EYD V (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · Bahasa Negara (EYD V)',
    difficulty: 'Sedang',
    stem: 'Manakah kalimat dinas berikut yang paling memenuhi syarat kalimat efektif, kehematan kata, dan kaidah penulisan EYD Edisi V?',
    options: [
      {
        id: 'A',
        text: 'Seluruh peserta seleksi wajib mengunggah dokumen persyaratan melalui portal resmi sebelum batas waktu berakhir.',
        score: 5,
        reason: 'Struktur S-P-O-K jelas, bebas pleonasme, tidak mendobel kata jamak, dan menggunakan ejaan baku.'
      },
      {
        id: 'B',
        text: 'Bagi para seluruh peserta seleksi diwajibkan agar supaya mengunggah dokumen persyaratan di portal resmi.',
        score: 0,
        reason: 'Tidak bersubjek karena diawali preposisi "Bagi", pleonasme "para seluruh", serta "agar supaya".'
      },
      {
        id: 'C',
        text: 'Dalam rapat koordinasi kemarin membahas tentang percepatan pelayanan publik berbasis aplikasi digital nasional.',
        score: 0,
        reason: 'Kehilangan subjek karena preposisi "Dalam" di awal kalimat dan pemborosan kata "membahas tentang".'
      },
      {
        id: 'D',
        text: 'Para pegawai-pegawai instansi tersebut saling bantu-membantu demi untuk menyukseskan program reformasi birokrasi.',
        score: 0,
        reason: 'Pleonasme ganda ("Para pegawai-pegawai", "saling bantu-membantu", dan "demi untuk").'
      },
      {
        id: 'E',
        text: 'Meskipun anggaran terbatas, tetapi unit pelayanan tetap meningkatkan kualitas sarana bagi para masyarakat umum.',
        score: 0,
        reason: 'Konjungsi ganda tidak baku ("Meskipun ... tetapi ...") dan pemborosan kata ("para masyarakat").'
      }
    ],
    explanation:
      'Ciri utama kalimat efektif yang selalu diuji di FR TWK Bahasa Indonesia: (1) memiliki Subjek dan Predikat jelas tanpa terhalang preposisi "Bagi/Dalam/Kepada" di awal subjek, (2) bebas pleonasme ("para seluruh", "agar supaya", "demi untuk", "saling bantu-membantu"), dan (3) bebas konjungsi ganda ("meskipun... tetapi...").',
    tip: 'Cek cepat 3 racun kalimat tidak efektif: preposisi sebelum subjek ("Bagi/Dalam..."), kata jamak ganda ("para pegawai-pegawai"), dan konjungsi kembar ("meskipun... tetapi").'
  },
  {
    code: 'FR25-CPNS-TWK12',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Bahasa Negara: Ide Pokok & Simpulan Paragraf (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · Bahasa Negara (Penalaran Bacaan)',
    difficulty: 'Sedang',
    stem: 'Bacalah paragraf berikut: "Digitalisasi arsip pemerintah mempercepat penelusuran dokumen hingga sepuluh kali lipat dibanding sistem manual. Selain menghemat ruang penyimpanan fisik, sistem elektronik juga memudahkan audit berkala lintas instansi. Namun, manfaat tersebut baru optimal apabila seluruh pegawai rutin menerapkan standar keamanan kata sandi dan pencadangan data." Simpulan paling tepat dari paragraf tersebut adalah ...',
    options: [
      {
        id: 'A',
        text: 'Efektivitas digitalisasi arsip pemerintah sangat bergantung pada kedisiplinan pegawai menjaga keamanan dan cadangan data',
        score: 5,
        reason: 'Merangkum manfaat digitalisasi sekaligus syarat kunci pada kalimat penutup sebagai simpulan utuh paragraf.'
      },
      {
        id: 'B',
        text: 'Sistem pengarsipan manual harus dipertahankan bersama sistem elektronik karena perangkat lunak sering mengalami kerusakan',
        score: 0,
        reason: 'Paragraf tidak menyatakan perangkat lunak sering rusak maupun keharusan mempertahankan arsip manual.'
      },
      {
        id: 'C',
        text: 'Keuntungan utama digitalisasi arsip pemerintah semata-mata terletak pada pengurangan biaya pembelian lemari penyimpanan',
        score: 0,
        reason: 'Terlalu sempit dan mengabaikan kecepatan penelusuran, kemudahan audit, serta syarat keamanan data.'
      },
      {
        id: 'D',
        text: 'Audit berkala lintas instansi tidak pernah dapat dilaksanakan sebelum seluruh dokumen lama dimusnahkan secara menyeluruh',
        score: 0,
        reason: 'Tidak ada pernyataan pemusnahan dokumen lama dalam bacaan.'
      },
      {
        id: 'E',
        text: 'Pegawai instansi pemerintah cenderung mengabaikan pergantian kata sandi sehingga kebocoran data selalu terjadi tiap tahun',
        score: 0,
        reason: 'Menarik generalisasi negatif di luar fakta yang tertulis dalam paragraf.'
      }
    ],
    explanation:
      'Kalimat pertama dan kedua memaparkan manfaat digitalisasi arsip, sedangkan kalimat ketiga (diawali konjungsi pertentangan "Namun") menegaskan syarat utamanya: manfaat baru optimal jika pegawai disiplin menerapkan keamanan kata sandi dan pencadangan data. Simpulan yang sah wajib merangkum gagasan pokok tersebut tanpa menambah asumsi di luar teks.',
    tip: 'Pada soal FR simpulan paragraf yang memuat kata "Namun/Akan tetapi/Oleh karena itu", fokus baca kalimat terakhir untuk menangkap inti pesan penulis.'
  },

  // ============================================================================
  // 2. SKD CPNS UMUM — TIU RECALL / FR 2025 (14 SOAL · VERBAL & NUMERIK LENGKAP)
  // ============================================================================
  {
    code: 'FR25-CPNS-TIU01',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Verbal Analogi Kalimat Setara (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Analogi Kalimat 2025',
    difficulty: 'Sedang',
    stem: 'Hubungan objek pada kalimat "Arsitek merancang denah bangunan sebelum kontraktor mendirikan gedung" setara dengan kalimat ...',
    options: [
      {
        id: 'A',
        text: 'Komposer menulis partitur lagu sebelum orkestra memainkan simfoni',
        score: 5,
        reason: 'Pola sama persis: perancang membuat rancangan baku (denah/partitur) sebelum pelaksana mewujudkannya (gedung/simfoni).'
      },
      {
        id: 'B',
        text: 'Nelayan menjual ikan segar setelah pasar tradisional dibuka pagi hari',
        score: 0,
        reason: 'Hubungan urutan waktu kegiatan, bukan perancang rancangan baku diikuti pelaksana karya.'
      },
      {
        id: 'C',
        text: 'Dokter memeriksa pasien demam menggunakan termometer digital di ruang klinik',
        score: 0,
        reason: 'Hubungan profesi–objek–alat kerja, bukan dua peran berurutan perancang dan eksekutor.'
      },
      {
        id: 'D',
        text: 'Petani memanen padi di sawah ketika musim kemarau mulai tiba',
        score: 0,
        reason: 'Menunjukkan profesi dan kondisi musim, tidak ada rancangan maupun pihak pelaksana lanjutan.'
      },
      {
        id: 'E',
        text: 'Penonton membeli tiket pertunjukan agar dapat duduk di barisan depan',
        score: 0,
        reason: 'Hubungan syarat dan tujuan pribadi, bukan alur produksi rancangan ke pelaksanaan.'
      }
    ],
    explanation:
      'Sejak CAT BKN 2024–2025, soal Analogi banyak berbentuk kalimat utuh. Struktur kalimat soal adalah: [Perancang] membuat [Cetak Biru] sebelum [Pelaksana] mewujudkan [Karya Akhir]. Struktur yang sejajar persis adalah [Komposer] menulis [Partitur] sebelum [Orkestra] memainkan [Simfoni].',
    tip: 'Ubah kalimat analogi menjadi kerangka peran: Siapa A → membuat apa → sebelum Siapa B → mengeksekusi apa.'
  },
  {
    code: 'FR25-CPNS-TIU02',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Verbal Analogi Kalimat Sebab-Pencegahan (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Analogi Kalimat 2025',
    difficulty: 'Sedang',
    stem: 'Hubungan makna pada kalimat "Vaksinasi dilakukan secara rutin untuk mencegah penularan wabah penyakit" paling setara dengan kalimat ...',
    options: [
      {
        id: 'A',
        text: 'Pencadangan data dilakukan secara berkala untuk mencegah hilangnya arsip penting',
        score: 5,
        reason: 'Pola identik: tindakan preventif berkala (vaksinasi/pencadangan) bertujuan mencegah risiko merugikan (wabah/kehilangan arsip).'
      },
      {
        id: 'B',
        text: 'Perbaikan jembatan dikerjakan sepanjang malam setelah banjir merusak fondasi utama',
        score: 0,
        reason: 'Bersifat kuratif/perbaikan setelah kerusakan terjadi, bukan tindakan pencegahan rutin.'
      },
      {
        id: 'C',
        text: 'Pameran produk kreatif digelar di balai kota untuk meningkatkan omzet pengrajin lokal',
        score: 0,
        reason: 'Bertujuan meningkatkan hasil positif, bukan mencegah risiko buruk.'
      },
      {
        id: 'D',
        text: 'Rapat evaluasi bulanan dihadiri kepala bidang untuk menyusun daftar hadir pegawai',
        score: 0,
        reason: 'Tidak memuat hubungan tindakan pencegahan terhadap suatu ancaman risiko.'
      },
      {
        id: 'E',
        text: 'Pengiriman bantuan logistik dipercepat menggunakan helikopter agar tiba sebelum petang',
        score: 0,
        reason: 'Menunjukkan cara mempercepat distribusi, bukan upaya preventif berkala.'
      }
    ],
    explanation:
      'Relasi inti kalimat soal adalah [Tindakan Preventif Berkala] untuk mencegah [Dampak Buruk]. Hubungan yang paling setara adalah pencadangan data berkala untuk mencegah hilangnya arsip penting.',
    tip: 'Perhatikan arah relasi: apakah preventif (mencegah sebelum terjadi) atau kuratif (memperbaiki sesudah terjadi).'
  },
  {
    code: 'FR25-CPNS-TIU03',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Silogisme Kontraposisi & Ekuivalensi (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Silogisme 2025',
    difficulty: 'Sedang',
    stem: 'Jika verifikasi berkas selesai tepat waktu, maka kartu ujian dapat dicetak hari ini. Jika kartu ujian dapat dicetak hari ini, maka peserta dapat memilih jadwal sesi. Faktanya, peserta belum dapat memilih jadwal sesi. Simpulan yang sah adalah ...',
    options: [
      {
        id: 'A',
        text: 'Verifikasi berkas belum selesai tepat waktu',
        score: 5,
        reason: 'Dari silogisme P → Q → R diperoleh P → R; karena ~R terjadi, maka dengan Modus Tollens pasti ~P.'
      },
      {
        id: 'B',
        text: 'Verifikasi berkas sudah selesai tepat waktu tetapi kartu ujian hilang',
        score: 0,
        reason: 'Bertentangan dengan implikasi premis pertama dan kedua.'
      },
      {
        id: 'C',
        text: 'Kartu ujian dapat dicetak hari ini meskipun peserta belum memilih jadwal',
        score: 0,
        reason: 'Premis kedua menyatakan jika kartu tercetak maka peserta dapat memilih jadwal; fakta ~R membatalkan Q juga.'
      },
      {
        id: 'D',
        text: 'Sebagian verifikasi berkas telah selesai tepat waktu sebelum batas akhir',
        score: 0,
        reason: 'Tidak ada kuantor sebagian dalam premis; kesimpulan logis langsung menegasikan P.'
      },
      {
        id: 'E',
        text: 'Peserta terlambat mencetak kartu ujian karena jaringan internet terputus',
        score: 0,
        reason: 'Menambahkan alasan baru yang tidak pernah dinyatakan dalam premis.'
      }
    ],
    explanation:
      'Misalkan P = verifikasi selesai tepat waktu, Q = kartu ujian dapat dicetak, R = peserta dapat memilih jadwal. Rantai implikasi: P → Q dan Q → R menghasilkan P → R. Fakta menunjukkan ~R, sehingga menurut hukum Modus Tollens kesimpulan mutlaknya adalah ~P (verifikasi berkas belum selesai tepat waktu).',
    tip: 'Rantai P → Q → R diikuti fakta ~R selalu berujung ~P (coret bagian tengah Q, balik dan negasikan awal).'
  },
  {
    code: 'FR25-CPNS-TIU04',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Silogisme Kuantor & Negasi De Morgan (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Silogisme Kuantor 2025',
    difficulty: 'HOTS',
    stem: 'Jika seorang pegawai mengikuti diklat kepemimpinan, maka ia memperoleh sertifikat kompetensi dan kenaikan nilai kinerja. Faktanya, Raka tidak memperoleh kenaikan nilai kinerja atau tidak memperoleh sertifikat kompetensi. Simpulan yang pasti benar adalah ...',
    options: [
      {
        id: 'A',
        text: 'Raka tidak mengikuti diklat kepemimpinan',
        score: 5,
        reason: 'Premis P → (Q ∧ R). Fakta (~R ∨ ~Q) ekuivalen dengan ~(Q ∧ R), sehingga dengan Modus Tollens pasti ~P.'
      },
      {
        id: 'B',
        text: 'Raka mengikuti diklat kepemimpinan tetapi belum menerima sertifikat',
        score: 0,
        reason: 'Jika P terjadi, kedua akibat (Q dan R) wajib terpenuhi bersama-sama.'
      },
      {
        id: 'C',
        text: 'Raka memperoleh sertifikat kompetensi namun tidak mengikuti diklat',
        score: 0,
        reason: 'Fakta "atau" tidak memastikan apakah salah satu saja atau keduanya yang tidak diperoleh.'
      },
      {
        id: 'D',
        text: 'Semua peserta diklat kepemimpinan tidak memperoleh kenaikan nilai kinerja',
        score: 0,
        reason: 'Bertentangan langsung dengan premis pertama.'
      },
      {
        id: 'E',
        text: 'Raka pasti tidak memperoleh sertifikat sekaligus tidak memperoleh nilai kinerja',
        score: 0,
        reason: 'Disjungsi "atau" berarti minimal salah satu tidak terjadi, belum tentu keduanya sekaligus.'
      }
    ],
    explanation:
      'Menurut Hukum De Morgan, negasi dari (Q dan R) adalah (~Q atau ~R). Karena premis menyatakan P → (Q ∧ R) dan fakta adalah (~R ∨ ~Q) = ~(Q ∧ R), maka dengan Modus Tollens kesimpulan sahnya adalah ~P, yaitu Raka tidak mengikuti diklat kepemimpinan.',
    tip: 'Ingat hukum De Morgan FR TIU: ingkaran dari "A dan B" adalah "bukan A ATAU bukan B".'
  },
  {
    code: 'FR25-CPNS-TIU05',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Penalaran Analitis Urutan Antrean 6 Posisi (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Penalaran Analitis',
    difficulty: 'Sedang',
    stem: 'Enam pelamar (A, B, C, D, E, dan F) berdiri dalam satu antrean bernomor urut 1 sampai 6 dari depan ke belakang. C berada di urutan ke-3, A tepat di depan C, F di urutan paling belakang, dan D tepat di antara C dan E. Siapakah yang berada di urutan pertama dan kelima berturut-turut?',
    options: [
      {
        id: 'A',
        text: 'B di urutan pertama dan E di urutan kelima',
        score: 5,
        reason: 'Susunan tunggal yang memenuhi seluruh syarat adalah 1:B, 2:A, 3:C, 4:D, 5:E, 6:F.'
      },
      {
        id: 'B',
        text: 'A di urutan pertama dan D di urutan kelima',
        score: 0,
        reason: 'A harus tepat di depan C (urutan 2), bukan di urutan pertama.'
      },
      {
        id: 'C',
        text: 'B di urutan pertama dan D di urutan kelima',
        score: 0,
        reason: 'Karena D tepat di antara C (3) dan E, maka D di urutan 4 dan E di urutan 5.'
      },
      {
        id: 'D',
        text: 'E di urutan pertama dan B di urutan kelima',
        score: 0,
        reason: 'Posisi 1 dan 2 sudah dibatasi oleh A di urutan 2 sehingga D tidak bisa berada di antara E(1) dan C(3).'
      },
      {
        id: 'E',
        text: 'D di urutan pertama dan E di urutan kelima',
        score: 0,
        reason: 'D wajib berada tepat di antara C dan E, bukan di posisi pertama.'
      }
    ],
    explanation:
      'Tulis 6 slot (1–6): C = 3, A tepat di depan C → A = 2, F paling belakang → F = 6. Tersisa slot 1, 4, dan 5. Karena D tepat di antara C (3) dan E, maka D = 4 dan E = 5. Slot 1 otomatis ditempati B. Urutan pasti: 1-B, 2-A, 3-C, 4-D, 5-E, 6-F. Jadi urutan pertama = B dan urutan kelima = E.',
    tip: 'Mulai selalu dari syarat posisi pasti (C=3, F=6), lalu blok bersebelahan (A-C dan C-D-E) agar selesai di bawah 30 detik.'
  },
  {
    code: 'FR25-CPNS-TIU06',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'practice',
    topic: 'FR 2025 · Penalaran Analitis Penjadwalan Rapat Senin–Jumat',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Penalaran Analitis',
    difficulty: 'Sedang',
    stem: 'Lima unit kerja (K, L, M, N, dan O) dijadwalkan mengikuti rapat koordinasi satu unit per hari dari Senin hingga Jumat. Unit M rapat pada hari Rabu, Unit K tepat satu hari sebelum Unit M, Unit O pada hari Jumat, dan Unit L tidak boleh dijadwalkan bersebelahan dengan hari rapat Unit O. Unit manakah yang dijadwalkan pada hari Kamis?',
    options: [
      {
        id: 'A',
        text: 'Unit N dijadwalkan rapat pada hari Kamis',
        score: 5,
        reason: 'Jadwal tunggal yang valid adalah Senin: L, Selasa: K, Rabu: M, Kamis: N, Jumat: O.'
      },
      {
        id: 'B',
        text: 'Unit L dijadwalkan rapat pada hari Kamis',
        score: 0,
        reason: 'Melanggar syarat bahwa Unit L tidak boleh bersebelahan dengan Unit O (Jumat).'
      },
      {
        id: 'C',
        text: 'Unit K dijadwalkan rapat pada hari Kamis',
        score: 0,
        reason: 'Unit K wajib tepat satu hari sebelum Unit M (Rabu), yaitu hari Selasa.'
      },
      {
        id: 'D',
        text: 'Unit M dijadwalkan rapat pada hari Kamis',
        score: 0,
        reason: 'Unit M sudah ditetapkan pada hari Rabu.'
      },
      {
        id: 'E',
        text: 'Unit O dijadwalkan rapat pada hari Kamis',
        score: 0,
        reason: 'Unit O sudah ditetapkan pada hari Jumat.'
      }
    ],
    explanation:
      'Isi jadwal pasti: Rabu = M, Selasa (sehari sebelum M) = K, Jumat = O. Tersisa hari Senin dan Kamis untuk L dan N. Karena L tidak boleh bersebelahan dengan O (Jumat), maka L tidak mungkin di Kamis → Senin = L, dan Kamis = N.',
    tip: 'Buat 5 kolom huruf awal hari (Sn-Sl-Rb-Km-Jm) lalu masukkan syarat larangan ("tidak bersebelahan") terakhir untuk mengunci posisi.'
  },
  {
    code: 'FR25-CPNS-TIU07',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Numerik Berhitung Cepat Pecahan Istimewa (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Berhitung Cepat',
    difficulty: 'Standar',
    stem: 'Hasil dari 37,5% × 480 + 12,5% × 320 adalah ...',
    options: [
      { id: 'A', text: '220', score: 5, reason: '(3/8 × 480) + (1/8 × 320) = 180 + 40 = 220.' },
      { id: 'B', text: '200', score: 0, reason: 'Salah mengalikan 3 × 60 menjadi 160.' },
      { id: 'C', text: '240', score: 0, reason: 'Salah menghitung 12,5% × 320 menjadi 60.' },
      { id: 'D', text: '210', score: 0, reason: 'Kekeliruan penjumlahan hasil kedua suku.' },
      { id: 'E', text: '260', score: 0, reason: 'Menggunakan 50% untuk suku pertama.' }
    ],
    explanation:
      'Ubah persen istimewa ke pecahan sederhana: 37,5% = 3/8 dan 12,5% = 1/8. Maka (3/8) × 480 = 3 × 60 = 180, dan (1/8) × 320 = 40. Jumlah keduanya = 180 + 40 = 220.',
    tip: 'Hafalan wajib FR TIU pecahan perdelapan: 12,5% = 1/8; 37,5% = 3/8; 62,5% = 5/8; 87,5% = 7/8.'
  },
  {
    code: 'FR25-CPNS-TIU08',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Numerik Aljabar Selisih Kuadrat (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Berhitung Aljabar',
    difficulty: 'Standar',
    stem: 'Nilai dari (64² − 36²) ÷ 28 adalah ...',
    options: [
      { id: 'A', text: '100', score: 5, reason: '(64 − 36)(64 + 36) ÷ 28 = (28 × 100) ÷ 28 = 100.' },
      { id: 'B', text: '28', score: 0, reason: 'Hanya menghitung selisih (64 − 36) tanpa mengalikan jumlahnya.' },
      { id: 'C', text: '64', score: 0, reason: 'Tidak menggunakan identitas selisih kuadrat dengan benar.' },
      { id: 'D', text: '128', score: 0, reason: 'Kesalahan penjumlahan 64 + 36.' },
      { id: 'E', text: '96', score: 0, reason: 'Hasil pengurangan tidak tepat.' }
    ],
    explanation:
      'Jangan menghitung kuadrat satu per satu! Gunakan identitas a² − b² = (a − b)(a + b). Maka (64² − 36²) ÷ 28 = [(64 − 36)(64 + 36)] ÷ 28 = (28 × 100) ÷ 28 = 100.',
    tip: 'Setiap melihat bentuk a² − b² di TIU, langsung faktorkan menjadi (a − b)(a + b) dan coret faktor pembaginya.'
  },
  {
    code: 'FR25-CPNS-TIU09',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Deret Bilangan Bertingkat Geometri (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Deret Angka',
    difficulty: 'Standar',
    stem: 'Angka selanjutnya yang paling tepat untuk melengkapi deret 5, 8, 14, 26, 50, ... adalah ...',
    options: [
      { id: 'A', text: '98', score: 5, reason: 'Selisih berlipat dua (+3, +6, +12, +24, +48), sehingga 50 + 48 = 98.' },
      { id: 'B', text: '96', score: 0, reason: 'Menjumlahkan 50 + 46 bukan +48.' },
      { id: 'C', text: '92', score: 0, reason: 'Tidak mengikuti pola kelipatan dua pada selisih.' },
      { id: 'D', text: '86', score: 0, reason: 'Mengira selisih naik secara aritmetika (+12).' },
      { id: 'E', text: '100', score: 0, reason: 'Mengalikan 50 × 2 tanpa mengurangi 2.' }
    ],
    explanation:
      'Hitung selisih antar-suku berurutan: 8 − 5 = +3, 14 − 8 = +6, 26 − 14 = +12, 50 − 26 = +24. Terlihat setiap selisih dikali 2, sehingga selisih berikutnya +48. Jadi suku selanjutnya = 50 + 48 = 98 (atau pakai pola langsung ×2 lalu −2).',
    tip: 'Jika angka melonjak mendekati 2 kali lipat, cek selisih berlipat dua atau pola "×2 ± konstanta".'
  },
  {
    code: 'FR25-CPNS-TIU10',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'practice',
    topic: 'FR 2025 · Deret Bilangan Dua Larik Campuran',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Deret Angka',
    difficulty: 'Sedang',
    stem: 'Dua angka selanjutnya dari deret 3, 40, 6, 36, 12, 32, 24, 28, ..., ... adalah ...',
    options: [
      { id: 'A', text: '48 dan 24', score: 5, reason: 'Larik ganjil dikali 2 (24 × 2 = 48) dan larik genap dikurangi 4 (28 − 4 = 24).' },
      { id: 'B', text: '48 dan 26', score: 0, reason: 'Larik genap turun tetap −4, sehingga 28 − 4 = 24 bukan 26.' },
      { id: 'C', text: '36 dan 24', score: 0, reason: 'Larik ganjil berpola ×2 (3, 6, 12, 24 → 48), bukan +12.' },
      { id: 'D', text: '44 dan 24', score: 0, reason: 'Kekeliruan perkalian pada larik ganjil.' },
      { id: 'E', text: '48 dan 22', score: 0, reason: 'Mengurangi 28 dengan 6, padahal beda tetap larik genap adalah −4.' }
    ],
    explanation:
      'Deret naik-turun berselang-seling menandakan pola 2 larik. Larik ganjil: 3, 6, 12, 24 (selalu ×2) → suku berikutnya 48. Larik genap: 40, 36, 32, 28 (selalu −4) → suku berikutnya 24.',
    tip: 'Ciri khas deret 2 larik: angka terlihat naik-turun tajam secara bergantian (kecil, besar, kecil, besar).'
  },
  {
    code: 'FR25-CPNS-TIU11',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Perbandingan Kuantitatif Hubungan X dan Y (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Perbandingan Kuantitatif',
    difficulty: 'Standar',
    stem: 'Diketahui X adalah 3/4 dari 120 dan Y adalah 45% dari 200. Manakah pernyataan hubungan kuantitatif antara X dan Y yang benar?',
    options: [
      { id: 'A', text: 'X sama dengan Y', score: 5, reason: 'X = (3/4) × 120 = 90 dan Y = (45/100) × 200 = 90, sehingga X = Y.' },
      { id: 'B', text: 'X lebih besar daripada Y', score: 0, reason: 'Nilai X (90) tidak lebih besar dari nilai Y (90).' },
      { id: 'C', text: 'X lebih kecil daripada Y', score: 0, reason: 'Nilai X (90) tidak lebih kecil dari nilai Y (90).' },
      { id: 'D', text: 'X sama dengan dua kali Y', score: 0, reason: 'Rasio X terhadap Y adalah 1 : 1, bukan 2 : 1.' },
      { id: 'E', text: 'Hubungan X dan Y tidak dapat ditentukan', score: 0, reason: 'Kedua nilai merupakan bilangan tetap yang dapat dihitung pasti.' }
    ],
    explanation:
      'Hitung masing-masing secara langsung: X = (3/4) × 120 = 3 × 30 = 90. Y = 45% × 200 = 45 × 2 = 90. Karena keduanya bernilai 90, maka X = Y.',
    tip: 'Pada perbandingan kuantitatif, selalu sederhanakan persen × ratusan langsung (45% × 200 = 45 × 2 = 90).'
  },
  {
    code: 'FR25-CPNS-TIU12',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Soal Cerita Pekerjaan Gabungan Dua Mesin (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Soal Cerita',
    difficulty: 'Sedang',
    stem: 'Mesin cetak A dapat menyelesaikan satu paket dokumen dalam 6 jam, sedangkan Mesin cetak B dapat menyelesaikan paket dokumen yang sama dalam 12 jam. Jika kedua mesin dioperasikan bersama-sama, waktu yang diperlukan untuk menyelesaikan satu paket dokumen adalah ...',
    options: [
      { id: 'A', text: '4 jam', score: 5, reason: 'Rumus cepat (A × B) / (A + B) = (6 × 12) / (6 + 12) = 72 / 18 = 4 jam.' },
      { id: 'B', text: '3 jam', score: 0, reason: 'Hasil pembagian 72 dengan 18 adalah 4 jam, bukan 3 jam.' },
      { id: 'C', text: '5 jam', score: 0, reason: 'Melebihi waktu kerja gabungan kedua mesin.' },
      { id: 'D', text: '9 jam', score: 0, reason: 'Jebakan rata-rata (6 + 12) ÷ 2; bekerja bersama pasti lebih cepat dari mesin tercepat (6 jam).' },
      { id: 'E', text: '8 jam', score: 0, reason: 'Tidak mungkin lebih lama daripada waktu mesin A bekerja sendiri.' }
    ],
    explanation:
      'Untuk 2 pelaku yang bekerja bersama menyelesaikan 1 pekerjaan, gunakan rumus kilat: t_gabungan = (t1 × t2) ÷ (t1 + t2) = (6 × 12) ÷ (6 + 12) = 72 ÷ 18 = 4 jam.',
    tip: 'Rumus 3 detik pekerjaan gabungan 2 pihak: "Kali bagi Tambah" → (t1 × t2) / (t1 + t2).'
  },
  {
    code: 'FR25-CPNS-TIU13',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Kecepatan Berpapasan Waktu Berangkat Berbeda (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Jarak-Kecepatan-Waktu',
    difficulty: 'HOTS',
    stem: 'Jarak Kota P dan Kota Q adalah 270 km. Bus A berangkat dari Kota P menuju Kota Q pukul 08.00 dengan kecepatan 50 km/jam. Bus B berangkat dari Kota Q menuju Kota P pukul 09.00 melalui jalur sama dengan kecepatan 60 km/jam. Pada pukul berapakah kedua bus berpapasan?',
    options: [
      { id: 'A', text: 'Pukul 11.00', score: 5, reason: 'Pukul 08.00–09.00 Bus A menempuh 50 km; sisa jarak 220 km ÷ (50 + 60) = 2 jam → 09.00 + 2 jam = 11.00.' },
      { id: 'B', text: 'Pukul 10.30', score: 0, reason: 'Menggunakan waktu berangkat 08.00 tanpa menyamakan jam mulai pukul 09.00.' },
      { id: 'C', text: 'Pukul 11.30', score: 0, reason: 'Salah menghitung sisa jarak pada pukul 09.00.' },
      { id: 'D', text: 'Pukul 12.00', score: 0, reason: 'Membagi jarak total 270 km dengan kecepatan satu bus saja.' },
      { id: 'E', text: 'Pukul 10.00', score: 0, reason: 'Pada pukul 10.00 total jarak tempuh keduanya baru 160 km, belum mencapai 270 km.' }
    ],
    explanation:
      'Langkah 1: Samakan waktu berangkat ke pukul 09.00. Selama 1 jam (08.00–09.00), Bus A sudah menempuh 50 km. Langkah 2: Sisa jarak antar-bus pukul 09.00 = 270 − 50 = 220 km. Langkah 3: Waktu berpapasan = Sisa Jarak ÷ (vA + vB) = 220 ÷ (50 + 60) = 220 ÷ 110 = 2 jam. Jadi keduanya berpapasan pukul 09.00 + 2 jam = pukul 11.00.',
    tip: 'Aturan emas berpapasan beda jam: kurangi dulu jarak yang ditempuh kendaraan pertama, lalu bagi sisa jarak dengan (v1 + v2), tambahkan ke jam berangkat kedua.'
  },
  {
    code: 'FR25-CPNS-TIU14',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'practice',
    topic: 'FR 2025 · Aritmatika Sosial Diskon Bertingkat',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Aritmatika Sosial',
    difficulty: 'Standar',
    stem: 'Sebuah koperasi pegawai menjual perlengkapan kerja seharga Rp500.000 dengan diskon 20% dan tambahan diskon 10% dari harga setelah potongan pertama. Berapakah harga akhir yang harus dibayar pembeli?',
    options: [
      { id: 'A', text: 'Rp360.000', score: 5, reason: 'Harga setelah diskon 20% = Rp400.000; dikurangi 10% (Rp40.000) menjadi Rp360.000.' },
      { id: 'B', text: 'Rp350.000', score: 0, reason: 'Jebakan klasik menjumlahkan diskon langsung 20% + 10% = 30%.' },
      { id: 'C', text: 'Rp370.000', score: 0, reason: 'Kekeliruan pengurangan diskon tahap kedua.' },
      { id: 'D', text: 'Rp380.000', score: 0, reason: 'Hanya memotong 5% pada diskon kedua.' },
      { id: 'E', text: 'Rp340.000', score: 0, reason: 'Terlalu besar dari diskon efektif 28%.' }
    ],
    explanation:
      'Diskon bertingkat 20% + 10% dihitung berurutan: tahap 1 membayar 80% × Rp500.000 = Rp400.000; tahap 2 membayar 90% × Rp400.000 = Rp360.000 (diskon efektif = 28%, bukan 30%).',
    tip: 'Trik cepat diskon bertingkat: langsung kalikan sisa persennya → 0,8 × 0,9 × 500.000 = 0,72 × 500.000 = 360.000.'
  },

  // ============================================================================
  // 3. SKD CPNS UMUM — TKP RECALL / FR 2025 (10 SOAL · 6 ASPEK RESMI SKALA 1–5)
  // ============================================================================
  {
    code: 'FR25-CPNS-TKP01',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · TKP Pelayanan Publik Inklusif Lansia (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · Aspek Pelayanan Publik',
    difficulty: 'Standar',
    stem: 'Anda bertugas di loket pendaftaran layanan berbasis aplikasi mandiri. Seorang pemohon lanjut usia tampak kebingungan mengoperasikan layar sentuh, sementara antrean di belakangnya mulai memanjang. Sikap paling tepat yang Anda lakukan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyapa dengan ramah, membantu pengisian data pemohon lansia hingga tuntas, dan mengarahkan petugas pendamping untuk antrean',
        score: 5,
        reason: 'Poin 5: Ramah, inklusif kepada kelompok rentan, sekaligus proaktif menjaga kelancaran antrean.'
      },
      {
        id: 'B',
        text: 'Menjelaskan langkah penggunaan aplikasi secara perlahan sambil menunggu pemohon lansia mencoba mengetik sendiri sampai selesai',
        score: 4,
        reason: 'Poin 4: Sabar dan edukatif, namun kurang sigap mengelola panjangnya antrean di belakang.'
      },
      {
        id: 'C',
        text: 'Meminta pemohon lansia duduk dahulu di kursi tunggu hingga jam antrean agak lengang agar tidak menghambat pemohon lain',
        score: 3,
        reason: 'Poin 3: Memikirkan antrean lain, tetapi menunda hak layanan prioritas kelompok rentan.'
      },
      {
        id: 'D',
        text: 'Menyarankan pemohon lansia kembali besok dengan membawa anggota keluarga yang lebih mahir memakai ponsel pintar',
        score: 2,
        reason: 'Poin 2: Membebankan kesulitan sistem kepada warga dan menyulitkan akses pelayanan publik.'
      },
      {
        id: 'E',
        text: 'Meminta pemohon di belakangnya maju lebih dulu sambil menunjuk papan petunjuk penggunaan aplikasi di dinding loket',
        score: 1,
        reason: 'Poin 1: Mengabaikan pemohon lansia dan tidak menunjukkan empati pelayanan.'
      }
    ],
    explanation:
      'Dalam aspek Pelayanan Publik TKP, kelompok rentan (lansia, penyandang disabilitas, ibu hamil) berhak atas asistensi ramah dan cepat tanpa mengorbankan ketertiban antrean pemohon lain melalui koordinasi petugas.',
    tip: 'Pola TKP Pelayanan Publik skor 5: Empati langsung + solusi konkret + koordinasi agar antrean tetap tertib.'
  },
  {
    code: 'FR25-CPNS-TKP02',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · TKP Pelayanan Publik Keluhan Viral Media Sosial (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · Aspek Pelayanan Publik',
    difficulty: 'Sedang',
    stem: 'Seorang warga mengunggah keluhan ke media sosial karena berkas perizinannya terlambat diproses oleh unit Anda, dan unggahan tersebut ramai dikomentari. Setelah dicek, memang terjadi kendala verifikasi internal. Respons paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menghubungi pemohon secara santun, menyampaikan permohonan maaf dan progres nyata penyelesaian berkas, lalu membenahi alur internal',
        score: 5,
        reason: 'Poin 5: Responsif, akuntabel mengakui kendala, menyelesaikan hak warga, dan memperbaiki sistem agar tidak berulang.'
      },
      {
        id: 'B',
        text: 'Segera mempercepat penyelesaian berkas tersebut dan mengirim pemberitahuan selesai melalui kanal resmi pengaduan instansi',
        score: 4,
        reason: 'Poin 4: Fokus menyelesaikan berkas, namun belum menyertakan evaluasi perbaikan alur internal secara eksplisit.'
      },
      {
        id: 'C',
        text: 'Menjelaskan di kolom komentar bahwa keterlambatan disebabkan tingginya volume permohonan sepanjang pekan ini',
        score: 3,
        reason: 'Poin 3: Memberi penjelasan, namun terkesan defensif dan belum memberikan kepastian waktu penyelesaian.'
      },
      {
        id: 'D',
        text: 'Menunggu arahan resmi pimpinan sebelum menindaklanjuti berkas maupun menanggapi keluhan warga tersebut',
        score: 2,
        reason: 'Poin 2: Terlalu pasif menghadapi masalah pelayanan yang jelas berada pada kendali unit sendiri.'
      },
      {
        id: 'E',
        text: 'Meminta warga menghapus unggahannya terlebih dahulu sebagai syarat agar berkas perizinannya dapat segera diproses',
        score: 1,
        reason: 'Poin 1: Menyalahgunakan kewenangan pelayanan dan melanggar etika keterbukaan informasi publik.'
      }
    ],
    explanation:
      'Menghadapi keluhan publik yang valid, ASN berorientasi pelayanan tidak defensif atau menuntut penghapusan kritik. Nilai maksimal diberikan pada tindakan komunikatif, menyelesaikan berkas segera, dan mengevaluasi penyebab internal.',
    tip: 'Skor 5 keluhan publik: Akui objektif + selesaikan segera + perbaiki akar masalah di internal.'
  },
  {
    code: 'FR25-CPNS-TKP03',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · TKP Jejaring Kerja Lintas Seksi (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · Aspek Jejaring Kerja',
    difficulty: 'Sedang',
    stem: 'Laporan triwulan gabungan terlambat diselesaikan karena format data yang dikirim seksi lain berbeda dengan template unit Anda, sehingga mulai muncul saling menyalahkan di grup kerja. Langkah paling konstruktif yang Anda ambil adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengajak perwakilan seksi terkait berdiskusi singkat untuk menyepakati format bersama lalu menyelaraskan data secara kolaboratif',
        score: 5,
        reason: 'Poin 5: Meredam friksi, membuka dialog setara, dan menyelesaikan akar masalah format secara kolaboratif.'
      },
      {
        id: 'B',
        text: 'Mengirimkan panduan pengisian template resmi kepada seksi terkait dan menawarkan bantuan bila ada kolom yang membingungkan',
        score: 4,
        reason: 'Poin 4: Kooperatif dan suportif, meski belum membangun kesepakatan dua arah yang cepat.'
      },
      {
        id: 'C',
        text: 'Mengolah ulang sendiri seluruh data seksi lain agar laporan selesai tepat waktu tanpa perlu berdebat di grup kerja',
        score: 3,
        reason: 'Poin 3: Menyelesaikan jangka pendek, tetapi tidak membangun jejaring kerja dan perbaikan koordinasi.'
      },
      {
        id: 'D',
        text: 'Melaporkan perbedaan format tersebut kepada atasan agar seksi lain ditegur dan segera mengirim ulang berkasnya',
        score: 2,
        reason: 'Poin 2: Langsung eskalasi teguran sebelum mengupayakan komunikasi horizontal antartim.'
      },
      {
        id: 'E',
        text: 'Menunggu seksi lain memperbaiki formatnya sendiri karena tanggung jawab penyusunan data awal berada di pihak mereka',
        score: 1,
        reason: 'Poin 1: Ego sektoral yang menghambat capaian target bersama organisasi.'
      }
    ],
    explanation:
      'Aspek Jejaring Kerja menilai kemampuan membangun sinergi lintas unit tanpa ego sektoral. Berkomunikasi langsung untuk menyepakati standar bersama dan saling membantu mencerminkan kolaborasi ASN tertinggi.',
    tip: 'Pada soal konflik lintas unit, hindari ego sektoral atau langsung mengadu; cari opsi dialog langsung + solusi kolaboratif.'
  },
  {
    code: 'FR25-CPNS-TKP04',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'practice',
    topic: 'FR 2025 · TKP Jejaring Kerja Rekan Sakit Mendadak',
    regulationRef: 'KepmenPANRB No. 321/2024 · Aspek Jejaring Kerja',
    difficulty: 'Standar',
    stem: 'Dua jam sebelum rapat pemaparan hasil survei, rekan tim yang memegang materi presentasi harus izin darurat ke rumah sakit. Padahal bagian tugas Anda juga masih menyisakan penyuntingan ringkas. Tindakan paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengoordinasikan pembagian tugas dengan anggota tim lain untuk menuntaskan penyuntingan sekaligus mengambil alih bahan presentasi',
        score: 5,
        reason: 'Poin 5: Sigap berkolaborasi, membagi beban secara terukur, dan menjaga target tim tetap tercapai.'
      },
      {
        id: 'B',
        text: 'Segera mempelajari salinan materi presentasi rekan tersebut sambil menyelesaikan penyuntingan bagian sendiri semaksimal mungkin',
        score: 4,
        reason: 'Poin 4: Berinisiatif tinggi mengambil alih, meski koordinasi dukungan tim lain belum dioptimalkan.'
      },
      {
        id: 'C',
        text: 'Menghubungi pimpinan untuk mengusulkan penundaan jadwal rapat hingga rekan tim tersebut kembali sehat dan siap tampil',
        score: 3,
        reason: 'Poin 3: Memilih jalan aman menunda jadwal sebelum mengupayakan solidaritas tim.'
      },
      {
        id: 'D',
        text: 'Meminta rekan yang sedang di rumah sakit tetap mengirimkan catatan penjelasan lengkap melalui telepon sebelum rapat dimulai',
        score: 2,
        reason: 'Poin 2: Kurang berempati terhadap kondisi darurat rekan kerja.'
      },
      {
        id: 'E',
        text: 'Fokus menuntaskan penyuntingan bagian sendiri saja karena materi presentasi bukan tanggung jawab utama yang dibebankan',
        score: 1,
        reason: 'Poin 1: Individualistis dan mengabaikan keberhasilan tim secara keseluruhan.'
      }
    ],
    explanation:
      'Kerja tim diuji saat situasi darurat. Langkah terbaik memadukan empati pada rekan yang sakit, koordinasi cepat pembagian peran tim, dan komitmen menjaga mutu agenda instansi tetap berjalan.',
    tip: 'Saat rekan berhalangan darurat, pilih opsi koordinasi pembagian tugas tim agar agenda tetap sukses.'
  },
  {
    code: 'FR25-CPNS-TKP05',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · TKP Sosial Budaya Adaptasi Penempatan Baru (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · Aspek Sosial Budaya',
    difficulty: 'Standar',
    stem: 'Anda baru ditempatkan di daerah dengan kebiasaan masyarakat yang selalu memulai kegiatan sosialisasi desa melalui sapaan adat sebelum masuk ke materi utama. Sementara jadwal dinas Anda cukup padat. Sikap yang paling bijak adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyesuaikan jadwal kedatangan lebih awal untuk menghormati sapaan adat lalu menyampaikan materi sosialisasi secara efektif',
        score: 5,
        reason: 'Poin 5: Menghormati kearifan lokal sekaligus cerdas mengatur manajemen waktu agar tujuan dinas tercapai.'
      },
      {
        id: 'B',
        text: 'Mengikuti prosesi sapaan adat dengan penuh hormat meski durasi tanya jawab materi harus sedikit dipadatkan',
        score: 4,
        reason: 'Poin 4: Adaptif dan menghargai budaya lokal, meski persiapan pengaturan waktu bisa lebih optimal.'
      },
      {
        id: 'C',
        text: 'Meminta panitia desa meringkas sapaan adat secara halus supaya seluruh materi teknis dapat tersampaikan sesuai jadwal',
        score: 3,
        reason: 'Poin 3: Berusaha sopan, tetapi memotong tradisi tuan rumah dapat mengurangi kehangatan penerimaan warga.'
      },
      {
        id: 'D',
        text: 'Menugaskan pegawai lokal menghadiri pembukaan adat sementara Anda baru memasuki ruangan tepat saat sesi materi',
        score: 2,
        reason: 'Poin 2: Menciptakan jarak sosial dan terkesan kurang menghargai tokoh masyarakat setempat.'
      },
      {
        id: 'E',
        text: 'Menjelaskan bahwa acara kedinasan harus langsung membahas inti program tanpa perlu seremoni adat yang memakan waktu',
        score: 1,
        reason: 'Poin 1: Kaku, kurang peka budaya, dan berpotensi menimbulkan penolakan masyarakat terhadap program.'
      }
    ],
    explanation:
      'Kompetensi Sosial Budaya menuntut kepekaan dan adaptasi terhadap tradisi masyarakat setempat tanpa mengorbankan target kerja. Datang lebih awal untuk menghormati adat sekaligus menyampaikan materi secara efektif menunjukkan kematangan sosial budaya.',
    tip: 'Pola TKP Sosial Budaya skor 5: Hormati kearifan lokal + kelola waktu/tugas secara fleksibel tanpa meremehkan adat.'
  },
  {
    code: 'FR25-CPNS-TKP06',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'practice',
    topic: 'FR 2025 · TKP Sosial Budaya Lintas Generasi di Ruang Kerja',
    regulationRef: 'KepmenPANRB No. 321/2024 · Aspek Sosial Budaya',
    difficulty: 'Standar',
    stem: 'Di unit kerja Anda terdapat perbedaan gaya komunikasi antara pegawai senior yang menyukai rapat tatap muka terstruktur dan pegawai muda yang terbiasa berkoordinasi singkat melalui aplikasi pesan. Sikap terbaik Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengusulkan pola komunikasi hibrida yang memadukan ringkasan digital harian dan rapat tatap muka berkala agar semua nyaman',
        score: 5,
        reason: 'Poin 5: Inklusif menjembatani keragaman generasi dengan solusi kerja yang menghargai kelebihan keduanya.'
      },
      {
        id: 'B',
        text: 'Menyesuaikan cara komunikasi dengan lawan bicara masing-masing agar tidak timbul salah paham dalam koordinasi harian',
        score: 4,
        reason: 'Poin 4: Fleksibel secara personal, namun belum membentuk kesepakatan pola kerja tim yang seragam.'
      },
      {
        id: 'C',
        text: 'Mengikuti pola rapat tatap muka saja sebagai bentuk penghormatan kepada kebiasaan kerja pegawai senior di unit',
        score: 3,
        reason: 'Poin 3: Menghormati senior, tetapi belum memanfaatkan efisiensi komunikasi digital.'
      },
      {
        id: 'D',
        text: 'Mendorong seluruh pegawai beralih sepenuhnya ke aplikasi pesan instan karena cara tatap muka dianggap kurang efisien',
        score: 2,
        reason: 'Poin 2: Memaksakan satu gaya komunikasi dan berisiko memicu friksi antargenerasi.'
      },
      {
        id: 'E',
        text: 'Berkoordinasi hanya dengan rekan seusia yang memiliki gaya komunikasi serupa agar pekerjaan pribadi terasa lebih ringan',
        score: 1,
        reason: 'Poin 1: Membentuk kelompok eksklusif yang memecah kekompakan lingkungan kerja.'
      }
    ],
    explanation:
      'Keberagaman di tempat kerja mencakup keragaman latar budaya maupun generasi. Menjembatani gaya kerja melalui pola hibrida yang inklusif menumbuhkan harmoni sekaligus produktivitas organisasi.',
    tip: 'Saat menghadapi dua kubu berbeda gaya di kantor, pilih opsi jembatan inklusif yang memadukan keunggulan keduanya.'
  },
  {
    code: 'FR25-CPNS-TKP07',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · TKP TIK Transformasi Tanda Tangan Elektronik SPBE (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · Aspek TIK & SPBE',
    difficulty: 'Sedang',
    stem: 'Instansi Anda mulai menerapkan aplikasi persuratan dan tanda tangan elektronik. Beberapa pegawai senior merasa kesulitan dan ingin tetap memakai dokumen kertas seperti sebelumnya. Sebagai pegawai yang lebih cepat memahami sistem, tindakan terbaik Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Membuat panduan ringkas langkah demi langkah dan menawarkan pendampingan praktik secara sabar agar seluruh tim terbiasa',
        score: 5,
        reason: 'Poin 5: Adaptif terhadap TIK sekaligus berinisiatif memberdayakan rekan kerja agar transformasi digital berhasil bersama.'
      },
      {
        id: 'B',
        text: 'Membantu mengoperasikan akun pegawai senior setiap kali mereka perlu memproses surat elektronik di kantor',
        score: 4,
        reason: 'Poin 4: Membantu kelancaran kerja, tetapi tidak menumbuhkan kemandirian dan rawan isu keamanan akun.'
      },
      {
        id: 'C',
        text: 'Mempelajari seluruh fitur aplikasi untuk pekerjaan sendiri dan menjawab pertanyaan rekan hanya jika diminta secara khusus',
        score: 3,
        reason: 'Poin 3: Adaptif secara pribadi, namun kurang proaktif mendorong adopsi digital di lingkungan tim.'
      },
      {
        id: 'D',
        text: 'Menyarankan bagian kepegawaian mewajibkan pelatihan formal ulang bagi pegawai senior yang belum lancar memakai sistem',
        score: 2,
        reason: 'Poin 2: Menyerahkan masalah sepenuhnya ke unit lain tanpa inisiatif dukungan langsung di lapangan.'
      },
      {
        id: 'E',
        text: 'Mengusulkan penggunaan dokumen kertas tetap dipertahankan bersamaan agar pegawai yang kesulitan tidak merasa terbebani',
        score: 1,
        reason: 'Poin 1: Menghambat tujuan efisiensi dan kebijakan transformasi digital SPBE instansi.'
      }
    ],
    explanation:
      'Dalam aspek TIK CAT BKN, nilai maksimal tidak hanya mengukur kemahiran pribadi, melainkan juga peran aktif mengedukasi dan mendampingi rekan kerja mengadopsi teknologi baru dengan aman.',
    tip: 'Pola TKP TIK skor 5: Cepat belajar teknologi baru + bantu/buat panduan praktis untuk tim (jangan mengambil alih akun/password rekan).'
  },
  {
    code: 'FR25-CPNS-TKP08',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · TKP TIK Keamanan Siber & Phishing Kepegawaian (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · Aspek TIK (Keamanan Informasi)',
    difficulty: 'Sedang',
    stem: 'Di grup pesan pegawai beredar tautan tidak dikenal bertuliskan pemutakhiran data tunjangan kinerja yang meminta NIP, kata sandi portal kepegawaian, dan kode OTP. Langkah paling bijak yang Anda lakukan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Tidak mengisi tautan tersebut, memverifikasi ke pengelola TI instansi, lalu segera mengingatkan rekan grup agar waspada phishing',
        score: 5,
        reason: 'Poin 5: Melindungi data diri, memverifikasi ke tim TI resmi, dan aktif mencegah rekan lain menjadi korban.'
      },
      {
        id: 'B',
        text: 'Menghapus pesan tersebut dari ponsel pribadi dan memeriksa pengumuman resmi melalui portal internal kepegawaian',
        score: 4,
        reason: 'Poin 4: Aman untuk diri sendiri, tetapi belum memberi peringatan cepat kepada rekan grup lain.'
      },
      {
        id: 'C',
        text: 'Menunggu beberapa rekan lain mencoba membuka tautannya terlebih dahulu untuk memastikan apakah formulir itu asli',
        score: 3,
        reason: 'Poin 3: Membiarkan rekan lain berisiko terkena pencurian data.'
      },
      {
        id: 'D',
        text: 'Mengisi NIP dan nama lengkap saja tanpa memasukkan kode OTP supaya tidak tertinggal jika pemutakhiran itu benar',
        score: 2,
        reason: 'Poin 2: Tetap membocorkan data identitas kepegawaian ke situs yang mencurigakan.'
      },
      {
        id: 'E',
        text: 'Segera mengisi seluruh data termasuk kode OTP agar proses pencairan tunjangan tidak mengalami keterlambatan',
        score: 1,
        reason: 'Poin 1: Lalai terhadap prinsip dasar keamanan siber dan membahayakan sistem informasi instansi.'
      }
    ],
    explanation:
      'Literasi keamanan siber (anti-phishing, menjaga kredensial & OTP) makin sering muncul di FR TKP TIK 2025–2027. Skor tertinggi memadukan kehati-hatian pribadi, verifikasi ke tim TI resmi, dan peringatan cepat kepada rekan kerja.',
    tip: 'OTP dan kata sandi tidak pernah diminta lewat tautan acak; skor 5 = tolak + verifikasi TI + edukasi rekan.'
  },
  {
    code: 'FR25-CPNS-TKP09',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · TKP Profesionalisme Penugasan Mendadak (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · Aspek Profesionalisme',
    difficulty: 'Standar',
    stem: 'Menjelang jam pulang pada hari Jumat, pimpinan meminta revisi cepat ringkasan kebijakan untuk bahan rapat kementerian esok pagi, sementara Anda sudah berjanji menghadiri acara keluarga. Sikap paling profesional adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyusun skala prioritas untuk menyelesaikan revisi secara akurat terlebih dahulu sambil mengabarkan keluarga soal keterlambatan kehadiran',
        score: 5,
        reason: 'Poin 5: Mengutamakan tanggung jawab mendesak organisasi tanpa mengabaikan komunikasi santun dengan keluarga.'
      },
      {
        id: 'B',
        text: 'Meminta izin pimpinan mengerjakan revisi dari rumah setelah acara keluarga selesai agar kedua agenda tetap terlaksana',
        score: 4,
        reason: 'Poin 4: Berupaya menyeimbangkan keduanya, tetapi berisiko kelelahan dan kualitas bahan rapat kurang maksimal.'
      },
      {
        id: 'C',
        text: 'Menawarkan diri mengerjakan sebagian poin utama sekarang lalu menyerahkan penyempurnaan akhir kepada rekan piket',
        score: 3,
        reason: 'Poin 3: Menyelesaikan sebagian tanggung jawab namun melimpahkan penyelesaian akhir ke pihak lain.'
      },
      {
        id: 'D',
        text: 'Menjelaskan kepada pimpinan bahwa jam kerja sudah hampir selesai sehingga revisi baru bisa dikerjakan hari Senin',
        score: 2,
        reason: 'Poin 2: Kaku terhadap jam kerja saat organisasi menghadapi kebutuhan strategis mendesak.'
      },
      {
        id: 'E',
        text: 'Tetap pulang tepat waktu sesuai janji keluarga karena surat tugas lembur belum diterbitkan secara tertulis sebelumnya',
        score: 1,
        reason: 'Poin 1: Rendah komitmen profesionalisme terhadap kepentingan strategis organisasi.'
      }
    ],
    explanation:
      'Profesionalisme ASN menuntut kesiapan mendahulukan kepentingan dinas yang mendesak dengan tetap menjaga kualitas hasil dan komunikasi yang jujur kepada pihak keluarga.',
    tip: 'Pola TKP Profesionalisme: dahulukan tugas mendesak organisasi hingga tuntas akurat + komunikasikan baik ke keluarga.'
  },
  {
    code: 'FR25-CPNS-TKP10',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · TKP Anti-Radikalisme & Moderasi di Lingkungan Kerja (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 321/2024 · Aspek Anti-Radikalisme',
    difficulty: 'Sedang',
    stem: 'Seorang rekan kerja mulai rutin membagikan konten yang merendahkan kelompok agama lain dan menolak mengikuti upacara bendera dengan alasan tidak sesuai keyakinan kelompoknya. Sikap paling tepat Anda sebagai ASN adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengajak berdialog secara santun mengenai sumpah setia ASN pada Pancasila lalu melaporkan ke atasan jika perilaku tetap berlanjut',
        score: 5,
        reason: 'Poin 5: Tegas menolak paham eksklusif-radikal melalui pendekatan persuasif dialogis disertai eskalasi resmi yang terukur.'
      },
      {
        id: 'B',
        text: 'Segera melaporkan seluruh bukti unggahan dan penolakan upacara tersebut kepada pimpinan serta unit pembinaan kepegawaian',
        score: 4,
        reason: 'Poin 4: Tegas menjaga ideologi negara melalui jalur resmi, meski belum menempuh tabayyun/dialog awal.'
      },
      {
        id: 'C',
        text: 'Mengingatkan secara halus di grup kerja agar seluruh pegawai menjaga kerukunan dan mematuhi tata tertib instansi',
        score: 3,
        reason: 'Poin 3: Berani mengingatkan umum, namun belum menangani risiko paparan radikalisme secara tuntas.'
      },
      {
        id: 'D',
        text: 'Memilih menjaga jarak dari rekan tersebut tanpa menegurnya agar tidak memicu perdebatan panjang di ruang kerja',
        score: 2,
        reason: 'Poin 2: Sikap permisif membiarkan benih intoleransi berkembang di lingkungan ASN.'
      },
      {
        id: 'E',
        text: 'Menghormati pilihannya menolak upacara bendera sebagai bentuk kebebasan berekspresi setiap individu di tempat kerja',
        score: 1,
        reason: 'Poin 1: Keliru memahami kebebasan berekspresi; ASN terikat sumpah setia pada Pancasila dan NKRI.'
      }
    ],
    explanation:
      'Aspek Anti-Radikalisme menilai ketegasan menolak intoleransi dan sikap anti-NKRI di birokrasi secara elegan, bukan dengan kekerasan atau pembiaran. Dialog persuasif mengingatkan komitmen Pancasila diikuti pelaporan ke jalur pembinaan resmi mendapat skor tertinggi.',
    tip: 'Pola TKP Anti-Radikalisme skor 5: Tolak tegas intoleransi + dialog santun mengingatkan Pancasila + eskalasi jalur pembinaan jika berlanjut.'
  },

  // ============================================================================
  // 4. PPPK GURU — RECALL / FR 2025 + SARINGAN POTENSI 2027 (8 SOAL)
  // ============================================================================
  {
    code: 'FR25-GURU-SJT01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · SJT Guru Asesmen Diagnostik Awal Pembelajaran (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 348/2024 · Pedagogik SJT PPPK Guru',
    difficulty: 'Sedang',
    stem: 'Pada awal semester, Anda mendapati kemampuan literasi dan numerasi siswa di kelas sangat beragam: sebagian sudah lancar menganalisis soal cerita, sementara sepertiga kelas masih kesulitan memahami bacaan dasar. Langkah pedagogik paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Melaksanakan asesmen diagnostik awal lalu mengelompokkan aktivitas belajar bertingkat sesuai kesiapan tiap kelompok siswa',
        score: 5,
        reason: 'Poin 5: Menerapkan Teaching at the Right Level (TaRL) dan diferensiasi berbasis data asesmen awal.'
      },
      {
        id: 'B',
        text: 'Memberikan jam tambahan sepulang sekolah khusus bagi siswa yang tertinggal sambil mengajar reguler seperti biasa di kelas',
        score: 4,
        reason: 'Poin 4: Peduli pada siswa tertinggal, namun pembelajaran inti di kelas belum terdiferensiasi.'
      },
      {
        id: 'C',
        text: 'Mengulang seluruh materi kelas sebelumnya selama dua pekan pertama agar seluruh siswa memulai dari titik kemampuan sama',
        score: 3,
        reason: 'Poin 3: Membantu siswa tertinggal tetapi membuat siswa yang sudah siap kehilangan tantangan belajar.'
      },
      {
        id: 'D',
        text: 'Meminta siswa yang sudah mahir mengerjakan latihan mandiri sementara Anda fokus membimbing kelompok tertinggal saja',
        score: 2,
        reason: 'Poin 2: Belum merancang pengayaan bermakna yang terstruktur bagi kelompok mahir.'
      },
      {
        id: 'E',
        text: 'Tetap melanjutkan materi sesuai urutan buku paket agar target ketuntasan kurikulum semester tidak tertinggal',
        score: 1,
        reason: 'Poin 1: Berorientasi penuntasan materi semata dan mengabaikan kebutuhan belajar nyata murid.'
      }
    ],
    explanation:
      'FR SJT PPPK Guru 2025–2027 sangat menekankan pembelajaran berdiferensiasi dan pendekatan TaRL (Teaching at the Right Level). Asesmen diagnostik awal untuk memetakan kesiapan murid lalu menyesuaikan aktivitas belajar bertingkat selalu menempati bobot 5.',
    tip: 'Kunci skor 5 SJT Guru: Berpusat pada murid + berbasis asesmen diagnostik + diferensiasi adil untuk semua level.'
  },
  {
    code: 'FR25-GURU-SJT02',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · SJT Guru Penanganan Perundungan PPKSP (Potensi 2027)',
    regulationRef: 'Permendikbudristek No. 46/2023 PPKSP & FR SJT Guru 2025',
    difficulty: 'Sedang',
    stem: 'Saat jam istirahat Anda melihat seorang siswa kelas VII terus diejek logat daerahnya oleh beberapa teman hingga tampak tertekan dan enggan masuk kelas. Tindakan paling tepat Anda sebagai pendidik adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menghentikan ejekan segera, mendampingi korban agar merasa aman, lalu membina pelaku secara restoratif bersama guru BK',
        score: 5,
        reason: 'Poin 5: Melindungi korban segera, mencegah berulang lewat pendekatan restoratif, dan berkolaborasi dengan tim BK/TPPK.'
      },
      {
        id: 'B',
        text: 'Menegur keras para siswa yang mengejek di depan kelas agar menimbulkan efek jera lalu meminta mereka meminta maaf',
        score: 4,
        reason: 'Poin 4: Menghentikan perilaku, namun teguran keras di depan umum belum menyentuh pemulihan psikologis korban secara utuh.'
      },
      {
        id: 'C',
        text: 'Meminta korban bersabar dan tidak mudah tersinggung sambil menasihati seluruh kelas tentang pentingnya kerukunan',
        score: 3,
        reason: 'Poin 3: Menasihati secara umum tanpa intervensi langsung terhadap pelaku maupun perlindungan aktif korban.'
      },
      {
        id: 'D',
        text: 'Langsung mencatat pelanggaran pelaku di buku tata tertib dan menyerahkan sepenuhnya urusan tersebut kepada wali kelas',
        score: 2,
        reason: 'Poin 2: Respons administratif semata tanpa pendampingan empatik saat kejadian berlangsung.'
      },
      {
        id: 'E',
        text: 'Membiarkan mereka menyelesaikannya sendiri karena menganggap candaan antarteman sebaya hal lumrah di sekolah',
        score: 1,
        reason: 'Poin 1: Pembiaran perundungan verbal yang bertentangan dengan mandat PPKSP.'
      }
    ],
    explanation:
      'Sesuai prinsip Pencegahan dan Penanganan Kekerasan di Satuan Pendidikan (PPKSP), pendidik wajib menghentikan kekerasan segera, menjamin rasa aman korban, melakukan pembinaan restoratif bagi pelaku, dan berkoordinasi dengan guru BK/TPPK.',
    tip: 'Pola skor 5 kasus perundungan: Hentikan segera → Lindungi & pulihkan korban → Bina restoratif pelaku + koordinasi BK/TPPK.'
  },
  {
    code: 'FR25-GURU-SJT03',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · SJT Guru Komunikasi Wali Murid & Transparansi Nilai (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 348/2024 · Kompetensi Sosial-Pedagogik Guru',
    difficulty: 'Sedang',
    stem: 'Seorang orang tua murid datang dengan nada kecewa mempertanyakan nilai rapor anaknya yang turun dibanding semester lalu. Langkah komunikasi paling profesional yang Anda lakukan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mendengarkan keluhannya dengan tenang, menunjukkan portofolio bukti asesmen secara transparan, lalu menyusun rencana pendampingan bersama',
        score: 5,
        reason: 'Poin 5: Empatik, objektif berbasis bukti asesmen, dan membangun kemitraan positif dengan orang tua.'
      },
      {
        id: 'B',
        text: 'Menjelaskan rincian nilai ulangan dan tugas siswa secara objektif sambil menegaskan bahwa kriteria penilaian berlaku sama',
        score: 4,
        reason: 'Poin 4: Transparan dan adil, namun belum mengajak orang tua merancang tindak lanjut perbaikan belajar.'
      },
      {
        id: 'C',
        text: 'Memberikan tugas tambahan khusus agar siswa dapat memperbaiki nilai rapornya sebelum dibagikan secara resmi',
        score: 3,
        reason: 'Poin 3: Berusaha menenangkan orang tua, tetapi berpotensi mengaburkan objektivitas asesmen bila tanpa dasar remedial yang adil.'
      },
      {
        id: 'D',
        text: 'Mengarahkan orang tua menyampaikan keberatannya secara tertulis kepada wakil kepala sekolah bidang kurikulum',
        score: 2,
        reason: 'Poin 2: Menghindari tanggung jawab komunikasi pedagogik langsung sebagai guru pengampu.'
      },
      {
        id: 'E',
        text: 'Menyampaikan bahwa penurunan nilai sepenuhnya akibat kurangnya pengawasan belajar anak selama berada di rumah',
        score: 1,
        reason: 'Poin 1: Menyalahkan orang tua secara defensif yang merusak kepercayaan dan kemitraan sekolah.'
      }
    ],
    explanation:
      'Komunikasi dengan orang tua murid harus berlandaskan empati, keterbukaan data asesmen (rubrik/portofolio), dan kolaborasi menyusun langkah perbaikan belajar anak di sekolah maupun rumah.',
    tip: 'Saat wali murid protes nilai: Tenang mendengar + tunjukkan data rubrik objektif + ajak kolaborasi pendampingan.'
  },
  {
    code: 'FR25-GURU-SJT04',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · SJT Guru Pembelajaran Mendalam Kontekstual (Potensi 2027)',
    regulationRef: 'Kebijakan Deep Learning Kemendikdasmen & FR SJT Guru 2025',
    difficulty: 'Sedang',
    stem: 'Siswa di kelas Anda mampu menghafal rumus materi pelajaran, tetapi selalu kesulitan ketika dihadapkan pada persoalan kehidupan nyata yang sedikit berbeda dari contoh papan tulis. Perubahan strategi mengajar paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Merancang pembelajaran berbasis masalah kontekstual dan refleksi konsep agar siswa memahami alasan di balik penggunaan rumus',
        score: 5,
        reason: 'Poin 5: Mendorong pemahaman mendalam (meaningful & mindful learning) daripada sekadar hafalan mekanis.'
      },
      {
        id: 'B',
        text: 'Menambah variasi soal cerita terstruktur setelah penjelasan rumus agar siswa lebih terbiasa mengenali pola pertanyaan',
        score: 4,
        reason: 'Poin 4: Membantu latihan aplikasi, tetapi belum menggali refleksi konsep secara mendalam.'
      },
      {
        id: 'C',
        text: 'Memberikan ringkasan langkah cepat pengerjaan setiap jenis soal agar siswa lebih mudah mengingat prosedur hitungnya',
        score: 3,
        reason: 'Poin 3: Masih bertumpu pada hafalan prosedur yang mudah gagal saat konteks soal berubah.'
      },
      {
        id: 'D',
        text: 'Menyesuaikan tingkat kesulitan soal ulangan agar lebih mirip dengan contoh yang sudah dibahas di papan tulis',
        score: 2,
        reason: 'Poin 2: Menurunkan standar bernalar kritis siswa alih-alih memperbaiki metode belajar.'
      },
      {
        id: 'E',
        text: 'Meminta siswa mengulang menghafal rumus dan definisi utama setiap awal pelajaran hingga tidak ada yang lupa',
        score: 1,
        reason: 'Poin 1: Mengulang pendekatan hafalan yang terbukti gagal membangun kemampuan transfer konsep.'
      }
    ],
    explanation:
      'Arah kebijakan pembelajaran 2025–2027 menekankan Deep Learning (pembelajaran bermakna, berkesadaran, dan menggembirakan). Siswa perlu diajak memecahkan masalah kontekstual dan merefleksikan makna konsep agar mampu mentransfer pengetahuan ke situasi baru.',
    tip: 'Pola SJT Deep Learning 2027: Utamakan penalaran kontekstual, eksplorasi konsep, dan refleksi—bukan hafalan mekanis.'
  },
  {
    code: 'FR25-GURU-SJT05',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    questionPool: 'practice',
    topic: 'FR 2025 · SJT Guru Pengelolaan Kelas Aktif & Kesepakatan Belajar',
    regulationRef: 'KepmenPANRB No. 348/2024 · Pedagogik Pengelolaan Kelas',
    difficulty: 'Standar',
    stem: 'Setiap kali sesi diskusi kelompok berlangsung, beberapa siswa cenderung mendominasi pembicaraan sementara sebagian lainnya hanya diam menyalin hasil akhir. Langkah pengelolaan kelas paling efektif adalah ...',
    options: [
      {
        id: 'A',
        text: 'Membagi peran konkret tiap anggota kelompok serta menerapkan rubrik kontribusi individu yang disepakati bersama kelas',
        score: 5,
        reason: 'Poin 5: Membangun akuntabilitas setiap murid secara adil melalui pembagian peran jelas dan kesepakatan belajar.'
      },
      {
        id: 'B',
        text: 'Menunjuk secara bergiliran siswa yang biasanya pendiam untuk membacakan hasil diskusi kelompok di depan kelas',
        score: 4,
        reason: 'Poin 4: Mendorong partisipasi tampil, meski pembagian kontribusi selama proses diskusi belum terstruktur.'
      },
      {
        id: 'C',
        text: 'Mengelompokkan siswa yang aktif bersama siswa aktif dan siswa pendiam bersama siswa pendiam pada pertemuan berikutnya',
        score: 3,
        reason: 'Poin 3: Dapat memberi ruang bicara, tetapi mengurangi kesempatan belajar kolaboratif heterogen.'
      },
      {
        id: 'D',
        text: 'Mengurangi frekuensi diskusi kelompok dan memperbanyak latihan individu tertulis agar nilai tiap siswa lebih objektif',
        score: 2,
        reason: 'Poin 2: Menghilangkan peluang melatih keterampilan kolaborasi dan komunikasi siswa.'
      },
      {
        id: 'E',
        text: 'Menegur siswa yang mendominasi pembicaraan agar tidak terlalu banyak bicara selama diskusi berlangsung',
        score: 1,
        reason: 'Poin 1: Berpotensi mematikan antusiasme murid aktif tanpa menata struktur kerja kelompok.'
      }
    ],
    explanation:
      'Kolaborasi kelas yang sehat membutuhkan peran jelas (moderator, pencatat, pencari data, penyaji) serta rubrik penilaian proses individu agar siswa aktif tetap terarah dan siswa pendiam memiliki ruang kontribusi nyata.',
    tip: 'Solusi SJT diskusi tidak merata: Pembagian peran spesifik per anggota + rubrik kontribusi individu.'
  },
  {
    code: 'FR25-GURU-MAN01',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Manajerial Guru: Pengambilan Keputusan Program Remedial (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 348/2024 · Kompetensi Manajerial (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Hasil evaluasi tengah semester menunjukkan separuh siswa pada mata pelajaran serumpun belum mencapai kriteria ketercapaian tujuan pembelajaran. Sebagai koordinator tim guru mapel, keputusan paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menganalisis butir soal tersulit bersama tim guru lalu menyusun modul remedial terfokus dan jadwal pendampingan terukur',
        score: 4,
        reason: 'Poin 4: Pengambilan keputusan berbasis data, kolaboratif bersama tim, dan menghasilkan rencana tindak lanjut konkret.'
      },
      {
        id: 'B',
        text: 'Mengadakan ujian perbaikan serentak pekan depan dengan kisi-kisi latihan yang dibagikan lebih awal kepada siswa',
        score: 3,
        reason: 'Poin 3: Memberi kesempatan perbaikan nilai, tetapi belum mendiagnosis akar kesulitan belajar siswa.'
      },
      {
        id: 'C',
        text: 'Meminta masing-masing guru kelas menangani perbaikan nilai siswanya sendiri sesuai kebijakan di kelasnya',
        score: 2,
        reason: 'Poin 2: Kurang menjalankan peran koordinasi manajerial untuk menyelesaikan masalah bersama.'
      },
      {
        id: 'D',
        text: 'Menurunkan sementara standar ketuntasan agar persentase kelulusan tengah semester tampak membaik di laporan sekolah',
        score: 1,
        reason: 'Poin 1: Mengorbankan mutu pembelajaran demi angka statistik semu.'
      }
    ],
    explanation:
      'Pada Kompetensi Manajerial PPPK (skala 1–4, 4 opsi), pengambilan keputusan terbaik selalu berbasis analisis data objektif, melibatkan kolaborasi tim, dan berdampak perbaikan mutu nyata.',
    tip: 'Ingat format resmi Manajerial PPPK: 4 opsi skala 1–4; pilih yang berbasis data + kolaborasi tim + solusi jangka panjang.'
  },
  {
    code: 'FR25-GURU-SOS01',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Sosiokultural Guru: Inklusivitas Peringatan Hari Besar (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 348/2024 · Kompetensi Sosiokultural (Skala 1–4)',
    difficulty: 'Standar',
    stem: 'Sekolah Anda memiliki peserta didik dari berbagai latar belakang agama dan suku. Saat merencanakan kegiatan peringatan hari besar di sekolah, sikap paling inklusif yang Anda usulkan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyusun agenda peringatan yang menghormati keyakinan setiap kelompok serta membuka ruang partisipasi budaya yang saling menghargai',
        score: 4,
        reason: 'Poin 4: Proaktif membangun ruang sekolah yang aman, setara, dan menghargai seluruh keragaman.'
      },
      {
        id: 'B',
        text: 'Menyelenggarakan kegiatan peringatan bagi mayoritas siswa sambil memberi izin tidak hadir bagi siswa berbeda keyakinan',
        score: 3,
        reason: 'Poin 3: Tidak memaksa, tetapi belum secara aktif merawat rasa memiliki seluruh warga sekolah.'
      },
      {
        id: 'C',
        text: 'Menyerahkan seluruh rancangan kegiatan kepada komite sekolah tanpa memberikan masukan terkait keberagaman siswa',
        score: 2,
        reason: 'Poin 2: Pasif terhadap potensi ketimpangan inklusivitas di lingkungan pendidikan.'
      },
      {
        id: 'D',
        text: 'Mewajibkan seluruh siswa mengikuti rangkaian acara ritual yang sama demi menjaga keseragaman disiplin sekolah',
        score: 1,
        reason: 'Poin 1: Tidak peka terhadap kebebasan beragama dan keragaman peserta didik.'
      }
    ],
    explanation:
      'Kompetensi Sosiokultural PPPK (4 opsi, skala 1–4) menilai perekat bangsa dan kepekaan terhadap keberagaman. Opsi terbaik aktif merancang kegiatan yang setara, toleran, dan menumbuhkan empati lintas latar belakang.',
    tip: 'Skor 4 Sosiokultural: Inklusif aktif, saling menghargai, dan meredam potensi eksklusivitas.'
  },
  {
    code: 'FR25-GURU-WAW01',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Wawancara Guru: Integritas Menolak Les Berbayar Wajib (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 348/2024 · Wawancara Integritas (Skala 1–4)',
    difficulty: 'Standar',
    stem: 'Seorang wali murid menawari Anda bayaran bulanan besar agar membuka bimbingan berbayar eksklusif yang soal latihannya disamakan dengan soal ujian kelas Anda. Bagaimana sikap Anda?',
    options: [
      {
        id: 'A',
        text: 'Menolak dengan santun karena bertentangan dengan integritas profesi guru dan memberikan pengayaan belajar yang adil di sekolah',
        score: 4,
        reason: 'Poin 4: Integritas mutlak menolak konflik kepentingan/pembocoran soal sekaligus tetap peduli kebutuhan belajar murid.'
      },
      {
        id: 'B',
        text: 'Menolak permintaan menyamakan soal ujian namun bersedia memberi les privat berbayar jika orang tua memaksa',
        score: 3,
        reason: 'Poin 3: Menolak bocoran soal, tetapi les privat berbayar kepada murid sendiri tetap rawan konflik kepentingan penilaian.'
      },
      {
        id: 'C',
        text: 'Meminta pertimbangan kepala sekolah terlebih dahulu sebelum memutuskan menerima atau menolak tawaran tersebut',
        score: 2,
        reason: 'Poin 2: Ragu-ragu terhadap hal yang jelas melanggar kode etik dan objektivitas ujian.'
      },
      {
        id: 'D',
        text: 'Menerima tawaran tersebut selama hanya berupa latihan soal mirip dan tidak diberitahukan kepada wali murid lainnya',
        score: 1,
        reason: 'Poin 1: Pelanggaran serius integritas, keadilan asesmen, dan etika ASN pendidik.'
      }
    ],
    explanation:
      'Wawancara CAT PPPK (10 soal, 4 opsi, skala 1–4) fokus menggali integritas dan moralitas. Menolak tegas tawaran yang mencederai keadilan asesmen dan mengembalikan layanan pendampingan secara setara di sekolah adalah jawaban bernilai 4.',
    tip: 'Wawancara PPPK selalu menguji ketegasan moral: tolak santun segala konflik kepentingan tanpa kompromi.'
  },

  // ============================================================================
  // 5. PPPK NAKES — RECALL / FR 2025 + SARINGAN POTENSI 2027 (8 SOAL)
  // ============================================================================
  {
    code: 'FR25-NAKES-TEK01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Teknis Nakes: Triase START Korban Massal IGD (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 349/2024 & Pedoman Triase Gawat Darurat',
    difficulty: 'Sedang',
    stem: 'Pada insiden kecelakaan massal di IGD, seorang korban tidak mampu berjalan, laju napas 34 kali/menit, pengisian kapiler lebih dari 2 detik, dan belum mampu mengikuti perintah sederhana. Berdasarkan algoritma triase START, kategori warna prioritas korban tersebut adalah ...',
    options: [
      { id: 'A', text: 'Merah (Immediate / Prioritas 1 — gawat darurat mengancam nyawa)', score: 5, reason: 'RR > 30 kali/menit, CRT > 2 detik, dan status mental terganggu langsung masuk kategori Merah.' },
      { id: 'B', text: 'Kuning (Delayed / Prioritas 2 — cedera serius namun tanda vital stabil)', score: 0, reason: 'Kuning diberikan bila RR ≤ 30, CRT ≤ 2 detik, dan mampu mengikuti perintah sederhana.' },
      { id: 'C', text: 'Hijau (Minor / Prioritas 3 — korban cedera ringan masih bisa berjalan)', score: 0, reason: 'Korban tidak dapat berjalan dan mengalami gangguan perfusi serta respirasi berat.' },
      { id: 'D', text: 'Hitam (Expectant / Prioritas 0 — henti napas setelah jalan napas dibuka)', score: 0, reason: 'Korban masih bernapas spontan sehingga wajib mendapat tindakan penyelamatan segera.' },
      { id: 'E', text: 'Biru (Observasi non-trauma untuk keluhan kronis rawat jalan)', score: 0, reason: 'Algoritma START standar menggunakan empat warna: Merah, Kuning, Hijau, dan Hitam.' }
    ],
    explanation:
      'Algoritma triase START menilai RPM: Respirasi (> 30x/menit → Merah), Perfusi (CRT > 2 detik → Merah), dan Mental Status (tidak mampu mengikuti perintah sederhana → Merah). Karena seluruh indikator gawat terpenuhi, korban wajib masuk prioritas Merah (Immediate).',
    tip: 'Hafalan kilat Triase START "30-2-Can Do": RR > 30, CRT > 2 detik, atau gagal perintah sederhana = MERAH.'
  },
  {
    code: 'FR25-NAKES-TEK02',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Teknis Nakes: 5 Momen Kebersihan Tangan WHO / PPI (Potensi 2027)',
    regulationRef: 'Permenkes No. 27/2017 PPI & FR Nakes 2025',
    difficulty: 'Standar',
    stem: 'Setelah melepas sarung tangan pasca membersihkan tumpahan darah pasien di ruang tindakan, tangan petugas tampak terlihat kotor oleh cairan tubuh. Prosedur kebersihan tangan PPI yang paling tepat dilakukan adalah ...',
    options: [
      { id: 'A', text: 'Mencuci tangan dengan sabun dan air mengalir selama 40–60 detik mengikuti 6 langkah WHO', score: 5, reason: 'Bila tangan tampak kotor atau terkena darah/cairan tubuh, wajib handwash sabun + air mengalir 40–60 detik.' },
      { id: 'B', text: 'Menggunakan cairan antiseptik berbasis alkohol (handrub) selama 20–30 detik di depan pintu ruang', score: 0, reason: 'Handrub hanya untuk tangan yang tidak tampak kotor; kotoran biologis/darah wajib dicuci air dan sabun.' },
      { id: 'C', text: 'Mengelap tangan menggunakan tisu kering steril lalu segera mengenakan sarung tangan bersih yang baru', score: 0, reason: 'Tisu kering tidak menghilangkan mikroorganisme dan tidak menggantikan kewajiban cuci tangan.' },
      { id: 'D', text: 'Membilas tangan cepat dengan air hangat tanpa sabun selama 15 detik agar kulit tangan tidak iritasi', score: 0, reason: 'Air saja tanpa sabun tidak cukup efektif melepaskan lemak dan patogen dari permukaan kulit.' },
      { id: 'E', text: 'Menyemprotkan cairan klorin konsentrasi tinggi secara langsung pada telapak tangan sebelum keluar ruangan', score: 0, reason: 'Klorin adalah disinfektan permukaan lingkungan, bukan antiseptik kulit tangan.' }
    ],
    explanation:
      'Sesuai pedoman PPI Kemenkes dan WHO: gunakan handrub berbasis alkohol (20–30 detik) jika tangan TIDAK tampak kotor, dan wajib handwash menggunakan sabun + air mengalir (40–60 detik) apabila tangan tampak kotor atau terpapar darah/cairan tubuh.',
    tip: 'Pembeda FR PPI Nakes: Tampak kotor/terpapar cairan tubuh = Air mengalir + Sabun (40–60 detik); Tidak tampak kotor = Handrub (20–30 detik).'
  },
  {
    code: 'FR25-NAKES-TEK03',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Teknis Nakes: Rantai Dingin Penyimpanan Vaksin (Potensi 2027)',
    regulationRef: 'Permenkes No. 12/2017 Penyelenggaraan Imunisasi & FR Nakes 2025',
    difficulty: 'Standar',
    stem: 'Di ruang imunisasi Puskesmas, sebagian besar vaksin program rutin seperti DPT-HB-Hib, Hepatitis B, dan IPV merupakan vaksin sensitif beku (freeze sensitive). Rentang suhu penyimpanan standar di vaccine refrigerator adalah ...',
    options: [
      { id: 'A', text: '2°C sampai 8°C dengan pemantauan grafik suhu rutin minimal dua kali sehari', score: 5, reason: 'Standar cold chain Puskesmas untuk vaksin rutin sensitif beku adalah 2°C–8°C dan dicatat pagi-sore.' },
      { id: 'B', text: '−25°C sampai −15°C di dalam kompartemen freezer agar potensi antigen tetap bertahan lama', score: 0, reason: 'Suhu beku merusak vaksin sensitif beku seperti DPT-HB-Hib, Hepatitis B, dan IPV.' },
      { id: 'C', text: '10°C sampai 15°C di ruang berpendingin udara agar tidak pernah membeku saat listrik padam', score: 0, reason: 'Suhu di atas 8°C mempercepat penurunan potensi vaksin.' },
      { id: 'D', text: '0°C sampai 2°C tepat menempel pada dinding evaporator lemari pendingin vaksin', score: 0, reason: 'Menempel evaporator berisiko membekukan vaksin sensitif beku.' },
      { id: 'E', text: '15°C sampai 20°C pada suhu ruang terkendali selama segel vial belum pernah dibuka', score: 0, reason: 'Tidak memenuhi standar rantai dingin imunisasi nasional.' }
    ],
    explanation:
      'Sesuai pedoman rantai dingin (cold chain) Kemenkes, vaksin rutin sensitif beku wajib disimpan pada suhu 2°C hingga 8°C, dijauhkan dari kontak langsung evaporator, dan dipantau suhunya minimal 2 kali sehari (pagi dan sore).',
    tip: 'Hafalan wajib FR Nakes: Suhu vaccine refrigerator Puskesmas = 2°C–8°C (catat 2x sehari: pagi & sore).'
  },
  {
    code: 'FR25-NAKES-TEK04',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Teknis Nakes: Pelaporan Insiden Keselamatan Pasien (Potensi 2027)',
    regulationRef: 'Permenkes No. 11/2017 Keselamatan Pasien & FR Nakes 2025',
    difficulty: 'Sedang',
    stem: 'Terjadi insiden kejadian nyaris cedera (KNC) berupa kekeliruan penyiapan dosis obat yang berhasil dicegah petugas sebelum diberikan kepada pasien. Berdasarkan Permenkes Keselamatan Pasien, batas waktu pelaporan internal insiden ke Tim Keselamatan Pasien rumah sakit adalah ...',
    options: [
      { id: 'A', text: 'Paling lambat 2 × 24 jam sejak insiden ditemukan untuk kepentingan analisis perbaikan sistem tanpa menyalahkan', score: 5, reason: 'Permenkes No. 11/2017 menetapkan pelaporan insiden keselamatan pasien internal maksimal 2×24 jam dengan prinsip non-punitive.' },
      { id: 'B', text: 'Paling lambat 7 × 24 jam setelah selesai dilakukan rapat klarifikasi disiplin unit farmasi dan keperawatan', score: 0, reason: 'Melebihi batas maksimal 2×24 jam yang ditetapkan regulasi keselamatan pasien.' },
      { id: 'C', text: 'Tidak perlu dilaporkan karena kesalahan obat berhasil dicegah sebelum menyentuh atau merugikan pasien', score: 0, reason: 'Kejadian Nyaris Cedera (KNC) tetap wajib dilaporkan agar akar bahaya sistemik dapat diperbaiki.' },
      { id: 'D', text: 'Dilaporkan sekaligus pada akhir bulan dalam rekapitulasi laporan mutu tahunan fasilitas kesehatan', score: 0, reason: 'Pelaporan insiden tidak boleh ditunda sampai akhir bulan.' },
      { id: 'E', text: 'Cukup dicatat pada buku operan jaga ruangan tanpa perlu mengisi formulir insiden keselamatan pasien', score: 0, reason: 'Buku operan jaga tidak menggantikan pelaporan resmi ke Tim Keselamatan Pasien.' }
    ],
    explanation:
      'Menurut Permenkes No. 11 Tahun 2017, seluruh insiden keselamatan pasien—termasuk KNC, KTC, KTD, dan Sentinel—wajib dilaporkan secara internal paling lambat 2 × 24 jam dengan budaya belajar tanpa menyalahkan (no-blame culture).',
    tip: 'Angka kunci FR Keselamatan Pasien: Lapor internal maksimal 2×24 jam; KNC (nyaris cedera) WAJIB tetap dilaporkan!'
  },
  {
    code: 'FR25-NAKES-TEK05',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    questionPool: 'practice',
    topic: 'FR 2025 · Teknis Nakes: Skrining Antenatal Preeklamsia (KIA)',
    regulationRef: 'Pedoman ANC Terpadu Kemenkes (6x Kunjungan) & FR Nakes 2025',
    difficulty: 'Sedang',
    stem: 'Ibu hamil usia kehamilan 30 minggu datang pemeriksaan antenatal dengan tekanan darah 160/100 mmHg, proteinuria +2, disertai nyeri kepala hebat dan pandangan kabur. Tindakan awal paling tepat di fasilitas kesehatan tingkat pertama adalah ...',
    options: [
      { id: 'A', text: 'Melakukan stabilisasi awal sesuai protokol preeklamsia berat dan segera merujuk terencana ke rumah sakit PONEK', score: 5, reason: 'Tekanan darah ≥ 160/110 atau gejala pemberat (nyeri kepala hebat, pandangan kabur) memerlukan stabilisasi dan rujukan segera ke RS.' },
      { id: 'B', text: 'Menganjurkan ibu beristirahat di rumah dan kembali kontrol tekanan darah satu minggu lagi di Puskesmas', score: 0, reason: 'Sangat berbahaya karena berisiko tinggi berlanjut menjadi eklamsia (kejang) yang mengancam ibu dan janin.' },
      { id: 'C', text: 'Memberikan edukasi diet rendah garam saja lalu menjadwalkan pemeriksaan laboratorium ulang bulan depan', score: 0, reason: 'Preeklamsia dengan gejala pemberat merupakan kegawatdaruratan obstetri, bukan kasus edukasi rawat jalan.' },
      {
        id: 'D',
        text: 'Meminta ibu menunggu persalinan normal cukup bulan di rumah tanpa pemantauan lanjutan karena belum ada kontraksi',
        score: 0,
        reason: 'Menunda rujukan pada gejala impending eclampsia membahayakan nyawa ibu dan janin.'
      },
      { id: 'E', text: 'Menghentikan seluruh suplemen kehamilan tanpa melakukan koordinasi rujukan ke dokter spesialis kandungan', score: 0, reason: 'Tidak mengatasi kegawatdaruratan hipertensi berat pada kehamilan.' }
    ],
    explanation:
      'Kehamilan > 20 minggu dengan tekanan darah ≥ 160/100 mmHg disertai proteinuria dan gejala neurologis (nyeri kepala hebat, gangguan penglihatan) menandakan preeklamsia dengan gejala pemberat (impending eclampsia). FKTP wajib melakukan stabilisasi awal (termasuk protokol pencegahan kejang sesuai kewenangan/instruksi dokter) dan merujuk cepat ke RS PONEK.',
    tip: 'Red flag FR KIA Nakes: Ibu hamil >20 minggu + TD tinggi + nyeri kepala/pandangan kabur/nyeri ulu hati = Stabilisasi & rujuk segera RS PONEK.'
  },
  {
    code: 'FR25-NAKES-MAN01',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Manajerial Nakes: Mitigasi Stok Obat Esensial Menipis (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 349/2024 · Kompetensi Manajerial (Skala 1–4)',
    difficulty: 'Sedang',
    stem: 'Stok obat esensial antihipertensi di Puskesmas menipis lebih cepat akibat lonjakan kunjungan pasien lansia, sementara jadwal distribusi rutin dinas masih dua pekan lagi. Langkah manajerial paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengajukan permintaan darurat berbasis data pemakaian ke instalasi farmasi dinas sambil mengoordinasikan alternatif terapi aman',
        score: 4,
        reason: 'Poin 4: Proaktif berbasis data, menempuh mekanisme permintaan resmi, dan menjaga kesinambungan layanan pasien.'
      },
      {
        id: 'B',
        text: 'Mengurangi jumlah hari pemberian obat per pasien secara merata sambil menunggu pengiriman rutin dua pekan lagi',
        score: 3,
        reason: 'Poin 3: Berusaha menghemat stok, namun belum berinisiatif mempercepat pasokan dari dinas.'
      },
      {
        id: 'C',
        text: 'Mencatat kekurangan obat pada laporan bulanan agar dinas kesehatan menambah alokasi pada triwulan berikutnya',
        score: 2,
        reason: 'Poin 2: Terlambat mengantisipasi kekosongan obat yang sudah di depan mata.'
      },
      {
        id: 'D',
        text: 'Meminta pasien membeli sendiri seluruh obat di apotek luar tanpa melapor kepada kepala Puskesmas dan dinas',
        score: 1,
        reason: 'Poin 1: Mengabaikan tanggung jawab manajemen logistik dan hak pasien jaminan kesehatan.'
      }
    ],
    explanation:
      'Keputusan manajerial terbaik di fasilitas kesehatan memadukan pelaporan data pemakaian aktual, permintaan buffer stock resmi ke Instalasi Farmasi Kabupaten/Kota, dan koordinasi klinis demi keselamatan pasien.',
    tip: 'Manajerial Nakes (1–4): pilih tindakan preventif berbasis data + koordinasi resmi lintas unit/dinas.'
  },
  {
    code: 'FR25-NAKES-SOS01',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Sosiokultural Nakes: Edukasi Imunisasi & Tokoh Adat (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 349/2024 · Kompetensi Sosiokultural (Skala 1–4)',
    difficulty: 'Standar',
    stem: 'Di wilayah binaan baru, sebagian warga ragu membawa balitanya imunisasi karena beredar kekhawatiran keliru tentang efek samping dan kesesuaian adat. Pendekatan sosiokultural paling efektif adalah ...',
    options: [
      {
        id: 'A',
        text: 'Melibatkan tokoh adat dan tokoh agama setempat dalam dialog terbuka untuk meluruskan informasi secara empatik dan santun',
        score: 4,
        reason: 'Poin 4: Menggandeng kearifan dan tokoh lokal untuk membangun kepercayaan kesehatan masyarakat secara berkelanjutan.'
      },
      {
        id: 'B',
        text: 'Membagikan brosur medis resmi mengenai keamanan vaksin kepada setiap keluarga saat kunjungan posyandu bulanan',
        score: 3,
        reason: 'Poin 3: Edukatif, tetapi kurang menyentuh akar keraguan sosial budaya tanpa keterlibatan tokoh masyarakat.'
      },
      {
        id: 'C',
        text: 'Melayani hanya warga yang sudah setuju imunisasi agar tidak menimbulkan perdebatan dengan kelompok yang ragu',
        score: 2,
        reason: 'Poin 2: Pasif terhadap cakupan kekebalan kelompok masyarakat.'
      },
      {
        id: 'D',
        text: 'Menegaskan kepada warga bahwa keraguan adat tersebut tidak ilmiah dan wajib ditinggalkan demi program kesehatan',
        score: 1,
        reason: 'Poin 1: Merendahkan pandangan warga yang justru memperbesar resistensi.'
      }
    ],
    explanation:
      'Promosi kesehatan pada masyarakat majemuk berhasil jika tenaga kesehatan berempati, tidak menggurui, dan bermitra dengan tokoh adat/agama setempat untuk menyampaikan edukasi ilmiah secara ramah budaya.',
    tip: 'Sosiokultural Nakes skor 4: Kemitraan tokoh lokal + komunikasi empatik tanpa merendahkan tradisi warga.'
  },
  {
    code: 'FR25-NAKES-WAW01',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Wawancara Nakes: Kerahasiaan Rekam Medis Pasien (Potensi 2027)',
    regulationRef: 'UU Kesehatan No. 17/2023 & KepmenPANRB No. 349/2024 (Skala 1–4)',
    difficulty: 'Standar',
    stem: 'Seorang kenalan dekat meminta Anda memotret hasil diagnosis rekam medis salah satu pasien yang sedang dirawat karena alasan ingin tahu kondisinya sebelum menjenguk. Sikap Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menolak dengan sopan sambil menjelaskan bahwa rekam medis bersifat rahasia dan hanya dapat diakses atas persetujuan sah pasien',
        score: 4,
        reason: 'Poin 4: Menjaga sumpah profesi dan kerahasiaan data kesehatan pasien sesuai UU Kesehatan secara santun dan tegas.'
      },
      {
        id: 'B',
        text: 'Tidak memotret berkasnya tetapi menceritakan secara lisan hasil diagnosis lengkap pasien agar kenalan tidak tersinggung',
        score: 3,
        reason: 'Poin 3: Membocorkan diagnosis secara lisan tetap melanggar kerahasiaan rekam medis.'
      },
      {
        id: 'C',
        text: 'Meminta kenalan tersebut bertanya sendiri kepada perawat jaga ruangan lain supaya Anda tidak merasa serba salah',
        score: 2,
        reason: 'Poin 2: Menghindar dari tanggung jawab menegakkan etika privasi pasien.'
      },
      {
        id: 'D',
        text: 'Mengirimkan foto hasil laboratorium pasien secara pribadi dengan pesan agar tidak disebarluaskan kepada orang lain',
        score: 1,
        reason: 'Poin 1: Pelanggaran hukum dan kode etik berat terhadap kerahasiaan data medis.'
      }
    ],
    explanation:
      'Kerahasiaan informasi medis pasien dilindungi UU Kesehatan No. 17/2023 dan kode etik profesi. Menolak secara santun dan edukatif kepada siapa pun yang tidak berwenang—termasuk kenalan dekat—adalah integritas tertinggi.',
    tip: 'Wawancara Nakes: Rahasia rekam medis mutlak dijaga, tolak santun permintaan dari pihak tidak berwenang.'
  },

  // ============================================================================
  // 6. PPPK NON-GURU & TEKNIS — RECALL / FR 2025 + SARINGAN POTENSI 2027 (8 SOAL)
  // ============================================================================
  {
    code: 'FR25-TEK-OP01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Teknis ASN: Nilai Dasar BerAKHLAK dalam UU ASN No. 20/2023 (Potensi 2027)',
    regulationRef: 'UU No. 20/2023 tentang ASN Pasal 4 & FR Teknis 2025',
    difficulty: 'Standar',
    stem: 'Dalam UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara, nilai dasar ASN BerAKHLAK wajib diinternalisasi seluruh PNS dan PPPK. Perilaku "terus berinovasi dan antusias menggerakkan serta menghadapi perubahan" merupakan panduan perilaku dari nilai ...',
    options: [
      { id: 'A', text: 'Adaptif', score: 5, reason: 'Pasal 4 UU ASN 20/2023 menetapkan inovasi dan kesiapan menghadapi perubahan sebagai inti nilai Adaptif.' },
      { id: 'B', text: 'Akuntabel', score: 0, reason: 'Akuntabel berfokus pada jujur, bertanggung jawab, cermat, disiplin, dan berintegritas tinggi.' },
      { id: 'C', text: 'Kompeten', score: 0, reason: 'Kompeten berfokus pada peningkatan kapabilitas diri, membantu orang lain belajar, dan kualitas kerja terbaik.' },
      { id: 'D', text: 'Harmonis', score: 0, reason: 'Harmonis menekankan saling peduli, menghargai perbedaan, dan membangun lingkungan kerja kondusif.' },
      { id: 'E', text: 'Kolaboratif', score: 0, reason: 'Kolaboratif menekankan kerja sama sinergis lintas pihak untuk nilai tambah.' }
    ],
    explanation:
      'UU No. 20 Tahun 2023 Pasal 4 mengkodifikasi 7 nilai dasar ASN BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif. Cepat menyesuaikan diri, terus berinovasi, dan bertindak proaktif menghadapi perubahan adalah tiga panduan perilaku nilai Adaptif.',
    tip: 'Peta kilat BerAKHLAK FR 2025: Inovasi & perubahan = Adaptif; Belajar & kualitas = Kompeten; Integritas & cermat = Akuntabel.'
  },
  {
    code: 'FR25-TEK-OP02',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Teknis Layanan Publik: Komponen Standar Pelayanan UU 25/2009 (Potensi 2027)',
    regulationRef: 'UU No. 25/2009 Pasal 21 & PermenPANRB 15/2014 · FR Teknis 2025',
    difficulty: 'Sedang',
    stem: 'Sesuai PermenPANRB tentang Pedoman Standar Pelayanan Publik, komponen standar pelayanan dibagi menjadi komponen penyampaian layanan (service delivery) yang berhubungan langsung dengan masyarakat dan komponen pengelolaan internal (manufacturing). Manakah yang seluruhnya termasuk komponen service delivery?',
    options: [
      { id: 'A', text: 'Persyaratan, prosedur, jangka waktu penyelesaian, biaya atau tarif, produk layanan, serta pengelolaan pengaduan', score: 5, reason: 'Keenam unsur tersebut adalah komponen resmi service delivery yang wajib diumumkan terbuka kepada masyarakat.' },
      { id: 'B', text: 'Dasar hukum, sarana prasarana, kompetensi pelaksana, pengawasan internal, serta evaluasi kinerja pelaksana', score: 0, reason: 'Seluruh unsur ini merupakan komponen pengelolaan internal (manufacturing), bukan service delivery.' },
      { id: 'C', text: 'Dasar hukum, jumlah pelaksana, jaminan keamanan layanan, serta evaluasi kinerja berkala pegawai loket', score: 0, reason: 'Termasuk kelompok komponen manufacturing.' },
      { id: 'D', text: 'Anggaran operasional unit, struktur jabatan organisasi, penilaian angka kredit, serta rotasi petugas loket', score: 0, reason: 'Merupakan unsur manajemen internal kepegawaian dan keuangan.' },
      { id: 'E', text: 'Pengawasan internal, kompetensi pelaksana, jaminan pelayanan, serta pelaporan akuntabilitas instansi', score: 0, reason: 'Unsur-unsur tersebut termasuk kelompok manufacturing.' }
    ],
    explanation:
      'Dalam PermenPANRB No. 15 Tahun 2014 (turunan UU 25/2009), 6 komponen Service Delivery yang wajib dipublikasikan dan melibatkan masyarakat meliputi: (1) Persyaratan, (2) Sistem/mekanisme/prosedur, (3) Jangka waktu penyelesaian, (4) Biaya/tarif, (5) Produk pelayanan, dan (6) Penanganan pengaduan, saran, dan masukan.',
    tip: 'Hafalan 6 komponen Service Delivery (yang dilihat langsung warga): Syarat, Prosedur, Waktu, Biaya, Produk, Pengaduan.'
  },
  {
    code: 'FR25-TEK-OP03',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Teknis Kearsipan: SRIKANDI & Klasifikasi Arsip Dinamis (Potensi 2027)',
    regulationRef: 'UU No. 43/2009 Kearsipan & Perpres SPBE (SRIKANDI) · FR Teknis 2025',
    difficulty: 'Sedang',
    stem: 'Dalam tata kelola kearsipan pemerintah berbasis aplikasi SRIKANDI, dokumen dinamis yang frekuensi penggunaannya sudah menurun namun belum habis masa retensinya menurut Jadwal Retensi Arsip (JRA) diklasifikasikan sebagai ...',
    options: [
      { id: 'A', text: 'Arsip inaktif yang dipindahkan ke unit kearsipan (records center) instansi hingga masa retensinya selesai', score: 5, reason: 'Menurut UU 43/2009, arsip dinamis dengan frekuensi penggunaan menurun disebut arsip inaktif dan dikelola unit kearsipan.' },
      { id: 'B', text: 'Arsip aktif yang wajib tetap disimpan di meja kerja harian unit pengolah selama sepuluh tahun penuh', score: 0, reason: 'Arsip aktif adalah arsip yang frekuensi penggunaannya masih tinggi dan/atau terus-menerus.' },
      { id: 'C', text: 'Arsip statis yang langsung diserahkan ke ANRI pada hari yang sama tanpa menunggu masa retensi berakhir', score: 0, reason: 'Arsip statis hanya berasal dari arsip bernilai guna kesejarahan setelah habis masa retensi dan diverifikasi.' },
      { id: 'D', text: 'Arsip vital yang otomatis dimusnahkan begitu berkas fisiknya selesai dipindai menjadi format dokumen PDF', score: 0, reason: 'Arsip vital justru wajib dilindungi maksimal untuk keberlangsungan organisasi dan tidak boleh dimusnahkan sembarangan.' },
      { id: 'E', text: 'Arsip sementara yang dapat dihapus langsung oleh staf pengolah tanpa berita acara pemusnahan arsip', score: 0, reason: 'Penyusutan dan pemusnahan arsip negara wajib mengikuti JRA dan prosedur berita acara resmi.' }
    ],
    explanation:
      'UU No. 43 Tahun 2009 membedakan arsip dinamis menjadi: (1) Arsip Aktif (frekuensi pakai tinggi/terus-menerus, di unit pengolah), (2) Arsip Inaktif (frekuensi pakai telah menurun, dipindahkan ke unit kearsipan/records center), dan (3) Arsip Vital (persyaratan dasar keberlangsungan operasional).',
    tip: 'Pembeda cepat FR Arsip: Sering dipakai = Aktif; Jarang dipakai = Inaktif; Nilai sejarah permanen = Statis.'
  },
  {
    code: 'FR25-TEK-OP04',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Teknis Pengadaan PBJ: Metode E-Purchasing Katalog Elektronik (Potensi 2027)',
    regulationRef: 'Perpres No. 16/2018 jo. Perpres No. 12/2021 PBJ Pemerintah',
    difficulty: 'Sedang',
    stem: 'Unit kerja membutuhkan pengadaan alat tulis kantor dan perangkat komputer standar yang seluruh spesifikasinya sudah tercantum dalam Katalog Elektronik (e-Katalog) LKPP. Berdasarkan regulasi PBJ pemerintah, metode pemilihan penyedia yang diprioritaskan adalah ...',
    options: [
      { id: 'A', text: 'E-purchasing melalui Katalog Elektronik untuk mempercepat transaksi, transparansi harga, dan efisiensi anggaran', score: 5, reason: 'Perpres PBJ memprioritaskan e-purchasing apabila barang/jasa yang dibutuhkan telah tersedia pada e-Katalog.' },
      { id: 'B', text: 'Penunjukan langsung ke toko ritel terdekat agar barang dapat diterima pada hari yang sama tanpa proses daring', score: 0, reason: 'Penunjukan langsung hanya diperbolehkan untuk keadaan tertentu yang diatur ketat dalam Perpres PBJ.' },
      { id: 'C', text: 'Tender internasional terbuka agar seluruh produsen luar negeri dapat menawarkan harga paling murah', score: 0, reason: 'Tender internasional hanya untuk nilai sangat besar yang tidak dapat dipenuhi pelaku usaha dalam negeri.' },
      { id: 'D', text: 'Swakelola tipe IV bersama kelompok masyarakat sekitar kantor untuk merakit perangkat komputer secara mandiri', score: 0, reason: 'Barang pabrikan standar di e-Katalog tidak relevan dikerjakan melalui swakelola masyarakat.' },
      { id: 'E', text: 'Pembelian tunai bertahap dengan memecah paket pengadaan menjadi beberapa kuitansi kecil di bawah batas tender', score: 0, reason: 'Memecah paket untuk menghindari prosedur pengadaan merupakan larangan keras dalam regulasi PBJ.' }
    ],
    explanation:
      'Sesuai Perpres No. 16/2018 jo. Perpres No. 12/2021, apabila barang/jasa sudah tersedia di Katalog Elektronik (e-Katalog), E-purchasing wajib diprioritaskan karena transparan, terdokumentasi digital, mendukung produk dalam negeri (PDN/UMK), dan bebas praktik pemecahan paket.',
    tip: 'Kata kunci FR PBJ: Barang sudah tayang di e-Katalog → pilih E-PURCHASING; dilarang keras memecah paket!'
  },
  {
    code: 'FR25-TEK-OP05',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    questionPool: 'practice',
    topic: 'FR 2025 · Teknis Pengelolaan BMN: Inventarisasi & Penghapusan Aset Rusak Berat',
    regulationRef: 'PP No. 27/2014 jo. PP No. 28/2020 Pengelolaan BMN/BMD',
    difficulty: 'Sedang',
    stem: 'Beberapa printer operasional kantor yang tercatat sebagai Barang Milik Negara (BMN) sudah rusak berat dan biaya perbaikannya tidak lagi ekonomis. Prosedur pengelolaan BMN yang tepat sebelum aset tersebut dikeluarkan dari daftar inventaris adalah ...',
    options: [
      { id: 'A', text: 'Mengusulkan penetapan status rusak berat, pemindahtanganan atau pemusnahan resmi, lalu penghapusan sesuai persetujuan pengelola barang', score: 5, reason: 'Penghapusan BMN wajib didahului usulan tim internal, persetujuan pengelola barang, dan keputusan penghapusan tertulis.' },
      { id: 'B', text: 'Langsung membuang perangkat rusak tersebut ke tempat daur ulang lalu mencoretnya dari daftar ruang kerja', score: 0, reason: 'Menghilangkan BMN tanpa keputusan penghapusan resmi melanggar akuntabilitas aset negara.' },
      { id: 'C', text: 'Menjual komponen yang masih bisa dipakai secara bebas untuk menambah kas kegiatan sosial pegawai kantor', score: 0, reason: 'Penjualan BMN wajib melalui lelang/mekanisme sah dan hasilnya masuk ke kas negara (PNBP), bukan kas pegawai.' },
      { id: 'D', text: 'Menghibahkan langsung printer rusak kepada pegawai yang berminat memperbaiki sendiri di rumah tanpa berita acara', score: 0, reason: 'Pemindahtanganan BMN tanpa persetujuan dan dokumen resmi merupakan pelanggaran pengelolaan aset.' },
      { id: 'E', text: 'Menyimpan aset rusak terus-menerus tanpa mencatat kondisinya agar nilai neraca inventaris kantor tetap tampak besar', score: 0, reason: 'Menyebabkan laporan barang negara tidak menyajikan kondisi aset secara wajar dan akurat.' }
    ],
    explanation:
      'Setiap BMN/BMD yang rusak berat tidak boleh dibuang, dijual bebas, atau dihapus sepihak. Wajib dilakukan inventarisasi kondisi, usulan tindak lanjut (lelang/pemusnahan), persetujuan Pengelola Barang, serta penerbitan SK Penghapusan dan Berita Acara.',
    tip: 'Prinsip FR BMN: Aset rusak berat → Inventarisasi → Usulan & Persetujuan Pengelola Barang → SK Penghapusan + Berita Acara.'
  },
  {
    code: 'FR25-TEK-MAN01',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Manajerial Teknis: Mengelola Perubahan Loket Terpadu (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 347/2024 · Kompetensi Manajerial (Skala 1–4)',
    difficulty: 'Standar',
    stem: 'Unit layanan operasional Anda baru mengintegrasikan antrean daring dengan loket fisik. Pada minggu pertama terjadi lonjakan antrean karena sebagian petugas belum hafal alur validasi baru. Tindakan manajerial paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Membuat lembar alur cepat di tiap meja loket, mengadakan briefing evaluasi 10 menit harian, dan menempatkan petugas bantu di titik padat',
        score: 4,
        reason: 'Poin 4: Praktis, adaptif mengelola masa transisi perubahan, dan menyelesaikan hambatan operasional secara sistematis.'
      },
      {
        id: 'B',
        text: 'Mengambil alih sendiri loket yang paling padat agar waktu tunggu masyarakat berkurang selama minggu pertama',
        score: 3,
        reason: 'Poin 3: Sigap membantu langsung, tetapi tidak meningkatkan kesiapan seluruh petugas loket.'
      },
      {
        id: 'C',
        text: 'Meminta petugas membaca ulang dokumen SOP tebal di waktu luang agar kesalahan validasi berkurang pekan depan',
        score: 2,
        reason: 'Poin 2: Kurang efektif menyelesaikan hambatan mendesak di lapangan.'
      },
      {
        id: 'D',
        text: 'Menghentikan sementara layanan antrean daring hingga seluruh petugas menyatakan benar-benar siap berpindah sistem',
        score: 1,
        reason: 'Poin 1: Mundur dari kebijakan reformasi layanan publik tanpa upaya pendampingan transisi.'
      }
    ],
    explanation:
      'Indikator Mengelola Perubahan pada Kompetensi Manajerial menilai kemampuan merancang transisi yang mulus (panduan ringkas, briefing singkat, pendampingan titik kritis) agar layanan publik tetap lancar.',
    tip: 'Manajerial Mengelola Perubahan skor 4: Jangan mundur ke sistem lama; buat alat bantu cepat + briefing singkat + dampingi tim.'
  },
  {
    code: 'FR25-TEK-SOS01',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Sosiokultural Teknis: Layanan Warga Berbahasa Daerah (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 347/2024 · Kompetensi Sosiokultural (Skala 1–4)',
    difficulty: 'Standar',
    stem: 'Seorang pemohon layanan dari daerah terpencil kesulitan memahami istilah administratif pada formulir dan hanya fasih berbahasa daerah setempat. Sikap pelayanan sosiokultural terbaik adalah ...',
    options: [
      {
        id: 'A',
        text: 'Melayani dengan penuh hormat, menjelaskan maksud formulir memakai bahasa sederhana, dan meminta bantuan rekan yang fasih bahasa daerah tersebut',
        score: 4,
        reason: 'Poin 4: Empatik, inklusif, dan solutif memastikan warga memperoleh hak pelayanan yang setara tanpa rasa minder.'
      },
      {
        id: 'B',
        text: 'Menunjuk contoh formulir terisi yang ditempel di papan pengumuman sambil berbicara pelan agar pemohon dapat menyalinnya',
        score: 3,
        reason: 'Poin 3: Berusaha membantu, tetapi masih menyulitkan warga yang terkendala bahasa dan literasi.'
      },
      {
        id: 'C',
        text: 'Meminta pemohon menunggu hingga ada warga lain di ruang tunggu yang bersedia menerjemahkan formulirnya',
        score: 2,
        reason: 'Poin 2: Mengalihkan tanggung jawab pelayanan dan berisiko membuka data pribadi pemohon kepada orang asing.'
      },
      {
        id: 'D',
        text: 'Menyampaikan bahwa seluruh pemohon wajib datang bersama pendamping yang lancar berbahasa Indonesia baku',
        score: 1,
        reason: 'Poin 1: Eksklusif dan menghambat akses pelayanan dasar masyarakat.'
      }
    ],
    explanation:
      'Pelayanan publik yang peka sosiokultural menjamin kesetaraan akses bagi seluruh lapisan warga tanpa diskriminasi bahasa atau tingkat literasi, dengan tetap menjaga martabat dan privasi pemohon.',
    tip: 'Sosiokultural loket skor 4: Ramah tanpa merendahkan + sederhanakan penjelasan + koordinasikan pendamping internal.'
  },
  {
    code: 'FR25-TEK-WAW01',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    questionPool: 'both',
    topic: 'FR 2025 · Wawancara Teknis: Komitmen Penempatan & Disiplin ASN (Potensi 2027)',
    regulationRef: 'KepmenPANRB No. 347/2024 · Wawancara Komitmen & Moralitas (Skala 1–4)',
    difficulty: 'Standar',
    stem: 'Apabila setelah lulus seleksi Anda ditempatkan pada unit kerja yang fasilitasnya masih terbatas dan jauh dari domisili awal, bagaimana sikap serta komitmen Anda?',
    options: [
      {
        id: 'A',
        text: 'Menerima penempatan dengan penuh tanggung jawab, segera beradaptasi dengan lingkungan baru, dan berkontribusi meningkatkan kualitas layanan unit',
        score: 4,
        reason: 'Poin 4: Menunjukkan komitmen pengabdian ASN sejati, kesiapan adaptasi, dan orientasi kontribusi nyata.'
      },
      {
        id: 'B',
        text: 'Menerima penempatan sesuai kontrak awal sambil berharap pada evaluasi tahunan dapat dipindahkan ke lokasi lebih dekat',
        score: 3,
        reason: 'Poin 3: Mematuhi kontrak namun motivasi pengabdian jangka panjang di unit penempatan masih setengah hati.'
      },
      {
        id: 'C',
        text: 'Menanyakan terlebih dahulu kemungkinan penyesuaian lokasi penempatan sebelum menandatangani perjanjian kerja resmi',
        score: 2,
        reason: 'Poin 2: Menunjukkan keraguan terhadap komitmen penempatan yang sudah disepakati saat melamar.'
      },
      {
        id: 'D',
        text: 'Mempertimbangkan mengundurkan diri jika fasilitas tempat kerja belum setara dengan kantor pusat instansi',
        score: 1,
        reason: 'Poin 1: Tidak memiliki mentalitas pengabdian dan kesiapan menjalankan amanah ASN.'
      }
    ],
    explanation:
      'Pertanyaan kesiapan penempatan hampir selalu hadir pada 10 soal Wawancara CAT PPPK. Jawaban bernilai 4 selalu menekankan kesiapan penuh, adaptasi cepat, dan kontribusi nyata memajukan unit tempat ditugaskan.',
    tip: 'Wawancara PPPK penempatan: Pilih komitmen penuh + adaptif + fokus kontribusi nyata di lokasi tugas.'
  }
];

/**
 * Daftar kode soal Recall/FR CPNS–PPPK 2025 yang tersaring memiliki probabilitas tertinggi
 * muncul kembali (pola & kisi-kisi identik) pada seleksi CAT BKN 2027.
 */
export const FR_2025_HIGH_PROBABILITY_2027_CODES: ReadonlySet<string> = new Set(
  FR_RECALL_CPNS_2025_BANK.filter(q => q.questionPool === 'both').map(q =>
    q.code.toUpperCase()
  )
);

/**
 * Mengembalikan subset soal FR 2025 yang telah disaring berpotensi paling tinggi
 * keluar pada CAT BKN 2027 (opsional per bidang).
 */
export function getHighProbability2027FromFr2025(
  track?: TrialTrackId
): Question[] {
  return FR_RECALL_CPNS_2025_BANK.filter(q => {
    if (!FR_2025_HIGH_PROBABILITY_2027_CODES.has(q.code.toUpperCase())) {
      return false;
    }
    if (!track) return true;
    return q.testTrack === track;
  });
}

/**
 * Menandai apakah suatu soal termasuk dalam kategori Recall/FR 2025
 * atau kategori saringan Potensi Tinggi CAT BKN 2027.
 */
export function matchesLatihanSourceFilter(
  q: Question,
  filter: 'ALL' | 'FR_2025' | 'POTENSI_2027'
): boolean {
  if (filter === 'ALL') return true;
  const code = (q.code || '').toUpperCase();
  const topic = (q.topic || '').toLowerCase();
  if (filter === 'FR_2025') {
    return (
      q.examEdition === '2025' ||
      code.startsWith('FR25-') ||
      code.startsWith('FR24-') ||
      topic.includes('2025')
    );
  }
  return (
    q.examEdition === '2027' ||
    FR_2025_HIGH_PROBABILITY_2027_CODES.has(code) ||
    topic.includes('potensi 2027') ||
    topic.includes('prediksi 2027') ||
    code.startsWith('FR27-') ||
    code.startsWith('EXP27-')
  );
}
