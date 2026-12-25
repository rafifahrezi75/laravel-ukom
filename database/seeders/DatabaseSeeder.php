<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        DB::table('likes')->truncate();
        DB::table('komentars')->truncate();
        DB::table('artikels')->truncate();
        DB::table('kategoris')->truncate();
        DB::table('users')->truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        $now = now();

        DB::table('users')->insert([
            [
                'id' => 1,
                'name' => 'Admin Inkel',
                'email' => 'admin@inkel.id',
                'password' => Hash::make('password'),
                'role' => 'admin',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'id' => 2,
                'name' => 'Budi Santoso',
                'email' => 'budi.santoso@gmail.com',
                'password' => Hash::make('password'),
                'role' => 'user',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'id' => 3,
                'name' => 'Siti Rahmawati',
                'email' => 'siti.rahma@gmail.com',
                'password' => Hash::make('password'),
                'role' => 'user',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'id' => 4,
                'name' => 'Andi Pratama',
                'email' => 'andi.pratama@gmail.com',
                'password' => Hash::make('password'),
                'role' => 'user',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'id' => 5,
                'name' => 'Dewi Lestari',
                'email' => 'dewi.lestari@gmail.com',
                'password' => Hash::make('password'),
                'role' => 'user',
                'created_at' => $now,
                'updated_at' => $now,
            ],
        ]);

        DB::table('kategoris')->insert([
            ['id' => 1, 'kategori' => 'Teknologi', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 2, 'kategori' => 'Ekonomi', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 3, 'kategori' => 'Pendidikan', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 4, 'kategori' => 'Kesehatan', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 5, 'kategori' => 'Olahraga', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 6, 'kategori' => 'Lingkungan', 'created_at' => $now, 'updated_at' => $now],
        ]);

        $articles = [
            [
                'id' => 1,
                'image' => 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
                'judul' => 'Adopsi Kecerdasan Buatan di Industri Perangkat Lunak Indonesia Melonjak Tajam Sepanjang 2026',
                'idkategori' => 1,
                'tgl' => '2026-12-05',
                'penulis' => 'Rafi Fahrezi',
                'status' => 1,
                'views' => 2840,
                'is_published' => true,
                'excerpt' => 'Lebih dari 72 persen perusahaan teknologi di Indonesia kini mengintegrasikan AI dalam alur rekayasa perangkat lunak, memangkas waktu rilis hingga 35 persen.',
                'content' => "JAKARTA — Transformasi cara kerja di sektor teknologi informasi Indonesia memasuki babak baru sepanjang tahun 2026. Berdasarkan laporan tahunan Asosiasi Pengembang Perangkat Lunak Nasional, lebih dari 72 persen perusahaan rintisan dan divisi digital korporasi kini telah mengintegrasikan asisten pemrograman berbasis kecerdasan buatan (AI) ke dalam alur pengembangan harian mereka. Langkah ini tidak lagi dipandang sekadar eksperimen, melainkan telah menjadi standar operasional baru untuk menjaga daya saing di pasar regional yang semakin kompetitif.\n\n## Produktivitas Naik, Fokus Bergeser ke Arsitektur\n\nDampak paling terasa terlihat pada percepatan siklus rilis produk dan penurunan beban kerja repetitif. Sejumlah pemimpin teknis (CTO) di Jakarta dan Bandung melaporkan bahwa waktu pengerjaan fitur standar, penulisan pengujian otomatis (automated testing), serta penyusunan dokumentasi API dapat dipangkas hingga 35 persen. Dengan berkurangnya pekerjaan berulang tersebut, para insinyur perangkat lunak kini memiliki ruang lebih luas untuk memfokuskan energi pada perancangan arsitektur sistem yang tangguh, optimasi performa basis data, dan penyempurnaan pengalaman pengguna akhir.\n\n> \"Kecepatan menulis kode kini bukan lagi pembeda utama. Yang menentukan kualitas produk adalah kedisiplinan arsitektur, keamanan data, dan empati terhadap kebutuhan pengguna.\"\n\n## Audit Keamanan Tetap Harga Mati\n\nNamun demikian, para pakar keamanan siber menegaskan bahwa percepatan produksi kode tidak boleh mengorbankan standar keamanan aplikasi. Dalam forum keamanan digital yang digelar pekan lalu, beberapa auditor independen memaparkan temuan bahwa ketergantungan berlebih tanpa tinjauan manual berpotensi meloloskan celah validasi input maupun kesalahan konfigurasi hak akses. Oleh karena itu, perusahaan teknologi mulai memperketat prosedur peninjauan kode berlapis (peer review) dan menerapkan pemindaian kerentanan otomatis sebelum setiap pembaruan dilepas ke server produksi.\n\nMerespons pergeseran kebutuhan industri tersebut, berbagai perguruan tinggi dan sekolah menengah kejuruan bidang rekayasa perangkat lunak di Indonesia mulai merombak silabus pembelajaran mereka. Mahasiswa dan siswa tidak hanya dibekali fondasi algoritma serta struktur data yang kuat, tetapi juga dilatih melakukan audit kode, merancang prompt teknis secara terstruktur, dan memahami etika penggunaan AI.",
            ],
            [
                'id' => 2,
                'image' => 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
                'judul' => 'Ekspansi QRIS Lintas Negara Dorong Lonjakan Omzet UMKM di Lima Destinasi Wisata Prioritas',
                'idkategori' => 2,
                'tgl' => '2026-12-04',
                'penulis' => 'Nadia Putri',
                'status' => 1,
                'views' => 1960,
                'is_published' => true,
                'excerpt' => 'Volume transaksi QRIS antarnegara tumbuh 140 persen, membantu pedagang lokal di Bali, Yogyakarta, hingga Labuan Bajo melayani wisatawan asing secara instan.',
                'content' => "DENPASAR — Konektivitas sistem pembayaran QRIS lintas negara (cross-border) terus membawa angin segar bagi sektor pariwisata nasional. Sepanjang kuartal keempat 2026, wisatawan mancanegara dari Singapura, Malaysia, Thailand, hingga Jepang semakin terbiasa bertransaksi langsung menggunakan aplikasi perbankan negara asal mereka di berbagai gerai kuliner, penginapan lokal, serta sentra kerajinan tangan di Bali, Yogyakarta, Labuan Bajo, Danau Toba, dan Mandalika.\n\n## Transaksi Tanpa Hambatan Valuta Asing\n\nPara pelaku usaha mikro, kecil, dan menengah (UMKM) mengakui bahwa kemudahan pembayaran digital tersebut berkontribusi langsung terhadap kenaikan omzet harian mereka. Sebelumnya, banyak transaksi batal terjadi karena wisatawan tidak membawa uang tunai rupiah dalam jumlah cukup atau enggan mencari gerai penukaran valuta asing di kawasan wisata. Kini, dengan satu kali pemindaian kode QR, dana transaksi langsung terkonversi secara otomatis dengan kurs transparan dan masuk ke rekening pedagang dalam hitungan detik.\n\n> \"Dulu turis sering batal beli oleh-oleh karena tidak pegang uang tunai. Sekarang mereka tinggal scan dari aplikasi bank negaranya sendiri, jauh lebih praktis.\"\n\nData terbaru dari otoritas sistem pembayaran mencatat bahwa volume transaksi QRIS antarnegara meningkat lebih dari 140 persen dibandingkan periode yang sama tahun lalu. Pertumbuhan ini turut didorong oleh aktifnya sosialisasi yang dilakukan perbankan nasional bersama pemerintah daerah untuk memastikan pedagang pasar tradisional hingga pemandu wisata independen memiliki akses pendaftaran merchant yang mudah.\n\nKe depan, perluasan kerja sama interoperabilitas pembayaran digital direncanakan akan menjangkau lebih banyak negara mitra di kawasan Asia Pasifik dan Timur Tengah, memperkokoh posisi Indonesia sebagai salah satu pionir ekosistem pembayaran ritel modern di tingkat global.",
            ],
            [
                'id' => 3,
                'image' => 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
                'judul' => 'Kurikulum Vokasi Berbasis Proyek Industri Mulai Diterapkan Serentak di Ratusan SMK Unggulan',
                'idkategori' => 3,
                'tgl' => '2026-12-03',
                'penulis' => 'Dimas Saputra',
                'status' => 2,
                'views' => 1420,
                'is_published' => true,
                'excerpt' => 'Lebih dari 300 SMK menerapkan pembelajaran berbasis studi kasus produksi nyata bersama perusahaan mitra untuk mempercepat penyerapan lulusan.',
                'content' => "BANDUNG — Upaya menjembatani kesenjangan keterampilan antara lulusan sekolah vokasi dan kebutuhan dunia kerja memasuki tahap implementasi yang lebih konkret. Mulai semester ini, lebih dari 300 Sekolah Menengah Kejuruan (SMK) unggulan di berbagai provinsi resmi menerapkan kurikulum berbasis proyek industri nyata (industrial project-based learning) yang disusun bersama perusahaan teknologi, manufaktur presisi, dan sektor logistik modern.\n\n## Belajar Langsung dari Studi Kasus Produksi\n\nDalam skema baru ini, siswa kelas akhir tidak lagi hanya berkutat pada modul latihan statis di laboratorium sekolah. Mereka ditantang menyelesaikan studi kasus operasional yang diajukan langsung oleh mentor praktisi, mulai dari membangun aplikasi manajemen inventaris berbasis web, mengonfigurasi jaringan cloud, hingga merancang otomasi lini produksi berskala kecil. Setiap tahapan pengerjaan dievaluasi menggunakan standar kualitas, tenggat waktu, dan dokumentasi yang setara dengan lingkungan kerja profesional.\n\nKepala Bidang Pendidikan Vokasi Jawa Barat menjelaskan bahwa sekolah yang telah menjalankan program rintisan serupa pada tahun sebelumnya mencatat tingkat keterserapan lulusan hingga 85 persen dalam tiga bulan pertama setelah kelulusan. Banyak siswa bahkan sudah menerima tawaran kerja atau program magang berbayar sebelum masa uji kompetensi selesai dilaksanakan.\n\nMeski menunjukkan hasil menggembirakan, tantangan pemerataan infrastruktur laboratorium dan pelatihan guru produktif di wilayah luar Jawa masih menjadi pekerjaan rumah bersama. Kementerian terkait berkomitmen memperluas skema pendanaan kemitraan agar standar mutu pendidikan vokasi dapat dirasakan secara merata di seluruh Indonesia.",
            ],
            [
                'id' => 4,
                'image' => 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
                'judul' => 'Integrasi Layanan Telemedisin di Puskesmas Daerah Pangkas Waktu Rujukan Pasien Hingga 60 Persen',
                'idkategori' => 4,
                'tgl' => '2026-12-02',
                'penulis' => 'dr. Hana Wijaya',
                'status' => 2,
                'views' => 1185,
                'is_published' => true,
                'excerpt' => 'Sinkronisasi rekam medis elektronik dan perangkat EKG digital memungkinkan dokter spesialis di kota besar memantau pasien daerah secara real-time.',
                'content' => "MAKASSAR — Akses masyarakat di wilayah kepulauan dan pedesaan terhadap layanan dokter spesialis kini semakin terbuka lebar berkat perluasan jaringan telemedisin yang terintegrasi langsung dengan Puskesmas. Program digitalisasi layanan primer ini memungkinkan tenaga medis di daerah terpencil menghubungkan pasien secara langsung melalui konsultasi video beresolusi tinggi dengan dokter spesialis di rumah sakit rujukan provinsi.\n\n## Diagnostik Portabel & Resep Elektronik\n\nKeunggulan utama sistem terbaru ini terletak pada sinkronisasi rekam medis elektronik dan perangkat diagnostik portabel seperti elektrokardiograf (EKG) digital serta USG berbasis tablet. Hasil pemeriksaan awal yang diambil oleh dokter umum atau perawat di Puskesmas dapat langsung dibaca secara real-time oleh spesialis jantung, penyakit dalam, maupun kebidanan di pusat rujukan. Evaluasi lapangan selama enam bulan terakhir menunjukkan waktu tunggu penanganan kasus prioritas berhasil dipangkas hingga 60 persen.\n\nSelain mempercepat diagnosis, integrasi resep elektronik juga membantu memastikan ketersediaan obat bagi pasien penderita penyakit kronis seperti hipertensi dan diabetes. Pasien cukup melakukan kontrol rutin di Puskesmas terdekat, sementara penyesuaian dosis obat dapat dipantau secara berkala oleh tim dokter spesialis.\n\nPemerintah bersama penyedia layanan infrastruktur telekomunikasi kini terus memperkuat konektivitas satelit di ratusan titik fasilitas kesehatan tingkat pertama yang masih berada di zona blank spot demi pemerataan layanan kesehatan nasional.",
            ],
            [
                'id' => 5,
                'image' => 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
                'judul' => 'Timnas Indonesia Matangkan Skema Transisi Cepat Jelang Laga Krusial Kualifikasi Asia',
                'idkategori' => 5,
                'tgl' => '2026-12-01',
                'penulis' => 'Fajar Nugroho',
                'status' => 2,
                'views' => 2310,
                'is_published' => true,
                'excerpt' => 'Skuad Garuda berlatih intensif dengan pemantauan GPS dan pressing tinggi menjelang dua laga penentuan kualifikasi Asia di Jakarta.',
                'content' => "JAKARTA — Skuad Tim Nasional Indonesia terus meningkatkan intensitas latihan dalam pemusatan latihan di Jakarta menjelang dua pertandingan krusial pada lanjutan kualifikasi turnamen tingkat Asia. Seluruh pemain, termasuk pilar yang merumput di kompetisi Eropa dan Asia Timur, telah bergabung lengkap sejak awal pekan sehingga tim pelatih dapat mematangkan variasi taktik secara menyeluruh.\n\n## Fokus Pressing Tinggi & Data Kebugaran\n\nPada sesi latihan terbuka kemarin sore, fokus utama terlihat pada skema transisi cepat dari fase bertahan ke serangan balik serta kedisiplinan menjaga jarak antarlini saat menerapkan pressing tinggi. Tim analis performa juga memanfaatkan data pelacakan GPS untuk memantau beban fisik setiap pemain guna memastikan kebugaran optimal dan meminimalkan risiko cedera otot menjelang hari pertandingan.\n\nKehadiran beberapa pemain muda yang tampil konsisten di liga domestik turut membawa persaingan sehat di sektor gelandang dan bek sayap. Antusiasme publik pun sangat tinggi menyusul habisnya tiket pertandingan kandang dalam waktu kurang dari dua jam sejak penjualan resmi dibuka.\n\nDukungan penuh puluhan ribu suporter di stadion diharapkan mampu memberikan dorongan moral tambahan bagi skuad Garuda untuk mengamankan poin maksimal dan menjaga peluang lolos ke putaran final.",
            ],
            [
                'id' => 6,
                'image' => 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
                'judul' => 'Pembangunan Pusat Data Hijau Berkapasitas Besar di Batam Tarik Investasi Teknologi Global',
                'idkategori' => 1,
                'tgl' => '2026-11-30',
                'penulis' => 'Rafi Fahrezi',
                'status' => 3,
                'views' => 980,
                'is_published' => true,
                'excerpt' => 'KEK Nongsa Batam menarik komitmen pusat data berkapasitas 120 megawatt berpendingin cair dan bertenaga surya untuk layanan cloud Asia Tenggara.',
                'content' => "BATAM — Kawasan Ekonomi Khusus (KEK) Nongsa di Batam kembali mengukuhkan posisinya sebagai gerbang infrastruktur digital Indonesia setelah dua konsorsium teknologi multinasional mengumumkan komitmen pembangunan kompleks pusat data ramah lingkungan berkapasitas total 120 megawatt. Proyek strategis ini dirancang untuk melayani lonjakan permintaan komputasi awan (cloud computing) dan pelatihan model kecerdasan buatan di kawasan Asia Tenggara.\n\n## Pendinginan Cair & Energi Surya\n\nKeunggulan geografis Batam yang berdekatan langsung dengan pusat konektivitas kabel serat optik bawah laut internasional menjadikannya alternatif paling efisien bagi perusahaan global yang membutuhkan latensi rendah. Berbeda dari fasilitas generasi lama, kompleks pusat data baru ini mengadopsi sistem pendinginan cair (liquid cooling) berpresisi tinggi dan dipasok sebagian besar dari pembangkit listrik tenaga surya skala utilitas.\n\nTarget efisiensi penggunaan daya (Power Usage Effectiveness) dipatok di bawah angka 1,3, menjadikannya salah satu fasilitas komputasi paling hemat energi di wilayah tropis. Pembangunan proyek ini diperkirakan menyerap lebih dari 1.500 tenaga kerja pada fase konstruksi dan membuka ratusan posisi spesialis operasional jangka panjang bagi SDM lokal.",
            ],
            [
                'id' => 7,
                'image' => 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
                'judul' => 'Transisi Energi Bersih: Pembangkit Surya Terapung Baru Mulai Pasok Listrik ke Kawasan Industri Jawa',
                'idkategori' => 6,
                'tgl' => '2026-11-29',
                'penulis' => 'Surya Pranata',
                'status' => 3,
                'views' => 845,
                'is_published' => true,
                'excerpt' => 'PLTS Terapung terbaru resmi memasok listrik bersih ke manufaktur ekspor di Jawa Barat dengan efisiensi konversi hingga 10 persen lebih tinggi.',
                'content' => "PURWAKARTA — Langkah Indonesia menuju target bauran energi baru terbarukan kembali mencetak tonggak penting dengan mulai beroperasinya fase perluasan Pembangkit Listrik Tenaga Surya (PLTS) Terapung di wilayah Jawa Barat. Fasilitas yang memanfaatkan permukaan waduk seluas puluhan hektare tersebut kini secara resmi mengalirkan listrik bersih ke jaringan transmisi yang menopang sejumlah kawasan industri manufaktur utama.\n\n## Keunggulan Ganda Panel Terapung\n\nTeknologi panel surya terapung dipilih karena memiliki keunggulan ganda dibandingkan instalasi darat konvensional. Selain tidak memerlukan pembebasan lahan pertanian yang mahal, efek pendinginan alami dari permukaan air waduk mampu menjaga suhu panel tetap stabil sehingga efisiensi konversi energi listrik meningkat hingga 10 persen pada siang hari yang terik, sekaligus membantu mengurangi laju penguapan air waduk.\n\nSejumlah pelaku industri tekstil, otomotif, dan elektronik yang berorientasi ekspor menyambut baik hadirnya pasokan listrik hijau ini karena memperkuat daya saing produk Indonesia di pasar Eropa dan Amerika Utara yang menerapkan aturan ketat terkait jejak karbon rantai pasok.",
            ],
            [
                'id' => 8,
                'image' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
                'judul' => 'Pasar Modal Indonesia Catat Pertumbuhan Investor Ritel Muda Tertinggi dalam Lima Tahun Terakhir',
                'idkategori' => 2,
                'tgl' => '2026-11-28',
                'penulis' => 'Nadia Putri',
                'status' => 3,
                'views' => 1120,
                'is_published' => true,
                'excerpt' => 'Jumlah investor usia 18–30 tahun menembus rekor baru seiring kemudahan pembukaan rekening efek daring dan meningkatnya literasi keuangan.',
                'content' => "JAKARTA — Minat generasi muda Indonesia terhadap instrumen investasi pasar modal menunjukkan tren penguatan yang konsisten sepanjang 2026. Data terbaru dari lembaga penyimpanan dan penyelesaian efek mencatat jumlah Single Investor Identification (SID) baru dari kelompok usia 18 hingga 30 tahun menembus rekor pertumbuhan tertinggi dalam lima tahun terakhir, didominasi oleh mahasiswa dan pekerja profesional muda.\n\n## Semakin Rasional & Terdiversifikasi\n\nKemudahan pembukaan rekening efek secara daring dalam hitungan menit, nominal pembelian reksa dana yang terjangkau mulai dari puluhan ribu rupiah, serta maraknya konten edukasi keuangan yang terverifikasi menjadi pendorong utama gelombang partisipasi ini. Investor muda kini terlihat semakin rasional dengan mengedepankan strategi diversifikasi portofolio ke saham berfundamental kuat dan surat berharga negara ritel.\n\nMeningkatnya porsi investor domestik dinilai memberikan bantalan stabilitas yang sangat penting bagi indeks saham nasional ketika terjadi gejolak arus modal asing, sekaligus memperluas akses pendanaan bagi perusahaan-perusahaan produktif di dalam negeri.",
            ],
        ];

        $rows = array_map(function ($a) use ($now) {
            $paras = array_values(array_filter(array_map('trim', explode("\n\n", $a['content'])), fn ($p) => ! str_starts_with($p, '##') && ! str_starts_with($p, '>')));
            return [
                'id' => $a['id'],
                'image' => $a['image'],
                'judul' => $a['judul'],
                'slug' => Str::slug($a['judul']),
                'idkategori' => $a['idkategori'],
                'tgl' => $a['tgl'],
                'penulis' => $a['penulis'],
                'status' => $a['status'],
                'excerpt' => $a['excerpt'],
                'content' => $a['content'],
                'views' => $a['views'],
                'is_published' => $a['is_published'],
                'para1' => $paras[0] ?? $a['excerpt'],
                'para2' => $paras[1] ?? '',
                'para3' => $paras[2] ?? '',
                'para4' => $paras[3] ?? '',
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }, $articles);

        DB::table('artikels')->insert($rows);

        DB::table('komentars')->insert([
            [
                'id' => 1, 'idartikel' => 1, 'idkomen' => 0, 'aksi' => 0, 'iduser' => 2,
                'tglkomen' => '2026-12-05', 'statuskomen' => 1,
                'komentar' => 'Di tim engineering tempat saya bekerja, AI memang sangat memangkas waktu bikin unit test dan boilerplate. Tapi betul kata artikel ini, code review manual tetap tidak boleh dilewatkan.',
                'created_at' => $now, 'updated_at' => $now,
            ],
            [
                'id' => 2, 'idartikel' => 1, 'idkomen' => 0, 'aksi' => 0, 'iduser' => 3,
                'tglkomen' => '2026-12-05', 'statuskomen' => 1,
                'komentar' => 'Semoga kampus dan SMK juga makin cepat memperbarui kurikulumnya supaya lulusan baru terbiasa dengan standar keamanan aplikasi modern.',
                'created_at' => $now, 'updated_at' => $now,
            ],
            [
                'id' => 3, 'idartikel' => 2, 'idkomen' => 0, 'aksi' => 0, 'iduser' => 4,
                'tglkomen' => '2026-12-04', 'statuskomen' => 1,
                'komentar' => 'Bulan lalu ke Ubud lihat sendiri banyak warung lokal sudah lancar terima QRIS dari turis Malaysia dan Singapura. Sangat membantu UMKM!',
                'created_at' => $now, 'updated_at' => $now,
            ],
            [
                'id' => 4, 'idartikel' => 3, 'idkomen' => 0, 'aksi' => 0, 'iduser' => 5,
                'tglkomen' => '2026-12-03', 'statuskomen' => 1,
                'komentar' => 'Model project-based learning bersama industri seperti ini jauh lebih relevan daripada cuma teori di buku paket.',
                'created_at' => $now, 'updated_at' => $now,
            ],
            [
                'id' => 5, 'idartikel' => 4, 'idkomen' => 0, 'aksi' => 0, 'iduser' => 2,
                'tglkomen' => '2026-12-02', 'statuskomen' => 1,
                'komentar' => 'Sangat terbantu untuk keluarga di daerah kepulauan. Semoga jaringan internet di Puskesmas pelosok terus diperkuat.',
                'created_at' => $now, 'updated_at' => $now,
            ],
            [
                'id' => 6, 'idartikel' => 5, 'idkomen' => 0, 'aksi' => 0, 'iduser' => 4,
                'tglkomen' => '2026-12-01', 'statuskomen' => 1,
                'komentar' => 'Lini tengah Timnas sekarang makin solid dan transisinya rapi. Optimis bisa amankan poin penuh di kandang!',
                'created_at' => $now, 'updated_at' => $now,
            ],
            [
                'id' => 7, 'idartikel' => 6, 'idkomen' => 0, 'aksi' => 0, 'iduser' => 3,
                'tglkomen' => '2026-11-30', 'statuskomen' => 2,
                'komentar' => 'Keren sekali kalau sudah pakai pendinginan cair dan tenaga surya, semoga penyerapan tenaga kerja lokal Batam maksimal.',
                'created_at' => $now, 'updated_at' => $now,
            ],
            [
                'id' => 8, 'idartikel' => 7, 'idkomen' => 0, 'aksi' => 0, 'iduser' => 5,
                'tglkomen' => '2026-11-29', 'statuskomen' => 1,
                'komentar' => 'PLTS terapung ini solusi cerdas karena tidak mengorbankan lahan pertanian sekaligus mengurangi penguapan air waduk.',
                'created_at' => $now, 'updated_at' => $now,
            ],
        ]);

        DB::table('likes')->insert([
            ['iduser' => 2, 'idartikel' => 1, 'created_at' => $now, 'updated_at' => $now],
            ['iduser' => 3, 'idartikel' => 1, 'created_at' => $now, 'updated_at' => $now],
            ['iduser' => 4, 'idartikel' => 1, 'created_at' => $now, 'updated_at' => $now],
            ['iduser' => 5, 'idartikel' => 1, 'created_at' => $now, 'updated_at' => $now],
            ['iduser' => 2, 'idartikel' => 2, 'created_at' => $now, 'updated_at' => $now],
            ['iduser' => 5, 'idartikel' => 2, 'created_at' => $now, 'updated_at' => $now],
            ['iduser' => 3, 'idartikel' => 3, 'created_at' => $now, 'updated_at' => $now],
            ['iduser' => 4, 'idartikel' => 4, 'created_at' => $now, 'updated_at' => $now],
            ['iduser' => 2, 'idartikel' => 5, 'created_at' => $now, 'updated_at' => $now],
            ['iduser' => 3, 'idartikel' => 5, 'created_at' => $now, 'updated_at' => $now],
            ['iduser' => 5, 'idartikel' => 5, 'created_at' => $now, 'updated_at' => $now],
            ['iduser' => 4, 'idartikel' => 6, 'created_at' => $now, 'updated_at' => $now],
            ['iduser' => 2, 'idartikel' => 7, 'created_at' => $now, 'updated_at' => $now],
            ['iduser' => 3, 'idartikel' => 8, 'created_at' => $now, 'updated_at' => $now],
        ]);
    }
}
