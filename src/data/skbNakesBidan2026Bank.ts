import type { Question } from '../types';

/**
 * Bank Soal Simulasi SKB CAT / Teknis PPPK Khusus Bidan (Ahli Pertama & Terampil) 2026/2027 (100 Soal)
 * 24 Soal Kebidanan Umum (BIDAN26-UMUM-001..024) + 76 Soal Kebidanan Khusus (BIDAN26-KHS-001..076) · Benar +5 / Salah 0 · Maks 500 · 90 Menit
 */
export const SKB_PPPK_BIDAN_2026: Question[] = [
    {
      "code": "BIDAN26-UMUM-001",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Etik Legal: Regulasi Aktif Kebidanan dalam UU No. 17/2023",
      "regulationRef": "UU No. 17/2023 tentang Kesehatan; PP No. 28/2024",
      "difficulty": "HOTS",
      "stem": "Setelah berlakunya UU Nomor 17 Tahun 2023 tentang Kesehatan (yang mencabut UU Nomor 4 Tahun 2019 tentang Kebidanan) dan PP Nomor 28 Tahun 2024, ketentuan penyelenggaraan praktik mandiri maupun di fasyankes bagi Bidan yang berlaku adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Bidan wajib memiliki STR berlaku seumur hidup dan Surat Izin Praktik berlaku selama 5 tahun",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Bidan tidak lagi memerlukan SIP selama sudah memiliki ijazah D-III atau Profesi Bidan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Bidan lulusan D-III diperbolehkan membuka Tempat Praktik Mandiri Bidan (TPMB) baru tanpa pendidikan profesi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Kewenangan bidan dalam pelayanan persalinan dihapus sepenuhnya di fasilitas kesehatan tingkat pertama",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "STR Bidan tetap wajib diperpanjang setiap 5 tahun sekali melalui rekomendasi organisasi profesi tunggal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "UU No. 17/2023 menetapkan STR berlaku seumur hidup dan SIP berlaku 5 tahun (diperpanjang via kecukupan SKP); praktik mandiri bidan (TPMB) mensyaratkan kualifikasi pendidikan profesi bidan sesuai ketentuan peralihan/regulasi aktif.",
      "tip": "UU 17/2023: STR seumur hidup, SIP 5 tahun (berbasis SKP), dan praktik mandiri (TPMB) bagi Bidan Profesi."
    },
    {
      "code": "BIDAN26-UMUM-002",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Standar Profesi Bidan (7 Area Kompetensi)",
      "regulationRef": "Kepmenkes No. HK.01.07/MENKES/320/2020; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Berdasarkan Keputusan Menteri Kesehatan Nomor HK.01.07/MENKES/320/2020 tentang Standar Profesi Bidan, tujuh area kompetensi utama yang wajib dikuasai setiap bidan meliputi etik legal & keselamatan klien, komunikasi efektif, pengembangan diri & profesionalisme, landasan ilmiah praktik kebidanan, keterampilan klinis, promosi kesehatan & konseling, serta ...",
      "options": [
        {
          "id": "A",
          "text": "Bedah obstetri mayor mandiri",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Manajemen dan kepemimpinan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Radiologi diagnostik lanjutan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Pemasaran komersial produk bayi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Manajemen farmasi industri",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tujuh area kompetensi Standar Profesi Bidan (Kepmenkes 320/2020): (1) Etik legal & keselamatan klien, (2) Komunikasi efektif, (3) Pengembangan diri & profesionalisme, (4) Landasan ilmiah, (5) Keterampilan klinis, (6) Promosi kesehatan & konseling, dan (7) Manajemen & kepemimpinan.",
      "tip": "Hafal 7 Area Kompetensi Bidan (Kepmenkes 320/2020) — menjadi tulang punggung kisi-kisi B/5457/2024!"
    },
    {
      "code": "BIDAN26-UMUM-003",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Perbedaan Kewenangan Bidan Terampil vs Ahli Pertama",
      "regulationRef": "PermenPANRB No. 36/2019; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Mengacu pada PermenPANRB Nomor 36 Tahun 2019 dan kisi-kisi Surat MenPANRB B/5457/2024, perbedaan ruang lingkup kegiatan antara Bidan Terampil dan Bidan Ahli Pertama yang paling tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Bidan Ahli Pertama tidak memiliki kewenangan memberikan konseling kesehatan reproduksi dan KB",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Bidan Terampil tidak diperbolehkan menolong persalinan fisiologis kala I–IV di fasyankes",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Terampil menangani kasus fisiologis dasar; Ahli Pertama menangani pengkajian lanjutan serta penyulit",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Tidak terdapat perbedaan jenjang jabatan maupun rincian materi pokok antara Bidan Terampil dan Bidan Ahli Pertama",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Bidan Terampil berwenang penuh melakukan seksio sesarea darurat, sedangkan Bidan Ahli Pertama hanya mengurus kohort",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "PermenPANRB 36/2019 dan B/5457/2024 membedakan penekanan Bidan Terampil (kasus fisiologis dasar, KB oral/kondom, pengelolaan pelayanan kebidanan) dan Bidan Ahli Pertama (asuhan komprehensif, kolaborasi patologis/gadar, penggerakan peran serta masyarakat & pemberdayaan perempuan).",
      "tip": "B/5457/2024 poin 7: Bidan Ahli Pertama = Pemberdayaan Perempuan & Peran Serta Masyarakat; Bidan Terampil = Pengelolaan Pelayanan Kebidanan."
    },
    {
      "code": "BIDAN26-UMUM-004",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Syarat Tim Penolong Persalinan di Fasyankes (Permenkes 21/2021)",
      "regulationRef": "Permenkes No. 21/2021 Pasal 16",
      "difficulty": "HOTS",
      "stem": "Sesuai Pasal 16 Permenkes Nomor 21 Tahun 2021, persalinan wajib dilakukan di fasilitas pelayanan kesehatan oleh tim penolong persalinan yang sekurang-kurangnya terdiri atas ...",
      "options": [
        {
          "id": "A",
          "text": "2 (dua) orang dokter spesialis bedah umum tanpa bidan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "1 (satu) orang dukun bersalin bermitra dengan 1 kader posyandu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "3 (tiga) orang tenaga administrasi pendaftaran puskesmas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "1 tenaga medis (dokter) dan 2 tenaga kesehatan berkompeten",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "1 (satu) orang bidan seorang diri di rumah pasien",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pasal 16 ayat (2) Permenkes No. 21/2021 menetapkan persalinan di fasyankes dilakukan oleh tim minimal 1 tenaga medis (dokter) dan 2 tenaga kesehatan berkompeten (dalam kondisi tertentu tanpa dokter, minimal 2 nakes berkompeten).",
      "tip": "Pasal 16 Permenkes 21/2021: Persalinan di fasyankes oleh tim minimal 1 dokter + 2 nakes (bidan/perawat)."
    },
    {
      "code": "BIDAN26-UMUM-005",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Standar Lama Observasi Pascasalin di Fasyankes (Permenkes 21/2021)",
      "regulationRef": "Permenkes No. 21/2021 Pasal 19",
      "difficulty": "HOTS",
      "stem": "Berdasarkan Pasal 19 Permenkes Nomor 21 Tahun 2021, apabila persalinan berlangsung normal tanpa komplikasi, ibu dan bayi baru lahir wajib dilakukan observasi di fasilitas pelayanan kesehatan sekurang-kurangnya selama ... sebelum diperbolehkan pulang.",
      "options": [
        {
          "id": "A",
          "text": "72 jam wajib bagi persalinan normal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "12 jam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "6 jam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "2 jam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "24 jam setelah persalinan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Pasal 19 ayat (1)–(2) Permenkes No. 21/2021 menegaskan observasi ibu dan BBL di fasyankes minimal 24 jam pascapersalinan guna mendeteksi dini perdarahan postpartum, eklamsia nifas, dan kegawatan neonatal sebelum dipulangkan.",
      "tip": "Hafal Pasal 19 Permenkes 21/2021: Observasi pascasalin di fasyankes minimal 24 JAM!"
    },
    {
      "code": "BIDAN26-UMUM-006",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Perbedaan Informed Choice dan Informed Consent dalam Kebidanan",
      "regulationRef": "Kepmenkes No. 320/2020; UU No. 17/2023",
      "difficulty": "HOTS",
      "stem": "Seorang bidan menjelaskan secara objektif dan berimbang mengenai manfaat, efektivitas, efek samping, dan cara kerja lima pilihan metode kontrasepsi agar ibu dapat menentukan pilihannya sendiri tanpa paksaan, lalu setelah ibu memilih pemasangan IUD barulah ibu menandatangani formulir persetujuan tindakan medis. Kedua proses tersebut secara berturut-turut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Informed Choice dan Informed Consent",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Paternalisme medis dan Informed Consent",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Informed Refusal dan Informed Choice",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Rekam medis dan rujukan berjenjang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Informed Consent dan Informed Refusal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Informed Choice adalah kebebasan klien membuat keputusan/pilihan sendiri setelah mendapat informasi lengkap & objektif; Informed Consent adalah persetujuan sadar (umumnya tertulis untuk tindakan invasif) atas tindakan klinis yang telah dipilih.",
      "tip": "Memilih opsi setelah penjelasan = Informed Choice; Menyetujui tindakan klinis = Informed Consent."
    },
    {
      "code": "BIDAN26-UMUM-007",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Kewenangan Bidan dalam Keadaan Gawat Darurat / Penugasan Khusus",
      "regulationRef": "UU No. 17/2023; Permenkes No. 21/2021",
      "difficulty": "HOTS",
      "stem": "Seorang bidan bertugas di puskesmas pembantu daerah terpencil yang tidak memiliki dokter saat itu. Datang ibu bersalin dengan perdarahan pascasalin berat akibat atonia uteri. Tindakan hukum dan klinis yang sesuai kewenangan bidan dalam keadaan gawat darurat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Langsung memulangkan pasien agar mencari rumah sakit sendiri menggunakan kendaraan umum",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Segera melakukan pertolongan pertama penyelamatan nyawa sesuai kompetensi dan kewenangan darurat",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Melakukan tindakan pembedahan histerektomi sendiri di puskesmas pembantu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Menolak menyentuh pasien sama sekali hingga dokter datang dari kota kabupaten 4 jam kemudian",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menunggu persetujuan tertulis dinas kesehatan provinsi sebelum memasang infus resusitasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Dalam keadaan gawat darurat untuk penyelamatan nyawa dan pencegahan kecacatan (UU 17/2023), bidan berwenang memberikan pertolongan pertama stabilisasi sesuai kompetensi/standar kegawatdaruratan obstetri dan segera merujuk secara aman.",
      "tip": "Gawat darurat maternal = stabilisasi penyelamatan nyawa segera sesuai protokol + rujuk aman (BAKSOKUDO)."
    },
    {
      "code": "BIDAN26-UMUM-008",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Kode Etik Bidan & Kerahasiaan Klien Remaja/HIV",
      "regulationRef": "Kode Etik Bidan Indonesia (IBI); UU No. 17/2023",
      "difficulty": "HOTS",
      "stem": "Hasil skrining Triple Eliminasi seorang ibu hamil di puskesmas menunjukkan hasil HIV reaktif. Tetangga ibu tersebut yang juga kader desa datang menanyakan hasil tes darahnya kepada bidan. Sikap etik-legal bidan yang paling tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memberitahu kader desa tersebut secara rahasia agar warga sekitar berhati-hati",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menuliskan stiker besar 'HIV POSITIF' di sampul depan Buku KIA yang mudah dibaca umum",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menjaga kerahasiaan status HIV ibu tersebut dengan menolak memberitahu tetangganya secara santun",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Menolak memeriksa kehamilannya lebih lanjut di puskesmas karena takut tertular",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Mengumumkan statusnya di rapat desa agar tidak menular kepada ibu hamil lain",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Status HIV adalah informasi medis sangat rahasia yang dilindungi UU 17/2023 dan prinsip Confidentiality; stigma/pelanggaran privasi membuat ibu putus terapi ARV dan meningkatkan risiko penularan ke janin.",
      "tip": "Status HIV mutlak rahasia (Confidentiality) + dukung akses ARV/PPIA tanpa stigma!"
    },
    {
      "code": "BIDAN26-UMUM-009",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Tujuh Langkah Manajemen Kebidanan Helen Varney",
      "regulationRef": "Standar Asuhan Kebidanan; Kepmenkes No. 320/2020",
      "difficulty": "HOTS",
      "stem": "Urutan tepat tujuh langkah manajemen asuhan kebidanan menurut Helen Varney yang menjadi dasar pola pikir klinis bidan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Interpretasi data -> Pengkajian -> Tindakan segera -> Evaluasi -> Perencanaan -> Pelaksanaan -> Dokumentasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Subjektif -> Objektif -> Asesmen -> Plan -> Implementasi -> Evaluasi -> Kohort",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Pengkajian -> Perencanaan -> Pelaksanaan -> Evaluasi -> Identifikasi masalah potensial -> Interpretasi -> Tindakan segera",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Pengkajian data, interpretasi, diagnosis potensial, tindakan segera, perencanaan menyeluruh, pelaksanaan tindakan, serta evaluasi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Pengkajian -> Diagnosis medis -> Resep obat -> Rujukan -> Evaluasi -> Terminasi -> Pelaporan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "7 Langkah Helen Varney wajib hafal: (1) Pengkajian data dasar, (2) Interpretasi data dasar, (3) Antisipasi diagnosis/masalah potensial, (4) Identifikasi kebutuhan tindakan segera/konsultasi/kolaborasi, (5) Rencana asuhan menyeluruh, (6) Pelaksanaan, dan (7) Evaluasi.",
      "tip": "Hafal 7 Langkah Varney — langkah 3 (potensial) & langkah 4 (tindakan segera) adalah pembeda khas kebidanan!"
    },
    {
      "code": "BIDAN26-UMUM-010",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Keselamatan Pasien: Identifikasi Bayi Baru Lahir",
      "regulationRef": "Permenkes No. 11/2017 (SKP ke-1); Standar Keselamatan Ibu-Bayi",
      "difficulty": "HOTS",
      "stem": "Untuk mencegah risiko tertukarnya bayi baru lahir di ruang bersalin sesuai Sasaran Keselamatan Pasien ke-1 (Permenkes 11/2017), prosedur pemasangan gelang identitas bayi yang paling tepat segera setelah lahir adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memasang gelang hanya pada bayi yang dirawat di ruang NICU, tidak perlu pada bayi rawat gabung",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menunda pemasangan gelang bayi sampai 24 jam kemudian saat bayi sudah diberi nama resmi oleh keluarga",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Cukup menempelkan label nama pada boks bayi tanpa memasang gelang pada pergelangan tangan/kaki bayi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Menuliskan nomor kamar bersalin dan nama belakang ayah saja pada plester kain biasa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Memasang gelang identitas bayi yang memuat minimal dua identitas unik di hadapan ibu/keluarga",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Identifikasi BBL wajib dipasang segera setelah lahir sebelum bayi dipisahkan dari ibu, memuat minimal 2 identitas unik (nama ibu lengkap, tanggal lahir/No RM) dan tidak boleh hanya mengandalkan label boks.",
      "tip": "Gelang BBL dipasang SEGERA di ruang bersalin + min. 2 identitas unik (By. Ny. Nama Ibu + Tgl Lahir/RM), bukan label boks!"
    },
    {
      "code": "BIDAN26-UMUM-011",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Keselamatan Pasien: Pelaporan Insiden & Budaya Just Culture",
      "regulationRef": "Permenkes No. 11/2017 tentang Keselamatan Pasien",
      "difficulty": "HOTS",
      "stem": "Di ruang nifas terjadi Kejadian Tidak Diharapkan (KTD) berupa reaksi alergi obat karena riwayat alergi ibu belum tercatat pada gelang identitas merah. Berdasarkan Permenkes Nomor 11 Tahun 2017, langkah pelaporan dan investigasi keselamatan pasien yang paling tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Tangani klinis ibu lalu lapor insiden internal maksimal 2×24 jam",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Menyembunyikan insiden dari pimpinan agar akreditasi puskesmas/rumah sakit tidak turun",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Langsung menghukum bidan pelaksana di depan seluruh staf tanpa menganalisis kelemahan sistem pencatatan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Menyalahkan pasien karena tidak mengingatkan bidan saat obat hendak diberikan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menunggu 30 hari sampai akhir bulan untuk memasukkan laporan dalam rekapitulasi rutin",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Permenkes 11/2017 mewajibkan pelaporan insiden internal paling lambat 2×24 jam dan menumbuhkan budaya keselamatan (just culture) berfokus pada analisis sistem (RCA/investigasi sederhana), bukan budaya menyalahkan individu.",
      "tip": "Pelaporan IKP internal maks. 2×24 jam + budaya non-punitive (fokus perbaikan sistem lewat RCA)."
    },
    {
      "code": "BIDAN26-UMUM-012",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Pencegahan Infeksi: Pengelolaan Pajanan Darah / Tertusuk Jarum",
      "regulationRef": "Permenkes No. 27/2017 tentang Pedoman PPI",
      "difficulty": "HOTS",
      "stem": "Seorang bidan tidak sengaja tertusuk jarum jahit perineum bekas pakai saat menolong persalinan ibu dengan status HBsAg/HIV belum diketahui. Langkah pertolongan pertama segera dan prosedur pascapajanan (PEP) yang tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menunggu 1 minggu untuk melihat apakah muncul gejala demam baru melapor ke tim PPI",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Segera mencuci luka tusukan di bawah air mengalir dengan sabun/antiseptik tanpa memencet-mencet luka secara paksa",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Memencet luka tusukan sekeras mungkin hingga darah keluar banyak lalu membilas dengan larutan klorin pekat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mengisap darah dari luka tusukan dengan mulut lalu menutupnya dengan plester tanpa melapor",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Langsung mencuci jarum bekas pakai dengan tangan telanjang lalu menyimpannya kembali",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Prosedur pascapajanan tertusuk jarum (Permenkes 27/2017): bilas air mengalir + sabun (JANGAN dipencet/diisap karena memperluas trauma jaringan & masuknya virus; JANGAN diberi klorin!), lapor segera ke PPI/K3 untuk tes sumber & PEP dalam jendela emas (<4 jam, maksimal 72 jam).",
      "tip": "Tertusuk jarum = Bilas air mengalir + sabun (JANGAN dipencet/klorin!) -> Lapor PPI segera -> PEP <72 jam!"
    },
    {
      "code": "BIDAN26-UMUM-013",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Perlindungan Hukum & Etika Pemasaran Susu Formula (PP 28/2024)",
      "regulationRef": "UU No. 17/2023; PP No. 28/2024 (Pelaksanaan UU Kesehatan)",
      "difficulty": "HOTS",
      "stem": "Berdasarkan PP Nomor 28 Tahun 2024 tentang Peraturan Pelaksanaan UU Kesehatan terkait perlindungan ASI Eksklusif, tindakan bidan atau fasilitas pelayanan kesehatan yang DILARANG keras adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memberikan konseling teknik menyusui dan manajemen ASI perah kepada ibu bekerja",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menyediakan ruang laktasi yang bersih dan nyaman di fasilitas kesehatan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menerima sponsor atau mempromosikan susu formula bayi di faskes",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Memfasilitasi Inisiasi Menyusu Dini (IMD) segera setelah bayi lahir bugar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Memberikan susu formula khusus atas indikasi medis ketat yang ditetapkan dokter",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "PP No. 28/2024 mempertegas larangan promosi, pemberian sampel gratis, diskon, dan sponsor produsen susu formula bayi kepada tenaga kesehatan/fasyankes guna melindungi hak bayi atas ASI eksklusif 6 bulan.",
      "tip": "PP 28/2024: Nakes & fasyankes DILARANG menerima sponsor/sampel atau mempromosikan susu formula bayi!"
    },
    {
      "code": "BIDAN26-UMUM-014",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 1 - Aspek Legal Pencatatan Persalinan & Surat Keterangan Lahir",
      "regulationRef": "Permenkes No. 21/2021; UU Administrasi Kependudukan",
      "difficulty": "HOTS",
      "stem": "Setelah menolong persalinan di puskesmas, seorang keluarga meminta bidan mengubah tanggal lahir bayi pada Surat Keterangan Lahir (SKL) mundur 3 hari agar bertepatan dengan tanggal baik menurut keluarga. Sikap etik-legal bidan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menyetujui permintaan keluarga asalkan tidak memengaruhi berat badan lahir bayi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Tidak menerbitkan Surat Keterangan Lahir sama sekali karena terjadi beda pendapat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Meminta imbalan biaya administrasi tambahan untuk menyesuaikan tanggal sesuai permintaan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Menolak secara sopan dan tetap menerbitkan surat sesuai tanggal asli",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Menyerahkan blangko SKL kosong bertanda tangan bidan agar diisi sendiri oleh keluarga",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Surat Keterangan Lahir adalah dokumen autentik dasar penerbitan Akta Kelahiran; pemalsuan tanggal lahir melanggar kode etik profesi, kejujuran (veracity), dan hukum pidana pemalsuan surat.",
      "tip": "SKL wajib 100% sesuai fakta riil kelahiran (tanggal, jam, berat, panjang, identitas ibu)."
    },
    {
      "code": "BIDAN26-UMUM-015",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 2 - Pemrosesan Alat Kebidanan: Sterilisasi Autoklaf & DTT",
      "regulationRef": "Permenkes No. 27/2017 tentang PPI; Pedoman APN",
      "difficulty": "HOTS",
      "stem": "Sesuai standar pemrosesan instrumen kritikal kebidanan (partus set, heacting set, set pemasangan IUD), urutan pemrosesan alat pascapakai serta parameter sterilisasi uap bertekanan (autoklaf) yang benar adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Langsung merendam dalam klorin 5% selama 24 jam tanpa penyikatan lalu langsung dipakai",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Merebus instrumen bedah selama 5 menit setelah air mulai hangat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Sterilisasi autoklaf pada suhu 60°C selama 10 menit tanpa pembungkusan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mencuci dengan air biasa lalu menyemprotkan alkohol 70% dan mengeringkannya di udara terbuka",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pre-cleaning, cuci sikat, pengeringan, pengemasan, lalu sterilisasi autoklaf suhu 121°C",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Sesuai Permenkes 27/2017 (menggantikan praktik lama perendaman klorin sebelum cuci yang bersifat korosif): pemrosesan alat diawali pre-cleaning (enzimatik), pembersihan menyeluruh, pengeringan, pengemasan, dan sterilisasi uap autoklaf 121°C selama 20–30 menit (untuk DTT rebus/kukus darurat: 20 menit dihitung SETELAH air mendidih!).",
      "tip": "Update PPI (Permenkes 27/2017): Pre-cleaning enzimatik (bukan klorin korosif) -> Cuci -> Sterilisasi Autoklaf 121°C 20–30 mnt (DTT rebus: 20 mnt setelah mendidih)."
    },
    {
      "code": "BIDAN26-UMUM-016",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 2 - Klasifikasi Spaulding untuk Peralatan Klinik Kebidanan",
      "regulationRef": "Permenkes No. 27/2017 tentang PPI",
      "difficulty": "HOTS",
      "stem": "Berdasarkan klasifikasi Spaulding dalam pencegahan infeksi, spekulum vagina yang bersentuhan dengan membran mukosa utuh dan gunting episiotomi yang menembus jaringan steril secara berturut-turut termasuk kategori peralatan ...",
      "options": [
        {
          "id": "A",
          "text": "Kelompok semikritikal serta kritikal",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Non-kritikal dan Semikritikal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Keduanya cukup dibersihkan dengan lap basah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Semikritikal dan Non-kritikal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kritikal dan Non-kritikal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Klasifikasi Spaulding (Permenkes 27/2017): Kritikal (masuk jaringan steril/pembuluh darah: gunting episiotomi, klem tali pusat, jarum jahit -> WAJIB Sterilisasi); Semikritikal (kontak mukosa utuh: spekulum vagina -> minimal DTT/Sterilisasi); Non-kritikal (kulit utuh: tensimeter, stetoskop -> pembersihan/disinfeksi tingkat rendah).",
      "tip": "Spaulding: Kritikal (jaringan steril) = Sterilisasi; Semikritikal (mukosa) = DTT/Steril; Non-kritikal (kulit utuh) = Disinfeksi rendah."
    },
    {
      "code": "BIDAN26-UMUM-017",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 2 - Pemeriksaan Laboratorium Sederhana: Klasifikasi Anemia Ibu Hamil",
      "regulationRef": "WHO & Kemenkes RI Pedoman Pencegahan Anemia Kehamilan",
      "difficulty": "HOTS",
      "stem": "Hasil pemeriksaan Hemoglobin (Hb) seorang ibu hamil trimester II (usia kehamilan 22 minggu) adalah 9,8 g/dL. Berdasarkan ambang batas anemia kehamilan Kemenkes RI/WHO (Hb <11,0 g/dL pada TM I & III; <10,5 g/dL pada TM II), derajat anemia ibu tersebut termasuk ...",
      "options": [
        {
          "id": "A",
          "text": "Anemia ringan (Hb 10,0 – 10,9 g/dL)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Anemia sedang (Hb 7,0–9,9 g/dL)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Anemia berat (Hb < 7,0 g/dL)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Polisitemia kehamilan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Tidak anemia / normal (Hb >= 11,0 g/dL)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Klasifikasi anemia ibu hamil yang konsisten diujikan (Kemenkes/WHO): Normal >=11,0 g/dL (TM II >=10,5 g/dL); Anemia Ringan 10,0–10,9 g/dL; Anemia Sedang 7,0–9,9 g/dL; Anemia Berat <7,0 g/dL (indikasi rujuk/transfusi).",
      "tip": "Hafal ambang Hb ibu hamil: >=11 Normal | 10–10,9 Ringan | 7–9,9 Sedang | <7 Berat!"
    },
    {
      "code": "BIDAN26-UMUM-018",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 2 - Pemeriksaan Urine Sederhana (Proteinuria & Glukosuria)",
      "regulationRef": "Standar Asuhan Kebidanan Dasar; Permenkes 21/2021",
      "difficulty": "HOTS",
      "stem": "Pada pemeriksaan protein urine menggunakan metode pemanasan asam asetat 6% di laboratorium sederhana puskesmas, hasil menunjukkan kekeruhan nyata disertai butiran-butiran halus namun belum berkeping-keping. Interpretasi hasil pemeriksaan proteinuria tersebut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Positif empat (++++) — menggumpal padat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Negatif / jernih",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hasil protein urin positif dua (++)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Positif satu (+) — keruh ringan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Positif tiga (+++) — keruh nyata berkeping-keping",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Interpretasi protein urine asam asetat 6% (FR klasik Bidan!): (−) jernih; (+) keruh ringan tanpa butiran; (++) keruh nyata dengan butiran halus; (+++) keruh nyata berkeping-keping; (++++) sangat keruh/menggumpal padat.",
      "tip": "Protein urine: + keruh ringan | ++ butiran halus | +++ berkeping-keping | ++++ menggumpal padat!"
    },
    {
      "code": "BIDAN26-UMUM-019",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 2 - Pemeriksaan Glukosa Urine Metode Benedict",
      "regulationRef": "Standar Asuhan Kebidanan Dasar; FR Bidan",
      "difficulty": "HOTS",
      "stem": "Saat bidan memeriksa reduksi/glukosa urine ibu hamil dengan pereaksi Benedict, setelah dipanaskan warna larutan berubah menjadi kuning kehijauan disertai sedikit endapan kuning. Interpretasi hasil pemeriksaan glukosa urine tersebut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Negatif — tetap biru jernih atau sedikit kehijauan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Positif satu (+) — hijau kekuningan keruh",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Positif tiga (+++) — jingga/oranye seperti lumpur",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Hasil protein urin positif dua (++) pada pemeriksaan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Positif empat (++++) — merah bata pekat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Interpretasi Benedict (FR langganan!): (−) biru jernih; (+) hijau kekuningan keruh; (++) kuning keruh dengan endapan kuning; (+++) jingga/oranye; (++++) merah bata.",
      "tip": "Benedict: Biru (−) -> Hijau (+) -> Kuning (++) -> Jingga (+++) -> Merah Bata (++++)."
    },
    {
      "code": "BIDAN26-UMUM-020",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 2 - Penggunaan APD Lengkap Saat Pertolongan Persalinan",
      "regulationRef": "Permenkes No. 27/2017; Pedoman APN",
      "difficulty": "HOTS",
      "stem": "Saat menolong persalinan pervaginam yang berisiko tinggi terhadap cipratan darah dan cairan ketuban, paket Alat Pelindung Diri (APD) standar yang wajib dikenakan bidan meliputi ...",
      "options": [
        {
          "id": "A",
          "text": "Cukup memakai sarung tangan bersih non-steril dan sandal jepit agar mudah dicuci",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Mengenakan sarung tangan steril saja tanpa pelindung mata dan alas kaki tertutup",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hanya memakai masker kain dan celemek kain katun tipis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mengenakan dua lapis masker tanpa sarung tangan saat melakukan pemeriksaan dalam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Penutup kepala, pelindung mata/wajah, masker bedah, celemek/apron plastik kedap air",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Pertolongan persalinan merupakan prosedur risiko cipratan cairan tubuh tinggi sehingga membutuhkan APD lengkap dari kepala hingga sepatu bot tertutup kedap air (kewaspadaan standar Permenkes 27/2017).",
      "tip": "APD APN lengkap = topi + goggle/face shield + masker + apron kedap air + sarung tangan steril/DTT + sepatu bot tertutup."
    },
    {
      "code": "BIDAN26-UMUM-021",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 2 - Persiapan Infus & Resusitasi Cairan Postpartum (Hitungan TPM)",
      "regulationRef": "Standar Asuhan Dasar Klinik Kebidanan",
      "difficulty": "HOTS",
      "stem": "Ibu pascapersalinan mengalami perdarahan dan mendapat instruksi kolaborasi pemberian cairan Ringer Laktat 1.200 mL habis dalam 4 jam menggunakan infus set makro (faktor tetes 20 tetes/mL). Kecepatan tetesan infus yang tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "100 tetes/menit",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "90 tetes/menit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "120 tetes/menit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "60 tetes/menit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "80 tetes/menit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "TPM = (Volume × Faktor Tetes) / (Jam × 60) = (1.200 × 20) / (4 × 60) = 24.000 / 240 = 100 tetes/menit.",
      "tip": "Trik makro (20 tpm): TPM = Volume / (3 × Jam) = 1.200 / 12 = 100 tpm."
    },
    {
      "code": "BIDAN26-UMUM-022",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 2 - Teknik Penyuntikan Intramuskular Oksitosin & Vitamin K1",
      "regulationRef": "Standar Praktik Klinik Kebidanan; APN",
      "difficulty": "HOTS",
      "stem": "Lokasi penyuntikan intramuskular (IM) yang paling direkomendasikan dan aman secara anatomis untuk injeksi Oksitosin 10 IU pada ibu bersalin serta injeksi Vitamin K1 1 mg pada bayi baru lahir adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Otot deltoid lengan atas pada bayi baru lahir",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "1/3 bagian tengah paha bagian luar dengan sudut 90°",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Otot bokong kuadran dalam bawah (dekat nervus iskiadikus)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Area perut sekitar pusar secara subkutan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Secara intrakutan pada lengan bawah bagian dalam dengan sudut 15°",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Muskulus vastus lateralis (1/3 paha luar anterolateral) kaya massa otot serta bebas pembuluh darah dan saraf besar sehingga menjadi lokasi paling aman untuk injeksi IM oksitosin ibu (saat posisi litotomi/terlentang) maupun Vit K1/HB0 bayi baru lahir (paha kiri Vit K1, paha kanan HB0).",
      "tip": "IM Oksitosin ibu & Vit K1/HB0 bayi = paha anterolateral (m. vastus lateralis) sudut 90°!"
    },
    {
      "code": "BIDAN26-UMUM-023",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 2 - Pemantauan Denyut Jantung Janin (DJJ) Normal & Gawat Janin",
      "regulationRef": "Standar Asuhan Kebidanan; APN",
      "difficulty": "HOTS",
      "stem": "Rentang frekuensi Denyut Jantung Janin (DJJ) normal selama kehamilan dan persalinan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "100 – 115 kali/menit disertai deselerasi lambat berulang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "60 – 100 kali/menit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Rentang 120 sampai 160 kali/menit",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "160 – 200 kali/menit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "80 – 100 kali/menit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Dalam pedoman APN/Buku KIA Indonesia, DJJ normal adalah 120–160 x/menit teratur (bradikardia <120/<110 dan takikardia >160 x/menit merupakan tanda gawat janin yang memerlukan resusitasi intrauterin segera: miring kiri, oksigen, hidrasi IV, dan evaluasi rujuk).",
      "tip": "DJJ normal APN/Buku KIA = 120–160 x/menit teratur. <120 atau >160 = waspada gawat janin!"
    },
    {
      "code": "BIDAN26-UMUM-024",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 2 - Manajemen Nyeri Persalinan Non-Farmakologis",
      "regulationRef": "Standar Asuhan Kebidanan Dasar; Permenkes 21/2021",
      "difficulty": "HOTS",
      "stem": "Seorang ibu bersalin Kala I fase aktif mengeluh nyeri punggung bawah yang intens setiap kali kontraksi muncul. Asuhan sayang ibu non-farmakologis mandiri yang paling tepat dilakukan bidan bersama pendamping persalinan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Melarang ibu minum air putih sepanjang Kala I meski tidak ada rencana operasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Mewajibkan ibu berbaring terlentang datar tanpa bergerak hingga pembukaan lengkap",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menegur ibu agar tidak bersuara saat merasakan kontraksi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Ajarkan relaksasi napas, posisi tegak berjalan, dan pijat punggung",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Melarang suami atau keluarga mendampingi di ruang bersalin agar ruangan sunyi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Asuhan Sayang Ibu (APN) mengedepankan kehadiran pendamping pilihan ibu, kebebasan bergerak/posisi nyaman, pemenuhan hidrasi/nutrisi ringan, dan manajemen nyeri non-farmakologis (pernapasan, effleurage, counter-pressure, gym ball).",
      "tip": "Asuhan Sayang Ibu = pendamping persalinan + bebas bergerak/posisi nyaman + hidrasi + relaksasi/pijat."
    },
    {
      "code": "BIDAN26-KHS-001",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Update Gizi Kehamilan 2025/2026: Multiple Micronutrient Supplement (MMS)",
      "regulationRef": "Kebijakan Kemenkes RI 2024–2026 (Peluncuran & Produksi Nasional MMS Nov 2026)",
      "difficulty": "HOTS",
      "stem": "Kementerian Kesehatan RI memperluas pemberian Multiple Micronutrient Supplement (MMS) berbasis formula internasional UNIMMAP sebagai peningkatan dari Tablet Tambah Darah (TTD) bagi ibu hamil untuk menurunkan anemia, BBLR, dan stunting. Jumlah zat gizi mikro esensial dalam 1 tablet MMS serta aturan minum hariannya yang tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengandung 2 zat gizi (zat besi dan kalsium); diminum 3 tablet sekaligus bersama teh manis hangat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Diminum bersamaan langsung dengan tablet kalsium dan antasida agar penyerapan zat besi lebih cepat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Apabila lupa minum satu hari, keesokan harinya langsung diminum 2 tablet sekaligus agar dosis terpenuhi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Diberikan bebas kepada seluruh anak balita dan laki-laki dewasa setiap pagi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Mengandung 15 vitamin-mineral esensial; diminum 1 tablet/hari berjeda 2 jam dari kalsium",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Update aktual Kemenkes (Okt 2024 & produksi nasional 15 Nov 2026): MMS (UNIMMAP) mengandung 15 mikronutrien esensial, diminum 1 tablet/hari dengan air putih, tidak boleh diminum bersamaan teh/kopi/susu/kalsium/antasida (beri jeda 2 jam), dan jangan menggandakan dosis bila lupa!",
      "tip": "UPDATE 2026 WAJIB HAFAL: MMS ibu hamil = 15 mikronutrien (UNIMMAP), 1 tab/hari, jeda 2 jam dari kalsium/teh/kopi/susu!"
    },
    {
      "code": "BIDAN26-KHS-002",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Standar Pelayanan Antenatal 10T (Permenkes 21/2021)",
      "regulationRef": "Permenkes No. 21/2021; Buku KIA Kemenkes",
      "difficulty": "HOTS",
      "stem": "Dalam standar pelayanan antenatal terpadu '10T' bagi ibu hamil, pemeriksaan Lingkar Lengan Atas (LILA) bertujuan mendeteksi dini Kurang Energi Kronis (KEK). Ambang batas LILA ibu hamil yang dikategorikan mengalami KEK adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Kurang dari 23,5 cm",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Lebih dari 23,5 cm",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kurang dari 25,5 cm",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Kurang dari 28,0 cm",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kurang dari 20,0 cm",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Ambang batas KEK pada ibu hamil dan Wanita Usia Subur (WUS) di Indonesia adalah LILA < 23,5 cm, yang memerlukan intervensi Pemberian Makanan Tambahan (PMT) pangan lokal bergizi tinggi protein dan pemantauan kenaikan berat badan ketat.",
      "tip": "LILA KEK ibu hamil/WUS = < 23,5 cm! (Bagian dari standar 10T: Timbang/TB, TD, LILA, TFU, Presentasi/DJJ, Imunisasi Td, TTD/MMS, Tes Lab, Tatalaksana, Temu Wicara)."
    },
    {
      "code": "BIDAN26-KHS-003",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Hitungan Klinis: Rumus Johnson-Toshack (Taksiran Berat Janin / TBJ)",
      "regulationRef": "Standar Asuhan Kebidanan ANC; FR Sangat Konsisten",
      "difficulty": "HOTS",
      "stem": "Pemeriksaan palpasi abdomen pada ibu hamil usia 38 minggu menunjukkan Tinggi Fundus Uteri (TFU) McDonald sebesar 32 cm dan hasil Leopold IV divergen (bagian terbawah kepala janin SUDAH masuk Pintu Atas Panggul / di bawah spina iskiadika). Berdasarkan rumus Johnson-Toshack, Taksiran Berat Janin (TBJ) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "3.100 gram",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "3.255 gram",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "3.410 gram",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "2.945 gram",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "3.565 gram",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Rumus Johnson-Toshack: TBJ = (TFU − n) × 155. Nilai n = 11 jika kepala SUDAH masuk PAP (divergen), n = 12 jika BELUM masuk PAP (konvergen). Maka TBJ = (32 − 11) × 155 = 21 × 155 = 3.255 gram.",
      "tip": "Johnson-Toshack: (TFU − n) × 155. Sudah masuk PAP -> n=11; Belum masuk PAP -> n=12!"
    },
    {
      "code": "BIDAN26-KHS-004",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Hitungan Klinis: Rumus Naegele untuk HPHT Januari–Maret",
      "regulationRef": "Standar Asuhan Kebidanan ANC; FR Sangat Konsisten",
      "difficulty": "HOTS",
      "stem": "Seorang ibu hamil datang untuk kunjungan K1 dengan HPHT tanggal 18 Februari 2026 (siklus haid teratur 28 hari). Berdasarkan rumus Naegele, Hari Perkiraan Lahir (HPL) yang tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "11 November 2026",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "25 Desember 2026",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "25 November 2026",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "25 November 2027",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "25 Oktober 2026",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Untuk HPHT bulan Januari–Maret berlaku rumus: (Hari + 7), (Bulan + 9), (Tahun tetap). Maka 18 + 7 = 25; Februari (2) + 9 = November (11); Tahun tetap 2026 -> 25 November 2026.",
      "tip": "Hati-hati tahunnya! HPHT Jan–Mar: (+7, +9, Tahun TETAP); HPHT Apr–Des: (+7, −3, Tahun +1)."
    },
    {
      "code": "BIDAN26-KHS-005",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Hitungan Klinis: Menghitung Usia Kehamilan (UK) Tepat dari HPHT",
      "regulationRef": "Standar Asuhan Kebidanan ANC; FR Bidan",
      "difficulty": "HOTS",
      "stem": "Seorang ibu memiliki HPHT tanggal 10 Maret 2026 dan datang melakukan pemeriksaan antenatal pada tanggal 15 September 2026. Berapa usia kehamilan (UK) tepat ibu tersebut pada hari pemeriksaan?",
      "options": [
        {
          "id": "A",
          "text": "24 minggu 5 hari",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "25 minggu 4 hari",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "26 minggu 2 hari",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "27 minggu 0 hari",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "28 minggu 1 hari",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Hitung jumlah hari tepat: sisa Maret (31−10 = 21) + April (30) + Mei (31) + Juni (30) + Juli (31) + Agustus (31) + September (15) = 189 hari. Bagi 7: 189 / 7 = tepat 27 minggu 0 hari.",
      "tip": "Hitung jumlah hari riil kalender tiap bulan lalu bagi 7 agar 100% akurat tanpa selisih 1–2 minggu!"
    },
    {
      "code": "BIDAN26-KHS-006",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Skrining Triple Eliminasi Wajib Ibu Hamil (Permenkes 52/2017 & 21/2021)",
      "regulationRef": "Permenkes No. 52/2017; Permenkes No. 21/2021",
      "difficulty": "HOTS",
      "stem": "Program skrining laboratorium wajib 'Triple Eliminasi' pada kunjungan antenatal pertama (K1) untuk memutus penularan vertikal dari ibu ke anak (PPIA) mencakup pemeriksaan dini tiga penyakit infeksi, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Malaria, Tuberkulosis, dan Demam Berdarah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Difteri, Tetanus, dan Pertusis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hepatitis A, Sifilis, dan Toksoplasmosis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "HIV, Gonore, dan Campak Rubela",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "HIV, Sifilis, dan Hepatitis B",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Triple Eliminasi (Permenkes 52/2017 & 21/2021) wajib dilakukan pada setiap ibu hamil sejak K1 untuk mendeteksi dini dan mencegah penularan ibu-ke-anak dari 3 infeksi: HIV, Sifilis, dan Hepatitis B (HBsAg).",
      "tip": "Hafal Triple Eliminasi K1 = HIV + Sifilis + Hepatitis B!"
    },
    {
      "code": "BIDAN26-KHS-007",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Imunisasi Td WUS/Ibu Hamil (Status T1–T5 & Masa Perlindungan)",
      "regulationRef": "Permenkes No. 12/2017; Buku KIA Kemenkes",
      "difficulty": "HOTS",
      "stem": "Dalam skrining status imunisasi Tetanus (Td) pada Wanita Usia Subur (WUS) dan ibu hamil untuk pencegahan Tetanus Neonatorum, jarak interval minimal antara pemberian T1 ke T2 serta masa perlindungan setelah mencapai status lengkap T5 secara berturut-turut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Minimal 4 minggu dari T1 ke T2; status T5 melindungi selama >25 tahun",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Minimal 1 tahun dari T1 ke T2; status T5 melindungi 10 tahun",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Minimal 1 minggu dari T1 ke T2; status T5 hanya melindungi 3 tahun",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Diberikan 5 dosis berturut-turut dalam satu bulan yang sama",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Minimal 6 bulan dari T1 ke T2; status T5 melindungi 5 tahun",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Jadwal & proteksi Td WUS/Bumil wajib hafal: T1->T2 (interval 4 minggu, proteksi 3 thn); T2->T3 (6 bulan, 5 thn); T3->T4 (1 tahun, 10 thn); T4->T5 (1 tahun, >25 tahun / seumur hidup).",
      "tip": "Interval Td: T1-T2 (4 mgg -> 3 thn), T2-T3 (6 bln -> 5 thn), T3-T4 (1 thn -> 10 thn), T4-T5 (1 thn -> >25 thn)."
    },
    {
      "code": "BIDAN26-KHS-008",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Perdarahan Kehamilan Muda: Klasifikasi Abortus",
      "regulationRef": "PNPK / Buku Saku Pelayanan Kesehatan Ibu Kemenkes; FR Langganan",
      "difficulty": "HOTS",
      "stem": "Seorang ibu hamil usia 10 minggu datang mengeluh perdarahan pervaginam bercak merah segar disertai kram perut ringan. Hasil pemeriksaan inspekulo menunjukkan ostium uteri internum (OUI) MASIH TERTUTUP, tidak ada jaringan keluar, dan ukuran uterus sesuai usia kehamilan. Diagnosis kebidanan yang paling tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Abortus insipiens (OUI sudah terbuka, ketuban utuh, kehamilan tidak dapat dipertahankan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Abortus imminens (ancaman keguguran — kehamilan masih dapat dipertahankan)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Missed abortion (janin mati tertahan tanpa perdarahan/pembukaan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Abortus inkomplit (OUI terbuka dan sebagian jaringan sudah keluar)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Abortus komplit (seluruh hasil konsepsi sudah keluar, OUI menutup, uterus kecil)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pembeda cepat Abortus (FR paling sering keluar!): Imminens = OUI TERTUTUP, uterus sesuai UK; Insipiens = OUI TERBUKA, belum ada jaringan keluar; Inkomplit = OUI TERBUKA, sebagian jaringan keluar; Komplit = seluruh jaringan keluar, perdarahan minimal, uterus mengecil.",
      "tip": "Kunci Abortus: OUI Tertutup = Imminens; OUI Terbuka blm keluar jaringan = Insipiens; OUI Terbuka + keluar sebagian = Inkomplit."
    },
    {
      "code": "BIDAN26-KHS-009",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Tanda Klasik Kehamilan Ektopik Terganggu (KET)",
      "regulationRef": "Buku Saku Pelayanan Kesehatan Ibu Kemenkes; FR Langganan",
      "difficulty": "HOTS",
      "stem": "Seorang perempuan usia 27 tahun terlambat haid 7 minggu (plano test positif) datang dengan nyeri perut bagian bawah kanan sangat hebat mendadak, tampak pucat, TD 85/55 mmHg, nadi 124x/menit, perdarahan pervaginam sedikit warna cokelat, serta nyeri goyang portio positif. Dugaan kegawatdaruratan obstetri dan tindakan segera bidan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Persalinan prematur -> berikan obat tokolitik oral",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Mola hidatidosa -> lakukan kuretase mandiri di puskesmas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kehamilan Ektopik Terganggu; stabilisasi lalu rujuk darurat PONEK",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Abortus imminens -> anjurkan tirah baring di rumah selama 1 minggu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Hiperemesis gravidarum tingkat I -> berikan vitamin B6 dan pulangkan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Trias klasik KET: amenorea/hamil muda + nyeri perut bawah hebat mendadak + perdarahan pervaginam sedikit, disertai tanda syok hipovolemik (perdarahan intraabdomen), kavum Douglasi menonjol, dan nyeri goyang portio (+). Wajib stabilisasi + rujuk segera!",
      "tip": "Hamil muda + nyeri perut bawah hebat + syok + nyeri goyang portio (+) = KET -> stabilisasi & rujuk RS PONEK!"
    },
    {
      "code": "BIDAN26-KHS-010",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Perdarahan Kehamilan Lanjut: Plasenta Previa vs Solusio Plasenta",
      "regulationRef": "Buku Saku Pelayanan Kesehatan Ibu Kemenkes; FR Sangat Konsisten",
      "difficulty": "HOTS",
      "stem": "Ibu hamil G2P1A0 usia kehamilan 34 minggu datang dengan keluhan keluar darah merah segar cukup banyak dari jalan lahir secara tiba-tiba saat bangun tidur, TIDAK DISERTAI NYERI perut, uterus teraba lunak tidak tegang, dan DJJ 144x/menit. Diagnosis kerja paling tepat serta tindakan yang DILARANG dilakukan bidan di FKTP adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Ruptura Uteri -> segera lakukan masase fundus uteri keras",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Vasa previa -> langsung berikan oksitosin drip untuk induksi persalinan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Solusio Plasenta -> lakukan pemeriksaan dalam (VT) dan pecahkan ketuban di puskesmas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Plasenta Previa; hindari periksa dalam, pasang infus, rujuk PONEK",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Tanda persalinan normal -> anjurkan ibu jalan-jalan agar pembukaan cepat maju",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pembeda WAJIB HAFAL perdarahan TM III: Plasenta Previa = darah MERAH SEGAR, TANPA NYERI, uterus LUNAK (KONTRAINDIKASI VT!); Solusio Plasenta = darah MERAH KEHITAMAN, NYERI PERUT HEBAT terus-menerus, uterus TEGANG KERAS seperti papan, sering gawat janin/DJJ turun.",
      "tip": "TM III: Merah segar + Tanpa nyeri + Uterus lunak = Plasenta Previa (HARAM VT!). Gelap + Nyeri hebat + Perut papan = Solusio Plasenta!"
    },
    {
      "code": "BIDAN26-KHS-011",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Hiperemesis Gravidarum (HEG) vs Emesis Fisiologis",
      "regulationRef": "Standar Asuhan Kebidanan Kehamilan",
      "difficulty": "HOTS",
      "stem": "Seorang ibu hamil usia 10 minggu mengalami mual muntah >10 kali/hari hingga tidak mampu makan/minum, berat badan turun >5%, tampak lemah, lidah kering, mata cekung, nadi 112x/menit, dan tercium bau aseton (ketonuria positif). Diagnosis dan penanganan awal yang tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Tanda inpartu -> lakukan pemeriksaan dalam setiap 2 jam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Emesis gravidarum fisiologis -> cukup anjurkan makan biskuit kering di rumah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Preeklamsia dini -> berikan MgSO4 loading dose dengan segera",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Infeksi saluran kemih ringan -> anjurkan banyak minum kopi hangat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Hiperemesis Gravidarum; rehidrasi intravena lalu rujuk koreksi elektrolit terukur dan akuntabel",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Tanda khas HEG (khususnya derajat II): muntah persisten hingga dehidrasi nyata, penurunan BB >5%, takikardia, dan ketonuria/bau aseton; memerlukan rehidrasi IV dan penanganan kolaboratif/rujukan, bukan sekadar edukasi rawat jalan.",
      "tip": "Mual muntah + dehidrasi + BB turun >5% + ketonuria/bau aseton = Hiperemesis Gravidarum -> rehidrasi IV & kolaborasi/rujuk!"
    },
    {
      "code": "BIDAN26-KHS-012",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Rekomendasi Kenaikan Berat Badan Ibu Hamil (IOM / Buku KIA)",
      "regulationRef": "Buku KIA Kemenkes Terbaru; Pedoman Gizi Ibu Hamil",
      "difficulty": "HOTS",
      "stem": "Berdasarkan rekomendasi Institute of Medicine (IOM) yang tercantum pada grafik pemantauan berat badan Buku KIA Kemenkes, total rekomendasi kenaikan berat badan selama kehamilan tunggal bagi ibu dengan IMT prahamil NORMAL (18,5 – 24,9 kg/m²) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "11,5 – 16 kg",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "12,5 – 18 kg",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "20 – 25 kg bagi kategori IMT",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "7 – 11,5 kg",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "5 – 9 kg",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Target kenaikan BB kehamilan tunggal IOM / Buku KIA wajib hafal: Kurus (<18,5) = 12,5–18 kg; Normal (18,5–24,9) = 11,5–16 kg; Gemuk (25–29,9) = 7–11,5 kg; Obesitas (>=30) = 5–9 kg.",
      "tip": "Hafal tabel IOM Buku KIA: Kurus 12,5–18 | Normal 11,5–16 | Gemuk 7–11,5 | Obesitas 5–9 kg."
    },
    {
      "code": "BIDAN26-KHS-013",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Kala I Persalinan: Fase Laten vs Fase Aktif",
      "regulationRef": "Pedoman Asuhan Persalinan Normal (APN) Kemenkes",
      "difficulty": "HOTS",
      "stem": "Dalam pembagian Kala I persalinan normal (APN Kemenkes), batasan pembukaan serviks pada Fase Laten dan Fase Aktif (di mana pencatatan pada lembar Partograf WHO resmi dimulai) secara berturut-turut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Fase Laten: pembukaan 0–5 cm; Fase Aktif: pembukaan 6–10 cm",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Fase Laten: pembukaan 0–3 cm; Fase Aktif: pembukaan 4–10 cm",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Fase Laten: pembukaan 0–1 cm; Fase Aktif: pembukaan 2–8 cm",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Fase Laten dimulai setelah ketuban pecah; Fase Aktif setelah kepala bayi lahir",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Partograf baru mulai diisi setelah pembukaan lengkap 10 cm (Kala II)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pada APN/Partograf WHO klasik yang diujikan di CAT: Kala I Fase Laten = pembukaan 0–3 cm (berlangsung <=8 jam); Fase Aktif = pembukaan 4–10 cm (terdiri dari akselerasi, dilatasi maksimal, dan deselerasi), dan pencatatan Partograf dimulai tepat pada pembukaan >= 4 cm.",
      "tip": "APN/Partograf: Fase Laten 0–3 cm | Fase Aktif 4–10 cm (Partograf mulai diisi pada pembukaan >= 4 cm!)."
    },
    {
      "code": "BIDAN26-KHS-014",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Pemantauan Partograf WHO: Interval Pencatatan & Garis Waspada",
      "regulationRef": "Pedoman APN Kemenkes; FR Sangat Konsisten",
      "difficulty": "HOTS",
      "stem": "Saat mengisi lembar Partograf pada persalinan Kala I fase aktif normal, frekuensi pemantauan rutin untuk (1) DJJ, kontraksi uterus, dan nadi ibu; (2) suhu ibu; serta (3) pemeriksaan dalam (pembukaan serviks & penurunan kepala) dan tekanan darah ibu secara berturut-turut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Tiap 15 menit; tiap 1 jam (DJJ); dan tiap 6 jam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Tiap 4 jam; tiap 30 menit; dan tiap 12 jam (suhu)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Tiap 30 menit; tiap 2 jam (suhu); dan tiap 4 jam",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Tiap 2 jam untuk seluruh parameter tanpa pembedaan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Hanya diperiksa satu kali saat ibu pertama kali datang ke kamar bersalin",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Interval Partograf wajib hafal: Tiap 30 menit = DJJ, frekuensi & lama kontraksi, Nadi ibu. Tiap 2 jam = Suhu ibu & produksi urine. Tiap 4 jam = Pembukaan serviks (VT), penurunan kepala, penyusupan/molase, warna ketuban, dan Tekanan Darah ibu.",
      "tip": "Hafal interval Partograf: 30 mnt (DJJ, His, Nadi) | 2 jam (Suhu, Urine) | 4 jam (VT & TD)!"
    },
    {
      "code": "BIDAN26-KHS-015",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Kode Air Ketuban & Penyusupan (Molase) pada Partograf",
      "regulationRef": "Pedoman APN Kemenkes; FR Langganan Bidan",
      "difficulty": "HOTS",
      "stem": "Pada pemeriksaan dalam (VT) Kala I fase aktif, bidan mendapati selaput ketuban sudah pecah dengan cairan ketuban bercampur mekonium (berwarna hijau keruh), serta tulang-tulang kepala janin saling bersentuhan tetapi masih dapat dipisahkan. Kode simbol yang tepat ditulis pada Partograf secara berturut-turut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "J (ketuban jernih) dan 2",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "U (ketuban utuh) dan 0 (tulang terpisah)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "K (ketuban kering) dan 1",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "M (mekonium) dan skor 1",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "D (bercampur darah) dan 3",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Kode Ketuban Partograf: U (Utuh), J (Jernih), M (Mekonium), D (Darah), K (Kering). Kode Molase (Penyusupan): 0 (terpisah), 1 (bersentuhan), 2 (tumpang tindih bisa dipisahkan), 3 (tumpang tindih berat TIDAK bisa dipisahkan -> tanda CPD!).",
      "tip": "Ketuban: U-J-M-D-K. Molase: 0 (pisah), 1 (sentuh), 2 (tumpang tindih bisa pisah), 3 (tak bisa pisah = waspada CPD!)."
    },
    {
      "code": "BIDAN26-KHS-016",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Tujuh Mekanisme Persalinan Normal (Cardinal Movements)",
      "regulationRef": "Obstetri Williams / Standar Asuhan Persalinan Normal",
      "difficulty": "HOTS",
      "stem": "Urutan tujuh gerakan pokok (cardinal movements) mekanisme persalinan normal presentasi belakang kepala secara berurutan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Descent -> Ekspulsi -> Fleksi -> Putaran paksi dalam -> Engagement -> Ekstensi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Engagement -> Putaran paksi luar -> Fleksi -> Ekstensi -> Putaran paksi dalam -> Ekspulsi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Ekstensi -> Fleksi -> Putaran paksi dalam -> Engagement -> Ekspulsi -> Putaran paksi luar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Fleksi -> Ekstensi -> Engagement -> Putaran paksi luar -> Putaran paksi dalam -> Descent -> Ekspulsi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Engagement -> Descent -> Fleksi -> Putaran paksi dalam -> Ekstensi -> Putaran paksi luar -> Ekspulsi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "7 Gerakan Pokok Persalinan Normal: Engagement -> Descent -> Flexion -> Internal Rotation -> Extension (lahirnya kepala) -> External Rotation (restitusi menyesuaikan bahu) -> Expulsion (lahirnya bahu & badan).",
      "tip": "Hafal urutan 7 Cardinal Movements: Engagement -> Descent -> Fleksi -> Rotasi Dalam -> Ekstensi -> Rotasi Luar -> Ekspulsi."
    },
    {
      "code": "BIDAN26-KHS-017",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Penilaian Skor Bishop (Kematangan Serviks)",
      "regulationRef": "Standar Obstetri & Kebidanan",
      "difficulty": "HOTS",
      "stem": "Hasil pemeriksaan serviks ibu hamil 41 minggu menunjukkan: pembukaan 1–2 cm (skor 1), pendataran 40–50% (skor 1), penurunan/station −2 (skor 1), konsistensi sedang (skor 1), dan posisi tengah (skor 1). Total Skor Bishop dan interpretasinya adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Skor Bishop 5 (serviks belum matang / unfavorable)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Skor Bishop 3 (serviks sudah pembukaan lengkap)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Skor Bishop 8 (serviks matang / favorable)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Skor Bishop 10 (serviks sangat matang dan siap induksi segera)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Skor Bishop 13 (maksimal)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "5 Parameter Skor Bishop: Pembukaan, Pendataran, Station, Konsistensi, dan Posisi serviks (skor maks. 13). Total = 1+1+1+1+1 = 5. Interpretasi: Skor >= 8 = serviks matang (peluang berhasil induksi tinggi); Skor <= 5 atau < 6 = belum matang (perlu pematangan serviks di RS).",
      "tip": "Skor Bishop (5 komponen: Pembukaan, Pendataran, Station, Konsistensi, Posisi): >=8 Matang; <=5 Belum matang."
    },
    {
      "code": "BIDAN26-KHS-018",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Penanganan Distosia Bahu (Manuver McRoberts & Suprapubik)",
      "regulationRef": "Buku Saku Pelayanan Kesehatan Ibu Kemenkes; FR Sangat Konsisten",
      "difficulty": "HOTS",
      "stem": "Pada pertolongan persalinan Kala II, setelah kepala bayi lahir ternyata kepala tertarik kembali erat ke perineum (turtle sign) dan bahu anterior tidak kunjung lahir meskipun dilakukan tarikan ringan (Distosia Bahu). Manuver lini pertama yang PALING TEPAT dan AMAN segera dilakukan bidan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menyuruh ibu turun dari tempat tidur untuk berjalan memutar ruangan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Meminta bantuan segera, memposisikan ibu pada Manuver McRoberts dikombinasikan dengan penekanan lembut",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Memasukkan kembali kepala bayi secara paksa tanpa meminta bantuan tim",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Melakukan dorongan kuat pada bagian puncak rahim (dorongan fundus / Kristeller) sekuat tenaga",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menarik kepala bayi ke bawah dengan tenaga maksimal sambil memutar leher bayi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tanda khas distosia bahu = Turtle Sign. Tatalaksana lini pertama (ALARMER / HELPERR): minta tolong + Manuver McRoberts + Tekanan Suprapubik (berhasil pada >50% kasus). DILARANG KERAS melakukan dorongan fundus (memperparah impaksi bahu & risiko ruptura uteri) maupun tarikan kepala kuat (risiko cedera pleksus brakialis/Erb's palsy)!",
      "tip": "Turtle Sign = Distosia Bahu -> McRoberts + Tekanan Suprapubik! HARAM dorong fundus & tarik kepala kuat!"
    },
    {
      "code": "BIDAN26-KHS-019",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Ketuban Pecah Dini (KPD) & Pemeriksaan Kertas Lakmus (Nitrazin)",
      "regulationRef": "Standar Asuhan Kebidanan Persalinan; FR Bidan",
      "difficulty": "HOTS",
      "stem": "Ibu hamil 36 minggu datang mengeluh keluar cairan jernih merembes dari jalan lahir sejak 3 jam lalu tanpa mulas. Untuk memastikan cairan tersebut benar air ketuban (bukan urine), bidan melakukan tes kertas lakmus (Nitrazin) secara steril dengan hasil positif apabila ...",
      "options": [
        {
          "id": "A",
          "text": "Kertas lakmus tidak mengalami perubahan warna sama sekali",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kertas lakmus berubah menjadi hitam pekat sesuai prosedur yang berlaku",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Lakmus merah berubah menjadi biru karena basa di lingkungan kerja",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Kertas lakmus biru berubah menjadi MERAH pekat (sifat asam kuat)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kertas lakmus hanya berubah warna bila dicampur dengan alkohol 70%",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Cairan amnion bersifat basa (pH 7,0–7,5) sehingga mengubah kertas lakmus merah menjadi BIRU (tes Nitrazin positif), berbeda dari sekret vagina normal yang asam (pH 4,5–5,5). Hindari VT berulang pada KPD tanpa inpartu untuk mencegah korioamnionitis!",
      "tip": "Tes Nitrazin KPD: Lakmus Merah -> BIRU (ketuban = Basa!). Hindari VT tak perlu pada KPD."
    },
    {
      "code": "BIDAN26-KHS-020",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Batas Waktu Retensio Plasenta & Tindakan Awal",
      "regulationRef": "Pedoman APN Kemenkes; Buku Saku Pelayanan Kesehatan Ibu",
      "difficulty": "HOTS",
      "stem": "Pada Kala III persalinan, setelah bayi lahir dan dilakukan Manajemen Aktif Kala III (termasuk dosis oksitosin kedua pada menit ke-15 bila plasenta belum lahir), plasenta masih belum juga lahir setelah melewati batas waktu 30 menit. Diagnosis dan tatalaksana tepat sesuai kewenangan bidan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Inversio uteri -> tarik tali pusat lebih kencang hingga plasenta terlepas paksa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Solusio plasenta -> berikan MgSO4 4 gram intravena",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Atonia uteri murni -> langsung jahit perineum sebelum plasenta keluar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Retensio Plasenta; stabilisasi infus dan rujuk PONEK atau manual sesuai protokol",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Persalinan normal -> tunggu hingga 3 jam sampai plasenta keluar sendiri",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Definisi baku Retensio Plasenta adalah plasenta belum lahir >30 menit setelah bayi lahir (dosis oksitosin 10 IU IM kedua diberikan pada menit ke-15 bila belum ada tanda pelepasan). Jangan menarik paksa tali pusat (risiko inversio uteri!).",
      "tip": "Plasenta belum lahir >30 menit = Retensio Plasenta (oksitosin ke-2 di menit 15; jangan tarik paksa!)."
    },
    {
      "code": "BIDAN26-KHS-021",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Klasifikasi Robekan Perineum Derajat I–IV & Kewenangan Jahit Bidan",
      "regulationRef": "Pedoman APN Kemenkes; Kepmenkes No. 320/2020",
      "difficulty": "HOTS",
      "stem": "Saat memeriksa jalan lahir pascapersalinan, bidan menemukan robekan perineum yang mengenai mukosa vagina, kulit perineum, otot perineum, DAN telah meluas mengenai otot sfingter ani eksterna (tetapi mukosa rektum masih utuh). Klasifikasi derajat laserasi dan tindakan kewenangan bidan yang tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Laserasi perineum Derajat I -> tidak perlu dijahit bila tidak berdarah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Laserasi perineum Derajat IV -> dijahit mandiri oleh bidan di puskesmas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Laserasi perineum Derajat II -> dijahit mandiri oleh bidan dengan teknik jelujur",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Robekan serviks ringan -> cukup dikompres es batu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Laserasi perineum Derajat III; stabilisasi tampon dan rujuk obgyn",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Klasifikasi laserasi perineum wajib hafal: Derajat I (mukosa vagina + kulit perineum); Derajat II (+ otot perineum — batas kewenangan jahit mandiri bidan!); Derajat III (+ otot sfingter ani — WAJIB RUJUK!); Derajat IV (+ mukosa rektum — WAJIB RUJUK!).",
      "tip": "Kewenangan jahit mandiri bidan = Derajat I & II saja! Derajat III (sfingter ani) & IV (mukosa rektum) WAJIB RUJUK!"
    },
    {
      "code": "BIDAN26-KHS-022",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Hitungan Klinis: Dosis Loading & Maintenance MgSO4 40%",
      "regulationRef": "PNPK Preeklamsia Kemenkes; Buku Saku Pelayanan Kesehatan Ibu",
      "difficulty": "HOTS",
      "stem": "Seorang ibu bersalin mengalami preeklamsia berat (TD 170/110 mmHg, proteinuria +3) dan memerlukan dosis awal (loading dose) MgSO4 4 gram IV pelan dilanjutkan dosis rumatan (maintenance) MgSO4 6 gram dalam 500 mL RL habis dalam 6 jam (infus makro 20 tpm). Jika sediaan yang tersedia adalah MgSO4 40%, volume MgSO4 40% untuk dosis awal, volume untuk dosis rumatan, serta kecepatan tetesan rumatannya secara berturut-turut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "10 mL, 15 mL dalam 500 mL RL, dengan kecepatan sekitar 28 tetes/menit",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "15 mL untuk dosis awal, 10 mL untuk dosis rumatan, dengan kecepatan 15 tetes/menit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "20 mL murni bolus cepat 1 menit, 30 mL dalam 500 mL RL",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "4 mL untuk dosis awal, 6 mL dalam 500 mL RL",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "5 mL untuk dosis awal, 10 mL untuk dosis rumatan, dengan kecepatan 40 tetes/menit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "MgSO4 40% = 40 g/100 mL = 0,4 g/mL. Loading 4 g = 4/0,4 = 10 mL (+10 mL aquabidest = 20 mL, IV pelan 15–20 mnt). Maintenance 6 g = 6/0,4 = 15 mL dalam 500 mL RL untuk 6 jam (1 g/jam) -> TPM makro = (500×20)/(6×60) = 10.000/360 = 27,8 ≈ 28 tpm.",
      "tip": "Hafal mati MgSO4 40% (1 mL = 0,4 g): Loading 4 g = 10 mL; Maintenance 6 g = 15 mL dalam 500 mL RL/6 jam = 28 tpm!"
    },
    {
      "code": "BIDAN26-KHS-023",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Pemantauan Rutin Kala IV Persalinan (2 Jam Pascasalin)",
      "regulationRef": "Pedoman APN Kemenkes; FR Sangat Konsisten",
      "difficulty": "HOTS",
      "stem": "Standar pemantauan tanda vital (tekanan darah, nadi), tinggi fundus uteri, kontraksi uterus, kandung kemih, dan jumlah perdarahan pada Kala IV persalinan (2 jam pertama pascalahir plasenta) dilakukan setiap ...",
      "options": [
        {
          "id": "A",
          "text": "Setiap 30 menit pada jam pertama dan setiap 60 menit pada jam kedua",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Setiap 15 menit pada jam pertama dan setiap 30 menit pada jam kedua",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Cukup satu kali pemeriksaan di akhir jam kedua sebelum pindah ke ruang nifas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Setiap 5 menit sepanjang 2 jam pertama",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Setiap 1 jam pada jam pertama dan setiap 2 jam pada jam kedua",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pemantauan Kala IV APN wajib hafal: 1 jam pertama tiap 15 menit (4 kali), 1 jam kedua tiap 30 menit (2 kali) untuk TD, nadi, TFU, kontraksi, kandung kemih, dan perdarahan; sedangkan Suhu ibu diukur tiap 1 jam (2 kali).",
      "tip": "Kala IV APN: Jam I tiap 15 menit (4×), Jam II tiap 30 menit (2×); Suhu tiap 1 jam!"
    },
    {
      "code": "BIDAN26-KHS-024",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Akronim Persiapan Rujukan Kegawatdaruratan (BAKSOKUDO)",
      "regulationRef": "Pedoman APN Kemenkes; FR Langganan Bidan",
      "difficulty": "HOTS",
      "stem": "Sebelum merujuk ibu bersalin dengan kegawatdaruratan obstetri dari puskesmas ke rumah sakit PONEK, bidan wajib mempersiapkan komponen rujukan terencana dengan akronim BAKSOKUDO. Unsur huruf 'K', 'O', dan 'D' secara berturut-turut merujuk pada ...",
      "options": [
        {
          "id": "A",
          "text": "Kartu identitas saja, Oralit, dan Diet rendah garam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kain bersih, Oksitosin oral, dan Daftar hadir",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kendaraan (dan Keluarga), Obat-obatan esensial, serta Doa",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Kamar operasi, Oksigen saja, dan Dokter spesialis bedah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kader desa, Obat bebas, dan Dokumentasi akhir bulan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Akronim BAKSOKUDO (APN): Bidan (pendamping), Alat (partus/resusitasi), Keluarga, Surat rujukan, Obat esensial, Kendaraan, Uang/JKN, Donor darah (dan Doa).",
      "tip": "Hafal BAKSOKUDO: Bidan, Alat, Keluarga, Surat, Obat, Kendaraan, Uang/JKN, Donor darah/Doa."
    },
    {
      "code": "BIDAN26-KHS-025",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Penanganan Kompresi Bimanual Interna (KBI) pada Atonia Uteri",
      "regulationRef": "Pedoman APN Kemenkes; Buku Saku Pelayanan Kesehatan Ibu",
      "difficulty": "HOTS",
      "stem": "Apabila uterus tetap tidak berkontraksi (atonia uteri) setelah dilakukan masase fundus 15 detik dan evaluasi bekuan darah, bidan melakukan Kompresi Bimanual Interna (KBI). Apabila uterus mulai berkontraksi saat KBI dilakukan, langkah tepat berikutnya adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memasukkan tampon kain kasa kering ke dalam rongga rahim",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Segera melepaskan tangan dalam 5 detik pertama begitu terasa sedikit kontraksi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Melanjutkan KBI tanpa henti selama 2 jam meski uterus sudah keras",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mempertahankan KBI selama 2 menit tambahan, lalu mengeluarkan tangan secara perlahan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Langsung menghentikan semua cairan infus dan memulangkan ibu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Algoritma KBI (APN): Lakukan KBI maksimal 5 menit -> jika berkontraksi, pertahankan 2 menit lagi lalu keluarkan tangan perlahan & pantau Kala IV. Jika TIDAK berkontraksi dalam 5 menit -> ajarkan keluarga KBE (Kompresi Bimanual Eksterna), keluarkan tangan, berikan ergometrin 0,2 mg IM (bila tidak hipertensi)/misoprostol, pasang infus RL + 20 IU oksitosin guyur, ulangi KBI 2 menit -> bila tetap gagal segera RUJUK sambil lanjut KBE/kondom kateter.",
      "tip": "KBI: Evaluasi maks. 5 mnt -> Jika kontraksi: tahan 2 mnt lagi -> lepas perlahan! Jika gagal: KBE + uterotonika + infus Oksi 20 IU + rujuk."
    },
    {
      "code": "BIDAN26-KHS-026",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Deteksi Dini Ruptura Uteri Iminens (Tanda Lingkaran Bandl)",
      "regulationRef": "Buku Saku Pelayanan Kesehatan Ibu Kemenkes; FR Bidan",
      "difficulty": "HOTS",
      "stem": "Ibu bersalin multigravida dengan riwayat bekas seksio sesarea datang dalam persalinan macet, tampak sangat gelisah, nyeri perut bawah terus-menerus, nadi 120x/menit, dan tampak cekungan melintang tegas pada abdomen di atas simfisis pubis yang makin naik ke arah pusar (Lingkaran Bandl). Tanda klinis tersebut mengindikasikan ...",
      "options": [
        {
          "id": "A",
          "text": "Pembukaan serviks berjalan sangat lancar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Involusi uteri fisiologis pascapersalinan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kontraksi Braxton Hicks normal menjelang Kala I",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Tanda pelepasan plasenta pada Kala III",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Ruptura uteri iminens; stabilisasi segera",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Lingkaran retraksi patologis Bandl (Bandl's ring) disertai nyeri hebat segmen bawah rahim, gelisah, dan takikardia adalah tanda klasik ancaman robekan rahim (ruptura uteri iminens) akibat persalinan macet/CPD atau bekas SC -> dilarang memberi oksitosin, segera rujuk SC cito!",
      "tip": "Lingkaran Bandl + persalinan macet/bekas SC + nyeri hebat = Ruptura Uteri Iminens -> HARAM oksitosin, rujuk SC darurat!"
    },
    {
      "code": "BIDAN26-KHS-027",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Jadwal Kunjungan Nifas Terbaru KF1–KF4 (Permenkes 21/2021)",
      "regulationRef": "Permenkes No. 21/2021; Buku KIA Kemenkes",
      "difficulty": "HOTS",
      "stem": "Berdasarkan Permenkes Nomor 21 Tahun 2021 (memperbarui aturan lama 3 kali kunjungan), standar pelayanan kesehatan ibu masa sesudah melahirkan (nifas) wajib dilakukan minimal 4 kali (KF1–KF4) dengan rentang jadwal yang tepat, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "KF1: 6 jam–2 hari; KF2: hari ke-3–7; KF3: hari ke-8–28; dan KF4: hari ke-29–42 pascapersalinan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "KF1: 1–7 hari; KF2: 14 hari; KF3: 30 hari; dan KF4: 90 hari",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hanya dilakukan 1 kali kunjungan pada pada saat kontrol jahitan hari ke-7",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "KF1: 24 jam; KF2: 3 hari; KF3: 10 hari; dan KF4: 60 hari",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "KF1: 6 jam–3 hari; KF2: hari ke-4–28; dan KF3: hari ke-29–42 (hanya 3 kali kunjungan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Update penting Permenkes 21/2021! Jangan terjebak aturan lama 3 kali (KF1–KF3). Aturan aktif adalah 4 kali Kunjungan Nifas: KF1 (6 jam–2 hari), KF2 (3–7 hari), KF3 (8–28 hari), dan KF4 (29–42 hari).",
      "tip": "Hafal jadwal KF1–KF4 (Permenkes 21/2021): 6 jam–2 hr | 3–7 hr | 8–28 hr | 29–42 hr!"
    },
    {
      "code": "BIDAN26-KHS-028",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Proses Involusi Uteri Normal (Tinggi Fundus Uteri Masa Nifas)",
      "regulationRef": "Standar Asuhan Kebidanan Nifas; FR Sangat Konsisten",
      "difficulty": "HOTS",
      "stem": "Seorang ibu nifas hari ke-7 pascapersalinan normal datang untuk kunjungan KF2 dalam kondisi sehat tanpa keluhan. Letak Tinggi Fundus Uteri (TFU) normal yang seharusnya teraba saat palpasi abdomen adalah ...",
      "options": [
        {
          "id": "A",
          "text": "2 jari di bawah pusat (segera setelah plasenta lahir)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Pertengahan antara pusat dan simfisis pubis (berat uterus sekitar 500 gram)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Setinggi pusat (saat bayi baru lahir)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Tidak teraba lagi di atas simfisis pubis (usia nifas hari ke-14 / 2 minggu)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "3 jari di atas pusat (tanda subinvolusi / kandung kemih penuh)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Patokan involusi uteri wajib hafal (FR Bidan!): Bayi lahir = setinggi pusat; Plasenta lahir = 2 jari bawah pusat; Hari ke-7 (1 minggu) = pertengahan pusat–simfisis; Hari ke-14 (2 minggu) = tidak teraba di atas simfisis; 6 minggu = bertambah kecil kembali ke ukuran normal (~50 g).",
      "tip": "Involusi TFU: Lahir=pusat | Plasenta lahir=2 jari bwh pusat | 1 mgg=pertengahan pusat-simfisis | 2 mgg=tak teraba!"
    },
    {
      "code": "BIDAN26-KHS-029",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Membedakan Bendungan ASI, Mastitis, dan Abses Payudara",
      "regulationRef": "Buku Saku Pelayanan Kesehatan Ibu Kemenkes; FR Sangat Konsisten",
      "difficulty": "HOTS",
      "stem": "Ibu nifas hari ke-12 mengeluh payudara kanan terasa sangat nyeri, bengkak kemerahan mengkilap pada satu kuadran lokal (unilateral), teraba hangat, disertai demam 38,8°C dan menggigil, namun belum teraba fluktuasi nanah. Diagnosis dan tatalaksana awal kebidanan yang paling tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Bendungan ASI bilateral ringan -> hentikan menyusui total selama 2 minggu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Abses payudara -> lakukan insisi drainase mandiri di rumah tanpa anestesi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Mastitis; tetap menyusui atau perah ASI, kompres hangat-dingin, kolaborasi antibiotik",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Mastitis -> larang keras menyusui bayi dari kedua payudara dan berikan susu formula",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kanker payudara stadium lanjut -> hentikan pemberian ASI secara permanen",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pembeda penting: Bendungan ASI = hari ke-3–5, biasanya BILATERAL, payudara penuh keras, demam ringan (<38°C); Mastitis = hari ke-10–21+, UNILATERAL kemerahan lokal nyeri + demam tinggi >38,5°C -> pengosongan payudara (tetap menyusui!) + antibiotik kolaborasi; Abses = teraba fluktuasi nanah -> rujuk insisi drainase.",
      "tip": "Mastitis = unilateral merah-panas-nyeri + demam tinggi -> TETAP SUSUI/PERAH + kolaborasi antibiotik!"
    },
    {
      "code": "BIDAN26-KHS-030",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Tanda Bahaya Infeksi Nifas (Endometritis)",
      "regulationRef": "Buku Saku Pelayanan Kesehatan Ibu Kemenkes",
      "difficulty": "HOTS",
      "stem": "Ibu nifas hari ke-5 datang dengan demam 39°C, nyeri tekan pada perut bagian bawah, uterus teraba lebih besar dan lembek dari seharusnya (subinvolusi), serta keluar cairan lokia yang keruh dan berbau sangat busuk. Dugaan diagnosis kebidanan yang paling tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Bendungan ASI fisiologis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Postpartum blues ringan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Lokia serosa normal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Metritis; stabilisasi dan rujuk",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Proses involusi fisiologis hari ke-5",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Trias klasik Endometritis/Metritis: demam >38°C pascapersalinan (>24 jam pertama), nyeri tekan uterus/subinvolusi, dan lokia purulenta berbau busuk. Merupakan tanda bahaya nifas yang wajib segera ditatalaksana kolaborasi antibiotik/rujukan.",
      "tip": "Demam >38°C + uterus nyeri/subinvolusi + lokia berbau busuk = Endometritis -> rujuk/kolaborasi antibiotik segera!"
    },
    {
      "code": "BIDAN26-KHS-031",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Membedakan Postpartum Blues, Depresi Postpartum, dan Psikosis Postpartum",
      "regulationRef": "Standar Asuhan Kebidanan Nifas; Kesehatan Jiwa Maternal",
      "difficulty": "HOTS",
      "stem": "Seorang ibu nifas hari ke-4 tampak sering menangis tiba-tiba tanpa sebab jelas, mudah tersinggung, cemas merawat bayinya, dan kelelahan, tetapi masih mampu menyusui serta tidak memiliki pikiran menyakiti diri sendiri maupun bayinya. Kondisi psikologis nifas dan asuhan paling tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Psikosis Postpartum -> langsung rujuk ke instalasi gawat darurat jiwa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Depresi Postpartum berat -> hentikan rawat gabung dan pisahkan ibu dari bayi segera",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Gangguan cemas menyeluruh permanen",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Skizofrenia kronis -> berikan obat antipsikotik dosis tinggi mandiri",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Postpartum Blues; beri dukungan empatik, edukasi keluarga, pantau gejala",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Pembeda 3 gangguan psikologis nifas: Postpartum Blues (hari ke-3–14, sedih/mudah menangis ringan, sembuh sendiri dengan dukungan keluarga); Depresi Postpartum (menetap >2 minggu hingga berbulan-bulan, hilangnya minat/putus asa, bisa muncul pikiran bunuh diri -> perlu terapi/rujukan); Psikosis Postpartum (halusinasi, waham, pikiran menyakiti bayi/diri -> DARURAT PSIKIATRI!).",
      "tip": "Hari 3–14 menangis/sensitif ringan = Baby Blues; >2 mgg menetap/putus asa = Depresi; Halusinasi/bahayakan bayi = Psikosis (Darurat!)."
    },
    {
      "code": "BIDAN26-KHS-032",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Teknik Perlekatan Menyusui yang Benar (AMUBIDA)",
      "regulationRef": "Kemenkes RI Konseling Menyusui; Buku KIA",
      "difficulty": "HOTS",
      "stem": "Saat membimbing ibu nifas menyusui bayinya, tanda-tanda perlekatan (latch-on) menyusui yang BENAR menurut akronim AMUBIDA (Areola, Mulut, Bibir, Dagu) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Areola tampak lebih banyak di bagian atas daripada bawah mulut bayi, Mulut bayi terbuka lebar",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Areola bagian bawah tampak jauh lebih banyak dari bagian atas dan ibu merasakan nyeri tajam di puting",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Dagu bayi menjauh dari payudara dan pipi bayi tampak kempot sambil terdengar bunyi mengecap",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Kepala bayi menoleh memutar 90° terpisah dari badan bayi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Hanya puting susu ibu yang masuk ke mulut bayi dengan bibir bayi mengerucut ke dalam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "AMUBIDA (4 tanda perlekatan benar): (A) Areola bagian atas terlihat lebih banyak daripada bagian bawah; (MU) Mulut bayi terbuka lebar; (BI) Bibir bawah terputar keluar; (DA) Dagu bayi menempel pada payudara ibu. Perlekatan benar mencegah puting lecet dan memaksimalkan transfer ASI.",
      "tip": "Hafal AMUBIDA: Areola atas > bawah, Mulut lebar, Bibir bawah keluar, Dagu menempel!"
    },
    {
      "code": "BIDAN26-KHS-033",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Manajemen Penyimpanan ASI Perah (ASIP) bagi Ibu Bekerja",
      "regulationRef": "IDAI & Kemenkes RI Pedoman Manajemen Laktasi",
      "difficulty": "HOTS",
      "stem": "Ibu menyusui yang akan kembali bekerja bertanya mengenai daya tahan penyimpanan ASI Perah (ASIP) segar. Durasi penyimpanan ASIP segar yang aman secara umum pada suhu ruang (<=25°C) dan di dalam kulkas pendingin bagian dalam (suhu 4°C, bukan di pintu kulkas) secara berturut-turut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Hingga 24 jam pada suhu ruang dan 1 bulan di pintu kulkas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Hingga 4 jam pada suhu ruang dan hingga 3–4 hari pada kulkas pendingin",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Hingga 12 jam pada suhu ruang panas dan 6 bulan di kulkas pendingin biasa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Maksimal 30 menit pada suhu ruang dan 12 jam di kulkas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "ASIP segar tidak boleh disimpan sama sekali dan harus dibuang jika tidak langsung diminum",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Panduan praktis penyimpanan ASIP segar (IDAI/CDC/Kemenkes): Suhu ruang (<=25°C) = maksimal 4 jam; Cooler bag + ice pack = 24 jam; Chiller/Kulkas bagian dalam (4°C) = 3–4 hari; Freezer 1 pintu = 2 minggu; Freezer 2 pintu (−18°C) = 3–6 bulan; Deep freezer = 6–12 bulan. Jangan hangatkan dengan microwave/air mendidih!",
      "tip": "ASIP segar: Suhu ruang 4 jam | Chiller 4°C 3–4 hari | Freezer 2 pintu 3–6 bln (JANGAN pakai microwave!)."
    },
    {
      "code": "BIDAN26-KHS-034",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Pemberian Suplementasi Vitamin A & TTD pada Ibu Nifas",
      "regulationRef": "Permenkes No. 21/2021; Pedoman Gizi Nifas Kemenkes",
      "difficulty": "HOTS",
      "stem": "Standar suplementasi kapsul Vitamin A merah (200.000 IU) bagi ibu nifas untuk meningkatkan kadar vitamin A pada ASI dan mempercepat pemulihan ibu adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Diberikan 2 kapsul sekaligus bersamaan tepat pada menit pertama setelah melahirkan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "1 kapsul Vitamin A merah setiap hari selama 40 hari berturut-turut",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "2 kapsul Vitamin A merah diminum berjeda minimal 24 jam",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Sebanyak 1 kapsul Vitamin A biru (100.000 IU) pada hari ke-40 nifas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Tidak dianjurkan memberikan Vitamin A pada ibu nifas yang menyusui",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Ibu nifas wajib mendapat 2 kapsul Vitamin A dosis tinggi (200.000 IU, kapsul merah) dengan jeda minimal 24 jam (kapsul I segera pascasalin, kapsul II 24 jam kemudian), serta melanjutkan konsumsi TTD selama 40 hari masa nifas.",
      "tip": "Vit A Ibu Nifas = 2 kapsul MERAH (200.000 IU) dengan jeda minimal 24 jam + TTD 40 hari nifas!"
    },
    {
      "code": "BIDAN26-KHS-035",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Adaptasi Psikologis Masa Nifas (Fase Reva Rubin)",
      "regulationRef": "Teori Kebidanan Reva Rubin; FR Langganan Bidan",
      "difficulty": "HOTS",
      "stem": "Pada hari ke-4 pascapersalinan, seorang ibu nifas mulai aktif belajar cara memandikan bayi, bersemangat berlatih menyusui dengan benar, dan sangat fokus pada kemampuannya merawat bayi serta mengendalikan fungsi tubuhnya sendiri. Menurut teori adaptasi psikologis Reva Rubin, ibu tersebut berada pada fase ...",
      "options": [
        {
          "id": "A",
          "text": "Fase Letting Go (setelah hari ke-10 — menerima peran baru & kemandirian sebagai ibu)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Fase Denial dan Bargaining",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Fase Taking In (hari ke-1–2 — masih pasif, dependen, fokus pada diri sendiri & menceritakan proses persalinan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Fase Taking Hold (hari ke-3 sampai hari ke-10) terukur dan akuntabel",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Fase Postpartum Psychosis sesuai prosedur yang berlaku",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "3 Fase Adaptasi Psikologis Nifas (Reva Rubin) wajib hafal: (1) Taking In (hari 1–2: pasif, tergantung, fokus diri sendiri), (2) Taking Hold (hari 3–10: aktif belajar merawat bayi, waktu paling tepat konseling/edukasi), (3) Letting Go (>hari 10: menerima tanggung jawab penuh peran ibu).",
      "tip": "Reva Rubin: Hari 1–2 Pasif = Taking In | Hari 3–10 Aktif belajar = Taking Hold | >10 hr Mandiri = Letting Go."
    },
    {
      "code": "BIDAN26-KHS-036",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 3 - Perdarahan Postpartum Sekunder (>24 Jam Pascasalin)",
      "regulationRef": "Buku Saku Pelayanan Kesehatan Ibu Kemenkes",
      "difficulty": "HOTS",
      "stem": "Ibu nifas hari ke-10 datang ke puskesmas karena tiba-tiba keluar darah merah segar cukup banyak disertai gumpalan darah dari jalan lahir, sementara sebelumnya perdarahan sudah hampir berhenti. Berdasarkan waktu kejadiannya (>24 jam hingga 6 minggu pascasalin), kondisi ini disebut perdarahan postpartum sekunder yang penyebab terseringnya adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Robekan perineum derajat I yang sudah sembuh",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Bendungan ASI pada kedua payudara",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Peningkatan hormon prolaktin akibat menyusui",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Atonia uteri murni segera setelah bayi lahir",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Sisa plasenta/selaput ketuban dan/atau infeksi rahim",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Perdarahan Postpartum Primer (<24 jam) paling sering disebabkan 4T terutama Tone (Atonia uteri); sedangkan Perdarahan Postpartum Sekunder (>24 jam s.d. 6 minggu) paling sering disebabkan sisa jaringan plasenta/selaput ketuban dan endometritis (subinvolusi).",
      "tip": "PPH Primer (<24 jam) = tersering Atonia Uteri (4T); PPH Sekunder (>24 jam) = tersering Sisa Plasenta & Infeksi!"
    },
    {
      "code": "BIDAN26-KHS-037",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Resusitasi Neonatus: Langkah Awal (HAIKAL) & VTP",
      "regulationRef": "IDAI & Kemenkes Pedoman Resusitasi Neonatus; APN",
      "difficulty": "HOTS",
      "stem": "Bayi lahir cukup bulan namun tidak menangis, tonus otot lemah/lunglai, dan tidak bernapas spontan. Setelah dilakukan Langkah Awal Resusitasi dalam 30 detik pertama (Jaga kehangatan, Atur posisi semi-ekstensi, Isap lendir bila perlu, Keringkan & rangsang taktil, Reposisi — HAIKAL), bayi masih megap-megap dan frekuensi jantung 80x/menit. Tindakan resusitasi segera berikutnya adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Ventilasi Tekanan Positif memakai balon sungkup 40–60 kali/menit",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Memandikan bayi dengan air hangat untuk merangsang tangisan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Mengulangi rangsang taktil menepuk telapak kaki terus-menerus selama 5 menit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Langsung melakukan kompresi dada tanpa memberikan ventilasi tekanan positif terlebih dahulu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menyuntikkan vitamin K1 dan HB0 sebelum menstabilkan pernapasan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Golden Minute (60 detik pertama) resusitasi neonatus: Langkah awal <=30 detik -> jika masih apneu/megap-megap atau FJ <100x/mnt -> SEGERA VTP 40–60x/mnt selama 30 detik! Kompresi dada (rasio 3:1) baru dilakukan bila FJ tetap <60x/mnt SETELAH VTP efektif 30 detik.",
      "tip": "Neonatus apneu / FJ <100 usai langkah awal -> SEGERA VTP 40–60x/mnt! (Kompresi dada 3:1 hanya bila FJ <60 setelah VTP efektif)."
    },
    {
      "code": "BIDAN26-KHS-038",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Inisiasi Menyusu Dini (IMD) Minimal 1 Jam & Manfaatnya",
      "regulationRef": "Permenkes No. 21/2021; Pedoman APN Kemenkes",
      "difficulty": "HOTS",
      "stem": "Segera setelah bayi lahir bugar dan dikeringkan (kecuali telapak tangan), bayi diletakkan tengkurap di atas dada/perut ibu dengan kontak kulit ke kulit (skin-to-skin contact) untuk Inisiasi Menyusu Dini (IMD). Durasi minimal pelaksanaan IMD yang direkomendasikan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Cukup 10 menit lalu segera dimandikan dengan air hangat dan dipakaikan baju",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Minimal 1 jam, meskipun bayi sudah berhasil menyusu sebelum 1 jam berakhir",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Baru dilakukan setelah 6 jam ketika ibu selesai beristirahat penuh",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Dilakukan dengan cara memaksa memasukkan puting ibu ke mulut bayi dalam 2 menit pertama",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Maksimal 15 menit karena khawatir bayi kedinginan di atas dada ibu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "IMD wajib dilakukan minimal 1 jam penuh dengan kontak kulit-ke-kulit segera setelah lahir pada bayi bugar (menstabilkan suhu/napas bayi, koloni flora baik ibu, merangsang oksitosin kontraksi uterus, dan menurunkan risiko kematian neonatal). Penimbangan, Vit K1, salep mata dilakukan setelah 1 jam IMD.",
      "tip": "IMD = kontak kulit-ke-kulit MINIMAL 1 JAM; tunda timbang/ukur/Vit K1 sampai 1 jam IMD selesai!"
    },
    {
      "code": "BIDAN26-KHS-039",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Asuhan Esensial BBL: Vitamin K1, Salep Mata & HB0",
      "regulationRef": "Permenkes No. 21/2021; Buku KIA Kemenkes",
      "difficulty": "HOTS",
      "stem": "Setelah 1 jam IMD selesai pada bayi baru lahir normal, urutan dan lokasi pemberian profilaksis perdarahan, profilaksis infeksi mata, serta imunisasi pertama yang tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Vitamin K1 diberikan per oral 10 mg dan salep mata hanya diberikan jika mata bayi merah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Injeksi Vitamin K1 dan HB0 dicampur dalam satu spuit lalu disuntikkan bersamaan di paha kanan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Salep mata antibiotik kedua mata ditambah injeksi Vitamin K1 pada paha kiri",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Vitamin K1 hanya diberikan pada bayi prematur dan tidak diperlukan pada bayi cukup bulan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "HB0 diberikan terlebih dahulu di lengan atas kiri sebelum IMD dilakukan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Standar asuhan BBL esensial: Salep mata antibiotik (cegah oftalmia neonatorum) + Vit K1 1 mg IM paha KIRI (cegah perdarahan PDVK) + HB0 IM paha KANAN (jarak 1–2 jam setelah Vit K1, dalam <24 jam kelahiran). Paha berbeda agar mudah memantau reaksi lokal.",
      "tip": "Ingat paha BBL: Vit K1 (1 mg) = Paha KIRI; HB0 (<24 jam) = Paha KANAN!"
    },
    {
      "code": "BIDAN26-KHS-040",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Jadwal Kunjungan Neonatal KN1–KN3 (Permenkes 21/2021)",
      "regulationRef": "Permenkes No. 21/2021; Buku KIA Kemenkes",
      "difficulty": "HOTS",
      "stem": "Berdasarkan Permenkes Nomor 21 Tahun 2021, standar pelayanan kesehatan bayi baru lahir (Kunjungan Neonatal / KN) dilakukan minimal 3 kali dalam 28 hari pertama kehidupan dengan jadwal ...",
      "options": [
        {
          "id": "A",
          "text": "KN1: usia 1 minggu; KN2: usia 2 minggu; dan KN3: usia 1 bulan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Hanya dilakukan 1 kali saat bayi datang imunisasi BCG usia 1 bulan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "KN1: usia 3–7 hari; KN2: usia 14–21 hari; dan KN3: usia 29–42 hari",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "KN1: usia 6–48 jam; KN2: usia 3–7 hari; dan KN3: usia 8–28 hari",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "KN1: usia 0–2 jam; KN2: usia 14 hari; dan KN3: usia 42 hari",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Jadwal wajib KN1–KN3 (Permenkes 21/2021): KN1 (6–48 jam), KN2 (3–7 hari), dan KN3 (8–28 hari) menggunakan formulir Manajemen Terpadu Bayi Muda (MTBM).",
      "tip": "Hafal jadwal KN1–KN3: KN1 (6–48 jam) | KN2 (3–7 hr) | KN3 (8–28 hr)!"
    },
    {
      "code": "BIDAN26-KHS-041",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Update Skrining BBL Nasional: Skrining Hipotiroid Kongenital (SHK)",
      "regulationRef": "Kemenkes RI Program SHK Nasional 2024–2026; Permenkes 78/2014",
      "difficulty": "HOTS",
      "stem": "Program Skrining Hipotiroid Kongenital (SHK) nasional wajib ditawarkan pada setiap bayi baru lahir guna mencegah keterbelakangan mental dan gangguan pertumbuhan permanen. Waktu pengambilan spesimen tetes darah tumit (heel prick) yang PALING IDEAL adalah pada usia bayi ...",
      "options": [
        {
          "id": "A",
          "text": "Hanya dilakukan bila bayi sudah menunjukkan gejala lidah besar dan keterlambatan bicara di usia 2 tahun",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Saat bayi berusia 9 bulan bersamaan dengan imunisasi MR",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Segera dalam 1 jam pertama setelah lahir bersamaan dengan pemotongan tali pusat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Saat bayi berusia 6 bulan bersamaan dengan dimulainya MP-ASI",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Usia 48–72 jam setelah lahir atau sebelum pulang dari faskes",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Pengambilan darah tumit SHK (kertas saring) idealnya usia 48–72 jam karena pada <24 jam pertama terjadi lonjakan fisiologis TSH (TSH surge) yang memicu positif palsu; deteksi dini memungkinkan terapi Levotiroksin (L-thyroxine) sebelum gejala permanen muncul.",
      "tip": "SHK (tetes darah tumit) = IDEAL usia 48–72 JAM (cegah TSH surge <24 jam) -> terapi dini L-thyroxine!"
    },
    {
      "code": "BIDAN26-KHS-042",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Update Skrining BBL Nasional: Skrining PJB Kritis (Pulse Oximetry)",
      "regulationRef": "Kemenkes RI Pedoman Skrining Bayi Baru Lahir 2025/2026",
      "difficulty": "HOTS",
      "stem": "Selain SHK, Kementerian Kesehatan menerapkan Skrining Penyakit Jantung Bawaan (PJB) Kritis pada bayi baru lahir usia >24 jam (sebelum pulang) menggunakan alat pulse oximetry. Dua lokasi pemasangan sensor oksimetri yang wajib dibandingkan secara tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Tangan KANAN dan salah satu KAKI",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Perut dan punggung bayi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kaki kiri dan kaki kanan saja",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Tangan kiri dan tangan kanan saja",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Dahi dan daun telinga bayi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Skrining PJB Kritis (pulse oximetry usia 24–48 jam): bandingkan saturasi preduktal (Tangan KANAN) dan postduktal (salah satu KAKI). Lulus skrining bila SpO2 >= 95% pada salah satu/keduanya DAN selisih tangan kanan vs kaki <= 3%; gagal skrining segera bila SpO2 < 90%.",
      "tip": "S-PJB Kritis = Pulse oximetry usia >24 jam di Tangan KANAN (preduktal) & KAKI (postduktal); lulus bila >=95% & selisih <=3%."
    },
    {
      "code": "BIDAN26-KHS-043",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Empat Mekanisme Kehilangan Panas & Pencegahan Hipotermia BBL",
      "regulationRef": "Pedoman APN & Asuhan BBL Kemenkes; FR Sangat Konsisten",
      "difficulty": "HOTS",
      "stem": "Seorang bayi baru lahir diletakkan di atas meja timbangan logam yang dingin tanpa alas kain hangat sehingga suhu tubuhnya turun cepat menjadi 35,8°C. Mekanisme kehilangan panas yang terjadi akibat kontak langsung tubuh bayi dengan permukaan benda dingin tersebut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Radiasi (kehilangan panas ke benda dingin di sekitar)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Konduksi akibat kontak langsung kulit bayi dengan benda dingin",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Evaporasi (kehilangan panas akibat penguapan air ketuban/tubuh bayi yang basah tidak segera dikeringkan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Konveksi (kehilangan panas akibat aliran udara/kipas/AC langsung mengenai bayi)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Termoregulasi normal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "4 Mekanisme Kehilangan Panas BBL wajib hafal (FR paling sering keluar!): Evaporasi (tubuh basah menguap), Konduksi (kontak langsung permukaan dingin seperti timbangan/stetoskop dingin), Konveksi (aliran angin/AC/jendela terbuka), Radiasi (memancar ke dinding/jendela dingin TANPA kontak langsung).",
      "tip": "Basah=Evaporasi | Sentuh benda dingin=Konduksi | Tiupan angin/AC=Konveksi | Dekat dinding dingin tak sentuh=Radiasi!"
    },
    {
      "code": "BIDAN26-KHS-044",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Perawatan Metode Kanguru (PMK / KMC) pada BBLR",
      "regulationRef": "Kemenkes RI Pedoman Pelayanan BBLR; Keperawatan/Kebidanan Anak",
      "difficulty": "HOTS",
      "stem": "Bayi lahir dengan berat badan 2.100 gram (BBLR), kondisi stabil tanpa gangguan napas berat. Asuhan esensial terbaik untuk menjaga kestabilan suhu, pernapasan, ikatan ibu-bayi, dan kenaikan berat badan pada BBLR stabil adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memandikan bayi dengan air hangat 2 jam setelah lahir agar tubuhnya bersih dan wangi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Memberikan susu formula tinggi kalori sebagai pengganti ASI sejak jam pertama",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Perawatan Metode Kanguru dengan posisi bayi tegak di antara kedua payudara ibu kontak kulit-ke-kulit",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Membedong bayi sangat ketat berlapis-lapis lalu meletakkannya dekat botol berisi air mendidih langsung pada kulit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Memisahkan bayi dari ibunya di ruang inkubator tertutup tanpa kontak kulit selama 1 bulan penuh meski kondisi stabil",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "PMK (Kangaroo Mother Care) terbukti secara global (WHO/Kemenkes) menurunkan hipotermia, infeksi, dan kematian BBLR stabil (<2.500 g) secara jauh lebih efektif dan alami dibanding perawatan konvensional terpisah.",
      "tip": "BBLR stabil (<2.500 g) -> Perawatan Metode Kanguru (PMK) + ASI eksklusif + cegah hipotermia (tunda mandi >24 jam/sampai stabil)."
    },
    {
      "code": "BIDAN26-KHS-045",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Penilaian Skor APGAR Menit ke-1 Asfiksia Berat",
      "regulationRef": "Standar Asuhan Kebidanan Neonatus; FR Langganan",
      "difficulty": "HOTS",
      "stem": "Bayi baru lahir pada menit ke-1 tampak seluruh tubuh biru pucat (A), frekuensi jantung 80x/menit (P), tidak ada respons saat distimulasi (G), tonus otot lemah/flaksid (A), dan usaha napas lambat megap-megap (R). Skor APGAR dan kategori asfiksia bayi tersebut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Skor 5 (Asfiksia sedang)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Skor 4 (Asfiksia ringan–sedang)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Skor 0 (Lahir mati)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Skor 2 (Asfiksia berat)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Skor 7 (Bayi bugar normal)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Rincian APGAR: Appearance (biru pucat seluruh tubuh = 0), Pulse (80x/mnt <100 = 1), Grimace (tidak ada respons = 0), Activity (flaksid/lemah = 0), Respiration (lambat megap-megap = 1). Total = 0+1+0+0+1 = 2 -> Asfiksia Berat (skor 0–3).",
      "tip": "APGAR 0–3 = Asfiksia Berat; 4–6 = Ringan–Sedang; 7–10 = Normal/Bugar."
    },
    {
      "code": "BIDAN26-KHS-046",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Penilaian Distres Napas Neonatus (Skor Downe)",
      "regulationRef": "IDAI & Kemenkes Pedoman Neonatologi",
      "difficulty": "HOTS",
      "stem": "Seorang neonatus mengalami sesak napas dengan temuan: frekuensi napas 65x/menit (skor 1), retraksi dinding dada ringan (skor 1), sianosis yang hilang dengan pemberian oksigen (skor 1), udara masuk sedikit menurun (skor 1), dan merintih terdengar dengan stetoskop (skor 1). Total Skor Downe dan interpretasinya adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Skor Downe 3 (Gawat napas ringan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Skor Downe 7 (Ancaman gagal napas berat)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Skor Downe 2 (Tidak ada gawat napas)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Skor Downe 10 (Gagal napas terminal)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Skor Downe 5 (gawat napas sedang)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Interpretasi Skor Downe (5 parameter: RR, Retraksi, Sianosis, Air Entry, Merintih — maks 10): <4 = Gawat napas ringan; 4–5 = Gawat napas sedang (butuh CPAP/O2 & rujuk); >=6 = Ancaman gagal napas berat (butuh analisis gas darah & ventilator/NICU).",
      "tip": "Skor Downe: <4 Ringan | 4–5 Sedang | >=6 Gawat napas berat / ancaman gagal napas!"
    },
    {
      "code": "BIDAN26-KHS-047",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Membedakan Ikterus Neonatorum Fisiologis vs Patologis (Kramer)",
      "regulationRef": "IDAI & MTBM Kemenkes; FR Sangat Konsisten",
      "difficulty": "HOTS",
      "stem": "Seorang bayi baru lahir usia 14 JAM sudah tampak kuning nyata pada wajah hingga dada dan perut bagian atas disertai malas menyusu. Berdasarkan waktu kemunculannya, kondisi ikterus tersebut termasuk ...",
      "options": [
        {
          "id": "A",
          "text": "Ikterus Patologis; wajib segera dirujuk untuk pemeriksaan bilirubin serum dan fototerapi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Ikterus fisiologis yang baru perlu ditangani bila kuning mencapai telapak tangan/kaki di usia 2 bulan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Tanda bayi cukup mendapat ASI -> evaluasi kembali 2 minggu lagi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Ikterus fisiologis ringan -> berikan air putih manis tambahan di antara menyusui",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Ikterus fisiologis normal -> cukup dijemur sinar matahari pagi di rumah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Ciri Ikterus PATOLOGIS (wajib rujuk!): muncul <24 jam pertama lahir, menetap >14 hari (bayi cukup bulan), meluas cepat hingga telapak tangan/kaki (Kramer V), bilirubin direk >2 mg/dL, atau disertai tanda sakit (letargis, malas minum, kejang). Ikterus fisiologis baru muncul setelah >24 jam (hari ke-2–3) dan memuncak hari ke-3–5.",
      "tip": "Kuning muncul <24 JAM pertama atau sampai telapak tangan/kaki (Kramer V) = IKTERUS PATOLOGIS -> RUJUK!"
    },
    {
      "code": "BIDAN26-KHS-048",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Perawatan Tali Pusat Bersih & Kering (Evidence-Based)",
      "regulationRef": "WHO & Kemenkes Buku KIA; Permenkes 21/2021",
      "difficulty": "HOTS",
      "stem": "Sesuai standar asuhan neonatal berbasis bukti Kemenkes RI, edukasi perawatan tali pusat bayi baru lahir di rumah yang paling benar untuk mencegah infeksi (omfalitis/tetanus neonatorum) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Merendam tali pusat dalam air sabun hangat selama 30 menit setiap pagi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Membiarkan tali pusat tetap bersih, kering, dan terbuka tanpa dibubuhi ramuan, bedak, kopi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Mengoleskan alkohol 70% dan povidone iodine secara tebal setiap 2 jam lalu membungkus rapat dengan gurita",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Menaburkan bedak bayi atau ramuan kunyit halus agar tali pusat cepat kering dan puput",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menarik pelan puntung tali pusat di hari ke-3 agar segera lepas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Perawatan tali pusat modern (dry cord care) menganjurkan menjaga puntung tali pusat tetap bersih, kering, dan terbuka (jangan dibubuhi ramuan/bedak/alkohol rutin yang justru memperlambat pengeringan atau memicu infeksi). Segera bawa ke faskes bila pangkal merah, bengkak, berbau, atau bernanah.",
      "tip": "Perawatan tali pusat = BERSIH, KERING, TERBUKA (NO ramuan, NO bedak, NO gurita ketat, lipat popok di bawah pusar)."
    },
    {
      "code": "BIDAN26-KHS-049",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Tanda Bahaya Infeksi Berat / Sepsis Neonatorum (MTBM)",
      "regulationRef": "Buku Bagan MTBM Kemenkes RI",
      "difficulty": "HOTS",
      "stem": "Pada kunjungan KN2 (hari ke-5), bidan memeriksa bayi baru lahir dan menemukan napas cepat 64x/menit, tarikan dinding dada bawah ke dalam yang kuat, suhu tubuh 35,2°C (hipotermia), serta bayi tampak letargis dan tidak mau menyusu. Klasifikasi MTBM dan tindakan segera adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Kembung biasa -> anjurkan ibu memijat perut bayi dengan minyak panas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Dehidrasi ringan -> berikan air tajin di rumah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kemungkinan penyakit sangat berat; segera stabilisasi lalu rujuk rumah sakit",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Infeksi bakteri lokal ringan -> cukup berikan salep antibiotik di rumah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Normal pada bayi usia 5 hari -> jadwalkan ulang KN3 minggu depan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tanda bahaya MTBM (Penyakit Sangat Berat/Infeksi Bakteri Berat): tidak mau minum/muntah semua, kejang, bergerak hanya jika dirangsang/letargis, napas cepat (>=60x/mnt) atau lambat (<30x/mnt), tarikan dinding dada kuat, merintih, demam (>=37,5°C) atau hipotermia (<35,5°C), pusar kemerahan meluas -> RUJUK SEGERA!",
      "tip": "MTBM Neonatus: RR >=60, tarikan dada kuat, suhu <35,5 atau >=37,5, letargis, tak mau menyusu -> Infeksi Berat = RUJUK SEGERA!"
    },
    {
      "code": "BIDAN26-KHS-050",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Prinsip Pemberian MP-ASI Tepat Waktu & Adekuat (WHO/IDAI)",
      "regulationRef": "IDAI & Kemenkes RI Pedoman Pemberian Makan Bayi dan Anak (PMBA)",
      "difficulty": "HOTS",
      "stem": "Empat syarat utama pemberian Makanan Pendamping ASI (MP-ASI) menurut WHO dan Kemenkes RI yang wajib diedukasikan bidan saat bayi mendekati usia 6 bulan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Dimulai pada usia 3 bulan dengan bubur tepung tunggal tanpa protein hewani",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Diberikan dengan memaksa bayi menghabiskan seluruh porsi sambil menonton layar ponsel",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hanya berupa buah lumat dan bubur polos (menu tunggal) selama 2 bulan pertama",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Tepat waktu, Adekuat, Aman dan higienis, serta Diberikan secara responsif (responsive feeding)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Menghentikan pemberian ASI segera begitu bayi mulai makan MP-ASI usia 6 bulan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "4 Syarat MP-ASI WHO/Kemenkes: (1) Tepat waktu (6 bulan), (2) Adekuat (menu lengkap: karbohidrat, PROTEIN HEWANI tiap makan, lemak tambahan, sedikit sayur/buah — bukan menu tunggal!), (3) Aman (kebersihan pengolahan & penyimpanan), dan (4) Diberikan secara tepat/responsif, sementara ASI tetap dilanjutkan hingga 2 tahun.",
      "tip": "4 Syarat MP-ASI: Tepat Waktu (6 bln) + Adekuat (wajib PROTEIN HEWANI!) + Aman + Responsif (ASI lanjut s.d. 2 thn)."
    },
    {
      "code": "BIDAN26-KHS-051",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Interpretasi Antropometri Balita (Permenkes No. 2/2020): Stunting vs Wasting",
      "regulationRef": "Permenkes No. 2/2020 tentang Standar Antropometri Anak",
      "difficulty": "HOTS",
      "stem": "Berdasarkan Permenkes Nomor 2 Tahun 2020 tentang Standar Antropometri Anak, indeks dan ambang batas Z-score yang digunakan secara resmi untuk menetapkan status balita mengalami STUNTING (pendek) dan WASTING (gizi kurang) secara berturut-turut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Indeks PB/U > +2 SD (Stunting) dan BB/TB > +3 SD (Wasting)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Indeks LILA < 23,5 cm (Stunting) dan IMT > 25 (Wasting)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Indeks BB/U < −2 SD (Stunting) dan Indeks TB/U < −2 SD (Wasting)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Indeks Lingkar Kepala < −1 SD (Stunting) dan BB/U < −1 SD (Wasting)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Indeks PB/U < −2 SD dan indeks BB/PB < −2 SD",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Standar Antropometri Anak (Permenkes 2/2020) wajib hafal: BB/U < −2 SD = Underweight (BB kurang); PB/U atau TB/U < −2 SD = Stunting (Pendek; < −3 SD Sangat Pendek); BB/PB atau BB/TB < −2 SD s.d. −3 SD = Wasting (Gizi Kurang; < −3 SD Gizi Buruk).",
      "tip": "Hafal 3 indeks Z-score Permenkes 2/2020: BB/U = Underweight | TB/U = STUNTING | BB/TB = WASTING!"
    },
    {
      "code": "BIDAN26-KHS-052",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 4 - Tanda Bahaya Pneumonia Balita (MTBS Napas Cepat per Usia)",
      "regulationRef": "Buku Bagan MTBS Kemenkes RI; FR Langganan",
      "difficulty": "HOTS",
      "stem": "Sesuai Buku Bagan MTBS Kemenkes untuk deteksi dini pneumonia pada balita dengan batuk atau sukar bernapas, batas ambang frekuensi napas cepat untuk (1) bayi usia 2 – <12 bulan dan (2) anak usia 12 bulan – 5 tahun secara berturut-turut adalah ...",
      "options": [
        {
          "id": "A",
          "text": ">= 50 kali/menit (usia 2–<12 bulan) dan >= 40 kali/menit (usia 12 bulan–5 tahun)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": ">= 70 kali/menit (usia 2–<12 bulan) dan >= 60 kali/menit (usia 12 bulan–5 tahun)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": ">= 40 kali/menit (usia 2–<12 bulan) dan >= 30 kali/menit (usia 12 bulan–5 tahun)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": ">= 60 kali/menit (usia 2–<12 bulan) dan >= 50 kali/menit (usia 12 bulan–5 tahun)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": ">= 30 kali/menit untuk seluruh anak di bawah 5 tahun",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Ambang Napas Cepat MTBS wajib hafal mati (60–50–40): Usia <2 bulan = >= 60x/mnt; Usia 2–<12 bulan = >= 50x/mnt; Usia 12 bulan–5 tahun = >= 40x/mnt!",
      "tip": "Rumus cepat batas napas cepat MTBS = 60 – 50 – 40 (<2 bln: 60 | 2–12 bln: 50 | 1–5 thn: 40)!"
    },
    {
      "code": "BIDAN26-KHS-053",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 5 - Kriteria Kelayakan Medis Kontrasepsi WHO (Roda KLOP Kategori 1–4)",
      "regulationRef": "WHO MEC / Roda KLOP Kemenkes; Permenkes 21/2021",
      "difficulty": "HOTS",
      "stem": "Dalam penggunaan Roda KLOP (Kriteria Kelayakan Medis Penggunaan Kontrasepsi) Kemenkes/WHO, apabila suatu metode kontrasepsi berada pada Kategori 4 bagi kondisi medis klien tertentu (misalnya pil KB kombinasi pada ibu dengan tekanan darah >=160/100 mmHg atau riwayat trombosis vena dalam), artinya adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Metode dapat digunakan dalam segala kondisi tanpa pembatasan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kontraindikasi absolut sehingga metode ini tidak boleh digunakan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Keuntungan metode secara umum lebih besar daripada risikonya",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Metode merupakan pilihan lini pertama bagi klien tersebut",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Metode boleh digunakan secara bebas tanpa pemantauan klinis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "4 Kategori Roda KLOP (WHO MEC) wajib hafal: Kategori 1 = Gunakan tanpa batas; Kategori 2 = Secara umum gunakan (manfaat > risiko); Kategori 3 = Umumnya TIDAK dianjurkan kecuali tak ada metode lain yang sesuai/diterima; Kategori 4 = TIDAK BOLEH digunakan (kontraindikasi mutlak!).",
      "tip": "Roda KLOP: 1=Boleh bebas | 2=Boleh (manfaat>risiko) | 3=Hindari (risiko>manfaat) | 4=DILARANG MUTLAK!"
    },
    {
      "code": "BIDAN26-KHS-054",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 5 - Tiga Syarat Mutlak Metode Amenorea Laktasi (MAL)",
      "regulationRef": "Pedoman Pelayanan Kontrasepsi Kemenkes; FR Sangat Konsisten",
      "difficulty": "HOTS",
      "stem": "Seorang ibu nifas berusia 26 tahun ingin menggunakan Metode Amenorea Laktasi (MAL) sebagai kontrasepsi alami. Efektivitas MAL mencapai >98% HANYA apabila ketiga syarat mutlak berikut terpenuhi secara bersamaan, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Usia bayi kurang dari 2 tahun selama ibu masih memproduksi ASI sedikit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Ibu sudah haid teratur, bayi diberi susu formula malam hari, dan usia bayi di bawah 1 tahun",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Belum haid pascapersalinan, ASI eksklusif penuh, dan usia bayi di bawah 6 bulan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Ibu belum haid meskipun bayi sudah mendapat MP-ASI penuh sejak usia 4 bulan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Ibu menyusui minimal 2 kali sehari dan usia bayi kurang dari 12 bulan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "3 Syarat Mutlak MAL wajib terpenuhi BERSAMAAN: (1) Amenorea (belum haid sejak nifas), (2) Menyusui penuh/eksklusif on-demand siang & malam, dan (3) Usia bayi < 6 bulan. Begitu SALAH SATU tidak terpenuhi, ibu wajib segera beralih ke metode kontrasepsi lain!",
      "tip": "3 Syarat MAL = Belum Haid + ASI Eksklusif Penuh + Bayi < 6 Bulan. Gugur 1 saja -> ganti KB lain!"
    },
    {
      "code": "BIDAN26-KHS-055",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 5 - Metode Kontrasepsi Jangka Panjang (MKJP): AKDR/IUD CuT 380A",
      "regulationRef": "Permenkes No. 21/2021; Pedoman Pelayanan KB Kemenkes",
      "difficulty": "HOTS",
      "stem": "Pernyataan yang paling akurat mengenai mekanisme kerja utama, masa efektivitas, serta waktu pemasangan pascapersalinan dari Alat Kontrasepsi Dalam Rahim (AKDR/IUD) tembaga CuT 380A adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Hanya efektif selama 1 tahun dan harus dipasang di kamar operasi dengan anestesi umum",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Dapat dipasang secara aman pada ibu yang sedang mengalami infeksi radang panggul (PID) aktif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Memberikan perlindungan penuh terhadap penularan HIV dan seluruh Infeksi Menular Seksual",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Menghambat kemampuan sperma masuk tuba falopi dan mencegah fertilisasi, efektif hingga 8–10 tahun",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Mengandung hormon estrogen tinggi sehingga menurunkan produksi ASI ibu menyusui",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "AKDR CuT 380A adalah MKJP non-hormonal yang sangat efektif (8–10 tahun), aman bagi ibu menyusui dan hipertensi, dapat dipasang pascaplasenta (<10 menit s.d. 48 jam) atau >=4 minggu pascasalin (hindari 48 jam–4 minggu karena risiko perforasi/ekspulsi tinggi), namun TIDAK melindungi dari IMS/HIV dan kontraindikasi pada PID aktif/perdarahan pervaginam belum jelas.",
      "tip": "IUD CuT 380A: Non-hormonal (aman menyusui & hipertensi), 8–10 thn, pascaplasenta <48 jam atau >=4 minggu!"
    },
    {
      "code": "BIDAN26-KHS-056",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 5 - Penanganan Efek Samping KB Suntik 3 Bulan (DMPA)",
      "regulationRef": "Pedoman Pelayanan Kontrasepsi Kemenkes; FR Bidan",
      "difficulty": "HOTS",
      "stem": "Seorang akseptor KB suntik 3 bulan (DMPA / Depo Medroksiprogesteron Asetat) yang sudah memakai 9 bulan datang cemas karena tidak mengalami haid (amenorea) selama 4 bulan terakhir, hasil tes kehamilan negatif dan pemeriksaan fisik normal. Konseling dan penatalaksanaan bidan yang paling tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memaksa klien tetap melanjutkan suntik meski klien sudah memutuskan ingin pindah ke IUD",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Langsung memberikan obat peluruh haid dosis tinggi setiap bulan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menyatakan bahwa darah haid yang tidak keluar akan berubah menjadi kista ganas di rahim",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Menghentikan KB suntik segera tanpa menawarkan metode pengganti sehingga klien berisiko hamil tak diinginkan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menjelaskan secara empatik bahwa amenorea adalah efek samping fisiologis yang wajar",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Progestin pada DMPA menipiskan endometrium sehingga amenorea atau spotting sangat umum dan tidak berbahaya (bukan penumpukan 'darah kotor'). Konseling meyakinkan (reassurance) dan menghormati pilihan klien adalah standar pelayanan KB.",
      "tip": "Amenorea pada DMPA (tes hamil negatif) = efek wajar aman progestin -> konseling meyakinkan (reassurance), bukan 'darah kotor'!"
    },
    {
      "code": "BIDAN26-KHS-057",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 5 - Kontrasepsi Implan (Susuk) & Pengembalian Kesuburan",
      "regulationRef": "Pedoman Pelayanan Kontrasepsi Kemenkes",
      "difficulty": "HOTS",
      "stem": "Keunggulan klinis utama kontrasepsi Implan 2 batang (Levonorgestrel 75 mg/batang) yang efektif selama 3 tahun bagi pasangan usia subur yang ingin menunda kehamilan jangka menengah adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Efektivitas tinggi (>99%), tanpa estrogen, tidak ganggu seksual",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Kesuburan baru kembali setelah menunggu 12–18 bulan pascapencabutan (seperti efek tertunda DMPA)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Melindungi penuh dari penularan Sifilis dan HIV",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Dipasang pada bagian dalam otot paha dengan sayatan bedah besar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Memerlukan kunjungan ulang suntikan setiap 1 bulan sekali",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Implan 2 batang (3 tahun) dipasang subdermal di lengan atas bagian dalam (non-dominan), bebas estrogen, efektivitas >99%, dan kesuburan kembali dengan cepat setelah dicabut (berbeda dengan DMPA yang kembalinya kesuburan bisa tertunda rata-rata 4–10 bulan).",
      "tip": "Implan = MKJP bebas estrogen (3 thn) + kesuburan CEPAT kembali pascacabut (beda dgn DMPA yg bisa tertunda)."
    },
    {
      "code": "BIDAN26-KHS-058",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 5 - Penanganan Klien Lupa Minum Pil KB Kombinasi",
      "regulationRef": "WHO Selected Practice Recommendations / Pedoman KB Kemenkes",
      "difficulty": "HOTS",
      "stem": "Seorang akseptor pil KB kombinasi datang bertanya karena lupa minum 1 butir pil aktif kemarin malam (baru terlewat <24 jam dari jadwal biasa). Instruksi konseling paling tepat dari bidan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Langsung minum 4 pil sekaligus malam ini agar kadar hormon kembali tinggi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Minum 1 pil terlupa begitu ingat lalu lanjut jadwal biasa",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Buang seluruh sisa strip pil dan tunggu hingga haid bulan depan baru mulai lagi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Biarkan pil yang lupa terlewat dan lanjutkan baru 3 hari lagi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Hentikan pil KB dan wajib segera melakukan tindakan kuretase",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Aturan WHO/Kemenkes lupa pil KB kombinasi: lupa 1–2 pil aktif -> minum 1 pil yang lupa segera + lanjutkan pil harian seperti biasa (bila lupa >=3 pil aktif berturut-turut, perlu kontrasepsi cadangan/kondom selama 7 hari berturut-turut).",
      "tip": "Lupa 1 pil KB kombinasi = segera minum 1 yg lupa + lanjutkan pil hari ini (tak perlu buang strip!)."
    },
    {
      "code": "BIDAN26-KHS-059",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 5 - Deteksi Dini Kanker Serviks: Metode IVA (Inspeksi Visual Asam Asetat)",
      "regulationRef": "Kemenkes RI Pedoman Deteksi Dini Kanker Leher Rahim & Payudara",
      "difficulty": "HOTS",
      "stem": "Dalam pemeriksaan deteksi dini kanker leher rahim di puskesmas menggunakan metode Inspeksi Visual Asam Asetat (IVA), konsentrasi larutan asam asetat yang dioleskan pada serviks (Zona Transformasi / SSK) serta tanda hasil IVA POSITIF adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Larutan asam asetat 50%; hasil positif ditandai warna biru tua kehitaman",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Larutan alkohol 70%; hasil positif ditandai serviks tampak merah muda licin merata",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Asam asetat 3–5% memunculkan bercak putih tegas pada zona transformasi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Larutan klorin 0,5%; hasil positif ditandai keluarnya lendir jernih",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Hanya menggunakan air hangat tanpa pereaksi kimia apa pun",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "IVA memakai asam asetat 3%–5% dioleskan pada Sambungan Skuamo-Kolumnar (SSK); bila dalam 1 menit muncul plak/bercak putih berbatas tegas (acetowhite lesion) -> IVA POSITIF (tindak lanjut krioterapi/thermal ablation di faskes terlatih atau rujuk bila curiga kanker invasif).",
      "tip": "IVA = Asam Asetat 3–5% di SSK -> IVA Positif = bercak putih tegas (acetowhite) dalam 1 menit!"
    },
    {
      "code": "BIDAN26-KHS-060",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 5 - Deteksi Dini Kanker Payudara: Waktu Ideal SADARI & SADANIS",
      "regulationRef": "Kemenkes RI Pedoman Deteksi Dini Kanker Payudara",
      "difficulty": "HOTS",
      "stem": "Waktu pelaksanaan yang paling tepat untuk mengajarkan Pemeriksaan Payudara Sendiri (SADARI) rutin setiap bulan pada perempuan usia subur yang masih menstruasi adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Hanya dilakukan satu kali dalam 5 tahun",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Hanya dianjurkan bagi perempuan yang sudah mengalami menopause di atas 65 tahun",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Tepat pada hari pertama haid sedang deras-derasnya",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Hari ke-7 sampai ke-10 dihitung sejak hari pertama haid",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Tepat 1 hari sebelum haid dimulai saat payudara terasa paling kencang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "SADARI dilakukan rutin setiap bulan pada hari ke-7 hingga ke-10 dari hari pertama haid (saat jaringan payudara paling lunak/tidak bengkak hormonal); bagi perempuan menopause dipilih satu tanggal tetap yang sama setiap bulan.",
      "tip": "Waktu ideal SADARI = hari ke-7 s.d. ke-10 sejak hari pertama haid!"
    },
    {
      "code": "BIDAN26-KHS-061",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 5 - Infeksi Menular Seksual & Keputihan Patologis (Kandidiasis vs Trikomoniasis vs BV)",
      "regulationRef": "Kemenkes RI Pedoman Nasional Penanganan IMS; FR Bidan",
      "difficulty": "HOTS",
      "stem": "Seorang perempuan usia 29 tahun datang dengan keluhan keputihan sangat gatal pada vulva/vagina, sekret berwarna putih kental menggumpal menyerupai susu basi/keju cottage, dan tidak berbau amis menyengat. Kemungkinan besar penyebab keputihan patologis tersebut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Sifilis primer (ulkus durum tunggal tidak nyeri)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Trikomoniasis (sekret kuning kehijauan, berbusa)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Keputihan fisiologis normal masa ovulasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Vaginosis Bakterialis / BV",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kandidiasis vulvovaginalis (jamur Candida albicans)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Pembeda 3 keputihan patologis langganan FR: (1) Candida = putih kental bergumpal seperti susu basi + sangat gatal; (2) Trikomonas = kuning-kehijauan berbusa + gatal/nyeri + strawberry cervix; (3) Vaginosis Bakterialis (Gardnerella) = putih-abu tipis + bau amis ikan (whiff test + KOH 10%).",
      "tip": "Susu basi + gatal hebat = Candida; Kuning-hijau berbusa = Trikomonas; Abu-abu bau amis ikan = Vaginosis Bakterialis (BV)!"
    },
    {
      "code": "BIDAN26-KHS-062",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 5 - Kesehatan Reproduksi Remaja Putri: Program Aksi Bergizi & TTD",
      "regulationRef": "Kemenkes RI Program Pencegahan Anemia Remaja Putri; Permenkes 21/2021",
      "difficulty": "HOTS",
      "stem": "Sebagai upaya pencegahan anemia dan stunting sejak masa prakonsepsi (remaja), standar program pemberian Tablet Tambah Darah (TTD) bagi remaja putri usia 12–18 tahun di sekolah (Program Aksi Bergizi) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Satu tablet per minggu diminum rutin bersama air putih",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Hanya diberikan kepada remaja putri setelah menikah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "2 tablet per minggu diminum bersama teh manis di sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "1 tablet hanya diminum 1 kali sebulan saat menstruasi selesai",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "1 tablet setiap hari selama 365 hari berturut-turut meski tidak anemia",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Program TTD Remaja Putri Kemenkes (Aksi Bergizi): 1 tablet TTD per minggu secara rutin setiap minggu (sekitar 52 tablet/tahun) untuk membangun cadangan zat besi sebelum memasuki masa kehamilan.",
      "tip": "TTD Remaja Putri (Aksi Bergizi) = 1 tablet/MINGGU rutin sepanjang tahun (minum dgn air putih/vit C, hindari teh/kopi)."
    },
    {
      "code": "BIDAN26-KHS-063",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 5 - Asuhan Kebidanan Perimenopause & Menopause",
      "regulationRef": "Standar Profesi Bidan; Kesehatan Reproduksi Perempuan",
      "difficulty": "HOTS",
      "stem": "Seorang perempuan usia 51 tahun mengeluh haid tidak teratur selama 8 bulan terakhir, sering merasakan semburan panas mendadak di wajah dan dada (hot flushes), keringat malam, serta kekeringan vagina. Pengertian menopause secara klinis serta edukasi asuhan kebidanan yang tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Bidan meresepkan sendiri terapi sulih hormon (HRT) estrogen dosis tinggi jangka panjang tanpa evaluasi dokter",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menopause ditegakkan secara retrospektif setelah berhentinya haid selama 12 bulan berturut-turut tanpa sebab patologis",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Menopause langsung didiagnosis setelah terlambat haid 1 bulan di usia 45 tahun",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Gejala hot flushes pasti merupakan tanda keganasan rahim sehingga wajib segera operasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Ibu menopause tidak lagi memerlukan skrining kesehatan reproduksi maupun pencegahan osteoporosis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Definisi baku Menopause = tidak haid 12 bulan berturut-turut (biasanya usia 45–55 thn); gejala vasomotor (hot flushes) dan urogenital disebabkan penurunan estrogen ovarium -> edukasi gaya hidup sehat, pencegahan osteoporosis, dan rujuk bila gejala berat/perdarahan pascamenopause.",
      "tip": "Menopause = berhenti haid 12 BULAN berturut-turut. Perdarahan pascamenopause adalah tanda bahaya -> WAJIB RUJUK!"
    },
    {
      "code": "BIDAN26-KHS-064",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 5 - Kontrasepsi Darurat (Kondar) & Batas Waktu Efektivitas",
      "regulationRef": "WHO & Kemenkes Pedoman Pelayanan Kontrasepsi",
      "difficulty": "HOTS",
      "stem": "Seorang perempuan usia reproduksi datang ke puskesmas dalam keadaan cemas karena kondom robek saat berhubungan seksual 24 jam yang lalu dan ia belum ingin hamil. Informasi akurat mengenai Kontrasepsi Darurat (Kondar) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Kontrasepsi darurat aman dan dianjurkan dipakai sebagai metode KB rutin setiap minggu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kontrasepsi darurat melanggar hukum kesehatan apabila diberikan pada kasus kegagalan kondom atau korban perkosaan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Efektif mencegah kehamilan bila diminum segera dalam batas 72–120 jam pascahubungan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Kontrasepsi darurat bekerja menggugurkan janin yang sudah tertanam di rahim usia 8 minggu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pil kontrasepsi darurat tetap efektif diminum 14 hari setelah hubungan seksual",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Kondar (ECP Levonorgestrel efektif terbaik <=72 jam hingga 120 jam; IUD tembaga paling efektif <=5 hari) mencegah/menunda ovulasi sebelum fertilisasi—BUKAN abortifasien dan bukan pengganti KB rutin jangka panjang.",
      "tip": "Kondar: efektif segera (<72–120 jam) / IUD <=5 hari; mencegah ovulasi (BUKAN obat aborsi!), bukan KB rutin."
    },
    {
      "code": "BIDAN26-KHS-065",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 6 - Langkah Konseling KB: Akronim SATU TUJU",
      "regulationRef": "BKKBN & Kemenkes Pedoman Konseling KB; FR Sangat Konsisten",
      "difficulty": "HOTS",
      "stem": "Dalam memberikan konseling Keluarga Berencana (KB) yang terstruktur, bidan menerapkan 6 langkah 'SATU TUJU'. Arti tepat dari langkah SA, T, U, TU, J, dan U secara berurutan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "SA (Saring), T (Tapis), U (Ukur), TU (Tindak), J (Jahit), U (Ulang)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "SA (Salam), T (Tegur klien), U (Ulangi larangan), TU (Tulis resep), J (Jamin tanpa efek samping), U (Usul rujukan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "SA (Saran langsung), T (Tentukan metode oleh bidan), U (Uji lab), TU (Tutup konseling), J (Jadwal operasi), U (Uang administrasi)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "SA (Sapa dan Salam), T, U (Uraikan pilihan metode), TU, J, dan U (Kunjungan Ulang)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "SA (Sapa), T (Timbang BB), U (Ukur TD), TU (Tunggu giliran), J (Jawab singkat), U (Ukur LILA)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Enam langkah konseling KB SATU TUJU (adaptasi GATHER): SA (Sapa & salam hangat), T (Tanyakan kondisi/kebutuhan), U (Uraikan pilihan objektif), TU (banTU memutuskan sendiri), J (Jelaskan rinci cara pakai & efek samping metode terpilih), U (kunjungan Ulang).",
      "tip": "Hafal SATU TUJU (GATHER): Sapa -> Tanya -> Uraikan -> banTU pilih -> Jelaskan rinci -> Kunjungan Ulang!"
    },
    {
      "code": "BIDAN26-KHS-066",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 6 - Program Perencanaan Persalinan dan Pencegahan Komplikasi (P4K)",
      "regulationRef": "Kemenkes RI Buku KIA; Permenkes 21/2021",
      "difficulty": "HOTS",
      "stem": "Salah satu media KIE dan kesiapsiagaan keluarga dalam Program Perencanaan Persalinan dan Pencegahan Komplikasi (P4K) adalah pemasangan Stiker P4K di rumah ibu hamil. Lima komponen kunci yang wajib disepakati dan dicatat bersama suami/keluarga pada Stiker P4K meliputi ...",
      "options": [
        {
          "id": "A",
          "text": "Jenis susu formula cadangan, merek botol dot, dan jadwal pijat bayi tradisional",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Riwayat penyakit tetangga, daftar penghasilan suami, dan nomor rekening bank",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Nama panggilan bayi, warna cat kamar bayi, daftar kado lahiran, dan jadwal syukuran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Hanya mencantumkan nama ibu hamil dan nomor antrean puskesmas saja",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Taksiran persalinan, penolong persalinan, tempat persalinan, pendamping persalinan, serta transportasi/ambulans desa",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Stiker P4K memetakan kesiapan keluarga jauh sebelum inpartu: HPL, penolong nakes, lokasi fasyankes, pendamping, transportasi, calon donor darah (sesuai golongan darah ibu!), dan rencana dana/JKN — mencegah '3 Terlambat'.",
      "tip": "Stiker P4K = HPL + Penolong + Tempat Fasyankes + Pendamping + Transportasi + Calon Donor Darah (+ Dana/JKN)."
    },
    {
      "code": "BIDAN26-KHS-067",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 6 - Konseling Kelas Ibu Hamil & Pemanfaatan Buku KIA",
      "regulationRef": "Kemenkes RI Pedoman Kelas Ibu Hamil; Permenkes 21/2021",
      "difficulty": "HOTS",
      "stem": "Tujuan utama penyelenggaraan Kelas Ibu Hamil di tingkat desa/puskesmas (minimal 4 kali pertemuan per angkatan dengan jumlah ideal maksimal ~10 peserta bersama suami/keluarga) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Meningkatkan pengetahuan, sikap, dan perilaku ibu hamil beserta suami/keluarga tentang kehamilan sehat",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Menyelenggarakan kuliah satu arah berdurasi 5 jam tanpa diskusi maupun senam hamil",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Mempromosikan produk suplemen dan perlengkapan bayi dari sponsor komersial",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mewajibkan ibu hamil risiko tinggi melakukan senam berintensitas berat secara seragam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menggantikan seluruh jadwal pemeriksaan antenatal fisik dan USG dengan dokter di puskesmas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Kelas Ibu Hamil adalah sarana belajar kelompok partisipatif (maks ~10 ibu hamil + pendamping/suami, min. 4 kali pertemuan) berbasis Buku KIA untuk meningkatkan literasi kesehatan maternal dan pencegahan komplikasi — melengkapi, bukan menggantikan ANC 6×!",
      "tip": "Kelas Ibu Hamil = belajar kelompok interaktif berbasis Buku KIA + libatkan suami (melengkapi ANC, bukan menggantikannya)."
    },
    {
      "code": "BIDAN26-KHS-068",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 6 - Konseling Tanda Bahaya Kehamilan & '3 Terlambat'",
      "regulationRef": "Kemenkes RI Penurunan AKI/AKB; Kebidanan Komunitas",
      "difficulty": "HOTS",
      "stem": "Dalam analisis determinan kematian ibu (Thaddeus & Maine) yang selalu menjadi fokus KIE bidan kepada keluarga dan masyarakat, model '3 Terlambat' (Three Delays) secara berurutan meliputi ...",
      "options": [
        {
          "id": "A",
          "text": "(1) Terlambat menikah; (2) Terlambat hamil pertama; dan (3) Terlambat menyapih ASI",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Terlambat mengenali bahaya, terlambat mencapai faskes, dan terlambat mendapat pertolongan adekuat secara terukur dan akuntabel",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "(1) Terlambat mendaftar BPJS; (2) Terlambat imunisasi dewasa; dan (3) Terlambat minum vitamin C",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "(1) Terlambat membeli perlengkapan bayi; (2) Terlambat membuat akta lahir; dan (3) Terlambat menimbang balita",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "(1) Terlambat tidur; (2) Terlambat sarapan; dan (3) Terlambat datang ke posyandu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Model 3 Terlambat (Three Delays): (1) Terlambat memutuskan (dicegah lewat KIE tanda bahaya & pemberdayaan keluarga/P4K), (2) Terlambat sampai faskes (dicegah lewat ambulans desa/transportasi P4K), dan (3) Terlambat mendapat penanganan adekuat di faskes (dicegah lewat PONED/PONEK & mutu nakes).",
      "tip": "Hafal 3 Terlambat (AKI): 1. Memutuskan -> 2. Mencapai Faskes -> 3. Mendapat Penanganan Adekuat di Faskes!"
    },
    {
      "code": "BIDAN26-KHS-069",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 6 - KIE Pencegahan Risiko '4 Terlalu' pada Kehamilan",
      "regulationRef": "BKKBN & Kemenkes RI Kesehatan Reproduksi",
      "difficulty": "HOTS",
      "stem": "Dalam konseling prakonsepsi dan KB bagi Pasangan Usia Subur (PUS), faktor risiko kehamilan '4 Terlalu' yang meningkatkan ancaman komplikasi obstetri dan kematian ibu-bayi adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Terlalu tinggi, Terlalu kurus, Terlalu sering periksa ANC, dan Terlalu lama menyusui",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Terlalu cepat menikah (<25 tahun), Terlalu tua (>45 tahun), Terlalu jauh jarak (>5 tahun), dan Terlalu sedikit anak",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Terlalu muda, Terlalu tua, Terlalu dekat jarak kelahiran (<2 tahun), dan Terlalu banyak anak (>=4 anak)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Terlalu muda (<15 tahun), Terlalu tua (>50 tahun), Terlalu dekat (<6 bulan), dan Terlalu banyak (>=8 anak)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Terlalu banyak minum air, Terlalu sering istirahat, Terlalu banyak makan buah, dan Terlalu rutin senam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "4 Terlalu (BKKBN/Kemenkes): Terlalu muda (<20 thn), Terlalu tua (>35 thn), Terlalu dekat jarak persalinan (<2 thn), dan Terlalu banyak anak (>=4 / grandemultipara).",
      "tip": "4 Terlalu = Muda (<20), Tua (>35), Dekat (<2 thn), Banyak (>=4 anak)."
    },
    {
      "code": "BIDAN26-KHS-070",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 6 - Prinsip Komunikasi Empatik dalam Konseling Duka (Lahir Mati / Abortus)",
      "regulationRef": "Kepmenkes No. 320/2020; Asuhan Kebidanan Psikososial",
      "difficulty": "HOTS",
      "stem": "Seorang ibu baru saja mengalami keguguran (abortus) pada kehamilan pertamanya yang sangat dinantikan dan tampak menangis terpukul. Respons komunikasi terapeutik bidan yang paling empatik dan tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Langsung menghibur dengan kalimat 'Jangan sedih, Ibu masih muda, nanti gampang hamil lagi kok'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menyalahkan ibu karena dianggap kurang hati-hati dan terlalu lelah bekerja selama hamil muda",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menyarankan ibu segera melupakan kejadian tersebut dan tidak membicarakannya lagi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Hadir mendampingi dengan tenang, memvalidasi rasa kehilangan dan dukanya secara tulus tanpa menghakimi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Meninggalkan ibu sendirian di ruang tindakan segera setelah prosedur selesai tanpa pendampingan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pada konseling kehilangan/duka perinatal (perinatal bereavement), hindari klise yang mengecilkan duka ('nanti hamil lagi kok') maupun menyalahkan ibu; kehadiran tulus, validasi emosi, dan dukungan pasangan/keluarga sangat krusial.",
      "tip": "Konseling duka kehilangan janin/bayi = hadir tenang + validasi rasa kehilangan + hindari klise 'nanti hamil lagi'."
    },
    {
      "code": "BIDAN26-KHS-071",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 7 - Pemberdayaan Masyarakat: Survei Mawas Diri (SMD) & MMD",
      "regulationRef": "Permenkes No. 8/2019 tentang Pemberdayaan Masyarakat Bidang Kesehatan; PermenPANRB 36/2019",
      "difficulty": "HOTS",
      "stem": "Dalam siklus pemberdayaan masyarakat desa untuk menurunkan angka anemia ibu hamil dan stunting, setelah kader bersama bidan dan warga mengenali serta mengumpulkan data masalah kesehatan di desanya melalui Survei Mawas Diri (SMD), tahap musyawarah berikutnya bersama kepala desa, tokoh masyarakat, dan warga untuk menetapkan prioritas masalah serta rencana aksi desa disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Evaluasi Kinerja Tahunan Kementerian",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Lokakarya Mini Lintas Rumah Sakit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Audit Maternal Perinatal Rumah Sakit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Rapat Pleno Akreditasi Nasional",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Musyawarah Masyarakat Desa (MMD)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Alur baku pemberdayaan masyarakat bidang kesehatan (Permenkes 8/2019): Pengenalan kondisi desa -> Survei Mawas Diri (SMD — warga mengenali masalahnya sendiri) -> Musyawarah Masyarakat Desa (MMD — menyepakati prioritas & rencana kegiatan) -> Pelaksanaan -> Pembinaan kelestarian.",
      "tip": "Alur pemberdayaan desa: Pengenalan -> SMD (Survei Mawas Diri) -> MMD (Musyawarah Masyarakat Desa) -> Aksi -> Evaluasi."
    },
    {
      "code": "BIDAN26-KHS-072",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 7 - Pemantauan Wilayah Setempat KIA (PWS KIA): Analisis 4 Status Desa",
      "regulationRef": "Kemenkes RI Pedoman PWS KIA; FR Sangat Konsisten Bidan",
      "difficulty": "HOTS",
      "stem": "Dalam grafik Pemantauan Wilayah Setempat Kesehatan Ibu dan Anak (PWS KIA), Desa Melati pada bulan ini memiliki cakupan K6 DI ATAS target kumulatif, tetapi tren cakupan bulan ini MENURUN dibandingkan bulan sebelumnya. Klasifikasi status desa PWS KIA Desa Melati tersebut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Status Kurang karena tren bulan ini menurun dibanding sebelumnya",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "B",
          "text": "Status JELEK (cakupan di bawah target DAN tren menurun/tetap)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Status SEMPURNA (tidak perlu pemantauan lagi)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Status BAIK (cakupan di atas target DAN tren naik/tetap)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Status CUKUP (cakupan di bawah target, tetapi tren naik terhadap bulan lalu)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Matriks 4 Status PWS KIA wajib hafal mati (FR langganan!): (1) BAIK = Cakupan >= Target & Tren Naik/Tetap; (2) KURANG = Cakupan >= Target tapi Tren TURUN; (3) CUKUP = Cakupan < Target tapi Tren NAIK; (4) JELEK = Cakupan < Target & Tren TURUN/Tetap.",
      "tip": "Matriks PWS KIA: >=Target+Naik=BAIK | >=Target+Turun=KURANG | <Target+Naik=CUKUP | <Target+Turun=JELEK!"
    },
    {
      "code": "BIDAN26-KHS-073",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 7 - Indikator Akses (K1) vs Indikator Kepatuhan/Kualitas (K4/K6) PWS KIA",
      "regulationRef": "Kemenkes RI Pedoman PWS KIA; Permenkes 21/2021",
      "difficulty": "HOTS",
      "stem": "Dalam analisis PWS KIA di puskesmas, apabila cakupan K1 (kunjungan pertama ibu hamil) di suatu desa mencapai 95%, namun cakupan K6 (kunjungan lengkap 6 kali) hanya 55%, kesenjangan tinggi (drop out K1–K6 sebesar 40%) tersebut mengindikasikan bahwa ...",
      "options": [
        {
          "id": "A",
          "text": "Pencatatan K1 pasti dipalsukan sehingga semua layanan ANC dihentikan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Akses awal tinggi tetapi keberlanjutan layanan ibu hamil masih lemah",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "C",
          "text": "Seluruh ibu hamil di desa tersebut telah melahirkan pada usia kehamilan trimester pertama",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Desa tersebut tidak lagi memerlukan pemantauan kohort ibu hamil",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Masyarakat desa sama sekali tidak mengenal adanya puskesmas atau bidan desa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "K1 murni/akses mengukur jangkauan awal pelayanan KIA; K4/K6 mengukur kesinambungan dan kualitas pelayanan. Kesenjangan K1 vs K4/K6 tinggi (high drop-out rate) menuntut penelusuran melalui kohort ibu, kunjungan rumah (PIS-PK/ILP), dan perbaikan mutu pelayanan.",
      "tip": "K1 tinggi + K6 rendah (drop out tinggi) = akses awal bagus, tapi keberlanjutan & mutu/pelacakan perlu dibenahi!"
    },
    {
      "code": "BIDAN26-KHS-074",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 7 - Audit Maternal Perinatal Surveilans dan Respon (AMP-SR)",
      "regulationRef": "Kemenkes RI Pedoman AMP-SR; PMK 12/2025",
      "difficulty": "HOTS",
      "stem": "Prinsip utama pelaksanaan Audit Maternal Perinatal Surveilans dan Respon (AMP-SR) atas setiap kasus kematian ibu atau perinatal di kabupaten/kota adalah 'No Name, No Shame, No Blame, No Pro Justitia'. Makna prinsip tersebut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menjadikan hasil rapat audit langsung sebagai berkas tuntutan pidana di pengadilan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menyalahkan keluarga korban sepenuhnya sebagai penyebab tunggal kematian",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Anonim, rahasia, tidak mempermalukan, tidak menyalahkan tenaga kesehatan maupun fasyankes",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "D",
          "text": "Mempublikasikan nama bidan dan dokter yang terlibat ke media lokal agar jera",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menghapus pencatatan kasus kematian ibu agar angka statistik daerah terlihat rendah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "AMP-SR menerapkan asas No Name, No Shame, No Blame, No Pro Justitia agar seluruh pelaksana pelayanan berani menyampaikan kronologi objektif secara jujur demi perbaikan sistem klinis dan rujukan yang menyelamatkan nyawa.",
      "tip": "AMP-SR = No Name, No Shame, No Blame, No Pro Justitia -> murni untuk pembelajaran & perbaikan sistem!"
    },
    {
      "code": "BIDAN26-KHS-075",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 7 - Pengelolaan Pelayanan Kebidanan: Fungsi Register Kohort Ibu, Bayi & KB",
      "regulationRef": "Kemenkes RI Pedoman PWS KIA & ILP Klaster 2",
      "difficulty": "HOTS",
      "stem": "Dalam pengelolaan pelayanan kebidanan di Puskesmas maupun PMB (terutama pada Klaster 2 Ibu & Anak ILP), manfaat operasional utama dari pengisian Register Kohort Ibu secara tertib dan mutakhir (atau digitalisasi e-Kohort KIA) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menggantikan fungsi rekam medis klinis pasien secara keseluruhan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Mencatat daftar belanja obat-obatan non-KIA di gudang farmasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hanya mencatat nama ibu yang melahirkan melalui operasi sesarea di rumah sakit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Memantau berkala riwayat ibu hamil sejak K1 hingga nifas selesai",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        },
        {
          "id": "E",
          "text": "Sekadar arsip pelengkap dinding ruang KIA yang baru diisi menjelang kunjungan akreditasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Kohort KIA (manual/e-Kohort KIA) adalah instrumen manajemen longitudinal berbasis individu untuk memastikan tidak ada satu pun ibu hamil/nifas/bayi risiko tinggi yang luput dari pemantauan (tracking & follow-up).",
      "tip": "Kohort KIA / e-Kohort = pelacakan longitudinal tiap individu (deteksi risiko dini + cegah drop out + sumber data PWS)."
    },
    {
      "code": "BIDAN26-KHS-076",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_PPPK_KHUSUS_BIDAN_2026_2027",
      "topic": "Pilar 7 - Pemberdayaan Perempuan & Inovasi Sosial Desa Siaga (Tabulin/Dasolin)",
      "regulationRef": "Permenkes No. 21/2021 Bab VI; Pedoman Desa Siaga Aktif",
      "difficulty": "HOTS",
      "stem": "Dalam menggerakkan peran serta masyarakat dan pemberdayaan perempuan untuk mengatasi hambatan biaya dan transportasi rujukan persalinan di desa, inisiatif berbasis gotong royong warga berupa Tabungan Ibu Bersalin (Tabulin), Dana Sosial Ibu Bersalin (Dasolin), Ambulans Desa, dan Kelompok Donor Darah Desa bertujuan langsung memutus rantai ...",
      "options": [
        {
          "id": "A",
          "text": "Kewenangan dokter spesialis obstetri dalam melakukan seksio sesarea",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kebutuhan pemeriksaan laboratorium di rumah sakit rujukan tersier",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kebutuhan penyediaan vaksin imunisasi rutin oleh Kementerian Kesehatan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Kewajiban kepesertaan JKN/BPJS Kesehatan bagi warga miskin di lingkungan kerja tersebut",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep klinis, prosedur standar, atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Terlambat memutuskan akibat biaya dan terlambat mencapai faskes rujukan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar profesi bidan (Kepmenkes 320/2020), Permenkes 21/2021, dan pedoman klinis terkini 2026/2027."
        }
      ],
      "explanation": "Tabulin, Dasolin, Ambulans Desa, dan Donor Darah berjalan sinergis dengan P4K dan JKN untuk memberdayakan perempuan serta keluarga sehingga hambatan biaya non-medis dan transportasi darurat tidak menunda rujukan maternal.",
      "tip": "Tabulin/Dasolin/Ambulans Desa/Donor Darah = pemberdayaan masyarakat pemutus Terlambat 1 & Terlambat 2!"
    }
  ];
