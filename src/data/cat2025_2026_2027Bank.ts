import type { Question } from '../types';

/**
 * Bank Soal Terkurasi Hasil Riset Mendalam CAT ASN BKN Tahun 2025, 2026 & 2027:
 * - SKD CPNS Umum: mencakup TIU Figural bergambar (Serial Rotasi, Analogi Pencerminan,
 *   Penalaran Matriks 3x3 9-Kotak terbaru 2026-2027), TIU Penalaran Induktif,
 *   TWK Empat Konsensus Kebangsaan & EYD V, dan TKP Adaptasi TIK/INA Digital/Netralitas.
 * - PPPK Guru: Deep Learning (Pembelajaran Mendalam Kemendikdasmen 2025-2026), UbD/Backward Design,
 *   Student Agency, Manajerial Ruang GTK/e-Kinerja, Wawancara Integritas.
 * - PPPK Nakes: ILP Puskesmas 5 Klaster Siklus Hidup, UU 17/2023 & PP 28/2024, IKP (KNC/KTC/KTD/Sentinel),
 *   Triase IGD, STR Seumur Hidup & RME SATUSEHAT.
 * - PPPK Non-Guru & Teknis: Perpres No. 46/2025 (Perubahan Kedua PBJ/TKDN/E-Katalog v6 INAPROC),
 *   SPBE & INA Digital, UU ASN 20/2023 Manajemen Talenta, UU PDP 27/2022, BerAKHLAK Anti-Pungli.
 */
export const CAT_2025_2026_2027_DEEP_BANK: Question[] = [
  // ============================================================================
  // 1. SKD CPNS UMUM — TIU FIGURAL BERGAMBAR + TWK + TIU INDUKTIF + TKP (2025–2027)
  // ============================================================================
  {
    code: 'CAT26-TIU-FIG1',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    topic: 'TIU Figural Serial · Rotasi Panah 90° Searah Jarum Jam & Orbit Titik (CAT 2025–2026)',
    regulationRef: 'FR TIU Figural CAT BKN 2025–2026',
    difficulty: 'Sedang',
    stem: 'Perhatikan urutan empat gambar di bawah ini. Tentukan gambar kelima yang paling tepat untuk melengkapi pola serial tersebut:',
    visual: {
      kind: 'sequence',
      caption: 'Amati rotasi panah di tengah dan perpindahan titik hitam di sudut kotak.',
      tiles: [
        { arrowAngle: 0, arrowStyle: 'pointer', dotPos: 'tl', dotFill: 'solid' },
        { arrowAngle: 90, arrowStyle: 'pointer', dotPos: 'tr', dotFill: 'solid' },
        { arrowAngle: 180, arrowStyle: 'pointer', dotPos: 'br', dotFill: 'solid' },
        { arrowAngle: 270, arrowStyle: 'pointer', dotPos: 'bl', dotFill: 'solid' },
        { isUnknown: true }
      ]
    },
    options: [
      {
        id: 'A',
        text: 'Panah menghadap atas (0°) dengan titik hitam kembali di sudut kiri atas',
        score: 5,
        visualTile: { arrowAngle: 0, arrowStyle: 'pointer', dotPos: 'tl', dotFill: 'solid' },
        reason: 'Tepat: setelah 4 langkah 90° searah jarum jam (0°→90°→180°→270°), posisi ke-5 kembali ke 0° dan titik kembali ke kiri atas.'
      },
      {
        id: 'B',
        text: 'Panah menghadap atas (0°) dengan titik hitam di sudut kanan atas',
        score: 0,
        visualTile: { arrowAngle: 0, arrowStyle: 'pointer', dotPos: 'tr', dotFill: 'solid' },
        reason: 'Arah panah benar, tetapi titik melompat 2 sudut sekaligus.'
      },
      {
        id: 'C',
        text: 'Panah menghadap kanan (90°) dengan titik hitam di sudut kiri atas',
        score: 0,
        visualTile: { arrowAngle: 90, arrowStyle: 'pointer', dotPos: 'tl', dotFill: 'solid' },
        reason: 'Panah berputar 180° dari kotak ke-4, tidak konsisten +90°.'
      },
      {
        id: 'D',
        text: 'Panah menghadap bawah (180°) dengan titik hitam di sudut kanan bawah',
        score: 0,
        visualTile: { arrowAngle: 180, arrowStyle: 'pointer', dotPos: 'br', dotFill: 'solid' },
        reason: 'Sama dengan kotak ke-3, bukan kelanjutan kotak ke-4.'
      },
      {
        id: 'E',
        text: 'Panah menghadap atas (0°) dengan titik berlubang di sudut kiri bawah',
        score: 0,
        visualTile: { arrowAngle: 0, arrowStyle: 'pointer', dotPos: 'bl', dotFill: 'hollow' },
        reason: 'Warna titik berubah menjadi putih dan posisinya tidak berpindah.'
      }
    ],
    explanation:
      'Kunci A. Ada dua elemen yang bergerak serempak: (1) Panah berputar 90° searah jarum jam tiap langkah (atas → kanan → bawah → kiri → kembali ke atas/0°); (2) Titik hitam berpindah satu sudut searah jarum jam (kiri atas → kanan atas → kanan bawah → kiri bawah → kembali ke kiri atas).',
    tip: 'Trik 5 detik Figural Rotasi: Cek satu elemen dulu (ujung panah): 270° + 90° = 0° (atas). Langsung eliminasi C dan D, lalu cek titik sudut: kiri bawah → kiri atas (A).'
  },
  {
    code: 'CAT26-TIU-FIG2',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    topic: 'TIU Figural Analogi Gambar · Inversi Hitam-Putih & Pergantian Bentuk (CAT 2025–2026)',
    regulationRef: 'FR TIU Figural Analogi CAT BKN 2025–2026',
    difficulty: 'Sedang',
    stem: 'Perhatikan hubungan pasangan gambar pertama, lalu tentukan gambar yang tepat untuk melengkapi pasangan kedua:',
    visual: {
      kind: 'analogy',
      caption: 'Temukan aturan perubahan dari kotak 1 ke kotak 2, lalu terapkan persis ke kotak 3.',
      a: { outer: 'square', outerFill: 'none', innerShape: 'circle', innerFill: 'solid' },
      b: { outer: 'circle', outerFill: 'solid', innerShape: 'square', innerFill: 'hollow' },
      c: { outer: 'triangle', outerFill: 'none', innerShape: 'diamond', innerFill: 'solid' }
    },
    options: [
      {
        id: 'A',
        text: 'Belah ketupat hitam di luar, segitiga putih di dalam',
        score: 5,
        visualTile: { outer: 'diamond', outerFill: 'solid', innerShape: 'triangle', innerFill: 'hollow' },
        reason: 'Tepat: bentuk luar dan dalam bertukar posisi sekaligus warna isiannya bertukar (luar jadi hitam, dalam jadi putih).'
      },
      {
        id: 'B',
        text: 'Belah ketupat putih di luar, segitiga hitam di dalam',
        score: 0,
        visualTile: { outer: 'diamond', outerFill: 'none', innerShape: 'triangle', innerFill: 'solid' },
        reason: 'Bentuk sudah bertukar, tetapi warna hitam-putih belum dibalik.'
      },
      {
        id: 'C',
        text: 'Segitiga hitam di luar, belah ketupat putih di dalam',
        score: 0,
        visualTile: { outer: 'triangle', outerFill: 'solid', innerShape: 'diamond', innerFill: 'hollow' },
        reason: 'Warna sudah dibalik, tetapi posisi bentuk luar dan dalam belum bertukar.'
      },
      {
        id: 'D',
        text: 'Belah ketupat arsir di luar, lingkaran putih di dalam',
        score: 0,
        visualTile: { outer: 'diamond', outerFill: 'striped', innerShape: 'circle', innerFill: 'hollow' },
        reason: 'Memunculkan bentuk lingkaran baru yang tidak ada di pasangan ketiga.'
      },
      {
        id: 'E',
        text: 'Persegi hitam di luar, segitiga putih di dalam',
        score: 0,
        visualTile: { outer: 'square', outerFill: 'solid', innerShape: 'triangle', innerFill: 'hollow' },
        reason: 'Bentuk luar seharusnya belah ketupat (dari bangun dalam gambar ketiga).'
      }
    ],
    explanation:
      'Kunci A. Hubungan gambar 1 → 2 memiliki dua aturan tepat: (1) Bangun luar dan bangun dalam bertukar tempat (Persegi + Lingkaran → Lingkaran + Persegi); (2) Isian warna bertukar (putih di luar + hitam di dalam → hitam di luar + putih di dalam). Terapkan pada Segitiga putih + Belah ketupat hitam → Belah ketupat hitam di luar + Segitiga putih di dalam.',
    tip: 'Trik Analogi Gambar: Cari 2 kata kunci cepat — "Tukar Posisi" + "Balik Warna". Bangun dalam gambar ke-3 adalah belah ketupat, jadi jawaban PASTI punya belah ketupat hitam di luar (A).'
  },
  {
    code: 'CAT27-TIU-FIG3',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TIU Figural Penalaran Matriks 3×3 (9 Kotak) · Progresi Bentuk & Jumlah Elemen (CAT 2026–2027)',
    regulationRef: 'Pembaruan Kisi-Kisi TIU Penalaran Matriks CAT BKN 2026–2027',
    difficulty: 'HOTS',
    stem: 'Perhatikan matriks 9 kotak di bawah ini. Setiap baris dan kolom mengikuti pola teratur. Gambar manakah yang tepat mengisi kotak bertanda tanya (?)?',
    visual: {
      kind: 'matrix3x3',
      caption: 'Baris menentukan bentuk luar, kolom menentukan jumlah bangun kecil di dalam.',
      cells: [
        { outer: 'square', outerFill: 'none', innerShape: 'circle', innerFill: 'solid', innerCount: 1 },
        { outer: 'square', outerFill: 'none', innerShape: 'circle', innerFill: 'solid', innerCount: 2 },
        { outer: 'square', outerFill: 'none', innerShape: 'circle', innerFill: 'solid', innerCount: 3 },
        { outer: 'circle', outerFill: 'none', innerShape: 'square', innerFill: 'hollow', innerCount: 1 },
        { outer: 'circle', outerFill: 'none', innerShape: 'square', innerFill: 'hollow', innerCount: 2 },
        { outer: 'circle', outerFill: 'none', innerShape: 'square', innerFill: 'hollow', innerCount: 3 },
        { outer: 'hexagon', outerFill: 'none', innerShape: 'triangle', innerFill: 'solid', innerCount: 1 },
        { outer: 'hexagon', outerFill: 'none', innerShape: 'triangle', innerFill: 'solid', innerCount: 2 },
        { isUnknown: true }
      ]
    },
    options: [
      {
        id: 'A',
        text: 'Segi enam dengan 3 segitiga hitam di dalam',
        score: 5,
        visualTile: { outer: 'hexagon', outerFill: 'none', innerShape: 'triangle', innerFill: 'solid', innerCount: 3 },
        reason: 'Tepat: Baris 3 konsisten segi enam + segitiga hitam, dan Kolom 3 konsisten berisi 3 elemen.'
      },
      {
        id: 'B',
        text: 'Segi enam dengan 3 segitiga putih di dalam',
        score: 0,
        visualTile: { outer: 'hexagon', outerFill: 'none', innerShape: 'triangle', innerFill: 'hollow', innerCount: 3 },
        reason: 'Isian segitiga pada baris 3 semuanya hitam (solid), bukan putih.'
      },
      {
        id: 'C',
        text: 'Segi enam dengan 4 segitiga hitam di dalam',
        score: 0,
        visualTile: { outer: 'hexagon', outerFill: 'none', innerShape: 'triangle', innerFill: 'solid', innerCount: 4 },
        reason: 'Pola kolom adalah 1 → 2 → 3 elemen, bukan 4.'
      },
      {
        id: 'D',
        text: 'Lingkaran dengan 3 segitiga hitam di dalam',
        score: 0,
        visualTile: { outer: 'circle', outerFill: 'none', innerShape: 'triangle', innerFill: 'solid', innerCount: 3 },
        reason: 'Bentuk luar baris 3 adalah segi enam, bukan lingkaran.'
      },
      {
        id: 'E',
        text: 'Segi enam dengan 3 lingkaran hitam di dalam',
        score: 0,
        visualTile: { outer: 'hexagon', outerFill: 'none', innerShape: 'circle', innerFill: 'solid', innerCount: 3 },
        reason: 'Bangun dalam baris 3 adalah segitiga, bukan lingkaran.'
      }
    ],
    explanation:
      'Kunci A. Pada soal Penalaran Matriks 3×3 CAT 2026–2027, baca pola per baris dan per kolom secara terpisah: Baris 1 selalu Persegi + Lingkaran hitam; Baris 2 selalu Lingkaran + Persegi putih; Baris 3 selalu Segi Enam + Segitiga hitam. Sementara Kolom 1→2→3 selalu menambah jumlah elemen dalam menjadi 1 → 2 → 3. Maka sel (3,3) adalah Segi Enam berisi 3 Segitiga hitam.',
    tip: 'Trik Matriks 9 Kotak: Jangan baca diagonal dulu! Baca Baris 3 (Segi Enam + Segitiga hitam) lalu cek Kolom 3 (jumlah = 3). Hasil langsung ketemu dalam 6 detik: opsi A.'
  },
  {
    code: 'CAT26-TIU-FIG4',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    topic: 'TIU Figural Penalaran Matriks 3×3 · Permutasi Bentuk Luar & Jumlah Elemen (KepmenPANRB 674/2026)',
    regulationRef: 'KepmenPANRB No. 674/2026 · Kisi-Kisi TIU Penalaran Matriks 3×3',
    difficulty: 'HOTS',
    stem: 'Perhatikan matriks 9 kotak di bawah ini. Setiap baris dan kolom memuat tepat satu segitiga, persegi, dan lingkaran. Gambar manakah yang tepat mengisi kotak bertanda tanya (?)?',
    visual: {
      kind: 'matrix3x3',
      caption: 'Lacak 3 aturan terpisah: bentuk luar (permutasi baris-kolom), bentuk dalam (baris), dan jumlah elemen (kolom).',
      cells: [
        { outer: 'triangle', outerFill: 'none', innerShape: 'cross', innerFill: 'solid', innerCount: 1 },
        { outer: 'square', outerFill: 'none', innerShape: 'cross', innerFill: 'solid', innerCount: 2 },
        { outer: 'circle', outerFill: 'none', innerShape: 'cross', innerFill: 'solid', innerCount: 3 },
        { outer: 'square', outerFill: 'striped', innerShape: 'bars', innerFill: 'solid', innerCount: 1 },
        { outer: 'circle', outerFill: 'striped', innerShape: 'bars', innerFill: 'solid', innerCount: 2 },
        { outer: 'triangle', outerFill: 'striped', innerShape: 'bars', innerFill: 'solid', innerCount: 3 },
        { outer: 'circle', outerFill: 'none', innerShape: 'diamond', innerFill: 'solid', innerCount: 1 },
        { outer: 'triangle', outerFill: 'none', innerShape: 'diamond', innerFill: 'solid', innerCount: 2 },
        { isUnknown: true }
      ]
    },
    options: [
      {
        id: 'A',
        text: 'Persegi arsir dengan 3 belah ketupat hitam di dalamnya',
        score: 0,
        visualTile: { outer: 'square', outerFill: 'striped', innerShape: 'diamond', innerFill: 'solid', innerCount: 3 },
        reason: 'Baris 3 berpola isian luar polos (none), bukan arsir (striped).'
      },
      {
        id: 'B',
        text: 'Persegi polos dengan 2 belah ketupat hitam di dalamnya',
        score: 0,
        visualTile: { outer: 'square', outerFill: 'none', innerShape: 'diamond', innerFill: 'solid', innerCount: 2 },
        reason: 'Kolom 3 wajib berisi 3 elemen, bukan 2 elemen.'
      },
      {
        id: 'C',
        text: 'Lingkaran polos dengan 3 belah ketupat hitam di dalamnya',
        score: 0,
        visualTile: { outer: 'circle', outerFill: 'none', innerShape: 'diamond', innerFill: 'solid', innerCount: 3 },
        reason: 'Lingkaran sudah dipakai pada kolom 1 baris 3, yang belum ada adalah persegi.'
      },
      {
        id: 'D',
        text: 'Persegi polos dengan 3 belah ketupat hitam di dalamnya',
        score: 5,
        visualTile: { outer: 'square', outerFill: 'none', innerShape: 'diamond', innerFill: 'solid', innerCount: 3 },
        reason: 'Tepat: melengkapi bentuk luar persegi pada baris 3, isian luar polos, simbol belah ketupat, dan 3 elemen.'
      },
      {
        id: 'E',
        text: 'Persegi polos dengan 3 tanda silang hitam di dalamnya',
        score: 0,
        visualTile: { outer: 'square', outerFill: 'none', innerShape: 'cross', innerFill: 'solid', innerCount: 3 },
        reason: 'Tanda silang milik baris 1, sedangkan baris 3 memakai belah ketupat.'
      }
    ],
    explanation:
      'Cara Cepat: Cek satu per satu dari baris 3 — bentuk luar yang belum muncul adalah persegi (coret C), polos bukan arsir (coret A), simbol belah ketupat (coret E), dan kolom 3 = 3 buah (coret B). Penjelasan Sederhana: Anggap tiap baris seperti set piring lengkap isi segitiga, persegi, dan lingkaran; baris bawah baru punya lingkaran dan segitiga, jadi pasti kurang persegi polos isi 3 belah ketupat hitam (D).',
    tip: 'Trik Matriks 3×3: Cek bentuk luar yang "belum muncul" di baris 3, langsung buang 3 opsi dalam 5 detik.'
  },
  {
    code: 'CAT27-TIU-FIG5',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TIU Figural Serial · Rotasi 45° + Pergantian Arsiran Setengah (CAT 2027)',
    regulationRef: 'Prediksi TIU Figural Spasial CAT BKN 2027',
    difficulty: 'HOTS',
    stem: 'Amati perubahan orientasi rotasi dan posisi titik pada deret 4 gambar berikut. Tentukan gambar kelima yang paling tepat:',
    visual: {
      kind: 'sequence',
      caption: 'Perhatikan sudut putar bangun setengah-hitam (+90° tiap langkah) dan posisi titik putih.',
      tiles: [
        { outer: 'circle', outerFill: 'half-left', outerRotate: 0, dotPos: 'top', dotFill: 'hollow' },
        { outer: 'circle', outerFill: 'half-left', outerRotate: 90, dotPos: 'right', dotFill: 'hollow' },
        { outer: 'circle', outerFill: 'half-left', outerRotate: 180, dotPos: 'bottom', dotFill: 'hollow' },
        { outer: 'circle', outerFill: 'half-left', outerRotate: 270, dotPos: 'left', dotFill: 'hollow' },
        { isUnknown: true }
      ]
    },
    options: [
      {
        id: 'A',
        text: 'Setengah kiri hitam (0°) dengan titik putih di atas',
        score: 5,
        visualTile: { outer: 'circle', outerFill: 'half-left', outerRotate: 0, dotPos: 'top', dotFill: 'hollow' },
        reason: 'Tepat: rotasi +90° searah jarum jam membawa setengah-bawah (270°) kembali ke setengah-kiri (0°) dan titik putih dari kiri kembali ke atas.'
      },
      {
        id: 'B',
        text: 'Setengah kanan hitam (180°) dengan titik putih di atas',
        score: 0,
        visualTile: { outer: 'circle', outerFill: 'half-left', outerRotate: 180, dotPos: 'top', dotFill: 'hollow' },
        reason: 'Bagian hitam terbalik ke kanan, bukan ke kiri.'
      },
      {
        id: 'C',
        text: 'Setengah kiri hitam (0°) dengan titik hitam penuh di atas',
        score: 0,
        visualTile: { outer: 'circle', outerFill: 'half-left', outerRotate: 0, dotPos: 'top', dotFill: 'solid' },
        reason: 'Titik seharusnya tetap putih (hollow), bukan berubah hitam.'
      },
      {
        id: 'D',
        text: 'Setengah atas hitam (90°) dengan titik putih di kanan',
        score: 0,
        visualTile: { outer: 'circle', outerFill: 'half-left', outerRotate: 90, dotPos: 'right', dotFill: 'hollow' },
        reason: 'Ini adalah posisi kotak ke-2, bukan kotak ke-5.'
      },
      {
        id: 'E',
        text: 'Setengah kiri hitam (0°) dengan titik putih di bawah',
        score: 0,
        visualTile: { outer: 'circle', outerFill: 'half-left', outerRotate: 0, dotPos: 'bottom', dotFill: 'hollow' },
        reason: 'Titik putih seharusnya naik ke atas (searah jarum jam dari kiri).'
      }
    ],
    explanation:
      'Kunci A. Lingkaran setengah-hitam berputar 90° searah jarum jam pada setiap langkah: kiri (0°) → atas (90°) → kanan (180°) → bawah (270°) → kembali kiri (0°). Titik putih ikut berputar 90° searah jarum jam: atas → kanan → bawah → kiri → kembali atas.',
    tip: 'Trik Siklus 4 Langkah: Jika pola rotasi adalah +90° (seperempat putaran), maka gambar ke-5 SELALU identik 100% dengan gambar ke-1!'
  },
  {
    code: 'CAT26-TIU-IND1',
    category: 'TIU',
    subTrack: 'TIU',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    topic: 'TIU Verbal · Penalaran Induktif Data Layanan (Kisi-Kisi Terbaru 2025–2026)',
    regulationRef: 'Pembaruan Kisi-Kisi TIU Penalaran Induktif CAT BKN 2025–2026',
    difficulty: 'Sedang',
    stem: 'Data triwulan I menunjukkan 3 dari 4 kantor layanan yang menerapkan antrean daring mengalami penurunan waktu tunggu rata-rata sebesar 42%, sedangkan satu kantor yang tetap memakai antrean kertas masih mencatat waktu tunggu di atas 60 menit. Kesimpulan induktif yang PALING DIDUKUNG oleh data tersebut adalah ...',
    options: [
      {
        id: 'A',
        text: 'Antrean daring pasti menghapus seluruh keluhan masyarakat di semua instansi pemerintah daerah.',
        score: 0,
        reason: 'Terlalu ekstrem ("pasti", "seluruh", "semua") — tidak didukung data.'
      },
      {
        id: 'B',
        text: 'Antrean daring cenderung mempercepat waktu tunggu di sebagian besar kantor.',
        score: 5,
        reason: 'Tepat: proporsional, berbasis bukti data (3 dari 4 unit), dan tidak melebih-lebihkan generalisasi.'
      },
      {
        id: 'C',
        text: 'Pegawai kantor berantrean kertas terbukti kurang disiplin saat melayani warga.',
        score: 0,
        reason: 'Asumsi di luar data; data tidak menyebut kedisiplinan pegawai.'
      },
      {
        id: 'D',
        text: 'Satu kantor yang belum menurun pasti mengalami gangguan jaringan listrik.',
        score: 0,
        reason: 'Menebak penyebab tanpa bukti dalam teks.'
      },
      {
        id: 'E',
        text: 'Seluruh kantor berantrean kertas wajib segera ditutup secara permanen sekarang.',
        score: 0,
        reason: 'Opini normatif, bukan kesimpulan induktif.'
      }
    ],
    explanation:
      'Cara Cepat: Penalaran induktif → coret kata mutlak ("pasti", "seluruh", "wajib"), pilih yang terukur ("cenderung", "sebagian besar"). Penjelasan Sederhana: Dari 4 kantor, 3 membaik dan 1 belum; jadi kita cuma boleh bilang "cenderung mempercepat di sebagian besar kantor" (B). Opsi A kalah karena berlebihan menyebut "seluruh keluhan hilang".',
    tip: 'Trik 5 detik Penalaran Induktif: Coret semua opsi yang mengandung kata mutlak ("pasti", "seluruh", "harus", "terbukti") jika data hanya berupa sampel. Pilih kalimat yang terukur dan setia pada data.'
  },
  {
    code: 'CAT26-TWK-01',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2026',
    topic: 'TWK Bahasa Indonesia (EYD V) · Kalimat Efektif & Kata Baku (CAT 2025–2026)',
    regulationRef: 'FR TWK Bahasa Indonesia EYD V CAT BKN 2025–2026',
    difficulty: 'Sedang',
    stem: 'Manakah di antara kalimat laporan kedinasan berikut yang seluruh kata bakunya sesuai KBBI dan struktur kalimatnya PALING EFEKTIF menurut EYD Edisi V?',
    options: [
      {
        id: 'A',
        text: 'Bagi para seluruh peserta seleksi diharap menyerahkan dokumen asli guna untuk verifikasi administrasi.',
        score: 0,
        reason: 'Pleonastis ganda ("para seluruh", "guna untuk") dan subjek hilang karena diawali preposisi "Bagi".'
      },
      {
        id: 'B',
        text: 'Tim audit telah melakukan analisa terhadap kwalitas layanan publik secara obyektif.',
        score: 0,
        reason: 'Tiga kata tidak baku: analisa (analisis), kwalitas (kualitas), obyektif (objektif).'
      },
      {
        id: 'C',
        text: 'Seluruh peserta seleksi wajib menyerahkan dokumen asli untuk verifikasi administrasi secara objektif.',
        score: 5,
        reason: 'Tepat: subjek jelas, tidak pleonastis, dan seluruh kata baku sesuai KBBI & EYD V.'
      },
      {
        id: 'D',
        text: 'Dalam rapat koordinasi kemarin membahas jadwal sosialisasi sistem merit nasional.',
        score: 0,
        reason: 'Tidak memiliki subjek karena frasa awal didahului preposisi "Dalam".'
      },
      {
        id: 'E',
        text: 'Penggunaan tekhnologi digital dapat merubah praktek birokrasi menjadi lebih efesien.',
        score: 0,
        reason: 'Empat kata tidak baku: tekhnologi (teknologi), merubah (mengubah), praktek (praktik), efesien (efisien).'
      }
    ],
    explanation:
      'Kunci C. Ciri kalimat efektif SKD TWK: (1) Subjek tidak boleh didahului kata depan ("Bagi...", "Dalam..."); (2) Tidak ada pemborosan kata ("para seluruh", "guna untuk"); (3) Kata baku KBBI: analisis, kualitas, objektif, teknologi, mengubah, praktik, efisien.',
    tip: 'Scan 4 detik TWK Bahasa Indonesia: Langsung coret kalimat yang diawali "Bagi/Dalam/Untuk..." tanpa koma subjek, lalu coret kata tidak baku jebakan (analisa, praktek, merubah, kwalitas).'
  },
  {
    code: 'CAT27-TWK-02',
    category: 'TWK',
    subTrack: 'TWK',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TWK Empat Konsensus Kebangsaan · Integritas & Netralitas ASN (CAT 2026–2027)',
    regulationRef: 'UU No. 20/2023 Pasal 2 & FR TWK Integritas-Netralitas 2026–2027',
    difficulty: 'Sedang',
    stem: 'Menjelang pemilihan kepala daerah, seorang teman kuliah mengajak Anda—sebagai ASN aktif—untuk ikut membagikan poster kampanye digital calon tertentu di grup alumni dan akun media sosial pribadi di luar jam kerja. Tindakan yang paling mencerminkan asas netralitas dan integritas ASN adalah ...',
    options: [
      {
        id: 'A',
        text: 'Membagikan poster tersebut di grup alumni tertutup di luar jam dinas.',
        score: 0,
        reason: 'Larangan keberpihakan ASN berlaku 24 jam termasuk di media sosial dan grup daring.'
      },
      {
        id: 'B',
        text: 'Menekan tombol suka tanpa membagikan ulang agar tetap menghargai pertemanan.',
        score: 0,
        reason: 'Memberi tanda suka/komentar dukungan pada akun paslon termasuk pelanggaran netralitas ASN.'
      },
      {
        id: 'C',
        text: 'Menolak santun sambil menjelaskan netralitas ASN dan tetap bersikap profesional.',
        score: 5,
        reason: 'Tepat: tegas menjaga asas netralitas UU ASN 20/2023 tanpa merusak etika pergaulan sosial.'
      },
      {
        id: 'D',
        text: 'Menggunakan akun media sosial anonim agar identitas ASN tidak diketahui.',
        score: 0,
        reason: 'Melanggar integritas dan tetap termasuk keberpihakan politik praktis.'
      },
      {
        id: 'E',
        text: 'Memblokir kontak teman kuliah lalu melaporkannya ke media massa lokal.',
        score: 0,
        reason: 'Reaktif berlebihan padahal penolakan tegas nan santun sudah memadai.'
      }
    ],
    explanation:
      'Cara Cepat: Netralitas ASN berlaku 24 jam—like, share, komentar dukung, atau akun anonim semuanya dilarang. Penjelasan Sederhana: Cukup tolak baik-baik dan jelaskan aturan ASN tanpa memutus pertemanan (C). Opsi B adalah jebakan paling sering karena dikira "cuma tekan like".',
    tip: 'Pola TWK Netralitas: Like, share, komen dukung, atau pakai akun anonim = SEMUA DILARANG. Pilih menolak santun + tetap profesional.'
  },
  {
    code: 'CAT27-TKP-01',
    category: 'TKP',
    subTrack: 'TKP',
    examTrack: 'CPNS',
    testTrack: 'CPNS_UMUM',
    examEdition: '2027',
    topic: 'TKP Adaptasi TIK · Keamanan Siber & Integrasi Layanan INA Digital (CAT 2026–2027)',
    regulationRef: 'Kisi-Kisi TKP Adaptasi TIK & Keamanan Siber CAT BKN 2026–2027',
    difficulty: 'Sedang',
    stem: 'Anda menerima pesan berantai yang mengatasnamakan admin sistem kepegawaian nasional berisi tautan "Pemutakhiran Data Gaji ASN 2027" dan meminta Anda segera memasukkan NIP serta kata sandi akun SSO instansi dalam 30 menit. Langkah paling tepat adalah ...',
    options: [
      {
        id: 'A',
        text: 'Mengabaikan pesan itu dan menghapusnya tanpa memberi tahu rekan kerja.',
        score: 4,
        reason: 'Skor 4: Aman secara pribadi, tetapi belum melindungi rekan lain dari potensi serangan.'
      },
      {
        id: 'B',
        text: 'Membuka tautannya di ponsel pribadi sekadar memastikan tampilannya asli.',
        score: 2,
        reason: 'Skor 2: Mengeklik tautan phishing berisiko mengunduh malware/pencurian sesi.'
      },
      {
        id: 'C',
        text: 'Meneruskan pesan tersebut ke grup kantor sambil menanyakan keaslian tautannya.',
        score: 3,
        reason: 'Skor 3: Niat memverifikasi baik, namun meneruskan tautan aktif berisiko diklik rekan lain.'
      },
      {
        id: 'D',
        text: 'Menahan klik, konfirmasi resmi ke unit TIK, dan ingatkan rekan kerja.',
        score: 5,
        reason: 'Skor 5: Paham keamanan siber, melakukan verifikasi resmi, dan melindungi ekosistem kerja instansi.'
      },
      {
        id: 'E',
        text: 'Segera mengisi NIP dan kata sandi sebelum batas waktu berakhir.',
        score: 1,
        reason: 'Skor 1: Terjebak social engineering/phishing dan membahayakan sistem instansi.'
      }
    ],
    explanation:
      'Cara Cepat: Pesan mendesak minta sandi/NIP → jangan klik + cek unit TIK + ingatkan tim. Penjelasan Sederhana: Ibarat orang asing mengetuk pintu minta kunci rumah, kita pastikan dulu ke satpam resmi lalu beri tahu tetangga supaya waspada (D). Opsi A kalah tipis karena diam saja tidak melindungi rekan lain.',
    tip: 'Pola Skor 5 TKP Siber: Jangan klik + Verifikasi kanal resmi TIK + Edukasi/peringatkan tim. Jangan pernah teruskan tautan aktifnya ke grup!'
  },

  // ============================================================================
  // 2. PPPK GURU — DEEP LEARNING, UbD, STUDENT AGENCY, MANAJERIAL & WAWANCARA (2025–2027)
  // ============================================================================
  {
    code: 'CAT26-GURU-01',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    topic: 'SJT Teknis Guru · Pembelajaran Mendalam (Deep Learning: Mindful, Meaningful, Joyful)',
    regulationRef: 'Kebijakan Pembelajaran Mendalam Kemendikdasmen & FR PPPK Guru 2025–2026',
    difficulty: 'HOTS',
    stem: 'Saat mengajarkan topik perubahan iklim pada siswa SMP, sebagian besar siswa hanya menghafal definisi dari buku teks tanpa memahami dampaknya bagi lingkungan sekitar. Untuk menerapkan prinsip Pembelajaran Mendalam (Deep Learning: berkesadaran, bermakna, dan menggembirakan), rancangan belajar terbaik adalah ...',
    options: [
      {
        id: 'A',
        text: 'Meminta siswa merangkum ulang seluruh bab iklim dan menambah kuis hafalan istilah mingguan.',
        score: 1,
        reason: 'Skor 1: Masih sebatas surface learning (hafalan dangkal).'
      },
      {
        id: 'B',
        text: 'Menayangkan video dokumenter iklim satu jam penuh lalu meminta ringkasan singkat tertulis.',
        score: 3,
        reason: 'Skor 3: Lebih visual, tetapi belum membangun inkuiri aktif dan transfer ke konteks nyata.'
      },
      {
        id: 'C',
        text: 'Mengadakan tebak kata iklim supaya suasana ramai tanpa mengaitkannya dengan pemecahan masalah.',
        score: 2,
        reason: 'Skor 2: Hanya mengejar aspek hiburan (joyful semu) tanpa kedalaman konsep (meaningful).'
      },
      {
        id: 'D',
        text: 'Membagikan studi kasus pemanasan global untuk diskusi kelompok dan dinilai lewat tes uraian.',
        score: 4,
        reason: 'Skor 4: Sudah mendorong diskusi bermakna, namun belum sekuat penyelidikan kontekstual dan aksi nyata siswa.'
      },
      {
        id: 'E',
        text: 'Mengajak siswa mengamati sekolah, mengolah data, dan mempresentasikan aksi hemat energi.',
        score: 5,
        reason: 'Skor 5: Mengintegrasikan kesadaran kontekstual (mindful), kebermaknaan hidup nyata (meaningful), kolaborasi kritis, dan pengalaman belajar menggembirakan (joyful).'
      }
    ],
    explanation:
      'Cara Cepat: Deep Learning = Konteks Nyata + Olah Data/Kolaborasi + Aksi Refleksi. Penjelasan Sederhana: Anak lebih paham iklim jika langsung melihat sampah dan panas di halaman sekolah lalu membuat solusi nyata dibanding menghafal buku (E). Opsi D kalah tipis karena masih sebatas teks di atas meja.',
    tip: 'Kunci SJT Deep Learning Guru: Cari opsi yang memuat Konteks Nyata + Kolaborasi/Inkuiri + Aksi/Refleksi murid. Hindari opsi hafalan murni atau game tanpa makna konsep.'
  },
  {
    code: 'CAT26-GURU-02',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    topic: 'SJT Teknis Guru · Understanding by Design (UbD / Backward Design)',
    regulationRef: 'FR PPG & PPPK Guru 2025–2026 · Kerangka UbD',
    difficulty: 'Sedang',
    stem: 'Anda diminta menyusun modul ajar semester baru menggunakan pendekatan Understanding by Design (UbD / alur mundur). Urutan langkah perancangan pembelajaran yang PALING TEPAT adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menentukan tujuan pembelajaran dan pemahaman bermakna terlebih dahulu → merancang bukti/asesmen pencapaian → baru menyusun rangkaian kegiatan belajar.',
        score: 5,
        reason: 'Skor 5: Tepat 100% sesuai 3 tahap Backward Design UbD (Desired Results → Assessment Evidence → Learning Plan).'
      },
      {
        id: 'B',
        text: 'Memilih permainan dan media ajar yang menarik dulu → menyusun langkah kegiatan → baru membuat soal ulangan di akhir.',
        score: 1,
        reason: 'Skor 1: Aktivitas tidak terarah pada bukti capaian tujuan.'
      },
      {
        id: 'C',
        text: 'Menyusun soal ujian akhir semester terlebih dahulu tanpa merumuskan tujuan pembelajaran, lalu langsung mengajar sesuai soal.',
        score: 2,
        reason: 'Skor 2: Teaching to the test, melewatkan tahap perumusan tujuan bermakna.'
      },
      {
        id: 'D',
        text: 'Menentukan tujuan pembelajaran → langsung membuat kegiatan belajar harian → merancang rubrik asesmen setelah bab selesai.',
        score: 3,
        reason: 'Skor 3: Masih memakai alur tradisional (forward design), bukan alur mundur UbD.'
      },
      {
        id: 'E',
        text: 'Menentukan tujuan pembelajaran dan buku teks utama → menyusun kegiatan → menyesuaikan asesmen dengan ketersediaan waktu.',
        score: 4,
        reason: 'Skor 4: Terstruktur, tetapi pada UbD rancangan bukti asesmen harus ditetapkan SEBELUM merancang aktivitas belajar.'
      }
    ],
    explanation:
      'Skor 5 adalah opsi A. Inti Understanding by Design (UbD / Backward Design) yang sangat sering muncul pada FR PPPK Guru 2025–2026 adalah 3 urutan baku: (1) Menentukan Tujuan/Capaian, (2) Menentukan Asesmen/Bukti Ketercapaian, (3) Merancang Aktivitas Pembelajaran.',
    tip: 'Hafalan 3 detik UbD: TUJUAN → ASESMEN → AKTIVITAS (ingat: Asesmen diletakkan di TENGAH, sebelum aktivitas!).'
  },
  {
    code: 'CAT26-GURU-03',
    category: 'TKP',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2026',
    topic: 'SJT Teknis Guru · Student Agency (Voice, Choice, Ownership)',
    regulationRef: 'FR PPPK Guru 2025–2026 · Kepemimpinan Murid',
    difficulty: 'Sedang',
    stem: 'Untuk menumbuhkan kepemimpinan murid (student agency) pada proyek literasi kelas, langkah guru yang paling tepat menerapkan unsur suara (voice), pilihan (choice), dan kepemilikan (ownership) adalah ...',
    options: [
      {
        id: 'A',
        text: 'Menyerahkan proyek kepada siswa tanpa rubrik, bimbingan guru, atau tenggat.',
        score: 2,
        reason: 'Skor 2: Melepas kendali pedagogis bukan student agency.'
      },
      {
        id: 'B',
        text: 'Menentukan sendiri topik, format poster, dan warna agar seragam.',
        score: 1,
        reason: 'Skor 1: Teacher-centered penuh, menutup ruang suara dan pilihan murid.'
      },
      {
        id: 'C',
        text: 'Membebaskan pemilihan kelompok namun topik dan format ditetapkan guru.',
        score: 3,
        reason: 'Skor 3: Hanya memberi sedikit pilihan teknis, belum membangun kepemilikan belajar.'
      },
      {
        id: 'D',
        text: 'Meminta siswa memilih tema proyek, format karya, dan merefleksikan targetnya.',
        score: 5,
        reason: 'Skor 5: Memenuhi ketiga pilar student agency: Voice (tema), Choice (format karya), dan Ownership (target & refleksi).'
      },
      {
        id: 'E',
        text: 'Meminta siswa memilih satu topik guru lalu menulis laporan.',
        score: 4,
        reason: 'Skor 4: Sudah memberi pilihan topik, namun belum memfasilitasi suara gagasan dan format produk beragam.'
      }
    ],
    explanation:
      'Cara Cepat: Student Agency wajib lengkap 3 kata: Voice (tema) + Choice (format) + Ownership (refleksi target). Penjelasan Sederhana: Guru bukan melepas kelas seenaknya (A), melainkan memberi pilihan terarah agar anak merasa memiliki karyanya (D). Opsi E kalah karena format produk masih dikunci guru.',
    tip: 'Pola Skor 5 Student Agency: Diskusi ide (Voice) + Pilihan produk (Choice) + Refleksi/pantau target dibimbing guru (Ownership).'
  },
  {
    code: 'CAT27-GURU-04',
    category: 'TKP',
    subTrack: 'MANAJERIAL',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    topic: 'Manajerial Guru · Mengelola Perubahan & Pendampingan Digital Sekolah (CAT 2026–2027)',
    regulationRef: 'PermenPANRB No. 38/2017 & FR Manajerial PPPK Guru 2026–2027',
    difficulty: 'Sedang',
    stem: 'Sekolah Anda mulai menerapkan platform digital baru untuk pengelolaan e-Kinerja dan pelaporan perangkat ajar. Beberapa guru senior mengeluh kesulitan dan khawatir terlambat unggah sebelum tenggat dinas. Sikap manajerial terbaik Anda adalah ...',
    options: [
      {
        id: 'A',
        text: 'Meminta akun dan sandi guru senior lalu mengunggah dokumen mereka.',
        score: 2,
        reason: 'Skor 2: Melanggar keamanan akun dan tidak memberdayakan kompetensi guru.'
      },
      {
        id: 'B',
        text: 'Mengusulkan ke kepala sekolah agar guru senior dibebaskan laporan digital.',
        score: 1,
        reason: 'Skor 1: Menghindari perubahan dan melanggar ketentuan standar dinas.'
      },
      {
        id: 'C',
        text: 'Mempelajari platform lalu mendampingi guru senior praktik hingga mandiri mengunggah.',
        score: 5,
        reason: 'Skor 5: Kompetensi Mengelola Perubahan + Pengembangan Orang Lain + Kolaborasi — memberdayakan agar mandiri, bukan menggantikan.'
      },
      {
        id: 'D',
        text: 'Mengirimkan tautan video tutorial lalu fokus menyelesaikan laporan pribadi.',
        score: 3,
        reason: 'Skor 3: Membantu pasif, belum cukup bagi rekan yang butuh pendampingan praktik.'
      },
      {
        id: 'E',
        text: 'Membantu guru senior yang bertanya setelah tugas pribadi saya selesai.',
        score: 4,
        reason: 'Skor 4: Baik dan suportif, namun kurang proaktif dibanding menginisiasi pendampingan bersama.'
      }
    ],
    explanation:
      'Cara Cepat: Rekan senior kesulitan aplikasi → kuasai dulu lalu dampingi sampai mandiri. Penjelasan Sederhana: Jangan pernah meminta kata sandi orang lain (A), tetapi ajari pelan-pelan supaya semua bisa tepat waktu dan aman (C). Opsi E kalah karena pasif menunggu ditanya.',
    tip: 'Pola Skor 5 Manajerial Digital: Kuasai dulu → Inisiasi pendampingan → Buat rekan MANDIRI (jangan ambil alih akun/kerjakan untuk mereka).'
  },
  {
    code: 'CAT27-GURU-05',
    category: 'TKP',
    subTrack: 'WAWANCARA',
    examTrack: 'PPPK',
    testTrack: 'PPPK_GURU',
    examEdition: '2027',
    topic: 'Wawancara Guru · Integritas Penilaian & Penolakan KKN (CAT 2026–2027)',
    regulationRef: 'FR Wawancara CAT BKN PPPK Guru 2025–2027',
    difficulty: 'Sedang',
    stem: 'Menjelang pembagian rapor kenaikan kelas, seorang wali murid yang juga tokoh berpengaruh di daerah meminta Anda menaikkan nilai anaknya agar lolos jalur prestasi sambil menawarkan bingkisan bernilai tinggi. Bagaimana respons Anda?',
    options: [
      {
        id: 'A',
        text: 'Menolak bingkisan tetapi menaikkan sedikit nilai demi hubungan baik.',
        score: 2,
        reason: 'Skor 2: Tetap melanggar integritas dan keadilan penilaian.'
      },
      {
        id: 'B',
        text: 'Menerima bingkisan hormat lalu menyerahkan keputusan ke kepala sekolah.',
        score: 1,
        reason: 'Skor 1: Menerima gratifikasi dan melepas tanggung jawab integritas.'
      },
      {
        id: 'C',
        text: 'Menolak permintaan dengan nada keras di depan wali murid.',
        score: 3,
        reason: 'Skor 3: Berintegritas, tetapi melanggar etika komunikasi santun.'
      },
      {
        id: 'D',
        text: 'Menolak bingkisan singkat tanpa membuka catatan kemajuan belajar siswa.',
        score: 4,
        reason: 'Skor 4: Integritas terjaga, namun kurang transparan dan edukatif bagi orang tua.'
      },
      {
        id: 'E',
        text: 'Menolak bingkisan santun, tunjukkan bukti objektif, dan tawarkan remedial resmi.',
        score: 5,
        reason: 'Skor 5: Menjaga integritas anti-KKN secara tegas namun tetap komunikatif, objektif, dan solutif sesuai prosedur.'
      }
    ],
    explanation:
      'Cara Cepat: Anti-KKN rapor = Tolak santun + Bukti data + Remedial resmi. Penjelasan Sederhana: Kita tidak menerima hadiah, tidak marah-marah, tetapi membuka nilai asli dan jalan perbaikan resmi yang adil (E). Opsi D kalah tipis karena tidak menunjukkan bukti objektif kepada orang tua.',
    tip: 'Kunci Skor 5 Wawancara: Tolak gratifikasi tegas & santun + Tunjukkan data objektif + Tawarkan solusi sesuai prosedur resmi.'
  },

  // ============================================================================
  // 3. PPPK NAKES — ILP PUSKESMAS, UU 17/2023, PP 28/2024, IKP, TRIASE, SATUSEHAT
  // ============================================================================
  {
    code: 'CAT26-NAKES-01',
    category: 'TIU',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    topic: 'Teknis Nakes · Integrasi Layanan Primer (ILP) 5 Klaster Puskesmas (CAT 2025–2026)',
    regulationRef: 'Kepmenkes No. HK.01.07/MENKES/2015/2023 & FR PPPK Nakes 2025–2026',
    difficulty: 'Standar',
    stem: 'Dalam transformasi Integrasi Layanan Primer (ILP) di Puskesmas yang berbasis siklus hidup, pelayanan kesehatan bagi kelompok usia dewasa dan lanjut usia (lansia) dikelola di bawah klaster ...',
    options: [
      { id: 'A', text: 'Klaster 1 (Manajemen Utama)', score: 0, reason: 'Klaster 1 mengelola ketatausahaan, SDM, sarana, dan manajemen mutu.' },
      { id: 'B', text: 'Klaster 2 (Ibu dan Anak)', score: 0, reason: 'Klaster 2 melayani ibu hamil, bersalin, nifas, bayi, balita, usia sekolah & remaja.' },
      { id: 'C', text: 'Klaster 3 (Dewasa dan Lansia)', score: 5, reason: 'Tepat: Klaster 3 ILP melayani seluruh siklus usia produktif/dewasa dan lansia termasuk skrining PTM.' },
      { id: 'D', text: 'Klaster 4 (Penyakit Menular)', score: 0, reason: 'Klaster 4 fokus pada surveilans, pencegahan, dan pengendalian penyakit menular serta kesling.' },
      { id: 'E', text: 'Lintas Klaster (IGD & Farmasi)', score: 0, reason: 'Lintas klaster mencakup IGD, kefarmasian, laboratorium, dan rawat inap.' }
    ],
    explanation:
      'Cara Cepat: Urutkan usia manusia — 1 Manajemen, 2 Ibu-Anak-Remaja, 3 Dewasa-Lansia, 4 Menular, Lintas IGD/Lab/Farmasi. Penjelasan Sederhana: Karena urutannya mengikuti umur dari bayi (2) lalu dewasa-lansia (3), dewasa dan lansia pasti di Klaster 3 (C). Opsi B sering mengecoh karena dikira lansia gabung keluarga.',
    tip: 'Hafalan Kilat 5 Klaster ILP: 1-Manajemen, 2-Ibu/Anak, 3-Dewasa/Lansia, 4-Menular, Lintas-IGD/Lab/Farmasi.'
  },
  {
    code: 'CAT26-NAKES-02',
    category: 'TIU',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    topic: 'Teknis Nakes · UU Kesehatan No. 17/2023 & PP No. 28/2024 (Kewajiban Pasien)',
    regulationRef: 'UU No. 17/2023 Pasal 277 & PP No. 28/2024 · FR Nakes 2025–2026',
    difficulty: 'Standar',
    stem: 'Berdasarkan Pasal 277 UU No. 17 Tahun 2023 tentang Kesehatan, manakah yang termasuk KEWAJIBAN pasien saat menerima pelayanan kesehatan di fasilitas pelayanan kesehatan?',
    options: [
      { id: 'A', text: 'Menentukan sendiri jenis antibiotik yang wajib diresepkan oleh dokter pemeriksa.', score: 0, reason: 'Bukan kewajiban maupun hak menentukan terapi medis sepihak.' },
      { id: 'B', text: 'Memberi info kesehatan jujur serta mematuhi nasihat tenaga kesehatan.', score: 5, reason: 'Tepat: Pasal 277 UU 17/2023 mewajibkan pasien memberi informasi kesehatan lengkap-jujur dan mematuhi nasihat tenaga medis/nakes.' },
      { id: 'C', text: 'Memperoleh informasi kondisi kesehatan dan tindakan medis yang akan dijalani.', score: 0, reason: 'Ini adalah HAK pasien (Pasal 276), bukan kewajiban.' },
      { id: 'D', text: 'Menolak atau menyetujui tindakan medis setelah menerima penjelasan dokter.', score: 0, reason: 'Ini adalah HAK pasien (Pasal 276), bukan kewajiban.' },
      { id: 'E', text: 'Mendapatkan kerahasiaan isi rekam medis pribadi dari pihak tidak berwenang.', score: 0, reason: 'Ini adalah HAK pasien, bukan kewajiban.' }
    ],
    explanation:
      'Cara Cepat: Hak = menerima/memilih/menolak; Kewajiban = memberi info jujur + patuh aturan. Penjelasan Sederhana: Saat sakit, pasien wajib cerita keluhan apa adanya supaya obatnya pas (B). Opsi C, D, dan E adalah hak pasien menurut Pasal 276.',
    tip: 'Trik 4 detik UU 17/2023: Hak = MENDAPAT/MEMILIH/MENOLAK. Kewajiban = MEMBERI INFO JUJUR + MEMATUHI NASIHAT & ATURAN FASYANKES.'
  },
  {
    code: 'CAT26-NAKES-03',
    category: 'TIU',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2026',
    topic: 'Teknis Nakes · Klasifikasi Insiden Keselamatan Pasien (KNC, KTC, KTD, Sentinel)',
    regulationRef: 'Permenkes No. 11/2017 & FR PPPK Nakes 2025–2026',
    difficulty: 'Sedang',
    stem: 'Seorang perawat hendak memberikan obat antihipertensi dosis ganda karena salah membaca label, namun sebelum obat diminum oleh pasien, perawat lain segera menyadari kesalahan tersebut dan menghentikannya. Berdasarkan Permenkes No. 11 Tahun 2017, insiden ini dikategorikan sebagai ...',
    options: [
      { id: 'A', text: 'Kejadian Potensial Cedera (KPC)', score: 0, reason: 'KPC baru berupa kondisi berisiko (misal lantai licin/alat rusak), belum terjadi tindakan keliru.' },
      { id: 'B', text: 'Kejadian Nyaris Cedera (KNC)', score: 5, reason: 'Tepat: kesalahan sudah terjadi tetapi BELUM sampai terpapar ke pasien karena berhasil dicegah tepat waktu.' },
      { id: 'C', text: 'Kejadian Tidak Cedera (KTC)', score: 0, reason: 'Pada KTC, obat/tindakan salah SUDAH terpapar ke pasien, tetapi pasien tidak mengalami cedera.' },
      { id: 'D', text: 'Kejadian Tidak Diharapkan (KTD)', score: 0, reason: 'Pada KTD, kesalahan sudah terpapar dan MENIMBULKAN cedera pada pasien.' },
      { id: 'E', text: 'Kejadian Sentinel', score: 0, reason: 'Sentinel adalah KTD berat yang menyebabkan kematian, cedera permanen, atau cedera berat tak terduga.' }
    ],
    explanation:
      'Kunci B (KNC). Pembedaan 4 level IKP yang wajib dikuasai Nakes: KPC = baru potensi kondisi; KNC = salah tapi BELUM kena pasien; KTC = SUDAH kena pasien tapi TIDAK cedera; KTD = SUDAH kena pasien dan CEDERA; Sentinel = kematian/cedera permanen.',
    tip: 'Hafalan Kilat IKP: Belum kena pasien = KNC; Sudah kena tapi aman = KTC; Kena & cedera = KTD; Meninggal/cacat permanen = Sentinel.'
  },
  {
    code: 'CAT27-NAKES-04',
    category: 'TIU',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    topic: 'Teknis Nakes · Triase Kegawatdaruratan IGD (Prioritas Warna START/ESI)',
    regulationRef: 'SOP Triase Kegawatdaruratan Kemenkes & FR Nakes 2026–2027',
    difficulty: 'Standar',
    stem: 'Saat terjadi kecelakaan bus massal, empat korban tiba bersamaan di IGD: (1) Korban luka lecet di lengan, berjalan mandiri; (2) Korban fraktur tertutup tungkai, sadar penuh, tanda vital stabil; (3) Korban sesak napas berat, frekuensi napas 34×/menit, akral dingin, perdarahan masif paha; (4) Korban tanpa denyut nadi dan tidak bernapas setelah pembebasan jalan napas. Korban yang masuk kategori TRIASE MERAH (Prioritas I / Immediate) adalah ...',
    options: [
      { id: 'A', text: 'Korban (1) — luka lecet ringan dan bisa berjalan mandiri sendiri', score: 0, reason: 'Kategori HIJAU (Delayed/minor).' },
      { id: 'B', text: 'Korban (2) — fraktur tertutup dengan tanda vital masih stabil', score: 0, reason: 'Kategori KUNING (Urgent, dapat menunggu sebentar).' },
      { id: 'C', text: 'Korban (3) — sesak berat, akral dingin, dan perdarahan masif', score: 5, reason: 'Tepat: mengancam nyawa segera (gangguan Airway/Breathing/Circulation) namun masih bisa diselamatkan → MERAH.' },
      { id: 'D', text: 'Korban (4) — henti napas dan nadi pada bencana massal', score: 0, reason: 'Pada triase bencana massal START, korban tanpa napas setelah reposisi jalan napas masuk kategori HITAM.' },
      { id: 'E', text: 'Korban (2) dan (3) ditangani bersamaan sebagai prioritas pertama', score: 0, reason: 'Korban (2) tanda vital stabil masuk Kuning, bukan Merah.' }
    ],
    explanation:
      'Cara Cepat: Triase START Merah = "30-2-Bisa" (RR > 30, CRT > 2 dtk/syok, tak ikut perintah). Penjelasan Sederhana: Korban 3 napasnya 34×/menit dan berdarah hebat namun masih bisa ditolong segera, jadi label Merah (C). Korban 4 masuk Hitam karena tidak bernapas setelah jalan napas dibuka.',
    tip: 'Patokan Cepat Triase START Merah: "30-2-Can Do" → RR > 30, CRT > 2 detik/syok, atau tidak mampu ikuti perintah sederhana = LANGSUNG MERAH!'
  },
  {
    code: 'CAT27-NAKES-05',
    category: 'TIU',
    subTrack: 'TEKNIS',
    examTrack: 'PPPK',
    testTrack: 'PPPK_NAKES',
    examEdition: '2027',
    topic: 'Teknis Nakes · STR Seumur Hidup, SIP SKP & Rekam Medis Elektronik SATUSEHAT (CAT 2027)',
    regulationRef: 'UU No. 17/2023, PP No. 28/2024 & Permenkes No. 24/2022',
    difficulty: 'Sedang',
    stem: 'Sesuai pembaruan regulasi UU No. 17 Tahun 2023 dan PP No. 28 Tahun 2024, ketentuan masa berlaku STR (Surat Tanda Registrasi) dan perpanjangan SIP (Surat Izin Praktik) bagi Tenaga Medis dan Tenaga Kesehatan adalah ...',
    options: [
      { id: 'A', text: 'STR berlaku lima tahun dan diperpanjang lewat rekomendasi organisasi profesi setiap habis.', score: 0, reason: 'Ini adalah ketentuan lama sebelum UU No. 17/2023.' },
      { id: 'B', text: 'STR berlaku seumur hidup; SIP berlaku lima tahun berbasis kecukupan SKP.', score: 5, reason: 'Tepat: Pasal 260–264 UU 17/2023 menetapkan STR seumur hidup dan SIP berlaku 5 tahun dengan pemenuhan SKP (terintegrasi Plataran Sehat / SATUSEHAT SDMK).' },
      { id: 'C', text: 'STR maupun SIP sama-sama berlaku seumur hidup tanpa perlu pembaruan kompetensi.', score: 0, reason: 'SIP tetap berlaku 5 tahun untuk menjaga mutu kompetensi melalui SKP.' },
      { id: 'D', text: 'STR dihapuskan sepenuhnya lalu diganti langsung memakai ijazah pendidikan tinggi profesi.', score: 0, reason: 'STR tetap wajib dimiliki, hanya masa berlakunya yang menjadi seumur hidup.' },
      { id: 'E', text: 'SIP berlaku dua tahun dan wajib memperbarui STR ulang di konsil.', score: 0, reason: 'Tidak sesuai UU 17/2023.' }
    ],
    explanation:
      'Cara Cepat: Ingat rumus UU 17/2023 → STR seumur hidup, SIP 5 tahun (cukup SKP). Penjelasan Sederhana: Ibarat KTP berlaku seumur hidup (STR), sementara SIM tetap diperpanjang tiap 5 tahun agar kemampuan tetap terjaga (SIP) (B). Opsi A menjebak karena memakai aturan lama sebelum 2023.',
    tip: 'Hafalan Kilat Nakes 2027: STR = Seumur Hidup · SIP = 5 Tahun (syarat SKP, tanpa rekomendasi wajib organisasi profesi).'
  },

  // ============================================================================
  // 4. PPPK NON-GURU & TEKNIS — PERPRES 46/2025 PBJ, SPBE/INA DIGITAL, UU ASN, UU PDP
  // ============================================================================
  {
    code: 'CAT26-NONGURU-01',
    category: 'TIU',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    topic: 'Teknis Pengadaan & Administrasi · Perpres No. 46 Tahun 2025 (PBJ, TKDN & PDN)',
    regulationRef: 'Perpres No. 46/2025 Perubahan Kedua atas Perpres 16/2018 tentang PBJ',
    difficulty: 'Sedang',
    stem: 'Sesuai pemutakhiran Perpres No. 46 Tahun 2025 tentang Perubahan Kedua atas Perpres No. 16 Tahun 2018 tentang Pengadaan Barang/Jasa Pemerintah, arah kebijakan utama yang diperkuat dalam pengadaan instansi pemerintah adalah ...',
    options: [
      { id: 'A', text: 'Mengutamakan produk impor selama harganya sedikit lebih murah dibanding produk dalam negeri.', score: 0, reason: 'Bertentangan dengan mandat afirmasi PDN dan TKDN.' },
      { id: 'B', text: 'Menghapus kewajiban e-Purchasing agar seluruh instansi kembali memakai tender manual berbasis kertas.', score: 0, reason: 'Bertentangan dengan transformasi pengadaan digital nasional.' },
      { id: 'C', text: 'Menyerahkan seluruh pengadaan di bawah Rp1 miliar melalui penunjukan langsung tanpa dokumentasi.', score: 0, reason: 'Melanggar prinsip transparansi dan akuntabilitas PBJ.' },
      { id: 'D', text: 'Memperkuat PDN/TKDN, katalog elektronik INAPROC, dan pengadaan cepat yang akuntabel.', score: 5, reason: 'Tepat: Perpres 46/2025 mempertegas afirmasi PDN/UMK, digitalisasi e-Purchasing, serta tata kelola pengadaan akuntabel bagi Program Hasil Terbaik Cepat (PHTC).' },
      { id: 'E', text: 'Membatasi keikutsertaan usaha mikro dan kecil pada katalog elektronik pengadaan pemerintah.', score: 0, reason: 'Justru porsi UMK dan koperasi diperkuat minimal 40%.' }
    ],
    explanation:
      'Cara Cepat: Perpres 46/2025 = PDN/TKDN + INAPROC + UMK. Penjelasan Sederhana: Belanja pemerintah diprioritaskan untuk produk lokal lewat sistem elektronik supaya cepat dan transparan (D). Opsi A salah karena justru mengutamakan barang impor.',
    tip: 'Kata Kunci Perpres 46/2025 PBJ: PDN/TKDN + UMK-Koperasi + Digitalisasi E-Katalog/INAPROC + Akuntabel.'
  },
  {
    code: 'CAT26-NONGURU-02',
    category: 'TIU',
    subTrack: 'TEKNIS',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    topic: 'Teknis Operasional · SPBE, Interoperabilitas & Portal Layanan INA Digital (CAT 2026)',
    regulationRef: 'Perpres SPBE 95/2018, Perpres 82/2023 & Transformasi INA Digital',
    difficulty: 'Sedang',
    stem: 'Tujuan utama pengembangan arsitektur SPBE dan integrasi layanan publik digital nasional (INA Digital) dalam tata kelola operasional instansi pemerintah adalah ...',
    options: [
      { id: 'A', text: 'Mewajibkan setiap bidang membuat aplikasi terpisah agar memiliki basis data sendiri.', score: 0, reason: 'Justru kebijakan baru melarang proliferasi aplikasi terpisah (silo).' },
      { id: 'B', text: 'Mengganti seluruh petugas tatap muka sehingga warga tanpa gawai tidak terlayani.', score: 0, reason: 'Pelayanan publik tetap wajib inklusif termasuk warga rentan/non-digital.' },
      { id: 'C', text: 'Mewujudkan interoperabilitas data serta layanan publik terpadu yang aman dan efisien.', score: 5, reason: 'Tepat: inti SPBE & INA Digital adalah integrasi layanan (single sign-on / interoperabilitas data), memangkas silo aplikasi.' },
      { id: 'D', text: 'Membuka seluruh data kependudukan warga untuk diunduh bebas oleh pihak swasta.', score: 0, reason: 'Melanggar UU Perlindungan Data Pribadi.' },
      { id: 'E', text: 'Menghapus penggunaan sistem kearsipan elektronik SRIKANDI pada seluruh pemerintah daerah.', score: 0, reason: 'SRIKANDI justru merupakan aplikasi umum SPBE bidang kearsipan dinamis.' }
    ],
    explanation:
      'Cara Cepat: SPBE/INA Digital = "Satu ekosistem terpadu, hentikan aplikasi terpisah". Penjelasan Sederhana: Warga tidak perlu mengisi data yang sama berulang kali di banyak aplikasi karena sistem saling terhubung dan aman (C). Opsi A justru kebalikannya (bikin silo).',
    tip: 'Kunci SPBE / INA Digital: Interoperabilitas + Layanan Terpadu + Anti-Silo Aplikasi + Aman & Inklusif.'
  },
  {
    code: 'CAT26-NONGURU-03',
    category: 'TIU',
    subTrack: 'PPPK_KE_ASN',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2026',
    topic: 'UU ASN No. 20/2023 · Sistem Merit, Kesejahteraan & Digitalisasi Manajemen ASN',
    regulationRef: 'UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara',
    difficulty: 'Standar',
    stem: 'Sesuai UU No. 20 Tahun 2023 tentang ASN, salah satu pilar utama transformasi manajemen kepegawaian yang berlaku bagi PNS maupun PPPK adalah ...',
    options: [
      { id: 'A', text: 'Penghapusan seluruh kewajiban pengembangan kompetensi bagi pegawai PPPK daerah.', score: 0, reason: 'UU 20/2023 justru menegaskan hak DAN kewajiban pengembangan kompetensi berkelanjutan bagi semua ASN (PNS & PPPK).' },
      { id: 'B', text: 'Pembukaan rekrutmen tenaga honorer baru bebas di daerah mulai 2026.', score: 0, reason: 'Pasal 65 UU 20/2023 secara tegas melarang Pejabat Pembina Kepegawaian mengangkat pegawai non-ASN baru.' },
      { id: 'C', text: 'Penempatan jabatan struktural berdasarkan kedekatan personal tanpa uji kompetensi.', score: 0, reason: 'Bertentangan dengan asas sistem merit.' },
      { id: 'D', text: 'Pemisahan nilai dasar kerja PNS dan PPPK menjadi pedoman berbeda.', score: 0, reason: 'Core values ASN BerAKHLAK berlaku tunggal bagi seluruh PNS dan PPPK.' },
      { id: 'E', text: 'Penguatan sistem merit, kesejahteraan setara, dan digitalisasi manajemen ASN.', score: 5, reason: 'Tepat: UU 20/2023 memuat 7 agenda transformasi termasuk kesejahteraan berkeadilan, penguatan sistem merit, mobilitas talenta, dan digitalisasi manajemen ASN.' }
    ],
    explanation:
      'Cara Cepat: Pilar UU ASN 20/2023 = Merit + Digital + Kesejahteraan setara PNS/PPPK. Penjelasan Sederhana: PNS dan PPPK sama-sama dinilai adil berdasarkan kemampuan lewat sistem digital, dan tidak boleh angkat honorer baru (E). Opsi B salah karena melanggar larangan Pasal 65.',
    tip: 'Pola UU ASN 20/2023: Sistem Merit + Digitalisasi Manajemen ASN + Pengembangan Kompetensi + Larangan Angkat Non-ASN Baru (Pasal 65).'
  },
  {
    code: 'CAT27-NONGURU-04',
    category: 'TIU',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    topic: 'Teknis Layanan & Data · UU PDP No. 27/2022 (Batas Notifikasi Kebocoran Data)',
    regulationRef: 'UU No. 27/2022 tentang Perlindungan Data Pribadi Pasal 46',
    difficulty: 'Sedang',
    stem: 'Apabila terjadi kegagalan pelindungan (kebocoran) data pribadi warga pada sistem layanan operasional instansi, berdasarkan Pasal 46 UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi (UU PDP), pengendali data wajib menyampaikan pemberitahuan tertulis paling lambat dalam waktu ...',
    options: [
      { id: 'A', text: '1 × 24 jam', score: 0, reason: 'Bukan batas maksimum resmi Pasal 46 UU PDP.' },
      { id: 'B', text: '3 × 24 jam', score: 5, reason: 'Tepat: Pasal 46 ayat (1) UU PDP menetapkan batas paling lambat 3 × 24 jam (72 jam) kepada subjek data dan lembaga pelindungan data pribadi.' },
      { id: 'C', text: '7 hari kerja', score: 0, reason: 'Terlalu lama; melampaui ketentuan 3 × 24 jam.' },
      { id: 'D', text: '14 hari kalender', score: 0, reason: 'Tidak sesuai UU PDP.' },
      { id: 'E', text: '30 hari kerja', score: 0, reason: '30 hari kerja adalah batas lapor gratifikasi KPK, bukan batas notifikasi UU PDP.' }
    ],
    explanation:
      'Cara Cepat: Bedakan 2 angka wajib — UU PDP bocor data = 3 × 24 jam (72 jam); gratifikasi KPK = 30 hari kerja. Penjelasan Sederhana: Karena data warga bisa cepat disalahgunakan, wajib diberitahukan dalam 3 hari penuh sejak ketahuan (B). Opsi E menjebak karena memakai angka KPK.',
    tip: 'Hafalan Angka Wajib ASN 2027: Lapor Gratifikasi KPK = 30 HARI KERJA · Notifikasi Bocor Data UU PDP = 3 × 24 JAM (72 jam)!'
  },
  {
    code: 'CAT27-NONGURU-05',
    category: 'TKP',
    subTrack: 'NON_GURU_ASN',
    examTrack: 'NON_GURU_ASN',
    testTrack: 'PPPK_NONGURU_TEKNIS',
    examEdition: '2027',
    topic: 'Pelayanan Operasional Publik · Standar Layanan Tanpa Pungli & BerAKHLAK (CAT 2027)',
    regulationRef: 'UU No. 25/2009 tentang Pelayanan Publik & Core Values BerAKHLAK',
    difficulty: 'Sedang',
    stem: 'Anda bertugas sebagai penata layanan operasional di loket perizinan. Seorang pemohon menyelipkan uang tunai di dalam map berkas sambil berbisik agar permohonannya didahulukan melewati antrean 15 warga lain. Tindakan paling tepat adalah ...',
    options: [
      { id: 'A', text: 'Mengembalikan uang tersebut lalu menolak memproses berkasnya sepanjang hari sebagai sanksi.', score: 2,
        reason: 'Skor 2: Bersih dari pungli, tetapi menolak hak pelayanan warga yang berkasnya sah melanggar asas pelayanan publik.'
      },
      {
        id: 'B',
        text: 'Menyimpan uang tersebut ke kas kebersihan kantor lalu memproses sesuai antrean.',
        score: 1,
        reason: 'Skor 1: Tetap tergolong penerimaan pungli/gratifikasi yang dilarang.'
      },
      {
        id: 'C',
        text: 'Mengembalikan uang diam-diam tanpa menjelaskan aturan antrean kepada warga pemohon.',
        score: 3,
        reason: 'Skor 3: Menolak pungli, tetapi kurang komunikatif dalam mengedukasi standar pelayanan.'
      },
      {
        id: 'D',
        text: 'Mengembalikan uang santun lalu meminta petugas keamanan memproses berkas warga.',
        score: 4,
        reason: 'Skor 4: Menjaga integritas, namun semestinya tetap memproses berkas secara mandiri sesuai nomor antrean.'
      },
      {
        id: 'E',
        text: 'Kembalikan uang santun, jelaskan gratis, lalu proses sesuai urutan antrean.',
        score: 5,
        reason: 'Skor 5: Akuntabel, anti-pungli, adil bagi seluruh warga, dan tetap melayani secara profesional serta sopan.'
      }
    ],
    explanation:
      'Cara Cepat: Anti-pungli loket = kembalikan santun + jelaskan gratis + tetap proses adil. Penjelasan Sederhana: Uang dikembalikan terbuka di loket, beri tahu layanan tidak dipungut biaya, lalu tetap layani sesuai antrean (E). Opsi D kalah karena melempar pemrosesan ke satpam.',
    tip: 'Pola Skor 5 Anti-Pungli Loket: Kembalikan sopan & transparan + Edukasi bebas biaya + Tetap proses ADIL sesuai nomor antrean.'
  }
];
