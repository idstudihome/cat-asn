import type { Question } from '../types';

/**
 * Paket Tryout Terstruktur PPPK (Guru, Nakes, Teknis/Operasional) & UKOM Nakes CBT
 * Tahun 2024–2025 (Pola FR Historis) + Pemutakhiran 2026.
 * Catatan Integritas (Peraturan BKN No. 5/2024): seluruh butir merupakan
 * rekonstruksi pola FR dan pemetaan kisi-kisi resmi, bukan naskah verbatim BKN.
 */

export const PPPK_GURU_FR_2024_2026_BANK: Question[] = [
  {
    code: 'GURU24-SJT-01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    examYear: '2024',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    packageCode: 'PKG-02',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'PPPK Guru SJT · Diferensiasi Kelas',
    regulationRef: 'KepmenPANRB No. 348 Tahun 2024 · Rekonstruksi Pola FR 2024',
    stem: 'Di kelas VI SD terdapat tiga murid yang sudah lancar menyelesaikan soal pecahan, sementara lima murid lainnya masih kesulitan memahami konsep penyebut sama. Sebagai guru, tindakan pedagogik terbaik adalah ...',
    options: [
      { id: 'A', text: 'Melanjutkan ke bab berikutnya agar seluruh target silabus semester selesai cepat.', score: 1 },
      { id: 'B', text: 'Memberikan tugas hafalan rumus pecahan yang sama bagi seluruh murid di kelas.', score: 2 },
      { id: 'C', text: 'Meminta lima murid yang belum paham mengulang materi sendiri di rumah sore ini.', score: 3 },
      { id: 'D', text: 'Menjelaskan ulang materi dasar di depan kelas untuk seluruh murid tanpa pengayaan.', score: 4 },
      { id: 'E', text: 'Mengelompokkan tugas bertingkat berupa pengayaan mandiri serta pendampingan visual dasar terarah.', score: 5 }
    ],
    explanation: 'Trik Cepat: Kemampuan murid beragam → pembelajaran berdiferensiasi (pengayaan + pendampingan). Paham Kilat: Anak yang sudah cepat tidak bosan dan anak yang masih bingung tetap dibantu dengan gambar atau alat peraga sampai mengerti. Pengecoh utama skor 4 karena anak yang sudah lancar jadi kurang tertantang.',
    tip: 'Pada SJT Guru, pilih opsi yang melayani kedua sisi sekaligus: remedi/scaffolding dan pengayaan.'
  },
  {
    code: 'GURU25-SJT-02',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    examYear: '2025',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    packageCode: 'PKG-02',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'PPPK Guru SJT · Kemitraan Orang Tua',
    regulationRef: 'KepmenPANRB No. 348 Tahun 2024 · Rekonstruksi Pola FR 2025',
    stem: 'Seorang murid kelas VIII tiba-tiba menurun keaktifannya dan dua kali tidak mengumpulkan tugas proyek. Sebelum menetapkan nilai akhir semester, langkah guru yang paling berpihak pada murid adalah ...',
    options: [
      { id: 'A', text: 'Langsung memberi nilai nol dan memasukkannya ke catatan pelanggaran tata tertib.', score: 1 },
      { id: 'B', text: 'Menunggu hingga pembagian rapor selesai baru menanyakan alasannya ke orang tua.', score: 2 },
      { id: 'C', text: 'Memberinya teguran terbuka di depan kelas supaya menjadi contoh bagi teman lain.', score: 3 },
      { id: 'D', text: 'Mengajak murid berdialog pribadi tentang kendala tanpa menghubungi dukungan rumah.', score: 4 },
      { id: 'E', text: 'Berbicara empatik secara pribadi, cari akar masalah, dan libatkan orang tua positif.', score: 5 }
    ],
    explanation: 'Trik Cepat: Turun performa mendadak → dialog empatik privat + sinergi orang tua. Paham Kilat: Anak yang berubah sikap biasanya sedang punya masalah di rumah atau bingung pelajaran. Ngobrol baik-baik secara empat mata lalu bekerja sama dengan orang tua paling membantu anak bangkit. Pengecoh utama skor 4 karena belum membangun dukungan keluarga.',
    tip: 'Hindari hukuman terbuka di depan kelas; prioritaskan pendekatan restoratif dan kemitraan sekolah-keluarga.'
  },
  {
    code: 'GURU26-SJT-01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    examYear: '2026',
    sourceType: 'OFFICIAL_BLUEPRINT_2026_2027',
    packageCode: 'PKG-02',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'PPPK Guru · Asesmen Diagnostik & Kurikulum 2026',
    regulationRef: 'PermenPANRB No. 7 Tahun 2026 · Kisi-Kisi Pemutakhiran Guru 2026',
    stem: 'Sebelum membuka unit pembelajaran baru tentang ekosistem, guru ingin mengetahui pemahaman awal serta miskonsepsi yang mungkin dibawa peserta didik. Instrumen asesmen yang paling tepat digunakan adalah ...',
    options: [
      { id: 'A', text: 'Ujian akhir semester serentak dengan bobot nilai penuh untuk rapor kelas.', score: 1 },
      { id: 'B', text: 'Peringkat nilai kelas berdasarkan hasil rapor mata pelajaran tahun sebelumnya.', score: 2 },
      { id: 'C', text: 'Penugasan merangkum satu bab buku paket tanpa umpan balik terstruktur awal.', score: 3 },
      { id: 'D', text: 'Tanya jawab lisan cepat hanya kepada dua murid di baris depan kelas.', score: 4 },
      { id: 'E', text: 'Asesmen diagnostik singkat merata untuk memetakan kesiapan belajar semua murid.', score: 5 }
    ],
    explanation: 'Trik Cepat: Cek bekal awal sebelum materi = asesmen diagnostik menyeluruh. Paham Kilat: Sebelum mengajar hal baru, guru perlu tahu siapa yang sudah paham dan siapa yang masih keliru lewat kuis ringan tanpa nilai rapor. Pengecoh utama skor 4 karena hanya menjangkau dua anak, belum seluruh kelas.',
    tip: 'Bedakan diagnostik (awal belajar, pemetaan), formatif (proses, umpan balik), dan sumatif (akhir, nilai rapor).'
  },
  {
    code: 'GURU26-MAN-01',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    examYear: '2026',
    sourceType: 'OFFICIAL_BLUEPRINT_2026_2027',
    packageCode: 'PKG-02',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'PPPK Guru Manajerial · Kolaborasi MGMP/KKG',
    regulationRef: 'PermenPANRB No. 38 Tahun 2017 · Pemutakhiran 2026',
    stem: 'Sekolah menerapkan rubrik penilaian proyek lintas mata pelajaran, namun beberapa guru senior masih memakai format lama karena merasa rubrik baru memakan waktu. Sebagai koordinator tim guru, langkah terbaik Anda adalah ...',
    options: [
      { id: 'A', text: 'Membiarkan tiap guru memakai format sendiri agar suasana rapat tetap kondusif.', score: 1 },
      { id: 'B', text: 'Melaporkan guru senior langsung ke dinas tanpa pendampingan tingkat sekolah.', score: 2 },
      { id: 'C', text: 'Mengirim buku panduan tebal lewat grup pesan tanpa latihan penyusunan rubrik.', score: 3 },
      { id: 'D', text: 'Memandu lokakarya singkat penyamaan rubrik dan menyediakan contoh siap pakai.', score: 4 }
    ],
    explanation: 'Trik Cepat: Resistensi perubahan → pendampingan praktis + contoh siap pakai. Paham Kilat: Guru senior biasanya tidak menolak aturan baru, hanya butuh contoh nyata yang praktis agar hemat waktu. Pengecoh utama skor 3 karena hanya melempar panduan tanpa praktik bersama.',
    tip: 'Skala Manajerial PPPK memakai 4 opsi (A–D) skor 1–4: cari tindakan memfasilitasi perubahan secara bertahap.'
  }
];

export const PPPK_NAKES_FR_2024_2026_BANK: Question[] = [
  {
    code: 'NAKES24-TEK-01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    examYear: '2024',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    packageCode: 'PKG-03',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'PPPK Nakes · Sasaran Keselamatan Pasien (SKP)',
    regulationRef: 'KepmenPANRB No. 349 Tahun 2024 · Rekonstruksi Pola FR 2024',
    stem: 'Sebelum memberikan terapi obat injeksi di ruang rawat, perawat menemukan dua pasien memiliki nama panggilan mirip di kamar bersebelahan. Penerapan Sasaran Keselamatan Pasien (SKP 1) yang benar untuk identifikasi adalah ...',
    options: [
      { id: 'A', text: 'Cukup menyebut nama panggilan pasien sambil memastikan nomor tempat tidurnya.', score: 0 },
      { id: 'B', text: 'Meminta pasien menyebutkan minimal dua identitas: nama lengkap dan tanggal lahir.', score: 5 },
      { id: 'C', text: 'Menanyakan kepastian nama hanya kepada pengunjung yang berada di samping bed.', score: 0 },
      { id: 'D', text: 'Menggunakan nomor kamar dan jenis kelamin sebagai acuan utama pemberian obat.', score: 0 },
      { id: 'E', text: 'Memberikan obat dahulu lalu mencocokkan gelang identitas setelah tindakan selesai.', score: 0 }
    ],
    explanation: 'Trik Cepat: SKP 1 identifikasi aktif = minimal 2 identitas (nama lengkap + tanggal lahir/RM). Paham Kilat: Jangan pernah memakai nomor kamar atau nama panggilan saja karena mudah tertukar. Selalu minta pasien menyebut nama lengkap dan tanggal lahir sambil cocokkan gelang pasien. Pengecoh utama salah karena nomor bed bukan pengenal resmi.',
    tip: 'Pada identifikasi pasien: gunakan minimal dua penanda aktif dan jangan pernah memakai nomor kamar.'
  },
  {
    code: 'NAKES25-TEK-02',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    examYear: '2025',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    packageCode: 'PKG-03',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'PPPK Nakes · Pencegahan & Pengendalian Infeksi',
    regulationRef: 'KepmenPANRB No. 349 Tahun 2024 · Rekonstruksi Pola FR 2025',
    stem: 'Setelah melakukan tindakan penggantian balutan luka pasien yang kotor sehingga tangan tampak tercemar cairan tubuh, metode kebersihan tangan yang wajib dilakukan tenaga kesehatan adalah ...',
    options: [
      { id: 'A', text: 'Mencuci tangan dengan sabun antiseptik dan air mengalir selama 40–60 detik.', score: 5 },
      { id: 'B', text: 'Menggosok tangan memakai cairan alkohol kering selama lima detik saja.', score: 0 },
      { id: 'C', text: 'Mengelap permukaan tangan memakai tisu kering bersih lalu memakai sarung baru.', score: 0 },
      { id: 'D', text: 'Membilas tangan sebentar dengan air dingin tanpa sabun di wastafel ruang jaga.', score: 0 },
      { id: 'E', text: 'Menunda cuci tangan hingga seluruh kunjungan pasien pada sif pagi selesai.', score: 0 }
    ],
    explanation: 'Trik Cepat: Tangan tampak kotor/terkena cairan tubuh → wajib sabun + air mengalir 40–60 detik. Paham Kilat: Handrub alkohol tidak ampuh menghilangkan kotoran yang kelihatan menempel di kulit. Wajib pakai sabun dan air mengalir sampai bersih. Pengecoh utama salah karena alkohol hanya dipakai bila tangan tampak bersih.',
    tip: 'Aturan emas PPI: tampak kotor = handwash (40–60 detik); tampak bersih = handrub (20–30 detik).'
  },
  {
    code: 'NAKES26-TEK-01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    examYear: '2026',
    sourceType: 'OFFICIAL_BLUEPRINT_2026_2027',
    packageCode: 'PKG-03',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'PPPK Nakes · Integrasi Layanan Primer (ILP) & UU 17/2023',
    regulationRef: 'UU No. 17 Tahun 2023 · Pemutakhiran Klinis & Puskesmas 2026',
    stem: 'Puskesmas menerapkan Integrasi Layanan Primer (ILP) berbasis siklus hidup. Saat seorang ibu membawa bayi sekaligus nenek lansia untuk pemeriksaan berkala, pengorganisasian layanan yang paling sesuai klaster ILP adalah ...',
    options: [
      { id: 'A', text: 'Menolak pemeriksaan lansia karena jam pagi hanya dikhususkan bagi bayi baru lahir.', score: 0 },
      { id: 'B', text: 'Menggabungkan seluruh rekam medis keluarga ke satu lembar kertas tanpa arsip.', score: 0 },
      { id: 'C', text: 'Mengarahkan bayi ke Klaster 2 Ibu-Anak dan lansia ke Klaster 3.', score: 5 },
      { id: 'D', text: 'Meminta keduanya kembali pekan depan tanpa melakukan skrining tanda bahaya awal.', score: 0 },
      { id: 'E', text: 'Memprioritaskan pemeriksaan hanya bagi pasien yang membeli obat tambahan mandiri.', score: 0 }
    ],
    explanation: 'Trik Cepat: Siklus hidup ILP: Ibu & Anak = Klaster 2; Dewasa & Lansia = Klaster 3. Paham Kilat: Sistem puskesmas modern mengelompokkan pasien sesuai usia agar periksa lebih rapi dan menyeluruh. Bayi masuk jalur Ibu-Anak, nenek masuk jalur Dewasa-Lansia. Pengecoh utama salah karena menghambat akses layanan kesehatan dasar.',
    tip: 'Hafalkan klaster ILP inti: Klaster 1 Manajemen, Klaster 2 Ibu & Anak, Klaster 3 Dewasa & Lansia, Klaster 4 P2P.'
  },
  {
    code: 'NAKES26-WAW-01',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    examYear: '2026',
    sourceType: 'OFFICIAL_BLUEPRINT_2026_2027',
    packageCode: 'PKG-03',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'PPPK Nakes Wawancara · Integritas & Antrean RS',
    regulationRef: 'KepmenPANRB No. 349 Tahun 2024 · Pemutakhiran 2026',
    stem: 'Seorang kerabat dekat meminta Anda menyelipkan nomor antreannya di poli spesialis supaya tidak menunggu lama, sementara ada pasien lansia gawat sedang menunggu sesuai prosedur. Sikap Anda adalah ...',
    options: [
      { id: 'A', text: 'Menyelipkan kerabat paling depan karena memiliki hubungan keluarga dekat pribadi.', score: 1 },
      { id: 'B', text: 'Meminta kerabat masuk diam-diam lewat pintu samping ruang pemeriksaan dokter.', score: 2 },
      { id: 'C', text: 'Menolak permintaan kerabat dengan nada emosi di depan seluruh pasien ruang tunggu.', score: 3 },
      { id: 'D', text: 'Menolak sopan sesuai aturan antrean dan utamakan pasien berdasarkan urgensi medis.', score: 4 }
    ],
    explanation: 'Trik Cepat: Layanan kesehatan adil → tolak kolusi secara sopan + patuhi triase medis. Paham Kilat: Keluarga tetap harus mengantre seperti warga lain, apalagi ada lansia yang kondisinya lebih mendesak. Pengecoh utama skor 3 karena caranya marah-marah mengganggu kenyamanan ruang tunggu.',
    tip: 'Pada Wawancara PPPK (skala 1–4), tolak nepotisme secara santun, tegas, dan berdasar prioritas layanan.'
  }
];

export const PPPK_TEKNIS_FR_2024_2026_BANK: Question[] = [
  {
    code: 'TEK24-TEK-01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    examYear: '2024',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    packageCode: 'PKG-04',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'PPPK Teknis · Tata Naskah Dinas & SRIKANDI',
    regulationRef: 'Peraturan ANRI No. 5 Tahun 2021 · Rekonstruksi Pola FR 2024',
    stem: 'Dalam pengelolaan surat keluar melalui aplikasi SRIKANDI, naskah dinas elektronik yang telah diverifikasi substansi dan ejaannya wajib disahkan agar memiliki kekuatan hukum yang sah melalui ...',
    options: [
      { id: 'A', text: 'Tanda tangan elektronik tersertifikasi pejabat yang berwenang sesuai tata naskah.', score: 5 },
      { id: 'B', text: 'Foto hasil tanda tangan kertas yang ditempel manual pada dokumen pengolah kata.', score: 0 },
      { id: 'C', text: 'Pesan singkat persetujuan lisan dari staf pelaksana tanpa catatan verifikasi.', score: 0 },
      { id: 'D', text: 'Pengiriman berkas tanpa nomor surat agar lebih cepat sampai ke instansi tujuan.', score: 0 },
      { id: 'E', text: 'Pemindahan file ke akun penyimpanan pribadi tanpa log riwayat pengesahan.', score: 0 }
    ],
    explanation: 'Trik Cepat: Surat elektronik sah = Tanda Tangan Elektronik (TTE) tersertifikasi pejabat berwenang. Paham Kilat: Gambar tanda tangan hasil tempelan mudah dipalsukan. Surat resmi di aplikasi pemerintah harus ditandatangani secara digital resmi supaya aman dan sah secara hukum. Pengecoh utama salah karena tempelan gambar tidak punya verifikasi keaslian.',
    tip: 'SRIKANDI mewajibkan TTE tersertifikasi (BSrE) sebagai pengganti sah tanda tangan basah.'
  },
  {
    code: 'TEK25-TEK-02',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    examYear: '2025',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    packageCode: 'PKG-04',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'PPPK Teknis · Kearsipan & Jadwal Retensi Arsip',
    regulationRef: 'UU No. 43 Tahun 2009 · Rekonstruksi Pola FR 2025',
    stem: 'Operator arsip menemukan tumpukan berkas proyek lima tahun lalu yang masa simpannya sudah habis berdasarkan Jadwal Retensi Arsip (JRA) dan berketerangan musnah. Langkah prosedural yang tepat adalah ...',
    options: [
      { id: 'A', text: 'Membakar seluruh berkas sendiri pada akhir pekan supaya gudang kantor cepat lega.', score: 0 },
      { id: 'B', text: 'Menjual kertas berkas tersebut ke pengepul lokal untuk tambahan uang kas unit.', score: 0 },
      { id: 'C', text: 'Melakukan penilaian panitia, persetujuan pimpinan, dan membuat berita acara resmi.', score: 5 },
      { id: 'D', text: 'Membuang berkas langsung ke tempat sampah umum tanpa memilah isi data penting.', score: 0 },
      { id: 'E', text: 'Menyimpan semua arsip selamanya tanpa pernah melakukan penyusutan berkas resmi.', score: 0 }
    ],
    explanation: 'Trik Cepat: Pemusnahan arsip wajib lewat panitia penilai + persetujuan + berita acara. Paham Kilat: Arsip pemerintah tidak boleh langsung dibakar atau dijual karena bisa berisi data penting. Harus dicek panitia, disetujui pimpinan, dan dicatat dalam berita acara resmi. Pengecoh utama salah keras karena melanggar keamanan informasi negara.',
    tip: 'Ingat syarat penyusutan arsip musnah: cek JRA → panitia penilai → persetujuan pimpinan → berita acara.'
  },
  {
    code: 'TEK26-TEK-01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    examYear: '2026',
    sourceType: 'OFFICIAL_BLUEPRINT_2026_2027',
    packageCode: 'PKG-04',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'PPPK Teknis · SPBE & Pengaduan SP4N-LAPOR!',
    regulationRef: 'KepmenPANRB No. 347 Tahun 2024 · Pemutakhiran SPBE 2026',
    stem: 'Sebuah pengaduan warga mengenai lampu jalan rusak masuk lewat SP4N-LAPOR! ke unit administrasi umum yang ternyata bukan pemilik kewenangan perbaikan fisik. Tindakan layanan operasional yang tepat adalah ...',
    options: [
      { id: 'A', text: 'Menghapus tiket pengaduan tersebut agar statistik waktu tanggap unit tetap rapi.', score: 0 },
      { id: 'B', text: 'Membiarkan laporan menggantung sampai warga sendiri menghubungi dinas teknis lain.', score: 0 },
      { id: 'C', text: 'Mencetak laporan lalu menaruhnya di meja tanpa mengirim pemberitahuan ke pelapor.', score: 0 },
      { id: 'D', text: 'Membalas warga agar mencari nomor telepon instansi yang tepat melalui pencarian.', score: 0 },
      { id: 'E', text: 'Meneruskan tiket ke dinas berwenang lewat sistem dan mengabarkan status ke warga.', score: 5 }
    ],
    explanation: 'Trik Cepat: Prinsip no wrong door SP4N-LAPOR! → teruskan lewat sistem + kabari warga. Paham Kilat: Warga tidak perlu bingung harus melapor ke dinas mana. Petugas yang menerima wajib menyambungkan laporan ke dinas terkait dan memberi kabar perkembangannya. Pengecoh utama salah karena menghapus aduan merusak kepercayaan publik.',
    tip: 'SP4N-LAPOR! menerapkan koordinasi lintas instansi agar warga tidak dipingpong.'
  },
  {
    code: 'TEK26-SOS-01',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    examYear: '2026',
    sourceType: 'OFFICIAL_BLUEPRINT_2026_2027',
    packageCode: 'PKG-04',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'PPPK Teknis Sosiokultural · Perekat Bangsa',
    regulationRef: 'PermenPANRB No. 38 Tahun 2017 · Pemutakhiran 2026',
    stem: 'Dua tim operasional berselisih jadwal penggunaan ruang rapat terpadu karena masing-masing membawa kebiasaan koordinasi berbeda. Sebagai pengelola layanan gedung, pendekatan sosiokultural terbaik Anda adalah ...',
    options: [
      { id: 'A', text: 'Menutup ruang rapat sementara agar kedua tim merasa sama-sama dirugikan setara.', score: 1 },
      { id: 'B', text: 'Memberikan ruangan hanya kepada tim yang memiliki hubungan akrab dengan pengelola.', score: 2 },
      { id: 'C', text: 'Meminta kedua tim bertukar pendapat sendiri di koridor tanpa jadwal yang jelas.', score: 3 },
      { id: 'D', text: 'Memfasilitasi dialog terbuka dan menyepakati jadwal adil berbasis prioritas tugas.', score: 4 }
    ],
    explanation: 'Trik Cepat: Mediasi netral + jadwal transparan berbasis urgensi. Paham Kilat: Pengelola ruang tidak boleh pilih kasih. Ajak kedua tim bicara santai dan susun jadwal terbuka sesuai kebutuhan yang paling mendesak. Pengecoh utama skor 2 karena memihak berdasarkan kedekatan pribadi.',
    tip: 'Sosiokultural PPPK (skala 1–4) selalu mengapresiasi peran penengah yang netral, inklusif, dan solutif.'
  }
];

export const UKOM_NAKES_FR_2024_2026_BANK: Question[] = [
  {
    code: 'UKOM24-VIG-01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    examYear: '2024',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    packageCode: 'PKG-05',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'UKOM Nakes Vignette · Keperawatan Gawat Darurat',
    regulationRef: 'UU No. 17 Tahun 2023 · Rekonstruksi Pola FR UKOM 2024',
    stem: 'Seorang laki-laki 52 tahun tiba di IGD dengan sesak napas berat, terdengar bunyi napas mengorok (snoring), dan penurunan kesadaran pascakecelakaan lalu lintas. Tindakan prioritas pertama berdasarkan urutan ABCDE adalah ...',
    options: [
      { id: 'A', text: 'Membuka jalan napas memakai teknik jaw thrust sambil menjaga stabilisasi servikal.', score: 5 },
      { id: 'B', text: 'Memasang infus cairan kristaloid dua jalur besar pada kedua lengan pasien segera.', score: 0 },
      { id: 'C', text: 'Melakukan pemeriksaan foto rontgen dada portabel untuk melihat dugaan fraktur iga.', score: 0 },
      { id: 'D', text: 'Mencatat riwayat alergi obat lengkap melalui wawancara mendalam dengan keluarga.', score: 0 },
      { id: 'E', text: 'Memberikan selimut penghangat guna mencegah penurunan suhu tubuh ruang tindakan.', score: 0 }
    ],
    explanation: 'Trik Cepat: Snoring + trauma = sumbatan Airway (A) → jaw thrust + lindungi leher. Paham Kilat: Pada urutan pertolongan darurat, hal paling penting nomor satu adalah memastikan udara bisa masuk ke paru-paru dulu sebelum infus atau foto rontgen. Karena ada trauma kecelakaan, pakai cara jaw thrust supaya tulang leher tetap aman. Pengecoh utama salah karena mendahulukan sirkulasi (C) saat jalan napas (A) masih tersumbat.',
    tip: 'Pada soal vignette UKOM, baca kalimat tanya paling bawah dulu, lalu cek urutan prioritas A → B → C.'
  },
  {
    code: 'UKOM25-VIG-02',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    examYear: '2025',
    sourceType: 'FR_PATTERN_RECONSTRUCTION',
    packageCode: 'PKG-05',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'UKOM Nakes Vignette · Kebidanan Kegawatdaruratan',
    regulationRef: 'UU No. 17 Tahun 2023 · Rekonstruksi Pola FR UKOM 2025',
    stem: 'Ibu hamil usia kehamilan 34 minggu datang dengan keluhan nyeri kepala hebat, penglihatan kabur, tekanan darah 170/110 mmHg, dan proteinuria +3. Risiko komplikasi utama yang wajib segera diantisipasi bidan adalah ...',
    options: [
      { id: 'A', text: 'Anemia defisiensi besi ringan pada akhir trimester ketiga kehamilan normal di lingkungan kerja tersebut', score: 0 },
      { id: 'B', text: 'Infeksi saluran kemih bawah akibat kurangnya asupan air putih harian ibu.', score: 0 },
      { id: 'C', text: 'Eklamsia (kejang) akibat preeklamsia berat sehingga perlu rujukan kolaboratif sesuai prosedur yang berlaku', score: 5 },
      { id: 'D', text: 'Gastritis akut karena perubahan pola makan selama masa kehamilan trimester dua.', score: 0 },
      { id: 'E', text: 'Hipotensi ortostatik fisiologis ketika ibu berdiri terlalu cepat dari tempat tidur.', score: 0 }
    ],
    explanation: 'Trik Cepat: TD ≥ 160/110 + proteinuria + nyeri kepala/kabur = preeklamsia berat → waspada eklamsia. Paham Kilat: Tekanan darah sangat tinggi disertai pusing berat dan mata kabur adalah tanda bahaya besar pada ibu hamil yang bisa memicu kejang (eklamsia). Bidan wajib segera stabilisasi dan merujuk. Pengecoh utama salah karena tekanan darah tinggi bukan gejala anemia ringan.',
    tip: 'Kenali trias bahaya preeklamsia berat: hipertensi berat, proteinuria positif, dan gejala neurologis.'
  },
  {
    code: 'UKOM26-VIG-01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    examYear: '2026',
    sourceType: 'OFFICIAL_BLUEPRINT_2026_2027',
    packageCode: 'PKG-05',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'UKOM Nakes Vignette · Keamanan Obat LASA/High-Alert',
    regulationRef: 'UU No. 17 Tahun 2023 · Kasus Vignette Klinis 2026',
    stem: 'Apoteker di instalasi farmasi rumah sakit menerima resep insulin kerja cepat untuk pasien diabetes rawat inap. Karena insulin termasuk obat kewaspadaan tinggi (High-Alert), langkah pencegahan kesalahan paling tepat sebelum penyerahan adalah ...',
    options: [
      { id: 'A', text: 'Menyimpan obat di rak terbuka tanpa label agar mudah diambil perawat saat sibuk.', score: 0 },
      { id: 'B', text: 'Melakukan verifikasi ganda independen serta memberi stiker merah High-Alert jelas.', score: 5 },
      { id: 'C', text: 'Menyerahkan obat langsung ke keluarga pasien tanpa verifikasi dosis dan jadwal.', score: 0 },
      { id: 'D', text: 'Mencampur seluruh jenis insulin dalam satu kotak polos supaya menghemat tempat rak.', score: 0 },
      { id: 'E', text: 'Mengubah satuan dosis pada resep dari unit menjadi mililiter tanpa konfirmasi.', score: 0 }
    ],
    explanation: 'Trik Cepat: Obat High-Alert (insulin, KCl, heparin) → double check independen + label merah. Paham Kilat: Obat yang salah sedikit saja bisa berbahaya seperti insulin wajib dicek ulang oleh dua petugas berbeda dan diberi tanda merah khusus. Pengecoh utama salah karena mencampur obat tanpa sekat memicu salah ambil.',
    tip: 'Aturan keselamatan obat High-Alert: pisahkan penyimpanan, beri penandaan khusus, dan lakukan double check.'
  },
  {
    code: 'UKOM26-VIG-02',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    examYear: '2026',
    sourceType: 'OFFICIAL_BLUEPRINT_2026_2027',
    packageCode: 'PKG-05',
    questionPool: 'tryout',
    difficulty: 'HOTS',
    topic: 'UKOM Nakes Vignette · Triase Bencana & Etika',
    regulationRef: 'UU No. 17 Tahun 2023 · Kasus Vignette Klinis 2026',
    stem: 'Pada insiden kecelakaan massal di jalan raya, seorang korban tampak sadar penuh, dapat berjalan mandiri ke area aman, dan hanya mengalami luka lecet ringan di lengan. Label kategori triase START yang tepat adalah ...',
    options: [
      { id: 'A', text: 'Merah (prioritas pertama penanganan darurat segera mengancam nyawa).', score: 0 },
      { id: 'B', text: 'Kuning (prioritas kedua cedera serius tetapi masih stabil sementara).', score: 0 },
      { id: 'C', text: 'Hitam (korban meninggal dunia atau tanpa harapan hidup di lokasi).', score: 0 },
      { id: 'D', text: 'Hijau (prioritas ketiga luka ringan karena korban mampu berjalan).', score: 5 },
      { id: 'E', text: 'Biru (prioritas observasi laboratorium lanjutan di ruangan ICU).', score: 0 }
    ],
    explanation: 'Trik Cepat: Korban bisa berjalan sendiri (walking wounded) → selalu label Hijau. Paham Kilat: Saat kejadian ramai korban, yang masih kuat jalan sendiri diberi pita hijau supaya petugas fokus menyelamatkan korban kritis (merah) lebih dulu. Pengecoh utama salah karena merah khusus pasien kritis yang nyawanya terancam.',
    tip: 'Langkah nol triase START: panggil semua yang bisa berjalan → arahkan ke zona Hijau.'
  }
];
