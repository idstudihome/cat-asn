import type { Question } from '../types';

/**
 * Bank Soal Simulasi Resmi CAT PPPK Guru 2027 · Paket B (145 Soal):
 * - 90 Kompetensi Teknis (SJT Pedagogik · 5 Opsi · Bobot Gradasi 1–5)
 * - 25 Kompetensi Manajerial (4 Opsi · Bobot Gradasi 1–4)
 * - 20 Kompetensi Sosial Kultural (4 Opsi · Bobot Gradasi 1–4)
 * - 10 Wawancara CAT (4 Opsi · Bobot Gradasi 1–4 · Blok 2 Terkunci)
 */
export const PPPK_GURU_2027_PAKET_B: Question[] = [
  {
    "code": "PPPK27B-GURU-TEK-001",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 1 - Hierarki Konsep & Penguatan Prasyarat Geometri/Aljabar (Butir 1-6)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Ketika akan mengajarkan materi luas permukaan bangun ruang atau struktur kalimat majemuk bertingkat, hasil pengecekan awal menunjukkan hampir separuh kelas belum mantap membedakan bangun datar dasar/klausa inti. Tindakan paling tepat secara keilmuan dan pedagogik adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyediakan kegiatan jembatan singkat berbasis visual-konkret untuk memulihkan konsep prasyarat bagi kelompok yang belum mantap, sambil memberi tantangan eksplorasi terarah bagi kelompok yang sudah siap sebelum menyatukan kelas pada konsep utama",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Melanjutkan langsung ke materi utama sesuai buku teks agar target jumlah bab per semester tidak meleset",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "C",
        "text": "Membagikan lembar ringkasan definisi konsep prasyarat agar dibaca sendiri oleh siswa sambil pelajaran inti tetap berjalan cepat",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Menyuruh siswa yang belum menguasai prasyarat menyalin ulang rumus atau definisi dari buku catatan temannya",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Mengulang seluruh materi kelas sebelumnya selama dua pertemuan penuh untuk seluruh kelas tanpa membedakan kesiapan murid",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "Penguasaan hierarki konsep menuntut ketuntasan prasyarat sebelum konsep lanjutan; jembatan terfokus berbasis kesiapan menjaga keutuhan belajar semua kelompok siswa.",
    "tip": "Jembatani prasyarat secara konkret & terfokus tanpa menahan laju kelompok yang sudah siap."
  },
  {
    "code": "PPPK27B-GURU-TEK-002",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 1 - Meluruskan Miskonsepsi Sains/Sosial Berbasis Bukti (Butir 1-6)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Dalam pelajaran IPA atau IPS, banyak siswa meyakini miskonsepsi bahwa tumbuhan memperoleh sebagian besar massanya dari tanah atau bahwa inflasi semata-mata berarti harga semua barang selalu naik serempak tanpa sebab moneter/pasokan. Cara paling efektif meluruskan miskonsepsi tersebut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Langsung menyatakan pendapat siswa salah total dan melarang mereka memakai logika sehari-hari di kelas",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Menggali alasan awal siswa, menghadirkan data eksperimen/fenomena pembanding yang memicu konflik kognitif, lalu membimbing siswa membangun penjelasan ilmiah yang tepat berdasarkan bukti",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Membiarkan pemahaman keliru tersebut selama mereka mampu menjawab soal pilihan ganda di lembar kerja",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "D",
        "text": "Menunjukkan kutipan definisi resmi di buku paket lalu meminta siswa menghafalkannya agar tidak keliru saat ulangan",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Menjelaskan teori yang benar secara runtut di papan tulis dan meminta siswa membandingkannya dengan catatan mereka",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "Perubahan konseptual (conceptual change) hanya bertahan lama bila siswa menyadari ketidakcocokan konsepsi awalnya melalui bukti dan merekonstruksi konsep baru secara aktif.",
    "tip": "Gali konsepsi awal -> hadirkan bukti pembanding (konflik kognitif) -> konstruksi konsep ilmiah."
  },
  {
    "code": "PPPK27B-GURU-TEK-003",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 1 - Integrasi Lintas Disiplin dalam Fenomena Nyata (Butir 1-6)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Saat merancang pembelajaran bertema ketahanan pangan lokal atau kesehatan masyarakat di sekolah, bagaimana cara terbaik menunjukkan keterkaitan antarkonsep lintas disiplin tanpa mengaburkan esensi mata pelajaran Anda?",
    "options": [
      {
        "id": "A",
        "text": "Memisahkan mata pelajaran secara ketat dan melarang siswa mengaitkannya dengan fenomena ekonomi atau lingkungan sekitar",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Meminta siswa membaca artikel berita bebas di rumah tanpa panduan keterkaitan dengan konsep pelajaran",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Menjadikan konsep inti mata pelajaran Anda sebagai lensa analisis utama terhadap kasus lokal tersebut, lalu menautkannya secara terstruktur dengan data numerasi, literasi bacaan, dan dampak sosial yang relevan",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Mengajarkan seluruh mata pelajaran lain secara melebur hingga tujuan utama mata pelajaran sendiri tidak lagi jelas",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Menambahkan satu kotak info singkat tentang mata pelajaran lain di halaman terakhir lembar kerja siswa",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "Keterkaitan antarkonsep bermakna menjaga ketajaman konsep inti bidang studi sambil membuka jendela koneksi autentik dengan disiplin lain.",
    "tip": "Pertahankan konsep inti bidang studi sebagai pusat, lalu tautkan secara terstruktur ke konteks lintas disiplin."
  },
  {
    "code": "PPPK27B-GURU-TEK-004",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 1 - Kurasi Bahan Ajar & Akurasi Ilmiah (Butir 1-6)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Anda menemukan video animasi berdurasi pendek yang sangat menarik untuk menjelaskan konsep pelajaran, tetapi salah satu istilah ilmiah dan grafik di dalamnya mengandung kekeliruan fatal. Keputusan profesional Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menghentikan penggunaan seluruh media video dan kembali membacakan buku teks secara monoton",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Tetap menayangkan video tersebut lalu menyebutkan secara singkat di akhir sesi bahwa ada sedikit kesalahan grafik",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Menayangkan video apa adanya karena tampilannya sangat disukai siswa dan kesalahan dianggap detail kecil",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Mencari media rujukan lain yang akurat secara ilmiah atau memanfaatkan potongan animasi tersebut secara kritis dengan mengajak siswa mengidentifikasi dan mengoreksi kekeliruan data di dalamnya",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Meminta siswa membuat rangkuman dari video keliru tersebut sebagai tugas rumah",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Akurasi keilmuan tidak boleh dikorbankan demi daya tarik visual; bila media cacat dipakai, wajib dibingkai sebagai latihan analisis kritis untuk meluruskan kesalahan.",
    "tip": "Akurasi substansi keilmuan mutlak; koreksi atau ganti media yang mengandung miskonsepsi."
  },
  {
    "code": "PPPK27B-GURU-TEK-005",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 1 - Penguatan Literasi Informasi & Teks Multimodal (Butir 1-6)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Hasil evaluasi sekolah menunjukkan siswa lancar membaca teks naratif, tetapi lemah saat menafsirkan infografis dan teks informasional kompleks. Strategi penguatan literasi bidang studi paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyerahkan pembinaan membaca infografis sepenuhnya kepada guru Bahasa Indonesia",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Menambah jam membaca novel fiksi selama 15 menit setiap pagi tanpa menyentuh teks informasional",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Menghilangkan soal berbasis infografis dari ujian sekolah agar rata-rata nilai meningkat",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "D",
        "text": "Menyederhanakan semua grafik menjadi teks pendek satu kalimat agar siswa tidak kesulitan",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Membiasakan siswa membedah infografis dan teks informasional bidang studi melalui pertanyaan interpretasi, perbandingan data, dan verifikasi klaim secara rutin dalam pembelajaran",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Literasi multimodal (teks, tabel, infografis) harus dilatihkan lintas bidang studi melalui pertanyaan interpretasi dan evaluasi informasi berbasis bukti.",
    "tip": "Latih teks informasional & infografis secara rutin di semua mapel, bukan hanya Bahasa Indonesia."
  },
  {
    "code": "PPPK27B-GURU-TEK-006",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 1 - Pengurutan Progresi Konsep dari Sederhana ke Kompleks (Butir 1-6)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Dalam menyusun urutan bahan ajar untuk satu semester pada fase yang Anda ampu, prinsip perancangan alur konsep yang paling tepat agar tidak terjadi lompatan kognitif terlalu tajam adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengurutkan konsep secara spiral dan progresif dari fenomena konkret-familiar menuju abstrak-kompleks dengan memeriksa prasyarat antartopik secara sistematis",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Mendahulukan topik yang paling sulit di awal semester agar materi akhir semester lebih santai",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Menggabungkan tiga bab besar sekaligus dalam satu pekan agar cepat memasuki masa latihan soal ujian",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "D",
        "text": "Mengikuti urutan daftar isi buku teks terbitan lama meskipun tidak selaras dengan karakteristik siswa saat ini",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Memilih urutan topik secara acak setiap pekan menyesuaikan suasana hati kelas",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Struktur kurikulum spiral/progresif menjamin setiap konsep baru berdiri di atas fondasi konsep sebelumnya sesuai perkembangan kognitif siswa.",
    "tip": "Alur konsep terbaik = konkret/sederhana -> abstrak/kompleks dengan prasyarat terjaga."
  },
  {
    "code": "PPPK27B-GURU-TEK-007",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 1 - Penguasaan Representasi Ganda Bidang Studi (Butir 1-6)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Beberapa siswa masih bingung memahami hubungan antara persamaan matematis, grafik fungsi, atau alur peristiwa sejarah ketika hanya disajikan lewat satu bentuk penjelasan. Cara penguasaan materi yang paling membantu pemahaman mendalam adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyuruh siswa menghafal salah satu bentuk representasi yang paling sering keluar di ujian",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "B",
        "text": "Menyajikan dan melatih siswa menerjemahkan satu konsep inti ke berbagai representasi (verbal, tabel/diagram, simbol, dan contoh konkret) serta menjelaskan keterhubungannya",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Memberikan lebih banyak soal rutin dengan pola simbol yang persis sama",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Melewati representasi grafik karena dianggap terlalu sulit bagi sebagian besar siswa",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Mengulang penjelasan verbal yang sama dengan volume suara lebih keras dan tempo lebih lambat",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "Penguasaan materi mendalam ditandai kemampuan menerjemahkan antar-representasi (multiple representations) sehingga konsep tidak terpaku pada hafalan satu format.",
    "tip": "Representasi ganda (konkret <-> visual/tabel <-> simbol <-> verbal) memperdalam pemahaman konsep."
  },
  {
    "code": "PPPK27B-GURU-TEK-008",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 1 - Penalaran Numerasi dalam Pengambilan Keputusan Harian (Butir 1-6)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Untuk melatih kemampuan numerasi kontekstual siswa, rancangan tugas bidang studi yang paling autentik dan menantang penalaran kuantitatif adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memberikan 40 soal operasi hitung mekanis tanpa konteks cerita untuk diselesaikan dalam 15 menit",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Memberikan soal perhitungan abstrak dari jenjang dua tingkat di atas kelas mereka",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Menugaskan siswa membandingkan beberapa paket kebutuhan kegiatan kelas/kantin berdasarkan data harga, porsi, dan kandungan gizi/manfaat lalu mempertahankan pilihan terbaik secara rasional",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Meminta siswa menebak jawaban perkiraan tanpa perlu menunjukkan dasar perhitungan atau data",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Menyuruh siswa menyalin tabel statistik dari buku paket ke buku tulis tanpa analisis",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Numerasi autentik mengaitkan penalaran bilangan, proporsi, dan data dengan pengambilan keputusan nyata yang dapat dipertanggungjawabkan.",
    "tip": "Numerasi bermakna = mengolah data nyata untuk mengambil keputusan beralasan."
  },
  {
    "code": "PPPK27B-GURU-TEK-009",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 1 - Menjawab Pertanyaan Kritis Murid di Luar Rencana Ajar (Butir 1-6)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Di tengah pelajaran, seorang siswa mengajukan pertanyaan ilmiah yang sangat tajam dan relevan dengan topik, tetapi Anda belum yakin 100% atas data rinciannya saat itu. Sikap profesional dan jujur secara akademik adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyuruh siswa mencari sendiri jawabannya tanpa pernah dibahas atau diverifikasi lagi di kelas",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Mengarang jawaban yang terdengar meyakinkan saat itu juga agar tidak tampak kurang menguasai materi",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Mengalihkan pertanyaan tersebut ke hal lain dan berpura-pura tidak mendengarnya agar wibawa guru terjaga",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Mengapresiasi pertanyaan kritis siswa, mengakui secara jujur bahwa Anda perlu memverifikasi data pastinya, mengajak kelas merumuskan cara mengeceknya di sumber kredibel, dan menuntaskan jawabannya bersama pada pertemuan berikutnya",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Menegur siswa tersebut karena dianggap bertanya di luar halaman buku paket yang sedang dibahas",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Kejujuran intelektual dan pemodelan cara memverifikasi ilmu adalah teladan kompetensi profesional sekaligus membangun budaya ingin tahu siswa.",
    "tip": "Jujur intelektual + apresiasi rasa ingin tahu + verifikasi bersama sumber kredibel = skor 5."
  },
  {
    "code": "PPPK27B-GURU-TEK-010",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 1 - Memilih Contoh dan Non-Contoh Konsep (Butir 1-6)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Siswa sering tertukar membedakan dua konsep yang mirip (misalnya perpindahan vs jarak, fakta vs opini, atau perubahan fisika vs kimia). Strategi pengajaran konsep yang paling efektif memperjelas batas kedua konsep tersebut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memberikan hukuman menulis ulang definisi bagi siswa yang masih tertukar saat kuis",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Menghindari perbandingan kedua konsep agar siswa tidak semakin bingung",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Meminta siswa menghafalkan satu contoh saja dari buku paket untuk masing-masing konsep",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Membacakan definisi kamus kedua istilah secara berulang di awal dan akhir pertemuan",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Menyajikan pasangan contoh dan bukan-contoh (examples & non-examples) yang kontras dari kasus nyata, lalu membimbing siswa mengidentifikasi ciri pembeda esensialnya sendiri",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Penggunaan contoh dan non-contoh yang kontras membantu siswa mengekstrak atribut kritis (critical attributes) yang membedakan dua konsep berdekatan.",
    "tip": "Strategi pemantapan konsep: padukan contoh + non-contoh (kasus kontras) -> siswa temukan ciri pembeda."
  },
  {
    "code": "PPPK27B-GURU-TEK-011",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Teori Belajar Konstruktivisme & Penemuan Terbimbing (Butir 7-9)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Dalam pandangan konstruktivisme (Piaget & Vygotsky), pengetahuan tidak sekadar dipindahkan dari guru ke kepala siswa. Implikasi paling akurat dari teori ini dalam merancang aktivitas inti di kelas adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Merancang situasi eksplorasi, dialog sejawat, dan refleksi terbimbing sehingga siswa aktif membangun sendiri hubungan antarkonsep berdasarkan pengalaman awal dan bukti pengamatan",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Meminta siswa menghafal definisi teoretis sebelum pernah melihat fenomena atau contohnya",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Memberikan lembar rangkuman lengkap untuk disalin ulang persis oleh siswa sebelum mengerjakan tes",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Membiarkan siswa belajar bebas tanpa tujuan maupun bimbingan guru sama sekali sejak awal hingga akhir jam",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Menyampaikan ceramah rinci dari menit pertama sampai menit terakhir agar tidak ada konsep yang terlewat",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Konstruktivisme yang efektif adalah penemuan terbimbing (guided discovery) berbasis pengalaman awal dan interaksi sosial, bukan pelepasan total tanpa arah (unguided) maupun ceramah pasif.",
    "tip": "Konstruktivisme = eksplorasi aktif + interaksi sosial + bimbingan/scaffolding terarah."
  },
  {
    "code": "PPPK27B-GURU-TEK-012",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Teori Ausubel: Subsumsi & Diferensiasi Progresif (Butir 7)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Menerapkan prinsip diferensiasi progresif David Ausubel dalam menjelaskan klasifikasi ekosistem atau struktur pemerintahan, urutan penyajian materi yang paling sesuai adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Langsung memberikan ujian pengelompokan sebelum konsep umum diperkenalkan",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Memperkenalkan konsep payung yang paling umum dan inklusif terlebih dahulu melalui peta pengantar, kemudian menguraikannya secara bertahap menuju subkonsep spesifik beserta contoh konkretnya",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Meminta siswa menghafal seluruh istilah bagian terkecil dulu sebelum mengetahui fungsi sistem besarnya",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Menyajikan puluhan detail fakta kecil secara acak tanpa pernah menunjukkan gambaran kerangka besarnya",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Membaca daftar glosarium dari huruf A sampai Z secara berurutan",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Diferensiasi progresif (Ausubel) bergerak dari gagasan paling umum/inklusif ke rincian spesifik agar konsep baru terjangkar rapi pada struktur kognitif siswa.",
    "tip": "Ausubel = dari konsep payung umum/inklusif -> rincian spesifik (terjangkar bermakna)."
  },
  {
    "code": "PPPK27B-GURU-TEK-013",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Teori Gagne: Umpan Balik & Retensi-Transfer (Butir 8)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Pada tahap akhir 9 Peristiwa Belajar Robert Gagne (peristiwa ke-7, ke-8, dan ke-9), setelah siswa mempraktikkan unjuk kerja (eliciting performance), rangkaian tindakan guru yang paling lengkap untuk menjamin penguasaan jangka panjang adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Langsung menutup buku pelajaran begitu siswa selesai mengerjakan satu contoh soal tanpa evaluasi",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Hanya menuliskan nilai angka akhir pada buku absen tanpa memberi umpan balik maupun latihan penerapan baru",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Memberikan umpan balik korektif-konstruktif segera, menilai ketercapaian kinerja terhadap tujuan belajar, serta menyediakan latihan aplikasi pada konteks baru untuk memperkuat retensi dan transfer",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Memberikan pekerjaan rumah berupa menyalin ulang halaman buku teks",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Segera berpindah ke bab berikutnya tanpa memastikan apakah siswa benar-benar menguasai keterampilan tadi",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Tiga peristiwa terakhir Gagne: (7) Provide feedback, (8) Assess performance, dan (9) Enhance retention and transfer.",
    "tip": "Tutup siklus Gagne dengan: Umpan Balik -> Penilaian Kinerja -> Penguatan Retensi & Transfer."
  },
  {
    "code": "PPPK27B-GURU-TEK-014",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Tahap Praoperasional Piaget / PAUD-SD Awal (Butir 9 & 11)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Siswa kelas rendah (usia 6–7 tahun) masih berada di peralihan tahap praoperasional menuju operasional konkret menurut Piaget, yang masih kuat sifat egosentris dan berpikir simbolik konkret. Pendekatan belajar yang paling sesuai untuk mereka adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memberikan penjelasan abstrak berbasis rumus simbolik panjang di papan tulis selama 60 menit",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Menugaskan penulisan esai argumentatif 500 kata mengenai isu kebijakan publik",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Meminta mereka menyimak ceramah satu arah tanpa media visual sama sekali",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "D",
        "text": "Menggunakan cerita bergambar, bermain peran, benda nyata yang dapat disentuh, serta instruksi singkat satu langkah demi satu langkah dengan suasana hangat",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Mewajibkan duduk diam kaku tanpa aktivitas gerak maupun alat peraga sepanjang hari",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Anak usia transisi praoperasional–operasional konkret membutuhkan pengalaman konkret, permainan edukatif bermakna, visual kaya, dan instruksi bertahap sederhana.",
    "tip": "Usia awal (PAUD/SD rendah) = konkret, visual, bermain bermakna, instruksi singkat bertahap."
  },
  {
    "code": "PPPK27B-GURU-TEK-015",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Teori Belajar Sosial Bandura / Modeling (Butir 7-9)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Menurut teori belajar sosial Albert Bandura, peserta didik banyak belajar perilaku, sikap, dan strategi berpikir melalui pengamatan terhadap model (observational learning). Praktik kelas yang paling mencerminkan teori Bandura adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Guru menegur siswa yang tidak ramah namun dirinya sendiri sering berbicara dengan nada membentak",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Guru hanya menyampaikan ceramah larangan berbuat curang sambil sesekali datang terlambat ke kelas",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Guru menempelkan aturan tertulis di dinding tanpa pernah mempraktikkannya dalam keseharian",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "D",
        "text": "Guru meminta siswa menemukan sendiri tata cara eksperimen aman tanpa pernah memberi contoh pemodelan",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Guru mendemonstrasikan secara terbuka cara berpikir langkah demi langkah (think-aloud) dan perilaku sopan saat berdiskusi, lalu memberi ruang siswa meniru, mempraktikkan, dan mendapat penguatan positif",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Bandura menekankan 4 proses modeling (perhatian, retensi, reproduksi, motivasi) dan konsistensi keteladanan model; ucapan tanpa keteladanan tidak efektif membentuk perilaku.",
    "tip": "Bandura = keteladanan nyata + think-aloud modeling + praktik & penguatan positif."
  },
  {
    "code": "PPPK27B-GURU-TEK-016",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Karakteristik ABK Hambatan Komunikasi / Spektrum Autisme Ringan (Butir 10)",
    "regulationRef": "Surat MenPANRB B/5457/2024; PP No. 13/2020",
    "difficulty": "HOTS",
    "stem": "Di kelas reguler Anda terdapat seorang siswa dengan spektrum autisme ringan yang sangat cemas bila jadwal kelas berubah mendadak dan sensitif terhadap suara bising berlebihan. Akomodasi paling tepat untuk mendukung kenyamanannya belajar adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyediakan jadwal visual terstruktur, memberi pemberitahuan lebih awal sebelum transisi/perubahan aktivitas, menyediakan sudut tenang (calm corner) bila terjadi kelebihan stimulus, dan bekerja sama dengan orang tua serta GPK",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Membiarkannya berada di tengah keramaian bising agar sensibilitas sensoriknya hilang sendiri",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Mengisolasinya terus-menerus di ruang terpisah sehingga tidak pernah berinteraksi dengan teman sekelas",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Mengubah susunan kegiatan secara acak setiap hari agar siswa tersebut cepat terbiasa menghadapi kejutan",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Menuntutnya melakukan kontak mata paksa setiap kali berbicara meski membuatnya semakin cemas",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Siswa spektrum autisme terbantu besar oleh prediktabilitas (jadwal visual, transisi terinformasi), manajemen beban sensorik, dan kolaborasi bersama GPK/orang tua.",
    "tip": "Dukungan autisme = jadwal visual terstruktur + pemberitahuan transisi + pengelolaan sensorik."
  },
  {
    "code": "PPPK27B-GURU-TEK-017",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Karakteristik ABK Hambatan Motorik Halus / Fisik (Butir 10)",
    "regulationRef": "Surat MenPANRB B/5457/2024; PP No. 13/2020",
    "difficulty": "HOTS",
    "stem": "Seorang peserta didik memiliki hambatan motorik halus sehingga sangat lambat dan mudah lelah saat menulis panjang dengan pulpen, padahal pemahaman konseptual dan analisisnya sangat baik. Akomodasi asesmen paling adil adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Tetap mewajibkannya menulis tangan 4 halaman penuh dalam waktu sama agar tidak tampak dibedakan",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Memberikan penyesuaian format respon (seperti mengetik dengan perangkat bantu, rekaman lisan, atau lembar jawaban terstruktur) serta tambahan waktu proporsional tanpa mengurangi kualitas kompetensi yang diukur",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Menghapus seluruh kewajiban asesmen dan memberinya nilai perkiraan saja",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Menyuruhnya menyalin lebih banyak tulisan setiap hari sebagai latihan paksa",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Memberinya nilai rendah karena hasil tulisannya tidak sempat selesai saat bel berbunyi",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Akomodasi asesmen yang adil menghilangkan hambatan akses fisik (menulis) sehingga instrumen benar-benar mengukur penguasaan kompetensi kognitif siswa, bukan kecepatan tangannya.",
    "tip": "Pisahkan hambatan fisik dari kompetensi kognitif: sesuaikan format respon & waktu secara layak."
  },
  {
    "code": "PPPK27B-GURU-TEK-018",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Karakteristik ABK Kesulitan Berhitung / Diskalkulia (Butir 10)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Seorang siswa menunjukkan kesulitan persisten dalam memahami nilai tempat bilangan dan urutan langkah perhitungan dasar (indikasi diskalkulia), meski kemampuan bahasanya sangat baik. Dukungan belajar paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Melabelinya sebagai anak yang tidak berbakat berhitung di hadapan teman-temannya",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "B",
        "text": "Mengharuskan siswa menghafal tabel perhitungan cepat di depan kelas dengan batas waktu 10 detik",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Menggunakan alat bantu manipulatif konkret (blok nilai tempat/garis bilangan), pemecahan langkah berbasis warna atau kode visual, izin memakai lembar bantu prosedural saat latihan, dan koordinasi asesmen khusus",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Memberinya soal cerita numerik dua kali lebih banyak sebagai pekerjaan rumah harian",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Membiarkannya tidak mengikuti pelajaran berhitung setiap kali jadwal tersebut berlangsung",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Intervensi diskalkulia mengandalkan representasi konkret-visual (CRA: Concrete-Representational-Abstract), pemecahan langkah terstruktur, dan dukungan tanpa tekanan waktu ekstrem.",
    "tip": "Diskalkulia = pendekatan CRA (Konkret -> Visual -> Abstrak) + kurangi tekanan waktu mekanis."
  },
  {
    "code": "PPPK27B-GURU-TEK-019",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Perkembangan Moral Kohlberg & Penalaran Etis (Butir 11)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Untuk mendorong perkembangan penalaran moral siswa melampaui sekadar takut dihukum (prakonvensional) menuju kesadaran prinsip keadilan dan kepedulian sosial (konvensional–pascakonvensional), strategi pembelajaran yang paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Hanya mengandalkan ancaman hukuman berat setiap kali aturan dilanggar tanpa menjelaskan alasan etisnya",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Melarang siswa menanyakan alasan di balik setiap aturan sekolah",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "C",
        "text": "Menyuruh siswa menghafal nomor pasal tata tertib sekolah tanpa pernah mendiskusikan maknanya",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "D",
        "text": "Mengajak siswa mendiskusikan dilema moral kontekstual sehari-hari, mempertimbangkan dampak keputusan bagi orang lain, dan merefleksikan nilai keadilan serta tanggung jawab bersama",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Memberikan imbalan uang setiap kali siswa berbuat jujur agar mau mengulanginya",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Diskusi dilema moral dan refleksi empati menaikkan tahap penalaran moral siswa dari kepatuhan karena takut hukuman menuju kesadaran nilai keadilan internal.",
    "tip": "Naikkan penalaran moral lewat diskusi dilema nyata & refleksi empati, bukan sekadar ancaman."
  },
  {
    "code": "PPPK27B-GURU-TEK-020",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Kesiapan Belajar & Latar Belakang Sosial-Budaya (Butir 11-12)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Di awal tahun ajaran, Anda menerima kelas baru dengan latar belakang keluarga yang beragam (sebagian dari keluarga petani/nelayan, sebagian pekerja formal, dan beberapa tinggal bersama kakek-nenek). Cara paling tepat memanfaatkan informasi latar belakang ini adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengabaikan seluruh informasi latar belakang karena semua siswa harus diberi contoh gaya hidup kota besar",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Menurunkan ekspektasi belajar secara otomatis bagi siswa dari keluarga berpenghasilan rendah",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Membuat kelompok belajar terpisah berdasarkan profesi orang tua siswa",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Mengumumkan kondisi ekonomi masing-masing keluarga di papan kelas agar teman lain saling memahami",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Menggunakannya secara empatik dan rahasia untuk memilih contoh konteks belajar yang dekat dengan kehidupan mereka serta merancang penugasan inklusif yang tidak membebani kondisi keluarga tertentu",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Pemahaman karakteristik sosial-budaya murid dipakai untuk memperkaya relevansi konteks belajar dan menjaga kesetaraan akses, bukan untuk menurunkan ekspektasi atau melabeli.",
    "tip": "Pahami latar belakang murid untuk relevansi & inklusivitas, BUKAN menurunkan ekspektasi belajar."
  },
  {
    "code": "PPPK27B-GURU-TEK-021",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Taksonomi Bloom Revisi: Membedakan C2 (Memahami) vs C3 (Menerapkan) (Butir 14)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Tujuan pembelajaran berbunyi: 'Peserta didik mampu menerapkan (C3) rumus perbandingan senilai untuk memecahkan masalah takaran bahan resep dalam kehidupan sehari-hari.' Indikator soal yang paling tepat mewakili level C3 adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Disajikan resep untuk 4 porsi, peserta didik menghitung jumlah tepat masing-masing bahan yang dibutuhkan untuk membuat 10 porsi dalam situasi baru",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Peserta didik mengkritisi kelebihan dan kelemahan kebijakan subsidi pangan nasional",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Peserta didik merancang buku resep kuliner kreatif lengkap dengan desain sampulnya",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Peserta didik menjelaskan dengan kata sendiri perbedaan perbandingan senilai dan tidak senilai",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Peserta didik menyebutkan definisi perbandingan senilai dan perbandingan berbalik nilai",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "Level Menerapkan (C3) menuntut penggunaan prosedur/konsep yang telah dipelajari untuk menyelesaikan persoalan nyata baru. Menyebutkan = C1, menjelaskan = C2, mengkritisi = C5, merancang buku = C6.",
    "tip": "C3 (Menerapkan) = menggunakan prosedur/rumus pada situasi masalah konkret baru."
  },
  {
    "code": "PPPK27B-GURU-TEK-022",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Taksonomi Bloom Revisi: Level Mencipta C6 (Butir 14)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Anda ingin menilai capaian siswa pada level kognitif Mencipta (C6) terkait topik pengelolaan sampah plastik di lingkungan sekolah. Bentuk tugas yang paling presisi mewakili C6 adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyebutkan lima jenis kode plastik yang dapat didaur ulang",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Merancang proposal sistem pemilahan dan daur ulang sampah sekolah yang orisinal lengkap dengan alur operasional, pembagian peran warga sekolah, dan indikator keberhasilannya",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Membandingkan data timbulan sampah kelas A dan kelas B pada grafik batang",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Menjelaskan dampak pembakaran sampah plastik terhadap kesehatan pernapasan",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Memilih manakah dari dua tempat sampah yang lebih sesuai untuk botol minuman",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Mencipta (C6) adalah memadukan elemen-elemen untuk menghasilkan rancangan, solusi, atau produk orisinal yang terstruktur dan fungsional.",
    "tip": "C6 (Mencipta) = merancang/mendesain/menghasilkan produk atau sistem solusi orisinal."
  },
  {
    "code": "PPPK27B-GURU-TEK-023",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Kecerdasan Emosional & Regulasi Diri Siswa (Butir 11)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Seorang siswa tiba-tiba marah dan membanting bukunya karena merasa frustrasi soal latihannya tidak kunjung ketemu jawabannya. Langkah pendampingan regulasi emosi (SEL) paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengabaikan ledakan emosinya dan melanjutkan mengajar seolah tidak terjadi apa-apa",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "B",
        "text": "Langsung membisikkan jawaban akhirnya agar ia segera berhenti marah",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "C",
        "text": "Mendekatinya dengan suara tenang, memberinya jeda singkat untuk menarik napas dan menenangkan diri, memvalidasi rasa frustrasinya tanpa membenarkan perilaku membanting buku, lalu memandunya memecah soal dari langkah termudah",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Langsung membentaknya di depan kelas dan menyuruhnya berdiri di depan papan tulis sampai jam usai",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Menyuruh teman-temannya menyorakinya agar ia merasa malu membanting buku",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Pembelajaran Sosial-Emosional (SEL) mengajarkan regulasi diri: tenangkan dahulu emosi tinggi (co-regulation), pisahkan validasi perasaan dari koreksi perilaku, lalu bantu langkah kognitif bertahap.",
    "tip": "SEL saat murid meledak = tenangkan dulu -> validasi emosi (bukan perilaku kasar) -> bantu bertahap."
  },
  {
    "code": "PPPK27B-GURU-TEK-024",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 2 - Identifikasi Dini Kebutuhan Khusus Tanpa Diagnosis Medis Sepihak (Butir 10)",
    "regulationRef": "Surat MenPANRB B/5457/2024; PP No. 13/2020",
    "difficulty": "HOTS",
    "stem": "Anda mengamati seorang siswa konsisten mengalami hambatan fokus dan interaksi sosial yang mencolok selama beberapa bulan. Langkah etis dan profesional guru dalam proses identifikasi dini adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Langsung menyatakan kepada orang tua dan teman kelas bahwa siswa tersebut mengidap gangguan klinis tertentu berdasarkan pencarian internet",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Mengeluarkan siswa tersebut dari daftar peserta kegiatan kelas karena dianggap menghambat",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Menyarankan orang tua langsung membeli obat penenang tanpa pemeriksaan dokter/psikolog",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Mencatat observasi perilaku secara faktual dan objektif, berdiskusi hangat dengan orang tua serta guru BK/GPK, dan merekomendasikan asesmen lanjutan oleh tenaga ahli/psikolog pendidikan tanpa memberi label diagnosis medis sepihak",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Menyimpan kecurigaan sendiri sampai siswa naik kelas agar menjadi urusan guru berikutnya",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Guru berperan melakukan observasi faktual dan skrining pedagogis awal, sedangkan diagnosis klinis merupakan kewenangan tenaga profesional (psikolog/dokter).",
    "tip": "Guru mencatat observasi faktual + koordinasi orang tua/BK -> rujuk ahli, JANGAN diagnosis medis sepihak."
  },
  {
    "code": "PPPK27B-GURU-TEK-025",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Backward Design / Understanding by Design (UbD) (Butir 15 & 24)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Dalam merancang modul ajar menggunakan prinsip alur mundur (Understanding by Design / UbD), urutan tiga tahapan perancangan yang paling akurat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memilih aktivitas permainan yang seru dulu -> menentukan buku teks -> menyusun soal ujian di akhir semester",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Menentukan media digital yang ingin dipakai dulu -> menyesuaikan materi agar cocok dengan aplikasinya",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Menyusun daftar halaman buku yang harus selesai -> membagi jumlah minggu -> baru merumuskan tujuan",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Membuat soal ulangan akhir dulu -> melewati kegiatan belajar -> langsung membahas kunci jawaban",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Menentukan hasil belajar/Tujuan Pembelajaran yang diharapkan -> menentukan bukti ketercapaian dan rancangan asesmen -> merancang aktivitas dan pengalaman pembelajaran",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "UbD (Wiggins & McTighe) menetapkan urutan presisi: (1) Identifikasi Tujuan Belajar, (2) Tentukan Bukti Asesmen, (3) Rancang Pengalaman Belajar agar seluruh aktivitas terarah pada tujuan.",
    "tip": "Hafal urutan UbD: 1. Tujuan -> 2. Bukti Asesmen -> 3. Aktivitas Belajar."
  },
  {
    "code": "PPPK27B-GURU-TEK-026",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Evaluasi dan Revisi PPI / IEP Berkala (Butir 16)",
    "regulationRef": "Surat MenPANRB B/5457/2024; PP No. 13/2020",
    "difficulty": "HOTS",
    "stem": "Setelah menjalankan Program Pembelajaran Individual (PPI/IEP) selama dua bulan, siswa penyandang disabilitas di kelas Anda ternyata melampaui salah satu target lebih cepat dari perkiraan, namun masih kesulitan pada target lainnya. Tindak lanjut paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mendokumentasikan perkembangan berbasis bukti, mengadakan pertemuan tinjauan PPI bersama orang tua dan tim sekolah, lalu menyesuaikan target berikutnya agar tetap menantang sekaligus realistis",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Mengganti PPI dengan standar target reguler penuh secara mendadak tanpa penyesuaian",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Menghapus target yang masih sulit tanpa mencari alternatif strategi bantuannya",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Menghentikan seluruh program PPI karena siswa dianggap sudah sembuh total",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Membiarkan dokumen PPI tidak diubah sampai akhir tahun ajaran karena sudah ditandatangani kepala sekolah",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "PPI adalah dokumen hidup (living document) yang wajib dipantau dan disesuaikan secara berkala bersama tim dan orang tua berdasarkan bukti progres aktual anak.",
    "tip": "PPI bersifat dinamis: pantau progres berbasis data -> tinjau kolaboratif -> sesuaikan target."
  },
  {
    "code": "PPPK27B-GURU-TEK-027",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Diferensiasi Proses Berdasarkan Minat Murid (Butir 16)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Pada topik menyajikan laporan hasil pengamatan lingkungan, siswa memiliki minat beragam: ada yang gemar menggambar, bercerita lisan, atau mengolah data tabel. Penerapan diferensiasi produk yang tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membebaskan siswa yang tidak suka menulis dari seluruh kewajiban menyajikan data hasil pengamatan",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Menetapkan kriteria substansi ilmiah yang sama dalam rubrik untuk semua siswa, sambil memberi kebebasan memilih format sajian (infografis, presentasi lisan, atau laporan tertulis/tabel) sesuai minat mereka",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Mewajibkan seluruh siswa mengumpulkan makalah ketikan seragam karena dianggap paling formal",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Memberikan nilai lebih tinggi secara otomatis kepada siswa yang memilih format video dibanding laporan tertulis",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Membiarkan siswa membuat karya bebas topik apa saja tanpa kriteria penilaian substansi",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "Diferensiasi produk memberi pilihan bentuk ekspresi sesuai minat/kekuatan murid sementara standar kualitas substansi pada rubrik tetap setara bagi semua.",
    "tip": "Diferensiasi produk = format boleh beragam, standar kualitas substansi di rubrik TETAP setara."
  },
  {
    "code": "PPPK27B-GURU-TEK-028",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Pendekatan Teaching at the Right Level / TaRL (Butir 16 & 24)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Di sebuah kelas 5 SD, asesmen awal literasi menunjukkan 6 siswa masih di tahap kelancaran membaca kalimat, 16 siswa di tahap memahami isi paragraf, dan 8 siswa sudah mampu menganalisis teks panjang. Penerapan prinsip TaRL yang tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyuruh keenam siswa tersebut tidak naik kelas tanpa program pendampingan terlebih dahulu",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Menurunkan seluruh kelas ke bahan bacaan kelas 2 SD agar keenam siswa terbawah dapat mengikuti",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Mengelompokkan siswa secara fleksibel sesuai tingkat capaian aktual saat sesi penguatan literasi, memberi bahan bacaan dan bimbingan berjenjang sesuai level masing-masing, serta melakukan evaluasi berkala agar siswa dapat naik level",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Tetap memakai satu teks panjang kelas 5 SD untuk semua siswa tanpa bimbingan tambahan",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Memisahkan keenam siswa terbawah ke kelas permanen yang tidak pernah bergabung kembali sepanjang tahun",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "TaRL menempatkan pengelompokan fleksibel berbasis tingkat capaian nyata (bukan usia/kelas semata) disertai bimbingan berjenjang dan evaluasi progres dinamis.",
    "tip": "TaRL = kelompok fleksibel sesuai level aktual + materi berjenjang + evaluasi berkala untuk naik level."
  },
  {
    "code": "PPPK27B-GURU-TEK-029",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Culturally Responsive Teaching / CRT (Butir 13 & 24)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Anda mengajar di daerah yang masyarakatnya kaya akan tradisi kerajinan batik, pertanian, atau kuliner khas. Penerapan pendekatan Pembelajaran Tanggap Budaya (Culturally Responsive Teaching) yang paling autentik adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Melarang siswa membawa pengalaman budaya lokal ke diskusi kelas karena dianggap tidak ilmiah",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Hanya menyebutkan nama makanan daerah satu kali di pembukaan lalu seluruh isi pelajaran memakai contoh luar negeri",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Mengganti seluruh kurikulum nasional dengan kegiatan membuat kerajinan tanpa menautkannya ke tujuan pembelajaran",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Mengangkat konteks budaya lokal siswa sebagai jembatan eksplorasi konsep pelajaran (misalnya simetri/pola pada batik atau ekosistem pada sawah), menghargai pengetahuan awal komunitas, dan menumbuhkan kebanggaan identitas sekaligus wawasan global",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Meminta hanya siswa penduduk asli yang berbicara tentang budaya sementara siswa pendatang diam saja",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "CRT menghubungkan konsep akademik dengan kekayaan budaya seluruh peserta didik secara bermakna untuk memperkuat pemahaman dan rasa percaya diri belajar.",
    "tip": "CRT = budaya lokal sebagai jembatan penguat konsep akademik + inklusif bagi seluruh siswa."
  },
  {
    "code": "PPPK27B-GURU-TEK-030",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Pembelajaran Mendalam: Olah Pikir, Olah Hati, Olah Rasa, Olah Raga (Butir 13 & 24)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Kerangka Pembelajaran Mendalam Kemendikdasmen",
    "difficulty": "HOTS",
    "stem": "Dalam kerangka Pembelajaran Mendalam (Deep Learning), pengalaman belajar idealnya bergerak melalui tiga tahap: memahami, mengaplikasi, dan merefleksi. Rangkaian kegiatan kelas yang paling mencerminkan ketiga tahap tersebut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Guru menjelaskan materi sampai selesai lalu meminta siswa menuliskan tanda tangan kehadiran",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Siswa menyalin definisi dari papan tulis, mengerjakan soal hafalan berulang, lalu langsung pulang",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Siswa langsung diminta membuat produk akhir tanpa pernah memahami konsep dasarnya terlebih dahulu",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Siswa hanya melakukan permainan tebak kata sepanjang pertemuan tanpa mengaitkannya dengan masalah nyata",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Siswa menggali konsep inti secara aktif (memahami), menerapkannya untuk memecahkan persoalan nyata di sekitar (mengaplikasi), lalu mengevaluasi strategi belajar dan dampaknya bagi diri/lingkungan (merefleksi)",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Tiga pengalaman belajar inti Pembelajaran Mendalam adalah Memahami (konstruksi makna), Mengaplikasi (konteks autentik), dan Merefleksi (evaluasi diri & tindak lanjut).",
    "tip": "Hafal 3 pengalaman belajar Deep Learning: Memahami -> Mengaplikasi -> Merefleksi."
  },
  {
    "code": "PPPK27B-GURU-TEK-031",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Inquiry-Based Learning Terbimbing (Butir 24-25)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Ketika menerapkan pembelajaran inkuiri terbimbing untuk menyelidiki faktor yang memengaruhi pertumbuhan tanaman atau kualitas air sekitar, peran paling strategis guru selama tahap pengumpulan data siswa adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Berkeliling memantau keselamatan dan ketepatan prosedur pengamatan, mengajukan pertanyaan pemantik bila kelompok menemui kebuntuan, dan mendorong pencatatan data apa adanya secara jujur",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Langsung memberi tahu hasil akhir eksperimen di awal agar data siswa tidak ada yang menyimpang",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Mengubah angka catatan siswa yang kurang rapi agar sesuai persis dengan teori di buku paket",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Mengerjakan seluruh percobaan sendiri di depan kelas sementara siswa hanya menonton dari bangku",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Duduk diam di meja guru tanpa memantau proses pengamatan kelompok",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Dalam inkuiri terbimbing, guru berperan sebagai fasilitator aktif yang menjaga integritas data ilmiah, keselamatan kerja, dan proses berpikir melalui pertanyaan pemantik.",
    "tip": "Guru inkuiri = fasilitator aktif + jaga kejujuran data + beri pertanyaan pemantik (bukan menyuapi hasil)."
  },
  {
    "code": "PPPK27B-GURU-TEK-032",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Merancang Pertanyaan Pemantik (Essential Questions) (Butir 25-26)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Manakah contoh pertanyaan pemantik (essential question) yang paling efektif membuka rasa ingin tahu dan melatih berpikir kritis di awal unit pembelajaran tentang ekosistem atau tata kelola kota?",
    "options": [
      {
        "id": "A",
        "text": "'Siapakah yang sudah pernah melihat sungai di dekat rumahnya?'",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "'Apa yang akan terjadi pada rantai kehidupan dan ekonomi warga sekitar jika satu komponen sungai di daerah kita terus tercemar, dan langkah apa yang paling realistis untuk memulihkannya?'",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "'Sebutkan pengertian ekosistem yang tertulis di buku paket halaman 12!'",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "'Apakah sungai merupakan salah satu contoh ekosistem air tawar? Jawab ya atau tidak.'",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "'Berapa jumlah halaman bab ekosistem pada semester ini?'",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Pertanyaan pemantik bermutu bersifat terbuka (tidak cukup dijawab ya/tidak), menantang eksplorasi mendalam, relevan dengan kehidupan nyata, dan tidak bisa dijawab hanya dengan satu kalimat hafalan.",
    "tip": "Pertanyaan pemantik = terbuka, menantang analisis/eksplorasi, relevan nyata, bukan hafalan singkat."
  },
  {
    "code": "PPPK27B-GURU-TEK-033",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Melatih Penalaran Berbasis Bukti / Argumentasi Ilmiah (Butir 26)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Dalam debat atau diskusi isu lingkungan di kelas, banyak siswa menyampaikan pendapat hanya berdasarkan perasaan ('menurut saya ini jelek') tanpa alasan logis. Cara terbaik melatih struktur berpikir kritis mereka adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menghentikan kegiatan diskusi dan menggantinya dengan soal pilihan ganda tertutup",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Menentukan pemenang diskusi berdasarkan suara yang paling lantang dan percaya diri",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Memperkenalkan kerangka Klaim–Bukti–Penalaran (Claim–Evidence–Reasoning) sehingga setiap pendapat siswa wajib disertai data/fakta pendukung dan penjelasan logis keterkaitannya",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Melarang siswa berpendapat sebelum membaca seluruh ensiklopedia terkait",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Meminta siswa hanya menyetujui pendapat guru agar tidak terjadi perdebatan panjang",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Kerangka CER (Claim–Evidence–Reasoning) adalah alat pedagogis efektif melatih siswa membedakan opini kosong dengan argumen kritis berbasis bukti.",
    "tip": "Kerangka berpikir kritis: Klaim (posisi) + Bukti (data/fakta) + Penalaran (alasan logis)."
  },
  {
    "code": "PPPK27B-GURU-TEK-034",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Pembelajaran Kooperatif Tipe Jigsaw (Butir 25)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Anda memiliki materi bacaan cukup luas yang terbagi menjadi 4 subtopik sejajar dan ingin seluruh siswa aktif bertanggung jawab memahami keseluruhan materi. Alur penerapan model kooperatif Jigsaw yang paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Meminta ketua kelas merangkum seluruh 4 subtopik dan membagikannya lewat fotokopi",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Menyuruh seluruh siswa membaca 4 subtopik secara individu dalam keheningan tanpa diskusi",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "C",
        "text": "Meminta satu kelompok saja mengerjakan keempat subtopik sementara kelompok lain menyimak pasif",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Membagi siswa dalam kelompok asal berisi 4 orang, menugaskan tiap anggota mendalami 1 subtopik berbeda bersama 'kelompok ahli', lalu kembali ke kelompok asal untuk saling mengajarkan hingga semua menguasai keempat subtopik",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Membagi 4 subtopik lalu masing-masing siswa hanya diuji pada 1 subtopik bagiannya sendiri tanpa tahu 3 subtopik lainnya",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Jigsaw menciptakan ketergantungan positif dan akuntabilitas individu melalui fase kelompok ahli (expert group) lalu pengajaran sebaya kembali di kelompok asal.",
    "tip": "Jigsaw = Kelompok Asal -> Kelompok Ahli (dalami 1 bagian) -> Kembali ke Kelompok Asal saling ajarkan."
  },
  {
    "code": "PPPK27B-GURU-TEK-035",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Flipped Classroom yang Inklusif (Butir 24-25)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Anda ingin menerapkan pendekatan kelas terbalik (flipped classroom) agar jam tatap muka di kelas fokus pada diskusi dan pemecahan masalah, tetapi beberapa siswa tidak memiliki akses internet stabil di rumah. Desain adaptif paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membatalkan semua aktivitas diskusi kelas dan kembali ceramah penuh selama jam tatap muka",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Meminta siswa mencari sendiri materi di warnet berbayar setiap malam",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Menghukum siswa yang tidak sempat mengakses internet di rumah dengan tidak boleh ikut diskusi kelas",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Mewajibkan seluruh siswa menonton video streaming HD di rumah tanpa alternatif luring",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Menyediakan materi pengantar singkat dalam format ganda (video ringkas bagi yang daring dan lembar bacaan cetak/akses luring sekolah bagi yang terbatas kuota), lalu memanfaatkan jam tatap muka sepenuhnya untuk praktik dan pendampingan",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Inovasi desain ajar (flipped classroom) harus selalu memperhatikan kesetaraan akses (equity) lewat alternatif bahan luring yang setara.",
    "tip": "Inovasi digital di sekolah wajib menyediakan alternatif luring setara bagi murid dengan keterbatasan akses."
  },
  {
    "code": "PPPK27B-GURU-TEK-036",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Mengatasi Kesenjangan Partisipasi dalam Kerja Kelompok (Butir 25)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Selama kerja kelompok, Anda mengamati pola berulang bahwa satu siswa yang paling pandai selalu mengerjakan 80% pekerjaan sementara tiga anggota lainnya hanya mengobrol. Perbaikan desain tugas yang paling efektif adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menetapkan peran spesifik yang saling bergantung bagi tiap anggota (misal peneliti data, penyusun argumen, visualisator, penyaji), menyediakan lembar catatan kontribusi individu, dan meminta presentasi acak",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Tetap membiarkan pola tersebut karena hasil akhir kelompok tetap rapi dan bagus",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Menghapus seluruh kegiatan kerja kelompok dari rancangan pembelajaran semester",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "D",
        "text": "Meminta siswa yang paling pandai bekerja sendiri saja sepanjang semester",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Memberikan teguran keras kepada siswa pandai karena dianggap tidak mau berbagi pekerjaan",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Struktur peran saling bergantung + catatan kontribusi + penunjukan penyaji acak menghilangkan efek penumpang gelap (social loafing) dalam kerja kelompok.",
    "tip": "Cegah 'penumpang gelap' kelompok lewat peran spesifik + log kontribusi + cek pemahaman acak."
  },
  {
    "code": "PPPK27B-GURU-TEK-037",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Memilih Media Pembelajaran Berdasarkan Tujuan (Butir 24)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Kriteria utama dan paling mendasar dalam memilih atau mengembangkan media pembelajaran (cetak, alat peraga konkret, maupun simulasi interaktif) adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Banyaknya efek animasi dan warna mencolok pada tampilan media",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Keselarasan media dengan tujuan pembelajaran, karakteristik perkembangan peserta didik, keakuratan konsep, serta kemudahan akses dan keamanan penggunaannya",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Harga perangkat media yang paling mahal dan teknologi paling mutakhir di pasaran",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Kemudahan media dipakai guru untuk mengisi waktu tanpa perlu mendampingi siswa",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Popularitas media tersebut di kalangan guru di media sosial meskipun kurang cocok dengan topik",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Pemilihan media bersifat pedagogis-fungsional: selaras dengan tujuan, sesuai usia/kebutuhan murid, akurat, aman, dan terjangkau.",
    "tip": "Kriteria #1 media belajar = selaras tujuan + sesuai karakter murid + akurat & aman."
  },
  {
    "code": "PPPK27B-GURU-TEK-038",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Merancang LKPD Berbasis Eksplorasi vs Hafalan (Butir 24 & 26)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Anda sedang menyusun Lembar Kerja Peserta Didik (LKPD) untuk topik interaksi sosial atau reaksi sederhana. Ciri LKPD yang paling kuat melatih keterampilan berpikir tingkat tinggi (HOTS) adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Berisi daftar soal pilihan ganda lama tanpa stimulus kasus maupun langkah penyelidikan",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Memuat perintah menyalin peta atau gambar persis seperti di buku tanpa pertanyaan analisis",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Memuat stimulus konteks nyata, langkah eksplorasi terpandu yang bertahap, pertanyaan analisis sebab-akibat/evaluasi alternatif, dan ruang refleksi kesimpulan dengan bahasa siswa sendiri",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Hanya memuat ringkasan materi panjang diikuti satu perintah 'hafalkan untuk minggu depan'",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Berisi 30 soal isian singkat yang seluruh jawabannya dapat disalin persis kata demi kata dari satu halaman buku paket",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "LKPD bermutu bukan sekadar kumpulan soal hafalan, melainkan pemandu proses berpikir aktif (scaffolding) dari stimulus autentik menuju penalaran dan simpulan.",
    "tip": "LKPD HOTS = stimulus nyata + panduan eksplorasi bertahap + analisis/evaluasi + refleksi."
  },
  {
    "code": "PPPK27B-GURU-TEK-039",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Pembelajaran Bermuatan Literasi Finansial & Kehidupan Nyata (Butir 13 & 26)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Untuk mengintegrasikan kecakapan hidup abad 21 (literasi finansial dan pengambilan keputusan bijak) ke dalam proyek kelas tanpa menambah beban kurikulum baru, desain kegiatan paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menambahkan satu buku pelajaran ekonomi tingkat perguruan tinggi untuk dibaca di rumah",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Menganggap kecakapan hidup sepenuhnya urusan orang tua dan tidak perlu disentuh di sekolah",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Meminta siswa mengumpulkan uang tunai pribadi dalam jumlah besar tanpa pencatatan transparan",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Menyisipkan simulasi perencanaan anggaran sederhana pada proyek bazar kelas atau kegiatan sosial sekolah sehingga siswa berlatih membedakan kebutuhan vs keinginan, menghitung biaya, dan mengevaluasi manfaatnya",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Hanya menjelaskan definisi kata 'menabung' secara lisan selama 5 menit",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Integrasi kecakapan hidup paling efektif dilakukan secara kontekstual ke dalam aktivitas/proyek pembelajaran yang sudah ada.",
    "tip": "Integrasikan kecakapan hidup lewat simulasi kontekstual pada aktivitas/proyek nyata kelas."
  },
  {
    "code": "PPPK27B-GURU-TEK-040",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 3 - Menyesuaikan Desain Ajar Saat Terjadi Kejadian Tak Terduga di Sekolah (Butir 24)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Lima menit sebelum jam pelajaran dimulai, aliran listrik sekolah padam total sehingga proyektor dan komputer yang Anda siapkan untuk tayangan simulasi tidak bisa menyala. Sikap adaptif dalam desain pembelajaran adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengeluh panjang lebar mengenai fasilitas sekolah yang buruk selama 20 menit pertama di depan siswa",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "B",
        "text": "Menunda materi inti ke minggu depan dan mengganti seluruh jam dengan obrolan bebas",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Menyuruh seluruh siswa membaca diam buku paket sampai listrik menyala kembali",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Membubarkan kelas lebih awal dan mengubah jam pelajaran menjadi jam kosong karena media digital mati",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Tetap tenang, segera mengaktifkan skenario cadangan luring menggunakan papan tulis, sketsa visual, kartu masalah, dan diskusi aktif siswa agar tujuan pembelajaran hari itu tetap tercapai utuh",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Guru profesional selalu menyiapkan rencana kontingensi luring (Plan B) sehingga tujuan pembelajaran tidak pernah lumpuh hanya karena gangguan listrik atau perangkat.",
    "tip": "Siapkan Plan B luring; tujuan belajar tetap tuntas meski perangkat digital terkendala."
  },
  {
    "code": "PPPK27B-GURU-TEK-041",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Instruksi Kelas yang Jelas & Konkret (Butir 17)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Setelah Anda menjelaskan tugas proyek secara lisan selama 10 menit, hampir separuh kelas langsung mengangkat tangan bertanya 'Bu/Pak, ini maksudnya disuruh ngapain?'. Perbaikan teknik komunikasi instruksional paling efektif adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyampaikan instruksi dalam langkah singkat berurutan (3–4 poin), menuliskannya secara visual di papan/LKPD, menunjukkan satu contoh singkat, lalu meminta satu siswa memparafrasekan ulang instruksi sebelum mulai bekerja",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Membiarkan siswa menebak-nebak cara pengerjaan sambil menilai siapa yang paling pintar menebak",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Mengulangi penjelasan lisan 10 menit yang persis sama dengan suara lebih keras",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Langsung menyuruh mereka membaca sendiri halaman buku teks tanpa penjelasan tambahan",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Menegur siswa karena dianggap tidak memperhatikan penjelasan guru sejak awal",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Kejelasan instruksi tercipta dari pemecahan langkah singkat (chunked), dukungan visual tertulis, contoh konkret, dan pengecekan pemahaman (check for understanding).",
    "tip": "Instruksi efektif = singkat berurutan + tertulis visual + cek pemahaman sebelum mulai."
  },
  {
    "code": "PPPK27B-GURU-TEK-042",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Menyimak Aktif Saat Dua Siswa Berselisih (Butir 18)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Dua siswa datang menghadap Anda sambil saling menyalahkan dengan emosi tinggi setelah berselisih di lapangan saat jam istirahat. Penerapan active listening yang paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Langsung menghukum keduanya berdiri di depan kantor guru tanpa mendengarkan kronologi kejadian",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Memberi waktu keduanya menenangkan diri, mendengarkan cerita masing-masing secara bergiliran tanpa menyela, memparafrasekan sudut pandang keduanya secara netral, lalu memandu mereka menyepakati penyelesaian damai",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Menyuruh mereka menyelesaikan sendiri perselisihannya di luar pagar sekolah",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "D",
        "text": "Menyuruh mereka langsung bersalaman di tempat sambil memaksa melupakan masalahnya detik itu juga",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Hanya mendengarkan cerita siswa yang biasanya lebih sopan lalu langsung menyalahkan siswa lainnya",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Active listening dalam mediasi siswa menjamin kedua pihak merasa didengar secara adil dan netral sebelum diarahkan pada resolusi masalah yang konstruktif.",
    "tip": "Tenangkan -> dengar bergiliran tanpa menyela -> parafrase netral -> pandu solusi damai."
  },
  {
    "code": "PPPK27B-GURU-TEK-043",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Merevisi Kesepakatan Kelas yang Mulai Longgar (Butir 19)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Memasuki pertengahan semester, beberapa poin kesepakatan kelas yang dibuat di awal tahun mulai sering dilanggar (seperti kebersihan kelas dan ketepatan kembali usai istirahat). Langkah penguatan disiplin positif paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengancam seluruh kelas tidak akan diberi nilai bagus jika pelanggaran terus berulang",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "B",
        "text": "Menunjuk satu siswa sebagai mata-mata rahasia untuk melaporkan semua teman yang melanggar",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Mengajak kelas melakukan sesi refleksi singkat terhadap kesepakatan yang sudah dibuat, mendengarkan hambatan pelaksanaannya, memperbarui komitmen bersama secara konkret, dan konsisten meneladankannya",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Mencabut seluruh kesepakatan kelas dan menggantinya dengan sistem denda uang harian sepihak",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Membiarkan kesepakatan tersebut menjadi pajangan dinding karena dianggap tidak mempan lagi",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Kesepakatan kelas perlu ditinjau dan direfleksikan bersama secara berkala agar tetap hidup, relevan, dan dipatuhi dengan kesadaran internal.",
    "tip": "Refleksikan ulang kesepakatan bersama kelas -> identifikasi hambatan -> perbarui komitmen."
  },
  {
    "code": "PPPK27B-GURU-TEK-044",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Menghadapi Siswa yang Menantang Otoritas Guru Secara Emosional (Butir 17 & 22)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Ketika diminta menyimpan gawai yang dipakai bermain gim saat pelajaran, seorang siswa menjawab dengan nada tinggi dan membantah Anda di depan seluruh kelas. Respons pengendalian diri dan manajemen perilaku paling matang adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membiarkan siswa terus bermain gim agar tidak terjadi keributan lebih lanjut",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Langsung merampas gawai secara kasar dari tangan siswa hingga terjadi tarik-menarik fisik",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Keluar meninggalkan kelas karena merasa tidak dihormati oleh siswa tersebut",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Tetap tenang dengan suara rendah dan mantap, menghindari adu argumen di depan forum (de-eskalasi), memberikan pilihan konsekuensi jelas sesuai kesepakatan kelas, lalu melakukan pembicaraan empat mata yang reflektif seusai pelajaran",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Membalas dengan teriakan lebih keras di depan kelas agar wibawa guru tidak jatuh di mata siswa lain",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "De-eskalasi konflik kelas menolak adu emosi di depan audiens; suara tenang + pilihan jelas + dialog privat menjaga ketertiban sekaligus menghormati martabat semua pihak.",
    "tip": "Jangan terpancing adu mulut di depan kelas: de-eskalasi tenang -> beri pilihan -> dialog 4 mata."
  },
  {
    "code": "PPPK27B-GURU-TEK-045",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Membangun Motivasi Belajar Siswa yang Merasa Tertinggal (Butir 20)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Seorang siswa tampak putus asa dan berhenti mencoba karena selalu merasa tertinggal jauh dari teman-temannya. Strategi membangun efikasi diri (self-efficacy) dan motivasi belajarnya adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengatakan bahwa ia memang harus menerima kenyataan tidak semua anak bisa menguasai pelajaran ini",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Memberinya nilai tinggi palsu tanpa perbaikan pemahaman agar hatinya senang",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Membandingkannya terus-menerus dengan siswa peringkat pertama agar ia terpacu mengejar",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Menurunkan seluruh standar tugas hingga ia tidak perlu berpikir sama sekali",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Memecah target belajar menjadi langkah kecil yang realistis agar ia segera merasakan keberhasilan nyata (small wins), mengapresiasi kemajuan dibanding capaian sebelumnya, dan menyediakan pendampingan terarah",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Menurut Bandura, sumber terkuat efikasi diri adalah pengalaman keberhasilan nyata (mastery experiences / small wins) yang dicapai lewat tantangan bertahap terukur.",
    "tip": "Bangun motivasi lewat 'small wins' (target bertahap tercapai) + apresiasi progres terhadap diri sendiri."
  },
  {
    "code": "PPPK27B-GURU-TEK-046",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Prinsip Extinction & Pengalihan Perilaku Mencari Perhatian (Butir 21)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Seorang siswa sering membuat suara lucu kecil atau celetukan ringan di kelas semata-mata untuk menarik perhatian dan tawa teman-temannya, meski tidak membahayakan. Teknik modifikasi perilaku yang paling efektif adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Tidak memberi panggung perhatian berlebih pada gangguan ringan tersebut, mengalihkannya secara tenang ke aktivitas belajar, dan segera memberi penguatan positif tulus ketika ia berkontribusi baik dalam diskusi",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Langsung berhenti mengajar setiap kali ia bersuara dan memarahinya selama 10 menit di depan kelas",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Mengeluarkannya dari kelas setiap hari sepanjang semester",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Menghukum seluruh kelas menulis ringkasan tambahan karena ulah satu siswa tersebut",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Ikut menertawakan celetukannya setiap kali muncul hingga jam pelajaran habis",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Dalam modifikasi perilaku, perilaku mencari perhatian (attention-seeking) ringan justru menguat bila diberi panggung marah; kurangi perhatian pada perilaku negatif dan kuatkan perilaku positif penggantinya (differential reinforcement).",
    "tip": "Differential reinforcement = minimalkan panggung pada gangguan ringan, kuatkan segera perilaku positifnya."
  },
  {
    "code": "PPPK27B-GURU-TEK-047",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Menggunakan Pujian Proses vs Pujian Sifat Bawaan (Butir 20 & 22)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Berdasarkan riset psikologi pendidikan (Carol Dweck), bentuk pujian (reward verbal) yang paling efektif mendorong ketekunan dan keberanian siswa menghadapi tugas sulit adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memuji kecerdasan bawaan semata secara umum (misalnya 'Kamu memang terlahir jenius sejak kecil')",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Memuji strategi, ketekunan, dan proses usaha spesifik siswa (misalnya 'Cara kamu memeriksa ulang dua langkah perhitungan tadi membuat solusimu sangat akurat')",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Memuji siswa hanya ketika ia mendapat peringkat satu mengalahkan seluruh temannya",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Tidak pernah memberikan pujian sama sekali agar siswa tidak menjadi sombong",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Memberikan pujian berlebihan untuk tugas sangat mudah meski siswa tidak berusaha sungguh-sungguh",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Pujian proses (process praise) memperkuat growth mindset dan ketangguhan saat bertemu soal sulit, sedangkan pujian label bawaan ('jenius') justru membuat siswa takut gagal.",
    "tip": "Puji USAHA, STRATEGI, dan PROSES spesifik — bukan sekadar label 'pintar/jenius'."
  },
  {
    "code": "PPPK27B-GURU-TEK-048",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Mengapa Hukuman Fisik & Mempermalukan Dilarang (Butir 22-23)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Permendikbudristek No. 46/2023",
    "difficulty": "HOTS",
    "stem": "Mengapa penerapan hukuman fisik atau tindakan mempermalukan murid di depan umum (seperti menempelkan label 'pemalas') tidak dibenarkan secara pedagogis maupun hukum pendidikan?",
    "options": [
      {
        "id": "A",
        "text": "Karena siswa modern sudah tidak perlu lagi dibimbing kedisiplinannya di sekolah",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Karena hukuman fisik hanya boleh diberikan pada mata pelajaran tertentu saja",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Karena melanggar hak perlindungan anak (Permendikbudristek 46/2023), menimbulkan trauma psikologis serta rasa takut, dan hanya memicu kepatuhan semu tanpa menumbuhkan tanggung jawab moral internal",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Karena hukuman fisik membutuhkan waktu terlalu lama untuk dilaksanakan di kelas",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Karena hukuman mempermalukan sebenarnya efektif tetapi kurang disukai oleh sebagian orang tua",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Kekerasan fisik dan psikis dilarang tegas dalam regulasi PPKSP (Permendikbudristek 46/2023) dan bertentangan dengan prinsip disiplin positif yang membangun kesadaran internal.",
    "tip": "Tolak mutlak kekerasan fisik & psikis/mempermalukan; gantikan dengan disiplin positif & restitusi."
  },
  {
    "code": "PPPK27B-GURU-TEK-049",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Komunikasi Positif Saat Siswa Datang Terlambat (Butir 17 & 23)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Seorang siswa datang terlambat 15 menit saat pelajaran sedang berlangsung khidmat. Cara menyambut dan menindaklanjuti keterlambatan tersebut tanpa merusak fokus seluruh kelas adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyuruhnya berlari mengelilingi lapangan sekolah selama satu jam pelajaran sebagai hukuman",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Menghentikan penjelasan selama 10 menit untuk menginterogasi dan memarahinya di depan pintu kelas",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Mengunci pintu kelas dari dalam dan melarangnya masuk mengikuti pelajaran hari itu sama sekali",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Memberi isyarat tenang agar ia segera masuk duduk dan mengikuti pelajaran tanpa memutus alur kelas, lalu mengajak berdialog singkat seusai pelajaran untuk menanyakan penyebabnya dan menyepakati solusi pencegahan",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Membiarkannya masuk dan tidak pernah menanyakan alasan keterlambatannya meski sudah terjadi lima kali berturut-turut",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Menjaga alur belajar kelas tetap utuh sembari menindaklanjuti penyebab keterlambatan secara privat dan solutif melindungi hak belajar baik bagi kelas maupun siswa yang terlambat.",
    "tip": "Jaga fokus kelas dulu (masuk tenang) -> tindak lanjuti empatik & solutif secara privat seusai kelas."
  },
  {
    "code": "PPPK27B-GURU-TEK-050",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Membangun Budaya Bertanya Tanpa Takut Salah (Butir 17 & 20)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Setiap kali Anda menutup penjelasan dengan bertanya 'Apakah ada pertanyaan?', seluruh siswa selalu terdiam padahal hasil latihan menunjukkan banyak yang belum paham. Teknik komunikasi lebih efektif adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menunjukkan ekspresi kesal setiap kali siswa menanyakan hal yang baru saja dijelaskan",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "B",
        "text": "Menghapus sesi tanya jawab karena dianggap siswa tidak pernah mau bertanya",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Tetap bertanya 'Sudah paham semua ya?' lalu langsung menganggap diam berarti sudah paham",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Meminta siswa yang tidak paham berdiri di depan kelas untuk mengakui kebingungannya",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Mengganti pertanyaan tertutup tersebut dengan pertanyaan spesifik/terbuka ('Bagian langkah mana dari 1–3 yang paling menantang?'), menyediakan papan/kertas pertanyaan anonim, dan selalu menyambut pertanyaan dengan hangat",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Pertanyaan tertutup ('ada pertanyaan?') memicu rasa takut terlihat bodoh; pertanyaan spesifik bernada menormalkan kesulitan dan saluran anonim membuka keberanian bertanya.",
    "tip": "Ganti 'ada pertanyaan?' dengan pertanyaan spesifik yang menormalkan kebingungan + saluran aman."
  },
  {
    "code": "PPPK27B-GURU-TEK-051",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Pendampingan Siswa yang Sering Mengantuk di Kelas (Butir 18 & 20)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Anda memperhatikan seorang siswa yang biasanya tekun belakangan selalu tampak sangat mengantuk dan tertidur di meja setiap pagi. Tindakan komunikatif dan empatik pertama Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membangunkannya dengan lembut tanpa mempermalukan, lalu mengajaknya berbicara empat mata usai pelajaran untuk menggali apakah ada kendala kesehatan, beban pekerjaan membantu keluarga, atau pola tidur, serta berkoordinasi dengan BK/orang tua",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Menggebrak mejanya dengan keras agar ia terkejut di depan teman-temannya",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Memfoto wajahnya saat tertidur lalu mengirimkannya ke grup wali murid agar orang tuanya malu",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Langsung mengeluarkannya dari ruang kelas tanpa menanyakan kondisinya",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Membiarkannya tertidur setiap hari selama tidak mengganggu teman di sebelahnya",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Perubahan perilaku mendadak (kelelahan kronis) sering menyimpan faktor kesehatan atau sosial keluarga; pendekatan empatik privat adalah langkah pertama yang manusiawi dan profesional.",
    "tip": "Bangunkan lembut -> gali akar masalah secara privat -> koordinasi BK/orang tua."
  },
  {
    "code": "PPPK27B-GURU-TEK-052",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Menjaga Konsistensi Komunikasi Guru-Wali Kelas-BK (Butir 17-18)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Anda adalah guru mata pelajaran yang melihat seorang siswa mulai sering bolos pada dua mata pelajaran tertentu. Alur komunikasi kolaboratif internal sekolah yang paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menunggu hingga akhir semester saat rapat kenaikan kelas baru menyampaikan bahwa ia sering bolos",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Berbicara empat mata secara hangat dengan siswa untuk mengetahui hambatannya, mencatat data kehadiran faktual, lalu berkoordinasi dengan wali kelas dan guru BK agar penanganan terpadu bersama orang tua",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Langsung mengurangi nilai akhir siswa hingga tidak tuntas tanpa berkomunikasi dengan wali kelas maupun BK",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Menganggap urusan kehadiran sepenuhnya tanggung jawab guru BK sehingga guru mapel cukup mencatat alfa",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Membicarakan kebiasaan bolos siswa tersebut secara terbuka di hadapan siswa kelas lain",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Penanganan peserta didik di sekolah bersifat sistemik: guru mapel melakukan deteksi dini dan dialog awal, lalu menyinergikannya dengan wali kelas, BK, dan keluarga.",
    "tip": "Deteksi dini faktual + dialog hangat + sinergi wali kelas, BK, dan orang tua."
  },
  {
    "code": "PPPK27B-GURU-TEK-053",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Memanfaatkan Kesalahan Sebagai Momen Belajar Bersama (Butir 17 & 20)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Saat memeriksa pekerjaan latihan siswa, Anda menemukan satu jenis kekeliruan penalaran yang sangat menarik dan dilakukan oleh hampir separuh kelas. Cara paling konstruktif membahasnya di kelas adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyuruh seluruh kelas mengulang latihan tanpa pernah menjelaskan di mana letak pola kesalahannya",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "B",
        "text": "Menuliskan nama lima siswa yang paling banyak salah di papan tulis sebagai contoh yang tidak boleh ditiru",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Menampilkan pola kesalahan tersebut secara anonim ('jawaban favorit yang sering muncul'), mengajak kelas mengapresiasi bagian yang sudah tepat lalu bersama-sama menganalisis letak kekeliruan dan cara memperbaikinya",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Melewati pembahasan kesalahan tersebut karena waktu pelajaran terbatas",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Memarahi kelas karena dianggap tidak serius menyimak penjelasan kemarin",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Teknik 'My Favorite No' (membahas pola kesalahan secara anonim dan apresiatif) menormalisasi kesalahan sebagai sumber belajar berharga tanpa mempermalukan individu.",
    "tip": "Bahas pola kesalahan secara ANONIM -> apresiasi bagian benar -> bedah bersama letak kelirunya."
  },
  {
    "code": "PPPK27B-GURU-TEK-054",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 4 - Pengaturan Tata Letak Ruang Kelas Mendukung Interaksi (Butir 17 & 19)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Anda merancang sesi diskusi panel dan kolaborasi kelompok besar, namun susunan bangku kelas selama ini selalu berbaris lurus menghadap papan tulis sepanjang tahun. Penyesuaian lingkungan belajar paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengubah formasi bangku tanpa koordinasi lalu membiarkan ruangan berantakan untuk jam guru berikutnya",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Meminta seluruh siswa berdiri berdesakan di sudut ruangan selama 90 menit",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Tetap membiarkan bangku berbaris lurus menghadap depan meski siswa harus menoleh ke belakang terus-menerus saat berdiskusi",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Mengatur ulang formasi bangku secara fleksibel (seperti bentuk huruf U atau klaster kelompok kecil) sesuai tujuan aktivitas dengan melibatkan siswa secara tertib, lalu mengembalikannya rapi seusai kegiatan",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Membatalkan rencana diskusi karena malas menggeser meja dan kursi",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Penataan ruang fisik kelas adalah bagian dari komunikasi pedagogis: formasi U/klaster memfasilitasi kontak mata antarsiswa, disertai kedisiplinan merapikan kembali bagi pengguna kelas berikutnya.",
    "tip": "Sesuaikan formasi ruang dengan metode belajar (U/klaster) + tertib rapikan kembali."
  },
  {
    "code": "PPPK27B-GURU-TEK-055",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Asesmen Diagnostik Non-Kognitif Awal Semester (Butir 27)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Selain kesiapan materi akademik, Anda ingin memetakan kondisi psikologis, minat, serta kenyamanan lingkungan belajar siswa di awal semester melalui asesmen awal non-kognitif. Cara pelaksanaan paling tepat dan etis adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membagikan hasil perasaan pribadi siswa kepada seluruh anggota grup WhatsApp wali murid",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Melewati asesmen non-kognitif karena dianggap tidak ada hubungannya dengan prestasi belajar",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Menggunakan hasil asesmen non-kognitif untuk menentukan nilai rapor akhir mata pelajaran",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Menanyakan masalah pribadi keluarga siswa secara terbuka satu per satu di depan seluruh teman sekelas",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Menggunakan kuesioner singkat yang ramah anak, aktivitas gambar/ekspresi perasaan, atau obrolan santai secara sukarela dan menjaga kerahasiaan hasilnya untuk merancang iklim belajar yang aman dan inklusif",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Asesmen awal non-kognitif bertujuan memahami kesejahteraan psikologis dan gaya interaksi siswa guna menciptakan lingkungan belajar aman, dengan tetap melindungi privasi murid.",
    "tip": "Asesmen non-kognitif = ramah anak + jaga privasi + tindak lanjut iklim belajar aman."
  },
  {
    "code": "PPPK27B-GURU-TEK-056",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Teknik Cek Pemahaman Cepat / Formative Check (Butir 28)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Di pertengahan jam pelajaran, Anda ingin mengetahui secara serempak apakah seluruh 32 siswa di kelas benar-benar memahami konsep inti—bukan hanya 3 siswa barisan depan yang sering mengangkat tangan. Teknik Assessment for Learning paling cepat dan akurat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menggunakan respons serempak seluruh kelas (seperti papan mini/kertas warna A-B-C-D atau kartu isyarat pemahaman) terhadap satu pertanyaan konseptual kunci, lalu segera merespons bila masih banyak yang keliru",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Hanya bertanya kepada dua siswa paling pintar dan menganggap jawabannya mewakili seluruh kelas",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Menilai pemahaman siswa cukup dari melihat apakah buku catatan mereka terlihat penuh",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "D",
        "text": "Menunggu sampai ujian tengah semester bulan depan untuk melihat siapa yang belum paham",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Meminta siswa mengangkat tangan bagi yang tidak paham di depan seluruh kelas",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Cek pemahaman serempak (all-student response system) memberi data real-time dari 100% siswa sehingga guru dapat langsung menyesuaikan penjelasan saat itu juga.",
    "tip": "Gunakan respons serempak seluruh kelas (papan mini/kartu jawaban) agar data formatif mencakup 100% murid."
  },
  {
    "code": "PPPK27B-GURU-TEK-057",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Asesmen Autentik / Unjuk Kerja Keterampilan (Butir 27-28)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Tujuan pembelajaran Anda menuntut peserta didik 'mampu mendemonstrasikan prosedur percobaan atau berpidato persuasif secara terstruktur'. Instrumen asesmen yang paling valid mengukur capaian tersebut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Penilaian kehadiran dan kerapian seragam siswa pada hari pelaksanaan praktik",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Penilaian unjuk kerja (performance assessment) autentik berupa praktik langsung yang dinilai menggunakan rubrik analitik dengan kriteria jelas dan terukur",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Tes pilihan ganda 25 nomor tentang definisi berpidato atau nama-nama alat laboratorium",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Tes isian singkat tentang sejarah tokoh orator terkenal di dunia",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Tugas merangkum teori berpidato dari buku paket sebanyak tiga halaman",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Prinsip keselarasan asesmen mengharuskan keterampilan praktik/demonstrasi diukur secara autentik melalui unjuk kerja langsung berbantuan rubrik, bukan sekadar tes hafalan tertulis.",
    "tip": "Kompetensi praktik/demonstrasi WAJIB diukur dengan penilaian unjuk kerja + rubrik analitik."
  },
  {
    "code": "PPPK27B-GURU-TEK-058",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Penilaian Portofolio Perkembangan Belajar (Butir 27-28)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Untuk melihat perkembangan kemampuan menulis atau memecahkan masalah siswa secara longitudinal sepanjang satu semester, pemanfaatan asesmen portofolio yang paling bermakna adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membandingkan map portofolio antar-siswa untuk memilih siapa yang sampulnya paling bagus",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Menilai portofolio semata-mata dari ketebalan tumpukan kertas yang dikumpulkan siswa",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Mengumpulkan sampel karya siswa secara berkala (draf awal, revisi, hingga karya akhir) disertai catatan refleksi kemajuan diri siswa sehingga proses pertumbuhan kompetensi terlihat utuh",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Hanya memilih satu nilai ujian akhir tertinggi di akhir semester tanpa menyimpan bukti proses",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Hanya mengumpulkan seluruh lembar fotokopi tugas tanpa catatan refleksi maupun umpan balik di dalam map plastik",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "Portofolio autentik menampilkan jejak pertumbuhan (growth) kompetensi siswa dari waktu ke waktu lengkap dengan refleksi siswa atas perbaikannya.",
    "tip": "Portofolio bermakna = koleksi karya berkala (awal -> revisi -> akhir) + refleksi perkembangan."
  },
  {
    "code": "PPPK27B-GURU-TEK-059",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Ketepatan Waktu Umpan Balik / Timely Feedback (Butir 29)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Seorang guru baru mengembalikan lembar tugas latihan siswa beserta koreksinya tepat dua bulan kemudian saat bab tersebut sudah lama berakhir dan nilai rapor hampir dikunci. Kelemahan utama praktik umpan balik tersebut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Kertas lembar tugas siswa menjadi sedikit kusut karena terlalu lama disimpan di meja guru",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Tidak ada kelemahan berarti selama angka nilainya tetap dicatat di daftar nilai",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Siswa biasanya sudah lupa dengan tulisan tangan guru di pojok lembar kerja",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Umpan balik kehilangan daya guna formatif karena terlambat diberikan sehingga siswa tidak lagi memiliki kesempatan memperbaiki kesalahpahamannya saat materi masih dipelajari",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Guru menjadi terlalu lelah membawa banyak tumpukan kertas saat akhir semester",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Umpan balik (feedback) baru efektif memperbaiki belajar apabila bersifat tepat waktu (timely), spesifik, dan diikuti ruang perbaikan sebelum penilaian sumatif.",
    "tip": "Umpan balik harus TEPAT WAKTU (segera saat materi masih berjalan) + ada kesempatan revisi."
  },
  {
    "code": "PPPK27B-GURU-TEK-060",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Menentukan KKTP (Kriteria Ketercapaian Tujuan Pembelajaran) (Butir 27)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Panduan Pembelajaran & Asesmen Kemendikdasmen",
    "difficulty": "HOTS",
    "stem": "Dalam paradigma Kurikulum Merdeka, mengapa penggunaan rubrik atau deskripsi kriteria ketercapaian (KKTP) lebih disarankan dibanding hanya menetapkan satu angka tunggal kaku (misal 75) tanpa penjelasan?",
    "options": [
      {
        "id": "A",
        "text": "Karena KKTP menghapus seluruh bentuk angka pada laporan rapor akhir semester",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "B",
        "text": "Karena penyusunan angka tunggal dilarang keras di semua jenjang pendidikan",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Karena dengan KKTP guru tidak perlu lagi menilai pekerjaan siswa secara teliti",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Karena setiap siswa otomatis dinyatakan tuntas tanpa perlu mencapai kriteria belajar apa pun",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Karena rubrik/deskripsi KKTP menunjukkan secara spesifik indikator kompetensi apa yang sudah dikuasai dan bagian mana yang masih perlu pendampingan bagi tiap siswa",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "KKTP berbasis rubrik/interval deskriptif memberi informasi diagnostik yang kaya bagi guru dan murid untuk merancang tindak lanjut, bukan sekadar label lulus/tidak lulus dari satu angka mentah.",
    "tip": "KKTP = cermin profil penguasaan indikator spesifik -> dasar tindak lanjut belajar."
  },
  {
    "code": "PPPK27B-GURU-TEK-061",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Mencegah Remedial Sekadar Formalitas (Butir 30)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Lima siswa gagal tuntas pada materi membaca peta/mengolah data statistik, sementara 2 siswa lainnya gagal pada bagian penarikan kesimpulan. Perancangan sesi remedial paling tepat sasaran adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengelompokkan bimbingan ulang berdasarkan letak kesulitan spesifik masing-masing (kelompok membaca data vs kelompok menyimpulkan) dengan pendekatan lebih konkret, baru diikuti asesmen ulang pada indikator yang belum tuntas",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Meminta ketujuh siswa mengerjakan ulang soal ujian sebelumnya di rumah tanpa bimbingan",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Memberikan penjelasan ulang seluruh materi dari awal sampai akhir secara seragam bagi ketujuh siswa",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Menaikkan skor ketujuh siswa secara merata sebesar 15 poin agar seluruh kelas tuntas",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Memberikan tugas membuat kliping koran sebagai pengganti ketuntasan indikator tersebut",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Remedial bermutu bersifat diagnostik dan terfokus pada indikator spesifik yang belum dikuasai siswa, bukan mengulang keseluruhan atau menggantinya dengan tugas tak relevan.",
    "tip": "Remedial presisi = fokus pada indikator spesifik yang belum tuntas + bimbingan konkret."
  },
  {
    "code": "PPPK27B-GURU-TEK-062",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Pengayaan Melalui Tutor Sebaya yang Terstruktur & Etis (Butir 30)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Anda ingin melibatkan beberapa siswa yang sudah sangat menguasai materi untuk ikut membantu teman yang kesulitan sembari tetap menantang kemampuan mereka sendiri. Cara pelibatan yang paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membiarkan siswa mahir menuliskan langsung jawaban benar di buku temannya agar cepat selesai",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "B",
        "text": "Memberi siswa mahir pilihan pengayaan utama sesuai potensinya, dan jika bersedia menjadi tutor sebaya, melatih mereka cara membimbing lewat pertanyaan pemantik (bukan memberi jawaban jadi) tanpa menggantikan tanggung jawab utama guru",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Mewajibkan seluruh siswa mahir berhenti belajar materi lanjutan dan penuh waktu mengajari teman yang tertinggal setiap hari",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Mengumumkan di depan kelas bahwa siswa yang dibantu adalah kelompok paling lambat",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Menyerahkan seluruh proses remedial kelas kepada siswa mahir sementara guru mengerjakan administrasi di meja",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Tutor sebaya efektif melatih kemampuan metakognitif bila bersifat sukarela/proporsional, dilatih teknik membimbing (bukan menyuapi jawaban), dan tidak merampas hak pengayaan siswa mahir maupun menggantikan peran guru.",
    "tip": "Tutor sebaya = terlatih membimbing (bukan kasih jawaban) + tetap jaga hak pengayaan siswa mahir."
  },
  {
    "code": "PPPK27B-GURU-TEK-063",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Analisis Butir Soal Pasca-Ujian (Butir 27 & 31)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Setelah mengoreksi ulangan harian, Anda mendapati soal nomor 7 dijawab salah oleh 90% siswa, termasuk sebagian besar siswa yang biasanya sangat paham materi. Langkah evaluasi instrumen yang paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menganggap 90% siswa malas belajar dan langsung mempertahankan skor apa adanya tanpa memeriksa soalnya",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Menyalahkan buku paket karena tidak memuat persis redaksi soal nomor 7",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "C",
        "text": "Menelaah ulang redaksi, kejelasan stimulus, kunci jawaban, serta kesesuaian soal nomor 7 dengan materi yang diajarkan; jika terbukti cacat/ambigu, melakukan penyesuaian penskoran secara adil dan memperbaikinya di bank soal",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Mengganti seluruh nilai ulangan harian dengan nilai kehadiran agar tidak ada yang komplain",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Menyimpan soal nomor 7 tersebut untuk dipakai lagi persis sama tahun depan sebagai soal tersulit",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Analisis butir soal (tingkat kesukaran & daya pembeda) menguji kualitas instrumen; bila mayoritas siswa berkemampuan tinggi pun salah, wajib dicek apakah terdapat ambiguitas redaksi, salah kunci, atau celah pengajaran.",
    "tip": "Mayoritas murid pintar pun salah di 1 nomor -> audit redaksi, kunci, & kecocokan ajar secara jujur."
  },
  {
    "code": "PPPK27B-GURU-TEK-064",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Peer Assessment yang Aman & Objektif (Butir 28)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Saat menerapkan penilaian antarteman (peer assessment) pada presentasi kelompok, beberapa siswa cenderung memberi skor 100 kepada sahabat dekatnya dan skor rendah pada kelompok lain. Cara memperbaiki keandalan peer assessment adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Meminta siswa saling mengkritik kelemahan pribadi penyaji tanpa batasan etika",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Menghapus total semua bentuk refleksi dan umpan balik antarteman selamanya",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Menghukum siswa yang memberi nilai tinggi pada sahabatnya di depan seluruh kelas",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Menyediakan rubrik deskriptif berbasis bukti konkret ('sebutkan 1 kekuatan dan 1 saran spesifik'), memodelkan cara memberi masukan objektif, serta menempatkan peer assessment sebagai masukan formatif yang tetap diverifikasi guru",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Tetap memakai angka mentah dari teman tersebut sebagai 100% nilai sumatif rapor",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "Peer assessment yang terpandu rubrik berbasis bukti ('kekuatan + saran perbaikan') dan terverifikasi guru melatih objektivitas kritis sekaligus mencegah bias pertemanan.",
    "tip": "Peer assessment = rubrik berbasis bukti + 1 kekuatan & 1 saran + verifikasi guru."
  },
  {
    "code": "PPPK27B-GURU-TEK-065",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Menyusun Soal Stimulus Kontekstual (AKM/HOTS) (Butir 27)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Anda ingin meningkatkan mutu soal sumatif dari sekadar hafalan menuju penalaran tingkat tinggi (HOTS). Syarat penting sebuah stimulus (teks/tabel/grafik) dalam soal HOTS adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Stimulus dibuat sepanjang mungkin satu halaman penuh meskipun soalnya bisa dijawab tanpa membaca stimulus",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Stimulus selalu memuat jawaban langsung tersurat pada kalimat pertama untuk disalin",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Stimulus diambil dari potongan berita viral tanpa mengecek kebenaran angkanya",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Stimulus berisi istilah teknis tingkat pascasarjana agar terlihat sangat sulit",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Stimulus harus bersifat fungsional (benar-benar perlu diolah/dianalisis untuk menjawab pertanyaan), kontekstual, akurat datanya, dan sesuai tingkat keterbacaan usia siswa",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Ciri soal HOTS autentik adalah stimulus fungsional (bukan sekadar tempelan/window dressing) yang memicu analisis, sintesis, atau evaluasi sesuai level perkembangan murid.",
    "tip": "Stimulus soal HOTS wajib FUNGSIONAL (harus diolah untuk menjawab), akurat, dan sesuai usia."
  },
  {
    "code": "PPPK27B-GURU-TEK-066",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Refleksi Diri Melalui Jurnal Mengajar & Observasi Sejawat (Butir 31)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Anda merasa penjelasan Anda di kelas sudah sangat runtut, tetapi keterlibatan siswa di bangku tengah dan belakang tetap rendah. Cara refleksi profesional paling tajam untuk menemukan titik buta (blind spot) mengajar Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengundang rekan guru sejawat melakukan observasi kelas berbasis lembar fokus (misal sebaran interaksi dan waktu bicara guru vs murid) atau merekam sesi ajar sendiri, lalu mendiskusikan hasilnya secara terbuka untuk perbaikan",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Menambah volume suara agar siswa di belakang terdengar lebih jelas tanpa mengubah interaksi",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Mengganti semua posisi duduk setiap hari tanpa pernah mengevaluasi proporsi ceramah guru",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "D",
        "text": "Menyimpulkan sendiri bahwa siswa di bangku belakang memang kurang berminat belajar",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Meminta seluruh siswa menulis pujian tentang gaya mengajar guru di kertas bermerek nama",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Observasi sejawat terfokus (peer observation) dan refleksi berbasis bukti menyingkap blind spot praktik mengajar (seperti dominasi waktu bicara guru atau sebaran perhatian tak merata).",
    "tip": "Buka ruang observasi sejawat terfokus untuk menemukan blind spot interaksi di kelas."
  },
  {
    "code": "PPPK27B-GURU-TEK-067",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Akuntabilitas Pengolahan Nilai Rapor Akhir Semester (Butir 27)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Panduan Pembelajaran & Asesmen Kemendikdasmen",
    "difficulty": "HOTS",
    "stem": "Di akhir semester, Anda harus mengolah nilai rapor berdasarkan hasil berbagai asesmen sumatif lingkup materi dan sumatif akhir semester. Prinsip pengolahan nilai yang paling akuntabel adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memberikan nilai akhir berdasarkan perkiraan kedekatan dan kerapian tulisan siswa",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Menghitung capaian akhir secara objektif dan transparan berdasarkan bukti ketercapaian seluruh Tujuan Pembelajaran (sumatif lingkup materi & akhir) tanpa mencampurkan nilai asesmen diagnostik awal",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Menaikkan nilai secara tidak merata hanya untuk siswa yang orang tuanya sering menghubungi guru",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "D",
        "text": "Hanya mengambil nilai satu kali ujian akhir semester saja dan membuang seluruh bukti capaian proyek serta praktik selama semester",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Menggabungkan hasil tes diagnostik awal hari pertama yang masih rendah ke dalam rata-rata rapor akhir",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Nilai rapor mencerminkan ketercapaian tujuan pembelajaran secara komprehensif dari asesmen sumatif beragam (tes/proyek/praktik) dan tidak menghukum murid lewat skor diagnostik awal.",
    "tip": "Rapor = rangkuman sumatif beragam berbasis TP, BUKAN skor asesmen diagnostik awal."
  },
  {
    "code": "PPPK27B-GURU-TEK-068",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 5 - Memanfaatkan Hasil Survei Lingkungan Belajar / Sulingjar (Butir 31)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Kebijakan Asesmen Nasional Kemendikdasmen",
    "difficulty": "HOTS",
    "stem": "Hasil Rapor Pendidikan dari Survei Lingkungan Belajar menunjukkan skor 'iklim keamanan dan kebinekaan' sekolah cukup baik, tetapi indikator 'dukungan psikologis guru saat siswa mengalami kesulitan' masih perlu ditingkatkan. Langkah konkret di kelas Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengabaikan indikator tersebut karena rata-rata nilai akademik ujian sekolah sudah tinggi",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Meminta siswa mengisi survei tahun depan dengan jawaban seragam 'sangat baik' semua",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Memperkuat umpan balik suportif, membangun kebiasaan mengecek kenyamanan belajar siswa yang kesulitan secara empatik, serta mendiskusikan strategi penguatan iklim psikologis kelas bersama rekan guru",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Menyalahkan pengisi survei karena dianggap tidak memahami kerja keras guru",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Mengurangi target capaian kurikulum agar siswa tidak pernah mengalami kesulitan belajar",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Hasil Sulingjar/Rapor Pendidikan dipakai sebagai cermin perbaikan layanan belajar nyata (dukungan psikologis positif), bukan dimanipulasi atau diabaikan.",
    "tip": "Gunakan temuan Sulingjar untuk memperbaiki praktik dukungan psikologis nyata di kelas."
  },
  {
    "code": "PPPK27B-GURU-TEK-069",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 6 - Mengubah Pengetahuan Deklaratif Menjadi Otomatisasi Prosedural (Butir 32)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Dalam belajar keterampilan kompleks (seperti menulis paragraf efektif, mengoperasikan alat ukur presisi, atau menyusun algoritma dasar), bagaimana hubungan tepat antara pengetahuan deklaratif dan prosedural dalam desain latihan?",
    "options": [
      {
        "id": "A",
        "text": "Menguji keterampilan prosedural sepenuhnya lewat soal hafalan definisi tertulis",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Memisahkan teori deklaratif di semester ganjil dan praktik prosedural baru dilakukan dua tahun kemudian",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "C",
        "text": "Langsung menyuruh siswa praktik bebas tanpa memahami konsep maupun prinsip keselamatan/aturan dasarnya",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Diawali pemahaman deklaratif mengenai konsep dan alasan tiap aturan, dilanjutkan pemodelan serta latihan prosedural terbimbing dengan umpan balik segera, hingga tercapai kelancaran mandiri pada konteks beragam",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Cukup mengajarkan pengetahuan deklaratif saja karena keterampilan prosedural pasti muncul otomatis tanpa latihan",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "Pembelajaran keterampilan efektif menjembatani pengetahuan deklaratif ('tahu apa & mengapa') menuju pengetahuan prosedural ('tahu bagaimana') melalui pemodelan dan latihan terumpan balik.",
    "tip": "Deklaratif (tahu konsep & alasan) -> Pemodelan -> Latihan prosedural terumpan balik -> Mahir mandiri."
  },
  {
    "code": "PPPK27B-GURU-TEK-070",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 6 - Mengurangi Beban Kognitif Ekstrinsik / Split-Attention Effect (Butir 33)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Saat membuat lembar kerja bergambar diagram anatomi atau peta konsep, menempatkan keterangan angka pada halaman terpisah membuat siswa terus bolak-balik halaman dan cepat lupa (split-attention effect). Perbaikan desain paling ramah memori kerja adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memperkecil ukuran huruf label hingga sangat rapat supaya seluruh teks bab muat di satu halaman",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Menghapus diagram sama sekali dan menggantinya dengan tiga halaman teks narasi penuh",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Memperbanyak bingkai hiasan warna-warni di sekeliling diagram agar halaman lebih meriah",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Memisahkan daftar keterangan pada lampiran paling belakang agar gambar tampak bersih tanpa teks",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Meletakkan label keterangan ringkas tepat berdekatan dengan bagian diagram terkait pada satu bidang pandang agar memori kerja siswa fokus memproses makna, bukan mencari-cari nomor",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Prinsip kedekatan spasial (spatial contiguity) dalam Teori Beban Kognitif menempatkan teks penjelas terintegrasi langsung di dekat bagian visual terkait guna menekan beban kognitif ekstrinsik.",
    "tip": "Integrasikan label ringkas tepat di bagian visual terkait (cegah split-attention) untuk menghemat working memory."
  },
  {
    "code": "PPPK27B-GURU-TEK-071",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 6 - Interleaving Practice (Latihan Campuran Terstruktur) (Butir 32-33)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Siswa sering mudah mengerjakan soal latihan di akhir subbab karena sudah tahu rumus mana yang sedang dibahas, tetapi bingung memilih strategi saat soal dari berbagai topik dicampur pada ujian akhir. Strategi kognitif terbaik untuk mengatasi masalah ini adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Setelah pemahaman dasar tiap konsep terbentuk, berikan latihan campuran terstruktur (interleaving) yang memadukan beberapa jenis masalah terkait agar siswa berlatih membedakan dan memilih strategi yang tepat",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Menyuruh siswa menghafal urutan halaman buku paket agar ingat posisi rumus",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Langsung mencampur 10 konsep baru yang belum pernah diajarkan sejak menit pertama pertemuan",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Menuliskan nama rumus yang harus dipakai di samping setiap nomor soal ujian",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Selalu mengelompokkan 50 soal berjenis persis sama dalam satu sesi tanpa pernah mencampurnya",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "Interleaving (latihan silang/campuran setelah dasar dikuasai) melatih diskriminasi konsep—kemampuan mengenali jenis masalah dan memilih strategi pemecahan yang tepat di situasi nyata.",
    "tip": "Interleaving (campur soal terkait setelah dasar paham) -> melatih kemampuan memilih strategi yang tepat."
  },
  {
    "code": "PPPK27B-GURU-TEK-072",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 6 - Elaborative Interrogation / Tanya 'Mengapa' untuk Memori Jangka Panjang (Butir 33)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Agar fakta dan konsep baru tidak mudah menguap dari ingatan siswa keesokan harinya, teknik elaborasi kognitif yang paling kuat menautkan informasi baru ke memori jangka panjang (long-term memory) adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Meminta siswa membaca kalimat yang sama berulang-ulang sepuluh kali dengan suara pelan",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Membiasakan siswa menjawab pertanyaan 'mengapa hal ini terjadi?' dan 'bagaimana kaitannya dengan pengetahuan yang sudah saya ketahui sebelumnya?' menggunakan penjelasan kata-kata sendiri",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Menyuruh siswa mewarnai hampir seluruh kalimat di buku teks menggunakan stabilo neon",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Meminta siswa menyalin ulang definisi dari papan tulis tanpa pernah mendiskusikan alasannya",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Memberikan catatan jadi untuk dihafalkan tepat sebelum bel ujian berbunyi",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Elaborasi ('mengapa' dan penautan pada skema pengetahuan lama) menciptakan jaringan asosiasi mendalam di memori jangka panjang sehingga jauh lebih mudah dipanggil kembali.",
    "tip": "Tanya 'mengapa?' & tautkan ke pengetahuan lama (elaborasi) jauh lebih kuat dari sekadar membaca ulang/stabilo."
  },
  {
    "code": "PPPK27B-GURU-TEK-073",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 6 - Aktivasi Skema Pengetahuan Awal (Prior Knowledge) (Butir 32-33)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Secara kognitif, mengapa mengaktifkan pengetahuan awal siswa (misalnya lewat tabel K-W-L: Know–Want to know–Learned) di awal pelajaran sangat krusial sebelum memperkenalkan materi baru?",
    "options": [
      {
        "id": "A",
        "text": "Karena aktivitas tersebut sekadar pemanasan santai untuk menghabiskan 15 menit pertama kelas",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Karena tabel K-W-L digunakan untuk menggantikan seluruh penilaian sumatif di akhir semester",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "C",
        "text": "Karena otak menyimpan informasi baru dengan menautkannya pada skema yang sudah ada di memori jangka panjang sekaligus membantu guru mendeteksi miskonsepsi awal sejak dini",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Karena siswa tidak perlu lagi belajar materi baru apabila sudah menuliskan hal yang mereka tahu",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Karena memori kerja manusia memiliki kapasitas tak terbatas bila sudah mengisi tabel",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Skema pengetahuan awal berperan sebagai 'jangkar' bagi informasi baru sekaligus membongkar miskonsepsi yang dapat menghambat pemahaman jika tidak segera diluruskan.",
    "tip": "Aktivasi prior knowledge (K-W-L) = siapkan jangkar skema di LTM + deteksi dini miskonsepsi."
  },
  {
    "code": "PPPK27B-GURU-TEK-074",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 6 - Peran Jeda, Tidur, dan Pemrosesan Bertahap bagi Konsolidasi Memori (Butir 33)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Dalam sesi pelajaran berdurasi 2–3 jam pelajaran berturut-turut pada materi padat, banyak siswa mulai kehilangan daya serap setelah menit ke-40. Strategi ramah cara kerja otak (brain-friendly) yang paling efektif menjaga fokus adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memberi siswa kebebasan bermain gim ponsel selama 30 menit di tengah pelajaran",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "B",
        "text": "Menyampaikan ceramah nonstop selama 90 menit penuh agar materi selesai sebelum siswa lelah",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Menyuruh siswa menahan kantuk dengan berdiri menghadap tembok sampai jam berakhir",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Membagi sesi menjadi segmen-segmen terfokus 15–20 menit yang diselingi aktivitas pemrosesan aktif (diskusi pasangan, latihan singkat, atau peregangan ringan) agar memori kerja sempat mengonsolidasi informasi",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Mempercepat kecepatan bicara guru dua kali lipat agar semua slide sempat terbaca",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Pemecahan sesi (segmenting) dengan jeda pemrosesan aktif mencegah kejenuhan memori kerja dan meningkatkan konsolidasi konsep.",
    "tip": "Segmentasi 15–20 menit + aktivitas pemrosesan aktif menjaga working memory tetap segar."
  },
  {
    "code": "PPPK27B-GURU-TEK-075",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 6 - Pemodelan Berpikir Bersuara / Think-Aloud (Butir 32)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Saat mengajarkan strategi memahami teks bacaan sulit atau memecahkan soal cerita multi-langkah, siswa sering tidak tahu bagaimana cara memulai berpikir. Teknik kognitif yang paling membuka proses berpikir ahli bagi siswa adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Guru menyuruh siswa mencari sendiri cara berpikirnya tanpa contoh karena dianggap akan membatasi kreativitas",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "B",
        "text": "Guru meminta siswa yang sudah bisa maju diam-diam menuliskan jawaban di papan tanpa bersuara",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Guru hanya membagikan rumus jadi dalam kotak tebal untuk dihafal",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Guru langsung menuliskan hasil akhir jawaban di papan tulis tanpa menjelaskan alur pertimbangannya",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Guru mempraktikkan think-aloud (menyuarakan langkah penalaran, cara memeriksa petunjuk penting, hingga cara mengecek kembali kesalahan saat memecahkan contoh soal), lalu melatih siswa melakukan hal serupa secara berpasangan",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Cognitive apprenticeship lewat think-aloud membuat proses mental tersembunyi (cara menganalisis dan memantau diri) menjadi eksplisit dan dapat ditiru siswa.",
    "tip": "Think-aloud = tampakkan alur berpikir & cara cek ulang secara eksplisit agar murid bisa menirunya."
  },
  {
    "code": "PPPK27B-GURU-TEK-076",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 6 - Pengujian Tanpa Tekanan (Low-Stakes Quizzing) untuk Retensi (Butir 33)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Mengapa kuis singkat 3–5 pertanyaan tanpa bobot rapor (low-stakes quiz) di awal atau akhir pertemuan sangat dianjurkan dalam ilmu kognitif pembelajaran?",
    "options": [
      {
        "id": "A",
        "text": "Karena memicu efek pengujian (testing effect / retrieval practice) yang memperkuat ingatan jangka panjang dan memberi peta langsung bagian mana yang belum dikuasai tanpa menimbulkan kecemasan nilai",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Karena dengan sering memberi kuis, guru tidak perlu lagi menjelaskan materi pelajaran",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "C",
        "text": "Karena kuis singkat menggantikan sepenuhnya kebutuhan diskusi dan proyek kolaboratif",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Karena siswa menjadi takut jika sewaktu-waktu nilainya diumumkan di depan kelas",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Karena kuis tanpa nilai membuat siswa tidak perlu serius memikirkan jawabannya",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "Testing effect membuktikan bahwa aktivitas mengingat kembali informasi secara aktif dalam suasana aman (tanpa ancaman nilai rapor) memperkuat retensi jauh lebih baik daripada membaca ulang.",
    "tip": "Low-stakes quiz = retrieval practice kuat + umpan balik cepat + bebas kecemasan nilai."
  },
  {
    "code": "PPPK27B-GURU-TEK-077",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Kode Etik Guru Terhadap Teman Sejawat (Butir 34)",
    "regulationRef": "Surat MenPANRB B/5457/2024; UU No. 14/2005",
    "difficulty": "HOTS",
    "stem": "Seorang wali murid datang kepada Anda mengeluhkan cara mengajar rekan guru lain di sekolah Anda dengan nada penuh emosi. Sikap profesional yang menjaga kode etik sesama pendidik adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Ikut membenarkan keluhan orang tua dan menceritakan kekurangan lain dari rekan guru tersebut agar orang tua merasa dipahami",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Mendengarkan keluhan orang tua secara tenang tanpa ikut menjelekkan rekan sejawat, menjaga martabat profesi, lalu menyampaikan masukan secara konstruktif dan privat kepada rekan tersebut atau memfasilitasi dialog profesional bersama pimpinan/wali kelas",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Menceritakan keluhan orang tua tersebut sebagai bahan gosip di ruang guru tanpa memberi tahu rekan yang bersangkutan",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Membela rekan guru tersebut secara emosional dan memarahi orang tua karena dianggap tidak sopan",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Menyarankan orang tua menyebarkan keluhannya di media sosial agar rekan guru tersebut ditegur dinas",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Kode etik profesi guru mewajibkan menjaga kehormatan rekan sejawat di depan publik/wali murid, sembari menyelesaikan persoalan mutu secara dewasa melalui jalur internal yang konstruktif.",
    "tip": "Jangan jelekkan rekan di depan wali murid -> dengar tenang -> selesaikan profesional via jalur internal."
  },
  {
    "code": "PPPK27B-GURU-TEK-078",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Etika Penggunaan Dana BOSP & Transparansi Kegiatan Kelas (Butir 34)",
    "regulationRef": "Permendikdasmen No. 8/2026; Surat MenPANRB B/5457/2024",
    "difficulty": "HOTS",
    "stem": "Anda diminta mengelola kegiatan praktik kelas yang sudah dianggarkan dalam RKAS/dana BOSP sekolah. Seorang pengurus kelas mengusulkan memungut iuran wajib tambahan bernilai besar kepada seluruh orang tua tanpa dasar aturan dan tanpa laporan rinci. Sikap berintegritas Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membatalkan seluruh kegiatan praktik pembelajaran meski anggaran resminya sudah tersedia di sekolah",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Menyetujui pungutan wajib dan membagi sebagian sisanya sebagai uang lelah panitia guru",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Menolak pungutan wajib di luar ketentuan secara santun, mengoptimalkan alokasi anggaran resmi RKAS/BOSP secara transparan dan akuntabel, serta menyesuaikan rancangan praktik agar bermutu tanpa membebani keluarga siswa",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Menyetujui pungutan wajib tersebut asalkan pengumpulannya dilakukan oleh pengurus kelas bukan guru langsung",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Tetap memungut biaya wajib dan melarang siswa yang belum membayar mengikuti ujian praktik",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      }
    ],
    "explanation": "Sekolah negeri dilarang melakukan pungutan wajib yang melanggar regulasi BOSP/Komite Sekolah; guru ASN menjunjung transparansi RKAS dan menjamin hak belajar seluruh murid.",
    "tip": "Optimalkan anggaran resmi secara akuntabel + tolak pungutan liar yang membebani/mendiskriminasi murid."
  },
  {
    "code": "PPPK27B-GURU-TEK-079",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Pencegahan Kekerasan Seksual & Ruang Aman di Sekolah (Butir 36)",
    "regulationRef": "Permendikbudristek No. 46/2023; Surat MenPANRB B/5457/2024",
    "difficulty": "HOTS",
    "stem": "Anda menyaksikan adanya ucapan bernada pelecehan verbal (catcalling/body shaming) antarsiswa di koridor sekolah yang membuat seorang siswi tampak tertekan dan menunduk. Tindakan cepat sesuai mandat PPKSP (Permendikbudristek 46/2023) adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyuruh korban segera melupakan ucapan tersebut tanpa memberi pembinaan kepada pelaku",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Membiarkan siswa lain merekam kejadian tersebut untuk diunggah sebagai peringatan",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Membiarkannya karena menganggap ucapan tersebut hanya candaan remaja biasa yang tidak menyentuh fisik",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Segera menghentikan perilaku tersebut dengan tegas tanpa kekerasan, memastikan keamanan dan kenyamanan psikologis korban, lalu menindaklanjuti pembinaan pelaku serta melaporkannya ke TPPK/BK sesuai prosedur sekolah",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Menyalahkan cara berpakaian atau sikap korban di depan pelaku agar kejadian tidak terulang",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Permendikbudristek 46/2023 menegaskan kekerasan psikis/seksual verbal termasuk bentuk kekerasan yang wajib segera dihentikan dengan pendekatan berperspektif korban (tanpa victim-blaming) dan melibatkan TPPK.",
    "tip": "Hentikan segera -> lindungi korban (anti victim-blaming) -> bina pelaku & lapor mekanisme TPPK."
  },
  {
    "code": "PPPK27B-GURU-TEK-080",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Keamanan Digital & Literasi Privasi Siswa (Butir 35-36)",
    "regulationRef": "UU No. 27/2022 tentang PDP; Surat MenPANRB B/5457/2024",
    "difficulty": "HOTS",
    "stem": "Saat menugaskan proyek pembuatan video atau blog belajar siswa yang akan dipublikasikan, langkah perlindungan anak di ruang digital (child online safety) yang wajib diterapkan guru adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mewajibkan seluruh siswa mengunggah video lengkap dengan nama lengkap, kelas, dan lokasi rumah secara publik agar mudah dinilai",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Melarang selamanya seluruh proyek berbasis multimedia karena dianggap terlalu berisiko",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Meminta siswa membagikan kata sandi akun belajar mereka di grup kelas agar mudah dicek guru",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Menggunakan akun media sosial publik milik siswa tanpa peduli komentar negatif dari warganet asing",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "E",
        "text": "Menyepakati aturan privasi bersama (tidak mencantumkan alamat rumah, nomor telepon pribadi, atau data sensitif anak), meminta persetujuan orang tua bila dipublikasikan terbuka, atau membatasi akses hanya di platform internal kelas",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Perlindungan anak di ruang digital memadukan edukasi privasi, pembatasan data identitas sensitif, persetujuan orang tua, dan pemanfaatan ruang publikasi internal yang aman.",
    "tip": "Jaga privasi data anak + ruang publikasi internal aman/izin orang tua."
  },
  {
    "code": "PPPK27B-GURU-TEK-081",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Menjaga Kesehatan Mental & Anti-Burnout Pendidik (Butir 35 & 39)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Beban administrasi, jadwal mengajar padat, dan persoalan pribadi sempat membuat Anda merasa sangat kelelahan emosional sehingga nyaris kehilangan kesabaran di depan kelas. Langkah profesional mengelola kesejahteraan diri (teacher well-being) adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyadari tanda kelelahan secara jujur, mengambil jeda tenang sejenak untuk meregulasi emosi sebelum merespons murid, menata ulang prioritas kerja, serta berdiskusi suportif dengan rekan sejawat/pimpinan agar mutu layanan kelas tetap hangat dan stabil",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Melampiaskan kekesalan pada siswa yang sedikit ribut agar kelas langsung sunyi",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Sering meninggalkan jam mengajar tanpa izin dan tanpa tugas terstruktur demi menenangkan diri",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Menyerahkan seluruh tanggung jawab mengajar kepada siswa secara mandiri sepanjang minggu",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Tetap memaksakan diri bekerja lembur tanpa istirahat sambil bersikap ketus kepada murid dan rekan",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Kematangan kepribadian guru mencakup kesadaran diri mengelola stres (self-regulation) secara sehat agar emosi negatif tidak pernah dilimpahkan kepada peserta didik.",
    "tip": "Kenali sinyal lelah -> regulasi diri sehat + atur prioritas + dukungan sejawat, JANGAN lampiaskan ke murid."
  },
  {
    "code": "PPPK27B-GURU-TEK-082",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Menumbuhkan Budaya Sekolah Bebas Intoleransi (Butir 37)",
    "regulationRef": "Surat MenPANRB B/5457/2024; PermenPANRB 38/2017",
    "difficulty": "HOTS",
    "stem": "Di sekolah Anda yang siswanya berasal dari beragam agama dan suku, seorang siswa baru dari kelompok minoritas tampak dijauhi saat jam istirahat. Peran proaktif guru dalam membangun budaya inklusif adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membiarkannya beradaptasi sendiri selama beberapa bulan agar mentalnya menjadi kuat",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Menyambutnya dengan hangat, memfasilitasi aktivitas perkenalan dan kolaborasi kelas yang merangkul semua siswa secara setara, serta menanamkan nilai persahabatan lintas latar belakang tanpa melabeli perbedaan secara canggung",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Menyuruhnya duduk sendirian di ruang guru setiap jam istirahat agar merasa aman",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Memarahi seluruh kelas di lapangan upacara karena tidak mau berteman dengannya",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Meminta siswa baru tersebut mengubah seluruh kebiasaannya agar persis sama dengan kelompok mayoritas",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Guru membangun jembatan penerimaan sosial secara alami dan bermartabat melalui iklim kelas inklusif dan kolaborasi setara.",
    "tip": "Fasilitasi interaksi positif setara secara hangat tanpa mempermalukan atau mengisolasi murid baru."
  },
  {
    "code": "PPPK27B-GURU-TEK-083",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Layanan Bimbingan Minat, Bakat & Arah Karier Siswa (Butir 38)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Seorang siswa jenjang SMP/SMA/SMK bingung memilih arah peminatan studi atau ekstrakurikuler karena orang tuanya menginginkan bidang teknik sementara ia sangat berminat di bidang seni dan komunikasi. Peran pendampingan guru yang paling bijak adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengatakan bahwa pilihan peminatan tidak penting karena semua jurusan sama saja",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Menentukan sendiri jurusan masa depannya berdasarkan nilai satu mata pelajaran Anda saja",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "C",
        "text": "Mendengarkan aspirasi siswa dengan empati, membantunya memetakan potensi serta peluang masa depan secara objektif bersama guru BK, dan memfasilitasi komunikasi terbuka yang sehat antara siswa dan orang tuanya",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Memintanya menentang keputusan orang tuanya secara sepihak tanpa perlu berdiskusi lagi",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Menyuruhnya menuruti 100% kehendak orang tuanya dan melupakan minat pribadinya",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Pendampingan pengembangan potensi dan karier siswa memadukan pemetaan bakat-minat objektif, kolaborasi guru BK, dan jembatan komunikasi konstruktif dengan keluarga.",
    "tip": "Dampingi pemetaan potensi + libatkan guru BK + jembatani dialog sehat anak & orang tua."
  },
  {
    "code": "PPPK27B-GURU-TEK-084",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Memahami Peran Strategis JF Guru dalam PermenPANRB 7/2026 (Butir 39)",
    "regulationRef": "PermenPANRB No. 7/2026; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Sesuai arah pembinaan Jabatan Fungsional Guru terkini (PermenPANRB Nomor 7 Tahun 2026) yang menekankan profesionalisme dan dampak nyata pada pembelajaran, indikator keberhasilan kinerja guru yang paling esensial adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Banyaknya sertifikat webinar daring yang dikumpulkan meskipun tidak berkaitan dengan kebutuhan kelas",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "B",
        "text": "Tingginya persentase siswa yang mendapat nilai sempurna karena soal ujian dibuat sangat mudah",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "C",
        "text": "Banyaknya jumlah lembaran dokumen administrasi cetak yang disalin dari templat internet tanpa diterapkan di kelas",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "D",
        "text": "Peningkatan nyata pada kualitas proses pembelajaran, kenyamanan lingkungan belajar, serta kemajuan kompetensi dan karakter peserta didik yang didukung refleksi dan pengembangan diri berkelanjutan",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Lamanya masa kerja semata tanpa upaya pembaruan metode mengajar",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Paradigma pembinaan JF Guru modern (PermenPANRB 7/2026 & pengelolaan kinerja GTK) berorientasi pada dampak autentik pembelajaran murid dan pengembangan kompetensi berkelanjutan, bukan tumpukan kertas formalitas.",
    "tip": "Orientasi kinerja JF Guru 2026/2027 = dampak nyata pada mutu belajar murid + refleksi berkelanjutan."
  },
  {
    "code": "PPPK27B-GURU-TEK-085",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Berbagi Praktik Baik di Forum KKG/MGMP/Platform Profesi (Butir 39)",
    "regulationRef": "Surat MenPANRB B/5457/2024; PermenPANRB No. 7/2026",
    "difficulty": "HOTS",
    "stem": "Anda baru saja berhasil menerapkan metode pembelajaran kontekstual yang meningkatkan keaktifan dan hasil numerasi siswa di kelas Anda secara signifikan. Langkah pengembangan profesi paling berdampak luas adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mewajibkan seluruh guru lain meniru persis metode Anda tanpa membolehkan penyesuaian konteks kelas mereka",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Menjual modul praktik baik yang dikembangkan saat jam dinas sekolah secara komersial sepihak",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "C",
        "text": "Membagikan hanya foto-foto seru di kelas tanpa menjelaskan rancangan, hambatan, maupun bukti dampaknya",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Menyimpan metode tersebut untuk diri sendiri agar kelas Anda selalu tampak lebih unggul dari guru lain",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Mendokumentasikan langkah, tantangan, serta bukti dampaknya secara jujur dan sistematis, lalu membagikannya sebagai bahan diskusi dan adaptasi bersama rekan sejawat di Kombel/KKG/MGMP",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Berbagi praktik baik yang autentik, transparan soal tantangan, dan terbuka untuk diadaptasi mengangkat mutu pendidikan secara kolektif di ekosistem sekolah/daerah.",
    "tip": "Dokumentasikan jujur (proses + tantangan + bukti dampak) -> bagikan kolaboratif di Kombel/KKG/MGMP."
  },
  {
    "code": "PPPK27B-GURU-TEK-086",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Kolaborasi dengan Dunia Usaha/Komunitas Lokal untuk Pembelajaran (Butir 38)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Untuk memperkaya wawasan dunia nyata siswa (seperti profesi lokal, kewirausahaan, atau pelestarian lingkungan), bentuk kemitraan sekolah dengan praktisi/komunitas setempat yang paling terstruktur adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Merancang sesi kelas inspirasi/kunjungan belajar terencana yang diselaraskan dengan tujuan pembelajaran, melibatkan persetujuan sekolah dan orang tua, serta menyiapkan panduan pertanyaan dan refleksi siswa",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "B",
        "text": "Mengundang kenalan pribadi secara mendadak tanpa koordinasi kepala sekolah dan tanpa kaitan dengan materi belajar",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "C",
        "text": "Menyerahkan seluruh jam pelajaran selama sebulan penuh kepada pihak luar tanpa pendampingan guru",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Mengajak siswa berkunjung ke lokasi usaha yang berbahaya tanpa izin tertulis orang tua maupun prosedur K3",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Menolak segala bentuk kolaborasi dengan masyarakat sekitar karena dianggap merepotkan",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      }
    ],
    "explanation": "Kemitraan pembelajaran dengan praktisi/komunitas wajib selaras tujuan belajar, aman secara prosedural (izin sekolah/orang tua), dan dibingkai refleksi pedagogis.",
    "tip": "Kemitraan praktisi = selaras tujuan belajar + izin resmi/aman + panduan pertanyaan & refleksi."
  },
  {
    "code": "PPPK27B-GURU-TEK-087",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Penanganan Kondisi Darurat Kesehatan Siswa di Sekolah (Butir 36)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Perdirjen GTK 2626/2023",
    "difficulty": "HOTS",
    "stem": "Saat jam pelajaran berlangsung, seorang siswa mendadak mengalami sesak napas berat dan pucat (diduga kambuh asma/alergi berat). Urutan tindakan pertolongan dan keselamatan paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Panik dan meninggalkan seluruh siswa lain di kelas tanpa pengawasan sambil berlari ke luar gerbang",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "B",
        "text": "Tetap tenang, segera membawa/menempatkan siswa pada posisi nyaman dengan sirkulasi udara baik di UKS, meminta bantuan petugas UKS/rekan guru menjaga kelas, segera menghubungi orang tua serta layanan medis/puskesmas terdekat, dan tidak memberi obat keras sembarangan tanpa resep",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "C",
        "text": "Membiarkannya beristirahat sendiri di bangku belakang hingga jam pulang sekolah tiba",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "D",
        "text": "Menyuruhnya pulang berjalan kaki sendirian ke rumah karena terlihat tidak sanggup mengikuti pelajaran",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "E",
        "text": "Langsung memberinya obat sembarangan milik pribadi guru tanpa mengetahui riwayat alergi siswa",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "Prosedur keselamatan darurat medis sekolah: tetap tenang, beri pertolongan pertama aman tanpa obat sembarangan, jamin pengawasan kelas lain, dan segera rujuk medis serta hubungi orang tua.",
    "tip": "Darurat medis = tenang + posisi aman/UKS + jangan beri obat sembarangan + hubungi orang tua & faskes."
  },
  {
    "code": "PPPK27B-GURU-TEK-088",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Integritas Pelaksanaan Ujian/Asesmen Sekolah (Butir 34)",
    "regulationRef": "Surat MenPANRB B/5457/2024; UU No. 20/2023",
    "difficulty": "HOTS",
    "stem": "Saat mengawas asesmen akhir sekolah, Anda mendengar seorang rekan pengawas menyarankan agar sedikit melonggarkan pengawasan supaya nilai rata-rata sekolah terlihat tinggi di tingkat kabupaten. Sikap berintegritas Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memberikan kode jawaban secara samar pada beberapa soal tersulit saja",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Pura-pura tidak melihat ketika ada siswa yang membuka catatan kecil di bawah meja",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "C",
        "text": "Menolak usulan tersebut secara sopan dan tegas, menegakkan tata tertib pengawasan secara jujur dan adil, serta meyakini bahwa hasil autentik adalah dasar terbaik untuk memajukan mutu sekolah",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "D",
        "text": "Ikut melonggarkan pengawasan demi menjaga nama baik sekolah di hadapan dinas pendidikan",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "E",
        "text": "Menjaga pengawasan ketat hanya saat kepala sekolah lewat di depan pintu kelas",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      }
    ],
    "explanation": "Kejujuran asesmen membangun karakter antikorupsi sejak bangku sekolah dan menghasilkan data evaluasi mutu pendidikan yang valid.",
    "tip": "Integritas pengawasan ujian mutlak: jujur dan adil adalah pendidikan karakter paling nyata."
  },
  {
    "code": "PPPK27B-GURU-TEK-089",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Transparansi Komunikasi Saat Terjadi Insiden di Sekolah (Butir 35-36)",
    "regulationRef": "Surat MenPANRB B/5457/2024; Permendikbudristek No. 46/2023",
    "difficulty": "HOTS",
    "stem": "Seorang siswa terjatuh ringan saat aktivitas olahraga dan mengalami luka lecet di lutut yang sudah segera dibersihkan di UKS. Cara komunikasi terbaik kepada orang tua siswa tersebut adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menunggu sampai orang tua menyadari sendiri lukanya di rumah baru menjelaskan jika ditanya",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "B",
        "text": "Menyampaikan secara dramatis seolah-olah terjadi cedera parah sebelum memastikan kondisi sebenarnya",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Menyalahkan siswa tersebut di hadapan orang tuanya sebagai anak yang ceroboh",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "D",
        "text": "Segera menginformasikan kejadian secara jujur, tenang, dan proporsional kepada orang tua beserta tindakan pertolongan pertama yang telah dilakukan di UKS dan kondisi terkini anaknya",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      },
      {
        "id": "E",
        "text": "Menyembunyikan kejadian tersebut agar orang tua tidak khawatir dan tidak menegur sekolah",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      }
    ],
    "explanation": "Keterbukaan proaktif yang jujur dan menenangkan membangun kepercayaan tinggi antara keluarga dan satuan pendidikan.",
    "tip": "Komunikasi insiden = segera + jujur + tenang + jelaskan penanganan UKS & kondisi terkini."
  },
  {
    "code": "PPPK27B-GURU-TEK-090",
    "category": "TKP",
    "subTrack": "TEKNIS",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Klaster 7 - Refleksi Perencanaan Karier Jangka Panjang & Lifelong Learning (Butir 39)",
    "regulationRef": "PermenPANRB No. 7/2026; Surat MenPANRB B/5457/2024",
    "difficulty": "HOTS",
    "stem": "Memasuki era perubahan teknologi pendidikan yang cepat menuju tahun 2027 dan seterusnya, sikap belajar sepanjang hayat (lifelong learning) yang paling tepat bagi seorang guru PPPK adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Merasa proses belajar sudah selesai setelah resmi menerima SK pengangkatan sebagai ASN PPPK",
        "score": 4,
        "reason": "Bobot 4/5. Tindakan positif dan konstruktif, namun masih bisa lebih terarah atau kolaboratif."
      },
      {
        "id": "B",
        "text": "Hanya mempelajari hal baru apabila ada aturan wajib yang disertai sanksi pemotongan tunjangan",
        "score": 3,
        "reason": "Bobot 3/5. Tindakan cukup baik tetapi bersifat parsial atau kurang tuntas mengatasi akar masalah."
      },
      {
        "id": "C",
        "text": "Menyerahkan seluruh inovasi pembelajaran kepada guru-guru yang baru lulus kuliah saja",
        "score": 1,
        "reason": "Bobot 1/5. Tidak sesuai prinsip pembelajaran yang aman, adil, dan berpusat pada murid."
      },
      {
        "id": "D",
        "text": "Mengikuti tren aplikasi teknologi viral secara membabi buta tanpa mengevaluasi manfaat pedagogisnya",
        "score": 2,
        "reason": "Bobot 2/5. Tindakan kurang tepat atau belum mencerminkan praktik pedagogik profesional."
      },
      {
        "id": "E",
        "text": "Secara sadar menetapkan target pengembangan diri tahunan (literasi pedagogik mutakhir, diferensiasi, inklusi, dan pemanfaatan teknologi tepat guna), aktif belajar dari umpan balik murid/rekan, serta menerapkannya secara terukur di kelas",
        "score": 5,
        "reason": "Bobot 5/5 (Optimal SJT Guru). Tindakan paling berpihak pada murid, sistematis, dan selaras standar profesi."
      }
    ],
    "explanation": "Guru pembelajar sepanjang hayat memadukan refleksi diri, pembaruan kompetensi pedagogis-teknologis yang relevan, dan penerapan nyata bagi kemajuan peserta didik.",
    "tip": "SK ASN adalah awal pengabdian, bukan akhir belajar -> tetapkan rencana pengembangan diri terukur."
  },
  {
    "code": "PPPK27B-GURU-MAN-001",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Integritas - Kejujuran Daftar Hadir Pelatihan",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Dalam bimbingan teknis guru selama tiga hari di hotel, seorang rekan meminta Anda menandatangani daftar hadir hari ketiga atas namanya karena ia ingin pulang lebih awal tanpa izin panitia. Sikap Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menolak permintaan tersebut dengan sopan dan tegas, serta menyarankannya melapor secara resmi kepada panitia bila memiliki keperluan darurat",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Ikut pulang lebih awal bersamanya dan meminta peserta lain menandatangani absensi kalian berdua",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Menandatanganinya sekali ini saja agar ia tetap menerima sertifikat dan uang harian penuh",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Menolak menandatangani daftar hadirnya namun membiarkannya mencari rekan lain yang bersedia memalsukan tanda tangannya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Integritas menuntut kejujuran administratif dan penolakan tegas terhadap pemalsuan dokumen kehadiran resmi yang berkaitan dengan anggaran dan sertifikasi.",
    "tip": "Tolak pemalsuan presensi secara santun & arahkan pada prosedur izin resmi."
  },
  {
    "code": "PPPK27B-GURU-MAN-002",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Integritas - Kepatuhan Aturan Peminjaman Aset Sekolah",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Seorang tetangga dekat meminjam proyektor dan pelantang suara inventaris sekolah untuk acara resepsi keluarga di akhir pekan. Sebagai penanggung jawab sarana prasarana sekolah, sikap Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Meminjamkannya secara diam-diam di malam hari asalkan dikembalikan sebelum Senin pagi",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "B",
        "text": "Menolak secara santun dengan menjelaskan bahwa inventaris sekolah adalah aset negara khusus untuk kegiatan pendidikan dan kedinasan yang tidak boleh digunakan untuk keperluan komersial atau pribadi",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Meminjamkannya dengan syarat tetangga tersebut menandatangani surat pernyataan pribadi dan berjanji menjaga barangnya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Meminjamkannya dengan meminta uang sewa pribadi untuk tambahan kas ruangan",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Integritas tata kelola BMN/BMD melarang penggunaan aset pendidikan negara di luar peruntukan kedinasan tanpa ketentuan resmi.",
    "tip": "Aset sekolah adalah aset negara untuk layanan pendidikan -> tolak peminjaman pribadi secara santun."
  },
  {
    "code": "PPPK27B-GURU-MAN-003",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Integritas - Akurasi Laporan Kinerja & E-Kinerja",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Saat menyusun bukti dukung e-Kinerja semesteran, salah satu kegiatan kokurikuler yang direncanakan memang belum sempat terlaksana akibat bencana banjir daerah. Tindakan berintegritas Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengosongkan laporan tanpa penjelasan dan berharap pimpinan tidak memeriksanya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Meminta bantuan rekan membuatkan berita acara pelaksanaan fiktif demi menjaga predikat kinerja",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "C",
        "text": "Melaporkan kondisi riil secara jujur disertai bukti hambatan objektif dan rencana penjadwalan ulang kepada pimpinan tanpa mengada-ada dokumentasi",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "D",
        "text": "Menggunakan foto kegiatan tahun lalu lalu mengganti tanggalnya agar seluruh target tampak tercapai 100%",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Akuntabilitas laporan kinerja ASN menuntut pelaporan faktual berbasis bukti nyata disertai penjelasan hambatan objektif dan rencana tindak lanjut.",
    "tip": "Lapor fakta riil + lampirkan kendala objektif + rencana penjadwalan ulang; haram rekayasa dokumentasi."
  },
  {
    "code": "PPPK27B-GURU-MAN-004",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Integritas - Menjaga Kerahasiaan Naskah Soal Ujian",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Anda dipercaya menjadi tim penyusun naskah asesmen sumatif bersama sekolah. Sehari sebelum ujian, seorang kenalan dari luar sekolah meminta salinan soal dengan alasan ingin melatih anaknya di rumah. Sikap Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menjual salinan naskah soal tersebut sebagai bahan bimbingan belajar pribadi",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Menolak memberikan file soalnya tetapi membacakan secara lisan lima nomor soal tersulit saja",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Memberikan salinan soal dengan syarat tidak disebarkan kepada orang tua lainnya",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Menolak permintaan tersebut secara tegas dan sopan karena naskah ujian bersifat rahasia negara/sekolah, lalu mengarahkannya belajar dari kisi-kisi materi resmi yang terbuka bagi seluruh siswa",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      }
    ],
    "explanation": "Menjaga kerahasiaan instrumen ujian menegakkan asas keadilan, integritas akademik, dan keamanan dokumen kedinasan.",
    "tip": "Lindungi kerahasiaan soal ujian mutlak; arahkan pada kisi-kisi resmi yang terbuka untuk semua."
  },
  {
    "code": "PPPK27B-GURU-MAN-005",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Kerja Sama - Sinergi Guru Kelas & Guru Mata Pelajaran",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Siswa mengeluhkan tumpukan tugas proyek besar yang batas pengumpulannya bersamaan pada hari yang sama dari empat mata pelajaran berbeda. Inisiatif kerja sama Anda bersama rekan guru adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengajak rekan guru lintas mata pelajaran menyinkronkan kalender penugasan atau merancang satu proyek terintegrasi yang menilai capaian beberapa mata pelajaran sekaligus sehingga beban siswa terukur dan bermutu",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Menghapus seluruh tugas proyek pada mata pelajaran Anda tanpa berdiskusi dengan tim kurikulum",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Tetap mempertahankan tenggat tugas mata pelajaran sendiri karena sudah tercantum di silabus awal semester",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Menyarankan siswa memilih sendiri tugas mana yang ingin dikerjakan terlebih dahulu tanpa koordinasi antarguru",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      }
    ],
    "explanation": "Kerja sama antarpendidik melalui sinkronisasi jadwal dan integrasi proyek lintas mapel meningkatkan mutu belajar sekaligus menjaga kesejahteraan belajar siswa.",
    "tip": "Kolaborasi lintas guru: sinkronkan jadwal atau integrasikan proyek lintas mapel."
  },
  {
    "code": "PPPK27B-GURU-MAN-006",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Kerja Sama - Mengatasi Ketimpangan Kerja Panitia Akreditasi",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Menjelang visitasi akreditasi sekolah, sebagian anggota tim dokumentasi tampak bingung harus mulai dari mana sehingga pekerjaan menumpuk di koordinator. Peran kolaboratif Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membiarkan berkas kurang lengkap hingga hari visitasi agar kepala sekolah mengetahui siapa yang pasif",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Membantu memetakan daftar instrumen yang belum lengkap ke dalam tugas-tugas konkret berbatas waktu, menawarkan pendampingan teknis pada rekan yang bingung, dan memantau kemajuan bersama secara suportif",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Mengerjakan hanya bagian instrumen milik sendiri lalu tidak memedulikan beban koordinator",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Mengambil alih seluruh berkas tim sendirian sambil menggerutu bahwa rekan lain tidak kompeten",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      }
    ],
    "explanation": "Kerja sama Level 2–3 mendorong kejelasan peran, dukungan konkret bagi rekan yang kebingungan, dan tanggung jawab kolektif demi keberhasilan institusi.",
    "tip": "Pecah tugas jadi konkret + dampingi rekan yang bingung + selesaikan bersama secara suportif."
  },
  {
    "code": "PPPK27B-GURU-MAN-007",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Kerja Sama - Menerima Ide Rekan Lebih Muda di Tim Kurikulum",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Dalam rapat tim pengembang kurikulum sekolah, seorang guru PPPK yang baru bergabung mengusulkan templat modul ajar digital yang jauh lebih ringkas daripada format lama yang biasa Anda buat. Sikap kolaboratif Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyetujui penggunaannya hanya untuk guru-guru baru sementara Anda tetap memakai format lama sendiri",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Menolak usulannya karena dianggap belum memiliki pengalaman mengajar cukup lama",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "C",
        "text": "Mengapresiasi inisiatifnya secara terbuka, bersama-sama menguji kesesuaian templat tersebut dengan panduan regulasi terbaru, dan memadukan kelebihan kedua format untuk kemudahan seluruh guru",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "D",
        "text": "Membiarkan usulannya berlalu tanpa tanggapan di dalam forum rapat",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Kerja sama inklusif menilai kualitas gagasan secara objektif tanpa bias senioritas demi efektivitas kerja tim.",
    "tip": "Hargai gagasan baik tanpa bias senioritas -> uji bersama -> sinergikan keunggulannya."
  },
  {
    "code": "PPPK27B-GURU-MAN-008",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Komunikasi - Menyamakan Persepsi Saat Rapat Komite Sekolah",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Dalam rapat bersama pengurus komite sekolah, terjadi perbedaan pemahaman mengenai perbedaan sumbangan sukarela yang diperbolehkan regulasi dengan pungutan wajib yang dilarang. Cara Anda menjelaskan agar tidak menimbulkan konflik adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membacakan seluruh pasal peraturan secara cepat dengan nada kaku tanpa memberi kesempatan bertanya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Menyalahkan pengurus komite di depan forum karena dianggap tidak memahami aturan pendidikan",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Membiarkan kesalahpahaman tersebut agar rapat cepat selesai dan tidak memancing perdebatan",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Menyampaikan dasar aturan secara jernih dengan bahasa ramah dan contoh konkret perbedaan sumbangan sukarela vs pungutan, membuka ruang diskusi, serta memastikan seluruh kesepakatan terdokumentasi transparan",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      }
    ],
    "explanation": "Komunikasi persuasif berbasis regulasi disampaikan dengan bahasa ramah, contoh konkret, dan transparansi agar seluruh pemangku kepentingan satu pemahaman.",
    "tip": "Jelaskan aturan dengan bahasa ramah + contoh konkret + ruang dialog terbuka."
  },
  {
    "code": "PPPK27B-GURU-MAN-009",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Komunikasi - Menyampaikan Berita Perkembangan Akademik Sensitif",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Anda perlu menyampaikan kepada orang tua bahwa anaknya mengalami penurunan tajam capaian membaca sehingga membutuhkan pendampingan intensif bersama. Cara penyampaian komunikasi paling efektif adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengundang orang tua berdiskusi privat dengan hangat, mengawali dari kekuatan positif anak, memaparkan bukti karya belajar secara objektif tanpa menghakimi, lalu menyepakati rencana pendampingan konkret di sekolah dan rumah",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Mengirimkan pesan singkat di grup kelas agar orang tua segera melihat penurunan nilai anaknya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Langsung menyampaikan daftar panjang kekurangan anak sejak awal pertemuan agar orang tua sadar",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Menunda menyampaikan kondisi tersebut sampai akhir tahun ajaran saat pembagian rapor kenaikan kelas",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Komunikasi sensitif dengan keluarga membutuhkan ruang privat, pendekatan berbasis kekuatan (sandwich/strength-based), data objektif, dan solusi kolaboratif.",
    "tip": "Komunikasi sensitif ke wali murid = privat + awali kekuatan anak + data objektif + rencana bersama."
  },
  {
    "code": "PPPK27B-GURU-MAN-010",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Komunikasi - Meringkas Arahan Dinas untuk Rekan Sekolah",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Anda baru selesai mewakili sekolah mengikuti sosialisasi kebijakan asesmen nasional dari dinas pendidikan yang materinya berjumlah 80 halaman salindia. Cara paling efektif menyampaikan hasilnya ke rekan guru sekolah adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Meneruskan begitu saja file 80 halaman ke grup WhatsApp guru tanpa ringkasan pengantar",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Menyusun ringkasan eksekutif 1–2 halaman berisi poin perubahan penting, dampaknya pada kelas, dan tenggat aksi, lalu memaparkannya dalam sesi tanya jawab singkat di ruang guru beserta tautan dokumen utuh",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Menyampaikan penjelasan lisan panjang tanpa catatan tertulis sehingga banyak poin penting terlupa",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Menyimpan materi tersebut untuk diri sendiri dan baru menjelaskan jika ada guru yang datang bertanya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Komunikasi organisasi efektif menyaring informasi kompleks menjadi poin aksi yang ringkas, jelas, dan mudah ditindaklanjuti seluruh tim.",
    "tip": "Saring informasi kompleks jadi ringkasan aksi jelas + sesi tanya jawab + lampirkan dokumen asli."
  },
  {
    "code": "PPPK27B-GURU-MAN-011",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Orientasi pada Hasil - Evaluasi Program Ekstrakurikuler Sekolah",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Anda dipercaya membina kegiatan ekstrakurikuler sains/karya ilmiah remaja, namun jumlah siswa yang aktif bertahan hingga akhir semester selalu merosot di bawah 40%. Tindakan berorientasi hasil terbaik adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Tetap menjalankan jadwal latihan rutin seperti biasa dengan sisa siswa yang hadir saja",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Mengusulkan pembubaran ekstrakurikuler tersebut karena minat siswa dianggap memang rendah",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Menggali masukan siswa mengenai penyebab kejenuhan, menyusun target capaian proyek kecil yang menarik dan terukur tiap bulan, memantau kehadiran secara konsisten, dan mengevaluasi peningkatan partisipasi siswa",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "D",
        "text": "Mewajibkan seluruh siswa hadir dengan ancaman pengurangan nilai mata pelajaran di kelas",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      }
    ],
    "explanation": "Orientasi hasil menuntut diagnosis berbasis umpan balik penerima layanan, perancangan target antara yang terukur, dan perbaikan berkelanjutan.",
    "tip": "Gali penyebab -> buat target antara menarik & terukur -> pantau dampak perbaikan."
  },
  {
    "code": "PPPK27B-GURU-MAN-012",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Orientasi pada Hasil - Meningkatkan Ketepatan Pengumpulan Administrasi",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Setiap akhir semester, proses pengolahan nilai rapor sekolah selalu terlambat karena beberapa mata pelajaran terlambat menyerahkan rekap nilai ke wali kelas. Langkah proaktif Anda sebagai koordinator/guru adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membiarkan kolom nilai mata pelajaran yang terlambat kosong terlebih dahulu saat rapor dibagikan",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "B",
        "text": "Mengeluhkan keterlambatan rekan lain di grup guru pada malam terakhir pengumpulan",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Menunggu seluruh nilai masuk di hari terakhir lalu bekerja lembur semalaman menginput data",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Menyusun jadwal serah terima bertahap disertai pengingat otomatis H-5 dan templat tabel rekap terstandar sehingga seluruh data masuk tepat waktu dengan akurasi tinggi sebelum tenggat cetak rapor",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      }
    ],
    "explanation": "Pencegahan hambatan kerja melalui sistem pengingat dini dan standarisasi templat memastikan kualitas dan ketepatan waktu keluaran organisasi.",
    "tip": "Cegah bottleneck lewat lini masa bertahap + pengingat dini + templat standar."
  },
  {
    "code": "PPPK27B-GURU-MAN-013",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Orientasi pada Hasil - Peningkatan Mutu Media Ajar Sekolah",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Sekolah hanya meminta setiap guru menyiapkan modul ajar minimal sesuai format standar. Untuk menghasilkan dampak pembelajaran yang jauh lebih bermutu bagi siswa, langkah Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Melengkapi modul ajar dengan asesmen diagnostik awal, variasi LKPD berdiferensiasi, rubrik penilaian transparan, dan bahan refleksi nyata yang langsung diuji efektivitasnya terhadap capaian murid",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Mempercantik desain sampul modul ajar dengan warna mewah meski isi latihannya masih hafalan lama",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Menyalin modul ajar milik guru lain dan mengganti nama sekolah saja agar cepat terkumpul",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Mengumpulkan kerangka kosong saja yang penting tercatat sudah mengumpulkan administrasi",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Orientasi hasil fokus pada substansi dampak nyata bagi penerima manfaat (peserta didik), bukan sekadar kosmetik sampul atau kepatuhan formalitas.",
    "tip": "Nilai tambah sejati diukur dari dampak nyata pada proses & hasil belajar murid."
  },
  {
    "code": "PPPK27B-GURU-MAN-014",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Pelayanan Publik - Layanan Legalisir Ijazah Alumni Cepat & Ramah",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Saat Anda bertugas piket layanan sekolah, seorang alumni datang dari luar kota membutuhkan legalisir ijazah mendesak untuk melamar kerja besok pagi, sementara kepala sekolah sedang rapat di luar hingga siang. Tindakan pelayanan terbaik Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyuruhnya pulang kembali ke luar kota dan datang lagi minggu depan saat kepala sekolah pasti di ruangan",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Menyambut dengan ramah, segera memeriksa keaslian ijazah dan kelengkapan fotokopinya, menghubungi kepala sekolah atau pejabat yang diberi kewenangan delegasi penandatanganan sesuai SOP, serta menginformasikan estimasi waktu selesai secara pasti kepada alumni",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Langsung menandatangani sendiri atas nama kepala sekolah tanpa kewenangan delegasi yang sah",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Memintanya menunggu sampai sore di luar gerbang tanpa mengecek kelengkapan berkasnya terlebih dahulu",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Pelayanan publik prima memadukan kecepatan empatik, verifikasi berkas segera, koordinasi jalur delegasi yang sah secara hukum, dan kepastian waktu layanan.",
    "tip": "Verifikasi berkas segera + koordinasi pejabat berwenang/delegasi sah + beri kepastian waktu."
  },
  {
    "code": "PPPK27B-GURU-MAN-015",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Pelayanan Publik - Akses Informasi Transparan Program Bantuan PIP",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Banyak orang tua siswa dari keluarga kurang mampu belum memahami alur pengusulan dan pencairan Program Indonesia Pintar (PIP) sehingga rentan tertipu informasi palsu. Inisiatif pelayanan publik Anda bersama sekolah adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Hanya menjelaskan alur PIP secara lisan bila ada orang tua yang datang langsung bertanya ke ruang tata usaha",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Meminta orang tua mencari sendiri seluruh informasi PIP melalui situs kementerian di internet",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "C",
        "text": "Menyusun informasi alur, syarat, dan jadwal PIP secara transparan dalam bahasa sederhana di papan pengumuman dan saluran resmi sekolah, menegaskan bahwa layanan 100% bebas potongan, serta menyediakan meja bantuan verifikasi berkas",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "D",
        "text": "Membiarkan oknum luar membantu pengurusan pencairan dengan imbalan potongan dana bantuan siswa",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Transparansi proaktif dan pendampingan ramah bebas pungutan melindungi hak masyarakat prasejahtera sekaligus mencegah penyalahgunaan bantuan pendidikan.",
    "tip": "Informasi transparan + bahasa sederhana + bebas potongan + meja pendampingan."
  },
  {
    "code": "PPPK27B-GURU-MAN-016",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Pelayanan Publik - Melayani Tamu Pengawas/Masyarakat dengan Etika Prima",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Saat Anda sedang berjalan di koridor menuju ruang guru, Anda melihat seorang tamu orang tua baru tampak kebingungan mencari ruang layanan tata usaha. Sikap pelayanan publik Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyuruhnya kembali ke pos satpam di depan gerbang untuk bertanya dari awal",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Membiarkannya mencari sendiri karena ada papan petunjuk kecil di dekat gerbang depan",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "C",
        "text": "Menunjuk arah koridor secara singkat sambil terus berjalan cepat tanpa berhenti",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Menyapa dengan senyum ramah, menanyakan keperluannya, dan mengantarkan atau menunjukkan arah menuju ruang tata usaha dengan jelas serta memastikan ada petugas yang menyambutnya",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      }
    ],
    "explanation": "Budaya pelayanan prima (5S: Senyum, Salam, Sapa, Sopan, Santun) berlaku bagi seluruh ASN di mana pun berada di lingkungan instansi, tidak terbatas petugas loket.",
    "tip": "Setiap ASN adalah wajah pelayanan publik: sapa proaktif, bantu arahkan dengan hangat."
  },
  {
    "code": "PPPK27B-GURU-MAN-017",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Pengembangan Diri - Mengatasi Kelemahan Kompetensi Bahasa/Teknologi",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Anda menyadari kemampuan Anda menyusun media evaluasi interaktif dan membaca referensi pendidikan berbahasa Inggris masih tertinggal dibandingkan tuntutan pembelajaran modern. Rencana pengembangan diri paling efektif adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menetapkan jadwal belajar mandiri rutin tiap pekan, mengikuti pelatihan terarah yang relevan, mempraktikkan langsung hasilnya di kelas, dan meminta umpan balik rekan sejawat untuk menyempurnakannya",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Menganggap kelemahan tersebut wajar karena faktor usia sehingga tidak perlu dipelajari lagi",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Membeli banyak buku panduan dan menyimpannya di rak tanpa menyusun jadwal praktik nyata",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Mengandalkan rekan guru muda setiap kali membutuhkan media evaluasi interaktif",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      }
    ],
    "explanation": "Pengembangan diri berkelanjutan menuntut kesadaran atas celah kompetensi diikuti jadwal belajar terukur, praktik langsung, dan evaluasi umpan balik.",
    "tip": "Kenali celah diri -> jadwal belajar rutin -> praktik langsung -> minta umpan balik."
  },
  {
    "code": "PPPK27B-GURU-MAN-018",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Pengembangan Orang Lain - Mendorong Potensi Rekan Guru Pemula",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Seorang rekan guru baru di sekolah Anda tampak sangat berbakat membuat media visual ajar, tetapi kurang percaya diri tampil menjadi narasumber di komunitas belajar sekolah. Cara Anda mendorong pengembangannya adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memintanya cukup membuatkan slide presentasi untuk Anda tampilkan sendiri di depan peserta",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "B",
        "text": "Mengapresiasi karya visualnya secara spesifik, mengajaknya berkolaborasi menyajikan sesi berbagi berpasangan terlebih dahulu agar ia merasa aman, dan memberinya ruang tampil mandiri secara bertahap",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Langsung menunjuknya menjadi pemateri utama di seminar tingkat kabupaten tanpa persiapan maupun pendampingan",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Membiarkannya tidak pernah tampil di forum berbagi karena menghargai rasa malunya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Pengembangan orang lain dilakukan lewat pemberdayaan bertahap (coaching & scaffolding) yang membangun kepercayaan diri sekaligus menghargai karyanya.",
    "tip": "Apresiasi potensi rekan + dampingi tampil bertahap (kolaborasi dulu -> mandiri)."
  },
  {
    "code": "PPPK27B-GURU-MAN-019",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Pengembangan Diri - Memanfaatkan Forum Webinar/Pelatihan Secara Nyata",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Setelah mengikuti pelatihan nasional tentang pembelajaran inklusif dan asesmen autentik selama tiga hari, tindak lanjut pengembangan diri yang paling berdampak bagi sekolah adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Membagikan salinan file materi pelatihan di grup WhatsApp tanpa pernah mempraktikkannya di kelas",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "B",
        "text": "Menyimpan sertifikat pelatihan rapi untuk keperluan administrasi kenaikan jenjang semata",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Menerapkan minimal satu strategi konkret dari pelatihan di kelas sendiri, mencatat dampaknya pada belajar murid, lalu mengadakan sesi diseminasi/berbagi praktik bersama rekan guru di sekolah",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "D",
        "text": "Merasa materi pelatihan terlalu idealis untuk kondisi sekolah sehingga tidak perlu dicoba sama sekali",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Nilai sebuah pelatihan diukur dari transfer hasil belajar ke praktik kerja nyata dan efek berganda (diseminasi) bagi rekan di unit kerja.",
    "tip": "Pelatihan bermakna = terapkan di kelas -> ukur dampaknya -> diseminasi ke rekan sekolah."
  },
  {
    "code": "PPPK27B-GURU-MAN-020",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Mengelola Perubahan - Penyesuaian Jadwal & Tugas Baru Sekolah",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Pada semester baru, sekolah mengubah pembagian tugas mengajar sehingga Anda diamanahi mengajar tingkat kelas yang berbeda dari lima tahun terakhir demi pemerataan rotasi guru. Sikap adaptif Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menerima tugas dengan berat hati sambil terus membandingkan kenyamanan kelas lama di depan siswa baru",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Menggunakan persis seluruh materi dan pendekatan kelas lama tanpa menyesuaikan usia siswa baru",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Meminta kepala sekolah membatalkan rotasi khusus untuk Anda karena merasa paling cocok di kelas lama",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Menerima rotasi dengan sikap positif sebagai peluang memperluas wawasan lintas fase, segera mempelajari karakteristik siswa dan CP fase baru, serta berdiskusi dengan guru pengampu sebelumnya agar transisi mulus",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      }
    ],
    "explanation": "Mengelola perubahan memandang rotasi tugas sebagai ruang pertumbuhan profesional yang dihadapi dengan persiapan matang dan sikap positif.",
    "tip": "Sambut rotasi secara positif -> pelajari karakter fase baru -> koordinasi guru sebelumnya."
  },
  {
    "code": "PPPK27B-GURU-MAN-021",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Mengelola Perubahan - Mengajak Rekan Senior Beradaptasi dengan Asesmen Digital",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Sebagian guru senior merasa cemas saat sekolah mulai menguji coba pengolahan nilai dan asesmen berbasis komputer karena takut melakukan kesalahan teknis. Peran Anda sebagai agen perubahan di sekolah adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mendengarkan kekhawatiran mereka dengan empati tanpa menggurui, menunjukkan kemudahan praktis sistem baru lewat simulasi sederhana langkah demi langkah, dan bersedia mendampingi hingga mereka percaya diri",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Mengatakan bahwa guru yang tidak bisa mengikuti teknologi sebaiknya segera pensiun dini",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Mendesak kepala sekolah langsung memberi sanksi tegas pada hari pertama bagi yang masih keliru",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Membiarkan mereka tetap memakai cara manual sendiri sementara guru muda memakai sistem baru",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Agen perubahan efektif menurunkan resistensi melalui empati, komunikasi sabar bebas kesan menggurui, dan pendampingan praktis bertahap.",
    "tip": "Kelola resistensi perubahan = empati + demo langkah sederhana + dampingi tanpa menggurui."
  },
  {
    "code": "PPPK27B-GURU-MAN-022",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Mengelola Perubahan - Merespons Kebijakan Penataan Kepegawaian 2027",
    "regulationRef": "PermenPANRB No. 38/2017; PermenPANRB No. 9/2026",
    "difficulty": "HOTS",
    "stem": "Menjelang kebijakan penataan status guru dan pembaruan standar kinerja tahun 2027, beredar banyak rumor simpang siur di media sosial yang membuat sebagian rekan gelisah dan kurang fokus mengajar. Sikap matang Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menghabiskan sebagian jam pelajaran untuk menonton video spekulasi kebijakan di ponsel",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Mengajak rekan tetap tenang dan fokus menjaga kualitas pelayanan belajar murid, merujuk hanya pada pengumuman resmi pemerintah (KemenPANRB/BKN/Kemendikdasmen), serta menyiapkan kelengkapan berkas dan kompetensi diri sejak dini",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Ikut membagikan rumor dan prediksi belum resmi setiap hari di ruang guru agar semua waspada",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Menurunkan semangat mengajar di kelas sampai ada kepastian penuh soal perubahan tunjangan",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      }
    ],
    "explanation": "Kematangan mengelola perubahan di masa transisi regulasi ditandai ketenangan, verifikasi sumber resmi, kesiapan diri proaktif, dan komitmen tak terganggu pada tugas utama.",
    "tip": "Tenang di masa transisi = rujuk sumber resmi + siapkan diri + jaga mutu layanan kelas."
  },
  {
    "code": "PPPK27B-GURU-MAN-023",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Pengambilan Keputusan - Memilih Solusi Saat Dua Acara Sekolah Bentrok",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Anda menjadi koordinator peringatan Hari Guru sekaligus anggota tim evaluasi asesmen akhir semester yang jadwal rapat persiapannya mendadak bersamaan. Langkah pengambilan keputusan paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menghadiri kedua rapat separuh-separuh waktu tanpa mengikuti keputusan akhir di salah satunya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Langsung mengundurkan diri dari kepanitiaan Hari Guru secara sepihak pada hari yang sama",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Menimbang urgensi dan peran kunci Anda di kedua forum, mengoordinasikan delegasi/perwakilan yang kompeten pada salah satu rapat dengan mandat jelas, menghadiri rapat yang paling membutuhkan keputusan langsung Anda, dan segera menyinkronkan notulensi keduanya",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "D",
        "text": "Tidak menghadiri kedua rapat tersebut sekaligus agar dianggap adil",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      }
    ],
    "explanation": "Pengambilan keputusan efektif mempertimbangkan skala dampak, pemanfaatan delegasi terkoordinasi, dan akuntabilitas sinkronisasi hasil.",
    "tip": "Nilai urgensi peran -> delegasi terkoordinasi pada satu forum -> sinkronkan hasil keduanya."
  },
  {
    "code": "PPPK27B-GURU-MAN-024",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Pengambilan Keputusan - Menangani Dugaan Kecurangan Siswa Berbasis Bukti",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Anda menerima laporan lisan dari satu siswa bahwa ada temannya yang menyontek saat ujian tadi pagi, tetapi Anda sendiri tidak melihat langsung saat kejadian. Keputusan paling bijak dan objektif adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Langsung memberi nilai nol kepada siswa yang dituduh berdasarkan laporan lisan satu orang saja",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Langsung mengabaikan laporan tersebut tanpa pengecekan apa pun",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Mengumumkan tuduhan tersebut di depan kelas dan meminta seluruh kelas melakukan pemungutan suara",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Mengumpulkan bukti objektif secara tenang terlebih dahulu (memeriksa pola jawaban, klarifikasi privat dan netral kepada pihak terkait tanpa menghakimi), baru mengambil keputusan tindak lanjut sesuai fakta dan aturan sekolah",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      }
    ],
    "explanation": "Pengambilan keputusan yang adil dan akuntabel wajib berbasis verifikasi fakta dan klarifikasi berimbang (audi alteram partem), bukan asumsi atau laporan sepihak.",
    "tip": "Keputusan adil = kumpulkan bukti objektif + klarifikasi berimbang -> tindak lanjut sesuai fakta."
  },
  {
    "code": "PPPK27B-GURU-MAN-025",
    "category": "TKP",
    "subTrack": "MANAJERIAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Pengambilan Keputusan - Pengalihan Ruang Kelas Saat Ruang Bocor Berat",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Hujan deras pagi ini menyebabkan atap ruang kelas Anda bocor cukup parah tepat di atas area bangku siswa dan dekat sakelar lampu. Keputusan cepat paling tepat adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Segera memindahkan siswa ke ruang cadangan aman (seperti perpustakaan/aula) setelah berkoordinasi cepat dengan pimpinan/sarpras dan mematikan jalur listrik area bocor, sehingga keselamatan terjaga dan pembelajaran tetap berjalan efektif",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Memulangkan seluruh siswa pada jam pertama tanpa koordinasi kepala sekolah dan orang tua",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "C",
        "text": "Menunggu petugas perbaikan atap datang sambil membiarkan siswa bermain bebas di luar kelas di bawah hujan",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Tetap mengajar di ruangan tersebut dengan menggeser bangku siswa berdesakan ke satu sudut dekat dinding basah",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Pengambilan keputusan operasional cepat menyeimbangkan prioritas mutlak keselamatan fisik dengan keberlanjutan layanan pendidikan lewat pemanfaatan ruang alternatif aman.",
    "tip": "Utamakan keselamatan (jauhi listrik/bocor) -> relokasi ruang aman -> koordinasi sarpras -> lanjutkan belajar."
  },
  {
    "code": "PPPK27B-GURU-SOS-001",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.1 - Menghargai Keberagaman Tradisi Nama & Sapaan",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Di sekolah baru tempat Anda bertugas, beberapa siswa memiliki nama panjang khas adat daerah tertentu yang belum akrab di telinga Anda sehingga teman-temannya sempat salah mengeja dan tertawa. Sikap Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Berusaha mempelajari dan melafalkan nama setiap siswa secara tepat dengan penuh hormat, serta menanamkan kepada kelas bahwa nama adalah identitas dan kebanggaan budaya keluarga yang wajib dihargai",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Melewati memanggil namanya saat sesi tanya jawab agar Anda tidak salah melafalkan",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Membiarkan siswa lain memanggilnya dengan julukan asal daerahnya saja",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Memberikan nama panggilan singkat buatan sendiri agar lebih mudah diingat oleh guru dan teman-temannya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Kepekaan kultural paling mendasar dimulai dari menghormati identitas diri dan pelafalan nama setiap peserta didik dari berbagai latar budaya.",
    "tip": "Hormati identitas & pelafalan nama asli setiap murid sebagai cermin penerimaan kemajemukan."
  },
  {
    "code": "PPPK27B-GURU-SOS-002",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.1 - Empati pada Siswa dari Keluarga Pekerja Migran/Perantau",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Beberapa siswa di kelas Anda tinggal bersama nenek atau kerabat karena kedua orang tuanya bekerja merantau di luar pulau/luar negeri. Cara paling peka dalam merancang aktivitas bertema keluarga (seperti 'Hari Ayah/Ibu') adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Tetap mewajibkan kehadiran fisik ayah dan ibu kandung lengkap di kelas tanpa pengecualian",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Menggunakan bingkai inklusif 'Orang Terkasih / Wali Pengasuh' agar seluruh siswa—termasuk yang diasuh kakek, nenek, paman, atau orang tua tunggal—merasa diterima utuh dan bangga menceritakan kasih sayang keluarganya",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Menanyakan di depan kelas mengapa orang tua siswa tersebut tidak pernah datang ke sekolah",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Membebaskan siswa tersebut tidak masuk sekolah pada hari kegiatan keluarga agar tidak sedih",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Kepekaan sosial budaya memahami keragaman struktur keluarga sehingga setiap anak merasa dihargai dan terangkul tanpa rasa tersisih.",
    "tip": "Gunakan bahasa & kegiatan inklusif ('orang tua/wali/orang terkasih') agar tak ada anak merasa tersisih."
  },
  {
    "code": "PPPK27B-GURU-SOS-003",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.1 - Menghormati Perbedaan Kalender Ibadah Siswa",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Salah satu hari ujian praktik sekolah tanpa sengaja dijadwalkan bertepatan dengan hari raya keagamaan khusus bagi dua siswa pemeluk agama minoritas di kelas Anda. Sikap inklusif Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mewajibkan kedua siswa tetap hadir mengikuti ujian pada hari raya mereka agar adil dengan mayoritas",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Mengizinkan mereka tidak hadir namun secara otomatis memotong nilai maksimal mereka sebesar 20%",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "C",
        "text": "Berkoordinasi dengan bidang kurikulum untuk menyediakan jadwal ujian praktik pengganti/susulan yang setara tanpa pengurangan nilai apa pun sehingga hak ibadah dan hak belajar mereka sama-sama terjaga",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "D",
        "text": "Menyarankan mereka mengambil nilai rata-rata minimal saja tanpa perlu mengikuti ujian praktik",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Penghormatan atas kebebasan beragama (Pasal 29 UUD 1945) di sekolah menjamin akomodasi jadwal asesmen setara tanpa penalti bagi hari raya semua agama.",
    "tip": "Jaga hak ibadah & hak nilai setara melalui jadwal susulan resmi tanpa penalti."
  },
  {
    "code": "PPPK27B-GURU-SOS-004",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.1 - Keterbukaan Belajar dari Lingkungan Masyarakat Lokal",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Anda ditempatkan sebagai guru PPPK di daerah pesisir/pedesaan yang warganya ramah namun memiliki jadwal panen/melaut musiman yang memengaruhi waktu pertemuan orang tua. Sikap kepekaan sosial Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menghindari mengundang orang tua ke sekolah sama sekali sepanjang tahun ajaran",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Tetap memaksakan jadwal rapat pukul 09.00 pagi sesuai kebiasaan sekolah perkotaan sebelumnya",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "C",
        "text": "Mengeluhkan rendahnya kesadaran pendidikan warga desa karena sering absen rapat siang hari",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Memahami ritme kehidupan ekonomi warga setempat, menyelaraskan jadwal komunikasi/pertemuan sekolah di luar jam puncak kerja warga, dan menghargai profesi orang tua sebagai sumber belajar nyata di kelas",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      }
    ],
    "explanation": "Empati terhadap konteks sosial-ekonomi masyarakat setempat membangun kemitraan tulus dan menghapus jarak antara sekolah dan komunitas.",
    "tip": "Pahami ritme kehidupan masyarakat lokal -> sesuaikan pola komunikasi secara empatik."
  },
  {
    "code": "PPPK27B-GURU-SOS-005",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.1 - Menghargai Keberagaman Gaya Belajar & Kecepatan Siswa",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Dalam satu kelas yang sangat heterogen asal sekolah dasarnya, terdapat kesenjangan kemampuan bahasa Indonesia formal antara siswa dari pusat kota dan siswa dari dusun terpencil. Sikap inklusif Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menghargai kekayaan bahasa ibu mereka, menggunakan bahasa Indonesia yang komunikatif disertai contoh kontekstual, dan memberikan dukungan penguatan kosakata secara hangat tanpa merendahkan logat atau asal daerah",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Menegur siswa dusun setiap kali memakai istilah daerah di depan kelas agar segera terbiasa bahasa baku",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Menganggap siswa dusun otomatis tidak mampu mengikuti pelajaran tingkat lanjut",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Memisahkan tempat duduk siswa pusat kota di baris depan dan siswa dusun di baris belakang",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      }
    ],
    "explanation": "Kepekaan linguistik dan sosial menghargai bahasa ibu sebagai jembatan menuju penguasaan Bahasa Indonesia formal tanpa stigma.",
    "tip": "Hargai bahasa ibu + beri jembatan penguatan bahasa Indonesia hangat tanpa stigma."
  },
  {
    "code": "PPPK27B-GURU-SOS-006",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.1 - Menerima Rekan Kerja Penyandang Disabilitas",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Sekolah Anda menerima seorang guru PPPK baru penyandang disabilitas daksa (pengguna kursi roda) yang kompetensinya sangat baik. Sikap penerimaan dan dukungan inklusif Anda bersama sekolah adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Mengambil alih seluruh tugas mengajarnya karena merasa kasihan melihat keterbatasan fisiknya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Menyambutnya secara setara sebagai rekan profesional, berkoordinasi dengan pimpinan untuk memastikan akses ruangan mengajar di lantai dasar serta jalur landai (ram) aman, dan bekerja sama tanpa sikap merendahkan maupun berlebihan",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Membiarkannya berjuang sendiri menaiki tangga lantai dua setiap hari karena dianggap kewajiban pegawai baru",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Mempertanyakan kepada rekan lain mengapa sekolah menerima formasi guru penyandang disabilitas",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Inklusivitas ASN memperlakukan rekan penyandang disabilitas secara setara berbasis kompetensi sambil memastikan aksesibilitas fisik yang layak.",
    "tip": "Perlakukan setara secara profesional + dukung aksesibilitas lingkungan kerja yang layak."
  },
  {
    "code": "PPPK27B-GURU-SOS-007",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.2 - Meluruskan Prasangka Sosial di Kalangan Murid",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Saat kerja bakti sekolah, seorang siswa menolak bekerja satu kelompok dengan temannya karena berprasangka negatif terhadap latar belakang pekerjaan orang tua temannya. Sikap edukatif Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Langsung memindahkannya ke kelompok lain agar keributan tidak berlanjut saat kerja bakti",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Membiarkan penolakan tersebut karena setiap siswa berhak memilih teman kerja bakti",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Mengajaknya berbicara tenang untuk meluruskan bahwa setiap pekerjaan halal adalah mulia dan persahabatan didasarkan pada karakter, lalu mendampingi kolaborasi kelompok agar terbangun saling menghargai",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "D",
        "text": "Memarahinya dengan keras di depan lapangan bahwa sikapnya sangat sombong",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      }
    ],
    "explanation": "Perekat Bangsa Level 2 aktif mengikis prasangka kelas sosial secara mendidik dan membangun penghormatan setara atas martabat setiap warga.",
    "tip": "Luruskan prasangka sosial secara tenang & edukatif -> dampingi kolaborasi nyata."
  },
  {
    "code": "PPPK27B-GURU-SOS-008",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.2 - Menjaga Harmoni Ruang Guru Saat Beda Pilihan Politik",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Menjelang pilkada, suasana obrolan di ruang guru saat istirahat mulai memanas karena dua rekan guru saling menyindir soal pilihan politik masing-masing. Sikap tenang dan perekat Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Segera pergi meninggalkan ruang guru sambil membanting pintu karena merasa terganggu",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "B",
        "text": "Ikut membela rekan yang pilihan politiknya diam-diam sama dengan pandangan pribadi Anda",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Merekam perdebatan keduanya secara sembunyi-sembunyi untuk dijadikan bahan obrolan grup lain",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Mencairkan suasana dengan tenang dan sopan, mengingatkan komitmen netralitas ASN serta pentingnya menjaga persaudaraan ruang guru di atas perbedaan pilihan pribadi, lalu mengalihkan percakapan ke topik kolaborasi sekolah",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      }
    ],
    "explanation": "Menjaga kohesi ruang kerja saat momen politik dilakukan dengan meredam ketegangan secara sejuk, mengingatkan netralitas ASN, dan mengembalikan fokus pada kebersamaan.",
    "tip": "Redam sejuk + ingatkan netralitas & persaudaraan ASN + kembalikan fokus kerja."
  },
  {
    "code": "PPPK27B-GURU-SOS-009",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.2 - Menangani Miskomunikasi Antara Sekolah & Warga Sekitar",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Beberapa pedagang kecil di sekitar gerbang sekolah sempat salah paham mengira program kantin sehat sekolah bertujuan mematikan mata pencaharian mereka sehingga sempat bersikap sinis kepada guru. Sikap tenang dan solutif Anda bersama sekolah adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menyapa mereka dengan ramah dan penuh hormat, meluruskan bahwa program kantin sehat bertujuan menjaga gizi anak, serta mengajak berdialog peluang kemitraan penyediaan jajanan sehat sesuai standar keamanan pangan sekolah",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Membalas sikap sinis mereka dengan melaporkannya langsung agar seluruh lapak segera ditertibkan tanpa dialog",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "C",
        "text": "Melarang siswa dan guru bertegur sapa dengan pedagang sekitar gerbang sekolah",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Menghentikan program kantin sehat sekolah demi menghindari ketegangan dengan pedagang sekitar",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Kepekaan sosial ekonomi mengubah potensi gesekan menjadi kemitraan win-win antara kepentingan kesehatan murid dan keberdayaan ekonomi warga sekitar.",
    "tip": "Dialog ramah + luruskan tujuan + tawarkan kemitraan edukatif yang saling menguntungkan."
  },
  {
    "code": "PPPK27B-GURU-SOS-010",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.2 - Merayakan Keberagaman Kuliner & Tradisi Sekolah",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Anda diminta merancang kegiatan pembiasaan hari kebudayaan bulanan di sekolah agar siswa tidak hanya tahu budaya daerahnya sendiri tetapi juga menghargai kekayaan Nusantara. Konsep paling inklusif adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Hanya menampilkan budaya satu provinsi terbesar dan mengabaikan budaya daerah lainnya",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "B",
        "text": "Menggilir tema pengenalan ragam budaya Nusantara (lagu daerah, permainan tradisional, cerita rakyat, dan kearifan lokal) secara partisipatif melibatkan seluruh siswa dan keluarga lintas daerah tanpa mewajibkan sewa kostum mahal",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Mengisi hari kebudayaan cukup dengan menuliskan daftar nama 38 provinsi di buku tulis",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Mewajibkan seluruh siswa menyewa pakaian adat lengkap berbiaya tinggi dari satu daerah saja",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Pengenalan keberagaman Nusantara yang inklusif bersifat partisipatif, kaya pengalaman budaya, dan terjangkau bagi seluruh latar ekonomi keluarga.",
    "tip": "Partisipatif lintas Nusantara + bebas beban biaya tinggi = budaya sekolah inklusif."
  },
  {
    "code": "PPPK27B-GURU-SOS-011",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.2 - Empati Saat Rekan Berbeda Agama Menjalankan Puasa/Ibadah",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Pada bulan suci keagamaan tertentu di mana sebagian rekan guru sedang menjalankan ibadah puasa, Anda yang tidak berpuasa ingin makan siang di kantor. Sikap saling menghargai yang paling matang adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Meminta seluruh kegiatan rapat bersama dihentikan total selama satu bulan penuh",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Makan dan minum secara demonstratif tepat di depan meja rekan yang berpuasa sambil bercanda menggoda",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Menjaga tenggang rasa dengan menikmati makan siang secara tenang di area ruang makan/pantry yang semestinya tanpa berlebihan, sementara rekan yang berpuasa pun tetap menghargai hak makan rekan lainnya secara harmonis",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "D",
        "text": "Menolak makan seharian di kantor lalu mengeluhkan rekan yang berpuasa membatasi hak Anda",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      }
    ],
    "explanation": "Tenggang rasa dua arah (saling menghormati kebutuhan masing-masing secara wajar dan sopan) adalah inti kerukunan hidup sehari-hari di instansi majemuk.",
    "tip": "Tenggang rasa wajar dan saling menghormati dua arah tanpa sikap ekstrem."
  },
  {
    "code": "PPPK27B-GURU-SOS-012",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.2 - Menangani Ejekan Berbasis Fisik / Warna Kulit di Kelas",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Seorang siswa dari wilayah timur Indonesia merasa minder karena beberapa teman mengejek bentuk rambut dan warna kulitnya. Tindakan aktif Anda membangun sikap saling menghargai adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memindahkan siswa tersebut ke bangku belakang agar tidak menjadi sorotan kelas",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Menyarankan siswa tersebut memotong rambutnya atau memakai produk perawatan kulit agar tidak diejek",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Membiarkannya karena menganggap anak-anak hanya bercanda soal penampilan fisik",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Menghentikan ejekan tersebut segera, meneguhkan kebanggaan akan keberagaman ciri fisik bangsa Indonesia sebagai anugerah Bhinneka Tunggal Ika, mendampingi psikologis korban, dan membina pelaku secara reflektif",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      }
    ],
    "explanation": "Anti-diskriminasi ras/ciri fisik adalah bagian tak terpisahkan dari perekat bangsa; guru wajib menghentikan ejekan, menguatkan martabat korban, dan mendidik pelaku.",
    "tip": "Hentikan segera + teguhkan kebanggaan keberagaman Indonesia + bina pelaku & dukung korban."
  },
  {
    "code": "PPPK27B-GURU-SOS-013",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.2 - Membangun Kerja Sama Guru Lintas Status Kepegawaian",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Di sekolah Anda terdapat guru berstatus PNS, PPPK Penuh Waktu, PPPK Paruh Waktu, dan guru non-ASN. Terkadang muncul sekat pergaulan berdasarkan status kepegawaian tersebut. Sikap perekat Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memperlakukan seluruh pendidik secara setara dan penuh hormat tanpa membeda-bedakan status kepegawaian, serta aktif mengajak semua guru berkolaborasi dalam komunitas belajar demi tujuan bersama mencerdaskan murid",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Membiarkan sekat status tersebut karena sudah menjadi kebiasaan lama di sekolah",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Hanya menjalin kerja sama erat dengan sesama guru yang status kepegawaiannya sama",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Merasa status kepegawaian tertentu lebih berhak mengambil seluruh keputusan sekolah",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      }
    ],
    "explanation": "Harmoni internal satuan pendidikan dibangun dengan menghapus sekat status kepegawaian dan menyatukan seluruh pendidik pada misi pengabdian terhadap murid.",
    "tip": "Hapus sekat status (PNS/PPPK/non-ASN): semua setara sebagai pendidik bagi murid."
  },
  {
    "code": "PPPK27B-GURU-SOS-014",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.3 - Mediator Netral Perselisihan Antar-Ekstrakurikuler",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Dua organisasi/ekstrakurikuler siswa (seni tradisi lokal dan seni musik modern) bersitegang memperebutkan jadwal latihan aula dan saling meremehkan di media sosial. Peran Anda sebagai mediator sekolah adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memihak ekstrakurikuler seni tradisi karena merasa lebih sesuai selera pribadi Anda",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "B",
        "text": "Mempertemukan perwakilan pembina dan siswa kedua pihak secara netral, memfasilitasi dialog saling menghargai karya masing-masing, menyepakati jadwal bergilir yang adil, serta mendorong proyek kolaborasi pentas gabungan",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Membiarkan kedua kelompok saling sindir di media sosial agar belajar dewasa sendiri",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Membekukan kegiatan ekstrakurikuler yang anggotanya lebih sedikit agar masalah cepat selesai",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Mediator Perekat Bangsa Level 3 tidak hanya mendamaikan secara imparsial, tetapi juga mengubah rivalitas menjadi kolaborasi yang saling memperkaya.",
    "tip": "Mediasi netral -> kesepakatan jadwal adil -> ubah rivalitas menjadi kolaborasi."
  },
  {
    "code": "PPPK27B-GURU-SOS-015",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.3 - Memetakan Sensitivitas Sosial Sebelum Kegiatan Lapangan",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Sekolah akan mengadakan kegiatan kemah bakti siswa di sebuah desa yang memiliki beberapa aturan adat lokal dan situs sakral yang sangat dihormati warga. Langkah persiapan kultural paling bijak adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Langsung membawa rombongan siswa ke lokasi tanpa koordinasi adat karena sudah mengantongi izin dinas kabupaten",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Menganggap aturan adat setempat tidak berlaku bagi tamu dari sekolah negeri",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "C",
        "text": "Melakukan survei awal dan pemetaan adat bersama kepala desa/tokoh adat setempat, menyusun panduan tata krama lapangan bagi seluruh guru dan siswa, serta melibatkan warga lokal dalam kegiatan bakti sosial",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "D",
        "text": "Membatalkan seluruh kegiatan bakti masyarakat di pedesaan dan menggantinya dengan acara di mal kota",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Pemetaan norma budaya lokal sebelum berkegiatan mencegah pelanggaran adat, menumbuhkan rasa hormat murid pada kearifan lokal, dan memperkuat kemitraan desa–sekolah.",
    "tip": "Petakan adat lokal bersama tokoh setempat -> susun panduan tata krama -> libatkan warga."
  },
  {
    "code": "PPPK27B-GURU-SOS-016",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.3 - Mempromosikan Moderasi & Toleransi Lewat Projek Sekolah",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Untuk menjadikan sekolah sebagai teladan kerukunan di lingkungan masyarakat yang majemuk, gagasan program sekolah yang paling strategis Anda usulkan adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Memasang satu spanduk bertuliskan 'Sekolah Toleran' di pagar depan tanpa aktivitas nyata",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Membuat lomba cerdas cermat hanya bagi satu kelompok komunitas tertentu saja",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Melarang seluruh siswa membahas tema budaya atau agama dalam kegiatan apa pun di sekolah",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Merancang program 'Sekolah Sahabat Kebinekaan' berupa pameran kearifan lokal lintas komunitas, dialog inspiratif tokoh kerukunan daerah, serta aksi bakti lingkungan bersama yang melibatkan siswa, orang tua, dan warga sekitar",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      }
    ],
    "explanation": "Promosi toleransi Level 3 bersifat proaktif, membangun ruang perjumpaan lintas kelompok melalui aksi sosial dan apresiasi budaya yang inklusif.",
    "tip": "Bangun ruang perjumpaan nyata lintas kelompok (aksi sosial + pameran budaya + dialog kerukunan)."
  },
  {
    "code": "PPPK27B-GURU-SOS-017",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.3 - Meredam Isu Provokatif Antar-Sekolah di Media Sosial",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Beredar unggahan provokatif di media sosial yang mengadu domba siswa sekolah Anda dengan sekolah tetangga sehingga memicu ancaman tawuran saat jam pulang. Langkah cepat kolaboratif Anda bersama tim sekolah adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Segera berkoordinasi dengan pimpinan kedua sekolah, guru BK, orang tua, serta aparat/Babinsa/Bhabinkamtibmas untuk pengamanan jam pulang, meluruskan informasi secara tenang kepada siswa, dan merancang kegiatan olahraga/seni persahabatan antarsekolah",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Menyalahkan sekolah tetangga secara terbuka di media sosial sebelum ada verifikasi fakta",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Meminta siswa sekolah Anda bersiap menghadapi serangan demi membela kehormatan sekolah",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Mengabaikan unggahan tersebut karena dianggap sekadar gertakan dunia maya",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      }
    ],
    "explanation": "Resolusi potensi konflik sosial antarsekolah memadukan pencegahan darurat terkoordinasi lintas pihak dan pendekatan persahabatan jangka panjang.",
    "tip": "Cegah cepat lintas pihak (2 sekolah + orang tua + aparat) + edukasi tenang + bangun persahabatan."
  },
  {
    "code": "PPPK27B-GURU-SOS-018",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.3 - Integrasi Siswa Pindahan dari Wilayah Konflik/Bencana",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Sekolah Anda menerima beberapa siswa pengungsi/pindahan dari daerah terdampak bencana alam besar yang mengalami trauma dan perbedaan dialek. Peran kepemimpinan sosial kultural Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Langsung menyamakan seluruh tekanan target ujian pada minggu pertama tanpa dukungan adaptasi",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "B",
        "text": "Menyiapkan lingkungan penyambutan yang hangat dan aman bersama warga kelas, mengoordinasikan dukungan psikososial dengan BK, membantu adaptasi belajar bertahap, serta menggerakkan empati persaudaraan tanpa membuat mereka merasa dikasihani berlebihan",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Meminta mereka menceritakan secara rinci pengalaman traumatis bencananya di depan seluruh upacara bendera",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Menempatkan mereka di ruang terpisah khusus pengungsi agar tidak mengganggu ritme belajar siswa lama",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Integrasi siswa terdampak bencana mengutamakan keamanan psikososial, penerimaan setara, adaptasi bertahap, dan solidaritas bermartabat tanpa mengeksploitasi trauma.",
    "tip": "Sambut hangat setara + dukungan psikososial BK + adaptasi belajar bertahap tanpa eksploitasi trauma."
  },
  {
    "code": "PPPK27B-GURU-SOS-019",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.3 - Menjaga Persatuan Saat Perbedaan Pendapat Tokoh Masyarakat",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Dua tokoh masyarakat di sekitar sekolah berbeda pendapat mengenai penggunaan lapangan desa yang biasa juga dipakai pelajaran olahraga sekolah, sehingga warga terbelah. Sikap konstruktif Anda sebagai wakil sekolah dalam forum desa adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menarik diri dari hubungan dengan warga desa dan menghapus jam praktik olahraga di lapangan",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "B",
        "text": "Ikut menyebarkan pendapat memihak salah satu tokoh di lingkungan wali murid",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Tetap netral tidak terseret kubu, mendengarkan aspirasi semua unsur warga, menekankan kepentingan bersama generasi muda desa, dan mengusulkan skema pengelolaan serta jadwal pemakaian lapangan yang adil dan transparan",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "D",
        "text": "Memihak tokoh yang memiliki pengaruh paling besar agar sekolah tetap mendapat izin cepat",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "ASN sebagai perekat bangsa menjaga netralitas di tengah polarisasi lokal dan menjembatani solusi berbasis kepentingan publik bersama (anak-anak desa).",
    "tip": "Netral di tengah polarisasi + soroti kepentingan bersama generasi muda + tawarkan jadwal adil."
  },
  {
    "code": "PPPK27B-GURU-SOS-020",
    "category": "TKP",
    "subTrack": "SOSIOKULTURAL",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Perekat Bangsa Lv.3 - Membangun Jembatan Budaya Orang Tua Pendatang & Lokal",
    "regulationRef": "PermenPANRB No. 38/2017",
    "difficulty": "HOTS",
    "stem": "Di sekolah perkotaan yang berkembang pesat, muncul jarak komunikasi antara paguyuban orang tua penduduk asli daerah dengan orang tua pendatang baru sehingga program sekolah sering tersendat. Inisiatif perekat Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menghapus peran paguyuban orang tua kelas agar tidak pernah ada gesekan",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Membiarkan kedua kelompok orang tua membuat grup komunikasi dan agenda terpisah",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Menyerahkan seluruh keputusan paguyuban hanya kepada salah satu kelompok saja",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Memfasilitasi forum silaturahmi kelas yang santai dan inklusif, menyusun kepengurusan paguyuban kelas yang merepresentasikan keragaman latar belakang orang tua, dan menyatukan energi keduanya pada program kemajuan belajar anak",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      }
    ],
    "explanation": "Kepemimpinan sosial kultural menciptakan keterwakilan inklusif dan menyatukan beragam kelompok masyarakat pada tujuan bersama yang mempersatukan.",
    "tip": "Fasilitasi perjumpaan inklusif + keterwakilan setara + fokus pada tujuan bersama kemajuan anak."
  },
  {
    "code": "PPPK27B-GURU-WAW-001",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Integritas - Menghadapi Tekanan Meluluskan Siswa yang Tidak Memenuhi Syarat",
    "regulationRef": "KepmenPANRB No. 348/2024",
    "difficulty": "HOTS",
    "stem": "Seorang tokoh berpengaruh di daerah meminta Anda menaikkan nilai dan meluluskan keponakannya meskipun ia hampir tidak pernah hadir dan belum memenuhi kriteria capaian belajar. Bagaimana sikap Anda?",
    "options": [
      {
        "id": "A",
        "text": "Menolak permintaan manipulasi nilai secara sopan dan tegas, menunjukkan bukti objektif kehadiran serta capaian belajar siswa, dan menawarkan jalur pendampingan remedial/belajar resmi sesuai ketentuan sekolah",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Menolak dengan nada keras dan mengancam akan menyebarkan upaya intervensi tersebut ke media sosial",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Menaikkan nilainya sedikit di atas batas minimal agar tidak menimbulkan masalah dengan tokoh daerah",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Menyetujui permintaan tersebut dengan syarat keponakannya berjanji rajin pada jenjang berikutnya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Integritas pendidik menegakkan objektivitas dan aturan secara tegas namun santun, sembari tetap menawarkan jalur pembinaan belajar yang sah.",
    "tip": "Tolak manipulasi nilai dengan santun + tunjukkan bukti objektif + tawarkan jalur remedial sah."
  },
  {
    "code": "PPPK27B-GURU-WAW-002",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Integritas - Kejujuran Mengakui Kesalahan Pengajaran di Kelas",
    "regulationRef": "KepmenPANRB No. 348/2024",
    "difficulty": "HOTS",
    "stem": "Setelah jam pelajaran berakhir, Anda baru menyadari bahwa salah satu contoh soal yang Anda jelaskan di papan tulis tadi mengandung kesalahan perhitungan. Apa yang akan Anda lakukan?",
    "options": [
      {
        "id": "A",
        "text": "Menunggu apakah ada siswa yang menyadarinya, baru mengakuinya jika ditanya",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "B",
        "text": "Segera mengakui kekeliruan tersebut secara jujur kepada seluruh kelas pada kesempatan pertama, meluruskan perhitungannya dengan benar, dan menjadikannya teladan bahwa ketelitian serta keberanian mengakui salah adalah nilai penting",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Memperbaiki contoh soal tersebut secara diam-diam di catatan pribadi tanpa memberitahu siswa agar wibawa tidak turun",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "D",
        "text": "Menyalahkan buku sumber di depan kelas meskipun kekeliruan murni berasal dari perhitungan saya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Kejujuran intelektual guru dalam meluruskan kekeliruan sendiri secara terbuka merupakan teladan integritas paling nyata bagi peserta didik.",
    "tip": "Akui jujur segera + luruskan ke seluruh kelas = teladan integritas terbaik."
  },
  {
    "code": "PPPK27B-GURU-WAW-003",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Integritas - Menolak Praktik Percaloan & Suap Seleksi ASN",
    "regulationRef": "KepmenPANRB No. 348/2024",
    "difficulty": "HOTS",
    "stem": "Menjelang pengumuman seleksi PPPK Guru, seseorang mengaku memiliki koneksi orang dalam dan menjanjikan kelulusan pasti dengan imbalan sejumlah uang. Sikap Anda adalah ...",
    "options": [
      {
        "id": "A",
        "text": "Menolak tawaran tersebut namun tetap menyimpan nomornya untuk berjaga-jaga bila hasil seleksi kurang memuaskan",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Menyetujui tawaran dengan perjanjian baru membayar setelah SK pengangkatan keluar",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "C",
        "text": "Menolak tegas tawaran tersebut karena kelulusan CAT BKN bersifat objektif dan transparan, serta melaporkan indikasi penipuan/percaloan tersebut melalui kanal pengaduan resmi",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "D",
        "text": "Meminta bukti kelulusan orang lain terlebih dahulu sebelum mempertimbangkan tawarannya",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      }
    ],
    "explanation": "Integritas calon ASN dimulai bahkan sebelum diangkat: menolak mutlak segala bentuk suap/percaloan dan mendukung sistem merit yang bersih.",
    "tip": "Tolak tegas percaloan/suap + percaya sistem CAT transparan + lapor kanal resmi."
  },
  {
    "code": "PPPK27B-GURU-WAW-004",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Integritas - Memegang Janji & Komitmen Kontrak Kerja PPPK",
    "regulationRef": "KepmenPANRB No. 348/2024",
    "difficulty": "HOTS",
    "stem": "Sebagai PPPK Guru yang terikat perjanjian kerja berbasis evaluasi kinerja berkala, bagaimana Anda memandang target kinerja dan disiplin kepegawaian?",
    "options": [
      {
        "id": "A",
        "text": "Merasa evaluasi kinerja berkala hanya sekadar formalitas administratif yang pasti diperpanjang otomatis",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "B",
        "text": "Berusaha memenuhi target kinerja secara optimal terutama pada bulan-bulan menjelang jadwal evaluasi kontrak",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Mengerjakan standar minimal saja selama tidak melanggar aturan berat yang menyebabkan pemutusan kontrak",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Menjalankannya dengan penuh dedikasi dan integritas setiap hari sebagai tanggung jawab moral kepada peserta didik dan negara, bukan sekadar demi perpanjangan kontrak",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      }
    ],
    "explanation": "Integritas kerja menuntut konsistensi dedikasi sepanjang masa tugas, bukan kinerja musiman menjelang penilaian.",
    "tip": "Konsistensi dedikasi setiap hari sebagai amanah moral, bukan kinerja musiman."
  },
  {
    "code": "PPPK27B-GURU-WAW-005",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Integritas - Sikap Terhadap Rekan yang Sering Meninggalkan Jam Mengajar",
    "regulationRef": "KepmenPANRB No. 348/2024",
    "difficulty": "HOTS",
    "stem": "Anda mengetahui seorang rekan guru sering meninggalkan kelas pada jam pelajarannya untuk urusan bisnis pribadi sehingga murid sering terlantar. Apa yang Anda lakukan?",
    "options": [
      {
        "id": "A",
        "text": "Mengingatkannya secara empat mata dengan sopan tentang amanah dan hak belajar murid, membantu menenangkan kelas sementara bila mendesak, serta melaporkannya secara prosedural kepada pimpinan sekolah jika perilaku terus berulang",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Membiarkannya saja karena urusan kelas rekan lain bukan tanggung jawab saya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Membicarakan perilakunya di belakang bersama guru lain di ruang guru tanpa pernah menegurnya",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Ikut sesekali meninggalkan kelas untuk urusan pribadi karena merasa pimpinan tidak terlalu ketat mengawasi",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Integritas ASN mencakup keberanian mengingatkan sejawat secara santun demi melindungi hak belajar murid dan menjaga marwah profesi.",
    "tip": "Ingatkan santun 4 mata -> lindungi hak belajar murid -> eskalasi prosedural ke pimpinan bila berulang."
  },
  {
    "code": "PPPK27B-GURU-WAW-006",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Moralitas - Motivasi Utama Menjadi PPPK Guru",
    "regulationRef": "KepmenPANRB No. 348/2024",
    "difficulty": "HOTS",
    "stem": "Apa alasan paling mendasar yang mendorong Anda mendaftar dan ingin mengabdi sebagai PPPK Guru?",
    "options": [
      {
        "id": "A",
        "text": "Mengikuti dorongan keluarga dan lingkungan sekitar agar memiliki status pegawai pemerintah",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "B",
        "text": "Panggilan pengabdian untuk mendidik, menumbuhkan potensi dan karakter peserta didik secara profesional, serta berkontribusi nyata memajukan mutu pendidikan bangsa",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Mencari pekerjaan yang memiliki jadwal libur sekolah cukup panjang dan ritme kerja santai",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Menginginkan kepastian penghasilan bulanan dan tunjangan yang lebih terjamin dibanding status sebelumnya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      }
    ],
    "explanation": "Motivasi pengabdian dan dampak nyata bagi peserta didik serta kemajuan pendidikan selalu menempati skor tertinggi dalam rubrik moralitas wawancara.",
    "tip": "Utamakan panggilan pengabdian mendidik & kemajuan bangsa di atas motivasi fasilitas semata."
  },
  {
    "code": "PPPK27B-GURU-WAW-007",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Moralitas - Kesabaran Menghadapi Murid Berperilaku Sulit",
    "regulationRef": "KepmenPANRB No. 348/2024",
    "difficulty": "HOTS",
    "stem": "Bagaimana sikap batin dan tindakan Anda ketika terus-menerus menghadapi peserta didik yang sulit diatur, lambat menangkap materi, dan tampak acuh di kelas?",
    "options": [
      {
        "id": "A",
        "text": "Memberinya teguran keras berulang kali agar ia menyadari perilakunya merepotkan guru",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "B",
        "text": "Tetap mengajar seperti biasa namun lebih memfokuskan perhatian kepada siswa yang rajin dan cepat paham",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Tetap sabar, melihat setiap anak dengan keyakinan bahwa ia memiliki potensi untuk bertumbuh, menggali akar hambatannya secara empatik, dan terus mencari pendekatan ajar yang paling sesuai baginya",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "D",
        "text": "Menyerahkannya sepenuhnya kepada guru BK dan orang tua karena merasa sudah cukup lelah membimbingnya",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Moralitas pendidik berakar pada kesabaran tulus, keyakinan pada potensi setiap anak, dan ketekunan mencari cara terbaik mendampingi siswa yang paling membutuhkan.",
    "tip": "Sabar + yakin potensi setiap anak + gali akar masalah + adaptasi pendekatan ajar."
  },
  {
    "code": "PPPK27B-GURU-WAW-008",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Moralitas - Mengorbankan Waktu Pribadi Saat Kebutuhan Mendesak Murid",
    "regulationRef": "KepmenPANRB No. 348/2024",
    "difficulty": "HOTS",
    "stem": "Menjelang lomba kompetensi siswa tingkat kabupaten, tim binaan Anda membutuhkan tambahan sesi latihan persiapan sore hari sementara Anda sebenarnya berencana bersantai di rumah. Bagaimana sikap Anda?",
    "options": [
      {
        "id": "A",
        "text": "Bersedia mendampingi hanya apabila sekolah menjanjikan honor lembur tambahan secara tertulis lebih dahulu",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "B",
        "text": "Memberikan materi latihan secara tertulis saja dan meminta siswa berlatih sendiri tanpa pendampingan",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Menolak mendampingi karena jam kerja wajib sudah berakhir saat bel pulang berbunyi",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Dengan tulus meluangkan waktu mendampingi latihan persiapan siswa secara terukur dan terkoordinasi dengan sekolah serta orang tua demi memberikan pengalaman belajar terbaik bagi mereka",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      }
    ],
    "explanation": "Dedikasi moral seorang guru terlihat dari kerelaan mendampingi pertumbuhan potensi siswa dengan tulus tanpa sikap transaksional.",
    "tip": "Dedikasi tulus mendampingi murid (terukur & terkoordinasi) mengungguli sikap transaksional."
  },
  {
    "code": "PPPK27B-GURU-WAW-009",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Moralitas - Menjaga Teladan Perilaku di Luar Sekolah",
    "regulationRef": "KepmenPANRB No. 348/2024",
    "difficulty": "HOTS",
    "stem": "Menurut Anda, sejauh mana keteladanan etika seorang guru perlu dijaga ketika berada di luar jam kerja dan di media sosial pribadi?",
    "options": [
      {
        "id": "A",
        "text": "Tetap wajib dijaga secara konsisten di mana pun berada, baik di masyarakat maupun ruang digital, karena guru adalah panutan moral yang perilakunya selalu diamati peserta didik dan warga",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "B",
        "text": "Perlu dijaga hanya ketika sedang mengenakan seragam dinas atau berada di sekitar lingkungan sekolah",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "C",
        "text": "Cukup dijaga di dalam kelas saja karena di luar jam kerja guru berhak bersikap bebas tanpa batas etika",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      },
      {
        "id": "D",
        "text": "Tidak perlu memikirkan pandangan masyarakat selama urusan mengajar di kelas sudah selesai",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      }
    ],
    "explanation": "Nilai 'Ing Ngarsa Sung Tulada' menuntut konsistensi keteladanan moral guru di lingkungan sekolah, masyarakat, maupun ruang digital.",
    "tip": "Keteladanan guru berlaku konsisten di kelas, masyarakat, dan ruang digital."
  },
  {
    "code": "PPPK27B-GURU-WAW-010",
    "category": "TKP",
    "subTrack": "WAWANCARA",
    "examTrack": "PPPK",
    "testTrack": "PPPK_GURU",
    "examEdition": "2027",
    "questionPool": "both",
    "source_type": "PPPK_GURU_2027_PAKET_B",
    "topic": "Moralitas - Sikap Terhadap Keberhasilan & Promosi Rekan Sejawat",
    "regulationRef": "KepmenPANRB No. 348/2024",
    "difficulty": "HOTS",
    "stem": "Seorang rekan guru yang lebih muda di sekolah Anda terpilih menjadi guru berprestasi tingkat provinsi sekaligus mendapat kepercayaan menjadi koordinator program unggulan. Bagaimana reaksi tulus Anda?",
    "options": [
      {
        "id": "A",
        "text": "Mengucapkan selamat secara formal saja namun merasa kurang nyaman bekerja di bawah koordinasinya",
        "score": 3,
        "reason": "Bobot 3/4. Tindakan cukup positif dan sesuai etika kerja, namun belum optimal secara sistemik."
      },
      {
        "id": "B",
        "text": "Turut berbahagia dan memberikan apresiasi tulus atas capaiannya, menjadikannya inspirasi positif untuk ikut meningkatkan mutu diri, serta mendukung penuh kolaborasi program sekolah",
        "score": 4,
        "reason": "Bobot 4/4 (Optimal CAT BKN). Tindakan paling konstruktif, berintegritas, dan berorientasi solusi."
      },
      {
        "id": "C",
        "text": "Mencari-cari kekurangan kinerjanya di masa lalu untuk disampaikan kepada rekan guru lain",
        "score": 1,
        "reason": "Bobot 1/4. Kurang tepat sesuai standar kompetensi ASN dan berisiko menurunkan mutu layanan."
      },
      {
        "id": "D",
        "text": "Merasa pencapaiannya wajar karena ia lebih muda dan memiliki banyak waktu luang dibanding saya",
        "score": 2,
        "reason": "Bobot 2/4. Tindakan masih pasif atau kurang menyelesaikan akar persoalan secara tuntas."
      }
    ],
    "explanation": "Kematangan moral dan kebesaran hati ASN tampak dari apresiasi tulus atas keberhasilan rekan kerja dan semangat saling mendukung demi kemajuan institusi.",
    "tip": "Apresiasi tulus + jadikan inspirasi perbaikan diri + dukung kolaborasi."
  }
];
