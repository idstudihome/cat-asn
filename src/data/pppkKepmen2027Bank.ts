import type { Question } from '../types';

/**
 * Bank Soal Kompetensi PPPK Terkurasi 2027 (62 Soal Resmi Skala 4 Opsi BKN 1–4):
 * - 33 Manajerial, 15 Sosial Kultural, 14 Wawancara
 * - Konteks Guru -> PPPK_GURU | Konteks Faskes/Pasien -> PPPK_NAKES | Umum ASN -> seluruh bidang PPPK
 */
export const PPPK_KEPMEN_2027_BANK: Question[] = [
    {
      "code": "LAT27-PPPK-MAN-001",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Pengembangan Diri & Kerja Sama (Delegasi)",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Apakah Anda sebagai seorang pemimpin mendelegasikan tugas kepada staf Anda?",
      "options": [
        {
          "id": "A",
          "text": "Saya mendelegasikan semua tugas kepada semua staf dan saya",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "Saya mendelegasikan sebagian tugas kepada staf dan sebagian kepada saya",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "Saya mendelegasikan tugas biasa kepada staf dan tugas penting untuk saya",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "Saya mendelegasikan sebagian besar tugas kepada staf",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        }
      ],
      "explanation": "Kepemimpinan efektif memadukan kepercayaan penuh kepada staf sekaligus peran pemimpin sebagai pengontrol dan pengawas capaian tugas.",
      "tip": "Fokus pada fungsi kepemimpinan sebagai pemberi kepercayaan yang tetap mengontrol dan mengawasi mutu hasil."
    },
    {
      "code": "LAT27-PPPK-MAN-002",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Orientasi pada Hasil & Pengembangan Diri",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Anda menyukai fotografi. Suatu ketika, kantor Anda mengadakan lomba fotografi. Yang Anda lakukan adalah ....",
      "options": [
        {
          "id": "A",
          "text": "Mengikuti kompetisi tersebut hanya bila yakin menang",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Berusaha mengalahkan pesaing Anda dengan tidak sehat",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Tidak mengikutinya karena takut kalah",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "Mempelajari teknik fotografi terbaru dan berusaha optimal",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        }
      ],
      "explanation": "Tindakan terbaik menggabungkan kemauan belajar berkelanjutan, sportivitas menghadapi hasil seleksi atau evaluasi, serta usaha maksimal.",
      "tip": "Pilih sikap yang menonjolkan pembelajaran berkelanjutan dan sportivitas."
    },
    {
      "code": "LAT27-PPPK-MAN-003",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Mengelola Perubahan & Inisiatif",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Pimpinan kantor menggelar rapat kerja membahas penyusunan rencana kerja untuk anggaran tahun depan. Setiap pegawai diharapkan mempersiapkan usulan untuk kegiatan tahun depan. Respon Anda ....",
      "options": [
        {
          "id": "A",
          "text": "Berminat mengajukan suatu ide kegiatan meskipun nantinya belum tentu diterima",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "Akan mengajukan suatu ide kegiatan jika diminta oleh pimpinan",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "Mungkin berminat untuk mengajukan suatu ide kegiatan akan dilaksanakan. Namun, tergantung situasi dan kondisi",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Ragu-ragu untuk mengajukan suatu ide kegiatan karena akan kecewa jika tidak diterima",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Sikap proaktif, inovatif, dan siap menyampaikan gagasan konstruktif tanpa takut ditolak mencerminkan kompetensi mengelola perubahan.",
      "tip": "Utamakan inisiatif perbaikan dan keberanian menyampaikan ide solutif."
    },
    {
      "code": "LAT27-PPPK-MAN-004",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Kerja Sama & Pengambilan Keputusan",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Dengan dana terbatas anda diminta oleh atasan untuk mengadakan kegiatan di kantor. Beberapa pendahulu anda tidak terlalu sukses melaksanakan kegiatan tersebut, karena adanya right budget policy. Reaksi anda ketika menerima tugas tersebut?",
      "options": [
        {
          "id": "A",
          "text": "menolak tugas tersebut karena dirasa mustahil untuk dilaksanakan",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "B",
          "text": "Menerima tugas tersebut dengan berbagai syarat yang harus dipenuhi",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "Menerima tugas lalu mengajak rekan berdiskusi solusi",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "Menerima tugas tersebut kemudian mencoba menyelesaikannya sendiri",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        }
      ],
      "explanation": "Penerimaan tanggung jawab secara penuh disertai kolaborasi tim mencari solusi alternatif merupakan pengambilan keputusan terbaik di tengah keterbatasan.",
      "tip": "Dalam keterbatasan sumber daya, terima amanah tugas sekaligus bangun kolaborasi tim."
    },
    {
      "code": "LAT27-PPPK-MAN-005",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Komunikasi Efektif",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Apa yang Anda lakukan dalam sebuah diskusi dengan kelompok kecil teman-teman Anda di kantor?",
      "options": [
        {
          "id": "A",
          "text": "Saya selalu aktif berpendapat dan mengarahkan teman-teman untuk aktif juga",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "Jika perlu bicara maka saya ungkapkan, jika tidak maka saya cukup mendengar",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "Saya menjadi pengamat sejenak kemudian aktif berpendapat",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Saya aktif berpendapat dan mengarahkan teman-teman untuk mengikuti pendapat saya",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Komunikasi efektif dibangun melalui dialog dua arah yang partisipatif, terbuka terhadap masukan, dan tidak memaksakan kehendak sepihak.",
      "tip": "Hindari sikap otoriter yang memaksa rekan kerja mengikuti pendapat pribadi."
    },
    {
      "code": "LAT27-PPPK-MAN-006",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Kerja Sama",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Bagaimana pendapat Anda tentang suatu masalah yang sedang dihadapi tim?",
      "options": [
        {
          "id": "A",
          "text": "Saya menganggap masalah tim adalah masalah saya juga sehingga saya akan menyelesaikannya",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Ketua tim adalah penanggung jawab terbesar masalah tersebut",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "Masalah tim adalah masalah bersama yang harus diselesaikan oleh tim",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "Masalah tim adalah masalah bersama yang harus diselesaikan oleh ketua tim",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Kompetensi kerja sama menekankan kepemilikan masalah secara kolektif serta penyelesaian bersama oleh seluruh tim.",
      "tip": "Prioritaskan tanggung jawab kolektif bersama tim dibanding mengambil alih seluruh beban sendirian."
    },
    {
      "code": "LAT27-PPPK-MAN-007",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Pengendalian Diri",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Anda merupakan karyawan baru pada sebuah perusahaan. Karena masih dalam masa percobaan gaji yang diberikan oleh perusahaan kepada Anda biasanya sangat pas pasan untuk kebutuhan sehari hari. Belum lagi setiap minggunya pacar anda sering mengajak untuk nonton. Kondisi ini diperburuk lagi anda termasuk orang yang lumayan boros sehingga terkadang, pengeluaran Anda lebih besar dari pemasukannya, sikap Anda ...",
      "options": [
        {
          "id": "A",
          "text": "Berusaha sekuat tenaga untuk berhemat",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "B",
          "text": "Menghemat pengeluaran dan membeli hal dibutuhkan",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "C",
          "text": "Membuat perencanaan, untuk mengontrol keuangan",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "Berhemat dan menabung setiap habis gajian",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Pengendalian diri dan pengelolaan anggaran yang baik menyasar akar pemborosan melalui perencanaan keuangan yang terukur dan disiplin.",
      "tip": "Pilih solusi sistematis berbasis perencanaan dibanding sekadar niat berhemat."
    },
    {
      "code": "LAT27-PPPK-MAN-008",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Pengendalian Diri & Integritas",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Anda mendapatkan promosi jabatan yang sangat anda idam-idamkan. Sikap anda ....",
      "options": [
        {
          "id": "A",
          "text": "Berusaha mengendalikan kebanggaan dan kebahagiaan diri serta keluarga",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "Merasa bangga dan bahagia serta mengadakan syukuran dengan keluarga",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "C",
          "text": "Bangga dan bahagia atas diri sendiri",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "Merasa bangga dan bahagia dan menyuruh keluarga mengadakan syukuran",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Kematangan emosi dan kerendahan hati dalam menerima amanah promosi atau penghargaan mencerminkan pengendalian diri serta integritas ASN.",
      "tip": "Jaga kerendahan hati dan orientasi pengabdian saat menerima promosi atau pujian."
    },
    {
      "code": "LAT27-PPPK-MAN-009",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Mengelola Perubahan",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Menurut saya, orang yang kehilangan kesempatan mengembangkan usahanya lebih disebabkan oleh ....",
      "options": [
        {
          "id": "A",
          "text": "Bertahan pada cara",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "Berfikir mencoba usaha lain",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Menunda ketika melihat resikonya",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Mundur begitu melihat resikonya",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        }
      ],
      "explanation": "Sikap langsung mundur saat melihat risiko menghambat inovasi dan peluang pengembangan organisasi, sedangkan mengantisipasi risiko secara terukur lebih adaptif.",
      "tip": "Cermati redaksi sikap menghindari risiko secara total vs mengelola perubahan secara terukur."
    },
    {
      "code": "LAT27-PPPK-MAN-010",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Orientasi pada Hasil",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Atasan Anda menetapkan target tugas harus selesai pada tanggal 30 bulan ini, maka ....",
      "options": [
        {
          "id": "A",
          "text": "Anda akan selesaikan tepat pada tanggal 30",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Anda mencoba menyelesaikan tanggal 26 jika memungkinkan",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "Anda meminta tolong rekan lain",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "Anda menegosiasikan deadline yang ditetapkan atasan tersebut dengan baik-baik",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Menyelesaikan tugas lebih awal dari tenggat (tanggal 26) menunjukkan etos kerja proaktif dan menyisakan waktu untuk evaluasi mutu.",
      "tip": "Selesai sebelum deadline selalu lebih unggul dari sekadar tepat waktu."
    },
    {
      "code": "LAT27-PPPK-MAN-011",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Integritas",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Anda mengetahui kantor Anda sedang melakukan penilaian untuk mencari pegawai teladan, maka Anda ....",
      "options": [
        {
          "id": "A",
          "text": "memperbaiki kinerja anda",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "mengabaikan hal tersebut",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "bersikap ramah dengan tim penilainya",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "Bersikap biasa saja wajar",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        }
      ],
      "explanation": "Integritas sejati tampak dari konsistensi bekerja sesuai standar dan aturan setiap hari, bukan melakukan pencitraan sesaat.",
      "tip": "Integritas berarti konsisten berkinerja baik setiap waktu, bukan hanya saat diawasi."
    },
    {
      "code": "LAT27-PPPK-MAN-012",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Integritas",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Teman Anda berbuat curang ketika sedang melaksanakan ujian semester, maka Anda ....",
      "options": [
        {
          "id": "A",
          "text": "Biasa saja",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "Hal ini sudah jadi kebiasaan di kelas kami",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Mengingatkannya dan melaporkannya kepada teman-teman yang lain",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Tidak mau terlibat perbuatan curang",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        }
      ],
      "explanation": "Wujud integritas mendasar seorang ASN adalah menolak tegas terlibat dalam segala bentuk kecurangan atau manipulasi.",
      "tip": "Pilih sikap tegas menolak terlibat kecurangan dan mengingatkan secara beretika."
    },
    {
      "code": "LAT27-PPPK-MAN-013",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Kerja Sama",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Untuk mencapai tujuan kelompok yang telah ditetapkan saya ....",
      "options": [
        {
          "id": "A",
          "text": "Mendorong orang lain untuk bekerja dengan baik jika situasi memungkinkan",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "Mendorong orang lain bekerja dengan baik jika diperlukan",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Menstimulasi orang lain untuk mau bekerja dengan baik",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "Mengajak orang lain bersama-sama untuk bekerja dengan baik",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        }
      ],
      "explanation": "Mendorong kolaborasi tim secara aktif dan mengajak seluruh anggota berpartisipasi nyata merupakan praktik kerja sama level tertinggi.",
      "tip": "Hindari komitmen bersyarat; pilih tindakan nyata yang menggerakkan kolaborasi tim."
    },
    {
      "code": "LAT27-PPPK-MAN-014",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Orientasi pada Hasil",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Bagaimana pendapat Anda tentang pencapaian target tim Anda dan target individu?",
      "options": [
        {
          "id": "A",
          "text": "Target individu tercapai, maka target tim akan tercapai",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "Target tim utama, meskipun target individu tidak tercapai",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "Sebisa mungkin kedua target tercapai meskipun tidak bisa mencapai 100%",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "Mencapai target tim dulu lalu menyelesaikan target individu",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        }
      ],
      "explanation": "Dalam sistem kinerja ASN, target tim merupakan akumulasi dari target individu yang dituntaskan secara penuh oleh setiap anggota.",
      "tip": "Target individu yang tuntas adalah fondasi tercapainya target tim."
    },
    {
      "code": "LAT27-PPPK-MAN-015",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Orientasi pada Hasil & Kemandirian",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Anda baru saja menyelesaikan pendidikan sarjana anda di sebuah universitas luar negeri. Setelah lulus anda berkeinginan untuk membuka usaha sendiri di bidang properti. Namun setelah Anda mengutarakan dan meyakinkan hal tersebut kepada keluarga Anda berkali kali mereka tidak memberikan dukungan dan meminta Anda untuk mencoba melamar di perusahaan sedangkan Anda sendiri lebih suka pekerjaan yang bebas tanpa harus diatur orang dan pekerjaan yang tidak bersifat rutinitas setiap harinya, sikap Anda ...",
      "options": [
        {
          "id": "A",
          "text": "Meminta orang tua mau mendukung keinginan anda",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "Meyakinkan orang tua jika anda bisa sukses dengan berwirausaha",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Tetap fokus dengan keinginan karena anda menyukainya dan sesuai passion anda",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Memantapkan diri Anda sendiri dan fokuslah mengelola bisnis dengan baik",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        }
      ],
      "explanation": "Setelah berusaha meyakinkan pihak terkait dengan argumen objektif, langkah paling matang adalah memantapkan komitmen dan membuktikannya lewat pengelolaan yang terukur.",
      "tip": "Buktikan kelayakan rencana melalui eksekusi dan tata kelola nyata, bukan perdebatan berkepanjangan."
    },
    {
      "code": "LAT27-PPPK-MAN-016",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Mengelola Perubahan & Inovasi",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Ide-ide yang saya kemukakan di hadapan orang banyak biasanya dianggap sebagai gagasan yang ....",
      "options": [
        {
          "id": "A",
          "text": "Umum",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Jauh ke depan",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "Biasa saja",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "Sederhana",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Gagasan yang visioner dan jauh ke depan mencerminkan kemampuan berpikir strategis serta inovatif dalam pengembangan organisasi.",
      "tip": "Pilih opsi yang menggambarkan visi ke depan dan inovasi."
    },
    {
      "code": "LAT27-PPPK-MAN-017",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Kerja Sama",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Seberapa pentingkah kekompakan tim bagi Anda?",
      "options": [
        {
          "id": "A",
          "text": "Tidak terlalu penting karena yang terpenting adalah target tercapai",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "Penting tapi bukan yang utama",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Sangat penting demi kekompakan dan target tim",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "Cukup penting selama tidak mengganggu pekerjaan pribadi",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        }
      ],
      "explanation": "Kekompakan dan sinergi tim merupakan faktor fundamental yang menjamin tercapainya target organisasi secara berkelanjutan.",
      "tip": "Selalu tempatkan kekompakan dan sinergi tim sebagai prioritas utama."
    },
    {
      "code": "LAT27-PPPK-MAN-018",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Mengelola Perubahan (Adaptasi)",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Saya baru saja dimutasikan ke unit lain yang sama sekali baru bagi saya. Sikap saya adalah ....",
      "options": [
        {
          "id": "A",
          "text": "Berusaha mempelajari dan memahami mekanisme kerja unit melalui rekan sejawat",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Berusaha memahami mekanisme kerja unit melalui arsip dan aturan kebijakan",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "Mengamati proses pekerjaan yang dilakukan rekan sejawat",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "Mempelajari mekanisme kerja unit lewat rekan sejawat dan aturan kebijakan",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        }
      ],
      "explanation": "Adaptasi terbaik di unit kerja baru memadukan pembelajaran dokumen formal (SOP/arsip/regulasi) dengan komunikasi aktif bersama rekan kerja.",
      "tip": "Pilih tindakan yang menggabungkan sumber belajar formal (arsip/aturan) dan kolaborasi rekan."
    },
    {
      "code": "LAT27-PPPK-MAN-019",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Integritas",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Saat ulang tahun pimpinan kantor, teman-teman satu ruangan berencana memberikan pesta kejutan, tetapi kekurangan dana. Maka kami mengambil dana pembiayaan rapat. Mengenai hal ini ....",
      "options": [
        {
          "id": "A",
          "text": "menolak rencana ini",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "Menghimbau rekan agar patungan beli kue",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "meminta izin pimpinan menggunakan dana rapat",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "mengusulkan penggunaan dana pribadi atau membatalkan rencana menggunakan dana rapat",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        }
      ],
      "explanation": "Menggunakan dana rapat untuk acara pribadi/ulang tahun pimpinan melanggar akuntabilitas anggaran; solusinya adalah patungan dana pribadi.",
      "tip": "Dana instansi tidak boleh dialihkan untuk keperluan pribadi sekecil apa pun."
    },
    {
      "code": "LAT27-PPPK-MAN-020",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Orientasi pada Hasil",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Jika saya sedang mengerjakan sesuatu, kondisi yang dapat mendukung saya bekerja optimal adalah",
      "options": [
        {
          "id": "A",
          "text": "kondisi tenang dan santai",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "saat tidak ada seorangpun dalam ruangan",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "dengan ruangan nyaman",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "Tetap fokus bekerja sungguh-sungguh",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        }
      ],
      "explanation": "Kemampuan menjaga fokus di berbagai kondisi kerja mencerminkan profesionalisme dan adaptabilitas yang lebih kuat dibanding ketergantungan pada ruang.",
      "tip": "Profesionalisme berarti tetap produktif dalam situasi kerja yang beragam."
    },
    {
      "code": "LAT27-PPPK-MAN-021",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Pengambilan Keputusan",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Ketika sedang diminta pimpinan untuk bekerja lembur, tiba-tiba ada telepon dan rumah memberi tahu bahwa anak sedang sakit, sikap Anda ....",
      "options": [
        {
          "id": "A",
          "text": "segera kembali ke rumah",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "menyelesaikan pekerjaan terlebih dahulu baru pulang",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "C",
          "text": "Memantau kondisi dahulu sebelum segera pulang",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "meminta rekan menggantikan lembur tanpa izin pimpinan",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Pengambilan keputusan yang tepat selalu mempertimbangkan tingkat urgensi dan kedaruratan kondisi secara objektif sebelum bertindak.",
      "tip": "Nilai tingkat kedaruratan secara rasional sebelum meninggalkan tugas kedinasan."
    },
    {
      "code": "LAT27-PPPK-MAN-022",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Kerja Sama & Apresiasi",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Bagaimana Anda merespon target pencapaian rekan kerja Anda?",
      "options": [
        {
          "id": "A",
          "text": "Saya mudah melakukan apreseasi positif terhadap rekan kerja",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "Saya akan memberikan apreseasi positif kepada rekan kerja yang memang progresnya luar biasa",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "C",
          "text": "Saya biasa saja karena itu sudah menjadi tugasnya",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "Saya merasa tersaingi dan ingin melampauinya",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Memberikan apresiasi positif secara tulus kepada rekan kerja membangun iklim saling mendukung dan meningkatkan motivasi tim.",
      "tip": "Berikan apresiasi secara tulus atas kontribusi rekan tanpa menunggu pencapaian ekstrem."
    },
    {
      "code": "LAT27-PPPK-MAN-023",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "topic": "Integritas",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Hampir semua pegawai di kantor instansi Anda meminta uang tanda terima kasih atas pengurusan surat ijin tertentu. Namun, menurut peraturan kantor hal itu tidaklah diperbolehkan, maka perbuatan Anda ....",
      "options": [
        {
          "id": "A",
          "text": "Ikut melakukannya karena bagaimanapun juga kawan-kawan kantor juga melakukannya",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "B",
          "text": "Berusaha semampunya untuk tidak melakukannya dan mematuhi peraturan kantor",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "Melakukannya hanya jika ada warga yang memaksa memberi",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Tidak peduli dengan apa yang dilakukan rekan kantor",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Penolakan tegas terhadap pungutan liar atau gratifikasi dan kepatuhan pada regulasi merupakan standar mutlak integritas ASN.",
      "tip": "Integritas berarti tidak ikut arus pelanggaran meski banyak pihak menganggapnya lumrah."
    },
    {
      "code": "LAT27-PPPK-MAN-024",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Pengembangan Diri & Mengelola Perubahan",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Saya berhasil mengatasi tantangan terutama karena saya ....",
      "options": [
        {
          "id": "A",
          "text": "Mendapat bantuan dari teman",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Berani mencoba hal-hal yang tidak beresiko",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "Berani mencoba dengan segala resiko",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "Menunggu arahan dari pimpinan",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Keberanian mencoba menghadapi tantangan dengan perhitungan risiko menunjukkan ketangguhan dan orientasi solusi.",
      "tip": "Pilih opsi yang menunjukkan keberanian menghadapi tantangan secara bertanggung jawab."
    },
    {
      "code": "LAT27-PPPK-MAN-025",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Kerja Sama",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Anda merasa anggota kelompok anda kurang kompak satu sama lain, apa yang anda lakukan?",
      "options": [
        {
          "id": "A",
          "text": "Mendiskusikan hal ini dengan salah satu anggota tim yang nyambung saja",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Mengeluhkan pada teman yang anda percaya",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Mengajak anggota tim berdiskusi terbuka mencari solusi",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "Melaporkannya kepada atasan tanpa berkomunikasi dengan tim",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Komunikasi terbuka bersama seluruh anggota tim menyelesaikan akar ketidakkompakan secara langsung tanpa memicu perpecahan internal.",
      "tip": "Hindari mengeluh atau membicarakan rekan di belakang yang justru memperburuk suasana kerja."
    },
    {
      "code": "LAT27-PPPK-MAN-026",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Pengembangan Diri",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Setelah mendapat penghargaan sebagai pegawai paling berprestasi tahun ini, Anda ....",
      "options": [
        {
          "id": "A",
          "text": "Puas dengan penghargaan tersebut",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "Mempertahankan kinerja yang sudah baik",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "C",
          "text": "Menjadikan penghargaan motivasi tingkatkan kinerja",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "Merasa bangga dan menceritakannya kepada semua rekan",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Penghargaan seharusnya menjadi pemicu peningkatan kinerja berkelanjutan, bukan titik henti berpuas diri.",
      "tip": "Pilih opsi yang berorientasi pada peningkatan mutu berkelanjutan."
    },
    {
      "code": "LAT27-PPPK-MAN-027",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Integritas & Keadilan Tim",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Apakah Anda bersikeras agar orang lain melakukan pembagian tugas secara adil?",
      "options": [
        {
          "id": "A",
          "text": "Tergantung hal tersebut dapat ditoleransi atau tidak?",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Jelas, karena keadilan adalah utama dan mutlak",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "Tidak masalah jika kedua belah pihak setuju",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "Tergantung arahan ketua tim saja",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Keadilan proporsional dalam pembagian tugas sesuai kapasitas dan aturan menjaga kepercayaan serta kekompakan seluruh anggota tim.",
      "tip": "Pastikan pembagian beban kerja adil, transparan, dan terkomunikasikan dengan baik."
    },
    {
      "code": "LAT27-PPPK-MAN-028",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Disiplin & Manajemen Diri",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Karena lembur kerja kemarin, siang ini Anda merasa sangat mengantuk dan kerjaan tidak ada yang selesai karena tidak fokus. Sebaiknya Anda ....",
      "options": [
        {
          "id": "A",
          "text": "segera tidur siang",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "B",
          "text": "segera istirahat sejenak",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "C",
          "text": "Meminta izin atasan beristirahat",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "tetap memaksakan bekerja meski tidak fokus",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Menggabungkan pemulihan fokus kerja dengan etika meminta izin resmi kepada atasan menjaga disiplin serta produktivitas.",
      "tip": "Utamakan prosedur izin resmi saat membutuhkan jeda singkat pada jam kerja."
    },
    {
      "code": "LAT27-PPPK-MAN-029",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Orientasi pada Hasil & Integritas",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Jika bekerja adalah upaya untuk meraih kesuksesan, Anda akan ....",
      "options": [
        {
          "id": "A",
          "text": "Bekerja disiplin dan memberi hasil terbaik",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "Berusaha menyingkirkan orang-orang yang menghalangi upaya Anda",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Bekerja keras tanpa memperhatikan kesehatan",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Bekerja sesuai standar minimal saja",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Kesuksesan karier ASN dicapai melalui kedisiplinan, etika kerja, dan kinerja optimal secara sehat tanpa menjatuhkan rekan kerja.",
      "tip": "Raih prestasi kerja lewat disiplin dan kontribusi nyata secara sportif."
    },
    {
      "code": "LAT27-PPPK-MAN-030",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Integritas",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Saya menggunakan kendaraan dinas tanpa sepengetahuan kepala kendaraan pada hari libur. Secara tidak sengaja saya menabrakkan kendaraan tersebut. Tindakan saya adalah ....",
      "options": [
        {
          "id": "A",
          "text": "Diam-diam menyimpan kendaraan tersebut karena tidak seorang pegawai pun yang tahu kalau saya menggunakannya",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "B",
          "text": "Membawa kendaraan tersebut ke bengkel dan memperbaikinya dengan biaya sendiri tanpa melapor",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "C",
          "text": "Mencoba memperbaiki sendiri kendaraan tersebut",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "Melaporkan kejadian tersebut kepada pimpinan dan siap menerima sanksi",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        }
      ],
      "explanation": "Integritas tinggi menuntut pengakuan jujur kepada pimpinan, kesiapan menerima sanksi, dan pertanggungjawaban atas kerugian aset dinas.",
      "tip": "Kejujuran + laporan resmi + tanggung jawab adalah skor maksimal."
    },
    {
      "code": "LAT27-PPPK-MAN-031",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "topic": "Pengembangan Diri",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Ada tawaran beasiswa belajar keluar negeri ditempat saya bekerja, sikap saya ....",
      "options": [
        {
          "id": "A",
          "text": "melihat syarat",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "mempersiapkan diri untuk mengikutinya",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "mendaftarkan diri",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "tidak tertarik",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Menyiapkan diri secara serius untuk persyaratan kompetensi maupun peluang beasiswa mencerminkan orientasi pengembangan diri yang matang.",
      "tip": "Kesiapan terencana lebih bernilai daripada sekadar percaya diri tanpa persiapan."
    },
    {
      "code": "LAT27-PPPK-SOS-032",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "topic": "Kepekaan Sosial & Empati",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Teman saya mengalami kecelakaan lalu lintas dan masuk rumah sakit, maka sikap saya ....",
      "options": [
        {
          "id": "A",
          "text": "Saya percaya pihak rumah sakit bisa menanggulanginya",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "Saya akan menjenguknya",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "C",
          "text": "Saya berharap semoga cepat sembuh",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "Saya merasa sedih mendengar kabarnya",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Empati aktif yang disertai penggalangan solidaritas kolektif rekan kerja membantu warga/pasien yang tertimpa musibah secara cepat dan bermakna.",
      "tip": "Tindakan nyata dan solidaritas kolektif lebih bernilai dibanding empati pasif."
    },
    {
      "code": "LAT27-PPPK-SOS-033",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Kepekaan Sosial",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Suatu hari Anda sedang makan di luar bersama rekan kerja. Beberapa saat kemudian datang seorang anak gelandangan yang mengatakan ia lapar dan meminta uang atau sisa makanan. Sikap anda terhadap situasi ini?",
      "options": [
        {
          "id": "A",
          "text": "Memberi uang lalu menyuruh pergi",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "Memberikan ia sisa makanan",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "Membelikannya makanan yang layak",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Menyuruhnya pergi karena mengganggu makan",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Kepekaan sosial dan etika humanis diwujudkan dengan memastikan bantuan yang diberikan benar-benar layak serta bermartabat bagi penerima.",
      "tip": "Prioritaskan bantuan nyata yang layak dan manusiawi."
    },
    {
      "code": "LAT27-PPPK-SOS-034",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Komunikasi & Manajemen Beban Kerja",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Jika Anda sedang memiliki banyak pekerjaan dan atasan Anda memberi pekerjaan yang baru lagi kepada Anda padahal pekerjaan sebelumnya belum Anda selesaikan, maka Anda ....",
      "options": [
        {
          "id": "A",
          "text": "menerimanya dan mengatakan bahwa pekerjaan sebelumnya belum selesai",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "menerimanya dan meminta rekan kerja Anda untuk menyelesaikannya",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "C",
          "text": "memintanya untuk memberikan pekerjaan tersebut kepada rekan Anda yang lain",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "menolaknya, karena Anda sudah memiliki banyak pekerjaan",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Menerima penugasan pimpinan sembari menyampaikan informasi beban kerja secara jujur membantu pengaturan prioritas tugas yang realistis.",
      "tip": "Jangan menolak perintah atasan secara emosional; sampaikan status prioritas kerja secara objektif."
    },
    {
      "code": "LAT27-PPPK-SOS-035",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NAKES",
      "examEdition": "2027",
      "questionPool": "both",
      "topic": "Empati & Pemecahan Masalah",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Kawan anda memiliki istri yang akan melahirkan dan karena tidak memiliki biaya rumah sakit, maka dia meminjam uang dari Anda, padahal uang Anda hanya cukup untuk kebutuhan sehari-hari, maka Anda ....",
      "options": [
        {
          "id": "A",
          "text": "meminta maaf dan mengatakan yang sebenarnya bahwa tidak punya uang untuk dipinjamkan",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Meminjamkan sisa uang yang masih ada kepada teman tersebut",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "menolak meminjamkan uang, karena itu hanya cukup untuk kebutuhan sehari-hari",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "solusi dengan membantunya meminjam uang dari kawan lain",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Respons cepat penuh empati pada kondisi darurat pasien atau keluarga di fasilitas layanan merupakan inti kompetensi sosiokultural.",
      "tip": "Utamakan empati dan bantuan langsung saat menghadapi situasi darurat di lapangan."
    },
    {
      "code": "LAT27-PPPK-SOS-036",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Disiplin & Integritas",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Saat saya menghadiri pernikahan seorang kerabat dari luar kota bersamaan dengan itu ada tugas kantor, sedangkan minggu lalu saya sudah membolos, saya akan ....",
      "options": [
        {
          "id": "A",
          "text": "mempersiapkan diri sejak awal dan membicarakannya dengan pimpinan untuk menyelesaikan tugas di hari lain",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "melaksanakan tugas sungguh-sungguh dan inilah kesempatan untuk memperbaiki kinerja saya",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "meminta izin tidak dapat mengikuti tugas hari ini",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "mengerjakan tugas dengan sungguh-sungguh",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Memprioritaskan kehadiran di kantor untuk menuntaskan tugas serta memperbaiki rekam disiplin sebelumnya menjaga integritas ASN.",
      "tip": "Perhatikan konteks tanggung jawab sebelumnya saat menimbang izin tidak mendesak."
    },
    {
      "code": "LAT27-PPPK-SOS-037",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "topic": "Perekat Bangsa & Keteladanan",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Saat ini banyak pertikaian karena perbedaan pandangan, pertikaian tersebut terjadi antar agama, suku, kelompok, dan golongan yang satu terhadap yang lain, yang tidak mencerminkan nilai yang terkandung dalam Pancasila. Anda adalah pengajar di sekolah dasar dan dimintai pendapat agar nilai Pancasila dapat diterima anak usia SD dengan baik, maka usulan Anda adalah ....",
      "options": [
        {
          "id": "A",
          "text": "memberikan contoh sikap-sikap yang mencerminkan nilai-nilai Pancasila",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "siswa diajak dan dilatih untuk membudayakan 3S (senyum, sapa dan salam)",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "C",
          "text": "melatih siswa untuk rajin beribadah",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "melalui pelajaran, Pendidikan Kewarganegaraan atau Pendidikan Pancasila",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Peserta didik meneladani nilai kebersamaan dan toleransi paling efektif melalui keteladanan sikap nyata pendidik setiap hari.",
      "tip": "Keteladanan konkret selalu lebih efektif dibanding nasihat teoretis semata."
    },
    {
      "code": "LAT27-PPPK-SOS-038",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Empati & Keadilan Sosial",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Siang ini Anda berkunjung ke sebuah tempat wisata. Karena hari libur, tentu saja pengunjung sangat ramai. Pada saat pembelian tiket masuk objek wisata antrian sangat panjang, kemudian Anda melihat seorang ibu hamil sedang mengantri, selang sepuluh antrian di belakang Anda. Ibu tersebut kelihatan sangat lelah ditambah lagi cuaca pada saat itu panas. Apa yang anda lakukan?",
      "options": [
        {
          "id": "A",
          "text": "Meminta ibu tersebut untuk mengambil antrian Anda",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Meminta ibu tersebut untuk berpindah ke antrian di depan Anda",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Bertukar posisi antrean dengan ibu yang terlihat lelah",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "Antri seperti biasa karena kondisi antrian sangat panjang",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Menawarkan pertukaran posisi antrean secara sukarela menunjukkan empati kepada ibu hamil tanpa mengambil hak pengantre lain di belakang.",
      "tip": "Empati yang benar tetap menghormati keadilan dan hak orang lain."
    },
    {
      "code": "LAT27-PPPK-SOS-039",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Perekat Bangsa (Toleransi)",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Ketika banyak anggota tim kerja anda yang berbeda agama dengan anda, maka anda akan ....",
      "options": [
        {
          "id": "A",
          "text": "Bersikap toleran dan menghormati mereka",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "Menjaga jarak dengan mereka",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "C",
          "text": "Waspada dalam bersikap",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "Khawatir jika ucapan anda dapat menyinggung mereka",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Peran ASN sebagai perekat bangsa menuntut sikap toleran, inklusif, dan saling menghormati antarumat beragama dalam kehidupan bermasyarakat.",
      "tip": "Junjung tinggi toleransi dan penghormatan lintas keyakinan sebagai perekat bangsa."
    },
    {
      "code": "LAT27-PPPK-SOS-040",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Kepekaan Sosial",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Karena Anda lulus ujian tahun ini, maka Anda mengadakan syukuran tadi malam dan menyisakan banyak nasi. Seharusnya Anda ....",
      "options": [
        {
          "id": "A",
          "text": "memberikan kepada tetangga",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Memberi warga miskin",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "membawa ke tempat sampah",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "membuat nasi goreng",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Distribusi bantuan sosial wajib memprioritaskan kelompok masyarakat yang paling membutuhkan agar tepat sasaran dan berkeadilan sosial.",
      "tip": "Dahulukan masyarakat kurang mampu dan paling terdampak dalam penyaluran bantuan."
    },
    {
      "code": "LAT27-PPPK-SOS-041",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Komitmen Kedinasan",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Minggu depan Anda berencana libur dengan kawan kawan Anda dan semua persiapan telah matang. Secara mendadak atasan menugaskan Anda untuk ke luar kota. Sikap anda terhadap keputusan tersebut adalah ....",
      "options": [
        {
          "id": "A",
          "text": "melaksanakan tugas tersebut dengan penuh tanggung jawab",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "tetap berlibur dengan kawan Anda",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "meminta atasan Anda untuk menjadwalkan ulang tugas ke luar kota",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "menyamakan tempat liburan Anda dengan tempat Anda dinas kantor",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Komitmen kedinasan menuntut ASN mendahulukan penyelesaian tugas resmi instansi dibanding agenda pribadi saat melaksanakan perjalanan dinas.",
      "tip": "Jangan mencampuradukkan tugas dinas negara dengan agenda wisata atau urusan pribadi."
    },
    {
      "code": "LAT27-PPPK-SOS-042",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Kepekaan terhadap Konflik",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Dalam suatu rapat pimpinan, ada sejawat yang tidak sependapat dengan usulan saya ....",
      "options": [
        {
          "id": "A",
          "text": "Dengan senang hati mempertimbangkan pendapat orang tersebut",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "Bersikeras agar usulan saya yang diterima",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Mempertimbangkan pendapat tersebut dengan melihat siapa orangnya",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "Tetap beranggapan bahwa perbedaan pendapat adalah hal yang lumrah",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        }
      ],
      "explanation": "Kepekaan terhadap konflik ditunjukkan dengan sikap aktif memfasilitasi dialog kolaboratif, bukan sekadar bersikap pasif atau memihak subjektif.",
      "tip": "Hindari bias subjektif; bangun komunikasi kolaboratif antarpihak."
    },
    {
      "code": "LAT27-PPPK-SOS-043",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Komunikasi & Keterbukaan",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Di dalam dunia kerja, Anda akan bertemu dengan orang-orang dari latar belakang yang terkadang ada orang yang cuek dan tidak mau tahu, ada juga yang sangat aktif mengkritik dan menyuarakan pendapatnya terhadap Anda. Sikap Anda adalah ....",
      "options": [
        {
          "id": "A",
          "text": "bersifat terbuka terhadap kritik atau masukan",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "bersikap acuh tak acuh terhadap mereka",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "hanya bergaul dengan rekan yang sejalan",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "melaporkannya kepada atasan setiap kali dikritik",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Keterbukaan menerima kritik dan masukan dengan kepala dingin mencerminkan kematangan komunikasi dalam tim yang beragam.",
      "tip": "Gunakan kritik sebagai bahan evaluasi objektif, bukan serangan pribadi."
    },
    {
      "code": "LAT27-PPPK-SOS-044",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Perekat Bangsa",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Anda mempunyai keluarga di luar negeri dan hari ini salah satu dari anak keluarga Anda tersebut akan liburan di Indonesia dan dititipkan di rumah Anda. Apa yang akan Anda lakukan untuk menjelaskan padanya mengenai keberagaman di Indonesia?",
      "options": [
        {
          "id": "A",
          "text": "Mengajaknya mengenal budaya dengan menceritakan sejarah di tempat-tempat yang dilewati",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Mengajak orang-orang di lingkungan buat memperkenalkan keberagaman kepada anak tersebut",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "Mengajaknya main ke tempat tempat ibadah",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "Menjadi perpanjangan tangan orang tua untuk mengajarinya tentang keberagaman",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        }
      ],
      "explanation": "Penguatan nilai kebangsaan paling berdampak saat memadukan peran pendampingan aktif dengan keteladanan nyata dalam keseharian.",
      "tip": "Pembiasaan dalam tindakan sehari-hari lebih kuat daripada sekadar nasihat lisan."
    },
    {
      "code": "LAT27-PPPK-SOS-045",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Pelayanan Publik & Empati",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Ketika Anda menghadapi pelanggan yang terlihat kesulitan mengisi formulir, maka tindakan Anda adalah ....",
      "options": [
        {
          "id": "A",
          "text": "mengijinkannya untuk membawa pulang untuk diisi dirumah",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "bersabar menunggunya sampai dapat mengisi formulir tersebut",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "Membantu menjelaskan pengisian formulir dengan ramah",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "memintanya membaca petunjuk pengisian sendiri",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Standar pelayanan publik prima menuntut bantuan langsung yang ramah dan solutif agar kebutuhan warga terselesaikan tuntas di tempat.",
      "tip": "Bantu warga secara aktif dan ramah tanpa membiarkan pemohon kebingungan."
    },
    {
      "code": "LAT27-PPPK-WAW-046",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Integritas & Etos Kerja",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Jika Anda sudah tidak memiliki pekerjaan apa pun di kantor, maka Anda akan ....",
      "options": [
        {
          "id": "A",
          "text": "bersantai-santai hingga datang pekerjaan selanjutnya",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "B",
          "text": "Sulit bersantai karena pekerjaan menumpuk",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "meminta izin pulang lebih awal",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "membantu rekan kerja yang membutuhkan",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        }
      ],
      "explanation": "Etos kerja proaktif dan kesadaran meningkatkan mutu pelayanan secara berkelanjutan mencerminkan integritas ASN yang siap mengabdi.",
      "tip": "Wawancara PPPK menilai integritas, kejujuran, dan dorongan peningkatan mutu (skala 1–4)."
    },
    {
      "code": "LAT27-PPPK-WAW-047",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Kematangan Emosi & Moralitas",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Jika ada rekan kerja saya yang berbuat jahat kepada saya, maka saya ....",
      "options": [
        {
          "id": "A",
          "text": "memukulnya",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "membalas balik perbuatannya",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "memakluminya",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "memaafkannya dan tetap bersikap profesional",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        }
      ],
      "explanation": "Kematangan emosi dan moralitas ditunjukkan dengan memaafkan, menjaga profesionalisme kerja, dan tidak membalas dengan tindakan merugikan.",
      "tip": "Pilih respons yang dewasa secara emosional dan bebas dari unsur dendam."
    },
    {
      "code": "LAT27-PPPK-WAW-048",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Solidaritas & Moralitas",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Anda berencana untuk mengambil sisa cuti, tetapi tiba-tiba rekan Anda meminta Anda agar membatalkan cutinya, karena rekan Anda ingin menjenguk keluarganya yang sakit di luar kota. Reaksi yang Anda berikan pada kejadian tersebut adalah ....",
      "options": [
        {
          "id": "A",
          "text": "menunda cuti",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "tetap cuti",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "meminta rekan lain menggantikannya",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "menolak mentah-mentah permintaannya",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Menunjukkan empati terhadap kondisi darurat keluarga rekan sekaligus memastikan kelancaran tugas layanan mencerminkan solidaritas profesional.",
      "tip": "Padukan empati terhadap rekan dengan tanggung jawab kelancaran layanan."
    },
    {
      "code": "LAT27-PPPK-WAW-049",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Motivasi & Pengabdian",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Apa yang paling menarik dari pekerjaan yang Anda lamar ini?",
      "options": [
        {
          "id": "A",
          "text": "Pegawainya didukung untuk melanjutkan pendidikan pada tingkatan yang lebih tinggi",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Memberikan ruang bagi pengalaman saya untuk berkarya lebih besar",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "Gaji dan tunjangan yang cukup besar sesuai prosedur yang berlaku",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "Jam kerja yang santai dan tidak mengikat",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Motivasi pengabdian yang sehat berfokus pada kontribusi nyata dan manfaat karya bagi instansi serta masyarakat, bukan fasilitas semata.",
      "tip": "Utamakan orientasi kontribusi dan pengabdian publik dibanding motivasi materi semata."
    },
    {
      "code": "LAT27-PPPK-WAW-050",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Profesionalisme & Integritas",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Saat diterima nanti, hal apa yang menjadi prioritas Anda?",
      "options": [
        {
          "id": "A",
          "text": "Menguasai dan menjadi ahli pada bidang yang saya kerjakan",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "Mulai merancang bisnis sampingan sesuai dengan modal dari gaji yang saya terima",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Berkenalan dengan pejabat tinggi agar mudah naik jabatan",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Menikmati status baru sebagai ASN",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Prioritas awal seorang ASN profesional adalah menguasai kompetensi inti jabatan agar mampu memberikan kinerja terukur sesuai tugas fungsi.",
      "tip": "Fokus pada penguasaan kompetensi inti jabatan saat menjawab prioritas kerja."
    },
    {
      "code": "LAT27-PPPK-WAW-051",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Komitmen & Visi ASN",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Apa visi dan tujuan Anda beberapa tahun kedepan?",
      "options": [
        {
          "id": "A",
          "text": "Menjadi ASN profesional dan ahli di bidangnya",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "Sudah resign dan bekerja pada perusahaan multinasional",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Memiliki jabatan yang tinggi tanpa harus bekerja keras",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Memiliki penghasilan pasif yang besar di luar instansi",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Komitmen dan visi ASN yang kuat menegaskan loyalitas jangka panjang terhadap pengabdian negara dan peningkatan profesionalisme diri.",
      "tip": "Selaraskan visi pribadi dengan penguatan profesionalisme dan loyalitas ASN."
    },
    {
      "code": "LAT27-PPPK-WAW-052",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Moralitas & Makna Kerja",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Apa arti bekerja untuk Anda?",
      "options": [
        {
          "id": "A",
          "text": "Mendapatkan uang untuk keberlangsungan hidup sehari-hari",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Sarana nafkah agar mandiri secara ekonomi",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "Agar tidak malu jika menjadi pengangguran",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "Mengisi waktu luang saja",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Memaknai pekerjaan sebagai amanah yang dijalankan secara mandiri dan bertanggung jawab menunjukkan integritas moral yang kokoh.",
      "tip": "Hindari memandang pekerjaan sebatas simbol status atau keuntungan materi."
    },
    {
      "code": "LAT27-PPPK-WAW-053",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Integritas Antikorupsi",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Apa pendapat Anda tentang korupsi?",
      "options": [
        {
          "id": "A",
          "text": "Lakukan saja jika dipaksa dan diancam",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Sama sekali tidak diperbolehkan dalam dinas",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "Boleh saja asalkan atasan juga melakukannya",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "D",
          "text": "Boleh dalam jumlah kecil jika sangat membutuhkan",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Sikap antikorupsi dan penolakan terhadap gratifikasi bersifat mutlak tanpa pengecualian dalam menjalankan pelayanan publik.",
      "tip": "Pegangan utama integritas wawancara: zero tolerance terhadap korupsi dan suap."
    },
    {
      "code": "LAT27-PPPK-WAW-054",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Komitmen & Kejujuran",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Berapa lama waktu yang Anda butuhkan untuk memberikan kontribusi berarti untuk negara ini?",
      "options": [
        {
          "id": "A",
          "text": "Setelah saya mengetahui proses bisnis bidang yang saya kerjakan",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Jika saya naik jabatan, saya akan bekerja dengan lebih baik lagi",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Saya tidak dapat menjamin waktunya, namun saya akan selalu memberikan hal terbaik",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "Jika rekan kerja saya bekerja dengan baik, maka saya juga akan bekerja lebih baik",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Kejujuran dan komitmen bekerja tanpa syarat mencerminkan ketulusan pengabdian ASN dalam situasi kerja apa pun.",
      "tip": "Hindari jawaban yang menggantungkan dedikasi pada promosi jabatan atau imbalan tambahan."
    },
    {
      "code": "LAT27-PPPK-WAW-055",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Loyalitas & Penguasaan Kerja",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Apa yang akan Anda lakukan jika suatu saat Anda jenuh dengan pekerjaan di bidang pemerintahan ini?",
      "options": [
        {
          "id": "A",
          "text": "Resign dan mencari kehidupan yang lebih dengan dengan baik",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "B",
          "text": "Meminta kepada atasan untuk dipindahkan ke bidang lain",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "C",
          "text": "Mencari langkah-langkah yang efisien agar pekerjaan saya lebih cepat selesai",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Memastikan keahlian kerja sehingga tidak merasa jenuh di lingkungan kerja",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        }
      ],
      "explanation": "Loyalitas jangka panjang ditunjukkan dengan mengatasi kejenuhan kerja melalui inovasi dan pendalaman keahlian bidang tugas.",
      "tip": "Komitmen pengabdian jangka panjang selalu lebih baik daripada memilih pindah atau berhenti."
    },
    {
      "code": "LAT27-PPPK-WAW-056",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Kematangan Emosi",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Bagaimana Anda menghadapi kritik yang disampaikan kepada Anda?",
      "options": [
        {
          "id": "A",
          "text": "Tetap tenang",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "Menanyakan solusi atas kritikannya",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "C",
          "text": "Mengkritiknya kembali dengan kesalahan yang pernah diperbuatnya",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "Mencerna kritikan dengan baik",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        }
      ],
      "explanation": "Kematangan emosi tampak ketika seseorang menerima kritik secara objektif dan menjadikannya bahan evaluasi perbaikan diri.",
      "tip": "Terima dan cerna kritik terlebih dahulu secara tenang sebelum merespons."
    },
    {
      "code": "LAT27-PPPK-WAW-057",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Ketangguhan & Kejujuran",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Apakah Anda pernah merasa gagal?",
      "options": [
        {
          "id": "A",
          "text": "Saya gagal setiap kali saya tidak menguasai hal yang saya kerjakan",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "B",
          "text": "Dalam ujian ini saya merasa akan gagal karena peserta lainnya terlihat hebat",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Pernah, namun saya belajar dari kesalahan yang saya buat, lalu mencobanya kembali",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "D",
          "text": "Saya merasa gagal setiap hari karena belum bisa mempunyai pekerjaan tetap",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Ketangguhan dan kejujuran tercermin dalam kesediaan mengakui kekurangan sambil terus belajar memperbaiki kinerja (growth mindset).",
      "tip": "Hindari sikap putus asa atau menyerah; tonjolkan komitmen belajar dari kesalahan."
    },
    {
      "code": "LAT27-PPPK-WAW-058",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Tanggung Jawab & Integritas",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Apabila Anda mendapat beban pekerjaan yang lebih banyak dibandingkan dengan rekan kerja Anda, apa yang akan Anda lakukan?",
      "options": [
        {
          "id": "A",
          "text": "Meminta teman kerja untuk membantu saya mengerjakannya",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "Menyelesaikan pekerjaannya dengan baik sampai selesai",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "Hanya mengerjakan sebagian saja",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "Meminta kepada atasan untuk membagi pekerjaan secara adil",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        }
      ],
      "explanation": "Tanggung jawab profesional menuntut ASN menuntaskan amanah tugas yang telah diberikan dengan tuntas sebelum mengeluhkan beban kerja.",
      "tip": "Selesaikan tanggung jawab yang telah dipercayakan sebelum menyampaikan keluhan."
    },
    {
      "code": "LAT27-PPPK-MAN-059",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Integritas & Etika Kerja",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Ketika atasan Anda memberikan tugas yang bertentangan dengan peraturan yang berlaku, sikap Anda adalah ....",
      "options": [
        {
          "id": "A",
          "text": "Tetap melaksanakannya karena takut dimarahi atasan",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "Menolak secara sopan sambil menjelaskan aturan",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "Melaksanakannya diam-diam agar tidak diketahui orang lain",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "D",
          "text": "Meminta rekan lain yang melaksanakannya",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        }
      ],
      "explanation": "Menolak dengan sopan sembari merujuk aturan yang berlaku mencerminkan integritas dan komunikasi profesional.",
      "tip": "Loyalitas ASN adalah kepada hukum dan aturan, bukan pelanggaran."
    },
    {
      "code": "LAT27-PPPK-SOS-060",
      "category": "TKP",
      "subTrack": "SOSIOKULTURAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Perekat Bangsa",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Anda ditugaskan di daerah terpencil dengan budaya yang sangat berbeda dari daerah asal Anda. Sikap Anda adalah ....",
      "options": [
        {
          "id": "A",
          "text": "Menghargai dan mempelajari budaya setempat agar mudah beradaptasi",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "B",
          "text": "Tetap mempertahankan kebiasaan daerah asal tanpa mau menyesuaikan diri",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "C",
          "text": "Hanya bergaul dengan pendatang yang sedaerah",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Bersikap acuh tak acuh terhadap tradisi setempat",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Keterbukaan mempelajari dan menghormati budaya lokal memperkuat peran ASN sebagai perekat bangsa.",
      "tip": "Adaptif dan inklusif adalah ciri utama skor tinggi sosiokultural."
    },
    {
      "code": "LAT27-PPPK-WAW-061",
      "category": "TKP",
      "subTrack": "WAWANCARA",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Integritas & Moralitas",
      "regulationRef": "KepmenPANRB No. 347/2024",
      "difficulty": "HOTS",
      "stem": "Menurut Anda, apa itu kegagalan?",
      "options": [
        {
          "id": "A",
          "text": "Akhir dari segalanya sehingga tidak perlu mencoba lagi",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        },
        {
          "id": "B",
          "text": "Pelajaran berharga untuk memperbaiki diri ke depannya",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "Bukti bahwa saya tidak memiliki kemampuan",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Kesalahan yang disebabkan oleh orang lain",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        }
      ],
      "explanation": "Memandang kegagalan sebagai pelajaran berharga untuk perbaikan diri menunjukkan ketangguhan mental dan sikap positif ASN.",
      "tip": "Hindari menyalahkan orang lain; fokus pada evaluasi dan perbaikan berkelanjutan."
    },
    {
      "code": "LAT27-PPPK-MAN-062",
      "category": "TKP",
      "subTrack": "MANAJERIAL",
      "examTrack": "PPPK",
      "testTrack": "PPPK_NONGURU_TEKNIS",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "PPPK_KOMPETENSI_UMUM",
      "topic": "Pelayanan Publik",
      "regulationRef": "PermenPANRB No. 38/2017",
      "difficulty": "HOTS",
      "stem": "Seorang warga mengeluh dengan nada tinggi karena antrean layanan yang terlalu lama. Sikap Anda adalah ....",
      "options": [
        {
          "id": "A",
          "text": "Ikut memarahinya agar ia tahu betapa sulitnya pekerjaan saya",
          "score": 1,
          "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
        },
        {
          "id": "B",
          "text": "Mendengar tenang, meminta maaf, lalu memberi solusi",
          "score": 4,
          "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
        },
        {
          "id": "C",
          "text": "Memintanya pindah ke loket lain",
          "score": 3,
          "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
        },
        {
          "id": "D",
          "text": "Menjelaskan dengan nada tinggi bahwa sistem sedang bermasalah",
          "score": 2,
          "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
        }
      ],
      "explanation": "Mendengarkan secara tenang, menyampaikan permohonan maaf, dan menawarkan solusi adalah standar pelayanan publik prima.",
      "tip": "Tetap tenang dan berorientasi solusi saat menghadapi komplain."
    }
  ];
