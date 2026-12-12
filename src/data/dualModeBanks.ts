import type { ExamEdition, Question, TrialTrackId } from '../types';
import { ALL_2027_QUESTIONS } from './bank2027';
import { CAT_2025_2026_2027_DEEP_BANK } from './cat2025_2026_2027Bank';

export interface TrialTrackMeta {
  id: TrialTrackId;
  label: string;
  shortLabel: string;
  subtitle: string;
  blueprintRef: string;
  subtestsLabel: string;
  passingSummary: string;
}

export const TRIAL_TRACKS: TrialTrackMeta[] = [
  {
    id: 'CPNS_UMUM',
    label: 'SKD CPNS Umum',
    shortLabel: 'SKD CPNS Umum',
    subtitle: 'TWK, TIU, dan TKP standar CAT BKN',
    blueprintRef: 'KepmenPANRB No. 321/2024 & Kisi-kisi SKD 2027',
    subtestsLabel: 'TWK · TIU · TKP',
    passingSummary: 'PG Resmi: TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166'
  },
  {
    id: 'PPPK_GURU',
    label: 'CPNS - PPPK Guru',
    shortLabel: 'CPNS - PPPK Guru',
    subtitle: 'SJT Pedagogik, Manajerial, Sosiokultural & Wawancara',
    blueprintRef: 'KepmenPANRB No. 348/2024 & Kebijakan Kemendikdasmen 2027',
    subtestsLabel: 'SJT Guru · Manajerial · Sosiokultural · Wawancara',
    passingSummary: 'Fokus: SJT Pedagogik, Deep Learning 2027 & PPKSP'
  },
  {
    id: 'PPPK_NAKES',
    label: 'CPNS - PPPK Nakes',
    shortLabel: 'CPNS - PPPK Nakes',
    subtitle: 'Teknis Klinis, Keselamatan Pasien, ManSos & Wawancara',
    blueprintRef: 'KepmenPANRB No. 349/2024 & UU Kesehatan No. 17/2023',
    subtestsLabel: 'Teknis Klinis · Manajerial · Sosiokultural · Wawancara',
    passingSummary: 'Fokus: 6 SKP, Triase, ILP 5 Klaster & SATUSEHAT 2027'
  },
  {
    id: 'PPPK_NONGURU_TEKNIS',
    label: 'PPPK Non-Guru & Teknis',
    shortLabel: 'PPPK Teknis & Non-Guru',
    subtitle: 'Teknis Administrasi, Layanan Operasional, ManSos & Wawancara',
    blueprintRef: 'KepmenPANRB No. 347/2024 & Arsitektur SPBE / INA Digital 2027',
    subtestsLabel: 'Teknis Operasional · Manajerial · Sosiokultural · Wawancara',
    passingSummary: 'Fokus: SRIKANDI, Pelayanan Publik, PBJ & INA Digital 2027'
  }
];

/* ============================================================================
   1. UJI COBA TRACK 1: SKD CPNS UMUM
   Komposisi Presisi: 6 Soal CAT Tahun 2025 + 4 Soal Terbaru CAT Tahun 2027
   ============================================================================ */
const CPNS_UMUM_TRIAL_2025: Question[] = [
  {
    code: 'DEMO-1',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TIU · Berhitung Cepat Persentase (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 (FR TIU Numerik 2025)',
    difficulty: 'Sedang',
    stem: 'Sebuah buku berharga Rp80.000 mendapat diskon 25%. Berapa harga yang dibayar?',
    options: [
      {
        id: 'A',
        text: 'Rp20.000',
        score: 0,
        reason: 'Rp20.000 adalah besar potongan diskonnya (25% × Rp80.000), bukan harga yang dibayar.'
      },
      {
        id: 'B',
        text: 'Rp55.000',
        score: 0,
        reason: 'Rp80.000 − Rp20.000 adalah Rp60.000, bukan Rp55.000.'
      },
      {
        id: 'C',
        text: 'Rp60.000',
        score: 5,
        reason: 'Tepat. Potongan 25% × Rp80.000 = Rp20.000, sehingga harga bayar = Rp80.000 − Rp20.000 = Rp60.000.'
      },
      {
        id: 'D',
        text: 'Rp65.000',
        score: 0,
        reason: 'Rp65.000 hanya potongan Rp15.000 (18,75%).'
      },
      {
        id: 'E',
        text: 'Rp75.000',
        score: 0,
        reason: 'Rp75.000 hanya potongan Rp5.000.'
      }
    ],
    explanation:
      'Langkah 1: cari potongan, 25% × Rp80.000 = Rp20.000. Langkah 2: kurangi harga awal, Rp80.000 − Rp20.000 = Rp60.000. Jadi, jawaban C. Rp20.000 adalah potongannya, bukan harga akhirnya.',
    tip: 'Pola FR TIU 2025: Diskon 25% berarti cukup bayar 75% (3/4) dari harga awal → 3/4 × 80.000 = Rp60.000.'
  },
  {
    code: 'DEMO-2',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TWK · Pilar Negara & Pengamalan Pancasila (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 (FR TWK Pilar Negara 2025)',
    difficulty: 'Sedang',
    stem: 'Pengambilan keputusan bersama dalam rapat warga melalui musyawarah untuk mencapai mufakat dengan menghargai pendapat minoritas merupakan pengamalan Pancasila sila ke-...',
    options: [
      {
        id: 'A',
        text: 'Kedua (Kemanusiaan yang Adil dan Beradab)',
        score: 0,
        reason: 'Sila kedua menekankan persamaan derajat, empati, dan hak asasi manusia.'
      },
      {
        id: 'B',
        text: 'Keempat (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan)',
        score: 5,
        reason: 'Tepat. Musyawarah mufakat dan tidak memaksakan kehendak adalah inti Sila Keempat.'
      },
      {
        id: 'C',
        text: 'Ketiga (Persatuan Indonesia)',
        score: 0,
        reason: 'Sila ketiga berfokus pada cinta tanah air dan persatuan bangsa.'
      },
      {
        id: 'D',
        text: 'Kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia)',
        score: 0,
        reason: 'Sila kelima berfokus pada pemerataan keadilan dan kesejahteraan sosial.'
      },
      {
        id: 'E',
        text: 'Kesatu (Ketuhanan Yang Maha Esa)',
        score: 0,
        reason: 'Sila kesatu berfokus pada toleransi dan kebebasan beragama.'
      }
    ],
    explanation:
      'Sila keempat Pancasila menegaskan bahwa setiap keputusan yang menyangkut kepentingan bersama ditempuh melalui musyawarah mufakat dengan semangat kekeluargaan dan tanpa memaksakan kehendak.',
    tip: 'Kata kunci Sila ke-4 pada FR TWK 2025: musyawarah, mufakat, rapat warga, demokrasi deliberatif, dan menerima hasil keputusan bersama.'
  },
  {
    code: 'DEMO-3',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TKP · Pelayanan Publik Ramah & Solutif (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 (FR TKP Pelayanan Publik 2025)',
    difficulty: 'Sedang',
    stem: 'Seorang warga lanjut usia kebingungan saat harus mengisi formulir antrean daring di loket pelayanan Anda sementara antrean di belakangnya cukup ramai. Sikap Anda yang paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyuruhnya meminta bantuan keluarga yang lebih muda sebelum kembali ke loket',
        score: 2,
        reason: 'Bobot 2/5. Kurang empatik dan menghambat akses layanan bagi kelompok rentan.'
      },
      {
        id: 'B',
        text: 'Menjelaskan cara pengisian secara lisan dari balik kaca loket secepat mungkin',
        score: 3,
        reason: 'Bobot 3/5. Cukup membantu tetapi lansia sering masih memerlukan pendampingan langsung.'
      },
      {
        id: 'C',
        text: 'Menyapa dengan ramah, membantu mengarahkan pengisian formulir melalui jalur prioritas kelompok rentan, sekaligus memastikan antrean reguler tetap terlayani tertib',
        score: 5,
        reason: 'Bobot 5/5. Memenuhi standar pelayanan inklusif (UU 25/2009), empatik, dan tetap menjaga ketertiban antrean.'
      },
      {
        id: 'D',
        text: 'Memintanya mundur terlebih dahulu hingga antrean selesai baru dilayani di akhir jam kerja',
        score: 1,
        reason: 'Bobot 1/5. Diskriminatif terhadap kelompok rentan/lansia.'
      },
      {
        id: 'E',
        text: 'Membantunya mengisi seluruh formulir di loket reguler meski antrean belakang menunggu cukup lama',
        score: 4,
        reason: 'Bobot 4/5. Sangat membantu warga, namun lebih optimal jika memanfaatkan jalur prioritas agar antrean reguler tidak tersendat.'
      }
    ],
    explanation:
      'Pada TKP Pelayanan Publik CAT BKN 2025, pilihan bernilai 5 selalu menggabungkan sikap ramah, keberpihakan pada kelompok rentan (lansia/disabilitas sesuai UU No. 25/2009), dan solusi operasional agar antrean umum tetap berjalan lancar.',
    tip: 'Pola TKP skor 5: Ramah + Solutif + Adil bagi seluruh pemohon layanan tanpa mengabaikan SOP.'
  },
  {
    code: 'CPNS25-T4',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TIU · Deret Angka Bertingkat (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 (FR TIU Deret 2025)',
    difficulty: 'Sedang',
    stem: 'Tentukan bilangan berikutnya yang tepat untuk melengkapi pola deret berikut: 3, 5, 9, 17, 33, ...',
    options: [
      {
        id: 'A',
        text: '49',
        score: 0,
        reason: '49 berasal dari penambahan +16 secara tetap, padahal selisihnya berlipat dua.'
      },
      {
        id: 'B',
        text: '57',
        score: 0,
        reason: '33 + 24 = 57, tidak mengikuti rasio selisih geometri ×2.'
      },
      {
        id: 'C',
        text: '65',
        score: 5,
        reason: 'Tepat. Pola selisihnya +2, +4, +8, +16, sehingga selisih berikutnya +32 → 33 + 32 = 65 (atau rumus 2n − 1).'
      },
      {
        id: 'D',
        text: '66',
        score: 0,
        reason: '66 adalah 33 × 2, lupa dikurangi 1 pada pola 2n − 1.'
      },
      {
        id: 'E',
        text: '67',
        score: 0,
        reason: '67 melebihi hasil pola 2(33) − 1 = 65.'
      }
    ],
    explanation:
      'Analisis selisih antar suku: 5−3 = 2, 9−5 = 4, 17−9 = 8, 33−17 = 16. Terlihat selisih selalu dikali 2, maka selisih berikutnya adalah 16 × 2 = 32. Jadi suku selanjutnya = 33 + 32 = 65.',
    tip: 'Saat deret melonjak cepat di TIU CAT 2025, cek selisih tingkat pertama—jika membentuk 2, 4, 8, 16, kalikan dua untuk lompatan berikutnya.'
  },
  {
    code: 'CPNS25-T5',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TWK · Integritas & Anti-Gratifikasi ASN (CAT 2025)',
    regulationRef: 'UU No. 20/2001 Pasal 12B & KepmenPANRB No. 321/2024 (FR TWK 2025)',
    difficulty: 'HOTS',
    stem: 'Sebagai pejabat pembuat komitmen, Anda menerima parsel bernilai tinggi dari rekanan pemenang tender yang dikirim langsung ke rumah saat hari raya dan sulit ditolak seketika karena kurir segera pergi. Tindakan paling berintegritas sesuai ketentuan peraturan perundang-undangan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyimpannya di rumah terlebih dahulu selama tidak memengaruhi keputusan proyek berikutnya',
        score: 0,
        reason: 'Menerima gratifikasi berhubungan dengan jabatan tanpa melapor melanggar Pasal 12B UU Tipikor.'
      },
      {
        id: 'B',
        text: 'Membagikannya kepada tetangga sekitar agar tidak dinikmati sendiri oleh keluarga',
        score: 0,
        reason: 'Mengalihkan gratifikasi tanpa pelaporan tetap melanggar mekanisme pelaporan KPK/UPG.'
      },
      {
        id: 'C',
        text: 'Melaporkannya kepada Unit Pengendalian Gratifikasi (UPG) instansi atau KPK paling lambat 30 hari kerja sejak diterima untuk ditetapkan status kepemilikannya',
        score: 5,
        reason: 'Tepat. Pasal 12C UU No. 20/2001 menetapkan pelaporan gratifikasi ke KPK maksimal 30 hari kerja sejak tanggal diterima.'
      },
      {
        id: 'D',
        text: 'Menjual parsel tersebut dan memasukkan uangnya ke kas pribadi sebagai kompensasi lembur',
        score: 0,
        reason: 'Tindakan tersebut merupakan bentuk suap/gratifikasi ilegal yang dapat dipidana.'
      },
      {
        id: 'E',
        text: 'Mengembalikannya melalui staf tanpa berita acara dan tanpa pencatatan di instansi',
        score: 0,
        reason: 'Tanpa dokumentasi dan pelaporan UPG/KPK, tidak ada akuntabilitas hukum apabila terjadi audit.'
      }
    ],
    explanation:
      'Sesuai Pasal 12B dan Pasal 12C UU No. 20 Tahun 2001 tentang Pemberantasan Tindak Pidana Korupsi, setiap gratifikasi yang berhubungan dengan jabatan dan berlawanan dengan kewajiban wajib dilaporkan ke KPK (atau melalui UPG instansi) paling lambat 30 hari kerja sejak diterima.',
    tip: 'Angka emas FR TWK Integritas 2025: batas lapor gratifikasi ke KPK adalah 30 hari kerja (bukan hari kalender).'
  },
  {
    code: 'CPNS25-T6',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TKP · Anti-Radikalisme & Wawasan Kebangsaan (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 (FR TKP Anti-Radikalisme 2025)',
    difficulty: 'HOTS',
    stem: 'Di grup percakapan resmi antarpegawai unit kerja, seorang rekan membagikan tautan artikel yang merendahkan ideologi Pancasila dan mengajak pegawai untuk memboikot upacara hari besar nasional. Sikap Anda yang paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengingatkan secara santun dan tegas di grup mengenai kode etik ASN dan kesetiaan pada Pancasila, mengimbau penghapusan konten provokatif, serta melaporkannya secara berjenjang kepada atasan/pembina kepegawaian jika berulang',
        score: 5,
        reason: 'Bobot 5/5. Tegas membela ideologi negara, menjaga kondusivitas komunikasi, dan menempuh mekanisme pembinaan berjenjang.'
      },
      {
        id: 'B',
        text: 'Menegur rekan tersebut secara pribadi lewat pesan langsung agar tidak lagi menyebarkan tautan serupa di grup kerja',
        score: 4,
        reason: 'Bobot 4/5. Baik secara etika komunikasi, tetapi belum menetralkan pengaruh konten di grup publik unit kerja.'
      },
      {
        id: 'C',
        text: 'Membiarkan saja pesan tersebut tenggelam oleh pesan dinas lain agar tidak menimbulkan perdebatan',
        score: 2,
        reason: 'Bobot 2/5. Pembiaran terhadap konten anti-Pancasila di kanal dinas bertentangan dengan nilai anti-radikalisme ASN.'
      },
      {
        id: 'D',
        text: 'Membalas dengan kata-kata keras dan mengecam latar belakang pribadi rekan tersebut di hadapan seluruh anggota grup',
        score: 3,
        reason: 'Bobot 3/5. Menolak radikalisme sudah benar, namun pendekatan emosional memicu konflik horizontal.'
      },
      {
        id: 'E',
        text: 'Ikut meneruskan artikel tersebut ke grup lain sekadar untuk mengetahui reaksi pegawai di unit berbeda',
        score: 1,
        reason: 'Bobot 1/5. Turut menyebarluaskan paham yang bertentangan dengan Pancasila.'
      }
    ],
    explanation:
      'Indikator TKP Anti-Radikalisme menuntut ASN bersikap proaktif, tegas, namun tetap konstruktif dan prosedural dalam menangkal penyebaran paham intoleran atau anti-Pancasila di lingkungan kerja.',
    tip: 'Pola TKP Anti-Radikalisme skor 5: Tolak tegas konten radikal secara santun + jaga kanal resmi + lapor berjenjang ke atasan.'
  }
];

const CPNS_UMUM_TRIAL_2027: Question[] = [
  {
    code: 'CPNS27-T7',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TWK · UU ASN No. 20/2023 & Bela Negara Siber (CAT 2027)',
    regulationRef: 'UU No. 20 Tahun 2023 (ASN) & UUD 1945 Pasal 27 ayat (3)',
    difficulty: 'HOTS',
    stem: 'Dalam menghadapi ancaman serangan siber dan disinformasi digital yang menargetkan infrastruktur layanan publik nasional pada era transformasi pemerintahan 2027, wujud paling konkret pelaksanaan Bela Negara (Pasal 27 ayat 3 UUD 1945) dan nilai dasar BerAKHLAK bagi seorang ASN pelaksana adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyerahkan seluruh keamanan data instansi sepenuhnya kepada tim IT pusat karena pegawai operasional tidak memiliki latar belakang keamanan siber',
        score: 0,
        reason: 'Keamanan siber instansi adalah tanggung jawab bersama seluruh pengguna layanan digital pemerintah.'
      },
      {
        id: 'B',
        text: 'Menerapkan higienitas siber (autentikasi multifaktor, verifikasi sumber sebelum berbagi informasi, dan tidak menggunakan akun/perangkat pribadi untuk data rahasia dinas) serta segera melapor ke CSIRT instansi saat menemukan anomali',
        score: 5,
        reason: 'Tepat. Bela Negara non-fisik di era digital diwujudkan melalui disiplin keamanan informasi, ketahanan terhadap hoaks, dan kepatuhan pelaporan insiden siber.'
      },
      {
        id: 'C',
        text: 'Mengunduh seluruh basis data kependudukan ke penyimpanan cloud pribadi agar layanan tetap berjalan saat server kantor mengalami gangguan',
        score: 0,
        reason: 'Menyalin data rahasia ke cloud pribadi melanggar keamanan informasi dan UU PDP.'
      },
      {
        id: 'D',
        text: 'Menggunakan aplikasi perpesanan tidak resmi yang lebih cepat untuk mengirim dokumen berklasifikasi rahasia negara',
        score: 0,
        reason: 'Pengiriman dokumen rahasia melalui kanal tidak resmi membuka celah kebocoran data negara.'
      },
      {
        id: 'E',
        text: 'Membalas akun penyebar disinformasi secara anonim menggunakan akun media sosial pribadi di luar jam kantor',
        score: 0,
        reason: 'Kontra-narasi anonim tanpa verifikasi resmi berisiko memperkeruh ruang digital dan melanggar kode etik ASN.'
      }
    ],
    explanation:
      'Kisi-kisi TWK CAT 2027 mengaitkan Bela Negara (Pasal 27 ayat 3 UUD 1945) dengan ketahanan siber (cyber resilience) dan core values BerAKHLAK (Akuntabel & Loyal) pada UU No. 20 Tahun 2023. Disiplin autentikasi, proteksi data dinas, dan pelaporan insiden ke CSIRT merupakan wujud nyata Bela Negara modern.',
    tip: 'Kisi-kisi TWK 2027: Bela Negara kini mencakup keamanan siber, proteksi data negara, dan literasi anti-disinformasi.'
  },
  {
    code: 'CPNS27-T8',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TIU · Penalaran Analitis Susunan Kursi (CAT 2027)',
    regulationRef: 'Kisi-kisi TIU Verbal Analitis CAT BKN 2027',
    difficulty: 'HOTS',
    stem: 'Lima peserta rapat koordinasi SPBE (A, B, C, D, dan E) duduk berderet pada kursi nomor 1 (paling kiri) sampai 5 (paling kanan) dengan ketentuan: (1) A duduk tepat di sebelah kiri B; (2) C duduk di kursi ujung paling kanan; (3) D duduk tepat di antara B dan C; (4) E duduk di kursi paling kiri. Siapakah yang duduk tepat di kursi tengah (kursi nomor 3)?',
    options: [
      {
        id: 'A',
        text: 'A',
        score: 0,
        reason: 'A berada di kursi nomor 2.'
      },
      {
        id: 'B',
        text: 'B',
        score: 5,
        reason: 'Tepat. Urutan mutlak dari kiri ke kanan (1–5) adalah E – A – B – D – C, sehingga kursi nomor 3 ditempati B.'
      },
      {
        id: 'C',
        text: 'C',
        score: 0,
        reason: 'C berada di kursi ujung kanan (nomor 5).'
      },
      {
        id: 'D',
        text: 'D',
        score: 0,
        reason: 'D berada di kursi nomor 4 (di antara B dan C).'
      },
      {
        id: 'E',
        text: 'E',
        score: 0,
        reason: 'E berada di kursi paling kiri (nomor 1).'
      }
    ],
    explanation:
      'Petakan posisi tetap terlebih dahulu: Kursi 1 = E, Kursi 5 = C. Karena D berada tepat di antara B dan C, maka posisi (B, D, C) menempati kursi (3, 4, 5). Selanjutnya A tepat di kiri B, maka A menempati kursi 2. Susunan lengkap: 1:E, 2:A, 3:B, 4:D, 5:C. Kursi tengah (nomor 3) ditempati B.',
    tip: 'Strategi TIU Analitis 2027: kunci posisi ujung terlebih dahulu (kursi 1 & 5), lalu masukkan blok berdekatan (A-B dan B-D-C).'
  },
  {
    code: 'CPNS27-T9',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TKP · TIK, UU PDP & Tata Kelola AI Pemerintahan (CAT 2027)',
    regulationRef: 'UU No. 27 Tahun 2022 (UU PDP) & SE Menkominfo Etika AI',
    difficulty: 'HOTS',
    stem: 'Untuk mempercepat penyusunan ringkasan laporan evaluasi bantuan sosial yang memuat nama lengkap, NIK, alamat, dan riwayat kesehatan penerima manfaat, seorang rekan menyarankan agar seluruh tabel mentah tersebut langsung diunggah ke layanan AI generatif publik gratis. Sikap Anda yang paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menolak pengunggahan data pribadi ke AI publik, mengusulkan anonimisasi/penyamaran seluruh identitas (NIK, nama, alamat) atau penggunaan perangkat analisis internal terotorisasi, serta mengingatkan prinsip UU Pelindungan Data Pribadi kepada tim',
        score: 5,
        reason: 'Bobot 5/5. Memanfaatkan teknologi secara bertanggung jawab, patuh UU PDP No. 27/2022, dan memberi solusi kerja yang aman.'
      },
      {
        id: 'B',
        text: 'Menghapus kolom NIK saja lalu tetap mengunggah nama lengkap dan alamat penerima ke layanan AI publik agar proses ringkasan cepat selesai',
        score: 3,
        reason: 'Bobot 3/5. Nama lengkap dan alamat tetap merupakan data pribadi spesifik/umum yang tidak boleh bocor ke pihak ketiga.'
      },
      {
        id: 'C',
        text: 'Menolak penggunaan AI sama sekali untuk semua pekerjaan administrasi dan memaksa seluruh tim merekap secara manual di buku tulis',
        score: 2,
        reason: 'Bobot 2/5. Kurang adaptif terhadap teknologi; solusi seharusnya adalah pemanfaatan teknologi yang aman dan patuh regulasi.'
      },
      {
        id: 'D',
        text: 'Menyetujui usulan rekan tersebut asalkan riwayat obrolan di aplikasi AI langsung dihapus setelah ringkasan selesai',
        score: 1,
        reason: 'Bobot 1/5. Menghapus riwayat tampilan tidak menjamin data tidak tersimpan di server pihak ketiga luar negeri.'
      },
      {
        id: 'E',
        text: 'Menggunakan fitur pengolah data luring (spreadsheet/skrip internal kantor) untuk menyusun ringkasan secara aman tanpa mengunggah data ke internet',
        score: 4,
        reason: 'Bobot 4/5. Aman dari sisi privasi data, tetapi lebih optimal jika juga mengedukasi tim mengenai standar UU PDP.'
      }
    ],
    explanation:
      'Kisi-kisi TKP TIK 2027 menekankan literasi AI yang aman dan kepatuhan penuh terhadap UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi. Data pribadi masyarakat (nama, NIK, alamat, data kesehatan) dilarang keras diunggah ke layanan AI publik tanpa anonimisasi dan dasar hukum.',
    tip: 'Pola TKP TIK 2027 skor 5: Adaptif teknologi + Patuh UU PDP (anonimisasi / sistem internal) + Edukasi tim.'
  },
  {
    code: 'CPNS27-T10',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TKP · Profesionalisme SPBE / INA Digital & Netralitas (CAT 2027)',
    regulationRef: 'Perpres No. 82/2023 (INA Digital) & UU No. 20/2023 (ASN)',
    difficulty: 'HOTS',
    stem: 'Instansi Anda mulai mengintegrasikan portal layanan ke ekosistem layanan digital terpadu (INA Digital / SPBE) sehingga beberapa petugas senior kesulitan beradaptasi dan mengeluh sistem baru memperlambat kinerja awal. Sebagai pegawai yang lebih memahami alur digital, langkah terbaik Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Berinisiatif membuat panduan ringkas bergambar, menawarkan pendampingan praktik langsung di sela jam kerja tanpa menggurui, serta menghimpun kendala teknis lapangan untuk dilaporkan ke pengelola sistem SPBE',
        score: 5,
        reason: 'Bobot 5/5. Memadukan kolaborasi lintas generasi, adaptasi digital SPBE, dan umpan balik perbaikan sistem.'
      },
      {
        id: 'B',
        text: 'Mengambil alih seluruh pekerjaan input data para pegawai senior tersebut agar target harian unit tetap tercapai',
        score: 3,
        reason: 'Bobot 3/5. Solusi jangka pendek tetapi tidak membangun kemandirian kompetensi digital rekan kerja.'
      },
      {
        id: 'C',
        text: 'Menyarankan atasan agar memindahkan pegawai senior yang lambat beradaptasi ke bagian arsip manual',
        score: 2,
        reason: 'Bobot 2/5. Kurang membangun jejaring kerja dan kolaborasi tim.'
      },
      {
        id: 'D',
        text: 'Menunggu jadwal bimbingan teknis resmi dari pusat agar tidak terkesan melangkahi kewenangan atasan',
        score: 4,
        reason: 'Bobot 4/5. Tertib prosedural, namun kurang proaktif mengatasi hambatan layanan saat ini.'
      },
      {
        id: 'E',
        text: 'Membiarkan mereka kembali menggunakan pencatatan manual sepenuhnya agar tidak terjadi keluhan',
        score: 1,
        reason: 'Bobot 1/5. Menghambat agenda transformasi digital nasional (SPBE).'
      }
    ],
    explanation:
      'Dalam kisi-kisi TKP Jejaring Kerja & TIK 2027, integrasi SPBE/INA Digital menuntut ASN yang kolaboratif: tidak mengambil alih tugas rekan secara pasif, melainkan memberdayakan rekan melalui panduan praktis dan menyampaikan umpan balik teknis yang terukur.',
    tip: 'Pola TKP Transformasi Digital 2027: Dampingi rekan + Buat panduan praktis + Salurkan umpan balik sistem secara konstruktif.'
  }
];

/* ============================================================================
   2. UJI COBA TRACK 2: CPNS - PPPK GURU
   Komposisi Presisi: 6 Soal CAT Tahun 2025 + 4 Soal Terbaru CAT Tahun 2027
   ============================================================================ */
const PPPK_GURU_TRIAL_2025: Question[] = [
  {
    code: 'GURU25-T1',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'SJT Teknis Guru · Pembelajaran Berdiferensiasi (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 348/2024 (SJT Pedagogik PPPK Guru 2025)',
    difficulty: 'HOTS',
    stem: 'Di kelas Anda terdapat keragaman kesiapan belajar yang mencolok: 8 peserta didik sudah menguasai konsep pecahan secara cepat, 18 peserta didik berada pada tahap berkembang, dan 5 peserta didik masih kesulitan memahami konsep dasar pembagian. Tindakan pembelajaran berdiferensiasi yang paling tepat Anda lakukan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyusun asesmen diagnostik awal lalu mengelompokkan aktivitas belajar secara fleksibel: pendampingan konkret/scaffolding bagi 5 murid yang kesulitan, latihan terbimbing bagi kelompok berkembang, dan proyek pengayaan menantang bagi kelompok mahir',
        score: 5,
        reason: 'Bobot 5/5. Menerapkan diferensiasi proses dan konten secara akurat berbasis kebutuhan belajar tanpa melabeli murid.'
      },
      {
        id: 'B',
        text: 'Menyamakan seluruh lembar kerja kelas agar adil, lalu meminta 8 murid yang cepat selesai untuk duduk tenang menunggu',
        score: 2,
        reason: 'Bobot 2/5. Mengabaikan kebutuhan belajar murid yang kesulitan maupun potensi murid yang mahir.'
      },
      {
        id: 'C',
        text: 'Memfokuskan seluruh jam pelajaran hanya untuk mengulang materi dasar bagi 5 murid yang kesulitan hingga mereka menyamai teman lainnya',
        score: 3,
        reason: 'Bobot 3/5. Membantu murid tertinggal tetapi menahan perkembangan belajar mayoritas kelas.'
      },
      {
        id: 'D',
        text: 'Memberikan tambahan jam les mandiri di luar jam sekolah bagi 5 murid yang kesulitan sambil tetap mengajar dengan satu pola di kelas',
        score: 4,
        reason: 'Bobot 4/5. Baik sebagai intervensi lanjutan, namun belum mendiferensiasi proses belajar di dalam kelas utama.'
      },
      {
        id: 'E',
        text: 'Mengajar sesuai kecepatan 8 murid tercepat agar target silabus selesai lebih awal',
        score: 1,
        reason: 'Bobot 1/5. Berisiko meninggalkan sebagian besar peserta didik tanpa pemahaman konseptual.'
      }
    ],
    explanation:
      'Dalam SJT PPPK Guru 2025, standar tertinggi kompetensi pedagogik adalah melaksanakan pembelajaran berdiferensiasi (konten, proses, produk) berbasis hasil asesmen awal dengan pengelompokan fleksibel dan scaffolding terarah.',
    tip: 'Kunci SJT Guru 2025 (skor 5): Asesmen awal + Scaffolding untuk yang tertinggal + Pengayaan untuk yang mahir.'
  },
  {
    code: 'GURU25-T2',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'SJT Teknis Guru · Penanganan Perundungan & PPKSP (CAT 2025)',
    regulationRef: 'Permendikbudristek No. 46 Tahun 2023 (PPKSP) · FR Guru 2025',
    difficulty: 'HOTS',
    stem: 'Saat jam istirahat, Anda memergoki dua siswa kelas VIII mengejek dan menyembunyikan tas seorang siswa pendiam hingga siswa tersebut menangis dan enggan masuk kelas. Langkah paling tepat sesuai prinsip satuan pendidikan aman (Permendikbudristek No. 46/2023) adalah ...',
    options: [
      {
        id: 'A',
        text: 'Segera menghentikan tindakan perundungan, menenangkan dan melindungi korban terlebih dahulu, melakukan klarifikasi terpisah secara tenang, serta berkoordinasi dengan guru BK/TPPK dan orang tua untuk pembinaan restoratif',
        score: 5,
        reason: 'Bobot 5/5. Mematuhi prosedur PPKSP: hentikan kekerasan, utamakan pemulihan/keamanan korban, klarifikasi objektif, dan libatkan TPPK/BK.'
      },
      {
        id: 'B',
        text: 'Menegur kedua pelaku di tempat dan langsung menyuruh mereka bersalaman dengan korban di depan kelas agar masalah selesai hari itu juga',
        score: 3,
        reason: 'Bobot 3/5. Perdamaian paksa di depan umum belum memulihkan psikologis korban dan berisiko memicu perundungan balasan.'
      },
      {
        id: 'C',
        text: 'Menghukum fisik ringan kedua pelaku di lapangan agar menimbulkan efek jera bagi siswa lain',
        score: 1,
        reason: 'Bobot 1/5. Hukuman fisik melanggar Permendikbudristek No. 46/2023 dan UU Perlindungan Anak.'
      },
      {
        id: 'D',
        text: 'Melaporkan kejadian ke guru BK secara tertulis namun tidak menanyakan kondisi korban terlebih dahulu',
        score: 4,
        reason: 'Bobot 4/5. Melibatkan BK sudah tepat, tetapi guru di lokasi wajib segera memberi rasa aman awal kepada korban.'
      },
      {
        id: 'E',
        text: 'Menganggap hal tersebut sekadar candaan biasa anak remaja dan meminta korban lebih kuat mental',
        score: 2,
        reason: 'Bobot 2/5. Menormalisasi perundungan (victim blaming) melanggar kode etik pendidik.'
      }
    ],
    explanation:
      'Permendikbudristek No. 46 Tahun 2023 tentang PPKSP menegaskan prinsip berpihak pada korban, bebas hukuman fisik, serta koordinasi terstruktur bersama Tim Pencegahan dan Penanganan Kekerasan (TPPK), guru BK, dan orang tua.',
    tip: 'Urutan emas SJT PPKSP Guru 2025: Hentikan segera → Amankan & tenangkan korban → Klarifikasi terpisah → Koordinasi BK/TPPK.'
  },
  {
    code: 'GURU25-T3',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'SJT Teknis Guru · Pendidikan Inklusif & PPI/IEP (CAT 2025)',
    regulationRef: 'PP No. 13 Tahun 2020 & KepmenPANRB No. 348/2024',
    difficulty: 'Sedang',
    stem: 'Di kelas reguler Anda terdapat seorang peserta didik dengan hambatan pendengaran ringan yang sering tertinggal saat guru menjelaskan sambil berjalan membelakangi kelas. Penyesuaian pedagogik (akomodasi layak) yang paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menempatkannya di barisan depan dengan pencahayaan baik, berbicara menghadap siswa dengan artikulasi jelas, melengkapi penjelasan dengan media visual/teks ringkas, serta menyusun Program Pembelajaran Individual (PPI) bersama tim sekolah',
        score: 5,
        reason: 'Bobot 5/5. Menerapkan akomodasi layak secara menyeluruh (posisi duduk, komunikasi visual, dan PPI/IEP).'
      },
      {
        id: 'B',
        text: 'Menempatkannya di barisan paling depan tanpa mengubah cara penyampaian materi di papan tulis',
        score: 4,
        reason: 'Bobot 4/5. Membantu jarak dengar, namun masih kurang dukungan visual dan PPI.'
      },
      {
        id: 'C',
        text: 'Meminta teman sebangkunya selalu mencatat ulang seluruh penjelasan guru setiap hari',
        score: 3,
        reason: 'Bobot 3/5. Membantu sementara tetapi membebani teman sebaya dan tidak meningkatkan kemandirian.'
      },
      {
        id: 'D',
        text: 'Menurunkan standar penilaian kelulusan anak tersebut tanpa memberikan bantuan belajar di kelas',
        score: 2,
        reason: 'Bobot 2/5. Menghilangkan kesempatan belajar optimal peserta didik berkebutuhan khusus.'
      },
      {
        id: 'E',
        text: 'Menyarankan orang tua memindahkan anaknya ke SLB karena kelas reguler tidak cocok baginya',
        score: 1,
        reason: 'Bobot 1/5. Bertentangan dengan amanat pendidikan inklusif dan akomodasi layak.'
      }
    ],
    explanation:
      'Sesuai PP No. 13 Tahun 2020 tentang Akomodasi yang Layak untuk Peserta Didik Penyandang Disabilitas, guru kelas reguler wajib melakukan penyesuaian media, posisi duduk, pola komunikasi, dan penyusunan PPI (Program Pembelajaran Individual).',
    tip: 'Kata kunci SJT Pendidikan Inklusif: Akomodasi layak + Media visual + PPI/IEP (bukan menyarankan pindah sekolah).'
  },
  {
    code: 'GURU25-T4',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'SJT Teknis Guru · Asesmen Formatif & Umpan Balik (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 348/2024 (FR Asesmen PPPK Guru 2025)',
    difficulty: 'Sedang',
    stem: 'Hasil ulangan harian menunjukkan 65% peserta didik keliru menyelesaikan soal cerita matematika karena salah menafsirkan informasi awal pada soal, bukan karena lemah berhitung. Tindak lanjut asesmen formatif yang paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Melakukan refleksi dan pembelajaran ulang terfokus pada strategi membaca soal cerita (mengidentifikasi diketahui dan ditanyakan) dengan contoh kontekstual serta umpan balik spesifik sebelum melanjutkan bab baru',
        score: 5,
        reason: 'Bobot 5/5. Memanfaatkan hasil asesmen formatif tepat pada akar miskonsepsi peserta didik.'
      },
      {
        id: 'B',
        text: 'Memberikan soal remedi identik sebanyak 20 nomor agar siswa menghafal pola jawabannya',
        score: 3,
        reason: 'Bobot 3/5. Drill tanpa perbaikan miskonsepsi literasi soal tidak menyelesaikan akar masalah.'
      },
      {
        id: 'C',
        text: 'Menaikkan skor seluruh siswa secara proporsional agar rata-rata kelas memenuhi KKM',
        score: 1,
        reason: 'Bobot 1/5. Manipulasi nilai mengaburkan kebutuhan belajar siswa dan melanggar integritas penilaian.'
      },
      {
        id: 'D',
        text: 'Membagikan kunci jawaban lengkap lalu meminta siswa menyalinnya di buku catatan dan segera lanjut ke bab berikutnya',
        score: 2,
        reason: 'Bobot 2/5. Tidak membangun pemahaman konseptual.'
      },
      {
        id: 'E',
        text: 'Membahas ulang beberapa nomor tersulit di papan tulis selama 10 menit lalu memberi tugas rumah',
        score: 4,
        reason: 'Bobot 4/5. Membantu sebagian, namun lebih kuat jika disertai strategi membedah struktur soal cerita dan umpan balik terarah.'
      }
    ],
    explanation:
      'Fungsi utama asesmen formatif (assessment for learning) adalah mendiagnosis miskonsepsi spesifik dan menyesuaikan strategi mengajar sebelum berpindah ke materi lanjutan.',
    tip: 'Pada SJT Asesmen Guru: diagnosis akar masalah → pembelajaran ulang terarah → umpan balik konstruktif.'
  },
  {
    code: 'GURU25-T5',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'Manajerial · Kerja Sama & Komunitas Belajar Sekolah (CAT 2025)',
    regulationRef: 'PermenPANRB No. 38/2017 (Kompetensi Manajerial PPPK 2025)',
    difficulty: 'Sedang',
    stem: 'Sebagai ketua tim projek lintas mata pelajaran di sekolah, Anda mendapati dua guru senior memiliki perbedaan pendapat tajam mengenai jadwal pelaksanaan projek sehingga rapat persiapan menjadi buntu. Sikap manajerial Anda yang paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Memfasilitasi dialog objektif dengan memetakan kendala jam mengajar masing-masing, merumuskan alternatif jadwal kompromi yang tetap memenuhi capaian belajar murid, dan menyepakati pembagian peran tertulis',
        score: 5,
        reason: 'Bobot 5/5. Menunjukkan kompetensi manajerial Kerja Sama dan Pengambilan Keputusan berbasis kepentingan murid.'
      },
      {
        id: 'B',
        text: 'Meminta kedua guru tersebut menyelesaikan perbedaan mereka berdua di luar rapat agar rapat tidak molor',
        score: 3,
        reason: 'Bobot 3/5. Menghindari konflik tanpa memfasilitasi solusi tim.'
      },
      {
        id: 'C',
        text: 'Langsung memutuskan jadwal sepihak tanpa meminta persetujuan kedua guru tersebut demi ketegasan',
        score: 2,
        reason: 'Bobot 2/5. Memicu resistensi tim dan melemahkan kolaborasi.'
      },
      {
        id: 'D',
        text: 'Menunda rapat hingga kepala sekolah hadir untuk mengambil keputusan menggantikan ketua tim',
        score: 4,
        reason: 'Bobot 4/5. Melibatkan pimpinan dapat membantu, namun ketua tim seharusnya tetap aktif menyiapkan opsi solusi terlebih dahulu.'
      },
      {
        id: 'E',
        text: 'Membatalkan projek lintas mata pelajaran karena sulit menyatukan jadwal para guru',
        score: 1,
        reason: 'Bobot 1/5. Gagal memenuhi orientasi pada hasil.'
      }
    ],
    explanation:
      'Kompetensi Manajerial Kerja Sama dan Pengambilan Keputusan (PermenPANRB 38/2017) menilai kemampuan memediasi perbedaan pendapat secara objektif, fokus pada tujuan bersama (pembelajaran murid), dan menghasilkan kesepakatan operasional.',
    tip: 'Pola Manajerial skor 5: Mediasi objektif + Opsi kompromi terukur + Berorientasi pada tujuan organisasi.'
  },
  {
    code: 'GURU25-T6',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'Sosiokultural · Perekat Bangsa di Lingkungan Sekolah Majemuk (CAT 2025)',
    regulationRef: 'PermenPANRB No. 38/2017 (Kompetensi Sosiokultural PPPK 2025)',
    difficulty: 'Sedang',
    stem: 'Anda ditugaskan mengajar di sekolah baru yang mayoritas siswanya memiliki adat istiadat dan bahasa daerah berbeda dari latar belakang Anda. Sebagian siswa terlihat canggung berkomunikasi saat diskusi kelas. Langkah sosiokultural paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mempelajari kosakata sapaan serta kearifan lokal setempat, mengintegrasikan contoh kontekstual budaya lokal dalam pembelajaran bahasa Indonesia yang inklusif, dan membangun ruang kelas yang saling menghargai keberagaman',
        score: 5,
        reason: 'Bobot 5/5. Peka terhadap perbedaan budaya, aktif beradaptasi, dan menjadikan keberagaman sebagai jembatan pembelajaran.'
      },
      {
        id: 'B',
        text: 'Menggunakan bahasa Indonesia formal sepenuhnya tanpa menyinggung latar budaya lokal agar bersikap netral',
        score: 4,
        reason: 'Bobot 4/5. Tetap profesional, namun belum aktif menjembatani keakraban budaya dengan peserta didik.'
      },
      {
        id: 'C',
        text: 'Meminta ketua kelas selalu menjadi penerjemah setiap kali siswa lain ingin bertanya',
        score: 3,
        reason: 'Bobot 3/5. Membantu sementara, tetapi membuat jarak komunikasi antara guru dan sebagian murid.'
      },
      {
        id: 'D',
        text: 'Melarang siswa menggunakan logat daerah di lingkungan sekolah sejak hari pertama agar cepat berubah',
        score: 1,
        reason: 'Bobot 1/5. Tidak peka budaya dan dapat menurunkan rasa percaya diri siswa.'
      },
      {
        id: 'E',
        text: 'Mengajar seperlunya sesuai buku teks nasional sambil menunggu siswa terbiasa sendiri',
        score: 2,
        reason: 'Bobot 2/5. Sikap pasif terhadap keragaman sosial budaya.'
      }
    ],
    explanation:
      'Kompetensi Sosiokultural (Perekat Bangsa) menuntut ASN mampu beradaptasi aktif, menghargai kearifan lokal, dan membangun komunikasi lintas budaya yang harmonis tanpa meninggalkan peran pemersatu bahasa nasional.',
    tip: 'Kunci Sosiokultural skor 5: Peka budaya + Adaptasi aktif + Menjadi perekat keberagaman.'
  }
];

const PPPK_GURU_TRIAL_2027: Question[] = [
  {
    code: 'GURU27-T7',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    topic: 'SJT Guru · Pembelajaran Mendalam (Deep Learning) Kemendikdasmen (CAT 2027)',
    regulationRef: 'Naskah Akademik Pembelajaran Mendalam Kemendikdasmen 2025–2027',
    difficulty: 'HOTS',
    stem: 'Dalam menerapkan pendekatan Pembelajaran Mendalam (Deep Learning) Kemendikdasmen yang berprinsip Berkesadaran (Mindful), Bermakna (Meaningful), dan Menggembirakan (Joyful), Anda merancang topik "Pengelolaan Sampah Plastik di Lingkungan Sekitar". Rancangan alur pengalaman belajar yang paling tepat mencerminkan tahapan Memahami – Mengaplikasi – Merefleksi adalah ...',
    options: [
      {
        id: 'A',
        text: 'Meminta siswa menghafal definisi jenis plastik dari buku paket lalu mengerjakan 30 soal pilihan ganda di akhir jam pelajaran',
        score: 1,
        reason: 'Bobot 1/5. Pembelajaran permukaan (surface learning) yang hanya bertumpu pada hafalan.'
      },
      {
        id: 'B',
        text: 'Mengajak siswa menganalisis data timbulan sampah sekolah (Memahami), merancang dan menguji purwarupa solusi pengurangan sampah di kantin secara kolaboratif (Mengaplikasi), lalu mengevaluasi dampak serta perubahan kebiasaan pribadi mereka (Merefleksi)',
        score: 5,
        reason: 'Bobot 5/5. Menerapkan secara utuh tiga pengalaman belajar Pembelajaran Mendalam dan menguatkan penalaran kritis, kolaborasi, serta kewargaan.'
      },
      {
        id: 'C',
        text: 'Menayangkan video pendek tentang pencemaran laut lalu meminta siswa membuat poster warna-warni tanpa diskusi refleksi lanjutan',
        score: 3,
        reason: 'Bobot 3/5. Cukup menarik namun belum mencapai tahap refleksi mendalam dan pemecahan masalah nyata.'
      },
      {
        id: 'D',
        text: 'Menjelaskan konsep daur ulang secara interaktif dan mengajak siswa memilah sampah di kelas, namun meniadakan sesi refleksi karena keterbatasan waktu',
        score: 4,
        reason: 'Bobot 4/5. Sudah menyentuh Memahami dan Mengaplikasi, tetapi melewatkan tahapan kunci Merefleksi.'
      },
      {
        id: 'E',
        text: 'Memberikan tugas merangkum artikel internet tentang sampah di rumah tanpa bimbingan analisis di kelas',
        score: 2,
        reason: 'Bobot 2/5. Kurang bermakna dan minim interaksi pembelajaran mendalam.'
      }
    ],
    explanation:
      'Kebijakan Pembelajaran Mendalam (Deep Learning) Kemendikdasmen 2025–2027 mengedepankan 3 prinsip (Berkesadaran, Bermakna, Menggembirakan) dan 3 pengalaman belajar utuh: Memahami (konstruksi pengetahuan bermakna), Mengaplikasi (konteks nyata lintas disiplin), dan Merefleksi (evaluasi proses & regulasi diri).',
    tip: 'Kisi-kisi Guru 2027 wajib hafal: 3 Prinsip Deep Learning (Berkesadaran, Bermakna, Menggembirakan) & 3 Pengalaman (Memahami, Mengaplikasi, Merefleksi).'
  },
  {
    code: 'GURU27-T8',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    topic: 'SJT Guru · Integrasi Koding, Etika AI & UU PDP Murid (CAT 2027)',
    regulationRef: 'Kebijakan Koding & Kecerdasan Artifisial Kemendikdasmen 2025–2027 & UU PDP 27/2022',
    difficulty: 'HOTS',
    stem: 'Saat mengajarkan proyek literasi digital dengan bantuan alat Kecerdasan Artifisial (AI), Anda mendapati beberapa siswa menyalin mentah jawaban AI sebagai tugas esai mereka dan seorang siswa hendak mengunggah foto wajah serta nomor kontak teman sekelasnya ke aplikasi AI publik. Sikap pendidik paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Segera mencegah pengunggahan data pribadi murid sesuai prinsip UU PDP, membimbing siswa membedah dan memverifikasi keluaran AI secara kritis sebagai alat bantu berpikir (bukan pengganti pemikiran), serta menilai proses bernalar dan orisinalitas karya siswa',
        score: 5,
        reason: 'Bobot 5/5. Mengajarkan etika AI, literasi kritis, kejujuran akademik, dan perlindungan data pribadi peserta didik sekaligus.'
      },
      {
        id: 'B',
        text: 'Melarang keras seluruh siswa menggunakan komputer maupun internet selama semester berjalan agar tidak ada plagiarisme',
        score: 2,
        reason: 'Bobot 2/5. Menghentikan literasi digital dan bertentangan dengan penguatan kompetensi Koding & AI 2027.'
      },
      {
        id: 'C',
        text: 'Mencegah pengunggahan foto teman tetapi tetap memberi nilai penuh pada esai salinan AI agar siswa bersemangat menggunakan teknologi',
        score: 3,
        reason: 'Bobot 3/5. Menjaga privasi namun membiarkan plagiarisme dan melemahkan penalaran kritis.'
      },
      {
        id: 'D',
        text: 'Memberikan nilai nol secara diam-diam pada siswa yang menyalin AI tanpa memberikan edukasi etika penggunaan AI',
        score: 4,
        reason: 'Bobot 4/5. Menegakkan integritas akademik, namun kurang aspek edukasi pedagogik dan proteksi data pribadi.'
      },
      {
        id: 'E',
        text: 'Membiarkan kedua hal tersebut karena perkembangan AI tidak mungkin dibendung di dunia pendidikan',
        score: 1,
        reason: 'Bobot 1/5. Lalai terhadap keamanan data anak dan integritas belajar.'
      }
    ],
    explanation:
      'Integrasi Koding dan Kecerdasan Artifisial (AI) di pendidikan dasar dan menengah 2025–2027 menempatkan AI sebagai alat bantu peningkatan penalaran kritis, disertai kewajiban etika akademik dan perlindungan data pribadi anak sesuai UU No. 27/2022.',
    tip: 'Pola SJT AI & Koding Guru 2027: Lindungi data pribadi siswa (UU PDP) + Jadikan AI mitra berpikir kritis (verifikasi & refleksi) + Tolak salin-tempel mentah.'
  },
  {
    code: 'GURU27-T9',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    topic: 'SJT Guru · 8 Dimensi Profil Lulusan & Asesmen Literasi-Numerasi / TKA (CAT 2027)',
    regulationRef: 'Kemendikdasmen 2025–2027 (8 Dimensi Profil Lulusan & Tes Kemampuan Akademik)',
    difficulty: 'HOTS',
    stem: 'Menghadapi penguatan evaluasi capaian akademik dan literasi-numerasi (seperti Tes Kemampuan Akademik/TKA) serta pencapaian 8 Dimensi Profil Lulusan, sejumlah orang tua mendesak Anda untuk menghapus pembelajaran proyek dan hanya melatih hafalan rumus cepat setiap hari. Tanggapan profesional Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengomunikasikan secara santun berbasis data bahwa soal literasi-numerasi modern menuntut penalaran kritis dan pemahaman konsep mendalam, lalu memadukan latihan soal penalaran terstruktur dengan pembelajaran kontekstual yang menumbuhkan kemandirian dan kreativitas',
        score: 5,
        reason: 'Bobot 5/5. Menyelaraskan persiapan capaian akademik dengan esensi 8 Dimensi Profil Lulusan dan membangun kemitraan konstruktif bersama orang tua.'
      },
      {
        id: 'B',
        text: 'Mengikuti seluruh permintaan orang tua dengan mengganti semua jam pelajaran menjadi latihan soal hafalan rumus cepat',
        score: 2,
        reason: 'Bobot 2/5. Mengorbankan pemahaman mendalam dan 8 Dimensi Profil Lulusan.'
      },
      {
        id: 'C',
        text: 'Menolak permintaan orang tua secara singkat karena penyusunan metode mengajar sepenuhnya adalah hak prerogatif guru',
        score: 3,
        reason: 'Bobot 3/5. Mempertahankan prinsip pedagogik tetapi kurang membangun kemitraan komunikasi dengan orang tua.'
      },
      {
        id: 'D',
        text: 'Menjelaskan pentingnya pemahaman konsep kepada orang tua dan tetap melaksanakan pembelajaran proyek tanpa menambahkan latihan soal penalaran',
        score: 4,
        reason: 'Bobot 4/5. Baik, namun memadukan latihan penalaran terukur secara seimbang akan jauh lebih meyakinkan dan efektif.'
      },
      {
        id: 'E',
        text: 'Menyarankan orang tua mendaftarkan anaknya ke bimbingan belajar swasta di luar sekolah karena sekolah tidak bertanggung jawab atas kesiapan TKA',
        score: 1,
        reason: 'Bobot 1/5. Melepas tanggung jawab layanan pendidikan bermutu.'
      }
    ],
    explanation:
      'Asesmen capaian akademik modern (termasuk TKA dan AN) berfokus pada penalaran, literasi, dan numerasi tingkat tinggi. Guru profesional menyelaraskan persiapan akademik dengan 8 Dimensi Profil Lulusan (keimanan, kewargaan, penalaran kritis, kreativitas, kolaborasi, kemandirian, kesehatan, komunikasi).',
    tip: 'Pola SJT Kemitraan & TKA 2027: Edukasi orang tua berbasis bukti + Padukan pemahaman mendalam dengan latihan penalaran terstruktur.'
  },
  {
    code: 'GURU27-T10',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    topic: 'Wawancara · Integritas, Moralitas & Pengabdian Guru ASN (CAT 2027)',
    regulationRef: 'KepmenPANRB No. 348/2024 & UU No. 20/2023 (ASN BerAKHLAK)',
    difficulty: 'Sedang',
    stem: 'Menjelang pembagian rapor akhir semester, orang tua dari seorang siswa yang nilainya belum tuntas menemui Anda secara pribadi dan menyerahkan amplop berisi uang agar nilai anaknya dinaikkan demi memenuhi syarat jalur prestasi. Jawaban yang paling mencerminkan integritas dan moralitas guru ASN adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menolak amplop tersebut dengan sopan dan tegas, menjelaskan bahwa objektivitas penilaian adalah amanah profesi dan hukum, serta menawarkan program pendampingan remedi terstruktur yang adil bagi siswa tersebut',
        score: 5,
        reason: 'Bobot 5/5. Menjaga integritas tanpa kompromi sekaligus tetap menunjukkan kepedulian pedagogik yang sah.'
      },
      {
        id: 'B',
        text: 'Menolak amplop dengan nada marah dan mengancam akan menyebarkan tindakan orang tua tersebut ke grup komite sekolah',
        score: 3,
        reason: 'Bobot 3/5. Menolak suap sudah benar, tetapi sikap emosional dan mempermalukan orang tua kurang mencerminkan kematangan moral.'
      },
      {
        id: 'C',
        text: 'Menolak amplop dengan halus dan menjelaskan bahwa nilai rapor sudah dikunci sistem sehingga tidak bisa diubah',
        score: 4,
        reason: 'Bobot 4/5. Menolak suap dengan sopan, namun lebih bernilai jika juga menegaskan prinsip integritas dan menawarkan solusi remedi sah.'
      },
      {
        id: 'D',
        text: 'Menerima amplop sebagai dana kas kelas lalu menaikkan nilai siswa tersebut sedikit di atas batas tuntas',
        score: 1,
        reason: 'Bobot 1/5. Suap dan manipulasi nilai merupakan pelanggaran berat kode etik dan hukum.'
      },
      {
        id: 'E',
        text: 'Mengembalikan amplop namun berjanji akan menaikkan nilai siswa secara diam-diam sebagai bentuk kasihan',
        score: 2,
        reason: 'Bobot 2/5. Tetap merusak keadilan penilaian dan kejujuran akademik.'
      }
    ],
    explanation:
      'Subtes Wawancara CAT PPPK (bobot tertinggi) mengukur integritas dan moralitas. Guru ASN wajib menolak segala bentuk suap/gratifikasi secara tegas namun bermartabat, serta mengarahkan pada solusi perbaikan belajar yang objektif.',
    tip: 'Prinsip Wawancara CAT 2027: Tolak tegas suap dengan santun + Pegang aturan objektif + Beri solusi pembinaan yang sah.'
  }
];

/* ============================================================================
   3. UJI COBA TRACK 3: CPNS - PPPK NAKES (TENAGA KESEHATAN)
   Komposisi Presisi: 6 Soal CAT Tahun 2025 + 4 Soal Terbaru CAT Tahun 2027
   ============================================================================ */
const PPPK_NAKES_TRIAL_2025: Question[] = [
  {
    code: 'NAKES25-T1',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'Teknis Nakes · 6 Sasaran Keselamatan Pasien / Identifikasi (CAT 2025)',
    regulationRef: 'Permenkes No. 11/2017 (Keselamatan Pasien) · FR Nakes 2025',
    difficulty: 'Sedang',
    stem: 'Sebelum memberikan obat injeksi intravena kepada pasien rawat inap, tenaga kesehatan wajib melakukan Sasaran Keselamatan Pasien (SKP 1) yaitu identifikasi pasien secara akurat. Kombinasi minimal dua identitas pasien yang SAH dan WAJIB diverifikasi sebelum tindakan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Nama panggilan pasien dan nomor kamar perawatan',
        score: 0,
        reason: 'Nomor kamar atau nomor tempat tidur DILARANG digunakan sebagai identitas pasien karena pasien dapat berpindah kamar.'
      },
      {
        id: 'B',
        text: 'Nama lengkap pasien dan tanggal lahir (atau nomor rekam medis) yang dicocokkan langsung dengan gelang identitas dan instruksi medis',
        score: 5,
        reason: 'Tepat. Standar SKP 1 menetapkan minimal dua identitas aktif: nama lengkap serta tanggal lahir atau nomor rekam medis/NIK.'
      },
      {
        id: 'C',
        text: 'Nomor tempat tidur dan diagnosis medis utama',
        score: 0,
        reason: 'Diagnosis dan nomor tempat tidur bukan identitas unik yang sah menurut standar SKP.'
      },
      {
        id: 'D',
        text: 'Nama penunggu pasien dan jenis jaminan pembiayaan (BPJS/Umum)',
        score: 0,
        reason: 'Bukan merupakan identitas klinis pasien.'
      },
      {
        id: 'E',
        text: 'Cukup menanyakan "Apakah benar Bapak Budi?" lalu langsung menyuntikkan obat',
        score: 0,
        reason: 'Pertanyaan tertutup dengan satu identitas rawan salah pasien (wrong-patient error).'
      }
    ],
    explanation:
      'Sesuai Sasaran Keselamatan Pasien 1 (Permenkes No. 11 Tahun 2017 & standar akreditasi rumah sakit), identifikasi pasien menggunakan pertanyaan terbuka dengan minimal dua identitas sah (Nama Lengkap + Tanggal Lahir atau Nomor Rekam Medis/NIK) dan TIDAK BOLEH menggunakan nomor kamar atau tempat tidur.',
    tip: 'Hafalan wajib FR Nakes 2025: Identifikasi SKP 1 = 2 identitas (Nama Lengkap + Tgl Lahir / No. RM), HARAM pakai nomor kamar.'
  },
  {
    code: 'NAKES25-T2',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'Teknis Nakes · Triase Gawat Darurat START (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 349/2024 · Protokol Triase Bencana START',
    difficulty: 'HOTS',
    stem: 'Pada kejadian kecelakaan massal, Anda melakukan triase cepat metode START. Korban X tidak dapat berjalan, bernapas spontan dengan frekuensi 34 kali/menit, pengisian kapiler (CRT) 4 detik, dan tampak gelisah tidak mampu mengikuti perintah sederhana. Kategori label triase yang tepat untuk Korban X adalah ...',
    options: [
      {
        id: 'A',
        text: 'Hijau (Minor / Walking Wounded)',
        score: 0,
        reason: 'Label hijau hanya untuk korban cedera ringan yang masih mampu berjalan.'
      },
      {
        id: 'B',
        text: 'Kuning (Delayed / Tunda)',
        score: 0,
        reason: 'Label kuning berlaku jika RR ≤ 30×/menit, CRT ≤ 2 detik, dan korban mampu mengikuti perintah sederhana.'
      },
      {
        id: 'C',
        text: 'Merah (Immediate / Prioritas 1 Gawat Darurat)',
        score: 5,
        reason: 'Tepat. Pada algoritma START, RR > 30×/menit, CRT > 2 detik, atau gagal mengikuti perintah sederhana langsung masuk prioritas Merah (Immediate).'
      },
      {
        id: 'D',
        text: 'Hitam (Expectant / Meninggal)',
        score: 0,
        reason: 'Label hitam diberikan jika korban tidak bernapas meski jalan napas sudah dibebaskan.'
      },
      {
        id: 'E',
        text: 'Putih (Observasi Non-Trauma)',
        score: 0,
        reason: 'Bukan kategori standar 4 warna triase START.'
      }
    ],
    explanation:
      'Dalam algoritma START (Simple Triage and Rapid Treatment), kriteria 30-2-Can Do menentukan prioritas MERAH: Frekuensi Napas > 30×/menit, Capillary Refill Time > 2 detik (atau nadi radialis tak teraba), atau tidak mampu mengikuti perintah sederhana. Korban X memenuhi ketiganya sehingga wajib diberi label MERAH.',
    tip: 'Rumus cepat FR Nakes 2025 Triase START: "30 – 2 – Can Do". Jika RR > 30, CRT > 2 dtk, atau tak bisa ikut perintah = MERAH.'
  },
  {
    code: 'NAKES25-T3',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'Teknis Nakes · PPI & 5 Moments Hand Hygiene WHO (CAT 2025)',
    regulationRef: 'Permenkes No. 27/2017 (PPI) & Pedoman WHO Hand Hygiene',
    difficulty: 'Sedang',
    stem: 'Untuk mencegah infeksi terkait pelayanan kesehatan (HAIs), WHO menetapkan 5 Momen Kebersihan Tangan (Five Moments for Hand Hygiene). Urutan momen yang BENAR terkait prosedur aseptik dan paparan cairan tubuh adalah ...',
    options: [
      {
        id: 'A',
        text: 'Momen 1: sebelum menyentuh pasien; Momen 2: sebelum tindakan aseptik; Momen 3: setelah terpapar cairan tubuh pasien; Momen 4: setelah menyentuh pasien; Momen 5: setelah menyentuh lingkungan sekitar pasien',
        score: 5,
        reason: 'Tepat. Seluruh lima momen (2 Sebelum, 3 Sesudah) tersusun lengkap dan akurat sesuai standar WHO & Permenkes 27/2017.'
      },
      {
        id: 'B',
        text: 'Momen 1: setelah menyentuh lingkungan; Momen 2: sebelum pulang kerja; Momen 3: setelah membuka rekam medis; Momen 4: sebelum makan; Momen 5: setelah melepas masker',
        score: 0,
        reason: 'Bukan daftar resmi Five Moments for Hand Hygiene WHO.'
      },
      {
        id: 'C',
        text: 'Momen 1: sebelum memakai sarung tangan saja; jika sudah memakai sarung tangan steril tidak perlu mencuci tangan sebelum atau sesudah tindakan',
        score: 0,
        reason: 'Pemakaian sarung tangan TIDAK menggantikan kewajiban kebersihan tangan sebelum dan sesudah tindakan.'
      },
      {
        id: 'D',
        text: 'Momen 1: hanya sebelum operasi; Momen 2: hanya setelah menangani pasien isolasi',
        score: 0,
        reason: 'Kebersihan tangan berlaku pada semua pasien, bukan hanya pasien isolasi.'
      },
      {
        id: 'E',
        text: 'Momen 1–5 seluruhnya dilakukan hanya menggunakan handrub berbasis alkohol meskipun tangan tampak kotor terkena darah',
        score: 0,
        reason: 'Jika tangan tampak kotor atau terkena darah/cairan tubuh, WAJIB mencuci tangan dengan air mengalir dan sabun (handwash 40–60 detik).'
      }
    ],
    explanation:
      '5 Momen Kebersihan Tangan WHO terbagi menjadi 2 SEBELUM (sebelum menyentuh pasien, sebelum prosedur bersih/aseptik) dan 3 SESUDAH (setelah risiko terpapar cairan tubuh, setelah menyentuh pasien, setelah menyentuh lingkungan sekitar pasien). Handrub 20–30 detik; Handwash sabun & air 40–60 detik bila tangan tampak kotor.',
    tip: 'Ingat rumus "2 Sebelum – 3 Sesudah" (Pasien, Aseptik | Cairan Tubuh, Pasien, Lingkungan).'
  },
  {
    code: 'NAKES25-T4',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'Teknis Nakes · Komunikasi Efektif SBAR & TBAK (CAT 2025)',
    regulationRef: 'Permenkes No. 11/2017 (SKP 2 Komunikasi Efektif) · FR Nakes 2025',
    difficulty: 'Sedang',
    stem: 'Saat melaporkan penurunan kondisi pasien secara mendadak kepada dokter jaga melalui telepon dan menerima instruksi pemberian obat secara verbal, prosedur standar keselamatan pasien (SKP 2) yang WAJIB dilakukan petugas adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyampaikan kondisi pasien dengan format SBAR (Situation, Background, Assessment, Recommendation), lalu menerapkan TBAK (Tulis, Baca ulang/Read-Back, Konfirmasi) dan meminta tanda tangan verifikasi dokter dalam 1×24 jam',
        score: 5,
        reason: 'Tepat. SBAR memastikan laporan klinis sistematis, dan TBAK + verifikasi 1×24 jam mencegah kesalahan instruksi obat verbal.'
      },
      {
        id: 'B',
        text: 'Langsung menghafal nama obat yang disebutkan dokter lalu segera menyuntikkannya tanpa mencatat agar tindakan cepat',
        score: 0,
        reason: 'Instruksi verbal tanpa tulis dan baca ulang (read-back) sangat berisiko memicu medication error (LASA).'
      },
      {
        id: 'C',
        text: 'Mencatat instruksi di kertas tempel terpisah dan tidak perlu membacakannya kembali ke dokter',
        score: 0,
        reason: 'Tidak memenuhi prinsip Read-Back (Baca Ulang) dan dokumentasi resmi rekam medis.'
      },
      {
        id: 'D',
        text: 'Meminta keluarga pasien berbicara langsung lewat telepon dengan dokter agar keluarga mendengar jenis obatnya',
        score: 0,
        reason: 'Komunikasi instruksi medis adalah tanggung jawab antarprofesional kesehatan.'
      },
      {
        id: 'E',
        text: 'Menunggu dokter datang ke ruangan keesokan harinya tanpa mencatat instruksi telepon',
        score: 0,
        reason: 'Menunda tata laksana pasien yang kondisinya memburuk membahayakan keselamatan pasien.'
      }
    ],
    explanation:
      'SKP 2 (Komunikasi Efektif) mewajibkan pelaporan kondisi klinis dengan kerangka SBAR (Situation, Background, Assessment, Recommendation) dan penerimaan instruksi verbal/telepon dengan metode TBAK (Tulis – Baca Ulang – Konfirmasi, termasuk mengeja obat LASA) diikuti stempel/tanda tangan verifikasi pemberi instruksi maksimal 1×24 jam.',
    tip: 'FR Nakes 2025 SKP 2: Lapor = SBAR, Terima Instruksi Telepon = TBAK (Tulis, Baca ulang, Konfirmasi) + Verifikasi ≤ 24 jam.'
  },
  {
    code: 'NAKES25-T5',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'Manajerial Nakes · Pelayanan Publik & Manajemen Krisis IGD (CAT 2025)',
    regulationRef: 'PermenPANRB No. 38/2017 (Manajerial PPPK Nakes 2025)',
    difficulty: 'HOTS',
    stem: 'Ruang IGD Puskesmas tempat Anda bertugas sedang penuh menangani pasien kegawatdaruratan pernapasan, sementara seorang keluarga pasien non-gawat (demam ringan sejak pagi) marah-marah menuntut agar kerabatnya segera didahulukan karena mengaku mengenal pejabat daerah. Langkah manajerial paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Tetap memprioritaskan pasien gawat darurat sesuai urutan triase medis secara objektif, menugaskan petugas komunikasi menjelaskan alur triase dengan empati dan tegas kepada keluarga tersebut, serta memastikan pasien demam ringan tetap dipantau tanda vitalnya sambil menunggu giliran',
        score: 5,
        reason: 'Bobot 5/5. Menegakkan integritas layanan klinis (triase adil tanpa diskriminasi) sekaligus meredam konflik dengan komunikasi empatik.'
      },
      {
        id: 'B',
        text: 'Mendahulukan kerabat pejabat tersebut sebentar agar keributan cepat reda dan tidak dilaporkan ke dinas',
        score: 1,
        reason: 'Bobot 1/5. Melanggar etika profesi kesehatan, prinsip triase, dan keadilan pelayanan publik.'
      },
      {
        id: 'C',
        text: 'Meminta petugas keamanan mengusir keluarga tersebut dari halaman Puskesmas tanpa memberikan penjelasan',
        score: 2,
        reason: 'Bobot 2/5. Kurang komunikatif dan berpotensi memperburuk citra pelayanan publik.'
      },
      {
        id: 'D',
        text: 'Tetap menangani pasien gawat darurat tanpa menanggapi sama sekali keluhan keluarga tersebut',
        score: 3,
        reason: 'Bobot 3/5. Prioritas klinis tepat, namun kurang komunikasi de-eskalasi kepada keluarga yang cemas.'
      },
      {
        id: 'E',
        text: 'Menjelaskan aturan triase secara singkat sambil menyarankan keluarga membawa pasien ke klinik swasta terdekat',
        score: 4,
        reason: 'Bobot 4/5. Menjaga prinsip triase, namun lebih profesional jika tetap memantau tanda vital pasien di tempat sambil menjelaskan estimasi layanan.'
      }
    ],
    explanation:
      'Dalam kompetensi Manajerial Pelayanan Publik dan Integritas bagi Nakes, prioritas klinis (triase) tidak boleh dikalahkan oleh tekanan status sosial/pejabat, disertai komunikasi de-eskalasi yang menenangkan dan tetap menjamin pemantauan keselamatan pasien lain.',
    tip: 'Prinsip Nakes skor 5: Triase objektif tanpa pandang bulu + Komunikasi empatik + Pastikan keamanan semua pasien.'
  },
  {
    code: 'NAKES25-T6',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'Sosiokultural Nakes · Edukasi Imunisasi & Kearifan Lokal (CAT 2025)',
    regulationRef: 'PermenPANRB No. 38/2017 (Sosiokultural PPPK Nakes 2025)',
    difficulty: 'Sedang',
    stem: 'Di wilayah binaan Puskesmas Anda, sebagian warga menolak imunisasi dasar lengkap bagi balita karena beredar mitos lokal tentang efek demam pascaimunisasi. Pendekatan sosiokultural paling efektif yang Anda lakukan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mendekati tokoh masyarakat, tokoh agama, dan kader Posyandu setempat terlebih dahulu untuk berdialog terbuka dengan bahasa lokal yang mudah dipahami, menjelaskan manfaat imunisasi serta penanganan KIPI ringan secara transparan tanpa merendahkan keyakinan warga',
        score: 5,
        reason: 'Bobot 5/5. Mengedepankan empati budaya, kolaborasi tokoh lokal, dan edukasi kesehatan berbasis bukti yang transparan.'
      },
      {
        id: 'B',
        text: 'Membagikan brosur ilmiah berbahasa medis di balai desa dan mewajibkan seluruh warga hadir tanpa penjelasan lisan',
        score: 3,
        reason: 'Bobot 3/5. Bahasa teknis medis sulit diterima warga jika tidak disertai dialog kultural.'
      },
      {
        id: 'C',
        text: 'Menyatakan di depan warga bahwa kepercayaan lokal mereka keliru dan menghambat kemajuan desa',
        score: 1,
        reason: 'Bobot 1/5. Sikap merendahkan budaya lokal memicu penolakan keras terhadap program kesehatan.'
      },
      {
        id: 'D',
        text: 'Hanya melayani warga yang sudah setuju imunisasi agar target harian tidak terhambat perdebatan',
        score: 2,
        reason: 'Bobot 2/5. Membiarkan kesenjangan cakupan imunisasi meningkatkan risiko Kejadian Luar Biasa (KLB).'
      },
      {
        id: 'E',
        text: 'Menjelaskan manfaat imunisasi saat kunjungan Posyandu secara ramah kepada ibu balita satu per satu tanpa melibatkan tokoh desa',
        score: 4,
        reason: 'Bobot 4/5. Pendekatan personal baik, tetapi melibatkan tokoh masyarakat/agama mempercepat kepercayaan kolektif.'
      }
    ],
    explanation:
      'Keberhasilan intervensi kesehatan masyarakat di Indonesia sangat bertumpu pada pendekatan kultural: menghormati kearifan lokal, menggandeng tokoh masyarakat/agama serta kader Posyandu, dan menyampaikan informasi medis (termasuk KIPI) secara jujur.',
    tip: 'Pola Sosiokultural Nakes skor 5: Gandeng tokoh lokal/kader + Bahasa mudah dipahami + Hormati budaya tanpa menyalahkan warga.'
  }
];

const PPPK_NAKES_TRIAL_2027: Question[] = [
  {
    code: 'NAKES27-T7',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    topic: 'Teknis Nakes · Integrasi Layanan Primer (ILP) 5 Klaster Kemenkes (CAT 2027)',
    regulationRef: 'KMK No. HK.01.07/MENKES/2015/2023 & Transformasi Layanan Primer 2027',
    difficulty: 'HOTS',
    stem: 'Dalam kebijakan Transformasi Layanan Primer melalui Integrasi Layanan Primer (ILP) Kemenkes di Puskesmas, pelayanan kini ditata berbasis siklus hidup (bukan lagi terkotak-kotak per program penyakit). Pembagian klaster layanan pada Puskesmas ILP yang TEPAT adalah ...',
    options: [
      {
        id: 'A',
        text: 'Klaster 1: Manajemen; Klaster 2: Ibu dan Anak; Klaster 3: Usia Dewasa dan Lanjut Usia; Klaster 4: Penanggulangan Penyakit Menular; serta Lintas Klaster (kegawatdaruratan, rawat inap, laboratorium, kefarmasian)',
        score: 5,
        reason: 'Tepat. Susunan resmi 4 klaster inti + 1 Lintas Klaster (5 klaster operasional) pada pedoman ILP Kemenkes.'
      },
      {
        id: 'B',
        text: 'Klaster 1: Poli Umum; Klaster 2: Poli Gigi; Klaster 3: Poli KIA; Klaster 4: Poli TB; Klaster 5: Administrasi BPJS',
        score: 0,
        reason: 'Pembagian berbasis poli/penyakit merupakan pola lama sebelum Integrasi Layanan Primer (ILP).'
      },
      {
        id: 'C',
        text: 'Klaster 1: Rujukan RS; Klaster 2: Farmasi; Klaster 3: Bedah Minor; Klaster 4: Rehabilitasi Medik',
        score: 0,
        reason: 'Tidak sesuai struktur siklus hidup ILP Kemenkes.'
      },
      {
        id: 'D',
        text: 'Klaster 1: Ibu Hamil saja; Klaster 2: Balita saja; Klaster 3: Remaja saja; Klaster 4: Lansia saja tanpa klaster manajemen maupun penyakit menular',
        score: 0,
        reason: 'Dalam ILP, Ibu, Anak, dan Remaja berada pada Klaster 2, sedangkan Dewasa dan Lansia pada Klaster 3, disertai Klaster 1 Manajemen dan Klaster 4 Penyakit Menular.'
      },
      {
        id: 'E',
        text: 'Klaster 1: Promosi Kesehatan; Klaster 2: Kesehatan Lingkungan; Klaster 3: Gizi; Klaster 4: P2P',
        score: 0,
        reason: 'Itu merupakan pengelompokan UKM esensial lama, bukan struktur klaster siklus hidup ILP.'
      }
    ],
    explanation:
      'Integrasi Layanan Primer (ILP) merupakan pilar pertama Transformasi Kesehatan Kemenkes (KMK HK.01.07/MENKES/2015/2023). Puskesmas diorganisasi menjadi: Klaster 1 (Manajemen), Klaster 2 (Ibu dan Anak — termasuk remaja), Klaster 3 (Usia Dewasa & Lanjut Usia), Klaster 4 (Penanggulangan Penyakit Menular), dan Lintas Klaster (IGD, lab, farmasi, rawat inap).',
    tip: 'Hafalan wajib Nakes 2027 (ILP): 1 Manajemen, 2 Ibu & Anak, 3 Dewasa & Lansia, 4 Penyakit Menular, + Lintas Klaster.'
  },
  {
    code: 'NAKES27-T8',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    topic: 'Teknis Nakes · UU Kesehatan No. 17/2023 & PP No. 28/2024 (CAT 2027)',
    regulationRef: 'UU No. 17 Tahun 2023 tentang Kesehatan & PP No. 28 Tahun 2024',
    difficulty: 'HOTS',
    stem: 'Salah satu pembaruan fundamental dalam UU No. 17 Tahun 2023 tentang Kesehatan beserta aturan pelaksananya (PP No. 28 Tahun 2024) terkait tata kelola Surat Tanda Registrasi (STR) dan Surat Izin Praktik (SIP) bagi Tenaga Medis dan Tenaga Kesehatan adalah ...',
    options: [
      {
        id: 'A',
        text: 'STR berlaku seumur hidup (selama tidak dicabut karena pelanggaran disiplin/hukum), sedangkan perpanjangan SIP setiap 5 tahun mensyaratkan pemenuhan kecukupan Satuan Kredit Profesi (SKP) dan tempat praktik',
        score: 5,
        reason: 'Tepat. Pasal 260 dan 264 UU No. 17/2023 menetapkan STR berlaku seumur hidup dan SIP berlaku 5 tahun dengan pemenuhan SKP.'
      },
      {
        id: 'B',
        text: 'STR wajib diperpanjang setiap 2 tahun dan SIP berlaku seumur hidup tanpa perlu pemenuhan SKP',
        score: 0,
        reason: 'Terbalik. STR yang berlaku seumur hidup, sedangkan SIP berlaku 5 tahun dan tetap mensyaratkan SKP untuk menjaga kompetensi.'
      },
      {
        id: 'C',
        text: 'Tenaga kesehatan ASN di fasilitas pemerintah dibebaskan dari kewajiban memiliki SIP maupun STR',
        score: 0,
        reason: 'Setiap tenaga medis/kesehatan yang menjalankan praktik wajib memiliki STR dan SIP.'
      },
      {
        id: 'D',
        text: 'Rekomendasi organisasi profesi tunggal menjadi satu-satunya syarat mutlak penerbitan SIP di dinas kesehatan',
        score: 0,
        reason: 'UU No. 17/2023 menyederhanakan perizinan SIP berbasis STR, tempat praktik, dan pemenuhan SKP melalui sistem terintegrasi pemerintah (SatuSehat SDMK).'
      },
      {
        id: 'E',
        text: 'Pelanggaran disiplin profesi langsung diproses pidana tanpa melalui pemeriksaan Majelis Disiplin Profesi',
        score: 0,
        reason: 'UU No. 17/2023 justru memperkuat perlindungan hukum dengan mekanisme rekomendasi Majelis Disiplin Profesi.'
      }
    ],
    explanation:
      'UU No. 17 Tahun 2023 tentang Kesehatan (Pasal 260–264) dan PP No. 28 Tahun 2024 menyederhanakan regulasi SDM Kesehatan: STR diterbitkan oleh Konsil dan berlaku seumur hidup, sementara SIP diterbitkan pemerintah daerah/pusat berlaku 5 tahun dengan syarat pemenuhan SKP melalui platform terintegrasi (SATUSEHAT SDMK).',
    tip: 'Kisi-kisi Wajib Nakes 2027 (UU 17/2023): STR = Seumur Hidup; SIP = 5 Tahun + Kecukupan SKP; Perlindungan Hukum via Majelis Disiplin Profesi.'
  },
  {
    code: 'NAKES27-T9',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    topic: 'Teknis Nakes · Rekam Medis Elektronik SATUSEHAT & UU PDP (CAT 2027)',
    regulationRef: 'Permenkes No. 24/2022 (Rekam Medis), SATUSEHAT & UU PDP No. 27/2022',
    difficulty: 'HOTS',
    stem: 'Fasilitas kesehatan tempat Anda bekerja telah mengintegrasikan Rekam Medis Elektronik (RME) ke platform SATUSEHAT. Suatu hari, seorang kenalan dari luar fasilitas meminta Anda membuka riwayat diagnosis pasien tertentu dengan alasan ingin membantu mencarikan pengobatan alternatif. Sikap paling tepat sesuai Permenkes No. 24/2022 dan UU PDP adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menolak permintaan tersebut secara santun dan tegas karena data rekam medis elektronik bersifat rahasia (data pribadi spesifik), hanya dapat diakses tenaga yang berwenang untuk pelayanan pasien atau dibuka atas persetujuan tertulis pasien/ketentuan hukum',
        score: 5,
        reason: 'Bobot 5/5. Mematuhi kerahasiaan rekam medis (Permenkes 24/2022) dan perlindungan data spesifik kesehatan (UU PDP No. 27/2022).'
      },
      {
        id: 'B',
        text: 'Membacakan diagnosisnya secara lisan tanpa mencetak dokumen agar tidak meninggalkan jejak digital',
        score: 2,
        reason: 'Bobot 2/5. Membocorkan isi rekam medis secara lisan tetap melanggar kerahasiaan medis dan hukum.'
      },
      {
        id: 'C',
        text: 'Memfoto layar RME SATUSEHAT lalu mengirimkannya lewat pesan pribadi dengan syarat tidak disebarkan',
        score: 1,
        reason: 'Bobot 1/5. Pelanggaran berat kerahasiaan pasien dan keamanan informasi fasyankes.'
      },
      {
        id: 'D',
        text: 'Meminta kenalan tersebut langsung menanyakan sendiri kepada pasien atau keluarga inti yang berhak tanpa membuka akun RME Anda',
        score: 4,
        reason: 'Bobot 4/5. Menjaga kerahasiaan sistem, namun lebih lengkap jika juga menjelaskan dasar kerahasiaan rekam medis secara profesional.'
      },
      {
        id: 'E',
        text: 'Menyebutkan jenis obatnya saja tanpa menyebut nama penyakit pasien',
        score: 3,
        reason: 'Bobot 3/5. Riwayat terapi obat tetap bagian dari informasi medis rahasia.'
      }
    ],
    explanation:
      'Data kesehatan dalam Rekam Medis Elektronik (Permenkes No. 24/2022) termasuk Data Pribadi Spesifik menurut Pasal 4 ayat (2) UU No. 27 Tahun 2022 (UU PDP). Tenaga kesehatan wajib menjaga akses akun RME/SATUSEHAT dan dilarang membocorkan isi rekam medis kepada pihak tak berwenang.',
    tip: 'Prinsip Nakes Digital 2027: Data kesehatan = Data Pribadi Spesifik (UU PDP) → Tolak akses tanpa hak, jaga kerahasiaan akun RME/SATUSEHAT.'
  },
  {
    code: 'NAKES27-T10',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    topic: 'Wawancara Nakes · Etika Telemedisin & Anti-Gratifikasi Farmasi (CAT 2027)',
    regulationRef: 'UU No. 17/2023 (Telekesehatan) & Permenkes No. 58/2016 (Sponsorship Nakes)',
    difficulty: 'HOTS',
    stem: 'Seorang perwakilan perusahaan farmasi menawarkan fasilitas akomodasi liburan keluarga secara pribadi apabila Anda rutin merekomendasikan merek obat tertentu kepada pasien, termasuk dalam layanan konsultasi telemedisin Puskesmas. Sikap yang paling mencerminkan integritas dan moralitas Nakes ASN adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menolak tegas tawaran tersebut dengan sopan karena merupakan bentuk gratifikasi yang menimbulkan konflik kepentingan, serta tetap meresepkan/mengedukasi obat secara rasional sesuai Formularium Nasional dan kebutuhan klinis pasien',
        score: 5,
        reason: 'Bobot 5/5. Menjunjung tinggi integritas profesi, bebas konflik kepentingan, dan berpihak penuh pada keselamatan serta biaya obat pasien.'
      },
      {
        id: 'B',
        text: 'Menolak liburan keluarga tetapi meminta agar komisi dialihkan menjadi bingkisan barang untuk ruang poli',
        score: 2,
        reason: 'Bobot 2/5. Tetap merupakan bentuk gratifikasi/konflik kepentingan yang dilarang.'
      },
      {
        id: 'C',
        text: 'Menerima tawaran tersebut selama obat yang dipromosikan memiliki izin edar resmi BPOM',
        score: 1,
        reason: 'Bobot 1/5. Melanggar kode etik profesi, Permenkes pengendalian gratifikasi, dan UU Tipikor.'
      },
      {
        id: 'D',
        text: 'Menolak tawaran secara diam-diam tanpa menjelaskan prinsip peresepan rasional berbasis Formularium Nasional',
        score: 4,
        reason: 'Bobot 4/5. Menolak gratifikasi sudah benar, namun menegaskan komitmen peresepan rasional Fornas menunjukkan standar integritas penuh.'
      },
      {
        id: 'E',
        text: 'Menyerahkan keputusan penerimaan tawaran tersebut kepada rekan sejawat lain di unit yang sama',
        score: 3,
        reason: 'Bobot 3/5. Tidak menunjukkan ketegasan moral terhadap praktik gratifikasi.'
      }
    ],
    explanation:
      'Dalam Wawancara CAT PPPK Nakes 2027, integritas klinis diukur melalui penolakan tegas terhadap gratifikasi industri farmasi/alkes dan kepatuhan pada peresepan rasional berbasis Formularium Nasional (Fornas) baik pada layanan tatap muka maupun telemedisin.',
    tip: 'Kunci Wawancara Nakes 2027: Tolak gratifikasi farmasi/alkes + Berpedoman pada Formularium Nasional (Fornas) & keselamatan pasien.'
  }
];

/* ============================================================================
   4. UJI COBA TRACK 4: PPPK NON-GURU & TEKNIS
   Komposisi Presisi: 6 Soal CAT Tahun 2025 + 4 Soal Terbaru CAT Tahun 2027
   ============================================================================ */
const PPPK_TEKNIS_TRIAL_2025: Question[] = [
  {
    code: 'TEKNIS25-T1',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'Teknis Administrasi · Tata Naskah Dinas & Aplikasi SRIKANDI (CAT 2025)',
    regulationRef: 'Peraturan ANRI No. 5 Tahun 2021 (Pedoman Umum Tata Naskah Dinas)',
    difficulty: 'Sedang',
    stem: 'Dalam pengelolaan persuratan elektronik pemerintahan menggunakan aplikasi SRIKANDI (Sistem Informasi Kearsipan Dinamis Terintegrasi), unsur pengaman hukum yang menjamin keautentikan, keutuhan, dan nir-penyangkalan naskah dinas elektronik yang ditandatangani pejabat berwenang adalah ...',
    options: [
      {
        id: 'A',
        text: 'Gambar pindaian (scan) tanda tangan basah yang ditempelkan di atas file PDF',
        score: 0,
        reason: 'Scan tanda tangan bukan tanda tangan elektronik tersertifikasi dan mudah dipalsukan.'
      },
      {
        id: 'B',
        text: 'Tanda Tangan Elektronik (TTE) tersertifikasi dari Penyelenggara Sertifikasi Elektronik (seperti BSrE BSSN) yang terintegrasi dalam sistem SRIKANDI',
        score: 5,
        reason: 'Tepat. Sesuai Peraturan ANRI No. 5/2021 dan UU ITE, TTE tersertifikasi BSrE menjamin autentikasi dan kekuatan hukum naskah dinas elektronik.'
      },
      {
        id: 'C',
        text: 'Stempel warna biru beresolusi tinggi tanpa verifikasi sertifikat digital',
        score: 0,
        reason: 'Stempel digital gambar tidak memiliki validasi kriptografi.'
      },
      {
        id: 'D',
        text: 'Pengiriman file Word (.docx) melalui grup pesan instan tanpa nomor surat',
        score: 0,
        reason: 'File dapat diubah oleh penerima dan tidak memenuhi kaidah tata naskah dinas.'
      },
      {
        id: 'E',
        text: 'Cukup mencantumkan nama dan NIP pejabat di bagian bawah surat tanpa sertifikat elektronik',
        score: 0,
        reason: 'Tidak memiliki jaminan autentisitas hukum.'
      }
    ],
    explanation:
      'Aplikasi SRIKANDI adalah aplikasi umum bidang kearsipan dinamis sesuai amanat SPBE dan Peraturan ANRI No. 5/2021. Keabsahan naskah dinas elektronik dijamin melalui Tanda Tangan Elektronik (TTE) tersertifikasi (BSrE BSSN), bukan tempelan gambar scan tanda tangan.',
    tip: 'Hafalan FR PPPK Teknis 2025: SRIKANDI = Kearsipan Dinamis Terintegrasi; keabsahan hukum = TTE tersertifikasi (BSrE), bukan scan gambar.'
  },
  {
    code: 'TEKNIS25-T2',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'Teknis Arsip · Klasifikasi Arsip Dinamis & JRA (CAT 2025)',
    regulationRef: 'UU No. 43 Tahun 2009 tentang Kearsipan · FR Teknis 2025',
    difficulty: 'Sedang',
    stem: 'Menurut UU No. 43 Tahun 2009 tentang Kearsipan, instrumen yang memuat daftar jangka waktu penyimpanan (retensi) serta keterangan penetapan nasib akhir arsip (dimusnahkan, dinilai kembali, atau dipermanenkan) disebut ...',
    options: [
      {
        id: 'A',
        text: 'Jadwal Retensi Arsip (JRA)',
        score: 5,
        reason: 'Tepat. Pasal 1 angka 22 UU No. 43/2009 mendefinisikan JRA sebagai daftar yang berisi sekurang-kurangnya jangka waktu penyimpanan/retensi, jenis arsip, dan keterangan nasib akhir arsip.'
      },
      {
        id: 'B',
        text: 'Buku Agenda Surat Masuk',
        score: 0,
        reason: 'Buku agenda hanya mencatat lalu lintas penerimaan surat, bukan masa simpan dan penyusutan.'
      },
      {
        id: 'C',
        text: 'Daftar Inventaris Ruangan (DIR)',
        score: 0,
        reason: 'DIR adalah pencatatan Barang Milik Negara (BMN) di ruangan, bukan instrumen retensi arsip.'
      },
      {
        id: 'D',
        text: 'Kartu Kendali Disposisi',
        score: 0,
        reason: 'Kartu kendali digunakan untuk memantau pergerakan surat penting secara aktif.'
      },
      {
        id: 'E',
        text: 'Standar Operasional Prosedur (SOP) Tata Ruang',
        score: 0,
        reason: 'SOP tata ruang tidak menetapkan masa retensi maupun penyusutan arsip.'
      }
    ],
    explanation:
      'Dalam UU No. 43 Tahun 2009 tentang Kearsipan, terdapat 4 instrumen pokok pengelolaan arsip dinamis: Tata Naskah Dinas, Klasifikasi Arsip, Jadwal Retensi Arsip (JRA), dan Sistem Klasifikasi Keamanan dan Akses Arsip Dinamis (SKKAAD). JRA menjadi dasar sah penyusutan/pemusnahan arsip.',
    tip: '4 Pilar Arsip Dinamis FR Teknis 2025: TND + Klasifikasi + JRA (masa simpan/nasib akhir) + SKKAAD (keamanan akses).'
  },
  {
    code: 'TEKNIS25-T3',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'Teknis Pelayanan Publik · Standar Pelayanan & SP4N-LAPOR! (CAT 2025)',
    regulationRef: 'UU No. 25 Tahun 2009 tentang Pelayanan Publik · FR Teknis 2025',
    difficulty: 'Sedang',
    stem: 'Sesuai UU No. 25 Tahun 2009 tentang Pelayanan Publik, komponen Standar Pelayanan yang berhubungan langsung dengan masyarakat (Service Delivery) dan WAJIB dipublikasikan secara terbuka kepada pengguna layanan mencakup ...',
    options: [
      {
        id: 'A',
        text: 'Persyaratan, sistem/mekanisme/prosedur, jangka waktu penyelesaian, biaya/tarif, produk pelayanan, dan penanganan pengaduan/saran/masukan',
        score: 5,
        reason: 'Tepat. Enam komponen tersebut adalah komponen Service Delivery yang wajib diumumkan dan dipenuhi kepada masyarakat (PermenPANRB 15/2014 & UU 25/2009).'
      },
      {
        id: 'B',
        text: 'Struktur gaji internal pegawai, daftar mutasi staf, dan rahasia sandi server instansi',
        score: 0,
        reason: 'Bukan komponen standar pelayanan publik.'
      },
      {
        id: 'C',
        text: 'Hanya jam buka kantor dan nomor telepon pribadi kepala bidang',
        score: 0,
        reason: 'Tidak memenuhi 6 komponen wajib Service Delivery.'
      },
      {
        id: 'D',
        text: 'Daftar pemasok alat tulis kantor dan berita acara lelang tahun sebelumnya',
        score: 0,
        reason: 'Termasuk administrasi pengadaan barang/jasa, bukan komponen Service Delivery.'
      },
      {
        id: 'E',
        text: 'Evaluasi kinerja internal pegawai dan besaran tunjangan kinerja',
        score: 0,
        reason: 'Evaluasi kinerja merupakan komponen Manufacturing (internal), bukan 6 komponen Service Delivery.'
      }
    ],
    explanation:
      'Standar Pelayanan berdasarkan UU No. 25/2009 & PermenPANRB No. 15/2014 terbagi menjadi 6 komponen Service Delivery (Persyaratan, Prosedur, Jangka Waktu, Biaya/Tarif, Produk Layanan, Pengaduan seperti SP4N-LAPOR!) dan 8 komponen Manufacturing (internal pengelolaan).',
    tip: 'Ingat 6 Komponen Service Delivery (PPJ-BPP): Persyaratan, Prosedur, Jangka waktu, Biaya, Produk, Pengaduan.'
  },
  {
    code: 'TEKNIS25-T4',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'Teknis Pengadaan · Perpres No. 12/2021 PBJ & P3DN/TKDN (CAT 2025)',
    regulationRef: 'Perpres No. 16/2018 jo. Perpres No. 12/2021 tentang PBJ Pemerintah',
    difficulty: 'HOTS',
    stem: 'Dalam Pengadaan Barang/Jasa Pemerintah (Perpres No. 12 Tahun 2021), instansi pemerintah WAJIB menggunakan produk dalam negeri apabila terdapat produk dalam negeri yang memiliki penjumlahan nilai Tingkat Komponen Dalam Negeri (TKDN) ditambah nilai Bobot Manfaat Perusahaan (BMP) minimal sebesar ...',
    options: [
      {
        id: 'A',
        text: '25% (dengan nilai TKDN minimal 10%)',
        score: 0,
        reason: 'Ambang batas wajib penjumlahan TKDN + BMP bukan 25%.'
      },
      {
        id: 'B',
        text: '40% (dengan syarat terdapat produk dengan nilai TKDN paling sedikit 25%)',
        score: 5,
        reason: 'Tepat. Pasal 66 ayat (2) Perpres No. 16/2018 jo. Perpres 12/2021 menetapkan kewajiban produk dalam negeri jika TKDN + BMP ≥ 40% (dengan TKDN ≥ 25%).'
      },
      {
        id: 'C',
        text: '60% untuk seluruh barang impor maupun lokal tanpa pengecualian',
        score: 0,
        reason: 'Ambang batas normatif kewajiban P3DN adalah 40%, bukan 60%.'
      },
      {
        id: 'D',
        text: '15% khusus untuk pengadaan di atas Rp10 miliar saja',
        score: 0,
        reason: 'Kewajiban penggunaan produk dalam negeri berlaku pada seluruh paket pengadaan pemerintah yang memenuhi syarat TKDN+BMP.'
      },
      {
        id: 'E',
        text: '75% tanpa memperhitungkan Bobot Manfaat Perusahaan (BMP)',
        score: 0,
        reason: 'Tidak sesuai ketentuan Pasal 66 Perpres PBJ.'
      }
    ],
    explanation:
      'Sesuai Pasal 66 Perpres No. 16 Tahun 2018 sebagaimana diubah dengan Perpres No. 12 Tahun 2021, Kementerian/Lembaga/Perangkat Daerah wajib menggunakan produk dalam negeri (PDN) jika terdapat produk ber-TKDN ≥ 25% dengan total TKDN + BMP ≥ 40%, dan diprioritaskan melalui E-Katalog (e-Purchasing).',
    tip: 'Angka emas FR Teknis PBJ 2025: Wajib PDN bila TKDN + BMP ≥ 40% (dengan TKDN minimal 25%).'
  },
  {
    code: 'TEKNIS25-T5',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'Manajerial · Mengelola Perubahan & Orientasi pada Hasil (CAT 2025)',
    regulationRef: 'PermenPANRB No. 38/2017 (Manajerial PPPK Teknis 2025)',
    difficulty: 'Sedang',
    stem: 'Unit kerja Anda baru menerapkan sistem antrean dan pelaporan daring baru yang menggantikan buku register manual. Pada minggu pertama terjadi sedikit perlambatan input karena sebagian rekan belum terbiasa. Sikap terbaik Anda sebagai Penata/Operator Layanan adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mempelajari alur sistem baru secara tuntas, menyusun daftar langkah cepat (cheat sheet) bersama rekan tim, serta mencatat bug/kendala teknis untuk perbaikan segera bersama pengelola IT',
        score: 5,
        reason: 'Bobot 5/5. Menunjukkan kompetensi Mengelola Perubahan dan Orientasi pada Hasil secara proaktif dan kolaboratif.'
      },
      {
        id: 'B',
        text: 'Kembali menggunakan buku register manual secara diam-diam agar layanan terlihat cepat hari itu',
        score: 1,
        reason: 'Bobot 1/5. Menolak perubahan organisasi dan menimbulkan data ganda.'
      },
      {
        id: 'C',
        text: 'Fokus menguasai sistem untuk diri sendiri saja tanpa membantu rekan lain yang tertinggal',
        score: 3,
        reason: 'Bobot 3/5. Baik secara individu tetapi kurang mendukung keberhasilan transisi tim.'
      },
      {
        id: 'D',
        text: 'Melaporkan kendala sistem kepada atasan sambil menunggu kebijakan baru sebelum menggunakannya penuh',
        score: 4,
        reason: 'Bobot 4/5. Prosedural, namun lebih optimal bila tetap aktif menjalankan sistem dan saling bantu bersama tim.'
      },
      {
        id: 'E',
        text: 'Mengeluhkan aplikasi baru tersebut di hadapan masyarakat yang sedang mengantre',
        score: 2,
        reason: 'Bobot 2/5. Merusak kepercayaan publik terhadap instansi.'
      }
    ],
    explanation:
      'Kompetensi Manajerial Mengelola Perubahan menilai kemampuan ASN beradaptasi terhadap sistem baru sekaligus membantu tim melewati masa transisi tanpa menurunkan mutu layanan publik.',
    tip: 'Pola Manajerial Perubahan skor 5: Adaptasi cepat + Bantu tim lewat panduan praktis + Umpan balik perbaikan sistem.'
  },
  {
    code: 'TEKNIS25-T6',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'Wawancara · Netralitas ASN & Kerahasiaan Jabatan (CAT 2025)',
    regulationRef: 'UU No. 20/2023 (ASN) & SKB Netralitas ASN · FR Wawancara 2025',
    difficulty: 'Sedang',
    stem: 'Menjelang pemilihan kepala daerah, seorang kerabat yang menjadi tim sukses salah satu pasangan calon meminta Anda memanfaatkan data kontak pemohon layanan di instansi Anda untuk mengirim pesan kampanye. Sikap paling tepat yang Anda ambil adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menolak permintaan tersebut secara tegas dan santun dengan menjelaskan bahwa ASN wajib menjaga netralitas politik serta kerahasiaan data pemohon layanan sesuai UU ASN dan UU PDP',
        score: 5,
        reason: 'Bobot 5/5. Menegakkan dua prinsip fundamental sekaligus: netralitas ASN dan pelindungan data masyarakat.'
      },
      {
        id: 'B',
        text: 'Menolak karena takut ketahuan atasan, tanpa menjelaskan aturan netralitas',
        score: 4,
        reason: 'Bobot 4/5. Menolak sudah benar, namun dasar integritas harus berlandaskan nilai dan hukum, bukan sekadar takut sanksi.'
      },
      {
        id: 'C',
        text: 'Memberikan sebagian nomor kontak yang sudah lama tidak aktif agar kerabat tidak kecewa',
        score: 2,
        reason: 'Bobot 2/5. Tetap merupakan kebocoran data instansi dan pelanggaran netralitas.'
      },
      {
        id: 'D',
        text: 'Menyerahkan seluruh basis data dengan syarat nama Anda tidak disebut sebagai pengirim',
        score: 1,
        reason: 'Bobot 1/5. Pelanggaran berat disiplin ASN dan tindak pidana pelanggaran data pribadi.'
      },
      {
        id: 'E',
        text: 'Menyarankan kerabat meminta data tersebut kepada rekan kerja lain di bagian arsip',
        score: 3,
        reason: 'Bobot 3/5. Melempar pelanggaran kepada rekan lain tetap mencederai integritas.'
      }
    ],
    explanation:
      'Wawancara CAT PPPK menilai konsistensi integritas dan moralitas. ASN terikat kewajiban netralitas (Pasal 2 huruf f & Pasal 9 ayat 2 UU No. 20/2023) serta wajib menjaga kerahasiaan data publik yang dikelolanya.',
    tip: 'Wawancara Netralitas: Tolak tegas berbasis prinsip hukum (bukan sekadar takut ketahuan) + Jaga kerahasiaan data.'
  }
];

const PPPK_TEKNIS_TRIAL_2027: Question[] = [
  {
    code: 'TEKNIS27-T7',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    topic: 'Teknis SPBE · Arsitektur SPBE & INA Digital GovTech (CAT 2027)',
    regulationRef: 'Perpres No. 95/2018 (SPBE) & Perpres No. 82/2023 (INA Digital)',
    difficulty: 'HOTS',
    stem: 'Percepatan transformasi digital pemerintahan melalui Perpres No. 82 Tahun 2023 (ekosistem GovTech / INA Digital) bertujuan mengakhiri fenomena ribuan aplikasi pemerintah yang saling terpisah (silo). Pilar utama layanan terpadu yang menjadi fondasi integrasi aplikasi prioritas nasional tersebut adalah ...',
    options: [
      {
        id: 'A',
        text: 'Identitas Kependudukan Digital (IKD / Digital ID), Sistem Pertukaran Data Pemerintah (SPLP), dan Pembayaran Digital Terpadu yang mendukung portal pelayanan publik terintegrasi',
        score: 5,
        reason: 'Tepat. Digital Public Infrastructure (DPI) Indonesia dalam Perpres 82/2023 bertumpu pada Digital ID (IKD), Pertukaran Data (SPLP), dan Pembayaran Digital.'
      },
      {
        id: 'B',
        text: 'Mewajibkan setiap kelurahan membuat aplikasi seluler sendiri-sendiri dengan basis data terpisah agar lebih mandiri',
        score: 0,
        reason: 'Pembuatan aplikasi terpisah justru menciptakan fragmentasi (silo) yang bertentangan dengan Perpres 82/2023.'
      },
      {
        id: 'C',
        text: 'Menghapus seluruh layanan tatap muka di kantor pemerintah meski warga belum memiliki gawai pintar',
        score: 0,
        reason: 'Transformasi digital tetap menyediakan kanal inklusif/berbantuan bagi warga yang membutuhkan.'
      },
      {
        id: 'D',
        text: 'Menyimpan seluruh dokumen layanan di server pihak swasta asing tanpa interoperabilitas nasional',
        score: 0,
        reason: 'Bertentangan dengan arsitektur SPBE dan kedaulatan data nasional.'
      },
      {
        id: 'E',
        text: 'Meminta masyarakat mengunggah ulang fotokopi KTP dan KK fisik setiap kali berganti jenis layanan',
        score: 0,
        reason: 'Bertentangan dengan prinsip Once-Only (cukup sekali serah data) dalam SPBE.'
      }
    ],
    explanation:
      'Perpres No. 82 Tahun 2023 tentang Percepatan Transformasi Digital dan Keterpaduan Layanan Digital Nasional (INA Digital) membangun Digital Public Infrastructure (DPI): Identitas Digital (IKD), Pertukaran Data (SPLP), dan Pembayaran Digital, sehingga masyarakat dilayani melalui portal terpadu tanpa berulang kali menyerahkan dokumen yang sama.',
    tip: 'Kisi-kisi Teknis 2027 (INA Digital / Perpres 82/2023): 3 fondasi DPI = Digital ID (IKD) + Pertukaran Data (SPLP) + Pembayaran Digital.'
  },
  {
    code: 'TEKNIS27-T8',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    topic: 'Teknis Data · Interoperabilitas Satu Data Indonesia (CAT 2027)',
    regulationRef: 'Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia (SDI)',
    difficulty: 'HOTS',
    stem: 'Untuk mewujudkan data pemerintah yang akurat, mutakhir, terpadu, dan dapat dibagipakaikan antarinstansi dalam ekosistem Satu Data Indonesia (Perpres No. 39/2019), setiap data yang dihasilkan Produsen Data WAJIB memenuhi empat prinsip utama, yaitu ...',
    options: [
      {
        id: 'A',
        text: 'Standar Data, Metadata, Interoperabilitas Data, serta menggunakan Kode Referensi dan/atau Data Induk',
        score: 5,
        reason: 'Tepat. Pasal 3 Perpres No. 39/2019 menetapkan 4 prinsip mutlak SDI: Standar Data, Metadata, Interoperabilitas, dan Kode Referensi/Data Induk.'
      },
      {
        id: 'B',
        text: 'Format gambar JPG, dicetak berwarna, ditandatangani manual, dan disimpan di flashdisk',
        score: 0,
        reason: 'Format gambar tidak dapat dibaca mesin (non-machine-readable) sehingga tidak memenuhi prinsip interoperabilitas.'
      },
      {
        id: 'C',
        text: 'Dirahasiakan antarbidang, dikumpulkan setahun sekali, tanpa metadata, dan berbeda kode wilayah',
        score: 0,
        reason: 'Bertentangan total dengan prinsip keterpaduan Satu Data Indonesia.'
      },
      {
        id: 'D',
        text: 'Hanya dikelola oleh pihak ketiga swasta tanpa peran Walidata dan Pembina Data',
        score: 0,
        reason: 'Tata kelola SDI memiliki peran jelas: Pembina Data, Walidata, dan Produsen Data.'
      },
      {
        id: 'E',
        text: 'Standar anggaran, berita acara rapat, tanda terima, dan dokumentasi foto kegiatan',
        score: 0,
        reason: 'Bukan merupakan 4 prinsip teknis Satu Data Indonesia.'
      }
    ],
    explanation:
      'Pasal 3 Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia mewajibkan 4 prinsip pada data pemerintah: (1) Memenuhi Standar Data, (2) Memiliki Metadata baku, (3) Memenuhi kaidah Interoperabilitas Data (dapat dibagipakaikan antarsistem), dan (4) Menggunakan Kode Referensi dan/atau Data Induk.',
    tip: 'Hafalan wajib Teknis 2027 (SDI): "S-M-I-K" = Standar Data, Metadata, Interoperabilitas, Kode Referensi/Data Induk.'
  },
  {
    code: 'TEKNIS27-T9',
    category: 'TKP',
    subTrack: 'PPPK_KE_ASN',
    examTrack: 'PPPK_KE_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    topic: 'Teknis ASN · Mobilitas Talenta & Pengembangan Kompetensi UU 20/2023 (CAT 2027)',
    regulationRef: 'UU No. 20 Tahun 2023 tentang ASN (Pasal 21 & Pasal 49)',
    difficulty: 'HOTS',
    stem: 'UU No. 20 Tahun 2023 tentang ASN menegaskan bahwa setiap Pegawai ASN (baik PNS maupun PPPK) wajib mengembangkan kompetensi secara berkelanjutan melalui sistem pembelajaran terintegrasi (Corporate University) dan berhak atas penghargaan/pengakuan yang setara. Sebagai PPPK Teknis yang ditempatkan pada layanan operasional, sikap paling mencerminkan kesiapan karier 2027 adalah ...',
    options: [
      {
        id: 'A',
        text: 'Aktif menyusun rencana pengembangan diri (analisis kesenjangan kompetensi), mengikuti pembelajaran terintegrasi di tempat kerja dan daring, serta mendokumentasikan capaian kinerja terukur sesuai SKP sebagai rekam jejak manajemen talenta',
        score: 5,
        reason: 'Bobot 5/5. Selaras dengan Pasal 49 UU ASN 20/2023 (kewajiban pengembangan kompetensi berkelanjutan) dan sistem merit/manajemen talenta.'
      },
      {
        id: 'B',
        text: 'Menunggu ditunjuk atasan mengikuti diklat tatap muka berbiaya besar saja karena belajar mandiri tidak dihitung',
        score: 3,
        reason: 'Bobot 3/5. UU ASN 20/2023 mengubah paradigma pelatihan menjadi pembelajaran terintegrasi (experiential, sosial, dan formal).'
      },
      {
        id: 'C',
        text: 'Merasa cukup dengan keahlian saat awal diterima karena status PPPK hanya menjalankan rutinitas administratif',
        score: 1,
        reason: 'Bobot 1/5. Bertentangan dengan kewajiban pengembangan kompetensi ASN dan kebutuhan transformasi birokrasi.'
      },
      {
        id: 'D',
        text: 'Mengikuti banyak webinar hanya untuk mengejar sertifikat tanpa menerapkan materinya dalam perbaikan layanan kantor',
        score: 2,
        reason: 'Bobot 2/5. Formalitas sertifikat tanpa dampak kinerja tidak sesuai semangat ASN Corporate University.'
      },
      {
        id: 'E',
        text: 'Belajar secara mandiri meningkatkan keterampilan aplikasi kerja tanpa berkoordinasi dengan target SKP unit kerja',
        score: 4,
        reason: 'Bobot 4/5. Inisiatif belajar baik, namun lebih kuat jika selaras dengan target organisasi dan tercatat dalam portofolio manajemen talenta.'
      }
    ],
    explanation:
      'UU No. 20 Tahun 2023 mengubah pendekatan pengembangan kompetensi dari hak jam pelajaran klasikal menjadi kewajiban pembelajaran terus-menerus yang terintegrasi dengan pekerjaan (ASN Corporate University) bagi PNS maupun PPPK guna mendukung mobilitas talenta nasional.',
    tip: 'Kisi-kisi UU ASN 20/2023 (2027): Pembelajaran terintegrasi (Corpu) + Kinerja terukur SKP + Siap mobilitas talenta.'
  },
  {
    code: 'TEKNIS27-T10',
    category: 'TKP',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    topic: 'Teknis Operasional · Insiden Kebocoran Data & Kepatuhan UU PDP (CAT 2027)',
    regulationRef: 'UU No. 27 Tahun 2022 Pasal 46 (Notifikasi Kegagalan Pelindungan Data ≤ 3×24 Jam)',
    difficulty: 'HOTS',
    stem: 'Sebagai operator layanan digital instansi, Anda menemukan indikasi bahwa tautan spreadsheet rekap data pemohon (berisi NIK dan nomor ponsel) secara tidak sengaja sempat disetel menjadi "publik" selama 2 jam oleh anggota tim lain. Langkah penanganan insiden yang paling tepat sesuai UU PDP No. 27/2022 adalah ...',
    options: [
      {
        id: 'A',
        text: 'Segera mencabut akses publik (mengubah ke akses terbatas/terenkripsi), mengamankan log akses untuk audit, melaporkannya segera kepada atasan dan Pejabat Pelindung Data/CSIRT instansi agar ditindaklanjuti sesuai kewajiban notifikasi maksimal 3×24 jam',
        score: 5,
        reason: 'Bobot 5/5. Menghentikan paparan seketika, menjaga bukti log, dan mematuhi prosedur pelaporan kegagalan pelindungan data (Pasal 46 UU PDP: maks 3×24 jam).'
      },
      {
        id: 'B',
        text: 'Langsung menghapus file spreadsheet tersebut secara permanen tanpa melapor kepada siapa pun agar kesalahan tim tidak diketahui pimpinan',
        score: 1,
        reason: 'Bobot 1/5. Menghilangkan jejak audit dan melanggar kewajiban pelaporan insiden pelindungan data.'
      },
      {
        id: 'C',
        text: 'Mengubah akses file menjadi privat kembali namun tidak melaporkannya kepada atasan karena hanya terbuka selama 2 jam',
        score: 3,
        reason: 'Bobot 3/5. Menutup akses tepat, tetapi tidak melakukan pencatatan insiden dan penilaian dampak kebocoran.'
      },
      {
        id: 'D',
        text: 'Mengirimkan pengumuman pribadi di media sosial untuk meminta maaf kepada masyarakat sebelum koordinasi dengan pimpinan instansi',
        score: 2,
        reason: 'Bobot 2/5. Komunikasi insiden resmi harus dilakukan secara terkoordinasi oleh pengendali data/pejabat berwenang.'
      },
      {
        id: 'E',
        text: 'Segera menutup akses publik dan memberi tahu rekan pembuat file agar lebih berhati-hati ke depannya, lalu melaporkan secara lisan minggu depan',
        score: 4,
        reason: 'Bobot 4/5. Menutup akses tepat, tetapi menunda laporan hingga minggu depan melampaui batas kritis 3×24 jam Pasal 46 UU PDP.'
      }
    ],
    explanation:
      'Pasal 46 UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi mewajibkan Pengendali Data menyampaikan pemberitahuan tertulis paling lambat 3×24 jam jika terjadi kegagalan pelindungan data pribadi. Langkah teknis pertama adalah mitigasi cepat (cabut akses publik), jaga log audit, dan eskalasi segera ke pimpinan/CSIRT.',
    tip: 'Angka emas UU PDP 2027 (Pasal 46): Notifikasi kegagalan pelindungan data maksimal 3×24 jam sejak diketahui.'
  }
];

/* ============================================================================
   EXPORT UJI COBA MAP: 4 TRACK × 10 SOAL (TEPAT 6 SOAL CAT 2025 + 4 SOAL CAT 2027)
   ============================================================================ */
export const TRIAL_QUESTIONS_BY_TRACK: Record<TrialTrackId, Question[]> = {
  CPNS_UMUM: [...CPNS_UMUM_TRIAL_2025, ...CPNS_UMUM_TRIAL_2027],
  PPPK_GURU: [...PPPK_GURU_TRIAL_2025, ...PPPK_GURU_TRIAL_2027],
  PPPK_NAKES: [...PPPK_NAKES_TRIAL_2025, ...PPPK_NAKES_TRIAL_2027],
  PPPK_NONGURU_TEKNIS: [...PPPK_TEKNIS_TRIAL_2025, ...PPPK_TEKNIS_TRIAL_2027]
};

/* ============================================================================
   5. BANK SOAL TAMBAHAN SIAP PAKAI ADMIN (MODE CAT 2025 & MODE CAT 2027)
   Memastikan setiap jenis tes di Dashboard Admin memiliki bank soal mendalam
   untuk kedua mode: Mode CAT 2025 (aktual/FR) & Mode CAT 2027 (kisi-kisi 2027)
   ============================================================================ */
const EXTRA_ADMIN_DUAL_MODE_BANK: Question[] = [
  // --- SKD CPNS UMUM · MODE CAT 2025 (FR AKTUAL 2025) ---
  {
    code: 'CPNS25-B01',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TIU · Rata-rata Harmonik Kecepatan (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 (FR TIU Soal Cerita 2025)',
    difficulty: 'Sedang',
    stem: 'Sebuah mobil dinas menempuh perjalanan dari Kota A ke Kota B sejauh 120 km dengan kecepatan rata-rata 60 km/jam, lalu kembali ke Kota A melalui rute yang sama dengan kecepatan rata-rata 40 km/jam. Berapakah kecepatan rata-rata seluruh perjalanan pergi-pulang tersebut?',
    options: [
      { id: 'A', text: '50 km/jam', score: 0, reason: '50 km/jam adalah rata-rata aritmetika (60+40)/2 yang keliru karena waktu tempuh pergi dan pulang berbeda.' },
      { id: 'B', text: '48 km/jam', score: 5, reason: 'Tepat. Total jarak = 240 km; total waktu = (120/60) + (120/40) = 2 + 3 = 5 jam → 240 / 5 = 48 km/jam.' },
      { id: 'C', text: '46 km/jam', score: 0, reason: 'Hasil pembagian 240 km / 5 jam adalah 48 km/jam, bukan 46.' },
      { id: 'D', text: '52 km/jam', score: 0, reason: 'Kecepatan rata-rata harmonik selalu lebih kecil dari rata-rata aritmetika.' },
      { id: 'E', text: '45 km/jam', score: 0, reason: 'Tidak sesuai perhitungan jarak total dibagi waktu total.' }
    ],
    explanation:
      'Waktu pergi = 120/60 = 2 jam. Waktu pulang = 120/40 = 3 jam. Kecepatan rata-rata = Total Jarak / Total Waktu = 240 km / 5 jam = 48 km/jam (atau rumus cepat 2·v1·v2 / (v1+v2) = 2×60×40 / 100 = 48).',
    tip: 'Rumus kilat FR TIU 2025 jarak pergi-pulang sama: v_rata = (2 × v1 × v2) / (v1 + v2).'
  },
  {
    code: 'CPNS25-B02',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TIU · Perbandingan Berbalik Nilai Proyek (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 (FR TIU Numerik 2025)',
    difficulty: 'Sedang',
    stem: 'Sebuah proyek renovasi gedung layanan direncanakan selesai dalam 20 hari oleh 12 pekerja. Jika pimpinan menghendaki proyek tersebut selesai dalam 15 hari, berapakah jumlah TAMBAHAN pekerja yang diperlukan dengan asumsi kemampuan kerja setiap orang sama?',
    options: [
      { id: 'A', text: '3 orang', score: 0, reason: '15 pekerja membutuhkan 16 hari, belum cukup untuk 15 hari.' },
      { id: 'B', text: '4 orang', score: 5, reason: 'Tepat. Total pekerja = (12 × 20) / 15 = 16 orang → tambahan pekerja = 16 − 12 = 4 orang.' },
      { id: 'C', text: '5 orang', score: 0, reason: 'Melebihi kebutuhan tambahan 4 orang.' },
      { id: 'D', text: '16 orang', score: 0, reason: '16 orang adalah total pekerja, sedangkan yang ditanyakan adalah jumlah TAMBAHAN pekerja.' },
      { id: 'E', text: '6 orang', score: 0, reason: 'Tidak sesuai hasil perbandingan berbalik nilai.' }
    ],
    explanation:
      'Masalah ini adalah perbandingan berbalik nilai: 12 × 20 = P × 15 → P = 240 / 15 = 16 pekerja. Karena sudah tersedia 12 pekerja, tambahan yang diperlukan adalah 16 − 12 = 4 orang.',
    tip: 'Jebakan klasik FR TIU 2025: perhatikan kata "TAMBAHAN pekerja" (kurangi dengan pekerja awal).'
  },
  {
    code: 'CPNS25-B03',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TIU · Silogisme Kategoris (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 (FR TIU Verbal Silogisme 2025)',
    difficulty: 'Sedang',
    stem: 'Premis 1: Semua Aparatur Sipil Negara wajib menjunjung tinggi asas netralitas. Premis 2: Sebagian warga Desa Maju adalah Aparatur Sipil Negara. Kesimpulan yang paling tepat dan sahih secara logika adalah ...',
    options: [
      { id: 'A', text: 'Semua warga Desa Maju wajib menjunjung tinggi asas netralitas', score: 0, reason: 'Premis partikular ("Sebagian") tidak dapat menghasilkan kesimpulan universal ("Semua").' },
      { id: 'B', text: 'Sebagian warga Desa Maju wajib menjunjung tinggi asas netralitas', score: 5, reason: 'Tepat. Jika Semua A adalah B dan Sebagian C adalah A, maka kesimpulan sahih adalah Sebagian C adalah B.' },
      { id: 'C', text: 'Sebagian Aparatur Sipil Negara tidak tinggal di Desa Maju', score: 0, reason: 'Tidak dapat disimpulkan pasti dari kedua premis tanpa asumsi luar.' },
      { id: 'D', text: 'Semua yang menjunjung tinggi asas netralitas adalah warga Desa Maju', score: 0, reason: 'Pembalikan premis universal (fallacy of converse).' },
      { id: 'E', text: 'Tidak ada warga Desa Maju yang bukan ASN', score: 0, reason: 'Bertentangan dengan premis "Sebagian warga Desa Maju".' }
    ],
    explanation:
      'Dalam aturan silogisme, jika salah satu premis bersifat partikular ("Sebagian") dan premis lainnya universal ("Semua"), maka kesimpulan yang sahih wajib bersifat partikular ("Sebagian").',
    tip: 'Hukum Silogisme FR 2025: Semua + Sebagian = Sebagian.'
  },
  {
    code: 'CPNS25-B04',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TWK · Bahasa Negara & EYD V (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 & EYD Edisi V (FR TWK Bahasa 2025)',
    difficulty: 'Sedang',
    stem: 'Manakah di antara kalimat dinas berikut yang penulisannya PALING BAKU sesuai kaidah Ejaan Bahasa Indonesia yang Disempurnakan (EYD Edisi V) dan kalimat efektif?',
    options: [
      { id: 'A', text: 'Para hadirin sekalian dimohon untuk berdiri di dalam ruangan.', score: 0, reason: 'Terdapat pleonasme (pemborosan kata): "Para hadirin sekalian".' },
      { id: 'B', text: 'Kepada Bapak Kepala Dinas, waktu dan tempat kami persilakan.', score: 0, reason: 'Tidak logis mempersilakan "waktu dan tempat"; seharusnya mempersilakan pejabatnya.' },
      { id: 'C', text: 'Peserta seleksi wajib menyerahkan fotokopi ijazah yang telah dilegalisasi sebelum pukul 15.00 WIB.', score: 5, reason: 'Tepat. Kata baku "fotokopi" (bukan foto copy/photocopy) dan "dilegalisasi" (bukan dilegalisir), serta struktur kalimat efektif.' },
      { id: 'D', text: 'Kami menghimbau agar seluruh pegawai segera merubah jadwal antrian loket.', score: 0, reason: 'Bentuk baku yang benar adalah "mengimbau", "mengubah", dan "antrean".' },
      { id: 'E', text: 'Sistem pelayanan publik tersebut sudah di analisa secara kwalitatif oleh tim.', score: 0, reason: 'Imbuhan "di-" pada kata kerja harus serangkai ("dianalisis") dan bentuk baku adalah "kualitatif".' }
    ],
    explanation:
      'Kata baku menurut KBBI & EYD V: fotokopi (bukan photocopy), legalisasi (bukan legalisir), mengimbau (bukan menghimbau), mengubah (bukan merubah), antrean (bukan antrian), dianalisis (serangkai, bukan di analisa), kualitatif (bukan kwalitatif).',
    tip: 'Daftar kata baku langganan FR TWK Bahasa 2025: fotokopi, legalisasi, antrean, analisis, sistem, risiko, karier, napas, apotek.'
  },
  {
    code: 'CPNS25-B05',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TIU · Susul-Menyusul Kecepatan (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 (FR TIU Jarak-Waktu 2025)',
    difficulty: 'HOTS',
    stem: 'Mobil A berangkat dari kantor menuju lokasi dinas pada pukul 08.00 WIB dengan kecepatan rata-rata 60 km/jam. Pada pukul 08.30 WIB, Mobil B berangkat dari kantor yang sama melalui rute sama dengan kecepatan 75 km/jam. Pada pukul berapakah Mobil B berhasil menyusul Mobil A?',
    options: [
      { id: 'A', text: '09.30 WIB', score: 0, reason: 'Pada pukul 09.30 WIB, Mobil B baru menempuh 75 km sedangkan Mobil A sudah 90 km.' },
      { id: 'B', text: '10.00 WIB', score: 0, reason: 'Pada pukul 10.00 WIB, Mobil B menempuh 112,5 km dan Mobil A 120 km.' },
      { id: 'C', text: '10.30 WIB', score: 5, reason: 'Tepat. Selisih jarak awal = 0,5 jam × 60 = 30 km; selisih kecepatan = 75 − 60 = 15 km/jam → waktu susul = 30/15 = 2 jam setelah 08.30 = 10.30 WIB.' },
      { id: 'D', text: '11.00 WIB', score: 0, reason: 'Pada pukul 11.00 WIB Mobil B sudah mendahului Mobil A sejauh 7,5 km.' },
      { id: 'E', text: '10.15 WIB', score: 0, reason: 'Tidak sesuai waktu susul 2 jam.' }
    ],
    explanation:
      'Jarak yang sudah ditempuh Mobil A saat Mobil B berangkat (selisih 0,5 jam) = 0,5 × 60 = 30 km. Waktu menyusul = Selisih Jarak / Selisih Kecepatan = 30 / (75 − 60) = 30 / 15 = 2 jam. Jadi pukul menyusul = 08.30 + 2 jam = 10.30 WIB (keduanya di km 150).',
    tip: 'Rumus Susul-Menyusul FR TIU: t_susul = (v_awal × Δt) / (v_susul − v_awal), lalu tambahkan ke jam berangkat kendaraan kedua.'
  },
  // --- SKD CPNS UMUM · MODE CAT 2027 (KISI-KISI 2027) ---
  {
    code: 'CPNS27-B01',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TIU · Perbandingan Kuantitatif Persentase & Pecahan (CAT 2027)',
    regulationRef: 'Kisi-kisi TIU Numerik Perbandingan Kuantitatif 2027',
    difficulty: 'Sedang',
    stem: 'Diketahui nilai x adalah 3/4 dari 120 dan nilai y adalah 45% dari 200. Manakah hubungan yang TEPAT antara kuantitas x dan y?',
    options: [
      { id: 'A', text: 'x > y', score: 0, reason: 'x = 90 dan y = 90, tidak lebih besar.' },
      { id: 'B', text: 'x < y', score: 0, reason: 'x dan y memiliki nilai yang sama persis.' },
      { id: 'C', text: 'x = y', score: 5, reason: 'Tepat. x = (3/4) × 120 = 90 dan y = (45/100) × 200 = 90, sehingga x = y.' },
      { id: 'D', text: 'x = 2y', score: 0, reason: '90 bukan dua kali 90.' },
      { id: 'E', text: 'Hubungan x dan y tidak dapat ditentukan', score: 0, reason: 'Kedua nilai dapat dihitung secara pasti.' }
    ],
    explanation:
      'Hitung masing-masing kuantitas: x = (3/4) × 120 = 3 × 30 = 90. Sementara y = 45% × 200 = 45 × 2 = 90. Oleh karena itu, x = y.',
    tip: 'Trik cepat TIU 2027: ubah persen kelipatan 100 langsung dengan mencoret dua nol (45% × 200 = 45 × 2 = 90).'
  },
  {
    code: 'CPNS27-B02',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TIU · Soal Cerita Alokasi Anggaran Digitalisasi (CAT 2027)',
    regulationRef: 'Kisi-kisi TIU Numerik Soal Cerita HOTS 2027',
    difficulty: 'HOTS',
    stem: 'Sebuah instansi mengalokasikan Rp240.000.000 untuk program digitalisasi arsip. Tahap I menyerap 35% dari total anggaran, dan Tahap II menyerap 1/4 dari SISA anggaran setelah Tahap I. Berapakah sisa anggaran yang tersedia untuk Tahap III?',
    options: [
      { id: 'A', text: 'Rp96.000.000', score: 0, reason: 'Rp96 juta keliru karena menghitung 1/4 dari total awal (Rp60 juta), bukan 1/4 dari sisa.' },
      { id: 'B', text: 'Rp117.000.000', score: 5, reason: 'Tepat. Tahap I = 35% × 240 jt = 84 jt; sisa = 156 jt. Tahap II = 1/4 × 156 jt = 39 jt. Sisa Tahap III = 156 − 39 = Rp117.000.000.' },
      { id: 'C', text: 'Rp120.000.000', score: 0, reason: 'Tidak sesuai hasil pengurangan bertahap.' },
      { id: 'D', text: 'Rp108.000.000', score: 0, reason: 'Salah hitung pada bagian 3/4 × Rp156 juta.' },
      { id: 'E', text: 'Rp156.000.000', score: 0, reason: 'Rp156 juta adalah sisa setelah Tahap I saja, belum dikurangi Tahap II.' }
    ],
    explanation:
      'Sisa setelah Tahap I = (100% − 35%) × Rp240 juta = 65% × Rp240 juta = Rp156 juta. Tahap II menyerap 1/4 dari sisa, sehingga sisa untuk Tahap III adalah 3/4 × Rp156 juta = 3 × Rp39 juta = Rp117.000.000.',
    tip: 'Trik cepat: langsung kalikan porsi sisanya → 0,65 × (3/4) × 240 = 0,65 × 180 = 117 juta.'
  },
  // --- CPNS - PPPK GURU · MODE CAT 2025 & 2027 TAMBAHAN ---
  {
    code: 'GURU25-B01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'SJT Guru · Pengelolaan Kelas & Disiplin Positif (CAT 2025)',
    regulationRef: 'KepmenPANRB No. 348/2024 (FR Disiplin Positif Guru 2025)',
    difficulty: 'Sedang',
    stem: 'Dua siswa di barisan belakang kerap berbicara sendiri saat diskusi kelompok sehingga mengganggu konsentrasi teman sebangkunya. Penerapan disiplin positif (segitiga restitusi) yang paling tepat Anda lakukan adalah ...',
    options: [
      { id: 'A', text: 'Mendekati keduanya secara tenang, mengingatkan kesepakatan kelas yang telah dibuat bersama, menanyakan kendala mereka memahami tugas kelompok, dan mengarahkan peran aktif keduanya dalam diskusi', score: 5, reason: 'Bobot 5/5. Menerapkan disiplin positif berbasis kesepakatan kelas dan solusi produktif tanpa mempermalukan siswa.' },
      { id: 'B', text: 'Mengusir keduanya keluar kelas hingga jam pelajaran berakhir agar suasana hening', score: 1, reason: 'Bobot 1/5. Menghilangkan hak belajar murid dan berisiko menurunkan keamanan pengawasan.' },
      { id: 'C', text: 'Memarahi keduanya dengan suara keras di depan seluruh kelas agar jera', score: 2, reason: 'Bobot 2/5. Teguran emosional di depan umum memicu rasa malu dan resistensi.' },
      { id: 'D', text: 'Memisahkan tempat duduk keduanya saat itu juga tanpa menanyakan kendala belajarnya', score: 4, reason: 'Bobot 4/5. Menghentikan gangguan secara cepat, namun kurang menggali penyebab serta menguatkan tanggung jawab internal.' },
      { id: 'E', text: 'Mengabaikan mereka selama mayoritas kelas masih mendengarkan penjelasan guru', score: 3, reason: 'Bobot 3/5. Membiarkan gangguan kecil berisiko meluas dan mengganggu teman sekitar.' }
    ],
    explanation:
      'Pendekatan Disiplin Positif dan Segitiga Restitusi menekankan pemulihan tanggung jawab murid merujuk pada keyakinan/kesepakatan kelas, bukan hukuman yang mempermalukan.',
    tip: 'SJT Disiplin Positif Guru 2025: Ingatkan kesepakatan kelas + Gali alasan + Beri peran aktif.'
  },
  {
    code: 'GURU27-B01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    topic: 'SJT Guru · 7 Kebiasaan Anak Indonesia Hebat & Kesejahteraan Murid (CAT 2027)',
    regulationRef: 'Program Penguatan Karakter Kemendikdasmen 2025–2027',
    difficulty: 'Sedang',
    stem: 'Sekolah Anda mengimplementasikan pembiasaan karakter melalui Gerakan 7 Kebiasaan Anak Indonesia Hebat (bangun pagi, beribadah, berolahraga, makan sehat bergizi, gemar belajar, bermasyarakat, tidur cepat). Anda mendapati seorang siswa sering mengantuk di jam pertama karena terbiasa begadang bermain gim daring. Pendekatan edukatif yang paling tepat adalah ...',
    options: [
      { id: 'A', text: 'Mengajak siswa berdialog personal secara empatik mengenai pentingnya tidur cukup bagi kesehatan dan konsentrasi, menyusun jurnal refleksi kebiasaan harian yang realistis, serta menjalin komunikasi suportif dengan orang tua di rumah', score: 5,
        reason: 'Bobot 5/5. Menguatkan Dimensi Kesehatan dan Kemandirian melalui pembiasaan reflektif dan kolaborasi keluarga.' },
      { id: 'B', text: 'Menyuruh siswa mencuci muka dan langsung memberinya hukuman mencatat 5 halaman buku jika mengantuk lagi', score: 2, reason: 'Bobot 2/5. Hukuman mekanis tidak memperbaiki pola tidur anak di rumah.' },
      { id: 'C', text: 'Memanggil orang tua ke sekolah lalu menyalahkan pola asuh keluarga di depan guru lain', score: 1, reason: 'Bobot 1/5. Tidak menjaga martabat dan merusak kemitraan sekolah–orang tua.' },
      { id: 'D', text: 'Memberikan nasihat singkat di kelas agar tidak begadang tanpa tindak lanjut bersama orang tua', score: 4, reason: 'Bobot 4/5. Cukup baik, namun kebiasaan tidur cepat memerlukan sinergi orang tua di rumah.' },
      { id: 'E', text: 'Membiarkan siswa tidur di kelas asal tidak mengganggu teman lain', score: 3, reason: 'Bobot 3/5. Kurang membimbing pembiasaan karakter dan kesehatan.' }
    ],
    explanation:
      'Penguatan karakter Kemendikdasmen 2025–2027 melalui 7 Kebiasaan Anak Indonesia Hebat membutuhkan pendekatan reflektif, bukan hukuman, serta kemitraan Catur Pusat Pendidikan (sekolah, keluarga, masyarakat, media).',
    tip: 'Kisi-kisi Guru 2027: Penguatan karakter mengutamakan pembiasaan positif + refleksi murid + sinergi orang tua (Catur Pusat Pendidikan).'
  },
  // --- CPNS - PPPK NAKES · MODE CAT 2025 & 2027 TAMBAHAN ---
  {
    code: 'NAKES25-B01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'Teknis Nakes · Keamanan Obat High-Alert & LASA (CAT 2025)',
    regulationRef: 'Permenkes No. 11/2017 (SKP 3 Obat Kewaspadaan Tinggi)',
    difficulty: 'Sedang',
    stem: 'Sesuai Sasaran Keselamatan Pasien ke-3 (SKP 3) tentang keamanan obat yang perlu diwaspadai (High-Alert Medications), langkah penyimpanan dan penandaan standar untuk elektrolit konsentrat seperti Kalium Klorida (KCl 7,46%) adalah ...',
    options: [
      { id: 'A', text: 'Disimpan terpisah di ruang perawatan umum agar mudah diambil cepat saat darurat', score: 0, reason: 'Elektrolit pekat tidak boleh disimpan sembarangan di unit perawatan umum kecuali area khusus yang ditetapkan dengan pengamanan ketat.' },
      { id: 'B', text: 'Disimpan di area akses terbatas (farmasi/unit khusus yang diizinkan), diberi stiker merah "HIGH ALERT", wajib diencerkan sebelum pemberian, dan dilakukan pengecekan ganda (double check) oleh dua petugas sebelum diberikan', score: 5, reason: 'Tepat. Standar SKP 3 mewajibkan akses terbatas, label High-Alert, pengenceran wajib, dan independent double check.' },
      { id: 'C', text: 'Disimpan bersebelahan dengan NaCl 0,9% karena bentuk ampulnya serupa', score: 0, reason: 'Obat LASA/NORUM dilarang diletakkan bersebelahan dan harus memakai Tall Man Lettering.' },
      { id: 'D', text: 'Diberikan secara bolus intravena cepat tanpa pengenceran', score: 0, reason: 'Injeksi KCl pekat secara bolus IV berakibat fatal (henti jantung).' },
      { id: 'E', text: 'Tidak perlu label khusus asalkan perawat sudah berpengalaman', score: 0, reason: 'Keselamatan pasien mengandalkan sistem pengaman baku, bukan sekadar ingatan individu.' }
    ],
    explanation:
      'SKP 3 mengatur pengamanan obat High-Alert (seperti elektrolit pekat KCl, MgSO4 ≥ 40%, insulin, antikoagulan) dan obat LASA (Look Alike Sound Alike): akses terbatas, label jelas, pemisahan penyimpanan dengan Tall Man Lettering, dan verifikasi ganda (double check).',
    tip: 'FR Nakes 2025 SKP 3: Elektrolit pekat (KCl) = Akses terbatas + Stiker High Alert + Wajib diencerkan + Double Check.'
  },
  {
    code: 'NAKES27-B01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    topic: 'Teknis Nakes · Percepatan Eliminasi TB 2030 & Skrining ILP (CAT 2027)',
    regulationRef: 'Perpres No. 67/2021 (Penanggulangan TB) & Pilar Transformasi Kesehatan 2027',
    difficulty: 'HOTS',
    stem: 'Dalam strategi nasional Eliminasi Tuberkulosis (TB) 2030 pada layanan primer (ILP Klaster 4), selain penemuan kasus aktif dan pengobatan OAT tuntas, intervensi pencegahan prioritas bagi kontak serumah pasien TB paru terkonfirmasi bakteriologis yang terbukti tidak sakit TB aktif adalah ...',
    options: [
      { id: 'A', text: 'Pemberian Terapi Pencegahan Tuberkulosis (TPT) setelah dipastikan tidak ada TB aktif, disertai investigasi kontak dan edukasi etika batuk/ventilasi rumah', score: 5, reason: 'Tepat. Investigasi kontak + pemberian TPT (Terapi Pencegahan TB) merupakan standar kunci percepatan eliminasi TB Kemenkes.' },
      { id: 'B', text: 'Memberikan antibiotik spektrum luas sembarang selama 3 hari tanpa pemeriksaan skrining', score: 0, reason: 'Tidak sesuai pedoman penanggulangan TB dan memicu resistensi antimikroba.' },
      { id: 'C', text: 'Mengisolasi seluruh anggota keluarga sehat selama 6 bulan penuh tanpa terapi pencegahan', score: 0, reason: 'Tidak proporsional dan bukan protokol eliminasi TB.' },
      { id: 'D', text: 'Menunggu hingga anggota keluarga menunjukkan gejala batuk berdarah baru dilakukan pemeriksaan', score: 0, reason: 'Pendekatan pasif memperluas penularan TB di komunitas.' },
      { id: 'E', text: 'Menghentikan pengobatan OAT pasien utama setelah batuk berkurang di minggu ketiga', score: 0, reason: 'Penghentian OAT sebelum tuntas memicu TB Resistan Obat (TB-RO).' }
    ],
    explanation:
      'Strategi Eliminasi TB 2030 Kemenkes menekankan TOSS TB (Temukan, Obati Sampai Sembuh), investigasi kontak serumah/erat, dan pemberian Terapi Pencegahan Tuberkulosis (TPT) pada kelompok berisiko (balita, ODHA, dan kontak serumah tanpa TB aktif).',
    tip: 'Kisi-kisi Nakes 2027 (TB): Investigasi kontak serumah + TPT (Terapi Pencegahan TB) + Pantau kepatuhan OAT hingga tuntas.'
  },
  // --- PPPK NON-GURU & TEKNIS · MODE CAT 2025 & 2027 TAMBAHAN ---
  {
    code: 'TEKNIS25-B01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'Teknis Pengelolaan BMN · Inventarisasi & Penggunaan Aset (CAT 2025)',
    regulationRef: 'PP No. 27/2014 jo. PP No. 28/2020 tentang Pengelolaan BMN/D',
    difficulty: 'Sedang',
    stem: 'Sesuai PP No. 28 Tahun 2020 tentang Pengelolaan Barang Milik Negara/Daerah (BMN/BMD), kegiatan pendataan, pencatatan, dan pelaporan hasil pendataan BMN secara berkala untuk menjamin tertib fisik, tertib administrasi, dan tertib hukum disebut ...',
    options: [
      { id: 'A', text: 'Inventarisasi BMN', score: 5, reason: 'Tepat. Inventarisasi meliputi pendataan, pencatatan, dan pelaporan hasil pendataan BMN secara berkala (sensus BMN minimal 5 tahun sekali).' },
      { id: 'B', text: 'Penghapusan BMN', score: 0, reason: 'Penghapusan adalah tindakan menghapus BMN dari daftar barang setelah ada keputusan penetapan.' },
      { id: 'C', text: 'Pemindahtanganan BMN', score: 0, reason: 'Pemindahtanganan adalah pengalihan kepemilikan BMN (penjualan, tukar-menukar, hibah, penyertaan modal).' },
      { id: 'D', text: 'Pemanfaatan BMN', score: 0, reason: 'Pemanfaatan adalah pendayagunaan BMN yang tidak digunakan untuk tugas fungsi (sewa, pinjam pakai, KSP).' },
      { id: 'E', text: 'Pemusnahan BMN', score: 0, reason: 'Pemusnahan dilakukan terhadap barang yang tidak dapat digunakan/dimanfaatkan/dipindahtangankan.' }
    ],
    explanation:
      'Dalam siklus pengelolaan BMN (PP 27/2014 jo. PP 28/2020), Penatausahaan terdiri dari pembukuan, inventarisasi, dan pelaporan. Inventarisasi bertujuan mewujudkan 3 tertib BMN: tertib fisik, tertib administrasi, dan tertib hukum.',
    tip: 'Hafalan FR Teknis BMN 2025: Penatausahaan = Pembukuan + Inventarisasi + Pelaporan (3 Tertib: Fisik, Administrasi, Hukum).'
  },
  {
    code: 'TEKNIS27-B01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    topic: 'Teknis Operasional · Pengelolaan Pengaduan Terintegrasi SP4N-LAPOR! & SLA (CAT 2027)',
    regulationRef: 'Perpres No. 76/2013 & PermenPANRB No. 62/2018 (SP4N-LAPOR!)',
    difficulty: 'HOTS',
    stem: 'Unit layanan Anda menerima pengaduan warga melalui kanal nasional SP4N-LAPOR! mengenai keterlambatan penerbitan surat rekomendasi yang telah melewati batas waktu standar layanan (SLA). Sebagai petugas admin penghubung pengaduan, tindakan yang paling tepat adalah ...',
    options: [
      { id: 'A', text: 'Segera memverifikasi berkas pengaduan, berkoordinasi dengan unit teknis untuk mempercepat penyelesaian dokumen, memberikan tanggapan resmi berbasis status penyelesaian pada sistem SP4N-LAPOR! sesuai tenggat waktu, serta mencatat akar keterlambatan sebagai bahan evaluasi SLA', score: 5, reason: 'Bobot 5/5. Responsif, akuntabel pada sistem pengaduan nasional, dan mendorong perbaikan berkelanjutan.' },
      { id: 'B', text: 'Menutup tiket pengaduan dengan status selesai secara sepihak agar nilai indeks kepuasan unit tetap tinggi', score: 1, reason: 'Bobot 1/5. Manipulasi status pengaduan merusak akuntabilitas pelayanan publik.' },
      { id: 'C', text: 'Menghubungi pelapor lewat telepon pribadi dan memintanya mencabut laporan dari SP4N-LAPOR!', score: 2, reason: 'Bobot 2/5. Bertentangan dengan prinsip keterbukaan dan perlindungan pelapor.' },
      { id: 'D', text: 'Membalas laporan dengan kalimat permohonan maaf normatif tanpa menindaklanjuti dokumen yang tertunda', score: 3, reason: 'Bobot 3/5. Hanya formalitas tanpa penyelesaian substansi.' },
      { id: 'E', text: 'Meneruskan laporan ke bagian teknis lalu membiarkan bagian tersebut menyelesaikan tanpa pemantauan tenggat respon', score: 4, reason: 'Bobot 4/5. Meneruskan ke unit teknis tepat, namun admin penghubung tetap wajib memantau progres hingga tuntas.' }
    ],
    explanation:
      'Dalam tata kelola pelayanan publik modern 2027 berbasis SP4N-LAPOR!, petugas wajib melakukan verifikasi, koordinasi penyelesaian substansial, memberi respon terukur dalam sistem sesuai tenggat, dan menjadikan aduan sebagai masukan perbaikan standar layanan.',
    tip: 'Pola Teknis SP4N-LAPOR! 2027: Verifikasi cepat + Selesaikan substansi + Respon resmi di kanal + Evaluasi SLA.'
  }
];

/* ============================================================================
   6. KLASIFIKASI & PENGELOLAAN BANK SOAL ADMIN (4 JENIS TES × 2 MODE: 2025 & 2027)
   ============================================================================ */
export function classifyQuestionTrack(q: Question): TrialTrackId {
  if (q.testTrack) return q.testTrack;
  const hay = `${q.code} ${q.topic} ${q.stem} ${q.regulationRef || ''}`.toLowerCase();
  if (
    q.examTrack === 'CPNS' &&
    !hay.includes('guru') &&
    !hay.includes('pedagogik') &&
    !hay.includes('nakes') &&
    !hay.includes('pasien')
  ) {
    return 'CPNS_UMUM';
  }
  if (
    q.examTrack === 'NON_GURU_ASN' ||
    q.subTrack === 'NON_GURU_ASN' ||
    hay.includes('non-guru') ||
    hay.includes('non guru')
  ) {
    return 'PPPK_NONGURU_TEKNIS';
  }
  if (
    hay.includes('guru') ||
    hay.includes('pedagogik') ||
    hay.includes('peserta didik') ||
    hay.includes('kurikulum') ||
    hay.includes('pembelajaran') ||
    hay.includes('murid') ||
    hay.includes('ppksp') ||
    hay.includes('sekolah')
  ) {
    return 'PPPK_GURU';
  }
  if (
    hay.includes('nakes') ||
    hay.includes('kesehatan') ||
    hay.includes('pasien') ||
    hay.includes('puskesmas') ||
    hay.includes('klinis') ||
    hay.includes('medis') ||
    hay.includes('triase') ||
    hay.includes('imunisasi') ||
    hay.includes('stunting') ||
    hay.includes('satusehat')
  ) {
    return 'PPPK_NAKES';
  }
  if (q.examTrack === 'PPPK' || q.examTrack === 'PPPK_KE_ASN') {
    return 'PPPK_NONGURU_TEKNIS';
  }
  return 'CPNS_UMUM';
}

export function classifyQuestionEdition(q: Question): ExamEdition {
  if (q.examEdition) return q.examEdition;
  const hay = `${q.code} ${q.topic} ${q.regulationRef || ''} ${q.stem}`.toLowerCase();
  if (
    q.code.includes('26-') ||
    q.code.startsWith('CAT26-') ||
    hay.includes('cat 2026') ||
    hay.includes('fr 2026')
  ) {
    return '2026';
  }
  if (
    q.code.includes('25-') ||
    q.code.startsWith('DEMO-') ||
    hay.includes('cat 2025') ||
    hay.includes('2025')
  ) {
    return '2025';
  }
  // Distribusi realistis untuk bank SKD 110 butir existing:
  // Nomor 1..55 pada SKD dasar (KepmenPANRB 321/2024) merupakan arsip standar CAT 2025,
  // sedangkan soal berbasis regulasi baru (UU ASN 20/2023, UU PDP, SPBE/INA Digital, 2027, serta PPPK 2027)
  // masuk ke Mode CAT 2027.
  if (
    hay.includes('2027') ||
    hay.includes('20/2023') ||
    hay.includes('17/2023') ||
    hay.includes('27/2022') ||
    hay.includes('deep learning') ||
    hay.includes('pembelajaran mendalam') ||
    hay.includes('ina digital') ||
    hay.includes('satusehat') ||
    hay.includes('ilp') ||
    hay.includes('spbe') ||
    hay.includes('ai ') ||
    hay.includes('siber')
  ) {
    return '2027';
  }
  // Kode SKD001..SKD060 adalah soal referensi standar CAT 2025, SKD061..SKD110 adalah paket CAT 2027
  const skdMatch = q.code.match(/^(?:TWK|TIU|TKP|SKD)0*(\d+)$/i);
  if (skdMatch) {
    const num = Number(skdMatch[1]);
    if (num > 0 && num <= 20) return '2025';
    return '2027';
  }
  return '2027';
}

export function enrichQuestionMetadata(q: Question): Question {
  return {
    ...q,
    testTrack: classifyQuestionTrack(q),
    examEdition: classifyQuestionEdition(q)
  };
}

/**
 * Bank Soal Lengkap & Terkurasi Khusus Dashboard Admin:
 * Menggabungkan seluruh 150 soal dasar + 40 soal Uji Coba 4-jalur + soal tambahan
 * Mode CAT 2025 & Mode CAT 2027 (deduplikasi ketat berdasarkan `code`).
 */
export const ADMIN_DUAL_MODE_QUESTIONS: Question[] = (() => {
  const byCode = new Map<string, Question>();
  const add = (list: Question[]) => {
    list.forEach(item => {
      const enriched = enrichQuestionMetadata(item);
      if (!byCode.has(enriched.code)) {
        byCode.set(enriched.code, enriched);
      }
    });
  };

  // Prioritaskan soal Uji Coba, Bank Riset 2025–2027 (termasuk TIU Figural bergambar), & Dual-Mode
  add(TRIAL_QUESTIONS_BY_TRACK.CPNS_UMUM);
  add(TRIAL_QUESTIONS_BY_TRACK.PPPK_GURU);
  add(TRIAL_QUESTIONS_BY_TRACK.PPPK_NAKES);
  add(TRIAL_QUESTIONS_BY_TRACK.PPPK_NONGURU_TEKNIS);
  add(CAT_2025_2026_2027_DEEP_BANK);
  add(EXTRA_ADMIN_DUAL_MODE_BANK);
  add(ALL_2027_QUESTIONS);

  return Array.from(byCode.values());
})();

export function getQuestionsByTrackAndEdition(
  list: Question[],
  track: TrialTrackId | 'ALL',
  edition: ExamEdition | 'ALL'
): Question[] {
  return list.filter(q => {
    const t = classifyQuestionTrack(q);
    const e = classifyQuestionEdition(q);
    if (track !== 'ALL' && t !== track) return false;
    if (edition !== 'ALL' && e !== edition) return false;
    return true;
  });
}

export function getTrackLabel(track: TrialTrackId): string {
  return TRIAL_TRACKS.find(t => t.id === track)?.label || 'SKD CPNS Umum';
}
