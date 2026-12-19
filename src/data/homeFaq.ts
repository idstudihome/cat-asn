export interface HomeFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOME_FAQ_ITEMS: HomeFaqItem[] = [
  {
    id: 'faq-trial',
    question: 'Apakah bisa mencoba soal sebelum membeli?',
    answer:
      'Bisa. Kerjakan 10 soal uji coba per bidang secara gratis tanpa login.'
  },
  {
    id: 'faq-monthly',
    question: 'Apakah harus membayar bulanan?',
    answer:
      'Tidak. Cukup sekali bayar untuk akses penuh modul latihan, tryout, dan pembahasan sesuai paket Anda.'
  },
  {
    id: 'faq-offline-sync',
    question: 'Bagaimana jika koneksi terputus saat tryout?',
    answer:
      'Jawaban tersimpan otomatis di perangkat dan tersinkronisasi ulang saat koneksi pulih.'
  },
  {
    id: 'faq-cat-bkn',
    question: 'Apakah format soal sesuai CAT BKN terbaru?',
    answer:
      'Ya. Simulasi CPNS SKD dan PPPK mengikuti standar CAT BKN terbaru, termasuk bobot nilai 1–5.'
  },
  {
    id: 'faq-device-limit',
    question: 'Bisakah akun dipakai di HP dan laptop?',
    answer:
      'Bisa bergantian. Akun aktif di 1 perangkat per waktu dengan kuota 3 kali pindah perangkat per 30 hari.'
  },
  {
    id: 'faq-review-history',
    question: 'Di mana melihat hasil dan pembahasan?',
    answer:
      'Semua skor, riwayat tryout, dan pembahasan lengkap tersimpan rapi di menu Akun dan Latihan Anda.'
  }
];
