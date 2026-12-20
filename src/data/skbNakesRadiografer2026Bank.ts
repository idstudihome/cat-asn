import type { Question } from '../types';

/**
 * Bank Soal Simulasi SKB CAT / Teknis PPPK Khusus Radiografer Terampil 2026/2027 (100 Soal)
 * 18 Soal Umum Radiologi Klinik (RAD26-UMUM-001..018) + 82 Soal Khusus Proteksi, Fisika, Posisi, Kontras, CT/MRI & QC (RAD26-KHS-001..082) · Benar +5 / Salah 0 · Maks 500 · 90 Menit
 */
export const SKB_PPPK_RADIOGRAFER_2026: Question[] = [
  {
    "code": "RAD26-UMUM-001",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Regulasi Pelayanan Radiologi Klinik (Permenkes 24/2020)",
    "regulationRef": "Permenkes No. 24/2020 tentang Pelayanan Radiologi Klinik",
    "difficulty": "HOTS",
    "stem": "Berdasarkan Peraturan Menteri Kesehatan Nomor 24 Tahun 2020 tentang Pelayanan Radiologi Klinik (yang mencabut Kepmenkes 1014/2008 dan Permenkes 780/2008), empat tingkatan penyelenggaraan Pelayanan Radiologi Klinik dari tingkat dasar hingga tertinggi adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Pelayanan Radiologi Klinik Pratama, Madya, Utama, dan Paripurna",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "Pelayanan Radiologi Konvensional, Digital, Intervensional, dan Nuklir",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Pelayanan Radiologi Tipe A, Tipe B, Tipe C, dan Tipe D",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Pelayanan Radiologi Primer, Sekunder, Tersier, dan Kuartener",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Pelayanan Radiologi Klinik Dasar, Menengah, Lanjutan, dan Khusus",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Permenkes No. 24 Tahun 2020 membagi 4 tingkatan: Pratama (mobile X-ray, dental, USG — RS/Puskesmas/Klinik), Madya (+ panoramic, mammografi, fluoroskopi, CT-Scan), Utama (+ MRI, C-arm, BMD — khusus RS), dan Paripurna (+ DSA, kamera gamma, modalitas pengion/non-pengion diagnosis & terapi).",
    "tip": "Hafal 4 tingkat Permenkes 24/2020 (pencabut 1014/2008 & 780/2008): Pratama -> Madya -> Utama -> Paripurna!"
  },
  {
    "code": "RAD26-UMUM-002",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Klasifikasi Modalitas Pelayanan Radiologi Klinik Madya vs Utama",
    "regulationRef": "Permenkes No. 24/2020 tentang Pelayanan Radiologi Klinik",
    "difficulty": "HOTS",
    "stem": "Menurut Permenkes Nomor 24 Tahun 2020, fasilitas rumah sakit yang mulai menyediakan modalitas CT Scan, fluoroskopi, mammografi, dan panoramik termasuk tingkat Madya; sedangkan keberadaan modalitas MRI, C-arm, dan Bone Densitometry (BMD) menandai peningkatan ke tingkat ...",
    "options": [
      {
        "id": "A",
        "text": "Pelayanan Radiologi Klinik Paripurna (khusus tambahan DSA & kedokteran nuklir)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Pelayanan Radiologi Klinik Utama",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Pelayanan Radiologi Klinik Pratama",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Pelayanan Radiologi Klinik Dasar",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Pelayanan Radiologi Klinik Khusus Puskesmas",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Pada Permenkes 24/2020: Pratama (X-ray dasar/mobile, dental, USG); Madya (+ CT Scan, fluoroskopi, mammografi, panoramik); Utama (+ MRI, C-arm, BMD — hanya di RS); Paripurna (+ DSA, kamera gamma/kedokteran nuklir & terapi).",
    "tip": "Pratama=X-ray/USG; Madya=+CT/Mammo/Fluoro; Utama=+MRI/C-arm/BMD; Paripurna=+DSA/Kamera Gamma."
  },
  {
    "code": "RAD26-UMUM-003",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Standar Profesi Radiografer (Kepmenkes 316/2020)",
    "regulationRef": "Kepmenkes No. HK.01.07/MENKES/316/2020 tentang Standar Profesi Radiografer",
    "difficulty": "HOTS",
    "stem": "Berdasarkan Kepmenkes Nomor HK.01.07/MENKES/316/2020 tentang Standar Profesi Radiografer, tugas pokok dan kewenangan profesional seorang Radiografer dalam pelayanan radiologi klinik adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengubah permintaan pemeriksaan radiologi tanpa konfirmasi dokter pengirim atau dokter spesialis radiologi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Melakukan tindakan pembedahan minor pada organ yang akan diperiksa",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Melaksanakan prosedur pemeriksaan radiodiagnostik, pencitraan medis, dan tindakan radioterapi sesuai standar operasional dengan menjamin mutu citra dan keselamatan radiasi, tanpa menegakkan diagnosis medis (ekspertise) secara mandiri",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Menegakkan diagnosis medis akhir dan menandatangani surat hasil ekspertise radiologi menggantikan dokter spesialis radiologi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Meresepkan obat antibiotik dan kortikosteroid intravena secara mandiri kepada pasien rawat jalan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Batas kewenangan tegas (Kepmenkes 316/2020 & SKKNI 237/2020): Radiografer bertanggung jawab atas prosedur teknis pencitraan, kualitas citra, jaminan mutu alat, dan keselamatan radiasi; pembacaan ekspertise/diagnosis medis adalah kewenangan dokter spesialis radiologi.",
    "tip": "Kewenangan Radiografer = teknik pemeriksaan, mutu citra, QA/QC, & proteksi radiasi (BUKAN menegakkan diagnosis medis/ekspertise!)."
  },
  {
    "code": "RAD26-UMUM-004",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Batas Kewenangan Etik: Permintaan Foto Tanpa Indikasi/Surat Pengantar",
    "regulationRef": "Kepmenkes No. 316/2020; Peraturan BAPETEN No. 4/2020",
    "difficulty": "HOTS",
    "stem": "Seorang kenalan datang langsung ke instalasi radiologi tanpa surat permintaan dokter dan meminta dilakukan foto rontgen toraks untuk mengecek kesehatannya sendiri. Berdasarkan asas justifikasi keselamatan radiasi dan Kode Etik Radiografer, sikap yang tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memberikan diskon tarif dan menyarankan foto seluruh tubuh sekalian",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Melakukan foto secara diam-diam di luar jam pelayanan tanpa pencatatan RIS",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Meminta pasien menandatangani surat pernyataan bebas tanggung jawab lalu langsung memfoto",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Menolak dengan sopan permintaan foto langsung tanpa surat rujukan/indikasi klinis dokter, serta menjelaskan risiko paparan radiasi pengion dan mengarahkannya berkonsultasi ke dokter terlebih dahulu",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Langsung melakukan eksposi foto toraks karena dosis radiasi toraks tergolong kecil",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Asas Justifikasi (PP 45/2023 & BAPETEN 4/2020) melarang paparan medik tanpa indikasi klinis yang sah dari dokter pengirim/dokter spesialis radiologi; manfaat diagnostik wajib melebihi risiko radiasi.",
    "tip": "Haram melakukan eksposi sinar-X tanpa surat permintaan/indikasi klinis dokter (Asas Justifikasi!)."
  },
  {
    "code": "RAD26-UMUM-005",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Kode Etik Radiografer & Penolakan Pengulangan Foto Tanpa Indikasi",
    "regulationRef": "Kepmenkes No. 316/2020; Kode Etik PARI",
    "difficulty": "HOTS",
    "stem": "Hasil citra radiografi ekstremitas yang baru Anda hasilkan telah memenuhi seluruh kriteria evaluasi anatomi, densitas, kontras, dan ketajaman yang diminta. Namun keluarga pasien meminta Anda memfoto ulang hanya karena ingin sudut gambar yang tampak lebih menarik untuk disimpan pribadi. Tindakan etis radiografer adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengulangi eksposi dengan menurunkan faktor eksposi hingga gambar gelap asal keluarga puas",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Mengabulkan permintaan keluarga demi kepuasan pelanggan rumah sakit",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Memarahi keluarga pasien di ruang pemeriksaan karena ikut campur urusan radiografer",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Menyerahkan hasil citra mentah pasien lain yang bentuk tulangnya lebih rapi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Menolak permintaan foto ulang secara edukatif dan ramah dengan menjelaskan bahwa citra sudah optimal untuk diagnosis dokter serta pengulangan tanpa indikasi medis melanggar prinsip ALARA dan menambah dosis radiasi tidak perlu pada pasien",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Setiap pengulangan eksposi harus memiliki justifikasi klinis nyata (misal anatomi terpotong/artefak berat yang menghalangi diagnosis); foto ulang tanpa indikasi melanggar etika keselamatan radiasi pasien.",
    "tip": "Tolak foto ulang tanpa indikasi medis -> jelaskan prinsip optimasi dosis (ALARA) secara santun."
  },
  {
    "code": "RAD26-UMUM-006",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Kewajiban STR & Registrasi Radiografer (UU 17/2023 & SE SDMK 2026)",
    "regulationRef": "UU No. 17/2023; SE Dirjen SDMK HK.02.02/F/4023/2026",
    "difficulty": "HOTS",
    "stem": "Pada seleksi CPNS Kemenkes 2026 (1.329 formasi Radiografer Terampil) dan regulasi UU Nomor 17 Tahun 2023 tentang Kesehatan, ketentuan terkait Surat Tanda Registrasi (STR) dan Surat Izin Praktik (SIP) bagi Radiografer adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Radiografer wajib memiliki STR aktif non-internsip saat melamar (sesuai SE Dirjen SDMK 2026); di bawah UU 17/2023 STR berlaku seumur hidup sementara SIP berlaku 5 tahun berbasis kecukupan SKP",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "STR Radiografer hanya berlaku 2 tahun dan harus diperpanjang lewat ujian ulang di BAPETEN",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Radiografer Terampil cukup memiliki sertifikat PPR tanpa perlu memiliki STR maupun SIP",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Radiografer termasuk jabatan non-klinis sehingga dibebaskan dari kewajiban kepemilikan STR",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "STR seumur hidup otomatis menghapus kewajiban memiliki SIP saat bekerja di rumah sakit",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "SE Dirjen SDMK HK.02.02/F/4023/2026 menetapkan Radiografer sebagai jabatan klinis wajib STR aktif; UU 17/2023 mengatur STR seumur hidup dan SIP berlaku 5 tahun dengan pemenuhan SKP.",
    "tip": "Radiografer = WAJIB STR (berlaku seumur hidup di UU 17/2023) + SIP berlaku 5 tahun!"
  },
  {
    "code": "RAD26-UMUM-007",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Komunikasi Efektif Radiografer: Skrining Pasien Wanita Usia Subur",
    "regulationRef": "Kepmenkes No. 316/2020; Peraturan BAPETEN No. 4/2020",
    "difficulty": "HOTS",
    "stem": "Sebelum melakukan pemeriksaan radiografi abdomen/pelvis atau CT Scan pada pasien perempuan usia subur (15–49 tahun), pertanyaan skrining keselamatan radiasi PALING WAJIB ditanyakan radiografer adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menanyakan apakah pasien sudah pernah melakukan pemeriksaan USG sebelumnya tanpa menanyakan kehamilan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Menanyakan kemungkinan kehamilan (HPHT / apakah sedang hamil atau terlambat haid), serta mengonfirmasi ulang kepada dokter pengirim/radiolog apabila pasien hamil atau ragu hamil",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Menanyakan golongan darah pasien saja sebelum memposisikan di meja pemeriksaan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Menanyakan status pendidikan terakhir dan pekerjaan suami pasien",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Langsung melakukan eksposi cepat tanpa bertanya agar pasien tidak merasa cemas",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Janin sangat radiosensitif (terutama trimester I minggu ke-8–15 organogenesis/SSP); skrining status kehamilan pada WUS sebelum paparan sinar-X wajib dilakukan dan didokumentasikan sesuai BAPETEN 4/2020.",
    "tip": "Pasien WUS (15–49 thn) -> WAJIB skrining kemungkinan kehamilan (HPHT) sebelum eksposi sinar-X!"
  },
  {
    "code": "RAD26-UMUM-008",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Komunikasi Efektif & Identifikasi Pasien (SKP 1 di Radiologi)",
    "regulationRef": "Permenkes No. 11/2017; Kepmenkes No. 316/2020",
    "difficulty": "HOTS",
    "stem": "Sebelum melakukan eksposi radiografi di ruang pemeriksaan, langkah verifikasi '3 Benar / Time Out Radiologi' yang wajib dilakukan radiografer adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memfoto kedua sisi ekstremitas kiri dan kanan sekaligus agar pasti tidak salah sisi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Cukup memanggil nama panggilan di ruang tunggu dan langsung memfoto bagian yang ditunjuk pasien",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Memverifikasi identitas pasien dengan pertanyaan terbuka minimal dua identitas (nama lengkap dan tanggal lahir/No RM) dicocokkan dengan gelang & surat permintaan, memastikan jenis pemeriksaan/proyeksi, dan memastikan sisi anatomi (kiri/kanan) yang tepat",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Langsung memasukkan data berdasarkan urutan tumpukan map di meja pendaftaran tanpa bertanya pada pasien",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Mencocokkan nomor kamar rawat inap dan nomor tempat tidur pasien saja",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Kesalahan pasien (wrong patient) dan kesalahan sisi anatomi (wrong site) adalah kejadian keselamatan fatal di radiologi; wajib verifikasi aktif minimal 2 identitas, pemeriksaan, dan sisi anatomi sebelum eksposi.",
    "tip": "Pra-eksposi wajib: Verifikasi 2 identitas terbuka + jenis pemeriksaan + sisi anatomi (L/R) + skrining hamil (WUS)."
  },
  {
    "code": "RAD26-UMUM-009",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Kerahasiaan Hasil Citra & Komunikasi Hasil Kritis",
    "regulationRef": "Kepmenkes No. 316/2020; Permenkes No. 11/2017",
    "difficulty": "HOTS",
    "stem": "Setelah melakukan foto toraks pasien IGD, radiografer melihat gambaran jelas pneumotoraks masif pada layar monitor, sementara pasien atau keluarga langsung mendesak menanyakan 'Apakah paru-paru saya bocor, Pak/Bu?'. Tindakan komunikasi profesional dan keselamatan pasien paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengirimkan foto layar monitor melalui pesan pribadi ke kenalan pasien",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Langsung menjelaskan diagnosis medis lengkap beserta rencana pemasangan selang dada kepada keluarga",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Membiarkan citra menunggu antrean bacaan rutin esok pagi agar tidak melampaui kewenangan dokter",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Tidak menyampaikan diagnosis medis langsung kepada keluarga (karena ekspertise wewenang dokter), namun segera melaporkan temuan kritis tersebut secara cepat kepada dokter radiologi/dokter jaga IGD agar pasien segera mendapat penanganan darurat",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Menjawab bahwa hasil foto terlihat normal saja supaya keluarga tidak panik",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Radiografer tidak menyampaikan diagnosis medis langsung ke pasien, tetapi WAJIB peka mengenali gambaran kritis (tension pneumothorax, pneumoperitoneum, perdarahan intrakranial CT) dan segera melakukan eskalasi cepat ke dokter radiologi/dokter penanggung jawab!",
    "tip": "Temuan kritis di monitor -> JANGAN diagnosis sendiri ke pasien, tapi SEGERA laporkan cepat ke dokter radiologi/IGD!"
  },
  {
    "code": "RAD26-UMUM-010",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Sistem Informasi Radiologi: Perbedaan RIS, PACS, dan DICOM",
    "regulationRef": "Kepmenkes No. 316/2020; Buku Manajemen Radiologi",
    "difficulty": "HOTS",
    "stem": "Dalam pengelolaan informasi radiologi digital modern di rumah sakit, fungsi tepat dari RIS (Radiology Information System), PACS (Picture Archiving and Communication System), dan standar DICOM secara berturut-turut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "PACS mengelola pembayaran kasir; RIS menyimpan gambar JPEG; DICOM adalah merek pesawat sinar-X",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Ketiganya merupakan nama generik perangkat pelindung timbal di dinding ruang radiologi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "RIS hanya dipakai pada radiologi film analog; PACS adalah alat ukur dosis radiasi pekerja",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "DICOM adalah sistem rekam medis kertas; RIS adalah software pengolah gambar 3D CT Scan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "RIS mengelola alur administrasi/penjadwalan/billing/pelaporan hasil; PACS menyimpan, mengarsipkan, dan mendistribusikan citra medis digital; DICOM adalah standar format komunikasi & pertukaran berkas citra medis antarmodalitas",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Integrasi HIS–RIS–PACS berbasis standar DICOM (Digital Imaging and Communications in Medicine) merupakan kompetensi Area Pengelolaan Informasi pada Kepmenkes 316/2020 dan materi pokok B/5457/2024.",
    "tip": "RIS = alur kerja/administrasi/laporan; PACS = arsip & distribusi gambar; DICOM = standar format & protokol citra medis."
  },
  {
    "code": "RAD26-UMUM-011",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Manajemen Logistik Radiologi: FEFO vs FIFO & Buffer Stock",
    "regulationRef": "Buku Manajemen Logistik Radiologi; B/5457/2024",
    "difficulty": "HOTS",
    "stem": "Dalam pengelolaan logistik media kontras intravena dan bahan habis pakai (BHP) di instalasi radiologi, metode pengeluaran barang yang paling wajib diterapkan untuk media kontras yang memiliki tanggal kedaluwarsa adalah ...",
    "options": [
      {
        "id": "A",
        "text": "FEFO (First Expired First Out — barang yang tanggal kedaluwarsanya lebih dekat dikeluarkan terlebih dahulu) disertai pemantauan suhu penyimpanan dan stok pengaman (buffer stock)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "LIFO (Last In First Out — barang yang paling baru datang dipakai paling awal)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Memesan media kontras baru hanya setelah stok di ruang pemeriksaan benar-benar habis nol",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Menyimpan media kontras di lemari pembeku (freezer −20°C) agar masa kedaluwarsanya bertambah",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Pengeluaran acak sesuai kemudahan jangkauan rak di gudang radiologi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Media kontras adalah sediaan farmasi dengan masa kedaluwarsa (ED) sehingga wajib dikelola dengan prinsip FEFO, disimpan pada suhu ruang terkendali sesuai brosur (bukan dibekukan; beberapa dipanaskan mendekati suhu tubuh 37°C sebelum injeksi untuk menurunkan viskositas), dan menjaga buffer stock.",
    "tip": "Logistik media kontras/BHP ber-ED = wajib FEFO (First Expired First Out) + buffer stock!"
  },
  {
    "code": "RAD26-UMUM-012",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Indikator Mutu Pelayanan Radiologi Klinik (Waktu Tunggu Hasil)",
    "regulationRef": "Standar Pelayanan Minimal (SPM) RS & Permenkes 24/2020",
    "difficulty": "HOTS",
    "stem": "Dalam Standar Pelayanan Minimal (SPM) Rumah Sakit untuk instalasi radiologi yang sering diujikan pada manajemen radiologi, batas standar waktu tunggu hasil pelayanan foto toraks konvensional (rawat jalan non-cito) serta batas maksimal kejadian kesalahan pemberian label/ekspertise secara berturut-turut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Waktu tunggu hasil <= 24 jam dan toleransi kesalahan identifikasi pasien sebesar 5%",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Waktu tunggu hasil <= 3 jam dan kejadian kesalahan pemberian hasil/identifikasi sebesar 0%",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Waktu tunggu hasil <= 7 hari kerja dan toleransi pengulangan foto 25%",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Tidak ada indikator mutu waktu tunggu maupun ketepatan identifikasi pada pelayanan radiologi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Waktu tunggu hasil <= 15 menit dan toleransi kesalahan identifikasi 2%",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Indikator mutu klasik SPM Radiologi: waktu tunggu hasil foto toraks <= 3 jam, ketepatan identifikasi/tidak adanya kesalahan penyerahan hasil = 100% (kesalahan 0%), dan angka penolakan/pengulangan citra (reject/repeat rate) ideal <= 5% (atau sesuai target mutu RS <= 2–5%).",
    "tip": "Hafal indikator mutu radiologi: Waktu tunggu foto toraks <= 3 jam | Kesalahan identifikasi = 0% | Reject rate <= 5%."
  },
  {
    "code": "RAD26-UMUM-013",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Pencatatan & Pelaporan Wajib Instalasi Radiologi (Permenkes 24/2020)",
    "regulationRef": "Permenkes No. 24/2020 tentang Pelayanan Radiologi Klinik",
    "difficulty": "HOTS",
    "stem": "Berdasarkan Permenkes Nomor 24 Tahun 2020, dokumen pencatatan dan pelaporan yang wajib dikelola secara tertib oleh fasilitas penyelenggara pelayanan radiologi klinik meliputi seluruh komponen berikut, KECUALI ...",
    "options": [
      {
        "id": "A",
        "text": "Hasil pemantauan dosis radiasi pekerja radiasi dan catatan dosis pasien (DRL)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Jumlah dan jenis pemeriksaan/tindakan radiologi yang dilaksanakan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Publikasi terbuka citra rontgen dan nama lengkap seluruh pasien di media sosial rumah sakit",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Kondisi peralatan dan jadwal/hasil Uji Kesesuaian pesawat sinar-X",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Dokumentasi kejadian insiden keselamatan pasien atau kecelakaan radiasi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Permenkes 24/2020 mewajibkan pencatatan volume tindakan, pemantauan dosis pekerja & pasien, jadwal/sertifikat Uji Kesesuaian, dan laporan insiden; mempublikasikan citra/identitas pasien ke media sosial melanggar kerahasiaan rekam medis.",
    "tip": "Waspadai kata 'KECUALI' — citra medis termasuk rekam medis yang mutlak rahasia."
  },
  {
    "code": "RAD26-UMUM-014",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Standar Prasarana Ruang Pemeriksaan Radiologi (Permenkes 24/2020)",
    "regulationRef": "Permenkes No. 24/2020; Peraturan BAPETEN No. 4/2020",
    "difficulty": "HOTS",
    "stem": "Sesuai persyaratan keselamatan bangunan dan prasarana ruang pemeriksaan pesawat sinar-X pada Permenkes 24/2020 dan Peraturan BAPETEN 4/2020, fasilitas wajib yang harus terpasang di pintu masuk ruang radiologi adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Kipas angin berkecepatan tinggi menghadap langsung ke pintu masuk terbuka",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Pintu kaca bening biasa tanpa lapisan timbal agar keluarga pasien dapat melihat langsung proses eksposi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "APAR berbahan air bertekanan tinggi khusus untuk memadamkan panel listrik tegangan tinggi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Pintu berlapis timbal (setara minimal 2 mm Pb), tanda bahaya radiasi (trefoil), poster peringatan kehamilan, dan lampu indikator merah menyala saat pesawat sinar-X sedang melakukan eksposi",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Tirai kain tipis berwarna hijau tanpa lampu tanda eksposi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Ruang sinar-X wajib memiliki perisai dinding (bata tebal/beton/timbal setara min. 2 mm Pb sesuai beban kerja & kVp), pintu berlapis Pb, kaca intip Pb (lead glass), tanda radiasi trefoil, peringatan bagi ibu hamil, serta lampu indikator merah di atas pintu saat eksposi. (Catatan: APAR ruang elektronik radiologi memakai CO2/clean agent/water mist aman listrik, BUKAN semprotan air biasa!).",
    "tip": "Pintu ruang X-ray wajib: lapis Pb (setara min. 2 mm Pb) + tanda trefoil + peringatan hamil + lampu merah saat eksposi!"
  },
  {
    "code": "RAD26-UMUM-015",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Pembagian Peran Tim Radiologi (Dokter Radiologi, Radiografer, Fisikawan Medik, PPR)",
    "regulationRef": "Permenkes No. 24/2020; Peraturan BAPETEN No. 4/2020",
    "difficulty": "HOTS",
    "stem": "Dalam tim keselamatan radiasi dan pelayanan radiologi klinik, personel yang memiliki tanggung jawab khusus melaksanakan kalibrasi/uji kendali mutu fisika, optimasi dosimetri pasien (DRL), serta perhitungan perisai ruang radiasi adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Perawat poliklinik umum",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Analis laboratorium patologi klinik",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Tenaga administrasi loket pendaftaran",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Petugas sanitasi lingkungan umum",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Fisikawan Medik",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Pembagian peran profesional (PMK 24/2020 & BAPETEN 4/2020): Dokter Sp.Rad (justifikasi & ekspertise); Radiografer (teknik pencitraan, mutu citra, proteksi pasien); Fisikawan Medik (dosimetri, QC fisika, optimasi DRL, perhitungan shielding); PPR (pengawasan kepatuhan program proteksi radiasi & pelaporan ke BAPETEN); Elektromedis (pemeliharaan/perbaikan alat).",
    "tip": "Kenali peran tiap profesi tim radiologi: Sp.Rad, Radiografer, Fisikawan Medik, PPR, Elektromedis."
  },
  {
    "code": "RAD26-UMUM-016",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Manajemen Pengelolaan Penanda Anatomi (Marker R/L)",
    "regulationRef": "Standar Mutu Radiografi (Bontrager / Merrill); SKKNI 237/2020",
    "difficulty": "HOTS",
    "stem": "Mengapa penempatan penanda anatomi timbal fisik ('R' atau 'L') pada reseptor citra SEBELUM eksposi jauh lebih dianjurkan secara medikolegal dibandingkan hanya menambahkan label teks digital pasca-eksposi?",
    "options": [
      {
        "id": "A",
        "text": "Karena marker fisik timbal terekam permanen langsung pada berkas sinar-X primer sehingga mencegah risiko kesalahan sisi (wrong-side error) akibat kelalaian input pasca-pemrosesan dan memiliki kekuatan bukti hukum lebih tinggi",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "Karena sistem DR/CR modern tidak memiliki fitur penulisan teks digital",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Karena marker timbal berfungsi menurunkan dosis radiasi pasien hingga 50%",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Karena marker fisik hanya digunakan apabila pasien tidak bisa berbicara",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Karena teks digital selalu menghapus gambar tulang di sekitarnya",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Dalam standar Bontrager/Merrill dan aspek medikolegal, penempatan radiopaque lead marker (R/L) sebelum eksposi di luar area anatomi penting wajib dilakukan guna mencegah kesalahan sisi (terutama pada kasus dekstrokardia/situs inversus atau ekstremitas simetris).",
    "tip": "Lead marker (R/L) fisik sebelum eksposi = standar emas medikolegal pencegahan wrong-side error!"
  },
  {
    "code": "RAD26-UMUM-017",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Persiapan Pasien Non-Kooperatif / Pediatrik Secara Etis",
    "regulationRef": "Kepmenkes No. 316/2020; Peraturan BAPETEN No. 4/2020",
    "difficulty": "HOTS",
    "stem": "Ketika melakukan pemeriksaan foto toraks pada balita usia 2 tahun yang rewel dan harus dipegangi agar tidak bergerak selama eksposi, siapa yang PALING TEPAT memegangi (imobilisasi) anak tersebut sesuai prinsip proteksi radiasi?",
    "options": [
      {
        "id": "A",
        "text": "Radiografer itu sendiri yang berdiri langsung di samping tabung sinar-X tanpa apron agar cepat selesai",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Alat imobilisasi mekanis terlebih dahulu bila memungkinkan; jika tetap perlu dipegangi manusia, mintalah orang tua/pendamping dewasa yang TIDAK SEDANG HAMIL setelah dipakaikan apron timbal (Pb) dan pelindung tiroid/sarung tangan Pb",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Mahasiswa magang radiologi secara bergantian pada setiap pasien anak sepanjang hari",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Langsung melakukan eksposi meski anak terus bergerak kuat lalu mengulangnya 5 kali hingga tajam",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Ibu pasien yang sedang hamil trimester pertama karena anak paling tenang bersamanya",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Prinsip proteksi radiasi pediatrik (BAPETEN 4/2020): (1) Alat imobilisasi mekanis (Pigg-O-Stat/sandbag/tape) prioritas utama; (2) Jika perlu dipegangi, gunakan pendamping dewasa (bukan pekerja radiasi dan BUKAN wanita hamil!) dengan APD lengkap (apron Pb minimal 0,25–0,5 mm Pb + thyroid shield) dan jauhi berkas primer!",
    "tip": "Imobilisasi anak: Alat mekanis -> Pendamping dewasa TIDAK hamil memakai apron Pb (JANGAN pekerja radiasi rutin!)."
  },
  {
    "code": "RAD26-UMUM-018",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 1 - Area Kompetensi Standar Profesi Radiografer (Kepmenkes 316/2020)",
    "regulationRef": "Kepmenkes No. HK.01.07/MENKES/316/2020",
    "difficulty": "HOTS",
    "stem": "Dalam Kepmenkes Nomor HK.01.07/MENKES/316/2020 tentang Standar Profesi Radiografer, area kompetensi yang mencakup pemanfaatan Radiology Information System (RIS), pengarsipan data radiologi digital, dan manajemen keamanan informasi pasien adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Area Keterampilan Fisika Nuklir Murni",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Area Mawas Diri dan Pengembangan Diri",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Area Pengelolaan Informasi",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Area Profesionalitas yang Luhur",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Area Pemberdayaan Ekonomi Masyarakat",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Kepmenkes 316/2020 menguraikan area kompetensi utama Radiografer meliputi Profesionalitas yang Luhur, Mawas Diri & Pengembangan Diri, Komunikasi Efektif, Pengelolaan Informasi (RIS/PACS/pengarsipan), Landasan Ilmiah Ilmu Teknik Radiologi, Keterampilan Teknik Radiologi, serta Pengelolaan Pelayanan Radiologi.",
    "tip": "RIS, PACS, dan pengarsipan data citra masuk pada Area Pengelolaan Informasi (Kepmenkes 316/2020)."
  },
  {
    "code": "RAD26-KHS-001",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Tiga Prinsip Utama Proteksi Radiasi (PP 45/2023 & BAPETEN 4/2020)",
    "regulationRef": "PP No. 45/2023 (Menggantikan PP 33/2007); Peraturan BAPETEN No. 4/2020",
    "difficulty": "HOTS",
    "stem": "Berdasarkan PP Nomor 45 Tahun 2023 tentang Keselamatan Radiasi Pengion dan Peraturan BAPETEN Nomor 4 Tahun 2020, tiga asas fundamental proteksi radiasi terhadap paparan medik maupun paparan kerja adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Sterilisasi, Disinfeksi, dan Dekontaminasi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Waktu, Jarak, dan Perisai (tiga prinsip pengendalian paparan eksternal)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Identifikasi, Verifikasi, dan Dokumentasi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Justifikasi (manfaat > risiko), Optimasi / ALARA (dosis serendah mungkin yang dapat dicapai), dan Limitasi Dosis (penerapan Nilai Batas Dosis / NBD — khusus pekerja & masyarakat, TIDAK berlaku untuk pasien medik)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Kolimasi, Filtrasi, dan Grid",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Hati-hati membedakan dua trio wajib! (1) 3 Asas Proteksi Radiasi (ICRP/PP 45/2023): Justifikasi, Optimasi (ALARA), Limitasi (NBD tidak berlaku untuk pasien, pasien memakai DRL/Tingkat Panduan Diagnostik!); (2) 3 Faktor Pengendalian Paparan Eksternal: Waktu (sesingkat mungkin), Jarak (sejauh mungkin), dan Perisai/Shielding.",
    "tip": "3 Asas Proteksi = Justifikasi, Optimasi (ALARA), Limitasi (NBD tidak berlaku bagi pasien — pasien pakai DRL!)."
  },
  {
    "code": "RAD26-KHS-002",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Nilai Batas Dosis (NBD) Pekerja Radiasi (PP 45/2023 & BAPETEN 4/2020)",
    "regulationRef": "PP No. 45/2023; Peraturan BAPETEN No. 4/2020",
    "difficulty": "HOTS",
    "stem": "Sesuai PP Nomor 45 Tahun 2023 dan Peraturan BAPETEN Nomor 4 Tahun 2020, Nilai Batas Dosis (NBD) dosis efektif bagi PEKERJA RADIASI adalah ...",
    "options": [
      {
        "id": "A",
        "text": "500 mSv per tahun untuk dosis efektif seluruh tubuh",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "100 mSv per tahun rata-rata 5 tahun dan maksimal 200 mSv dalam 1 tahun",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "1 mSv per tahun dalam 1 tahun tertentu",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "6 mSv per tahun untuk seluruh pekerja radiasi dewasa",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Rata-rata 20 mSv per tahun dalam periode 5 tahun berturut-turut, dan tidak boleh melebihi 50 mSv dalam 1 tahun tertentu",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Tabel NBD BAPETEN/PP 45/2023 WAJIB HAFAL MATI: Pekerja Radiasi -> Dosis efektif 20 mSv/thn rata-rata 5 thn (maks 50 mSv/1 thn tertentu); Lensa mata 20 mSv/thn rata-rata 5 thn (maks 50 mSv/1 thn); Kulit/tangan/kaki 500 mSv/thn. Siswa/magang 16–18 thn -> efektif 6 mSv/thn. Masyarakat umum -> efektif 1 mSv/thn.",
    "tip": "NBD Pekerja Radiasi: Efektif 20 mSv/thn (rata2 5 thn), maks 50 mSv/1 thn; Lensa mata 20 mSv/thn; Tangan/kaki/kulit 500 mSv/thn!"
  },
  {
    "code": "RAD26-KHS-003",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - NBD Lensa Mata Pekerja & NBD Masyarakat Umum (PP 45/2023)",
    "regulationRef": "PP No. 45/2023; Peraturan BAPETEN No. 4/2020",
    "difficulty": "HOTS",
    "stem": "Pembaruan penting standar keselamatan radiasi (ICRP 118, BAPETEN 4/2020, dan PP 45/2023) menurunkan drastis batas dosis ekivalen lensa mata pekerja radiasi dari angka lama 150 mSv/tahun guna mencegah katarak radiasi. NBD dosis ekivalen lensa mata pekerja radiasi dan NBD dosis efektif anggota masyarakat umum secara berturut-turut kini adalah ...",
    "options": [
      {
        "id": "A",
        "text": "20 mSv/tahun rata-rata 5 tahun (maks. 50 mSv dalam 1 tahun) untuk lensa mata pekerja, dan 1 mSv/tahun untuk dosis efektif masyarakat umum",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "50 mSv/tahun tetap untuk lensa mata pekerja dan 10 mSv/tahun untuk masyarakat umum",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "150 mSv/tahun untuk lensa mata pekerja dan 5 mSv/tahun untuk masyarakat umum",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "500 mSv/tahun untuk lensa mata pekerja dan 20 mSv/tahun untuk masyarakat umum",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "1 mSv/tahun untuk lensa mata pekerja dan 15 mSv/tahun untuk masyarakat umum",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Jangan terjebak buku lama (150 mSv)! Sejak BAPETEN 4/2020 dan PP 45/2023, NBD lensa mata pekerja turun menjadi 20 mSv/thn rata-rata 5 tahun (maks 50 mSv/1 thn), sedangkan NBD masyarakat umum adalah dosis efektif 1 mSv/thn (lensa mata masyarakat 15 mSv/thn, kulit masyarakat 50 mSv/thn).",
    "tip": "Update wajib: Lensa mata pekerja = 20 mSv/thn (bukan lagi 150 mSv!); Masyarakat umum = 1 mSv/thn!"
  },
  {
    "code": "RAD26-KHS-004",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Batas Dosis Pekerja Radiasi Hamil & Siswa Magang",
    "regulationRef": "PP No. 45/2023; Peraturan BAPETEN No. 4/2020",
    "difficulty": "HOTS",
    "stem": "Seorang radiografer perempuan melaporkan secara resmi kepada PPR/pimpinan bahwa dirinya sedang hamil. Berdasarkan ketentuan keselamatan radiasi BAPETEN, batas dosis bagi janin sejak kehamilan dinyatakan hingga kelahiran serta batas dosis efektif bagi mahasiswa magang radiologi usia 16–18 tahun secara berturut-turut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Pekerja radiasi hamil wajib langsung diberhentikan dari pekerjaannya",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Maksimal 1 mSv bagi janin hingga kelahiran (setara batas masyarakat), dan 6 mSv/tahun bagi mahasiswa/peserta magang usia 16–18 tahun",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "20 mSv bagi janin dan 20 mSv/tahun bagi mahasiswa magang usia 16–18 tahun",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "10 mSv bagi janin dan 50 mSv/tahun bagi mahasiswa magang",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "50 mSv bagi janin dan 15 mSv/tahun bagi mahasiswa magang",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Pekerja radiasi hamil tetap dapat bekerja dengan modifikasi tugas agar dosis pada permukaan perut/janin tidak melebihi 1 mSv selama sisa kehamilan (dan tidak ditugaskan di area intervensi/fluoroskopi dosis tinggi); mahasiswa magang usia 16–18 tahun memiliki NBD efektif 6 mSv/tahun.",
    "tip": "Janin pekerja hamil <= 1 mSv (setara masyarakat); Magang usia 16–18 thn = 6 mSv/thn."
  },
  {
    "code": "RAD26-KHS-005",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Diagnostic Reference Level (DRL) / Tingkat Panduan Diagnostik",
    "regulationRef": "Peraturan BAPETEN No. 4/2020; Keputusan Kepala BAPETEN tentang I-DRL",
    "difficulty": "HOTS",
    "stem": "Mengapa Nilai Batas Dosis (NBD) TIDAK diterapkan kepada pasien yang menjalani pemeriksaan radiologi diagnostik, dan instrumen apa yang digunakan sebagai gantinya untuk optimasi dosis pasien?",
    "options": [
      {
        "id": "A",
        "text": "Karena pasien tidak terpengaruh oleh efek biologis radiasi pengion",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Sebagai gantinya digunakan batas mutlak 1 mSv maksimal per pasien seumur hidup",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Karena NBD dapat membatasi manfaat medis yang diperlukan untuk menyelamatkan nyawa/menegakkan diagnosis pasien; sebagai gantinya digunakan Tingkat Panduan Diagnostik (Diagnostic Reference Level / DRL — seperti ESD/INAK pada radiografi & CTDIvol/DLP pada CT Scan)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Karena pasien selalu mengenakan apron timbal menutupi seluruh tubuh termasuk organ yang difoto",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Karena dosis pasien sepenuhnya digabungkan ke dalam kartu dosis TLD radiografer",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "NBD tidak berlaku untuk paparan medik pasien. Optimasi paparan medik memakai DRL (Indonesian DRL / Si-INTAN BAPETEN): jika dosis tipikal melebihi DRL, dilakukan audit/evaluasi teknik & alat tanpa mengurangi kualitas diagnostik citra.",
    "tip": "Pasien = TIDAK pakai NBD, melainkan pakai DRL (Diagnostic Reference Level — Si-INTAN BAPETEN)!"
  },
  {
    "code": "RAD26-KHS-006",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Hukum Kuadrat Terbalik (Inverse Square Law — Hitungan Proteksi)",
    "regulationRef": "Fisika Proteksi Radiasi; FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pada saat pemeriksaan radiografi mobile di ruang ICU, laju paparan radiasi terukur sebesar 80 mR pada jarak 100 cm dari sumber radiasi. Apabila perawat atau radiografer mundur menjauh hingga jarak 200 cm dari sumber (2 kali lipat jarak semula), besar paparan radiasi yang diterima menjadi ...",
    "options": [
      {
        "id": "A",
        "text": "320 mR (meningkat 4 kali semula)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "40 mR (berkurang menjadi 1/2 kali semula)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "160 mR (meningkat 2 kali semula)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "20 mR (berkurang menjadi 1/4 kali semula)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "10 mR (berkurang menjadi 1/8 kali semula)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Hukum Kuadrat Terbalik (Inverse Square Law): I2 = I1 × (d1 / d2)² = 80 × (100 / 200)² = 80 × (1/2)² = 80 × 1/4 = 20 mR. Menggandakan jarak menurunkan paparan hingga seperempat (75% berkurang)!",
    "tip": "Inverse Square Law: Jarak ×2 -> Paparan turun jadi 1/4! Jarak ×3 -> Paparan turun jadi 1/9!"
  },
  {
    "code": "RAD26-KHS-007",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Efek Biologis Radiasi: Deterministik vs Stokastik",
    "regulationRef": "Radiobiologi & Proteksi Radiasi; PP 45/2023",
    "difficulty": "HOTS",
    "stem": "Perbedaan mendasar antara Efek Deterministik (reaksi jaringan, seperti eritema kulit, katarak, sterilitas) dan Efek Stokastik (seperti karsinogenesis/kanker dan efek genetik) akibat paparan radiasi pengion adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Efek deterministik hanya terjadi pada dosis sangat rendah (<0,1 mSv), sedangkan efek stokastik hanya pada dosis radioterapi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Efek stokastik memiliki dosis ambang tinggi, sedangkan efek deterministik tidak memiliki dosis ambang",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Efek deterministik tidak dapat dicegah oleh Nilai Batas Dosis (NBD)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Keparahan kanker (efek stokastik) ditentukan langsung oleh besar kecilnya dosis radiasi yang diterima",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Efek deterministik memiliki dosis ambang (threshold) dan tingkat keparahannya meningkat seiring dosis, sedangkan efek stokastik TIDAK memiliki dosis ambang dan probabilitas (peluang) kejadiannya meningkat seiring dosis",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Kunci radiobiologi FR wajib hafal: Deterministik (punya dosis ambang, keparahan naik sesuai dosis -> dicegah dgn NBD); Stokastik (tanpa dosis ambang/LNT, peluang/probabilitas naik sesuai dosis, keparahan tidak bergantung dosis -> ditekan dgn ALARA).",
    "tip": "Deterministik = ADA ambang + KEPARAHAN naik dgn dosis; Stokastik = TANPA ambang + PELUANG naik dgn dosis!"
  },
  {
    "code": "RAD26-KHS-008",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Hukum Bergonie & Tribondeau (Radiosensitivitas Sel)",
    "regulationRef": "Radiobiologi Radiologi; FR Langganan",
    "difficulty": "HOTS",
    "stem": "Berdasarkan Hukum Bergonie dan Tribondeau mengenai radiosensitivitas sel/jaringan tubuh manusia terhadap radiasi pengion, kelompok sel yang PALING RADIOSENSITIF (paling peka terhadap kerusakan radiasi) adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Sel yang aktif membelah cepat, masih muda/belum terdiferensiasi matang, dan beraktivitas metabolik tinggi (seperti limfosit, sumsum tulang/sel hematopoietik, sel epitel usus, dan sel gonad/janin)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "Sel saraf dewasa (neuron) dan sel otot rangka dewasa yang sudah terdiferensiasi penuh dan tidak membelah",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Sel eritrosit matang yang tidak memiliki inti sel",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Sel tulang kortikal padat dewasa dan sel tulang rawan matur",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Sel jaringan ikat fibrosa tua yang laju pembelahannya sangat lambat",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Hukum Bergonie–Tribondeau: semakin tinggi laju mitosis, semakin panjang masa pembelahan ke depan, dan semakin rendah tingkat diferensiasi sel, semakin tinggi radiosensitivitasnya (limfosit & spermatogonia/ovum/sumsum tulang paling sensitif; neuron & otot paling radioresisten).",
    "tip": "Paling sensitif radiasi = cepat membelah & belum matang (limfosit, sumsum tulang, gonad, janin); Paling tahan = neuron & otot."
  },
  {
    "code": "RAD26-KHS-009",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Dosimeter Perorangan Pekerja Radiasi (TLD / OSL) & Posisi Pemakaian",
    "regulationRef": "Peraturan BAPETEN No. 4/2020; K3 Radiologi",
    "difficulty": "HOTS",
    "stem": "Ketika radiografer bertugas di ruang fluoroskopi/C-arm sambil mengenakan apron timbal (Pb) dan hanya dibekali SATU buah dosimeter perorangan (TLD/OSL badge), di manakah posisi pemasangan TLD yang paling benar untuk memperkirakan dosis efektif seluruh tubuh?",
    "options": [
      {
        "id": "A",
        "text": "Disimpan di dalam loker ruang ganti supaya TLD tidak terkena radiasi hambur",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Di bagian dada/pinggang DI BAWAH (di dalam) apron timbal; atau bila dibekali dua TLD, satu di bawah apron (dada/pinggang) dan satu lagi di luar apron pada kerah/leher (dekat tiroid & lensa mata)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Dipinjamkan bergantian kepada seluruh mahasiswa magang dan perawat ruangan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Ditempelkan di bagian luar sepatu bot agar mudah terbaca",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Diletakkan di dalam saku celana belakang bersama ponsel selama tidak bertugas",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Satu TLD/OSL pekerja radiasi wajib dipakai secara personal (tidak boleh dipinjamkan!), tidak boleh dibawa pulang/terkena panas berlebih, dan bila memakai apron dengan 1 badge dipasang di dada/pinggang DI DALAM apron (atau sesuai protokol 2-badge: dalam apron + luar kerah leher untuk estimasi dosis lensa mata/tiroid).",
    "tip": "TLD = personal (haram dipinjamkan!), evaluasi berkala (bulanan/3 bulanan); 1 badge = di dalam apron; 2 badge = dalam apron + luar kerah."
  },
  {
    "code": "RAD26-KHS-010",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Daerah Pengendalian vs Daerah Supervisi (BAPETEN 4/2020)",
    "regulationRef": "Peraturan BAPETEN No. 4/2020; PP No. 45/2023",
    "difficulty": "HOTS",
    "stem": "Dalam pembagian daerah kerja radiasi berdasarkan potensi paparan di instalasi radiologi (BAPETEN 4/2020), ruang pemeriksaan sinar-X tempat pesawat beroperasi yang berpotensi menerima dosis > 3/10 NBD pekerja radiasi (atau > 6 mSv/tahun) dan memerlukan tindakan proteksi khusus serta pembatasan akses ketat diklasifikasikan sebagai ...",
    "options": [
      {
        "id": "A",
        "text": "Daerah Isolasi Tekanan Negatif",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Daerah Zona Steril Bedah",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Daerah Pengendalian (Controlled Area)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Daerah Supervisi (Supervised Area — potensi 1–6 mSv/tahun, misal ruang operator di balik kaca Pb)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Daerah Bebas / Publik (potensi < 1 mSv/tahun, misal ruang tunggu umum)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Pembagian daerah kerja BAPETEN: Daerah Pengendalian (Controlled Area: >3/10 NBD atau >6 mSv/thn -> ruang pemeriksaan X-ray/CT/cathlab); Daerah Supervisi (Supervised Area: antara batas masyarakat 1 mSv s.d. 3/10 NBD 6 mSv/thn -> ruang konsol operator); Daerah Publik (<1 mSv/thn -> ruang tunggu).",
    "tip": "Ruang pemeriksaan X-ray = Daerah Pengendalian (>6 mSv/thn); Ruang konsol operator = Daerah Supervisi (1–6 mSv/thn)."
  },
  {
    "code": "RAD26-KHS-011",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Uji Kesesuaian Pesawat Sinar-X (Peraturan BAPETEN No. 2/2022)",
    "regulationRef": "Peraturan BAPETEN No. 2/2022 (Perubahan BAPETEN No. 2/2018)",
    "difficulty": "HOTS",
    "stem": "Berdasarkan Peraturan BAPETEN Nomor 2 Tahun 2022 tentang Uji Kesesuaian Pesawat Sinar-X Radiologi Diagnostik dan Intervensional, tujuan utama serta tiga kategori status hasil Uji Kesesuaian pesawat sinar-X yang ditetapkan oleh BAPETEN adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menentukan harga jual pesawat bekas; dengan status Baru, Layak Pakai, dan Lelang",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Mengukur tingkat kepuasan pasien; dengan status Sangat Baik, Baik, dan Cukup",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Memeriksa kelengkapan berkas BPJS; dengan status Lulus, Pending, dan Ditolak",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Memastikan pesawat sinar-X dalam kondisi andal dan aman bagi pasien/pekerja; dengan tiga status hasil: Andal, Andal dengan Perbaikan, dan Tidak Andal",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Menghitung jumlah pasien per hari; dengan status Rendah, Sedang, dan Tinggi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Peraturan BAPETEN No. 2/2022 (perubahan 2/2018) mengatur 3 kategori hasil Uji Kesesuaian (oleh Lembaga Uji Kesesuaian/LUK): (1) Andal (sertifikat berlaku 4 tahun untuk radiografi umum/CT/dental, 3 tahun untuk fluoroskopi/intervensional/mamografi), (2) Andal dengan Perbaikan (perbaikan maks. 3 bulan), dan (3) Tidak Andal (dilarang dioperasikan hingga perbaikan & uji ulang lolos!).",
    "tip": "BAPETEN 2/2022 Uji Kesesuaian: Andal | Andal dengan Perbaikan | Tidak Andal (dilarang beroperasi!)."
  },
  {
    "code": "RAD26-KHS-012",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Parameter Wajib Uji Kesesuaian Pesawat Sinar-X Radiografi Umum",
    "regulationRef": "Peraturan BAPETEN No. 2/2022",
    "difficulty": "HOTS",
    "stem": "Parameter teknis utama yang diuji oleh Penguji Berkualifikasi saat melaksanakan Uji Kesesuaian pada pesawat sinar-X radiografi umum sesuai Peraturan BAPETEN Nomor 2 Tahun 2022 meliputi ...",
    "options": [
      {
        "id": "A",
        "text": "Kecepatan internet PACS, resolusi monitor kantor administrasi, dan warna cat dinding ruang tunggu",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Kualitas transduser piezoelektrik dan ketebalan gel akustik",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Kadar pH larutan developer manual dan kelembapan gudang arsip kertas",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Kekuatan medan magnet Tesla dan frekuensi gelombang radio",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Kolimasi (iluminasi, kesesuaian berkas cahaya dengan berkas sinar-X, ketegaklurusan), generator dan tabung (akurasi kVp, akurasi waktu, linearitas & reproduksibilitas keluaran radiasi, kualitas berkas/HVL), kebocoran wadah tabung, dan AEC (bila ada)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Lima kelompok parameter uji kesesuaian pesawat sinar-X (BAPETEN 2/2022): (1) Kolimasi, (2) Generator & Tabung (kVp, waktu, linearitas, reproduksibilitas, HVL), (3) Kebocoran wadah tabung (<= 1 mGy/jam pada jarak 1 m), (4) AEC (Automatic Exposure Control), dan (5) Kualitas citra (khusus modalitas tertentu).",
    "tip": "Parameter Uji Kesesuaian X-ray: Kolimasi + Generator/Tabung (kVp, waktu, HVL, linearitas, reproduksibilitas) + Kebocoran wadah tabung (<=1 mGy/jam @1m)."
  },
  {
    "code": "RAD26-KHS-013",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Perawatan & Evaluasi Apron Timbal (Pb) di Radiologi",
    "regulationRef": "Peraturan BAPETEN No. 4/2020; K3 Radiologi",
    "difficulty": "HOTS",
    "stem": "Agar lembaran pelindung timbal (Pb) di dalam apron proteksi radiasi tidak cepat retak atau patah sehingga menimbulkan kebocoran radiasi, tata cara penyimpanan dan pemeriksaan rutin apron yang benar adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Digantung lurus pada gantungan khusus (hanger apron) atau dibentangkan datar—TIDAK BOLEH dilipat atau ditumpuk sembarangan—serta diperiksa integritasnya secara berkala (minimal setahun sekali) melalui inspeksi fisik dan fluoroskopi/radiografi",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "Dijemur langsung di bawah terik matahari lalu ditekuk di sandaran kursi besi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Tidak perlu pernah diperiksa lagi selama kain pelapis luarnya belum sobek",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Dilipat rapi empat bagian lalu dimasukkan ke dalam laci meja operator agar hemat ruang",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Dicuci menggunakan mesin cuci putar berkecepatan tinggi dengan pemutih klorin setiap hari",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Melipat apron Pb menyebabkan retakan mikro (cracks) pada lembaran timbal internal yang tidak terlihat dari luar; wajib digantung pada hanger khusus dan dilakukan uji integritas radiografi/fluoroskopi berkala (ketebalan Pb standar radiografi umum min. 0,25–0,5 mm Pb).",
    "tip": "Apron Pb = HARAM dilipat! Wajib gantung pada hanger khusus + cek fluoroskopi/X-ray berkala."
  },
  {
    "code": "RAD26-KHS-014",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Peran Kolimasi & Filtrasi dalam Menurunkan Dosis Pasien",
    "regulationRef": "Fisika Radiodiagnostik & Proteksi Radiasi (Bushong / Bontrager)",
    "difficulty": "HOTS",
    "stem": "Bagaimana pengaruh pengaturan kolimasi (pembatasan luas lapangan penyinaran persis pada objek anatomi yang diperiksa) terhadap dosis radiasi pasien dan kualitas citra radiografi?",
    "options": [
      {
        "id": "A",
        "text": "Dapat digantikan sepenuhnya oleh pemotongan gambar digital (electronic cropping) setelah eksposi tanpa mengurangi dosis pasien",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Menurunkan volume jaringan tubuh yang teriradiasi (menurunkan dosis pasien) SEKALIGUS mengurangi radiasi hambur (scatter) sehingga meningkatkan kontras dan kualitas citra",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Hanya memperindah bingkai tepi citra tanpa berpengaruh terhadap dosis maupun radiasi hambur",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Meningkatkan dosis radiasi pasien dan menurunkan kontras citra karena lapangan makin sempit",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Menghilangkan kebutuhan pengaturan kVp dan mAs pada konsol pesawat sinar-X",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Jebakan modern di era DR/CR! Electronic cropping/shuttering pasca-eksposi hanya memotong gambar di layar TANPA mengurangi dosis pasien maupun radiasi hambur; kolimasi fisik SEBELUM eksposi wajib dilakukan untuk menekan dosis sekaligus menaikkan kontras citra!",
    "tip": "Kolimasi fisik sebelum eksposi = dosis turun + scatter turun + kontras naik! (Electronic cropping TIDAK menurunkan dosis!)."
  },
  {
    "code": "RAD26-KHS-015",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Fungsi Filtrasi Total & Half-Value Layer (HVL)",
    "regulationRef": "Fisika Radiodiagnostik (Bushong); Peraturan BAPETEN 2/2022",
    "difficulty": "HOTS",
    "stem": "Fungsi utama filtrasi total (filtrasi inheren + filtrasi tambahan aluminium minimal 2,5 mm Al ekuivalen untuk pesawat >70 kVp) yang dipasang pada keluaran tabung sinar-X adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyerap seluruh foton berenergi tinggi agar sinar-X tidak menembus tubuh pasien",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Menghasilkan radiasi hambur Compton lebih banyak ke arah detektor",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Menyerap foton sinar-X berenergi rendah (sinar-X lunak) yang tidak berguna membentuk citra dan hanya menambah dosis kulit pasien, sehingga menaikkan energi rata-rata berkas (beam hardening)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Menurunkan ketajaman citra dan memperbesar magnifikasi geometri",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Menggantikan fungsi grid anti-hambur pada pemeriksaan abdomen",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Filtrasi total (min. 2,5 mm Al ekuivalen pada >70 kVp) menyaring foton energi rendah yang hanya terserap di kulit pasien (menurunkan dosis kulit/ESD secara drastis) dan meningkatkan kualitas/daya tembus rata-rata berkas (diukur lewat parameter HVL).",
    "tip": "Filtrasi = serap foton energi rendah (lunak) -> turunkan dosis kulit pasien & keraskan berkas (HVL)."
  },
  {
    "code": "RAD26-KHS-016",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Keselamatan Radiasi pada Pemeriksaan Mobile X-Ray (Ruang Rawat/ICU)",
    "regulationRef": "Peraturan BAPETEN No. 4/2020; K3 Radiologi",
    "difficulty": "HOTS",
    "stem": "Saat radiografer mengoperasikan pesawat sinar-X mobile di ruang ICU untuk pasien yang tidak dapat dipindahkan, langkah proteksi radiasi wajib bagi operator, staf ruangan, dan pasien di tempat tidur sebelah adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Meminta seluruh perawat ICU tetap berdiri tepat di samping tempat tidur pasien tanpa apron selama eksposi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Menggunakan faktor eksposi kVp serendah mungkin dan mAs setinggi mungkin tanpa kolimasi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Memegang kaset DR dengan tangan telanjang operator saat eksposi berlangsung",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Memberi aba-aba jelas sebelum eksposi, memastikan staf/pengunjung menjauh minimal 2 meter atau keluar ruangan, mengenakan apron Pb bagi operator/staf yang terpaksa bertahan, menggunakan kabel tombol eksposi sepanjang >=2 meter (berdiri sejauh mungkin di sudut 90°–135° dari berkas hambur), serta membatasi kolimasi tepat pada objek",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Mengarahkan berkas primer sinar-X mendatar ke arah tempat tidur pasien di sebelahnya",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Pada mobile X-ray (tanpa dinding Pb permanen), pengendalian jarak (>=2 m dengan kabel eksposi panjang), peringatan jelas ke staf sekitar, apron Pb, arah berkas menjauhi pasien sebelah, dan kolimasi ketat adalah kunci keselamatan BAPETEN 4/2020.",
    "tip": "Mobile X-ray = aba-aba keras + jarak >=2 meter + apron Pb + kolimasi ketat + jangan arahkan berkas ke bed lain."
  },
  {
    "code": "RAD26-KHS-017",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Prinsip Proteksi Radiasi pada Fluoroskopi / C-Arm",
    "regulationRef": "Peraturan BAPETEN No. 4/2020; Fisika Proteksi Radiasi",
    "difficulty": "HOTS",
    "stem": "Untuk meminimalkan dosis radiasi kulit pasien sekaligus menekan paparan radiasi hambur ke mata dan tubuh operator pada penggunaan C-arm fluoroskopi di kamar operasi, posisi tabung sinar-X (X-ray tube) dan penguat citra/detektor yang PALING TEPAT adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menginjak pedal fluoroskopi kontinu terus-menerus selama 30 menit penuh tanpa jeda",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Memakai mode magnifikasi tinggi secara terus-menerus sejak awal prosedur",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Menjauhkan detektor sejauh mungkin dari tubuh pasien agar lapangan pandang melebar",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Tabung sinar-X diletakkan sedekat mungkin di atas permukaan tubuh pasien (overtable) dan detektor jauh di bawah meja",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Tabung sinar-X diletakkan DI BAWAH meja operasi (undertable tube) dan detektor/Image Intensifier sedekat mungkin DI ATAS tubuh pasien, menggunakan fluoroskopi pulsa (pulsed fluoroscopy) serta mode last-image hold",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Meletakkan tabung di BAWAH meja (undertable) membuat radiasi hambur terbesar (backscatter dari permukaan masuk pasien) mengarah ke bawah/kaki yang terhalang tirai Pb meja, sehingga dosis lensa mata/kepala operator jauh lebih rendah; detektor sedekat mungkin dengan pasien menurunkan dosis pasien sekaligus menajamkan citra.",
    "tip": "C-Arm Fluoroskopi: Tabung di BAWAH meja (undertable), Detektor SEDEKAT mungkin di atas pasien + pulsed fluoroscopy!"
  },
  {
    "code": "RAD26-KHS-018",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 2 - Tanda Peringatan Radiasi & Keselamatan MRI (Zona 1–4)",
    "regulationRef": "K3 Radiologi; ACR Manual on MR Safety",
    "difficulty": "HOTS",
    "stem": "Di instalasi radiologi yang memiliki modalitas MRI (medan magnet kuat selalu aktif 24 jam meskipun tidak sedang memindai), benda feromagnetik seperti tabung oksigen besi atau gunting logam dilarang keras dibawa masuk ke ruang magnet (Zona IV) karena risiko fatal yang disebut ...",
    "options": [
      {
        "id": "A",
        "text": "Efek proyektil / misil (projectile/missile effect) akibat tarikan medan magnet statis sangat kuat menuju pusat bore magnet",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "Efek deterministik katarak akibat sinar gamma",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Kerusakan larutan developer kimia",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Kontaminasi zat radioaktif terbuka",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Kebocoran radiasi pengion sinar-X primer dari kumparan magnet",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "MRI TIDAK menggunakan radiasi pengion (aman dari sinar-X), tetapi memiliki bahaya K3 berat berupa medan magnet statis selalu ON (efek proyektil benda feromagnetik, implan logam/pacemaker non-MR conditional), medan gradien (kebisingan >85 dB -> wajib pelindung telinga), dan RF (pemanasan jaringan/SAR).",
    "tip": "MRI = Tanpa radiasi pengion, tapi magnet SELALU AKTIF 24 jam -> Zona IV haram benda feromagnetik (Efek Proyektil)!"
  },
  {
    "code": "RAD26-KHS-019",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Proses Pembentukan Sinar-X di Tabung (Bremsstrahlung & Karakteristik)",
    "regulationRef": "Fisika Radiodiagnostik (Bushong); FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Di dalam tabung sinar-X diagnostik, elektron berkecepatan tinggi dari katoda menumbuk target anoda tungsten (W, nomor atom Z=74, titik leleh tinggi 3.422°C). Sebagian besar (~99%) energi kinetik elektron berubah menjadi panas, sedangkan sekitar 1% menjadi sinar-X melalui dua mekanisme interaksi utama. Mekanisme yang menghasilkan sebagian besar (80%–85%) berkas sinar-X polikromatik diagnostik akibat perlambatan elektron di dekat medan inti atom tungsten adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Radiasi Karakteristik (terjadi saat elektron proyektil mengionisasi elektron kulit K target di atas 69,5 keV)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Radiasi Bremsstrahlung (radiasi pengereman)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Efek Fotolistrik (interaksi foton sinar-X di dalam jaringan tubuh pasien)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Hamburan Compton (interaksi foton dengan elektron kulit terluar jaringan pasien)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Produksi Pasangan (pair production — baru terjadi pada energi >1,022 MeV)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Di dalam TABUNG sinar-X (pembentukan sinar-X): Bremsstrahlung (~80–85%, spektrum kontinu) dan Karakteristik (~15–20%, spektrum diskret di atas energi ikat kulit K tungsten 69,5 keV). Sedangkan Fotolistrik dan Compton adalah interaksi sinar-X di dalam TUBUH PASIEN!",
    "tip": "Beda lokasi! Pembentukan di Tabung = Bremsstrahlung (utama) & Karakteristik; Interaksi di Tubuh Pasien = Fotolistrik (kontras) & Compton (hambur)."
  },
  {
    "code": "RAD26-KHS-020",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Interaksi Sinar-X dengan Materi: Fotolistrik vs Hamburan Compton",
    "regulationRef": "Fisika Radiodiagnostik (Bushong); FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Dua interaksi utama foton sinar-X diagnostik dengan jaringan tubuh pasien adalah Efek Fotolistrik dan Efek Compton. Peran masing-masing interaksi terhadap citra radiografi dan proteksi radiasi yang paling akurat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Hamburan Compton menghasilkan kontras tulang terbaik tanpa menimbulkan radiasi hambur",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Efek Compton terjadi ketika seluruh energi foton diserap sempurna oleh elektron kulit K",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Efek Fotolistrik (penyerapan total foton, sangat bergantung pada Z³ jaringan seperti tulang vs jaringan lunak) berperan utama menghasilkan KONTRAS citra radiografi namun berkontribusi pada dosis pasien; sedangkan Hamburan Compton menghasilkan radiasi hambur yang menurunkan kontras (fog) serta menjadi sumber utama paparan radiasi bagi petugas",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Efek Fotolistrik hanya menghasilkan fog citra dan tidak memengaruhi perbedaan densitas tulang–udara",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Produksi pasangan merupakan interaksi dominan pada foto toraks 100 kVp",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Efek Fotolistrik (proporsional terhadap Z³/E³) = sumber kontras tinggi anatomi (tulang Z tinggi tampak radiopak/putih, udara radiolusen/hitam). Efek Compton (interaksi dengan elektron kulit luar) = penyebab utama radiasi hambur/scatter (menurunkan kontras citra & sumber paparan radiografer!).",
    "tip": "Fotolistrik = penghasil KONTRAS (terserap total, Z³); Compton = penghasil SCATTER/FOG & paparan petugas!"
  },
  {
    "code": "RAD26-KHS-021",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Efek Tumit Anoda (Anode Heel Effect) & Pemanfaatan Klinis",
    "regulationRef": "Fisika Radiodiagnostik (Bushong / Bontrager); FR Langganan",
    "difficulty": "HOTS",
    "stem": "Akibat sudut kemiringan target anoda, intensitas berkas sinar-X di sisi KATODA lebih tinggi dibandingkan sisi ANODA (Anode Heel Effect). Pemanfaatan klinis Anode Heel Effect yang tepat pada pemeriksaan vertebra torakalis AP atau femur AP adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengabaikan orientasi tabung karena intensitas katoda dan anoda selalu identik 100%",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Menempatkan bagian tubuh yang lebih tebal di bawah sisi ANODA agar intensitasnya makin lemah",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Memperpendek SID hingga 40 cm agar anode heel effect hilang sama sekali",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Menempatkan bagian anatomi tubuh yang LEBIH TEBAL (misalnya torakal bawah/proksimal femur) di bawah sisi KATODA, dan bagian yang lebih tipis (torakal atas/distal femur) di bawah sisi ANODA",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Memilih ukuran focal spot besar untuk menghilangkan sudut anoda",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Ingat mnemonik klasik radiografi 'Fat Cat' (Bagian Tebal/Fat di bawah Katoda/Cathode)! Sisi katoda memiliki intensitas lebih tinggi karena sinar-X di sisi anoda sebagian diserap sendiri oleh 'tumit' target anoda.",
    "tip": "Mnemonik 'FAT CAT': Anatomi TEBAL (Fat) di bawah sisi KATODA (Cathode); Anatomi TIPIS di bawah ANODA!"
  },
  {
    "code": "RAD26-KHS-022",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Hitungan Faktor Eksposi: mAs = mA × Waktu (s)",
    "regulationRef": "Fisika Radiodiagnostik; FR Radiografer",
    "difficulty": "HOTS",
    "stem": "Untuk menghasilkan densitas citra optimal pada pemeriksaan radiografi ekstremitas/toraks dengan pasien yang sulit menahan napas, radiografer mengatur arus tabung 200 mA dan waktu eksposi 0,08 detik. Besar nilai mAs yang dihasilkan adalah ...",
    "options": [
      {
        "id": "A",
        "text": "160 mAs",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "8 mAs",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "1,6 mAs",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "25 mAs",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "16 mAs",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "mAs = mA × s = 200 mA × 0,08 s = 16 mAs. Memilih mA lebih tinggi dan waktu eksposi (s) sesingkat mungkin pada mAs yang sama membantu mencegah kekaburan akibat pergerakan (motion unsharpness) pada pasien sesak/anak!",
    "tip": "mAs = mA × s. Untuk cegah blur gerak (motion unsharpness) -> pakai mA tinggi + waktu (s) sesingkat mungkin!"
  },
  {
    "code": "RAD26-KHS-023",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Hitungan Faktor Eksposi: Aturan 15% kVp (15% Rule)",
    "regulationRef": "Fisika Radiodiagnostik (Bushong); FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan abdomen digunakan faktor eksposi awal 80 kVp dan 24 mAs. Apabila radiografer ingin menurunkan dosis pasien dan mengurangi kontras (skala kontras lebih panjang) dengan MENAIKKAN kVp sebesar 15% menjadi 92 kVp, maka untuk mempertahankan tingkat eksposi pada reseptor citra tetap sama, nilai mAs harus diubah menjadi ...",
    "options": [
      {
        "id": "A",
        "text": "12 mAs (diturunkan menjadi setengahnya)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "6 mAs (diturunkan menjadi seperempat)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "48 mAs (digandakan menjadi dua kali lipat)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "18 mAs (diturunkan 25%)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "24 mAs (tetap tidak berubah)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Aturan 15% kVp (15% Rule): menaikkan kVp sebesar 15% (80 × 1,15 = 92 kVp) menggandakan eksposi ke reseptor citra, sehingga untuk menjaga eksposi tetap sama, mAs harus dibagi 2 (24 / 2 = 12 mAs). Sebaliknya, menurunkan kVp 15% mengharuskan mAs dikali 2.",
    "tip": "15% kVp Rule: Naik kVp +15% -> mAs ÷ 2 (dosis turun, skala kontras panjang); Turun kVp −15% -> mAs × 2!"
  },
  {
    "code": "RAD26-KHS-024",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Hitungan Kompensasi mAs terhadap Perubahan SID (Direct Square Law)",
    "regulationRef": "Fisika Radiodiagnostik (Bushong); FR Langganan",
    "difficulty": "HOTS",
    "stem": "Sebuah protokol radiografi menggunakan 10 mAs pada jarak fokus ke reseptor (SID) 100 cm. Apabila radiografer mengubah SID menjadi 200 cm untuk mengurangi magnifikasi jantung, berapakah nilai mAs baru yang diperlukan agar eksposi pada reseptor citra tetap dipertahankan sama?",
    "options": [
      {
        "id": "A",
        "text": "30 mAs",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "40 mAs",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "2,5 mAs",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "5 mAs",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "20 mAs",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Direct Square Law (Hukum Kuadrat Langsung untuk kompensasi mAs): mAs2 = mAs1 × (SID2 / SID1)² = 10 × (200 / 100)² = 10 × 4 = 40 mAs. Jangan tertukar dengan Inverse Square Law (yang menghitung intensitas pada jarak baru)!",
    "tip": "Kompensasi mAs saat ganti SID = Direct Square Law: SID ×2 -> mAs ×4!"
  },
  {
    "code": "RAD26-KHS-025",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Grid Radiografi: Rumus Rasio Grid & Grid Conversion Factor (GCF)",
    "regulationRef": "Fisika Radiodiagnostik (Bushong); FR Radiografer",
    "difficulty": "HOTS",
    "stem": "Sebuah grid anti-hambur memiliki tinggi strip timbal (h) sebesar 3,0 mm dan jarak ruang antarstrip (D) sebesar 0,25 mm. Rasio grid tersebut adalah ...; dan jika semula pemeriksaan memakai grid rasio 8:1 (GCF = 4) dengan 20 mAs lalu diganti ke grid rasio 12:1 (GCF = 5), maka mAs baru yang dibutuhkan adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Rasio 10:1 dan 16 mAs",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Rasio 8:1 dan 25 mAs",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Rasio 12:1 dan 25 mAs",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Rasio 16:1 dan 30 mAs",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Rasio 12:1 dan 40 mAs",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Rasio grid r = h / D = 3,0 / 0,25 = 12 (ditulis 12:1). Kompensasi GCF: mAs2 = mAs1 × (GCF2 / GCF1) = 20 × (5 / 4) = 25 mAs. (GCF standar: tanpa grid=1, 5:1=2, 6:1=3, 8:1=4, 12:1=5, 16:1=6).",
    "tip": "r = h / D; Kompensasi mAs grid: mAs2 = mAs1 × (GCF2 / GCF1). Grid umumnya dipakai bila tebal objek >= 10 cm atau > 60 kVp!"
  },
  {
    "code": "RAD26-KHS-026",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Kesalahan Penggunaan Grid (Grid Cutoff)",
    "regulationRef": "Fisika Radiodiagnostik; FR Radiografer",
    "difficulty": "HOTS",
    "stem": "Pada hasil radiografi menggunakan focused grid (grid terfokus), tampak bagian tengah citra memiliki densitas baik namun kedua sisi tepi citra tampak jauh lebih terang (underexposed) secara simetris. Penyebab paling mungkin artefak Grid Cutoff tersebut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Kaset DR diletakkan terbalik secara vertikal",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Ukuran focal spot terlalu kecil",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Penggunaan tegangan kVp terlalu rendah pada pemeriksaan tangan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Focused grid terpasang TERBALIK (upside-down) atau SID berada di luar rentang fokus (off-focus / terlalu dekat atau terlalu jauh dari focal range grid)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Penambahan waktu eksposi yang terlalu panjang",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Grid cutoff terjadi akibat absorpsi berkas primer oleh strip timbal grid: grid terbalik (upside-down) atau off-focus menimbulkan pemotongan simetris di kedua tepi (citra terang di tepi, gelap di tengah); off-center atau off-level (miring) menimbulkan pemotongan merata atau asimetris pada satu sisi.",
    "tip": "Grid terbalik / off-focus -> kedua tepi terang (underexposed) simetris, tengah normal!"
  },
  {
    "code": "RAD26-KHS-027",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Hitungan Faktor Magnifikasi Geometri (MF = SID / SOD)",
    "regulationRef": "Fisika Radiodiagnostik (Bushong); FR Radiografer",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan radiografi dengan jarak fokus ke detektor (SID) 100 cm dan jarak objek ke detektor (OID) 20 cm, panjang anatomi tulang asli adalah 12 cm. Faktor magnifikasi (MF) dan panjang bayangan tulang pada citra yang dihasilkan secara berturut-turut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "MF = 1,10 dan panjang bayangan 13,2 cm",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "MF = 1,50 dan panjang bayangan 18 cm",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "MF = 0,80 dan panjang bayangan 9,6 cm",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "MF = 1,20 dan panjang bayangan 14,4 cm",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "MF = 1,25 (magnifikasi 25%) dan panjang bayangan 15 cm",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "SOD = SID − OID = 100 − 20 = 80 cm. Faktor Magnifikasi MF = SID / SOD = 100 / 80 = 1,25 (magnifikasi 25%). Ukuran bayangan = Ukuran asli × MF = 12 × 1,25 = 15 cm. Untuk meminimalkan magnifikasi & meningkatkan ketajaman: SID sejauh mungkin, OID sekecil mungkin!",
    "tip": "MF = SID / (SID − OID). Minimalkan magnifikasi = perbesar SID + perkecil OID (tempelkan objek ke detektor)!"
  },
  {
    "code": "RAD26-KHS-028",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Faktor Pengendali Ketajaman / Resolusi Spasial & Distorsi Bentuk",
    "regulationRef": "Fisika Radiodiagnostik (Bushong / Bontrager)",
    "difficulty": "HOTS",
    "stem": "Kombinasi pengaturan teknis yang menghasilkan ketajaman detail (spatial resolution) TERTINGGI dengan ketidakjelasan geometri (penumbra/geometric unsharpness) PALING MINIMAL pada radiografi ekstremitas adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Focal spot kecil, SID panjang, dan OID sekecil mungkin (objek menempel langsung pada detektor)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "Focal spot besar, SID panjang, dan waktu eksposi sangat lama",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Focal spot kecil, SID pendek, dan objek dijauhkan 25 cm dari detektor",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Focal spot besar, SID pendek, dan OID besar",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Penyudutan tabung 45° tanpa penyudutan detektor",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Rumus geometric unsharpness (penumbra) = (Focal Spot × OID) / SOD. Maka ketajaman maksimal dicapai dengan focal spot kecil, OID minimal, dan SID/SOD optimal, serta mencegah distorsi bentuk (elongasi/foreshortening) lewat kesejajaran tabung–objek–detektor.",
    "tip": "Ketajaman maksimal = Focal spot KECIL + OID KECIL + SID PANJANG + minim gerak (waktu singkat)."
  },
  {
    "code": "RAD26-KHS-029",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Computed Radiography (CR): Prinsip Kerja Imaging Plate (PSP)",
    "regulationRef": "Teknologi Pencitraan Digital (CR/DR); FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pada sistem Computed Radiography (CR), kaset berisi Imaging Plate (IP) yang dilapisi fosfor fotostimulabel (Photostimulable Phosphor / PSP, umumnya Barium Fluorohalida didoping Europium / BaFX:Eu²⁺). Cara pembacaan citra laten pada CR reader dan pembersihan IP sebelum dipakai kembali secara berturut-turut menggunakan ...",
    "options": [
      {
        "id": "A",
        "text": "Medan magnet berkekuatan 1,5 Tesla dan gelombang radio",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Pemindaian sinar LASER merah (photostimulated luminescence) untuk melepaskan cahaya biru-ungu yang ditangkap PMT/photodiode, lalu dihapus (erasure) menggunakan cahaya putih terang intensitas tinggi",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Pemanasan langsung hingga 300°C lalu didinginkan dengan nitrogen cair",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Gelombang ultrasonik berfrekuensi 5 MHz",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Larutan kimia developer dan fixer di dalam ruang gelap otomatis",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Siklus CR: Eksposi sinar-X membentuk citra laten (elektron terperangkap di F-center PSP BaFX:Eu) -> Reader memindai dgn sinar LASER merah -> cahaya biru-ungu diubah PMT & ADC jadi citra digital -> Lampu cahaya terang menghapus sisa elektron agar IP siap pakai ulang.",
    "tip": "CR = Imaging Plate (BaFX:Eu) -> baca dgn LASER merah -> hapus (erase) dgn cahaya putih terang!"
  },
  {
    "code": "RAD26-KHS-030",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Digital Radiography (DR): Direct Conversion vs Indirect Conversion",
    "regulationRef": "Teknologi Pencitraan Digital (DR); FR Radiografer",
    "difficulty": "HOTS",
    "stem": "Perbedaan prinsip kerja antara detektor Flat Panel Digital Radiography (DR) tipe Direct Conversion dan tipe Indirect Conversion adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Direct conversion masih menggunakan kaset IP terpisah yang harus dimasukkan ke CR reader, sedangkan Indirect tidak",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Indirect conversion menggunakan Amorphous Selenium (a-Se), sedangkan Direct conversion menggunakan film seluloid basah",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Direct conversion menggunakan fotokonduktor Amorphous Selenium (a-Se) yang mengubah foton sinar-X LANGSUNG menjadi muatan listrik tanpa tahap cahaya tampak; sedangkan Indirect conversion menggunakan skintilator (seperti CsI atau Gd2O2S) untuk mengubah sinar-X menjadi cahaya tampak dulu baru menjadi sinyal listrik oleh fotodioda a-Si/TFT",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Indirect conversion memiliki resolusi spasial tak terhingga tanpa pengaruh hamburan cahaya",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Direct conversion tidak menggunakan radiasi sinar-X sama sekali",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Hafal bahan detektor DR (FR langganan!): Direct DR = a-Se (Amorphous Selenium: X-ray -> langsung muatan listrik, resolusi sangat tajam tanpa sebaran cahaya); Indirect DR = Skintilator CsI (struktur jarum tajam) / Gd2O2S -> cahaya tampak -> fotodioda a-Si + TFT.",
    "tip": "DR Direct = a-Se (X-ray -> listrik langsung); DR Indirect = Skintilator (CsI/Gd2O2S) -> cahaya -> a-Si/TFT!"
  },
  {
    "code": "RAD26-KHS-031",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Indikator Eksposi Digital (EI, DI) & Fenomena 'Dose Creep'",
    "regulationRef": "Digital Radiography & Optimasi Dosis; AAPM/IEC 62494-1",
    "difficulty": "HOTS",
    "stem": "Pada sistem radiografi digital (CR/DR) yang memiliki rentang dinamis (dynamic range) sangat luas sehingga citra yang overexposed tetap tampak bagus di monitor berkat penyesuaian kecerahan otomatis, kecenderungan radiografer menaikkan faktor eksposi secara perlahan demi menghindari noise citra disebut 'Dose Creep'. Indikator standar internasional (IEC) yang wajib dipantau radiografer untuk mendeteksi over/underexposure secara objektif adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Frekuensi resonansi Larmor dalam MHz",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Nilai pitch heliks pada konsol meja",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Hounsfield Unit (HU) rata-rata pada udara sekitar",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Deviation Index (DI — selisih logaritmik antara Exposure Index / EI aktual terhadap Target EI; nilai DI ideal sekitar −1 hingga +1, dan DI > +3 menunjukkan overexposure nyata)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Ketebalan film seluloid pada densitometer manual",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Standar IEC 62494-1 menetapkan Exposure Index (EI), Target EI (EIT), dan Deviation Index (DI = 10 log10(EI/EIT)). DI = 0 berarti tepat target; DI > +1/+3 menandakan overexposure (dose creep!) meski gambar tampak jernih; DI < −3 menandakan underexposure (quantum mottle/noise berbintik).",
    "tip": "Cegah Dose Creep di DR/CR -> pantau Exposure Index (EI) & Deviation Index (DI ideal sekitar 0; +3 = 2× overexposed, −3 = 1/2× underexposed/quantum mottle)!"
  },
  {
    "code": "RAD26-KHS-032",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 3 - Artefak Radiografi Digital: Quantum Mottle vs Moiré Pattern",
    "regulationRef": "Radiofotografi & Digital Imaging; FR Radiografer",
    "difficulty": "HOTS",
    "stem": "Pada sebuah citra radiografi digital CR/DR tampak gambaran bintik-bintik kasar (grainy/noisy) merata pada seluruh citra disertai nilai Deviation Index (DI) sebesar −4. Nama artefak tersebut dan penyebab utamanya adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Ring artifact akibat kalibrasi elemen detektor CT Scan yang meleset",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Moiré pattern akibat ketidaksesuaian frekuensi garis grid stasioner dengan arah pemindaian laser CR",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Ghost image akibat proses penghapusan (erasure) Imaging Plate yang tidak sempurna",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Aliasing artifact akibat Field of View (FOV) terlalu kecil pada MRI",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Quantum mottle (noise kuantum) akibat jumlah foton sinar-X yang mencapai detektor terlalu sedikit (underexposure / mAs terlalu rendah)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Kenali artefak khas lintas modalitas: CR/DR -> Quantum Mottle (bintik kasar karena underexposure/mAs terlalu rendah), Moiré (pola zebra karena grid stasioner sejajar scan line CR), Ghosting (erasure tidak tuntas); CT -> Ring (detektor rusak), Beam Hardening (garis gelap antar-tulang padat); MRI -> Wrap-around/Aliasing, Chemical Shift.",
    "tip": "Bintik kasar + DI sangat negatif = Quantum Mottle (mAs terlalu rendah)! Pola garis zebra di CR = Moiré!"
  },
  {
    "code": "RAD26-KHS-033",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Radiografi Toraks PA: SID, Central Ray & Evaluasi Kriteria",
    "regulationRef": "Bontrager & Merrill's Atlas of Radiographic Positioning; FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan foto Toraks proyeksi PA (Posteroanterior) tegak standar dewasa, pengaturan SID, titik bidik (Central Ray), instruksi pernapasan, dan kriteria evaluasi inspirasi adekuat yang tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "SID 180 cm (72 inci), CR tegak lurus setinggi Vertebra Torakal VII (T7 / angulus inferior skapula), eksposi saat inspirasi penuh kedua tahan napas, dan tampak minimal 9–10 kosta posterior (atau 6 kosta anterior) di atas diafragma",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "SID 100 cm, CR menyudut 30° kaudal setinggi T3, eksposi saat ekspirasi penuh, dan tampak 4 kosta posterior",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "SID 90 cm, posisi terlentang, inspirasi ringan, dan klavikula tampak asimetris",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "SID 150 cm, CR tegak lurus setinggi C7, eksposi saat ekspirasi maksimal untuk mengevaluasi kardiomegali",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "SID 180 cm, CR setinggi L1, eksposi saat bernapas dangkal, dan kedua skapula menutupi lapang paru",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Standar emas Toraks PA (Bontrager/Merrill): SID 180 cm (meminimalkan magnifikasi jantung!), CR tegak lurus T7 (18–20 cm di bawah vertebra prominens / angulus inferior skapula), bahu diputar ke depan (mengeluarkan skapula dari lapang paru), inspirasi penuh kedua -> tampak 9–10 kosta posterior di atas diafragma, jarak ujung sternal klavikula simetris terhadap prosesus spinosus.",
    "tip": "Toraks PA standar: SID 180 cm | CR T7 | Bahu putar ke depan | Inspirasi penuh -> 9–10 kosta posterior!"
  },
  {
    "code": "RAD26-KHS-034",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Toraks Proyeksi Khusus: Efusi Pleura (Lateral Decubitus) vs Pneumotoraks",
    "regulationRef": "Bontrager & Merrill's Atlas; FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Seorang pasien dicurigai mengalami efusi pleura ringan pada paru KANAN (cairan bebas di rongga pleura kanan). Proyeksi tambahan radiografi toraks yang paling sensitif memperlihatkan pergeseran cairan bebas (air-fluid level) tersebut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "AP Lordotik (Apicogram — untuk mengevaluasi apeks paru bebas klavikula)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Right Lateral Decubitus (RLD — sisi kanan yang sakit berada DI BAWAH menempel meja/bantalan, dengan arah sinar horizontal/cross-table setelah pasien berbaring miring ~5 menit)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Oblik Anterior Kanan (RAO) posisi berdiri",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Left Lateral Decubitus (LLD — sisi kanan yang sakit berada di atas) untuk melihat efusi pleura kanan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Toraks AP Supinasi datar dengan sinar vertikal",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Kunci emas Decubitus Toraks (Bontrager): CAIRAN turun karena gravitasi -> sisi sakit DI BAWAH (efusi pleura KANAN = Right Lateral Decubitus / RLD). Sebaliknya, UDARA naik -> pada curiga pneumotoraks KANAN, sisi sakit diletakkan DI ATAS (Left Lateral Decubitus / LLD)!",
    "tip": "Decubitus Toraks: Efusi pleura (cairan) = sisi sakit DI BAWAH; Pneumotoraks (udara) = sisi sakit DI ATAS!"
  },
  {
    "code": "RAD26-KHS-035",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Toraks Proyeksi AP Lordotik (Lindblom / Apicogram)",
    "regulationRef": "Bontrager & Merrill's Atlas; FR Langganan",
    "difficulty": "HOTS",
    "stem": "Proyeksi radiografi toraks khusus yang bertujuan memproyeksikan bayangan kedua klavikula naik ke atas sehingga area apeks paru terbebas dari superposisi klavikula (sering diminta untuk menilai tuberkulosis apeks paru atau massa lobus atas) adalah ...",
    "options": [
      {
        "id": "A",
        "text": "PA Tegak dengan penyudutan 20° kaudal",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Left Lateral Decubitus dengan arah sinar horizontal",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "AP Lordotik (pasien berdiri 30 cm di depan stand bucky lalu menyandarkan bahu/punggung atas ke belakang membentuk posisi lordotik, CR tegak lurus mid-sternum; atau jika pasien supinasi/tidak mampu berdiri, CR disudutkan 15°–20° sefalad/kranial)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Toraks Lateral Kiri dengan lengan di samping tubuh",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Toraks PA saat ekspirasi penuh",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "AP Lordotik (atau AP semi-axial 15°–20° sefalad bila pasien tak bisa berdiri) mengangkat bayangan klavikula ke atas apeks paru untuk evaluasi lesi apeks/lobus tengah paru.",
    "tip": "Evaluasi apeks paru bebas klavikula = AP Lordotik (atau AP 15°–20° sefalad bila pasien supinasi)!"
  },
  {
    "code": "RAD26-KHS-036",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Radiografi Abdomen Akut (3 Posisi / Acute Abdominal Series)",
    "regulationRef": "Bontrager & Merrill's Atlas; FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pasien IGD datang dengan dugaan perforasi organ berongga (pneumoperitoneum) dan ileus obstruktif, namun kondisi pasien terlalu lemah untuk berdiri tegak. Selain proyeksi Abdomen AP Supinasi, proyeksi pengganti Abdomen Erect terbaik untuk memperlihatkan udara bebas (free air) di antara dinding abdomen kanan dan hati serta air-fluid level adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Right Lateral Decubitus (RLD — sisi kanan di bawah)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Abdomen AP Supinasi dengan inspirasi dalam",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Abdomen PA Prone (tengkurap) dengan sinar vertikal",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Left Lateral Decubitus (LLD — sisi KIRI pasien berada di bawah, sisi KANAN/hati di atas, sinar horizontal, pasien diposisikan miring kiri minimal 5–10 menit sebelum eksposi)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Pelvis AP Inlet dengan penyudutan 40° kaudal",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "FR paling konsisten! Untuk udara bebas abdomen (pneumoperitoneum) pada pasien tak bisa berdiri -> WAJIB Left Lateral Decubitus (LLD: sisi KIRI di bawah, sehingga sisi KANAN di atas dan udara bebas naik terkumpul jelas di antara hepar yang homogen dan dinding lateral abdomen, bukan tumpang tindih dengan gas lambung di kiri!).",
    "tip": "Curiga udara bebas abdomen/perforasi (pasien tak bisa berdiri) -> WAJIB Left Lateral Decubitus (LLD)!"
  },
  {
    "code": "RAD26-KHS-037",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Abdomen Polos (BNO / KUB): Titik Bidik & Instruksi Napas",
    "regulationRef": "Bontrager & Merrill's Atlas",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan foto Abdomen AP Supinasi (KUB / BNO polos) untuk mengevaluasi saluran kemih dan organ abdomen secara lengkap dari pole atas ginjal hingga simfisis pubis, titik bidik (Central Ray) dan instruksi pernapasan yang tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "CR setinggi 5 cm di bawah simfisis pubis dengan SID 180 cm",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "CR setinggi T7 pada posisi tengkurap",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "CR menyudut 15° sefalad setinggi umbilikus saat pasien bernapas cepat",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "CR setinggi prosesus xifoideus dengan eksposi saat inspirasi penuh",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "CR tegak lurus pada Mid-Sagittal Plane (MSP) setinggi Krista Iliaka (iliac crest / L4–L5), batas bawah kaset mencakup simfisis pubis, dan eksposi dilakukan saat EKSPIRASI penuh tahan napas",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "BNO/Abdomen AP Supinasi: SID 100 cm, CR tegak lurus setinggi krista iliaka (memastikan simfisis pubis tercover di batas bawah untuk melihat batu buli/ureter distal), eksposi saat EKSPIRASI (diafragma naik -> organ abdomen tidak tertekan).",
    "tip": "Abdomen AP (BNO/KUB): CR setinggi Krista Iliaka + batas bawah mencakup Simfisis Pubis + EKSPIRASI tahan napas!"
  },
  {
    "code": "RAD26-KHS-038",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Ekstremitas Atas: Proyeksi Khusus Skafoid (Wrist Ulnar Deviation)",
    "regulationRef": "Bontrager & Merrill's Atlas; FR Langganan",
    "difficulty": "HOTS",
    "stem": "Seorang pasien terjatuh bertumpu pada telapak tangan (FOOSH) dan mengeluh nyeri tekan hebat di area anatomical snuffbox (curiga fraktur os skafoid). Proyeksi khusus pergelangan tangan (wrist) yang paling optimal membuka dan memanjangkan gambaran os skafoid bebas superposisi adalah ...",
    "options": [
      {
        "id": "A",
        "text": "PA Wrist dengan deviasi ulnar (Ulnar Deviation / Metode Stecher — bila perlu penyudutan CR 10°–15° proksimal/ke arah siku)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "PA Wrist dengan deviasi radial (untuk memperlihatkan os pisiforme dan triquetrum)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Tangensial Carpal Canal (Gaynor-Hart — untuk terowongan karpal/hamulus hamatum)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "AP Forearm pronasi penuh",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Lateral Elbow fleksi 45°",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Fraktur skafoid (nyeri anatomical snuffbox) -> PA Ulnar Deviation (memutar skafoid sejajar detektor sehingga tampak memanjang bebas superposisi; metode Stecher memakai sudut 10°–15° proksimal atau bantal 20°). Sedangkan Gaynor-Hart untuk terowongan karpal (carpal tunnel).",
    "tip": "Fraktur Skafoid (snuffbox) = PA Ulnar Deviation (+10°–15° proksimal); Carpal Tunnel = Metode Gaynor-Hart!"
  },
  {
    "code": "RAD26-KHS-039",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Ekstremitas Atas: Proyeksi Bahu (Shoulder) & Metode Lawrence / Grashey",
    "regulationRef": "Bontrager & Merrill's Atlas; FR Radiografer",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan sendi bahu (shoulder), proyeksi AP dengan rotasi EKSTERNAL (tangan supinasi) dan rotasi INTERNAL (punggung tangan di pinggul) masing-masing memperlihatkan profil tuberkulum humerus yang berbeda, sedangkan proyeksi AP Oblik Posterior (35°–45° ke sisi sakit / Metode Grashey) bertujuan memperlihatkan secara terbuka ...",
    "options": [
      {
        "id": "A",
        "text": "Skapula lateral Y-view (posisi RAO/LAO 45°–60°)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Celah sendi glenohumeral (glenohumeral joint space) dan kavitas glenoidalis secara profil tanpa superposisi kaput humerus",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Klavikula secara memanjang dengan penyudutan 30° sefalad",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Sulkus bisipitalis humerus secara tangensial (Metode Fisk)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Sendi akromioklavikular (AC joint) bilateral dengan beban di tangan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Kunci Bahu Bontrager: AP External Rotation -> profil Tuberkulum Mayus (Greater Tubercle); AP Internal Rotation -> profil Tuberkulum Minus (Lesser Tubercle); Grashey (True AP / Posterior Oblique 35–45°) -> celah sendi glenohumeral terbuka; Neer/Scapular Y -> dislokasi bahu anterior vs posterior.",
    "tip": "Bahu: External=Tub. Mayus | Internal=Tub. Minus | Grashey=Celah sendi glenohumeral | Scapular Y=Dislokasi!"
  },
  {
    "code": "RAD26-KHS-040",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Ekstremitas Atas: Siku (Elbow) Proyeksi Lateral & Metode Coyle",
    "regulationRef": "Bontrager & Merrill's Atlas",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan sendi siku (Elbow) proyeksi Lateral yang benar agar tampak jelas bantalan lemak (fat pads) anterior/posterior dan superposisi epikondilus humerus, sudut fleksi siku dan posisi tangan yang tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Siku diluruskan penuh 180° dengan telapak tangan pronasi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Tangan dipronasikan penuh sambil siku ditekuk 45°",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Siku difleksikan tepat 90° dengan tangan/pergelangan dalam posisi true lateral (ibu jari menghadap ke atas) dan bahu diturunkan sejajar bidang meja",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Siku difleksikan tajam 140° dengan tangan di atas kepala",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Siku difleksikan 30° dengan bahu jauh lebih tinggi dari siku",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Elbow Lateral baku: fleksi tepat 90°, tangan true lateral (thumb up), dan turunkan bahu/humerus sejajar meja agar epikondilus humerus superposisi sempurna dan anterior/posterior fat pad tidak terdistorsi. (Bila trauma tidak bisa lurus/fleksi -> Metode Coyle dengan sudut CR 45° untuk kaput radii & prosesus koronoideus!).",
    "tip": "Elbow Lateral = Fleksi 90° + Ibu jari ke atas + Bahu sejajar meja! (Trauma tak bisa gerak -> Metode Coyle)."
  },
  {
    "code": "RAD26-KHS-041",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Ekstremitas Bawah: Ankle Mortise View (15°–20° Rotasi Internal)",
    "regulationRef": "Bontrager & Merrill's Atlas; FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan pergelangan kaki (Ankle Joint), untuk membuka celah sendi tibiotalar (ankle mortise) secara bebas tanpa superposisi malleolus lateralis (fibula) dengan talus, posisi tungkai pada proyeksi AP Mortise adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memposisikan kaki plantar fleksi ekstrem 60°",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Memutar kaki ke arah dalam sebesar 45° (untuk sendi tibiofibular distal)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Memutar kaki ke arah LUAR (rotasi eksternal) sebesar 45°",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Memutar seluruh tungkai dan kaki ke arah DALAM (rotasi internal / medial) sebesar 15°–20° sehingga garis intermalleolar sejajar bidang reseptor citra",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Memposisikan kaki true AP tanpa rotasi sedikit pun",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Pembeda wajib Ankle Bontrager: AP Mortise = rotasi medial/internal 15°–20° (garis intermalleolar sejajar IR -> celah sendi mortise terbuka penuh!); AP Oblik 45° medial = menilai sendi tibiofibular distal dan malleolus lateralis.",
    "tip": "Ankle Mortise View = Rotasi INTERNAL (medial) 15°–20°! (45° medial = oblique ankle untuk tibiofibular distal)."
  },
  {
    "code": "RAD26-KHS-042",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Ekstremitas Bawah: Lutut (Knee) Proyeksi AP & Patela Skyline (Settegast/Merchant)",
    "regulationRef": "Bontrager & Merrill's Atlas",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan sendi lutut (Knee) proyeksi AP, penyudutan Central Ray ditentukan berdasarkan ketebalan paha/jarak ASIS ke meja agar celah sendi femorotibial terbuka optimal: <19 cm (3°–5° kaudal), 19–24 cm (0° tegak lurus), dan >24 cm (3°–5° sefalad). Sedangkan untuk mengevaluasi sendi patelofemoral dan subluksasi patela secara tangensial (Skyline View), digunakan metode ...",
    "options": [
      {
        "id": "A",
        "text": "Metode Judet (untuk asetabulum pelvis)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Metode Waters (untuk sinus paranasal)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Metode Towne (untuk os oksipital)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Metode Caldwell (untuk sinus frontalis)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Metode Merchant (bilateral tangensial dengan lutut fleksi 40°–45° di ujung meja, CR 30° dari horizontal) atau Metode Settegast / Hughston",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Knee AP penyudutan berdasar ketebalan ASIS-meja (<19 cm: 3–5° kaudal; 19–24 cm: 0°; >24 cm: 3–5° sefalad). Untuk celah patelofemoral (Skyline/Sunrise): Metode Merchant (paling aman pada curiga fraktur patela karena fleksi hanya 40°), Hughston, atau Settegast (kontraindikasi pada fraktur patela akut karena fleksi >90°!).",
    "tip": "Skyline Patela = Merchant / Hughston / Settegast (Settegast JANGAN dipakai pada curiga fraktur patela akut!)."
  },
  {
    "code": "RAD26-KHS-043",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Pelvis & Hip Joint: Rotasi Internal 15°–20° (Kapan Dikontraindikasikan?)",
    "regulationRef": "Bontrager & Merrill's Atlas; FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan Pelvis AP rutin non-trauma, kedua tungkai diputar ke dalam (rotasi internal) sebesar 15°–20° untuk menempatkan kolum femoris sejajar detektor dan menghilangkan profil trokanter minor. Namun pada pasien lansia trauma jatuh dengan kecurigaan fraktur kolum femoris (kaki tampak memendek dan rotasi eksternal), tindakan radiografer yang WAJIB dilakukan adalah ...",
    "options": [
      {
        "id": "A",
        "text": "TIDAK BOLEH memutar kaki pasien secara paksa (biarkan dalam posisi apa adanya), lakukan Pelvis AP dan proyeksi Lateral Cross-Table (Danelius-Miller) dengan hati-hati agar tidak memperparah pergeseran fraktur dan kerusakan vaskular",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "Memutar kaki pasien ke luar 45° lalu menariknya kuat agar panjangnya kembali simetris",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Memposisikan pasien pada proyeksi Frog-Leg Lateral (Cleaves) dengan abduksi paha penuh",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Menyuruh pasien berdiri tegak agar tulang panggul terlihat jelas",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Tetap memutar paksa kedua kaki pasien ke dalam 20° sambil menahannya dengan plester",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Aturan emas keselamatan pasien trauma panggul (Bontrager): pada curiga fraktur/dislokasi kolum femoris, HARAM memutar kaki ke dalam maupun melakukan Frog-Leg Lateral! Lakukan AP apa adanya + Axiolateral Inferosuperior (Danelius-Miller / Cross-table lateral).",
    "tip": "Curiga fraktur hip/kolum femoris -> JANGAN rotasi internal & JANGAN Frog-Leg! Gunakan AP apa adanya + Danelius-Miller!"
  },
  {
    "code": "RAD26-KHS-044",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Vertebra Servikalis: Proyeksi AP Open Mouth (Odontoid C1–C2)",
    "regulationRef": "Bontrager & Merrill's Atlas; FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan Vertebra Servikalis proyeksi AP Open Mouth (untuk mengevaluasi prosesus odontoideus/dens C2 dan sendi atlantoaksial C1–C2), dua patokan anatomi yang harus diletakkan sejajar pada satu garis tegak lurus terhadap reseptor citra agar gigi seri atas dan dasar tengkorak tidak menutupi dens C2 adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Glabella dan meatus akustikus eksternus",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Tepi bawah gigi seri atas (upper incisors) dan dasar tulang oksipital / ujung prosesus mastoideus",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Dagu (mentum) dan tonjolan oksipital eksternal",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Sutura koronalis dan klavikula",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Ujung hidung dan angulus mandibula",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "AP Open Mouth (C1–C2): garis yang menghubungkan tepi bawah gigi seri atas dan dasar tengkorak (ujung mastoid) wajib tegak lurus detektor, mulut dibuka lebar tanpa menggerakkan kepala, CR tegak lurus melalui pertengahan mulut terbuka.",
    "tip": "AP Open Mouth C1–C2 = sejajarkan tepi bawah gigi seri atas & dasar oksipital (ujung mastoid) tegak lurus IR!"
  },
  {
    "code": "RAD26-KHS-045",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Vertebra Servikalis: Proyeksi AP Aksial, Oblik & Swimmer's View",
    "regulationRef": "Bontrager & Merrill's Atlas; FR Langganan",
    "difficulty": "HOTS",
    "stem": "Pada foto Vertebra Servikalis Lateral pasien trauma, batas minimal evaluasi wajib mencakup C1 hingga persambungan C7–T1. Apabila bahu pasien terlalu lebar sehingga C7–T1 tertutup superposisi bahu, proyeksi tambahan khusus yang dilakukan untuk memvisualisasikan C7–T1 adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Proyeksi Ferguson pada vertebra lumbal",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Proyeksi AP Pelvis Outlet (Taylor)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Cervicothoracic Lateral / Swimmer's View (Metode Twining — satu lengan terdekat IR diangkat ke atas kepala, lengan lainnya ditarik turun ke bawah/depan, CR setinggi T1)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Proyeksi AP Open Mouth",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Proyeksi Waters dengan mulut terbuka",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Kunci Vertebra Servikalis (Bontrager): AP Aksial C3–C7 = CR 15°–20° SEFALAD; Oblik 45° (15°–20° sefalad untuk AP Oblik / kaudal untuk PA Oblik) = membuka foramina intervertebralis; Swimmer's View (Twining) = menampilkan C7–T1 bebas bahu!",
    "tip": "Bahu menutupi C7–T1 -> Swimmer's View (Twining)! Servikal AP Aksial = 15°–20° sefalad; Oblik 45° = foramina intervertebralis."
  },
  {
    "code": "RAD26-KHS-046",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Vertebra Lumbalis: Proyeksi Oblik 45° & Gambaran 'Scotty Dog'",
    "regulationRef": "Bontrager & Merrill's Atlas; FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan Vertebra Lumbalis proyeksi Oblik (RPO/LPO atau RAO/LAO 45°), struktur anatomi yang dievaluasi adalah sendi zygapophyseal (facet joints) dan pars interartikularis yang menyerupai siluet 'Scotty Dog'. Apabila tampak celah patahan pada bagian LEHER (neck) Scotty Dog, kelainan tersebut mengindikasikan ...",
    "options": [
      {
        "id": "A",
        "text": "Fraktur kompresi korpus vertebra (tampak pada proyeksi AP/Lateral)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Herniasi nukleus pulposus yang tampak langsung pada foto polos",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Spondilolistesis murni tanpa keterlibatan pars interartikularis (terlihat terbaik di proyeksi Lateral)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Spondilolisis (defek/fraktur pada pars interartikularis — tampak seperti 'kalung' pada leher Scotty Dog)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Spina bifida okulta pada prosesus spinosus",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Anatomi Scotty Dog (Lumbal Oblik 45°) wajib hafal: Mata = Pedikel; Hidung = Prosesus transversus; Telinga = Prosesus artikularis superior; Kaki depan = Prosesus artikularis inferior; LEHER = Pars interartikularis (patah/berkalung = Spondilolisis!).",
    "tip": "Scotty Dog Lumbal Oblik 45°: Leher = Pars interartikularis (patah = Spondilolisis); Mata = Pedikel; Telinga = Pros. artikularis superior!"
  },
  {
    "code": "RAD26-KHS-047",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Vertebra Lumbalis: Sendi Lumbosakral (L5–S1) Spot Lateral & AP Aksial",
    "regulationRef": "Bontrager & Merrill's Atlas",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan khusus sendi lumbosakral (L5–S1) proyeksi AP Aksial, sudut penyudutan Central Ray ke arah SEFALAD (kranial) pada pasien laki-laki dan perempuan berbeda karena kemiringan panggul, yaitu ...",
    "options": [
      {
        "id": "A",
        "text": "15° kaudal untuk laki-laki dan 20° kaudal untuk perempuan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "45° kaudal untuk laki-laki dan 10° sefalad untuk perempuan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Tegak lurus 0° untuk seluruh pasien",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "5° sefalad untuk laki-laki dan 5° kaudal untuk perempuan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "30° sefalad untuk laki-laki dan 35° sefalad untuk perempuan (CR masuk 4–5 cm di atas simfisis pubis / 3,8 cm inferior dari ASIS)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Sendi L5–S1 AP Aksial (Bontrager/Merrill): 30° sefalad (laki-laki) dan 35° sefalad (perempuan); sedangkan pada Lateral L5–S1 jika panggul lebar/tulang belakang melandai, CR disudutkan 5°–8° kaudal agar sejajar celah intervertebralis L5–S1.",
    "tip": "L5–S1 AP Aksial = 30° sefalad (pria) / 35° sefalad (wanita); Lateral L5–S1 = 5°–8° kaudal bila pinggul lebar."
  },
  {
    "code": "RAD26-KHS-048",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Kranium (Skull): Garis Patokan OML, IOML & Proyeksi Towne (AP Aksial)",
    "regulationRef": "Bontrager & Merrill's Atlas; FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan tulang tengkorak proyeksi AP Aksial (Metode Towne) untuk memperlihatkan os oksipital, foramen magnum, dan dorsum sellae di dalam foramen magnum, penyudutan Central Ray ke arah KAUDAL yang tepat apabila menggunakan patokan OML (Orbitomeatal Line) vs IOML (Infraorbitomeatal Line) tegak lurus IR secara berturut-turut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "30° kaudal terhadap OML atau 37° kaudal terhadap IOML (selisih OML dan IOML adalah 7°)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "30° sefalad terhadap OML atau 37° sefalad terhadap IOML",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "15° kaudal terhadap OML atau 22° kaudal terhadap IOML (itu untuk PA Caldwell!)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Tegak lurus 0° terhadap kedua garis patokan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "45° kaudal terhadap OML atau 10° kaudal terhadap IOML",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Hafal selisih garis patokan kepala (Bontrager): OML dan IOML berselisih 7°. Pada Towne (AP Aksial): 30° kaudal (OML) atau 37° kaudal (IOML). Pada Caldwell (PA Aksial): 15° kaudal (OML). Pada Haas (PA Aksial pengganti Towne): 25° sefalad (OML).",
    "tip": "Towne = 30° kaudal (OML) / 37° kaudal (IOML) -> evaluasi Oksipital & Foramen Magnum! Caldwell = 15° kaudal (OML)!"
  },
  {
    "code": "RAD26-KHS-049",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Sinus Paranasal (SPN): Proyeksi Waters (Parietoacanthial) Tegak",
    "regulationRef": "Bontrager & Merrill's Atlas; FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Untuk mengevaluasi sinus MAKSILARIS secara optimal sekaligus mendeteksi adanya air-fluid level akibat sinusitis, proyeksi radiografi yang menjadi standar utama beserta posisi garis patokan kepala adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Proyeksi Schuller untuk mastoid",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Proyeksi Parietoacanthial (Metode Waters) posisi TEGAK (erect), dagu menempel meja/bucky dengan OML membentuk sudut 37° terhadap bidang reseptor citra (MML tegak lurus IR) sehingga petrous ridge terproyeksi tepat di bawah dasar sinus maksilaris",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Proyeksi PA Caldwell posisi terlentang datar (hanya optimal untuk sinus frontalis & etmoidalis anterior)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Proyeksi AP Towne 30° kaudal posisi supinasi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Proyeksi Lateral Kranium posisi tengkurap",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Kunci Sinus Paranasal (WAJIB posisi TEGAK/erect dengan sinar horizontal untuk air-fluid level!): (1) Waters (OML 37° / MML 90° IR) -> Sinus MAKSILARIS (dan Waters Mulut Terbuka -> Sinus SFENOIDALIS!); (2) Caldwell (15° kaudal) -> Sinus FRONTALIS & Etmoidalis anterior; (3) Lateral -> seluruh 4 sinus terutama Sfenoidalis; (4) SMV -> Sfenoidalis & Etmoidalis.",
    "tip": "Sinus Maksilaris = Waters Tegak (OML 37°, petrous ridge di bawah dasar sinus maksilaris); Sinus Frontalis = Caldwell!"
  },
  {
    "code": "RAD26-KHS-050",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Sinus Paranasal: Proyeksi Khusus Sinus Sfenoidalis (Open-Mouth Waters & SMV)",
    "regulationRef": "Bontrager & Merrill's Atlas",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan Sinus Paranasal, modifikasi proyeksi Waters dengan meminta pasien membuka mulut lebar (Open-Mouth Waters) bertujuan memproyeksikan bayangan salah satu sinus agar tampak jelas di dalam rongga mulut terbuka, yaitu ...",
    "options": [
      {
        "id": "A",
        "text": "Foramen optikum",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Sel-sel udara Mastoid",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Sinus Sfenoidalis (selain juga dapat dievaluasi lewat proyeksi Lateral dan Submentovertex / SMV)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Sinus Frontalis superior",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Sendi temporomandibular (TMJ)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Open-Mouth Waters menampilkan Sinus Sfenoidalis terproyeksi langsung melalui rongga mulut terbuka, sekaligus tetap menampilkan sinus maksilaris secara jelas.",
    "tip": "Open-Mouth Waters -> menampilkan Sinus SFENOIDALIS melalui mulut terbuka!"
  },
  {
    "code": "RAD26-KHS-051",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Tulang Wajah & Mandibula: Proyeksi Eisler (Axiolateral Oblique)",
    "regulationRef": "Bontrager & Merrill's Atlas",
    "difficulty": "HOTS",
    "stem": "Untuk memvisualisasikan ramus dan korpus mandibula satu sisi bebas dari superposisi sisi kontralateral pada kasus trauma rahang bawah, proyeksi paling klasik yang digunakan radiografer adalah ...",
    "options": [
      {
        "id": "A",
        "text": "AP Aksial Towne 30° kaudal (untuk kondilus mandibula bilateral)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Rhese (Parieto-orbital oblique) untuk foramen optikum",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "SMV (Submentovertex) untuk arkus zigomatikum",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Axiolateral Oblique Mandibula (Metode Eisler — dengan penyudutan CR 25° sefalad menuju sisi mandibula yang dekat IR)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "PA Waters 37°",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Pasangan proyeksi tulang wajah wajib hafal: Mandibula lateral oblik = Eisler (25° sefalad); Arkus zigomatikum = SMV / Tangensial May; Foramen optikum = Rhese (3-point landing); Mastoid = Schuller / Law / Stenvers; Os Nasale = Lateral bilateral + Waters.",
    "tip": "Mandibula = Eisler (25° sefalad); Arkus Zigoma = SMV; Foramen Optikum = Rhese; Mastoid = Schuller/Stenvers!"
  },
  {
    "code": "RAD26-KHS-052",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Klavikula: Proyeksi AP & AP Aksial",
    "regulationRef": "Bontrager & Merrill's Atlas",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan fraktur klavikula, selain proyeksi AP tegak lurus, radiografer melakukan proyeksi AP Aksial dengan tujuan melepaskan sebagian besar bayangan klavikula dari superposisi kosta dan skapula. Arah dan sudut penyudutan Central Ray pada AP Aksial Klavikula adalah ...",
    "options": [
      {
        "id": "A",
        "text": "45° ke arah medial dari sisi lateral",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Tegak lurus 0° setinggi T10",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "10° ke arah kaudal sambil pasien ekspirasi penuh",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "15° – 30° ke arah KAUDAL pada proyeksi AP",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "15° – 30° ke arah SEFALAD (kranial) menuju pertengahan klavikula (lebih besar sudutnya pada pasien bertubuh kurus/astenik)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Klavikula AP Aksial: CR 15°–30° SEFALAD memproyeksikan klavikula ke atas di atas apeks paru dan skapula (sebaliknya, jika proyeksi PA Aksial klavikula, CR disudutkan 15°–30° KAUDAL!).",
    "tip": "Klavikula: AP Aksial = 15°–30° SEFALAD; PA Aksial = 15°–30° KAUDAL!"
  },
  {
    "code": "RAD26-KHS-053",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Kaki (Pedis) & Kalkaneus: Proyeksi Plantodorsal Axial",
    "regulationRef": "Bontrager & Merrill's Atlas",
    "difficulty": "HOTS",
    "stem": "Untuk mengevaluasi tuberositas kalkaneus (tulang tumit) dan mendeteksi fraktur kompresi atau taji tumit (calcaneal spur) secara aksial, proyeksi Plantodorsal Axial Kalkaneus dilakukan dengan posisi kaki dorsofleksi maksimal (ditarik dengan pita kain) dan penyudutan Central Ray sebesar ...",
    "options": [
      {
        "id": "A",
        "text": "40° ke arah SEFALAD (proksimal) masuk pada basis metatarsal ke-3",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "10° ke arah kaudal pada kalkaneus",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Tegak lurus 0° pada pergelangan kaki",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "60° ke arah plantar dari dorsal kaki",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "25° ke arah lateral dari malleolus medialis",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Kalkaneus Axial Plantodorsal: kaki dorsofleksi (permukaan plantar tegak lurus IR), CR 40° SEFALAD (menuju dasar metatarsal III). (Sedangkan proyeksi rutin Pedis AP memerlukan CR 10° posterior/ke arah tumit agar celah sendi tarsometatarsal terbuka!).",
    "tip": "Kalkaneus Plantodorsal Axial = Dorsofleksi + CR 40° SEFALAD; Pedis AP = CR 10° ke arah tumit!"
  },
  {
    "code": "RAD26-KHS-054",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 4 - Terminologi Arah Sinar & Posisi Radiografi (Bontrager)",
    "regulationRef": "Bontrager Textbook of Radiographic Positioning",
    "difficulty": "HOTS",
    "stem": "Seorang pasien diposisikan berdiri dengan bagian ANTERIOR KANAN tubuhnya menempel pada reseptor citra (rotasi 45°), dan sinar-X masuk dari belakang kiri menuju depan kanan. Nama posisi radiografi yang tepat berdasarkan permukaan tubuh yang paling dekat dengan reseptor citra adalah ...",
    "options": [
      {
        "id": "A",
        "text": "LPO (Left Posterior Oblique — Oblik Posterior Kiri)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "RAO (Right Anterior Oblique — Oblik Anterior Kanan)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Right Lateral Decubitus",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "LAO (Left Anterior Oblique — Oblik Anterior Kiri)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "RPO (Right Posterior Oblique — Oblik Posterior Kanan)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Aturan penamaan posisi oblik (Bontrager): posisi oblik SELALU dinamai berdasarkan SISI DAN PERMUKAAN TUBUH YANG PALING DEKAT (MENEMPEL) PADA RESEPTOR CITRA (IR)! Anterior Kanan menempel IR = RAO; Posterior Kiri menempel IR = LPO.",
    "tip": "Ingat aturan posisi oblik: Dinamai dari bagian tubuh yang MENEMPEL pada kaset/IR (Anterior Kanan nempel = RAO)!"
  },
  {
    "code": "RAD26-KHS-055",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 5 - Klasifikasi Media Kontras Positif vs Negatif & Osmolaritas",
    "regulationRef": "Snopek Fundamentals of Special Radiographic Procedures; FR Langganan",
    "difficulty": "HOTS",
    "stem": "Dalam pemeriksaan radiografi khusus menggunakan media kontras intravena (seperti BNO-IVP atau CT Scan kontras), jenis media kontras iodium yang PALING AMAN dengan risiko reaksi alergi/anafilaktoid dan nefrotoksisitas paling rendah adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Media kontras berbahan minyak (oil-based) untuk injeksi vena sistemik",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Udara ruangan atau gas CO2 sebagai media kontras positif berdensitas tinggi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Media kontras iodium larut air NON-IONIK rendah osmolaritas (LOCM — seperti Iohexol, Iopamidol, Iopromide) atau iso-osmolar (IOCM — seperti Iodixanol)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Suspensi Barium Sulfat (BaSO4) yang disuntikkan secara intravena",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Media kontras iodium IONIK hiperosmolar (HOCM — generasi lama dengan osmolaritas 5–7× plasma)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Media kontras positif (Z tinggi -> radiopak/putih): Barium Sulfat (khusus saluran cerna oral/rektal — HARAM disuntik IV & kontraindikasi pada curiga perforasi GI!) dan Iodium larut air (Non-ionik LOCM/IOCM jauh lebih aman dibanding ionik lama). Media kontras negatif (radiolusen/hitam): udara, CO2, O2.",
    "tip": "Kontras IV paling aman = Iodium NON-IONIK (LOCM/IOCM). Barium Sulfat HANYA untuk saluran cerna tanpa curiga perforasi!"
  },
  {
    "code": "RAD26-KHS-056",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 5 - Skrining Laboratorium Pra-Injeksi Kontras Intravena (eGFR / Kreatinin)",
    "regulationRef": "ACR Manual on Contrast Media; Snopek; PMK 24/2020",
    "difficulty": "HOTS",
    "stem": "Sebelum penyuntikan media kontras iodium intravena pada pemeriksaan BNO-IVP atau CT Scan kontras, pemeriksaan laboratorium fungsi ginjal yang WAJIB diverifikasi untuk mencegah Contrast-Induced Nephropathy / Post-Contrast AKI (PC-AKI) adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Kadar asam urat dan kolesterol total puasa saja",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Kadar Hemoglobin dan hitung jenis trombosit saja",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Kadar bilirubin indirek tanpa memeriksa fungsi ginjal",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Kadar Ureum, Kreatinin serum, dan estimasi laju filtrasi glomerulus (eGFR — kewaspadaan tinggi bila eGFR < 30–45 mL/menit/1,73 m²), disertai skrining riwayat alergi, asma, serta konsumsi obat Metformin pada pasien diabetes",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Tes kehamilan saja tanpa perlu mengetahui fungsi ginjal pasien usia lanjut",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Cek wajib pra-kontras IV: (1) Riwayat alergi kontras/asma, (2) Fungsi ginjal (Ureum, Kreatinin, eGFR), (3) Status kehamilan/menyusui, (4) Penggunaan Metformin (risiko asidosis laktat bila eGFR turun -> tunda sesuai protokol dokter), dan (5) Informed consent tertulis.",
    "tip": "Pra-kontras IV wajib cek: Kreatinin/eGFR + Riwayat Alergi/Asma + Metformin (DM) + Informed Consent!"
  },
  {
    "code": "RAD26-KHS-057",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 5 - Pemeriksaan BNO-IVP: Urutan Fase Pengambilan Citra (5, 15, 30 Menit & PM)",
    "regulationRef": "Snopek & Bontrager; FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan saluran kemih BNO-IVP (Intravenous Pyelography), tujuan pengambilan foto pada menit ke-5, menit ke-15, menit ke-30, dan foto Post-Miksis (PM) secara berurutan adalah untuk melihat ...",
    "options": [
      {
        "id": "A",
        "text": "Post-Miksis dilakukan sebelum penyuntikan media kontras untuk melihat batu radiolusen",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Menit ke-5: pengosongan kandung kemih; Menit ke-30: fase nefrogram awal",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Seluruh foto diambil sekaligus pada menit ke-1 setelah kontras masuk",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Menit ke-5: evaluasi kolon desendens; Menit ke-15: evaluasi lambung",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Menit ke-5: fase nefrogram (pengisian parenkim ginjal & awal kaliks); Menit ke-15: pengisian sistem pelvokaliseal & ureter proksimal; Menit ke-30: pengisian ureter menyeluruh hingga vesika urinaria penuh; dan Post-Miksis: mengevaluasi pengosongan kandung kemih serta sisa urine (residu)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Urutan klasik BNO-IVP (FR paling sering keluar!): Foto polos BNO (cek persiapan & batu opak) -> Injeksi kontras IV -> Menit ke-5 (nefrogram & kaliks) -> Menit ke-15 (pelvokaliseal & ureter) -> Menit ke-30 (ureter & buli penuh) -> Post-Miksis/PM (residu urine/pembesaran prostat).",
    "tip": "BNO-IVP: Polos -> 5 mnt (nefrogram) -> 15 mnt (pelvokaliseal/ureter) -> 30 mnt (buli penuh) -> PM (residu pengosongan)!"
  },
  {
    "code": "RAD26-KHS-058",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 5 - BNO-IVP: Fungsi Kompresi Ureter & Kontraindikasinya",
    "regulationRef": "Snopek & Bontrager; FR Radiografer",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan BNO-IVP tertentu, pemasangan sabuk kompresi abdomen di atas promontorium/tepi pelvis setelah menit ke-5 bertujuan untuk ...",
    "options": [
      {
        "id": "A",
        "text": "Menahan aliran media kontras sementara di ureter proksimal agar sistem pelvokaliseal ginjal terisi maksimal dan jelas (tetapi DIKONTRAINDIKASIKAN pada batu ureter besar, aneurisma aorta abdominalis, trauma abdomen, massa abdomen, atau pascaoperasi abdomen baru)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "Menghilangkan reaksi alergi anafilaksis akibat media kontras",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Mempercepat ekskresi media kontras keluar ke kandung kemih dalam 1 menit",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Mengurangi dosis radiasi tabung sinar-X hingga 80%",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Mendorong seluruh gas usus masuk ke dalam kandung kemih",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Kompresi ureter menahan kontras sementara di ginjal/pelvokaliseal agar distensi optimal — namun wajib dilepas bila pasien nyeri dan HARAM dipakai pada aneurisma aorta, obstruksi batu ureter, trauma/operasi abdomen baru, atau massa abdomen!",
    "tip": "Kompresi IVP = menahan kontras sementara agar pelvokaliseal penuh; KONTRAINDIKASI pada aneurisma, batu obstruksi, trauma/post-op abdomen!"
  },
  {
    "code": "RAD26-KHS-059",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 5 - Persiapan Pasien BNO-IVP & Colon in Loop (Diet Rendah Serat & Laksatif)",
    "regulationRef": "Snopek; Pedoman Pemeriksaan Kontras",
    "difficulty": "HOTS",
    "stem": "Tujuan utama persiapan pasien 1–2 hari sebelum pemeriksaan BNO-IVP atau Colon in Loop (diet rendah serat/bubur kecap, pemberian obat pencahar/laksatif, puasa 6–8 jam, serta tidak banyak berbicara/merokok sebelum pemeriksaan) adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memastikan pasien mengalami dehidrasi berat sebelum injeksi iodium",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Membersihkan saluran cerna dari feses dan meminimalkan bayangan udara/gas usus sehingga struktur ginjal, ureter, maupun mukosa kolon tampak jelas tanpa superposisi artefak feses/gas",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Mengurangi kebutuhan penggunaan grid anti-hambur saat eksposi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Menaikkan kadar gula darah pasien agar kontras lebih pekat",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Memperbanyak gas di usus besar sebagai media kontras negatif otomatis",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Feses dan gas usus menutupi batu ginjal/ureter (IVP) atau meniru polip/massa kolon (Colon in Loop); persiapan diet rendah serat, laksatif, dan mengurangi bicara/merokok (cegah aerofagia) menjamin akurasi citra — namun hindari dehidrasi berat pada pasien gangguan ginjal/DM!",
    "tip": "Persiapan IVP/Colon in Loop (diet rendah serat + laksatif + kurangi bicara/merokok) = bersihkan feses & gas usus!"
  },
  {
    "code": "RAD26-KHS-060",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 5 - Pemeriksaan Saluran Cerna Atas: OMD (Oesofagus–Maag–Duodenum) & Kontraindikasi Barium",
    "regulationRef": "Snopek & Bontrager; FR Radiografer",
    "difficulty": "HOTS",
    "stem": "Seorang pasien dicurigai mengalami perforasi lambung/usus (kebocoran saluran cerna ke rongga peritoneum) atau fistula trakeoesofageal dan memerlukan pemeriksaan radiografi kontras saluran cerna. Pemilihan media kontras yang PALING AMAN adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Suspensi Barium Sulfat (BaSO4) pekat 250% w/v",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Campuran Barium Sulfat dengan minyak goreng steril",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Media kontras iodium larut air (water-soluble iodinated contrast, seperti Gastrografin/non-ionik larut air) — BUKAN Barium Sulfat (BaSO4) karena kebocoran barium ke rongga peritoneum/mediastinum menyebabkan peritonitis/mediastinitis kimia berat",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Hanya air putih biasa tanpa media kontras",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Media kontras berbasis gadolinium intravena",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Aturan mutlak saluran cerna: Barium Sulfat (tidak larut air) DIKONTRAINDIKASIKAN KERAS pada kecurigaan perforasi saluran cerna karena tidak diserap tubuh dan memicu peritonitis/mediastinitis barium berat -> ganti dengan kontras Iodium larut air (water-soluble)!",
    "tip": "Curiga perforasi GI -> HARAM Barium Sulfat! Wajib pakai kontras Iodium larut air (water-soluble)!"
  },
  {
    "code": "RAD26-KHS-061",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 5 - Pemeriksaan Colon in Loop (Barium Enema) Teknik Kontras Ganda",
    "regulationRef": "Snopek & Bontrager",
    "difficulty": "HOTS",
    "stem": "Keunggulan utama pemeriksaan Colon in Loop menggunakan teknik Kontras Ganda (Double Contrast: memasukkan suspensi Barium Sulfat diikuti pemompaan udara/CO2 ke dalam kolon) dibandingkan kontras tunggal adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Tidak memerlukan proyeksi oblik maupun posisi lateral dekubitus",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Menghilangkan kebutuhan persiapan pencahar sebelum pemeriksaan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Dapat dilakukan secara aman pada pasien perforasi usus besar akut",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Melapisi dinding mukosa kolon secara tipis dan mendistensi lumen usus sehingga lesi kecil seperti polip, ulserasi dini, dan karsinoma dini pada mukosa tampak jauh lebih jelas",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Menggunakan media kontras intravena melalui vena kubiti",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Double Contrast (Barium + Udara/CO2) melapisi mukosa dan mengembungkan lumen kolon sehingga sensitivitas deteksi polip/lesi mukosa jauh lebih tinggi (proyeksi klasik: AP, PA, RPO/LPO untuk membuka fleksura hepatika & lienalis, Lateral Rektum, dan Post-Evakuasi).",
    "tip": "Double Contrast (Barium + Udara) = deteksi terbaik lesi mukosa/polip; Oblik membuka fleksura hepatika & lienalis!"
  },
  {
    "code": "RAD26-KHS-062",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 5 - Pemeriksaan HSG (Histerosalpingografi): Waktu Ideal & Indikasi Utama",
    "regulationRef": "Snopek & Bontrager; FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pemeriksaan Histerosalpingografi (HSG) bertujuan menilai patensi tuba falopi dan bentuk kavum uteri pada kasus infertilitas menggunakan media kontras iodium larut air. Jadwal waktu pelaksanaan HSG yang PALING IDEAL dalam siklus menstruasi pasien adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Tepat pada hari ke-1 sampai ke-3 saat perdarahan menstruasi sedang deras",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Kapan saja termasuk saat pasien sedang mengalami infeksi radang panggul (PID) aktif",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Tepat pada minggu ke-8 kehamilan untuk memastikan implantasi janin",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Hari ke-24 sampai ke-28 menjelang siklus haid berikutnya",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Hari ke-9 sampai ke-11 (atau rentang hari ke-7–12) dihitung sejak hari pertama haid terakhir (setelah perdarahan haid benar-benar bersih dan SEBELUM masa ovulasi, disertai pantang hubungan seksual agar pasti tidak sedang hamil dini)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Waktu ideal HSG: hari ke-7–12 (optimal hari ke-9–11) siklus haid -> haid sudah bersih (cegah emboli/endometriosis refluks darah) DAN sebelum ovulasi (cegah radiasi/gangguan kehamilan sangat dini). Kontraindikasi mutlak HSG: kehamilan, perdarahan aktif, dan PID/infeksi panggul aktif!",
    "tip": "HSG = evaluasi patensi tuba & kavum uteri -> ideal hari ke-9–11 siklus haid (bersih haid & pra-ovulasi); kontraindikasi hamil & PID!"
  },
  {
    "code": "RAD26-KHS-063",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 5 - Pemeriksaan Uretrografi & Sistografi Retrograd",
    "regulationRef": "Snopek & Bontrager",
    "difficulty": "HOTS",
    "stem": "Pada pasien pria dengan kecurigaan striktur uretra atau ruptur uretra akibat trauma pelvis, pemeriksaan radiografi kontras retrograd (Uretrografi Retrograd) umumnya diambil pada posisi ...",
    "options": [
      {
        "id": "A",
        "text": "RPO (Right Posterior Oblique) 30°–45° dengan tungkai bawah kanan fleksi dan tungkai kiri lurus agar uretra anterior dan posterior tampak memanjang terbuka bebas superposisi tulang panggul",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "Erect Lateral Decubitus dengan lengan di atas kepala",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "PA Prone datar dengan kedua tungkai rapat lurus",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "AP Lordotik dengan penyudutan 30° sefalad",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Posisi duduk tegak tanpa penyudutan tubuh",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "RPO 30°–45° (dengan penis ditarik ringan sejajar jaringan lunak paha kanan) memproyeksikan seluruh jalur uretra (penile, bulbar, membranosa, prostatika) bebas superposisi tulang pelvis.",
    "tip": "Uretrografi Retrograd pria -> posisi RPO 30°–45° untuk membentangkan panjang uretra bebas superposisi pelvis!"
  },
  {
    "code": "RAD26-KHS-064",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 5 - Tatalaksana Reaksi Media Kontras & Kegawatdaruratan di Ruang Radiologi",
    "regulationRef": "ACR Manual on Contrast Media; K3 & Keselamatan Pasien Radiologi",
    "difficulty": "HOTS",
    "stem": "Beberapa menit setelah penyuntikan media kontras iodium intravena, pasien tiba-tiba mengeluh gatal hebat menyeluruh, suara serak (edema laring), sesak napas disertai mengi (bronkospasme), dan tekanan darah turun drastis menjadi 75/40 mmHg. Tindakan darurat pertama radiografer adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memberikan salep kulit biasa dan memantau sendiri selama 1 jam tanpa memanggil dokter",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "SEGERA menghentikan injeksi kontras (pertahankan akses IV), mengaktifkan tim darurat/memanggil dokter radiologi/code blue segera, memposisikan pasien aman & memberikan oksigen tinggi, serta menyiapkan trolley emergency terutama Epinefrin (Adrenalin) 1:1.000 IM dan cairan resusitasi",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Memindahkan pasien ke ruang tunggu umum agar tidak mengganggu antrean CT Scan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Melepas langsung jarum infus pasien lalu menyuruhnya minum air putih di ruang tunggu",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Melanjutkan pemeriksaan hingga seluruh fase selesai dulu baru memanggil dokter",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Reaksi anafilaktoid berat (hipotensi, bronkospasme, edema laring) mengancam nyawa dalam hitungan menit! Pertahankan jalur IV (jangan dicabut!), hentikan kontras, panggil dokter/code blue segera, beri oksigen, siapkan Epinefrin IM & cairan IV kristaloid.",
    "tip": "Reaksi kontras berat = Hentikan kontras + JANGAN cabut IV + Panggil dokter/Code Blue + O2 + Siapkan Epinefrin!"
  },
  {
    "code": "RAD26-KHS-065",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 5 - Penanganan Ekstravasasi Media Kontras Intravena",
    "regulationRef": "ACR Manual on Contrast Media; Standar Pelayanan Radiologi",
    "difficulty": "HOTS",
    "stem": "Saat penyuntikan media kontras menggunakan power injector pada CT Scan, pasien mengeluh nyeri panas dan tampak pembengkakan tegang pada lokasi pemasangan infus di fossa kubiti (ekstravasasi media kontras). Langkah segera yang tepat dilakukan radiografer adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyuntikkan ulang kontras dalam jumlah dua kali lipat pada vena yang persis sama",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Membiarkan power injector menyelesaikan sisa volume kontras agar pemeriksaan tidak diulang",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Segera menghentikan injeksi, melakukan evaluasi klinis lokasi bengkak (cek perfusi/nadi distal, warna kulit, sensasi), melepas kanula dengan lembut bila tidak ada protokol aspirasi khusus, mengelevasikan ekstremitas di atas level jantung, memberikan kompres dingin/hangat sesuai protokol RS, dan melaporkan segera kepada dokter radiologi/DPJP untuk dokumentasi & pemantauan",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Langsung memulangkan pasien tanpa pemeriksaan perfusi distal maupun catatan medis",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Memijat kuat-kuat area bengkak agar cairan kontras cepat menyebar ke pembuluh darah",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Ekstravasasi kontras volume besar berisiko sindrom kompartemen/nekrosis kulit. Langkah cepat: hentikan injeksi segera, nilai neurovaskular distal (nadi, CRT, nyeri hebat/melepuh), elevasi lengan, kompres sesuai protokol, dokumentasikan volume/jenis kontras, dan laporkan dokter segera!",
    "tip": "Ekstravasasi kontras -> STOP injeksi segera + cek perfusi distal + elevasi lengan + lapor dokter & dokumentasikan!"
  },
  {
    "code": "RAD26-KHS-066",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 5 - Pemeriksaan Oesofagografi (Barium Swallow): Posisi RAO",
    "regulationRef": "Snopek & Bontrager",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan Oesofagografi (Barium Swallow) untuk menilai anatomi esofagus secara menyeluruh di rongga mediastinum, posisi oblik yang PALING UTAMA digunakan agar bayangan esofagus tampak jelas di antara korpus vertebra torakalis dan bayangan jantung adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Left Lateral Decubitus",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "AP Supinasi murni 0°",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "AP Lordotik 30°",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "RAO (Right Anterior Oblique) 35°–40°",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "LAO 70° posisi berdiri",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Posisi RAO 35°–40° memproyeksikan esofagus tepat di ruang bebas antara bayangan jantung (anterior) dan kolumna vertebra torakalis (posterior) tanpa superposisi.",
    "tip": "Oesofagografi (Barium Swallow) -> RAO 35°–40° = membebaskan esofagus di antara jantung dan vertebra!"
  },
  {
    "code": "RAD26-KHS-067",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - CT Scan: Skala Hounsfield Unit (HU) Jaringan Tubuh",
    "regulationRef": "Buku Teks CT Scan (Seeram / Romans); FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pada sistem CT Scan, nilai atenuasi jaringan dinyatakan dalam skala Hounsfield Unit (HU) dengan dua titik kalibrasi baku (air murni = 0 HU dan udara = −1.000 HU). Rentang nilai HU yang tepat untuk jaringan LEMAK, DARAH AKUT (perdarahan intrakranial akut), dan TULANG KORTIKAL PADAT secara berturut-turut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Lemak: +50 s.d. +80 HU; Darah akut: −100 HU; Tulang padat: 0 HU",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Lemak: −1.000 HU; Darah akut: 0 HU; Tulang padat: +40 HU",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Lemak: +100 s.d. +300 HU; Darah akut: −500 HU; Tulang padat: −100 HU",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Seluruh jaringan lunak dan tulang memiliki nilai HU negatif",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Lemak: −100 s.d. −50 HU; Darah akut: +50 s.d. +80 HU; Tulang kortikal padat: +700 s.d. +1.000 HU (atau lebih)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Hafal mati skala HU (FR CT Scan wajib!): Udara = −1.000 HU; Paru = −700 s.d. −500 HU; Lemak = −100 s.d. −50 HU; Air murni = 0 HU; CSF = 0 s.d. +15 HU; Jaringan lunak/otak = +20 s.d. +60 HU; Darah akut (hiperdens) = +50 s.d. +80 HU; Tulang padat = +700 s.d. +3.000 HU.",
    "tip": "Hafal HU kunci: Udara −1000 | Lemak −100 s.d. −50 | Air 0 | Darah akut +50–80 | Tulang >= +700–1000!"
  },
  {
    "code": "RAD26-KHS-068",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - CT Scan: Hitungan Window Width (WW) & Window Level (WL)",
    "regulationRef": "Buku Teks CT Scan (Seeram); FR Langganan",
    "difficulty": "HOTS",
    "stem": "Saat mengevaluasi citra CT Scan abdomen, radiografer mengatur Window Level (WL) pada +40 HU dan Window Width (WW) sebesar 400 HU. Rentang nilai Hounsfield Unit yang ditampilkan dalam gradasi skala abu-abu (grayscale) pada monitor adalah ...",
    "options": [
      {
        "id": "A",
        "text": "−160 HU hingga +240 HU (nilai di bawah −160 tampak hitam penuh, nilai di atas +240 tampak putih penuh)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "+40 HU hingga +440 HU",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "0 HU hingga +400 HU",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "−200 HU hingga +200 HU",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "−360 HU hingga +440 HU",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Rumus Windowing CT: Batas bawah = WL − (WW/2) = 40 − 200 = −160 HU; Batas atas = WL + (WW/2) = 40 + 200 = +240 HU. Prinsip: WW SEMPIT (misal Brain WW 80, WL 40) = kontras TINGGI; WW LEBAR (misal Lung WW 1500 WL −600, Bone WW 2000 WL 500) = skala abu-abu luas/kontras rendah.",
    "tip": "Rentang Grayscale CT = WL ± (WW/2)! WW sempit = kontras tinggi (Brain); WW lebar = detail luas (Lung/Bone)."
  },
  {
    "code": "RAD26-KHS-069",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - CT Scan: Hitungan Pitch Heliks & Dampaknya terhadap Dosis/Resolusi",
    "regulationRef": "Buku Teks CT Scan (Seeram); FR Sangat Konsisten",
    "difficulty": "HOTS",
    "stem": "Pada pemindaian CT Scan heliks 16-slice dengan lebar kolimasi total berkas 20 mm (16 × 1,25 mm) dan pergerakan meja (table feed) sebesar 30 mm per satu rotasi penuh 360° tabung, berapakah nilai Pitch serta pengaruh kenaikan Pitch > 1 terhadap dosis pasien?",
    "options": [
      {
        "id": "A",
        "text": "Pitch = 0,5; pitch > 1 menyebabkan irisan saling bertumpuk (overlapping) berat",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Pitch = 1,5; menaikkan pitch > 1 mempercepat waktu pindai dan MENURUNKAN dosis radiasi pasien (bila mAs tetap), namun sedikit menurunkan resolusi spasial sumbu-Z",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "Pitch = 1,5; menaikkan pitch > 1 selalu menaikkan dosis radiasi pasien secara drastis",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Pitch = 2,0; pitch tidak memiliki pengaruh sama sekali terhadap waktu pindai maupun dosis",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Pitch = 0,67; menaikkan pitch > 1 menggandakan dosis radiasi pasien",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Rumus Pitch CT = Table movement per rotation / Total collimated beam width = 30 mm / 20 mm = 1,5. Pitch < 1 = tumpang tindih (dosis naik, resolusi Z tinggi); Pitch = 1 = bersinggungan tepat; Pitch > 1 = pemindaian lebih cepat, dosis pasien TURUN (berbanding terbalik dgn pitch jika mAs tidak otomatis dikompensasi).",
    "tip": "Pitch = Pergerakan meja / Lebar kolimasi total. Pitch > 1 -> cepat & dosis turun (tapi resolusi Z agak turun)."
  },
  {
    "code": "RAD26-KHS-070",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - CT Scan Kepala Non-Kontras: Indikasi Utama & Protokol Dasar",
    "regulationRef": "Buku Teks CT Scan; PNPK Stroke Kemenkes",
    "difficulty": "HOTS",
    "stem": "Pasien usia 62 tahun datang ke IGD dengan kelemahan mendadak sisi tubuh kanan dan bicara pelo sejak 2 jam lalu (curiga stroke akut). Pemeriksaan pencitraan lini pertama (first-line imaging) paling cepat dan tepat untuk membedakan stroke perdarahan (hemoragik) vs stroke sumbatan (iskemik) adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Foto Polos Kranium AP dan Lateral",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "CT Scan Kepala dengan kontras intravena dosis ganda sebagai pemeriksaan pertama",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "CT Scan Kepala TANPA KONTRAS (Non-Contrast Brain CT) segera, karena darah akut tampak hiperdens (+50 s.d. +80 HU) dengan jelas dalam hitungan menit tanpa tertutupi penyangatan kontras",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Ultrasonografi Transkranial sebagai pengganti CT kepala",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "MRI Kepala berdurasi 45 menit sebelum menyingkirkan perdarahan akut",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "CT Kepala NON-KONTRAS adalah standar emas lini pertama stroke akut (door-to-CT <=25 menit) karena cepat, tersedia luas, dan sangat sensitif mendeteksi darah akut (hiperdens) untuk menentukan kelayakan terapi trombolisis (rtPA) pada stroke iskemik.",
    "tip": "Stroke akut -> CT Kepala NON-KONTRAS segera! (Darah akut = hiperdens/putih; Infark = hipodens/gelap)."
  },
  {
    "code": "RAD26-KHS-071",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - CT Scan: Indikator Dosis Pasien CTDIvol & DLP",
    "regulationRef": "Peraturan BAPETEN No. 4/2020; Buku Teks CT Scan",
    "difficulty": "HOTS",
    "stem": "Dua besaran standar dosimetri CT Scan yang tampil di konsol operator dan wajib dicatat untuk pemantauan Diagnostic Reference Level (DRL) BAPETEN adalah CTDIvol (satuan mGy) dan DLP (Dose Length Product, satuan mGy·cm). Hubungan matematis antara DLP dan CTDIvol adalah ...",
    "options": [
      {
        "id": "A",
        "text": "DLP tidak dipengaruhi oleh panjang rentang scan pasien",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "CTDIvol diukur dalam satuan Sievert (Sv) dan DLP dalam satuan Tesla (T)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "DLP = CTDIvol ÷ Panjang area pemindaian",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "DLP = CTDIvol × Panjang area pemindaian (scan length dalam cm)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "DLP = kVp × mAs × Pitch",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "CTDIvol (mGy) mengukur intensitas dosis rata-rata per irisan pada fantom standar, sedangkan DLP (mGy·cm) = CTDIvol × Scan Length (cm) menggambarkan total energi radiasi yang diserap sepanjang rentang pindai (makin panjang scan length melebihi organ target, makin besar DLP!).",
    "tip": "DLP (mGy·cm) = CTDIvol (mGy) × Panjang Scan (cm) -> jaga scan length ketat sesuai indikasi klinis!"
  },
  {
    "code": "RAD26-KHS-072",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - CT Scan: Fase Vaskular Kontras Abdomen (Arteri, Vena Porta, Ekskresi)",
    "regulationRef": "Buku Teks CT Scan (Romans / Seeram)",
    "difficulty": "HOTS",
    "stem": "Pada pemeriksaan CT Scan Abdomen multifase (misalnya evaluasi lesi hati/hepatoma atau trauma organ padat), rentang waktu tunda (delay time) setelah awal injeksi kontras untuk memperoleh FASE VENA PORTA (parenkim hati menyangat maksimal) secara tipikal adalah sekitar ...",
    "options": [
      {
        "id": "A",
        "text": "20 – 30 detik (merupakan fase arteri hepatik/aorta)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "5 – 10 menit (merupakan fase ekskresi/delayed untuk sistem pelvokaliseal ginjal)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "30 menit pascainjeksi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "5 – 10 detik setelah awal injeksi kontras",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "60 – 75 detik setelah awal injeksi kontras",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Fase kontras CT Abdomen standar: Fase Arteri = 25–35 detik (aorta & pembuluh arteri menyangat terang); Fase Vena Porta (parenkim hepar/limpa optimal) = 60–75 detik; Fase Nefrografik ginjal = 90–100 detik; Fase Ekskresi/Delayed = 5–10 menit.",
    "tip": "Delay CT Abdomen: Arteri ~25–35 dtk | Vena Porta ~60–75 dtk | Delayed/Ekskresi ~5–10 mnt."
  },
  {
    "code": "RAD26-KHS-073",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - CT Scan: Identifikasi Artefak CT (Ring, Beam Hardening, Motion)",
    "regulationRef": "Buku Teks CT Scan (Seeram); FR Radiografer",
    "difficulty": "HOTS",
    "stem": "Pada citra rekonstruksi CT Scan kepala tampak artefak berbentuk lingkaran konsentris melingkari pusat citra (Ring Artifact). Penyebab teknis paling spesifik dari Ring Artifact pada CT Scan generasi ketiga adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Kerusakan atau ketidaksesuaian kalibrasi pada satu atau lebih elemen detektor (solusinya: lakukan air calibration harian atau perbaikan detektor oleh teknisi)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "Pengerasan berkas sinar-X melewati tulang petrosus fossa posterior (menyebabkan Beam Hardening / Hounsfield bar)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Pitch terlalu besar pada pasien obesitas",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Pasien menggerakkan kepala saat pemindaian (menyebabkan Motion/Streak Artifact)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Terdapat tambalan gigi logam (menyebabkan Metal/Starburst Streak Artifact)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Artefak CT wajib hafal: Ring Artifact = detektor error/butuh kalibrasi udara (air calibration); Beam Hardening = garis gelap/cupping di antara dua tulang padat; Partial Volume = irisan terlalu tebal; Metal Streak = implan logam; Motion = pasien bergerak.",
    "tip": "Ring Artifact CT = detektor rusak/perlu kalibrasi! (Beda dari Metal Streak, Motion, & Beam Hardening)."
  },
  {
    "code": "RAD26-KHS-074",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - MRI Dasar: Perbedaan Pembobotan Citra T1-Weighted vs T2-Weighted",
    "regulationRef": "Fisika & Teknik Pencitraan MRI; FR Radiografer",
    "difficulty": "HOTS",
    "stem": "Dalam pencitraan MRI otak konvensional (Spin Echo), karakteristik sinyal cairan serebrospinal (CSF/air bebas) dan lemak pada citra pembobotan T1-Weighted (TR pendek, TE pendek) dibandingkan T2-Weighted (TR panjang, TE panjang) secara berturut-turut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "MRI menggunakan sinar-X berenergi tinggi sehingga lemak tampak radiopak",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "T1W: cairan (CSF) tampak GELAP (hipointens) dan lemak TERANG (hiperintens); T2W: cairan (CSF) dan edema/patologi tampak TERANG (hiperintens)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "T1W memakai TR panjang–TE panjang, sedangkan T2W memakai TR pendek–TE pendek",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Keduanya menampilkan air bebas sebagai warna putih paling terang",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "T1W: cairan tampak sangat terang dan tulang kortikal tampak paling terang; T2W: cairan tampak hitam pekat",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Kunci emas MRI: T1W (TR pendek, TE pendek — 'Anatomy'): Lemak = terang, Air/CSF = GELAP. T2W (TR panjang, TE panjang — 'Pathology/H2O'): Air/CSF/Edema = TERANG (hiperintens). FLAIR = seperti T2W (patologi tetap terang) tapi sinyal air bebas/CSF ditekan jadi GELAP!",
    "tip": "T1W (TR/TE pendek): Lemak terang, Air gelap; T2W (TR/TE panjang): Air/Edema TERANG (WW2 = Water White on T2)!"
  },
  {
    "code": "RAD26-KHS-075",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - MRI: Kontraindikasi Absolut & Skrining Keselamatan MRI",
    "regulationRef": "K3 Radiologi & ACR MR Safety",
    "difficulty": "HOTS",
    "stem": "Sebelum pasien memasuki ruang magnet MRI (Zona IV), radiografer wajib melakukan skrining keselamatan tertulis dan verifikasi fisik. Kondisi berikut yang merupakan KONTRAINDIKASI ABSOLUT (berbahaya/fatal) untuk pemeriksaan MRI adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Pasien yang baru saja menjalani foto rontgen toraks 1 jam sebelumnya",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Adanya fraktur tulang tibia tertutup tanpa implan feromagnetik",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Terpasangnya alat pacu jantung (cardiac pacemaker) konvensional non-MR conditional, klip aneurisma otak feromagnetik, atau serpihan logam feromagnetik di dalam bola mata",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Riwayat alergi makanan laut atau iodium ringan (MRI tidak memakai kontras iodium, melainkan berbasis Gadolinium bila diperlukan)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Pasien anak usia 5 tahun yang kooperatif tanpa implan logam",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Medan magnet kuat dan pulsa RF MRI dapat menggeser klip aneurisma/serpihan logam mata (torsi/tarikan fatal) serta mengganggu fungsi atau memanaskan kabel pacemaker non-MR conditional.",
    "tip": "Kontraindikasi absolut MRI = Pacemaker non-MR conditional, klip aneurisma feromagnetik, serpihan logam intraokular!"
  },
  {
    "code": "RAD26-KHS-076",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - Mamografi: Proyeksi Rutin (CC & MLO) serta Fungsi Kompresi Payudara",
    "regulationRef": "Bontrager & Standar Mamografi Kemenkes; FR Radiografer",
    "difficulty": "HOTS",
    "stem": "Dua proyeksi standar rutin pada pemeriksaan Mamografi skrining maupun diagnostik adalah Craniocaudal (CC) dan Mediolateral Oblique (MLO). Tujuan utama dilakukan KOMPRESI payudara yang adekuat saat mamografi adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memperbesar magnifikasi lesi agar tumor tampak dua kali lebih besar",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Hanya untuk menahan rasa cemas pasien tanpa efek terhadap dosis maupun ketajaman",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Menghilangkan seluruh jaringan lemak payudara dari citra",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Meratakan ketebalan jaringan payudara, mengurangi radiasi hambur, meningkatkan ketajaman/resolusi kontras (memisahkan struktur jaringan & mengurangi OID/gerak), sekaligus MENURUNKAN dosis radiasi rata-rata kelenjar (MGD)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "Menaikkan tegangan tabung hingga 120 kVp agar sinar-X menembus lebih keras",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Mamografi menggunakan kVp rendah (25–32 kVp, target Molibdenum/Rhodium untuk kontras jaringan lunak tinggi) dan kompresi kuat terukur guna meratakan ketebalan, mencegah blur gerak, mengurangi scatter, dan menurunkan dosis kelenjar (Mean Glandular Dose / MGD).",
    "tip": "Mamografi: Proyeksi rutin = CC & MLO; kVp rendah (25–32 kVp); Kompresi = dosis turun + scatter turun + ketajaman naik!"
  },
  {
    "code": "RAD26-KHS-077",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - Ultrasonografi (USG): Prinsip Piezoelektrik & Keamanan Non-Pengion",
    "regulationRef": "Fisika Pencitraan Medis (Bushong)",
    "difficulty": "HOTS",
    "stem": "Prinsip fisika pembangkitan dan penerimaan gelombang suara frekuensi tinggi (2–15 MHz) pada transduser Ultrasonografi (USG) medis yang mengubah energi listrik menjadi getaran mekanik gelombang suara dan sebaliknya disebut efek ...",
    "options": [
      {
        "id": "A",
        "text": "Efek Termionik (pelepasan elektron filamen katoda tabung X-ray)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Resonansi Magnetik Nuklir proton hidrogen",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Efek Fotolistrik (penyerapan foton sinar-X)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Efek Compton (hamburan radiasi pengion)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Efek Piezoelektrik (pada kristal PZT — Lead Zirconate Titanate — di dalam transduser, dan USG bebas radiasi pengion sehingga sangat aman untuk ibu hamil & anak)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Transduser USG memanfaatkan efek piezoelektrik (kristal PZT) dan gelombang mekanik non-pengion (aman bagi janin/hamil). Ingat aturan frekuensi transduser: frekuensi TINGGI (linear 7–15 MHz) = resolusi tinggi, penetrasi dangkal (tiroid/payudara/muskuloskeletal); frekuensi RENDAH (konveks 2–5 MHz) = penetrasi dalam (abdomen/obstetri).",
    "tip": "USG = Efek Piezoelektrik (non-pengion!). Frekuensi tinggi = dangkal & tajam; Frekuensi rendah = penetrasi dalam."
  },
  {
    "code": "RAD26-KHS-078",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - Jaminan Mutu (QA/QC): Analisis Pengulangan Citra (Reject Analysis)",
    "regulationRef": "Program Jaminan Mutu Radiologi; PMK 24/2020; FR Radiografer",
    "difficulty": "HOTS",
    "stem": "Dalam evaluasi mutu triwulanan di instalasi radiologi digital, tercatat total 400 eksposi radiografi konvensional dengan jumlah citra yang ditolak/diulang (reject) sebanyak 28 citra. Berapakah persentase Reject Rate instalasi tersebut dan bagaimana interpretasi mutunya?",
    "options": [
      {
        "id": "A",
        "text": "7% — melampaui batas toleransi ideal (<= 5%), sehingga wajib dilakukan analisis penyebab dominan (seperti kesalahan posisi, kolimasi, artefak, atau faktor eksposi) dan tindak lanjut perbaikan",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "B",
        "text": "0,7% — tidak perlu evaluasi penyebab pengulangan",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "7% — masih tergolong ideal karena batas toleransi radiologi adalah 20%",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "2,8% — sangat baik dan jauh di bawah batas toleransi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "14% — masih dalam batas wajar radiologi konvensional",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Reject Rate = (Jumlah citra ditolak / Total eksposi) × 100% = (28 / 400) × 100% = 7%. Standar mutu internasional & nasional (AAPM/WHO/Kemenkes) menargetkan reject rate radiografi digital ideal <= 5% (atau bahkan <= 2–5%); angka 7% menuntut audit akar penyebab (positioning error umumnya penyumbang terbesar di era DR!).",
    "tip": "Reject Rate = (Reject / Total) × 100%. Target ideal <= 5% -> bila > 5%, wajib audit penyebab (tersering: positioning error!)."
  },
  {
    "code": "RAD26-KHS-079",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - Jaminan Mutu (QC) Pesawat Sinar-X: Uji Kesesuaian Berkas Cahaya & Sinar-X",
    "regulationRef": "Peraturan BAPETEN No. 2/2022; Buku QC Radiologi",
    "difficulty": "HOTS",
    "stem": "Dalam pengujian kendali mutu (QC) rutin kolimator pesawat sinar-X, radiografer menguji kesesuaian antara luas lapangan cahaya kolimator dengan berkas sinar-X aktual (beam alignment & congruence test) pada SID 100 cm. Batas toleransi penyimpangan maksimal tiap sisi (ΔX atau ΔY) sesuai standar BAPETEN adalah tidak boleh melebihi ...",
    "options": [
      {
        "id": "A",
        "text": "0,01 mm mutlak tanpa toleransi",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "2% dari SID (yaitu <= 2 cm pada SID 100 cm, dengan jumlah total penyimpangan |ΔX| + |ΔY| <= 3% dari SID)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "C",
        "text": "10% dari SID (<= 10 cm pada SID 100 cm)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "25% dari ukuran kaset terbesar",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "15% dari SID",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Standar BAPETEN No. 2/2022 untuk Uji Kesesuaian Kolimasi: selisih berkas cahaya terhadap berkas sinar-X pada tiap sisi <= 2% SID (2 cm pada SID 100 cm), total selisih |ΔX|+|ΔY| <= 3% SID, ketegaklurusan berkas <= 1,5° (atau <= 3° sesuai kategori alat), dan iluminasi lampu kolimator >= 100 lux pada jarak 100 cm.",
    "tip": "QC Kolimasi BAPETEN: Selisih cahaya vs X-ray tiap sisi <= 2% SID (total <= 3% SID); Iluminasi >= 100 lux!"
  },
  {
    "code": "RAD26-KHS-080",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - Jaminan Mutu (QC): Uji Akurasi Tegangan (kVp) & Reproduksibilitas",
    "regulationRef": "Peraturan BAPETEN No. 2/2022",
    "difficulty": "HOTS",
    "stem": "Berdasarkan lampiran nilai lolos Uji Kesesuaian pesawat sinar-X radiografi umum (Peraturan BAPETEN Nomor 2 Tahun 2022), batas toleransi maksimum penyimpangan akurasi tegangan tabung (e_maks kVp) dan Koefisien Variasi (CV) uji reproduksibilitas keluaran radiasi secara berturut-turut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Penyimpangan akurasi kVp <= 0,1% dan CV reproduksibilitas <= 1,0",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Penyimpangan akurasi kVp <= 30% dan CV reproduksibilitas <= 0,25",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Penyimpangan akurasi kVp <= 10% dan Koefisien Variasi (CV) reproduksibilitas <= 0,05 (5%)",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "D",
        "text": "Penyimpangan akurasi kVp <= 50% dan CV reproduksibilitas <= 0,50",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Tidak terdapat batas toleransi akurasi tegangan tabung pada pesawat diagnostik",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "Nilai lolos Uji Kesesuaian BAPETEN 2/2022 (Radiografi Umum): Akurasi kVp <= ±10%; Akurasi waktu penyinaran <= ±10%; Reproduksibilitas (CV) <= 0,05; Linearitas (CL) <= 0,1; Kebocoran wadah tabung <= 1 mGy/jam pada jarak 1 m.",
    "tip": "Nilai lolos BAPETEN 2/2022: Akurasi kVp & waktu <= 10% | Reproduksibilitas CV <= 0,05 | Linearitas CL <= 0,1!"
  },
  {
    "code": "RAD26-KHS-081",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - QC Harian CT Scan: Uji Kalibrasi Udara & Fantom Air (Water Phantom)",
    "regulationRef": "Peraturan BAPETEN No. 2/2022; Buku Teks CT Scan",
    "difficulty": "HOTS",
    "stem": "Sebelum melayani pasien pertama setiap pagi, prosedur kendali mutu (QC) harian rutin yang dilakukan radiografer pada pesawat CT Scan meliputi pemanasan tabung (tube warm-up) dan air calibration/uji fantom air. Tujuan uji fantom air harian adalah memastikan akurasi CT Number air murni berada tepat di sekitar ...",
    "options": [
      {
        "id": "A",
        "text": "−50 HU agar setara dengan jaringan lemak",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "+500 HU agar tulang tampak jelas",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "+100 HU hingga +200 HU",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "0 HU (dengan batas toleransi akurasi standar sekitar 0 ± 4 HU hingga ± 5 HU) serta keseragaman (uniformity) dan tingkat noise yang stabil tanpa ring artifact",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      },
      {
        "id": "E",
        "text": "−1.000 HU (nilai standar udara, bukan air)",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      }
    ],
    "explanation": "QC harian CT Scan wajib: (1) Tube warm-up (mencegah thermal shock/retak anoda!), (2) Air calibration (mencegah ring artifact), dan (3) Water phantom check (memastikan CT number air = 0 ± 4 HU/±5 HU, uniformitas, dan noise dalam batas normal).",
    "tip": "QC harian CT Scan = Tube warm-up + Air calibration + Water phantom (air = 0 ± 4 HU)!"
  },
  {
    "code": "RAD26-KHS-082",
    "category": "TWK",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "SKB_PPPK_RADIOGRAFER_TERAMPIL_2026_2027",
    "topic": "Klaster 6 - Pemeliharaan Pencegahan Tabung Sinar-X: Prosedur Tube Warm-Up",
    "regulationRef": "Fisika Radiodiagnostik & Manajemen Peralatan Radiologi",
    "difficulty": "HOTS",
    "stem": "Mengapa pesawat sinar-X konvensional maupun CT Scan yang telah dimatikan semalaman (tabung dingin) WAJIB menjalani prosedur pemanasan tabung (tube warm-up) dengan eksposi bertahap dari energi rendah sebelum diberikan eksposi berenergi tinggi pada pasien pertama?",
    "options": [
      {
        "id": "A",
        "text": "Untuk menghapus seluruh data pasien dari server PACS rumah sakit",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "B",
        "text": "Untuk mengubah arus bolak-balik menjadi radiasi gamma",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "C",
        "text": "Untuk menurunkan nilai tegangan listrik rumah sakit sebelum jam operasional",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "D",
        "text": "Untuk membersihkan permukaan kaca timbal ruang operator secara otomatis",
        "score": 0,
        "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
      },
      {
        "id": "E",
        "text": "Untuk memanaskan piringan anoda tungsten secara bertahap agar mencegah kejutan termal (thermal shock) yang dapat menyebabkan retaknya anoda atau putusnya filamen tabung sinar-X",
        "score": 5,
        "reason": "Benar (+5). Sesuai standar profesi radiografer (Kepmenkes 316/2020), Permenkes 24/2020, PP 45/2023, dan BAPETEN terbaru."
      }
    ],
    "explanation": "Anoda dingin yang langsung menerima bombardir elektron berenergi tinggi mengalami pemuaian tidak merata (thermal shock) sehingga mudah retak (cracked anode) dan memperpendek umur tabung sinar-X yang sangat mahal.",
    "tip": "Tube warm-up pagi hari = cegah thermal shock / retaknya piringan anoda tungsten!"
  }
];
