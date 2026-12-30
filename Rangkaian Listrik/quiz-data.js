// Bank 50 Soal Unik — Simulasi Rangkaian Listrik (IPAS SD Fase C)
// Format: { id, topic, level: "Dasar"|"Menengah"|"Mahir", q, options: [A,B,C,D], answer: 0..3, explain }
window.QUIZ_BANK_LISTRIK = [
  {
    id: 1,
    topic: "Rangkaian Tertutup",
    level: "Dasar",
    q: "Agar bohlam dapat menyala saat dihubungkan ke baterai, rangkaian kabel harus membentuk...",
    options: ["Garis lurus yang putus", "Lingkaran tertutup tanpa putus dari kutub ke kutub", "Hanya menempel di kutub positif saja", "Hanya menempel di kutub negatif saja"],
    answer: 1,
    explain: "Arus listrik hanya dapat mengalir jika tersedia jalur tertutup (loop) yang menghubungkan kutub positif dan negatif sumber listrik."
  },
  {
    id: 2,
    topic: "Rangkaian Terbuka",
    level: "Dasar",
    q: "Rina menghubungkan baterai dan bohlam dengan dua kabel, tetapi salah satu ujung kabel terlepas sedikit. Apa yang terjadi pada bohlam?",
    options: ["Menyala lebih terang", "Tetap padam karena rangkaian terbuka", "Meledak seketika", "Berubah menjadi dingin"],
    answer: 1,
    explain: "Satu celah saja membuat rangkaian menjadi terbuka sehingga aliran listrik terputus dan bohlam padam."
  },
  {
    id: 3,
    topic: "Saklar",
    level: "Dasar",
    q: "Apa fungsi utama saklar pada rangkaian lampu di rumah maupun di laboratorium virtual?",
    options: ["Menambah tegangan baterai", "Memutus dan menyambungkan aliran listrik dengan aman", "Mengubah cahaya menjadi air", "Menyimpan listrik seperti baterai"],
    answer: 1,
    explain: "Saklar bekerja sebagai pintu jalur listrik: saat ON (tertutup) arus mengalir, saat OFF (terbuka) arus berhenti."
  },
  {
    id: 4,
    topic: "Saklar",
    level: "Menengah",
    q: "Pada sebuah rangkaian, saklar sudah dalam posisi ON, tetapi bohlam tetap mati. Dugaan mana yang PALING masuk akal?",
    options: ["Saklar selalu rusak jika ON", "Ada sambungan kabel lain yang masih terbuka atau belum terpasang ke dua kutub baterai", "Warna kabel salah", "Bohlam tidak bisa menyala bersama saklar"],
    answer: 1,
    explain: "Meskipun saklar tertutup, seluruh jalur tetap harus membentuk lingkaran lengkap dari satu kutub baterai ke kutub lainnya."
  },
  {
    id: 5,
    topic: "Konduktor",
    level: "Dasar",
    q: "Benda mana di kotak alat simulasi yang termasuk KONDUKTOR (dapat menghantarkan listrik)?",
    options: ["Penghapus karet dan penggaris plastik", "Paku besi dan koin logam", "Kertas dan kayu kering", "Kain wol dan penghapus"],
    answer: 1,
    explain: "Logam seperti besi dan koin memiliki elektron bebas yang mudah mengalirkan listrik, sehingga bohlam bisa menyala."
  },
  {
    id: 6,
    topic: "Isolator",
    level: "Dasar",
    q: "Jika kamu mengganti sepotong kabel dengan penghapus karet, bohlam tidak menyala. Ini membuktikan bahwa penghapus karet adalah...",
    options: ["Sumber listrik", "Konduktor super", "Isolator listrik", "Resistor lampu"],
    answer: 2,
    explain: "Isolator adalah bahan yang menghambat atau tidak menghantarkan arus listrik, seperti karet dan plastik."
  },
  {
    id: 7,
    topic: "Keselamatan Listrik",
    level: "Menengah",
    q: "Mengapa kabel listrik di rumah selalu dibungkus lapisan plastik atau karet?",
    options: ["Agar kabel terlihat berat", "Karena plastik adalah isolator yang melindungi kita dari sengatan listrik", "Supaya arus listrik mengalir lebih cepat", "Agar kabel bisa menyala seperti lampu"],
    answer: 1,
    explain: "Bagian dalam kabel (tembaga) menghantarkan listrik, sedangkan pembungkus plastik/karet mencegah listrik menyentuh tangan kita."
  },
  {
    id: 8,
    topic: "Rangkaian Seri",
    level: "Menengah",
    q: "Dua bohlam dipasang berurutan dalam satu jalur (rangkaian seri) dengan satu baterai 1,5V. Dibandingkan satu bohlam saja, nyala keduanya akan...",
    options: ["Jauh lebih terang", "Lebih redup karena tegangan baterai dibagi ke dua bohlam", "Satu menyala terang, satu mati", "Sama terangnya tanpa berubah"],
    answer: 1,
    explain: "Pada rangkaian seri, tegangan sumber dibagi ke setiap beban sehingga masing-masing bohlam menerima tegangan lebih kecil dan menyala redup."
  },
  {
    id: 9,
    topic: "Rangkaian Seri",
    level: "Menengah",
    q: "Pada rangkaian seri 2 bohlam, jika salah satu kabel di antara bohlam pertama dan kedua diputus dengan gunting, apa yang terjadi?",
    options: ["Bohlam pertama tetap menyala, kedua mati", "Keduanya padam bersamaan", "Bohlam kedua menyala lebih terang", "Baterai berubah jadi panel surya"],
    answer: 1,
    explain: "Rangkaian seri hanya memiliki satu jalur arus. Jika satu titik terputus, seluruh jalur menjadi terbuka dan semua lampu padam."
  },
  {
    id: 10,
    topic: "Rangkaian Paralel",
    level: "Menengah",
    q: "Dua bohlam dipasang bercabang (paralel) ke satu baterai. Kelebihan utama susunan paralel dibandingkan seri adalah...",
    options: ["Membutuhkan kabel yang jauh lebih sedikit", "Jika satu lampu putus, lampu lainnya tetap dapat menyala terang", "Lampu selalu redup agar hemat", "Tidak memerlukan baterai"],
    answer: 1,
    explain: "Pada rangkaian paralel, setiap lampu punya jalur sendiri langsung ke sumber listrik sehingga tegangan tiap lampu penuh dan saling mandiri."
  },
  {
    id: 11,
    topic: "Rangkaian Paralel",
    level: "Mahir",
    q: "Mengapa lampu di kamar, ruang tamu, dan dapur rumah biasanya dirangkai secara PARALEL?",
    options: ["Agar saat satu lampu dimatikan, semua lampu lain ikut mati", "Agar setiap ruangan bisa dinyalakan/dimatikan sendiri dan tetap terang", "Karena listrik rumah tidak bisa lewat kabel seri", "Supaya saklar tidak berfungsi"],
    answer: 1,
    explain: "Dengan rangkaian paralel, mematikan lampu kamar tidak memutus jalur ke ruang tamu atau dapur, dan semua lampu menerima tegangan penuh."
  },
  {
    id: 12,
    topic: "Dinamo Motor",
    level: "Dasar",
    q: "Ketika dinamo motor DC dihubungkan ke baterai yang cukup kuat, perubahan energi apa yang terjadi?",
    options: ["Energi cahaya → energi panas", "Energi listrik → energi gerak (baling-baling berputar)", "Energi gerak → energi air", "Energi bunyi → energi cahaya"],
    answer: 1,
    explain: "Dinamo motor mengubah energi listrik dari baterai menjadi energi gerak putaran pada poros/baling-balingnya."
  },
  {
    id: 13,
    topic: "Panel Surya",
    level: "Dasar",
    q: "Panel surya pada simulasi berfungsi sebagai sumber listrik terbarukan karena mengubah energi... menjadi energi listrik.",
    options: ["Angin", "Cahaya matahari", "Suara", "Magnet saja"],
    answer: 1,
    explain: "Sel surya menangkap energi cahaya dan mengubahnya langsung menjadi listrik bersih tanpa asap."
  },
  {
    id: 14,
    topic: "Aliran Listrik",
    level: "Menengah",
    q: "Dalam mode visualisasi 'Elektron', ke arah mana partikel elektron bergerak di luar baterai?",
    options: ["Dari kutub positif (+) ke negatif (−)", "Dari kutub negatif (−) menuju kutub positif (+)", "Tidak bergerak sama sekali", "Bolak-balik tanpa tujuan"],
    answer: 1,
    explain: "Elektron bermuatan negatif sehingga tertarik menuju kutub positif; alirannya di luar baterai adalah dari (−) ke (+)."
  },
  {
    id: 15,
    topic: "Aliran Listrik",
    level: "Menengah",
    q: "Dalam mode 'Arus Konvensional', ke arah mana panah arus listrik digambarkan mengalir di luar baterai?",
    options: ["Dari kutub positif (+) menuju kutub negatif (−)", "Dari kutub negatif (−) menuju kutub positif (+)", "Selalu diam di bohlam", "Keluar ke udara bebas"],
    answer: 0,
    explain: "Arus konvensional adalah kesepakatan umum yang digambarkan mengalir dari kutub positif (+) ke kutub negatif (−)."
  },
  {
    id: 16,
    topic: "Resistor",
    level: "Menengah",
    q: "Apa yang terjadi jika kamu menambahkan sebuah resistor (hambatan listrik) secara seri dengan sebuah bohlam?",
    options: ["Arus listrik meningkat tajam", "Arus listrik tertahan lebih kecil sehingga lampu menjadi lebih redup", "Bohlam langsung berubah jadi dinamo", "Tegangan baterai hilang"],
    answer: 1,
    explain: "Resistor berfungsi menghambat aliran arus listrik sehingga arus yang lewat bohlam berkurang."
  },
  {
    id: 17,
    topic: "Alat Ukur",
    level: "Menengah",
    q: "Alat ukur portabel mana yang digunakan untuk mengukur BESAR TEGANGAN (Volt) di antara dua titik rangkaian?",
    options: ["Amperemeter", "Voltmeter", "Termometer", "Penggaris"],
    answer: 1,
    explain: "Voltmeter memiliki dua probe (+ dan −) untuk mengukur besar tegangan listrik di antara dua titik dalam satuan Volt (V)."
  },
  {
    id: 18,
    topic: "Alat Ukur",
    level: "Menengah",
    q: "Alat ukur mana yang dipakai untuk mengukur KUAT ARUS listrik dalam satuan Ampere (A)?",
    options: ["Voltmeter", "Amperemeter", "Neraca", "Stopwatch"],
    answer: 1,
    explain: "Amperemeter mengukur seberapa besar arus listrik yang mengalir melalui sebuah kabel atau komponen (satuan Ampere)."
  },
  {
    id: 19,
    topic: "Korsleting",
    level: "Mahir",
    q: "Apa yang terjadi jika kamu menyambungkan kabel langsung dari kutub (+) ke kutub (−) baterai TANPA melewati bohlam atau resistor?",
    options: ["Lampu menyala sangat indah", "Terjadi hubung singkat (korsleting) dengan arus sangat besar dan berbahaya", "Baterai langsung penuh kembali", "Tidak ada arus yang mengalir"],
    answer: 1,
    explain: "Tanpa beban/hambatan, arus mengalir sangat besar melewati kabel sehingga baterai cepat panas dan bisa menimbulkan bahaya kebakaran."
  },
  {
    id: 20,
    topic: "Korsleting",
    level: "Mahir",
    q: "Mengapa di dalam rumah dipasang sekering atau MCB (pemutus arus otomatis)?",
    options: ["Untuk mempercantik dinding rumah", "Untuk memutus listrik secara otomatis saat terjadi korsleting atau beban berlebih", "Untuk menambah jumlah lampu", "Untuk mengubah arus menjadi angin"],
    answer: 1,
    explain: "MCB/sekering adalah alat pengaman yang memutus aliran listrik agar kabel tidak terlalu panas dan mencegah kebakaran."
  },
  {
    id: 21,
    topic: "Tegangan & Terang",
    level: "Menengah",
    q: "Jika 1 baterai 1,5V membuat bohlam menyala normal, lalu kamu menambah 1 baterai lagi secara seri (total 3V) dengan arah kutub benar (+ bertemu −), nyala bohlam akan...",
    options: ["Padam", "Menjadi lebih terang", "Sama persis tanpa perubahan", "Berputar seperti dinamo"],
    answer: 1,
    explain: "Baterai yang dipasang seri dengan kutub searah (+ ke −) menjumlahkan tegangannya sehingga arus lebih besar dan lampu lebih terang."
  },
  {
    id: 22,
    topic: "Susunan Baterai",
    level: "Mahir",
    q: "Budi memasang 2 baterai secara seri tetapi kutub (+) bertemu (+) secara berlawanan. Apa akibatnya terhadap tegangan total?",
    options: ["Tegangan menjadi dua kali lipat", "Tegangan saling meniadakan sehingga lampu bisa padam", "Lampu meledak langsung", "Kabel berubah menjadi isolator"],
    answer: 1,
    explain: "Dua baterai yang sama jika dipasang berlawanan kutub akan saling melawan sehingga dorongan tegangannya habis (nol)."
  },
  {
    id: 23,
    topic: "Konduktor vs Isolator",
    level: "Menengah",
    q: "Mengapa seorang tukang listrik memakai sepatu bersol karet tebal saat bekerja?",
    options: ["Agar bisa melompat tinggi", "Karena karet bersifat isolator sehingga mengurangi risiko tersengat listrik", "Supaya listrik masuk lebih cepat ke kaki", "Agar lebih cepat berkeringat"],
    answer: 1,
    explain: "Sol karet menghambat aliran arus listrik menuju tanah melalui tubuh manusia."
  },
  {
    id: 24,
    topic: "Rangkaian Seri",
    level: "Mahir",
    q: "Kamu memiliki 2 bohlam yang awalnya disusun seri. Agar kedua bohlam menyala lebih terang TANPA menambah baterai, perubahan apa yang tepat?",
    options: ["Tambahkan 1 penghapus karet", "Ubah susunan kedua bohlam menjadi paralel", "Tambahkan 2 resistor lagi", "Lepas salah satu kabel baterai"],
    answer: 1,
    explain: "Mengubah susunan dari seri ke paralel membuat tiap bohlam mendapat tegangan penuh langsung dari baterai."
  },
  {
    id: 25,
    topic: "Energi Listrik",
    level: "Dasar",
    q: "Pada bohlam pijar yang menyala, energi listrik berubah menjadi...",
    options: ["Energi gerak dan bunyi", "Energi cahaya dan panas", "Energi kimia dan air", "Energi angin dan magnet"],
    answer: 1,
    explain: "Saat arus melewati kawat halus di dalam bohlam, kawat itu berpijar menghasilkan cahaya sekaligus rasa hangat (panas)."
  },
  {
    id: 26,
    topic: "Diagnosis Masalah",
    level: "Mahir",
    q: "Lampu senter tiba-tiba tidak mau menyala. Langkah pemeriksaan mana yang PALING logis dilakukan pertama kali?",
    options: ["Mengecat badan senter", "Memeriksa apakah baterai terpasang benar, saklar ON, dan tidak ada kabel putus", "Merendam senter di air", "Mengganti lampu dengan penghapus"],
    answer: 1,
    explain: "Pemeriksaan masalah rangkaian selalu dimulai dari sumber listrik, arah kutub baterai, posisi saklar, dan keutuhan sambungan kabel."
  },
  {
    id: 27,
    topic: "Alat Ukur",
    level: "Mahir",
    q: "Saat mengukur tegangan sebuah baterai 1,5V dengan Voltmeter, probe merah (+) ditempel ke kutub positif dan probe hitam (−) ke negatif. Berapa perkiraan pembacaannya?",
    options: ["0.00 V", "Sekitar 1.50 V", "150 V", "Tidak bisa diukur"],
    answer: 1,
    explain: "Voltmeter membaca besar tegangan di antara dua titik. Pada baterai tunggal 1,5V nilainya sekitar 1,5V."
  },
  {
    id: 28,
    topic: "Energi Terbarukan",
    level: "Menengah",
    q: "Apa keunggulan panel surya dibandingkan pembangkit listrik tenaga batu bara?",
    options: ["Menghasilkan asap lebih tebal", "Ramah lingkungan dan sumber cahayanya dapat diperbarui", "Hanya bisa dipakai sekali lalu dibuang", "Tidak membutuhkan cahaya sama sekali"],
    answer: 1,
    explain: "Energi surya berasal dari matahari yang terus tersedia dan tidak menghasilkan asap pembakaran yang mencemari udara."
  },
  {
    id: 29,
    topic: "Resistor",
    level: "Mahir",
    q: "Mengapa komponen lampu LED atau alat elektronik kecil sering membutuhkan resistor di dalam rangkaiannya?",
    options: ["Supaya baterai cepat habis", "Untuk membatasi arus listrik agar komponen tidak rusak karena arus terlalu besar", "Agar warna kabel berubah", "Supaya arus tidak bisa lewat sama sekali"],
    answer: 1,
    explain: "Resistor berperan sebagai pengendali arus sehingga komponen sensitif menerima arus yang aman."
  },
  {
    id: 30,
    topic: "Rangkaian Seri",
    level: "Menengah",
    q: "Jika 3 bohlam identik dipasang seri pada satu baterai 1,5V dibandingkan 1 bohlam saja, bagaimana nyala ketiga bohlam tersebut?",
    options: ["Ketiganya sangat terang", "Ketiganya sangat redup bahkan nyaris tidak terlihat", "Hanya bohlam tengah yang terang", "Semua bohlam langsung putus"],
    answer: 1,
    explain: "Semakin banyak bohlam dipasang seri, semakin besar hambatan total dan semakin kecil tegangan yang diterima masing-masing bohlam."
  },
  {
    id: 31,
    topic: "Konduktor",
    level: "Menengah",
    q: "Kabel di dalam alat listrik biasanya dibuat dari tembaga. Alasan utamanya adalah...",
    options: ["Tembaga adalah isolator kuat", "Tembaga adalah konduktor listrik yang baik dan lentur dibentuk kawat", "Tembaga menghasilkan listrik sendiri", "Tembaga lebih ringan dari kapas"],
    answer: 1,
    explain: "Tembaga menghantarkan arus listrik dengan sangat efisien (hambatan kecil) serta mudah dibuat kabel tipis."
  },
  {
    id: 32,
    topic: "Saklar",
    level: "Menengah",
    q: "Bila sebuah saklar diletakkan di jalur utama sebelum percabangan 2 lampu paralel, apa yang terjadi saat saklar dimatikan (OFF)?",
    options: ["Hanya 1 lampu yang mati", "Kedua lampu mati bersamaan", "Kedua lampu menyala lebih terang", "Baterai terbalik kutubnya"],
    answer: 1,
    explain: "Saklar di jalur utama memutus sumber listrik sebelum arus mencapai kedua cabang paralel."
  },
  {
    id: 33,
    topic: "Saklar",
    level: "Mahir",
    q: "Kamu ingin 2 lampu paralel bisa dinyalakan dan dimatikan secara TERPISAH satu sama lain. Di mana saklar harus dipasang?",
    options: ["Tidak perlu saklar", "Satu saklar di masing-masing cabang lampu", "Dua saklar menempel jadi satu tanpa kabel", "Di luar rangkaian"],
    answer: 1,
    explain: "Memasang satu saklar di tiap cabang membuat setiap lampu bisa diatur sendiri-sendiri tanpa mengganggu cabang lain."
  },
  {
    id: 34,
    topic: "Kelistrikan Sehari-hari",
    level: "Dasar",
    q: "Manakah tindakan yang PALING AMAN saat menggunakan peralatan listrik di rumah?",
    options: ["Menyentuh stopkontak dengan tangan basah", "Memastikan tangan kering dan mencabut steker dari kepalanya", "Memasukkan paku logam ke lubang stopkontak", "Menumpuk banyak kabel yang terkelupas"],
    answer: 1,
    explain: "Air dapat membantu menghantarkan listrik, sehingga tangan harus selalu kering dan kabel tidak boleh ditarik atau dirusak."
  },
  {
    id: 35,
    topic: "Simulasi Rangkaian",
    level: "Dasar",
    q: "Saat dua ujung komponen didekatkan di papan kerja simulasi hingga terdengar 'KLEK' dan muncul titik hitam, artinya kedua komponen sudah...",
    options: ["Terputus", "Tersambung secara magnetis membentuk titik sambungan (node)", "Rusak terkena korsleting", "Berubah menjadi resistor"],
    answer: 1,
    explain: "Titik hitam menunjukkan sambungan listrik aktif tempat elektron/arus dapat berpindah dari satu komponen ke komponen lain."
  },
  {
    id: 36,
    topic: "Baterai",
    level: "Dasar",
    q: "Pada baterai kering biasa, ujung yang menonjol (bertanda +) disebut kutub...",
    options: ["Netral", "Positif", "Negatif", "Isolator"],
    answer: 1,
    explain: "Baterai memiliki dua kutub berbeda: kutub positif (+) biasanya berupa tonjolan logam, dan kutub negatif (−) rata."
  },
  {
    id: 37,
    topic: "Dinamo Motor",
    level: "Menengah",
    q: "Dalam sebuah percobaan, dinamo dipasang seri bersama 1 lampu pada baterai 1,5V. Dibanding dipasang sendirian ke baterai, putaran dinamo akan...",
    options: ["Lebih lambat karena harus berbagi tegangan dengan lampu", "Jauh lebih kencang", "Berhenti lalu berubah jadi baterai", "Tidak terpengaruh sama sekali"],
    answer: 0,
    explain: "Dua beban (dinamo dan lampu) yang dipasang seri saling berbagi tegangan dari baterai sehingga daya tiap beban berkurang."
  },
  {
    id: 38,
    topic: "Eksperimen Konduktor",
    level: "Menengah",
    q: "Seorang siswa menguji 4 benda dengan cara menyisipkannya ke rangkaian lampu: paku besi, penggaris plastik, koin logam, dan penghapus karet. Berapa benda yang membuat lampu menyala?",
    options: ["1 benda", "2 benda (paku besi dan koin logam)", "3 benda", "Semua 4 benda"],
    answer: 1,
    explain: "Hanya bahan logam (paku besi dan koin logam) yang merupakan konduktor; plastik dan karet adalah isolator."
  },
  {
    id: 39,
    topic: "Aliran Listrik",
    level: "Mahir",
    q: "Apa arti mode 'Mati' pada pilihan visualisasi aliran listrik (Elektron / Arus / Mati)?",
    options: ["Baterai dilepas otomatis", "Animasi partikel disembunyikan sementara listrik tetap dihitung normal", "Semua lampu pecah", "Kabel berubah menjadi plastik"],
    answer: 1,
    explain: "Mode visualisasi hanya mengatur tampilan animasi partikel di layar, tanpa mengubah prinsip kerja rangkaian."
  },
  {
    id: 40,
    topic: "Perbandingan Rangkaian",
    level: "Mahir",
    q: "Mana pernyataan yang BENAR membandingkan rangkaian seri dan paralel?",
    options: ["Seri memiliki banyak cabang, paralel hanya 1 jalur", "Seri memiliki 1 jalur tanpa cabang, paralel memiliki lebih dari 1 cabang", "Keduanya tidak butuh sumber listrik", "Paralel selalu membuat lampu mati"],
    answer: 1,
    explain: "Ciri utama rangkaian seri adalah satu jalur tunggal berurutan, sedangkan rangkaian paralel memiliki cabang jalur."
  },
  {
    id: 41,
    topic: "Energi Kimia",
    level: "Menengah",
    q: "Di dalam baterai tersimpan energi... yang diubah menjadi energi listrik saat rangkaian ditutup.",
    options: ["Angin", "Kimia", "Bunyi", "Panas matahari"],
    answer: 1,
    explain: "Reaksi kimia di dalam baterai mendorong elektron sehingga menghasilkan arus listrik saat terhubung dalam rangkaian tertutup."
  },
  {
    id: 42,
    topic: "Diagnosis Masalah",
    level: "Mahir",
    q: "Amperemeter menunjukkan angka 0.00 A pada sebuah kabel padahal baterai terpasang. Apa arti angka tersebut?",
    options: ["Tegangan baterai sangat tinggi", "Tidak ada arus listrik yang mengalir melalui kabel itu", "Kabel sedang terbakar hebat", "Amperemeter sedang berubah jadi voltmeter"],
    answer: 1,
    explain: "0.00 A berarti arus listrik sama dengan nol—kemungkinan jalur masih terbuka atau terhalang isolator."
  },
  {
    id: 43,
    topic: "Korsleting",
    level: "Mahir",
    q: "Jika kamu secara tidak sengaja menghubungkan kabel pintas langsung di antara kedua kaki bohlam yang sedang menyala, apa yang terjadi pada bohlam?",
    options: ["Bohlam makin terang dua kali lipat", "Bohlam padam karena arus memilih jalan pintas tanpa hambatan (korsleting)", "Bohlam berputar seperti kipas", "Tidak terjadi apa-apa"],
    answer: 1,
    explain: "Listrik cenderung mengalir lewat jalur dengan hambatan paling kecil. Kabel pintas mengalihkan hampir seluruh arus dari bohlam."
  },
  {
    id: 44,
    topic: "Panel Surya",
    level: "Menengah",
    q: "Pemanfaatan panel surya sangat cocok untuk daerah terpencil yang belum terjangkau kabel PLN karena...",
    options: ["Bekerja tanpa cahaya matahari", "Dapat menghasilkan listrik langsung di tempat menggunakan sinar matahari", "Tidak memerlukan kabel sama sekali ke lampu", "Bisa disimpan di bawah tanah"],
    answer: 1,
    explain: "Panel surya bersifat mandiri dan memanfaatkan energi matahari yang tersedia di hampir semua wilayah Indonesia."
  },
  {
    id: 45,
    topic: "Pengujian Mandiri",
    level: "Menengah",
    q: "Kamu ingin menguji apakah sebuah benda misterius adalah konduktor atau isolator. Susunan alat mana yang tepat?",
    options: ["Baterai + benda misterius saja", "Rangkaian tertutup berisi baterai, bohlam, dan ruang uji untuk menyelipkan benda misterius", "Voltmeter tanpa baterai", "Dua penghapus karet diikat"],
    answer: 1,
    explain: "Bohlam berfungsi sebagai indikator: jika benda misterius menghantarkan listrik, rangkaian tertutup lengkap dan bohlam menyala."
  },
  {
    id: 46,
    topic: "Resistor",
    level: "Menengah",
    q: "Satuan yang digunakan untuk menyatakan besar nilai hambatan sebuah resistor adalah...",
    options: ["Volt (V)", "Ampere (A)", "Ohm (Ω)", "Celsius (°C)"],
    answer: 2,
    explain: "Hambatan listrik diukur dalam satuan Ohm (Ω), tegangan dalam Volt (V), dan arus dalam Ampere (A)."
  },
  {
    id: 47,
    topic: "Kecepatan Elektron",
    level: "Mahir",
    q: "Saat hambatan total di dalam rangkaian diperkecil (misalnya dari seri menjadi paralel), kuat arus total yang keluar dari baterai akan...",
    options: ["Mengecil menjadi nol", "Membesar", "Tetap sama persis", "Hilang di saklar"],
    answer: 1,
    explain: "Dengan tegangan baterai yang sama, hambatan total yang lebih kecil memungkinkan arus listrik total yang mengalir lebih besar."
  },
  {
    id: 48,
    topic: "Hemat Energi",
    level: "Dasar",
    q: "Mengapa kita dianjurkan mematikan saklar lampu di siang hari saat ruang kelas sudah terang oleh matahari?",
    options: ["Supaya kabel tidak kedinginan", "Menghemat energi listrik dan mengurangi biaya serta beban pembangkit", "Agar lampu cepat rusak", "Supaya matahari tidak redup"],
    answer: 1,
    explain: "Mematikan lampu saat tidak diperlukan mencegah pemborosan energi listrik."
  },
  {
    id: 49,
    topic: "Diagnosis Masalah",
    level: "Mahir",
    q: "Dalam sebuah rangkaian paralel 2 bohlam, bohlam A menyala terang tetapi bohlam B mati. Di mana kemungkinan besar kabel putusnya berada?",
    options: ["Di dekat kutub baterai utama", "Di cabang kabel milik bohlam B saja", "Di saklar utama", "Baterai pasti habis"],
    answer: 1,
    explain: "Karena bohlam A tetap menyala, sumber utama dan jalur A sehat. Masalah pasti ada di cabang khusus milik bohlam B."
  },
  {
    id: 50,
    topic: "Kesimpulan",
    level: "Mahir",
    q: "Apa syarat utama agar energi listrik dapat diubah secara aman menjadi cahaya atau gerak dalam sebuah rangkaian?",
    options: ["Ada jalur terbuka dan tanpa beban", "Ada sumber tegangan, jalur tertutup, beban (lampu/dinamo), dan pengaman/kendali (saklar/isolator)", "Hanya perlu menempelkan dua kabel tanpa baterai", "Mengganti semua kabel dengan karet"],
    answer: 1,
    explain: "Rangkaian listrik yang baik dan aman membutuhkan sumber listrik, jalur tertutup penghantar listrik, beban, serta pengendali dan pelindung."
  }
];
