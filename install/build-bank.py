import json, pathlib

root = pathlib.Path(__file__).parent
bank = []

def add(cat, topic, stem, options, key, explanation, tip='Identifikasi kata kunci masalah, eliminasi opsi yang melanggar prosedur/etika, lalu pilih solusi paling sistemik.'):
    n = len(bank) + 1
    bank.append(dict(
        code=f'CAT{n:03}',
        category=cat,
        topic=topic,
        stem=stem,
        options=[
            dict(
                id=chr(65 + i),
                text=t,
                score=(key[i] if isinstance(key, list) else 5 if i == key else 0)
            )
            for i, t in enumerate(options)
        ],
        explanation=explanation,
        tip=tip,
        source_type='original_2027_hots',
        review_status='verified_blueprint_2027'
    ))

# ==============================================================================
# 1. TES WAWASAN KEBANGSAAN (TWK) — 30 SOAL HOTS (CAT001 - CAT030)
# Kisi-kisi KepmenPANRB & Proyeksi SSCASN 2027:
# - Nasionalisme, Integritas (Anti-Korupsi & UU ASN 20/2023), Bela Negara,
#   Pilar Negara (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika), & Bahasa Indonesia
# ==============================================================================
twk = [
    (
        'Pancasila & Musyawarah',
        'Dalam rapat lintas perangkat daerah terkait penataan ruang publik, perwakilan kelompok penyandang disabilitas dan komunitas minoritas lokal belum memperoleh kesempatan menyampaikan evaluasi aksesibilitas karena waktu diskusi hampir habis. Sebagai pimpinan rapat yang mengamalkan Sila Keempat Pancasila, langkah yang paling tepat adalah ...',
        [
            'Mengakhiri rapat tepat waktu dan menetapkan rancangan awal berdasarkan suara terbanyak yang sudah hadir',
            'Memberi kesempatan bicara yang setara kepada perwakilan tersebut dan mengintegrasikan substansi masukannya sebelum mengambil keputusan',
            'Meminta perwakilan kelompok minoritas untuk langsung menyetujui rumusan ketua rapat demi efisiensi waktu',
            'Menghapus agenda evaluasi aksesibilitas karena dinilai dapat menghambat jadwal penetapan anggaran',
            'Mengutamakan pandangan instansi yang memiliki alokasi anggaran terbesar dalam proyek penataan ruang'
        ],
        1,
        'Kunci B. Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan menuntut inklusivitas dan kesetaraan kesempatan bagi seluruh pemangku kepentingan, khususnya kelompok rentan, sebelum keputusan publik ditetapkan.',
        'Pada soal Sila Ke-4 HOTS, pilih opsi yang menjamin partisipasi bermakna (meaningful participation) dan mufakat berkeadilan, bukan sekadar voting cepat.'
    ),
    (
        'Integritas & Anti-Korupsi',
        'Setelah kembali dari penugasan pengawasan di daerah, seorang ASN menemukan adanya kelebihan transfer biaya perjalanan dinas di rekening pribadinya akibat kekeliruan input bagian keuangan. Berdasarkan prinsip integritas dan akuntabilitas keuangan negara (UU No. 20 Tahun 2023), tindakan yang wajib dilakukan adalah ...',
        [
            'Menyimpan selisih dana tersebut di rekening terpisah sebagai dana cadangan kegiatan operasional kantor',
            'Membagikan kelebihan dana tersebut secara merata kepada anggota tim yang ikut membantu menyusun laporan',
            'Menunggu hingga ada temuan resmi dari Inspektorat atau BPK pada siklus audit tahun berikutnya',
            'Melaporkan kelebihan bayar secara tertulis kepada bendahara/PPK dan mengembalikannya ke kas negara melalui prosedur resmi',
            'Menggunakan dana tersebut untuk membeli perlengkapan kerja unit tanpa pencatatan bukti pengeluaran'
        ],
        3,
        'Kunci D. Setiap kelebihan pembayaran dari APBN/APBD bukan merupakan hak pegawai. Pengembalian wajib dilakukan secara prosedural ke kas negara disertai bukti setor resmi (SSBP/SSPB) agar akuntabel saat audit.',
        'Integritas ASN menuntut tindakan proaktif, tercatat resmi, dan kembali ke kas negara—bukan disimpan atau dialihkan ke kegiatan non-prosedural.'
    ),
    (
        'Nasionalisme & Pelayanan',
        'Sebuah laporan riset independen mengkritik rendahnya ketercapaian layanan administrasi kependudukan di wilayah kepulauan disertai data waktu tunggu warga yang mencapai berminggu-minggu. Wujud sikap nasionalisme aparatur dalam merespons kritik tersebut adalah ...',
        [
            'Menjadikan data dan bukti pada kritik tersebut sebagai dasar evaluasi untuk memperbaiki pemerataan layanan di wilayah kepulauan',
            'Melabeli lembaga riset tersebut sebagai pihak yang tidak memiliki rasa cinta tanah air karena membuka kelemahan instansi',
            'Meminta pengelola platform digital untuk menghapus publikasi riset agar citra pemerintah daerah tetap terjaga',
            'Menelusuri identitas pribadi peneliti untuk memberikan teguran administratif melalui aparat setempat',
            'Menolak seluruh temuan evaluasi karena prosedur standar operasional di ibu kota kabupaten sudah berjalan lancar'
        ],
        0,
        'Kunci A. Nasionalisme birokrasi modern diukur dari komitmen menghadirkan keadilan layanan bagi seluruh warga negara dari Sabang sampai Merauke. Kritik berbasis bukti merupakan instrumen korektif untuk memperkuat kehadiran negara.',
        'Bedakan antara nasionalisme semu (defensif terhadap kritik) dengan nasionalisme substantif (memperbaiki layanan publik berbasis data).'
    ),
    (
        'Bhinneka Tunggal Ika',
        'Transformasi digital pelayanan publik nasional mengharuskan integrasi portal layanan dari ratusan pemerintah daerah yang memiliki kekhasan budaya dan kearifan lokal masing-masing. Prinsip persatuan dalam keberagaman diwujudkan secara tepat melalui ...',
        [
            'Menghapus seluruh istilah dan panduan berbahasa daerah agar portal terlihat seragam secara nasional',
            'Menyeragamkan seluruh tradisi pelayanan tatap muka tanpa mempertimbangkan kondisi geografis masyarakat adat',
            'Membatasi akses layanan lintas provinsi hanya untuk penduduk yang lahir di wilayah administrasi terkait',
            'Mendahulukan integrasi layanan bagi daerah yang memiliki kontribusi pendapatan asli daerah tertinggi',
            'Menerapkan standar interoperabilitas data nasional sembari tetap mengakomodasi panduan kearifan lokal dan aksesibilitas daerah'
        ],
        4,
        'Kunci E. Bhinneka Tunggal Ika dalam tata kelola pemerintahan berarti satu kesatuan standar pelayanan nasional (interoperabilitas) yang tetap menghormati dan memfasilitasi keragaman sosiokultural masyarakat lokal.',
        'Persatuan bukan penyeragaman paksa; cari opsi yang memadukan standar kesatuan nasional dengan penghormatan keragaman lokal.'
    ),
    (
        'Pancasila Sila Ke-2',
        'Saat terjadi bencana banjir bandang di perbatasan dua kabupaten, posko logistik darurat menerima pengungsi dari berbagai latar belakang etnis dan status kependudukan. Implementasi nilai Kemanusiaan yang Adil dan Beradab oleh petugas posko adalah ...',
        [
            'Mengutamakan distribusi bantuan bagi warga yang memiliki hubungan kekerabatan dengan perangkat daerah setempat',
            'Mendahulukan pengungsi yang memiliki KTP kabupaten lokasi posko meskipun kelompok lain berada dalam kondisi kritis',
            'Menyalurkan pertolongan medis dan logistik berdasarkan tingkat kerentanan serta kebutuhan darurat korban tanpa diskriminasi',
            'Mendokumentasikan wajah korban yang sedang kesusahan tanpa izin untuk kebutuhan konten pencitraan pribadi',
            'Meminta imbalan administrasi kepada keluarga pengungsi sebelum menyerahkan paket bantuan darurat'
        ],
        2,
        'Kunci C. Sila Kedua menempatkan martabat manusia dan keselamatan jiwa di atas sekat administratif maupun primordial. Dalam kondisi darurat, triase berbasis kerentanan (lansia, anak, luka berat) tanpa diskriminasi adalah mutlak.',
        'Sila Ke-2 selalu berfokus pada penghormatan martabat manusia, kesetaraan hak dasar, dan empati berbasis kebutuhan.'
    ),
    (
        'Pancasila Sila Ke-5',
        'Pemerintah meluncurkan program digitalisasi perizinan usaha mikro. Namun, survei menunjukkan pelaku usaha lansia dan warga di daerah tertinggal kesulitan mengakses sistem daring tersebut. Kebijakan yang paling mencerminkan Keadilan Sosial bagi Seluruh Rakyat Indonesia adalah ...',
        [
            'Menyediakan layanan pendampingan afirmatif dan gerai keliling terintegrasi bagi warga yang memiliki keterbatasan akses digital',
            'Memberikan jalur percepatan khusus bagi pelaku usaha besar yang bersedia memberikan sponsor acara instansi',
            'Menutup seluruh loket layanan di daerah terpencil agar anggaran dapat difokuskan pada pemeliharaan server pusat',
            'Menerapkan tarif pendampingan tambahan bagi warga yang belum memahami cara pengisian formulir elektronik',
            'Hanya memproses permohonan dari pemohon yang datang dengan perangkat komputer portabel pribadi'
        ],
        0,
        'Kunci A. Keadilan sosial bersifat distributif dan afirmatif: negara wajib memberikan dukungan ekstra (pendampingan/aksesibilitas) kepada kelompok yang menghadapi hambatan struktural agar memperoleh hak layanan yang setara.',
        'Keadilan sosial (Sila Ke-5) menekankan keadilan akses (equity) dan perlindungan kelompok rentan, bukan perlakuan kaku yang mengabaikan ketimpangan.'
    ),
    (
        'Pancasila Sila Ke-1',
        'Di sebuah kompleks perkantoran terpadu milik pemerintah, terdapat komunitas pegawai dari berbagai agama yang membutuhkan ruang dan jadwal pelaksanaan kegiatan kerohanian mingguan. Pengaturan tata kelola fasilitas yang selaras dengan Sila Pertama dan prinsip kerukunan adalah ...',
        [
            'Menyerahkan seluruh jadwal penggunaan aula utama hanya kepada kelompok agama mayoritas di kantor tersebut',
            'Melarang seluruh aktivitas keagamaan di lingkungan kantor dengan alasan menjaga netralitas birokrasi',
            'Membiarkan satu kelompok menentukan jadwal lebih dulu secara sepihak tanpa koordinasi dengan bagian umum',
            'Memfasilitasi musyawarah penyusunan jadwal dan tata ruang ibadah yang adil, tertib, serta saling menghormati antarumat beragama',
            'Membiarkan setiap kelompok berebut penggunaan ruangan tanpa jadwal resmi dari pengelola gedung'
        ],
        3,
        'Kunci D. Negara menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya dan beribadat (Pasal 29 ayat 2 UUD 1945). Pengaturan jadwal yang adil dan partisipatif memastikan fasilitas publik mendukung toleransi aktif.',
        'Negara Pancasila bukan negara sekuler yang melarang agama, dan bukan pula negara teokrasi mayoritarian; negara memfasilitasi kerukunan secara adil.'
    ),
    (
        'Bela Negara & UU ASN',
        'Berdasarkan UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, setiap warga negara berhak dan wajib ikut serta dalam upaya Bela Negara. Bagi seorang ASN di instansi sipil pada tahun 2027, aktualisasi Bela Negara yang paling relevan adalah ...',
        [
            'Menyebarkan informasi intelijen yang belum terverifikasi ke grup percakapan publik untuk meningkatkan kewaspadaan',
            'Melaksanakan pengabdian secara profesional, menjaga kedaulatan data negara, dan memberikan pelayanan publik yang bersih dari korupsi',
            'Melakukan tindakan pemaksaan sepihak terhadap warga yang menyampaikan keberatan atas kebijakan pajak daerah',
            'Mengabaikan protokol keamanan siber instansi demi mempercepat pengiriman dokumen melalui aplikasi pesan instan asing',
            'Mengutamakan penyelamatan aset pribadi dibandingkan dokumen rahasia negara saat terjadi insiden darurat di kantor'
        ],
        1,
        'Kunci B. Pasal 9 ayat (2) huruf c UU 23/2019 menegaskan bahwa pengabdian sesuai dengan profesi merupakan salah satu bentuk penyelenggaraan Bela Negara. Di era digital 2027, menjaga keamanan data publik dan integritas layanan adalah garda depan ketahanan nasional.',
        'Bela Negara bagi ASN sipil = profesionalisme puncak, perlindungan kepentingan/data nasional, dan pengabdian bebas korupsi.'
    ),
    (
        'NKRI & Ketahanan Informasi',
        'Menjelang agenda strategis nasional, beredar video rekayasa kecerdasan buatan (deepfake) yang memprovokasi sentimen antarsuku dan mendiskreditkan penyelenggara layanan publik. Sebagai ASN yang berperan sebagai perekat dan pemersatu bangsa (UU No. 20 Tahun 2023), tindakan yang tepat adalah ...',
        [
            'Meneruskan video tersebut ke seluruh grup pegawai dengan narasi emosional agar semua orang marah',
            'Membalas video tersebut dengan unggahan yang merendahkan kelompok suku yang diduga menyebarkan isu',
            'Membuat tuduhan terbuka terhadap tokoh daerah tertentu tanpa menunggu hasil forensik digital resmi',
            'Mempercayai isi video secara utuh karena memiliki jumlah tayangan dan komentar yang sangat tinggi',
            'Melakukan verifikasi silang melalui kanal resmi, menahan penyebaran konten provokatif, dan mengedukasi publik dengan data faktual'
        ],
        4,
        'Kunci E. Fungsi ASN menurut UU No. 20 Tahun 2023 meliputi pelaksana kebijakan publik, pelayan publik, serta perekat dan pemersatu bangsa. Menghadapi disinformasi/deepfake, ASN wajib memutus rantai provokasi dan menyampaikan literasi berbasis fakta.',
        'Kata kunci fungsi ke-3 ASN adalah "Perekat dan Pemersatu Bangsa": cegah polarisasi, verifikasi fakta, dan redam konflik horizontal.'
    ),
    (
        'Pancasila Dasar Negara',
        'Penempatan Pancasila sebagai sumber dari segala sumber hukum negara (UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022) membawa konsekuensi yuridis dan ketatanegaraan yang mengikat, yaitu ...',
        [
            'Pancasila hanya berfungsi sebagai simbol seremonial dalam pembukaan acara kenegaraan resmi',
            'Pancasila secara otomatis menghapus kebutuhan akan peraturan pelaksanaan teknis di tingkat daerah',
            'Seluruh pembentukan peraturan perundang-undangan dan kebijakan publik wajib selaras serta tidak boleh bertentangan dengan nilai-nilai Pancasila',
            'Nilai-nilai Pancasila hanya mengikat aparatur sipil negara dan tidak berlaku bagi pelaku usaha swasta',
            'Setiap sengketa perdata warga langsung diputuskan menggunakan teks Pancasila tanpa melalui kitab undang-undang'
        ],
        2,
        'Kunci C. Sebagai Grundnorm (norma dasar) dan sumber dari segala sumber hukum negara, Pancasila menjadi batu uji materiil: tidak boleh ada UU, PP, Perpres, maupun Perda yang bertentangan dengan kelima sila Pancasila.',
        'Pancasila sebagai dasar negara = landasan filosofis-yuridis pembentukan dan pengujian seluruh regulasi nasional.'
    ),
    (
        'Konstitusi UUD 1945',
        'Pasca-amandemen UUD Negara Republik Indonesia Tahun 1945, terjadi pergeseran fundamental dari supremasi institusional MPR menjadi supremasi konstitusional. Hal ini ditegaskan dalam Pasal 1 ayat (2) UUD NRI Tahun 1945 yang menyatakan bahwa ...',
        [
            'Kedaulatan berada di tangan Presiden sebagai kepala negara sekaligus kepala pemerintahan tertinggi',
            'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar',
            'Kedaulatan berada di tangan rakyat dan dilakukan sepenuhnya oleh Majelis Permusyawaratan Rakyat',
            'Kedaulatan negara dijalankan secara mutlak oleh koalisi partai politik pemenang pemilihan umum',
            'Kedaulatan hukum berada di bawah kehendak mayoritas warga tanpa pembatasan hak konstitusional'
        ],
        1,
        'Kunci B. Sebelum amandemen, Pasal 1 ayat (2) berbunyi kedaulatan dilakukan sepenuhnya oleh MPR. Setelah Amandemen Ketiga (2001), Pasal 1 ayat (2) menegaskan: "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar" (konstitusionalisme demokrasi).',
        'Hafalkan presisi perubahan Pasal 1 ayat (2) UUD 1945: dari "dilakukan sepenuhnya oleh MPR" menjadi "dilaksanakan menurut Undang-Undang Dasar".'
    ),
    (
        'Negara Hukum (Rechtsstaat)',
        'Prinsip bahwa Negara Indonesia adalah negara hukum (Rechtsstaat/Rule of Law), bukan negara kekuasaan belaka (Machtsstaat), sehingga setiap tindakan pemerintahan wajib berlandaskan hukum yang sah (asas legalitas), termaktub secara eksplisit dalam UUD NRI Tahun 1945 pada ...',
        [
            'Pasal 1 ayat (3)',
            'Pasal 2 ayat (1)',
            'Pasal 3 ayat (1)',
            'Pasal 4 ayat (1)',
            'Pasal 5 ayat (1)'
        ],
        0,
        'Kunci A. Pasal 1 ayat (3) UUD NRI Tahun 1945 menegaskan: "Negara Indonesia adalah negara hukum." Konsekuensinya meliputi supremasi hukum, persamaan di hadapan hukum, pembatasan kekuasaan, dan perlindungan HAM.',
        'Triad Pasal 1 UUD 1945: Ayat (1) Bentuk Negara Kesatuan/Republik, Ayat (2) Kedaulatan Rakyat menurut UUD, Ayat (3) Negara Hukum.'
    ),
    (
        'Filsafat Pancasila',
        'Dalam sistem hierarki piramidal Pancasila, sila yang berkedudukan menjiwai Sila Keempat dan Kelima serta dijiwai oleh Sila Pertama dan Kedua—yang menegaskan keutuhan nasional di atas kepentingan golongan—adalah ...',
        [
            'Sila Pertama (Ketuhanan Yang Maha Esa)',
            'Sila Kedua (Kemanusiaan yang Adil dan Beradab)',
            'Sila Keempat (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan)',
            'Sila Ketiga (Persatuan Indonesia)',
            'Sila Kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia)'
        ],
        3,
        'Kunci D. Berdasarkan konsep hierarkis-piramidal Notonagoro, Sila Ketiga (Persatuan Indonesia) dijiwai dan diliputi oleh Sila I dan II, serta menjiwai dan meliputi Sila IV dan V.',
        'Jika ditanya relasi hierarkis-piramidal: Sila N dijiwai oleh sila-sila di atasnya (1..N-1) dan menjiwai sila-sila di bawahnya (N+1..5).'
    ),
    (
        'Konstitusi & Kesetaraan',
        'Pasal 27 ayat (1) dan Pasal 28D ayat (1) UUD NRI Tahun 1945 menjamin persamaan kedudukan di dalam hukum dan pemerintahan. Dalam penyelenggaraan seleksi dan pelayanan administrasi publik, asas konstitusional ini diwujudkan dengan ...',
        [
            'Menambahkan persyaratan diskriminatif di luar regulasi bagi warga dari daerah tertentu',
            'Mencabut hak pelayanan publik bagi warga negara yang pernah mengajukan gugatan ke PTUN',
            'Menerapkan standar persyaratan, prosedur, dan waktu layanan secara objektif sesuai ketentuan bagi setiap warga tanpa diskriminasi',
            'Memberikan pengecualian verifikasi dokumen bagi kerabat pejabat struktural di instansi tersebut',
            'Menunda pemrosesan berkas pemohon berdasarkan latar belakang afiliasi organisasi kemasyarakatan'
        ],
        2,
        'Kunci C. Equality before the law and government dalam administrasi negara (UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan) mewajibkan penerapan Asas Ketidakberpihakan dan nondiskriminasi.',
        'Persamaan kedudukan di dalam pemerintahan = objektif, nondiskriminatif, dan patuh standar pelayanan (SOP).'
    ),
    (
        'Demokrasi Pancasila',
        'Dalam tradisi ketatanegaraan Indonesia, pengambilan keputusan melalui musyawarah untuk mufakat memiliki tujuan filosofis yang membedakannya dari demokrasi liberal mayoritarian murni, yaitu ...',
        [
            'Melegitimasi kehendak tunggal pimpinan tertinggi tanpa ruang keberatan',
            'Menghilangkan seluruh perbedaan pemikiran anggota melalui pembatasan hak bicara',
            'Memastikan kelompok dengan jumlah kursi terbanyak selalu memenangkan seluruh agenda kebijakan',
            'Membatasi partisipasi kelompok akademisi dan masyarakat sipil yang bersifat kritis',
            'Merumuskan keputusan bersama yang dapat dipertanggungjawabkan secara moral, konstitusional, dan berorientasi kemaslahatan umum'
        ],
        4,
        'Kunci E. Demokrasi Pancasila mengutamakan hikmat kebijaksanaan (rasionalitas etis dan tanggung jawab moral kepada Tuhan YME serta bangsa) demi kemaslahatan bersama, bukan tirani mayoritas maupun otoritarianisme minoritas.',
        'Hikmat kebijaksanaan = sintesis rasionalitas, etika publik, dan orientasi kepentingan bersama.'
    ),
    (
        'Pasal 32 UUD 1945 & Budaya',
        'Pasal 32 ayat (1) dan (2) UUD NRI Tahun 1945 mengamanatkan bahwa negara memajukan kebudayaan nasional Indonesia di tengah peradaban dunia serta menghormati dan memelihara bahasa daerah sebagai kekayaan budaya nasional. Sikap aparatur yang selaras dengan amanat konstitusi tersebut adalah ...',
        [
            'Menganggap hanya kebudayaan daerah asal sendiri yang layak dipromosikan sebagai identitas nasional',
            'Melestarikan nilai budaya dan bahasa lokal sekaligus menghargai keragaman budaya daerah lain serta terbuka pada perkembangan peradaban global yang positif',
            'Menolak seluruh bentuk kolaborasi kebudayaan dan inovasi internasional dengan alasan kemurnian tradisi',
            'Menjadikan perbedaan logat dan aksen bahasa daerah rekan kerja sebagai bahan olok-olok di ruang publik',
            'Menghapus arsip sastra dan tradisi lisan daerah karena dinilai tidak memiliki nilai ekonomi langsung'
        ],
        1,
        'Kunci B. Pasal 32 UUD 1945 menggariskan sikap kultural yang progresif dan berakar: memelihara akar budaya/bahasa daerah, memperkaya kebudayaan nasional, dan berinteraksi aktif di tengah peradaban dunia.',
        'Ingat prinsip Trisakti di bidang berkebudayaan: berkepribadian dalam kebudayaan sambil tetap adaptif di kancah global.'
    ),
    (
        'Bahasa Indonesia · Kalimat Efektif',
        'Cermati lima variasi kalimat pengumuman kedinasan berikut. Kalimat yang memenuhi kaidah kalimat efektif (hemat kata, tidak pleonastis, dan memiliki struktur subjek-predikat yang jelas) menurut EYD Edisi V adalah ...',
        [
            'Para peserta-peserta seleksi kompetensi diharapkan wajib hadir enam puluh menit sebelum sesi dimulai.',
            'Kepada seluruh peserta seleksi agar supaya segera melakukan registrasi ulang di meja verifikasi.',
            'Semua para peserta ujian diwajibkan untuk membawa kartu identitas asli yang masih berlaku.',
            'Seluruh peserta seleksi wajib hadir tepat waktu sesuai dengan jadwal sesi yang tertera pada kartu ujian.',
            'Peserta seleksi adalah merupakan pihak yang bertanggung jawab atas kelengkapan dokumen masing-masing.'
        ],
        3,
        'Kunci D. Opsi A pleonastis ("Para peserta-peserta", "diharapkan wajib"). Opsi B kehilangan subjek akibat preposisi "Kepada" di awal dan pleonastis ("agar supaya"). Opsi C pleonastis ("Semua para"). Opsi E pleonastis ("adalah merupakan"). Hanya D yang baku, hemat, dan berstruktur S-P-K jelas.',
        'Waspadai jebakan pleonasme di soal TWK Bahasa Indonesia: "para ...-...", "semua para", "agar supaya", "adalah merupakan", dan "Kepada [Subjek]..." di awal kalimat.'
    ),
    (
        'Bahasa Indonesia · Kata Baku',
        'Dalam penyusunan naskah dinas dan laporan akuntabilitas kinerja instansi pemerintah, ketepatan ejaan kata baku sesuai Kamus Besar Bahasa Indonesia (KBBI) Edisi VI sangat diutamakan. Manakah di antara kata berikut yang penulisannya BAKU?',
        [
            'Risiko',
            'Resiko',
            'Ijin',
            'Aktifitas',
            'Analisa'
        ],
        0,
        'Kunci A. Bentuk baku menurut KBBI adalah "risiko" (bukan resiko). Sebagai perbandingan, bentuk baku untuk opsi lainnya adalah "izin" (bukan ijin), "aktivitas" (bukan aktifitas), dan "analisis" (bukan analisa).',
        'Hafalkan serapan baku yang sering keluar di SKD: risiko, izin, aktivitas, analisis, kualitas, jadwal, hierarki, sistem, autentik, konkret.'
    ),
    (
        'Bahasa Indonesia · Penalaran Wacana',
        'Bacalah paragraf berikut: "Implementasi Sistem Pemerintahan Berbasis Elektronik (SPBE) terbukti memangkas waktu pemrosesan perizinan hingga 60 persen. Akan tetapi, evaluasi lapangan menunjukkan bahwa kelompok warga di wilayah blank-spot dan penyandang disabilitas sensorik masih mengalami hambatan ketika layanan tatap muka ditiadakan sepenuhnya. Oleh karena itu, transformasi layanan digital pemerintah tetap memerlukan kanal pendampingan inklusif." Gagasan utama paragraf tersebut adalah ...',
        [
            'Seluruh warga negara telah memiliki perangkat dan literasi digital yang memadai untuk mengakses SPBE',
            'Layanan tatap muka di seluruh instansi pemerintah harus segera dihapus secara total tahun ini',
            'Pemrosesan dokumen perizinan secara manual selalu lebih cepat dibandingkan menggunakan sistem elektronik',
            'Investasi perangkat teknologi informasi tidak memberikan manfaat apa pun bagi efisiensi birokrasi',
            'Transformasi digital pelayanan publik perlu diimbangi dengan penyediaan pendampingan yang inklusif'
        ],
        4,
        'Kunci E. Paragraf tersebut berpola induktif (ditandai konjungsi penyimpul antarkalimat "Oleh karena itu,..."). Kalimat pertama menyatakan manfaat SPBE, kalimat kedua memaparkan kendala inklusivitas, dan kalimat terakhir merumuskan gagasan utama/simpulan.',
        'Jika paragraf diakhiri dengan "Oleh karena itu,", "Dengan demikian,", atau "Jadi,", gagasan pokok/kesimpulan utamanya terletak pada kalimat penutup tersebut.'
    ),
    (
        'Bahasa Indonesia · Kohesi Kalimat',
        'Perhatikan kalimat majemuk berikut: "Auditor internal memeriksa setiap dokumen pertanggungjawaban anggaran secara saksama sehingga potensi penyimpangan administrasi dapat dicegah sejak dini." Hubungan makna antarklausa dalam kalimat tersebut adalah ...',
        [
            'Hubungan pertentangan (adversatif)',
            'Hubungan perbandingan (komparatif)',
            'Hubungan sebab-akibat (kausalitas)',
            'Hubungan pemilihan (disjungtif)',
            'Hubungan pengandaian (kondisional)'
        ],
        2,
        'Kunci C. Konjungsi subordinatif "sehingga" menyatakan hubungan sebab-akibat (kausalitas/konsekutif): klausa induk merupakan sebab (pemeriksaan saksama) dan klausa anak merupakan akibat (pencegahan penyimpangan sejak dini).',
        'Penanda hubungan klausa: "sehingga/akibatnya" = sebab-akibat; "meskipun/walaupun" = konsesif; "tetapi/namun" = pertentangan; "jika/seandainya" = syarat/pengandaian.'
    ),
    (
        'Keadilan & Akuntabilitas Publik',
        'Pemerintah daerah menyalurkan bantuan stimulan modal usaha bagi pelaku UMKM terdampak inflasi dengan tingkat kerugian dan skala usaha yang bervariasi. Agar kebijakan distribusi memenuhi asas keadilan sosial dan akuntabilitas publik, mekanisme yang tepat adalah ...',
        [
            'Menyerahkan penentuan penerima sepenuhnya pada preferensi pribadi petugas lapangan',
            'Membagikan dana berdasarkan urutan kedatangan pemohon di halaman kantor dinas',
            'Mengundi seluruh pendaftar tanpa memverifikasi kelayakan dan tingkat kerugian usaha',
            'Menetapkan parameter penilaian berbasis tingkat kebutuhan dan dampak yang transparan serta dapat diaudit publik',
            'Menunjuk satu asosiasi tertentu untuk membagi dana secara tertutup tanpa laporan rincian'
        ],
        3,
        'Kunci D. Keadilan distributif (proporsional sesuai kebutuhan/kelayakan) yang dipadukan dengan transparansi kriteria memastikan bantuan tepat sasaran (targeted) dan bebas dari nepotisme.',
        'Dalam kebijakan bantuan publik, cari perpaduan "kriteria objektif berbasis kebutuhan" + "transparan & dapat diaudit".'
    ),
    (
        'Integritas & Konflik Kepentingan',
        'Seorang pejabat fungsional pengadaan barang/jasa ditunjuk menjadi anggota tim penilai teknis tender pengadaan perangkat lunak. Saat dokumen penawaran dibuka, ia mendapati salah satu perusahaan peserta tender dimiliki oleh kakak kandungnya. Berdasarkan UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan terkait Konflik Kepentingan, langkah yang wajib diambil adalah ...',
        [
            'Memberikan tambahan skor teknis secara halus agar perusahaan kerabatnya lolos tahap kualifikasi',
            'Mendeklarasikan adanya konflik kepentingan secara tertulis kepada atasan dan mengundurkan diri dari proses penilaian tender terkait',
            'Menyembunyikan hubungan kekerabatan tersebut sambil berjanji dalam hati akan bersikap netral',
            'Mengubah spesifikasi teknis di tengah proses evaluasi agar sesuai dengan produk milik kerabatnya',
            'Langsung mendiskualifikasi perusahaan tersebut secara sepihak tanpa berita acara pemeriksaan'
        ],
        1,
        'Kunci B. Pasal 42–44 UU No. 30 Tahun 2014 mewajibkan Pejabat Pemerintahan yang berpotensi memiliki Konflik Kepentingan (termasuk hubungan keluarga sedarah/semenda) untuk memberitahukan kepada atasan dan tidak ikut serta dalam pengambilan keputusan.',
        'Standar penanganan Conflict of Interest (CoI) di birokrasi: Deklarasikan tertulis + Recusal (mundur dari pengambilan keputusan kasus tersebut).'
    ),
    (
        'Pancasila & Gotong Royong',
        'Program rehabilitasi daerah aliran sungai melibatkan kolaborasi antara aparatur pemerintah daerah, komunitas lintas iman, akademisi, dan warga desa setempat yang bekerja bersama tanpa memandang perbedaan latar belakang sosial. Praktik ini merupakan manifestasi nyata dari nilai ...',
        [
            'Dominasi birokrasi atas inisiatif masyarakat lokal',
            'Kompetisi bebas antarlembaga untuk meraih penghargaan individu',
            'Semangat persatuan dan gotong royong sebagai intisari pengamalan Pancasila',
            'Penghapusan identitas budaya komunitas lokal demi efisiensi proyek',
            'Pembatasan ruang aspirasi masyarakat dalam pengelolaan lingkungan'
        ],
        2,
        'Kunci C. Sebagaimana ditegaskan dalam pidato kelahiran Pancasila 1 Juni 1945, intisari (perasan) Pancasila bermuara pada "Gotong Royong"—kerja bersama yang aktif dan dinamis lintas sekat demi kepentingan bersama.',
        'Gotong royong adalah ciri khas kepribadian bangsa yang menyatukan keberagaman ke dalam aksi nyata kolektif.'
    ),
    (
        'Sejarah & Pilar NKRI',
        'Semboyan negara "Bhinneka Tunggal Ika" yang dikutip dari Kakawin Sutasoma karya Mpu Tantular dan dikukuhkan dalam Pasal 36A UUD NRI Tahun 1945 mengandung makna filosofis-ketatanegaraan bagi keutuhan NKRI, yakni ...',
        [
            'Meskipun bangsa Indonesia terdiri atas beraneka ragam suku, agama, ras, bahasa, dan budaya, pada hakikatnya tetap merupakan satu kesatuan bangsa dan negara',
            'Keberagaman daerah harus dihapuskan secara bertahap untuk menciptakan satu budaya tunggal di seluruh wilayah',
            'Hanya satu kebudayaan mayoritas yang diakui secara hukum sebagai identitas resmi Negara Kesatuan Republik Indonesia',
            'Setiap daerah otonom berhak menjalankan kedaulatan luar negeri dan sistem hukum pidana sendiri-sendiri',
            'Persatuan nasional hanya berlaku ketika negara sedang menghadapi agresi militer dari negara asing'
        ],
        0,
        'Kunci A. Bhinneka Tunggal Ika (Berbeda-beda tetapi tetap satu jua) menegaskan konsep unity in diversity: pengakuan atas pluralitas (realitas kemajemukan) sekaligus komitmen pada integrasi nasional (kesatuan politik dan hukum NKRI).',
        'Bhinneka (realitas keragaman) + Tunggal Ika (komitmen kesatuan NKRI) = tidak memisahkan daerah dan tidak menyeragamkan budaya.'
    ),
    (
        'Core Values BerAKHLAK · Akuntabel',
        'Dalam kerangka Core Values ASN BerAKHLAK (SE MenPANRB No. 20 Tahun 2021 jo. UU No. 20 Tahun 2023), ketika sebuah unit kerja menerima laporan masyarakat yang disertai bukti valid mengenai ketidaksesuaian standar layanan, sikap yang paling mencerminkan nilai Akuntabel dan Berorientasi Pelayanan adalah ...',
        [
            'Menolak laporan tersebut dengan alasan pelapor bukan berasal dari lingkungan instansi pemerintah',
            'Menghapus rekaman jejak layanan di sistem agar temuan masyarakat tersebut tidak dapat ditelusuri',
            'Menyerang kredibilitas pribadi pelapor melalui pernyataan pers resmi instansi',
            'Menjawab laporan hanya dengan jargon dan slogan normatif tanpa memeriksa akar permasalahan',
            'Memaparkan fakta secara terbuka, bertanggung jawab atas kekurangan layanan, dan segera mengeksekusi tindakan perbaikan terukur'
        ],
        4,
        'Kunci E. Nilai Akuntabel menuntut kejujuran, transparansi, dan tanggung jawab atas hasil kerja; sedangkan Berorientasi Pelayanan menuntut perbaikan tiada henti (continuous improvement) atas masukan pengguna layanan.',
        'Akuntabel dalam BerAKHLAK = transparan menyajikan fakta + berani bertanggung jawab + melakukan koreksi nyata.'
    ),
    (
        'Demokrasi & Hak Konstitusional',
        'Kemerdekaan menyampaikan pendapat di muka umum dijamin oleh Pasal 28E ayat (3) UUD NRI Tahun 1945 dan UU No. 9 Tahun 1998. Ketika sekelompok warga menyampaikan aspirasi kebijakan secara tertib dan damai di depan kantor instansi, sikap aparatur negara yang demokratis dan konstitusional adalah ...',
        [
            'Melarang warga menyampaikan pandangan yang berbeda dari draf kebijakan awal pemerintah',
            'Menerima aspirasi dengan tertib, membuka ruang dialog yang konstruktif, dan menyalurkannya melalui mekanisme perumusan kebijakan resmi',
            'Memperlakukan setiap penyampaian aspirasi warga sebagai ancaman keamanan yang harus dibubarkan paksa',
            'Menolak mencatat masukan warga karena draf kebijakan sudah disusun oleh tim ahli internal',
            'Meminta perwakilan warga mengubah isi tuntutan mereka terlebih dahulu sebelum diizinkan bertemu pejabat'
        ],
        1,
        'Kunci B. Dalam negara demokrasi konstitusional, aspirasi publik yang disampaikan secara tertib merupakan bagian dari kontrol sosial dan partisipasi publik yang harus dikelola melalui saluran kelembagaan yang sah.',
        'Sikap demokratis aparatur: hormati hak konstitusional warga, buka kanal dialog tertib, dan proses lewat mekanisme kelembagaan.'
    ),
    (
        'Etika Publik & Netralitas ASN',
        'Pasal 2 dan Pasal 9 UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara menegaskan bahwa Pegawai ASN harus bebas dari pengaruh dan intervensi semua golongan dan partai politik (asas netralitas). Apabila kepentingan pribadi atau afiliasi kelompok berbenturan dengan pelaksanaan tugas jabatan, maka ASN wajib ...',
        [
            'Memanfaatkan kewenangan jabatan dan fasilitas negara untuk menguntungkan afiliasi kelompoknya',
            'Mempersulit layanan administrasi bagi warga yang diketahui memiliki pandangan politik berbeda',
            'Menunda penandatanganan dokumen layanan publik tanpa penjelasan hingga masa kontestasi politik usai',
            'Menjalankan tugas jabatan secara objektif, imparsial, dan memisahkan secara tegas kepentingan pribadi dari kewenangan publik',
            'Mengubah prosedur operasional standar agar memberikan keistimewaan kepada jaringan kerabat sendiri'
        ],
        3,
        'Kunci D. Netralitas dan imparsialitas ASN menuntut pemisahan mutlak antara urusan publik dan kepentingan privat/politik praktis, sehingga pelayanan publik tetap adil bagi seluruh warga negara.',
        'Netralitas ASN (UU 20/2023) = imparsial dalam pelayanan, bebas intervensi politik, dan nol penyalahgunaan fasilitas negara.'
    ),
    (
        'Tata Kelola Pelayanan Publik',
        'Undang-Undang Nomor 25 Tahun 2009 tentang Pelayanan Publik mewajibkan setiap penyelenggara menyusun dan menetapkan Standar Pelayanan, termasuk sistem antrean yang transparan. Tujuan fundamental dari penegakan aturan antrean disertai jalur prioritas kelompok rentan adalah ...',
        [
            'Menunjukkan kekuasaan mutlak petugas loket dalam menentukan siapa yang boleh dilayani',
            'Memperlambat laju permohonan agar beban kerja harian pegawai tidak terlalu banyak',
            'Menjamin kepastian hukum, ketertiban, serta kesetaraan perlakuan yang adil dan dapat dipertanggungjawabkan sambil tetap mengakomodasi kelompok rentan',
            'Menolak permohonan warga yang tidak memiliki kenalan di dalam unit pelayanan',
            'Melarang seluruh bentuk akomodasi khusus bagi lansia, ibu hamil, dan penyandang disabilitas'
        ],
        2,
        'Kunci C. Sistem antrean baku mencegah praktik percaloan dan diskriminasi (kepastian & kesetaraan), sementara jalur prioritas bagi lansia/disabilitas/ibu hamil memenuhi amanat perlakuan khusus kelompok rentan dalam UU 25/2009.',
        'Pelayanan publik prima menurut UU 25/2009: pasti aturannya (antrean tertib) + inklusif bagi kelompok rentan.'
    ),
    (
        'Bela Negara · Literasi Digital',
        'Di tengah derasnya arus informasi di ruang siber, ketahanan nasional sangat dipengaruhi oleh ketangguhan literasi digital warga dan aparatur dalam menangkal operasi disinformasi. Sikap kritis dan ilmiah saat menerima informasi kebijakan publik yang sensitif adalah ...',
        [
            'Memverifikasi otoritas sumber primer, membandingkan bukti empiris lintas rujukan kredibel, dan memeriksa konteks waktu sebelum menyimpulkan',
            'Langsung mempercayai informasi yang sedang menduduki peringkat tren tertinggi di media sosial',
            'Memilih berita yang memiliki judul paling provokatif dan sesuai dengan prasangka pribadi (confirmation bias)',
            'Mengabaikan tahun penerbitan dan konteks regulasi karena menganggap semua berita lama masih berlaku',
            'Menentukan kebenaran suatu informasi semata-mata berdasarkan jumlah pengikut akun yang mengunggahnya'
        ],
        0,
        'Kunci A. Literasi informasi tingkat tinggi (siber bela negara) mewajibkan verifikasi sumber primer (lembaga resmi/regulasi sah), triangulasi bukti, serta pemeriksaan konteks kronologis agar tidak terjebak hoaks atau malinformasi.',
        'Metodologi verifikasi informasi: Sumber Primer + Bukti Empiris/Regulasi + Konteks Waktu.'
    ),
    (
        'Integritas · Barang Milik Negara',
        'Seorang ASN diberikan fasilitas perangkat komputer jinjing dan kendaraan operasional yang tercatat sebagai Barang Milik Negara (BMN) untuk menunjang pelaksanaan tugas kedinasan. Wujud tanggung jawab dan integritas dalam pengelolaan BMN tersebut adalah ...',
        [
            'Menggunakan fasilitas tersebut untuk usaha komersial keluarga di luar jam kerja tanpa izin',
            'Membiarkan kerusakan ringan pada perangkat hingga rusak total agar mendapat pengadaan baru',
            'Mengutamakan peminjaman kendaraan dinas untuk keperluan liburan kerabat pada akhir pekan',
            'Memindahtangankan perangkat ke unit lain secara lisan tanpa berita acara serah terima aset',
            'Menggunakan aset sesuai peruntukan kedinasan, merawatnya secara tertib, serta segera melaporkan kerusakan melalui sistem penatausahaan BMN'
        ],
        4,
        'Kunci E. Pengelolaan BMN (PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020) mewajibkan setiap pengguna barang menggunakan aset semata-mata untuk tugas kedinasan, memelihara keamanannya, dan tertib administrasi pelaporan.',
        'Prinsip pengelolaan BMN/aset negara: tepat guna (hanya untuk dinas), terawat, dan tertib pencatatan/pelaporan.'
    )
]

for row in twk:
    add('TWK', *row)

# ==============================================================================
# 2. TES INTELEGENSI UMUM (TIU) — 35 SOAL HOTS (CAT031 - CAT065)
# Kisi-kisi KepmenPANRB & Proyeksi SSCASN 2027:
# - Kemampuan Verbal (Analogi Fungsi/Kausal, Silogisme 3 Premis, Penalaran Analitis)
# - Kemampuan Numerik (Deret Kompleks, Berhitung Cepat, Perbandingan Kuantitatif X-Y, Soal Cerita)
# - Kemampuan Figural/Spasial (Transformasi Matriks, Rotasi, Refleksi, Kombinatorika)
# ==============================================================================
tiu = [
    (
        'Analogi Korelasi Profesi',
        'AUDITOR : TEMUAN AUDIT = PENELITI : ...',
        [
            'Laboratorium terpadu',
            'Jurnal ilmiah',
            'Temuan ilmiah',
            'Instrumen kuesioner',
            'Perguruan tinggi'
        ],
        2,
        'Kunci C. Pola hubungan: [Profesi] melakukan investigasi sistematis untuk menghasilkan [Output Hasil Investigasi]. Auditor memeriksa bukti untuk menghasilkan temuan audit; peneliti meneliti data untuk menghasilkan temuan ilmiah.',
        'Bangun kalimat jembatan yang presisi dan setara kelas katanya (nomina pelaku : nomina hasil kerja).'
    ),
    (
        'Analogi Fungsi Instrumen',
        'BAROMETER : TEKANAN UDARA = HIGROMETER : ...',
        [
            'Kelembapan udara',
            'Kecepatan angin',
            'Curah hujan',
            'Suhu ruangan',
            'Intensitas cahaya'
        ],
        0,
        'Kunci A. Barometer adalah instrumen untuk mengukur tekanan udara; higrometer adalah instrumen untuk mengukur kelembapan udara. (Kecepatan angin = anemometer, curah hujan = ombrometer, suhu = termometer).',
        'Pastikan hubungan alat ukur dengan besaran fisis yang diukur tepat secara ilmiah.'
    ),
    (
        'TIU · Penalaran Induktif',
        'Hasil evaluasi enam puskesmas rawat inap menunjukkan bahwa setiap puskesmas yang menerapkan antrean daring dan penjadwalan dokter spesialis harian berhasil memangkas waktu tunggu pasien hingga di bawah 25 menit selama tiga bulan berturut-turut. Simpulan induktif yang PALING didukung data tersebut adalah ...',
        [
            'Penerapan antrean daring dan jadwal teratur tidak memengaruhi durasi layanan pasien.',
            'Seluruh rumah sakit rujukan nasional dipastikan sudah bebas dari antrean panjang.',
            'Integrasi antrean daring dan jadwal dokter berkaitan erat dengan turunnya waktu tunggu.',
            'Hanya puskesmas yang berlokasi di ibu kota provinsi yang mampu memakai antrean daring.',
            'Jumlah pasien rawat inap turun drastis sejak seluruh dokter bertugas setiap pagi.'
        ],
        2,
        'Trik Cepat: Cocokkan pola data berulang (6 puskesmas, 3 bulan) dengan kalimat sebab-akibat yang terukur tanpa klaim berlebihan → C. Paham Kilat: Kalau enam tempat berbeda sama-sama jadi lebih cepat setelah pakai antrean daring dan jadwal rapi, artinya cara itu memang berhubungan kuat dengan antrean yang lebih singkat. Opsi B salah karena melompat terlalu jauh ke semua rumah sakit nasional, padahal datanya cuma membahas enam puskesmas.',
        'Pada Penalaran Induktif, hindari opsi dengan kata mutlak seperti "seluruh", "pasti", atau "hanya" jika data hanya memuat sebagian sampel.'
    ),
    (
        'TIU · Penalaran Analitis',
        'Lima petugas arsip—Ardi, Bela, Candra, Dini, dan Eko—dijadwalkan bertugas piket Senin sampai Jumat secara bergantian tepat satu orang per hari. Bela bertugas satu hari sebelum Dini. Eko tidak bertugas pada Senin atau Jumat. Candra bertugas pada hari Rabu. Jika Ardi bertugas pada hari Jumat, petugas yang bertugas pada hari Senin adalah ...',
        [
            'Eko karena bukan hari Jumat',
            'Bela sebagai pembuka jadwal',
            'Dini sebelum giliran Bela',
            'Candra tepat di awal pekan',
            'Ardi berganti dari Jumat'
        ],
        1,
        'Trik Cepat: Kunci slot pasti dulu (Rabu = Candra, Jumat = Ardi). Sisa slot = Senin, Selasa, Kamis. Pasangan berurutan Bela-Dini hanya muat di Senin-Selasa → Senin = Bela (B). Paham Kilat: Bayangkan 5 kursi berjejer. Kursi 3 sudah diisi Candra dan kursi 5 diisi Ardi. Karena Bela dan Dini harus duduk sebelahan dengan urutan Bela dulu baru Dini, satu-satunya tempat yang tersisa untuk mereka berdua adalah kursi 1 dan 2, sedangkan Eko di kursi 4. Opsi A salah karena Eko dilarang di hari Senin.',
        'Selalu isi posisi yang sudah terkunci terlebih dahulu, lalu masukkan pasangan berurutan (Bela-Dini) ke ruang kosong yang berdampingan.'
    ),
    (
        'Silogisme Deduktif',
        'Premis 1: Semua anggota Tim Transformasi Digital Birokrasi menguasai analisis keamanan siber dan tata kelola data.\nPremis 2: Rani adalah anggota Tim Transformasi Digital Birokrasi.\nSimpulan yang PASTI benar secara logika formal adalah ...',
        [
            'Semua pegawai yang menguasai keamanan siber pasti anggota Tim Transformasi Digital Birokrasi',
            'Rani adalah ketua Tim Transformasi Digital Birokrasi',
            'Hanya Rani yang menguasai analisis keamanan siber di instansi tersebut',
            'Ada anggota Tim Transformasi Digital Birokrasi yang tidak menguasai tata kelola data',
            'Rani menguasai analisis keamanan siber dan tata kelola data'
        ],
        4,
        'Kunci E. Berdasarkan aturan Barbara / Modus Ponens Kuantor Universal (∀x (P(x) → Q(x)) dan P(Rani), maka Q(Rani)): karena semua anggota tim menguasai kompetensi tersebut dan Rani adalah anggota tim, maka Rani pasti menguasainya.',
        'Jangan membalik premis universal ("Semua A adalah B" tidak berarti "Semua B adalah A").'
    ),
    (
        'Logika · Modus Tollens',
        'Premis 1: Jika pusat data utama mengalami kegagalan daya, maka sistem layanan CAT otomatis beralih ke peladen cadangan (failover).\nPremis 2: Pada sesi ujian hari ini, sistem layanan CAT tidak beralih ke peladen cadangan.\nSimpulan yang sah adalah ...',
        [
            'Pusat data utama mengalami perlambatan jaringan ringan',
            'Peladen cadangan sedang mengalami kerusakan perangkat keras',
            'Pusat data utama tidak mengalami kegagalan daya',
            'Pusat data utama dan peladen cadangan sama-sama mengalami kegagalan',
            'Sistem layanan CAT tidak memiliki peladen utama'
        ],
        2,
        'Kunci C. Pola Modus Tollens: Premis 1 (P → Q), Premis 2 (~Q), maka Simpulan (~P). Karena akibat (beralih ke cadangan) tidak terjadi, maka sebab (pusat data utama gagal daya) pasti tidak terjadi.',
        'Rumus wajib TIU Logika: P → Q dan ~Q menghasilkan ~P (Modus Tollens).'
    ),
    (
        'Silogisme Kuantor Eksistensial',
        'Premis 1: Sebagian aparatur di Kementerian X adalah analis kebijakan ahli madya.\nPremis 2: Semua analis kebijakan ahli madya di Kementerian X mampu menyusun pemodelan dampak regulasi (Regulatory Impact Assessment).\nSimpulan yang paling tepat adalah ...',
        [
            'Sebagian aparatur di Kementerian X mampu menyusun pemodelan dampak regulasi',
            'Semua aparatur di Kementerian X adalah analis kebijakan ahli madya',
            'Semua penyusun pemodelan dampak regulasi adalah aparatur Kementerian X',
            'Tidak ada aparatur Kementerian X yang gagal menyusun pemodelan dampak regulasi',
            'Semua aparatur di Kementerian X mampu menyusun pemodelan dampak regulasi'
        ],
        0,
        'Kunci A. Jika Premis 1 berkuantor partikular ("Sebagian A adalah B") dan Premis 2 berkuantor universal ("Semua B adalah C"), maka irisannya menghasilkan simpulan partikular: "Sebagian A adalah C".',
        'Aturan Silogisme: Universal + Partikular ("Sebagian/Beberapa") SELALU menghasilkan kesimpulan Partikular ("Sebagian/Beberapa").'
    ),
    (
        'Logika · Negasi Kuantor',
        'Ingkaran (negasi) yang tepat secara logika matematika untuk pernyataan "Semua berkas permohonan CPNS tahun 2027 telah terverifikasi secara biometrik" adalah ...',
        [
            'Semua berkas permohonan CPNS tahun 2027 belum terverifikasi secara biometrik',
            'Tidak ada satu pun berkas permohonan CPNS tahun 2027 yang telah terverifikasi secara biometrik',
            'Sebagian berkas permohonan CPNS tahun 2027 telah terverifikasi secara biometrik',
            'Ada (sekurang-kurangnya satu) berkas permohonan CPNS tahun 2027 yang belum terverifikasi secara biometrik',
            'Seluruh berkas permohonan selalu terverifikasi secara biometrik setiap tahun'
        ],
        3,
        'Kunci D. Negasi dari kuantor universal ~(∀x P(x)) adalah kuantor eksistensial ∃x (~P(x)): "Ada / Beberapa / Sekurang-kurangnya satu berkas yang TIDAK/BELUM memenuhi P".',
        'Ingat: Negasi dari "Semua P" BUKAN "Semua tidak P", melainkan "Ada/Sebagian yang tidak P".'
    ),
    (
        'Numerik · Deret Rekurensi',
        'Perhatikan pola barisan bilangan berikut: 3, 7, 15, 31, 63, 127, ... Suku ke-7 yang tepat untuk melanjutkan deret tersebut adalah ...',
        [
            '247',
            '255',
            '254',
            '256',
            '251'
        ],
        1,
        'Kunci B. Pola deret adalah U(n) = 2×U(n-1) + 1 (atau 2^(n+1) - 1): 3×2+1=7; 7×2+1=15; 15×2+1=31; 31×2+1=63; 63×2+1=127; maka suku berikutnya = 127×2 + 1 = 255.',
        'Jika angka deret membesar sekitar dua kali lipat, uji pola ×2 + k atau ×2 - k.'
    ),
    (
        'Numerik · Deret Aritmetika Tingkat Dua',
        'Tentukan bilangan berikutnya pada barisan berikut: 2, 5, 10, 17, 26, 37, ...',
        [
            '46',
            '48',
            '49',
            '52',
            '50'
        ],
        4,
        'Kunci E. Selisih antarsuku berturut-turut adalah bilangan ganjil berurutan: +3, +5, +7, +9, +11. Selisih berikutnya adalah +13, sehingga 37 + 13 = 50 (atau rumus n² + 1 untuk n=7 → 7² + 1 = 50).',
        'Kenali bilangan di sekitar kuadrat sempurna (n² + 1: 2, 5, 10, 17, 26, 37, 50).'
    ),
    (
        'Numerik · Deret Geometri Rasio Pecahan',
        'Perhatikan barisan geometri berikut: 243, 81, 27, 9, 3, ... Nilai suku berikutnya adalah ...',
        [
            '0',
            '2',
            '1',
            '1/3',
            '6'
        ],
        2,
        'Kunci C. Setiap suku dibagi 3 (rasio r = 1/3): 243÷3=81, 81÷3=27, 27÷3=9, 9÷3=3, maka suku berikutnya adalah 3 ÷ 3 = 1.',
        'Hati-hati: 3 dibagi 3 adalah 1, bukan 0.'
    ),
    (
        'Numerik · Deret Huruf Bertingkat',
        'Perhatikan pola barisan huruf alfabet berikut: A, C, F, J, O, ... Huruf yang tepat untuk mengisi titik-titik tersebut adalah ...',
        [
            'U',
            'T',
            'S',
            'V',
            'W'
        ],
        0,
        'Kunci A. Konversi ke nomor urut alfabet (A=1..Z=26): A(1), C(3), F(6), J(10), O(15). Selisihnya bertambah +2, +3, +4, +5. Maka langkah berikutnya +6 → 15 + 6 = 21. Huruf ke-21 adalah U.',
        'Hafalkan patokan posisi alfabet kelipatan 5: E=5, J=10, O=15, T=20, Y=25.'
    ),
    (
        'Numerik · Aritmetika Persentase',
        'Dalam evaluasi penyerapan anggaran triwulan pertama, sebuah unit kerja telah merealisasikan 18% dari pagu kegiatan sebesar Rp250.000.000,00. Nilai realisasi anggaran tersebut dalam juta rupiah adalah ...',
        [
            '35 juta',
            '40 juta',
            '50 juta',
            '45 juta',
            '55 juta'
        ],
        3,
        'Kunci D. 18% × 250 = (18 / 100) × 250 = (18 × 5) / 2 = 9 × 5 = 45 juta rupiah.',
        'Trik hitung cepat: a% dari b sama dengan b% dari a. 18% dari 250 = 250% dari 18 = 2,5 × 18 = 45.'
    ),
    (
        'Numerik · Operasi Pecahan Campuran',
        'Hasil dari operasi pecahan (3/4 + 2/3) adalah ...',
        [
            '5/7',
            '17/12',
            '13/12',
            '7/12',
            '15/12'
        ],
        1,
        'Kunci B. Samakan penyebut dengan KPK(4, 3) = 12: (3×3)/12 + (2×4)/12 = (9 + 8)/12 = 17/12.',
        'Kali silang cepat untuk penyebut koprima: (3×3 + 4×2) / (4×3) = 17/12.'
    ),
    (
        'Numerik · Perbandingan Proporsional',
        'Perbandingan jumlah peserta formasi teknis pria dan wanita di suatu titik lokasi ujian CAT BKN adalah 3 : 5. Apabila jumlah seluruh peserta di ruangan tersebut adalah 64 orang, maka banyaknya peserta wanita adalah ...',
        [
            '24 orang',
            '30 orang',
            '32 orang',
            '36 orang',
            '40 orang'
        ],
        4,
        'Kunci E. Jumlah bagian rasio = 3 + 5 = 8 bagian. Nilai 1 bagian = 64 ÷ 8 = 8 orang. Jumlah peserta wanita (5 bagian) = 5 × 8 = 40 orang.',
        'Rumus cepat rasio: [Rasio Ditanya / Total Rasio] × Total Nilai = (5/8) × 64 = 40.'
    ),
    (
        'Numerik · Statistika Rata-Rata',
        'Nilai rata-rata simulasi SKD dari 5 sesi latihan seorang peserta adalah 412. Jika jumlah nilai pada 4 sesi pertamanya adalah 1.620, maka nilai yang diperoleh peserta tersebut pada sesi kelima adalah ...',
        [
            '425',
            '435',
            '440',
            '445',
            '450'
        ],
        2,
        'Kunci C. Total nilai 5 sesi = 5 × 412 = 2.060. Nilai sesi kelima = Total 5 sesi − Total 4 sesi = 2.060 − 1.620 = 440.',
        'Gunakan hubungan dasar rata-rata: Jumlah Data = Banyak Data × Rata-rata.'
    ),
    (
        'Numerik · Aritmetika Sosial',
        'Pengadaan lisensi perangkat lunak edukasi memiliki harga katalog Rp200.000,00 per unit dan memperoleh potongan harga kontrak katalog elektronik sebesar 15%. Harga bersih per unit yang dibayarkan setelah diskon adalah ...',
        [
            'Rp170.000,00',
            'Rp175.000,00',
            'Rp180.000,00',
            'Rp185.000,00',
            'Rp190.000,00'
        ],
        0,
        'Kunci A. Setelah diskon 15%, persentase yang dibayar adalah 100% − 15% = 85%. Maka harga akhir = 85% × Rp200.000,00 = 85 × Rp2.000,00 = Rp170.000,00.',
        'Langsung kalikan (100% - %diskon) dengan harga awal agar cukup satu langkah perkalian.'
    ),
    (
        'Numerik · Perubahan Persentase Bertingkat',
        'Indeks volume transaksi layanan daring suatu instansi awalnya bernilai 100. Pada semester pertama indeks tersebut naik 20%, kemudian pada semester kedua turun 20% dari capaian semester pertama. Nilai indeks pada akhir semester kedua adalah ...',
        [
            '80',
            '100',
            '104',
            '96',
            '120'
        ],
        3,
        'Kunci D. Akhir semester I = 100 × 1,20 = 120. Akhir semester II (turun 20% dari 120) = 120 × 0,80 = 96. (Bukan kembali ke 100 karena basis penurunan 20% dihitung dari 120, yaitu berkurang 24).',
        'Rumus perubahan bertingkat +p% lalu -p% selalu menghasilkan penurunan bersih sebesar -(p²/100)% → -(20²/100)% = -4% → 96.'
    ),
    (
        'Numerik · Perbandingan Berbalik Nilai',
        'Tim digitalisasi arsip yang terdiri atas 6 petugas mampu menyelesaikan pemindaian seluruh dokumen kepegawaian dalam waktu 12 hari. Dengan produktivitas rata-rata per orang yang identik, jika tim diperkuat menjadi 9 petugas, waktu yang diperlukan untuk menyelesaikan pekerjaan yang sama adalah ...',
        [
            '6 hari',
            '8 hari',
            '9 hari',
            '10 hari',
            '18 hari'
        ],
        1,
        'Kunci B. Beban kerja total = 6 petugas × 12 hari = 72 orang-hari (man-days). Jika dikerjakan oleh 9 petugas, waktu selesai = 72 ÷ 9 = 8 hari.',
        'Pada perbandingan berbalik nilai (pekerja vs waktu): P1 × T1 = P2 × T2.'
    ),
    (
        'Numerik · Laju Kerja Gabungan',
        'Mesin pemindai A dapat memproses satu bundel lembar jawaban dalam waktu 6 jam jika bekerja sendiri, sedangkan mesin pemindai B dapat memproses bundel yang sama dalam waktu 3 jam. Jika kedua mesin dioperasikan secara bersamaan, waktu yang dibutuhkan untuk menyelesaikan satu bundel tersebut adalah ...',
        [
            '1 jam',
            '1,5 jam',
            '3 jam',
            '4,5 jam',
            '2 jam'
        ],
        4,
        'Kunci E. Laju gabungan per jam = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 bundel per jam. Maka waktu untuk 1 bundel penuh = 1 ÷ (1/2) = 2 jam.',
        'Rumus cepat kerja bersama 2 pihak: T_gabungan = (A × B) / (A + B) = (6 × 3) / (6 + 3) = 18 / 9 = 2 jam.'
    ),
    (
        'Numerik · Jarak, Waktu & Kecepatan',
        'Kendaraan operasional pengantar logistik ujian menempuh jarak antarkota sejauh 150 km dalam waktu 2 jam 30 menit. Kecepatan rata-rata kendaraan tersebut adalah ...',
        [
            '50 km/jam',
            '55 km/jam',
            '60 km/jam',
            '65 km/jam',
            '75 km/jam'
        ],
        2,
        'Kunci C. Waktu tempuh = 2 jam 30 menit = 2,5 jam (5/2 jam). Kecepatan rata-rata v = s / t = 150 ÷ 2,5 = 150 × (2/5) = 60 km/jam.',
        'Ubah menit ke pecahan jam terlebih dahulu (30 menit = 0,5 jam = 1/2 jam).'
    ),
    (
        'Numerik · Rata-Rata Harmonik Kecepatan',
        'Seorang pengawas ujian menempuh rute perjalanan pergi-pulang dengan jarak yang sama persis. Saat berangkat ke lokasi ujian, kecepatan rata-ratanya 60 km/jam, sedangkan saat pulang kecepatan rata-ratanya 40 km/jam karena hujan. Kecepatan rata-rata untuk seluruh perjalanan pergi-pulang tersebut adalah ...',
        [
            '48 km/jam',
            '50 km/jam',
            '45 km/jam',
            '52 km/jam',
            '55 km/jam'
        ],
        0,
        'Kunci A. Karena jarak pergi dan pulang sama, gunakan rata-rata harmonik: v_rata = (2 × v1 × v2) / (v1 + v2) = (2 × 60 × 40) / (60 + 40) = 4.800 / 100 = 48 km/jam. (Jebakan klasik adalah memilih rata-rata aritmetika 50 km/jam).',
        'Untuk jarak pergi-pulang yang sama, JANGAN rata-ratakan(v1+v2)/2; gunakan rumus harmonik 2·v1·v2 / (v1+v2).'
    ),
    (
        'Numerik · Persamaan Linear & Perbandingan Kuantitatif',
        'Diketahui persamaan linear 3x − 7 = 20 dan nilai y = 8. Hubungan kuantitatif dan nilai x yang memenuhi persamaan tersebut adalah ...',
        [
            'x = 7 dan x < y',
            'x = 8 dan x = y',
            'x = 10 dan x > y',
            'x = 9 dan x > y',
            'x = 11 dan x > y'
        ],
        3,
        'Kunci D. Dari 3x − 7 = 20 → 3x = 27 → x = 9. Karena x = 9 dan y = 8, maka diperoleh x = 9 dan x > y.',
        'Selesaikan nilai x secara aljabar terlebih dahulu sebelum membandingkannya dengan kuantitas y.'
    ),
    (
        'Numerik · Sistem Persamaan Linear Dua Variabel',
        'Untuk kelengkapan meja registrasi peserta ujian, pembelian 2 pak buku catatan dan 3 pak pena menghabiskan biaya Rp19.000,00. Sementara itu, pembelian 1 pak buku catatan dan 1 pak pena dengan jenis yang sama berbiaya Rp8.000,00. Harga 1 pak buku catatan tersebut adalah ...',
        [
            'Rp3.000,00',
            'Rp5.000,00',
            'Rp4.000,00',
            'Rp6.000,00',
            'Rp7.000,00'
        ],
        1,
        'Kunci B. Misalkan buku = B dan pena = P. (1) 2B + 3P = 19.000; (2) B + P = 8.000 → kalikan 3 menjadi 3B + 3P = 24.000. Kurangkan persamaan (2)×3 dengan (1): (3B + 3P) − (2B + 3P) = 24.000 − 19.000 → B = Rp5.000,00.',
        'Eliminasi variabel yang tidak ditanyakan (pena) agar langsung memperoleh nilai variabel yang dicari (buku).'
    ),
    (
        'Numerik · Eksponen & Akar Kuadrat',
        'Nilai dari ekspresi aritmetika (√144 + 2³) adalah ...',
        [
            '14',
            '16',
            '18',
            '24',
            '20'
        ],
        4,
        'Kunci E. √144 = 12 dan 2³ = 2 × 2 × 2 = 8. Maka 12 + 8 = 20.',
        'Hitung nilai akar dan pangkat secara terpisah sebelum menjumlahkannya.'
    ),
    (
        'Numerik · Teori Peluang',
        'Dalam sebuah simulasi pengacakan nomor sesi menggunakan satu dadu bermata enam (1 sampai 6) yang setimbang, peluang munculnya mata dadu bernomor bilangan genap pada satu kali pelemparan adalah ...',
        [
            '1/6',
            '1/3',
            '1/2',
            '2/3',
            '5/6'
        ],
        2,
        'Kunci C. Ruang sampel S = {1, 2, 3, 4, 5, 6} dengan n(S) = 6. Kejadian muncul bilangan genap E = {2, 4, 6} dengan n(E) = 3. Maka P(E) = n(E)/n(S) = 3/6 = 1/2.',
        'Peluang = Banyak kejadian yang memenuhi syarat dibagi total seluruh titik sampel.'
    ),
    (
        'Numerik · Kombinatorika',
        'Dari 5 orang analis kebijakan yang memenuhi syarat, akan dipilih 2 orang untuk mewakili instansi dalam gugus tugas lintas kementerian dengan kedudukan yang setara (tanpa pembedaan jabatan ketua/wakil). Banyaknya susunan pasangan berbeda yang dapat dipilih adalah ...',
        [
            '10 cara',
            '20 cara',
            '5 cara',
            '15 cara',
            '25 cara'
        ],
        0,
        'Kunci A. Karena urutan/jabatan tidak dibedakan (memilih A-B sama dengan B-A), gunakan Kombinasi C(5, 2) = (5 × 4) / (2 × 1) = 20 / 2 = 10 cara.',
        'Jika jabatan/urutan TIDAK dibedakan = Kombinasi (bagi dengan k!). Jika jabatan dibedakan (Ketua & Sekretaris) = Permutasi.'
    ),
    (
        'Numerik · Diagram Venn & Himpunan',
        'Dari 50 peserta pelatihan dasar CPNS, tercatat 30 orang mengikuti kelas peminatan Analisis Data, 25 orang mengikuti kelas Perancangan Regulasi, dan 10 orang mengikuti kedua kelas tersebut sekaligus. Banyaknya peserta yang TIDAK mengikuti kedua kelas peminatan tersebut adalah ...',
        [
            '0 orang',
            '10 orang',
            '15 orang',
            '5 orang',
            '20 orang'
        ],
        3,
        'Kunci D. Gunakan prinsip inklusi-eksklusi: n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 30 + 25 − 10 = 45 orang. Maka yang tidak mengikuti keduanya = Total − n(A ∪ B) = 50 − 45 = 5 orang.',
        'Rumus Himpunan 2 Irisan: Total = Suka A + Suka B - Suka Keduanya + Tidak Suka Keduanya.'
    ),
    (
        'Numerik · Ukuran Pemusatan Data',
        'Lima unit pelayanan memperoleh skor indeks kepuasan masyarakat sebagai berikut: 4, 7, 9, 10, 15. Nilai median (nilai tengah) dari gugus data terurut tersebut adalah ...',
        [
            '7',
            '9',
            '10',
            '8',
            '11'
        ],
        1,
        'Kunci B. Data sudah terurut dari terkecil ke terbesar (4, 7, 9, 10, 15) dengan jumlah data ganjil (n = 5). Median terletak pada data ke-(5+1)/2 = data ke-3, yaitu 9.',
        'Pastikan data selalu diurutkan terlebih dahulu sebelum mengambil titik tengah (median).'
    ),
    (
        'Numerik · Laju Pertumbuhan',
        'Jumlah dokumen sertifikat elektronik yang diterbitkan oleh suatu balai sertifikasi meningkat dari 120 dokumen per jam menjadi 150 dokumen per jam setelah pembaruan server. Persentase kenaikan kapasitas penerbitan tersebut adalah ...',
        [
            '15%',
            '20%',
            '30%',
            '35%',
            '25%'
        ],
        4,
        'Kunci E. Selisih kenaikan = 150 − 120 = 30. Persentase kenaikan dihitung terhadap nilai awal (120): (30 / 120) × 100% = (1 / 4) × 100% = 25%.',
        'Penyebut pada rumus persentase kenaikan/penurunan SELALU menggunakan nilai awal, bukan nilai akhir.'
    ),
    (
        'Numerik · Sistem Rasio Usia',
        'Perbandingan masa kerja (dalam tahun) antara pegawai senior dan pegawai junior adalah 5 : 3. Jika jumlah masa kerja keduanya saat ini adalah 32 tahun, maka selisih masa kerja kedua pegawai tersebut adalah ...',
        [
            '4 tahun',
            '6 tahun',
            '8 tahun',
            '10 tahun',
            '12 tahun'
        ],
        2,
        'Kunci C. Jumlah rasio = 5 + 3 = 8 bagian = 32 tahun → 1 bagian = 4 tahun. Selisih rasio = 5 − 3 = 2 bagian → 2 × 4 tahun = 8 tahun.',
        'Selisih = [(5 - 3) / (5 + 3)] × 32 = (2/8) × 32 = 8 tahun.'
    ),
    (
        'Numerik · Skala Peta & Geospasial',
        'Pada peta tata ruang wilayah berskala 1 : 250.000, jarak lurus antara gedung pusat pelayanan terpadu dan kantor kecamatan terukur sepanjang 4 cm. Jarak sebenarnya kedua lokasi tersebut di lapangan adalah ...',
        [
            '10 km',
            '1 km',
            '5 km',
            '25 km',
            '100 km'
        ],
        0,
        'Kunci A. Jarak sebenarnya = 4 cm × 250.000 = 1.000.000 cm. Karena 1 km = 100.000 cm, maka 1.000.000 ÷ 100.000 = 10 km.',
        'Konversi cepat cm ke km: coret 5 angka nol di belakang.'
    ),
    (
        'Figural & Spasial · Rotasi Objek',
        'Sebuah simbol anak panah pada matriks figural awalnya menunjuk lurus ke arah ATAS (0°). Jika objek tersebut mengalami transformasi rotasi sebesar 90° searah jarum jam sebanyak tiga tahapan berturut-turut, maka arah mata panah pada matriks akhir adalah ...',
        [
            'Menunjuk ke arah Atas (0°)',
            'Menunjuk ke arah Kanan (90°)',
            'Menunjuk ke arah Bawah (180°)',
            'Menunjuk ke arah Kiri (270°)',
            'Menunjuk menyerong ke Kanan Atas (45°)'
        ],
        3,
        'Kunci D. Rotasi 90° searah jarum jam (clockwise) sebanyak 3 kali setara dengan rotasi 270° searah jarum jam (atau 90° berlawanan arah jarum jam): Atas → Kanan (1) → Bawah (2) → Kiri (3).',
        'Rotasi 3 × 90° searah jarum jam sama artinya dengan 1 × 90° berlawanan arah jarum jam.'
    ),
    (
        'Figural & Spasial · Refleksi Koordinat',
        'Pada bidang koordinat Kartesius, sebuah bangun memiliki titik sudut acuan di koordinat (2, 1). Apabila bangun tersebut dicerminkan (refleksi) terhadap garis vertikal sumbu-Y (garis x = 0), maka koordinat bayangan titik sudut tersebut adalah ...',
        [
            '(2, −1)',
            '(−2, 1)',
            '(1, 2)',
            '(−1, 2)',
            '(−2, −1)'
        ],
        1,
        'Kunci B. Pencerminan terhadap sumbu-Y (garis x = 0) membalik posisi horizontal (absis x berubah tanda menjadi −x) sedangkan posisi vertikal (ordinat y) tetap: (x, y) → (−x, y), sehingga (2, 1) → (−2, 1).',
        'Refleksi terhadap sumbu-Y (x=0): ubah tanda x. Refleksi terhadap sumbu-X (y=0): ubah tanda y.'
    ),
    (
        'Penalaran Analitis · Penjadwalan',
        'Dalam tahapan verifikasi empat dokumen proyek strategis (Dokumen A, B, C, dan D), berlaku aturan urutan sebagai berikut:\n(1) Dokumen A harus selesai diverifikasi sebelum Dokumen B.\n(2) Dokumen B harus selesai diverifikasi sebelum Dokumen C.\n(3) Dokumen D hanya boleh diverifikasi setelah Dokumen C selesai.\nUrutan verifikasi dokumen dari yang paling awal hingga paling akhir yang memenuhi seluruh syarat adalah ...',
        [
            'B − A − C − D',
            'A − C − B − D',
            'D − A − B − C',
            'A − B − D − C',
            'A − B − C − D'
        ],
        4,
        'Kunci E. Dari syarat (1) A < B, syarat (2) B < C, dan syarat (3) C < D. Jika dirangkaikan secara transitif diperoleh urutan tunggal yang valid: A − B − C − D.',
        'Susun rantai ketergantungan dengan tanda "<" (A < B < C < D) lalu cocokkan dengan opsi.'
    )
]

for row in tiu:
    add('TIU', *row)

# ==============================================================================
# 3. TES KARAKTERISTIK PRIBADI (TKP) — 45 SOAL HOTS (CAT066 - CAT110)
# Kisi-kisi KepmenPANRB & Proyeksi SSCASN 2027 (Bobot Gradasi 1 s.d. 5):
# - Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Teknologi Informasi & Komunikasi
#   (Keamanan Siber, UU PDP, AI Governance), Profesionalisme, & Anti-Radikalisme
# ==============================================================================
cases = [
    (
        'Pelayanan Publik',
        'Pada jam sibuk pelayanan terpadu, sistem antrean elektronik mengalami perlambatan jaringan pusat sehingga waktu tunggu warga bertambah lama dan suasana ruang tunggu mulai resah. Sebagai petugas garda depan, tindakan Anda yang paling efektif adalah ...',
        'Mengomunikasikan kendala teknis secara jujur dan santun, menertibkan antrean secara terstruktur, serta mengaktifkan prosedur layanan cadangan (SOP kontingensi) agar permohonan warga tetap terproses',
        'Menjelaskan adanya gangguan jaringan kepada warga yang bertanya sembari berkoordinasi dengan tim teknis TI untuk mempercepat pemulihan',
        'Membantu warga yang berdiri paling dekat dengan loket Anda terlebih dahulu tanpa mengatur pengumuman untuk seluruh ruang tunggu',
        'Tetap bekerja dalam diam di balik layar komputer tanpa memberikan penjelasan apa pun agar tidak memicu perdebatan',
        'Meminta seluruh warga yang sudah mengantre untuk pulang dan kembali lagi pada hari kerja berikutnya tanpa kepastian',
        'Komunikasi proaktif, pengendalian situasi, dan aktivasi prosedur kontingensi resmi menjaga kepastian layanan publik saat krisis teknis.'
    ),
    (
        'Jejaring Kerja & Kolaborasi',
        'Seorang rekan kerja di tim Anda tampak kesulitan mengoperasikan modul pelaporan kinerja digital yang baru diluncurkan, sementara seluruh target pekerjaan harian Anda sendiri sudah tuntas lebih awal. Sikap Anda adalah ...',
        'Membimbing rekan tersebut secara sistematis pada bagian alur yang belum dipahami dan memastikannya mampu mengoperasikan modul secara mandiri untuk pelaporan berikutnya',
        'Mengirimkan tautan dokumen panduan pengguna dan menawarkan diri untuk berdiskusi jika masih ada langkah yang membingungkan',
        'Menunjukkan cara menekan satu tombol fitur secara cepat tanpa memastikan apakah rekan tersebut memahami alur datanya',
        'Mengambil alih seluruh pembuatan laporan rekan tersebut menggunakan komputer Anda agar tim cepat pulang tanpa mengajarkan caranya',
        'Membiarkannya mencari bantuan ke bagian lain karena tugas pokok Anda sendiri sudah selesai',
        'Pemberdayaan rekan kerja (coaching) membangun kapasitas jangka panjang tim tanpa menimbulkan ketergantungan.'
    ),
    (
        'Profesionalisme & Integritas',
        'Menjelang penutupan evaluasi triwulanan, atasan langsung meminta Anda menaikkan angka persentase realisasi program di atas fakta lapangan tanpa dokumen bukti pendukung agar unit kerja tidak mendapat catatan merah. Tindakan Anda adalah ...',
        'Menolak pemalsuan data secara santun dengan memaparkan bukti objektif risiko audit, sekaligus menyusun laporan capaian riil yang disertai rencana percepatan perbaikan yang konkret',
        'Meminta arahan tertulis atas instruksi tersebut sambil tetap mempertahankan draf data asli yang memiliki dokumen pertanggungjawaban sah',
        'Menolak permintaan atasan secara singkat tanpa menawarkan solusi pemulihan kinerja unit kerja',
        'Menunda pengiriman laporan hingga melewati batas waktu agar tidak perlu menandatangani dokumen tersebut',
        'Mengubah angka capaian sesuai keinginan atasan demi menjaga hubungan baik di lingkungan unit kerja',
        'Integritas profesional memadukan keteguhan pada kebenaran data (akuntabilitas) dengan solusi konstruktif untuk memperbaiki kinerja riil.'
    ),
    (
        'Pelayanan Publik',
        'Seorang pengguna layanan datang ke loket pengaduan dengan nada bicara tinggi dan mengkritik keras prosedur verifikasi yang menurutnya berbelit-belit. Respons profesional Anda sebagai pelayan publik adalah ...',
        'Mendengarkan keluhannya secara aktif dengan tenang, memvalidasi pokok kendala berkasnya, lalu memberikan solusi penyelesaian yang jelas sesuai standar pelayanan',
        'Menerima keluhannya dengan sopan dan membantu mengarahkan pengguna tersebut untuk mengisi formulir kanal pengaduan resmi',
        'Menjelaskan dasar regulasi prosedur verifikasi secara formal setelah pengguna tersebut selesai berbicara',
        'Langsung mengalihkan pengguna tersebut ke meja rekan kerja lain tanpa memberikan penjelasan awal',
        'Membalas argumen pengguna tersebut dengan nada tinggi agar wibawa petugas tetap dihormati',
        'De-eskalasi emosi melalui active listening diikuti penyelesaian masalah konkret merupakan standar tertinggi pelayanan publik.'
    ),
    (
        'Teknologi Informasi & UU PDP',
        'Anda baru saja menyadari bahwa lampiran surat elektronik yang berisi data pribadi pemohon layanan (termasuk NIK dan riwayat pengajuan) tidak sengaja terkirim ke alamat surel pihak eksternal yang salah. Berdasarkan protokol keamanan siber dan UU Pelindungan Data Pribadi, langkah Anda adalah ...',
        'Segera melaporkan insiden kebocoran data ke tim keamanan informasi/PPID, menjalankan prosedur mitigasi resmi untuk membatasi dampak, dan mendokumentasikan kronologi penanganan secara lengkap',
        'Menghubungi pejabat penanggung jawab keamanan informasi di unit kerja dan mengikuti instruksi pemulihan yang diberikan',
        'Mengirim pesan pribadi kepada penerima agar menghapus surel tersebut namun tidak melaporkannya ke tim keamanan internal',
        'Menunggu apakah penerima surel tersebut memberikan balasan sebelum memutuskan langkah lebih lanjut',
        'Menghapus pesan tersebut dari folder "Terkirim" di komputer Anda agar kesalahan tidak diketahui oleh atasan',
        'Insiden data pribadi wajib ditangani melalui pelaporan insiden resmi (incident response) dalam batas waktu ketat agar mitigasi hukum dan teknis dapat berjalan.'
    ),
    (
        'Pelayanan Publik Inklusif',
        'Seorang warga lanjut usia datang seorang diri dan tampak kebingungan saat harus mengisi formulir permohonan layanan berbasis layar sentuh di anjungan mandiri. Tindakan Anda adalah ...',
        'Mendampingi warga lansia tersebut dengan sabar langkah demi langkah, menjaga kerahasiaan kata sandi/data pribadinya, dan memastikan persetujuan akhir dilakukan oleh warga yang bersangkutan',
        'Menjelaskan tahapan pengisian di layar secara perlahan dan memeriksa pemahamannya sebelum membantu menavigasi menu',
        'Memberikan selebaran petunjuk teknis cetak lalu kembali ke meja kerja Anda',
        'Mengambil alih perangkat dan mengisi seluruh kolom formulir berdasarkan asumsi pribadi tanpa bertanya kepada warga tersebut',
        'Meminta warga lansia tersebut pulang terlebih dahulu dan kembali lagi bersama anggota keluarganya yang lebih muda',
        'Pendampingan kelompok rentan harus memadukan empati pelayanan dengan perlindungan privasi dan otonomi data pemohon.'
    ),
    (
        'Jejaring Kerja',
        'Dalam rapat gugus tugas lintas bidang, terjadi perdebatan tajam antara dua kelompok pegawai mengenai metode pengolahan data survei yang akan dipakai. Sebagai koordinator teknis, langkah Anda adalah ...',
        'Memfasilitasi kesepakatan matriks kriteria objektif (akurasi, waktu, dan kepatuhan regulasi), membandingkan bukti uji kedua metode, lalu menetapkan keputusan bersama berbasis data',
        'Mendengarkan argumen kedua kelompok secara berimbang dan merangkum kelebihan serta risiko masing-masing metode di papan diskusi',
        'Langsung mengadakan pemungutan suara cepat sebelum dampak teknis kedua metode selesai dibahas',
        'Menetapkan metode yang diusulkan oleh pegawai dengan pangkat paling senior tanpa meninjau bukti teknis',
        'Menunda rapat tanpa batas waktu untuk menghindari ketegangan antaranggota tim',
        'Pengambilan keputusan kolaboratif berbasis bukti (evidence-based consensus) menjaga objektivitas sekaligus kohesi tim.'
    ),
    (
        'Profesionalisme',
        'Pada hari yang sama, Anda menerima dua penugasan strategis dari pimpinan dengan tenggat waktu yang berhimpitan, padahal keduanya membutuhkan analisis data mendalam. Tindakan Anda yang paling profesional adalah ...',
        'Memetakan bobot dampak dan urgensi kedua tugas, lalu segera mengonfirmasi skala prioritas serta menyepakati jadwal penyelesaian yang realistis bersama pimpinan',
        'Menyusun draf jadwal pengerjaan mandiri dan melaporkan potensi keterlambatan salah satu tugas kepada pimpinan',
        'Meminta rekan kerja lain mengerjakan sebagian tugas tanpa menyelaraskan standar kualitas dan prioritas dengan pimpinan',
        'Mengerjakan tugas yang paling mudah terlebih dahulu tanpa memberi kabar mengenai status tugas yang lebih kompleks',
        'Menolak kedua penugasan tersebut dengan alasan beban kerja harian sudah penuh',
        'Manajemen prioritas yang proaktif dan komunikatif mencegah kegagalan mutu maupun keterlambatan tersembunyi.'
    ),
    (
        'Teknologi Informasi & Inovasi',
        'Anda menemukan metode otomasi validasi dokumen berbasis skrip sumber terbuka yang berpotensi memangkas waktu kerja tim hingga separuh waktu biasanya. Sikap Anda yang paling tepat adalah ...',
        'Mengkaji kesesuaian keamanan dan regulasi metode tersebut, menyusun proposal uji coba terbatas (sandbox/pilot), serta mengajukan persetujuan pimpinan sebelum diimplementasikan',
        'Mendiskusikan potensi manfaat dan risiko teknis metode otomasi tersebut bersama rekan satu tim pada rapat evaluasi mingguan',
        'Membagikan tautan artikel metode tersebut ke grup percakapan kantor tanpa penjelasan atau rencana tindak lanjut',
        'Menyimpan temuan metode tersebut untuk diri sendiri tanpa rencana mempelajarinya lebih lanjut',
        'Langsung mengganti sistem kerja resmi di server produksi menggunakan skrip tersebut tanpa izin dan tanpa audit keamanan',
        'Inovasi birokrasi (Nilai Adaptif) harus berjalan seiring dengan tata kelola keamanan informasi dan uji coba terukur.'
    ),
    (
        'Profesionalisme & Integritas',
        'Seorang sahabat lama Anda datang ke kantor layanan dan meminta agar berkas perizinannya langsung diproses di urutan pertama tanpa melalui antrean reguler meskipun tidak ada kondisi darurat. Sikap Anda adalah ...',
        'Menjelaskan prosedur antrean secara ramah dan tegas tanpa memberikan pengecualian, sembari memberikan panduan kelengkapan berkas agar prosesnya berjalan efisien melalui jalur resmi',
        'Menjelaskan aturan antrean yang berlaku di instansi dan memintanya mengambil nomor antrean sesuai urutan kedatangan',
        'Menolak permintaan sahabat tersebut dengan kalimat ketus tanpa memberikan penjelasan prosedur',
        'Menyarankannya datang kembali pada jam istirahat saat petugas loket lain yang berjaga',
        'Memasukkan berkas sahabat tersebut ke tumpukan paling atas secara diam-diam agar tidak terlihat pemohon lain',
        'Imparsialitas layanan menuntut ketegasan menolak nepotisme yang dibarengi komunikasi santun dan edukasi jalur resmi.'
    ),
    (
        'Profesionalisme & Akuntabilitas',
        'Sesaat setelah laporan rekapitulasi anggaran dikirimkan ke unit eselon di atasnya, Anda menemukan adanya kekeliruan formula tabel pada salah satu lampiran yang dapat memengaruhi interpretasi data. Tindakan Anda adalah ...',
        'Segera melaporkan kekeliruan beserta analisis dampaknya kepada atasan, mengirimkan dokumen revisi resmi yang telah terverifikasi, dan memperketat daftar periksa (checklist) kendali mutu',
        'Melaporkan temuan kesalahan tersebut kepada atasan dan segera mengirimkan berkas koreksi yang benar',
        'Memberitahukan kesalahan tersebut hanya kepada rekan semeja tanpa menginformasikan kepada unit penerima laporan',
        'Mengganti berkas di folder berbagi secara diam-diam tanpa pemberitahuan resmi mengenai perubahan angka',
        'Mendiamkan kekeliruan tersebut dan berharap tim verifikator penerima tidak menyadari selisih angkanya',
        'Koreksi proaktif dan perbaikan sistemik kendali mutu mencegah pengambilan keputusan yang keliru oleh pimpinan.'
    ),
    (
        'Teknologi Informasi & Adaptasi',
        'Instansi Anda mewajibkan penggunaan platform kolaborasi dan tanda tangan elektronik terpadu generasi baru mulai bulan depan, sedangkan Anda belum terbiasa dengan antarmuka teknisnya. Langkah Anda adalah ...',
        'Mempelajari modul pelatihan secara bertahap, mempraktikkan simulasi fitur di lingkungan latihan, dan menanyakan kendala teknis secara spesifik kepada tim pendamping TI',
        'Membaca buku panduan pengguna yang dibagikan dan mencatat bagian yang belum dipahami untuk ditanyakan saat sosialisasi',
        'Mengikuti sesi sosialisasi seadanya tanpa mencoba mempraktikkan fitur aplikasi secara langsung',
        'Meminta pegawai junior untuk mengoperasikan seluruh akun dan tanda tangan elektronik Anda setiap hari',
        'Menolak menggunakan platform baru dan tetap menuntut pemrosesan berkas menggunakan kertas fisik',
        'Sikap adaptif ditunjukkan melalui pembelajaran aktif mandiri (hands-on learning) dengan tetap menjaga keamanan kredensial pribadi.'
    ),
    (
        'Sosial Budaya & Inklusivitas',
        'Dalam rapat perumusan teknis, terdapat seorang anggota tim yang berkarakter introvert dan jarang menyela pembicaraan, padahal ia memiliki keahlian analisis statistik yang sangat relevan dengan agenda rapat. Tindakan Anda adalah ...',
        'Memberikan ruang bicara yang nyaman dan mengundang pandangannya secara santun pada sesi pembahasan data tanpa membuatnya merasa terpojok',
        'Menanyakan pendapat teknisnya setelah rapat usai lalu membantu menyampaikannya kepada tim atas persetujuannya',
        'Mengingatkan pimpinan rapat secara umum bahwa masih ada peserta rapat yang belum berbicara',
        'Menunjuknya secara mendadak dengan nada mendesak agar segera mempresentasikan analisis di hadapan semua orang',
        'Mengabaikannya selama rapat karena beranggapan ia tidak memiliki gagasan yang ingin disampaikan',
        'Kepemimpinan kolaboratif dan inklusif mampu membuka ruang psikologis yang aman agar setiap talenta dapat berkontribusi optimal.'
    ),
    (
        'Integritas & Anti-Gratifikasi',
        'Selama masa evaluasi teknis pengadaan peralatan kantor, perwakilan salah satu perusahaan penyedia mengirimkan bingkisan parsel bernilai tinggi ke alamat rumah pribadi Anda. Berdasarkan ketentuan pengendalian gratifikasi, tindakan Anda adalah ...',
        'Menolak bingkisan tersebut secara tegas dan melaporkannya kepada Unit Pengendalian Gratifikasi (UPG) / kanal GOL KPK sesuai prosedur dan batas waktu resmi',
        'Meminta arahan resmi kepada pejabat kepatuhan/UPG instansi mengenai prosedur penanganan kiriman dari penyedia tersebut',
        'Mengembalikan bingkisan melalui kurir tanpa membuat laporan pencatatan ke Unit Pengendalian Gratifikasi',
        'Menitipkan bingkisan tersebut di ruang staf agar dinikmati bersama oleh pegawai lain',
        'Menerima dan menyimpan bingkisan tersebut karena dikirim ke alamat rumah di luar jam kerja kantor',
        'Setiap pemberian dari pihak yang memiliki konflik kepentingan (vendor saat evaluasi) wajib ditolak dan dilaporkan secara resmi ke UPG/KPK.'
    ),
    (
        'Sosial Budaya',
        'Anda ditempatkan dalam gugus tugas nasional yang beranggotakan ASN dari berbagai provinsi dengan latar belakang budaya, gaya komunikasi, dan kebiasaan kerja yang beragam. Langkah Anda untuk memastikan tim berkinerja tinggi adalah ...',
        'Menyepakati norma kerja tim yang inklusif, menggunakan komunikasi kedinasan yang jelas, serta membagi peran secara adil berdasarkan kompetensi masing-masing anggota',
        'Menggunakan bahasa Indonesia yang santun dan mudah dipahami bersama dalam setiap koordinasi kerja tim',
        'Bersikap sopan secara formal namun memilih bekerja sendiri-sendiri untuk menghindari gesekan budaya',
        'Meminta seluruh anggota tim meninggalkan identitas dan kebiasaan daerahnya agar mengikuti budaya kerja kota asal Anda',
        'Hanya mau berkoordinasi secara intensif dengan anggota tim yang berasal dari provinsi yang sama dengan Anda',
        'Sinergi lintas budaya (Nilai Harmonis & Kolaboratif) dibangun melalui kesepakatan norma kerja bersama dan penghargaan atas kompetensi.'
    ),
    (
        'Jejaring Kerja',
        'Pencapaian target proyek integrasi layanan di unit Anda terhambat karena adanya kemacetan koordinasi data pada dua bidang lain yang menjadi hulu proses bisnis. Tindakan Anda adalah ...',
        'Memetakan titik sumbatan (bottleneck) data secara objektif, menginisiasi rapat koordinasi lintas bidang, serta menyepakati matriks tindak lanjut beserta penanggung jawab dan tenggatnya',
        'Menghubungi pejabat penghubung (PIC) di kedua bidang terkait untuk mendiskusikan jalan keluar atas kendala pengiriman data',
        'Menambah jam lembur tim sendiri terus-menerus tanpa menyelesaikan akar masalah integrasi dengan bidang hulu',
        'Menunggu secara pasif hingga kedua bidang tersebut menyelesaikan urusan internal mereka sendiri',
        'Melontarkan tuduhan terbuka di grup komunikasi seluruh kantor bahwa kegagalan proyek disebabkan oleh kelambanan bidang lain',
        'Manajemen jejaring kerja memecahkan hambatan lintas silo melalui pemetaan masalah bersama dan komitmen tindak lanjut yang terukur.'
    ),
    (
        'Pelayanan Publik',
        'Seorang warga datang mengurus permohonan izin yang setelah Anda periksa ternyata secara regulasi merupakan kewenangan dinas teknis lain di gedung yang berbeda. Tindakan pelayanan terbaik Anda adalah ...',
        'Memastikan unit kerja yang berwenang secara akurat, menjelaskan alur rujukan beserta dokumen persyaratan awal yang diketahui, serta mengarahkan warga ke kanal/lokasi resmi dinas tujuan',
        'Memberikan nomor kontak dan alamat resmi dinas terkait serta menyarankan warga tersebut melakukan konfirmasi',
        'Menyebutkan nama dinas lain secara singkat tanpa menjelaskan langkah atau persyaratan yang perlu disiapkan',
        'Menebak-nebak instansi tujuan tanpa memeriksa direktori kewenangan layanan terlebih dahulu',
        'Menolak berkas warga dengan kalimat singkat "Ini bukan urusan instansi kami" lalu memanggil antrean berikutnya',
        'Prinsip No Wrong Door Policy dalam pelayanan publik menuntut petugas memberikan rujukan yang akurat, jelas, dan membantu.'
    ),
    (
        'Sosial Budaya & Anti-Radikalisme',
        'Di dalam grup percakapan aplikasi pesan instan internal unit kerja, seorang pegawai membagikan unggahan yang memuat stereotip negatif serta ujaran merendahkan terhadap kelompok agama dan suku tertentu. Sikap Anda adalah ...',
        'Tidak ikut menyebarkan unggahan tersebut, memberikan pengingat secara proporsional dan menyejukkan mengenai etika perekat bangsa, serta melaporkan ke saluran pembinaan kepegawaian jika pelanggaran bersifat serius atau berulang',
        'Mengirim pesan pribadi kepada pegawai pengirim untuk mengingatkannya agar menjaga kerukunan dan etika komunikasi ASN',
        'Mengalihkan topik pembicaraan di grup ke urusan teknis pekerjaan tanpa menyentuh substansi unggahan tersebut',
        'Keluar dari grup percakapan kantor secara sepihak tanpa melakukan langkah pengingatan apa pun',
        'Ikut menimpali unggahan tersebut dengan candaan bernada serupa agar dianggap akrab oleh pengirim',
        'Sebagai perekat bangsa dan garda anti-radikalisme/intoleransi, ASN wajib bersikap tegas namun terukur dalam menjaga ruang kerja bebas diskriminasi SARA.'
    ),
    (
        'Teknologi Informasi & Keamanan Data',
        'Ketika aplikasi pengolahan data kependudukan internal mengalami gangguan sementara, seorang rekan menyarankan untuk mengunggah ribuan baris data warga ke sebuah situs konversi daring gratis yang tidak dikenal di internet agar pekerjaan cepat selesai. Sikap Anda adalah ...',
        'Menolak pengunggahan data warga ke platform eksternal tak terverifikasi karena melanggar keamanan siber dan UU PDP, lalu menggunakan prosedur pengolahan lokal resmi yang telah mendapat otorisasi keamanan',
        'Melaporkan gangguan aplikasi kepada tim TI dan meminta arahan prosedur pengolahan data cadangan yang aman',
        'Menghentikan seluruh aktivitas pekerjaan tanpa berkoordinasi dengan atasan maupun tim teknis',
        'Mencoba mengunggah sebagian kecil data warga terlebih dahulu ke situs gratis tersebut untuk mengetes hasilnya',
        'Langsung mengunggah seluruh basis data warga ke situs daring gratis tersebut demi mengejar target waktu harian',
        'Kedaulatan dan kerahasiaan data pribadi warga negara tidak boleh dikorbankan demi jalan pintas menggunakan layanan pihak ketiga tanpa otorisasi.'
    ),
    (
        'Profesionalisme & Efisiensi',
        'Anda mengamati bahwa alur verifikasi surat masuk di subbagian Anda mengharuskan pencatatan ulang secara manual di tiga buku agenda berbeda sehingga menyita waktu hingga dua jam setiap hari. Langkah Anda adalah ...',
        'Mengukur waktu dan titik duplikasi proses, merancang usulan penyederhanaan menjadi satu basis data terintegrasi, serta menguji dampaknya bersama tim atas persetujuan atasan',
        'Mencatat tahapan yang berulang dan menyampaikan usulan efisiensi alur pencatatan pada rapat evaluasi unit',
        'Mengeluhkan betapa melelahkannya proses pencatatan manual tersebut kepada rekan kerja setiap pagi',
        'Menghentikan pengisian dua buku agenda secara sepihak tanpa memberi tahu atasan maupun rekan satu tim',
        'Membiarkan duplikasi pekerjaan tersebut terus berjalan bertahun-tahun karena sudah menjadi kebiasaan lama',
        'Continuous improvement berbasis pengukuran proses (business process reengineering) meningkatkan efisiensi birokrasi secara sah dan terukur.'
    ),
    (
        'Jejaring Kerja & Pengembangan Orang Lain',
        'Seorang CPNS baru yang ditempatkan di tim Anda beberapa kali melakukan kekeliruan format penomoran dan tata naskah dinas pada draf surat yang disusunnya. Sikap Anda sebagai rekan senior adalah ...',
        'Memberikan umpan balik secara empat mata yang spesifik dan konstruktif, mendampinginya memahami pedoman tata naskah dinas, serta meninjau perbaikan pada draf berikutnya',
        'Menjelaskan letak kekeliruan format tersebut dengan menunjukkan contoh naskah dinas yang sudah benar',
        'Mengirimkan berkas PDF peraturan tata naskah dinas melalui surel tanpa penjelasan atau diskusi lebih lanjut',
        'Mengambil alih seluruh pengetikan surat dari CPNS tersebut seterusnya agar tidak ada kesalahan lagi',
        'Menegur CPNS baru tersebut dengan suara keras di ruang pelayanan yang sedang ramai pengunjung',
        'Dalam nilai Kompeten (pengembangan diri dan orang lain), umpan balik harus spesifik, menjaga martabat (empat mata), dan berorientasi pembinaan.'
    ),
    (
        'Profesionalisme & Integritas Data',
        'Pimpinan meminta data statistik capaian program lapangan dalam waktu satu jam untuk bahan rapat mendadak, padahal sekitar 20% data dari kecamatan terpencil masih dalam tahap verifikasi validitas. Tindakan Anda adalah ...',
        'Menyajikan 80% data yang telah terverifikasi secara akurat dengan memberikan catatan metadata yang jelas mengenai status 20% data yang sedang divalidasi, disertai jadwal pembaruan finalnya',
        'Memohon waktu tambahan secukupnya kepada pimpinan agar proses verifikasi 20% data sisa dapat dituntaskan',
        'Memasukkan angka taksiran kasar untuk 20% kecamatan tersebut tanpa memberikan keterangan bahwa angka itu belum diverifikasi',
        'Menolak menyerahkan data apa pun kepada pimpinan sebelum seluruh kecamatan selesai diverifikasi seratus persen',
        'Menyajikan gabungan data mentah yang belum diperiksa sebagai angka final resmi tanpa catatan peringatan',
        'Transparansi metadata (memisahkan angka terverifikasi vs angka sementara) menjaga akurasi pengambilan keputusan pimpinan di bawah tekanan waktu.'
    ),
    (
        'Sosial Budaya & Aksesibilitas',
        'Unit kerja Anda menjadwalkan rapat koordinasi di ruang lantai dua yang hanya memiliki akses tangga curam, padahal salah satu narasumber kunci dari perangkat daerah mitra merupakan pengguna kursi roda. Tindakan Anda adalah ...',
        'Segera mengoordinasikan pemindahan ruang rapat ke lantai dasar yang aksesibel atau menyiapkan fasilitas akomodasi yang layak sehingga seluruh peserta dapat berpartisipasi secara setara dan bermartabat',
        'Menyediakan opsi kehadiran hibrida (daring) yang terfasilitasi dengan baik apabila pemindahan ruangan fisik tidak memungkinkan',
        'Tetap melaksanakan rapat di lantai dua dan hanya mengirimkan notula rapat kepada narasumber tersebut setelah acara selesai',
        'Meminta narasumber tersebut menyetujui hasil rapat tanpa perlu hadir maupun menyampaikan paparannya',
        'Mengabaikan kendala aksesibilitas tersebut karena menganggap hanya satu orang peserta yang terdampak',
        'Akomodasi yang layak (reasonable accommodation) bagi penyandang disabilitas adalah kewajiban hukum (UU No. 8 Tahun 2016) dan wujud birokrasi inklusif.'
    ),
    (
        'Teknologi Informasi & Keamanan Akses',
        'Ketika Anda hendak bertugas ke luar kota selama dua hari, seorang rekan satu ruangan meminta nama pengguna dan kata sandi (password) akun Sistem Informasi Kepegawaian pribadi Anda agar ia dapat langsung menyetujui dokumen dari akun Anda. Sikap Anda adalah ...',
        'Menolak membagikan kata sandi pribadi secara santun karena melanggar kebijakan keamanan informasi, lalu mengaktifkan fitur pelimpahan wewenang resmi (Plh./delegasi sistem) atau mengaksesnya sendiri melalui jaringan aman terotorisasi',
        'Menjelaskan risiko keamanan berbagi akun pribadi dan menghubungi administrator sistem untuk solusi pelimpahan akses resmi',
        'Memberikan kata sandi akun Anda untuk sementara dengan rencana menggantinya setelah kembali dari perjalanan dinas',
        'Mengirimkan kata sandi melalui pesan singkat pribadi dengan pesan agar tidak diberitahukan kepada orang lain',
        'Menuliskan kata sandi akun Anda di papan tulis ruang kerja agar siapa pun di ruangan bisa membantu menyetujui dokumen',
        'Prinsip non-repudiation (nir-sangkal) dan keamanan akses melarang keras berbagi kredensial/password akun kedinasan dalam kondisi apa pun.'
    ),
    (
        'Pelayanan Publik',
        'Seorang pemohon datang menagih dokumen perizinan yang menurut jadwal pada tanda terima seharusnya sudah selesai kemarin, namun ternyata tertahan di tahap verifikasi teknis karena adanya pemeriksaan silang tambahan. Sikap Anda adalah ...',
        'Memeriksa posisi berkas secara langsung, menyampaikan permohonan maaf dan penjelasan transparan atas kendala verifikasi, menyepakati kepastian waktu selesai yang baru, serta memberikan pembaruan status secara berkala',
        'Meminta maaf atas keterlambatan tersebut dan memberikan estimasi waktu penyelesaian setelah mengecek ke bagian teknis',
        'Meminta pemohon tersebut duduk menunggu di lobi tanpa kepastian kapan berkasnya akan selesai diperiksa',
        'Menyalahkan petugas bagian verifikasi teknis di hadapan pemohon agar Anda tidak dianggap bersalah',
        'Menghindar ke ruang belakang saat melihat pemohon tersebut datang menuju meja layanan',
        'Service recovery (pemulihan layanan) yang efektif membutuhkan kepastian informasi, tanggung jawab kolektif (tidak saling lempar salah), dan tindak lanjut terpantau.'
    ),
    (
        'Profesionalisme & Kepatuhan Hukum',
        'Dalam pelaksanaan suatu kegiatan anggaran, Anda menerima instruksi lisan dari pejabat struktural yang tampak bertentangan dengan Peraturan Menteri Keuangan dan SOP tertulis yang berlaku. Langkah yang paling tepat adalah ...',
        'Melakukan klarifikasi secara santun dengan menunjukkan rujukan pasal regulasi tertulis, memohon arahan yang selaras dengan ketentuan hukum, dan mendokumentasikan setiap keputusan sah secara tertib',
        'Menunjukkan dokumen SOP tertulis kepada atasan dan meminta penegasan kembali atas instruksi tersebut',
        'Menunda pengerjaan bagian kegiatan yang meragukan sambil mempelajari kembali buku peraturan sendirian',
        'Langsung menjalankan instruksi lisan tersebut tanpa memeriksa kesesuaiannya dengan peraturan perundang-undangan',
        'Memilih menjalankan aturan atau instruksi lisan berdasarkan mana yang paling memberikan keuntungan finansial pribadi',
        'Dalam hukum administrasi negara, asas legalitas (kepatuhan pada regulasi tertulis yang sah) berada di atas perintah lisan yang menyimpang.'
    ),
    (
        'Jejaring Kerja & Kolaborasi',
        'Dalam diskusi perancangan inovasi layanan unit kerja, seorang rekan yunior mengajukan konsep solusi yang berbeda dari draf yang sudah Anda susun, dan konsepnya didukung oleh data uji lapangan yang kuat. Sikap Anda adalah ...',
        'Mengevaluasi bukti dan efektivitas kedua konsep secara objektif, mengapresiasi gagasan rekan tersebut, serta mendukung penggabungan/pemilihan solusi terbaik demi keberhasilan tujuan tim',
        'Meminta pandangan anggota tim lainnya untuk membandingkan kelebihan kedua konsep secara terbuka',
        'Mendengarkan pemaparannya secara formal namun tetap memaksakan draf milik Anda tanpa evaluasi data',
        'Menolak usulan rekan yunior tersebut sejak awal agar rapat segera selesai tanpa perubahan draf',
        'Mencari-cari kesalahan pribadi rekan tersebut untuk menjatuhkan kredibilitas usulannya di depan pimpinan',
        'Kerendahan hati intelektual dan orientasi pada kualitas hasil bersama adalah kunci kolaborasi tim berkinerja tinggi.'
    ),
    (
        'Jejaring Kerja',
        'Seluruh target pekerjaan tim Anda pada pekan ini telah selesai dengan kualitas terverifikasi, sementara tim lain di direktorat yang sama sedang kewalahan mengejar tenggat pengolahan data statistik yang kebetulan merupakan bidang keahlian Anda. Tindakan Anda adalah ...',
        'Menawarkan bantuan teknis secara terkoordinasi melalui pimpinan kedua tim dengan tetap memastikan tanggung jawab utama unit sendiri terjaga',
        'Menanyakan kepada koordinator tim tersebut bagian pengolahan data mana yang paling membutuhkan bantuan segera',
        'Memberikan saran singkat secara lisan dari jauh tanpa terlibat membantu pengerjaan teknisnya',
        'Langsung mengambil alih berkas pekerjaan tim lain tanpa izin dan tanpa koordinasi dengan koordinator mereka',
        'Mengabaikan kesulitan tim lain karena menganggap setiap subdirektorat memiliki batas urusan masing-masing',
        'Kolaborasi lintas tim dalam satu organisasi harus proaktif sekaligus menghormati jalur koordinasi dan akuntabilitas tugas.'
    ),
    (
        'Teknologi Informasi & Anti-Phishing',
        'Anda menerima surat elektronik bertajuk "Pembaruan Darurat Akun Portal ASN" yang meminta Anda mengeklik tautan dan memasukkan kata sandi serta kode OTP, namun nama domain pengirim tampak menggunakan ejaan yang janggal. Tindakan Anda adalah ...',
        'Tidak mengeklik tautan maupun memasukkan kredensial apa pun, memverifikasi keaslian pengumuman melalui kanal resmi TI, serta melaporkan surel indikasi phishing tersebut ke tim keamanan siber/CSIRT instansi',
        'Menghubungi layanan bantuan resmi bagian TI untuk mengonfirmasi apakah benar ada pembaruan akun portal',
        'Menghapus surat elektronik tersebut dari kotak masuk tanpa melaporkannya ke tim keamanan siber',
        'Meneruskan surat elektronik tersebut ke grup rekan kerja untuk meminta salah satu rekan mencoba mengeklik tautannya',
        'Langsung memasukkan nama pengguna, kata sandi, dan kode OTP agar akun tidak diblokir seperti ancaman di surel',
        'Kewaspadaan terhadap rekayasa sosial (phishing) disertai pelaporan ke CSIRT melindungi bukan hanya akun pribadi, tetapi seluruh jaringan instansi.'
    ),
    (
        'Pelayanan Publik & Evaluasi Kebijakan',
        'Instansi Anda telah meluncurkan program layanan konsultasi perizinan daring selama tiga bulan, namun tingkat pemanfaatannya oleh masyarakat ternyata masih di bawah 15% dari target. Langkah evaluasi yang paling tepat adalah ...',
        'Mengidentifikasi akar masalah melalui survei kebutuhan pengguna dan analisis hambatan akses/UX, lalu merancang serta menguji perbaikan layanan secara terukur',
        'Mengumpulkan umpan balik dari masyarakat pengguna untuk memperbaiki kendala utama pada alur aplikasi',
        'Bertanya secara informal kepada beberapa kenalan mengenai pendapat mereka tentang program tersebut',
        'Melipatgandakan anggaran spanduk dan iklan promosi tanpa memeriksa apakah aplikasinya sulit digunakan warga',
        'Menyalahkan masyarakat karena dinilai malas memanfaatkan fasilitas teknologi yang sudah disediakan pemerintah',
        'Evaluasi pelayanan publik harus berpusat pada pengguna (user-centric evaluation) untuk menemukan hambatan akses maupun kegunaan.'
    ),
    (
        'Sosial Budaya & Nondiskriminasi',
        'Dalam rapat penetapan kuota penerima beasiswa pelatihan vokasi daerah, muncul usulan informal dari salah satu peserta rapat untuk membatasi kuota bagi warga dari kelompok etnis tertentu. Sebagai ASN yang memegang teguh Bhinneka Tunggal Ika, sikap Anda adalah ...',
        'Menolak usulan diskriminatif tersebut secara tegas dan berargumen berbasis konstitusi, serta mengarahkan seleksi kembali pada parameter objektif (prestasi, kompetensi, dan kriteria afirmasi resmi)',
        'Menjelaskan pentingnya menjaga prinsip kesetaraan hak warga negara tanpa pembedaan suku dalam program pemerintah',
        'Meminta agar pembahasan kuota tersebut ditunda ke rapat berikutnya tanpa menyampaikan alasan penolakan',
        'Memilih diam meskipun dalam hati tidak setuju demi menjaga suasana rapat tetap terlihat rukun',
        'Menyetujui pembatasan berbasis etnis tersebut demi mengikuti keinginan sebagian peserta rapat',
        'Prinsip nondiskriminasi SARA adalah harga mati dalam kebijakan publik; kriteria seleksi wajib objektif dan konstitusional.'
    ),
    (
        'Profesionalisme & Pembelajaran',
        'Anda ditugaskan menyusun analisis proyeksi beban kerja menggunakan metode kuantitatif baru. Setelah membaca pedoman teknisnya dua kali, Anda masih menemui kebuntuan pada tahap pengolahan variabel kedua. Langkah Anda adalah ...',
        'Merumuskan titik kendala rumus secara spesifik, mencoba simulasi pada sampel data kecil yang aman, lalu berkonsultasi meminta arahan terarah kepada mentor atau pejabat fungsional ahli',
        'Mempelajari dokumen contoh laporan analisis tahun sebelumnya yang menggunakan metode serupa',
        'Mengulang-ulang cara hitung yang salah tanpa mencari referensi tambahan atau bertanya',
        'Menyerahkan seluruh tugas penyusunan analisis tersebut kepada rekan kerja lain',
        'Menyembunyikan kesulitan tersebut hingga hari tenggat pengumpulan laporan tiba',
        'Problem-solving efektif memadukan upaya mandiri yang terstruktur dengan konsultasi spesifik tepat waktu.'
    ),
    (
        'Sosial Budaya & Empati Kerja',
        'Seorang rekan kerja bercerita secara pribadi bahwa ia merasa diperlakukan secara tidak adil dan mengalami perundungan verbal di unitnya sehingga konsentrasinya terganggu. Sikap Anda yang paling bijaksana adalah ...',
        'Mendengarkan dengan empati tanpa menghakimi, menjaga kerahasiaan ceritanya, serta membantunya memahami kanal konsultasi kepegawaian/pendampingan resmi yang aman dan objektif',
        'Menyarankan rekan tersebut untuk berkonsultasi dengan bagian kepegawaian/konselor internal sambil tetap menjaga privasinya',
        'Menyampaikan rasa simpati secara singkat tanpa menanyakan apakah ada dukungan yang ia butuhkan',
        'Menyebarkan cerita rekan tersebut ke pegawai lain di kantin agar menjadi perbincangan ramai',
        'Menganggap rekan tersebut terlalu sensitif dan menyuruhnya melupakan kejadian itu begitu saja',
        'Lingkungan kerja yang harmonis dan sehat menuntut empati, penghormatan privasi, dan penguatan melalui mekanisme perlindungan resmi.'
    ),
    (
        'Profesionalisme & Validasi Data',
        'Saat menyusun laporan kinerja tahunan instansi, Anda mendapati bahwa angka capaian dari basis data bagian perencanaan berbeda sebesar 12% dengan angka pada laporan bagian keuangan. Langkah profesional Anda adalah ...',
        'Menelusuri perbedaan definisi operasional, cutoff periode waktu, dan dokumen sumber kedua bagian bersama para pemilik data sebelum menetapkan angka rekonsiliasi yang sah',
        'Menghubungi pejabat pengelola data di kedua bagian untuk meminta klarifikasi atas perbedaan angka tersebut',
        'Menunda penyusunan laporan tanpa batas waktu dan tanpa menginformasikan adanya selisih data',
        'Mengambil nilai rata-rata dari kedua angka tersebut secara sepihak tanpa dasar metodologi',
        'Memilih angka yang paling tinggi agar capaian kinerja instansi terlihat lebih cemerlang',
        'Rekonsiliasi data lintas unit wajib menelusuri metadata (definisi, periode, sumber primer), bukan menebak atau memanipulasi angka.'
    ),
    (
        'Jejaring Kerja & Etika Tim',
        'Tim lintas bidang yang Anda pimpin berhasil meraih penghargaan inovasi pelayanan terbaik dan Anda diminta memaparkan kunci keberhasilan tersebut di hadapan pimpinan kementerian. Sikap Anda dalam presentasi adalah ...',
        'Menyajikan bukti dampak inovasi secara objektif, memberikan pengakuan yang proporsional atas kontribusi setiap anggota/unit pendukung, serta membagikan pembelajaran untuk direplikasi unit lain',
        'Menjelaskan hasil capaian inovasi dengan baik sambil menyampaikan apresiasi kepada seluruh anggota tim',
        'Menyebutkan peran tim secara sekilas di akhir paparan tanpa merinci kolaborasi yang dilakukan',
        'Hanya memfokuskan cerita pada peran Anda sendiri tanpa menyebut kontribusi anggota tim lainnya',
        'Mengklaim seluruh gagasan dan eksekusi teknis inovasi tersebut sebagai hasil kerja individu Anda semata',
        'Kepemimpinan kolaboratif menghargai kontribusi kolektif (credit sharing) dan mendorong replikasi pengetahuan (knowledge sharing).'
    ),
    (
        'Pelayanan Publik & Disabilitas',
        'Seorang warga tunarungu (Tuli) datang seorang diri ke loket pelayanan tanpa didampingi juru bahasa isyarat untuk mengurus pembaruan dokumen kependudukan. Tindakan Anda sebagai petugas pelayanan adalah ...',
        'Menyambut dengan ramah, menanyakan media komunikasi yang paling nyaman baginya (tulisan jelas, panduan visual, atau layanan juru bahasa daring bila tersedia), serta memastikan setiap tahapan layanan dipahami dengan tuntas',
        'Menggunakan media komunikasi tertulis yang jelas dan sederhana serta memeriksa pemahamannya di setiap tahap',
        'Menyerahkan lembar formulir kosong begitu saja tanpa memberikan penjelasan tertulis maupun visual',
        'Meminta warga tersebut pulang dan wajib kembali lagi dengan membawa anggota keluarga sebagai pendamping',
        'Menolak memproses permohonannya karena merasa kesulitan berkomunikasi secara lisan',
        'Pelayanan publik ramah disabilitas berfokus pada penyediaan akses komunikasi dua arah yang menghormati kemandirian pemohon.'
    ),
    (
        'Integritas & Disiplin ASN',
        'Pada rekapitulasi presensi bulanan yang menjadi dasar perhitungan tunjangan kinerja, Anda mendapati sistem mencatat Anda hadir penuh pada hari ketika Anda sebenarnya mengambil izin tertulis karena urusan keluarga. Tindakan Anda adalah ...',
        'Melaporkan ketidaksesuaian catatan sistem tersebut kepada pengelola kepegawaian disertai bukti surat izin resmi agar status presensi dan perhitungan hak dikoreksi secara akurat',
        'Menghubungi petugas pengelola sistem presensi untuk mengklarifikasi status kehadiran pada tanggal tersebut',
        'Menunggu hingga bagian keuangan menerbitkan slip pembayaran sebelum menanyakan hal tersebut',
        'Membiarkan catatan tersebut karena merasa izin yang diambil kemarin sudah diketahui atasan secara lisan',
        'Memanfaatkan kekeliruan sistem tersebut untuk menerima pembayaran tunjangan penuh dan mengajukan klaim uang makan',
        'Integritas menuntut kejujuran administratif bahkan ketika kesalahan sistem menguntungkan diri sendiri secara finansial.'
    ),
    (
        'Profesionalisme & Evaluasi Inovasi',
        'Hasil uji coba terbatas (piloting) sebuah fitur layanan baru yang Anda gagas menunjukkan bahwa waktu pemrosesan justru bertambah lama karena antarmuka yang terlalu kompleks bagi petugas lapangan. Sikap Anda adalah ...',
        'Menganalisis data penyebab hambatan bersama pengguna lapangan secara terbuka, lalu memutuskan penyederhanaan desain atau penghentian fitur secara objektif berdasarkan bukti evaluasi',
        'Melaporkan hasil evaluasi uji coba secara jujur kepada pimpinan dan mengusulkan peninjauan ulang desain',
        'Mengulang uji coba dengan desain yang sama persis sambil menyalahkan petugas lapangan yang kurang cepat',
        'Menunda penyampaian laporan hasil uji coba agar kegagalan fitur tidak dibahas dalam rapat bulanan',
        'Memanipulasi data log waktu uji coba agar fitur tersebut tetap terlihat berhasil di atas kertas',
        'Budaya inovasi yang sehat (evidence-based policy) berani mengevaluasi dan mengoreksi desain yang kurang efektif secara jujur.'
    ),
    (
        'Jejaring Kerja',
        'Penyusunan dokumen rencana kerja tahunan di unit Anda terancam terlambat karena satu bidang mitra belum mengirimkan lampiran data proyeksi hingga hari batas pengumpulan. Tindakan Anda adalah ...',
        'Menghubungi penanggung jawab bidang mitra untuk mengidentifikasi kendala spesifiknya, membantu mencari solusi teknis, serta menyepakati tenggat realistis atau penggunaan data rujukan sah sementara atas persetujuan pimpinan',
        'Mengirimkan pesan pengingat secara santun sekaligus menawarkan bantuan teknis apabila ada format tabel yang menyulitkan',
        'Mengirimkan surat pengingat normatif secara massal tanpa menindaklanjuti ke penanggung jawab teknisnya',
        'Menunggu dengan diam di meja kerja hingga bidang mitra tersebut mengirimkan datanya sendiri',
        'Mengarang angka proyeksi fiktif untuk bidang mitra tersebut agar dokumen dapat segera dijilid',
        'Koordinasi proaktif berfokus pada pemecahan hambatan bersama dengan tetap menjaga keabsahan sumber data.'
    ),
    (
        'Teknologi Informasi & Tata Kelola AI',
        'Untuk mempercepat penyusunan ringkasan eksekutif, Anda berencana menggunakan layanan kecerdasan buatan generatif (Generative AI) publik di internet untuk merangkum draf laporan hasil pengawasan internal yang memuat data sensitif instansi. Sikap yang paling tepat sesuai tata kelola keamanan informasi 2027 adalah ...',
        'Memeriksa klasifikasi kerahasiaan dokumen dan kebijakan tata kelola AI instansi, tidak mengunggah data rahasia/pribadi ke AI publik, serta hanya menggunakan perangkat AI internal terotorisasi atau data yang telah dianonimkan sesuai standar keamanan',
        'Berkonsultasi terlebih dahulu dengan pejabat pengelola keamanan informasi mengenai batasan penggunaan alat AI pada dokumen internal',
        'Menghapus nama pejabat dari dokumen namun tetap mengunggah seluruh rincian temuan rahasia ke platform AI publik',
        'Mengunggah beberapa halaman awal laporan rahasia ke AI publik untuk mengetes kualitas ringkasannya',
        'Mengunggah seluruh dokumen pengawasan internal secara utuh ke layanan AI publik gratis tanpa izin',
        'Dalam AI Governance pemerintahan 2027, dokumen berklasifikasi rahasia/terbatas dan data pribadi dilarang dimasukkan ke prompt LLM publik karena risiko kebocoran data.'
    ),
    (
        'Profesionalisme & Tanggung Jawab Hukum',
        'Menjelang jam pulang kantor, seorang rekan mendesak Anda untuk segera membubuhkan paraf persetujuan verifikasi pada berkas pencairan anggaran yang tebal karena kurir sudah menunggu, padahal Anda belum membaca rincian dokumen pendukungnya. Tindakan Anda adalah ...',
        'Memeriksa secara cermat dan terfokus seluruh elemen substansial yang menjadi ruang lingkup tanggung jawab verifikasi Anda sebelum membubuhkan paraf persetujuan',
        'Meminta waktu yang wajar untuk memeriksa kelengkapan dokumen utama terlebih dahulu sebelum menandatangani',
        'Membaca halaman judul dan ringkasan nominalnya saja lalu langsung membubuhkan paraf',
        'Langsung membubuhkan paraf persetujuan karena percaya penuh bahwa rekan tersebut sudah memeriksanya',
        'Menyerahkan akun atau stempel paraf Anda kepada rekan tersebut agar ia memarafnya sendiri',
        'Setiap paraf/tanda tangan pejabat verifikator membawa konsekuensi pertanggungjawaban hukum dan keuangan yang tidak dapat dialihkan atas dasar rasa sungkan.'
    ),
    (
        'Pelayanan Publik & Kepastian Hukum',
        'Seorang warga menyampaikan keluhan bahwa persyaratan dokumen yang diminta oleh petugas loket pagi berbeda dengan informasi persyaratan yang disampaikan oleh petugas loket siang pada layanan yang sama. Sebagai koordinator layanan, langkah Anda adalah ...',
        'Memeriksa regulasi Standar Pelayanan terbaru yang sah, memberikan kepastian persyaratan yang benar kepada warga tersebut, serta menyelaraskan pedoman dan pengarahan seluruh petugas loket agar konsisten',
        'Mengecek buku standar operasional prosedur yang berlaku lalu menjelaskan daftar syarat yang resmi kepada warga',
        'Menunjukkan lembaran daftar syarat lama yang tertempel di meja tanpa memverifikasi pembaruan aturannya',
        'Meminta warga tersebut memenuhi kedua versi persyaratan sekaligus agar lebih banyak dokumen terkumpul',
        'Menambahkan syarat baru di luar ketentuan resmi untuk mempersulit pemohon yang banyak bertanya',
        'Kepastian persyaratan (standardisasi layanan) adalah hak dasar warga dan indikator utama kualitas reformasi birokrasi.'
    ),
    (
        'Jejaring Kerja & Kesinambungan Layanan',
        'Anda telah memperoleh izin cuti tahunan selama lima hari kerja pada pekan depan, sementara Anda sedang menangani tiga berkas layanan lintas unit yang prosesnya masih berjalan. Langkah profesional sebelum memulai cuti adalah ...',
        'Menyusun dokumen serah terima tugas (handover note) yang memuat status mutakhir setiap berkas, dokumen rujukan, serta pejabat pengganti (PIC) yang disepakati bersama atasan dan tim',
        'Memberikan catatan daftar pekerjaan yang belum selesai kepada koordinator subbagian sebelum berangkat cuti',
        'Mengirimkan pesan pemberitahuan umum di grup percakapan bahwa Anda akan cuti mulai pekan depan',
        'Meninggalkan tumpukan berkas di atas meja kerja tanpa catatan status progres bagi rekan pengganti',
        'Berangkat cuti tanpa memberi kabar kepada rekan tim maupun pihak yang sedang menunggu proses berkas',
        'Tata kelola serah terima tugas (business continuity) memastikan pelayanan publik tidak pernah terhenti karena ketidakhadiran individu.'
    ),
    (
        'Sosial Budaya & Toleransi',
        'Jadwal pelaksanaan rapat evaluasi lapangan yang telah direncanakan ternyata bertepatan dengan waktu pelaksanaan ibadah wajib bagi sebagian anggota tim dari agama tertentu. Sebagai ketua tim, keputusan Anda adalah ...',
        'Mendiskusikan penyesuaian jadwal atau pengaturan jeda waktu ibadah yang adil dan proporsional sehingga hak beribadah anggota terpenuhi tanpa mengurangi efektivitas pencapaian target rapat',
        'Mencari alternatif jam pelaksanaan rapat bersama koordinator agar seluruh anggota dapat hadir penuh',
        'Mengizinkan anggota tersebut meninggalkan rapat tanpa menyiapkan ringkasan materi atau ruang masukan bagi mereka',
        'Meminta anggota tim tersebut memilih antara tetap mengikuti rapat penuh atau dianggap tidak berkomitmen pada tim',
        'Menjadikan permohonan izin ibadah anggota tersebut sebagai bahan sindiran di dalam forum rapat',
        'Kepemimpinan yang harmonis menghormati hak konstitusional beribadah setiap pegawai sekaligus menjaga keterlibatan seluruh anggota tim.'
    ),
    (
        'Integritas & Akuntabilitas Keuangan',
        'Saat melakukan verifikasi berkas pertanggungjawaban kegiatan, Anda menemukan adanya kuitansi pembelian barang yang nominalnya lebih besar daripada bukti transfer riil dan daftar barang yang diterima di gudang. Langkah Anda adalah ...',
        'Melakukan verifikasi silang atas bukti fisik dan dokumen transaksi, menahan pemrosesan kuitansi yang tidak valid, serta melaporkan ketidaksesuaian tersebut melalui jalur pengawasan resmi untuk dikoreksi sesuai pengeluaran riil',
        'Meminta klarifikasi tertulis beserta bukti asli kepada pelaksana kegiatan yang menyerahkan kuitansi tersebut',
        'Menunda pemrosesan berkas tersebut di laci meja tanpa memberikan catatan keberatan resmi',
        'Mengubah catatan jumlah barang di buku gudang agar terlihat cocok dengan nominal kuitansi',
        'Tetap meloloskan dan mencairkan kuitansi tersebut agar proses administrasi cepat selesai',
        'Prinsip akuntabilitas keuangan negara menuntut kesesuaian mutlak antara bukti pengeluaran riil, fisik barang, dan dokumen pertanggungjawaban.'
    )
]

for i, c in enumerate(cases):
    topic, stem, *rest = c
    opts = rest[:5]
    reason = rest[5]
    # Deterministic rotation; scores attached to option identity
    shift = (i * 3 + 1) % 5
    paired = list(zip(opts, [5, 4, 3, 2, 1]))
    paired = paired[shift:] + paired[:shift]
    add(
        'TKP',
        topic,
        stem,
        [p[0] for p in paired],
        [p[1] for p in paired],
        reason,
        'Dalam TKP HOTS 2027, pilih tindakan yang menyelesaikan akar masalah secara sistemik, patuh regulasi/SOP, kolaboratif, dan berintegritas.'
    )
    for o in bank[-1]['options']:
        o['reason'] = (
            f"Bobot {o['score']}/5. "
            + {
                5: 'Pilihan paling komprehensif, proaktif, dan sistemik sesuai indikator kompetensi TKP 2027. ' + reason,
                4: 'Arah tindakan sudah tepat dan patuh aturan, tetapi cakupan solusi atau tindak lanjutnya belum selengkap pilihan berbobot 5.',
                3: 'Ada iktikad membantu secara parsial, namun belum menyentuh penyelesaian akar masalah secara terstruktur.',
                2: 'Tindakan bersifat pasif, menunda penyelesaian, atau berisiko mengabaikan koordinasi dan akuntabilitas.',
                1: 'Pilihan paling lemah karena melanggar etika profesi, regulasi, integritas, atau kualitas pelayanan publik.'
            }[o['score']]
        )

assert len(bank) == 110, len(bank)
(root / 'bank-soal.json').write_text(json.dumps(bank, ensure_ascii=False, indent=2))

def sqlstr(x):
    return "'" + x.replace("'", "''") + "'"

lines = ['begin;']
for q in bank:
    lines.append(
        'insert into cat_private.questions(code,payload) values ('
        + sqlstr(q['code'])
        + ','
        + sqlstr(json.dumps(q, ensure_ascii=False))
        + '::jsonb) on conflict(code) do nothing;'
    )
for id, title, mode, codes, official in [
    ('latihan-100', 'Latihan lengkap · 100 soal', 'learn', bank[:100], False),
    ('simulasi-110', 'Simulasi SKD · 110 soal', 'exam', bank, True),
    ('twk-30', 'Fokus TWK · Kebangsaan', 'learn', bank[:30], False),
    ('tiu-35', 'Fokus TIU · Logika & hitungan', 'learn', bank[30:65], False),
    ('tkp-45', 'Fokus TKP · Situasi kerja', 'learn', bank[65:], False)
]:
    lines.append(
        'insert into cat_private.packages values ('
        + ','.join([
            sqlstr(id),
            sqlstr(title),
            sqlstr(mode),
            '6000',
            "ARRAY[" + ','.join(sqlstr(q['code']) for q in codes) + "]",
            'true',
            str(official).lower()
        ])
        + ') on conflict(id) do nothing;'
    )
lines.append('commit;')
(root / '02-seed.sql').write_text('\n'.join(lines))
print('Bank:', len(bank), 'soal; 30 TWK, 35 TIU, 45 TKP')
