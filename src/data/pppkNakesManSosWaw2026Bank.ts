import type { Question } from '../types';

/**
 * Bank Soal Pelengkap Manajerial, Sosial Kultural, dan Wawancara PPPK Tenaga Kesehatan
 * Khusus Konteks Rumah Sakit & Puskesmas 2026/2027 (55 Soal · Skala 4 Opsi BKN 1–4):
 * - 25 Manajerial (PPPK27-NAKES-MAN-001..025) · Maks 100
 * - 20 Sosial Kultural (PPPK27-NAKES-SOS-001..020) · Maks 80
 * - 10 Wawancara (PPPK27-NAKES-WAW-001..010) · Maks 40
 * Total Skor Maksimal: 220 (Pemeringkatan) · Durasi 55 Menit (45m Blok 1 + 10m Blok 2 Wawancara).
 * Cakupan: PermenPANRB No. 38/2017, KepmenPANRB No. 349/2024, UU No. 17/2023, PP No. 28/2024, & Permenkes No. 11/2017.
 */
export const PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026: Question[] = [
  {
    "code": "PPPK27-NAKES-MAN-001",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Integritas - Penolakan Komisi/Sponsor Alat & Obat Medis",
    "regulationRef": "PermenPANRB No. 38/2017; UU No. 17/2023; PP No. 28/2024",
    "difficulty": "HOTS",
    "stem": "Seorang perwakilan distributor obat dan suplemen menawarkan komisi tunai bulanan serta perjalanan wisata luar negeri kepada Anda agar unit layanan di rumah sakit/puskesmas memprioritaskan penggunaan produk mereka di luar formularium resmi. Sikap berintegritas Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menolak tawaran komisi dan wisata tersebut secara tegas dan santun, memastikan rekomendasi klinis/logistik tetap mengacu pada formularium resmi berbasis bukti ilmiah, serta melaporkan upaya gratifikasi tersebut melalui saluran Unit Pengendalian Gratifikasi (UPG) instansi",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Menerima tawaran perjalanan wisata tersebut karena menganggapnya sekadar bagian dari seminar ilmiah dan tidak memengaruhi kualitas layanan",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Menolak tawaran komisi secara halus namun tidak melaporkannya ke UPG dan tetap menyimpan brosur produknya untuk dibaca sendiri",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Menolak komisi tunai untuk diri sendiri tetapi menyarankan distributor tersebut menyumbangkan dana tunai langsung ke kas rekreasi ruangan tanpa pencatatan resmi",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Integritas ASN kesehatan menolak segala bentuk gratifikasi dari industri farmasi/alkes (UU 20/2001, PP 28/2024, PermenPANRB 38/2017), menjaga objektivitas formularium berbasis bukti, dan melaporkannya lewat jalur resmi UPG.",
    "tip": "Integritas fasyankes = tolak komisi/sponsor + patuhi formularium ilmiah + lapor UPG."
  },
  {
    "code": "PPPK27-NAKES-MAN-002",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Integritas - Kejujuran Pelaporan Insiden Keselamatan Pasien (KNC/KTC)",
    "regulationRef": "PermenPANRB No. 38/2017; Permenkes No. 11/2017",
    "difficulty": "HOTS",
    "stem": "Saat shift malam yang sangat padat di ruang rawat inap, Anda tanpa sengaja hampir memberikan dosis obat yang keliru kepada pasien (sempat terdeteksi sesaat sebelum diberikan / KNC) karena penataan ampul LASA yang berdekatan. Tindakan berintegritas yang paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyembunyikan kejadian tersebut dan menyalahkan petugas farmasi shift sebelumnya apabila suatu saat diperiksa",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Memastikan pasien menerima obat yang tepat dengan aman, lalu segera membuat laporan Insiden Keselamatan Pasien (KNC) secara jujur maksimal 2x24 jam agar tim keselamatan pasien dapat memperbaiki sistem pelabelan dan penyimpanan obat LASA",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Memastikan pasien menerima obat yang benar dan merapikan sendiri susunan obat LASA tanpa membuat laporan KNC karena pasien tidak mengalami cedera",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Menceritakan kejadian tersebut secara lisan kepada satu rekan akrab saja agar tidak tercatat dalam laporan kinerja ruangan",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Kejujuran melaporkan KNC/KTC dalam sistem non-punitive (Permenkes 11/2017) merupakan cermin integritas tertinggi karena mencegah terjadinya KTD/Sentinel pada pasien berikutnya.",
    "tip": "Melaporkan KNC secara jujur = integritas + penyelamatan sistem bagi pasien berikutnya!"
  },
  {
    "code": "PPPK27-NAKES-MAN-003",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Integritas - Akurasi Dokumentasi Rekam Medis & Klaim JKN",
    "regulationRef": "PermenPANRB No. 38/2017; UU No. 17/2023; Perpres No. 59/2024",
    "difficulty": "HOTS",
    "stem": "Menjelang penutupan berkas klaim JKN bulanan di rumah sakit, seorang rekan meminta Anda menambahkan catatan tindakan keperawatan/penunjang yang sebenarnya tidak pernah dilakukan pada rekam medis pasien agar nilai klaim unit meningkat. Sikap Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menolak mengubah catatan yang sudah Anda tanda tangani namun membiarkan rekan tersebut meminta bantuan staf lain untuk mengubah berkasnya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Mengikuti permintaan rekan demi solidaritas ruangan selama pasien tidak mengetahuinya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Menolak tegas pemalsuan dokumentasi rekam medis tersebut karena melanggar hukum, etika profesi, dan tergolong kecurangan (fraud) JKN, lalu mengingatkan rekan agar seluruh pencatatan sesuai tindakan riil yang diberikan",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "D",
        "text": "Menambahkan catatan tindakan ringan saja yang tidak terlalu mencolok agar target pendapatan unit tercapai",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Manipulasi catatan rekam medis untuk menaikkan klaim merupakan fraud JKN dan pelanggaran integritas berat; rekam medis wajib 100% faktual sesuai tindakan riil.",
    "tip": "Rekam medis = dokumen hukum sah! Tolak mutlak manipulasi/fraud klaim JKN."
  },
  {
    "code": "PPPK27-NAKES-MAN-004",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Integritas - Menjaga Kerahasiaan Data Kesehatan Pasien di Era Digital",
    "regulationRef": "PermenPANRB No. 38/2017; UU No. 17/2023; UU No. 27/2022 (PDP)",
    "difficulty": "HOTS",
    "stem": "Seorang figur publik setempat dirawat di IGD tempat Anda bertugas akibat kecelakaan lalu lintas. Seorang kenalan jurnalis menghubungi Anda meminta foto kondisi pasien dan hasil pemeriksaannya dengan imbalan tertentu. Tindakan Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengirimkan foto kondisi pasien secara diam-diam demi menjaga hubungan baik dengan rekan media",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Mengirimkan foto layar hasil pemeriksaan tanpa menampilkan nama pasien dengan syarat sumber tidak disebutkan",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "C",
        "text": "Menolak memberikan foto pasien namun menceritakan secara lisan kondisi luka dan diagnosis sementara yang ia alami",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Menolak permintaan tersebut secara tegas dan sopan karena data kesehatan dan foto pasien dilindungi kerahasiaan rekam medis (UU 17/2023 & UU PDP), serta mengarahkan media ke pejabat kehumasan resmi rumah sakit",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      }
    ],
    "explanation": "Kerahasiaan rekam medis dan privasi pasien bersifat mutlak tanpa pandang status sosial pasien; segala informasi publik wajib melalui pintu resmi humas atas persetujuan pasien/keluarga.",
    "tip": "Lindungi privasi & foto pasien secara mutlak -> arahkan pertanyaan media ke humas resmi RS."
  },
  {
    "code": "PPPK27-NAKES-MAN-005",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Kerja Sama - Kolaborasi Interprofesional (Dokter, Perawat, Bidan, Farmasi, Radiologi)",
    "regulationRef": "PermenPANRB No. 38/2017; Permenkes No. 11/2017",
    "difficulty": "HOTS",
    "stem": "Di ruang rawat inap terjadi keterlambatan pemberian terapi pasien kompleks karena miskomunikasi jadwal antara tim ruangan, farmasi, dan unit penunjang radiologi/laboratorium. Inisiatif kerja sama Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menginisiasi koordinasi singkat lintas profesi secara konstruktif untuk menyelaraskan alur serah terima instruksi (CPPT/SBAR), menyepakati jadwal prioritas pasien kritis, dan memantau tindak lanjutnya bersama",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Hanya fokus memastikan tugas profesi sendiri tercatat selesai tanpa berkoordinasi dengan unit lain",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "C",
        "text": "Menyampaikan keluhan di depan pasien bahwa keterlambatan terjadi karena lambannya unit lain",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Mengirimkan catatan teguran tertulis kepada unit farmasi dan penunjang agar bekerja lebih cepat mengikuti jadwal ruangan Anda",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Kolaborasi interprofesional (IPC) di RS/Puskesmas menyatukan dokter, perawat, bidan, farmasi, dan penunjang melalui komunikasi terstruktur tanpa saling menyalahkan demi keselamatan pasien.",
    "tip": "Jangan saling menyalahkan antarunit di RS -> bangun sinkronisasi alur kolaborasi lintas profesi!"
  },
  {
    "code": "PPPK27-NAKES-MAN-006",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Kerja Sama - Mengatasi Kekosongan Mendadak Jadwal Shift Jaga",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Dua jam sebelum pergantian shift malam di IGD/PONED, seorang rekan jaga mendadak mengalami musibah kecelakaan di perjalanan sehingga tidak dapat bertugas. Sementara jadwal jaga pengganti belum ditetapkan. Sikap kerja sama Anda bersama tim ruangan adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Tetap pulang tepat waktu begitu jam shift Anda selesai karena menganggap kekurangan personel tanggung jawab penuh manajemen",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Segera berkoordinasi dengan kepala ruangan dan rekan shift lainnya untuk mengatur pembagian tugas darurat serta penyesuaian jadwal pengganti sementara agar pelayanan gawat darurat tetap aman dan tidak terputus",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Mengeluhkan ketidakdisiplinan rekan tersebut di ruang jaga sambil membiarkan beberapa pasien menunggu lebih lama",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Bersedia menunggu sebentar sambil terus mendesak kepala ruangan mencari pengganti dari unit lain tanpa menawarkan opsi pengaturan tim",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Pelayanan kesehatan 24 jam menuntut solidaritas dan koordinasi cepat antartim shift bersama kepala ruangan agar keselamatan dan kontinuitas asuhan pasien tetap terjaga.",
    "tip": "Dalam darurat shift RS/Puskesmas -> koordinasi cepat tim + jaga kontinuitas layanan pasien."
  },
  {
    "code": "PPPK27-NAKES-MAN-007",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Kerja Sama - Sinergi Lintas Klaster ILP di Puskesmas",
    "regulationRef": "PermenPANRB No. 38/2017; PMK No. 12/2025",
    "difficulty": "HOTS",
    "stem": "Pada penerapan 5 Klaster Integrasi Layanan Primer (ILP) di Puskesmas, tim Klaster 2 (Ibu & Anak) dan Klaster 4 (Penanggulangan Penyakit Menular) perlu bekerja sama melacak kontak erat ibu hamil dengan TB paru di wilayah binaan. Langkah kolaboratif paling efektif adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menunggu pasien datang kembali sendiri ke puskesmas tanpa upaya koordinasi lintas klaster",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Melakukan kunjungan rumah terpisah di hari berbeda sesuai jadwal masing-masing klaster tanpa berbagi hasil temuan",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Menyusun rencana kunjungan rumah terpadu bersama lintas klaster dan kader desa, membagi peran pengkajian klinis serta edukasi keluarga secara sinergis, lalu menyatukan laporan pemantauan dalam satu data kohort",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "D",
        "text": "Menyerahkan seluruh pelacakan ibu hamil tersebut kepada salah satu klaster saja agar tidak tumpang tindih",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Semangat ILP Puskesmas (PMK 12/2025) adalah mengintegrasikan peran lintas klaster dan kader melalui kunjungan rumah terpadu serta berbagi data pemantauan secara berkesinambungan.",
    "tip": "Sinergi lintas klaster ILP + kader + data terpadu = kerja sama Puskesmas berkinerja tinggi."
  },
  {
    "code": "PPPK27-NAKES-MAN-008",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Komunikasi - Efektivitas Serah Terima Shift (Handover SBAR)",
    "regulationRef": "PermenPANRB No. 38/2017; Permenkes No. 11/2017 (SKP 2)",
    "difficulty": "HOTS",
    "stem": "Saat pergantian shift pagi ke shift sore di ruang rawat inap, kondisi ruang sedang ramai sehingga beberapa rekan cenderung melakukan timbang terima secara singkat dan tidak terstruktur. Cara komunikasi profesional yang Anda terapkan adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyampaikan secara lisan hanya kondisi pasien yang sedang gelisah dan melewati pasien lain yang dianggap stabil",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Menyerahkan buku catatan rekam medis kepada shift berikutnya tanpa penjelasan lisan agar mereka membacanya sendiri",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Menyingkat serah terima menjadi satu kalimat umum 'semua pasien aman terkendali' agar segera bisa pulang",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Menerapkan serah terima terstruktur menggunakan kerangka SBAR (Situation, Background, Assessment, Recommendation) secara ringkas, jelas, dan akurat di samping pasien (bedside handover) disertai konfirmasi pemahaman tim shift berikutnya",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      }
    ],
    "explanation": "Komunikasi terstruktur SBAR saat handover mencegah terlewatnya informasi klinis kritis (alergi, hasil lab kritis, instruksi terbaru, risiko jatuh) antar-shift.",
    "tip": "Komunikasi klinis terbaik = terstruktur SBAR + verifikasi pemahaman dua arah saat handover."
  },
  {
    "code": "PPPK27-NAKES-MAN-009",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Komunikasi - Menyampaikan Informasi Medis Rumit kepada Keluarga Awam",
    "regulationRef": "PermenPANRB No. 38/2017; Kepmenkes Standar Profesi Nakes",
    "difficulty": "HOTS",
    "stem": "Keluarga pasien lansia dari pedesaan tampak kebingungan dan cemas setelah mendengar istilah medis teknis mengenai jadwal perawatan dan persiapan pemeriksaan penunjang (seperti puasa/minum obat rutin). Cara komunikasi efektif Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menjelaskan ulang dengan bahasa sehari-hari yang sederhana, hangat, dan bebas jargon medis berlebihan, melengkapinya dengan catatan tertulis singkat, lalu meminta keluarga mengulang kembali instruksi kunci (metode teach-back) untuk memastikan pemahaman",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Meminta keluarga mencari sendiri penjelasan istilah medis tersebut melalui internet agar lebih cepat",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Mengulangi penjelasan yang sama persis menggunakan istilah medis buku teks dengan suara lebih pelan",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Memberikan lembar panduan cetak berukuran huruf kecil dan meminta keluarga membacanya di rumah",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Metode teach-back (meminta pasien/keluarga menjelaskan ulang instruksi dengan bahasa mereka sendiri) dipadukan dengan bahasa sederhana bebas jargon terbukti menekan kesalahan kepatuhan terapi dan persiapan pemeriksaan.",
    "tip": "Komunikasi ke pasien/keluarga = bahasa sederhana bebas jargon + catatan singkat + cek paham (teach-back)!"
  },
  {
    "code": "PPPK27-NAKES-MAN-010",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Komunikasi - Meredam Ketegangan Antarprofesi Saat Situasi Kritis IGD",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Di tengah situasi resusitasi pasien trauma berat di IGD yang penuh tekanan, seorang rekan berbicara dengan nada tinggi dan agak kasar ketika meminta alat/tindakan segera. Respons komunikasi paling dewasa yang Anda lakukan adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Langsung membalas dengan nada sama tinggi di samping brankar pasien agar tidak merasa diremehkan",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Tetap tenang fokus pada keselamatan pasien, melakukan komunikasi loop tertutup (closed-loop communication: ulangi instruksi dengan jelas dan konfirmasi saat selesai), lalu mengajak berdiskusi singkat dengan kepala dingin seusai situasi darurat tertangani",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Berhenti membantu tindakan sementara waktu sampai rekan tersebut meminta maaf dengan sopan",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Tetap mengerjakan instruksi dengan ekspresi cemberut dan mendiamkan rekan tersebut sepanjang sisa shift",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Dalam situasi kritis gawat darurat, keselamatan nyawa pasien adalah prioritas mutlak melalui closed-loop communication yang tenang; klarifikasi interpersonal dilakukan secara profesional setelah pasien stabil.",
    "tip": "Saat kritis = fokus pasien + closed-loop communication tenang; debriefing/klarifikasi dilakukan SETELAH pasien stabil."
  },
  {
    "code": "PPPK27-NAKES-MAN-011",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Orientasi pada Hasil - Menurunkan Waktu Tunggu & Ketepatan Mutu Layanan",
    "regulationRef": "PermenPANRB No. 38/2017; SPM RS/Puskesmas",
    "difficulty": "HOTS",
    "stem": "Data evaluasi bulanan menunjukkan waktu tunggu layanan di unit poli/penunjang (farmasi/radiologi/lab) tempat Anda bertugas rata-rata melebihi standar mutu rumah sakit karena berkas permintaan sering tidak lengkap datanya. Tindakan berorientasi hasil terbaik adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mempercepat pengerjaan pemeriksaan dengan melewatkan sebagian langkah pengecekan identitas ganda agar waktu tunggu segera turun",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Menerima kondisi waktu tunggu yang lama sebagai hal wajar karena jumlah pasien BPJS memang selalu ramai",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "C",
        "text": "Menganalisis titik hambatan utama bersama tim, menerapkan daftar periksa pra-verifikasi cepat sejak meja penerimaan serta perbaikan alur kerja, lalu memantau capaian penurunan waktu tunggu secara terukur tiap pekan tanpa menurunkan ketelitian",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "D",
        "text": "Meminta pembatasan jumlah kuota pasien harian hingga separuhnya agar target waktu tunggu otomatis tercapai",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Orientasi pada hasil fasyankes menggabungkan perbaikan proses berbasis data (menghilangkan bottleneck) dengan penjagaan ketat standar keselamatan dan akurasi klinis.",
    "tip": "Capai target waktu tunggu lewat perbaikan alur & pra-verifikasi, HARAM potong prosedur keselamatan pasien!"
  },
  {
    "code": "PPPK27-NAKES-MAN-012",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Orientasi pada Hasil - Meningkatkan Cakupan Imunisasi/Skrining Wilayah Binaan",
    "regulationRef": "PermenPANRB No. 38/2017; PMK No. 12/2025",
    "difficulty": "HOTS",
    "stem": "Target cakupan imunisasi rutin lengkap dan skrining PTM di wilayah kerja Puskesmas Anda pada triwulan ketiga baru mencapai 62% dari target 90% karena banyak warga bekerja di pagi hari. Strategi berorientasi hasil paling konkret adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mencatat perkiraan angka cakupan lebih tinggi di laporan agar tampak mendekati target dinas",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Menyimpulkan bahwa kesadaran masyarakat memang rendah sehingga target tahun ini tidak mungkin tercapai",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Tetap menunggu warga datang sendiri ke puskesmas sesuai jam loket pagi sambil menyebarkan pengumuman di papan desa",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Memetakan kantong wilayah yang cakupannya masih rendah berdasarkan data kohort, mengusulkan penyesuaian jam layanan luar gedung/sweeping bersama kader di sore atau akhir pekan, dan mengevaluasi progres capaian setiap dua minggu",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      }
    ],
    "explanation": "Orientasi pada hasil pada layanan primer (UKM) menuntut pendekatan berbasis pemetaan data sasaran, inovasi jadwal proaktif menjemput bola, dan pemantauan progres berkala.",
    "tip": "Petakan data sasaran tertinggal -> inovasi layanan jemput bola fleksibel -> evaluasi progres rutin."
  },
  {
    "code": "PPPK27-NAKES-MAN-013",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Orientasi pada Hasil - Pengendalian Mutu & Minimalkan Pengulangan Tindakan",
    "regulationRef": "PermenPANRB No. 38/2017; Permenkes No. 24/2020",
    "difficulty": "HOTS",
    "stem": "Anda mendapati angka pengulangan tindakan (seperti penolakan sampel darah hemolisis, pengulangan foto rontgen, atau kesalahan penyiapan etiket obat) di unit Anda meningkat melebihi batas toleransi mutu 5%. Langkah berorientasi mutu paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Merekap penyebab dominan kegagalan secara objektif, menginisiasi penyegaran SOP dan pengecekan mandiri (double-check) sebelum tindakan, serta memantau penurunan angka pengulangan hingga kembali di bawah target <= 5%",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Mengingatkan rekan kerja secara lisan sepintas di sela istirahat agar lebih berhati-hati tanpa melihat data penyebabnya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Menghapus catatan sebagian tindakan yang diulang agar persentase laporan bulanan terlihat di bawah 5%",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "D",
        "text": "Membiarkannya karena menganggap pengulangan tindakan adalah hal biasa dalam pelayanan klinis",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Mutu pelayanan kesehatan diukur secara kuantitatif; analisis akar penyebab dan perbaikan disiplin SOP/double-check menekan angka kegagalan dan menghemat sumber daya serta mencegah bahaya pada pasien.",
    "tip": "Angka kegagalan/reject > target -> analisis akar penyebab objektif + perkuat SOP/double-check + evaluasi tren."
  },
  {
    "code": "PPPK27-NAKES-MAN-014",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Pelayanan Publik - Melayani Pasien Gawat Darurat Tanpa Menunda Administrasi",
    "regulationRef": "PermenPANRB No. 38/2017; UU No. 17/2023",
    "difficulty": "HOTS",
    "stem": "Seorang korban kecelakaan lalu lintas diantar warga ke IGD Puskesmas/RS dalam kondisi perdarahan aktif dan penurunan kesadaran tanpa membawa kartu identitas maupun kartu JKN/BPJS. Sikap pelayanan publik sesuai amanat UU Kesehatan adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memberikan perban seadanya di depan pintu lalu langsung menyuruh pengantar membawanya ke rumah sakit lain",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Segera memberikan pertolongan kegawatdaruratan penyelamatan nyawa terlebih dahulu tanpa menunda-nunda urusan administrasi atau uang muka, sementara kelengkapan identitas dan jaminan diurus secara paralel bersama keluarga/petugas pendaftaran",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Menolak menerima pasien tersebut karena khawatir rumah sakit tidak dapat menagihkan biaya perawatannya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Meminta pengantar mencari kartu identitas dan mengaktifkan kartu BPJS pasien terlebih dahulu di loket sebelum pasien diperiksa",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Pasal 174 UU No. 17/2023 mewajibkan setiap fasyankes memberikan pelayanan gawat darurat penyelamatan nyawa dan pencegahan kecacatan tanpa meminta uang muka dan tanpa mendahulukan urusan administrasi.",
    "tip": "Gawat darurat = SELAMATKAN NYAWA DULU! Haram menunda pertolongan demi administrasi atau uang muka."
  },
  {
    "code": "PPPK27-NAKES-MAN-015",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Pelayanan Publik - Menangani Keluarga Pasien yang Marah di Ruang Tunggu",
    "regulationRef": "PermenPANRB No. 38/2017; UU No. 25/2009",
    "difficulty": "HOTS",
    "stem": "Keluarga pasien rawat jalan berteriak marah di depan loket karena merasa menunggu antrean terlalu lama sementara ada pasien lain yang baru datang langsung masuk ruang pemeriksaan (padahal pasien tersebut kategori darurat/prioritas). Respons pelayanan prima Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menjelaskan dengan nada ketus di depan umum bahwa pasien yang didahulukan jauh lebih parah kondisinya sehingga ia harus bersabar",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Membiarkannya marah di ruang tunggu tanpa penjelasan lalu memanggil petugas keamanan segera",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "C",
        "text": "Tetap tenang dan ramah, mengajak keluarga pasien ke area yang lebih kondusif, mendengarkan keluhannya dengan empati, meminta maaf atas ketidaknyamanan menunggu, serta menjelaskan secara jelas sistem prioritas kegawatdaruratan (triage) dan kepastian perkiraan giliran periksanya",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "D",
        "text": "Langsung memasukkan pasien keluarga tersebut memotong antrean pasien lain agar keributan cepat reda",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Komplain layanan kesehatan sering muncul akibat ketidaktahuan warga tentang sistem triage/prioritas klinis; ketenangan, empati, edukasi transparan soal triage, dan kejelasan estimasi antrean meredakan konflik secara adil.",
    "tip": "Tenang -> empati -> edukasi sistem triage secara santun -> beri kejelasan estimasi antrean!"
  },
  {
    "code": "PPPK27-NAKES-MAN-016",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Pelayanan Publik - Kesetaraan Pelayanan Pasien JKN/PBI dan Pasien Umum",
    "regulationRef": "PermenPANRB No. 38/2017; UU No. 25/2009; Perpres No. 59/2024",
    "difficulty": "HOTS",
    "stem": "Di ruang rawat inap, Anda merawat pasien peserta JKN Penerima Bantuan Iuran (PBI/warga kurang mampu) berdampingan dengan pasien pembiayaan umum/asuransi swasta. Standar sikap pelayanan publik ASN yang wajib diterapkan adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memberikan standar tindakan medis yang sama namun bersikap jauh lebih ramah dan cepat kepada pasien pembiayaan umum",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Memprioritaskan panggilan bel pasien pembiayaan swasta terlebih dahulu dibandingkan pasien JKN PBI meski keluhannya ringan",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "C",
        "text": "Menyarankan pasien JKN PBI agar tidak banyak bertanya karena layanan mereka sudah ditanggung pemerintah",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Memberikan keramahan, kecepatan respons, kualitas asuhan klinis, serta edukasi yang sepenuhnya setara, bermartabat, dan sesuai indikasi medis kepada seluruh pasien tanpa membedakan jenis pembiayaan maupun status sosial ekonomi",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      }
    ],
    "explanation": "Asas non-diskriminasi dalam pelayanan kesehatan ASN (UU 17/2023 & UU 25/2009) mewajibkan kesetaraan mutu klinis dan kehormatan layanan bagi seluruh pasien tanpa membedakan kelas pembiayaan.",
    "tip": "Pasien JKN PBI dan pasien umum wajib menerima keramahan & standar mutu klinis 100% SETARA!"
  },
  {
    "code": "PPPK27-NAKES-MAN-017",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Pengembangan Diri - Pembaruan Kompetensi Klinis & Pemenuhan SKP (UU 17/2023)",
    "regulationRef": "PermenPANRB No. 38/2017; UU No. 17/2023; Permenkes No. 1/2025",
    "difficulty": "HOTS",
    "stem": "Di bawah UU Nomor 17 Tahun 2023 dan Permenkes Nomor 1 Tahun 2025, standar protokol klinis dan peralatan medis terus diperbarui (seperti pemanfaatan SatuSehat, MMS, serta panduan klinis mutakhir). Sikap pengembangan diri paling profesional bagi tenaga kesehatan adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Secara aktif menyusun rencana belajar mandiri sesuai kebutuhan klinis unit, mengikuti pelatihan/seminar terakreditasi (Plataran Sehat) yang relevan bukan sekadar berburu SKP, lalu menerapkan pembaruan berbasis bukti tersebut di pelayanan",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Merasa ilmu yang dipelajari saat kuliah sepuluh tahun lalu sudah cukup untuk seluruh kasus pasien saat ini",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Mengikuti webinar acak dari berbagai bidang tidak relevan semata-mata agar angka SKP perpanjangan SIP cepat terpenuhi",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Hanya menunggu jadwal pelatihan gratis yang ditugaskan resmi oleh rumah sakit/dinas kesehatan",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Pengembangan diri tenaga kesehatan yang autentik berfokus pada pembaruan kompetensi berbasis bukti (evidence-based practice) yang relevan dengan kasus di unit kerja dan berdampak pada keselamatan pasien.",
    "tip": "Belajar berkelanjutan = pilih pelatihan relevan (Plataran Sehat/EBP) untuk mutu pasien, bukan sekadar kejar angka SKP!"
  },
  {
    "code": "PPPK27-NAKES-MAN-018",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Pengembangan Orang Lain - Preseptorship / Membimbing Nakes Baru & Mahasiswa Praktik",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Anda ditunjuk menjadi pembimbing klinik (preseptor) bagi seorang tenaga kesehatan baru yang baru pertama kali ditempatkan di ruang IGD/radiologi/bersalin dan tampak masih canggung mengoperasikan alat. Pendekatan pembimbingan paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Hanya menyuruhnya mengerjakan pekerjaan fotokopi dan membersihkan meja selama sebulan tanpa diberi kesempatan belajar prosedur",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Memberikan orientasi SOP dan keselamatan alat secara terstruktur, mendemonstrasikan prosedur dengan jelas, mendampingi langsung saat praktik awal dengan pengawasan keselamatan pasien ketat, serta memberi umpan balik konstruktif secara privat",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Menegurnya dengan keras di hadapan pasien dan keluarga setiap kali ia melakukan gerakan yang kurang cekatan",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Langsung melepasnya menangani pasien kritis sendirian pada hari pertama agar cepat berani dan terbiasa",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Preseptorship klinik yang bermutu melindungi keselamatan pasien sekaligus mempercepat kemandirian staf baru lewat orientasi terstruktur, supervisi bertahap, dan umpan balik privat yang membangun.",
    "tip": "Preseptor klinik ideal = orientasi SOP + demonstrasi + supervisi ketat keselamatan pasien + feedback privat."
  },
  {
    "code": "PPPK27-NAKES-MAN-019",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Pengembangan Diri & Tim - Diseminasi Hasil Pelatihan Kegawatdaruratan",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Anda baru saja terpilih mewakili Puskesmas/RS mengikuti pelatihan kegawatdaruratan terkini (BTCLS/PPGDON/Proteksi Radiasi) selama 5 hari. Langkah pengembangan diri dan orang lain paling berdampak sekembalinya ke unit kerja adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyimpan sertifikat pelatihan untuk keperluan kenaikan jenjang karier pribadi tanpa membagikan pembaruan ilmunya ke rekan kerja",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Hanya membagikan salinan PDF materi pelatihan ke grup WhatsApp ruangan tanpa diskusi atau praktik bersama",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "C",
        "text": "Menginisiasi sesi berbagi ilmu (in-house training / simulasi singkat) bersama rekan ruangan, memperbarui daftar periksa kesiapan trolley emergency sesuai pedoman terbaru, dan menerapkannya secara konsisten",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "D",
        "text": "Merasa keahlian baru tersebut menjadi keunggulan pribadi sehingga enggan mengajari rekan shift lainnya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Kompetensi Pengembangan Diri dan Orang Lain (Level 2–3) memaksimalkan dampak investasi pelatihan melalui transfer pengetahuan (in-house training) dan perbaikan standar kesiapan tim ruangan.",
    "tip": "Pasca-pelatihan -> terapkan di unit + adakan simulasi/in-house training agar seluruh tim naik kelas!"
  },
  {
    "code": "PPPK27-NAKES-MAN-020",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Mengelola Perubahan - Implementasi Rekam Medis Elektronik (RME) & SatuSehat",
    "regulationRef": "PermenPANRB No. 38/2017; Permenkes No. 24/2022 tentang RME; PMK 12/2025",
    "difficulty": "HOTS",
    "stem": "Rumah sakit/puskesmas Anda beralih penuh dari rekam medis kertas ke Rekam Medis Elektronik (RME) yang terintegrasi dengan platform SatuSehat, namun pada bulan pertama beberapa staf senior merasa kewalahan dan ingin kembali memakai status kertas. Sikap mengelola perubahan Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengisi data RME secara tidak lengkap dan asal-asalan agar cepat selesai saat antrean pasien menumpuk",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Menggunakan RME hanya untuk pasien yang Anda tangani sendiri tanpa memedulikan keluhan rekan senior di ruangan",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Ikut mendukung usulan kembali memakai rekam medis kertas secara permanen agar pekerjaan terasa lebih cepat",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "D",
        "text": "Mempelajari alur RME dengan cepat, meyakinkan rekan secara empatik mengenai manfaat RME bagi kesinambungan data dan keselamatan pasien, membantu mendampingi staf senior saat pengisian, serta melaporkan bug/kendala sistem secara konstruktif ke tim IT",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      }
    ],
    "explanation": "Transformasi Teknologi Kesehatan (RME & SatuSehat — Permenkes 24/2022 & PMK 12/2025) membutuhkan agen perubahan yang adaptif, empatik mendampingi rekan transisi, dan menjaga kelengkapan data klinis.",
    "tip": "Transisi RME/SatuSehat = kuasai cepat + dampingi rekan senior dengan empati + lapor kendala konstruktif ke IT."
  },
  {
    "code": "PPPK27-NAKES-MAN-021",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Mengelola Perubahan - Adaptasi Transisi Layanan Primer (ILP) & Penataan Nakes 2027",
    "regulationRef": "PermenPANRB No. 38/2017; PermenPANRB No. 9/2026; PMK 12/2025",
    "difficulty": "HOTS",
    "stem": "Puskesmas Anda baru saja merombak tata ruang dan pembagian tugas pegawai dari sistem poli terpisah lama menjadi sistem 5 Klaster Integrasi Layanan Primer (ILP) sehingga peran harian Anda berubah cukup signifikan. Respon adaptif terbaik adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mempelajari alur kerja baru ILP secara terbuka, menyesuaikan pembagian tugas bersama tim klaster dengan sikap positif, serta mengidentifikasi inovasi kecil agar layanan siklus hidup bagi masyarakat makin lancar",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Meminta segera dipindahkan ke bagian tata usaha agar tidak perlu menyesuaikan diri dengan sistem layanan baru",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Menjalani sistem baru sekadar formalitas di depan pimpinan sambil tetap bekerja dengan pola lama saat tidak diawasi",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Mengeluhkan kebijakan perubahan di depan masyarakat dan rekan kerja karena dirasa menambah kerumitan",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Kemampuan mengelola perubahan mengarahkan energi dari keluhan menuju penguasaan alur baru (ILP) dan pencarian inovasi operasional demi kelancaran pelayanan warga.",
    "tip": "Sambut perubahan sistem kesehatan secara proaktif -> pelajari alur -> cari perbaikan praktis untuk pasien."
  },
  {
    "code": "PPPK27-NAKES-MAN-022",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Mengelola Perubahan - Penerapan Protokol Baru Pencegahan Infeksi (PPI)",
    "regulationRef": "PermenPANRB No. 38/2017; Permenkes No. 27/2017",
    "difficulty": "HOTS",
    "stem": "Tim PPI rumah sakit memperbarui prosedur pemrosesan alat dan bundle pencegahan infeksi terbaru yang menambah beberapa langkah verifikasi dibanding kebiasaan lama di ruangan Anda. Sikap Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengurangi sebagian langkah protokol baru karena merasa kebiasaan lama selama ini belum pernah menimbulkan masalah",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Mempelajari dasar ilmiah pembaruan protokol PPI tersebut, langsung menerapkannya secara disiplin sebagai contoh di ruangan, dan mengajak rekan kerja berdiskusi agar penerapan prosedur baru berjalan efektif tanpa menghambat layanan",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Menerapkan prosedur baru hanya ketika ada jadwal audit mendadak dari tim PPI atau komite akreditasi",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Menolak perubahan SOP tersebut secara terang-terangan karena dianggap memperlambat pergantian pasien",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Kepatuhan konsisten terhadap pembaruan SOP berbasis bukti (terutama PPI) melindungi pasien dan petugas dari infeksi nosokomial (HAIs) secara berkelanjutan.",
    "tip": "Terapkan SOP baru secara konsisten setiap hari (bukan hanya saat audit!) + jadi teladan di ruangan."
  },
  {
    "code": "PPPK27-NAKES-MAN-023",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Pengambilan Keputusan - Prioritas Klinis Saat Lonjakan Pasien (Overload IGD/Poli)",
    "regulationRef": "PermenPANRB No. 38/2017; Standar Triage & Keselamatan Pasien",
    "difficulty": "HOTS",
    "stem": "Saat Anda bertugas jaga di Puskesmas/IGD dengan tenaga terbatas, datang bersamaan tiga pasien: pasien A demam 2 hari sadar baik, pasien B luka lecet ringan di jari, dan pasien C lansia mengeluh nyeri dada kiri menjalar ke lengan disertai keringat dingin dan sesak napas. Keputusan prioritas penanganan pertama yang paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyuruh ketiga pasien menunggu sampai jam pergantian shift berikutnya agar jumlah petugas lebih banyak",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Melayani pasien A terlebih dahulu karena datang dua menit lebih awal di buku pendaftaran",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Segera memprioritaskan penanganan pasien C (ancaman jiwa / suspek sindrom koroner akut) dengan pengkajian cepat, oksigen/EKG/eskalasi dokter segera, sembari mengomunikasikan estimasi waktu secara tenang kepada pasien A dan B serta meminta bantuan perawat/tim cadangan",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "D",
        "text": "Melayani pasien B terlebih dahulu karena luka lecetnya paling cepat selesai diobati dalam 3 menit",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Pengambilan keputusan klinis di layanan kesehatan wajib berbasis tingkat kegawatdaruratan/ancaman nyawa (triage), disertai komunikasi tenang kepada pasien non-darurat dan aktivasi bantuan tim.",
    "tip": "Prioritas fasyankes = tingkat kegawatdaruratan klinis (nyeri dada/airway/syok) di atas urutan pendaftaran!"
  },
  {
    "code": "PPPK27-NAKES-MAN-024",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Pengambilan Keputusan - Menghadapi Kerusakan Alat Medis Vital Sebelum Tindakan",
    "regulationRef": "PermenPANRB No. 38/2017; Permenkes No. 11/2017",
    "difficulty": "HOTS",
    "stem": "Sebelum memulai tindakan pemeriksaan/terapi pasien, Anda mendapati indikator kalibrasi atau fungsi alat medis vital (seperti defib/inkubator/pesawat sinar-X/infusion pump) menunjukkan peringatan error dan tidak stabil. Keputusan paling tepat dan bertanggung jawab adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mematikan alat lalu membiarkannya di ruangan tanpa memberi tanda peringatan sehingga rekan shift berikutnya berisiko memakainya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Mencoba membongkar sendiri komponen elektronik internal alat meski bukan kewenangan elektromedis",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "C",
        "text": "Tetap memaksakan memakai alat tersebut dengan hati-hati agar jadwal pemeriksaan pasien hari ini tidak tertunda",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Segera menunda penggunaan alat yang bermasalah tersebut, menempelkan label 'Alat Rusak / Jangan Digunakan', menyiapkan unit cadangan yang laik fungsi atau prosedur alternatif aman, melaporkan segera ke instalasi pemeliharaan/elektromedis, dan menginformasikan kondisi secara transparan ke tim klinis/pasien",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      }
    ],
    "explanation": "Mengoperasikan alat medis tak laik pakai mengancam keselamatan nyawa pasien dan petugas; keputusan tepat adalah hentikan pemakaian, pasang label peringatan jelas, pakai alat cadangan/rujuk aman, dan eskalasi ke elektromedis.",
    "tip": "Alat medis error -> STOP pakai + pasang label rusak + pakai cadangan/alternatif aman + lapor elektromedis!"
  },
  {
    "code": "PPPK27-NAKES-MAN-025",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Pengambilan Keputusan - Kelangkaan Stok Obat/BHP Esensial Saat Lonjakan Kasus",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Pada musim wabah DBD/diare akut, terjadi lonjakan pasien rawat inap sehingga stok cairan infus dan BHP esensial di ruang perawatan menipis drastis dan diperkirakan hanya cukup untuk 12 jam ke depan. Keputusan manajerial cepat yang Anda ambil adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Segera menghitung sisa stok riil dan proyeksi kebutuhan mendesak, melaporkan tertulis/lisan kepada kepala ruangan serta instalasi farmasi/logistik untuk pengadaan atau realokasi stok antarruangan segera, dan memantau penggunaan secara efisien sesuai indikasi klinis",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Mengurangi volume terapi cairan pasien secara sepihak di bawah instruksi dokter agar stok bertahan lebih lama",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Menunggu hingga seluruh cairan infus di lemari benar-benar habis baru mengajukan permintaan bon rutin esok pagi",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Meminta keluarga pasien membeli sendiri cairan infus di apotek luar secara tidak resmi tanpa koordinasi farmasi RS",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Pengambilan keputusan manajemen logistik klinis berbasis data stok riil, eskalasi dini sebelum stock-out, dan koordinasi realokasi resmi antarunit demi keselamatan pasien.",
    "tip": "Stok kritis -> hitung stok riil + eskalasi dini ke pimpinan & farmasi untuk realokasi/pengadaan segera (cegah stock-out!)."
  },
  {
    "code": "PPPK27-NAKES-SOS-001",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.1 - Menghormati Bahasa Ibu & Dialek Pasien Daerah",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Seorang pasien lansia dari suku lokal datang berobat ke Puskesmas dan hanya fasih berbahasa daerah setempat yang belum Anda kuasai sepenuhnya sehingga tampak cemas dan takut salah bicara. Sikap kepekaan sosial budaya Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyambutnya dengan senyum hangat dan sikap penuh hormat, segera meminta bantuan rekan petugas/kader yang fasih bahasa daerah setempat (atau pendamping keluarga) sebagai penerjemah agar komunikasi anamnesis dan edukasi akurat serta pasien merasa dihargai",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Meminta pasien pulang terlebih dahulu dan baru kembali jika membawa anggota keluarga yang fasih Bahasa Indonesia",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "C",
        "text": "Tetap berbicara menggunakan Bahasa Indonesia formal cepat sambil menunjuk-nunjuk bagian tubuh pasien",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Menunjukkan ekspresi kesal di depan pasien karena proses wawancara memakan waktu lebih lama",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Kepekaan sosial budaya pada pelayanan kesehatan memastikan hambatan bahasa tidak menurunkan mutu diagnosis/keselamatan pasien; pelibatan penerjemah rekan/kader menjaga akurasi klinis sekaligus martabat lansia.",
    "tip": "Kendala bahasa pasien -> hangat + libatkan rekan/kader penerjemah (jaga akurasi klinis & rasa aman pasien)."
  },
  {
    "code": "PPPK27-NAKES-SOS-002",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.1 - Akomodasi Privasi & Preferensi Gender Pemeriksaan Klinis",
    "regulationRef": "PermenPANRB No. 38/2017; UU No. 17/2023",
    "difficulty": "HOTS",
    "stem": "Seorang pasien perempuan yang memegang teguh nilai budaya dan kesopanan tertentu merasa sangat cemas dan meminta diperiksa oleh tenaga kesehatan perempuan atau didampingi pendamping perempuan saat pemeriksaan area sensitif (misal EKG/USG/pemeriksaan fisik). Sikap profesional Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membicarakan permintaannya sebagai bahan candaan bersama rekan sejawat di meja perawat",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Menghormati penuh nilai privasi dan keyakinannya, berupaya memenuhi permintaannya dengan berkoordinasi menugaskan nakes perempuan atau menyediakan pendamping perempuan (chaperone) serta menutup tirai privasi secara optimal selama kondisi non-darurat",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Mengatakan bahwa di rumah sakit semua petugas sama saja sehingga ia tidak boleh memilih dan harus langsung membuka pakaian",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Menolak melayaninya sama sekali dengan alasan permintaannya terlalu merepotkan jadwal petugas",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Menjaga privasi tubuh dan mengakomodasi sensitivitas budaya/agama pasien (penyediaan nakes sejender atau chaperone pada kondisi non-darurat) meningkatkan kepercayaan dan keselamatan emosional pasien.",
    "tip": "Hormati privasi & sensitivitas budaya/gender pasien -> koordinasikan nakes perempuan / chaperone + tutup tirai!"
  },
  {
    "code": "PPPK27-NAKES-SOS-003",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.1 - Memahami Kebiasaan Pantang Makan Budaya pada Ibu Hamil/Nifas",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Saat melakukan kunjungan rumah/konseling gizi di Puskesmas, Anda mendapati keluarga ibu nifas masih memegang tradisi pantang makan ikan dan telur ('tarak') karena khawatir luka jahitan gatal atau amis, padahal kadar Hb ibu rendah. Pendekatan sosial budaya terbaik adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memaksa ibu makan telur di hadapan Anda saat itu juga sambil memarahi ibu mertuanya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Membiarkan saja kebiasaan pantang makan tersebut tanpa edukasi gizi agar tidak menyinggung perasaan keluarga",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "C",
        "text": "Mendengarkan pandangan keluarga dengan penuh hormat tanpa mencela tradisi mereka, lalu mengedukasi secara lembut dengan bahasa mudah dipahami bahwa protein hewani justru mempercepat penyembuhan luka dan memperbanyak ASI, serta mencari alternatif sumber protein yang dapat diterima keluarga",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "D",
        "text": "Menyalahkan dan menertawakan kepercayaan nenek moyang keluarga tersebut sebagai tahayul kuno yang membahayakan",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Pendekatan kultural yang berhasil menghormati nilai keluarga (cultural humility), menghindari sikap merendahkan tradisi, dan menegoisasikan perubahan perilaku sehat (cultural repatterning) secara persuasif.",
    "tip": "Hadapi mitos kesehatan/pantang makan = hormati budaya dulu + edukasi lembut berbasis manfaat + tawarkan alternatif diterima keluarga."
  },
  {
    "code": "PPPK27-NAKES-SOS-004",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.1 - Menghormati Kebutuhan Spiritual Pasien Rawat Inap Lintas Agama",
    "regulationRef": "PermenPANRB No. 38/2017; Standar Akreditasi RS (Hak Pasien & Keluarga)",
    "difficulty": "HOTS",
    "stem": "Seorang pasien rawat inap stadium lanjut yang berbeda agama dengan Anda meminta difasilitasi kehadiran pemuka agama/rohaniwan sesuai keyakinannya untuk mendoakan dan mendampinginya secara spiritual di kamar rawat. Sikap Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mempersilakan keluarga mencari sendiri pemuka agamanya tanpa membantu menginformasikan layanan bimbingan rohani RS",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Menolak memfasilitasi dengan alasan urusan ibadah tidak berkaitan dengan pelayanan medis rumah sakit",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Menyarankan pasien cukup berdoa dalam hati saja karena berbeda agama dengan mayoritas staf ruangan",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "D",
        "text": "Menyambut permintaannya dengan tulus dan segera membantu memfasilitasi layanan bimbingan rohani sesuai agama pasien melalui mekanisme resmi rumah sakit dengan tetap menjaga kenyamanan pasien lain di sekitarnya",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      }
    ],
    "explanation": "Asuhan holistik (bio-psiko-sosio-spiritual) dan standar akreditasi RS mengharuskan penghormatan serta fasilitasi hak spiritual seluruh pasien lintas agama secara setara.",
    "tip": "Asuhan holistik RS/Puskesmas wajib menghormati & memfasilitasi kebutuhan spiritual pasien semua agama!"
  },
  {
    "code": "PPPK27-NAKES-SOS-005",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.1 - Kepekaan terhadap Pasien Penyandang Disabilitas di Fasyankes",
    "regulationRef": "PermenPANRB No. 38/2017; UU No. 17/2023",
    "difficulty": "HOTS",
    "stem": "Seorang pasien penyandang disabilitas tunanetra datang sendirian ke Puskesmas untuk kontrol rutin tekanan darah dan pengambilan obat. Sikap peka dan bermartabat yang Anda lakukan adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyapa hangat dengan memperkenalkan nama dan peran Anda, menanyakan cara bantuan yang nyaman baginya (menawarkan lengan untuk memandu, bukan menarik paksa), memandu jalur pelayanan dengan jelas, dan memastikan instruksi minum obat dipahami secara akurat (bila perlu tanda taktil pada kemasan)",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Memintanya menunggu di pintu masuk sampai ada keluarga yang datang menjemput",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "C",
        "text": "Langsung menarik lengannya dengan cepat menuju ruang periksa tanpa menyapa atau meminta izin terlebih dahulu",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Berbicara sangat keras seolah-olah pasien tunanetra juga mengalami gangguan pendengaran",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Etika berinteraksi dengan penyandang disabilitas tunanetra: sapa dan perkenalkan diri terlebih dahulu, tawarkan bantuan dengan hormat (biarkan ia memegang lengan/bahu Anda bila bersedia), jelaskan orientasi ruang, dan pastikan instruksi obat aman dipahami.",
    "tip": "Layanan disabilitas tunanetra = sapa & kenalkan diri -> tawarkan bantuan santun -> jangan tarik paksa -> pastikan instruksi obat jelas!"
  },
  {
    "code": "PPPK27-NAKES-SOS-006",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.1 - Empati terhadap Keterbatasan Ekonomi Pasien & Kepatuhan Rujukan",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Seorang pasien dengan indikasi rujukan ke rumah sakit kabupaten menolak dirujuk bukan karena tidak mau sembuh, melainkan karena mengaku tidak memiliki ongkos transportasi dan biaya makan selama menunggu di kota. Respon sosial kultural terbaik Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memintanya langsung menandatangani surat penolakan rujukan (APS) tanpa menggali maupun mencarikan solusi hambatannya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Mendengarkan kesulitannya dengan empati tanpa menghakimi, mengedukasi pentingnya rujukan bagi keselamatannya, serta membantu menghubungkan keluarga dengan mekanisme dukungan sosial resmi (seperti ambulans desa/puskesmas, dinas sosial, pekerja sosial RS, atau program bantuan pemerintah daerah/desa)",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Menegurnya bahwa kesehatan jauh lebih mahal daripada ongkos perjalanan sehingga ia harus berusaha meminjam uang sendiri",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "D",
        "text": "Mengabaikan indikasi rujukan medis dan tetap merawatnya seadanya di puskesmas meski di luar fasilitas",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Kepekaan sosial kesehatan memahami determinan sosial (kemiskinan, akses transportasi) dan menghubungkan pasien dengan jaring pengaman sosial/transportasi resmi (P4K, ambulans desa, Dinsos) demi mencegah keterlambatan rujukan.",
    "tip": "Hambatan ekonomi rujukan -> empati + hubungkan dengan jaring pengaman resmi (ambulans desa/Dinsos/pekerja sosial)."
  },
  {
    "code": "PPPK27-NAKES-SOS-007",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.2 - Mencegah Stigma terhadap Pasien HIV/AIDS atau Kusta",
    "regulationRef": "PermenPANRB No. 38/2017; UU No. 17/2023",
    "difficulty": "HOTS",
    "stem": "Beberapa rekan petugas ruangan tampak enggan mendekati dan berbisik-bisik menjauhi kamar seorang pasien terdiagnosis HIV/AIDS atau kusta karena takut tertular melalui sentuhan biasa. Sikap aktif Anda sebagai perekat bangsa dan nakes profesional adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Ikut menjauhi kamar pasien dan meminta jadwal jaga dipindahkan ke bangsal lain",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Tetap merawat pasien dengan baik sendiri tanpa pernah meluruskan kesalahpahaman rekan-rekan di ruangan",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Memberikan teladan merawat pasien secara hangat, bermartabat, dan profesional sesuai kewaspadaan standar PPI, serta mengajak rekan ruangan berdiskusi santun berbasis fakta ilmiah mengenai cara penularan yang benar agar stigma hilang",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "D",
        "text": "Mengenakan tiga lapis baju hazmat penuh saat sekadar mengantar makanan pasien HIV agar rekan lain merasa tenang",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "HIV dan kusta tidak menular lewat jabatan tangan, percakapan, atau sentuhan perawatan biasa; kewaspadaan standar PPI sudah memadai untuk melindungi nakes tanpa menimbulkan stigma dan diskriminasi terhadap pasien.",
    "tip": "Lawan stigma HIV/Kusta = teladan pelayanan hangat sesuai kewaspadaan standar PPI + edukasi fakta penularan ke rekan!"
  },
  {
    "code": "PPPK27-NAKES-SOS-008",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.2 - Mengatur Jadwal Shift Hari Raya Lintas Agama Secara Adil",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Menjelang hari raya keagamaan besar (seperti Idulfitri, Natal, Nyepi, atau Waisak), muncul ketegangan kecil di ruang jaga terkait pembagian jadwal dinas hari libur. Usulan bijak Anda untuk menumbuhkan semangat saling menghargai di tim adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Meminta seluruh pegawai baru/PPPK saja yang selalu bertugas pada setiap hari raya besar sepanjang tahun",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Menyerahkan seluruh jadwal secara acak undian tanpa mempertimbangkan siapa yang sedang merayakan hari raya keagamaannya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Menolak masuk jaga pada semua hari libur nasional dengan alasan hak libur pribadi",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Mengusulkan skema rotasi jadwal jaga hari raya yang adil dan saling bertukar secara sukarela antarpegawai lintas agama (rekan yang tidak merayakan hari raya tersebut bersedia memprioritaskan cuti bagi rekan yang merayakan, dan bergantian pada hari raya lainnya)",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      }
    ],
    "explanation": "Toleransi aktif dan keadilan jadwal jaga lintas agama memperkuat kohesi, rasa saling peduli, dan moral kerja seluruh tim rumah sakit/puskesmas.",
    "tip": "Jadwal jaga hari raya = saling menghargai lintas agama (bertukar giliran adil antar-pemeluk agama)."
  },
  {
    "code": "PPPK27-NAKES-SOS-009",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.2 - Menangani Ketegangan Keluarga Pasien Akibat Perbedaan Gaya Komunikasi Budaya",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Seorang keluarga pasien dari latar belakang budaya yang bertutur kata lantang dan tegas menanyakan perkembangan pengobatan ayahnya, sehingga seorang rekan perawat muda tersinggung karena mengira keluarga tersebut sedang membentak dan memarahi staf. Tindakan menenangkan Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Merespons keluarga pasien dengan tenang, sopan, dan informatif sehingga keluarga merasa diperhatikan, lalu setelahnya menjelaskan secara halus kepada rekan muda mengenai perbedaan intonasi komunikasi lintas budaya agar tidak terjadi salah paham berulang",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Menyuruh keluarga pasien keluar dari ruang rawat inap dan melarang jam besuknya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Ikut menegur keluarga pasien agar mengecilkan volumenya di hadapan pasien lain",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Membiarkan rekan muda tersebut berdebat dengan keluarga pasien agar ia belajar menghadapi komplain",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Kecerdasan kultural (cultural intelligence) membedakan volume/gaya tutur budaya dengan agresivitas personal, meredam gesekan dengan ketenangan, dan mengedukasi rekan sejawat secara bijak.",
    "tip": "Bedakan intonasi lantang budaya dengan amarah -> layani tenang & informatif + edukasi kepekaan budaya ke rekan!"
  },
  {
    "code": "PPPK27-NAKES-SOS-010",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.2 - Menyikapi Penolakan Imunisasi Akibat Isu Kehalalan / Hoaks",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Saat pelaksanaan Posyandu/BIAS di sebuah kelurahan, beberapa orang tua menolak imunisasi anaknya karena ragu terhadap kehalalan dan keamanan vaksin akibat kabar simpang siur di media sosial. Langkah tenang dan persuasif Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Langsung menegur orang tua di depan antrean bahwa penolakan mereka membahayakan nyawa anak-anak lain",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Mendengarkan kekhawatiran orang tua secara empatik tanpa menyudutkan, menyampaikan penjelasan ilmiah yang jernih beserta fatwa/informasi resmi kehalalan serta manfaat vaksin, dan menggandeng tokoh agama/tokoh masyarakat setempat untuk berdialog bersama warga",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Membiarkan warga pulang begitu saja tanpa memberi penjelasan apa pun lalu mencoret nama mereka dari daftar",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "D",
        "text": "Memaksa menyuntik anak tanpa persetujuan orang tua demi mengejar target capaian puskesmas",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Keraguan vaksin (vaccine hesitancy) tidak diselesaikan dengan paksaan atau penghakiman, melainkan lewat empati, informasi kredibel (termasuk status halal resmi), dan pelibatan tokoh agama/masyarakat terpercaya.",
    "tip": "Atasi keraguan imunisasi = empati + informasi ilmiah & halal resmi + kolaborasi tokoh agama/masyarakat (NO paksaan!)."
  },
  {
    "code": "PPPK27-NAKES-SOS-011",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.2 - Meredam Candaan Stereotip Suku/Asal Daerah Antarstaf RS",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Di ruang istirahat staf rumah sakit, beberapa pegawai melontarkan candaan yang menstereotipkan sifat pasien dari daerah tertentu sebagai 'susah diatur' di hadapan staf lain yang berasal dari daerah tersebut. Sikap Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Diam saja dan segera meninggalkan ruang istirahat tanpa mengatakan apa pun",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Memarahi rekan-rekan tersebut dengan nada keras di depan seluruh ruangan hingga memicu pertengkaran",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Mengingatkan secara tenang, santun, dan tidak menggurui bahwa setiap pasien memiliki keunikan individu sehingga tidak tepat menyamaratakan sifat berdasarkan suku/daerah asal, serta mengajak menjaga ruang kerja tetap saling menghormati",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "D",
        "text": "Ikut tertawa ringan agar tidak merusak suasana santai bersama rekan senior",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Perekat Bangsa Level 2 berani mengoreksi stereotip di lingkungan kerja secara elegan dan sejuk untuk menjaga rasa aman psikologis rekan kerja lintas suku.",
    "tip": "Luruskan stereotip dengan tenang & elegan (tidak diam mendukung, tidak pula marah meledak-ledak)."
  },
  {
    "code": "PPPK27-NAKES-SOS-012",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.2 - Menangani Kebiasaan Pengobatan Tradisional yang Berisiko pada Pasien",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Seorang pasien luka diabetes (ulkus diabetikum) datang ke puskesmas dengan kondisi luka yang sebelumnya dibaluri ramuan daun mentah dan serbuk kopi oleh keluarganya sehingga mulai terinfeksi. Cara komunikasi paling menghargai budaya sekaligus menjaga keselamatan klinis adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memarahi keluarga di depan pasien karena menggunakan ramuan tradisional yang dianggap kotor dan tidak masuk akal",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Membiarkan keluarga tetap membubuhkan serbuk kopi di atas perban steril puskesmas agar keluarga senang",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Menolak merawat luka pasien tersebut sebelum keluarganya berjanji berhenti memakai pengobatan tradisional selamanya",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "D",
        "text": "Menghargai niat baik keluarga yang ingin segera menyembuhkan luka, menjelaskan secara lembut dengan menunjukkan kondisi luka bahwa bahan non-steril dapat memicu infeksi berat dan risiko amputasi, lalu mengajarkan perawatan luka steril yang benar bersama keluarga",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      }
    ],
    "explanation": "Dalam konsep Transcultural Nursing (Madeleine Leininger): pertahankan praktik budaya yang bermanfaat (preservation), negosiasikan yang netral (accommodation), dan ubah secara persuasif-hormat praktik yang membahayakan keselamatan klinis (repatterning).",
    "tip": "Teori Leininger (Transcultural Nursing): hargai niat keluarga + edukasi risiko infeksi secara lembut + ubah pola berisiko (repatterning)."
  },
  {
    "code": "PPPK27-NAKES-SOS-013",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.2 - Solidaritas Tim Medis Lintas Latar Belakang Saat Wabah/Bencana",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Ketika terjadi lonjakan kasus DBD dan banjir di wilayah kerja puskesmas, seorang rekan nakes yang berbeda keyakinan dan latar belakang dengan Anda turut terdampak rumahnya terendam banjir namun tetap berusaha bertugas. Sikap solidaritas Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menunjukkan empati tulus, berkoordinasi bersama tim puskesmas untuk meringankan beban jadwalnya sementara dan menggalang bantuan kemanusiaan bersama tanpa memandang perbedaan latar belakang",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Mengucapkan turut prihatin secara singkat lewat pesan teks lalu fokus pada urusan pribadi",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Menuntut rekan tersebut tetap mengambil seluruh jadwal piket tambahan seperti biasa tanpa toleransi",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Menyerahkan urusan bantuan sepenuhnya kepada organisasi kemasyarakatan yang seagama dengannya saja",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Solidaritas kemanusiaan yang nyata di antara tenaga kesehatan lintas iman dan suku memperkokoh daya tahan tim saat krisis kesehatan masyarakat.",
    "tip": "Tindakan solidaritas nyata lintas agama/suku saat musibah = skor tertinggi Perekat Bangsa."
  },
  {
    "code": "PPPK27-NAKES-SOS-014",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.3 - Mediator Netral Konflik Jadwal Jam Besuk & Tradisi Kunjungan Ramai",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Di ruang rawat inap kelas bersama, terjadi ketegangan antara keluarga pasien A (yang memiliki tradisi menjenguk beramai-ramai sekampung sebagai wujud kekerabatan) dengan keluarga pasien B di tempat tidur sebelah yang merasa terganggu waktu istirahatnya hingga hampir bertengkar. Peran Anda sebagai mediator netral adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membiarkan kedua keluarga pasien menyelesaikan sendiri perdebatan mereka karena Anda sibuk mencatat status",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Menghampiri kedua pihak dengan tenang dan tidak memihak, menghargai wujud kepedulian tradisi kekeluargaan pasien A sekaligus mengakui hak istirahat pasien B, lalu memfasilitasi kesepakatan kunjungan bergilir 1–2 orang di kamar sementara kerabat lain menunggu nyaman di ruang tunggu/selasar sesuai aturan RS",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Langsung mengusir seluruh kerabat pasien A keluar halaman rumah sakit dengan nada tegas di depan pasien B",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Memihak keluarga pasien A yang jumlahnya jauh lebih banyak agar tidak terjadi keributan dengan petugas",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Perekat Bangsa Level 3 memediasi konflik budaya di ruang publik secara imparsial: memvalidasi nilai baik di balik tradisi (kepedulian) sambil menegakkan hak kenyamanan dan keselamatan infeksi (PPI) melalui solusi bergilir.",
    "tip": "Mediator netral = validasi niat baik tradisi + jaga hak pasien lain & aturan PPI -> solusi kunjungan bergilir!"
  },
  {
    "code": "PPPK27-NAKES-SOS-015",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.3 - Memetakan Budaya & Tokoh Kunci Sebelum Intervensi Stunting/KIA",
    "regulationRef": "PermenPANRB No. 38/2017; Permenkes No. 8/2019",
    "difficulty": "HOTS",
    "stem": "Anda ditugaskan menggerakkan program penurunan stunting dan persalinan di fasilitas kesehatan di wilayah desa baru yang masyarakatnya masih sangat kuat bergantung pada dukun bersalin tradisional dan tetua adat. Strategi tingkat lanjut paling efektif adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menggelar penyuluhan satu arah berbahasa medis teknis di balai desa tanpa melibatkan tokoh masyarakat setempat",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Menyerah mengubah kebiasaan warga dan membiarkan persalinan berlangsung di rumah tanpa tenaga kesehatan",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Melakukan pemetaan sosial-budaya setempat, menjalin silaturahmi hormat dengan kepala desa, tokoh agama, dan tokoh adat, serta membangun kemitraan bidan–dukun (pembagian peran pendampingan budaya/doa non-klinis oleh dukun sementara pertolongan medis tetap oleh nakes di faskes)",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "D",
        "text": "Langsung melarang keras peran dukun bersalin melalui surat ancaman hukum tanpa dialog budaya terlebih dahulu",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Pemetaan budaya lokal dan kemitraan inklusif dengan tokoh adat/agama serta kemitraan nakes–dukun (mengalihkan peran dukun ke dukungan sosial-budaya/rujukan, bukan pertolongan klinis) terbukti paling berhasil menurunkan AKI/AKB dan stunting.",
    "tip": "Petakan budaya lokal + rangkul tokoh adat/agama + kemitraan konstruktif (peran sosial-budaya vs medis klinis)."
  },
  {
    "code": "PPPK27-NAKES-SOS-016",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.3 - Mediasi Konflik Antardivisi Akibat Perbedaan Latar Generasi & Profesi",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Di rumah sakit muncul ketegangan berkepanjangan antara kelompok staf senior yang terbiasa pendekatan konvensional dengan staf baru (PPPK/CPNS muda) yang mendorong digitalisasi cepat sehingga komunikasi antar-shift memburuk. Sebagai penengah yang dipercaya tim, langkah Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memihak kelompok staf muda karena teknologi digital adalah keharusan zaman yang tidak bisa ditawar",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Mengusulkan pemisahan ruang jaga dan jadwal shift total antara staf senior dan staf muda agar tidak pernah bertemu",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Memihak staf senior karena pengalaman klinis mereka jauh lebih penting daripada aplikasi digital",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "D",
        "text": "Memfasilitasi forum dialog setara dan netral, mengangkat kekuatan pengalaman klinis staf senior sekaligus kontribusi keterampilan digital staf muda, lalu menyusun kesepakatan cara kerja kolaboratif saling mendampingi demi keselamatan pasien",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      }
    ],
    "explanation": "Mediator netral mengubah gesekan antargenerasi menjadi kolaborasi komplementer (pengalaman klinis senior + keterampilan digital muda) yang berpusat pada pasien.",
    "tip": "Mediasi antargenerasi = netral -> sinergikan kebijaksanaan klinis senior + keterampilan digital muda!"
  },
  {
    "code": "PPPK27-NAKES-SOS-017",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.3 - Mempromosikan Layanan Kesehatan Inklusif di Wilayah Multi-Etnis",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Puskesmas tempat Anda bertugas melayani masyarakat yang terdiri dari berbagai suku asli, pendatang, dan kelompok rentan dengan beragam bahasa dan tingkat pendidikan. Gagasan promotif Perekat Bangsa Level 3 yang paling strategis Anda usulkan adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengembangkan media informasi kesehatan visual-multibahasa (Bahasa Indonesia disertai padanan bahasa daerah utama setempat), melibatkan kader dari seluruh unsur komunitas warga, dan memastikan seluruh kegiatan UKM/Posyandu menjangkau merata tanpa sekat kelompok",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Hanya mencetak brosur berbahasa daerah kelompok penduduk mayoritas saja agar biaya cetak hemat",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Cukup menyediakan informasi berbasis teks formal panjang berbahasa medis di papan dinding dalam gedung",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Membagi hari kunjungan puskesmas terpisah berdasarkan asal suku atau agama warga",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Promosi inklusivitas kesehatan tingkat lanjut menghilangkan hambatan budaya-bahasa bagi seluruh kelompok melalui media ramah visual/multibahasa dan keterwakilan kader yang majemuk.",
    "tip": "Layanan inklusif majemuk = media visual/multibahasa + kader lintas komunitas + akses merata tanpa sekat!"
  },
  {
    "code": "PPPK27-NAKES-SOS-018",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.3 - Menjaga Netralitas Fasyankes sebagai Zona Damai Kemanusiaan",
    "regulationRef": "PermenPANRB No. 38/2017; Prinsip Netralitas Medis & ASN",
    "difficulty": "HOTS",
    "stem": "Terjadi bentrokan antarwarga dua kampung bertetangga akibat konflik sosial, dan korban luka dari KEDUA belah pihak datang bersamaan ke IGD tempat Anda bertugas sementara massa yang emosi berkerumun di luar. Sikap profesional dan perekat bangsa Anda bersama tim RS adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menolak menerima korban dari salah satu pihak untuk menghindari keributan di halaman IGD",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Menegakkan prinsip netralitas kemanusiaan dengan merawat korban dari kedua belah pihak secara adil mutlak berdasarkan tingkat kegawatdaruratan medis (triage), berkoordinasi dengan keamanan/aparat memisahkan kerumunan massa agar IGD tetap steril-aman, dan mengajak tokoh kedua pihak menahan diri demi keselamatan seluruh pasien",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Mendahulukan perawatan korban dari kampung yang paling dekat dengan alamat rumah Anda pribadi",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Ikut menanyakan siapa pihak yang salah memicu bentrokan sebelum menjahit luka pasien",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Fasilitas kesehatan adalah zona netral kemanusiaan: layanan medis diberikan semata-mata berdasarkan urgensi klinis (triage) tanpa memihak kubu konflik, disertai pengamanan ruang IGD dan komunikasi sejuk lintas tokoh.",
    "tip": "Fasyankes = zona netral kemanusiaan! Rawat semua pihak murni berdasar triage + amankan IGD bersama aparat."
  },
  {
    "code": "PPPK27-NAKES-SOS-019",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.3 - Membangun Kemitraan Kesehatan Lintas Agama (FKUB / Tokoh Agama)",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Wilayah kerja Puskesmas Anda memiliki angka kasus TB paru dan DBD yang masih tinggi di permukiman padat penduduk multireligius, sementara kehadiran warga pada penyuluhan konvensional di balai desa rendah. Inovasi pendekatan sosial kultural paling berdampak adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Hanya bekerja sama dengan satu kelompok komunitas keagamaan tertentu saja dan mengabaikan kelompok lainnya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Memberikan denda langsung kepada warga yang rumahnya ditemukan jentik nyamuk tanpa edukasi kolaboratif",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Bermitra secara setara dengan seluruh tokoh lintas agama, pengurus rumah ibadah, dan komunitas warga untuk menyisipkan pesan hidup bersih (PSN 3M Plus & TOSS TB) dalam kegiatan kemasyarakatan/keagamaan masing-masing disertai gerakan kerja bakti bersama lintas warga",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "D",
        "text": "Menghentikan kegiatan penyuluhan lapangan dan cukup menunggu pasien datang berobat jika sudah sakit parah",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Kemitraan lintas tokoh agama dan aksi gotong royong lintas warga memperluas jangkauan promosi kesehatan sekaligus mempererat persatuan sosial masyarakat.",
    "tip": "Rangkul tokoh lintas agama & komunitas secara setara + aksi kerja bakti bersama lintas warga!"
  },
  {
    "code": "PPPK27-NAKES-SOS-020",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Perekat Bangsa Lv.3 - Menyelesaikan Konflik Penolakan Penempatan Pasien Isolasi oleh Warga",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Sebagian warga di sekitar Puskesmas rawat inap sempat menolak pembangunan/pengoperasian ruang isolasi penyakit menular karena khawatir penyakit akan menyebar ke rumah mereka akibat informasi keliru. Peran konstruktif Anda bersama pimpinan Puskesmas adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyatakan kepada warga bahwa penolakan mereka tidak beralasan dan langsung melaporkannya ke kepolisian",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Membatalkan penyediaan ruang isolasi standar PPI sehingga pasien infeksi menular dicampur di ruang umum",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Tetap membangun ruang isolasi secara diam-diam tanpa pernah memberi penjelasan kepada warga sekitar",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Memfasilitasi forum dialog terbuka yang transparan bersama perwakilan warga, RT/RW, dan tokoh masyarakat, menjelaskan secara mudah sistem pengamanan standar PPI/ventilasi dan pengolahan limbah medis yang aman bagi lingkungan, serta membuka saluran komunikasi rutin untuk meredam keresahan",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      }
    ],
    "explanation": "Transparansi edukatif yang menghormati kekhawatiran warga sekitar dan melibatkan tokoh masyarakat membangun kepercayaan publik sekaligus menjaga standar keselamatan infeksi di fasyankes.",
    "tip": "Dialog terbuka transparan + edukasi sistem pengamanan PPI/limbah + libatkan tokoh warga!"
  },
  {
    "code": "PPPK27-NAKES-WAW-001",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Integritas - Penolakan Imbalan/Pungutan Tambahan Pasien di RS/Puskesmas",
    "regulationRef": "KepmenPANRB No. 349/2024; UU No. 20/2023",
    "difficulty": "HOTS",
    "stem": "Setelah Anda merawat seorang pasien rawat inap hingga sembuh dan diperbolehkan pulang, keluarga pasien memaksa menyelipkan amplop berisi uang ke saku seragam Anda sebagai tanda terima kasih pribadi. Bagaimana sikap Anda?",
    "options": [
      {
        "id": "A",
        "text": "Menolak dan mengembalikan amplop tersebut secara halus namun tegas sambil mengucapkan terima kasih atas doanya serta menjelaskan bahwa pelayanan tulus adalah kewajiban ASN kesehatan tanpa imbalan pribadi",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Menolak dengan nada ketus dan tersinggung di depan pasien lain karena merasa harga diri direndahkan",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Menerimanya secara diam-diam karena pasien memberikannya dengan sukarela setelah layanan selesai",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Menerima amplop tersebut agar tidak mengecewakan keluarga pasien lalu menggunakannya untuk membeli makanan bersama tim jaga",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      }
    ],
    "explanation": "Integritas ASN kesehatan menolak segala bentuk gratifikasi/tip pribadi maupun untuk 'kas ruangan' secara santun namun tegas.",
    "tip": "Tolak halus + tegas + ucapkan terima kasih atas doa/apresiasinya (JANGAN terima meski untuk traktir tim!)."
  },
  {
    "code": "PPPK27-NAKES-WAW-002",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Integritas - Kejujuran Melaporkan Kesalahan Klinis Diri Sendiri",
    "regulationRef": "KepmenPANRB No. 349/2024; Permenkes No. 11/2017",
    "difficulty": "HOTS",
    "stem": "Apabila Anda menyadari telah melakukan kekeliruan teknis saat memberikan pelayanan (misalnya terlambat memberikan satu jadwal obat atau salah menulis label sampel sebelum diperiksa), apa yang akan Anda lakukan?",
    "options": [
      {
        "id": "A",
        "text": "Mencari alasan bahwa kesalahan tersebut dipicu oleh kelalaian rekan shift sebelumnya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Segera mengakui kekeliruan secara jujur, memastikan keselamatan pasien terlebih dahulu, segera melapor kepada dokter/kepala ruangan dan sistem keselamatan pasien untuk koreksi cepat, serta mengevaluasi diri agar tidak terulang",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Menunggu apakah petugas shift berikutnya atau hasil lab menemukan kekeliruan tersebut baru mengakuinya",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "D",
        "text": "Segera memperbaiki kekeliruan tersebut diam-diam tanpa melapor kepada kepala ruangan maupun dokter selama belum ada dampak buruk",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Dalam dunia kesehatan, kejujuran dan kecepatan koreksi saat berbuat salah menyangkut keselamatan nyawa pasien—menutup-nutupi kesalahan adalah pelanggaran integritas paling fatal.",
    "tip": "Keselamatan pasien nomor satu: akui jujur segera + koreksi cepat + lapor resmi + perbaiki sistem diri!"
  },
  {
    "code": "PPPK27-NAKES-WAW-003",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Integritas - Sikap Mutlak Terhadap Penyimpangan Obat/BHP & Korupsi Kesehatan",
    "regulationRef": "KepmenPANRB No. 349/2024; UU No. 20/2023",
    "difficulty": "HOTS",
    "stem": "Bagaimana pendapat Anda apabila melihat oknum di unit layanan mengambil sebagian obat atau bahan habis pakai (BHP) milik puskesmas/rumah sakit untuk digunakan di praktik pribadi di luar jam dinas?",
    "options": [
      {
        "id": "A",
        "text": "Dapat dimaklumi apabila jumlah yang diambil sedikit dan hanya dipakai untuk mengobati tetangga kurang mampu",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Boleh saja selama atasan di ruangan juga melakukan hal serupa dan stok gudang masih banyak",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "C",
        "text": "Sama sekali tidak boleh dilakukan karena merupakan penyalahgunaan aset negara dan tindak korupsi yang merugikan hak pasien, sehingga wajib ditolak, diingatkan secara etis, dan dilaporkan sesuai prosedur resmi bila berlanjut",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "D",
        "text": "Bukan urusan saya selama obat untuk pasien yang saya tangani sendiri masih tersedia",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Integritas antikorupsi ASN bersifat mutlak (zero tolerance) termasuk terhadap penyalahgunaan obat, alkes, maupun BHP milik fasilitas pelayanan kesehatan pemerintah.",
    "tip": "Zero tolerance terhadap pengambilan obat/BHP negara untuk kepentingan pribadi sekecil apa pun!"
  },
  {
    "code": "PPPK27-NAKES-WAW-004",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Integritas - Ketahanan Mental Menghadapi Tekanan Kerja & Kritik Pasien",
    "regulationRef": "KepmenPANRB No. 349/2024",
    "difficulty": "HOTS",
    "stem": "Pekerjaan di rumah sakit atau puskesmas sering dihadapkan pada jadwal shift malam yang melelahkan dan terkadang keluhan tajam dari pasien atau keluarga yang sedang cemas. Bagaimana Anda menghadapinya?",
    "options": [
      {
        "id": "A",
        "text": "Tetap diam saat dikritik lalu segera melupakannya tanpa perlu mengevaluasi apakah ada kekurangan dalam pelayanan saya",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Menjawab keluhan tajam dengan nada sama keras agar keluarga pasien memahami bahwa petugas juga sangat lelah",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Meminta segera dipindahkan ke bagian administrasi belakang agar tidak perlu berhadapan langsung dengan pasien",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Tetap menjaga ketenangan emosi, mencerna masukan/kritik secara objektif untuk meningkatkan mutu pelayanan, memahami bahwa kecemasan keluarga sering muncul karena kondisi sakit orang terkasih, serta menjaga disiplin kesehatan diri agar tetap prima bertugas",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      }
    ],
    "explanation": "Kematangan emosi, empati terhadap kecemasan keluarga pasien, dan keterbukaan mengevaluasi kritik secara objektif mencerminkan integritas dan profesionalisme nakes ASN.",
    "tip": "Empati terhadap kecemasan pasien + cerna kritik objektif + jaga stamina profesional."
  },
  {
    "code": "PPPK27-NAKES-WAW-005",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Integritas - Kepatuhan Terhadap Aturan Bebas Rokok & Perilaku Hidup Sehat Nakes",
    "regulationRef": "KepmenPANRB No. 349/2024; UU No. 17/2023; Pengumuman CPNS Kemenkes 2026",
    "difficulty": "HOTS",
    "stem": "Tenaga kesehatan merupakan teladan perilaku hidup bersih dan sehat (PHBS) di masyarakat, termasuk kepatuhan penuh pada Kawasan Tanpa Rokok (baik rokok konvensional maupun elektrik). Bagaimana komitmen Anda terhadap hal ini?",
    "options": [
      {
        "id": "A",
        "text": "Berkomitmen penuh menerapkan perilaku hidup sehat dan tidak merokok (konvensional maupun elektrik) secara konsisten di dalam maupun di luar lingkungan kerja sebagai bentuk keteladanan nyata bagi pasien dan masyarakat",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Menganggap kebiasaan merokok di luar jam kerja adalah hak pribadi yang tidak ada kaitannya dengan profesi tenaga kesehatan",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "C",
        "text": "Tetap menggunakan rokok elektrik (vape) di area parkir fasyankes karena menganggapnya bukan rokok tembakau",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Mematuhi aturan tidak merokok hanya saat berada di dalam gedung rumah sakit/puskesmas dan mengenakan seragam dinas",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Keteladanan PHBS dan kepatuhan KTR (termasuk bebas vape — PP 28/2024 & syarat Kemenkes 2026) memperkuat kredibilitas tenaga kesehatan saat mengedukasi masyarakat.",
    "tip": "Nakes = teladan hidup sehat & bebas rokok/vape secara konsisten (bukan hanya di depan atasan!)."
  },
  {
    "code": "PPPK27-NAKES-WAW-006",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Moralitas - Kesiapan Penempatan di Puskesmas/RS Daerah 3T/Terpencil",
    "regulationRef": "KepmenPANRB No. 349/2024",
    "difficulty": "HOTS",
    "stem": "Apabila Anda dinyatakan lulus dan ditempatkan di fasilitas kesehatan daerah terpencil, perbatasan, atau kepulauan (DTPK/3T) dengan sarana terbatas dan jauh dari keluarga, bagaimana komitmen Anda?",
    "options": [
      {
        "id": "A",
        "text": "Menerima penempatan sementara sambil segera mengurus surat permohonan pindah ke kota besar secepat mungkin",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Menerima penempatan tersebut dengan tulus penuh tanggung jawab sebagai wujud panggilan pengabdian pemerataan layanan kesehatan bangsa, beradaptasi dengan masyarakat setempat, dan mengupayakan mutu pelayanan terbaik dengan sumber daya yang ada",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Memberikan pelayanan secukupnya menyesuaikan keterbatasan alat tanpa berupaya melakukan inovasi promotif-preventif",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "D",
        "text": "Mempertimbangkan mengundurkan diri apabila lokasi penempatan tidak memiliki fasilitas perkotaan lengkap",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Moralitas pengabdian ASN kesehatan diukur dari kesiapan tulus mendukung pemerataan akses kesehatan hingga wilayah 3T/perbatasan.",
    "tip": "Siap ditempatkan di mana saja + adaptif dengan warga lokal + jaga mutu layanan optimal."
  },
  {
    "code": "PPPK27-NAKES-WAW-007",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Moralitas - Dedikasi Saat Pergantian Shift & Kondisi Gawat Darurat",
    "regulationRef": "KepmenPANRB No. 349/2024",
    "difficulty": "HOTS",
    "stem": "Tepat ketika jam dinas shift Anda selesai dan Anda sudah sangat lelah, tiba-tiba datang pasien dalam kondisi kritis gawat darurat sementara tim shift berikutnya sedang kewalahan menangani pasien kritis lainnya. Apa yang Anda lakukan?",
    "options": [
      {
        "id": "A",
        "text": "Menanyakan terlebih dahulu apakah ada hitungan uang lembur resmi sebelum bersedia membantu",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Langsung pulang tepat waktu karena merasa tanggung jawab pasien baru berada pada tim shift berikutnya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Segera turun tangan membantu stabilisasi pasien gawat darurat hingga kondisi tertangani aman dan serah terima (handover) tuntas dengan tim shift berikutnya sebelum pulang",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "D",
        "text": "Memberikan arahan singkat dari pintu ruangan lalu segera pulang karena jam dinas resmi telah berakhir",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Nilai kemanusiaan dan penyelamatan nyawa pasien melampaui batas hitung-hitungan jam pulang; membantu stabilisasi hingga handover aman adalah wujud moralitas tertinggi tenaga kesehatan.",
    "tip": "Nyawa pasien di atas jam pulang -> bantu stabilisasi hingga handover tuntas tanpa pamrih transaksional!"
  },
  {
    "code": "PPPK27-NAKES-WAW-008",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Moralitas - Motivasi Utama Mengabdi sebagai PPPK Tenaga Kesehatan",
    "regulationRef": "KepmenPANRB No. 349/2024",
    "difficulty": "HOTS",
    "stem": "Apa motivasi paling utama yang mendorong Anda melamar dan ingin mengabdi sebagai ASN Tenaga Kesehatan di fasilitas kesehatan pemerintah?",
    "options": [
      {
        "id": "A",
        "text": "Mendapatkan kepastian status kepegawaian, gaji tetap bulanan, dan tunjangan kesehatan bagi diri sendiri",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Mencari lingkungan kerja yang lebih santai dibandingkan tekanan kerja di klinik atau rumah sakit swasta",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Mengikuti keinginan orang tua agar memiliki pekerjaan berseragam pemerintah yang dipandang terhormat",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "D",
        "text": "Panggilan kemanusiaan untuk berkontribusi nyata meningkatkan derajat kesehatan masyarakat, memberikan pelayanan bermutu dan berkeadilan bagi seluruh lapisan warga, serta terus mengembangkan kompetensi profesi",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      }
    ],
    "explanation": "Motivasi kemanusiaan, pengabdian kepada kesehatan masyarakat, dan pertumbuhan profesional selalu menempati bobot tertinggi pada tes wawancara PPPK Nakes.",
    "tip": "Motivasi utama = panggilan kemanusiaan + dampak nyata kesehatan masyarakat + profesionalisme."
  },
  {
    "code": "PPPK27-NAKES-WAW-009",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Moralitas - Mengatasi Kejenuhan Rutinitas & Menjaga Empati Terhadap Pasien",
    "regulationRef": "KepmenPANRB No. 349/2024",
    "difficulty": "HOTS",
    "stem": "Bekerja melayani ratusan pasien setiap minggu berisiko menimbulkan kejenuhan (compassion fatigue). Bagaimana cara Anda menjaga empati dan semangat pelayanan agar tidak pernah luntur?",
    "options": [
      {
        "id": "A",
        "text": "Terus memperdalam keahlian klinis, mengingat kembali bahwa setiap pasien adalah manusia dengan keluarga yang berharap kesembuhan, membangun saling dukung positif bersama rekan tim, dan mengelola keseimbangan fisik-mental secara sehat",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "B",
        "text": "Meminta dipindahkan ke jabatan non-pelayanan di dinas agar tidak bertemu pasien setiap hari",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "C",
        "text": "Mengambil izin tidak masuk kerja secara mendadak setiap kali merasa jenuh dengan rutinitas ruangan",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Mengerjakan pelayanan secepat mungkin secara mekanis tanpa banyak berkomunikasi agar pekerjaan cepat selesai",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Menjaga empati jangka panjang dilakukan lewat penguasaan keahlian (mastery), pemaknaan kemanusiaan terhadap setiap pasien, dukungan kolega, dan manajemen diri yang sehat.",
    "tip": "Jaga empati = perdalam keahlian + maknai nilai kemanusiaan tiap pasien + kelola diri sehat."
  },
  {
    "code": "PPPK27-NAKES-WAW-010",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_NAKES",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026_2027",
    "topic": "Moralitas - Komitmen Kontribusi & Pengembangan Mutu Fasyankes",
    "regulationRef": "KepmenPANRB No. 349/2024",
    "difficulty": "HOTS",
    "stem": "Seberapa cepat Anda dapat memberikan kontribusi berarti bagi peningkatan mutu layanan di Rumah Sakit atau Puskesmas tempat Anda diterima nanti?",
    "options": [
      {
        "id": "A",
        "text": "Setelah seluruh fasilitas dan alat medis di rumah sakit/puskesmas dilengkapi secanggih rumah sakit internasional",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan layanan secara tuntas."
      },
      {
        "id": "B",
        "text": "Saya tidak dapat menjanjikan ukuran waktu pastinya, namun sejak hari pertama bertugas saya berkomitmen mempelajari SOP, berkolaborasi aktif dengan tim, dan selalu memberikan pelayanan terbaik yang mampu saya lakukan bagi pasien",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi keselamatan pasien."
      },
      {
        "id": "C",
        "text": "Setelah saya mendapatkan jabatan koordinator ruangan atau tunjangan tambahan kinerja terlebih dahulu",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika layanan fasyankes, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Jika seluruh rekan kerja di ruangan bekerja dengan sangat baik, maka saya baru akan ikut bekerja maksimal",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN kesehatan dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Komitmen tulus sejak hari pertama tanpa syarat eksternal (tidak menunggu jabatan, fasilitas sempurna, atau kualitas orang lain) adalah jawaban standar skor 4 wawancara CAT BKN.",
    "tip": "Komitmen penuh sejak hari pertama tanpa syarat eksternal = skor 4!"
  }
];
