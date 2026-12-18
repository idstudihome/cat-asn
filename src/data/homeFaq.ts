export interface HomeFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOME_FAQ_ITEMS: HomeFaqItem[] = [
  {
    id: 'faq-trial',
    question: 'Apakah bisa mencoba soal sebelum membeli paket?',
    answer:
      'Bisa. Kerjakan 10 soal diagnostik per jalur tes di menu Uji Coba secara gratis tanpa perlu membuat akun terlebih dahulu.'
  },
  {
    id: 'faq-qris-code',
    question: 'Bagaimana cara menerima Kode Masuk 8 Angka setelah bayar QRIS?',
    answer:
      'Setelah memindai QRIS dan mengirim bukti pembayaran lewat WhatsApp konfirmasi, Admin akan mengaktifkan akun dan mengirimkan kode masuk 8 angka Anda.'
  },
  {
    id: 'faq-offline-sync',
    question: 'Apa yang terjadi jika koneksi internet terputus saat tryout?',
    answer:
      'Jawaban tersimpan otomatis di perangkat Anda secara real-time dan akan disinkronkan kembali ke server begitu koneksi internet pulih.'
  },
  {
    id: 'faq-cat-bkn',
    question: 'Apakah format soal dan pembobotan sudah sesuai CAT BKN terbaru?',
    answer:
      'Ya. Simulasi CPNS SKD (110 soal, 100 menit) dan PPPK (145 soal, 130 menit dengan 2 tahap timer) mengikuti standar CAT BKN 2025–2027, termasuk bobot nilai 1–5 pada TKP, Manajerial, Sosiokultural, SJT, dan Wawancara.'
  },
  {
    id: 'faq-device-limit',
    question: 'Apakah akun bisa dipakai bergantian di HP dan laptop?',
    answer:
      'Satu akun peserta aktif di 1 perangkat pada satu waktu dengan kuota pindah perangkat hingga 3 kali dalam 30 hari. Jika melebihi kuota karena ganti perangkat atau browser, hubungi Admin via WhatsApp untuk reset perangkat.'
  },
  {
    id: 'faq-pdf-export',
    question: 'Apakah ringkasan hasil dan pembahasan soal bisa disimpan atau diunduh?',
    answer:
      'Bisa. Setelah login ke akun member, Anda dapat mengakses seluruh modul latihan beserta pembahasan praktis serta mengunduh ringkasan modul dalam format PDF dari halaman Akun.'
  }
];
