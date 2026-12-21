import type { Question, TrialTrackId } from '../types';

const OPTION_LETTERS: ReadonlyArray<Question['options'][number]['id']> = [
  'A',
  'B',
  'C',
  'D',
  'E'
];

/**
 * Fisher-Yates shuffle murni tanpa mutasi array asli.
 */
function fisherYatesShuffle<T>(
  items: readonly T[],
  rng: () => number = Math.random
): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Mengacak urutan soal SEKALIGUS urutan pilihan jawaban (A–E) pada setiap sesi Uji Coba.
 * Huruf opsi disusun ulang rapi (A, B, C, D, E) setelah posisi jawaban diacak,
 * sehingga kunci jawaban tidak pernah menempel pada huruf tertentu.
 */
export function shuffleTrialQuestions(
  questions: readonly Question[],
  rng: () => number = Math.random
): Question[] {
  const shuffledQuestions = fisherYatesShuffle(questions, rng);
  return shuffledQuestions.map(q => {
    const shuffledOptions = fisherYatesShuffle(q.options, rng).map(
      (opt, idx) => ({
        ...opt,
        id: OPTION_LETTERS[idx] || opt.id
      })
    );
    return {
      ...q,
      options: shuffledOptions
    };
  });
}

/* ============================================================================
   1. UJI COBA TRACK 1: SKD CPNS UMUM (10 SOAL)
   Komposisi: 4 Soal CAT 2025 · 3 Soal CAT 2026 · 3 Soal Prediksi CAT 2027
   Acuan: KepmenPANRB No. 321/2024 (TWK, TIU, TKP Berbasis Kasus HOTS)
   ============================================================================ */
const CPNS_UMUM_TRIAL: Question[] = [
  {
    code: 'UC-CPNS-25-01',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TWK · Integritas & Benturan Kepentingan (FR CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TWK Integritas 2025',
    difficulty: 'HOTS',
    stem: "Seorang pejabat pembuat komitmen pengadaan perangkat teknologi informasi di dinas daerah menerima bingkisan bernilai Rp3.500.000 yang dikirim ke rumah pribadinya oleh kerabat dekat. Diketahui kerabat tersebut menjabat sebagai direktur salah satu perusahaan peserta tender yang sedang berjalan. Berdasarkan ketentuan pengendalian gratifikasi dan tata kelola aparatur sipil negara, tindakan yang paling tepat dilakukan pejabat tersebut adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menerima bingkisan sementara lalu membagikannya kepada staf honorer kantor agar tidak dinikmati sendiri',
        score: 0,
        reason: 'Meski tidak dinikmati pribadi, penerimaan bingkisan dari peserta tender aktif tetap melanggar aturan gratifikasi dan merusak objektivitas.'
      },
      {
        id: 'B',
        text: 'Menolak halus secara lisan dan meminta pengirim mengirimkannya kembali setelah proses tender resmi selesai',
        score: 0,
        reason: 'Menunda penerimaan hingga tender selesai tetap tergolong janji gratifikasi jabatan yang mencederai integritas.'
      },
      {
        id: 'C',
        text: 'Menolak tegas bingkisan, mengembalikannya dengan bukti serah terima, dan melaporkan benturan kepentingan secara tertulis',
        score: 5,
        reason: 'Tepat! Penolakan terdokumentasi dan deklarasi benturan kepentingan menjaga transparansi serta netralitas pengadaan.'
      },
      {
        id: 'D',
        text: 'Menyimpan bingkisan tersegel di gudang kantor tanpa membukanya sampai pengumuman pemenang lelang keluar',
        score: 0,
        reason: 'Menyimpan tanpa pengembalian dan deklarasi tertulis tetap memunculkan celah persepsi keberpihakan.'
      },
      {
        id: 'E',
        text: 'Melaporkan penerimaan bingkisan secara lisan kepada atasan agar hubungan kekeluargaan dengan pengirim tetap terjaga',
        score: 0,
        reason: 'Laporan informal secara lisan tidak cukup secara administratif dan belum memutus konflik kepentingan.'
      }
    ],
    explanation:
      'Yuk kita bedah santai! Di FR TWK Integritas 2025, pengecoh paling ampuh itu opsi yang kelihatan "baik hati" (misalnya dibagikan ke staf honorer atau diterima setelah lelang kelar). Padahal, saat ada kerabat ikut tender aktif, dua hal harus jalan bareng: tolak dan kembalikan dengan bukti serah terima yang jelas, lalu laporkan benturan kepentingan secara tertulis biar posisi Anda bersih secara etika maupun hukum.',
    tip:
      'Rumus cepat Gratifikasi Tender: Tolak + Kembalikan (bukti serah terima) + Lapor tertulis benturan kepentingan. Coret opsi "dibagi ke staf" atau "ditunda setelah lelang".'
  },
  {
    code: 'UC-CPNS-25-02',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TIU · Silogisme Multi-Premis & Modus Tollens (FR CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Verbal Logis 2025',
    difficulty: 'HOTS',
    stem: "Perhatikan pernyataan-pernyataan berikut: (1) Semua peserta yang lolos tahap akhir Seleksi Kompetensi Dasar memenuhi nilai ambang batas TKP. (2) Sebagian peserta yang memenuhi nilai ambang batas TKP mengikuti program bimbingan intensif. (3) Raka tidak memenuhi nilai ambang batas TKP. Simpulan yang paling tepat berdasarkan pernyataan tersebut adalah ....",
    options: [
      {
        id: 'A',
        text: 'Raka tidak mengikuti program bimbingan intensif sehingga dipastikan tidak lolos tahap akhir SKD',
        score: 0,
        reason: 'Premis kedua bersifat partikular ("sebagian"), jadi tidak ada jaminan apakah Raka mengikuti bimbingan atau tidak.'
      },
      {
        id: 'B',
        text: 'Raka pasti tidak lolos tahap akhir SKD meskipun ia mungkin mengikuti program bimbingan intensif',
        score: 5,
        reason: 'Tepat! Dari premis pertama dan ketiga berlaku modus tollens, sementara status bimbingan Raka tetap terbuka.'
      },
      {
        id: 'C',
        text: 'Sebagian peserta yang mengikuti bimbingan intensif dipastikan langsung lolos tahap akhir SKD',
        score: 0,
        reason: 'Memenuhi TKP adalah syarat perlu, bukan syarat cukup; pernyataan implikasi tidak boleh dibalik begitu saja.'
      },
      {
        id: 'D',
        text: 'Semua peserta yang tidak lolos tahap akhir SKD dipastikan tidak memenuhi ambang batas TKP',
        score: 0,
        reason: 'Ini jebakan menyangkal anteseden; peserta bisa saja lolos TKP namun gugur di ambang batas TWK atau TIU.'
      },
      {
        id: 'E',
        text: 'Raka masih mungkin lolos tahap akhir SKD apabila skor TWK dan TIU miliknya tertinggi',
        score: 0,
        reason: 'Bertentangan langsung dengan premis pertama yang mewajibkan semua peserta lolos tahap akhir memenuhi TKP.'
      }
    ],
    explanation:
      'Tipe silogisme kayak gini langganan bikin terkecoh di TIU! Rumusnya gampang: Premis (1) bilang "Jika Lolos (P), maka Penuhi TKP (Q)". Karena Raka tidak memenuhi TKP (~Q), otomatis kesimpulan mutlaknya Raka pasti tidak lolos (~P). Nah, soal bimbingan intensif di premis (2) cuma menyebut "sebagian", jadi kita nggak boleh memvonis Raka ikut atau tidak—artinya Raka tetap mungkin ikut bimbingan.',
    tip:
      'Trik 5 detik Modus Tollens: P → Q, diketahui ~Q, maka mutlak ~P. Jangan pernah memvonis premis "sebagian" — tetap buka kata "mungkin".'
  },
  {
    code: 'UC-CPNS-25-03',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TIU · Perbandingan Kuantitatif Produktivitas Tim (FR CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Numerik 2025',
    difficulty: 'HOTS',
    stem: "Sebuah tim verifikasi berkas yang terdiri atas 12 pegawai dijadwalkan menyelesaikan 720 berkas dalam waktu 15 hari kerja dengan kecepatan kerja yang sama. Setelah bekerja penuh selama 5 hari, tim memperoleh tambahan 3 pegawai berkemampuan setara. Apabila seluruh sisa berkas dikerjakan bersama-sama, perbandingan total waktu penyelesaian terhadap jadwal semula adalah ....",
    options: [
      {
        id: 'A',
        text: 'Selesai tepat 2 hari lebih cepat dari jadwal awal karena seluruh berkas tuntas dalam 13 hari',
        score: 5,
        reason: 'Tepat! Lima hari awal tuntas 240 berkas, lalu sisa 480 berkas diselesaikan 15 pegawai dalam 8 hari sehingga total 13 hari.'
      },
      {
        id: 'B',
        text: 'Selesai tepat 3 hari lebih cepat dari jadwal awal karena seluruh berkas tuntas dalam 12 hari',
        score: 0,
        reason: 'Angka 12 hari muncul bila 15 pegawai dianggap bekerja sejak hari pertama, melupakan 5 hari awal yang masih 12 pegawai.'
      },
      {
        id: 'C',
        text: 'Selesai tepat 1 hari lebih cepat dari jadwal awal karena seluruh berkas tuntas dalam 14 hari',
        score: 0,
        reason: 'Tambahan 3 pegawai menaikkan kapasitas 25% pada sisa beban kerja 10 hari, sehingga penghematannya 2 hari.'
      },
      {
        id: 'D',
        text: 'Selesai tepat 4 hari lebih cepat dari jadwal awal karena seluruh berkas tuntas dalam 11 hari',
        score: 0,
        reason: 'Dalam 11 hari kerja, total output tim baru mencapai 600 berkas dan belum memenuhi target 720 berkas.'
      },
      {
        id: 'E',
        text: 'Selesai tepat sesuai jadwal awal 15 hari karena tambahan pegawai hanya mengurangi beban harian',
        score: 0,
        reason: 'Dengan kecepatan individu tetap, tambahan 3 pegawai mempercepat laju harian dari 48 menjadi 60 berkas per hari.'
      }
    ],
    explanation:
      'Biar hitungnya cepat tanpa pusing, bagi jadi dua fase! Fase 1: 12 pegawai butuh 15 hari buat 720 berkas, berarti 1 orang kelarin 4 berkas/hari (720 ÷ 15 ÷ 12). Selama 5 hari awal, selesai 5 × 12 × 4 = 240 berkas, sisa 480 berkas. Fase 2: tim bertambah jadi 15 orang (output 15 × 4 = 60 berkas/hari). Sisa 480 ÷ 60 = 8 hari. Totalnya 5 + 8 = 13 hari, alias 2 hari lebih cepat! Waspadai jebakan 12 hari yang lupa menghitung 5 hari pertama.',
    tip:
      'Bagi 2 fase! Laju 1 orang = 720 ÷ 15 ÷ 12 = 4 berkas/hari. Fase 1 (5×12×4 = 240, sisa 480). Fase 2 (15×4 = 60/hari) → 480 ÷ 60 = 8 hari. Total 5+8 = 13 hari (2 hari lebih cepat).'
  },
  {
    code: 'UC-CPNS-25-04',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2025',
    topic: 'TKP · Pelayanan Publik & Layanan Inklusif Lansia (FR CAT 2025)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TKP Pelayanan Publik 2025',
    difficulty: 'HOTS',
    stem: "Sepuluh menit sebelum jam pelayanan loket berakhir, seorang warga lanjut usia dari desa terpencil datang mengurus surat rujukan jaminan kesehatan. Setelah berkas diperiksa, ternyata pemohon kekurangan satu lembar salinan KTP, sedangkan kios fotokopi di sekitar kantor telah tutup dan antrean tinggal satu orang. Sikap Anda adalah ....",
    options: [
      {
        id: 'A',
        text: 'Meminta maaf secara sopan lalu menyarankan warga kembali besok pagi lebih awal dengan dokumen lengkap',
        score: 2,
        reason: 'Bobot 2/5. Bersikap santun dan patuh syarat, tetapi belum menunjukkan empati serta solusi nyata bagi kelompok rentan.'
      },
      {
        id: 'B',
        text: 'Meminta warga mencari fotokopi terdekat terlebih dahulu sementara Anda menunggu di loket selama lima menit',
        score: 3,
        reason: 'Bobot 3/5. Ada niat membantu dengan memberi tenggang waktu, namun tetap menyulitkan kondisi fisik warga lansia.'
      },
      {
        id: 'C',
        text: 'Mempersilakan warga duduk nyaman, membantu menyalin KTP memakai perangkat kantor, lalu memproses berkasnya hingga tuntas',
        score: 5,
        reason: 'Bobot 5/5. Memadukan empati inklusif, ketaatan syarat administrasi, dan penyelesaian layanan yang cepat.'
      },
      {
        id: 'D',
        text: 'Langsung menerbitkan surat rujukan tanpa lampiran salinan KTP agar cepat selesai lalu mencatat keterangan menyusul',
        score: 1,
        reason: 'Bobot 1/5. Melanggar kelengkapan verifikasi administrasi yang justru berisiko membuat surat warga ditolak di fasilitas tujuan.'
      },
      {
        id: 'E',
        text: 'Meminta bantuan petugas keamanan kantor mengantarkan warga mencari fotokopi di luar sambil menunggu giliran terakhir',
        score: 4,
        reason: 'Bobot 4/5. Solutif dan penuh kepedulian, namun mengalihkan bantuan ringan yang sebenarnya bisa Anda selesaikan langsung.'
      }
    ],
    explanation:
      'Di TKP Pelayanan Publik, kunci poin 5 selalu kombinasi tiga hal: ramah + taat prosedur + langsung kasih solusi tuntas! Jangan pilih nekat meloloskan berkas tanpa syarat KTP (poin 1), dan jangan kaku nyuruh lansia balik besok (poin 2). Langkah paling jitu adalah bantu salin KTP pakai printer/scanner kantor supaya syarat tetap lengkap dan warga bisa pulang dengan tenang hari itu juga.',
    tip:
      'Rumus TKP Lansia/Rentan = Ramah + Taat Syarat + Bantu Tuntas hari itu juga. Coret opsi meloloskan tanpa KTP (poin 1) & opsi nyuruh pulang besok (poin 2).'
  },
  {
    code: 'UC-CPNS-26-01',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    topic: 'TWK · Bela Negara & Literasi Disinformasi AI (FR CAT 2026)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TWK Bela Negara 2026',
    difficulty: 'HOTS',
    stem: "Di grup aplikasi pesan singkat warga tempat tinggal Anda beredar potongan video hasil rekayasa kecerdasan buatan (AI) yang menuduh program bantuan sosial pemerintah daerah dialihkan untuk kelompok tertentu. Konten tersebut memicu ajakan warga untuk memboikot layanan kelurahan. Tindakan yang paling mencerminkan sikap bela negara aparatur sipil negara pada situasi tersebut adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menegur keras pengirim video secara terbuka di grup dan mengancam melaporkannya ke aparat kepolisian segera',
        score: 0,
        reason: 'Respons emosional dan konfrontatif justru memperkeruh suasana serta tidak memberi edukasi faktual bagi warga.'
      },
      {
        id: 'B',
        text: 'Keluar sementara dari grup warga agar tidak terseret perdebatan publik yang berpotensi mengganggu netralitas jabatan',
        score: 0,
        reason: 'Sikap pasif membiarkan disinformasi menyebar luas bertolak belakang dengan semangat bela negara menjaga kondusivitas.'
      },
      {
        id: 'C',
        text: 'Memverifikasi informasi pada kanal resmi, membagikan klarifikasi berbasis data secara santun, dan melaporkan konten hoaks ke kanal aduan',
        score: 5,
        reason: 'Tepat! Mengedepankan cek fakta, komunikasi publik yang menyejukkan, serta pelaporan prosedural terhadap konten manipulatif.'
      },
      {
        id: 'D',
        text: 'Meminta pengurus RT menghapus seluruh riwayat pesan dan melarang warga membahas kebijakan pemerintah di dalam grup',
        score: 0,
        reason: 'Pembatasan sepihak tanpa klarifikasi data justru menumbuhkan kecurigaan baru di tengah masyarakat.'
      },
      {
        id: 'E',
        text: 'Meneruskan video tersebut ke grup pegawai kantor untuk menanyakan kebenarannya tanpa memberi tanggapan di grup warga',
        score: 0,
        reason: 'Meneruskan konten yang belum terverifikasi hanya ikut memperluas penyebaran disinformasi.'
      }
    ],
    explanation:
      'Soal TWK Bela Negara 2026 makin sering mengangkat isu video manipulasi AI dan hoaks medsos. Pengecohnya biasanya ada dua kutub: terlalu galak (langsung mengancam polisi) atau terlalu pasif (kabur dari grup). Sikap ASN yang mantap itu tenang tapi sigap: verifikasi dulu di kanal resmi instansi, luruskan dengan data yang santun ke warga, lalu laporkan konten hoaksnya lewat saluran resmi.',
    tip:
      'Hoaks AI/Medsos = Verifikasi resmi → Klarifikasi santun berbasis data → Lapor kanal aduan. Hindari dua ekstrem: diam/keluar grup atau marah mengancam polisi.'
  },
  {
    code: 'UC-CPNS-26-02',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    topic: 'TIU · Penalaran Analitis Jadwal Presentasi (FR CAT 2026)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TIU Analitis 2026',
    difficulty: 'HOTS',
    stem: "Lima bidang kerja, yaitu P, Q, R, S, dan T, mempresentasikan laporan kinerja secara berurutan mulai dari sesi ke-1 hingga sesi ke-5 dengan ketentuan sebagai berikut: (1) Bidang Q harus tampil tepat setelah bidang P. (2) Bidang S harus tampil sebelum bidang T, dan di antara bidang S dan T terdapat tepat satu bidang lain. (3) Bidang R ditetapkan tampil pada sesi ke-2. Berdasarkan ketentuan tersebut, bidang yang pasti tampil pada sesi ke-5 adalah ....",
    options: [
      {
        id: 'A',
        text: 'Bidang T karena posisi R di sesi kedua memaksa pasangan S dan T bergeser ke akhir',
        score: 0,
        reason: 'Jika S di sesi 3 dan T di sesi 5, slot tersisa adalah sesi 1 dan 4 yang tidak berdekatan sehingga P dan Q tidak bisa berurutan.'
      },
      {
        id: 'B',
        text: 'Bidang Q karena satu-satunya pasangan slot berurutan untuk P dan Q tersisa pada sesi 4 dan 5',
        score: 5,
        reason: 'Tepat! Dengan R di sesi 2, S wajib di sesi 1 dan T di sesi 3, sehingga P di sesi 4 dan Q mutlak di sesi 5.'
      },
      {
        id: 'C',
        text: 'Bidang P karena blok P dan Q harus bergeser mundur setelah urutan S, R, dan T selesai',
        score: 0,
        reason: 'Aturan pertama mengharuskan Q tampil tepat setelah P, sehingga P tidak pernah bisa menempati sesi terakhir.'
      },
      {
        id: 'D',
        text: 'Bidang S karena seluruh bidang teknis bergeser setelah bidang R menempati sesi kedua',
        score: 0,
        reason: 'Aturan kedua mengharuskan S tampil sebelum T dengan jeda satu bidang, sehingga S tidak mungkin berada di sesi 5.'
      },
      {
        id: 'E',
        text: 'Bidang T atau Q karena kedua bidang tersebut sama-sama bisa mengisi posisi sesi terakhir',
        score: 0,
        reason: 'Susunannya hanya memiliki satu kemungkinan sah, yaitu S–R–T–P–Q, sehingga tidak ada alternatif kedua.'
      }
    ],
    explanation:
      'Cara paling cepat mengerjakan analitis urutan kayak gini adalah langsung gambar 5 kotak: [1] [2] [3] [4] [5]. Masukkan syarat paling pasti dulu: R di sesi 2 → [1] [R] [3] [4] [5]. Sekarang cari tempat buat pola S _ T (ada 1 bidang di tengah): kemungkinannya cuma (1 & 3) atau (3 & 5). Coba cek (3 & 5): sisa kotaknya cuma 1 dan 4, padahal P–Q wajib dempet! Jadi (3 & 5) gugur. Otomatis S=1 dan T=3, sisa kotak 4 dan 5 diisi P–Q. Urutan sah satu-satunya: S – R – T – P – Q. Jadi sesi 5 mutlak milik Q!',
    tip:
      'Gambar 5 kotak dulu: [_][R][_][_][_]. Pola S _ T cuma cocok di (1,3) atau (3,5). Cek (3,5): sisa (1,4) tak dempet untuk P-Q! Jadi mutlak S-R-T-P-Q → sesi 5 milik Q.'
  },
  {
    code: 'UC-CPNS-26-03',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    topic: 'TKP · Anti-Radikalisme di Lingkungan Kerja (FR CAT 2026)',
    regulationRef: 'KepmenPANRB No. 321/2024 · FR TKP Anti-Radikalisme 2026',
    difficulty: 'HOTS',
    stem: "Salah seorang rekan kerja satu tim yang dikenal disiplin akhir-akhir ini sering membagikan tautan kajian tertutup di grup percakapan divisi. Isi tautan tersebut memuat narasi yang merendahkan dasar negara dan mengajak pegawai menolak upacara kebangsaan. Tindakan yang paling tepat Anda lakukan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Membiarkan kiriman tersebut berlalu tanpa komentar karena setiap pegawai berhak memiliki pandangan pribadi di luar jam kerja',
        score: 1,
        reason: 'Bobot 1/5. Pembiaran atas penyebaran paham bertentangan dengan Pancasila di ruang kerja ASN berisiko meluas ke pegawai lain.'
      },
      {
        id: 'B',
        text: 'Menegurnya secara keras langsung di grup divisi agar seluruh rekan kerja melihat ketegasan sikap anti-intoleransi Anda',
        score: 2,
        reason: 'Bobot 2/5. Niat menolak paham ekstrem sudah ada, namun teguran konfrontatif di grup justru memicu defensif dan konflik.'
      },
      {
        id: 'C',
        text: 'Mengingatkannya secara personal mengenai etika dan sumpah ASN serta mengoordinasikan pembinaan lebih lanjut melalui atasan berwenang',
        score: 5,
        reason: 'Bobot 5/5. Tegas, humanis, persuasif secara personal, sekaligus menjaga saluran pembinaan kelembagaan secara resmi.'
      },
      {
        id: 'D',
        text: 'Menghapus tautan dari grup secara diam-diam sebagai admin grup tanpa perlu mengajaknya berdialog atau melaporkannya ke atasan',
        score: 3,
        reason: 'Bobot 3/5. Mencegah paparan konten di grup, tetapi belum menyentuh akar masalah maupun pembinaan terhadap rekan tersebut.'
      },
      {
        id: 'E',
        text: 'Mengajak rekan kerja lain membalas kiriman tersebut dengan konten kebangsaan berulang kali agar pesan lamanya tenggelam',
        score: 4,
        reason: 'Bobot 4/5. Mendorong kontra-narasi positif, namun belum menyelesaikan persoalan secara langsung dan terukur melalui pembinaan.'
      }
    ],
    explanation:
      'Di subtes TKP Anti-Radikalisme, prinsip utamanya adalah: JANGAN cuek (pembiaran = poin 1), dan JANGAN main hakim sendiri dengan ribut di grup! Poin 5 selalu menggabungkan dua langkah elegan: pendekatan persuasif secara personal untuk mengingatkan komitmen sumpah ASN, dibarengi koordinasi dengan atasan/pejabat pembina agar penanganan berjalan objektif dan tepat sasaran.',
    tip:
      'Anti-Radikalisme = Ingatkan personal secara persuasif (sumpah ASN) + Koordinasikan pembinaan lewat atasan resmi. Jangan diam & jangan debat panas di grup.'
  },
  {
    code: 'UC-CPNS-27-01',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TWK · Pilar Negara & Pelindungan Data Pribadi (Prediksi 2027)',
    regulationRef: 'UU No. 27/2022 (UU PDP) & UU ASN No. 20/2023 (Prediksi 2027)',
    difficulty: 'HOTS',
    stem: "Dalam pelaksanaan layanan bantuan sosial digital terpadu, seorang petugas pengelola data diminta oleh rekannya dari instansi lain untuk mengirimkan berkas mentah berisi NIK, alamat rumah, dan nomor rekening penerima melalui aplikasi pesan singkat pribadi dengan alasan mempercepat survei lapangan. Alasan penolakan yang paling tepat berdasarkan amanat konstitusi dan ketentuan pelindungan data pribadi adalah ....",
    options: [
      {
        id: 'A',
        text: 'Tetap mengirimkan file mentah tersebut dengan syarat diberi kata sandi dan langsung dihapus setelah selesai dibaca',
        score: 0,
        reason: 'Pengiriman data pribadi sensitif lewat kanal pribadi tanpa dasar hukum pertukaran data tetap melanggar prinsip keamanan UU PDP.'
      },
      {
        id: 'B',
        text: 'Menolak permintaan secara profesional lalu mengarahkan akses data melalui mekanisme interoperabilitas resmi dan persetujuan pejabat berwenang',
        score: 5,
        reason: 'Tepat! Menjaga hak privasi warga sesuai UU PDP sekaligus menyediakan jalur resmi pertukaran data antarinstansi.'
      },
      {
        id: 'C',
        text: 'Mengirimkan hanya daftar nama dan alamat tanpa nomor rekening agar proses survei lapangan tetap bisa berjalan cepat',
        score: 0,
        reason: 'Nama dan alamat tetap termasuk data pribadi warga yang tidak boleh dibagikan di luar prosedur resmi.'
      },
      {
        id: 'D',
        text: 'Menolak tegas seluruh kerja sama survei lintas instansi karena data kependudukan tidak pernah boleh dibagikan ke siapa pun',
        score: 0,
        reason: 'Pertukaran data antarinstansi tetap dimungkinkan untuk layanan publik asalkan melalui mekanisme resmi dan terbatas sesuai tujuan.'
      },
      {
        id: 'E',
        text: 'Meminta rekan tersebut mengambil foto layar komputer kantor saja agar tidak meninggalkan jejak pengiriman file digital',
        score: 0,
        reason: 'Memotret layar data warga justru merupakan pelanggaran serius keamanan informasi dan berupaya menghindari jejak audit.'
      }
    ],
    explanation:
      'Prediksi TWK 2027 banyak menghubungkan kepatuhan konstitusi dengan UU Pelindungan Data Pribadi (UU 27/2022) dan layanan digital pemerintahan! Jebakannya adalah opsi "dikirim tapi dikasih password" atau "cuma nama dan alamat aja"—padahal keduanya tetap melanggar privasi warga. Solusi terbaiknya: tolak pengiriman lewat chat pribadi, lalu arahkan lewat jalur interoperabilitas resmi atas izin pejabat berwenang.',
    tip:
      'UU PDP: NIK, nama, alamat, dan rekening semua data pribadi! Coret opsi "dikasih password" atau "kirim sebagian via chat". Arahkan wajib lewat interoperabilitas resmi.'
  },
  {
    code: 'UC-CPNS-27-02',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TKP · Transformasi TIK & Tata Kelola AI Pemerintahan (Prediksi 2027)',
    regulationRef: 'Arsitektur SPBE & Etika AI ASN (Prediksi CAT 2027)',
    difficulty: 'HOTS',
    stem: "Unit kerja Anda mulai memanfaatkan perangkat kecerdasan buatan (AI) generatif untuk membantu penyusunan draf ringkasan laporan publik. Ketika memeriksa ulang hasil draf tersebut, Anda menemukan sebagian angka statistik tidak sesuai dengan data resmi Badan Pusat Statistik (BPS). Sikap Anda adalah ....",
    options: [
      {
        id: 'A',
        text: 'Tetap memakai draf tersebut karena selisih angkanya kecil dan batas waktu pengumpulan laporan tinggal dua jam lagi',
        score: 1,
        reason: 'Bobot 1/5. Meloloskan data keliru akibat halusinasi AI menurunkan akuntabilitas dan menyesatkan pengambilan keputusan publik.'
      },
      {
        id: 'B',
        text: 'Menolak penggunaan alat AI di seluruh unit kerja dan meminta tim kembali menyusun seluruh laporan manual dari awal',
        score: 2,
        reason: 'Bobot 2/5. Terlalu reaktif menolak teknologi; AI tetap bermanfaat jika disertai verifikasi manusia yang ketat.'
      },
      {
        id: 'C',
        text: 'Memverifikasi dan mengoreksi seluruh angka terhadap sumber resmi, lalu mengusulkan daftar periksa validasi wajib sebelum publikasi',
        score: 5,
        reason: 'Bobot 5/5. Adaptif terhadap teknologi sekaligus menjaga akurasi data dan membangun sistem kontrol kualitas berkelanjutan.'
      },
      {
        id: 'D',
        text: 'Memperbaiki angka yang keliru pada bagian tugas Anda saja tanpa memberi tahu rekan tim yang juga memakai alat sama',
        score: 3,
        reason: 'Bobot 3/5. Bertanggung jawab pada bagian pribadi, namun belum mencegah kesalahan serupa terulang di bagian tim lain.'
      },
      {
        id: 'E',
        text: 'Mengoreksi seluruh data salah pada draf laporan lalu mengingatkan rekan satu tim secara lisan agar lebih teliti memeriksa',
        score: 4,
        reason: 'Bobot 4/5. Sudah memperbaiki data dan mengingatkan tim, namun belum merumuskan standar cek sistematis.'
      }
    ],
    explanation:
      'Prediksi TKP TIK 2027 menguji cara ASN bersikap cerdas terhadap AI! Kuncinya bukan anti-AI (menolak total = poin 2) dan bukan pula pasrah telan mentah-mentah hasil AI (poin 1). ASN berdaya saing tinggi menerapkan prinsip human-in-the-loop: verifikasi & perbaiki angkanya sesuai sumber resmi, plus usulkan checklist validasi supaya seluruh tim punya standar kontrol mutu yang rapi.',
    tip:
      'Prinsip Human-in-the-Loop AI: Jangan anti-AI, jangan telan mentah. Verifikasi ke sumber resmi (BPS), koreksi angka, lalu buat checklist validasi tim.'
  },
  {
    code: 'UC-CPNS-27-03',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TKP · Jejaring Kerja & Integrasi Layanan Digital (Prediksi 2027)',
    regulationRef: 'UU ASN No. 20/2023 & Core Values BerAKHLAK (Prediksi 2027)',
    difficulty: 'HOTS',
    stem: "Tim Anda ditugaskan untuk mengintegrasikan layanan perizinan daring lintas tiga dinas daerah. Namun, salah satu dinas mitra enggan menjadwalkan rapat koordinasi karena merasa sistem lama yang digunakannya sudah berjalan dengan baik. Tindakan yang paling tepat Anda lakukan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Melanjutkan integrasi hanya dengan dua dinas yang bersedia lalu melaporkan dinas ketiga sebagai penghambat proyek ke pimpinan',
        score: 2,
        reason: 'Bobot 2/5. Memicu resistensi antarinstansi dan membuat integrasi layanan bagi masyarakat tetap terputus.'
      },
      {
        id: 'B',
        text: 'Menunggu hingga dinas tersebut siap berkoordinasi sendiri agar hubungan kerja lintas unit tetap terasa nyaman tanpa paksaan',
        score: 1,
        reason: 'Bobot 1/5. Terlalu pasif sehingga target integrasi layanan publik tertunda tanpa kepastian.'
      },
      {
        id: 'C',
        text: 'Menginisiasi dialog teknis santun untuk memahami kendala mereka, memaparkan manfaat integrasi bersama, dan menyusun tahapan migrasi bertahap',
        score: 5,
        reason: 'Bobot 5/5. Membangun kepercayaan lintas sektor, empati pada hambatan teknis mitra, serta menawarkan solusi transisi realistis.'
      },
      {
        id: 'D',
        text: 'Mengirimkan surat teguran resmi dari pimpinan daerah sejak awal agar dinas tersebut wajib hadir di rapat koordinasi',
        score: 3,
        reason: 'Bobot 3/5. Mengandalkan tekanan struktural sebelum mencoba pendekatan dialogis bisa menghasilkan kepatuhan semu.'
      },
      {
        id: 'E',
        text: 'Mengirimkan dokumen panduan integrasi melalui email dan meminta mereka mempelajari manfaatnya sebelum rapat dijadwalkan ulang',
        score: 4,
        reason: 'Bobot 4/5. Langkah komunikatif yang baik, namun dialog dua arah secara langsung jauh lebih efektif meruntuhkan keraguan mitra.'
      }
    ],
    explanation:
      'Di TKP Jejaring Kerja, saat ada mitra yang belum mau bergabung, jangan langsung "adu domba" lewat surat teguran atau ditinggal jalan sendiri! Poin tertingginya selalu lewat pendekatan kolaboratif yang bikin mitra merasa didengar: ajak dialog teknis untuk memetakan kekhawatiran mereka, tunjukkan manfaat barengnya, lalu tawarkan migrasi bertahap yang nggak bikin mereka kewalahan.',
    tip:
      'Jejaring Kerja saat mitra resisten: Ajak dialog teknis dulu + tunjukkan manfaat bersama + tawarkan migrasi bertahap. Hindari langsung surat teguran atau tinggalkan mitra.'
  }
];

/* ============================================================================
   2. UJI COBA TRACK 2: CPNS - PPPK GURU (10 SOAL)
   Komposisi: 4 Soal CAT 2025 · 3 Soal CAT 2026 · 3 Soal Prediksi CAT 2027
   Acuan: KepmenPANRB No. 348/2024 (SJT Pedagogik 1–5, Manajerial, Sosiokultural, Wawancara)
   ============================================================================ */
const PPPK_GURU_TRIAL: Question[] = [
  {
    code: 'UC-GURU-25-01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'SJT Pedagogik · Pembelajaran Berdiferensiasi (FR CAT 2025)',
    regulationRef: 'KepmenPANRB No. 348/2024 · FR SJT Guru 2025',
    difficulty: 'HOTS',
    stem: "Anda adalah seorang guru yang baru selesai melaksanakan asesmen awal di kelas. Hasil asesmen menunjukkan 7 peserta didik masih kesulitan memahami konsep dasar pecahan, 18 peserta didik berada pada tingkat penguasaan sedang, dan 5 peserta didik telah melampaui target materi. Agar seluruh peserta didik dapat berkembang secara optimal dalam satu jam pelajaran, tindakan pembelajaran yang paling tepat Anda lakukan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menyampaikan materi tingkat sedang secara klasikal lalu meminta siswa yang tertinggal menyalin catatan teman sebangkunya',
        score: 1,
        reason: 'Bobot 1/5. Mengabaikan keragaman kesiapan belajar dan tidak memberi bantuan konsep kepada siswa yang kesulitan.'
      },
      {
        id: 'B',
        text: 'Mengulang materi dasar untuk seluruh kelas terlebih dahulu hingga semua siswa tuntas sebelum naik ke materi lanjutan',
        score: 2,
        reason: 'Bobot 2/5. Membantu kelompok dasar, tetapi membuat siswa yang sudah mahir jenuh dan kehilangan tantangan belajar.'
      },
      {
        id: 'C',
        text: 'Merancang aktivitas belajar berjenjang sesuai profil kesiapan, mendampingi intensif kelompok dasar, dan memberi proyek pengayaan kelompok mahir',
        score: 5,
        reason: 'Bobot 5/5. Implementasi autentik pembelajaran berdiferensiasi konten dan proses yang melayani seluruh kebutuhan belajar.'
      },
      {
        id: 'D',
        text: 'Menugaskan siswa yang mahir menjelaskan ulang di depan kelas sementara Anda fokus memeriksa latihan siswa level sedang',
        score: 3,
        reason: 'Bobot 3/5. Melibatkan tutor sebaya, tetapi beban pengajaran konsep dasar bagi siswa kesulitan tetap menjadi tanggung jawab guru.'
      },
      {
        id: 'E',
        text: 'Memberikan latihan soal tambahan di rumah khusus bagi siswa yang belum paham sambil tetap menjalankan jadwal kelas seperti biasa',
        score: 4,
        reason: 'Bobot 4/5. Ada upaya tindak lanjut remedial, namun belum memfasilitasi diferensiasi aktif selama proses pembelajaran di kelas.'
      }
    ],
    explanation:
      'Di SJT PPPK Guru 2025, diferensiasi belajar itu tema wajib! Kunci poin 5-nya simpel: jangan pukul rata satu metode buat semua, tapi juga jangan korbankan satu kelompok demi kelompok lain. Rancang tugas berjenjang sesuai hasil asesmen awal—kelompok dasar dapat pendampingan langsung dari guru, kelompok sedang latihan terbimbing, dan kelompok mahir dapat tantangan pengayaan biar sama-sama tumbuh.',
    tip:
      'Kata kunci Berdiferensiasi: "berjenjang sesuai kesiapan". Dampingi intensif kelompok dasar + latihan terbimbing sedang + proyek pengayaan mahir — jangan pukul rata.'
  },
  {
    code: 'UC-GURU-25-02',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'SJT Pedagogik · Penanganan Kendala TIK di Kelas (FR CAT 2025)',
    regulationRef: 'KepmenPANRB No. 348/2024 · FR SJT Guru 2025',
    difficulty: 'HOTS',
    stem: "Anda telah merancang kuis interaktif berbasis daring sebagai evaluasi pemahaman materi pada pertemuan hari ini. Namun, ketika pembelajaran baru berlangsung lima menit, jaringan internet di sekolah terputus total. Sebagai guru, tindakan yang paling tepat Anda lakukan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menghentikan pembelajaran inti sementara dan meminta siswa membaca buku paket sendiri sampai koneksi internet kembali normal',
        score: 2,
        reason: 'Bobot 2/5. Membuat waktu belajar kurang terarah dan kehilangan momentum keterlibatan aktif siswa.'
      },
      {
        id: 'B',
        text: 'Mengalihkan kuis interaktif ke rencana cadangan luring menggunakan kartu jawaban atau diskusi kelompok terstruktur dengan tujuan belajar tetap sama',
        score: 5,
        reason: 'Bobot 5/5. Menunjukkan kesiapan mitigasi, keluwesan pedagogik, dan tetap menjaga ketercapaian tujuan asesmen formatif.'
      },
      {
        id: 'C',
        text: 'Menunda seluruh sesi evaluasi ke pertemuan pekan depan dan mengisi jam pelajaran dengan mengerjakan ulang tugas pekan lalu',
        score: 1,
        reason: 'Bobot 1/5. Menghambat alur pembelajaran dan tidak memanfaatkan waktu kelas untuk mengukur pemahaman hari ini.'
      },
      {
        id: 'D',
        text: 'Meminta siswa berbagi tethering paket data pribadi masing-masing agar kuis daring yang sudah disiapkan tetap bisa dijalankan',
        score: 3,
        reason: 'Bobot 3/5. Berusaha mempertahankan rencana awal, tetapi membebani kuota pribadi dan berisiko tidak adil bagi siswa tanpa paket data.'
      },
      {
        id: 'E',
        text: 'Membacakan pertanyaan kuis satu per satu secara lisan lalu meminta siswa menuliskan jawabannya cepat di buku catatan masing-masing',
        score: 4,
        reason: 'Bobot 4/5. Solusi darurat yang cepat dan inklusif, meski belum seinteraktif skenario cadangan terstruktur yang memicu diskusi.'
      }
    ],
    explanation:
      'Soal mati lampu atau internet putus saat pakai media TIK ini sering banget keluar di FR SJT Guru! Ingat prinsip utamanya: teknologi itu cuma alat bantu, bukan tujuan utama. Opsi yang nyuruh siswa pakai kuota pribadi itu kurang inklusif (poin 3), apalagi nunda materi (poin 1). Guru profesional selalu siap dengan Plan B luring (misalnya kartu jawaban atau diskusi terstruktur) biar target belajar hari itu tetap jalan seru.',
    tip:
      'Listrik/internet padam = selalu pakai Plan B luring (kartu jawaban/diskusi) dengan tujuan belajar sama. Teknologi cuma alat; coreti opsi "pakai kuota pribadi siswa".'
  },
  {
    code: 'UC-GURU-25-03',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'Teknis Pedagogik · Prinsip Asesmen Formatif vs Sumatif (FR CAT 2025)',
    regulationRef: 'Permendikbudristek No. 21/2022 · FR Pedagogik Guru 2025',
    difficulty: 'HOTS',
    stem: "Pada pertengahan suatu bab pembelajaran, seorang guru memberikan tugas refleksi singkat beserta umpan balik deskriptif kepada peserta didik tanpa memasukkan hasilnya ke dalam nilai rapor akhir. Selanjutnya, guru tersebut menyesuaikan metode mengajar pada pertemuan berikutnya berdasarkan temuan kesulitan peserta didik. Praktik yang dilakukan guru tersebut mencerminkan penerapan ....",
    options: [
      {
        id: 'A',
        text: 'Asesmen sumatif tengah semester yang digunakan untuk menentukan peringkat ketuntasan belajar siswa',
        score: 0,
        reason: 'Asesmen sumatif bertujuan mengevaluasi pencapaian hasil belajar pada akhir lingkup materi untuk pelaporan nilai.'
      },
      {
        id: 'B',
        text: 'Asesmen formatif (assessment for learning) yang berfokus pada umpan balik dan perbaikan proses belajar',
        score: 5,
        reason: 'Tepat! Asesmen formatif dilakukan selama proses pembelajaran untuk memberi umpan balik serta memodifikasi strategi mengajar.'
      },
      {
        id: 'C',
        text: 'Asesmen diagnostik non-kognitif yang semata-mata memetakan kondisi emosi dan latar belakang keluarga siswa',
        score: 0,
        reason: 'Kasus ini memetakan pemahaman materi di tengah pembelajaran untuk perbaikan strategi, bukan semata kondisi sosial-emosional.'
      },
      {
        id: 'D',
        text: 'Asesmen normatif akhir bab yang membandingkan skor individu siswa terhadap rata-rata pencapaian kelas',
        score: 0,
        reason: 'Penilaian tidak menggunakan pemeringkatan antar-siswa maupun nilai rapor akhir bab.'
      },
      {
        id: 'E',
        text: 'Asesmen seleksi penempatan yang bertujuan mengelompokkan siswa ke dalam kelas unggulan dan reguler',
        score: 0,
        reason: 'Tidak ada pemisahan kelas unggulan; asesmen dipakai untuk membenahi proses belajar bersama.'
      }
    ],
    explanation:
      'Biar nggak pernah ketukar antara formatif dan sumatif, pegang satu kata kunci aja: Formatif = untuk MEMPERBAIKI proses belajar saat masih berjalan (jadi umpan baliknya deskriptif dan nggak wajib masuk angka rapor). Sedangkan Sumatif = untuk MENGUKUR hasil akhir setelah materi selesai. Di soal ini gurunya kasih umpan balik di tengah bab buat nyetel ulang metode mengajar—jelas banget itu asesmen formatif (assessment for learning)!',
    tip:
      'Hafal 2 kata: Formatif = PERBAIKI proses saat bab berjalan (tanpa nilai rapor). Sumatif = UKUR hasil akhir bab/semester.'
  },
  {
    code: 'UC-GURU-25-04',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2025',
    topic: 'Sosiokultural · Iklim Sekolah Inklusif & Anti-Perundungan (FR CAT 2025)',
    regulationRef: 'Permendikbudristek No. 46/2023 (PPKSP) · FR PPPK Guru 2025',
    difficulty: 'HOTS',
    stem: "Di kelas yang Anda ampu, Anda mendengar beberapa peserta didik kerap mengejek logat daerah seorang peserta didik pindahan setiap kali ia menjawab pertanyaan. Akibatnya, peserta didik tersebut menjadi enggan berbicara di kelas dan sering meminta izin ke ruang UKS. Tindakan yang paling tepat Anda lakukan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menasihati siswa pindahan secara pribadi agar tidak terlalu sensitif dan segera berlatih menyesuaikan logat bicaranya',
        score: 1,
        reason: 'Bobot 1/5. Cenderung menyalahkan korban (victim blaming) dan membiarkan perilaku perundungan berlanjut.'
      },
      {
        id: 'B',
        text: 'Menegur siswa pengejek di depan kelas secara singkat lalu langsung melanjutkan materi agar jam pelajaran tidak terbuang',
        score: 2,
        reason: 'Bobot 2/5. Menghentikan ejekan sesaat, tetapi belum memulihkan rasa aman korban maupun mengubah kesepakatan kelas.'
      },
      {
        id: 'C',
        text: 'Memulihkan rasa aman korban, melakukan pembinaan empatik kepada pelaku bersama guru BK, dan membangun kesepakatan kelas menghargai keberagaman',
        score: 5,
        reason: 'Bobot 5/5. Menangani korban, pelaku, dan ekosistem kelas secara komprehensif sesuai prinsip pencegahan kekerasan di satuan pendidikan.'
      },
      {
        id: 'D',
        text: 'Memindahkan tempat duduk siswa pindahan ke barisan paling depan dekat meja guru agar tidak lagi diganggu teman-temannya',
        score: 3,
        reason: 'Bobot 3/5. Melindungi secara fisik di kelas, namun belum menyentuh edukasi keberagaman maupun pembinaan perilaku pengejek.'
      },
      {
        id: 'E',
        text: 'Mengajak seluruh kelas berdiskusi tentang indahnya keragaman budaya Indonesia tanpa memanggil pihak yang mengejek secara khusus',
        score: 4,
        reason: 'Bobot 4/5. Membangun kesadaran kolektif yang baik, namun pendampingan khusus bagi korban dan pelaku tetap diperlukan.'
      }
    ],
    explanation:
      'Dalam penanganan perundungan (PPKSP), jangan pernah menyuruh korban "berubah biar nggak diejek"—itu jebakan poin terendah! Pendekatan poin 5 selalu menyentuh tiga sisi sekaligus: lindungi dan pulihkan rasa percaya diri korban, bina pelaku secara empatik bareng guru BK/TPPK, lalu perkuat budaya saling menghargai lewat kesepakatan kelas.',
    tip:
      'Rumus PPKSP 3 sisi: Pulihkan korban + Bina pelaku empatik bareng BK + Buat kesepakatan kelas. Coret opsi "suruh korban jangan sensitif" (victim blaming = poin 1).'
  },
  {
    code: 'UC-GURU-26-01',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    topic: 'Manajerial · Kolaborasi Guru & Orang Tua Siswa (FR CAT 2026)',
    regulationRef: 'KepmenPANRB No. 348/2024 · FR Manajerial Guru 2026',
    difficulty: 'HOTS',
    stem: "Seorang orang tua peserta didik mengirim pesan bernada emosional di grup percakapan wali murid karena menilai skor proyek anaknya terlalu rendah serta menuduh penilaian yang Anda berikan tidak adil. Tindakan yang paling tepat Anda lakukan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Membalas langsung di grup wali murid dengan menampilkan seluruh rincian kesalahan tugas anak tersebut agar semua orang tua melihat faktanya',
        score: 1,
        reason: 'Bobot 1/5. Membuka kekurangan siswa di forum publik melanggar privasi peserta didik dan memperbesar ketegangan.'
      },
      {
        id: 'B',
        text: 'Mengabaikan pesan di grup terlebih dahulu sampai emosi orang tua mereda sendiri agar tidak memicu perdebatan panjang',
        score: 2,
        reason: 'Bobot 2/5. Diam terlalu lama dapat memperburuk kesalahpahaman di mata orang tua murid lainnya.'
      },
      {
        id: 'C',
        text: 'Merespons santun di grup untuk mengajak diskusi pribadi, lalu memaparkan rubrik penilaian objektif beserta langkah perbaikan bersama',
        score: 5,
        reason: 'Bobot 5/5. Menjaga martabat siswa, transparan dengan bukti rubrik, dan membuka ruang kolaborasi perbaikan belajar.'
      },
      {
        id: 'D',
        text: 'Menyerahkan seluruh balasan pesan kepada kepala sekolah agar pihak manajemen yang menjelaskan kebijakan penilaian sekolah',
        score: 3,
        reason: 'Bobot 3/5. Terlalu cepat mengalihkan tanggung jawab komunikasi pedagogik yang sebenarnya bisa dijelaskan langsung oleh guru.'
      },
      {
        id: 'E',
        text: 'Menjelaskan secara singkat di grup bahwa seluruh penilaian sudah sesuai rubrik sekolah tanpa perlu menjadwalkan pertemuan lanjutan',
        score: 4,
        reason: 'Bobot 4/5. Menjawab dengan tenang dan profesional, namun belum memberikan pendampingan konkret atas kekhawatiran orang tua.'
      }
    ],
    explanation:
      'Kalau ketemu orang tua yang komplain di grup WhatsApp, ingat aturan emas komunikasi guru: JANGAN balas debat atau buka aib nilai anak di depan grup (poin 1)! Jawab singkat dan hangat di grup bahwa Anda menghargai masukannya, lalu ajak ngobrol pribadi sambil bawa rubrik penilaian yang transparan plus rencana perbaikan buat anaknya. Adem, profesional, dan menjaga privasi siswa!',
    tip:
      'Ortu komplain emosional di grup = Jawab tenang singkat di grup → Pindahkan ke chat/pertemuan pribadi → Tunjukkan rubrik objektif + rencana perbaikan anak.'
  },
  {
    code: 'UC-GURU-26-02',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    topic: 'SJT Pedagogik · Umpan Balik Konstruktif & Growth Mindset (FR CAT 2026)',
    regulationRef: 'KepmenPANRB No. 348/2024 · FR SJT Guru 2026',
    difficulty: 'HOTS',
    stem: "Seorang peserta didik yang selama ini cenderung pasif akhirnya berani maju ke depan kelas untuk mempresentasikan hasil percobaan sains. Akan tetapi, kesimpulan akhir yang disampaikannya masih keliru karena kesalahan membaca satuan ukur. Sebagai guru, tanggapan yang paling tepat Anda berikan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Memuji keberaniannya terlebih dahulu tanpa mengoreksi kesalahan satuan ukur agar mentalnya tidak turun di depan teman-temannya',
        score: 2,
        reason: 'Bobot 2/5. Menjaga motivasi sesaat, tetapi membiarkan miskonsepsi ilmiah tertanam pada siswa maupun seluruh kelas.'
      },
      {
        id: 'B',
        text: 'Langsung memotong presentasi saat kesalahan muncul dan meminta siswa lain maju membenarkan agar waktu kelas lebih efisien',
        score: 1,
        reason: 'Bobot 1/5. Memutus kepercayaan diri siswa yang baru mulai berani tampil di depan kelas.'
      },
      {
        id: 'C',
        text: 'Mengapresiasi keberanian dan proses kerjanya, lalu memandu dengan pertanyaan pemantik agar ia menemukan serta memperbaiki kesalahan satuannya sendiri',
        score: 5,
        reason: 'Bobot 5/5. Menggabungkan penguatan positif, scaffolding reflektif, dan ketepatan konsep secara bermartabat.'
      },
      {
        id: 'D',
        text: 'Memberi catatan merah pada lembar kerjanya setelah pelajaran usai tanpa membahas kekeliruan satuan tersebut bersama kelas',
        score: 3,
        reason: 'Bobot 3/5. Menjaga perasaan siswa di depan umum, tetapi kehilangan peluang klarifikasi konsep bagi teman sekelas.'
      },
      {
        id: 'E',
        text: 'Memuji usahanya lalu langsung menjelaskan jawaban yang benar di papan tulis agar seluruh siswa mencatat kesimpulan tepat',
        score: 4,
        reason: 'Bobot 4/5. Ramah dan meluruskan konsep, namun belum memberi kesempatan siswa mengalami proses penemuan koreksi mandiri.'
      }
    ],
    explanation:
      'Keren banget nih soalnya! Ada dua jebakan yang sering bikin bingung: cuma memuji tanpa meluruskan konsep (bahaya miskonsepsi!), atau memuji lalu guru langsung kasih jawaban jadinya (poin 4, sudah oke tapi kurang melatih nalar). Poin 5 pakai teknik scaffolding: apresiasi keberanian dan prosesnya dulu, lalu pancing pakai pertanyaan pemantik supaya si siswa sendiri yang sadar "Oh iya, satuannya harusnya mililiter!"—rasa percaya diri naik, konsepnya nempel kuat.',
    tip:
      'Trik Scaffolding: Puji keberanian/prosesnya → Pancing dengan pertanyaan pemantik biar siswa menemukan sendiri kesalahannya (lebih unggul dari guru langsung menyuapi jawaban).'
  },
  {
    code: 'UC-GURU-26-03',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    topic: 'Wawancara · Integritas Penilaian & Tekanan Eksternal (FR CAT 2026)',
    regulationRef: 'KepmenPANRB No. 348/2024 · FR Wawancara Guru 2026',
    difficulty: 'HOTS',
    stem: "Menjelang batas waktu pengisian nilai rapor akhir tahun, seorang kerabat pengurus komite sekolah mendatangi Anda dan meminta agar nilai mata pelajaran anaknya dinaikkan supaya memenuhi syarat masuk jalur prestasi sekolah lanjutan, padahal capaian belajarnya masih jauh di bawah kriteria ketuntasan. Sikap Anda adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menyetujui permintaan tersebut satu kali saja demi menjaga hubungan harmonis antara sekolah dan pengurus komite',
        score: 1,
        reason: 'Bobot 1/5. Manipulasi nilai melanggar kode etik profesi guru dan merugikan keadilan seluruh peserta didik lain.'
      },
      {
        id: 'B',
        text: 'Menolak permintaan tersebut secara keras dan menyampaikan bahwa komite sekolah tidak berhak mencampuri urusan guru',
        score: 2,
        reason: 'Bobot 2/5. Prinsip penolakannya benar, tetapi cara penyampaian yang kaku berpotensi merusak komunikasi kemitraan sekolah.'
      },
      {
        id: 'C',
        text: 'Menolak pengubahan nilai secara santun berdasarkan bukti asesmen, lalu menawarkan jadwal remedial resmi sesuai aturan sekolah bagi semua siswa',
        score: 5,
        reason: 'Bobot 5/5. Menjaga integritas objektivitas penilaian secara tegas namun tetap santun dan memberikan solusi belajar yang adil.'
      },
      {
        id: 'D',
        text: 'Meminta orang tua tersebut menemui kepala sekolah langsung agar keputusan akhir tidak menjadi beban pribadi Anda',
        score: 3,
        reason: 'Bobot 3/5. Menghindari konflik langsung, tetapi guru seharusnya berani berdiri tegas atas integritas penilaiannya sendiri.'
      },
      {
        id: 'E',
        text: 'Memberikan tugas tambahan khusus hanya bagi anak tersebut agar nilainya dapat dinaikkan secara cepat sebelum rapor dicetak',
        score: 4,
        reason: 'Bobot 4/5. Berusaha mengaitkan nilai dengan usaha siswa, namun perlakuan istimewa yang tidak setara bagi siswa lain tetap kurang adil.'
      }
    ],
    explanation:
      'Di Wawancara PPPK, integritas itu harga mati! Jangan pernah "kasih dispensasi sekali aja" (poin 1) atau kasih tugas spesial cuma buat anak komite (poin 4, kurang adil). Jawaban poin 5 selalu tegas di prinsip tapi hangat di cara bicara: tolak manipulasi nilai dengan bukti asesmen, lalu tawarkan jalur remedial resmi yang terbuka adil bagi semua siswa sesuai aturan sekolah.',
    tip:
      'Integritas Nilai Rapor: Tolak ubah nilai secara santun pakai bukti asesmen → Beri jalur remedial resmi yang ADIL untuk semua siswa, bukan cuma anak pengurus komite.'
  },
  {
    code: 'UC-GURU-27-01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    topic: 'Teknis Pedagogik · Pembelajaran Mendalam / Deep Learning (Prediksi 2027)',
    regulationRef: 'Kerangka Pembelajaran Mendalam Kemendikdasmen 2025–2027',
    difficulty: 'HOTS',
    stem: "Dalam pendekatan pembelajaran mendalam yang menekankan prinsip berkesadaran, bermakna, dan menggembirakan, rancangan aktivitas pembelajaran di kelas yang paling tepat mencerminkan ketiga prinsip tersebut secara utuh adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menugaskan siswa menghafal definisi seluruh istilah bab lalu mengadakan lomba cerdas cermat cepat berhadiah stiker',
        score: 0,
        reason: 'Permainan cepat bisa terasa seru, tetapi fokus hafalan dangkal belum membangun pemahaman bermakna maupun refleksi berkesadaran.'
      },
      {
        id: 'B',
        text: 'Memfasilitasi proyek pemecahan masalah nyata lingkungan sekolah melalui kolaborasi eksploratif, refleksi tujuan belajar, dan umpan balik positif',
        score: 5,
        reason: 'Tepat! Mengaitkan konsep dengan konteks nyata (meaningful), melibatkan refleksi sadar (mindful), dan suasana kolaboratif menyenangkan (joyful).'
      },
      {
        id: 'C',
        text: 'Memberikan lembar kerja berisi lima puluh soal latihan rutin agar siswa terbiasa menghadapi ujian tulis tanpa banyak diskusi',
        score: 0,
        reason: 'Latihan mekanis semata hanya melatih prosedural dangkal dan kurang menumbuhkan makna maupun kegembiraan belajar.'
      },
      {
        id: 'D',
        text: 'Memutar video animasi hiburan sepanjang jam pelajaran agar suasana kelas selalu ceria tanpa perlu aktivitas refleksi konsep',
        score: 0,
        reason: 'Hanya mengejar unsur menyenangkan tanpa kedalaman konsep (meaningful) dan kesadaran metakognitif (mindful).'
      },
      {
        id: 'E',
        text: 'Menyampaikan ceramah materi tingkat tinggi secara penuh dari awal hingga akhir agar target kurikulum tuntas lebih cepat',
        score: 0,
        reason: 'Pembelajaran satu arah membatasi keterlibatan aktif, kesadaran belajar mandiri, serta pemaknaan kontekstual siswa.'
      }
    ],
    explanation:
      'Topik Pembelajaran Mendalam (Deep Learning) dengan 3 pilar Mindful–Meaningful–Joyful lagi naik daun banget di kisi-kisi guru 2026–2027! Jangan terkecoh sama opsi yang cuma "seru-seruan" (lomba hafalan atau nonton animasi) karena Deep Learning bukan sekadar bikin kelas ramai. Ketiga pilarnya ketemu pas siswa diajak memecahkan masalah nyata di sekitar mereka (bermakna), sadar tujuan dan merefleksikan prosesnya (berkesadaran), dalam suasana kolaborasi yang positif (menggembirakan).',
    tip:
      'Deep Learning = 3 kata: Berkesadaran (refleksi) + Bermakna (masalah nyata) + Menggembirakan (kolaborasi & umpan balik positif).'
  },
  {
    code: 'UC-GURU-27-02',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    topic: 'SJT Pedagogik · Etika Pemanfaatan AI oleh Siswa (Prediksi 2027)',
    regulationRef: 'Literasi Digital & Etika AI Pendidikan (Prediksi CAT 2027)',
    difficulty: 'HOTS',
    stem: "Anda mendapati tiga orang peserta didik mengumpulkan esai analisis sejarah dengan gaya bahasa dan susunan kalimat yang identik seperti hasil salin-tempel perangkat kecerdasan buatan (AI). Ketika ditanya secara lisan, ketiganya tidak memahami isi tulisan yang dikumpulkan. Sebagai guru, tindakan yang paling tepat Anda lakukan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Langsung memberi nilai nol permanen dan mengumumkan nama ketiga siswa tersebut di kelas sebagai efek jera plagiarisme',
        score: 1,
        reason: 'Bobot 1/5. Mempermalukan siswa di depan kelas merusak psikologis belajar dan belum mengajarkan literasi etika digital.'
      },
      {
        id: 'B',
        text: 'Tetap menerima esai tersebut apa adanya karena kemampuan memanfaatkan teknologi AI dianggap bagian dari keterampilan abad ke-21',
        score: 2,
        reason: 'Bobot 2/5. Membiarkan salin-tempel tanpa pemahaman menghilangkan integritas akademik dan proses berpikir kritis siswa.'
      },
      {
        id: 'C',
        text: 'Berdialog reflektif secara personal tentang kejujuran akademik, melatih penggunaan AI sebagai teman diskusi, dan meminta revisi berbasis argumen sendiri',
        score: 5,
        reason: 'Bobot 5/5. Mendidik etika digital, menjaga martabat siswa, serta memastikan penguasaan kompetensi berpikir kritis yang autentik.'
      },
      {
        id: 'D',
        text: 'Melarang seluruh siswa menggunakan komputer maupun internet untuk semua tugas rumah sepanjang sisa semester ini',
        score: 3,
        reason: 'Bobot 3/5. Membatasi akses belajar digital seluruh kelas akibat kesalahan sebagian kecil siswa kurang proporsional.'
      },
      {
        id: 'E',
        text: 'Meminta ketiga siswa menulis ulang esai dengan tulisan tangan di rumah tanpa perlu menjelaskan batas etis pemanfaatan AI',
        score: 4,
        reason: 'Bobot 4/5. Mendorong pengerjaan ulang mandiri, namun siswa tetap bisa menyalin hasil AI dengan tulisan tangan tanpa paham etika.'
      }
    ],
    explanation:
      'Prediksi SJT Guru 2027 pasti menyinggung AI di tugas sekolah! Perhatikan jebakannya: menyuruh "tulis ulang pakai tulisan tangan" (poin 4) belum tentu bikin siswa paham—mereka bisa aja nyalin teks AI ke kertas. Yang paling mantap (poin 5): ajak dialog personal soal kejujuran akademik, ajari batas etis pakai AI (buat brainstorming, bukan copy-paste), lalu minta revisi yang bisa mereka pertanggungjawabkan argumennya.',
    tip:
      'Siswa copy-paste AI: Jangan langsung nilai nol/permalukan. Ajak dialog reflektif kejujuran akademik → Latih AI sebagai teman diskusi → Minta revisi argumen sendiri.'
  },
  {
    code: 'UC-GURU-27-03',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    topic: 'Manajerial · Komunitas Belajar & Peningkatan Mutu Sekolah (Prediksi 2027)',
    regulationRef: 'KepmenPANRB No. 348/2024 · Pengembangan Diri & Komunitas Belajar 2027',
    difficulty: 'HOTS',
    stem: "Hasil evaluasi rapor pendidikan sekolah menunjukkan capaian literasi dan numerasi peserta didik pada kelas menengah masih rendah. Di sisi lain, forum komunitas belajar guru di sekolah jarang berjalan karena masing-masing guru sibuk menyelesaikan tugas administrasi. Tindakan yang paling tepat Anda lakukan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Fokus memperbaiki nilai kelas yang Anda ampu sendiri saja agar target kinerja individu pada penilaian akhir tetap aman',
        score: 2,
        reason: 'Bobot 2/5. Menjaga kinerja pribadi, namun belum berkontribusi pada perbaikan mutu satuan pendidikan secara kolektif.'
      },
      {
        id: 'B',
        text: 'Menunggu instruksi resmi dari kepala sekolah atau pengawas sebelum mengajak rekan guru menghidupkan kembali diskusi rutin',
        score: 1,
        reason: 'Bobot 1/5. Sikap pasif memperlambat respon terhadap masalah rendahnya capaian belajar siswa.'
      },
      {
        id: 'C',
        text: 'Mengusulkan sesi berbagi praktik baik singkat dan terfokus pada strategi numerasi dengan jadwal fleksibel bersama rekan sejawat serta kepala sekolah',
        score: 5,
        reason: 'Bobot 5/5. Proaktif, peka terhadap beban kerja rekan guru, berbasis data rapor pendidikan, dan berdampak langsung ke kelas.'
      },
      {
        id: 'D',
        text: 'Membagikan tautan modul numerasi panjang ke grup WhatsApp guru lalu meminta semua guru membacanya di akhir pekan',
        score: 3,
        reason: 'Bobot 3/5. Berbagi sumber belajar itu baik, tetapi tanpa forum diskusi praktis biasanya kurang diikuti di tengah kesibukan.'
      },
      {
        id: 'E',
        text: 'Mengajak dua guru satu rumpun mata pelajaran berdiskusi santai saat jam istirahat mengenai contoh soal numerasi terbaru',
        score: 4,
        reason: 'Bobot 4/5. Langkah kolaborasi mikro yang positif, meski dampaknya akan jauh lebih luas bila dirancang terstruktur bersama sekolah.'
      }
    ],
    explanation:
      'Di kompetensi Manajerial Guru, ciri jawaban poin 5 itu proaktif, kolaboratif, dan realistis! Karena rekan guru sedang padat administrasi, mengusulkan sesi berbagi praktik baik yang singkat, fokus ke masalah numerasi dari rapor pendidikan, dan waktunya fleksibel jauh lebih berdampak dibanding sekadar melempar PDF panjang ke grup atau jalan sendiri-sendiri.',
    tip:
      'Kombel Guru efektif: Usulkan sesi singkat, fokus 1 topik (numerasi), jadwal fleksibel, kolaboratif bareng rekan & kepsek — hindari forum wajib panjang yang membebani.'
  }
];

/* ============================================================================
   3. UJI COBA TRACK 3: CPNS - PPPK NAKES (10 SOAL)
   Komposisi: 4 Soal CAT 2025 · 3 Soal CAT 2026 · 3 Soal Prediksi CAT 2027
   Acuan: KepmenPANRB No. 349/2024, UU Kesehatan No. 17/2023, 6 SKP & ILP
   ============================================================================ */
const PPPK_NAKES_TRIAL: Question[] = [
  {
    code: 'UC-NAKES-25-01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'Teknis Klinis · Sasaran Keselamatan Pasien & Identifikasi (FR CAT 2025)',
    regulationRef: 'Permenkes No. 11/2017 (6 SKP) · FR PPPK Nakes 2025',
    difficulty: 'HOTS',
    stem: "Seorang perawat bertugas di ruang rawat inap yang sedang merawat dua pasien dengan nama depan serupa di kamar berbeda. Sebelum memberikan obat injeksi intravena sesuai instruksi medis, langkah identifikasi pasien yang paling tepat dilakukan perawat sesuai Sasaran Keselamatan Pasien (SKP 1) adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menyebutkan nomor kamar dan nama belakang pasien lalu menanyakan langsung apakah benar itu nama dirinya',
        score: 0,
        reason: 'Nomor kamar dilarang dijadikan identitas pasien, dan pertanyaan tertutup ("apakah benar...") rawan dijawab "ya" oleh pasien yang lemah.'
      },
      {
        id: 'B',
        text: 'Meminta pasien menyebutkan nama lengkap dan tanggal lahir secara aktif sambil mencocokkannya dengan gelang identitas dan rekam medis',
        score: 5,
        reason: 'Tepat! Menggunakan minimal dua identitas aktif (nama lengkap dan tanggal lahir/RM) dengan pertanyaan terbuka serta verifikasi silang gelang.'
      },
      {
        id: 'C',
        text: 'Mencocokkan nomor tempat tidur pasien dengan daftar pemberian obat di troli karena posisi pasien belum dipindahkan',
        score: 0,
        reason: 'Nomor tempat tidur maupun kamar bukan pengenal valid karena lokasi pasien dapat berpindah sewaktu-waktu.'
      },
      {
        id: 'D',
        text: 'Menanyakan nama lengkap kepada keluarga penunggu di ruang tunggu tanpa perlu memeriksa gelang identitas di pergelangan pasien',
        score: 0,
        reason: 'Verifikasi wajib dilakukan langsung pada pasien (atau gelang identitasnya) menggunakan minimal dua pengenal sah.'
      },
      {
        id: 'E',
        text: 'Melihat papan nama di atas kepala tempat tidur lalu mencocokkan nama depan pasien dengan label kemasan obat injeksi',
        score: 0,
        reason: 'Papan nama tempat tidur tidak menggantikan pemeriksaan gelang identitas dan tidak memenuhi dua identitas unik.'
      }
    ],
    explanation:
      'SKP 1 (Ketepatan Identifikasi Pasien) itu soal wajib di hampir semua sesi FR PPPK Nakes! Dua hal yang HARAM dipakai jadi identitas: nomor kamar dan nomor tempat tidur. Cara yang benar selalu pakai minimal 2 identitas sah (misalnya nama lengkap + tanggal lahir atau nomor RM) dengan pertanyaan terbuka ("Boleh sebutkan nama lengkap dan tanggal lahir Bapak/Ibu?") lalu cocokkan langsung ke gelang identitas dan daftar obat.',
    tip:
      'SKP 1 Identifikasi Pasien = minimal 2 identitas AKTIF (minta pasien sebut Nama Lengkap + Tanggal Lahir) + cocokkan gelang & RM. Jangan pernah pakai nomor kamar!'
  },
  {
    code: 'UC-NAKES-25-02',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'Teknis Klinis · Komunikasi Efektif SBAR & TBaK (FR CAT 2025)',
    regulationRef: 'Permenkes No. 11/2017 (SKP 2) · FR PPPK Nakes 2025',
    difficulty: 'HOTS',
    stem: "Pada dinas malam, seorang pasien mengalami penurunan tekanan darah secara mendadak. Perawat segera melaporkan kondisi pasien melalui telepon kepada dokter jaga menggunakan metode SBAR dan menerima instruksi pemberian obat secara lisan. Urutan prosedur komunikasi efektif (TBaK) yang wajib dijalankan perawat adalah ....",
    options: [
      {
        id: 'A',
        text: 'Langsung menyiapkan dan menyuntikkan obat secepatnya lalu menuliskan instruksi dokter pada rekam medis keesokan paginya',
        score: 0,
        reason: 'Tanpa mencatat dan membaca ulang instruksi terlebih dahulu, risiko salah dosis atau salah nama obat (LASA) sangat tinggi.'
      },
      {
        id: 'B',
        text: 'Menuliskan instruksi lengkap, membacakannya ulang kepada dokter untuk verifikasi (read-back), lalu meminta tanda tangan konfirmasi dalam 1×24 jam',
        score: 5,
        reason: 'Tepat! Prosedur TBaK (Tulis, Baca ulang, Konfirmasi) menjamin akurasi instruksi lisan/telepon sebelum obat diberikan.'
      },
      {
        id: 'C',
        text: 'Meminta rekan perawat lain ikut mendengarkan lewat pengeras suara tanpa perlu membacakan ulang dosis ke dokter pemberi instruksi',
        score: 0,
        reason: 'Saksi sesama perawat tidak menggantikan langkah wajib read-back (baca ulang) langsung kepada dokter pemberi instruksi.'
      },
      {
        id: 'D',
        text: 'Mengirimkan pesan singkat berisikan nama obat saja setelah obat selesai diberikan agar tidak memperlambat penanganan darurat',
        score: 0,
        reason: 'Verifikasi harus dilakukan sebelum pemberian obat, lengkap dengan nama obat, dosis, rute, dan waktu pemberian.'
      },
      {
        id: 'E',
        text: 'Menunda pemberian obat sepenuhnya sampai dokter jaga datang langsung ke ruangan untuk menulis resep basah di berkas pasien',
        score: 0,
        reason: 'Pada kondisi darurat medis, instruksi telepon diperbolehkan selama mengikuti prosedur TBaK secara ketat agar pasien tidak terlambat ditolong.'
      }
    ],
    explanation:
      'Ingat singkatan sakti SKP 2: TBaK = Tulis, Baca ulang (read-back), Konfirmasi! Waktu terima instruksi obat lewat telepon, jangan buru-buru langsung suntik tanpa dibaca ulang, dan jangan juga nunggu dokter datang besok kalau pasien lagi gawat. Tulis dulu lengkap (obat, dosis, rute), bacakan ulang ke dokter (eja huruf kalau obatnya LASA/mirip bunyi), lalu pastikan dokter tanda tangan konfirmasi maksimal 1×24 jam.',
    tip:
      'Instruksi telepon dokter (verbal order) wajib TBaK: Tulis lengkap → Baca ulang (Read-back) → Konfirmasi tanda tangan dokter maksimal 1×24 jam.'
  },
  {
    code: 'UC-NAKES-25-03',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'Teknis Klinis · Triase IGD Prioritas ABCDE (FR CAT 2025)',
    regulationRef: 'Standar Pelayanan Kegawatdaruratan IGD · FR PPPK Nakes 2025',
    difficulty: 'HOTS',
    stem: "Lima orang korban kecelakaan lalu lintas tiba secara bersamaan di Instalasi Gawat Darurat (IGD) dengan kondisi sebagai berikut: (1) luka lecet pada lengan dengan kesadaran penuh; (2) fraktur tertutup tungkai bawah dengan denyut nadi stabil; (3) sesak napas berat disertai suara napas stridor dan sianosis pada bibir; (4) luka robek pada dahi dengan perdarahan terkontrol; serta (5) tidak bernapas dan tidak teraba nadi meskipun jalan napas telah dibuka. Berdasarkan sistem triase kegawatdaruratan, pasien yang wajib ditangani pertama kali pada kategori merah (prioritas 1) adalah ....",
    options: [
      {
        id: 'A',
        text: 'Pasien fraktur tertutup tungkai bawah karena nyeri hebat berisiko memicu syok apabila dibiarkan menunggu lama',
        score: 0,
        reason: 'Fraktur tertutup dengan tanda vital stabil masuk kategori kuning (prioritas tunda/urgent), bukan prioritas pertama.'
      },
      {
        id: 'B',
        text: 'Pasien sesak napas berat disertai stridor dan sianosis karena mengalami ancaman sumbatan jalan napas dan hipoksia akut',
        score: 5,
        reason: 'Tepat! Gangguan Airway dan Breathing mengancam nyawa dalam hitungan menit sehingga menjadi prioritas merah (resusitasi segera).'
      },
      {
        id: 'C',
        text: 'Pasien luka robek dahi karena perdarahan pada area kepala tampak paling banyak sehingga perlu penjahitan cepat',
        score: 0,
        reason: 'Perdarahan sudah terkontrol dan tidak ada gangguan jalan napas atau sirkulasi akut, sehingga bukan prioritas merah.'
      },
      {
        id: 'D',
        text: 'Pasien tanpa napas dan tanpa nadi setelah pembukaan jalan napas pada situasi korban massal dengan sumber daya terbatas',
        score: 0,
        reason: 'Dalam triase bencana/korban massal (START), pasien tanpa napas setelah pembukaan jalan napas masuk kategori hitam (expectant).'
      },
      {
        id: 'E',
        text: 'Pasien luka lecet lengan yang datang pertama kali di pintu masuk IGD agar antrean administrasi berjalan urut',
        score: 0,
        reason: 'Prinsip IGD menggunakan skala kegawatan klinis (triase), bukan urutan waktu kedatangan; luka lecet masuk kategori hijau.'
      }
    ],
    explanation:
      'Di soal triase IGD, prinsip utamanya selalu ABCDE: Airway (jalan napas) dan Breathing (pernapasan) yang terancam nyawa adalah nomor satu! Pasien dengan suara napas stridor + bibir membiru (sianosis) menandakan sumbatan jalan napas akut yang butuh tindakan detik itu juga (kategori Merah). Hati-hati jebakan pasien korban massal yang sudah tidak bernapas dan tanpa nadi meski jalan napas dibuka—pada sistem triase START saat korban banyak sekaligus, kategori itu masuk Hitam agar sumber daya menyelamatkan yang paling tinggi peluang hidupnya.',
    tip:
      'Prioritas IGD = ABC (Airway → Breathing → Circulation). Stridor + sianosis = ancaman sumbatan jalan napas (Merah/Gawat Darurat tertinggi) → tangani nomor 1!'
  },
  {
    code: 'UC-NAKES-25-04',
    category: 'TKP',
    subTrack: 'SOSIOKULTURAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2025',
    topic: 'Sosiokultural · Edukasi Kesehatan Peka Budaya (FR CAT 2025)',
    regulationRef: 'KepmenPANRB No. 349/2024 · FR Sosiokultural Nakes 2025',
    difficulty: 'HOTS',
    stem: "Anda bertugas sebagai tenaga kesehatan di puskesmas wilayah adat. Di lapangan, Anda mendapati sejumlah ibu balita enggan mengikuti jadwal imunisasi dasar lengkap karena meyakini mitos bahwa demam setelah imunisasi membawa pertanda buruk. Tindakan yang paling tepat Anda lakukan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menegaskan secara langsung bahwa kepercayaan tersebut keliru dan mengancam menghentikan layanan kesehatan lain bila mereka menolak imunisasi',
        score: 1,
        reason: 'Bobot 1/5. Pendekatan memaksa dan merendahkan budaya lokal justru menimbulkan penolakan keras dari masyarakat.'
      },
      {
        id: 'B',
        text: 'Membiarkan keluarga yang menolak imunisasi karena keputusan medis sepenuhnya merupakan pilihan pribadi tanpa perlu tindak lanjut',
        score: 2,
        reason: 'Bobot 2/5. Bersikap pasif menurunkan cakupan kekebalan kelompok (herd immunity) dan membahayakan kesehatan balita.'
      },
      {
        id: 'C',
        text: 'Menggandeng tokoh adat dan kader setempat, mendengarkan kekhawatiran warga dengan empati, lalu menjelaskan manfaat serta penanganan demam ringan secara sederhana',
        score: 5,
        reason: 'Bobot 5/5. Peka budaya, membangun kepercayaan lewat tokoh lokal, dan memberikan informasi medis yang mudah dipahami.'
      },
      {
        id: 'D',
        text: 'Membagikan brosur berisi jurnal medis tentang efektivitas vaksin kepada setiap ibu balita yang berkunjung ke posyandu',
        score: 3,
        reason: 'Bobot 3/5. Berniat memberi bukti ilmiah, tetapi bahasa jurnal kurang membumi dan tidak menjawab kecemasan kultural warga.'
      },
      {
        id: 'E',
        text: 'Menjelaskan manfaat imunisasi dengan bahasa sopan saat penyuluhan rutin posyandu tanpa melibatkan tokoh masyarakat setempat',
        score: 4,
        reason: 'Bobot 4/5. Edukasi santun sudah bagus, namun pelibatan tokoh adat/kader sangat mempercepat penerimaan warga.'
      }
    ],
    explanation:
      'Di Sosiokultural Nakes, kalau berhadapan dengan mitos atau tradisi warga, kunci poin 5 adalah empati + kolaborasi tokoh lokal! Jangan pernah mematahkan kepercayaan warga dengan nada menyalahkan atau mengancam (poin 1), dan jangan pula kasih brosur penuh istilah medis yang bikin warga tambah bingung. Ajak tokoh adat dan kader posyandu sebagai jembatan, dengarkan ketakutan mereka soal demam, lalu jelaskan cara mengatasinya dengan bahasa sehari-hari.',
    tip:
      'Mitos kesehatan adat = Gandeng tokoh adat/kader → Dengarkan empati → Edukasi sederhana manfaat & penanganan demam ringan. Jangan memaksa atau meremehkan budaya.'
  },
  {
    code: 'UC-NAKES-26-01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    topic: 'Teknis Klinis · Five Moments Kebersihan Tangan / PPI (FR CAT 2026)',
    regulationRef: 'Permenkes No. 27/2017 (PPI) & WHO Five Moments · FR Nakes 2026',
    difficulty: 'HOTS',
    stem: "Seorang tenaga kesehatan baru saja selesai merapikan selimut dan menyentuh tiang infus di sekitar tempat tidur pasien tanpa menyentuh tubuh maupun cairan tubuh pasien, kemudian hendak kembali ke meja perawat. Berdasarkan standar lima momen kebersihan tangan WHO, tindakan yang wajib dilakukan petugas kesehatan tersebut adalah ....",
    options: [
      {
        id: 'A',
        text: 'Tidak perlu melakukan kebersihan tangan karena tidak terjadi kontak langsung dengan kulit maupun cairan tubuh pasien',
        score: 0,
        reason: 'Lingkungan sekitar pasien (tiang infus, pagar tempat tidur, selimut) tetap berpotensi terkontaminasi kuman nosokomial.'
      },
      {
        id: 'B',
        text: 'Wajib melakukan kebersihan tangan karena termasuk momen kelima, yaitu setelah menyentuh lingkungan sekitar pasien',
        score: 5,
        reason: 'Tepat! Momen ke-5 WHO mewajibkan hand hygiene setiap kali selesai menyentuh benda di zona lingkungan pasien.'
      },
      {
        id: 'C',
        text: 'Cukup mengelap tangan menggunakan tisu kering bersih lalu baru mencuci tangan ketika hendak memeriksa pasien berikutnya',
        score: 0,
        reason: 'Tisu kering tidak menghilangkan mikroorganisme patogen dan berisiko memindahkan kuman ke meja perawat.'
      },
      {
        id: 'D',
        text: 'Hanya wajib melakukan kebersihan tangan apabila pasien tersebut dirawat di ruang isolasi penyakit menular khusus',
        score: 0,
        reason: 'Kewaspadaan standar Five Moments berlaku universal bagi seluruh pasien, bukan hanya pasien ruang isolasi.'
      },
      {
        id: 'E',
        text: 'Cukup mengenakan sarung tangan bersih baru saat kembali ke meja perawat tanpa perlu menggunakan handrub berbasis alkohol',
        score: 0,
        reason: 'Penggunaan sarung tangan tidak pernah menggantikan kewajiban kebersihan tangan sebelum dan sesudah kontak lingkungan pasien.'
      }
    ],
    explanation:
      'Ini jebakan klasik PPI di FR PPPK Nakes! Banyak peserta mengira kalau cuma pegang tiang infus atau benerin selimut tanpa menyentuh kulit pasien, nggak perlu cuci tangan. Padahal itu persis Momen ke-5 WHO: "Setelah menyentuh lingkungan sekitar pasien"! Kuman di permukaan tiang infus atau rel tempat tidur bisa ikut pindah ke meja perawat dan memicu infeksi layanan kesehatan (HAIs). Jadi tetap wajib hand hygiene ya!',
    tip:
      'Five Moments cuci tangan: #1 Sebelum pasien, #2 Sebelum aseptik, #3 Sesudah cairan tubuh, #4 Sesudah pasien, #5 Sesudah menyentuh LINGKUNGAN pasien (tiang infus/selimut)!'
  },
  {
    code: 'UC-NAKES-26-02',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    topic: 'Teknis Klinis · Keamanan Obat High-Alert / LASA (FR CAT 2026)',
    regulationRef: 'Permenkes No. 11/2017 (SKP 3) · FR PPPK Nakes 2026',
    difficulty: 'HOTS',
    stem: "Untuk mencegah kesalahan fatal dalam penyimpanan dan pemberian obat kewaspadaan tinggi berupa elektrolit konsentrat seperti Kalium Klorida (KCl 7,46%) di rumah sakit sesuai Sasaran Keselamatan Pasien (SKP 3), ketentuan pengelolaan yang paling tepat adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menyimpan KCl konsentrat bebas di setiap troli obat ruang rawat umum agar cepat diambil saat dibutuhkan mendadak',
        score: 0,
        reason: 'Elektrolit konsentrat tidak boleh disimpan bebas di ruang perawatan umum karena berisiko tinggi tertukar dan menyebabkan henti jantung.'
      },
      {
        id: 'B',
        text: 'Menyimpannya di area terbatas berlabel High-Alert jelas, diencerkan sesuai protokol, dan menerapkan pengecekan ganda independen sebelum pemberian',
        score: 5,
        reason: 'Tepat! Pembatasan akses, pelabelan High-Alert, pengenceran wajib, dan independent double-check mencegah kesalahan pemberian fatal.'
      },
      {
        id: 'C',
        text: 'Menyimpan KCl berdampingan dengan cairan NaCl 0,9% sesuai urutan abjad lemari obat agar mudah dicari oleh semua staf',
        score: 0,
        reason: 'Menjajarkan obat High-Alert dengan cairan rutin secara alfabetis justru meningkatkan risiko salah ambil (LASA).'
      },
      {
        id: 'D',
        text: 'Memberikan KCl konsentrat langsung melalui injeksi bolus cepat intravena pada pasien hipokalemia berat agar kadar segera pulih',
        score: 0,
        reason: 'KCl konsentrat tidak boleh diberikan bolus IV langsung tanpa pengenceran karena sangat mematikan (henti jantung mendadak).'
      },
      {
        id: 'E',
        text: 'Menghapus label warna merah pada botol obat agar pasien dan keluarga tidak merasa cemas saat melihat kemasan di ruang perawatan',
        score: 0,
        reason: 'Label peringatan High-Alert wajib terlihat jelas untuk meningkatkan kewaspadaan tenaga kesehatan.'
      }
    ],
    explanation:
      'Di SKP 3 (Keamanan Obat yang Perlu Diwaspadai / High-Alert), KCl konsentrat itu contoh paling legendaris! Ingat tiga kunci amannya: simpan di tempat terkunci/terbatas dengan stiker High-Alert mencolok (jangan disejajarkan dengan NaCl biasa), wajib diencerkan (dilarang keras bolus IV langsung!), dan lakukan independent double-check oleh dua petugas sebelum diberikan ke pasien.',
    tip:
      'SKP 3 High-Alert (KCl pekat): Simpan terbatas + Stiker High-Alert + Encerkan sesuai protokol + Pengecekan ganda independen (double-check 2 petugas).'
  },
  {
    code: 'UC-NAKES-26-03',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    topic: 'Wawancara · Kerahasiaan Rekam Medis & Etika Profesi (FR CAT 2026)',
    regulationRef: 'UU Kesehatan No. 17/2023 & Permenkes No. 24/2022 · FR Wawancara Nakes 2026',
    difficulty: 'HOTS',
    stem: "Seorang teman lama menghubungi Anda melalui pesan pribadi dan menanyakan diagnosis penyakit serta hasil pemeriksaan laboratorium tetangganya yang sedang dirawat di rumah sakit tempat Anda bertugas, dengan alasan ingin menjenguk dan membantu keluarga pasien. Sikap Anda adalah ....",
    options: [
      {
        id: 'A',
        text: 'Memberikan gambaran umum diagnosisnya saja tanpa mengirim foto hasil laboratorium agar tetap terasa membantu teman dekat',
        score: 1,
        reason: 'Bobot 1/5. Membocorkan diagnosis pasien dalam bentuk apa pun tanpa persetujuan pasien tetap melanggar kerahasiaan medis.'
      },
      {
        id: 'B',
        text: 'Menolak permintaan tersebut dengan nada ketus lalu langsung memblokir nomor teman Anda karena dianggap mengganggu tugas',
        score: 2,
        reason: 'Bobot 2/5. Menjaga rahasia medis sudah benar, tetapi respons agresif tidak mencerminkan komunikasi profesional ASN.'
      },
      {
        id: 'C',
        text: 'Menolak dengan santun seraya menjelaskan kewajiban menjaga kerahasiaan rekam medis pasien dan menyarankannya bertanya langsung kepada keluarga pasien',
        score: 5,
        reason: 'Bobot 5/5. Tegas mematuhi hukum dan sumpah profesi kesehatan dengan penyampaian yang tetap ramah serta menghargai privasi pasien.'
      },
      {
        id: 'D',
        text: 'Menunda membalas pesan sampai pasien tersebut pulang rawat inap sehingga Anda tidak perlu terlibat percakapan tidak enak',
        score: 3,
        reason: 'Bobot 3/5. Tidak membocorkan data, namun menghindar tanpa edukasi singkat soal etika privasi pasien.'
      },
      {
        id: 'E',
        text: 'Meminta teman Anda datang langsung ke ruangan perawat saja agar Anda bisa mengecek izinnya terlebih dahulu bersama perawat lain',
        score: 4,
        reason: 'Bobot 4/5. Berhati-hati soal izin, tetapi pihak non-keluarga tetap tidak berhak mengakses rekam medis tanpa persetujuan tertulis pasien.'
      }
    ],
    explanation:
      'Di Wawancara Nakes, rahasia medis pasien adalah prinsip mutlak sesuai UU Kesehatan 17/2023! Biarpun yang nanya sahabat dekat atau alasannya tulus mau bantu, Anda tetap dilarang membocorkan diagnosis sekecil apa pun. Jawab dengan hangat dan tegas: sampaikan bahwa rekam medis bersifat rahasia sesuai kode etik dan undang-undang, lalu arahkan teman Anda menanyakan kabarnya langsung ke keluarga pasien.',
    tip:
      'Rahasia Medis mutlak dijaga bahkan ke teman dekat! Tolak santun → Jelaskan etika kerahasiaan RM → Arahkan tanya langsung ke keluarga pasien.'
  },
  {
    code: 'UC-NAKES-27-01',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    topic: 'Teknis Kebijakan · Integrasi Layanan Primer (ILP) 5 Klaster (Prediksi 2027)',
    regulationRef: 'Transformasi Layanan Primer Kemenkes & UU 17/2023 (Prediksi 2027)',
    difficulty: 'HOTS',
    stem: "Dalam penyelenggaraan Integrasi Pelayanan Kesehatan Primer (ILP) di Puskesmas yang disusun berdasarkan pendekatan siklus hidup, layanan kesehatan bagi ibu hamil, ibu bersalin, ibu nifas, balita, serta anak usia sekolah dan remaja dikelompokkan ke dalam ....",
    options: [
      {
        id: 'A',
        text: 'Klaster 1 yang khusus mengelola ketatausahaan, manajemen mutu, sumber daya manusia, dan sistem informasi puskesmas',
        score: 0,
        reason: 'Klaster 1 berfokus pada Manajemen Puskesmas (ketatausahaan, SDM, sarana, mutu, dan jejaring), bukan layanan klinis siklus hidup.'
      },
      {
        id: 'B',
        text: 'Klaster 2 yang menyelenggarakan layanan komprehensif siklus hidup bagi ibu, anak, dan kelompok usia remaja',
        score: 5,
        reason: 'Tepat! Klaster 2 ILP menaungi pelayanan kesehatan terpadu bagi ibu hamil, bersalin, nifas, bayi, balita, dan anak usia sekolah/remaja.'
      },
      {
        id: 'C',
        text: 'Klaster 3 yang berfokus pada layanan skrining penyakit tidak menular bagi kelompok usia dewasa dan lanjut usia',
        score: 0,
        reason: 'Klaster 3 menangani siklus hidup usia dewasa dan lansia, bukan kelompok ibu dan anak.'
      },
      {
        id: 'D',
        text: 'Klaster 4 yang bertugas mengendalikan penularan penyakit infeksi menular dan pemantauan kualitas kesehatan lingkungan',
        score: 0,
        reason: 'Klaster 4 berfokus pada penanggulangan penyakit menular dan kesehatan lingkungan.'
      },
      {
        id: 'E',
        text: 'Klaster 5 lintas klaster yang khusus menangani layanan kegawatdaruratan, laboratorium, kefarmasian, dan rawat inap',
        score: 0,
        reason: 'Lintas klaster (Klaster 5) merupakan unit penunjang layanan seperti farmasi, lab, UGD, dan gigi yang melayani semua klaster.'
      }
    ],
    explanation:
      'Hafalan super simpel buat menguasai 5 Klaster ILP (Integrasi Layanan Primer) di ujian Nakes 2026–2027: Klaster 1 = Manajemen, Klaster 2 = Ibu, Anak & Remaja, Klaster 3 = Dewasa & Lansia, Klaster 4 = Penanggulangan Penyakit Menular & Kesling, Klaster 5 = Lintas Klaster (UGD, Lab, Farmasi, Gigi). Begitu ketemu ibu hamil + balita + remaja, langsung klik Klaster 2!',
    tip:
      'Hafal 5 Klaster ILP Puskesmas: 1=Manajemen, 2=Ibu-Anak-Remaja, 3=Dewasa-Lansia, 4=Penyakit Menular, 5=Lintas Klaster. Ibu & balita = mutlak Klaster 2!'
  },
  {
    code: 'UC-NAKES-27-02',
    category: 'TWK',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    topic: 'Teknis Digital · Rekam Medis Elektronik & SATUSEHAT (Prediksi 2027)',
    regulationRef: 'Permenkes No. 24/2022 & Platform SATUSEHAT (Prediksi 2027)',
    difficulty: 'HOTS',
    stem: "Berdasarkan kebijakan transformasi teknologi kesehatan nasional, tujuan utama pengintegrasian Rekam Medis Elektronik (RME) seluruh fasilitas pelayanan kesehatan ke dalam platform SATUSEHAT adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menjadikan riwayat penyakit setiap warga dapat diakses bebas oleh publik guna mempercepat riset kesehatan masyarakat',
        score: 0,
        reason: 'Akses RME sangat ketat dilindungi prinsip kerahasiaan dan persetujuan pasien, tidak pernah dibuka bebas untuk publik.'
      },
      {
        id: 'B',
        text: 'Mewujudkan kesinambungan riwayat klinis pasien lintas fasilitas secara terstandar dan aman guna meningkatkan mutu pengambilan keputusan medis',
        score: 5,
        reason: 'Tepat! Interoperabilitas RME via SATUSEHAT membuat riwayat medis terhubung aman saat pasien berpindah faskes sehingga mencegah pengulangan pemeriksaan.'
      },
      {
        id: 'C',
        text: 'Menghapus sepenuhnya kewajiban tenaga medis melakukan anamnesis langsung kepada pasien karena seluruh data sudah tersimpan otomatis',
        score: 0,
        reason: 'RME mendukung pengambilan keputusan klinis, tetapi pemeriksaan fisik dan anamnesis langsung tetap wajib dilakukan tenaga kesehatan.'
      },
      {
        id: 'D',
        text: 'Menggantikan seluruh fungsi pembiayaan jaminan kesehatan nasional sehingga pasien tidak lagi memerlukan kepesertaan asuransi',
        score: 0,
        reason: 'SATUSEHAT adalah ekosistem pertukaran data kesehatan terintegrasi, bukan pengganti sistem pembiayaan JKN.'
      },
      {
        id: 'E',
        text: 'Memusatkan seluruh jadwal jaga tenaga kesehatan nasional dalam satu aplikasi absensi tunggal di bawah kementerian',
        score: 0,
        reason: 'Fokus utama integrasi RME SATUSEHAT adalah kesinambungan data pelayanan klinis pasien lintas fasilitas kesehatan.'
      }
    ],
    explanation:
      'Materi SATUSEHAT & RME (Permenkes 24/2022) jadi salah satu prediksi terkuat Nakes 2027! Inti manfaatnya gampang diingat: kontinuitas layanan pasien. Kalau pasien pindah dari Puskesmas ke RS rujukan, riwayat alergi, obat, dan hasil lab sudah terstandar dan bisa diakses aman atas izin pasien—jadi dokter nggak perlu tebak-tebakan dan pasien nggak perlu tes ulang terus-menerus.',
    tip:
      'Kata kunci SATUSEHAT = "Interoperabilitas & kesinambungan riwayat klinis lintas faskes" secara aman & terstandar agar keputusan medis makin tepat.'
  },
  {
    code: 'UC-NAKES-27-03',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    topic: 'Manajerial · Koordinasi Tim Multidisiplin & Insiden Nyaris Cedera (Prediksi 2027)',
    regulationRef: 'KepmenPANRB No. 349/2024 · Budaya Keselamatan Pasien 2027',
    difficulty: 'HOTS',
    stem: "Ketika memeriksa ulang etiket obat sebelum diberikan kepada pasien, Anda menemukan kekeliruan penulisan dosis dari unit farmasi yang belum sempat diberikan kepada pasien. Tindakan yang paling tepat Anda lakukan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Langsung mengganti dosis sendiri secara diam-diam tanpa melapor agar nama baik petugas farmasi tidak tercoreng di tim',
        score: 1,
        reason: 'Bobot 1/5. Menyembunyikan insiden mencegah evaluasi sistem sehingga kesalahan serupa sangat berisiko terulang pada pasien lain.'
      },
      {
        id: 'B',
        text: 'Menegur keras petugas farmasi di hadapan pasien dan keluarga agar lebih berhati-hati pada shift berikutnya',
        score: 2,
        reason: 'Bobot 2/5. Memicu ketakutan (blaming culture) dan menurunkan kepercayaan pasien terhadap fasilitas kesehatan.'
      },
      {
        id: 'C',
        text: 'Segera mengonfirmasi perbaikan dosis ke farmasi sebelum obat diberikan, lalu mencatat pelaporan insiden secara objektif tanpa menyalahkan untuk perbaikan sistem',
        score: 5,
        reason: 'Bobot 5/5. Melindungi pasien seketika sekaligus menjalankan budaya keselamatan non-punitive (no-blame reporting) guna membenahi alur kerja.'
      },
      {
        id: 'D',
        text: 'Mengembalikan obat ke unit farmasi tanpa penjelasan tertulis lalu menunggu penggantian etiket baru dengan tenang',
        score: 3,
        reason: 'Bobot 3/5. Mencegah obat salah diberikan, namun belum memicu pembelajaran sistemik melalui laporan KNC.'
      },
      {
        id: 'E',
        text: 'Mengoordinasikan perbaikan etiket dengan farmasi secara baik lalu mengingatkan kepala ruang secara lisan tanpa formulir insiden',
        score: 4,
        reason: 'Bobot 4/5. Kolaboratif dan santun, namun pelaporan tertulis resmi KNC tetap penting sebagai basis data perbaikan mutu.'
      }
    ],
    explanation:
      'Dalam budaya keselamatan pasien modern, pelaporan KNC (Kejadian Nyaris Cedera) itu BUKAN buat cari siapa yang salah untuk dihukum (no-blame culture), melainkan buat membenahi sistem supaya besok nggak kejadian lagi! Jadi jangan disembunyikan demi "jaga nama baik" (poin 1), dan jangan pula marah-marah di depan pasien (poin 2). Koreksi dulu dosisnya ke farmasi supaya pasien aman, lalu buat laporan KNC secara objektif sebagai bahan perbaikan alur kerja.',
    tip:
      'KNC (Nyaris Cedera) etiket obat salah: Tahan obat → Konfirmasi koreksi ke farmasi → Lapor insiden objektif (non-blaming culture) untuk perbaikan sistem.'
  }
];

/* ============================================================================
   4. UJI COBA TRACK 4: PPPK NON-GURU & TEKNIS (10 SOAL)
   Komposisi: 4 Soal CAT 2025 · 3 Soal CAT 2026 · 3 Soal Prediksi CAT 2027
   Acuan: KepmenPANRB No. 347/2024, UU 43/2009, SRIKANDI, SP4N-LAPOR!, PBJ & SPBE
   ============================================================================ */
const PPPK_NONGURU_TEKNIS_TRIAL: Question[] = [
  {
    code: 'UC-TEKNIS-25-01',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'Teknis Kearsipan · Jadwal Retensi Arsip & Penyusutan (FR CAT 2025)',
    regulationRef: 'UU No. 43/2009 tentang Kearsipan · FR PPPK Teknis 2025',
    difficulty: 'HOTS',
    stem: "Ruang penyimpanan arsip pada unit kerja Anda telah penuh oleh tumpukan berkas kegiatan operasional yang melewati masa simpan aktif dan inaktif. Sebelum melaksanakan penyusutan berupa pemusnahan arsip sesuai Undang-Undang Nomor 43 Tahun 2009 tentang Kearsipan, pedoman utama yang wajib diperiksa terlebih dahulu adalah ....",
    options: [
      {
        id: 'A',
        text: 'Perkiraan kapasitas rak gudang kantor sehingga berkas paling tebal dan berdebu diprioritaskan untuk dimusnahkan lebih dulu',
        score: 0,
        reason: 'Kondisi fisik atau keterbatasan ruang gudang tidak pernah menjadi dasar sah pemusnahan arsip negara.'
      },
      {
        id: 'B',
        text: 'Jadwal Retensi Arsip (JRA) beserta penilaian panitia penilai arsip untuk memastikan tidak ada nilai guna sejarah maupun sengketa hukum',
        score: 5,
        reason: 'Tepat! Pemusnahan arsip wajib mengacu JRA, bebas nilai guna, tidak terkait proses hukum, serta melalui prosedur panitia penilai.'
      },
      {
        id: 'C',
        text: 'Persetujuan lisan kepala subbagian tata usaha karena arsip kegiatan operasional dianggap sepenuhnya kewenangan internal unit',
        score: 0,
        reason: 'Pemusnahan arsip membutuhkan prosedur tertulis formal, berita acara, dan persetujuan pimpinan pencipta arsip (serta ANRI untuk retensi tertentu).'
      },
      {
        id: 'D',
        text: 'Daftar tahun penerbitan surat semata sehingga seluruh dokumen berusia lebih dari tiga tahun otomatis boleh langsung dihancurkan',
        score: 0,
        reason: 'Usia dokumen saja tidak menentukan nasib akhir; arsip bernilai guna permanen wajib diserahkan sebagai arsip statis, bukan dimusnahkan.'
      },
      {
        id: 'E',
        text: 'Ketersediaan salinan foto dokumen di ponsel pegawai agar bukti kegiatan tetap tersimpan secara praktis tanpa memakan ruang',
        score: 0,
        reason: 'Foto di ponsel pribadi tidak sah sebagai alih media arsip resmi dan tidak menggugurkan prosedur JRA.'
      }
    ],
    explanation:
      'Buat pelamar PPPK Teknis (Pengadministrasi Perkantoran, Pengelola Layanan Operasional, Arsiparis), UU 43/2009 dan Jadwal Retensi Arsip (JRA) itu wajib banget dikuasai! Ingat: arsip negara nggak boleh dibuang cuma karena gudang penuh atau umurnya sudah lewat 3 tahun. Harus cek JRA dulu, pastikan nggak punya nilai guna lagi dan nggak sedang dalam proses hukum, lalu dinilai panitia penilai arsip baru boleh dimusnahkan dengan berita acara.',
    tip:
      'Syarat sah musnahkan arsip = wajib cek JRA (Jadwal Retensi Arsip) + penilaian Panitia Penilai Arsip (bebas nilai guna sejarah & sengketa hukum).'
  },
  {
    code: 'UC-TEKNIS-25-02',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'Teknis Tata Naskah · Aplikasi SRIKANDI & Tanda Tangan Elektronik (FR CAT 2025)',
    regulationRef: 'Perpres No. 95/2018 (SPBE) & ANRI SRIKANDI · FR Teknis 2025',
    difficulty: 'HOTS',
    stem: "Dalam pengelolaan surat dinas elektronik melalui aplikasi umum SRIKANDI, seorang staf tata usaha menyiapkan naskah dinas keluar yang harus segera ditandatangani pimpinan saat sedang melaksanakan perjalanan dinas luar kota. Prosedur penerbitan naskah dinas elektronik yang sah secara hukum adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menempelkan gambar hasil pindaian tanda tangan basah pimpinan ke file PDF surat lalu langsung mengirimkannya ke instansi tujuan',
        score: 0,
        reason: 'Gambar scan tanda tangan yang ditempel bukan Tanda Tangan Elektronik tersertifikasi dan tidak memiliki kekuatan verifikasi kriptografis.'
      },
      {
        id: 'B',
        text: 'Mengajukan draf berjenjang melalui alur verifikasi SRIKANDI agar pimpinan membubuhkan Tanda Tangan Elektronik tersertifikasi BSrE secara langsung',
        score: 5,
        reason: 'Tepat! Alur verifikasi berjenjang dan TTE tersertifikasi BSrE di SRIKANDI menjamin keaslian, keutuhan, dan nir-sangkal naskah dinas.'
      },
      {
        id: 'C',
        text: 'Meminta staf sekretariat menandatangani surat atas nama pribadi pimpinan memakai akun dan kode sandi pimpinan sementara waktu',
        score: 0,
        reason: 'Berbagi akun maupun passphrase TTE melanggar prinsip keamanan informasi dan meniadakan pertanggungjawaban hukum penanda tangan.'
      },
      {
        id: 'D',
        text: 'Mengirimkan surat tanpa tanda tangan terlebih dahulu melalui email lalu menyusulkan berkas cetaknya setelah pimpinan pulang dinas',
        score: 0,
        reason: 'Naskah dinas tanpa autentikasi resmi belum memiliki keabsahan hukum untuk dijadikan dasar tindakan instansi penerima.'
      },
      {
        id: 'E',
        text: 'Mencetak surat terlebih dahulu, meminta rekan sejawat memaraf di kolom tanda tangan pimpinan, lalu memindainya ulang ke sistem',
        score: 0,
        reason: 'Pemarafan oleh pihak tidak berwenang pada kolom tanda tangan pimpinan tidak sah menurut tata naskah dinas.'
      }
    ],
    explanation:
      'Ini salah satu soal FR paling sering muncul di PPPK Teknis 2025–2026! Jangan sekali-kali pilih "tempel gambar scan tanda tangan" atau "pakai akun & password bos"—keduanya melanggar aturan keamanan digital. Di aplikasi SRIKANDI, naskah dinas cukup diajukan lewat alur verifikasi berjenjang supaya pimpinan bisa langsung membubuhkan Tanda Tangan Elektronik (TTE) tersertifikasi BSrE dari mana saja secara sah!',
    tip:
      'SRIKANDI = naskah dinas keluar harus lewat verifikasi berjenjang + TTE (Tanda Tangan Elektronik) tersertifikasi BSrE langsung oleh pejabat berwenang.'
  },
  {
    code: 'UC-TEKNIS-25-03',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'Teknis Pelayanan · Pengelolaan Aduan SP4N-LAPOR! (FR CAT 2025)',
    regulationRef: 'UU No. 25/2009 & PermenPANRB SP4N-LAPOR! · FR Teknis 2025',
    difficulty: 'HOTS',
    stem: "Anda bertugas sebagai pengelola pengaduan pada unit pelayanan publik dan menerima laporan masyarakat melalui kanal SP4N-LAPOR! mengenai keterlambatan penerbitan izin usaha beserta nomor registrasi yang lengkap. Tindakan yang paling tepat Anda lakukan sesuai standar pengelolaan pengaduan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menutup tiket laporan langsung dengan jawaban standar otomatis agar statistik kecepatan penyelesaian aduan unit terlihat tinggi',
        score: 0,
        reason: 'Menutup tiket sebelum persoalan warga benar-benar ditangani melanggar asas transparansi dan akuntabilitas pengelolaan pengaduan.'
      },
      {
        id: 'B',
        text: 'Memverifikasi kelengkapan aduan, meneruskannya ke bidang teknis penanggung jawab, memantau penyelesaian sesuai batas waktu, dan menyampaikan tindak lanjut transparan',
        score: 5,
        reason: 'Tepat! Menjalankan alur verifikasi, disposisi, pemantauan SLA, serta jawaban substantif yang dapat dipantau pelapor.'
      },
      {
        id: 'C',
        text: 'Meminta warga datang langsung membawa berkas ulang ke kantor karena laporan melalui aplikasi daring dianggap belum cukup kuat',
        score: 0,
        reason: 'Kanal SP4N-LAPOR! adalah saluran pengaduan resmi nasional yang sah tanpa mengharuskan warga mengulang laporan secara fisik.'
      },
      {
        id: 'D',
        text: 'Menghubungi pelapor secara pribadi untuk memintanya mencabut laporan dari sistem agar tidak tercatat dalam evaluasi pimpinan daerah',
        score: 0,
        reason: 'Meminta pelapor mencabut aduan demi menutupi kinerja merupakan praktik maladministrasi.'
      },
      {
        id: 'E',
        text: 'Menunggu hingga terkumpul minimal sepuluh aduan serupa terlebih dahulu sebelum dibahas bersama dalam rapat evaluasi bulanan unit',
        score: 0,
        reason: 'Setiap pengaduan warga wajib ditindaklanjuti sesuai tenggat waktu layanan (SLA) tanpa menunggu aduan menumpuk.'
      }
    ],
    explanation:
      'Pola soal SP4N-LAPOR! gampang ditebak kalau kita paham ruh pelayanan publik: jangan manipulasi statistik dengan langsung menutup tiket atau nyuruh warga hapus laporan! Tugas admin aduan itu jelas alurnya: verifikasi kelengkapan, disposisikan ke bidang teknis terkait, kawal progresnya sesuai tenggat waktu (SLA), lalu beri jawaban tindak lanjut yang transparan di sistem.',
    tip:
      'Alur cepat SP4N-LAPOR!: Verifikasi kelengkapan → Disposisi ke unit teknis → Pantau SLA batas waktu → Jawab tindak lanjut transparan ke pelapor.'
  },
  {
    code: 'UC-TEKNIS-25-04',
    category: 'TKP',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2025',
    topic: 'Manajerial · Prioritas Kerja & Tenggat Ganda (FR CAT 2025)',
    regulationRef: 'KepmenPANRB No. 347/2024 · FR Manajerial Teknis 2025',
    difficulty: 'HOTS',
    stem: "Anda sedang menyusun laporan realisasi anggaran triwulanan yang memiliki batas waktu pengumpulan pukul 16.00 hari ini. Pada pukul 13.00, pimpinan meminta data rekapitulasi aset secara mendadak untuk bahan rapat evaluasi pukul 14.30. Tindakan yang paling tepat Anda lakukan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menghentikan penyusunan laporan anggaran seluruhnya dan membiarkannya lewat tenggat karena permintaan pimpinan selalu lebih penting',
        score: 2,
        reason: 'Bobot 2/5. Memenuhi tugas mendadak tetapi mengorbankan komitmen tenggat utama tanpa komunikasi mitigasi.'
      },
      {
        id: 'B',
        text: 'Menolak permintaan data aset secara tegas dengan alasan Anda sedang fokus menyelesaikan laporan anggaran yang dijadwalkan lebih dulu',
        score: 1,
        reason: 'Bobot 1/5. Kaku dan kurang responsif terhadap kebutuhan mendesak organisasi.'
      },
      {
        id: 'C',
        text: 'Memetakan urgensi waktu, mengomunikasikan rencana kerja ke pimpinan, menuntaskan data aset sebelum 14.30, lalu menyelesaikan laporan anggaran tepat pukul 16.00',
        score: 5,
        reason: 'Bobot 5/5. Mengelola prioritas berbasis matriks urgensi, komunikatif, dan memastikan kedua target tercapai akurat.'
      },
      {
        id: 'D',
        text: 'Mengerjakan kedua laporan sekaligus secara cepat tanpa pengecekan ulang angka agar keduanya bisa selesai lebih awal',
        score: 3,
        reason: 'Bobot 3/5. Terburu-buru tanpa kontrol kualitas pada data keuangan dan aset berisiko tinggi menimbulkan kekeliruan fatal.'
      },
      {
        id: 'E',
        text: 'Menyiapkan data aset terlebih dahulu lalu meminta bantuan rekan satu tim menyelesaikan bagian akhir laporan anggaran tanpa koordinasi pimpinan',
        score: 4,
        reason: 'Bobot 4/5. Solusi kolaboratif yang cukup efektif, namun komunikasi ke pimpinan tetap penting untuk kejelasan akuntabilitas.'
      }
    ],
    explanation:
      'Soal bentrok dua deadline kayak gini selalu keluar di Manajerial PPPK! Hindari ekstrem kanan-kiri: nolak mentah-mentah permintaan rapat pimpinan (poin 1) atau pasrah mengorbankan deadline utama (poin 2). Jawaban poin 5 selalu pakai strategi manajemen waktu yang tenang: urutkan berdasarkan tenggat terdekat (rapat 14.30 dulu), infokan ke pimpinan biar ekspektasinya jelas, lalu kebut tuntaskan laporan anggaran sebelum 16.00 dengan tetap cek akurasi.',
    tip:
      'Tenggat ganda = Petakan urgensi jam → Komunikasikan rencana ke atasan → Selesaikan yang deadline paling dekat dulu (14.30), lanjut laporan 16.00.'
  },
  {
    code: 'UC-TEKNIS-26-01',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    topic: 'Teknis PBJ · Pengadaan Barang/Jasa & e-Katalog (FR CAT 2026)',
    regulationRef: 'Perpres No. 16/2018 jo. Perpres 12/2021 & e-Katalog v6 · FR Teknis 2026',
    difficulty: 'HOTS',
    stem: "Unit kerja Anda merencanakan pengadaan alat tulis kantor dan perangkat komputer standar senilai Rp180.000.000 yang seluruh produk dalam negerinya telah tersedia secara lengkap pada katalog elektronik pemerintah. Metode pemilihan penyedia yang paling tepat sesuai ketentuan pengadaan barang/jasa pemerintah adalah ....",
    options: [
      {
        id: 'A',
        text: 'Memecah paket pengadaan menjadi beberapa pembelian tunai kecil agar dapat dibeli langsung di toko langganan tanpa sistem',
        score: 0,
        reason: 'Pemecahan paket untuk menghindari prosedur pengadaan yang semestinya dilarang tegas dalam aturan PBJ pemerintah.'
      },
      {
        id: 'B',
        text: 'Melaksanakan e-Purchasing melalui e-Katalog dengan memprioritaskan produk dalam negeri (PDN/TKDN) serta membandingkan spesifikasi dan harga secara transparan',
        score: 5,
        reason: 'Tepat! e-Purchasing via e-Katalog mempercepat proses, transparan, dan mendukung kewajiban penggunaan produk dalam negeri.'
      },
      {
        id: 'C',
        text: 'Melakukan penunjukan langsung kepada satu penyedia yang pernah menang tahun lalu karena dianggap sudah memahami kebutuhan kantor',
        score: 0,
        reason: 'Penunjukan langsung hanya diperbolehkan pada kondisi khusus tertentu (darurat, penyedia tunggal, dll.), bukan karena faktor langganan.'
      },
      {
        id: 'D',
        text: 'Menyusun spesifikasi teknis yang mencantumkan satu merek impor tertentu agar perangkat yang dibeli sama persis dengan unit lain',
        score: 0,
        reason: 'Pengarahan merek tanpa alasan teknis sah melanggar prinsip persaingan sehat dan kewajiban prioritas PDN.'
      },
      {
        id: 'E',
        text: 'Meminta penyedia mengirimkan barang terlebih dahulu sebelum penandatanganan pesanan resmi agar pemakaian perangkat lebih cepat',
        score: 0,
        reason: 'Pengiriman barang sebelum perikatan atau pesanan resmi melanggar tertib administrasi dan berpotensi menjadi temuan audit.'
      }
    ],
    explanation:
      'Di soal Teknis PBJ (Pengadaan Barang/Jasa) 2025–2026, ada dua "dosa besar" yang jadi pengecoh utama: memecah paket biar lolos aturan, dan mengarahkan spesifikasi ke satu merek tertentu! Begitu barangnya sudah tayang di e-Katalog, jalur paling cepat, sah, dan akuntabel adalah e-Purchasing di e-Katalog dengan memprioritaskan produk dalam negeri (PDN/TKDN) sambil membandingkan spesifikasi dan harga.',
    tip:
      'Barang standar sudah ada di e-Katalog & PDN? Metode wajib: e-Purchasing via e-Katalog dengan prioritas Produk Dalam Negeri (TKDN).'
  },
  {
    code: 'UC-TEKNIS-26-02',
    category: 'TKP',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    topic: 'Sosiokultural · Layanan Adil Tanpa Diskriminasi (FR CAT 2026)',
    regulationRef: 'KepmenPANRB No. 347/2024 · FR Sosiokultural Teknis 2026',
    difficulty: 'HOTS',
    stem: "Ketika antrean loket layanan administrasi sedang padat, seorang kenalan pejabat daerah mendatangi meja pelayanan Anda dan meminta agar berkas milik keluarganya diproses terlebih dahulu tanpa mengambil nomor antrean. Sikap Anda adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menyelipkan berkasnya di sela antrean secara cepat agar tidak terlihat warga lain dan hubungan dengan pejabat tetap terjaga',
        score: 1,
        reason: 'Bobot 1/5. Praktik diskriminatif yang melanggar asas keadilan pelayanan publik dan merusak kepercayaan masyarakat.'
      },
      {
        id: 'B',
        text: 'Menegurnya dengan suara keras di depan ruang tunggu agar seluruh warga mengetahui bahwa tidak ada jalur khusus di kantor ini',
        score: 2,
        reason: 'Bobot 2/5. Prinsip keadilannya tepat, tetapi cara penyampaian yang mempermalukan berpotensi menimbulkan kegaduhan di ruang layanan.'
      },
      {
        id: 'C',
        text: 'Menolak permintaan dengan santun seraya menjelaskan asas kesetaraan antrean, lalu membantunya mengambil nomor antrean dan memeriksa kelengkapan awal berkas',
        score: 5,
        reason: 'Bobot 5/5. Menegakkan keadilan tanpa kompromi namun tetap bersikap ramah, profesional, dan membantu secara setara.'
      },
      {
        id: 'D',
        text: 'Meminta rekan di loket sebelah yang menangani permintaannya agar Anda tidak merasa canggung menolak kenalan pejabat tersebut',
        score: 3,
        reason: 'Bobot 3/5. Mengalihkan dilema integritas ke rekan kerja tidak menyelesaikan persoalan penegakan standar antrean.'
      },
      {
        id: 'E',
        text: 'Memintanya menunggu sampai jam istirahat siang agar berkas keluarganya dapat Anda proses terpisah setelah ruang tunggu sepi',
        score: 4,
        reason: 'Bobot 4/5. Tidak menyerobot antrean aktif, namun layanan khusus di luar prosedur standar tetap kurang mencerminkan kesetaraan.'
      }
    ],
    explanation:
      'Di Sosiokultural dan Pelayanan Publik, semua warga punya hak antrean yang setara (kecuali jalur prioritas resmi seperti lansia, ibu hamil, dan disabilitas). Jadi jangan pernah "selipkan diam-diam" buat kenalan pejabat (poin 1), dan jangan pula bentak dia di ruang tunggu (poin 2). Tolak dengan senyum dan bahasa sopan, jelaskan aturan antrean yang adil, lalu tetap bantu arahkan ambil nomor dan cek kelengkapan berkasnya seperti warga lain.',
    tip:
      'Kenalan pejabat minta selak antrean = Tolak ramah tegas (asas kesetaraan antrean) → Bantu ambil nomor & cek awal kelengkapan berkas agar tetap cepat.'
  },
  {
    code: 'UC-TEKNIS-26-03',
    category: 'TKP',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    topic: 'Wawancara · Integritas Operasional & Pungutan Liar (FR CAT 2026)',
    regulationRef: 'KepmenPANRB No. 347/2024 · FR Wawancara Teknis 2026',
    difficulty: 'HOTS',
    stem: "Setelah Anda menyelesaikan pengurusan dokumen layanan masyarakat yang tidak dipungut biaya (Rp0), pemohon menyelipkan sebuah amplop berisi uang di atas meja loket sambil mengatakan bahwa pemberian tersebut murni sebagai ucapan terima kasih atas pelayanan yang cepat. Sikap Anda adalah ....",
    options: [
      {
        id: 'A',
        text: 'Menerima amplop tersebut lalu memasukkannya ke kotak kas makan siang bersama pegawai loket agar tidak dianggap mengambil sendiri',
        score: 1,
        reason: 'Bobot 1/5. Segala bentuk penerimaan uang terkait pelayanan bebas biaya tetap termasuk pungli/gratifikasi meski untuk kas bersama.'
      },
      {
        id: 'B',
        text: 'Menolak amplop dengan wajah masam dan mengingatkan pemohon bahwa memberi uang kepada petugas dapat diproses secara pidana',
        score: 2,
        reason: 'Bobot 2/5. Penolakannya benar, tetapi sikap kaku dan menakuti warga membuat pengalaman layanan publik terasa tidak ramah.'
      },
      {
        id: 'C',
        text: 'Mengembalikan amplop secara ramah sambil menegaskan seluruh layanan bebas biaya dan mengajak pemohon mengisi survei kepuasan resmi saja',
        score: 5,
        reason: 'Bobot 5/5. Menolak gratifikasi secara tegas, menjaga keramahan pelayanan, serta mengarahkan apresiasi warga ke kanal resmi (SKM).'
      },
      {
        id: 'D',
        text: 'Membiarkan amplop tetap di meja hingga pemohon keluar lalu menyumbangkannya ke kotak amal masjid dekat kantor',
        score: 3,
        reason: 'Bobot 3/5. Tidak dipakai pribadi, tetapi tetap keliru karena tidak menolak dan mengembalikan pemberian di tempat.'
      },
      {
        id: 'E',
        text: 'Mengembalikan amplop tersebut sambil tersenyum tanpa perlu menjelaskan bahwa seluruh prosedur layanan memang bebas biaya',
        score: 4,
        reason: 'Bobot 4/5. Sudah menolak dengan ramah, namun memberi edukasi singkat bahwa layanan bebas biaya akan mencegah kebiasaan serupa terulang.'
      }
    ],
    explanation:
      'Soal "uang terima kasih" di loket layanan ini hampir selalu muncul di Wawancara PPPK! Hati-hati jebakan "masuk kas makan siang bareng" atau "dimasukkan kotak amal"—selama uang itu diterima dari pemohon layanan bebas biaya, itu tetap melanggar integritas. Jurus paling elegan (poin 5): kembalikan dengan ramah, tegaskan layanan 100% bebas biaya tanpa pungutan, lalu arahkan pemohon mengisi Survei Kepuasan Masyarakat (SKM) sebagai bentuk apresiasi resmi!',
    tip:
      'Layanan Rp0 dikasih amplop "ucapan terima kasih" = tetap GRATIFIKASI! Kembalikan ramah + tegaskan bebas biaya + arahkan isi survei kepuasan resmi.'
  },
  {
    code: 'UC-TEKNIS-27-01',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    topic: 'Teknis SPBE · Interoperabilitas & Kebijakan Satu Data (Prediksi 2027)',
    regulationRef: 'Perpres No. 95/2018 (SPBE) & Perpres 39/2019 (SDI) · Prediksi 2027',
    difficulty: 'HOTS',
    stem: "Untuk mengatasi praktik instansi pemerintah yang membangun aplikasi layanan secara terpisah-pisah sehingga masyarakat harus mengunggah dokumen berulang kali, prinsip utama arsitektur Sistem Pemerintahan Berbasis Elektronik (SPBE) dan integrasi layanan digital nasional yang diterapkan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Mewajibkan setiap dinas membangun pusat data fisik dan aplikasi mandiri terpisah agar kendali anggaran tetap di unit masing-masing',
        score: 0,
        reason: 'Pembangunan aplikasi dan pusat data terpisah (silo) justru menjadi akar masalah pemborosan dan duplikasi data warga.'
      },
      {
        id: 'B',
        text: 'Menerapkan aplikasi berbagi pakai, interoperabilitas data lintas instansi (once-only principle), dan standar keamanan informasi terpadu',
        score: 5,
        reason: 'Tepat! Prinsip berbagi pakai dan once-only membuat warga cukup sekali menyerahkan data yang kemudian terhubung aman lintas layanan.'
      },
      {
        id: 'C',
        text: 'Menghapus seluruh loket layanan tatap muka secara serentak tanpa menyediakan pendampingan bagi warga yang belum melek digital',
        score: 0,
        reason: 'Transformasi digital pemerintahan harus tetap inklusif (omni-channel) agar tidak meminggirkan kelompok rentan.'
      },
      {
        id: 'D',
        text: 'Menyimpan salinan seluruh basis data kependudukan di komputer lokal tiap staf loket agar proses pencarian data tidak bergantung jaringan',
        score: 0,
        reason: 'Penyimpanan salinan massal di komputer lokal rentan kebocoran data dan melanggar tata kelola keamanan SPBE.'
      },
      {
        id: 'E',
        text: 'Menggunakan media sosial publik sebagai tempat pendaftaran utama berkas kependudukan warga demi menghemat biaya pengembangan portal',
        score: 0,
        reason: 'Media sosial publik tidak memenuhi standar keamanan data pribadi maupun integrasi sistem pemerintahan.'
      }
    ],
    explanation:
      'Prediksi Teknis SPBE & INA Digital 2027 banyak menguji pemahaman "berhenti bikin aplikasi silo"! Intinya adalah prinsip berbagi pakai dan once-only: warga nggak perlu bolak-balik unggah KTP/KK ke sepuluh aplikasi berbeda, karena instansi saling bertukar data lewat jalur interoperabilitas yang aman dan terstandar.',
    tip:
      'Kata kunci SPBE Satu Data = "Berbagi pakai + Interoperabilitas (Once-Only Principle)" — warga cukup unggah data sekali, bukan bikin aplikasi sendiri-sendiri.'
  },
  {
    code: 'UC-TEKNIS-27-02',
    category: 'TWK',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    topic: 'Teknis Keamanan Informasi · Insiden Phishing & Kebocoran Data (Prediksi 2027)',
    regulationRef: 'UU No. 27/2022 (UU PDP) & CSIRT SPBE (Prediksi CAT 2027)',
    difficulty: 'HOTS',
    stem: "Ketika membuka surat elektronik operasional unit kerja, seorang staf tidak sengaja mengeklik tautan palsu (phishing) yang meminta data masuk portal layanan instansi dan sempat memasukkan kata sandinya. Tindakan penanganan awal yang paling tepat dan harus segera dilakukan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Langsung menutup jendela peramban lalu diam saja dengan harapan tautan tersebut tidak sempat menyimpan data login yang dimasukkan',
        score: 0,
        reason: 'Menutup browser tidak membatalkan kredensial yang sudah terkirim ke penyerang dan membuka celah pengambilalihan akun.'
      },
      {
        id: 'B',
        text: 'Segera mengganti kata sandi akun, mengaktifkan autentikasi dua faktor, memutus sesi aktif, dan melaporkan insiden ke tim TI/CSIRT instansi',
        score: 5,
        reason: 'Tepat! Mengamankan kredensial seketika serta melapor ke tim keamanan siber memungkinkan isolasi dini dan audit log akses.'
      },
      {
        id: 'C',
        text: 'Meneruskan email phishing tersebut ke seluruh rekan kerja di kantor agar semua orang bisa melihat contoh tautan palsunya',
        score: 0,
        reason: 'Meneruskan email berisi tautan berbahaya secara langsung justru berisiko membuat rekan lain ikut mengkliknya.'
      },
      {
        id: 'D',
        text: 'Mematikan komputer dan tidak menggunakannya sampai keesokan hari agar sistem kantor otomatis memulihkan keamanan akun sendiri',
        score: 0,
        reason: 'Mematikan perangkat tidak menghentikan penyerang yang sudah memegang kombinasi username dan password akun daring.'
      },
      {
        id: 'E',
        text: 'Menghapus email phishing dari kotak masuk tanpa mengganti kata sandi karena akun masih bisa digunakan login seperti biasa',
        score: 0,
        reason: 'Penyerang sering mengakses akun diam-diam tanpa mengubah sandi awal; mengganti sandi dan melapor ke tim TI wajib dilakukan.'
      }
    ],
    explanation:
      'Keamanan siber (phishing & CSIRT) jadi materi segar di prediksi PPPK Teknis 2027! Kalau terlanjur ketik password di link palsu, menutup browser atau menghapus emailnya TIDAK menghentikan hacker karena sandi sudah terkirim. Langkah cepat penyelamatan: langsung ganti password + aktifkan 2FA + logout semua sesi aktif + lapor ke tim TI/CSIRT kantor biar jejak aksesnya langsung diaudit.',
    tip:
      'Sudah terlanjur isi sandi di phishing? 4 langkah kilat: Ganti sandi → Aktifkan MFA/2FA → Putus semua sesi aktif → Lapor tim TI/CSIRT.'
  },
  {
    code: 'UC-TEKNIS-27-03',
    category: 'TKP',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    topic: 'Manajerial · Inovasi Digitalisasi SOP Layanan (Prediksi 2027)',
    regulationRef: 'KepmenPANRB No. 347/2024 · Orientasi pada Hasil & Perubahan 2027',
    difficulty: 'HOTS',
    stem: "Anda melihat pencatatan barang keluar di gudang dinas masih dilakukan secara manual pada tiga buku berbeda sehingga sering terjadi selisih stok dan memperlambat proses audit. Namun, dua orang staf senior telah terbiasa dengan cara manual dan khawatir sistem pencatatan baru terlalu rumit. Tindakan yang paling tepat Anda lakukan adalah ....",
    options: [
      {
        id: 'A',
        text: 'Tetap mempertahankan pencatatan tiga buku manual sepenuhnya demi menjaga kenyamanan kerja staf senior di gudang',
        score: 1,
        reason: 'Bobot 1/5. Membiarkan inefisiensi dan risiko selisih stok berlanjut tanpa upaya perbaikan.'
      },
      {
        id: 'B',
        text: 'Langsung mengganti seluruh buku manual menjadi formulir digital mulai besok pagi berdasarkan persetujuan atasan tanpa pelatihan awal',
        score: 2,
        reason: 'Bobot 2/5. Perubahan mendadak tanpa pelibatan dan pendampingan menimbulkan resistensi serta kesalahan input.'
      },
      {
        id: 'C',
        text: 'Merancang templat digital sederhana yang ramah pengguna, melibatkan staf senior dalam uji coba bertahap, serta mendampingi transisinya bersama pimpinan',
        score: 5,
        reason: 'Bobot 5/5. Mengelola perubahan secara inklusif, mengurangi hambatan adopsi, dan memastikan akurasi inventaris meningkat berkelanjutan.'
      },
      {
        id: 'D',
        text: 'Membuat catatan digital pribadi sendiri di komputer tanpa mengubah kebiasaan pencatatan manual staf lain agar audit bagian Anda aman',
        score: 3,
        reason: 'Bobot 3/5. Membantu pekerjaan pribadi, namun justru menambah satu lapisan pencatatan ganda baru di unit kerja.'
      },
      {
        id: 'E',
        text: 'Mengusulkan ide digitalisasi pencatatan gudang dalam rapat bulanan lalu menyerahkan seluruh perancangan teknisnya kepada tim TI',
        score: 4,
        reason: 'Bobot 4/5. Inisiatif positif, namun pendampingan langsung dan uji coba bersama staf senior jauh lebih menentukan keberhasilan transisi.'
      }
    ],
    explanation:
      'Ini inti kompetensi Mengelola Perubahan di Manajerial PPPK! Inovasi yang keren sering gagal bukan karena aplikasinya jelek, tapi karena dipaksakan mendadak tanpa mengajak pengguna lamanya bicara. Poin 5 selalu punya tiga unsur jitu: buat solusinya simpel dan gampang dipakai, libatkan staf senior sejak uji coba bertahap, dan dampingi proses transisinya bareng dukungan pimpinan.',
    tip:
      'Digitalisasi gudang dengan staf senior resisten = Buat templat sederhana ramah pengguna → Libatkan mereka di uji coba bertahap → Dampingi transisi bersama pimpinan.'
  }
];

export const TRIAL_QUESTIONS_BY_TRACK: Record<TrialTrackId, Question[]> = {
  CPNS_UMUM: CPNS_UMUM_TRIAL,
  PPPK_GURU: PPPK_GURU_TRIAL,
  PPPK_NAKES: PPPK_NAKES_TRIAL,
  PPPK_NONGURU_TEKNIS: PPPK_NONGURU_TEKNIS_TRIAL
};
