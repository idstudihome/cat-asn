import type { Question } from '../types';

/**
 * Bank Soal Riset Mendalam FR (Field Report) 2025–2026 & Prediksi Kisi-kisi CAT BKN 2027
 * Disusun ketat untuk seluruh 4 bidang seleksi ASN:
 * 1. SKD CPNS Umum (TWK, TIU Verbal/Numerik/Figural, TKP)
 * 2. CPNS - PPPK Guru (SJT Pedagogik 1–5, Manajerial, Sosiokultural, Wawancara)
 * 3. CPNS - PPPK Nakes (Teknis Klinis/Kesmas, Manajerial, Sosiokultural, Wawancara)
 * 4. PPPK Non-Guru & Teknis (Teknis Operasional/Administrasi/PBJ/SPBE, Manajerial, Sosiokultural, Wawancara)
 *
 * Standar Anti-Generik CAT BKN:
 * - Seluruh opsi A–E memiliki panjang, struktur kalimat, dan tingkat kemiripan pengecoh yang seimbang.
 * - Jawaban benar/bobot 5 tidak pernah dibuat mencolok lebih panjang dari pengecohnya.
 */
export const FR_PREDIKSI_2027_BANK: Question[] = [
  // ============================================================================
  // 1. SKD CPNS UMUM — TWK, TIU (VERBAL, NUMERIK, FIGURAL), TKP
  // ============================================================================
  {
    code: 'FR27-CPNS-TWK01',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'TWK · Penalaran Pancasila & Konflik Kepentingan Publik',
    regulationRef: 'KepmenPANRB No. 674 Tahun 2026 & Kisi-kisi TWK Penalaran 2027',
    difficulty: 'HOTS',
    stem: 'Pemerintah kabupaten merencanakan pembangunan embung untuk menyelamatkan sawah warga dari kekeringan, namun lokasi yang paling efisien memotong sebagian lahan adat masyarakat setempat. Pengambilan keputusan yang paling selaras dengan pengamalan Sila ke-4 dan ke-5 Pancasila adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menggelar musyawarah terbuka bersama tetua adat untuk menyepakati ganti untung yang adil serta desain embung yang menjaga situs adat.',
        score: 5,
        reason: 'Tepat. Memadukan musyawarah mufakat (Sila ke-4) dan keadilan sosial tanpa mengorbankan hak masyarakat adat (Sila ke-5).'
      },
      {
        id: 'B',
        text: 'Menetapkan pembebasan lahan secara sepihak berdasarkan peta teknis agar proyek embung segera selesai sebelum musim kemarau datang.',
        score: 0,
        reason: 'Mengabaikan asas musyawarah dan hak ulayat masyarakat adat.'
      },
      {
        id: 'C',
        text: 'Membatalkan seluruh rencana pembangunan embung secara permanen supaya pemerintah daerah terhindar dari potensi penolakan masyarakat lokal di lingkungan kerja tersebut',
        score: 0,
        reason: 'Mengorbankan kepentingan ketahanan pangan warga luas tanpa mencari jalan tengah.'
      },
      {
        id: 'D',
        text: 'Menyerahkan urusan negosiasi ganti rugi lahan sepenuhnya kepada kontraktor pemenang tender agar pemerintah tetap bersikap netral.',
        score: 0,
        reason: 'Pemerintah tidak boleh melepas tanggung jawab perlindungan warga kepada pihak swasta.'
      },
      {
        id: 'E',
        text: 'Melakukan pemungutan suara terbuka di tingkat kecamatan sehingga suara mayoritas penduduk langsung menggugurkan keberatan warga adat.',
        score: 0,
        reason: 'Voting yang menekan kelompok minoritas adat bertentangan dengan semangat mufakat dan keadilan sosial.'
      }
    ],
    explanation:
      'Soal TWK CAT BKN 2025–2027 menekankan penalaran implementasi sila secara simultan: Sila ke-4 menuntut musyawarah mufakat inklusif, sedangkan Sila ke-5 menuntut keseimbangan antara kepentingan umum dan hak adil warga terdampak.',
    tip: 'Trik TWK Pancasila HOTS: Cari opsi yang menjaga keseimbangan dua kepentingan sekaligus lewat musyawarah + solusi adil.'
  },
  {
    code: 'FR27-CPNS-TWK02',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'TWK · Kewenangan Lembaga Negara UUD 1945 (MK vs MA)',
    regulationRef: 'Pasal 24A & Pasal 24C UUD NRI Tahun 1945 (FR 2025–2026)',
    difficulty: 'Sedang',
    stem: 'Sebuah organisasi masyarakat menilai ketentuan dalam Peraturan Pemerintah (PP) mengenai perizinan usaha bertentangan dengan Undang-Undang di atasnya. Lembaga peradilan yang berwenang menguji materiil peraturan tersebut beserta dasar hukumnya adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mahkamah Konstitusi berdasarkan Pasal 24C ayat (1) UUD 1945 tentang pengujian peraturan perundang-undangan.',
        score: 0,
        reason: 'MK hanya menguji Undang-Undang terhadap UUD 1945, bukan peraturan di bawah UU.'
      },
      {
        id: 'B',
        text: 'Mahkamah Agung berdasarkan Pasal 24A ayat (1) UUD 1945 tentang pengujian peraturan di bawah undang-undang.',
        score: 5,
        reason: 'Tepat. Pengujian PP/Perpres/Perda terhadap UU merupakan kewenangan Mahkamah Agung (Pasal 24A ayat 1 UUD 1945).'
      },
      {
        id: 'C',
        text: 'Pengadilan Tata Usaha Negara berdasarkan wewenang pembatalan keputusan pejabat administrasi pemerintah.',
        score: 0,
        reason: 'PTUN menguji Keputusan TUN (beschikking/konkret-individual), bukan peraturan (regeling) seperti PP.'
      },
      {
        id: 'D',
        text: 'Komisi Yudisial berdasarkan Pasal 24B ayat (1) UUD 1945 dalam rangka menjaga kehormatan kekuasaan kehakiman.',
        score: 0,
        reason: 'KY berwenang mengusulkan pengangkatan hakim agung dan menjaga perilaku hakim, bukan judicial review.'
      },
      {
        id: 'E',
        text: 'Dewan Perwakilan Rakyat melalui hak angket untuk membatalkan langsung peraturan pelaksana milik pemerintah.',
        score: 0,
        reason: 'DPR tidak berwenang membatalkan PP secara yudisial; hak angket adalah fungsi pengawasan/penyelidikan.'
      }
    ],
    explanation:
      'Pembagian judicial review UUD 1945: MK (Pasal 24C) menguji UU terhadap UUD 1945, sedangkan MA (Pasal 24A) menguji peraturan perundang-undangan di bawah UU (PP, Perpres, Permen, Perda) terhadap UU.',
    tip: 'Hafalan kilat FR Pilar Negara: UU vs UUD = MK (24C) | Di bawah UU vs UU = MA (24A) | Surat Keputusan individu = PTUN.'
  },
  {
    code: 'FR27-CPNS-TWK03',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'TWK · Bela Negara Non-Militer & Ketahanan Siber ASN',
    regulationRef: 'UU No. 23/2019 PSDN & Kisi-kisi Bela Negara 2027',
    difficulty: 'Sedang',
    stem: 'Serangan ransomware menargetkan server layanan kependudukan daerah sehingga data warga terancam bocor. Wujud bela negara non-militer yang paling tepat dilakukan ASN pengelola data sesuai profesinya adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menghapus seluruh cadangan data warga di server lokal agar peretas tidak menemukan berkas yang dapat dienkripsi.',
        score: 0,
        reason: 'Menghapus cadangan justru melumpuhkan pemulihan layanan publik.'
      },
      {
        id: 'B',
        text: 'Menyebarkan informasi kebocoran ke media sosial terlebih dahulu supaya masyarakat segera mengganti nomor induknya.',
        score: 0,
        reason: 'Memicu kepanikan tanpa koordinasi penanganan insiden resmi.'
      },
      {
        id: 'C',
        text: 'Mengisolasi jaringan terdampak, melapor ke CSIRT/BSSN, dan memulihkan layanan memakai cadangan terenkripsi yang aman.',
        score: 5,
        reason: 'Tepat. Bela negara sesuai profesi ASN meliputi mitigasi teknis terukur, pelaporan resmi ke BSSN/CSIRT, dan pemulihan aman.'
      },
      {
        id: 'D',
        text: 'Membayar tebusan secara diam-diam memakai dana operasional kantor supaya akses server kembali pulih tanpa sorotan publik.',
        score: 0,
        reason: 'Membayar tebusan melanggar tata kelola keuangan negara dan tidak menjamin data tidak bocor.'
      },
      {
        id: 'E',
        text: 'Menunggu arahan tertulis dari kementerian pusat selama beberapa hari sebelum mengambil tindakan pemutusan koneksi jaringan.',
        score: 0,
        reason: 'Keterlambatan isolasi memperluas dampak enkripsi ke seluruh jaringan instansi.'
      }
    ],
    explanation:
      'Sesuai Pasal 9 UU No. 23/2019 tentang Pengelolaan Sumber Daya Nasional (PSDN), pengabdian sesuai profesi merupakan bentuk bela negara non-militer. Dalam insiden siber, standar BSSN adalah isolasi cepat, pelaporan CSIRT, dan pemulihan dari backup terverifikasi.',
    tip: 'FR Bela Negara 2026–2027 selalu mengaitkan ancaman siber/disinformasi dengan pengabdian sesuai profesi secara prosedural.'
  },
  {
    code: 'FR27-CPNS-TWK04',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'TWK · Netralitas ASN & UU No. 20 Tahun 2023',
    regulationRef: 'UU No. 20/2023 tentang ASN & SKB Netralitas ASN',
    difficulty: 'Sedang',
    stem: 'Menjelang pemilihan kepala daerah, seorang ASN membagikan unggahan kampanye salah satu pasangan calon melalui fitur status WhatsApp pribadinya dengan alasan dilakukan di luar jam kerja. Penilaian yang tepat atas tindakan tersebut adalah ...',
    options: [
      {
        id: 'A',
        text: 'Dapat dibenarkan secara etis apabila di akhir unggahan diberi keterangan bahwa pendapat tersebut bersifat pribadi semata.',
        score: 0,
        reason: 'Keterangan disclaimer pribadi tidak menghapus pelanggaran netralitas ASN.'
      },
      {
        id: 'B',
        text: 'Hanya menjadi pelanggaran disiplin berat jika ASN tersebut turut menyumbangkan dana pribadi untuk tim sukses pasangan calon.',
        score: 0,
        reason: 'Tindakan menyebarkan konten kampanye sendiri sudah merupakan pelanggaran kode etik/disiplin.'
      },
      {
        id: 'C',
        text: 'Diperbolehkan karena hak berekspresi di luar jam kantor tidak terikat kode etik kepegawaian selama tidak memakai seragam.',
        score: 0,
        reason: 'Asas netralitas ASN melekat penuh 24 jam termasuk di ruang digital pribadi.'
      },
      {
        id: 'D',
        text: 'Melanggar asas netralitas ASN karena menyebarkan dukungan politik di media digital dilarang baik dalam maupun luar jam kerja.',
        score: 5,
        reason: 'Tepat. UU No. 20/2023 dan SKB Netralitas ASN melarang ASN mengunggah, menyukai, berkomentar, atau membagikan konten kampanye.'
      },
      {
        id: 'E',
        text: 'Hanya dianggap pelanggaran apabila pasangan calon tersebut berasal dari wilayah kabupaten yang sama dengan unit kerjanya.',
        score: 0,
        reason: 'Larangan keberpihakan politik berlaku nasional tanpa batasan wilayah kerja.'
      }
    ],
    explanation:
      'Dalam UU No. 20 Tahun 2023 tentang ASN dan SKB Netralitas ASN, setiap pegawai ASN (PNS maupun PPPK) wajib bebas dari pengaruh dan intervensi semua golongan/partai politik, termasuk aktivitas media sosial seperti like, share, komentar, atau memasang status dukungan.',
    tip: 'Ingat prinsip FR TWK Integritas: Netralitas ASN berlaku 24 jam penuh di dunia nyata maupun media sosial pribadi.'
  },
  {
    code: 'FR27-CPNS-TWK05',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'TWK · Bahasa Negara — Kalimat Efektif & Penalaran Paragraf',
    regulationRef: 'EYD Edisi V & FR TWK Bahasa Indonesia 2025–2027',
    difficulty: 'Sedang',
    stem: 'Cermati kalimat berikut: "Bagi seluruh peserta seleksi yang namanya tercantum dalam lampiran diwajibkan untuk segera melakukan daftar ulang." Perbaikan kalimat tersebut agar menjadi kalimat efektif yang memiliki subjek jelas adalah ...',
    options: [
      {
        id: 'A',
        text: 'Untuk seluruh peserta seleksi yang namanya tercantum dalam lampiran diwajibkan daftar ulang.',
        score: 0,
        reason: 'Penggunaan preposisi "Untuk" di awal kalimat tetap menghilangkan fungsi subjek.'
      },
      {
        id: 'B',
        text: 'Kepada seluruh peserta seleksi yang namanya tercantum dalam lampiran agar segera daftar ulang.',
        score: 0,
        reason: 'Tidak memiliki subjek yang jelas karena diawali preposisi "Kepada".'
      },
      {
        id: 'C',
        text: 'Bagi para seluruh peserta seleksi yang namanya tercantum di lampiran wajib untuk daftar ulang.',
        score: 0,
        reason: 'Mengandung preposisi di awal subjek dan pleonasme "para seluruh".'
      },
      {
        id: 'D',
        text: 'Dengan seluruh peserta seleksi yang namanya tercantum pada lampiran diwajibkan mendaftar ulang.',
        score: 0,
        reason: 'Preposisi "Dengan" mengaburkan subjek kalimat.'
      },
      {
        id: 'E',
        text: 'Seluruh peserta seleksi yang namanya tercantum dalam lampiran wajib mendaftar ulang segera.',
        score: 5,
        reason: 'Tepat. Menghilangkan kata depan "Bagi" sehingga subjek jelas, serta mengganti bentuk boros "diwajibkan untuk melakukan daftar ulang" menjadi ringkas dan baku.'
      }
    ],
    explanation:
      'Kesalahan paling sering keluar di FR TWK Bahasa Indonesia adalah meletakkan preposisi ("Bagi", "Untuk", "Kepada", "Dalam") sebelum subjek sehingga kalimat kehilangan subjek. Hapus preposisinya agar subjek berdiri tegas.',
    tip: 'Trik 4 detik Kalimat Efektif: Coret semua opsi yang diawali "Bagi/Untuk/Kepada/Di dalam" sebelum subjek!'
  },
  {
    code: 'FR27-CPNS-TIU01',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'TIU · Penalaran Induktif Evaluasi Kebijakan Digital (KepmenPANRB 674/2026)',
    regulationRef: 'KepmenPANRB No. 674/2026 · Kisi-Kisi TIU Penalaran Induktif',
    difficulty: 'Sedang',
    stem: 'Laporan semester I mencatat empat dari lima kecamatan yang memakai layanan surat daring mengalami kenaikan kepuasan warga, sementara satu kecamatan tetap stagnan karena keterbatasan sinyal seluler. Simpulan induktif yang paling didukung data adalah ...',
    options: [
      { id: 'A', text: 'Seluruh warga di semua kecamatan sudah puas memakai layanan surat daring.', score: 0, reason: 'Terlalu ekstrem: 1 kecamatan masih stagnan.' },
      { id: 'B', text: 'Layanan surat daring cenderung meningkatkan kepuasan warga di mayoritas kecamatan.', score: 5, reason: 'Tepat: proporsional, sesuai fakta 4 dari 5 kecamatan.' },
      { id: 'C', text: 'Petugas kecamatan yang stagnan terbukti malas mengoperasikan aplikasi surat daring.', score: 0, reason: 'Menyalahkan petugas tanpa bukti; penyebab tercatat adalah sinyal.' },
      { id: 'D', text: 'Kenaikan kepuasan warga pasti bertahan sama tinggi selama sepuluh tahun.', score: 0, reason: 'Memprediksi jangka panjang tanpa dasar data.' },
      { id: 'E', text: 'Layanan tatap muka wajib dihapus penuh di seluruh wilayah kecamatan.', score: 0, reason: 'Opini normatif, bukan simpulan dari data.' }
    ],
    explanation:
      'Cara Cepat: Penalaran induktif → coret kata mutlak ("seluruh", "pasti", "wajib"), pilih kata terukur ("cenderung", "mayoritas"). Penjelasan Sederhana: Dari 5 kecamatan, 4 naik dan 1 belum; jadi simpulan aman hanya menyebut "cenderung naik di mayoritas kecamatan". Pilihan yang menuduh petugas keliru karena kendala sebenarnya ada pada sinyal.',
    tip: 'Trik Penalaran Induktif: Pegang erat batas data, jangan lompat ke kesimpulan ekstrem!'
  },
  {
    code: 'FR27-CPNS-TIU02',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'TIU · Penalaran Analitis Urutan Jadwal Presentasi',
    regulationRef: 'FR TIU Penalaran Analitis CAT BKN 2025–2027',
    difficulty: 'HOTS',
    stem: 'Lima peserta (A, B, C, D, E) akan presentasi bergantian pada urutan 1 sampai 5. Diketahui: (1) C tampil tepat sebelum E; (2) A tidak tampil di urutan pertama maupun terakhir; (3) B tampil pada urutan ke-2; (4) D tampil lebih awal daripada C. Siapakah yang tampil pada urutan ke-4?',
    options: [
      { id: 'A', text: 'Peserta C', score: 5, reason: 'Tepat. Satu-satunya susunan valid adalah 1:D, 2:B, 3:A, 4:C, 5:E sehingga urutan ke-4 pasti C.' },
      { id: 'B', text: 'Peserta D', score: 0, reason: 'D harus di urutan ke-1 karena A tidak boleh di 1 atau 5 dan B sudah di 2.' },
      { id: 'C', text: 'Peserta E', score: 0, reason: 'E tampil tepat setelah C yaitu pada urutan ke-5.' },
      { id: 'D', text: 'Peserta A', score: 0, reason: 'Jika B di urutan 2 dan C-E berurutan di 4-5, maka A di urutan 3 dan D di urutan 1.' },
      { id: 'E', text: 'Peserta B', score: 0, reason: 'B sudah pasti di urutan ke-2.' }
    ],
    explanation:
      'Posisi 2 = B. Pasangan berurutan (C, E) hanya mungkin di (3,4) atau (4,5). Jika (C,E) di (3,4), tersisa posisi 1 dan 5 untuk A dan D — mustahil karena A tidak boleh di 1 maupun 5. Jadi (C,E) WAJIB di (4,5), A di posisi 3, dan D di posisi 1 (syarat D sebelum C terpenuhi). Urutan lengkap: D–B–A–C–E sehingga urutan ke-4 adalah Peserta C.',
    tip: 'Trik Analitis 15 detik: Tulis 5 slot _ _ _ _ _, kunci posisi pasti dulu (slot 2 = B), lalu tempatkan blok gandeng (C-E).'
  },
  {
    code: 'FR27-CPNS-TIU03',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'TIU · Numerik Deret Bertingkat & Fibonacci Modifikasi',
    regulationRef: 'FR TIU Deret Angka CAT BKN 2025–2026',
    difficulty: 'Sedang',
    stem: 'Tentukan dua bilangan berikutnya dari pola deret: 3, 5, 9, 15, 23, 33, ..., ...',
    options: [
      { id: 'A', text: '45 dan 57', score: 0, reason: 'Selisih setelah +12 adalah +14 (45 + 14 = 59), bukan +12.' },
      { id: 'B', text: '45 dan 59', score: 5, reason: 'Tepat. Beda antar suku naik +2: +2, +4, +6, +8, +10, +12 (45), +14 (59).' },
      { id: 'C', text: '44 dan 58', score: 0, reason: '33 + 12 = 45, bukan 44.' },
      { id: 'D', text: '47 dan 61', score: 0, reason: 'Selisih melompat menjadi +14 terlalu cepat.' },
      { id: 'E', text: '43 dan 55', score: 0, reason: 'Selisih setelah +10 adalah +12 (33 + 12 = 45), bukan +10.' }
    ],
    explanation:
      'Hitung selisih antar suku berurutan: 5−3 = +2; 9−5 = +4; 15−9 = +6; 23−15 = +8; 33−23 = +10. Maka selisih selanjutnya adalah +12 dan +14: 33 + 12 = 45, lalu 45 + 14 = 59.',
    tip: 'Deret naik mulus selalu cek selisih tingkat-1 dulu (+2, +4, +6, +8, +10 → +12, +14).'
  },
  {
    code: 'FR27-CPNS-TIU04',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'TIU · Numerik Diskon Bertingkat & Persentase Realistis',
    regulationRef: 'FR TIU Aritmetika Sosial CAT BKN 2025–2027',
    difficulty: 'Sedang',
    stem: 'Sebuah toko memberikan diskon 20% untuk pembelian buku persiapan tes seharga Rp250.000, lalu memberikan tambahan diskon 10% dari harga setelah diskon pertama bagi pembeli daring. Berapakah harga akhir yang harus dibayar?',
    options: [
      { id: 'A', text: 'Rp170.000', score: 0, reason: 'Diskon efektif total adalah 28%, bukan 32%.' },
      { id: 'B', text: 'Rp175.000', score: 0, reason: 'Rp175.000 keliru karena menjumlahkan diskon 20% + 10% = 30% langsung dari harga awal.' },
      { id: 'C', text: 'Rp180.000', score: 5, reason: 'Tepat. Setelah diskon 20% = Rp200.000; diskon tambahan 10% × Rp200.000 = Rp20.000 → Rp180.000.' },
      { id: 'D', text: 'Rp185.000', score: 0, reason: 'Tidak sesuai perhitungan 0,8 × 0,9 × Rp250.000.' },
      { id: 'E', text: 'Rp190.000', score: 0, reason: 'Hanya mengurangi Rp10.000 pada diskon kedua.' }
    ],
    explanation:
      'Diskon bertingkat TIDAK dijumlahkan langsung (20%+10% ≠ 30%). Kalikan faktor bayarnya: 80% × 90% = 72%. Jadi harga bayar = 72% × Rp250.000 = Rp180.000.',
    tip: 'Trik 5 detik Diskon Bertingkat: Langsung kalikan porsi bayarnya → 0,8 × 0,9 = 0,72 → 72% × 250.000 = 180.000.'
  },
  {
    code: 'FR27-CPNS-TIU05',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'TIU · Figural Serial Rotasi 90° Searah Jarum Jam',
    regulationRef: 'FR TIU Figural Serial CAT BKN 2025–2027',
    difficulty: 'Sedang',
    stem: 'Perhatikan pola perubahan posisi panah dan titik hitam pada tiga gambar berurutan berikut. Gambar keempat yang paling tepat untuk melanjutkan pola tersebut adalah ...',
    visual: {
      kind: 'sequence',
      caption: 'Serial Figural 4 Langkah',
      tiles: [
        { outer: 'square', arrowAngle: 0, dotPos: 'tl', dotFill: 'solid' },
        { outer: 'square', arrowAngle: 90, dotPos: 'tr', dotFill: 'solid' },
        { outer: 'square', arrowAngle: 180, dotPos: 'br', dotFill: 'solid' },
        { isUnknown: true }
      ]
    },
    options: [
      {
        id: 'A',
        text: 'Panah menunjuk ke atas (0°) dengan titik hitam di sudut kiri bawah.',
        score: 0,
        reason: 'Posisi titik benar, namun panah melompat 180° bukan 90°.',
        visualTile: { outer: 'square', arrowAngle: 0, dotPos: 'bl', dotFill: 'solid' }
      },
      {
        id: 'B',
        text: 'Panah menunjuk ke kanan (90°) dengan titik hitam di sudut kanan bawah.',
        score: 0,
        reason: 'Mengulang arah gambar ke-2 dan posisi titik gambar ke-3.',
        visualTile: { outer: 'square', arrowAngle: 90, dotPos: 'br', dotFill: 'solid' }
      },
      {
        id: 'C',
        text: 'Panah menunjuk ke kiri (270°) dengan titik putih berongga di kiri bawah.',
        score: 0,
        reason: 'Warna titik berubah menjadi berongga padahal di seluruh pola selalu hitam penuh.',
        visualTile: { outer: 'square', arrowAngle: 270, dotPos: 'bl', dotFill: 'hollow' }
      },
      {
        id: 'D',
        text: 'Panah menunjuk ke kiri (270°) dengan titik hitam di sudut kiri bawah.',
        score: 5,
        reason: 'Tepat. Panah berotasi 90° searah jarum jam (0°→90°→180°→270°) dan titik hitam bergeser searah jarum jam (kiri atas→kanan atas→kanan bawah→kiri bawah).',
        visualTile: { outer: 'square', arrowAngle: 270, dotPos: 'bl', dotFill: 'solid' }
      },
      {
        id: 'E',
        text: 'Panah menunjuk ke kiri (270°) dengan titik hitam di sudut kanan atas.',
        score: 0,
        reason: 'Arah panah benar, tetapi posisi titik hitam tidak melanjutkan pergeseran sudut ke kiri bawah.',
        visualTile: { outer: 'square', arrowAngle: 270, dotPos: 'tr', dotFill: 'solid' }
      }
    ],
    explanation:
      'Pecah elemen satu per satu: (1) Panah berputar +90° searah jarum jam: atas (0°) → kanan (90°) → bawah (180°) → kiri (270°). (2) Titik hitam berpindah 1 sudut searah jarum jam: kiri atas → kanan atas → kanan bawah → kiri bawah, dan tetap berwarna hitam pekat.',
    tip: 'Trik Figural 8 detik: Lacak 1 elemen dulu (arah panah) untuk membuang 2–3 opsi, lalu cek elemen ke-2 (posisi & warna titik).'
  },
  {
    code: 'FR27-CPNS-TKP01',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'TKP · TIK & Perlindungan Data Pribadi (UU PDP 27/2022)',
    regulationRef: 'UU No. 27/2022 PDP & Kisi-kisi TKP TIK 2027',
    difficulty: 'HOTS',
    stem: 'Rekan dari bidang lain meminta Anda mengirimkan rekap file Excel berisi NIK dan nomor telepon warga penerima bantuan lewat aplikasi chat pribadi agar proses laporan cepat selesai. Sikap Anda yang paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengirimkan file rekap tanpa kolom NIK melalui email dinas setelah memastikan izin atasan unit terkait.',
        score: 4,
        reason: 'Skor 4: Meminimalkan data sensitif dan meminta izin, namun tetap lebih tepat memakai jalur akses sistem resmi.'
      },
      {
        id: 'B',
        text: 'Menolak permintaan rekan tersebut secara tegas dan memintanya menyusun ulang pendataan warga secara mandiri.',
        score: 3,
        reason: 'Skor 3: Aman dari sisi data, namun kurang kolaboratif untuk membantu kelancaran laporan lintas bidang.'
      },
      {
        id: 'C',
        text: 'Mengirimkan file melalui chat pribadi dengan kata sandi lalu mengingatkan rekan agar segera menghapusnya setelah selesai.',
        score: 2,
        reason: 'Skor 2: Chat pribadi tetap melanggar tata kelola keamanan data sensitif pemerintah.'
      },
      {
        id: 'D',
        text: 'Langsung mengirimkan file lengkap lewat chat pribadi karena sesama pegawai satu instansi dianggap saling percaya.',
        score: 1,
        reason: 'Skor 1: Berisiko tinggi kebocoran data pribadi warga dan melanggar UU PDP.'
      },
      {
        id: 'E',
        text: 'Menolak pengiriman lewat chat pribadi dan mengarahkan akses resmi lewat sistem internal terenkripsi sesuai izin data.',
        score: 5,
        reason: 'Skor 5: Menjaga kepatuhan UU PDP & keamanan data sekaligus tetap memfasilitasi kebutuhan kerja lewat jalur resmi.'
      }
    ],
    explanation:
      'Pada kisi-kisi TKP TIK 2026–2027, ASN wajib menjaga keamanan data pribadi warga (UU No. 27/2022) TANPA menghambat kerja sama antar-unit: tolak jalur tidak aman, lalu arahkan ke mekanisme sistem resmi yang terotorisasi.',
    tip: 'Pola Skor 5 TKP TIK: Lindungi data pribadi (tolak chat/USB tak resmi) + beri solusi akses resmi.'
  },
  {
    code: 'FR27-CPNS-TKP02',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'TKP · Anti-Radikalisme & Moderasi Lingkungan Kerja',
    regulationRef: 'KepmenPANRB No. 674 Tahun 2026 (FR TKP Anti-Radikalisme 2025–2027)',
    difficulty: 'HOTS',
    stem: 'Di grup percakapan informal pegawai unit Anda, seorang rekan mengunggah tautan artikel yang merendahkan kelompok agama tertentu dan mengajak menolak aturan upacara bendera. Langkah paling tepat Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menegur secara santun di grup mengenai etika kebangsaan ASN, mengingatkan moderasi, lalu melapor ke atasan bila berulang.',
        score: 5,
        reason: 'Skor 5: Aktif mencegah penyebaran intoleransi secara persuasif, menjaga keharmonisan, dan menempuh jalur pembinaan resmi.'
      },
      {
        id: 'B',
        text: 'Menghubungi rekan tersebut lewat pesan pribadi untuk berdiskusi mengenai dampak unggahan tersebut terhadap kerukunan unit.',
        score: 4,
        reason: 'Skor 4: Persuasif dan menjaga suasana, namun belum meluruskan narasi yang terlanjur dibaca seluruh anggota grup.'
      },
      {
        id: 'C',
        text: 'Menyimpan tangkapan layar unggahan tersebut sebagai arsip dan menunggu apakah ada pegawai lain yang merasa keberatan.',
        score: 3,
        reason: 'Skor 3: Waspada, tetapi bersikap pasif terhadap potensi penyebaran paham intoleran.'
      },
      {
        id: 'D',
        text: 'Membalas unggahan dengan kecaman keras agar rekan tersebut merasa malu dan segera keluar dari grup kantor.',
        score: 2,
        reason: 'Skor 2: Reaktif dan emosional justru memperkeruh polarisasi di lingkungan kerja.'
      },
      {
        id: 'E',
        text: 'Mengabaikan unggahan tersebut dan segera keluar dari grup agar tidak ikut terseret dalam perdebatan sensitif.',
        score: 1,
        reason: 'Skor 1: Apatis dan membiarkan paham anti-Pancasila berkembang di lingkungan ASN.'
      }
    ],
    explanation:
      'Pada FR TKP Anti-Radikalisme, sikap pasif/keluar grup (skor 1) maupun memaki emosional (skor 2) bukan jawaban terbaik. Skor 5 selalu menunjukkan ketegasan berwawasan kebangsaan secara santun + koordinasi pembinaan ke atasan/PPK bila berlanjut.',
    tip: 'Kunci TKP Anti-Radikalisme: Aktif meluruskan secara santun + jaga persatuan + eskalasi ke atasan jika persisten.'
  },

  // ============================================================================
  // 2. CPNS - PPPK GURU — SJT PEDAGOGIK (1–5), MANAJERIAL, SOSIOKULTURAL, WAWANCARA
  // ============================================================================
  {
    code: 'FR27-GURU-SJT01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'SJT Guru · Pembelajaran Mendalam (Deep Learning) & Kontekstual',
    regulationRef: 'Naskah Akademik Pembelajaran Mendalam Kemendikdasmen 2025–2027',
    difficulty: 'HOTS',
    stem: 'Saat mengajar materi perubahan iklim, Anda menyadari siswa hanya menghafal definisi dari buku tanpa memahami kaitannya dengan banjir yang sering terjadi di sekitar sekolah. Strategi Pembelajaran Mendalam (Deep Learning) paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Meminta siswa menghafal lima penyebab pemanasan global secara bergiliran di depan kelas sebelum jam pelajaran berakhir.',
        score: 1,
        reason: 'Skor 1: Hafalan mekanis yang jauh dari prinsip pembelajaran mendalam.'
      },
      {
        id: 'B',
        text: 'Mengajak siswa menyelidiki penyebab banjir lokal, menganalisis datanya, lalu merancang proyek aksi kecil pengurangan sampah sekolah.',
        score: 5,
        reason: 'Skor 5: Menghadirkan pembelajaran berkesadaran (mindful), bermakna (meaningful), dan aplikatif kontekstual.'
      },
      {
        id: 'C',
        text: 'Menayangkan video dokumenter dampak perubahan iklim dunia lalu meminta siswa menuliskan ringkasan poin penting di buku catatan.',
        score: 4,
        reason: 'Skor 4: Lebih visual dan menarik, namun keterlibatan aktif murid memecahkan masalah nyata sekitar belum optimal.'
      },
      {
        id: 'D',
        text: 'Memberikan latihan soal pilihan ganda tambahan mengenai definisi efek rumah kaca agar nilai ulangan harian siswa meningkat.',
        score: 3,
        reason: 'Skor 3: Masih menekankan hafalan prosedural (surface learning).'
      },
      {
        id: 'E',
        text: 'Menjelaskan ulang isi bab buku paket dengan suara lebih lantang sambil meminta seluruh siswa mencatat setiap istilah penting.',
        score: 2,
        reason: 'Skor 2: Berpusat pada guru dan kurang menumbuhkan daya nalar kritis murid.'
      }
    ],
    explanation:
      'Kisi-kisi PPPK Guru 2026–2027 menitikberatkan Pembelajaran Mendalam (Deep Learning: berkesadaran, bermakna, menggembirakan) melalui pengalaman belajar memahami → mengaplikasi → merefleksi pada konteks nyata sekitar murid.',
    tip: 'Kata kunci SJT Deep Learning 2027: Kontekstual lokal + Investigasi/Proyek nyata + Refleksi murid.'
  },
  {
    code: 'FR27-GURU-SJT02',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'SJT Guru · Pendidikan Inklusif (PDBK Lamban Belajar)',
    regulationRef: 'Permendikbudristek No. 48/2023 Akomodasi Layak PDBK',
    difficulty: 'HOTS',
    stem: 'Di kelas reguler Anda terdapat seorang peserta didik berkebutuhan khusus (hambatan baca ringan) yang selalu kehabisan waktu saat mengerjakan ulangan uraian panjang. Bentuk akomodasi layak yang paling tepat Anda terapkan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Memberikan nilai standar ketuntasan secara otomatis tanpa mengikutsertakannya dalam asesmen agar ia tidak merasa tertekan.',
        score: 2,
        reason: 'Skor 2: Menghilangkan hak asesmen yang adil dan umpan balik perkembangan belajar.'
      },
      {
        id: 'B',
        text: 'Menyarankan orang tua segera memindahkan siswa tersebut ke sekolah luar biasa karena kelas reguler memiliki target kurikulum ketat.',
        score: 1,
        reason: 'Skor 1: Diskriminatif dan bertentangan dengan mandat pendidikan inklusif.'
      },
      {
        id: 'C',
        text: 'Menyesuaikan instruksi lebih ringkas, memberi perpanjangan waktu proporsional, serta menyediakan opsi penjelasan lisan sesuai profil belajarnya.',
        score: 5,
        reason: 'Skor 5: Menerapkan akomodasi layak (modifikasi proses & asesmen) tanpa menurunkan martabat atau hak belajar anak.'
      },
      {
        id: 'D',
        text: 'Memberikan tambahan waktu pengerjaan sepuluh menit namun tetap menggunakan lembar soal bacaan panjang yang sama persis.',
        score: 4,
        reason: 'Skor 4: Sudah membantu dari sisi waktu, tetapi belum memodifikasi aksesibilitas format teks soal.'
      },
      {
        id: 'E',
        text: 'Menugaskan teman sebangkunya untuk membantu menuliskan jawaban selama ulangan berlangsung agar nilainya tidak tertinggal.',
        score: 3,
        reason: 'Skor 3: Kurang mengukur capaian mandiri peserta didik tersebut.'
      }
    ],
    explanation:
      'Permendikbudristek No. 48/2023 mewajibkan satuan pendidikan menyediakan Akomodasi yang Layak bagi PDBK: penyesuaian format instruksi, perpanjangan waktu, dan variasi moda asesmen (lisan/visual) sesuai kebutuhan individu.',
    tip: 'SJT Inklusif Guru: Selalu pilih "Akomodasi layak (format + waktu + moda asesmen)" — jangan pernah sarankan pindah sekolah!'
  },
  {
    code: 'FR27-GURU-SJT03',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'SJT Guru · Pemanfaatan AI Generatif Secara Etis di Tugas Siswa',
    regulationRef: 'Panduan Pemanfaatan AI Pendidikan Kemendikdasmen 2026–2027',
    difficulty: 'HOTS',
    stem: 'Anda menemukan separuh tugas esai siswa SMA disalin mentah-mentah dari aplikasi AI generatif tanpa dipahami isinya. Respons pedagogik yang paling mendidik sekaligus adaptif terhadap era digital adalah ...',
    options: [
      {
        id: 'A',
        text: 'Memberikan peringatan lisan kepada seluruh kelas agar tidak memakai aplikasi AI lagi saat mengerjakan pekerjaan rumah.',
        score: 3,
        reason: 'Skor 3: Hanya larangan normatif tanpa perbaikan desain asesmen.'
      },
      {
        id: 'B',
        text: 'Langsung memberi nilai nol kepada seluruh siswa yang dicurigai memakai AI tanpa memberi kesempatan klarifikasi proses belajar.',
        score: 2,
        reason: 'Skor 2: Terlalu menghukum tanpa pembinaan integritas akademik.'
      },
      {
        id: 'C',
        text: 'Tetap menilai hasil esai sesuai kerapian bahasa karena kemampuan memakai teknologi dianggap bagian dari kecakapan abad 21.',
        score: 1,
        reason: 'Skor 1: Membiarkan plagiarisme dan menggugurkan tujuan pemahaman materi.'
      },
      {
        id: 'D',
        text: 'Mengadakan sesi literasi etika AI, merancang ulang tugas berbasis pengalaman lokal, serta menyertakan tanya-jawab lisan singkat.',
        score: 5,
        reason: 'Skor 5: Edukatif, adaptif teknologi, menumbuhkan integritas akademik, dan memverifikasi pemahaman autentik.'
      },
      {
        id: 'E',
        text: 'Meminta siswa mengulang penulisan esai secara tulis tangan di kelas tanpa menjelaskan batas etika pemanfaatan teknologi.',
        score: 4,
        reason: 'Skor 4: Menjamin keaslian sementara, tetapi belum membangun literasi etika penggunaan AI.'
      }
    ],
    explanation:
      'Prediksi kuat SJT Guru 2027 mengangkat integritas akademik di era AI: guru tidak anti-teknologi dan tidak pula membiarkan salin-tempel, melainkan mengajarkan etika AI + mendesain asesmen autentik (konteks lokal + verifikasi lisan/proses).',
    tip: 'Kunci SJT AI Pendidikan 2027: Edukasi etika AI + desain tugas autentik/reflektif (bukan sekadar melarang atau membiarkan).'
  },
  {
    code: 'FR27-GURU-MAN01',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Manajerial Guru · Pengambilan Keputusan & Orientasi Hasil Sekolah',
    regulationRef: 'PermenPANRB No. 38/2017 & FR Manajerial PPPK 2025–2026',
    difficulty: 'Sedang',
    stem: 'Sebagai koordinator tim penyusun kurikulum operasional sekolah, Anda menghadapi perbedaan pendapat tajam antara guru senior dan guru muda mengenai alokasi jam proyek. Tindakan kepemimpinan terbaik adalah ...',
    options: [
      {
        id: 'A',
        text: 'Memfasilitasi dialog berbasis data belajar untuk menyepakati jadwal proyek bersama.',
        score: 4,
        reason: 'Skor 4/4 (tertinggi Manajerial): Objektif berbasis data, inklusif, dan berorientasi mutu hasil belajar.'
      },
      {
        id: 'B',
        text: 'Meminta kedua kubu menyusun draf masing-masing lalu menyerahkan keputusan ke kepala sekolah.',
        score: 3,
        reason: 'Skor 3/4: Netral, tetapi koordinator kurang memaksimalkan peran mediasi solusi bersama.'
      },
      {
        id: 'C',
        text: 'Mengikuti seluruh usulan guru senior demi menjaga suasana kerja dan mencegah perdebatan.',
        score: 2,
        reason: 'Skor 2/4: Mengabaikan inovasi dan tidak berbasis analisis kebutuhan murid.'
      },
      {
        id: 'D',
        text: 'Menetapkan langsung jadwal versi sendiri sebagai koordinator agar rapat selesai cepat.',
        score: 1,
        reason: 'Skor 1/4: Otoriter dan tidak membangun komitmen tim.'
      }
    ],
    explanation:
      'Cara Cepat: Konflik jadwal tim → pilih mediasi berbasis data + kesepakatan bersama. Penjelasan Sederhana: Supaya senior dan muda sama-sama legawa, kita lihat data belajar siswa lalu sepakati jadwal bersama. Pilihan melempar keputusan ke kepala sekolah kurang kolaboratif.',
    tip: 'Ingat format asli BKN: Manajerial, Sosiokultural, dan Wawancara PPPK memakai 4 opsi skala 1–4. Pilih fasilitasi berbasis data!'
  },
  {
    code: 'FR27-GURU-WAW01',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Wawancara Guru · Integritas Penilaian & Tekanan Orang Tua',
    regulationRef: 'KepmenPANRB No. 348/2024 (FR Wawancara Integritas Guru)',
    difficulty: 'Sedang',
    stem: 'Seorang wali murid yang juga donatur komite sekolah meminta Anda menaikkan nilai rapor anaknya agar lolos jalur prestasi, sambil menawarkan bantuan perlengkapan kelas. Jawaban paling berintegritas adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menjelaskan aturan penilaian sekolah dan mengarahkan wali murid tersebut untuk berdiskusi langsung dengan kepala sekolah.',
        score: 3,
        reason: 'Skor 3/4: Cukup berhati-hati, namun guru seharusnya berani bersikap tegas sekaligus menawarkan jalur remedial resmi.'
      },
      {
        id: 'B',
        text: 'Menambah nilai secukupnya pada aspek sikap agar tidak mengecewakan donatur sekaligus membantu masa depan siswa.',
        score: 1,
        reason: 'Skor 1/4: Melanggar kode etik profesi dan kejujuran akademik.'
      },
      {
        id: 'C',
        text: 'Menolak halus tawaran dan permintaan perubahan nilai, lalu menawarkan program remedial terstruktur agar anak berproses objektif.',
        score: 4,
        reason: 'Skor 4/4: Menjaga integritas penilaian, menolak gratifikasi secara santun, dan tetap memberi solusi pedagogis sah.'
      },
      {
        id: 'D',
        text: 'Menolak permintaan menaikkan nilai secara tegas namun menerima bantuan perlengkapan kelas karena ditujukan untuk kepentingan sekolah.',
        score: 2,
        reason: 'Skor 2/4: Menerima bantuan di tengah permintaan khusus tetap menciptakan benturan kepentingan.'
      }
    ],
    explanation:
      'Pada subtes Wawancara PPPK (Integritas & Moralitas), kunci poin 4 selalu menolak benturan kepentingan/gratifikasi secara santun DAN menawarkan jalan keluar yang sah (remedial/pembinaan).',
    tip: 'Trik Wawancara PPPK: Tolak santun + jangan terima imbalan apa pun + tawarkan jalur prosedur sah.'
  },

  // ============================================================================
  // 3. CPNS - PPPK NAKES — TEKNIS KLINIS/KESMAS, MANAJERIAL, SOSIOKULTURAL, WAWANCARA
  // ============================================================================
  {
    code: 'FR27-NAKES-TEK01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Teknis Nakes · UU Kesehatan No. 17/2023 (STR Seumur Hidup & SIP)',
    regulationRef: 'UU No. 17 Tahun 2023 tentang Kesehatan (FR Nakes 2025–2027)',
    difficulty: 'Sedang',
    stem: 'Berdasarkan ketentuan Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan, perubahan mendasar terkait masa berlaku Surat Tanda Registrasi (STR) dan persyaratan perpanjangan Surat Izin Praktik (SIP) bagi tenaga medis serta tenaga kesehatan adalah ...',
    options: [
      {
        id: 'A',
        text: 'STR berlaku seumur hidup, sedangkan perpanjangan SIP tetap mensyaratkan pemenuhan kecukupan Satuan Kredit Profesi (SKP).',
        score: 5,
        reason: 'Tepat. Pasal 260 & 264 UU No. 17/2023 menetapkan STR berlaku seumur hidup, sedangkan SIP berlaku 5 tahun dan diperpanjang dengan kecukupan SKP.'
      },
      {
        id: 'B',
        text: 'STR maupun SIP sama-sama berlaku seumur hidup tanpa memerlukan pemenuhan kecukupan Satuan Kredit Profesi berkala.',
        score: 0,
        reason: 'SIP tetap berlaku 5 tahun dan membutuhkan pemenuhan SKP untuk menjaga kompetensi.'
      },
      {
        id: 'C',
        text: 'STR wajib diperpanjang setiap lima tahun dengan rekomendasi organisasi profesi, sedangkan SIP berlaku otomatis seumur hidup.',
        score: 0,
        reason: 'Terbalik dengan ketentuan UU Kesehatan No. 17/2023.'
      },
      {
        id: 'D',
        text: 'Perpanjangan SIP kini hanya memerlukan surat keterangan sehat tanpa verifikasi tempat praktik maupun kecukupan SKP.',
        score: 0,
        reason: 'Perpanjangan SIP tetap mensyaratkan STR, tempat praktik, dan pemenuhan kecukupan SKP.'
      },
      {
        id: 'E',
        text: 'STR seumur hidup hanya diberikan kepada dokter spesialis, sedangkan perawat dan bidan tetap memperpanjang setiap lima tahun.',
        score: 0,
        reason: 'STR seumur hidup berlaku bagi seluruh tenaga medis dan tenaga kesehatan sesuai UU No. 17/2023.'
      }
    ],
    explanation:
      'UU Kesehatan No. 17 Tahun 2023 menyederhanakan perizinan nakes: STR berlaku seumur hidup (tidak perlu perpanjangan 5 tahunan), sementara SIP berlaku 5 tahun dan diperpanjang dengan memenuhi kecukupan SKP melalui platform Kemenkes.',
    tip: 'Hafalan wajib FR Nakes 2025–2027 (UU 17/2023): STR = Seumur Hidup | SIP = 5 Tahun + Kecukupan SKP.'
  },
  {
    code: 'FR27-NAKES-TEK02',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Teknis Nakes · Komunikasi Efektif SBAR & TBAK (SKP 2)',
    regulationRef: 'Permenkes No. 11/2017 Keselamatan Pasien (FR SKP 2)',
    difficulty: 'Sedang',
    stem: 'Saat melapor kondisi pasien kritis kepada dokter jaga melalui telepon dan menerima instruksi obat verbal, prosedur baku yang wajib dilakukan perawat sesuai Sasaran Keselamatan Pasien ke-2 (SKP 2) adalah ...',
    options: [
      {
        id: 'A',
        text: 'Langsung menyiapkan dan menyuntikkan obat segera setelah telepon ditutup lalu mencatatnya di akhir pergantian shift.',
        score: 0,
        reason: 'Berisiko tinggi salah dosis/obat karena tidak melalui verifikasi ulang.'
      },
      {
        id: 'B',
        text: 'Mencatat instruksi lengkap, membacakan ulang (read back) termasuk ejaan obat LASA, lalu meminta konfirmasi ulang dokter.',
        score: 5,
        reason: 'Tepat. Metode TBAK (Tulis, Baca kembali, Konfirmasi ulang) dan eja fonetik untuk obat LASA adalah standar SKP 2.'
      },
      {
        id: 'C',
        text: 'Meminta keluarga pasien ikut mendengarkan sambungan telepon sebagai saksi sebelum pemberian terapi dijalankan.',
        score: 0,
        reason: 'Verifikasi klinis adalah tanggung jawab antar-profesional kesehatan, bukan keluarga.'
      },
      {
        id: 'D',
        text: 'Menunda seluruh tindakan kegawatdaruratan sampai dokter datang menandatangani rekam medis secara fisik keesokan harinya.',
        score: 0,
        reason: 'Membahayakan keselamatan pasien kritis; instruksi verbal sah dilakukan dengan TBAK lalu diverifikasi tanda tangan ≤24 jam.'
      },
      {
        id: 'E',
        text: 'Mengulang nama obat sekali secara ringkas tanpa menuliskan dosis dan rute pemberian pada catatan perkembangan pasien.',
        score: 0,
        reason: 'Tidak memenuhi kelengkapan TBAK (nama obat, dosis, rute, frekuensi wajib ditulis dan dibaca ulang).'
      }
    ],
    explanation:
      'SKP 2 (Peningkatan Komunikasi Efektif) menetapkan format pelaporan SBAR (Situation, Background, Assessment, Recommendation) dan penerimaan instruksi verbal/telepon wajib memakai TBAK (Tulis–Baca ulang–Konfirmasi) serta verifikasi tanda tangan dokter maksimal 1×24 jam.',
    tip: 'FR Nakes SKP 2: Lapor = SBAR | Terima instruksi telepon = TBAK (Tulis, Baca ulang, Konfirmasi) + tanda tangan ≤24 jam.'
  },
  {
    code: 'FR27-NAKES-TEK03',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Teknis Nakes · Integrasi Layanan Primer (ILP) 5 Klaster Puskesmas',
    regulationRef: 'Kepmenkes HK.01.07/MENKES/2015/2023 tentang ILP (Prediksi 2027)',
    difficulty: 'HOTS',
    stem: 'Dalam tata kelola Integrasi Layanan Primer (ILP) di Puskesmas, pembagian pelayanan dilakukan berdasarkan siklus hidup dalam 5 klaster. Pelayanan skrining hipertensi, diabetes melitus, dan kesehatan lansia berada pada ...',
    options: [
      { id: 'A', text: 'Klaster 1 (Manajemen Puskesmas dan Tata Usaha)', score: 0, reason: 'Klaster 1 menangani manajemen, SDM, sarana prasarana, dan mutu.' },
      { id: 'B', text: 'Klaster 2 (Kesehatan Ibu, Anak, dan Remaja)', score: 0, reason: 'Klaster 2 fokus pada ibu hamil, bersalin, nifas, balita, anak prasekolah, usia sekolah, dan remaja.' },
      { id: 'C', text: 'Klaster 3 (Usia Dewasa dan Lansia)', score: 5, reason: 'Tepat. Klaster 3 ILP menangani layanan siklus hidup usia dewasa (18–59 tahun) dan lanjut usia (≥60 tahun), termasuk PTM.' },
      { id: 'D', text: 'Klaster 4 (Penanggulangan Penyakit Menular)', score: 0, reason: 'Klaster 4 menangani surveilans, pencegahan, dan pengendalian penyakit menular serta kesehatan lingkungan.' },
      { id: 'E', text: 'Klaster 5 (Lintas Klaster Kegawatdaruratan & Lab)', score: 0, reason: 'Klaster 5 melayani unit lintas klaster seperti UGD, farmasi, laboratorium, dan rawat inap.' }
    ],
    explanation:
      'Hafalkan 5 Klaster ILP Puskesmas (wajib keluar di CAT Nakes 2025–2027): Klaster 1 Manajemen; Klaster 2 Ibu & Anak/Remaja; Klaster 3 Usia Dewasa & Lansia; Klaster 4 Penanggulangan Penyakit Menular; Klaster 5 Lintas Klaster (UGD, Lab, Farmasi).',
    tip: 'Jembatan keledai 5 Klaster ILP: 1-Manajemen, 2-Ibu/Anak, 3-Dewasa/Lansia, 4-Menular, 5-Lintas Klaster.'
  },
  {
    code: 'FR27-NAKES-TEK04',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Teknis Nakes · PPI 5 Moments Kebersihan Tangan (WHO / SKP 5)',
    regulationRef: 'Permenkes No. 27/2017 PPI & SKP 5 (FR Nakes 2025–2026)',
    difficulty: 'Standar',
    stem: 'Manakah urutan yang paling tepat dari 5 Momen Kebersihan Tangan (Five Moments for Hand Hygiene) WHO untuk menurunkan risiko infeksi terkait pelayanan kesehatan (HAIs)?',
    options: [
      {
        id: 'A',
        text: 'Sebelum memakai masker, sebelum menyentuh pasien, sebelum menulis rekam medis, sesudah menyentuh pasien, dan sesudah melepas sepatu.',
        score: 0,
        reason: 'Tidak sesuai standar 5 momen klinis WHO.'
      },
      {
        id: 'B',
        text: 'Sebelum tindakan aseptik, sebelum menyentuh alat makan, sesudah kontak keluarga pasien, sesudah kontak pasien, dan sesudah dinas.',
        score: 0,
        reason: 'Urutan dan indikator momen tidak tepat.'
      },
      {
        id: 'C',
        text: 'Sebelum membuka pintu bangsal, sebelum kontak pasien, sesudah menyentuh meja perawat, sesudah kontak pasien, dan sebelum pulang.',
        score: 0,
        reason: 'Tidak mencantumkan tindakan aseptik dan risiko paparan cairan tubuh.'
      },
      {
        id: 'D',
        text: 'Sebelum kontak pasien, sebelum tindakan aseptik, sesudah terkena cairan tubuh, sesudah kontak pasien, dan sesudah kontak lingkungan pasien.',
        score: 5,
        reason: 'Tepat. Dua momen "sebelum" melindungi pasien, dan tiga momen "sesudah" melindungi petugas serta lingkungan.'
      },
      {
        id: 'E',
        text: 'Saat tiba di ruangan, sebelum makan siang, sebelum menyentuh pasien, sesudah menyentuh pasien, dan saat pulang dinas.',
        score: 0,
        reason: 'Bukan formulasi 5 Moments for Hand Hygiene WHO.'
      }
    ],
    explanation:
      '5 Moments WHO: (1) Sebelum kontak pasien, (2) Sebelum tindakan aseptik, (3) Setelah risiko terpapar cairan tubuh, (4) Setelah kontak pasien, (5) Setelah kontak lingkungan sekitar pasien. Durasi handrub 20–30 detik; handwash air+sabun 40–60 detik.',
    tip: 'Ingat rumus 2-Sebelum 3-Sesudah (SKP 5): Handrub 20–30 detik | Handwash 40–60 detik.'
  },
  {
    code: 'FR27-NAKES-MAN01',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Manajerial Nakes · Pengelolaan Lonjakan Pasien & Keselamatan Mutu',
    regulationRef: 'FR Manajerial PPPK Nakes 2025–2027',
    difficulty: 'Sedang',
    stem: 'Pada shift malam IGD terjadi lonjakan pasien demam berdarah sementara satu perawat izin mendadak karena sakit. Sebagai penanggung jawab shift, keputusan operasional paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengerjakan sendiri seluruh tindakan pasien prioritas sambil membiarkan pasien kategori ringan menunggu hingga shift pagi.',
        score: 2,
        reason: 'Skor 2/4: Berisiko kelelahan kerja (fatigue) dan kurang memanfaatkan koordinasi tim/on-call.'
      },
      {
        id: 'B',
        text: 'Melaporkan kekurangan petugas kepada kepala ruangan lalu menunggu arahan sebelum menyusun pembagian tugas pasien baru.',
        score: 3,
        reason: 'Skor 3/4: Komunikatif, tetapi penanganan triase di IGD tidak boleh tertunda menunggu arahan.'
      },
      {
        id: 'C',
        text: 'Menolak sementara seluruh pasien baru di pintu masuk IGD sampai jumlah tenaga perawat kembali sesuai rasio normal.',
        score: 1,
        reason: 'Skor 1/4: Melanggar kewajiban layanan kegawatdaruratan.'
      },
      {
        id: 'D',
        text: 'Mengatur ulang pembagian tugas berbasis prioritas triase, berkoordinasi meminta bantuan perawat on-call, dan menjaga protokol keselamatan.',
        score: 4,
        reason: 'Skor 4/4: Mengelola sumber daya secara terukur, mengutamakan keselamatan pasien kritis, dan proaktif berkoordinasi.'
      }
    ],
    explanation:
      'Pada Manajerial Nakes di situasi krisis beban kerja, kunci poin tertinggi adalah prioritas triase + aktivasi koordinasi dukungan (on-call/lintas unit) + tetap patuh standar keselamatan pasien.',
    tip: 'Pola Manajerial Nakes: Prioritas klinis (triase) + koordinasi tim/on-call + jangan korbankan keselamatan pasien.'
  },

  // ============================================================================
  // 4. PPPK NON-GURU & TEKNIS — OPERASIONAL, ARSIP, PBJ, SPBE, MANAJERIAL, WAWANCARA
  // ============================================================================
  {
    code: 'FR27-TEKNIS-OP01',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Teknis Operasional · Aplikasi SRIKANDI & Tata Naskah Dinas Elektronik',
    regulationRef: 'Perpres No. 95/2018 SPBE & Peraturan ANRI No. 5/2021 (FR 2025–2027)',
    difficulty: 'Sedang',
    stem: 'Dalam penerapan Sistem Informasi Kearsipan Dinamis Terintegrasi (SRIKANDI) pada instansi pemerintah, fungsi utama Tanda Tangan Elektronik (TTE) tersertifikasi BSrE pada surat dinas keluar adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menjamin keaslian identitas penanda tangan serta keutuhan isi naskah dinas elektronik secara hukum.',
        score: 5,
        reason: 'Tepat. TTE tersertifikasi (BSrE) menjamin autentikasi penanda tangan, integritas dokumen, dan nir-penyangkalan secara hukum.'
      },
      {
        id: 'B',
        text: 'Menggantikan fungsi klasifikasi keamanan arsip sehingga setiap surat bertanda tangan elektronik bebas diakses publik.',
        score: 0,
        reason: 'TTE tidak menghapus klasifikasi keamanan/kerahasiaan dokumen (biasa/terbatas/rahasia).'
      },
      {
        id: 'C',
        text: 'Mempercepat pencetakan surat fisik karena dokumen tetap wajib dibubuhi stempel basah sebelum dikirimkan ke instansi tujuan.',
        score: 0,
        reason: 'Naskah elektronik ber-TTE tersertifikasi sah secara digital tanpa memerlukan stempel basah.'
      },
      {
        id: 'D',
        text: 'Menghapus kewajiban pencatatan nomor surat keluar serta jadwal retensi arsip pada unit tata usaha instansi.',
        score: 0,
        reason: 'Penomoran naskah dan JRA tetap wajib dikelola otomatis di dalam sistem SRIKANDI.'
      },
      {
        id: 'E',
        text: 'Memungkinkan pegawai pelaksana menandatangani surat atas nama kepala dinas kapan saja menggunakan kode QR generik.',
        score: 0,
        reason: 'Passphrase TTE bersifat pribadi dan tidak boleh dipindahtangankan.'
      }
    ],
    explanation:
      'SRIKANDI adalah aplikasi umum bidang kearsipan dinamis dalam ekosistem SPBE. TTE tersertifikasi BSrE (BSSN) memberikan 3 jaminan hukum: autentikasi identitas, integritas isi naskah (anti-ubah), dan non-repudiation (nir-penyangkalan).',
    tip: 'FR Teknis Non-Guru SRIKANDI: TTE BSrE = Autentikasi + Keutuhan isi + Sah secara hukum tanpa stempel basah.'
  },
  {
    code: 'FR27-TEKNIS-OP02',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Teknis Pengadaan · Prinsip & Metode PBJ Pemerintah (Perpres 12/2021)',
    regulationRef: 'Perpres No. 16/2018 jo. Perpres No. 12/2021 PBJ Pemerintah',
    difficulty: 'Sedang',
    stem: 'Untuk pengadaan perangkat komputer operasional senilai Rp180.000.000 yang spesifikasi dan penyedianya sudah tercantum dalam Katalog Elektronik (e-Katalog LKPP), metode pemilihan penyedia yang paling tepat dan diutamakan adalah ...',
    options: [
      { id: 'A', text: 'Swakelola Tipe I dengan meminta pegawai tata usaha merakit sendiri seluruh perangkat komputer.', score: 0, reason: 'Perangkat komputer pabrikan merupakan pengadaan barang melalui penyedia, bukan swakelola.' },
      { id: 'B', text: 'E-Purchasing melalui Katalog Elektronik sesuai kebutuhan spesifikasi dan nilai manfaat terbaik.', score: 5, reason: 'Tepat. Jika barang/jasa tersedia di Katalog Elektronik, metode E-Purchasing diutamakan karena transparan, cepat, dan akuntabel.' },
      { id: 'C', text: 'Tender Cepat dengan mengundang minimal sepuluh penyedia secara manual melalui surat dinas.', score: 0, reason: 'Tender cepat dilakukan secara elektronik bila tidak memakai e-purchasing dan spesifikasi sudah terstandar.' },
      { id: 'D', text: 'Penunjukan Langsung karena nilai pengadaan di bawah dua ratus juta rupiah selalu bebas kompetisi.', score: 0, reason: 'Penunjukan langsung hanya untuk kondisi tertentu/darurat; batas Rp200 juta adalah Pengadaan Langsung bila tidak tersedia di e-Katalog.' },
      { id: 'E', text: 'Seleksi Umum dua tahap yang dikhususkan bagi pengadaan jasa konsultansi non-konstruksi.', score: 0, reason: 'Seleksi adalah metode untuk jasa konsultansi, bukan pengadaan barang.' }
    ],
    explanation:
      'Berdasarkan Perpres 16/2018 jo. 12/2021, E-Purchasing menjadi metode prioritas apabila barang/jasa sudah tersedia di Katalog Elektronik (tidak ada batas atas nilai). Pengadaan Langsung dipakai untuk barang/konstruksi/jasa lainnya ≤Rp200 juta bila tidak lewat e-Katalog.',
    tip: 'Hafalan kilat FR PBJ: Tersedia di e-Katalog → E-Purchasing | Barang ≤200jt non-katalog → Pengadaan Langsung | Konsultansi → Seleksi.'
  },
  {
    code: 'FR27-TEKNIS-OP03',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Teknis Operasional · 6 Komponen Standar Pelayanan Publik (Service Delivery)',
    regulationRef: 'UU No. 25/2009 & PermenPANRB No. 15/2014 (FR Penata/Operator Layanan)',
    difficulty: 'Sedang',
    stem: 'Dalam penyusunan Standar Pelayanan Publik menurut PermenPANRB No. 15 Tahun 2014, komponen yang WAJIB dipublikasikan secara terbuka kepada masyarakat karena berkaitan langsung dengan proses penyampaian layanan (service delivery) meliputi ...',
    options: [
      {
        id: 'A',
        text: 'Daftar nama pejabat struktural, peta zonasi parkir kantor, jadwal rapat mingguan, serta laporan inventaris aset daerah.',
        score: 0,
        reason: 'Bukan komponen standar pelayanan publik PermenPANRB 15/2014.'
      },
      {
        id: 'B',
        text: 'Hanya rincian biaya resmi dan jam buka loket, sedangkan alur prosedur cukup diketahui internal petugas pelayanan.',
        score: 0,
        reason: 'Prosedur dan jangka waktu penyelesaian wajib transparan kepada pemohon layanan.'
      },
      {
        id: 'C',
        text: 'Persyaratan, sistem mekanisme dan prosedur, jangka waktu penyelesaian, biaya/tarif, produk pelayanan, serta penanganan pengaduan.',
        score: 5,
        reason: 'Tepat. Itulah tepat 6 komponen Service Delivery yang wajib diumumkan kepada masyarakat.'
      },
      {
        id: 'D',
        text: 'Dasar hukum internal, struktur organisasi dinas, daftar hadir pegawai, rincian gaji petugas, serta rencana belanja tahunan.',
        score: 0,
        reason: 'Bukan merupakan 6 komponen service delivery; dasar hukum masuk komponen manufacturing.'
      },
      {
        id: 'E',
        text: 'Jumlah komputer loket, kompetensi pendidikan petugas, pengawasan internal atasan, jaminan keamanan gedung, serta evaluasi kinerja.',
        score: 0,
        reason: 'Seluruh poin tersebut masuk kelompok pengelolaan internal (manufacturing), bukan service delivery.'
      }
    ],
    explanation:
      'Standar Pelayanan memiliki 14 komponen yang terbagi dua: 6 Komponen Service Delivery (wajib diumumkan ke publik: Persyaratan, Prosedur, Waktu, Biaya, Produk, Pengaduan) dan 8 Komponen Manufacturing (pengelolaan internal instansi).',
    tip: 'Hafalan 6 Service Delivery (P2W-BPP): Persyaratan, Prosedur, Waktu, Biaya, Produk, Pengaduan.'
  },
  {
    code: 'FR27-TEKNIS-OP04',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    questionPool: 'both',
    topic: 'Teknis Operasional · Arsitektur SPBE & Portal Pelayanan INA Digital 2027',
    regulationRef: 'Perpres No. 82/2023 Percepatan Transformasi Digital & Keterpaduan Layanan',
    difficulty: 'HOTS',
    stem: 'Tujuan utama keterpaduan layanan digital nasional (INA Digital / Portal Pelayanan Publik) dalam percepatan SPBE sesuai Perpres No. 82 Tahun 2023 adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menghapus seluruh loket layanan tatap muka bagi warga lansia dan daerah terpencil mulai tahun anggaran berjalan.',
        score: 0,
        reason: 'Layanan inklusif tetap menyediakan pendampingan/loket bagi warga yang belum terjangkau digital.'
      },
      {
        id: 'B',
        text: 'Mengalihkan kepemilikan penuh basis data kependudukan negara kepada vendor swasta pengembang perangkat lunak.',
        score: 0,
        reason: 'Kedaulatan data negara tetap berada di bawah pemerintah.'
      },
      {
        id: 'C',
        text: 'Membatasi pertukaran data antar-kementerian supaya setiap instansi menyimpan salinan fisik berkas warga secara terpisah.',
        score: 0,
        reason: 'Bertentangan dengan asas interoperabilitas dan Satu Data Indonesia.'
      },
      {
        id: 'D',
        text: 'Mengintegrasikan layanan prioritas berbasis identitas digital tunggal agar dapat warga cukup mengisi sekali.',
        score: 5,
        reason: 'Tepat. Prinsip "once-only", Single Sign-On identitas digital nasional, dan interoperabilitas data adalah inti Perpres 82/2023.'
      },
      {
        id: 'E',
        text: 'Mewajibkan setiap dinas daerah membangun aplikasi seluler baru sendiri-sendiri agar inovasi daerah makin beragam.',
        score: 0,
        reason: 'Justru kebijakan SPBE/INA Digital melarang proliferasi aplikasi baru yang terpisah-pisah (silo).'
      }
    ],
    explanation:
      'Perpres No. 82 Tahun 2023 mendorong keterpaduan layanan digital pemerintah (INA Digital) melalui 3 fondasi: Identitas Digital Nasional (IKD), Pertukaran Data (SPLP), dan Pembayaran Digital agar warga dilayani terintegrasi (prinsip once-only).',
    tip: 'Prediksi 2027 SPBE/INA Digital: Integrasi layanan + identitas digital tunggal + stop buat aplikasi baru terpisah (anti-silo).'
  },
  {
    code: 'FR27-TEKNIS-SOS01',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    questionPool: 'both',
    topic: 'Sosiokultural · Perekat Bangsa & Layanan Inklusif Daerah',
    regulationRef: 'PermenPANRB No. 38/2017 & FR Sosiokultural PPPK 2025–2026',
    difficulty: 'Sedang',
    stem: 'Saat bertugas di loket layanan daerah perantauan, datang seorang warga yang hanya fasih berbahasa daerah setempat dan tampak canggung memahami formulir berbahasa Indonesia. Tindakan terbaik Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyambut hangat, menjelaskan isi formulir perlahan, dan meminta bantuan rekan lokal.',
        score: 4,
        reason: 'Skor 4/4: Peka budaya, empatik, inklusif, dan menyelesaikan hambatan komunikasi dengan tepat.'
      },
      {
        id: 'B',
        text: 'Menunjukkan contoh pengisian formulir di papan dan memintanya membaca pelan-pelan.',
        score: 3,
        reason: 'Skor 3/4: Sopan, tetapi kurang efektif membantu warga yang terkendala bahasa.'
      },
      {
        id: 'C',
        text: 'Meminta warga kembali lain hari bersama keluarga yang berbahasa Indonesia.',
        score: 2,
        reason: 'Skor 2/4: Menunda hak pelayanan warga padahal solusi pendampingan tersedia.'
      },
      {
        id: 'D',
        text: 'Melanjutkan antrean pemohon berikutnya terlebih dahulu agar durasi loket tidak melambat.',
        score: 1,
        reason: 'Skor 1/4: Diskriminatif dan mengabaikan asas keadilan pelayanan publik.'
      }
    ],
    explanation:
      'Cara Cepat: Kendala bahasa warga → bantu aktif + libatkan penerjemah/rekan lokal. Penjelasan Sederhana: Jangan menyuruh warga pulang apalagi melewati antreannya; dampingi pelan-pelan supaya semua warga dilayani setara.',
    tip: 'Sosiokultural PPPK (skala 1–4): Pilih sikap inklusif + bantu langsung / gandeng penerjemah rekan kerja tanpa membedakan.'
  }
];
