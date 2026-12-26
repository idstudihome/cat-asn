import type { Question } from '../types';

/**
 * Bank Soal Simulasi Resmi SKB CAT CPNS Guru 2026/2027 (200 Soal · 2 Paket Terpisah):
 * - Paket A (100 soal: SKB26-GURU-001..100) · Benar +5 / Salah 0 · Maks 500 · 90 Menit
 * - Paket B (100 soal: SKB26B-GURU-001..100) · Benar +5 / Salah 0 · Maks 500 · 90 Menit
 * Cakupan: KepmenPANRB No. 674/2026, Kemendikdasmen 26289/2026, Perdirjen GTK 2626/2023,
 * UU No. 14/2005, PermenPANRB No. 7/2026, & UU No. 20/2023.
 */
export const SKB_CPNS_GURU_2026_PAKET_A: Question[] = [
    {
      "code": "SKB26-GURU-001",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 1 - Konsep Disiplin Ilmu: Atribut Kritis Konsep",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam analisis struktur konsep suatu disiplin ilmu, ciri-ciri esensial yang wajib dimiliki oleh seluruh anggota kategori konsep dan menjadi pembeda mutlak dari konsep lain disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Atribut kritis (defining attributes)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Contoh kebetulan (incidental examples)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Ilustrasi dekoratif (decorative features)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Asosiasi periferal (peripheral cues)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Atribut variabel (non-defining attributes)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Dalam teori pembelajaran konsep, atribut kritis (defining attributes) adalah ciri penentu mutlak keanggotaan suatu konsep, sedangkan atribut variabel (seperti warna atau ukuran pada segitiga) dapat berubah tanpa mengubah hakikat konsepnya.",
      "tip": "Bedakan atribut kritis (wajib ada) dengan atribut variabel (boleh berubah)."
    },
    {
      "code": "SKB26-GURU-002",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 2 - Materi Disiplin Ilmu: Klasifikasi Jenis Pengetahuan Anderson & Krathwohl",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam dimensi pengetahuan Taksonomi Bloom Revisi (Anderson & Krathwohl), pengetahuan tentang prinsip, generalisasi, teori, model, serta klasifikasi yang saling berhubungan dalam suatu bidang studi termasuk kategori ...",
      "options": [
        {
          "id": "A",
          "text": "Pengetahuan prosedural",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Pengetahuan konseptual",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Pengetahuan faktual",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Pengetahuan psikomotorik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pengetahuan metakognitif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Empat dimensi pengetahuan Anderson & Krathwohl: (1) Faktual (terminologi & detail spesifik), (2) Konseptual (klasifikasi, prinsip, generalisasi, teori, model), (3) Prosedural (algoritma, teknik, metode), dan (4) Metakognitif (kesadaran & regulasi kognisi sendiri).",
      "tip": "Hafal 4 dimensi pengetahuan: Faktual (fakta/istilah), Konseptual (prinsip/teori/klasifikasi), Prosedural (langkah/teknik), Metakognitif (strategi diri)."
    },
    {
      "code": "SKB26-GURU-003",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 3 - Hirarki Konsep: Prinsip Spiral Curriculum Bruner",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Pengorganisasian materi yang menyajikan ide-ide inti suatu disiplin ilmu secara berulang lintas jenjang dengan tingkat kedalaman, keluasan, dan abstraksi yang makin meningkat merupakan prinsip ...",
      "options": [
        {
          "id": "A",
          "text": "Kurikulum terpisah berbasis hafalan tunggal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Pengkondisian klasik Ivan Pavlov",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kurikulum spiral Jerome Bruner",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Hukum latihan mekanis Edward Thorndike",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pembelajaran terprogram linier B.F. Skinner",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Jerome Bruner menggagas kurikulum spiral (spiral curriculum): konsep inti diperkenalkan sejak dini dalam bentuk representasi sederhana (enaktif/ikonik) lalu dikunjungi ulang pada jenjang lebih tinggi secara lebih kompleks dan simbolik.",
      "tip": "Bruner = Kurikulum Spiral + 3 tahap representasi (Enaktif -> Ikonik -> Simbolik)."
    },
    {
      "code": "SKB26-GURU-004",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 3 - Hirarki Konsep: Representasi Enaktif, Ikonik, Simbolik (Bruner)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang guru mengajarkan konsep penjumlahan pecahan dengan urutan: (1) melipat kertas warna secara langsung, (2) menggambarkan bagian terarsir pada diagram batang, dan (3) menuliskan operasi angka 1/2 + 1/4 = 3/4. Urutan tahapan representasi pengetahuan menurut Jerome Bruner tersebut secara berturut-turut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Simbolik -> Ikonik -> Enaktif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Enaktif -> Simbolik -> Ikonik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Ikonik -> Enaktif -> Simbolik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Enaktif -> Ikonik -> Simbolik",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Sensorimotor -> Praoperasional -> Formal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Menurut Bruner: Enaktif (tindakan langsung/manipulasi benda konkret), Ikonik (gambar/diagram visual), dan Simbolik (bahasa/notasi matematika abstrak).",
      "tip": "Urutan Bruner: Enaktif (aksi/benda) -> Ikonik (gambar) -> Simbolik (angka/kata)."
    },
    {
      "code": "SKB26-GURU-005",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 4 - Prasyarat Disiplin Ilmu: Analisis Tugas Hierarkis Gagne",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam analisis prasyarat pembelajaran (learning hierarchy) Robert Gagne, untuk menguasai keterampilan tingkat tinggi 'memecahkan masalah (problem solving)', keterampilan intelektual yang harus dikuasai tepat pada tingkat-tingkat prasyarat di bawahnya secara berurutan dari sederhana ke kompleks adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Hafalan mekanis -> Pengulangan acak -> Penilaian sumatif -> Diskriminasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Konsep terdefinisi -> Diskriminasi -> Konsep konkret -> Pengetahuan faktual",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Sikap afektif -> Gerak refleks -> Diskriminasi -> Keterampilan motorik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Aturan/kaidah -> Konsep konkret -> Diskriminasi -> Hafalan verbal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Diskriminasi -> Konsep konkret -> Konsep terdefinisi -> Aturan/kaidah (rules)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Hierarki keterampilan intelektual Gagne bergerak menanjak: Diskriminasi -> Konsep Konkret -> Konsep Terdefinisi -> Aturan (Rules) -> Aturan Tingkat Tinggi / Pemecahan Masalah (Problem Solving).",
      "tip": "Hierarki Gagne: Diskriminasi -> Konsep Konkret -> Konsep Terdefinisi -> Aturan -> Pemecahan Masalah."
    },
    {
      "code": "SKB26-GURU-006",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 4 - Prasyarat Disiplin Ilmu: Diagnosis Kesenjangan Prasyarat",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Ketika siswa gagal menguasai konsep turunan atau laju perubahan karena belum memahami konsep perbandingan/gradien garis, jenis kesulitan belajar berdasarkan analisis struktur disiplin ilmu tersebut disebabkan oleh ...",
      "options": [
        {
          "id": "A",
          "text": "Belum terpenuhinya prasyarat esensial pada hierarki konsep sebelumnya",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Terlalu seringnya penggunaan asesmen formatif di awal pembelajaran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Tingginya motivasi intrinsik siswa terhadap topik lanjutan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Penerapan pendekatan pembelajaran berdiferensiasi berbasis kesiapan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kelebihan materi pengayaan di luar lingkup kurikulum nasional",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Essential prerequisite adalah konsep/keterampilan dasar yang secara logis menjadi penyusun langsung konsep target; tanpa penguasaannya, pembelajaran konsep target akan macet.",
      "tip": "Essential prerequisite = prasyarat wajib penyusun langsung konsep target."
    },
    {
      "code": "SKB26-GURU-007",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 5 - Keterkaitan Antarkonsep: Pembelajaran Terpadu Webbed vs Connected",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut tipologi integrasi kurikulum Robin Fogarty, model pembelajaran terpadu yang secara eksplisit menghubungkan topik, konsep, dan keterampilan di dalam SATU mata pelajaran yang sama antar-semester atau antar-bab disebut model ...",
      "options": [
        {
          "id": "A",
          "text": "Webbed (jaring laba-laba lintas mapel)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Connected (terhubung)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Immersed (terbenam)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Networked (berjejaring eksternal)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Fragmented (terpisah)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Dalam klasifikasi Fogarty: Connected menghubungkan konsep/topik di dalam satu disiplin ilmu yang sama; Fragmented memisahkan disiplin tanpa koneksi; Webbed menggunakan tema payung lintas beberapa mata pelajaran.",
      "tip": "Fogarty: Connected = keterkaitan dalam 1 mapel; Webbed = tema payung lintas mapel."
    },
    {
      "code": "SKB26-GURU-008",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 5 - Keterkaitan Antarkonsep: Pedagogical Content Knowledge (Shulman)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Lee Shulman memperkenalkan konsep Pedagogical Content Knowledge (PCK) sebagai ciri khas keahlian profesional guru yang membedakannya dari sekadar pakar bidang ilmu murni. Inti dari PCK adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Kemampuan menyusun jadwal upacara dan kegiatan ekstrakurikuler sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kemampuan mengoperasikan perangkat keras proyektor dan jaringan internet sekolah semata",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kemampuan memadukan penguasaan mendalam substansi bidang studi dengan pengetahuan cara menyajikannya, menganalogikannya",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Kemampuan menghafal seluruh isi buku teks tingkat universitas tanpa perlu menyesuaikan bahasa dengan usia siswa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kemampuan mengelola administrasi kelas dan daftar hadir tanpa perlu menguasai materi mata pelajaran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "PCK (Shulman, 1986) adalah irisan unik antara Content Knowledge (CK) dan Pedagogical Knowledge (PK): tahu bagaimana merepresentasikan konsep bidang studi secara pedagogis dan mengenali titik miskonsepsi khas siswa.",
      "tip": "PCK (Shulman) = tahu materinya + tahu cara paling jitu mengajarkannya & mengantisipasi miskonsepsinya."
    },
    {
      "code": "SKB26-GURU-009",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 6 - Konsep Terkait Disiplin: Penanganan Miskonsepsi Konseptual",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut model Perubahan Konseptual (Conceptual Change Model) Posner dkk., agar siswa bersedia meninggalkan miskonsepsi lamanya dan menerima konsep ilmiah baru, empat syarat kognitif yang harus terpenuhi adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Kepatuhan mutlak pada otoritas guru, keseragaman buku catatan, dan ujian pilihan ganda",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Pengelompokan permanen siswa, pemberian hadiah fisik, dan kompetisi peringkat kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Penghapusan seluruh pengetahuan awal, ceramah satu arah, dan latihan soal rutin",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Ketidakpuasan terhadap konsep lama, serta konsep baru harus dapat dipahami",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Hafalan berulang, pemberian sanksi nilai, kecepatan mencatat, dan pengurangan waktu diskusi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Model Posner dkk. (1982) menetapkan 4 syarat perubahan konseptual: (1) Dissatisfaction terhadap konsepsi lama, (2) Intelligible (terpahami), (3) Plausible (masuk akal), dan (4) Fruitful (berdaya guna pada kasus baru).",
      "tip": "4 Syarat Conceptual Change Posner: Dissatisfaction + Intelligible + Plausible + Fruitful."
    },
    {
      "code": "SKB26-GURU-010",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 6 - Konsep Terkait Disiplin: Perbedaan Literasi Dasar vs Literasi Disiplin",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam penguatan literasi abad 21 di sekolah, kemampuan membaca, menafsirkan, dan mengevaluasi teks, simbol, grafik, serta argumen khas suatu bidang ilmu (misalnya membuktikan klaim ilmiah di IPA atau menelaah sumber primer di Sejarah) dikenal sebagai ...",
      "options": [
        {
          "id": "A",
          "text": "Literasi mekanis awal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kecepatan membaca nyaring per menit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hafalan kosakata kamus umum",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Keterampilan menyalin teks baku",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Literasi dalam disiplin ilmu",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Disciplinary literacy melampaui keterampilan membaca dasar karena melatih cara berpikir, membaca bukti, dan berkomunikasi khas masing-masing disiplin ilmu.",
      "tip": "Disciplinary literacy = cara baca, olah bukti, dan bernalar khas tiap bidang studi."
    },
    {
      "code": "SKB26-GURU-011",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 1-6 - Pengetahuan Faktual vs Konseptual dalam CP",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Perhatikan dua pernyataan materi berikut: (1) 'Proklamasi Kemerdekaan RI dibacakan pada 17 Agustus 1945'; (2) 'Kemerdekaan suatu bangsa menuntut kedaulatan politik, ekonomi, dan tanggung jawab mempertahankan persatuan.' Dalam klasifikasi materi disiplin ilmu, pernyataan (1) dan (2) secara berturut-turut merupakan ...",
      "options": [
        {
          "id": "A",
          "text": "Fakta dan juga konsep/prinsip",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Prinsip dan fakta spesifik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Opini subjektif dan hipotesis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Algoritma dan definisi kamus",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Prosedur dan metakognisi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pernyataan (1) adalah fakta spesifik terverifikasi (tanggal/peristiwa), sedangkan pernyataan (2) adalah konsep/prinsip konseptual yang menjelaskan hubungan makna secara umum.",
      "tip": "Fakta = data/tanggal/nama spesifik; Konsep/Prinsip = gagasan umum & hubungan makna."
    },
    {
      "code": "SKB26-GURU-012",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 1-6 - Struktur Disiplin Ilmu & Validitas Sumber",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam pembelajaran sejarah atau sains berbasis penyelidikan, dokumen asli yang dibuat langsung pada waktu peristiwa terjadi (seperti naskah asli, arsip foto zaman terkait, atau data hasil pengukuran langsung peneliti) diklasifikasikan sebagai ...",
      "options": [
        {
          "id": "A",
          "text": "Sumber sekunder",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Sumber primer",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Sumber tersier",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Sumber anonim",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Sumber fiktif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Sumber primer adalah bukti tangan pertama/rekaman langsung pada saat peristiwa atau eksperimen terjadi; sumber sekunder menganalisis/merangkum sumber primer; sumber tersier adalah kompilasi seperti ensiklopedia/indeks.",
      "tip": "Primer = bukti langsung tangan pertama; Sekunder = ulasan/buku teks; Tersier = ensiklopedia/indeks."
    },
    {
      "code": "SKB26-GURU-013",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 1-6 - Penalaran Deduktif vs Induktif dalam Penyajian Materi",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang guru mengajak siswa mengamati lima kasus berbeda mengenai pemuaian logam saat dipanaskan, mencatat polanya, lalu bersama-sama merumuskan kesimpulan umum tentang sifat pemuaian zat padat. Pola pengorganisasian penyajian materi tersebut menggunakan pendekatan ...",
      "options": [
        {
          "id": "A",
          "text": "Drill mekanis (pengulangan hafalan tanpa analisis)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Acak tanpa struktur logis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Induktif dari contoh menuju generalisasi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Deduktif (dari hukum umum menuju contoh spesifik)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Ekspositori satu arah (ceramah langsung rumus)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pendekatan induktif bergerak dari pengamatan contoh-contoh khusus menuju penarikan aturan/prinsip umum, sedangkan deduktif bergerak dari aturan umum ke penerapan contoh khusus.",
      "tip": "Khusus -> Umum = Induktif; Umum -> Khusus = Deduktif."
    },
    {
      "code": "SKB26-GURU-014",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 1-6 - Pemetaan Materi Esensial dalam Kurikulum Merdeka",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Salah satu prinsip utama pengorganisasian materi pada Kurikulum Merdeka dan Pembelajaran Mendalam adalah fokus pada materi esensial. Kriteria utama yang menentukan suatu materi tergolong 'esensial' adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Berisi daftar istilah asing paling panjang dalam satu bab",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Paling mudah dibuatkan soal hafalan pilihan ganda dalam waktu singkat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Paling jarang ditanyakan siswa sehingga cepat selesai dijelaskan guru",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Berdaya tahan jangka panjang dan menjadi fondasi lintas topik",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Memiliki jumlah halaman terbanyak di dalam buku cetak terbitan komersial",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Materi esensial dipilih berdasarkan daya tahan (endurance), daya ungkit bagi pembelajaran lanjutan (leverage), dan kesiapan/relevansi untuk jenjang berikutnya maupun kehidupan nyata.",
      "tip": "Materi esensial = berdampak jangka panjang + jadi fondasi konsep lanjut + relevan nyata."
    },
    {
      "code": "SKB26-GURU-015",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 1-6 - Keterkaitan Numerasi: Menafsirkan Ukuran Pemusatan Data",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam pengolahan data skor evaluasi kelas yang memiliki satu nilai pencilan (outlier) sangat ekstrem jauh lebih rendah dari mayoritas siswa lain, ukuran pemusatan data yang paling tahan (robust) terhadap pengaruh nilai ekstrem tersebut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Simpangan baku (standard deviation)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Mean (rata-rata hitung aritmetika)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Jangkauan (range maksimum dikurangi minimum)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Jumlah total seluruh skor kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Median (nilai tengah data terurut)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Rata-rata (mean) sangat sensitif ditarik oleh nilai pencilan (outlier), sedangkan median hanya bergantung pada posisi nilai tengah setelah data diurutkan sehingga jauh lebih robust.",
      "tip": "Ada nilai pencilan ekstrem (outlier) -> gunakan MEDIAN, bukan mean."
    },
    {
      "code": "SKB26-GURU-016",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 7 - Teori Belajar Ausubel: Meaningful vs Rote Learning",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut David Ausubel, perbedaan mendasar antara belajar bermakna (meaningful learning) dan belajar hafalan (rote learning) terletak pada ...",
      "options": [
        {
          "id": "A",
          "text": "Terkait atau tidaknya informasi baru secara substantif dan non-arbitrer dengan konsep",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Digunakan atau tidaknya metode ceramah oleh guru di dalam ruang kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Ada atau tidaknya perangkat proyektor digital saat guru menyajikan materi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Banyak atau sedikitnya jumlah soal latihan yang diberikan sebagai pekerjaan rumah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Apakah pembelajaran dilakukan secara individu atau berkelompok",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Ausubel menegaskan bahwa belajar ekspositori/reseptif pun dapat sangat bermakna bila informasi baru ditautkan secara substantif ke struktur kognitif awal siswa (bukan dihafal terpisah secara arbitrer).",
      "tip": "Ausubel: Belajar bermakna = informasi baru tertaut substantif ke struktur kognitif awal."
    },
    {
      "code": "SKB26-GURU-017",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 7 - Teori Belajar Ausubel: Fungsi Advance Organizer",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam teori David Ausubel, bahan pengantar tingkat abstraksi lebih tinggi dan inklusif yang disajikan SEBELUM materi inti untuk menjembatani pengetahuan lama dengan materi baru disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Post-test sumatif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Advance organizer (pengatur awal)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Behavior shaping",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Token economy",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Negative reinforcement",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Advance organizer (baik expository organizer untuk materi benar-benar baru maupun comparative organizer untuk materi yang mirip pengetahuan lama) adalah konsep kunci Ausubel.",
      "tip": "Advance Organizer (Ausubel) disajikan SEBELUM materi inti sebagai jembatan kognitif."
    },
    {
      "code": "SKB26-GURU-018",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 7 - Teori Ausubel: Rekonsiliasi Integratif",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Ketika guru secara eksplisit menunjukkan persamaan dan perbedaan antara konsep baru dengan konsep yang pernah dipelajari sebelumnya agar tidak terjadi kebingungan atau tumpang tindih makna, prinsip teori Ausubel yang sedang diterapkan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Asimilasi sensorimotor",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Hukum efek (law of effect)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Rekonsiliasi integratif (integrative reconciliation)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Peniruan pasif (passive imitation)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pengkondisian operan (operant conditioning)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Dua prinsip penataan materi Ausubel: (1) Diferensiasi progresif (umum -> spesifik) dan (2) Rekonsiliasi integratif (menghubungkan, membandingkan, dan menyelesaikan kontradiksi antarkonsep yang mirip).",
      "tip": "Ausubel: Umum->Khusus = Diferensiasi Progresif; Bandingkan/selaraskan antarkonsep = Rekonsiliasi Integratif."
    },
    {
      "code": "SKB26-GURU-019",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 8 - Teori Belajar Gagne: Urutan 9 Events of Instruction",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Berdasarkan 9 Peristiwa Instruksional (Nine Events of Instruction) Robert Gagne, peristiwa ke-1, ke-2, dan ke-3 secara berurutan yang tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menilai kinerja -> Menyampaikan tujuan belajar -> Memberi bimbingan belajar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menyampaikan tujuan -> Memberikan tes akhir -> Meningkatkan retensi dan transfer",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menyampaikan materi -> Memberikan umpan balik -> Menarik perhatian siswa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Menarik perhatian -> Menyampaikan tujuan belajar -> Merangsang ingatan pengetahuan awal",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Merangsang ingatan awal -> Menarik perhatian -> Memberi latihan mandiri",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Urutan baku 9 Events Gagne: (1) Gain attention, (2) Inform objectives, (3) Stimulate recall, (4) Present content, (5) Provide guidance, (6) Elicit performance, (7) Provide feedback, (8) Assess performance, (9) Enhance retention & transfer.",
      "tip": "Hafal urutan 1–9 Gagne! Nomor 1–3 selalu jadi langganan soal SKB Guru."
    },
    {
      "code": "SKB26-GURU-020",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 8 & 14 - Teori Belajar Gagne: Lima Kategori Hasil Belajar",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Robert Gagne mengklasifikasikan lima kategori kapabilitas hasil belajar manusia, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Mengingat, memahami, menerapkan, menganalisis, dan mengevaluasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Fisiologis, rasa aman, kasih sayang, penghargaan, dan aktualisasi diri",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Sensorimotor, praoperasional, operasional konkret, operasional formal, dan pascaformal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Perhatian, retensi, reproduksi motorik, motivasi, dan penguatan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Informasi verbal, keterampilan intelektual, strategi kognitif, sikap",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Lima kapabilitas belajar Gagne: (1) Verbal information, (2) Intellectual skills, (3) Cognitive strategies, (4) Attitudes, dan (5) Motor skills. Jangan tertukar dengan Piaget (4 tahap), Bloom (6 level), Bandura (4 proses), atau Maslow (5 kebutuhan).",
      "tip": "5 Kapabilitas Gagne: Informasi Verbal, Keterampilan Intelektual, Strategi Kognitif, Sikap, Keterampilan Motorik."
    },
    {
      "code": "SKB26-GURU-021",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 9 - Teori Belajar Piaget: Asimilasi vs Akomodasi",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang anak kecil yang sudah memiliki skema bahwa 'semua hewan berkaki empat adalah kucing' melihat seekor kambing, lalu setelah dijelaskan perbedaannya ia memodifikasi struktur skemanya dengan membentuk kategori baru 'kambing'. Dalam teori Jean Piaget, proses memodifikasi skema lama atau membentuk skema baru tersebut dinamakan ...",
      "options": [
        {
          "id": "A",
          "text": "Akomodasi (accommodation)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Reversibilitas (reversibility)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Asimilasi (assimilation)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Egosentrisme (egocentrism)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Konservasi (conservation)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Menurut Piaget: Asimilasi adalah memasukkan pengalaman baru ke dalam skema yang sudah ada tanpa mengubah struktur skema; Akomodasi adalah mengubah skema lama atau membuat skema baru agar sesuai informasi baru demi mencapai ekuilibrasi.",
      "tip": "Piaget: Masukkan ke skema lama = Asimilasi; Ubah/buat skema baru = Akomodasi."
    },
    {
      "code": "SKB26-GURU-022",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 9 - Teori Belajar Piaget: Empat Tahap Perkembangan Kognitif",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Urutan yang tepat dari empat tahap perkembangan kognitif menurut Jean Piaget beserta rentang usia tipikalnya adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Praoperasional (0–2 tahun) -> Sensorimotor (2–7 tahun) -> Operasional Formal (7–11 tahun) -> Operasional Konkret (11+ tahun)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Sensorimotor (0–2 tahun) -> Praoperasional (2–7 tahun) -> Operasional Konkret -> Operasional Formal",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Sensorimotor (0–5 tahun) -> Operasional Konkret (5–9 tahun) -> Praoperasional (9–12 tahun) -> Operasional Formal (12+ tahun)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Prakonvensional -> Konvensional -> Pascakonvensional -> Operasional Formal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Enaktif (0–2 tahun) -> Ikonik (2–7 tahun) -> Simbolik (7–11 tahun) -> Formal (11+ tahun)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Empat tahap Piaget: Sensorimotor (0–2 thn, permanensi objek), Praoperasional (2–7 thn, simbolik & egosentris), Operasional Konkret (7–11 thn, konservasi & logika benda nyata), dan Operasional Formal (11+ thn, hipotetis-deduktif abstrak).",
      "tip": "Hafal urutan & usia Piaget: Sensorimotor (0-2) -> Praoperasional (2-7) -> Operasional Konkret (7-11) -> Operasional Formal (11+)."
    },
    {
      "code": "SKB26-GURU-023",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 9 - Teori Piaget: Ciri Hukum Konservasi pada Tahap Operasional Konkret",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Ketika air dari gelas pendek-lebar dituangkan seluruhnya ke gelas tinggi-sempit, siswa kelas 3 SD mampu menyimpulkan bahwa volume air tetap sama meskipun permukaannya tampak lebih tinggi. Kemampuan kognitif Piaget yang sudah dikuasai siswa tersebut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Egosentrisme (egocentrism)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Sentralisasi tunggal (centration)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Konservasi (conservation)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Animisme (animism)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Permanensi objek (object permanence)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Konservasi (memahami bahwa kuantitas zat tetap sama meski bentuk wadahnya berubah) adalah tonggak utama tahap Operasional Konkret (7–11 tahun), mengatasi keterbatasan centration pada tahap Praoperasional.",
      "tip": "Volume/jumlah tetap meski wadah/bentuk berubah = Konservasi (ciri khas Operasional Konkret)."
    },
    {
      "code": "SKB26-GURU-024",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 9 - Teori Piaget: Penalaran Hipotetis-Deduktif (Operasional Formal)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Kemampuan merumuskan hipotesis sistematis terhadap situasi yang belum pernah dialami langsung, mengendalikan variabel secara abstrak, dan menarik kesimpulan logis 'jika–maka' merupakan ciri utama tahap Piaget ...",
      "options": [
        {
          "id": "A",
          "text": "Operasional konkret awal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Praoperasional",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Prakonseptual",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Operasional formal",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Sensorimotor",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Penalaran hipotetis-deduktif dan berpikir abstrak-proporsional menandai tahap Operasional Formal (mulai sekitar usia 11–12 tahun / SMP–SMA).",
      "tip": "Hipotetis-deduktif & abstrak = Operasional Formal."
    },
    {
      "code": "SKB26-GURU-025",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 10 - Karakteristik ABK: Definisi Akomodasi Layak (PP No. 13/2020)",
      "regulationRef": "KepmenPANRB No. 674/2026; PP No. 13/2020",
      "difficulty": "HOTS",
      "stem": "Berdasarkan PP Nomor 13 Tahun 2020 tentang Akomodasi yang Layak untuk Peserta Didik Penyandang Disabilitas, modifikasi dan penyesuaian yang tepat dan diperlukan untuk menjamin penikmatan atau pelaksanaan semua hak belajar secara setara bagi peserta didik disabilitas disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Pembebasan wajib belajar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Segregasi pendidikan penuh",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Penurunan standar kelulusan otomatis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Klasifikasi homogen permanen",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Akomodasi yang layak",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "PP No. 13 Tahun 2020 mendefinisikan Akomodasi yang Layak sebagai modifikasi dan penyesuaian yang tepat dan diperlukan (termasuk penyediaan sarana, media, waktu, dan PPI) guna menjamin kesetaraan hak belajar peserta didik penyandang disabilitas.",
      "tip": "PP 13/2020 = Akomodasi yang Layak (modifikasi akses, media, waktu, kurikulum sesuai kebutuhan)."
    },
    {
      "code": "SKB26-GURU-026",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 10 - Karakteristik ABK: Membedakan Disleksia, Disgrafia, dan Diskalkulia",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam kategori kesulitan belajar spesifik (specific learning disabilities), hambatan spesifik pada kemampuan membaca/memproses fonologis huruf, hambatan pada keterampilan menulis/ekspresi tulisan, dan hambatan pada pemrosesan bilangan/berhitung secara berturut-turut disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Disleksia, disgrafia, dan diskalkulia",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Diskalkulia, disleksia, dan disgrafia",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Tunanetra, tunarungu, dan tunagrahita",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Afasi, dispraxia, dan autisme",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Disgrafia, diskalkulia, dan disleksia",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tiga jenis utama kesulitan belajar spesifik: Disleksia (membaca/bahasa tulis), Disgrafia (menulis), dan Diskalkulia (berhitung/konsep bilangan).",
      "tip": "Baca = Disleksia; Tulis = Disgrafia; Hitung = Diskalkulia."
    },
    {
      "code": "SKB26-GURU-027",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 10 - Karakteristik ABK: Ciri Utama ADHD",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Tiga pola gejala inti yang menjadi karakteristik peserta didik dengan Attention-Deficit/Hyperactivity Disorder (ADHD) dalam lingkungan kelas adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Ketidakmampuan berbicara sama sekali disertai fungsi intelektual di bawah rata-rata berat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kesulitan memusatkan perhatian, aktivitas motorik berlebih, dan kesulitan menahan dorongan bertindak spontan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Keunggulan luar biasa dalam kecepatan menulis esai dan ketenangan duduk berjam-jam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Hambatan penglihatan total, gangguan pendengaran bilateral, dan kelumpuhan otot kaki",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Ketakutan ekstrem pada ruang gelap semata tanpa hambatan konsentrasi sesuai prosedur yang berlaku",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tiga domain utama ADHD adalah inatensi (mudah terdistraksi/sulit bertahan fokus), hiperaktivitas (gelisah/sulit duduk diam), dan impulsivitas (sering memotong/bertindak tanpa jeda berpikir).",
      "tip": "ADHD = Inatensi + Hiperaktivitas + Impulsivitas."
    },
    {
      "code": "SKB26-GURU-028",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 10 - Karakteristik ABK: Renzulli Three-Ring Conception of Giftedness",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut model Tiga Cincin (Three-Ring Conception) Joseph Renzulli, keberbakatan istimewa (giftedness) peserta didik merupakan interaksi dari tiga klaster sifat utama, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Nilai IQ tinggi semata, kepatuhan penuh pada aturan, dan kekayaan keluarga",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Daya ingat jangka pendek, kehadiran 100%, dan kelengkapan buku catatan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kemampuan di atas rata-rata, komitmen pada tugas, dan kreativitas",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Keterampilan olahraga, popularitas pergaulan, dan usia kronologis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kecepatan menghafal, kerapian tulisan tangan, dan ketenangan di kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Renzulli menyatakan keberbakatan (giftedness) lahir dari irisan 3 faktor: Above-Average Ability + Task Commitment (ketekunan tinggi) + Creativity.",
      "tip": "3 Cincin Renzulli (Gifted) = Kemampuan di atas rata-rata + Komitmen tugas + Kreativitas."
    },
    {
      "code": "SKB26-GURU-029",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 11 - Tahapan Perkembangan: Teori Psikososial Erik Erikson (Usia SD)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut teori perkembangan psikososial Erik Erikson, peserta didik usia sekolah dasar (6–12 tahun) berada pada tahap krisis psikososial ...",
      "options": [
        {
          "id": "A",
          "text": "Identity vs. Role Confusion (identitas vs. kebingungan peran)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Intimacy vs. Isolation (keintiman vs. isolasi)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Integrity vs. Despair (integritas vs. keputusasaan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Industry vs. Inferiority (ketekunan rasa mampu)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Trust vs. Mistrust (kepercayaan vs. ketidakpercayaan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tahap Erikson usia SD (6–12 thn) adalah Industry vs. Inferiority (anak perlu merasakan keberhasilan berkarya/kompeten agar tidak tumbuh rasa rendah diri); usia remaja SMP–SMA (12–18 thn) adalah Identity vs. Role Confusion.",
      "tip": "Erikson: SD (6-12) = Industry vs Inferiority; Remaja/SMP-SMA (12-18) = Identity vs Role Confusion."
    },
    {
      "code": "SKB26-GURU-030",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 11 - Tahapan Perkembangan: Erikson Usia Remaja (SMP-SMA)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Peserta didik usia remaja (12–18 tahun / jenjang SMP–SMA–SMK) menurut Erik Erikson sedang menghadapi tugas perkembangan utama pencarian jati diri yang disebut tahap ...",
      "options": [
        {
          "id": "A",
          "text": "Industry vs. Inferiority (ketekunan vs. rendah diri)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Initiative vs. Guilt (inisiatif vs. rasa bersalah)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Generativity vs. Stagnation (generativitas vs. stagnasi)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Autonomy vs. Shame and Doubt (kemandirian vs. rasa malu/ragu)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Identity vs. Role Confusion (identitas diri remaja)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Tahap ke-5 Erikson (12–18 tahun) adalah Identity vs. Role Confusion; guru membantu remaja mengeksplorasi minat, nilai hidup, dan peran sosial positif secara aman.",
      "tip": "Remaja SMP/SMA/SMK = Identity vs Role Confusion (pencarian jati diri)."
    },
    {
      "code": "SKB26-GURU-031",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 11 - Perkembangan Moral Lawrence Kohlberg (3 Tingkat)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang siswa menaati tata tertib sekolah bukan sekadar karena takut dihukum, melainkan karena ia memahami aturan tersebut diperlukan demi ketertiban dan kebaikan bersama seluruh warga sekolah. Menurut Lawrence Kohlberg, penalaran moral siswa tersebut berada pada tingkat ...",
      "options": [
        {
          "id": "A",
          "text": "Konvensional (orientasi hukum dan ketertiban sosial)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Prakonvensional tahap 2 (orientasi imbalan/kepentingan pribadi semata)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Heteronom absolut usia bayi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Prakonvensional tahap 1 (orientasi kepatuhan dan hukuman)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pramoral tanpa kesadaran aturan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tiga tingkat moral Kohlberg: (1) Prakonvensional (takut hukuman / cari imbalan pribadi), (2) Konvensional (persetujuan sosial & menjaga hukum/ketertiban masyarakat), dan (3) Pascakonvensional (kontrak sosial & prinsip etika universal).",
      "tip": "Kohlberg: Takut hukum/imbalan = Prakonvensional; Taat aturan demi ketertiban bersama = Konvensional; Etika universal = Pascakonvensional."
    },
    {
      "code": "SKB26-GURU-032",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 12 - Taksonomi Bloom Revisi: Urutan 6 Dimensi Proses Kognitif",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Perbaikan utama pada Taksonomi Bloom Revisi (Anderson & Krathwohl, 2001) dibandingkan versi asli Bloom (1956) adalah perubahan kata benda menjadi kata kerja serta urutan dua level tertinggi dari bawah ke atas menjadi ...",
      "options": [
        {
          "id": "A",
          "text": "Mengingat (C1) -> Memahami (C2) -> Menerapkan (C3) -> Menganalisis (C4) -> Mencipta (C5) -> Mengevaluasi (C6)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Mengingat -> Memahami -> Menerapkan -> Menganalisis -> Mengevaluasi (C5) -> Mencipta (C6)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Mengamati -> Menanya -> Mengumpulkan Informasi -> Menalar -> Mengomunikasikan -> Menghafal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Memahami -> Mengingat -> Menganalisis -> Menerapkan -> Mengevaluasi -> Mencipta",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pengetahuan -> Pemahaman -> Aplikasi -> Analisis -> Sintesis -> Evaluasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Bloom Revisi (2001) mengubah kata benda menjadi kata kerja dan menukar posisi dua puncak: C5 = Mengevaluasi (Evaluating) dan C6 = Mencipta (Creating, menggantikan Sintesis).",
      "tip": "Bloom Revisi (2001): C1 Mengingat, C2 Memahami, C3 Menerapkan, C4 Menganalisis, C5 Mengevaluasi, C6 Mencipta (HOTS = C4–C6)."
    },
    {
      "code": "SKB26-GURU-033",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 12 - Taksonomi Bloom: Ranah Afektif (Krathwohl)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Urutan lima tingkatan ranah afektif (sikap dan nilai) menurut Krathwohl, Bloom, dan Masia dari tingkat terendah hingga tertinggi adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengingat -> Memahami -> Menerapkan -> Menganalisis -> Mengevaluasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menerima -> Menghargai -> Menanggapi -> Mengkarakterisasi -> Mengorganisasikan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menerima -> Menanggapi -> Menghargai -> Mengorganisasikan -> Mengkarakterisasi menurut nilai",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Menanggapi -> Menerima -> Mengorganisasikan -> Menghargai -> Mengkarakterisasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Meniru (P1) -> Manipulasi (P2) -> Presisi (P3) -> Artikulasi (P4) -> Naturalisasi (P5)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Lima level Ranah Afektif (Krathwohl): A1 Receiving (Menerima), A2 Responding (Menanggapi), A3 Valuing (Menghargai), A4 Organization (Mengorganisasikan), dan A5 Characterization (Mengkarakterisasi/pembiasaan utuh).",
      "tip": "Afektif (Krathwohl): A1 Menerima -> A2 Menanggapi -> A3 Menghargai -> A4 Mengorganisasi -> A5 Karakterisasi."
    },
    {
      "code": "SKB26-GURU-034",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 12 - Taksonomi Bloom: Ranah Psikomotorik (Dave)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam taksonomi ranah psikomotorik menurut R.H. Dave, tingkat tertinggi ketika peserta didik mampu melakukan suatu keterampilan secara otomatis, lancar, akurat, dan tanpa perlu banyak berpikir sadar (seperti mengetik 10 jari cepat atau memainkan alat musik mahir) disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Artikulasi (P4)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Imitasi / Meniru (P1)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Presisi (P3)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Naturalisasi (P5)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Manipulasi (P2)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Lima level Psikomotorik Dave: P1 Imitasi (meniru), P2 Manipulasi (mengikuti instruksi), P3 Presisi (tepat & akurat mandiri), P4 Artikulasi (mengkoordinasikan beberapa keterampilan), P5 Naturalisasi (otomatis & mahir alami).",
      "tip": "Psikomotorik Dave: P1 Imitasi -> P2 Manipulasi -> P3 Presisi -> P4 Artikulasi -> P5 Naturalisasi."
    },
    {
      "code": "SKB26-GURU-035",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 14 - Perbedaan ZPD Vygotsky vs Tahap Biologis Piaget",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Perbedaan penekanan utama antara teori kognitif Jean Piaget dan teori sosiokultural Lev Vygotsky mengenai hubungan belajar dan perkembangan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Piaget hanya meneliti orang dewasa, sedangkan Vygotsky hanya meneliti hewan percobaan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Piaget menolak peran benda konkret, sedangkan Vygotsky melarang penggunaan bahasa dalam diskusi kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Vygotsky menetapkan 4 tahap usia yang kaku, sedangkan Piaget menyatakan usia tidak memengaruhi pola pikir anak",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Keduanya sama-sama menganut paham behaviorisme murni berbasis stimulus-respons tanpa proses mental",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Piaget menekankan perkembangan biologis-tahapan mendahului belajar melalui eksplorasi individu, sedangkan Vygotsky menekankan interaksi sosial",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Piaget (konstruktivisme kognitif) menekankan kematangan tahap perkembangan & eksplorasi individu; Vygotsky (konstruktivisme sosial) menekankan bahasa, budaya, dan interaksi dengan More Knowledgeable Other (MKO) dalam ZPD untuk menarik perkembangan maju.",
      "tip": "Piaget = perkembangan dulu (4 tahap) + eksplorasi individu; Vygotsky = interaksi sosial & bahasa (ZPD/MKO) menarik perkembangan."
    },
    {
      "code": "SKB26-GURU-036",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 13 - Profil Pelajar Pancasila / Dimensi Profil Lulusan",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Enam dimensi utama Profil Pelajar Pancasila yang menjadi rujukan penguatan karakter dalam kurikulum nasional Indonesia meliputi ...",
      "options": [
        {
          "id": "A",
          "text": "Beriman, bertakwa kepada Tuhan YME dan berakhlak mulia",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Mengingat, Memahami, Menerapkan, Menganalisis, Mengevaluasi, dan Mencipta",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Nasionalisme, Integritas, Bela Negara, Empat Konsensus, Bahasa Indonesia, dan Anti Radikalisme",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Berorientasi pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, dan Adaptif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pedagogik, Kepribadian, Sosial, Profesional, Manajerial, dan Sosiokultural",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Enam dimensi Profil Pelajar Pancasila: (1) Beriman, bertakwa & berakhlak mulia, (2) Berkebinekaan global, (3) Bergotong royong, (4) Mandiri, (5) Bernalar kritis, (6) Kreatif. (Catatan: BerAKHLAK adalah Core Values ASN; Pedagogik-Profesional adalah 4 kompetensi guru).",
      "tip": "Jangan tertukar: 6 Dimensi Profil Pelajar Pancasila vs 7 Core Values BerAKHLAK ASN vs 4 Kompetensi Guru."
    },
    {
      "code": "SKB26-GURU-037",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 13 - Delapan Dimensi Profil Lulusan dalam Pembelajaran Mendalam",
      "regulationRef": "KepmenPANRB No. 674/2026; Kebijakan Pembelajaran Mendalam Kemendikdasmen 2025/2026",
      "difficulty": "HOTS",
      "stem": "Dalam pengembangan kerangka Pembelajaran Mendalam (Deep Learning) Kemendikdasmen, dimensi profil lulusan mencakup delapan dimensi utuh yang meliputi keimanan dan ketakwaan, kewargaan, penalaran kritis, kreativitas, kolaborasi, kemandirian, komunikasi, serta ...",
      "options": [
        {
          "id": "A",
          "text": "Kepatuhan komersial",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kesehatan (jasmani dan mental)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Keseragaman minat karier",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Persaingan individual mutlak",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kecepatan menghafal teks",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Delapan Dimensi Profil Lulusan pada kerangka Pembelajaran Mendalam Kemendikdasmen adalah: (1) Keimanan & ketakwaan, (2) Kewargaan, (3) Penalaran kritis, (4) Kreativitas, (5) Kolaborasi, (6) Kemandirian, (7) Kesehatan, dan (8) Komunikasi.",
      "tip": "Hafal 8 Dimensi Profil Lulusan Deep Learning Kemendikdasmen (tambahan eksplisit: Kesehatan & Komunikasi)."
    },
    {
      "code": "SKB26-GURU-038",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 15 - Learning Objective: Unsur Format ABCD (Mager)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Perhatikan rumusan tujuan pembelajaran berikut: 'Melalui pengamatan preparat di mikroskop (1), peserta didik kelas VIII (2) mampu mengidentifikasi struktur sel tumbuhan dan sel hewan (3) dengan ketepatan minimal 4 dari 5 bagian utama (4).' Berdasarkan format perumusan tujuan belajar ABCD, bagian (1), (2), (3), dan (4) secara berturut-turut menunjukkan unsur ...",
      "options": [
        {
          "id": "A",
          "text": "Behavior (B), Condition (C), Audience (A), dan Degree (D)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Degree (D), Audience (A), Condition (C), dan Behavior (B)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Condition (C), Audience (A), Behavior (B), dan Degree (D)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Condition (C), Behavior (B), Audience (A), dan Degree (D)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Audience (A), Behavior (B), Condition (C), dan Degree (D)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Format ABCD: Audience (subjek belajar: peserta didik kelas VIII), Behavior (kata kerja terukur + materi: mampu mengidentifikasi...), Condition (situasi/alat: melalui pengamatan mikroskop), Degree (standar ketepatan: minimal 4 dari 5 bagian).",
      "tip": "Cek posisi tiap unsur ABCD — urutannya dalam kalimat bisa bervariasi (C-A-B-D), kenali fungsinya!"
    },
    {
      "code": "SKB26-GURU-039",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 15 - Learning Objective: Kata Kerja Operasional Terukur",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Mengapa kata kerja 'mengetahui' dan 'memahami' sebaiknya dihindari sebagai satu-satunya kata kerja utama dalam indikator pencapaian tujuan pembelajaran yang akan diukur?",
      "options": [
        {
          "id": "A",
          "text": "Karena kedua kata tersebut tidak terdapat di dalam Kamus Besar Bahasa Indonesia",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Karena kedua kata tersebut hanya berlaku untuk jenjang pendidikan tinggi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Karena melanggar aturan penulisan kalimat efektif EYD Edisi V",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Karena bersifat internal/abstrak dan tidak dapat diamati maupun diukur secara langsung",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Karena selalu merujuk pada ranah keterampilan psikomotorik tingkat tinggi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tujuan pembelajaran yang terukur (measurable) membutuhkan kata kerja operasional (KKO) yang perilaku hasilnya dapat diamati dan diverifikasi melalui asesmen.",
      "tip": "Hindari KKO kabur ('mengetahui', 'mengerti'); gunakan KKO teramati ('membandingkan', 'menganalisis', 'merancang')."
    },
    {
      "code": "SKB26-GURU-040",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 16 - IEP (Individualized Education Program): Komponen Esensial",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024; PP No. 13/2020",
      "difficulty": "HOTS",
      "stem": "Komponen wajib yang harus termuat dalam dokumen Program Pembelajaran Individual (PPI / IEP) bagi peserta didik berkebutuhan khusus adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Hanya salinan rapor semester lalu disertai tanda tangan ketua kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Perjanjian pemindahan siswa ke sekolah luar biasa tanpa persetujuan orang tua",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Ringkasan silabus umum nasional tanpa penyesuaian target maupun metode sesuai prosedur yang berlaku",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Daftar seluruh kekurangan fisik anak untuk dipublikasikan di papan pengumuman sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Profil tingkat kemampuan saat ini, tujuan jangka panjang dan pendek yang terukur",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "PPI/IEP yang sah memuat profil capaian awal (Present Level of Academic Achievement and Functional Performance), tujuan terukur, modifikasi/akomodasi layanan, pelaksana, dan mekanisme evaluasi berkala.",
      "tip": "Komponen inti PPI/IEP: Profil awal -> Tujuan terukur -> Layanan/akomodasi -> Pelaksanaan & Evaluasi berkala."
    },
    {
      "code": "SKB26-GURU-041",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 16 - Differentiated Learning (Carol Ann Tomlinson): 4 Elemen Diferensiasi",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut Carol Ann Tomlinson, empat elemen pembelajaran yang dapat didiferensiasi oleh guru berdasarkan kesiapan belajar (readiness), minat (interest), dan profil belajar murid adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Konten, proses, produk, dan lingkungan belajar",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Hafalan, dikte, penyalinan, dan ulangan seragam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hukuman, hadiah uang, peringkat kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Kurikulum nasional, ijazah kelulusan, jam masuk sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Gaji guru, jumlah ruang kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tomlinson merumuskan 4 dimensi diferensiasi: Konten (apa yang dipelajari/sumber akses), Proses (cara memaknai/scaffolding), Produk (wujud demonstrasi pemahaman), dan Lingkungan Belajar (iklim fisik & sosial-emosional).",
      "tip": "4 Elemen Diferensiasi Tomlinson: Konten, Proses, Produk, dan Lingkungan Belajar."
    },
    {
      "code": "SKB26-GURU-042",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 16 - Differentiated Learning: 3 Dasar Pemetaan Murid",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Ketika guru menyediakan tiga tingkat teks bacaan (teks bergambar sederhana, teks standar, dan teks analisis mendalam) mengenai topik yang sama berdasarkan hasil asesmen diagnostik awal, dasar pemetaan diferensiasi yang digunakan guru adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Jenis kelamin peserta didik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kesiapan belajar (readiness)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Status ekonomi keluarga",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Minat belajar (interest)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Urutan abjad nama siswa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tiga basis pemetaan diferensiasi: (1) Readiness/kesiapan belajar (tingkat penguasaan saat ini -> scaffolding berjenjang), (2) Interest/minat (topik/pilihan menarik), dan (3) Learning profile (preferensi modalitas/budaya/lingkungan kerja).",
      "tip": "Teks/tugas berjenjang berbasis asesmen awal = Readiness (kesiapan belajar)."
    },
    {
      "code": "SKB26-GURU-043",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 24 - Desain Pembelajaran: Model ADDIE",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam desain instruksional sistematis, akronim model ADDIE yang menjadi kerangka klasik perancangan pembelajaran merupakan singkatan berurutan dari ...",
      "options": [
        {
          "id": "A",
          "text": "Adaptation, Differentiation, Documentation, Inclusion, Enrichment",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Attention, Direction, Delivery, Interaction, Examination",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Analysis, Design, Development, Implementation, Evaluation",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Assessment, Discussion, Demonstration, Integration, Execution",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Application, Discovery, Deduction, Induction, Exploration",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Lima fase ADDIE: Analysis (analisis kebutuhan/murid), Design (perancangan tujuan/asesmen/strategi), Development (pengembangan bahan & media), Implementation (pelaksanaan di kelas), dan Evaluation (evaluasi formatif & sumatif).",
      "tip": "ADDIE = Analysis -> Design -> Development -> Implementation -> Evaluation."
    },
    {
      "code": "SKB26-GURU-044",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 24 - Desain Pembelajaran: Kerangka TPACK (Mishra & Koehler)",
      "regulationRef": "KepmenPANRB No. 674/2026; Pengumuman Kemendikdasmen 26289/2026",
      "difficulty": "HOTS",
      "stem": "Dalam kerangka TPACK (Technological Pedagogical Content Knowledge) oleh Mishra dan Koehler, kemampuan guru merancang pembelajaran berbasis teknologi yang paling optimal tercapai ketika terjadi irisan harmonis antara tiga domain pengetahuan inti, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Social Media Knowledge, Gaming Knowledge, dan Coding Knowledge",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Theory Knowledge, Memorization Knowledge, dan Testing Knowledge",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hardware Repair, Network Installation, dan Graphic Design",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Content Knowledge, Pedagogical Knowledge, dan Technological Knowledge",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Administrative Knowledge, Financial Knowledge, dan Hardware Knowledge",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "TPACK mensinergikan penguasaan konten (CK), strategi pedagogi (PK), dan teknologi (TK) secara kontekstual—sangat relevan karena penguasaan pembelajaran berbasis teknologi juga diujikan khusus di CPNS Guru Kemendikdasmen 2026/2027.",
      "tip": "TPACK = CK (Konten) + PK (Pedagogi) + TK (Teknologi) saling terintegrasi."
    },
    {
      "code": "SKB26-GURU-045",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 24 - Desain Pembelajaran: Model SAMR Integrasi Teknologi",
      "regulationRef": "KepmenPANRB No. 674/2026; Pengumuman Kemendikdasmen 26289/2026",
      "difficulty": "HOTS",
      "stem": "Menurut model SAMR (Puentedura) untuk mengevaluasi tingkat integrasi teknologi pembelajaran, tingkatan tertinggi ketika teknologi memungkinkan penciptaan tugas belajar baru yang sebelumnya mustahil dilakukan tanpa teknologi (misalnya kolaborasi riset data real-time lintas negara dan simulasi interaktif 3D) disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Digitization (Digitalisasi dasar)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Modification (Modifikasi)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Augmentation (Augmentasi)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Substitution (Substitusi)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Redefinition (Redefinisi)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Empat tingkat SAMR dari rendah ke tinggi: (1) Substitution (pengganti langsung tanpa perubahan fungsi, misal PDF ganti kertas), (2) Augmentation (ada perbaikan fungsional), (3) Modification (redesain tugas signifikan), (4) Redefinition (tugas baru yang mustahil tanpa teknologi).",
      "tip": "SAMR: S (Substitusi) -> A (Augmentasi) -> M (Modifikasi) -> R (Redefinisi = tertinggi)."
    },
    {
      "code": "SKB26-GURU-046",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 24 - Desain Pembelajaran: Sintaks Problem-Based Learning (PBL)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Urutan 5 sintaks utama model Problem-Based Learning (PBL) menurut Arends yang tepat diterapkan dalam satu rangkaian pembelajaran adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Orientasi masalah -> Organisasi belajar -> Penyelidikan -> Sajian karya -> Evaluasi sesuai prosedur yang berlaku",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Menjelaskan rumus lengkap -> Memberi contoh soal -> Latihan mandiri -> Ulangan harian -> Pemberian nilai",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Ceramah materi -> Menghafal istilah -> Kuis cepat -> Penutupan -> Pemberian PR",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Menentukan pertanyaan mendasar -> Menyusun jadwal -> Membuat produk fisik -> Pameran -> Tes tertulis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Orientasi masalah -> Langsung presentasi karya -> Membimbing penyelidikan -> Mengorganisasi belajar -> Evaluasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Lima fase baku PBL (Arends): (1) Orientasi masalah, (2) Organisasi belajar, (3) Penyelidikan terbimbing, (4) Pengembangan & penyajian karya/solusi, (5) Analisis & evaluasi proses pemecahan masalah.",
      "tip": "Hafal 5 sintaks PBL (Arends) dan bedakan dari 6 sintaks PjBL (pertanyaan mendasar -> desain proyek -> jadwal -> monitor -> uji hasil -> evaluasi pengalaman)."
    },
    {
      "code": "SKB26-GURU-047",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 24 - Desain Pembelajaran: Sintaks Discovery Learning",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam model Discovery Learning (Syah / Bruner), urutan enam tahap pembelajaran yang baku adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Ceramah -> Tanya jawab -> Pengumpulan data -> Latihan rutin -> Tes akhir -> Remedial",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Stimulation -> Problem statement -> Data collection -> Data processing -> Verification -> Generalization",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Problem statement -> Verification -> Stimulation -> Generalization -> Data collection -> Data processing",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Generalization -> Stimulation -> Data processing -> Verification -> Problem statement -> Data collection",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Stimulation -> Data collection -> Generalization -> Problem statement -> Verification -> Data processing",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Enam sintaks Discovery Learning: (1) Stimulation, (2) Problem statement, (3) Data collection, (4) Data processing, (5) Verification, (6) Generalization.",
      "tip": "Discovery Learning = Stimulasi -> Identifikasi Masalah -> Kumpul Data -> Olah Data -> Verifikasi -> Generalisasi."
    },
    {
      "code": "SKB26-GURU-048",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 25 - Facilitating Learning: Prinsip Student-Centered Learning",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Peran utama guru sebagai fasilitator belajar (facilitating learning) dalam paradigma pembelajaran berpusat pada peserta didik adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengerjakan bagian sulit dari tugas siswa agar seluruh kelompok cepat selesai tepat waktu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Hanya duduk mengawasi ketenangan kelas sementara siswa menyalin buku paket",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Merancang lingkungan belajar kaya tantangan, menyediakan scaffolding sesuai kebutuhan, mengajukan pertanyaan pemantik",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Melepas siswa belajar sendiri tanpa arahan tujuan, sumber rujukan, maupun umpan balik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menjadi satu-satunya sumber kebenaran informasi yang berbicara penuh selama seluruh jam pelajaran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Facilitating learning menempatkan guru sebagai arsitek pengalaman belajar dan pemberi scaffolding aktif—bukan diktator informasi maupun pengamat pasif.",
      "tip": "Fasilitator = rancang pengalaman + scaffolding + pertanyaan pemantik + refleksi (bukan melepas tanpa arah!)."
    },
    {
      "code": "SKB26-GURU-049",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 25 - Facilitating Learning: Fungsi Wait Time (Mary Budd Rowe)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Berdasarkan penelitian Mary Budd Rowe tentang interaksi kelas, memberikan jeda waktu tunggu (wait time) sekitar 3–5 detik setelah guru mengajukan pertanyaan terbuka sebelum menunjuk siswa terbukti menghasilkan dampak utama berupa ...",
      "options": [
        {
          "id": "A",
          "text": "Meningkatnya rasa takut siswa untuk menjawab pertanyaan guru",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menurunnya jumlah materi yang dipahami siswa karena waktu terbuang sia-sia",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Membuat hanya siswa barisan terdepan yang berani mengangkat tangan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Meningkatnya kedalaman jawaban siswa dan berkurangnya jawaban ragu",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Menurunnya disiplin kelas dan meningkatnya kebisingan yang tak terkendali",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Riset Rowe membuktikan wait time 3–5 detik (baik setelah bertanya maupun setelah siswa selesai menjawab) secara drastis meningkatkan kualitas penalaran tingkat tinggi dan partisipasi inklusif.",
      "tip": "Wait time 3–5 detik = kedalaman argumen naik + partisipasi siswa pasif meningkat."
    },
    {
      "code": "SKB26-GURU-050",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 26 - Berpikir Kritis: Karakteristik Pemikir Kritis (Facione / Ennis)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Komponen inti keterampilan berpikir kritis (critical thinking) menurut Peter Facione mencakup enam kecakapan utama, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Berdebat emosional, mencari kesalahan pribadi lawan bicara",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menghafal cepat, menyalin rapi, patuh tanpa tanya, menebak acak",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menyetujui pendapat mayoritas, menghindari pertanyaan sulit, dan mengikuti kebiasaan lama",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Membaca nyaring, menulis indah, berhitung mekanis, dan menggambar bebas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Interpretasi, analisis, evaluasi, inferensi, eksplanasi, dan regulasi diri (self-regulation)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Laporan Delphi (Facione) merumuskan 6 kecakapan inti berpikir kritis: Interpretation, Analysis, Evaluation, Inference, Explanation, dan Self-Regulation.",
      "tip": "6 Inti Berpikir Kritis (Facione): Interpretasi, Analisis, Evaluasi, Inferensi, Eksplanasi, Regulasi Diri."
    },
    {
      "code": "SKB26-GURU-051",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 26 - Berpikir Kritis: Mengenali Kesesatan Berpikir (Ad Hominem)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam diskusi kelas mengenai kebijakan energi ramah lingkungan, seorang siswa menolak argumen temannya bukan dengan membantah data yang disajikan, melainkan dengan berkata 'Pendapatmu tidak sah karena kamu sendiri jarang ikut kerja bakti!' Kesesatan logika (logical fallacy) yang perlu diluruskan guru tersebut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Ad hominem (menyerang pribadi pengujar)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Generalisasi induktif yang sah berbasis sampel representatif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Deduksi silogisme yang valid secara formal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Analogi struktural yang tepat sasaran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pembuktian empiris melalui eksperimen terkontrol",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Argumentum ad hominem adalah kesesatan logika yang menyerang karakter/pribadi lawan bicara untuk menjatuhkan argumennya alih-alih menguji bukti dan penalaran substansinya.",
      "tip": "Menyerang pribadi lawan bicara alih-alih argumen/datanya = kesesatan logika Ad Hominem."
    },
    {
      "code": "SKB26-GURU-052",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 26 - Berpikir Kritis: Pertanyaan Sokratik (Socratic Questioning)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Manakah kelompok pertanyaan guru yang paling tepat mencerminkan teknik Pertanyaan Sokratik untuk menguji asumsi dan bukti siswa secara kritis?",
      "options": [
        {
          "id": "A",
          "text": "'Kenapa kamu salah terus?', 'Apakah kamu tidak belajar semalam?', dan 'Siapa yang mau menggantikannya?'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "'Asumsi apa dasarnya?', 'Bukti apa yang menguatkan?', 'Bagaimana sudut pandang pihak lain?'",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "'Berapa warna pada gambar ini?', 'Ada berapa paragraf?', dan 'Kapan bel pulang berbunyi?'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "'Apakah kalian setuju dengan jawaban Ibu?', 'Mudah bukan?', dan 'Boleh kita lanjut?'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "'Halaman berapa jawaban itu tertulis?', 'Siapa nama pengarang bukunya?', dan 'Sudah hafal belum?'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pertanyaan Sokratik membedah kejelasan konsep, menguji asumsi tersembunyi, menuntut bukti/alasan, menimbang sudut pandang alternatif, serta menganalisis implikasi logis.",
      "tip": "Socratic Questioning = uji asumsi + tuntut bukti + tinjau perspektif alternatif + cek implikasi."
    },
    {
      "code": "SKB26-GURU-053",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 24-26 - Prinsip Universal Design for Learning (UDL)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam merancang pembelajaran inklusif sejak awal untuk seluruh keragaman murid, kerangka Universal Design for Learning (UDL) bertumpu pada tiga prinsip utama, yaitu menyediakan beragam cara ...",
      "options": [
        {
          "id": "A",
          "text": "Hukuman disiplin, ujian tertulis seragam, dan pemisahan ruang kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Ceramah satu arah, buku teks tunggal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Keterlibatan, representasi materi (representation), dan aksi/ekspresi unjuk pemahaman",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Pengelompokan berdasarkan peringkat nilai, remedial seragam, dan tugas menyalin",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pembelian gawai seragam, koneksi internet wajib, dan jam tambahan wajib",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tiga pilar UDL (CAST): (1) Multiple Means of Engagement ('mengapa' belajar), (2) Multiple Means of Representation ('apa' yang dipelajari), dan (3) Multiple Means of Action & Expression ('bagaimana' menunjukkan pemahaman).",
      "tip": "3 Pilar UDL: Engagement (Keterlibatan) + Representation (Penyajian) + Action & Expression (Ekspresi)."
    },
    {
      "code": "SKB26-GURU-054",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 17 - Teori Dasar Komunikasi: Unsur Model Shannon-Weaver / Berlo",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam model komunikasi pembelajaran (SMCR / Shannon–Weaver), hambatan yang berupa perbedaan tafsir istilah akademik antara guru dan siswa (misalnya guru memakai istilah terlalu teknis yang belum dipahami anak) termasuk jenis gangguan komunikasi ...",
      "options": [
        {
          "id": "A",
          "text": "Hambatan geografis jarak ruangan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Hambatan mekanis/teknis perangkat keras",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hambatan fisiologis pendengaran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Hambatan semantik (semantic noise)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Umpan balik positif (positive feedback)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Gangguan semantik (semantic noise) terjadi akibat ketidaksamaan makna kata, jargon, atau bahasa antara komunikator (guru) dan komunikan (siswa).",
      "tip": "Beda tafsir kata/jargon = hambatan semantik; suara bising = hambatan fisik; kantuk/sakit = hambatan fisiologis."
    },
    {
      "code": "SKB26-GURU-055",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 17 - Teori Dasar Komunikasi: I-Message (Thomas Gordon)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut pendekatan Teacher Effectiveness Training (Thomas Gordon), ciri utama pesan asertif 'Pesan-Saya' (I-Message) yang konstruktif saat mengoreksi perilaku mengganggu siswa dibandingkan 'Pesan-Kamu' (You-Message) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengancam memberikan nilai nol apabila siswa berbicara lagi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menyerang karakter siswa secara langsung dengan kata 'kamu selalu malas dan tidak sopan'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Diam seribu bahasa dan berharap siswa menebak sendiri kesalahannya",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Menggunakan sindiran halus agar teman-teman sekelas menertawakan pelaku",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menggambarkan perilaku spesifik objektif, dampaknya bagi pembelajaran, dan perasaan guru",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "I-Message (Gordon) memiliki 3 unsur: (1) deskripsi perilaku objektif tanpa melabeli, (2) dampak konkret perilaku tersebut, dan (3) perasaan/kebutuhan guru; hal ini mencegah sikap defensif siswa.",
      "tip": "I-Message (Gordon) = deskripsi perilaku konkret + dampak nyata + perasaan guru (tanpa label pribadi)."
    },
    {
      "code": "SKB26-GURU-056",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 18 - Active Listening: Teknik Parafrase & Refleksi Perasaan",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang siswa berkata dengan nada kecewa, 'Saya sudah belajar semalaman, tapi tetap saja nilai tugas saya jelek, percuma!' Contoh respons guru yang paling tepat menerapkan teknik Active Listening (refleksi perasaan dan isi) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "'Kamu merasa kecewa karena sudah berusaha keras namun hasilnya belum sesuai?'",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "'Kenapa kamu tidak bertanya sejak kemarin sebelum tugasnya dikumpulkan?'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "'Ah, itu karena kamu belajarnya tidak benar dan terlalu banyak main ponsel.'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "'Lain kali jangan belajar semalaman, langsung tidur saja supaya tidak kecewa.'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "'Sudah tidak usah sedih, masih banyak anak lain yang nilainya jauh lebih rendah dari kamu.'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Active listening memantulkan emosi dan inti pesan pembicara secara empatik dan non-menghakimi ('Kamu merasa kecewa karena...') sebelum masuk ke tahap pemecahan masalah.",
      "tip": "Active listening = pantulkan emosi & makna tanpa menghakimi/menasihati buru-buru -> lalu cari solusi bersama."
    },
    {
      "code": "SKB26-GURU-057",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 18 - Active Listening: Hambatan Mendengarkan (Roadblocks Komunikasi)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Ketika murid sedang mencurahkan kecemasannya menghadapi presentasi, tindakan guru seperti langsung menginterupsi, meremehkan ('begitu saja takut'), atau langsung memberi perintah ('pokoknya maju saja!') dalam teori komunikasi konseling dikenal sebagai ...",
      "options": [
        {
          "id": "A",
          "text": "Teknik probing yang memperdalam refleksi emosional murid",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Penghambat komunikasi yang menutup keterbukaan murid",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Penguatan positif berbasis perilaku",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Bentuk dukungan empati tingkat tinggi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Strategi metakognisi efektif di kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Thomas Gordon mengidentifikasi 12 roadblocks to communication (memerintah, mengancam, menceramahi, menyalahkan, meremehkan, menyindir, dsb.) yang memutus komunikasi terbuka antara guru dan murid.",
      "tip": "Hindari roadblocks: memerintah, meremehkan, menghakimi, atau menyela saat murid curhat."
    },
    {
      "code": "SKB26-GURU-058",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 19 - Kesepakatan dan Kebiasaan Positif: Teori Kontrol William Glasser",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam penerapan disiplin positif di sekolah berbasis Teori Kontrol (Choice Theory) William Glasser, lima posisi kontrol guru terdiri atas Penghukum, Pembuat Rasa Bersalah, Teman, Pemantau, dan Manajer. Posisi kontrol yang paling ideal membangun kemandirian serta tanggung jawab intrinsik murid adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Posisi Pembuat Rasa Bersalah (membuat murid merasa mengecewakan guru dan orang tua)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Posisi Penghukum (menggunakan ancaman dan sanksi fisik/verbal keras agar patuh seketika)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Posisi Manajer yang mengajak murid menemukan solusi tanggung jawab sesuai prosedur yang berlaku",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Posisi Pengawas Pasif (membiarkan pelanggaran tanpa dialog nilai) secara terukur dan akuntabel",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Posisi Teman (mengandalkan kedekatan pribadi sehingga murid patuh hanya kepada guru tertentu)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Posisi kontrol Manajer (Glasser / Diane Gossen) berkolaborasi dengan murid melalui segitiga restitusi untuk menguatkan identitas positif dan disiplin intrinsik jangka panjang.",
      "tip": "5 Posisi Kontrol: Penghukum, Pembuat Rasa Bersalah, Teman, Pemantau, MANAJER (tertinggi!)."
    },
    {
      "code": "SKB26-GURU-059",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 19 - Kesepakatan Kelas: Perbedaan Aturan vs Keyakinan Kelas",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Mengapa dalam budaya positif sekolah, 'Keyakinan Kelas' (misalnya 'Kami saling menghormati dan menjaga keamanan bersama') dinilai lebih kuat menumbuhkan disiplin internal dibanding daftar larangan kaku ('Dilarang ribut, dilarang berlari')?",
      "options": [
        {
          "id": "A",
          "text": "Karena keyakinan kelas ditetapkan sepihak oleh kepala sekolah tanpa masukan siswa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Karena keyakinan kelas melarang guru mengingatkan siswa saat terjadi pelanggaran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Karena keyakinan kelas tidak memiliki konsekuensi apa pun apabila dilanggar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Berakar pada nilai kebajikan universal yang disepakati dalam kalimat positif",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Karena keyakinan kelas hanya terdiri dari satu kata tanpa perlu dibahas bersama siswa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Keyakinan kelas merujuk pada nilai kebajikan universal (universal virtues) yang dirumuskan positif dan partisipatif sehingga menggerakkan kesadaran dari dalam diri murid.",
      "tip": "Keyakinan Kelas = nilai kebajikan universal + kalimat positif + disepakati bersama -> motivasi intrinsik."
    },
    {
      "code": "SKB26-GURU-060",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 20 - Konsep Motivasi Pendidikan: Teori Determinasi Diri (Deci & Ryan)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut Self-Determination Theory (SDT) oleh Edward Deci dan Richard Ryan, tiga kebutuhan psikologis dasar yang apabila dipenuhi di kelas akan menumbuhkan motivasi belajar intrinsik peserta didik adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Kecepatan hafalan, ketakutan gagal, dan kontrol eksternal penuh",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kepatuhan mutlak, keseragaman tugas, dan pengawasan ketat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hadiah uang, ancaman hukuman, dan peringkat publik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Persaingan ekstrem, nilai angka tunggal, dan jam belajar panjang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Otonomi (autonomy), kompetensi (competence), dan keterhubungan sosial (relatedness)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Self-Determination Theory (Deci & Ryan) mengidentifikasi 3 kebutuhan psikologis dasar penumbuh motivasi intrinsik: Autonomy (pilihan/suara), Competence (rasa mampu/tantangan pas), dan Relatedness (rasa diterima/terhubung).",
      "tip": "3 Pilar SDT (Deci & Ryan): Autonomy + Competence + Relatedness."
    },
    {
      "code": "SKB26-GURU-061",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 20 - Teori Hierarki Kebutuhan Maslow dalam Pendidikan",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Berdasarkan Hierarki Kebutuhan Abraham Maslow, apabila seorang siswa datang ke sekolah dalam keadaan lapar kronis atau merasa takut karena mengalami perundungan di kelas, maka kebutuhan belajar kognitif tingkat tingginya terhambat karena belum terpenuhinya ...",
      "options": [
        {
          "id": "A",
          "text": "Kebutuhan fisiologis dan aman",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Kebutuhan estetika seni tingkat tinggi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kebutuhan prestise sosial kompetisi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Kebutuhan transendensi akademik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kebutuhan aktualisasi diri (self-actualization)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Menurut Maslow, deficiency needs (fisiologis, rasa aman, cinta/kepemilikan, harga diri) harus terpenuhi secara memadai terlebih dahulu agar siswa dapat berkembang optimal menuju growth needs (aktualisasi diri/belajar optimal).",
      "tip": "Maslow: Fisiologis -> Rasa Aman -> Kasih Sayang/Kepemilikan -> Harga Diri -> Aktualisasi Diri."
    },
    {
      "code": "SKB26-GURU-062",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 21 - Mengembangkan Motivasi Siswa: Model ARCS (John Keller)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "John Keller merumuskan model desain motivasi pembelajaran ARCS yang banyak dipakai guru untuk menjaga antusiasme belajar siswa. Keempat komponen ARCS secara berurutan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Autonomy, Reward, Control, dan Sanction",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Attention, Relevance, Confidence, dan Satisfaction",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Assessment, Remedial, Coaching, dan Supervision",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Active, Rapid, Competitive, dan Strict",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Analysis, Reflection, Creativity, dan Standardization",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Model motivasi ARCS Keller: (1) Attention (tarik rasa ingin tahu), (2) Relevance (kaitkan dengan tujuan/kehidupan siswa), (3) Confidence (bangun keyakinan mampu lewat tantangan bertahap), (4) Satisfaction (rasa puas/umpan balik bermakna).",
      "tip": "Model Motivasi Keller = ARCS (Attention, Relevance, Confidence, Satisfaction)."
    },
    {
      "code": "SKB26-GURU-063",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 21 - Teori Atribusi Weiner (Attribution Theory)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut teori atribusi Bernard Weiner, siswa yang mengaitkan kegagalannya pada 'strategi belajar dan kurangnya latihan' (internal, tidak stabil, dan dapat dikendalikan) dibandingkan 'saya memang bodoh sejak lahir' (internal, stabil, tak terkendali) akan cenderung ...",
      "options": [
        {
          "id": "A",
          "text": "Langsung mengalami ketidakberdayaan yang dipelajari (learned helplessness) dan berhenti berusaha",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menyalahkan keberuntungan dan menolak mengikuti kegiatan remedial di lingkungan kerja tersebut",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Lebih tangguh memperbaiki strategi serta usaha berikutnya di lingkungan kerja",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Kehilangan kepercayaan diri secara permanen sepanjang masa sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menghindari seluruh tugas menantang agar tidak terlihat gagal lagi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Dalam teori atribusi Weiner, mengatribusikan kegagalan pada faktor yang dapat dikendalikan (controllable & unstable seperti strategi/usaha) memicu harapan perbaikan, sedangkan atribusi stabil-tak-terkendali ('bodoh bawaan') memicu learned helplessness.",
      "tip": "Atribusi sehat (Weiner) = arahkan siswa menilai keberhasilan/kegagalan pada USAHA & STRATEGI (dapat dikendalikan)."
    },
    {
      "code": "SKB26-GURU-064",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 22 - Behavior Modification: Shaping (Pembentukan Perilaku Bertahap)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam teknik modifikasi perilaku (behavior modification) B.F. Skinner, strategi menguatkan setiap langkah kecil yang makin mendekati perilaku target akhir (successive approximations)—misalnya mengapresiasi siswa pemalu dari berani menjawab di pasangan, lalu kelompok kecil, hingga akhirnya presentasi di depan kelas—disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Extinction (pemadaman)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Flooding (pemaparan paksa ekstrem)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Classical conditioning (pengkondisian klasik)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Shaping (pembentukan bertahap)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Positive punishment (hukuman positif)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Shaping (Skinner) membentuk perilaku kompleks baru dengan memberikan penguatan positif pada tiap pencapaian bertahap yang mendekati perilaku target akhir.",
      "tip": "Menguatkan langkah-langkah kecil menuju target perilaku akhir = Shaping."
    },
    {
      "code": "SKB26-GURU-065",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 22 - Habit Formation: Siklus Pembentukan Kebiasaan Positif",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam psikologi pembentukan kebiasaan (habit formation), agar kebiasaan positif di kelas (seperti membaca 10 menit atau merapikan alat praktik) mengakar otomatis, komponen siklus kebiasaan yang harus dirancang konsisten adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengubah jadwal dan aturan rutinitas secara acak setiap hari",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Memberikan tugas yang sangat rumit di hari pertama tanpa bimbingan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Ancaman denda mendadak tanpa rutinitas maupun jadwal jelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Ceramah satu kali di awal tahun ajaran tanpa pernah dipraktikkan lagi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Isyarat secara jelas, rutinitas konsisten, serta rasa puas bermakna",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Habit loop (Cue -> Routine -> Reward) yang dipraktikkan konsisten dalam lingkungan mendukung membentuk kebiasaan positif berkelanjutan.",
      "tip": "Habit formation = Cue (pemicu jelas) -> Routine (pengulangan konsisten) -> Reward (kepuasan/apresiasi)."
    },
    {
      "code": "SKB26-GURU-066",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 23 - Operant Conditioning Skinner: Negative Reinforcement vs Punishment!",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang guru membebaskan siswa dari tugas latihan tambahan akhir pekan (menghilangkan stimulus yang kurang disukai) karena siswa telah berhasil menuntaskan seluruh proyek kelas secara rapi dan tepat waktu, sehingga kebiasaan tepat waktu siswa makin meningkat. Dalam teori Operant Conditioning B.F. Skinner, tindakan guru tersebut termasuk ...",
      "options": [
        {
          "id": "A",
          "text": "Penguatan negatif (negative reinforcement)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Hukuman positif (positive punishment)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Pemadaman perilaku (extinction)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Hukuman negatif (negative punishment)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Penguatan positif (positive reinforcement)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Jebakan paling populer di SKB Guru! Reinforcement (Penguatan) SELALU bertujuan MENINGKATKAN perilaku; 'Negatif' berarti MENGHILANGKAN stimulus tak menyenangkan (bebas tugas tambahan). Hukuman (Punishment) bertujuan MENURUNKAN perilaku.",
      "tip": "MATRIKS WAJIB SKINNER: Penguatan = naikkan perilaku (Positif=tambah enak; Negatif=hapus beban). Hukuman = turunkan perilaku (Positif=tambah beban; Negatif=cabut hak enak)."
    },
    {
      "code": "SKB26-GURU-067",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 23 - Operant Conditioning Skinner: Positive vs Negative Punishment",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Apabila seorang siswa mencabut sementara hak waktu bermain gim edukasinya (mengurangi stimulus yang disenangi) karena melanggar kesepakatan merusak alat kelas dengan tujuan agar perilaku merusak tidak terulang lagi, dalam kerangka B.F. Skinner hal tersebut disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Penguatan negatif (negative reinforcement)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Hukuman negatif response cost",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Penguatan positif (positive reinforcement)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Pembentukan bertahap (shaping)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Hukuman positif (positive punishment)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Mencabut hak/stimulus menyenangkan untuk menurunkan perilaku tak diinginkan adalah Hukuman Negatif (Negative Punishment / Response Cost).",
      "tip": "Cabut hak menyenangkan agar pelanggaran berhenti = Negative Punishment (Response Cost)."
    },
    {
      "code": "SKB26-GURU-068",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 27 - Kualitas Instrumen Asesmen: Validitas vs Reliabilitas",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Sebuah tes menghasilkan skor yang sangat konsisten dan stabil ketika diujikan berulang kali, tetapi butir soalnya ternyata hanya mengukur kemampuan hafalan padahal tujuan yang ingin diukur adalah keterampilan analisis data. Instrumen tes tersebut dapat disimpulkan memiliki ...",
      "options": [
        {
          "id": "A",
          "text": "Daya pembeda tinggi dan kepraktisan rendah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Validitas tinggi, tetapi reliabilitas rendah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Reliabilitas tinggi, tetapi validitas rendah",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Validitas tinggi sekaligus reliabilitas tinggi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Objektivitas rendah dan validitas isi sempurna",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Reliabilitas adalah keajegan/konsistensi hasil pengukuran; Validitas adalah ketepatan instrumen mengukur apa yang seharusnya diukur. Tes bisa konsisten (reliabel) namun salah sasaran (tidak valid).",
      "tip": "Konsisten = Reliabel; Tepat sasaran mengukur TP = Valid. Reliabel belum tentu valid!"
    },
    {
      "code": "SKB26-GURU-069",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 27 - Teknik Classroom-Based Assessment: Rubrik Analitik vs Holistik",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Keunggulan utama penggunaan rubrik analitik dibandingkan rubrik holistik ketika guru menilai karya esai atau proyek ilmiah peserta didik untuk keperluan umpan balik formatif adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memastikan seluruh siswa memperoleh skor akhir yang seragam tanpa perbedaan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Hanya menghasilkan satu angka skor tunggal keseluruhan secara sangat cepat tanpa rincian per aspek",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hanya dapat digunakan untuk soal pilihan ganda otomatis oleh komputer",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Memberi skor dan deskripsi terpisah pada tiap aspek kriteria penilaian",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Menghilangkan kebutuhan guru untuk membaca keseluruhan isi karya siswa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Rubrik analitik memisahkan penilaian per dimensi kriteria (kaya informasi diagnostik/feedback), sedangkan rubrik holistik menilai kesan menyeluruh dalam satu skor tunggal (lebih cepat untuk sumatif skala besar).",
      "tip": "Analitik = skor per kriteria (terbaik untuk umpan balik diagnostik); Holistik = 1 skor kesan menyeluruh."
    },
    {
      "code": "SKB26-GURU-070",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 27 - Penilaian Acuan Patokan (PAP) vs Penilaian Acuan Norma (PAN)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam Kurikulum Merdeka dan pembelajaran berbasis kompetensi, penentuan ketuntasan belajar siswa merujuk pada Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) yang telah ditetapkan sebelumnya, bukan dibandingkan dengan rata-rata nilai teman sekelasnya. Pendekatan penilaian tersebut menggunakan ...",
      "options": [
        {
          "id": "A",
          "text": "Penilaian Acuan Peringkat Persentil",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Penilaian Kurva Lonceng Wajib (Forced Bell Curve)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Penilaian Subjektif Bebas Kriteria",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Penilaian Acuan Norma",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Penilaian Acuan Patokan / Kriteria",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "PAP (Criterion-Referenced) mengukur capaian siswa terhadap standar kompetensi/kriteria (KKTP), sedangkan PAN (Norm-Referenced) membandingkan skor siswa terhadap performa kelompok (seperti seleksi peringkat CAT).",
      "tip": "Ketuntasan belajar kelas (KKTP) = PAP (Acuan Patokan); Seleksi peringkat/ranking = PAN (Acuan Norma)."
    },
    {
      "code": "SKB26-GURU-071",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 27 - Analisis Butir Soal: Tingkat Kesukaran & Daya Pembeda",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam analisis butir soal tes objektif, sebuah butir soal memiliki indeks daya pembeda (D) bernilai negatif (artinya kelompok siswa berkemampuan rendah lebih banyak menjawab benar daripada kelompok siswa berkemampuan tinggi). Keputusan paling tepat terhadap butir soal tersebut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Dibuang atau diperiksa ulang tuntas karena kemungkinan besar kunci jawaban salah",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Dipakai tanpa revisi karena indeks kesukarannya pasti sangat dengan baik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Dinaikkan bobot skornya menjadi dua kali lipat dari soal lain",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Langsung dijadikan soal wajib pada ujian nasional tahun berikutnya",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Dipertahankan sebagai soal unggulan karena sangat sulit dijawab siswa pintar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Daya pembeda (discrimination index) positif menunjukkan soal mampu membedakan siswa yang menguasai dan yang belum; nilai negatif menandakan cacat instrumen serius (salah kunci/ambigu) sehingga wajib ditolak/dibuang.",
      "tip": "Daya pembeda negatif = cacat serius (cek salah kunci/ambigu) -> wajib dibuang/revisi total."
    },
    {
      "code": "SKB26-GURU-072",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 28 - Perbedaan Assessment of, for, dan as Learning",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Perhatikan tiga praktik asesmen berikut: (1) Siswa menggunakan rubrik untuk menilai draf tulisannya sendiri lalu merevisinya; (2) Guru memberi kuis cepat di tengah unit untuk memperbaiki strategi ajar besok; (3) Guru mengadakan ujian akhir bab untuk pelaporan rapor. Secara berturut-turut, ketiganya mencerminkan ...",
      "options": [
        {
          "id": "A",
          "text": "Ketiganya merupakan Assessment of Learning semata sesuai prosedur yang berlaku",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "(1) Assessment as Learning, (2) Assessment for Learning, dan (3) Assessment of Learning",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "(1) Assessment for Learning, (2) Assessment of Learning, dan (3) Assessment as Learning",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "(1) Assessment of Learning, (2) Assessment as Learning, dan (3) Assessment for Learning",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "(1) Assessment as Learning, (2) Assessment of Learning, dan (3) Assessment for Learning",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Assessment as Learning (AaL) melibatkan siswa aktif menilai & meregulasi belajarnya sendiri (self/peer assessment); Assessment for Learning (AfL) digunakan guru memperbaiki pembelajaran berjalan; Assessment of Learning (AoL) menilai hasil akhir (sumatif/rapor).",
      "tip": "Hafal triad asesmen: AaL (murid nilai diri/sejawat), AfL (formatif perbaiki ajar), AoL (sumatif akhir/rapor)."
    },
    {
      "code": "SKB26-GURU-073",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 28 - Prinsip Assessment as Learning (AaL)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Fokus utama dari Assessment as Learning (asesmen sebagai pembelajaran) yang membedakannya dari asesmen sumatif konvensional adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menentukan ranking juara satu sampai tiga di papan pengumuman kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Membandingkan kualitas sekolah satu dengan sekolah lain secara nasional",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menumbuhkan kemampuan metakognisi dan kemandirian murid untuk memantau, mengevaluasi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Mengumpulkan sebanyak mungkin angka nilai harian untuk buku leger sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menghilangkan peran guru secara total dalam menyusun kriteria mutu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Assessment as Learning menempatkan asesmen sebagai bagian integral proses belajar itu sendiri yang melatih kesadaran metakognitif dan kemandirian regulasi diri siswa.",
      "tip": "Assessment as Learning = melatih metakognisi & regulasi belajar mandiri murid."
    },
    {
      "code": "SKB26-GURU-074",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 29 - Model Umpan Balik Efektif Hattie & Timperley",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut John Hattie dan Helen Timperley, umpan balik (feedback) yang paling kuat meningkatkan hasil belajar menjawab tiga pertanyaan kunci bagi siswa, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Apakah tulisan rapi, apakah kertas bersih, dan apakah tinta berwarna biru",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Siapa yang peringkat pertama, berapa rata-rata kelas, dan siapa yang paling rendah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kapan ujian dimulai, berapa jumlah soal, dan apa sanksi bila gagal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Ke mana tujuan belajarnya, bagaimana capaiannya kini, dan langkah konkret berikutnya",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Berapa lama waktu belajar di rumah, apa pekerjaan orang tua, dan berapa buku yang dibeli",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Kerangka Hattie & Timperley: Feed Up ('Where am I going?'), Feed Back ('How am I going?'), dan Feed Forward ('Where to next?'), dengan fokus pada tugas, proses, dan regulasi diri (bukan label pribadi 'kamu pintar/bodoh').",
      "tip": "Umpan balik Hattie = Feed Up (tujuan) + Feed Back (posisi saat ini) + Feed Forward (langkah perbaikan berikutnya)."
    },
    {
      "code": "SKB26-GURU-075",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 29 - Umpan Balik Tingkat Pribadi vs Tingkat Proses (Hattie)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Berdasarkan meta-analisis John Hattie mengenai efektivitas umpan balik, tingkat umpan balik yang paling RENDAH dampaknya terhadap peningkatan prestasi belajar karena tidak memberi informasi cara memperbaiki kinerja adalah umpan balik pada tingkat ...",
      "options": [
        {
          "id": "A",
          "text": "Tingkat regulasi diri / metakognisi (self-regulation level)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Tingkat koreksi spesifik pada produk tugas (task level)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Tingkat strategi perbaikan langkah berikutnya (feed-forward)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Tingkat proses pengerjaan tugas (process level)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Tingkat diri/pribadi (self-level, seperti sekadar 'Hebat!', 'Pintar!')",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Hattie membuktikan pujian kosong/label pada diri (self-level: 'Bagus sekali!') hampir tidak mengandung informasi instruksional untuk perbaikan belajar, jauh di bawah feedback tingkat proses dan regulasi diri.",
      "tip": "Self-level feedback ('Bagus!', 'Pintar!') dampaknya PALING RENDAH; pakai feedback tugas, proses, & regulasi diri."
    },
    {
      "code": "SKB26-GURU-076",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 30 - Prinsip Penyelenggaraan Program Remedial",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Prinsip penentuan bentuk perlakuan pembelajaran remedial yang paling tepat berdasarkan proporsi siswa yang belum mencapai KKTP dalam satu kelas adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Bimbingan individu/tutor sebaya jika proporsi kecil (<20%), bimbingan kelompok terfokus jika sedang",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Menyerahkan seluruh bentuk remedial kepada les privat berbayar di luar sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Selalu langsung memberikan tes ulang soal yang sama tanpa pembelajaran ulang berapapun jumlah siswa yang belum tuntas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Selalu mengulang pelajaran klasikal dari awal meski hanya satu siswa yang belum tuntas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Memberikan tugas menyalin bab buku teks seragam bagi seluruh kategori proporsi siswa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pedoman pembelajaran remedial klasik Kemendikbud/Kemendikdasmen membedakan intervensi sesuai cakupan kesulitan: <20% bimbingan perorangan/tutor sebaya, 20–50% bimbingan kelompok, >50% pembelajaran ulang klasikal dengan pendekatan berbeda.",
      "tip": "Aturan proporsi remedial: <20% perorangan, 20–50% kelompok, >50% ulang klasikal (metode berbeda)."
    },
    {
      "code": "SKB26-GURU-077",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 30 - Prinsip Penyelenggaraan Program Pengayaan (Enrichment)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Perbedaan hakiki antara pembelajaran remedial dan pembelajaran pengayaan (enrichment) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Remedial diberikan hanya di akhir tahun ajaran, sedangkan pengayaan hanya di awal minggu pertama",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Remedial ditujukan bagi siswa yang belum mencapai KKTP guna mengatasi kesulitan spesifik hingga tuntas",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Remedial bersifat sukarela tidak dinilai, sedangkan pengayaan wajib menaikkan kelas siswa secara akselerasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Keduanya memiliki materi dan tingkat kesulitan yang identik hanya dibedakan jam pelaksanaannya",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pengayaan dilakukan dengan menambah 50 soal rutin tingkat kesulitan sama, sedangkan remedial menghapus indikator sulit",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Remedial = pemulihan ketuntasan bagi yang belum capai KKTP; Pengayaan = pendalaman/perluasan tantangan bagi yang sudah melampaui KKTP.",
      "tip": "Remedial (belum capai KKTP -> bantu tuntas) vs Pengayaan (melampaui KKTP -> perluas & perdalam)."
    },
    {
      "code": "SKB26-GURU-078",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 31 - Refleksi Pembelajaran: Siklus Refleksi Gibbs / Schon",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Donald Schön membedakan dua jenis praktik reflektif profesional guru: reflection-in-action dan reflection-on-action. Contoh konkret dari reflection-in-action adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Guru mengarsipkan daftar hadir siswa ke dalam folder tahunan sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Di akhir semester, guru mengikuti lokakarya evaluasi kurikulum bersama pengawas sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Saat sedang mengajar, guru menangkap kebingungan mayoritas wajah siswa lalu seketika mengubah analogi penjelasan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Setelah jam pulang sekolah, guru menulis jurnal evaluasi di rumah mengenai kelebihan dan kekurangan pelajaran hari ini",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Sebelum tahun ajaran baru dimulai, guru membaca silabus nasional untuk menyusun program tahunan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Menurut Schön: reflection-in-action berlangsung SESAAT/KETIKA mengajar (penyesuaian responsif real-time), sedangkan reflection-on-action berlangsung SETELAH pembelajaran selesai (evaluasi retrospektif).",
      "tip": "Schön: in-action = refleksi & adaptasi SAAT sedang mengajar; on-action = refleksi SETELAH mengajar."
    },
    {
      "code": "SKB26-GURU-079",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 31 - Siklus Penelitian Tindakan Kelas / PTK (Kemmis & McTaggart)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam upaya reflektif memperbaiki praktik mengajar melalui Penelitian Tindakan Kelas (PTK) model spiral Kemmis dan McTaggart, empat tahapan berurutan dalam satu siklus PTK adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Perencanaan -> Evaluasi Sumatif -> Pembagian Rapor -> Pengarsipan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Refleksi -> Perencanaan -> Pelaporan Akhir -> Pengamatan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Pelaksanaan Tindakan -> Pengujian Hipotesis Eksperimen Murni -> Generalisasi Populasi -> Publikasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Perencanaan (Planning) -> Pelaksanaan Tindakan (Acting) -> Pengamatan -> Refleksi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Pengamatan -> Pengumpulan Nilai Rapor -> Ujian Akhir -> Perencanaan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Model spiral Kemmis & McTaggart: (1) Planning, (2) Acting, (3) Observing (berjalan simultan saat tindakan), dan (4) Reflecting sebagai dasar revisi perencanaan siklus berikutnya.",
      "tip": "Siklus PTK (Kemmis & McTaggart): Perencanaan -> Tindakan -> Pengamatan -> Refleksi."
    },
    {
      "code": "SKB26-GURU-080",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 27-31 - Asesmen Autentik vs Asesmen Tradisional",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Ciri pembeda utama asesmen autentik (Grant Wiggins) dibandingkan tes pilihan ganda hafalan tradisional adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Selalu menggunakan lembar jawaban komputer dengan waktu pengerjaan sangat singkat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Hanya menilai produk jadi tanpa memperhatikan proses penalaran siswa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Tidak pernah memerlukan rubrik atau kriteria penilaian yang terstruktur",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mengukur kecepatan mengingat daftar tanggal dan definisi tanpa konteks masalah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menuntut penerapan pengetahuan pada tugas menyerupai tantangan kehidupan nyata",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Asesmen autentik (Wiggins) menyajikan tugas dunia nyata (real-world tasks) yang menuntut konstruksi respons, integrasi pengetahuan-keterampilan, dan penilaian berbasis kriteria rubrik.",
      "tip": "Asesmen autentik = unjuk kinerja bermakna pada tugas kontekstual mirip dunia nyata."
    },
    {
      "code": "SKB26-GURU-081",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 27-31 - Pemanfaatan Hasil Asesmen dalam Siklus PBD Sekolah",
      "regulationRef": "KepmenPANRB No. 674/2026; Kebijakan Rapor Pendidikan Kemendikdasmen",
      "difficulty": "HOTS",
      "stem": "Tiga langkah utama siklus Perencanaan Berbasis Data (PBD) dalam memanfaatkan hasil Asesmen Nasional / Rapor Pendidikan di satuan pendidikan secara berurutan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Identifikasi -> Refleksi -> Benahi (IRB)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Tes Awal -> Tes Tengah -> Tes Akhir",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Perencanaan -> Penganggaran -> Pelaporan Kas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Hafalan -> Latihan -> Ujian Nasional",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pendaftaran -> Seleksi -> Penempatan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Alur resmi PBD Kemendikdasmen adalah IRB: (1) Identifikasi masalah dari indikator Rapor Pendidikan, (2) Refleksi akar masalah, dan (3) Benahi melalui program kerja/RKAS serta perbaikan praktik pembelajaran.",
      "tip": "Hafal siklus PBD Rapor Pendidikan: Identifikasi -> Refleksi -> Benahi (IRB)."
    },
    {
      "code": "SKB26-GURU-082",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 32 - Pengetahuan Deklaratif vs Prosedural (John R. Anderson)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam psikologi kognitif (model ACT-R John R. Anderson), pengetahuan tentang fakta, konsep, dan prinsip yang dapat dinyatakan secara verbal ('tahu APA') disebut pengetahuan deklaratif, sedangkan pengetahuan tentang cara melakukan keterampilan atau menjalankan langkah/algoritma ('tahu BAGAIMANA') disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Pengetahuan episodik pasif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Pengetahuan prosedural",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Pengetahuan afektif naluriah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Pengetahuan sensorimotor refleks",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pengetahuan hafalan arbitrer",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "John R. Anderson membedakan Declarative Knowledge ('knowing that' — fakta/konsep) dan Procedural Knowledge ('knowing how' — aturan produksi/keterampilan bertindak), ditambah Conditional Knowledge ('knowing when & why').",
      "tip": "Tahu APA = Deklaratif; Tahu BAGAIMANA = Prosedural; Tahu KAPAN & MENGAPA = Kondisional."
    },
    {
      "code": "SKB26-GURU-083",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 32 - Pengetahuan Kondisional (Knowing When and Why)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang siswa mampu menyebutkan rumus luas lingkaran (deklaratif) dan mampu menghitungnya (prosedural), tetapi juga mampu memutuskan KAPAN harus menggunakan rumus luas dan KAPAN harus menggunakan rumus keliling pada masalah pemagaran taman. Kemampuan menentukan kapan dan mengapa suatu strategi dipakai tersebut dikenal sebagai ...",
      "options": [
        {
          "id": "A",
          "text": "Pengetahuan faktual dasar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Memori ikonik sesaat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Pengetahuan kondisional (conditional knowledge)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Pengkondisian klasik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Keterampilan motorik kasar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Conditional knowledge (bagian penting metakognisi) adalah pengetahuan mengenai kapan dan mengapa menggunakan suatu pengetahuan deklaratif atau prosedur tertentu dalam konteks spesifik.",
      "tip": "Deklaratif (APA) + Prosedural (BAGAIMANA) + Kondisional (KAPAN & MENGAPA)."
    },
    {
      "code": "SKB26-GURU-084",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 33 - Model Memori Kerja Baddeley & Hitch (Working Memory)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam model Working Memory (Memori Kerja) Alan Baddeley, sistem pemrosesan aktif berkapasitas terbatas yang memproses informasi lisan/verbal dan informasi visual-spasial secara terpisah dikendalikan oleh Central Executive melalui dua subsistem utama, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Memori sensorik dan gerak refleks tulang belakang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Hippocampus dan memori otot sadar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Advance organizer dan taksonomi afektif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Phonological loop dan visuospatial sketchpad",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Reinforcement positif dan punishment negatif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Model Baddeley & Hitch: Central Executive mengatur Phonological Loop (informasi verbal/bunyi), Visuospatial Sketchpad (gambar/ruang), dan Episodic Buffer. Prinsip inilah dasar efektivitas Dual Coding (gambar + penjelasan lisan ringkas).",
      "tip": "Working Memory (Baddeley): Phonological Loop (verbal/suara) + Visuospatial Sketchpad (visual/gambar)."
    },
    {
      "code": "SKB26-GURU-085",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 33 - Kapasitas Terbatas Working Memory vs Long-Term Memory",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Perbedaan fundamental antara Working Memory (memori kerja) dan Long-Term Memory (memori jangka panjang) yang paling penting diketahui guru saat merancang penyajian materi adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Working memory menyimpan ingatan seumur hidup tanpa batas, sedangkan long-term memory hanya bertahan beberapa detik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Long-term memory hanya menyimpan angka matematika, sedangkan working memory hanya menyimpan emosi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kapasitas working memory siswa dapat diperbesar tak terbatas hanya dengan berbicara lebih cepat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Informasi baru dapat langsung masuk ke long-term memory tanpa pernah melalui perhatian dan working memory",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Working memory berkapasitas sangat terbatas dan berdurasi singkat untuk memproses informasi baru secara aktif",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Implikasi pedagogis utama teori pemrosesan informasi: lindungi working memory dari overload (dengan chunking/scaffolding) agar skema dapat terkonsolidasi utuh ke long-term memory.",
      "tip": "Working Memory = terbatas & singkat (butuh chunking); Long-Term Memory = luas & permanen (berbentuk skema)."
    },
    {
      "code": "SKB26-GURU-086",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 33 - Teori Beban Kognitif (Cognitive Load Theory - John Sweller)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut Cognitive Load Theory (John Sweller), tiga jenis beban kognitif saat belajar adalah Intrinsic, Extraneous, dan Germane load. Jenis beban kognitif yang berasal dari desain penyajian yang buruk (misalnya slide penuh teks ramai, animasi mengganggu, atau instruksi berbelit) dan WAJIB diminimalkan guru adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Beban kognitif ekstrinsik dari luar",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Germane cognitive load (beban kognitif konstruktif pembentuk skema)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Intrinsic cognitive load (kompleksitas bawaan materi)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Semantic retrieval fluency",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Long-term schema automation",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Sweller membagi 3 beban kognitif: Intrinsic (kompleksitas alami materi — dikelola dengan segmenting/prasyarat), Extraneous (gangguan desain buruk — wajib diminimalkan/dihapus), dan Germane (usaha konstruktif membangun skema — dioptimalkan).",
      "tip": "Sweller CLT: Kelola Intrinsic, HAPUS/MINIMALKAN Extraneous (distraksi desain), Optimalkan Germane (bangun skema)."
    },
    {
      "code": "SKB26-GURU-087",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 33 - Strategi Chunking untuk Efisiensi Memori Kerja",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Mengelompokkan deretan 12 item informasi terpisah menjadi 3 kategori bermakna yang masing-masing berisi 4 item agar mudah diproses dalam memori kerja yang berkapasitas terbatas (George Miller) disebut teknik ...",
      "options": [
        {
          "id": "A",
          "text": "Rote repetition",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Chunking (pengelompokan bermakna)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Decay (peluruhan memori)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Cramming (sistem kebut semalam)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Interference (gangguan antar-ingatan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Chunking (Miller, 1956) mengemas beberapa unit informasi ke dalam satu unit bermakna (chunk) sehingga memperluas jumlah informasi efektif yang dapat diolah memori kerja.",
      "tip": "Mengelompokkan item terpisah jadi kategori bermakna = Chunking."
    },
    {
      "code": "SKB26-GURU-088",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 33 - Memori Eksplisit (Semantik & Episodik) vs Memori Implisit",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Di dalam Long-Term Memory, ingatan mengenai konsep umum dan fakta pengetahuan dunia (seperti ibu kota negara atau hukum gravitasi) dibandingkan ingatan pengalaman pribadi spesifik (seperti momen saat praktikum di laboratorium minggu lalu) secara berturut-turut disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Memori episodik dan memori prosedural",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Memori sensorik dan memori kerja",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Memori semantik dan memori episodik",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Memori prosedural dan memori ikonik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Memori implisit dan memori refleks",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Memori deklaratif/eksplisit dalam LTM terbagi menjadi Memori Semantik (pengetahuan umum, konsep, bahasa) dan Memori Episodik (pengalaman personal terikat ruang dan waktu), sedangkan keterampilan motorik masuk Memori Prosedural/Implisit.",
      "tip": "LTM Eksplisit: Fakta/Konsep umum = Semantik; Pengalaman pribadi berwaktu = Episodik; Keterampilan = Prosedural."
    },
    {
      "code": "SKB26-GURU-089",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 33 - Kurva Melupakan Ebbinghaus & Efek Spaced Retrieval",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Kurva Melupakan (Forgetting Curve) Hermann Ebbinghaus menunjukkan bahwa informasi baru akan cepat terlupakan secara tajam dalam 24–48 jam pertama bila tidak diulang. Cara paling efektif memperlambat kurva melupakan tersebut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Membaca catatan sekali saja secara sangat cepat tepat setelah pelajaran selesai lalu tidak pernah ditinjau lagi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Mengulang materi 20 kali berturut-turut dalam satu sore lalu langsung melupakannya sampai akhir semester",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menghindari kuis singkat karena dianggap membuat siswa mengingat kembali materi lama",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Melakukan latihan panggil ulang berjarak (spaced retrieval practice) dengan interval yang makin melebar",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Menyuruh siswa menyalin buku paket dari awal sampai akhir tanpa menutup buku",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Spaced retrieval practice (pengulangan aktif berjarak) mereset dan melandaikan kurva melupakan Ebbinghaus sehingga jejak memori di LTM makin permanen.",
      "tip": "Lawan Kurva Melupakan Ebbinghaus = Spaced Retrieval Practice (panggil ulang aktif berjarak)."
    },
    {
      "code": "SKB26-GURU-090",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 32-33 - Efek Modality & Redundancy (Richard Mayer Multimedia Learning)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut Teori Kognitif Pembelajaran Multimedia Richard Mayer, ketika guru menayangkan diagram proses yang disertai penjelasan lisan (narasi) sekaligus menampilkan transkrip teks panjang yang sama persis di layar lalu membacakannya kata demi kata, siswa justru mengalami penurunan pemahaman karena melanggar prinsip ...",
      "options": [
        {
          "id": "A",
          "text": "Prinsip Spaced Practice",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Prinsip Ekuilibrasi Piaget",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Prinsip ZPD Vygotsky",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Prinsip Penguatan Negatif Skinner",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Prinsip Redundansi (Redundancy Principle)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Prinsip Redundansi Mayer menyatakan siswa belajar lebih baik dari grafis + narasi lisan dibandingkan grafis + narasi lisan + teks tertulis identik penuh, karena membaca teks identik sembari mendengar membebani saluran verbal secara ganda.",
      "tip": "Prinsip Mayer: Grafis + Narasi Lisan + Kata Kunci Singkat > Grafis + Teks Paragraf Penuh yang dibacakan ulang."
    },
    {
      "code": "SKB26-GURU-091",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 34 - Kode Etik Guru & Kewajiban Profesional (UU No. 14/2005)",
      "regulationRef": "KepmenPANRB No. 674/2026; UU No. 14/2005 tentang Guru dan Dosen",
      "difficulty": "HOTS",
      "stem": "Berdasarkan Pasal 20 UU Nomor 14 Tahun 2005 tentang Guru dan Dosen, kewajiban profesional guru dalam melaksanakan tugas keprofesionalan mencakup seluruh hal berikut, KECUALI ...",
      "options": [
        {
          "id": "A",
          "text": "Menentukan standar kelulusan pribadi yang membedakan siswa berdasarkan latar belakang ekonomi atau kekerabatan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Menjunjung tinggi peraturan perundang-undangan, hukum, kode etik guru, serta nilai-nilai agama dan etika",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Meningkatkan dan mengembangkan kualifikasi akademik dan kompetensi secara berkelanjutan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Bertindak objektif dan tidak diskriminatif atas dasar pertimbangan jenis kelamin, agama, suku, ras, kondisi fisik, atau status sosial ekonomi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Merencanakan pembelajaran, melaksanakan proses pembelajaran bermutu, serta menilai dan mengevaluasi hasil pembelajaran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pasal 20 UU No. 14/2005 secara eksplisit mewajibkan guru bertindak objektif dan tidak diskriminatif; membedakan perlakuan berdasarkan ekonomi atau kekerabatan justru melanggar undang-undang dan kode etik.",
      "tip": "Cermati kata 'KECUALI' pada soal hukum/kode etik! Guru wajib objektif dan non-diskriminatif (Pasal 20 UU 14/2005)."
    },
    {
      "code": "SKB26-GURU-092",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 34 - Empat Kompetensi Guru dalam UU 14/2005 & Perdirjen GTK 2626/2023",
      "regulationRef": "KepmenPANRB No. 674/2026; Perdirjen GTK No. 2626/B/HK.04.01/2023",
      "difficulty": "HOTS",
      "stem": "Mengacu pada Perdirjen GTK Nomor 2626/B/HK.04.01/2023 tentang Model Kompetensi Guru, tiga indikator utama pada dimensi Kompetensi Pedagogik meliputi ...",
      "options": [
        {
          "id": "A",
          "text": "Kolaborasi untuk peningkatan pembelajaran; keterlibatan orang tua/wali dan masyarakat; serta keterlibatan dalam organisasi profesi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Lingkungan pembelajaran yang aman dan nyaman bagi siswa; pembelajaran efektif yang berpusat pada siswa",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Integritas, kerja sama, komunikasi, orientasi pada hasil, pelayanan publik, dan mengelola perubahan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Kematangan moral-emosi-spiritual; pengembangan diri melalui kebiasaan refleksi; dan orientasi berpusat pada peserta didik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pengetahuan konten pembelajaran; karakteristik dan cara belajar peserta didik; serta kurikulum dan cara menggunakannya",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Perdirjen GTK 2626/2023 memetakan 3 indikator per kompetensi: Pedagogik (lingkungan aman-nyaman, pembelajaran efektif berpusat murid, asesmen-umpan balik-pelaporan); Kepribadian (kematangan moral-emosi-spiritual, pengembangan diri melalui refleksi, berpusat pada peserta didik); Sosial (kolaborasi, keterlibatan orang tua/masyarakat, dan organisasi profesi); Profesional (pengetahuan konten, karakteristik & cara belajar murid, serta kurikulum).",
      "tip": "Hafal pembeda 4 dimensi Perdirjen GTK 2626/2023: Pedagogik (lingkungan+ajar+asesmen), Kepribadian (moral+refleksi), Sosial (kolaborasi+ortu+profesi), Profesional (konten+karakter murid+kurikulum)."
    },
    {
      "code": "SKB26-GURU-093",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 35 - Interaksi Guru-Murid: Gaya Pengasuhan/Pengelolaan Otoritatif",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Mengadaptasi tipologi Diana Baumrind ke dalam interaksi guru–murid di kelas, gaya pengelolaan kelas yang memadukan kehangatan/dukungan emosional tinggi dengan ekspektasi/struktur aturan yang jelas dan konsisten adalah gaya ...",
      "options": [
        {
          "id": "A",
          "text": "Otoriter (authoritarian — kontrol keras)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Mengabaikan (neglectful — kontrol rendah)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Otoritatif (authoritative / demokratis-suportif)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Laissez-faire pasif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Permisif (permissive — kehangatan tinggi)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Gaya otoritatif (high warmth + high structure/expectations) secara konsisten terbukti paling efektif menumbuhkan kemandirian, prestasi akademik, dan kesejahteraan psikologis siswa. Jangan tertukar 'Otoritatif' dengan 'Otoriter'!",
      "tip": "Bedakan OTORITATIF (hangat + struktur jelas = TERBAIK) vs OTORITER (keras + kaku tanpa kehangatan)."
    },
    {
      "code": "SKB26-GURU-094",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 36 - School Safety: Enam Bentuk Kekerasan dalam Permendikbudristek 46/2023",
      "regulationRef": "KepmenPANRB No. 674/2026; Permendikbudristek No. 46/2023 (PPKSP)",
      "difficulty": "HOTS",
      "stem": "Berdasarkan Permendikbudristek Nomor 46 Tahun 2023 tentang Pencegahan dan Penanganan Kekerasan di Lingkungan Satuan Pendidikan (PPKSP), enam bentuk kekerasan yang wajib dicegah dan ditangani oleh TPPK sekolah adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Kekerasan fisik dan kekerasan seksual saja tanpa mencakup diskriminasi maupun kebijakan sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Persaingan nilai ujian, perbedaan pendapat diskusi, dan tugas proyek kelompok",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Keterlambatan masuk kelas, lupa membawa buku paket, dan tidak memakai dasi seragam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Kekerasan fisik, kekerasan psikis, perundungan, kekerasan seksual, diskriminasi dan intoleransi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Hanya perkelahian fisik antarsiswa dan tawuran di luar pagar sekolah saja",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pasal 6 Permendikbudristek 46/2023 menetapkan 6 bentuk kekerasan di satuan pendidikan: (1) Fisik, (2) Psikis, (3) Perundungan, (4) Kekerasan seksual, (5) Diskriminasi & intoleransi, dan (6) Kebijakan yang mengandung kekerasan.",
      "tip": "Hafal 6 Bentuk Kekerasan Permendikbudristek 46/2023 + peran Tim Pencegahan & Penanganan Kekerasan (TPPK)."
    },
    {
      "code": "SKB26-GURU-095",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 36 - School Safety: Prinsip Penanganan TPPK Berperspektif Korban",
      "regulationRef": "KepmenPANRB No. 674/2026; Permendikbudristek No. 46/2023",
      "difficulty": "HOTS",
      "stem": "Dalam penanganan laporan kasus kekerasan di sekolah sesuai Permendikbudristek Nomor 46 Tahun 2023, kewajiban utama satuan pendidikan terhadap identitas pelapor, saksi, dan korban adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memberhentikan korban dari sekolah agar tidak memicu pembicaraan di antara wali murid",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Memaksa korban berdamai di depan umum demi menjaga citra nama baik sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menunda penerimaan laporan hingga orang tua korban membawa putusan pengadilan pidana",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mempublikasikan nama lengkap korban dan pelaku di papan pengumuman sekolah sebagai efek jera",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Melindungi kerahasiaan identitas korban, memulihkan psikososial, dan melarang penyelesaian damai paksa",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "PPKSP menempatkan kepentingan terbaik bagi anak/korban sebagai prioritas: kerahasiaan identitas, perlindungan dari reviktimisasi, jaminan keberlanjutan pendidikan, dan layanan pemulihan.",
      "tip": "Prinsip PPKSP: jaga kerahasiaan, lindungi hak belajar & pulihkan korban, anti menyalahkan/memaksa korban damai."
    },
    {
      "code": "SKB26-GURU-096",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 37 - Diversity: Pendidikan Multikultural & Anti Bias",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut James Banks, dimensi Pendidikan Multikultural yang menekankan upaya guru memodifikasi cara mengajar agar memfasilitasi prestasi akademik yang setara bagi siswa dari beragam ras, budaya, gender, dan status sosial-ekonomi disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Pedagogi kesetaraan (equity pedagogy)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Asimilasi budaya paksa (forced assimilation)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Standarisasi monokultural tunggal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Segregasi berbasis latar belakang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kompetisi eksklusif mayoritas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Lima dimensi Pendidikan Multikultural James Banks: Content Integration, Knowledge Construction, Prejudice Reduction, Equity Pedagogy (penyesuaian cara ajar demi kesetaraan prestasi), dan Empowering School Culture.",
      "tip": "Banks: Equity Pedagogy = sesuaikan metode mengajar agar murid beragam budaya/latar belakang mencapai prestasi setara."
    },
    {
      "code": "SKB26-GURU-097",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 38 - Pengembangan Potensi: Multiple Intelligences (Howard Gardner)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Implikasi pedagogis paling akurat dari teori Kecerdasan Majemuk (Multiple Intelligences) Howard Gardner dalam pengembangan potensi peserta didik di sekolah adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menetapkan bahwa setiap siswa hanya memiliki satu jenis kecerdasan tunggal yang tidak dapat berkembang lagi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menyediakan ragam jalur eksplorasi dan unjuk karya sesuai kekuatan unik tiap siswa",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Menyamakan kecerdasan majemuk secara keliru sebagai pelabelan gaya belajar tunggal permanen",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mengelompokkan kelas terpisah secara permanen berdasarkan tes bakat sejak hari pertama masuk sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Membebaskan siswa yang kuat di bidang musik atau olahraga dari seluruh pembelajaran literasi dan numerasi dasar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Gardner menegaskan setiap individu memiliki kombinasi seluruh kecerdasan dalam profil berbeda yang dapat dikembangkan melalui beragam aktivitas bermakna—bukan untuk membatasi atau melabeli kaku.",
      "tip": "Multiple Intelligences (Gardner) = kembangkan profil potensi beragam lewat jalur eksplorasi kaya (bukan label kaku!)."
    },
    {
      "code": "SKB26-GURU-098",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 39 - Regulasi Baru JF Guru: PermenPANRB No. 7 Tahun 2026",
      "regulationRef": "PermenPANRB No. 7/2026 (Berlaku 19 Mei 2026)",
      "difficulty": "HOTS",
      "stem": "Peraturan Menteri PANRB terbaru yang mulai berlaku 19 Mei 2026 mengenai Jabatan Fungsional di Bidang Pendidik dan Pengawasan Mutu Pendidikan (mencakup JF Guru, Pamong Belajar, Pengawas Sekolah, dan Penilik) sekaligus mencabut PermenPANRB Nomor 21 Tahun 2024 adalah ...",
      "options": [
        {
          "id": "A",
          "text": "KepmenPANRB Nomor 348 Tahun 2024",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "PermenPANRB Nomor 16 Tahun 2009",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "PermenPANRB Nomor 7 Tahun 2026",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "PermenPANRB Nomor 6 Tahun 2024",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "PermenPANRB Nomor 9 Tahun 2026",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "PermenPANRB No. 7 Tahun 2026 mengatur JF di Bidang Pendidik & Pengawasan Mutu Pendidikan dan secara resmi mencabut PermenPANRB No. 21/2024 (sedangkan PermenPANRB 18/2026 menggantikan 6/2024 tentang Pengadaan ASN, dan PermenPANRB 9/2026 mengatur PPPK Paruh Waktu).",
      "tip": "Update regulasi 2026 WAJIB HAFAL: PermenPANRB 7/2026 (JF Guru), PermenPANRB 9/2026 (PPPK Paruh Waktu), PermenPANRB 18/2026 (Pengadaan ASN)."
    },
    {
      "code": "SKB26-GURU-099",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 39 - Jenjang Jabatan Fungsional Guru & Pengembangan Karier",
      "regulationRef": "PermenPANRB No. 7/2026; PermenPANRB No. 1/2023",
      "difficulty": "HOTS",
      "stem": "Urutan empat jenjang Jabatan Fungsional Guru kategori Keahlian dari jenjang terendah (posisi pelamar CPNS/PPPK baru) hingga jenjang tertinggi adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Guru Ahli Pertama -> Guru Ahli Madya -> Guru Ahli Muda -> Guru Ahli Utama",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Guru Pelaksana -> Guru Ahli Pertama -> Guru Ahli Muda -> Guru Pengawas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Guru Pemula -> Guru Terampil -> Guru Mahir -> Guru Penyelia",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Ahli Pertama -> Ahli Muda -> Ahli Madya -> Ahli Utama",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Guru Pratama -> Guru Muda -> Guru Utama -> Guru Besar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "JF Guru termasuk kategori Keahlian dengan 4 jenjang berurutan: Ahli Pertama (Gol. III/a–III/b), Ahli Muda (III/c–III/d), Ahli Madya (IV/a–IV/c), dan Ahli Utama (IV/d–IV/e). Adapun Pemula–Penyelia adalah jenjang kategori Keterampilan.",
      "tip": "Kategori Keahlian JF Guru: Ahli Pertama -> Ahli Muda -> Ahli Madya -> Ahli Utama."
    },
    {
      "code": "SKB26-GURU-100",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027",
      "topic": "Butir 39 - Sistem Karier & Kenaikan Jenjang Berbasis Kinerja + Uji Kompetensi",
      "regulationRef": "PermenPANRB No. 7/2026; PermenPANRB No. 1/2023; UU No. 20/2023",
      "difficulty": "HOTS",
      "stem": "Dalam sistem pengelolaan kinerja dan perencanaan karier Jabatan Fungsional Guru saat ini, kenaikan jenjang jabatan fungsional (misalnya dari Guru Ahli Pertama ke Guru Ahli Muda) mensyaratkan pemenuhan kumulatif angka kredit hasil konversi predikat kinerja, ketersediaan kebutuhan jabatan, serta ...",
      "options": [
        {
          "id": "A",
          "text": "Menyerahkan daftar nilai rapor tertinggi siswa sebagai satu-satunya syarat kenaikan pangkat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Mengajukan surat rekomendasi pribadi dari organisasi non-pemerintah di luar instansi pembina",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Cukup mengumpulkan 10 sertifikat seminar daring tanpa predikat kinerja maupun uji kompetensi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Otomatis naik jenjang setiap dua tahun semata-mata berdasarkan lamanya masa kerja tanpa evaluasi kinerja",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Mengikuti dan lulus Uji Kompetensi sesuai standar kompetensi jenjang yang dituju",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Sesuai PermenPANRB 1/2023 dan PermenPANRB 7/2026, kenaikan jenjang JF Guru mengintegrasikan konversi predikat kinerja ke Angka Kredit, ketersediaan lowongan kebutuhan, dan kelulusan Uji Kompetensi kenaikan jenjang.",
      "tip": "Kenaikan jenjang JF Guru = Konversi Predikat Kinerja (AK) + Ketersediaan Formasi + Lulus Uji Kompetensi."
    }
  ];

export const SKB_CPNS_GURU_2026_PAKET_B: Question[] = [
    {
      "code": "SKB26B-GURU-001",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 1 - Konsep Disiplin Ilmu: Konsep Konkret vs Konsep Terdefinisi (Gagne)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam klasifikasi konsep menurut Robert Gagne, konsep yang dipelajari melalui pengamatan langsung sifat fisik objek di lingkungan (seperti 'bulat', 'kasar', atau 'cair') dibandingkan konsep yang hanya dapat dipahami melalui definisi hubungan antarkonsep lain (seperti 'demokrasi', 'massa jenis', atau 'keadilan') secara berturut-turut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Konsep konkret dan konsep terdefinisi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Konsep terdefinisi dan konsep konkret",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Pengetahuan faktual dan pengetahuan motorik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Atribut variabel dan atribut dekoratif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Diskriminasi sensorik dan refleks kondisional",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Gagne membedakan Concrete Concept (diidentifikasi langsung lewat ciri fisik indrawi) dan Defined Concept (dipahami melalui definisi verbal yang menyatakan aturan relasi antarkonsep, seperti massa jenis = massa/volume).",
      "tip": "Diamati langsung indra = Konsep Konkret; Dipahami lewat definisi/relasi = Konsep Terdefinisi."
    },
    {
      "code": "SKB26B-GURU-002",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 1 - Konsep Disiplin Ilmu: Prototype & Exemplar dalam Pembentukan Konsep",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Saat memperkenalkan konsep 'mamalia', banyak siswa mengira paus dan kelelawar bukan mamalia karena mereka terpaku pada contoh paling tipikal seperti kucing atau sapi. Dalam psikologi kognitif pembelajaran konsep, contoh terbaik yang paling mewakili kategori suatu konsep tersebut disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Hukum konservasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Prototipe (prototype)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Non-contoh (non-example)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Skema prosedural tertutup",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Algoritma prosedural",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Teori prototipe (Eleanor Rosch) menjelaskan bahwa siswa menyimpan gambaran contoh paling tipikal (prototipe) dari suatu kategori; guru perlu menyajikan contoh-contoh atipikal (paus, kelelawar) agar siswa tidak mengalami undergeneralization.",
      "tip": "Sajikan contoh tipikal (prototipe) sekaligus contoh atipikal + non-contoh agar konsep utuh."
    },
    {
      "code": "SKB26B-GURU-003",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 2 - Materi Disiplin Ilmu: Undergeneralization vs Overgeneralization",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang siswa beranggapan bahwa bangun persegi bukan merupakan bagian dari kelompok persegi panjang (terlalu sempit membatasi keanggotaan konsep). Kesalahan penguasaan konsep tersebut secara tepat disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Overgeneralization (generalisasi berlebihan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kefasihan prosedural",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Undergeneralization (generalisasi terlalu sempit)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Transfer belajar positif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Ekuilibrasi kognitif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Undergeneralization terjadi saat siswa mengecualikan anggota sah suatu konsep (persegi sebenarnya adalah persegi panjang khusus bersisi sama), sedangkan overgeneralization memasukkan non-anggota ke dalam konsep (misalnya menganggap semua hewan air adalah ikan).",
      "tip": "Mengecualikan anggota sah = Undergeneralization; Memasukkan non-anggota = Overgeneralization."
    },
    {
      "code": "SKB26B-GURU-004",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 2 - Materi Disiplin Ilmu: Struktur Substantif vs Struktur Sintaktis (Schwab)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Joseph Schwab membagi struktur suatu disiplin ilmu menjadi struktur substantif dan struktur sintaktis. Perbedaan tepat di antara keduanya dalam pembelajaran bidang studi adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Struktur substantif berupa peralatan praktikum, sedangkan struktur sintaktis berupa jadwal ujian semester",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Keduanya sama-sama merujuk pada teknik menghafal definisi istilah teknis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Struktur substantif hanya berlaku pada ilmu sosial, sedangkan struktur sintaktis hanya berlaku pada matematika",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Struktur substantif adalah jaringan konsep, prinsip, dan teori inti disiplin ilmu",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Struktur substantif adalah tata bahasa kalimat, sedangkan struktur sintaktis adalah daftar halaman buku paket",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Menurut Schwab, penguasaan disiplin ilmu utuh mencakup dua struktur: substantif (apa yang diketahui: kerangka konsep & teori) dan sintaktis (bagaimana ilmu itu dibangun dan dibuktikan: metode ilmiah, historiografi, pembuktian matematis).",
      "tip": "Schwab: Substantif = kerangka konsep/teori; Sintaktis = metode inkuiri & verifikasi bukti disiplin."
    },
    {
      "code": "SKB26B-GURU-005",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 3 - Hirarki Konsep: Taksonomi SOLO (Biggs & Collis)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam Taksonomi SOLO (Structure of Observed Learning Outcomes) oleh Biggs dan Collis yang banyak digunakan untuk mengevaluasi kedalaman pemahaman konsep dalam Pembelajaran Mendalam, urutan lima tingkat pemahaman dari terendah hingga tertinggi adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Faktual -> Konseptual -> Prosedural -> Relasional -> Metakognitif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Unistruktural -> Prastruktural -> Relasional -> Multistruktural -> Abstrak Diperluas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Multistruktural -> Unistruktural -> Prastruktural -> Abstrak Diperluas -> Relasional",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mengingat -> Memahami -> Menerapkan -> Menganalisis -> Mencipta",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Prastruktural -> Unistruktural -> Multistruktural -> Relasional -> Abstrak Diperluas",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Taksonomi SOLO (Biggs & Collis) mengukur kompleksitas struktur pemahaman: (1) Prestructural (belum paham), (2) Unistructural (1 aspek), (3) Multistructural (banyak aspek terpisah — surface learning), (4) Relational (mengaitkan jadi keutuhan — deep learning), dan (5) Extended Abstract (transfer/generalisasi ke konteks baru).",
      "tip": "SOLO: Prestructural -> Unistructural -> Multistructural (Surface) -> Relational & Extended Abstract (Deep Learning!)."
    },
    {
      "code": "SKB26B-GURU-006",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 3 - Hirarki Konsep: Surface Learning vs Deep Learning pada SOLO",
      "regulationRef": "KepmenPANRB No. 674/2026; Kerangka Pembelajaran Mendalam Kemendikdasmen",
      "difficulty": "HOTS",
      "stem": "Seorang siswa mampu menyebutkan lima faktor penyebab pencemaran sungai secara terpisah, tetapi belum mampu menjelaskan bagaimana kelima faktor tersebut saling berinteraksi memengaruhi ekosistem hilir. Berdasarkan Taksonomi SOLO, tingkat pemahaman siswa tersebut masih berada pada level ...",
      "options": [
        {
          "id": "A",
          "text": "Multistruktural (menguasai beberapa fakta terpisah tanpa keterkaitan terpadu)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Relasional (mampu mengintegrasikan seluruh aspek menjadi satu kesatuan utuh)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Abstrak diperluas (mampu menggeneralisasi pada konteks baru yang kompleks)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Unistruktural (hanya memahami satu aspek tunggal)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Prastruktural (belum memahami sama sekali)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pada tingkat Multistruktural, siswa mengetahui sejumlah informasi/aspek tetapi masih berdiri sendiri seperti daftar terpisah; lompatan ke Deep Learning terjadi saat siswa masuk level Relasional dan Extended Abstract.",
      "tip": "Tahu banyak poin tapi terpisah = Multistruktural; Mampu menghubungkan sebab-akibat utuh = Relasional."
    },
    {
      "code": "SKB26B-GURU-007",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 4 - Prasyarat Disiplin Ilmu: Prasyarat Esensial vs Prasyarat Pendukung",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam analisis prasyarat pembelajaran (Gagne), perbedaan antara prasyarat esensial (essential prerequisite) dan prasyarat pendukung (supportive prerequisite) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Prasyarat pendukung bersifat wajib diujikan di awal, sedangkan prasyarat esensial boleh diabaikan guru",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Komponen keterampilan yang mutlak dikuasai agar konsep target bisa dipelajari",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Keduanya sama-sama merujuk pada persyaratan administratif pendaftaran sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Prasyarat esensial berlaku untuk jenjang SMA saja, sedangkan prasyarat pendukung untuk jenjang SD",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Prasyarat esensial hanya berupa fasilitas ruang kelas, sedangkan prasyarat pendukung berupa materi pelajaran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Essential prerequisites adalah sub-keterampilan yang tertanam langsung di dalam keterampilan target (misal perkalian untuk pembagian bersusun), sedangkan supportive prerequisites (seperti sikap positif, strategi belajar, atau penguasaan kosakata tambahan) memfasilitasi kecepatan belajar.",
      "tip": "Esensial = mutlak wajib dikuasai untuk bisa lanjut; Pendukung = memperlancar/memperkuat proses belajar."
    },
    {
      "code": "SKB26B-GURU-008",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 4 - Prasyarat Disiplin Ilmu: Diagnosis Miskonsepsi dengan Two-Tier Test",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Untuk membedakan apakah siswa menjawab benar suatu soal konsep karena benar-benar paham atau sekadar menebak, serta mendeteksi pola miskonsepsi prasyarat secara akurat, instrumen diagnostik tertulis yang paling efektif adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Tes menjodohkan istilah dan tahun kejadian secara singkat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Tes benar-salah (true-false) 10 nomor tanpa kolom penjelasan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Tes diagnostik dua tingkat memuat jawaban dan pilihan alasan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Daftar periksa kehadiran siswa selama satu bulan terakhir",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Tes isian satu kata definisi kamus tanpa stimulus kasus",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Two-tier (atau three-tier dengan skala keyakinan CRI) memisahkan secara tajam antara siswa paham konsep (jawaban benar + alasan benar), menebak beruntung (benar + alasan salah), dan miskonsepsi (jawaban & alasan konsisten keliru).",
      "tip": "Two-tier diagnostic test (Tingkat 1: jawaban + Tingkat 2: alasan) = alat tajam mendeteksi miskonsepsi & tebakan."
    },
    {
      "code": "SKB26B-GURU-009",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 5 - Keterkaitan Antarkonsep: Model Terpadu Integrated vs Nested (Fogarty)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam klasifikasi sepuluh model kurikulum terpadu Robin Fogarty, model yang menanamkan beberapa target keterampilan sekaligus di dalam SATU mata pelajaran (misalnya saat pelajaran IPA guru melatih konsep ekosistem, keterampilan berpikir kritis, sekaligus keterampilan kerja sama sosial secara serempak) disebut model ...",
      "options": [
        {
          "id": "A",
          "text": "Fragmented (terpisah)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Sequenced (terurut antarmapel)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Immersed (terbenam mandiri)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Nested (tersarang)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Webbed (jaring laba-laba)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pada model Nested (Fogarty), dalam satu mata pelajaran guru menargetkan beragam keterampilan berlapis (kognitif/konten + keterampilan berpikir + keterampilan sosial) secara bersamaan dalam satu desain aktivitas.",
      "tip": "Fogarty: Fragmented (terpisah), Connected (antarbab 1 mapel), Nested (multi-keterampilan dalam 1 mapel), Webbed (tema lintas mapel)."
    },
    {
      "code": "SKB26B-GURU-010",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 5 - Keterkaitan Antarkonsep: Pendekatan Multidisipliner vs Interdisipliner",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Perbedaan utama antara pendekatan multidisipliner dan pendekatan interdisipliner ketika membahas tema lingkungan hidup di sekolah adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Multidisipliner hanya melibatkan satu mata pelajaran saja, sedangkan interdisipliner tidak menggunakan mata pelajaran sama sekali",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Interdisipliner melarang keterlibatan guru lebih dari satu orang dalam satu proyek",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Multidisipliner menghapus batas seluruh disiplin ilmu, sedangkan interdisipliner memisahkan bab buku paket",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Keduanya melarang penggunaan data kuantitatif dalam pemecahan masalah sosial",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Multidisipliner membahas tema yang sama dari sudut pandang tiap mata pelajaran secara paralel/terpisah",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Multidisipliner = beberapa disiplin bekerja paralel berdampingan pada 1 tema; Interdisipliner = konsep/metode lintas disiplin disintesis terpadu menghasilkan perspektif baru; Transdisipliner = berangkat dari masalah dunia nyata melampaui sekat disiplin.",
      "tip": "Multi = paralel berdampingan; Inter = terpadu/sintesis antardisiplin; Trans = berangkat dari masalah nyata melampaui batas mapel."
    },
    {
      "code": "SKB26B-GURU-011",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 6 - Konsep Terkait Disiplin: Transfer Positif vs Transfer Negatif",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang siswa yang terbiasa melihat aturan bahwa 'perkalian dua bilangan bulat positif selalu menghasilkan bilangan lebih besar' kemudian keliru menyimpulkan bahwa 10 × 0,5 hasilnya pasti lebih besar dari 10. Dalam psikologi pembelajaran konsep, fenomena terhambatnya penguasaan materi baru oleh kebiasaan aturan lama tersebut disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Transfer negatif atau interferensi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Retensi jangka panjang sempurna",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Akomodasi berhasil",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Transfer positif jauh (far positive transfer)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Penguatan intrinsik otonom",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Transfer negatif terjadi ketika skema atau aturan yang sah pada konteks sebelumnya diterapkan secara tidak tepat pada konteks baru sehingga mengganggu pemahaman (misal generalisasi sifat bilangan bulat ke pecahan/desimal).",
      "tip": "Aturan lama menghambat/menyesatkan materi baru = Transfer Negatif."
    },
    {
      "code": "SKB26B-GURU-012",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 6 - Konsep Terkait Disiplin: Near Transfer vs Far Transfer",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Ketika peserta didik mampu menerapkan prinsip logika proporsi yang dipelajari pada mata pelajaran Matematika untuk menganalisis efektivitas perbandingan anggaran dan dampak sosial pada proyek kewirausahaan masyarakat, kemampuan ini mencerminkan ...",
      "options": [
        {
          "id": "A",
          "text": "Hafalan mekanis permukaan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Transfer jauh (far transfer)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Asimilasi refleksif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Transfer negatif proaktif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Transfer dekat (near transfer)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Near transfer adalah penerapan keterampilan pada konteks yang sangat mirip dengan latihan awal; Far transfer adalah penerapan prinsip mendalam pada domain/konteks baru yang permukaannya sangat berbeda (ciri keberhasilan Deep Learning).",
      "tip": "Konteks mirip latihan = Near Transfer; Konteks/domain sangat berbeda = Far Transfer."
    },
    {
      "code": "SKB26B-GURU-013",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 1-6 - Literasi Membaca: Membedakan Fakta, Opini, dan Inferensi",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam pembelajaran analisis teks berita/ilmiah, pernyataan yang dapat diverifikasi kebenarannya secara objektif lewat data pengamatan dibandingkan kesimpulan logis tak tersurat yang ditarik dari petunjuk teks secara berturut-turut disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Hoaks dan plagiarisme",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Definisi dan parafrase harfiah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Fakta dan juga inferensi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Opini dan asumsi liar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Fakta dan opini subjektif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Fakta = pernyataan objektif dapat diverifikasi; Opini = penilaian/sikap subjektif; Inferensi = kesimpulan logis berbasis bukti/petunjuk tersirat dalam teks.",
      "tip": "Objektif terverifikasi = Fakta; Penilaian subjektif = Opini; Simpulan logis berbasis petunjuk = Inferensi."
    },
    {
      "code": "SKB26B-GURU-014",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 1-6 - Numerasi Dasar Guru: Membedakan Korelasi dan Kausalitas",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Data survei menunjukkan bahwa di sebuah kota, penjualan es krim meningkat bersamaan dengan meningkatnya jumlah orang berenang di pantai selama bulan kemarau. Jika siswa menyimpulkan bahwa 'membeli es krim menyebabkan orang pergi berenang', kekeliruan penalaran data yang perlu diluruskan guru adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Kesalahan menghitung rata-rata aritmetika dari data kontinu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kesalahan mengonversi satuan suhu Celsius ke Kelvin",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kegagalan membaca sumbu horizontal pada diagram lingkaran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Menyamakan korelasi dengan kausalitas serta mengabaikan variabel perancu/ketiga",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Penggunaan sampel acak yang terlalu besar pada survei kota",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Korelasi tidak otomatis berarti sebab-akibat (correlation does not imply causation); variabel ketiga (confounding variable: cuaca panas) menjadi penyebab bersama kedua tren tersebut.",
      "tip": "Dua tren naik bersamaan != sebab-akibat -> cek variabel ketiga (confounding variable)."
    },
    {
      "code": "SKB26B-GURU-015",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 1-6 - Struktur Kurikulum Merdeka: CP, TP, dan ATP",
      "regulationRef": "KepmenPANRB No. 674/2026; Permendikbudristek No. 12/2024",
      "difficulty": "HOTS",
      "stem": "Hubungan hierarkis yang benar antara Capaian Pembelajaran (CP), Tujuan Pembelajaran (TP), dan Alur Tujuan Pembelajaran (ATP) dalam perencanaan kurikulum di satuan pendidikan adalah ...",
      "options": [
        {
          "id": "A",
          "text": "ATP hanya berisi daftar judul bab buku teks tanpa urutan kompetensi yang harus dicapai",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "TP merupakan dokumen tahunan nasional yang lebih luas cakupannya dibandingkan CP",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "CP ditetapkan sendiri oleh masing-masing guru kelas setiap minggu berdasarkan buku paket",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "ATP ditetapkan baku secara seragam oleh pusat tanpa boleh disesuaikan sekolah, lalu diturunkan menjadi CP",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "CP ditetapkan pemerintah per fase sebagai kompetensi akhir; guru merumuskan TP dari analisis CP",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Pemerintah menetapkan CP per fase (A–F); pendidik/satuan pendidikan memiliki fleksibilitas menganalisis CP menjadi TP lalu merangkainya menjadi ATP sepanjang fase sesuai konteks murid.",
      "tip": "Urutan resmi: CP (ditetapkan pusat per fase) -> dirumuskan jadi TP -> diurutkan logis jadi ATP."
    },
    {
      "code": "SKB26B-GURU-016",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 7 - Teori Ausubel: Expository vs Comparative Advance Organizer",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "David Ausubel membagi advance organizer menjadi dua jenis utama. Jenis pengatur awal yang paling tepat digunakan guru apabila materi baru memiliki beberapa kemiripan dengan konsep yang sudah dikenal siswa sebelumnya (misalnya membandingkan sistem pernapasan ikan dan manusia) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Comparative advance organizer",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Random visual distractor",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Summative organizer",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Expository advance organizer",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Behavioral extinction cue",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Expository organizer digunakan bila materi benar-benar baru/belum familiar bagi siswa (memberi kerangka konseptual dasar); Comparative organizer digunakan bila materi baru terkait dengan pengetahuan lama agar siswa membedakan persamaan dan perbedaannya.",
      "tip": "Materi benar-benar baru = Expository Organizer; Materi mirip konsep lama = Comparative Organizer."
    },
    {
      "code": "SKB26B-GURU-017",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 7 - Teori Belajar Humanistik (Carl Rogers & Arthur Combs)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut pendekatan teori belajar humanistik (Carl Rogers), peran utama guru sebagai fasilitator belajar yang memanusiakan manusia bertumpu pada tiga sikap inti, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Kontrol ketat, pemberian hukuman segera, dan keseragaman respons siswa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Keaslian/ketulusan, penerimaan positif tanpa syarat (prizing/acceptance), dan pemahaman empatik",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Otoritas mutlak guru, jarak emosional dingin, dan persaingan peringkat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Penyerahan seluruh tugas tanpa bimbingan dan tanpa kriteria tujuan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Penyajian stimulus berulang, latihan mekanis, dan pengukuran skor semata",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Carl Rogers menekankan pembelajaran bermakna pribadi (significant/experiential learning) tumbuh dalam relasi fasilitatif yang tulus (congruence/genuineness), menerima dan menghargai murid (unconditional positive regard), dan berempati mendalam.",
      "tip": "3 Sikap Fasilitator Humanistik Carl Rogers: Tulus/Autentik + Menerima/Menghargai + Empati."
    },
    {
      "code": "SKB26B-GURU-018",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 8 - Teori Belajar Gagne: Kondisi Internal vs Kondisi Eksternal Belajar",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam buku 'The Conditions of Learning', Robert Gagne menekankan bahwa keberhasilan belajar ditentukan oleh interaksi kondisi internal dan kondisi eksternal. Contoh yang termasuk kondisi INTERNAL belajar peserta didik adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Ketersediaan perangkat laboratorium dan akses internet sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Jadwal pelajaran yang disusun oleh wakil kepala bidang kurikulum",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Penguasaan prasyarat, strategi kognitif, dan motivasi belajar siswa",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Pengaturan pencahayaan ruang kelas, media visual, dan suara guru",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Urutan penyajian materi dan pemberian umpan balik oleh guru",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Kondisi internal (Gagne) berada di dalam diri pebelajar (prasyarat kognitif yang sudah tersimpan, kesiapan mental, motivasi); kondisi eksternal adalah rancangan lingkungan/peristiwa instruksional yang diatur guru dari luar.",
      "tip": "Gagne: Internal = dalam diri murid (prasyarat, motivasi); Eksternal = rancangan instruksional guru/lingkungan."
    },
    {
      "code": "SKB26B-GURU-019",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 8 - Teori Belajar Gagne: Fase Pemberian Bimbingan Belajar (Event ke-5)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Pada 9 Peristiwa Instruksional Robert Gagne, tindakan guru menyediakan analogi, studi kasus contoh, peta konsep, dan pertanyaan penuntun tepat setelah menyajikan materi baru merupakan implementasi peristiwa ke-5, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Menilai kinerja akhir (assessing performance)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menyampaikan tujuan (informing learners of objectives)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Memunculkan kinerja mandiri (eliciting performance)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Memberi bimbingan belajar kepada siswa",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Menarik perhatian (gaining attention)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Urutan tengah Gagne: (4) Present the content -> (5) Provide learning guidance (analogi, contoh, scaffolding, mnemonik) -> (6) Elicit performance (siswa berlatih).",
      "tip": "Gagne Event 4–6: Sajikan Materi (4) -> Bimbingan/Scaffolding (5) -> Latihan/Unjuk Kerja (6)."
    },
    {
      "code": "SKB26B-GURU-020",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 9 - Teori Belajar Piaget: Konsep Ekuilibrasi (Equilibration)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut Jean Piaget, mekanisme pendorong utama perkembangan kognitif yang terjadi ketika siswa mengalami ketidakseimbangan kognitif (disequilibrium) saat bertemu informasi baru yang bertentangan dengan skema lamanya, lalu menyeimbangkannya kembali melalui asimilasi dan akomodasi disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Extinction (pemadaman)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Habitual conditioning",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Operant shaping",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Rote rehearsal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Ekuilibrasi (equilibration)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Bagi Piaget, disekuilibrium (konflik kognitif ringan) adalah motor penggerak belajar; upaya pikiran mencapai keseimbangan baru pada tingkat lebih tinggi disebut ekuilibrasi.",
      "tip": "Disekuilibrium -> Asimilasi/Akomodasi -> Keseimbangan baru lebih matang = Ekuilibrasi (Piaget)."
    },
    {
      "code": "SKB26B-GURU-021",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 9 - Teori Piaget: Kemampuan Reversibilitas & Seriasi (Operasional Konkret)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Siswa SD kelas 4 mampu mengurutkan 8 batang kayu dari yang terpendek hingga terpanjang sekaligus memahami bahwa operasi 5 + 3 = 8 dapat dibalik menjadi 8 − 3 = 5. Dua kemampuan kognitif tahap Operasional Konkret Piaget yang tampak pada siswa tersebut secara berturut-turut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Seriasi (seriation) dan reversibilitas",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Penalaran hipotetis abstrak dan metakognisi pascaformal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Egosentrisme dan animisme",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Sentralisasi dan penalaran transduktif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Permanensi objek dan refleks sirkuler",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Ciri penting tahap Operasional Konkret (7–11 thn): konservasi, klasifikasi hierarkis, seriasi (mengurutkan berdasar dimensi seperti panjang/berat), transitivitas (A>B dan B>C maka A>C), serta reversibilitas (membalik proses mental).",
      "tip": "Operasional Konkret Piaget: Konservasi + Seriasi (urutkan) + Transitivitas + Reversibilitas (bisa dibalik)."
    },
    {
      "code": "SKB26B-GURU-022",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 9 - Teori Piaget: Ciri Egosentrisme Kognitif Tahap Praoperasional",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam eksperimen 'Tiga Gunung' (Three Mountains Task) Jean Piaget, anak usia 4–5 tahun cenderung memilih gambar pemandangan dari sudut pandangnya sendiri ketika ditanya apa yang dilihat boneka yang duduk di seberangnya. Fenomena kognitif ini menggambarkan ...",
      "options": [
        {
          "id": "A",
          "text": "Kemampuan penalaran operasional formal yang sudah matang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Egosentrisme kognitif terkait keterbatasan sudut pandang",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Sifat egois dan kurangnya pendidikan sopan santun dari keluarga",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Penguasaan penuh hukum konservasi volume",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Hambatan penglihatan permanen (low vision)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Egosentrisme dalam teori Piaget bersifat kognitif (belum mampu melakukan decentration untuk membayangkan perspektif orang lain), bukan penilaian moral bahwa anak bersikap pelit atau nakal.",
      "tip": "Egosentrisme Piaget = keterbatasan perspektif kognitif usia praoperasional (bukan sifat nakal/egois!)."
    },
    {
      "code": "SKB26B-GURU-023",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 10 - Karakteristik ABK: Pendidikan Inklusif vs Integrasi vs Segregasi",
      "regulationRef": "KepmenPANRB No. 674/2026; PP No. 13/2020",
      "difficulty": "HOTS",
      "stem": "Perbedaan mendasar antara model Pendidikan Inklusif dengan model Integrasi tradisional bagi peserta didik penyandang disabilitas adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Pendidikan inklusif menghapus seluruh target pembelajaran akademik bagi semua siswa di kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Integrasi tradisional memberikan PPI bagi semua siswa, sedangkan pendidikan inklusif melarang PPI",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Pada pendidikan inklusif, sistem sekolah, kurikulum, metode, dan lingkungan belajar disesuaikan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Tidak ada perbedaan konseptual antara segregasi, integrasi, dan inklusi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pendidikan inklusif menempatkan semua ABK di sekolah terpisah (SLB) tanpa interaksi dengan anak reguler",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Segregasi = sekolah terpisah (khusus); Integrasi = masuk sekolah reguler tapi anak harus menyesuaikan diri dengan sistem; Inklusi = sistem sekolah yang beradaptasi secara fleksibel menyambut seluruh keragaman anak.",
      "tip": "Inklusi = SISTEM menyesuaikan kebutuhan anak (ramah semua); Integrasi = ANAK dipaksa menyesuaikan sistem."
    },
    {
      "code": "SKB26B-GURU-024",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 10 - Karakteristik ABK: Hambatan Intelektual (Tunagrahita) & Fokus Pembelajaran",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam menyusun layanan pendidikan bagi peserta didik dengan hambatan intelektual ringan-sedang di kelas inklusif, penekanan paling esensial selain penguatan literasi-numerasi fungsional dasar adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Penilaian berbasis persaingan peringkat kelas secara terbuka",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Pembelajaran berbasis ceramah panjang tanpa benda nyata atau contoh visual",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Materi teoretis abstrak tingkat tinggi dalam tempo sangat cepat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Keterampilan adaptif dan kecakapan hidup sehari-hari melalui instruksi konkret",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Pengisolasian siswa dari seluruh kegiatan sosial bersama teman sebayanya",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Peserta didik dengan hambatan intelektual sangat terbantu oleh task analysis (memecah tugas menjadi langkah kecil konkret), pengulangan kontekstual, dan fokus pada keterampilan fungsional-adaptif sehari-hari.",
      "tip": "Hambatan intelektual = task analysis (langkah kecil konkret) + keterampilan fungsional/adaptif."
    },
    {
      "code": "SKB26B-GURU-025",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 10 - Karakteristik ABK: Slow Learner vs Kesulitan Belajar Spesifik",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Perbedaan diagnostik utama antara peserta didik lamban belajar (slow learner) dan peserta didik dengan kesulitan belajar spesifik (seperti disleksia) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Slow learner tidak dapat belajar di sekolah reguler sama sekali",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Keduanya sama-sama memiliki IQ sangat tinggi di atas 130",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kesulitan belajar spesifik selalu disebabkan oleh kemalasan dan kurangnya perhatian orang tua",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Slow learner hanya kesulitan membaca saja, sedangkan disleksia kesulitan pada semua bidang termasuk olahraga",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kecepatan belajar dan intelektual sedikit bawah rata-rata lintas mata pelajaran",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Memahami perbedaan ini mencegah salah intervensi: slow learner membutuhkan waktu lebih panjang, contoh konkret, dan pengulangan lintas mapel; siswa disleksia/diskalkulia punya potensi kognitif normal/tinggi dan membutuhkan akomodasi akses khusus pada area spesifiknya.",
      "tip": "Slow learner = lambat merata lintas mapel (borderline); Kesulitan belajar spesifik = kognitif normal/tinggi, hambatan terlokalisasi (baca/tulis/hitung)."
    },
    {
      "code": "SKB26B-GURU-026",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 10 - Karakteristik ABK: Peran Guru Pembimbing Khusus (GPK) & ULD",
      "regulationRef": "KepmenPANRB No. 674/2026; PP No. 13/2020",
      "difficulty": "HOTS",
      "stem": "Sesuai PP Nomor 13 Tahun 2020, pemerintah daerah wajib membentuk lembaga yang berfungsi mendukung sekolah reguler dalam identifikasi, asesmen, penyediaan layanan intervensi, dan pendampingan guru bagi peserta didik penyandang disabilitas, yang disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Unit Layanan Disabilitas pendidikan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Badan Kepegawaian Daerah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Dewan Akreditasi Sekolah Dasar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Komite Pengawas Ujian Nasional",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Forum Musyawarah Kepala Sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "PP No. 13 Tahun 2020 Pasal 5–8 memandatkan pembentukan Unit Layanan Disabilitas (ULD) di pemerintah daerah untuk memfasilitasi asesmen, penyediaan Guru Pembimbing Khusus (GPK), media adaptif, dan peningkatan kapasitas guru inklusif.",
      "tip": "PP 13/2020 -> Unit Layanan Disabilitas (ULD) = pusat dukungan asesmen & GPK bagi sekolah inklusif."
    },
    {
      "code": "SKB26B-GURU-027",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 11 - Tahapan Perkembangan: Zona Perkembangan Proksimal & Private Speech Vygotsky",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang siswa kelas 2 SD tampak bergumam pelan berbicara kepada dirinya sendiri ('pertama tulis dulu angkanya, lalu kurangkan bagian satuan...') saat menyelesaikan soal. Menurut Lev Vygotsky, perilaku 'private speech' tersebut berfungsi sebagai ...",
      "options": [
        {
          "id": "A",
          "text": "Kebiasaan mengganggu teman sehingga harus dikenai sanksi disiplin",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Alat regulasi diri kognitif yang positif untuk memandu pikiran",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Bukti bahwa siswa tidak memahami instruksi guru sama sekali",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Indikasi gangguan kesehatan mental serius yang menghambat belajar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Tanda ketidakdewasaan egosentris yang harus segera dilarang guru agar kelas sunyi mutlak",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Berbeda dengan Piaget yang melihatnya sebagai egocentric speech, Vygotsky memandang private speech sebagai jembatan kognitif krusial bagi regulasi diri yang kelak berkembang menjadi inner speech (pikiran verbal dalam hati).",
      "tip": "Vygotsky: Private speech (bergumam pandu diri) = alat regulasi diri positif -> berkembang jadi inner speech."
    },
    {
      "code": "SKB26B-GURU-028",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 11 - Perkembangan Bahasa & Literasi Awal (Usia Dini - SD)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Kemampuan dasar mendengar, mengenali, dan memanipulasi bunyi-bunyi terkecil dalam bahasa lisan (seperti membedakan bunyi /b/ dan /p/ atau merangkai bunyi suku kata) yang menjadi prediktor terkuat keberhasilan belajar membaca permulaan disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Penguasaan kosakata asing akademik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kemampuan menulis esai argumentatif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Kesadaran fonemik / fonologis",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Kecepatan mengetik sepuluh jari",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Hafalan tata bahasa baku tingkat lanjut",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Riset ilmu membaca (Science of Reading) membuktikan kesadaran fonologis/fonemik dan fonik (hubungan huruf–bunyi) adalah fondasi kunci kelancaran membaca permulaan.",
      "tip": "Fondasi membaca permulaan = kesadaran fonologis/fonemik + fonik (hubungan bunyi dan huruf)."
    },
    {
      "code": "SKB26B-GURU-029",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 11 - Perkembangan Sosial-Emosional: 5 Kompetensi Inti CASEL (PSE)",
      "regulationRef": "KepmenPANRB No. 674/2026; Pembelajaran Sosial Emosional (PSE) Kemendikdasmen",
      "difficulty": "HOTS",
      "stem": "Dalam kerangka Pembelajaran Sosial dan Emosional (PSE) berdasarkan CASEL yang terintegrasi dalam penguatan kompetensi guru Indonesia, lima kompetensi sosial-emosional inti meliputi ...",
      "options": [
        {
          "id": "A",
          "text": "Perhatian, relevansi, kepercayaan diri, kepuasan, dan retensi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Mengingat, memahami, menerapkan, menganalisis, dan mengevaluasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Otonomi, kompetensi, keterhubungan, kreativitas, dan hafalan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Kesadaran diri, manajemen diri, kesadaran sosial, keterampilan berelasi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Integritas, kerja sama, komunikasi, pelayanan publik, dan mengelola perubahan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Lima kompetensi inti CASEL (PSE): (1) Self-awareness, (2) Self-management, (3) Social awareness, (4) Relationship skills, dan (5) Responsible decision-making.",
      "tip": "Hafal 5 Kompetensi CASEL (PSE): Kesadaran Diri, Manajemen Diri, Kesadaran Sosial, Keterampilan Berelasi, Pengambilan Keputusan Bertanggung Jawab."
    },
    {
      "code": "SKB26B-GURU-030",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 11 - Teori Ekologi Perkembangan Bronfenbrenner",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut teori sistem ekologi Urie Bronfenbrenner, interaksi langsung antara keluarga (orang tua) dan sekolah (guru) yang secara bersama-sama memengaruhi perkembangan anak (misalnya melalui komunikasi aktif wali kelas dan orang tua) berada pada lapisan sistem ...",
      "options": [
        {
          "id": "A",
          "text": "Eksosistem (lingkungan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Makrosistem (nilai budaya dan ideologi nasional)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Mikrosistem tunggal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Kronosistem (perubahan dimensi waktu historis)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Mesosistem atau hubungan antar-mikrosistem",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Lima lapisan Bronfenbrenner: Mikrosistem (interaksi langsung: keluarga, sekolah, teman), Mesosistem (relasi ANTAR-mikrosistem: hubungan orang tua–guru), Eksosistem (tak langsung: kantor orang tua/kebijakan pemda), Makrosistem (budaya/hukum), Kronosistem (perubahan lintas waktu).",
      "tip": "Bronfenbrenner: Hubungan Keluarga <-> Sekolah = MESOSISTEM!"
    },
    {
      "code": "SKB26B-GURU-031",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 12 - Taksonomi Bloom Revisi: Identifikasi Tepat Level C1 vs C2",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Perhatikan dua indikator berikut: (1) Siswa menyebutkan tiga jenis batuan penyusun kerak bumi; (2) Siswa menjelaskan dengan bahasanya sendiri mengapa batuan sedimen sering mengandung fosil dibandingkan batuan beku. Secara berturut-turut, level kognitif Bloom Revisi untuk indikator (1) dan (2) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "C1 (Mengingat) dan C2 (Memahami)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "C2 (Memahami) dan C3 (Menerapkan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "C2 (Memahami) dan C6 (Mencipta)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "C3 (Menerapkan) dan C5 (Mengevaluasi)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "C1 (Mengingat) dan C4 (Menganalisis)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Menyebutkan daftar fakta yang tersimpan di ingatan = C1 (Remembering); menjelaskan/memparafrasekan/memberi contoh atau menginterpretasi makna dengan kata sendiri = C2 (Understanding).",
      "tip": "Menyebutkan = C1; Menjelaskan dengan bahasa sendiri/merangkum/mengklasifikasi = C2."
    },
    {
      "code": "SKB26B-GURU-032",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 12 - Taksonomi Bloom Revisi: Kata Kerja Operasional C4 (Menganalisis)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam Taksonomi Bloom Revisi (Anderson & Krathwohl), tiga subproses kognitif spesifik yang menyusun kategori Menganalisis (C4) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memeriksa (checking) dan mengkritik (critiquing)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Membedakan, mengorganisasikan, dan menemukan sudut pandang",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Merumuskan (generating), merencanakan (planning), dan memproduksi (producing)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mengeksekusi (executing) dan mengimplementasikan (implementing)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Mengenali (recognizing) dan mengingat kembali (recalling)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Subproses Bloom Revisi: C1 (recognizing, recalling); C3 (executing, implementing); C4 (differentiating, organizing, attributing); C5 (checking, critiquing); C6 (generating, planning, producing).",
      "tip": "Subproses HOTS Bloom Revisi: C4 (bedakan, organisasikan, atribusi) | C5 (cek, kritik) | C6 (hasilkan, rencanakan, produksi)."
    },
    {
      "code": "SKB26B-GURU-033",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 12 - Taksonomi Bloom Revisi: Matriks 2 Dimensi (Pengetahuan × Proses Kognitif)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Keunggulan utama tabel Taksonomi Bloom Revisi (Anderson & Krathwohl) berbentuk matriks dua dimensi adalah memampukan guru memetakan setiap tujuan pembelajaran secara presisi sebagai perpotongan antara ...",
      "options": [
        {
          "id": "A",
          "text": "Dimensi Kehadiran dan Dimensi Penghasilan Orang Tua",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Dimensi Gaya Belajar dan Dimensi Nilai Rapor Akhir",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Dimensi Pengetahuan dan Dimensi Proses Kognitif (C1–C6)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Dimensi Usia Siswa dan Dimensi Jumlah Jam Pelajaran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Dimensi Afektif dan Dimensi Sarana Prasarana Sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Bloom Revisi memisahkan kata benda (Dimensi Pengetahuan: Faktual–Metakognitif) dan kata kerja (Dimensi Proses Kognitif: C1–C6) dalam matriks 4×6 untuk menyelaraskan tujuan, pengajaran, dan asesmen.",
      "tip": "Matriks Bloom Revisi = 4 Dimensi Pengetahuan (kata benda) × 6 Proses Kognitif (kata kerja)."
    },
    {
      "code": "SKB26B-GURU-034",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 14 - Teori Belajar Konstruktivisme Sosial vs Behaviorisme",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Salah satu kritik pedagogis utama terhadap penerapan behaviorisme murni (stimulus–respons–penguatan mekanis) apabila dijadikan satu-satunya pendekatan di kelas adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Tidak dapat digunakan sama sekali untuk melatih kebiasaan rutin dasar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Mengharuskan diskusi kelompok terbuka sepanjang jam pelajaran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Terlalu banyak memberi kebebasan eksplorasi tanpa tujuan terukur",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Kurang memperhatikan berpikir tingkat tinggi dan makna",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Mengabaikan sepenuhnya pemberian penguatan atau umpan balik eksternal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Behaviorisme efektif untuk pembentukan rutinitas dasar/otomatisasi respons sederhana, tetapi tidak memadai sendiri untuk membangun pemahaman konseptual mendalam, berpikir kritis, dan motivasi intrinsik.",
      "tip": "Kenali kekuatan & batas tiap teori: Behaviorisme (rutinitas/habit dasar) vs Kognitivisme/Konstruktivisme (pemahaman & HOTS)."
    },
    {
      "code": "SKB26B-GURU-035",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 14 - Teori Belajar Eksperiensial David Kolb (Experiential Learning Cycle)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam siklus Belajar Berbasis Pengalaman (Experiential Learning Cycle) David Kolb, urutan empat tahapan yang dilalui peserta didik agar pengalaman nyata berubah menjadi pemahaman konseptual dan tindakan baru adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Observasi Reflektif -> Eksperimen Aktif -> Pengalaman Konkret -> Konseptualisasi Abstrak",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Eksperimen Aktif -> Observasi Reflektif -> Pengalaman Konkret -> Penilaian Sumatif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Konseptualisasi Abstrak -> Hafalan Mekanis -> Ujian Akhir -> Pengalaman Konkret",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Stimulasi -> Diskriminasi -> Generalisasi -> Hukuman",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pengalaman Konkret -> Observasi Reflektif -> Konseptualisasi Abstrak -> Eksperimen Aktif",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Siklus 4 tahap Kolb: (1) Concrete Experience (mengalami), (2) Reflective Observation (merefleksikan), (3) Abstract Conceptualization (menyimpulkan konsep/teori), dan (4) Active Experimentation (menerapkan/menguji di situasi baru).",
      "tip": "Siklus Kolb: Alami (CE) -> Refleksi (RO) -> Konseptualisasi (AC) -> Uji/Terapkan Baru (AE)."
    },
    {
      "code": "SKB26B-GURU-036",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 13 - Profil Pelajar Pancasila: Elemen Dimensi Berkebinekaan Global",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Peserta didik yang mampu mengenal dan menghargai budaya daerahnya sendiri sekaligus terbuka berinteraksi secara santun dan berkeadilan sosial dengan budaya bangsa lain tanpa kehilangan jati diri keindonesiaan mencerminkan dimensi Profil Pelajar Pancasila ...",
      "options": [
        {
          "id": "A",
          "text": "Berkebinekaan global",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Kreatif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Bergotong royong",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mandiri",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Bernalar kritis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Dimensi Berkebinekaan Global mencakup 4 elemen: mengenal dan menghargai budaya, komunikasi dan interaksi antarbudaya, refleksi dan tanggung jawab terhadap pengalaman kebinekaan, serta berkeadilan sosial.",
      "tip": "Hargai budaya sendiri + terbuka berinteraksi lintas budaya secara adil = Berkebinekaan Global."
    },
    {
      "code": "SKB26B-GURU-037",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 13 - Kerangka Pembelajaran Mendalam: 3 Prinsip & 4 Kerangka Pembelajaran",
      "regulationRef": "KepmenPANRB No. 674/2026; Kerangka Pembelajaran Mendalam Kemendikdasmen 2025/2026",
      "difficulty": "HOTS",
      "stem": "Dalam kerangka Pembelajaran Mendalam (Deep Learning) Kemendikdasmen, tiga prinsip utama pembelajaran adalah Berkesadaran (mindful), Bermakna (meaningful), dan Menggembirakan (joyful), yang diwujudkan melalui empat elemen kerangka pembelajaran, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Ceramah klasikal, buku paket tunggal, ujian pilihan ganda, dan peringkat kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Praktik pedagogis, kemitraan pembelajaran, lingkungan pembelajaran, dan pemanfaatan digital",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Hafalan rumus, latihan soal rutin, remedial seragam, dan tugas menyalin",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Pengadaan gedung, pembelian proyektor, pemasangan spanduk, dan lomba antarkelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Administrasi modul, presensi harian, rapat komite, dan seragam sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Empat elemen kerangka ekosistem Pembelajaran Mendalam Kemendikdasmen: (1) Praktik Pedagogis, (2) Kemitraan Pembelajaran, (3) Lingkungan Pembelajaran, dan (4) Pemanfaatan Digital.",
      "tip": "4 Kerangka Deep Learning Kemendikdasmen: Praktik Pedagogis + Kemitraan + Lingkungan Belajar + Pemanfaatan Digital."
    },
    {
      "code": "SKB26B-GURU-038",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 15 - Learning Objective: Prinsip SMART dalam Perumusan Tujuan",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam merumuskan tujuan pembelajaran dan target intervensi belajar (termasuk pada PPI/IEP), kriteria SMART merupakan singkatan dari ...",
      "options": [
        {
          "id": "A",
          "text": "Subjective, Moderate, Abstract, Random, Theoretical",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Standard, Mandatory, Academic, Ranked, Timed",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Specific, Measurable, Achievable, Relevant, Time-bound",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Structured, Manual, Active, Repetitive, Traditional",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Simple, Memorizable, Automatic, Rigid, Tested",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tujuan SMART memastikan kejelasan fokus (Specific), keterukuran bukti (Measurable), realisme capaian sesuai kesiapan (Achievable), keselarasan kurikulum/kebutuhan murid (Relevant), dan batas waktu jelas (Time-bound).",
      "tip": "SMART = Specific, Measurable, Achievable, Relevant, Time-bound."
    },
    {
      "code": "SKB26B-GURU-039",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 15 - Keselarasan Konstruktif (Constructive Alignment - John Biggs)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Konsep Constructive Alignment (keselarasan konstruktif) yang dirumuskan oleh John Biggs mengharuskan kesesuaian erat dan konsisten antara tiga komponen utama pembelajaran, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Jumlah guru di sekolah, rasio ruang kelas, dan kalender hari libur",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Jenis gawai siswa, kecepatan internet rumah, dan warna sampul modul",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Nilai rapor tahun lalu, minat pribadi guru, dan jadwal kegiatan ekstrakurikuler",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Tujuan pembelajaran (intended learning outcomes), aktivitas belajar-mengajar, dan tugas asesmen",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Jumlah halaman buku teks, durasi istirahat, dan tata letak papan tulis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Biggs menegaskan belajar mendalam terjadi ketika tujuan pembelajaran, aktivitas yang dilakukan siswa, dan instrumen asesmen menyasar kata kerja kognitif yang sama secara selaras.",
      "tip": "Constructive Alignment (Biggs) = Tujuan <-> Aktivitas Belajar <-> Asesmen wajib 100% selaras!"
    },
    {
      "code": "SKB26B-GURU-040",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 16 - IEP: Modifikasi vs Akomodasi bagi Peserta Didik Disabilitas",
      "regulationRef": "KepmenPANRB No. 674/2026; PP No. 13/2020",
      "difficulty": "HOTS",
      "stem": "Perbedaan konseptual penting antara 'Akomodasi' dan 'Modifikasi' kurikulum dalam penyusunan layanan pendidikan inklusif/PPI adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Akomodasi hanya berlaku bagi siswa cerdas istimewa, sedangkan modifikasi hanya untuk siswa reguler",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Akomodasi menurunkan seluruh standar kelulusan, sedangkan modifikasi hanya mengganti posisi tempat duduk",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Keduanya memiliki makna persis sama dan tidak memiliki implikasi berbeda pada penilaian",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Modifikasi melarang penggunaan alat bantu visual, sedangkan akomodasi melarang tambahan waktu secara terukur dan akuntabel",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Akomodasi mengubah CARA siswa mengakses pembelajaran atau menunjukkan pemahaman tanpa menurunkan standar capaian inti",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Membedakan Akomodasi (ubah akses/media/waktu/format respon, target CP tetap — misal huruf besar bagi low vision) dan Modifikasi (sesuaikan target/indikator CP dalam PPI — misal bagi hambatan intelektual sedang) sangat penting dalam SKB inklusi.",
      "tip": "Akomodasi = ubah CARA akses (target tetap); Modifikasi = sesuaikan TARGET/materi dalam PPI."
    },
    {
      "code": "SKB26B-GURU-041",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 16 - Differentiated Learning: Flexible Grouping vs Tracking Permanen",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam pembelajaran berdiferensiasi (Tomlinson), mengapa pengelompokan siswa wajib bersifat fleksibel (flexible grouping) dan bukan pengelompokan permanen berdasarkan kemampuan (ability tracking)?",
      "options": [
        {
          "id": "A",
          "text": "Karena kesiapan dan minat siswa berbeda-beda pada tiap topik dan terus berkembang",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Karena dalam pembelajaran berdiferensiasi seluruh siswa dilarang bekerja dalam kelompok",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Karena pengelompokan permanen membuat guru terlalu banyak menyiapkan variasi bahan ajar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Karena pengelompokan fleksibel dilakukan dengan mengundi acak tanpa pernah melihat hasil asesmen",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Karena siswa hanya boleh bekerja sama dengan sahabat dekat yang sama sepanjang tahun",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Flexible grouping menyesuaikan komposisi kelompok secara dinamis (homogen sementara saat penguatan prasyarat tertentu, heterogen saat kolaborasi proyek) sesuai tujuan dan data asesmen terkini.",
      "tip": "Diferensiasi = Flexible Grouping (dinamis sesuai topik & asesmen), BUKAN tracking kaku permanen."
    },
    {
      "code": "SKB26B-GURU-042",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 24 - Desain Pembelajaran: Model ASSURE (Smaldino dkk.)",
      "regulationRef": "KepmenPANRB No. 674/2026; Pengumuman Kemendikdasmen 26289/2026",
      "difficulty": "HOTS",
      "stem": "Model desain pembelajaran berbasis integrasi media dan teknologi ASSURE (Heinich, Molenda, Russell, & Smaldino) terdiri atas enam langkah berurutan, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Analyze budget -> Secure devices -> Setup Wi-Fi -> Update software -> Record attendance -> Export data",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Analyze learners -> State objectives -> Select methods/media/materials -> Utilize media/materials -> Require learner participation -> Evaluate and revise",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Arrange desks -> Select textbook -> Speak loudly -> Use projector -> Repeat drills -> Examine di lingkungan kerja tersebut",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Assess grades -> Summarize books -> Standardize tests -> Upload slides -> Rank students -> End semester",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Activate recall -> State rules -> Show answers -> Use punishment -> Reward winners -> Evaluate",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Model ASSURE sangat populer untuk merancang pembelajaran berbasis teknologi (relevan dengan tuntutan SKB Guru Kemendikdasmen 2026/2027): Analyze, State objectives, Select, Utilize, Require participation, Evaluate & revise.",
      "tip": "ASSURE = Analyze -> State objectives -> Select -> Utilize -> Require participation -> Evaluate & revise."
    },
    {
      "code": "SKB26B-GURU-043",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 24 - Desain Pembelajaran: Enam Sintaks Project-Based Learning (PjBL)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Urutan enam langkah sintaks Project-Based Learning (PjBL) yang baku (Lucas Educational Foundation / Kemendikbudristek) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Orientasi masalah -> Organisasi belajar -> Penyelidikan -> Presentasi -> Evaluasi proses",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menyusun jadwal -> Menguji hasil -> Pertanyaan mendasar -> Mendesain proyek -> Evaluasi -> Monitor",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Pertanyaan mendasar -> Desain proyek -> Jadwal -> Monitor -> Uji -> Evaluasi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Ceramah teori -> Pembuatan produk di rumah -> Pengumpulan akhir -> Pemberian angka -> Penutupan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Stimulasi -> Identifikasi masalah -> Pengumpulan data -> Pengolahan data -> Verifikasi -> Generalisasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Enam sintaks PjBL: (1) Pertanyaan mendasar, (2) Desain perencanaan proyek, (3) Penyusunan jadwal, (4) Monitoring kemajuan proyek, (5) Pengujian hasil, dan (6) Evaluasi pengalaman belajar.",
      "tip": "Bedakan 3 sintaks langganan SKB: PBL (5 tahap), PjBL (6 tahap: tanya mendasar->desain->jadwal->monitor->uji->evaluasi), Discovery (6 tahap)."
    },
    {
      "code": "SKB26B-GURU-044",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 24 - Desain Pembelajaran: Blended Learning (Model Station Rotation)",
      "regulationRef": "KepmenPANRB No. 674/2026; Pengumuman Kemendikdasmen 26289/2026",
      "difficulty": "HOTS",
      "stem": "Dalam pembelajaran bauran (blended learning) dengan keterbatasan jumlah perangkat komputer di kelas, model di mana siswa bergiliran berpindah antar-pos dalam satu jadwal (misal Pos 1: bimbingan langsung guru, Pos 2: praktik kolaboratif luring, Pos 3: eksplorasi modul/simulasi digital) disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Self-Blend Eksternal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Traditional Lecture Only",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Unstructured Open Lab",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Station Rotation (rotasi stasiun)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Full Virtual School",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Station Rotation (Horn & Staker) sangat ideal di sekolah Indonesia karena memaksimalkan perangkat digital terbatas secara bergilir sekaligus memberi ruang pendampingan intensif kelompok kecil oleh guru.",
      "tip": "Blended Learning dengan perangkat terbatas -> Station Rotation (pos guru + pos kolaborasi + pos digital bergilir)."
    },
    {
      "code": "SKB26B-GURU-045",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 24 - Desain Pembelajaran: Prinsip Gamifikasi Bermakna",
      "regulationRef": "KepmenPANRB No. 674/2026; Pengumuman Kemendikdasmen 26289/2026",
      "difficulty": "HOTS",
      "stem": "Penerapan elemen gim dalam konteks non-gim (gamification) pada pembelajaran berbasis teknologi akan berdampak positif jangka panjang pada mutu belajar apabila ...",
      "options": [
        {
          "id": "A",
          "text": "Gamifikasi menggantikan seluruh kegiatan membaca mendalam, diskusi, dan refleksi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menambahkan fitur poin dan lencana visual secara terpisah dari indikator ketercapaian tujuan belajar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hanya menonjolkan papan peringkat publik bagi tiga siswa tercepat sambil memajang nama siswa terbawah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Siswa diperbolehkan menebak jawaban secepat mungkin secara acak demi meraih poin kecepatan tertinggi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Elemen tantangan, level progres, dan umpan balik cepat dirancang menyatu dengan tujuan penguasaan kompetensi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Gamifikasi bermakna (meaningful gamification) menyelaraskan mekanisme tantangan/progres dengan penguasaan kompetensi dan umpan balik formatif, menghindari kecemasan kompetisi semu.",
      "tip": "Gamifikasi bermakna = selaras tujuan belajar + fokus progres penguasaan + umpan balik cepat."
    },
    {
      "code": "SKB26B-GURU-046",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 25 - Facilitating Learning: Lima Elemen Cooperative Learning (Johnson & Johnson)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut David dan Roger Johnson, kerja kelompok biasa baru benar-benar menjadi Pembelajaran Kooperatif (Cooperative Learning) yang efektif apabila memenuhi lima unsur dasar, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Ketergantungan positif, tanggung jawab individu, interaksi tatap muka promotif, keterampilan interpersonal/kelompok kecil",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Kebebasan mutlak tanpa tenggat, tanpa pembagian peran, dan tanpa umpan balik guru",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Pembagian tugas acak, penilaian satu nilai seragam tanpa cek individu, kompetisi antaranggota, dan kerja senyap",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Ketua kelompok mengerjakan mayoritas tugas, anggota lain menyalin, dan tidak ada refleksi tim",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pengelompokan permanen berdasar nilai tertinggi, ceramah guru, dan tes hafalan akhir",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Lima pilar Cooperative Learning (Johnson & Johnson — PIGS-F): Positive Interdependence, Individual Accountability, Group Processing, Social Skills, dan Face-to-Face Promotive Interaction.",
      "tip": "5 Unsur Cooperative Learning (Johnson & Johnson): Ketergantungan Positif, Akuntabilitas Individu, Interaksi Promotif, Keterampilan Sosial, Pemrosesan Kelompok."
    },
    {
      "code": "SKB26B-GURU-047",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 25 - Facilitating Learning: Teknik Scaffolding Bertahap (Gradual Release of Responsibility)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Model pelepasan tanggung jawab bertahap (Gradual Release of Responsibility — Fisher & Frey) yang memandu siswa dari pemula menuju kemandirian penuh mengikuti urutan empat fase terkenal, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "'You Do It Together' tanpa pemodelan awal maupun praktik mandiri",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "I Do It -> We Do It -> You Do Together -> You Alone",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "'We Do It' -> 'You Do It Alone' -> 'I Do It' -> 'Evaluasi Akhir'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "'I Do It' sepanjang semester tanpa pernah beralih ke 'You Do It'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "'You Do It Alone' -> 'I Do It' -> 'We Do It' -> 'You Do It Together'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Gradual Release of Responsibility (Pearson & Gallagher; Fisher & Frey): Fokus/Pemodelan (I do) -> Terbimbing (We do) -> Kolaborasi (You do together) -> Mandiri (You do alone).",
      "tip": "Hafal 4 tahap GRR: I Do (model) -> We Do (terbimbing) -> You Do Together (kolaborasi) -> You Do Alone (mandiri)."
    },
    {
      "code": "SKB26B-GURU-048",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 25 - Facilitating Learning: Model Kooperatif STAD (Slavin)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Ciri khas utama model pembelajaran kooperatif STAD (Student Teams-Achievement Divisions) yang dikembangkan Robert Slavin untuk memotivasi seluruh tingkat kemampuan siswa adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Pengelompokan siswa berkemampuan seragam untuk bersaing secara individual penuh",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Penghapusan seluruh kuis individu karena hanya menilai hasil kerja kelompok",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Skor peningkatan individu dibanding skor dasar untuk penghargaan tim",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Pembentukan kelompok ahli terpisah untuk membagi empat subbab bacaan berbeda",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Penilaian tim hanya berdasarkan nilai tertinggi satu anggota paling pintar di kelompok",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Dalam STAD (Slavin), setiap siswa (termasuk yang berkemampuan awal rendah) berpeluang sama menyumbang poin maksimal bagi timnya melalui skor peningkatan terhadap baseline pribadinya sendiri.",
      "tip": "Ciri khas STAD (Slavin) = tim heterogen + kuis individu + SKOR PENINGKATAN (improvement score) dibanding skor dasar."
    },
    {
      "code": "SKB26B-GURU-049",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 26 - Berpikir Kritis: Kesesatan Berpikir Hasty Generalization & Straw Man",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang siswa menyimpulkan bahwa 'semua pelajar di daerah X malas membaca' hanya karena ia melihat dua siswa dari daerah tersebut tidak membawa buku ke perpustakaan. Kesesatan penalaran yang dilakukan siswa tersebut adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Verifikasi empiris berulang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Deduksi silogisme yang sahih",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Penalaran analogis terkontrol",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Generalisasi tergesa-gesa (hasty)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Analisis komparatif berbasis sensus",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Hasty generalization menarik kesimpulan luas/universal berdasarkan bukti atau sampel yang terlalu sedikit dan tidak representatif—sangat penting dilatihkan dalam berpikir kritis dan anti-stereotip.",
      "tip": "Sampel terlalu sedikit langsung digeneralisasi ke 'semua' = Hasty Generalization."
    },
    {
      "code": "SKB26B-GURU-050",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 26 - Berpikir Kritis: Membedakan Berpikir Konvergen vs Divergen (Guilford)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut J.P. Guilford, perbedaan mendasar antara berpikir konvergen dan berpikir divergen dalam pembelajaran pemecahan masalah dan kreativitas adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Berpikir divergen hanya dipakai pada ujian pilihan ganda, sedangkan berpikir konvergen dipakai pada curah gagasan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Berpikir konvergen tidak membutuhkan logika, sedangkan berpikir divergen menolak kreativitas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Berpikir konvergen selalu menghasilkan banyak ide kreatif tak terbatas, sedangkan berpikir divergen hanya mencari satu angka",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Keduanya dilarang digunakan bersamaan dalam satu siklus pembelajaran proyek",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Berpikir konvergen memusat menggunakan logika untuk menemukan satu jawaban terbaik/benar yang paling tepat",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Pemecahan masalah kreatif memadukan keduanya: tahap awal memakai berpikir divergen (curah gagasan berbagai alternatif), lalu tahap seleksi memakai berpikir konvergen (mengevaluasi dan memilih solusi paling layak).",
      "tip": "Konvergen = mengerucut ke 1 solusi terbaik (logis-evaluatif); Divergen = menyebar cari banyak ide alternatif (kreatif)."
    },
    {
      "code": "SKB26B-GURU-051",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 26 - Berpikir Kritis: Menguji Bias Konfirmasi (Confirmation Bias)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Kecenderungan seseorang untuk hanya mencari, menafsirkan, dan mengingat informasi yang mendukung keyakinannya semula sambil mengabaikan bukti yang bertentangan disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Bias konfirmasi (confirmation bias)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Transfer belajar positif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Metakognisi reflektif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Objektivitas ilmiah (scientific objectivity)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Validitas konstruk",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Confirmation bias adalah hambatan besar berpikir kritis; guru melatih siswa melawannya dengan mewajibkan peninjauan argumen pembanding (counter-evidence) dan sumber berimbang.",
      "tip": "Hanya mencari bukti yang membenarkan prasangka sendiri = Confirmation Bias."
    },
    {
      "code": "SKB26B-GURU-052",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 26 - Berpikir Kritis: Model Berpikir 6 Topi (Six Thinking Hats - Edward de Bono)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam teknik diskusi terstruktur Six Thinking Hats (Edward de Bono) untuk melatih analisis multiperspektif siswa, topi yang secara khusus berfokus pada fakta objektif dan data murni tanpa emosi maupun penilaian adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Topi Hijau",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Topi Putih (White Hat)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Topi Merah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Topi Hitam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Topi Kuning",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Enam Topi de Bono: Putih (fakta & data netral), Merah (emosi/intuisi), Hitam (risiko/evaluasi kritis), Kuning (manfaat/nilai positif), Hijau (kreativitas/alternatif), Biru (pengaturan proses/kesimpulan).",
      "tip": "Six Thinking Hats: Putih=Data, Merah=Emosi, Hitam=Risiko, Kuning=Manfaat, Hijau=Kreatif, Biru=Kontrol proses."
    },
    {
      "code": "SKB26B-GURU-053",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 24-26 - Pembelajaran Berbasis Inkuiri: 4 Tingkat Inkuiri (Banchi & Bell)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Banchi dan Bell membagi empat tingkat inkuiri (Confirmation, Structured, Guided, Open Inquiry). Tingkat inkuiri di mana guru hanya menyediakan pertanyaan penelitian, sedangkan siswa merancang sendiri prosedur penyelidikan dan menarik kesimpulannya disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Inkuiri konfirmasi (Confirmation Inquiry — pertanyaan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Ceramah ekspositori tertutup",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Inkuiri terbimbing (Guided Inquiry)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Inkuiri terbuka (Open Inquiry — siswa merumuskan pertanyaan)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Inkuiri terstruktur",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Empat tingkat inkuiri Banchi & Bell: (1) Confirmation (tanya+prosedur+hasil diketahui), (2) Structured (tanya+prosedur dari guru), (3) Guided (hanya pertanyaan dari guru, siswa rancang prosedur), (4) Open (semua dirancang siswa).",
      "tip": "Banchi & Bell: Guru beri Tanya+Prosedur = Structured; Guru beri Tanya saja = Guided; Siswa rancang semuanya = Open."
    },
    {
      "code": "SKB26B-GURU-054",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 17 - Teori Komunikasi: Komunikasi Verbal vs Nonverbal (Mehrabian & Konteks Kelas)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam komunikasi interpersonal di kelas, ketika ucapan guru menyatakan 'Silakan bertanya, Ibu senang kalian aktif', tetapi ekspresi wajah tampak cemberut dan nada suara ketus, siswa cenderung mempercayai pesan nonverbalnya. Kondisi ketidakselarasan tersebut dalam ilmu komunikasi disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Empati komunikatif tinggi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Komunikasi asertif efektif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Redundansi multimedia positif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Inkongruensi pesan verbal-nonverbal",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Umpan balik deskriptif konstruktif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Keselarasan (kongruensi) antara kata, intonasi suara, ekspresi wajah, dan bahasa tubuh membangun kepercayaan psikologis; inkongruensi memicu kebingungan dan rasa tidak aman pada peserta didik.",
      "tip": "Jaga kongruensi (keselarasan) antara kata verbal, intonasi, dan bahasa tubuh guru."
    },
    {
      "code": "SKB26B-GURU-055",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 17 - Teori Komunikasi: Transactional Model of Communication",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Berbeda dari model komunikasi linier satu arah, Model Komunikasi Transaksional (Barnlund) dalam pembelajaran memandang guru dan peserta didik sebagai ...",
      "options": [
        {
          "id": "A",
          "text": "Saluran mekanis transmisi teks buku tanpa peran latar belakang pengalaman murid",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Pengirim tunggal yang selalu benar dan penerima pasif yang hanya mencatat tanpa umpan balik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Pihak yang hanya berkomunikasi satu arah saat pembagian rapor akhir semester",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Dua pihak terpisah yang tidak saling memengaruhi selama proses penyampaian materi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Komunikator simultan yang saling mengirim dan menerima pesan serta umpan balik terus-menerus",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Model transaksional menempatkan komunikasi kelas sebagai proses dinamis dua arah secara simultan di mana umpan balik verbal maupun nonverbal murid langsung membentuk makna bersama.",
      "tip": "Linier = 1 arah; Interaksional = bergantian; Transaksional = simultan & membangun makna bersama."
    },
    {
      "code": "SKB26B-GURU-056",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 18 - Active Listening: Teknik Empat Tahap Mendengar Aktif (SOLER / Egan)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam praktik bimbingan dan active listening di sekolah, akronim bahasa tubuh kehadiran penuh SOLER (Gerard Egan) yang menunjukkan keterbukaan empatik guru saat mendengarkan siswa adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Squarely face, Open posture, Lean slightly forward, Eye contact, Relaxed",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Speak loudly, Order firmly, Look away, End quickly, Restrict questions",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Sit silently, Observe from afar, Lecture long, Evaluate instantly, Report immediately",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Skip details, Offer advice immediately, Laugh lightly, Explain theory, Repeat rules",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Stand rigidly, Oppose excuses, Limit time, Enforce rules, Record secretly",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Postur kehadiran empatik SOLER (Egan) membantu murid merasa benar-benar diperhatikan dan aman secara psikologis saat menyampaikan masalah belajar maupun sosial.",
      "tip": "SOLER (Egan) = menghadap ramah, postur terbuka, agak condong, kontak mata hangat, rileks."
    },
    {
      "code": "SKB26B-GURU-057",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 18 - Active Listening: Pertanyaan Terbuka vs Pertanyaan Tertutup",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Ketika melakukan pendampingan individual pada siswa yang sedang mengalami penurunan motivasi belajar, manakah pertanyaan pembuka yang paling mendorong refleksi mendalam siswa?",
      "options": [
        {
          "id": "A",
          "text": "'Kamu malas belajar di rumah ya?'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "'Bagian belajar mana minggu ini yang paling terasa berat?'",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "'Kamu mau naik kelas tidak tahun ini?'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "'Apakah kamu sudah mengerjakan PR tadi malam? Jawab ya atau tidak.'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "'Kenapa nilaimu bisa turun drastis padahal soalnya mudah sekali?'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pertanyaan terbuka bernada ingin tahu dan non-menghakimi ('Ceritakan bagian mana...', 'Apa yang membuat...') membuka ruang refleksi jujur, sedangkan pertanyaan 'kenapa' bernada menyudutkan memicu defensif.",
      "tip": "Buka dialog empatik dengan pertanyaan terbuka 'Apa/Bagaimana/Ceritakan...', hindari nada menghakimi."
    },
    {
      "code": "SKB26B-GURU-058",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 19 - Kesepakatan & Budaya Positif: Tiga Langkah Segitiga Restitusi (Diane Gossen)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam penanganan pelanggaran kesepakatan kelas menggunakan Segitiga Restitusi (Diane Gossen), urutan tiga sisi/tahapan dialog yang tepat adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Validasi tindakan -> Mengeluarkan dari kelas -> Memberikan nilai nol",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menyalahkan pelaku -> Menuntut permintaan maaf paksa -> Menutup diskusi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menstabilkan identitas -> Validasi tindakan yang salah -> Menanyakan keyakinan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Menanyakan keyakinan -> Menjatuhkan denda -> Menstabilkan identitas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menghukum pelaku -> Membuat rasa bersalah -> Melaporkan ke seluruh kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Segitiga Restitusi (Gossen): (1) Menstabilkan identitas ('berbuat salah itu manusiawi, kita fokus cari solusi'), (2) Validasi tindakan yang salah (memahami kebutuhan dasar di balik perilaku tanpa membenarkan salahnya), (3) Menanyakan keyakinan (menghubungkan kembali pada nilai kelas & solusi tanggung jawab).",
      "tip": "Hafal 3 sisi Segitiga Restitusi: Menstabilkan Identitas -> Validasi Tindakan -> Menanyakan Keyakinan."
    },
    {
      "code": "SKB26B-GURU-059",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 19 - Budaya Positif: Lima Kebutuhan Dasar Manusia (William Glasser)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut Teori Kontrol William Glasser, setiap perilaku siswa (termasuk perilaku menyimpang di kelas) pada dasarnya merupakan upaya memenuhi lima kebutuhan dasar manusia, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Hafalan, kepatuhan, ketakutan, hukuman, dan persaingan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Uang saku, gawai baru, seragam rapi, tas mahal, dan nilai rapor",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Nilai tinggi, pujian guru, peringkat satu, hadiah barang, dan libur panjang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Bertahan hidup, kasih sayang dan rasa diterima, penguasaan/kekuasaan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Otonomi, relevansi, pengulangan, pemadaman, dan asimilasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Glasser merumuskan 5 kebutuhan dasar: Survival, Love & Belonging, Power (pengakuan/rasa mampu), Freedom (pilihan), dan Fun. Mengenali kebutuhan di balik perilaku membantu guru mengarahkan solusi positif.",
      "tip": "5 Kebutuhan Dasar Glasser: Survival, Love & Belonging, Power, Freedom, Fun."
    },
    {
      "code": "SKB26B-GURU-060",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 20 - Konsep Motivasi: Teori Ekspektansi-Nilai (Eccles & Wigfield)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut Expectancy-Value Theory (Eccles & Wigfield), motivasi peserta didik untuk sungguh-sungguh menekuni suatu tugas belajar merupakan hasil perkalian dari dua keyakinan kunci, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Mudahnya tugas hingga tanpa tantangan dan pemberian hadiah uang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Besarnya ancaman hukuman guru dan ketatnya pengawasan orang tua di rumah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Tingginya persaingan antarteman dan pengumuman ranking terbuka",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Lamanya waktu pelajaran dan banyaknya jumlah soal pilihan ganda",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Keyakinan mampu berhasil dan penilaian pentingnya tugas itu",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Dalam Expectancy-Value Theory (Motivasi = Expectancy × Value), jika salah satu nol (siswa merasa mustahil bisa, ATAU merasa tugas tak berguna sama sekali), maka motivasinya jatuh ke nol.",
      "tip": "Expectancy-Value: siswa termotivasi bila yakin BISA berhasil (Expectancy) DAN merasa tugas BERMAKNA/BERGUNA (Value)."
    },
    {
      "code": "SKB26B-GURU-061",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 20 - Motivasi: Orientasi Tujuan Penguasaan (Mastery Goal) vs Performa",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam Teori Orientasi Tujuan (Achievement Goal Theory), peserta didik yang fokus pada peningkatan pemahaman pribadi, menyukai tantangan baru, dan memandang kesalahan sebagai bahan belajar memiliki orientasi ...",
      "options": [
        {
          "id": "A",
          "text": "Tujuan penguasaan (mastery / learning goal orientation)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Tujuan penghindaran performa (performance-avoidance orientation) secara terukur dan akuntabel",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Ketidakberdayaan yang dipelajari (learned helplessness)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Tujuan pendekatan performa semata (sekadar mengalahkan teman demi gengsi)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Orientasi penghindaran usaha (work-avoidance orientation)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Mastery goal orientation (berfokus pada pertumbuhan kompetensi diri) menghasilkan ketekunan, strategi belajar mendalam, dan kesejahteraan emosional yang jauh lebih baik daripada sekadar performance goal (takut terlihat bodoh / pamer ranking).",
      "tip": "Mastery Goal = fokus berkembang & paham mendalam; Performance Goal = fokus terlihat pintar / hindari terlihat gagal."
    },
    {
      "code": "SKB26B-GURU-062",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 21 - Mengembangkan Motivasi: Overjustification Effect",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang siswa yang sejak awal sudah sangat gemar membaca buku cerita secara sukarela tiba-tiba berhenti membaca ketika program pemberian hadiah poin/uang per buku dihentikan. Fenomena psikologis merosotnya motivasi intrinsik akibat pemberian imbalan ekstrinsik berlebih tersebut dikenal sebagai ...",
      "options": [
        {
          "id": "A",
          "text": "Testing effect",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Overjustification effect (efek pembenaran berlebih)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Pygmalion effect",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Spacing effect",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Hawthorne effect",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Overjustification effect (Lepper, Greene, & Nisbett) mengingatkan guru agar berhati-hati memberi imbalan ekstrinsik materiil pada aktivitas yang sebenarnya sudah diminati siswa secara intrinsik.",
      "tip": "Imbalan ekstrinsik berlebihan merusak minat intrinsik bawaan = Overjustification Effect."
    },
    {
      "code": "SKB26B-GURU-063",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 21 - Motivasi & Ekspektasi Guru: Efek Pygmalion (Rosenthal & Jacobson)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Penelitian klasik Rosenthal dan Jacobson menunjukkan bahwa ketika guru memegang ekspektasi positif tinggi yang tulus terhadap potensi murid dan mewujudkannya lewat kehangatan, dukungan umpan balik, serta kesempatan belajar menantang, capaian murid benar-benar meningkat. Fenomena ini disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Efek Recency",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Efek Split-Attention",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Efek Pygmalion positif",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Efek Halo negatif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Efek Golem (ekspektasi rendah yang menurunkan performa)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Efek Pygmalion (Rosenthal Effect) menunjukkan ekspektasi tinggi + dukungan nyata guru mendorong kemajuan murid, sedangkan kebalikannya (ekspektasi rendah menurunkan capaian) disebut Efek Golem.",
      "tip": "Ekspektasi tinggi positif menaikkan capaian = Pygmalion Effect; Ekspektasi rendah menurunkan capaian = Golem Effect."
    },
    {
      "code": "SKB26B-GURU-064",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 22 - Behavior Modification: Jadwal Penguatan (Schedules of Reinforcement)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam Operant Conditioning B.F. Skinner, setelah suatu perilaku positif baru terbentuk dengan penguatan berkelanjutan (continuous reinforcement), jadwal penguatan yang menghasilkan perilaku paling kuat dan paling tahan terhadap kepunahan (extinction) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Interval tetap yang sangat panjang tanpa umpan balik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Hukuman acak tanpa penjelasan aturan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Penguatan terus-menerus setiap saat tanpa henti (continuous reinforcement)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Penguatan berselang dengan rasio variabel (variable-ratio schedule)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Penghentian total seluruh umpan balik sejak hari pertama",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Continuous reinforcement terbaik untuk MEMBENTUK perilaku baru di awal, sedangkan penguatan intermiten—khususnya Variable-Ratio (VR)—paling tangguh mempertahankan perilaku dari kepunahan.",
      "tip": "Bentuk perilaku baru = Continuous; Pertahankan paling tahan punah = Variable-Ratio (intermiten)."
    },
    {
      "code": "SKB26B-GURU-065",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 22 - Behavior Modification: Analisis Perilaku ABC (Antecedent–Behavior–Consequence)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam asesmen fungsional perilaku (Functional Behavioral Assessment / FBA) menggunakan kerangka A-B-C untuk memahami mengapa seorang siswa selalu meninggalkan bangkunya saat jam menulis mandiri, unsur 'A' (Antecedent) merujuk pada ...",
      "options": [
        {
          "id": "A",
          "text": "Karakter bawaan lahir siswa yang tidak dapat diubah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Nilai rapor akhir semester pada mata pelajaran terkait",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Laporan tertulis yang dikirim kepada kepala sekolah di akhir bulan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Hukuman yang dijatuhkan guru setelah perilaku terjadi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pemicu lingkungan yang terjadi tepat sebelum perilaku",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Kerangka FBA A-B-C: Antecedent (pemicu sebelum perilaku), Behavior (perilaku teramati spesifik), Consequence (apa yang terjadi tepat sesudah perilaku yang mempertahankannya). Memodifikasi Antecedent adalah strategi pencegahan paling proaktif.",
      "tip": "FBA A-B-C: Antecedent (pemicu sebelum) -> Behavior (perilaku) -> Consequence (akibat sesudah)."
    },
    {
      "code": "SKB26B-GURU-066",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 23 - Reward & Punishment: Prinsip Premack (Premack Principle)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang guru menyepakati bahwa setelah siswa menyelesaikan 15 menit latihan membaca terfokus (aktivitas yang kurang diminati), mereka boleh memilih 5 menit permainan edukatif tebak kata favoritnya (aktivitas yang sangat diminati). Prinsip modifikasi perilaku yang diterapkan guru tersebut dikenal sebagai ...",
      "options": [
        {
          "id": "A",
          "text": "Prinsip Premack (penguatan)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Overjustification ekstrinsik materiil",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hukuman positif (positive punishment)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Pemadaman perilaku (extinction)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pengkondisian klasik Pavlov",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Prinsip Premack ('Grandma's Rule': selesaikan dulu aktivitas yang kurang disukai -> lanjutkan aktivitas yang lebih disukai) adalah strategi penguatan alami non-materiil yang efektif di kelas.",
      "tip": "Prinsip Premack = aktivitas favorit dipakai menguatkan penyelesaian aktivitas belajar wajib."
    },
    {
      "code": "SKB26B-GURU-067",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 23 - Pengelolaan Kelas Preventif: Konsep 'Withitness' (Jacob Kounin)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut penelitian klasik Jacob Kounin tentang manajemen kelas preventif, kemampuan guru memantau seluruh sudut ruangan secara sadar setiap saat ('seolah memiliki mata di belakang kepala') dan mendeteksi potensi gangguan kecil lebih dini sebelum meluas disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Permissive withdrawal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Withitness (kesadaran penuh terhadap dinamika seluruh kelas)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Overlapping pasif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Group fragmentation",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Reactive punishment",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Kounin mengidentifikasi keterampilan kunci manajemen kelas efektif: Withitness (peka kondisi seluruh kelas secara real-time), Overlapping (menangani dua hal bersamaan tanpa memutus alur), Smoothness, dan Momentum.",
      "tip": "Kounin: Withitness = peka seluruh kelas (deteksi dini gangguan kecil sebelum membesar)."
    },
    {
      "code": "SKB26B-GURU-068",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 27 - Jenis Validitas Tes: Validitas Isi (Content Validity)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Cara paling mendasar bagi guru untuk menjamin Validitas Isi (content validity) dari naskah asesmen sumatif buatan sendiri sebelum diujikan kepada peserta didik adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menggunakan ukuran huruf dan jenis kertas yang sama untuk seluruh kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Membandingkan nilai ujian tersebut dengan tinggi badan dan kehadiran siswa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menyusun kisi-kisi yang memastikan proporsi butir soal, lingkup materi",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Menghitung rata-rata nilai siswa setelah ujian selesai dilaksanakan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Memastikan jumlah soal selalu genap sebanyak 50 butir pilihan ganda",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Validitas isi (content validity) menilai sejauh mana butir tes merupakan sampel representatif dari domain Tujuan Pembelajaran yang diajarkan—dijamin lewat kisi-kisi (blueprint) dan telaah ahli/sejawat.",
      "tip": "Validitas Isi = kesesuaian representatif soal dengan kisi-kisi TP yang diajarkan."
    },
    {
      "code": "SKB26B-GURU-069",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 27 - Reliabilitas Penilaian Uraian: Inter-Rater Reliability",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Ketika dua guru paralel mengoreksi tumpukan esai atau praktik pidato siswa yang sama, cara paling akurat meningkatkan kesepakatan skor antarpenilai (inter-rater reliability) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengubah seluruh ujian praktik pidato menjadi soal benar-salah tertulis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Membulatkan semua nilai menjadi kelipatan sepuluh secara seragam",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menyerahkan seluruh koreksi pada intuisi guru paling senior tanpa pedoman penskoran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Memakai rubrik analitik jelas dan kalibrasi bersama sampel karya",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Meminta kedua guru memberi nilai berdasarkan kesan umum masing-masing tanpa saling berdiskusi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Inter-rater reliability mengukur konsistensi skor lintas penilai; rubrik deskriptif eksplisit ditambah kalibrasi (moderasi) bersama pada sampel karya menekan subjektivitas secara drastis.",
      "tip": "Naikkan Inter-Rater Reliability = rubrik deskriptif jelas + kalibrasi/moderasi bersama antarpenilai."
    },
    {
      "code": "SKB26B-GURU-070",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 27 - Konstruksi Butir Soal Pilihan Ganda yang Baik",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Berdasarkan kaidah penulisan soal pilihan ganda yang bermutu (Pusmendik), ciri pengecoh (distractor) yang berfungsi efektif adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Selalu mencantumkan frasa 'Semua jawaban di atas benar' pada setiap nomor soal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Tidak pernah dipilih oleh satu pun peserta ujian pada uji coba",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Dibuat jauh lebih pendek dan tampak tidak masuk akal agar mudah langsung dicoret siswa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Menggunakan banyak kata negatif ganda seperti 'kecuali yang tidak bukan'",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Homogen panjang dan isi, logis, serta dipilih proporsional oleh peserta",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Distractor (pengecoh) berfungsi baik bila homogen, masuk akal (berakar pada miskonsepsi nyata), dan menarik minimal sebagian kelompok bawah; pengecoh yang tak pernah dipilih berarti tidak berfungsi.",
      "tip": "Pengecoh baik = homogen + panjang setara + plausibel (miskonsepsi) + hindari negatif ganda."
    },
    {
      "code": "SKB26B-GURU-071",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 27 - Indeks Tingkat Kesukaran (Difficulty Index - P) Butir Soal",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam teori tes klasik, apabila dari 40 siswa yang mengikuti tes, sebanyak 24 siswa menjawab benar pada butir soal nomor 5, maka indeks tingkat kesukaran (P = B/JS) butir tersebut adalah 0,60 yang termasuk kategori ...",
      "options": [
        {
          "id": "A",
          "text": "Sedang (0,31 – 0,70)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Sukar (0,00 – 0,30)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Sangat sukar (< 0,15)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mudah (0,71 – 1,00)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Cacat daya pembeda negatif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Rumus tingkat kesukaran P = Jumlah benar (24) / Jumlah peserta (40) = 0,60. Kategori klasik: 0,00–0,30 (Sukar), 0,31–0,70 (Sedang — paling optimal), dan 0,71–1,00 (Mudah).",
      "tip": "Hafal rentang P (Tingkat Kesukaran): <=0,30 Sukar | 0,31–0,70 Sedang | >0,70 Mudah."
    },
    {
      "code": "SKB26B-GURU-072",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 28 - Prinsip Asesmen Formatif (Black & Wiliam)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam meta-analisis terkenal 'Inside the Black Box' (Paul Black & Dylan Wiliam), syarat mutlak agar suatu asesmen benar-benar berfungsi sebagai asesmen formatif adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Seluruh skor kuis formatif langsung dijumlahkan menjadi bobot 80% nilai rapor",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Bukti capaian dipakai guru menyesuaikan langkah belajar berikutnya secara nyata",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Asesmen selalu berbentuk aplikasi kuis daring berbatas waktu 10 detik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Asesmen dilaksanakan setiap hari Jumat dengan minimal 20 butir soal pilihan ganda",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Guru cukup mengoreksi dan mengembalikan kertas nilai tanpa mengubah strategi mengajar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Black & Wiliam menegaskan bahwa formatif adalah FUNGSI, bukan sekadar bentuk tes: sebuah penilaian hanya menjadi formatif bila buktinya nyata dipakai mengadaptasi pengajaran dan belajar.",
      "tip": "Inti Formatif (Black & Wiliam) = bukti penilaian NYATA dipakai mengubah/memperbaiki langkah belajar."
    },
    {
      "code": "SKB26B-GURU-073",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 28 - Asesmen Awal vs Penempatan Permanen",
      "regulationRef": "KepmenPANRB No. 674/2026; Panduan Pembelajaran & Asesmen Kemendikdasmen",
      "difficulty": "HOTS",
      "stem": "Berdasarkan Panduan Pembelajaran dan Asesmen Kemendikdasmen, kekeliruan yang harus dihindari dalam pelaksanaan asesmen di awal pembelajaran (diagnostik) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menggunakan hasil asesmen awal untuk memetakan kesiapan prasyarat konsep",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Menyusun asesmen awal secara ringkas dan tidak membebani psikologis siswa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Memakai asesmen awal memberi nilai rapor atau kelompok kaku permanen",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Menyesuaikan tingkat scaffolding di kelas berdasarkan temuan asesmen awal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Melakukan asesmen awal baik lewat pertanyaan lisan, kuis ringan, maupun pengamatan karya",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Asesmen awal bukan tes berisiko tinggi (high-stakes); fungsinya semata memetakan kesiapan awal untuk merancang pembelajaran berdiferensiasi yang dinamis.",
      "tip": "Asesmen awal = low-stakes, bukan nilai rapor, bukan pelabelan kelompok permanen."
    },
    {
      "code": "SKB26B-GURU-074",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 29 - Teknik Umpan Balik 'Two Stars and a Wish'",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Teknik pemberian umpan balik formatif 'Two Stars and a Wish' yang banyak digunakan pada penilaian sejawat maupun umpan balik guru memiliki struktur ...",
      "options": [
        {
          "id": "A",
          "text": "Menyebutkan dua kesalahan besar dan satu ancaman pengurangan poin",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Memuji kepribadian siswa dua kali lalu memintanya berdoa agar nilainya bagus",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Memilih dua siswa terbaik di kelas dan satu siswa yang harus mengulang materi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Dua kekuatan spesifik karya dan satu saran konkret tindak lanjut",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Memberikan dua nilai angka tinggi di rapor dan satu hukuman ringan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Two Stars and a Wish menyeimbangkan apresiasi spesifik berbasis kriteria (membangun kepercayaan diri) dengan satu arahan perbaikan paling berdampak (tidak membuat siswa kewalahan).",
      "tip": "Two Stars and a Wish = 2 kekuatan spesifik karya + 1 saran perbaikan paling konkret."
    },
    {
      "code": "SKB26B-GURU-075",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 29 - Umpan Balik Tanpa Angka (Comment-Only Marking - Ruth Butler)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Penelitian klasik Ruth Butler tentang respons siswa terhadap tiga jenis umpan balik (hanya nilai angka, nilai angka + komentar, dan hanya komentar deskriptif) menemukan bahwa peningkatan belajar tertinggi terjadi pada kelompok ...",
      "options": [
        {
          "id": "A",
          "text": "Hanya nilai angka tanpa komentar secara tertulis sama sekali",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kelompok yang tidak pernah menerima umpan balik sama sekali",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Tanda silang merah tanpa catatan penjelasan apa pun",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Nilai angka disertai peringkat kelas di sudut atas halaman",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Hanya komentar deskriptif spesifik karena perhatian siswa terfokus penuh membaca",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Riset Ruth Butler (1988) membuktikan ketika angka dicantumkan bersamaan dengan komentar, mayoritas siswa langsung melihat angka dan mengabaikan komentarnya; menunda angka saat tahap draf (comment-only) memaksimalkan revisi belajar.",
      "tip": "Saat tahap draf formatif: komentar deskriptif spesifik tanpa angka dulu (comment-only) paling memicu revisi!"
    },
    {
      "code": "SKB26B-GURU-076",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 30 - Prinsip Perlakuan Nilai Akhir Pasca-Remedial",
      "regulationRef": "KepmenPANRB No. 674/2026; Panduan Pembelajaran & Asesmen Kemendikdasmen",
      "difficulty": "HOTS",
      "stem": "Dalam asesmen berorientasi penguasaan kompetensi, prinsip paling mendasar dari tindak lanjut setelah siswa berhasil menunjukkan penguasaan indikator yang sebelumnya belum tuntas melalui pembelajaran remedial adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memastikan siswa benar-benar mencapai tujuan belajar secara bermakna dan secara transparan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Menurunkan standar indikator kompetensi hanya bagi siswa remedial agar cepat selesai",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Langsung memberi skor 100 penuh tanpa pernah melakukan bimbingan ulang atau asesmen ulang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mewajibkan siswa remedial membayar biaya les tambahan kepada guru pengampu",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Menolak memperbarui bukti ketercapaian siswa meskipun ia telah membuktikan penguasaan penuh pada asesmen ulang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Remedial berorientasi ketuntasan kompetensi (mastery): wajib melalui proses belajar ulang yang autentik dan asesmen setara sesuai standar satuan pendidikan yang transparan dan adil.",
      "tip": "Remedial autentik = proses belajar ulang nyata + asesmen setara + pelaporan transparan sesuai kebijakan sekolah."
    },
    {
      "code": "SKB26B-GURU-077",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 30 - Bentuk-Bentuk Pengayaan (Horizontal vs Vertikal)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Ketika guru memberikan proyek eksplorasi lintas disiplin atau studi kasus mendalam pada topik yang SAMA bagi siswa yang telah melampaui KKTP (tanpa melompati materi bab kelas di atasnya), bentuk pengayaan tersebut merupakan ...",
      "options": [
        {
          "id": "A",
          "text": "Remedial klasikal ulang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Pengayaan horizontal / pendalaman",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Penurunan kompleksitas materi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Pengulangan mekanis soal rutin",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Akselerasi loncat kelas penuh",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pengayaan horizontal memperdalam kompleksitas dan keluasan aplikasi topik saat ini (misal ke level SOLO Relasional/Extended Abstract), sedangkan pengayaan vertikal/akselerasi memperkenalkan materi jenjang berikutnya.",
      "tip": "Perdalam & perluas konteks pada topik sama = Pengayaan Horizontal; Lanjut materi tingkat berikutnya = Vertikal."
    },
    {
      "code": "SKB26B-GURU-078",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 31 - Refleksi Pembelajaran: Model Siklus Reflektif Gibbs (6 Tahap)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam Model Refleksi 6 Tahap Graham Gibbs (Description, Feelings, Evaluation, Analysis, Conclusion, Action Plan), tahap terakhir yang memastikan hasil refleksi guru benar-benar membawa perubahan nyata pada pembelajaran berikutnya adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Deskripsi kejadian awal semata",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Pencarian pihak luar untuk disalahkan atas hambatan kelas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Rencana Aksi atau Action Plan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Pengungkapan perasaan emosional semata",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pengarsipan dokumen tanpa tindak lanjut",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Enam tahap Gibbs: (1) Description (apa yang terjadi), (2) Feelings (apa yang dirasakan), (3) Evaluation (apa yang baik/kurang), (4) Analysis (mengapa terjadi), (5) Conclusion (apa yang bisa dipelajari), dan (6) Action Plan (apa yang akan diubah next time).",
      "tip": "Puncak siklus refleksi Gibbs = Action Plan konkret untuk perbaikan pertemuan selanjutnya."
    },
    {
      "code": "SKB26B-GURU-079",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 31 - Lesson Study sebagai Refleksi Kolaboratif Guru",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam praktik pengembangan keprofesian kolaboratif Lesson Study (Plan–Do–See) di komunitas belajar guru, fokus utama pengamatan para guru pengamat (observer) pada tahap 'Do' (open class) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Mengintervensi jalannya kelas dan langsung mengambil alih penjelasan dari guru model",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Memberikan skor angka evaluasi kepegawaian untuk menentukan sanksi guru model",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Mencari sebanyak mungkin kesalahan gerak tubuh dan intonasi guru model untuk dikritik keras",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Mengamati secara detail bagaimana siswa belajar, titik kesulitan mereka, interaksi antarmurid",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Duduk di belakang sambil mengerjakan administrasi pribadi masing-masing",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Esensi Lesson Study (Plan–Do–See): fokus refleksi bersama adalah proses belajar MURID (how students learn) demi menyempurnakan rancangan pembelajaran bersama.",
      "tip": "Lesson Study (Plan–Do–See): observer fokus mengamati PROSES BELAJAR MURID, bukan menghakimi guru model."
    },
    {
      "code": "SKB26B-GURU-080",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 27-31 - Bias dalam Penilaian Kinerja: Contrast Effect & Leniency Error",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Seorang guru memberikan skor presentasi yang lebih rendah dari seharusnya kepada siswa B hanya karena siswa B kebetulan tampil tepat setelah siswa A yang presentasinya luar biasa memukau. Jenis bias penilaian tersebut disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Penilaian Acuan Patokan yang objektif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Validitas prediktif tinggi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Central tendency error (selalu memberi nilai rata-rata di tengah)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Leniency error (kecenderungan selalu memberi nilai terlalu tinggi)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Contrast effect (efek kontras antar-peserta berurutan)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Contrast effect terjadi saat penilai membandingkan kinerja peserta dengan peserta sebelumnya, bukan dengan deskriptor rubrik; pencegahannya adalah selalu menilai merujuk rubrik analitik secara independen.",
      "tip": "Nilai terpengaruh penampilan peserta sebelumnya = Contrast Effect (atasi dengan patuhi rubrik PAP!)."
    },
    {
      "code": "SKB26B-GURU-081",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 27-31 - Asesmen Nasional (AN): Tiga Instrumen Utama",
      "regulationRef": "KepmenPANRB No. 674/2026; Permendikbudristek No. 17/2021",
      "difficulty": "HOTS",
      "stem": "Asesmen Nasional yang menjadi dasar penyusunan Rapor Pendidikan satuan pendidikan terdiri atas tiga instrumen utama yang saling melengkapi, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Asesmen Kompetensi Minimum, Survei Karakter, dan Survei Lingkungan Belajar (Sulingjar)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Penilaian Tengah Semester, Penilaian Akhir Semester, dan Tes Minat Bakat",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Evaluasi Diri Guru, Supervisi Pengawas, dan Uji Kompetensi Kenaikan Jenjang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Tes Wawasan Kebangsaan, Tes Intelegensia Umum, dan Tes Karakteristik Pribadi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Ujian Nasional, Ujian Sekolah Berstandar Nasional, dan Tes Potensi Skolastik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tiga instrumen Asesmen Nasional: (1) AKM (Literasi Membaca & Numerasi — diikuti sampel murid), (2) Survei Karakter (diikuti sampel murid), dan (3) Survei Lingkungan Belajar / Sulingjar (diikuti murid, guru, dan kepala sekolah).",
      "tip": "3 Instrumen Asesmen Nasional: AKM (Literasi & Numerasi) + Survei Karakter + Sulingjar."
    },
    {
      "code": "SKB26B-GURU-082",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 32 - Tahapan Penguasaan Keterampilan Prosedural (Fitts & Posner)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Paul Fitts dan Michael Posner membagi proses penguasaan keterampilan prosedural (dari pemula hingga ahli otomatis) ke dalam tiga tahap berurutan, yaitu ...",
      "options": [
        {
          "id": "A",
          "text": "Tahap Otonom -> Tahap Kognitif -> Tahap Asosiatif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Tahap Kognitif -> Tahap Asosiatif -> Tahap Otonom",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Tahap Sensorik -> Tahap Lupa -> Tahap Hafalan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Tahap Pengamatan -> Tahap Hukuman -> Tahap Pemadaman",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Tahap Asosiatif -> Tahap Otonom -> Tahap Prastruktural",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tiga fase keterampilan prosedural Fitts & Posner: (1) Cognitive (sadar penuh tiap langkah, banyak salah, makan working memory), (2) Associative (koordinasi makin halus, koreksi lewat feedback), (3) Autonomous (otomatis & efisien sehingga working memory bebas untuk berpikir tingkat tinggi).",
      "tip": "Fitts & Posner (Prosedural): Kognitif -> Asosiatif -> Otonom (otomatis hemat working memory)."
    },
    {
      "code": "SKB26B-GURU-083",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 32 - Efek Otomatisasi Prosedural terhadap Pemecahan Masalah Kompleks",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Mengapa kefasihan/otomatisasi keterampilan dasar (seperti kelancaran membaca kata atau fakta aritmetika dasar) sangat penting bagi kemampuan siswa memecahkan soal cerita kompleks HOTS?",
      "options": [
        {
          "id": "A",
          "text": "Karena otomatisasi menghapus peran pengetahuan konseptual di memori jangka panjang",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Karena siswa yang hafal cepat tidak perlu lagi memahami makna konteks soal cerita",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Karena otomatisasi keterampilan dasar membebaskan kapasitas terbatas working memory siswa",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Karena otomatisasi membuat siswa tidak pernah memerlukan bimbingan guru lagi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Karena keterampilan dasar menggantikan kebutuhan berpikir kritis di jenjang menengah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Kefasihan dasar (automaticity) mengurangi intrinsic/processing load pada working memory sehingga ruang kognitif tersedia untuk pemahaman bacaan mendalam dan strategi pemecahan masalah.",
      "tip": "Otomatisasi dasar = membebaskan kapasitas Working Memory untuk berpikir tingkat tinggi (HOTS)."
    },
    {
      "code": "SKB26B-GURU-084",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 33 - Model Pemrosesan Informasi Atkinson & Shiffrin (3 Penyimpanan Memori)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam model Multi-Store pemrosesan informasi Atkinson dan Shiffrin, urutan tiga sistem penyimpanan memori manusia serta proses kunci yang memindahkan informasi dari tahap pertama ke tahap kedua adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Memori Kerja -> Memori Sensorik -> Memori Otot",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Memori Episodik -> Memori Sensorik -> Memori Kerja",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Memori Jangka Panjang -> Memori Sensorik -> Memori Kerja",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Memori Sensorik -> Memori Kerja -> Memori Jangka Panjang",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Memori Sensorik -> langsung tersimpan permanen tanpa perhatian -> Memori Jangka Pendek",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Alur Atkinson–Shiffrin: Stimulus masuk ke Sensory Register (sangat singkat <1–3 detik) -> hanya yang mendapat ATTENTION (perhatian) masuk ke Short-Term/Working Memory -> melalui ENCODING bermakna/elaborasi masuk ke Long-Term Memory.",
      "tip": "Tanpa PERHATIAN (Attention), informasi gagal masuk Working Memory; tanpa ENCODING bermakna, gagal masuk LTM."
    },
    {
      "code": "SKB26B-GURU-085",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 33 - Teori Level Pemrosesan (Levels of Processing - Craik & Lockhart)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Menurut teori Levels of Processing (Craik & Lockhart), mengapa siswa jauh lebih lama mengingat suatu konsep ketika mereka menjelaskan maknanya dengan kata sendiri dan mengaitkannya dengan pengalaman pribadi dibanding sekadar mengeja huruf atau mengulang bunyi istilahnya?",
      "options": [
        {
          "id": "A",
          "text": "Karena pemrosesan dangkal memerlukan waktu jauh lebih lama dari pemrosesan semantik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Karena mengaitkan dengan pengalaman pribadi menghapus memori konseptual",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Karena suara ejaan huruf lebih cepat merusak memori sensorik pendengaran",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Karena otak manusia tidak mampu menyimpan bunyi bahasa sama sekali",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Pemrosesan semantik membentuk jejak memori lebih kuat daripada dangkal",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Craik & Lockhart membedakan pemrosesan dangkal (struktural/visual huruf & fonemis/bunyi) dengan pemrosesan mendalam (semantik/makna & self-reference effect) yang menghasilkan retensi paling kuat.",
      "tip": "Pemrosesan Semantik (makna + kaitan diri) > Fonemis (bunyi) > Struktural (bentuk huruf)."
    },
    {
      "code": "SKB26B-GURU-086",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 33 - Pengaruh Kecemasan Berlebih (High Anxiety) pada Working Memory",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Secara neurokognitif, mengapa suasana kelas yang penuh ancaman, bentakan, atau tekanan rasa takut gagal secara langsung menurunkan performa siswa saat mengerjakan soal pemecahan masalah?",
      "options": [
        {
          "id": "A",
          "text": "Karena pikiran cemas dan stres berlebih menyita kapasitas terbatas working memory",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Karena rasa takut membuat siswa langsung mencapai tahap operasional formal",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Karena kecemasan meningkatkan efisiensi perhatian selektif terhadap instruksi guru",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Karena stres ekstrem memperluas kapasitas memori jangka panjang secara mendadak",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Karena emosi dan kognisi bekerja di dua sistem terpisah yang tidak pernah saling memengaruhi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Emosi dan kognisi saling terhubung erat: kecemasan tinggi memicu respons ancaman dan memenuhi working memory dengan pikiran khawatir sehingga menurunkan kualitas penalaran—inilah dasar neurosains pentingnya lingkungan belajar aman-nyaman.",
      "tip": "Rasa takut/cemas menyita kapasitas Working Memory -> turunkan ancaman, ciptakan iklim belajar aman!"
    },
    {
      "code": "SKB26B-GURU-087",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 33 - Efek Pengujian (Testing Effect) vs Ilusi Kompetensi (Illusion of Competence)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Banyak siswa merasa sudah sangat paham materi setelah membaca ulang catatan yang diberi stabilo beberapa kali, tetapi mendadak lupa saat ujian berlangsung. Dalam ilmu kognitif belajar, jebakan rasa familiar yang dikira pemahaman sejati tersebut disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Ekuilibrasi kognitif sempurna",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Ilusi kompetensi / kelancaran",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Efek transfer jauh yang berhasil",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Kefasihan prosedural tingkat otonom",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kematangan metakognisi tinggi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Membaca ulang pasif memunculkan rasa familiar (fluency illusion) yang menipu metakognisi siswa; menguji diri secara aktif dengan buku tertutup (retrieval practice) mengungkap pemahaman riil sekaligus menguatkan memori.",
      "tip": "Baca ulang pasif -> Ilusi Kompetensi; Uji diri buku tertutup (Retrieval Practice) -> retensi nyata."
    },
    {
      "code": "SKB26B-GURU-088",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 33 - Efek Pengurangan Contoh Terpecahkan (Expertise Reversal & Fading Effect)",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam Teori Beban Kognitif (Sweller & Kalyuga), contoh terpecahkan (worked examples) sangat efektif bagi siswa pemula, tetapi ketika siswa sudah makin mahir, terus-menerus memaksa mereka membaca langkah rinci justru menghambat belajar. Fenomena ini disebut ...",
      "options": [
        {
          "id": "A",
          "text": "Classical extinction effect",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Pygmalion reversal effect",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Expertise reversal effect",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Semantic noise amplification",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Worked-example permanence effect",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Expertise reversal effect menunjukkan desain instruksional optimal bergantung pada tingkat keahlian: pemula butuh worked examples/scaffolding kuat, sedangkan siswa mahir butuh guidance fading hingga pemecahan masalah terbuka mandiri.",
      "tip": "Pemula = scaffolding/worked examples kuat; Mahir = kurangi bantuan (fading) karena Expertise Reversal Effect."
    },
    {
      "code": "SKB26B-GURU-089",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 32-33 - Prinsip Koherensi Multimedia Learning (Richard Mayer)",
      "regulationRef": "KepmenPANRB No. 674/2026; Pengumuman Kemendikdasmen 26289/2026",
      "difficulty": "HOTS",
      "stem": "Saat merancang slide atau video pembelajaran berbasis teknologi, Prinsip Koherensi (Coherence Principle) menurut Richard Mayer menganjurkan guru untuk ...",
      "options": [
        {
          "id": "A",
          "text": "Menggunakan lima jenis huruf dan sepuluh warna mencolok pada setiap satu slide",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Memperpanjang durasi video hingga dua jam penuh tanpa pembagian segmen",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menambahkan sebanyak mungkin stiker animasi lucu dan musik keras agar slide selalu ramai",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Menghilangkan kata, gambar hiasan, efek suara, atau musik latar yang tidak relevan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Memasukkan seluruh tabel tambahan yang tidak berhubungan dengan topik sebagai selingan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Prinsip Koherensi Mayer menyatakan orang belajar jauh lebih baik ketika materi ekstrinsik yang menarik tapi tak relevan (seductive details) dihilangkan dari media digital.",
      "tip": "Coherence Principle (Mayer) = buang dekorasi/suara/animasi tak relevan agar working memory fokus."
    },
    {
      "code": "SKB26B-GURU-090",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 32-33 - Prinsip Signaling / Penandaan Visual (Richard Mayer)",
      "regulationRef": "KepmenPANRB No. 674/2026; Pengumuman Kemendikdasmen 26289/2026",
      "difficulty": "HOTS",
      "stem": "Dalam media ajar digital (infografis atau video), tindakan guru memberi panah sorotan, penebalan kata kunci inti, atau kerangka alur yang jelas untuk mengarahkan perhatian siswa pada struktur informasi terpenting menerapkan prinsip Mayer ...",
      "options": [
        {
          "id": "A",
          "text": "Prinsip Redundansi (Redundancy Principle)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Prinsip Pemadaman (Extinction Principle)",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Prinsip Konservasi Piaget",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Prinsip Kontras Negatif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Prinsip Penandaan (Signaling Principle)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Signaling Principle (Mayer) membantu siswa mengarahkan perhatian selektifnya ke elemen paling esensial pada tampilan kompleks sehingga mengurangi pencarian visual yang memboroskan beban kognitif.",
      "tip": "Sorot kata kunci/panah penunjuk struktur penting di media digital = Signaling Principle (Mayer)."
    },
    {
      "code": "SKB26B-GURU-091",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 34 - Hak dan Perlindungan Profesi Guru (UU No. 14/2005)",
      "regulationRef": "KepmenPANRB No. 674/2026; UU No. 14/2005 Pasal 39",
      "difficulty": "HOTS",
      "stem": "Berdasarkan Pasal 39 UU Nomor 14 Tahun 2005 tentang Guru dan Dosen, empat bentuk perlindungan yang wajib diberikan pemerintah, pemerintah daerah, masyarakat, organisasi profesi, dan/atau satuan pendidikan kepada guru dalam melaksanakan tugas mencakup perlindungan ...",
      "options": [
        {
          "id": "A",
          "text": "Hukum, profesi, keselamatan dan kesehatan kerja, serta hak atas kekayaan intelektual",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Kekebalan absolut dari seluruh proses hukum pidana di luar tugas mengajar",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Pembebasan penuh dari kewajiban kode etik dan netralitas aparatur negara",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Jaminan kenaikan pangkat otomatis tanpa penilaian kinerja tahunan secara terukur dan akuntabel",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kebebasan menentukan pungutan komersial pribadi kepada orang tua siswa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pasal 39 UU No. 14/2005 menjamin 4 perlindungan guru: (1) Perlindungan hukum, (2) Perlindungan profesi, (3) Perlindungan keselamatan dan kesehatan kerja, dan (4) Perlindungan HAKI (dipertegas pula pada Permendikbud No. 10/2017).",
      "tip": "4 Perlindungan Guru (Pasal 39 UU 14/2005): Hukum, Profesi, K3, dan HAKI."
    },
    {
      "code": "SKB26B-GURU-092",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 34 - Dimensi Kompetensi Sosial & Profesional (Perdirjen GTK 2626/2023)",
      "regulationRef": "KepmenPANRB No. 674/2026; Perdirjen GTK No. 2626/B/HK.04.01/2023",
      "difficulty": "HOTS",
      "stem": "Dalam Model Kompetensi Guru (Perdirjen GTK Nomor 2626/B/HK.04.01/2023), indikator 'pengetahuan konten pembelajaran dan cara mengajarkannya', 'karakteristik dan cara belajar peserta didik', serta 'kurikulum dan cara menggunakannya' termasuk dalam dimensi ...",
      "options": [
        {
          "id": "A",
          "text": "Kompetensi Manajerial",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Kompetensi Profesional",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Kompetensi Pedagogik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Kompetensi Sosial",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Kompetensi Kepribadian",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Tiga indikator Kompetensi Profesional pada Perdirjen GTK 2626/2023 adalah: (4.1) Pengetahuan konten pembelajaran dan cara mengajarkannya, (4.2) Karakteristik dan cara belajar peserta didik, serta (4.3) Kurikulum dan cara menggunakannya.",
      "tip": "Profesional (2626/2023) = Konten & cara ajar + Karakteristik/cara belajar murid + Kurikulum & penggunaannya."
    },
    {
      "code": "SKB26B-GURU-093",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 35 - Relasi Guru-Murid & Teori Kelekatan / Sense of Belonging di Sekolah",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Penelitian pendidikan (termasuk meta-analisis John Hattie) menunjukkan bahwa kualitas hubungan guru–murid (teacher–student relationships) memiliki efek sangat tinggi terhadap keterlibatan dan capaian belajar karena ...",
      "options": [
        {
          "id": "A",
          "text": "Siswa hanya mau belajar apabila guru memberi hadiah barang setiap pertemuan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Guru menjadi teman sebaya tanpa batas aturan sehingga siswa bebas tidak mengerjakan tugas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Relasi yang hangat, adil, menghargai, dan berstandar tinggi menumbuhkan rasa memiliki",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Relasi hangat menggantikan kebutuhan guru menguasai materi bidang studi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Guru memberi nilai tinggi secara mudah kepada semua siswa agar disukai di sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Dalam meta-analisis Hattie, Teacher–Student Relationships memiliki effect size tinggi (~0,52–0,72) karena memadukan kepedulian tulus, keadilan, dan ekspektasi belajar yang mendorong keberanian mencoba.",
      "tip": "Relasi guru-murid terbaik = hangat + adil + ekspektasi tinggi -> aman secara psikologis untuk berani belajar."
    },
    {
      "code": "SKB26B-GURU-094",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 36 - School Safety: Tugas & Unsur Keanggotaan TPPK Sekolah",
      "regulationRef": "KepmenPANRB No. 674/2026; Permendikbudristek No. 46/2023",
      "difficulty": "HOTS",
      "stem": "Sesuai Permendikbudristek Nomor 46 Tahun 2023 (PPKSP), Tim Pencegahan dan Penanganan Kekerasan (TPPK) di satuan pendidikan beranggotakan jumlah gasal minimal 3 orang yang wajib terdiri atas unsur perwakilan ...",
      "options": [
        {
          "id": "A",
          "text": "Hanya petugas keamanan gerbang dan pengurus kantin sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Seluruhnya berasal dari pihak eksternal di luar lingkungan sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Hanya kepala sekolah seorang diri tanpa melibatkan guru maupun orang tua",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Pendidik dan komite sekolah/perwakilan orang tua atau wali",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Hanya perwakilan siswa kelas tertinggi tanpa keterlibatan orang dewasa",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pasal 25 Permendikbudristek 46/2023 mengatur keanggotaan TPPK berjumlah gasal minimal 3 orang yang terdiri dari perwakilan pendidik (bukan kepala sekolah) dan komite sekolah/perwakilan orang tua (dapat ditambah tendik sebagai tenaga administrasi).",
      "tip": "TPPK Sekolah (46/2023): jumlah GASAL min. 3 orang = Pendidik (bukan kepsek) + Komite/Orang Tua (+ opsional tendik)."
    },
    {
      "code": "SKB26B-GURU-095",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 36 - School Safety: Satuan Pendidikan Aman Bencana (SPAB - 3 Pilar)",
      "regulationRef": "KepmenPANRB No. 674/2026; Permendikbud No. 33/2019",
      "difficulty": "HOTS",
      "stem": "Berdasarkan Permendikbud Nomor 33 Tahun 2019 tentang Penyelenggaraan Program Satuan Pendidikan Aman Bencana (SPAB), tiga pilar utama pengurangan risiko bencana di sekolah adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Pemindahan seluruh sekolah ke kota besar, penghapusan kegiatan luar ruang, dan libur musim hujan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Pengadaan seragam khusus, sirene tunggal, dan penutupan laboratorium",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Asuransi pribadi siswa, iuran darurat wajib, dan pelaporan pascabencana saja",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Pembangunan pagar tinggi, pemasangan kamera pengawas, dan ujian daring penuh",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Fasilitas sekolah aman, manajemen bencana di sekolah, serta pendidikan pencegahan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Tiga pilar SPAB (Permendikbud 33/2019): (1) Fasilitas belajar aman, (2) Manajemen penanggulangan bencana dan kesinambungan pendidikan, dan (3) Pendidikan pengurangan risiko bencana (PRB).",
      "tip": "3 Pilar SPAB (Permendikbud 33/2019): Fasilitas Aman + Manajemen Bencana + Pendidikan Pengurangan Risiko."
    },
    {
      "code": "SKB26B-GURU-096",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 37 - Diversity: Kesetaraan Gender & Anti Bias dalam Bahan Ajar",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Contoh konkret praktik pengajaran responsif gender dan bebas bias dalam memilih bahan ajar dan interaksi kelas adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Menampilkan contoh tokoh ilmuwan, pemimpin, dan profesi secara berimbang antara laki-laki dan perempuan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "B",
          "text": "Memisahkan standar capaian kurikulum berdasarkan jenis kelamin peserta didik",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Menggunakan buku teks yang selalu menggambarkan profesi insinyur hanya untuk laki-laki",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Selalu menugaskan siswa laki-laki menjadi ketua kelompok dan siswa perempuan hanya sebagai pencatat/sekretaris",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Memberikan soal matematika lebih sulit kepada siswa laki-laki dan lebih mudah kepada siswa perempuan",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pedagogi responsif gender menjamin kesempatan belajar, representasi positif dalam bahan ajar, dan pembagian peran kepemimpinan yang setara tanpa stereotip.",
      "tip": "Responsif gender = representasi seimbang di bahan ajar + kesempatan bicara & memimpin setara."
    },
    {
      "code": "SKB26B-GURU-097",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 38 - Pengembangan Potensi: Layanan Peminatan & Asesmen Minat-Bakat",
      "regulationRef": "KepmenPANRB No. 674/2026; Surat MenPANRB B/5457/2024",
      "difficulty": "HOTS",
      "stem": "Dalam membantu peserta didik mengenali dan mengembangkan potensinya secara optimal di sekolah, sinergi peran yang tepat antara guru mata pelajaran, wali kelas, dan guru Bimbingan dan Konseling (BK) adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Guru BK hanya dipanggil ketika siswa melakukan pelanggaran berat untuk menjatuhkan sanksi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Guru mapel mengamati dan menumbuhkan potensi akademik/karya di kelas, wali kelas memantau perkembangan holistik",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "C",
          "text": "Wali kelas menentukan sepihak arah masa depan seluruh siswa tanpa mendengarkan minat mereka",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Pengembangan potensi murid diserahkan 100% hanya kepada guru ekstrakurikuler di luar jam sekolah",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Guru mata pelajaran bekerja terpisah total dan tidak pernah berbagi temuan potensi murid dengan guru BK",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Layanan pengembangan potensi peserta didik bersifat kolaboratif-holistik antara guru mapel, wali kelas, guru BK (bukan 'polisi sekolah'), dan orang tua.",
      "tip": "Guru BK = mitra pengembangan potensi, kesejahteraan psikologis, & perencanaan karier (bukan 'polisi sekolah')."
    },
    {
      "code": "SKB26B-GURU-098",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 39 - Regulasi Pengadaan & SKB CPNS Guru 2026/2027 (KepmenPANRB 674/2026 & Kemendikdasmen 26289/2026)",
      "regulationRef": "KepmenPANRB No. 674/2026; Pengumuman Kemendikdasmen No. 26289/2026",
      "difficulty": "HOTS",
      "stem": "Berdasarkan KepmenPANRB Nomor 674 Tahun 2026 dan Pengumuman Kemendikdasmen Nomor 26289/B/MDM.A/KP.01.01/2026 tentang CPNS Guru Sekolah Nasional Terintegrasi (SNT), bobot integrasi nilai akhir SKD–SKB serta rincian komponen SKB Guru Kemendikdasmen adalah ...",
      "options": [
        {
          "id": "A",
          "text": "Kelulusan ditentukan 100% oleh kepemilikan Sertifikat Pendidik tanpa mengikuti SKD dan SKB",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Nilai akhir 50% SKD + 50% SKB; dengan syarat wajib melampirkan sertifikat TOEFL saat mendaftar administrasi",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Nilai akhir 40% SKD + 60% SKB; dengan rincian SKB terdiri atas SKB CAT BKN (50%)",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "D",
          "text": "Nilai akhir 60% SKD + 40% SKB; dengan SKB 100% hanya tes wawancara lisan tanpa CAT BKN",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Nilai akhir 30% SKD + 70% SKB; seluruhnya berupa tes psikotes tertulis",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Sesuai KepmenPANRB 674/2026 (40% SKD + 60% SKB) dan Pengumuman Kemendikdasmen 26289/2026: SKB Guru SNT terdiri dari CAT BKN 50%, Praktik Mengajar 35%, dan Bahasa Inggris 15% (tidak wajib TOEFL saat melamar karena diuji di SKB tambahan).",
      "tip": "Hafal bobot resmi CPNS Guru Kemendikdasmen 2026/2027: SKD 40% + SKB 60% (CAT 50%, Praktik Mengajar 35%, B. Inggris 15%)."
    },
    {
      "code": "SKB26B-GURU-099",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 39 - Sistem Merit & Core Values ASN BerAKHLAK (UU No. 20/2023)",
      "regulationRef": "UU No. 20/2023 tentang ASN; PermenPANRB No. 7/2026",
      "difficulty": "HOTS",
      "stem": "Undang-Undang Nomor 20 Tahun 2023 tentang ASN menetapkan nilai dasar (Core Values) ASN 'BerAKHLAK' yang wajib diinternalisasi oleh seluruh PNS dan PPPK Guru. Akronim BerAKHLAK merupakan singkatan dari ...",
      "options": [
        {
          "id": "A",
          "text": "Bersih, Aktif, Kreatif, Humanis, Lugas, Amanah, dan Komunikatif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Bekerja Keras, Akuntabel, Komunikatif, Handal, Loyal, Aman, dan Kooperatif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Berorientasi Hasil, Akurat, Konsisten, Hemat, Lugas, Adaptif, dan Kompetitif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        },
        {
          "id": "E",
          "text": "Beriman, Adil, Kritis, Harmonis, Loyal, Aktif, dan Kreatif",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        }
      ],
      "explanation": "Pasal 4 UU No. 20 Tahun 2023 tentang ASN mengkodifikasi Core Values ASN BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif.",
      "tip": "Hafal tepat 7 nilai BerAKHLAK (Pasal 4 UU 20/2023): Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif."
    },
    {
      "code": "SKB26B-GURU-100",
      "category": "TWK",
      "subTrack": "TEKNIS",
      "examTrack": "CPNS",
      "testTrack": "PPPK_GURU",
      "examEdition": "2027",
      "questionPool": "both",
      "source_type": "SKB_CPNS_GURU_2026_2027_PAKET_B",
      "topic": "Butir 39 - Hak Pengembangan Kompetensi & Kewajiban Belajar Berkelanjutan ASN (UU 20/2023)",
      "regulationRef": "UU No. 20/2023 tentang ASN; PermenPANRB No. 7/2026",
      "difficulty": "HOTS",
      "stem": "Dalam UU Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara (Pasal 49), paradigma pengembangan kompetensi ASN termasuk Guru bergeser dari sekadar hak pasif menjadi kewajiban belajar terus-menerus melalui sistem pembelajaran terintegrasi (corporate university) yang menempatkan ...",
      "options": [
        {
          "id": "A",
          "text": "Guru boleh belajar melalui kuliah tatap muka penuh selama dua tahun meninggalkan tugas",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "B",
          "text": "Pegawai PPPK dikecualikan dari kewajiban dan kesempatan pengembangan kompetensi ASN",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "C",
          "text": "Pengembangan kompetensi bersifat opsional dan tidak berkaitan sama sekali dengan pengelolaan kinerja",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "D",
          "text": "Pengembangan kompetensi hanya diperuntukkan bagi pejabat struktural eselon II ke atas saja",
          "score": 0,
          "reason": "Kurang tepat (0). Tidak sesuai konsep atau ketentuan regulasi pada pertanyaan ini."
        },
        {
          "id": "E",
          "text": "Setiap ASN wajib mengembangkan kompetensi secara berkelanjutan yang terintegrasi pekerjaan",
          "score": 5,
          "reason": "Benar (+5). Sesuai standar kompetensi pedagogik dan regulasi SKB CAT CPNS Guru 2026/2027."
        }
      ],
      "explanation": "Pasal 49 UU No. 20/2023 menetapkan bahwa setiap Pegawai ASN (baik PNS maupun PPPK) WAJIB melakukan pengembangan kompetensi melalui pembelajaran terus-menerus (continuous learning) yang terintegrasi dengan pekerjaan.",
      "tip": "UU ASN 20/2023 Pasal 49: Pengembangan kompetensi adalah KEWAJIBAN belajar berkelanjutan bagi PNS & PPPK terintegrasi dengan kerja."
    }
  ];

export const SKB_CPNS_GURU_2026_ALL: Question[] = [
  ...SKB_CPNS_GURU_2026_PAKET_A,
  ...SKB_CPNS_GURU_2026_PAKET_B
];
