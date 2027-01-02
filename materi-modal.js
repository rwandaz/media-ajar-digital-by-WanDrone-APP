// Komponen Seragam Modal Materi Lengkap hingga Kesimpulan — Media Ajar Digital by WanDrone APP
// Aturan Emas no. 20: Setiap modul wajib menyediakan Materi utuh yang ramah siswa sesuai Fase A/B/C.
(function () {
  const MATERI_DATA = {
    listrik: {
      title: "Materi: Rangkaian Listrik",
      meta: "IPAS · Fase B–C (Kelas 5–6 SD)",
      goal: "Setelah membaca materi dan mencoba simulasi ini, kamu bisa menjelaskan kenapa lampu bisa menyala atau padam, membedakan rangkaian seri dan paralel, memilih bahan yang bisa atau tidak bisa mengalirkan listrik, serta menggunakan listrik di rumah dengan aman.",
      sections: [
        {
          heading: "1. Mengapa Lampu Hanya Menyala di Rangkaian Tertutup?",
          body: "Bayangkan aliran listrik seperti air yang mengalir memutar di dalam selang tanpa ujung yang putus. Agar lampu menyala, kabel harus menyambungkan kutub positif (+) baterai ke lampu, lalu kembali lagi ke kutub negatif (−) baterai membentuk satu lingkaran penuh (<strong>rangkaian tertutup</strong>). Jika ada satu kabel terlepas atau saklar dalam posisi <strong>OFF</strong>, jalurnya terputus (<strong>rangkaian terbuka</strong>) sehingga listrik berhenti mengalir dan lampu langsung padam."
        },
        {
          heading: "2. Beda Rangkaian Seri dan Rangkaian Paralel",
          body: "Pada rangkaian <strong>seri</strong>, dua lampu dipasang berderet dalam <em>satu jalur saja</em> seperti gerbong kereta. Akibatnya tenaga baterai dibagi dua sehingga nyala lampu lebih redup, dan kalau satu lampu dilepas atau putus, lampu lainnya ikut padam. Pada rangkaian <strong>paralel</strong>, setiap lampu punya <em>jalur cabangnya sendiri</em> langsung ke baterai. Hasilnya kedua lampu tetap menyala terang, dan bila satu lampu dimatikan, lampu di cabang lain tetap menyala normal."
        },
        {
          heading: "3. Benda Penghantar (Konduktor) dan Penghambat (Isolator)",
          body: "Tidak semua benda bisa dilalui listrik. Benda yang mudah mengalirkan listrik disebut <strong>konduktor</strong>, biasanya terbuat dari logam seperti <em>paku besi, koin logam, dan kawat tembaga</em> di dalam kabel. Sebaliknya, benda yang menahan aliran listrik disebut <strong>isolator</strong>, seperti <em>karet, plastik, dan kayu kering</em>. Itulah sebabnya bagian dalam kabel berupa tembaga, sedangkan bagian luarnya dibungkus plastik agar tangan kita tidak tersengat listrik."
        },
        {
          heading: "4. Perubahan Energi, Sumber Daya, dan Alat Ukur",
          body: "Di dalam rangkaian, listrik berubah menjadi berbagai bentuk energi: <strong>bohlam</strong> mengubah listrik menjadi cahaya (dan sedikit panas), sedangkan <strong>dinamo</strong> mengubah listrik menjadi gerak putar kipas. Sumber listriknya bisa dari <strong>baterai</strong> (energi kimia) maupun <strong>panel surya</strong> (energi cahaya matahari). Untuk mengukurnya, <strong>Voltmeter</strong> dipakai melihat kuat dorongan tegangan (Volt), dan <strong>Amperemeter</strong> dipakai melihat banyaknya arus yang mengalir (Ampere)."
        }
      ],
      examples: [
        "Saklar lampu kamar — saat ditekan ON, jalurnya tertutup sehingga lampu menyala; saat OFF, jalurnya terbuka sehingga lampu padam.",
        "Kabel charger dan colokan di rumah — bagian logam di dalam mengalirkan listrik, bungkus karet di luar melindungi tangan kita.",
        "Lampu ruang tamu, kamar tidur, dan dapur — disusun paralel agar setiap ruangan bisa dinyalakan dan dimatikan sendiri-sendiri."
      ],
      conclusion: "Listrik hanya mau mengalir jika diberi sumber tenaga dan jalur tertutup dari bahan konduktor tanpa celah. Rangkaian seri memakai satu jalur (lebih redup dan saling bergantung), sedangkan rangkaian paralel memakai jalur bercabang (lebih terang dan saling bebas). Selalu gunakan saklar untuk mengendalikan listrik dan bungkus isolator untuk menjaga keselamatan."
    },
    wujud: {
      title: "Materi: Perubahan Wujud Zat",
      meta: "IPAS · Fase B (Kelas 3–4 SD)",
      goal: "Setelah membaca materi dan menggeser suhu di lab, kamu bisa mengenali 6 perubahan wujud zat (mencair, membeku, menguap, mengembun, menyublim, dan mengkristal), melihat bagaimana panas memengaruhi gerak partikel, serta memahami contohnya di rumah.",
      sections: [
        {
          heading: "1. Mengapa Ada Benda Padat, Cair, dan Gas?",
          body: "Semua benda tersusun dari butiran sangat kecil bernama <strong>partikel</strong>. Pada benda <strong>padat</strong> (seperti es batu atau balok kayu), partikelnya berjejalan rapat dan hanya bergetar di tempat sehingga bentuknya tetap keras. Pada benda <strong>cair</strong> (seperti air minum), partikelnya agak longgar sehingga mudah mengalir mengikuti bentuk gelas. Pada <strong>gas</strong> (seperti uap air), partikelnya berjauhan dan melayang bebas memenuhi seluruh ruang."
        },
        {
          heading: "2. Perubahan Karena Benda Menerima Panas",
          body: "Saat sebuah benda dipanaskan, partikelnya mendapat tenaga sehingga bergerak makin cepat dan saling menjauh. Akibatnya terjadi: <strong>mencair</strong> (padat menjadi cair, seperti es batu yang berubah jadi air mulai 0°C), <strong>menguap</strong> (cair menjadi gas, seperti air mendidih menjadi uap di 100°C), serta <strong>menyublim</strong> (padat langsung menjadi gas tanpa mencair dulu, seperti kapur barus di lemari atau es kering yang berasap)."
        },
        {
          heading: "3. Perubahan Karena Benda Melepas Panas (Didinginkan)",
          body: "Kebalikannya, saat benda didinginkan, gerak partikelnya melambat dan kembali merapat. Akibatnya terjadi: <strong>membeku</strong> (cair menjadi padat, seperti air yang masuk freezer berubah jadi es), <strong>mengembun</strong> (gas menjadi cair, seperti uap panas yang menempel jadi titik air di tutup kaca dingin), dan <strong>mengkristal</strong> (gas langsung menjadi padat, seperti bunga es di freezer atau butiran putih kapur barus di kaca dingin)."
        },
        {
          heading: "4. Setiap Benda Punya Suhu Cair yang Berbeda",
          body: "Tidak semua benda langsung mencair di suhu yang sama. Di simulasi ini kamu bisa membandingkannya: <strong>es batu</strong> mulai mencair di <strong>0°C</strong>, <strong>mentega</strong> cepat meleleh di sekitar <strong>32°C</strong>, <strong>cokelat</strong> meleleh di suhu hangat <strong>34°C</strong> (itulah kenapa cokelat gampang lembek di genggaman tangan!), sedangkan <strong>lilin</strong> baru mencair saat lebih panas sekitar <strong>58°C</strong>."
        }
      ],
      examples: [
        "Gelas berisi es teh — dinding luarnya tampak basah bukan karena gelas bocor, melainkan uap air di udara yang mengembun kena dingin.",
        "Cokelat batang di tangan — cepat mencair karena suhu tubuh kita (~37°C) lebih hangat dari titik leleh cokelat (~34°C).",
        "Pakaian basah dijemur — air di kain menyerap panas matahari lalu menguap hilang ke udara sehingga baju menjadi kering."
      ],
      conclusion: "Perubahan wujud zat sebenarnya hanya soal panas yang masuk atau keluar. Kalau benda <strong>menerima panas</strong>, partikelnya jadi lebih bebas bergerak (mencair, menguap, menyublim). Kalau benda <strong>melepas panas</strong>, partikelnya melambat dan merapat lagi (membeku, mengembun, mengkristal)."
    },
    energi: {
      title: "Materi: Perubahan Bentuk Energi",
      meta: "IPAS · Fase B (Kelas 3–4 SD)",
      goal: "Setelah membaca materi dan merangkai mesin energi, kamu bisa mengenali bentuk-bentuk energi di sekitar kita, memahami bahwa energi tidak hilang melainkan berubah bentuk, serta tahu alat apa yang cocok dipakai untuk mengubah energi.",
      sections: [
        {
          heading: "1. Energi Tidak Pernah Hilang, Hanya Berubah Bentuk",
          body: "Energi adalah tenaga yang membuat benda bisa menyala, bergerak, bersuara, atau menjadi panas. Ada 6 bentuk energi utama yang mudah kita temui: <strong>cahaya</strong> (sinar matahari &amp; lampu), <strong>listrik</strong> (aliran di kabel), <strong>gerak</strong> (angin, air mengalir, kayuhan sepeda), <strong>panas</strong> (api &amp; setrika), <strong>bunyi</strong> (suara radio), dan <strong>kimia</strong> (tenaga tersimpan di baterai, gas LPG, dan makanan)."
        },
        {
          heading: "2. Sumber Energi Alam yang Bersih dan Terus Tersedia",
          body: "Alam memberi kita sumber energi yang tidak cepat habis dan tidak menghasilkan asap kotor: <strong>matahari</strong> memancarkan cahaya terang setiap siang, <strong>angin</strong> mendorong udara untuk bergerak, dan <strong>air mengalir</strong> di sungai membawa dorongan kuat. Dengan alat yang tepat, ketiganya bisa diubah menjadi listrik untuk rumah dan sekolah."
        },
        {
          heading: "3. Alat Pengubah Harus Cocok dengan Sumbernya",
          body: "Setiap alat pengubah punya pasangan kerjanya sendiri. <strong>Panel surya</strong> hanya bisa menangkap cahaya matahari (tidak bisa diputar angin). <strong>Kincir angin</strong> hanya berputar jika ditiup angin. <strong>Turbin air</strong> berputar karena dorongan air mengalir. Sedangkan <strong>dinamo sepeda</strong> bekerja ketika roda yang berputar memutar porosnya untuk menghasilkan listrik."
        },
        {
          heading: "4. Energi Utama dan Energi Sampingan yang Muncul",
          body: "Saat alat bekerja, kadang muncul lebih dari satu bentuk energi. Misalnya <strong>bohlam</strong> memang dibuat untuk menghasilkan <em>cahaya</em> (energi utama), tetapi kaca bohlam ikut terasa hangat karena ada energi <em>panas</em> (energi sampingan). Begitu pula <strong>kipas</strong> mengubah listrik menjadi gerak, <strong>setrika</strong> dan <strong>pemanggang</strong> menghasilkan panas, dan <strong>radio</strong> menghasilkan bunyi."
        }
      ],
      examples: [
        "Senter baterai — energi kimia di dalam baterai berubah jadi listrik, lalu bohlam mengubahnya menjadi cahaya.",
        "Setrika dan pemanggang roti — energi listrik dari colokan berubah menjadi energi panas untuk merapikan baju atau memanggang roti.",
        "Lampu sepeda dengan dinamo — tenaga gerak kayuhan kaki memutar dinamo menjadi listrik sehingga lampu sepeda menyala."
      ],
      conclusion: "Semua alat di rumah dan alam bekerja karena energi berpindah dan berubah bentuk dari satu jenis ke jenis lain. Semakin kuat energi sumbernya (seperti sinar matahari terik atau angin kencang), semakin besar pula hasil kerja yang muncul. Memilih sumber alami dan mematikan alat saat tidak dipakai membantu menjaga Bumi."
    },
    optik: {
      title: "Materi: Cahaya & Bunyi",
      meta: "IPAS · Fase C (Kelas 5–6 SD)",
      goal: "Setelah membaca materi dan mencoba lab cahaya serta lab bunyi, kamu bisa menjelaskan sifat cahaya (merambat lurus, memantul, membiaskan, dan menguraikan warna pelangi) serta cara kerja bunyi (getaran, medium rambat, tinggi nada, dan keras suara).",
      sections: [
        {
          heading: "1. Cahaya Merambat Lurus dan Memantul di Cermin",
          body: "Di ruangan biasa, sinar senter selalu berjalan lurus seperti garis penggaris. Itulah mengapa jika jalurnya terhalang <strong>benda gelap</strong> (kayu/balok), area di belakang benda itu tidak kena cahaya sehingga terbentuk <strong>bayangan</strong>. Ketika sinar mengenai permukaan halus mengilap seperti <strong>cermin datar</strong>, cahaya memantul teratur dengan <em>sudut datang sama besar dengan sudut pantul</em> — prinsip inilah yang dipakai pada spion dan periskop."
        },
        {
          heading: "2. Pembiasan, Lensa Cembung, dan Pelangi dari Prisma",
          body: "Saat cahaya berpindah dari udara ke benda bening lain seperti air atau kaca, arah jalannya berbelok — peristiwa ini disebut <strong>pembiasan</strong> (contohnya pensil dalam gelas air tampak seperti bengkok). <strong>Lensa cembung</strong> (kaca pembesar/lup) membelokkan sinar agar berkumpul di satu titik fokus. Sementara <strong>prisma kaca</strong> mengurai cahaya putih menjadi tujuh warna pelangi (<em>Merah, Jingga, Kuning, Hijau, Biru, Nila, Ungu</em>)."
        },
        {
          heading: "3. Bunyi Berasal dari Getaran & Wajib Punya Medium",
          body: "Setiap suara yang kita dengar — dari bel sekolah hingga petikan gitar — muncul karena ada benda yang <strong>bergetar</strong>. Berbeda dari cahaya yang bisa menembus luar angkasa, gelombang bunyi <strong>wajib memiliki zat perantara (medium)</strong> agar getarannya bisa merambat: paling cepat di zat padat (<strong>besi</strong>, partikel sangat rapat), cukup cepat di <strong>air</strong>, lebih lambat di <strong>udara</strong>, dan <strong>sama sekali tidak bisa merambat di ruang hampa</strong>."
        },
        {
          heading: "4. Tinggi Nada (Frekuensi) & Keras Suara (Amplitudo)",
          body: "Di grafik gelombang bunyi, ada dua hal yang mudah dibedakan. <strong>Frekuensi (Hz)</strong> adalah banyaknya getaran setiap detik: makin tinggi frekuensinya, gelombang tampak makin <em>rapat</em> dan bunyi terdengar makin <em>tinggi/melengking</em>. Sedangkan <strong>Amplitudo (%)</strong> adalah tinggi simpangan gelombang: makin besar amplitudonya, puncak gelombang makin <em>tinggi</em> dan suara terdengar makin <em>keras</em>."
        }
      ],
      examples: [
        "Cermin spion dan periskop — membelokkan arah pantulan cahaya agar kita bisa melihat benda di belakang atau di balik tembok.",
        "Pelangi sehabis hujan — butiran air hujan bekerja seperti prisma yang menguraikan sinar matahari putih menjadi warna-warni.",
        "Astronot memakai radio di luar angkasa — ruang hampa tidak memiliki udara, sehingga suara teriakan tidak bisa merambat langsung."
      ],
      conclusion: "Cahaya dan bunyi sama-sama gelombang, tetapi cara merambatnya berbeda. Cahaya selalu merambat lurus, bisa dipantulkan/dibiaskan/diuraikan, dan <strong>tidak butuh medium</strong>. Bunyi lahir dari getaran benda, diatur oleh frekuensi (nada) dan amplitudo (kuat suara), serta <strong>wajib butuh medium</strong> padat, cair, atau gas untuk merambat."
    },
    pecahan: {
      title: "Materi: Pecahan Senilai, Desimal & Persen",
      meta: "Matematika · Fase B (Kelas 3–4 SD)",
      goal: "Setelah membaca materi dan mencoba pita pecahan serta kotak titik faktor, kamu bisa melihat bahwa pecahan, desimal, dan persen adalah tiga cara berbeda untuk menulis bagian yang sama, sekaligus memahami cara menemukan faktor dan kelipatan bilangan.",
      sections: [
        {
          heading: "1. Mengenal Pecahan & Pecahan Senilai",
          body: "Pecahan dipakai saat satu benda utuh (misalnya sebatang cokelat atau pizza) dipotong menjadi beberapa bagian <strong>sama besar</strong>. Angka di atas disebut <strong>pembilang</strong> (banyak bagian yang diambil), dan angka di bawah disebut <strong>penyebut</strong> (jumlah seluruh potongan). Dua pecahan disebut <strong>senilai</strong> jika panjang/ukurannya sama persis saat disejajarkan — misalnya <strong>1/2</strong> sama panjang dengan <strong>2/4</strong>, <strong>3/6</strong>, dan <strong>5/10</strong>."
        },
        {
          heading: "2. Mengubah Pecahan ke Desimal dan Persen",
          body: "Selain pecahan biasa, bagian yang sama juga bisa ditulis sebagai <strong>desimal</strong> (memakai koma) atau <strong>persen (%)</strong> yang artinya <em>per seratus</em>. Coba bayangkan kotak 10×10 berisi 100 petak kecil: jika setengahnya terisi (50 petak), berarti nilainya <strong>1/2 = 50/100 = 0,50 = 50%</strong>. Kalau seperempatnya (25 petak), berarti <strong>1/4 = 0,25 = 25%</strong>. Dan kalau tiga perempat (75 petak), berarti <strong>3/4 = 0,75 = 75%</strong>."
        },
        {
          heading: "3. Faktor Bilangan dengan Susunan Titik",
          body: "<strong>Faktor</strong> adalah bilangan yang bisa membagi habis suatu angka tanpa menyisakan satu pun titik. Cara termudah memahaminya adalah menyusun titik menjadi persegi panjang yang rapi. Misalnya angka <strong>12</strong> bisa disusun menjadi <strong>1 × 12</strong>, <strong>2 × 6</strong>, atau <strong>3 × 4</strong>. Karena semuanya pas tanpa sisa, maka semua faktor dari 12 adalah <em>1, 2, 3, 4, 6, dan 12</em>."
        },
        {
          heading: "4. Kelipatan Bilangan (Loncatan Sama Besar)",
          body: "<strong>Kelipatan</strong> terjadi saat kita melompat terus dengan jarak yang sama dari nol. Contohnya loncat 3 menghasilkan kelipatan 3: <em>3, 6, 9, 12, 15, ...</em> sedangkan loncat 4 menghasilkan kelipatan 4: <em>4, 8, 12, 16, ...</em> Perhatikan bahwa angka <strong>12</strong> muncul di kedua deret tersebut — artinya 12 adalah <em>kelipatan bersama</em> dari 3 dan 4."
        }
      ],
      examples: [
        "Potongan pizza atau martabak — 2 potong dari 4 bagian sama besarnya dengan 1/2 atau setengah loyang.",
        "Indikator baterai HP 25% — artinya sisa tenaga baterai tinggal 25/100 atau tepat seperempat (1/4) dari penuh.",
        "Diskon 50% di toko buku — artinya harga buku dipotong setengahnya (0,5 atau 1/2 dari harga awal)."
      ],
      conclusion: "Pecahan, desimal, dan persen sebenarnya menceritakan jumlah bagian yang <strong>sama persis</strong>, hanya berbeda cara menulisnya. Dengan membayangkan pita sejajar dan kotak 100 petak, kamu bisa mudah membandingkannya. Sementara susunan titik membantu melihat faktor (pembagi pas) dan loncatan angka membantu menemukan kelipatan."
    },
    planet: {
      title: "Materi: Tata Surya, Rotasi & Revolusi",
      meta: "IPAS · Fase C (Kelas 5–6 SD)",
      goal: "Setelah membaca materi dan menjelajahi ketiga tab planetarium, kamu bisa mengurutkan 8 planet di Tata Surya, membedakan akibat rotasi dan revolusi Bumi, memahami perbedaan jam WIB–WITA–WIT, serta menjelaskan terjadinya fase Bulan dan gerhana.",
      sections: [
        {
          heading: "1. Susunan 8 Planet di Tata Surya",
          body: "<strong>Matahari</strong> adalah bintang raksasa di pusat Tata Surya yang memancarkan cahaya sendiri dan menarik semua planet agar tetap berada di jalurnya (<strong>orbit</strong>) berkat gaya gravitasi. Dari yang terdekat, empat planet dalam yang berbatu adalah <strong>Merkurius, Venus, Bumi, Mars</strong>; diikuti empat planet luar raksasa gas dan es yaitu <strong>Jupiter</strong> (terbesar), <strong>Saturnus</strong> (bercincin lebar), <strong>Uranus</strong> (miring rebah), dan <strong>Neptunus</strong> (terjauh)."
        },
        {
          heading: "2. Rotasi Bumi (24 Jam): Siang–Malam & Zona Waktu",
          body: "<strong>Rotasi</strong> adalah gerak Bumi berputar pada porosnya sendiri seperti gasing selama <strong>24 jam</strong> dari barat ke timur. Bagian Bumi yang sedang menghadap Matahari mengalami <strong>siang</strong>, sedangkan sisi sebaliknya yang gelap mengalami <strong>malam</strong>. Karena Bumi bulat dan berputar terus, matahari tampak seolah terbit di timur dan tenggelam di barat, serta muncul 3 zona waktu di Indonesia: <strong>WIB, WITA (+1 jam), dan WIT (+2 jam)</strong>."
        },
        {
          heading: "3. Revolusi Bumi (365¼ Hari) & Pergantian Musim",
          body: "Sambil berotasi, Bumi juga berjalan mengelilingi Matahari (<strong>revolusi</strong>) selama <strong>365¼ hari</strong> atau 1 tahun — sisa ¼ hari setiap tahun dikumpulkan setiap 4 tahun sekali menjadi <em>tahun kabisat</em> (Februari 29 hari). Karena sumbu Bumi <strong>miring 23,5°</strong>, belahan Bumi utara dan selatan bergantian condong menghadap Matahari sehingga mengalami 4 musim. Indonesia berada di dekat garis khatulistiwa sehingga menerima sinar matahari merata dan hanya memiliki 2 musim (hujan &amp; kemarau)."
        },
        {
          heading: "4. Fase Bulan (~29,5 Hari) & Terjadinya Gerhana",
          body: "Bulan tidak memancarkan cahaya sendiri, melainkan memantulkan sinar Matahari. Saat Bulan mengelilingi Bumi selama <strong>~29,5 hari</strong>, bagian terangnya yang tampak dari Bumi berubah-ubah (bulan baru → sabit → kuartal separuh → purnama). Ketika ketiganya berada dalam <strong>satu garis lurus</strong>: posisi <em>Matahari–Bulan–Bumi</em> memicu <strong>Gerhana Matahari</strong>, sedangkan posisi <em>Matahari–Bumi–Bulan</em> memicu <strong>Gerhana Bulan</strong>."
        }
      ],
      examples: [
        "Siang–malam & beda jam — saat di Jakarta (WIB) pukul 08.00 pagi, di Makassar (WITA) pukul 09.00 dan di Jayapura (WIT) sudah 10.00.",
        "Kalender Masehi — dihitung dari 1 kali revolusi Bumi mengelilingi Matahari (365 hari, dan 366 hari pada tahun kabisat).",
        "Kalender Hijriah — dihitung dari perputaran fase Bulan (sekitar 29–30 hari setiap bulan)."
      ],
      conclusion: "Keteraturan gerak benda langit membentuk seluruh ritme waktu kita: <strong>rotasi Bumi (24 jam)</strong> membuat siang–malam dan zona waktu, <strong>revolusi Bumi (365¼ hari)</strong> bersama poros miring 23,5° menciptakan kalender tahunan dan musim, sedangkan <strong>orbit Bulan (~29,5 hari)</strong> menghasilkan fase Bulan serta gerhana saat segaris tepat dengan Matahari dan Bumi."
    },
    robot: {
      title: "Materi: Labirin Robot & Blok Algoritma",
      meta: "Koding & KA · Fase C (Kelas 5–6 SD)",
      goal: "Setelah membaca materi dan mencoba simulasi labirin 7×7, kamu mampu memecahkan masalah secara runtut dengan blok algoritma (sekuens, perulangan, kondisi), serta menemukan dan memperbaiki bug seperti programmer sungguhan.",
      sections: [
        {
          heading: "1. Algoritma & Urutan Langkah (Sekuens)",
          body: "<strong>Algoritma</strong> adalah urutan langkah logis yang jelas untuk menyelesaikan suatu tugas — persis seperti resep memasak atau petunjuk merakit mainan. Robot hanya menjalankan perintah <strong>persis dari atas ke bawah</strong>. Jika urutan <em>Maju</em> dan <em>Belok Kanan</em> tertukar, jalur robot akan berubah sama sekali!"
        },
        {
          heading: "2. Arah Relatif: Kiri dan Kanan Robot",
          body: "Ingat baik-baik: perintah <strong>Belok Kiri</strong> dan <strong>Belok Kanan</strong> mengikuti <strong>arah hadap robot</strong>, bukan sisi layar HP. Saat robot menghadap ke Bawah, belok kirinya justru menuju sisi kanan layar! Selain itu, blok belok hanya memutar robot 90° di tempat — untuk berpindah petak, robot tetap butuh blok <strong>Maju</strong>."
        },
        {
          heading: "3. Perulangan (Loop) & Kondisi (If–Then)",
          body: "Saat robot harus maju lurus 5 petak sama persis, gunakan blok <strong>Ulangi 5× Maju</strong> agar program ringkas dan rapi. Sementara itu, blok kondisi <strong>Jika Jalan Buntu → Belok Kanan</strong> membuat robot bisa <em>mengambil keputusan sendiri</em> ketika sensornya mendeteksi tembok, air, atau tepi papan."
        },
        {
          heading: "4. Debugging: Melacak & Memperbaiki Bug",
          body: "Kesalahan urutan atau hitungan langkah disebut <strong>bug</strong>. Saat robot menabrak dinding, masuk air, atau lupa mengambil bintang, blok yang bermasalah akan menyala <strong>merah</strong>. Amati langkah satu per satu, lalu perbaiki menggunakan tombol <strong>↑ / ↓ / ×</strong> (<em>debugging</em>) tanpa harus menghapus semua blok."
        }
      ],
      examples: [
        "Robot penyedot debu rumah — memakai sensor & aturan Jika–Maka untuk otomatis berbelok saat mendekati meja atau tembok.",
        "Lampu lalu lintas & pintu otomatis — bekerja dengan urutan waktu (sekuens) dan syarat kondisi tertentu.",
        "Resep minuman / panduan merakit LEGO — contoh algoritma sehari-hari yang harus diikuti secara berurutan agar berhasil."
      ],
      conclusion: "Empat pilar <strong>Berpikir Komputasional</strong> — <em>dekomposisi</em> (memecah masalah), <em>pengenalan pola</em> (Ulangi), <em>abstraksi</em> (fokus pada inti peta), dan <em>algoritma</em> (urutan blok logis) — membantu kamu menyusun solusi yang aman, tepat, dan efisien untuk robot maupun masalah sehari-hari."
    },
    tari: {
      title: "Materi: Belajar Pola Tari",
      meta: "Seni Tari · Fase A–C (Kelas 1–6 SD)",
      goal: "Setelah membaca materi dan mencoba Belajar Pola Tari, kamu bisa menyusun bentuk barisan penari, mengatur pose, arah hadap, benda tari, serta mengenal tari daerah Indonesia.",
      sections: [
        {
          heading: "1. Bentuk Barisan di Panggung",
          body: "Penari di panggung bisa berdiri membentuk berbagai barisan rapi seperti <strong>Garis Lurus</strong> ke samping, <strong>Berbaris</strong> ke belakang, <strong>Lingkaran</strong>, <strong>Huruf V</strong>, <strong>Diagonal</strong> (miring), dan <strong>Zig-Zag</strong> (selang-seling). Setiap bentuk membuat tarian terlihat indah dari kursi penonton."
        },
        {
          heading: "2. Pose Gerak & Arah Hadap",
          body: "Penari bisa berganti pose: <strong>Jongkok</strong> (posisi rendah), <strong>Berdiri</strong> (posisi sedang), dan <strong>Melompat</strong> (posisi tinggi). Supaya wajah penari terlihat jelas, arah hadap diatur kompak — misalnya ke <em>Depan</em> (arah penonton), <em>Kiri</em>, <em>Kanan</em>, atau <em>Belakang</em>."
        },
        {
          heading: "3. Benda Tari Tradisional",
          body: "Banyak tarian daerah memakai benda khas seperti <strong>Selendang</strong>, <strong>Kipas</strong>, dan <strong>Piring</strong>. Benda tari membantu memperindah gerakan tangan dan menunjukkan ciri khas tarian."
        },
        {
          heading: "4. Hitungan 1 sampai 8",
          body: "Agar semua penari bergerak serempak, guru biasanya menghitung <strong>1–2–3–4–5–6–7–8</strong> secara teratur. Kita juga bisa mengatur kecepatan gerak: <em>Pelan</em>, <em>Sedang</em>, atau <em>Cepat</em>."
        }
      ],
      examples: [
        "Tari Saman (Aceh) — duduk berjajar membentuk Garis Lurus dan bergerak cepat serta kompak.",
        "Tari Kecak (Bali) — duduk melingkar besar membentuk Lingkaran sambil menyerukan 'cak-cak-cak'.",
        "Tari Piring (Sumatra Barat) — mengayunkan piring dengan lincah membentuk barisan rapi.",
        "Tari Kipas Pakarena (Sulawesi Selatan) — bergerak pelan dan anggun sambil memegang kipas."
      ],
      conclusion: "Tarian kelompok akan terlihat rapi, seru, dan kompak bila kita mengatur <strong>barisan</strong>, <strong>pose gerak</strong>, <strong>arah hadap</strong>, <strong>benda tari</strong>, dan bergerak bersama mengikuti <strong>hitungan 1–8</strong>."
    },
    ai: {
      title: "Materi: Kenali Mesin & Robot Pintar",
      meta: "Koding & KA · Fase C (Kelas 5–6 SD)",
      goal: "Setelah membaca materi dan mencoba Kenali Mesin & Robot Pintar, kamu paham bagaimana robot belajar dari contoh, perbedaan mesin biasa dan mesin pintar, serta sikap bijak saat memakai teknologi.",
      sections: [
        {
          heading: "1. Bagaimana Robot Belajar Mengenali Benda?",
          body: "Robot pintar tidak langsung tahu segalanya. Ia belajar dari <strong>contoh-contoh</strong> yang kita berikan — misalnya contoh buah <em>Apel</em> dan <em>Pisang</em>. Saat diberi buah baru, robot membandingkan <strong>warna dan bentuknya</strong> dengan contoh yang sudah ada."
        },
        {
          heading: "2. Mengapa Contoh Harus Lengkap?",
          body: "Kalau kamu hanya memberi contoh <em>Apel Merah</em> (tanpa Apel Hijau), robot bisa salah menebak saat bertemu <strong>Apel Hijau</strong>! Semakin <strong>lengkap dan beragam</strong> contohnya, semakin tepat pula tebakan robot."
        },
        {
          heading: "3. Mesin Biasa vs Mesin Pintar",
          body: "<strong>Mesin biasa</strong> (kipas angin tombol, senter tangan, jam dinding, kalkulator sederhana) hanya bekerja sesuai tombol yang kita tekan. <strong>Mesin pintar</strong> (lampu sensor otomatis, asisten suara HP, robot penyedot debu, peta penunjuk jalan macet) bisa melihat, mendengar, atau membaca keadaan sekitar."
        },
        {
          heading: "4. Sikap Bijak Memakai Teknologi",
          body: "Gunakan teknologi untuk <strong>membantu belajar</strong>, bukan untuk menyontek PR atau mengejek teman. Selalu <strong>cek ulang jawaban</strong> dari buku atau guru, serta <strong>jaga data pribadi</strong> seperti kata sandi dan alamat rumah."
        }
      ],
      examples: [
        "Lampu sensor otomatis — menyala sendiri saat ada orang lewat di dekatnya.",
        "Peta penunjuk jalan di HP — melihat jalan macet dan mencarikan jalan lain yang lebih cepat.",
        "Asisten suara — mengenali ucapan kita lalu membantu mencari informasi."
      ],
      conclusion: "Robot dan mesin pintar bekerja dengan baik bila diberi <strong>contoh yang lengkap</strong> serta dipakai oleh manusia dengan sikap <strong>jujur</strong>, <strong>cek ulang</strong>, <strong>aman</strong>, dan <strong>sopan</strong>."
    },
    terarium: {
      title: "Materi: Terarium Siklus Hidup & Pulau Hijau",
      meta: "IPAS · Fase B (Kelas 3–4 SD)",
      goal: "Setelah mempelajari materi dan mencoba simulasi Terarium & Pulau Hijau, kamu mampu menjelaskan urutan siklus hidup makhluk hidup (metamorfosis sempurna vs tidak sempurna) serta solusi pelestarian lingkungan untuk menjaga udara bersih dan iklim sejuk.",
      sections: [
        {
          heading: "1. Metamorfosis Sempurna (Kupu-Kupu & Katak)",
          body: "Pada <strong>metamorfosis sempurna</strong>, bentuk hewan muda sangat berbeda dari hewan dewasa. <strong>Kupu-kupu</strong> melewati 4 tahap: <em>Telur → Ulat (Larva) → Kepompong (Pupa) → Kupu-kupu Dewasa</em>. <strong>Katak</strong> juga melewati perubahan besar dari air ke darat: <em>Telur → Berudu (berinsang) → Berudu Berkaki → Katak Muda → Katak Dewasa (paru-paru & kulit)</em>."
        },
        {
          heading: "2. Metamorfosis Tidak Sempurna & Siklus Tumbuhan",
          body: "Pada <strong>metamorfosis tidak sempurna</strong> (mis. <strong>belalang</strong>), tidak ada tahap kepompong: <em>Telur → Nimfa → Belalang Dewasa</em>. Nimfa sudah mirip bentuk dewasanya, hanya berukuran lebih kecil dan belum bersayap penuh. Sementara tumbuhan kacang tumbuh dari <em>Biji → Kecambah → Tumbuhan Muda → Berbunga &amp; Berbuah</em>."
        },
        {
          heading: "3. Pohon, Oksigen & Suhu Pulau Hijau",
          body: "Pohon adalah <em>paru-paru lingkungan</em>. Saat melakukan fotosintesis, daun menyerap gas <strong>karbon dioksida (CO₂)</strong> dan menghasilkan <strong>oksigen (O₂)</strong> segar. Semakin banyak pohon yang ditanam, semakin sejuk suhu udara dan semakin banyak satwa (kupu-kupu &amp; burung) kembali."
        },
        {
          heading: "4. Sampah Terpilah & Aksi Ramah Lingkungan",
          body: "Sampah sebaiknya dipilah 3 warna: <strong>Organik</strong> (hijau — sisa makanan/daun untuk kompos), <strong>Anorganik</strong> (kuning — botol/kertas untuk daur ulang), dan <strong>B3</strong> (merah — baterai/zat berbahaya). Hindari membakar sampah dan gunakan <strong>panel surya</strong>, <strong>sepeda</strong>, serta <strong>hemat air</strong> untuk mengurangi polusi dan menahan pemanasan suhu."
        }
      ],
      examples: [
        "Menanam pohon atau merawat tanaman di halaman sekolah — menyerap CO₂ dan membuat udara sejuk.",
        "Memilah sampah organik dan anorganik di kelas — mencegah sungai tercemar dan banjir.",
        "Bersepeda atau berjalan kaki ke sekolah — mengurangi asap kendaraan bermotor."
      ],
      conclusion: "Makhluk hidup mengalami <strong>siklus hidup berputar</strong> untuk melestarikan jenisnya. Menjaga <strong>pohon, udara bersih, air jernih, dan sampah terpilah</strong> membuat Pulau Hijau tetap sehat bagi seluruh makhluk hidup."
    },
    ekosistem: {
      title: "Materi: Jaring-Jaring Makanan & Ekosistem",
      meta: "IPAS · Fase C (Kelas 5–6 SD)",
      goal: "Setelah mempelajari materi dan mencoba simulasi Jaring-Jaring Makanan & Ekosistem, kamu mampu menganalisis hubungan antar komponen biotik dan abiotik, arah aliran energi dalam rantai/jaring makanan, serta dampak perubahan populasi terhadap keseimbangan ekosistem.",
      sections: [
        {
          heading: "1. Komponen Biotik & Abiotik",
          body: "Ekosistem terbentuk dari interaksi <strong>biotik</strong> (makhluk hidup: tumbuhan, hewan, jamur, bakteri) dan <strong>abiotik</strong> (benda tak hidup: cahaya matahari, air, suhu, tanah, udara). Produsen seperti padi dan fitoplankton menyerap cahaya matahari dan air untuk melakukan <strong>fotosintesis</strong>."
        },
        {
          heading: "2. Arah Panah Aliran Energi",
          body: "Pada rantai dan jaring makanan, <strong>tanda panah</strong> selalu menunjuk ke arah <strong>aliran energi</strong> (dibaca <em>“dimakan oleh”</em>): <em>Produsen → Konsumen I (Herbivora) → Konsumen II → Predator Puncak</em>. Semakin tinggi tingkat trofik, jumlah energi yang berpindah semakin berkurang."
        },
        {
          heading: "3. Tiga Bioma Khas Indonesia",
          body: "<strong>Sawah:</strong> Padi → Belalang/Tikus → Katak → Ular Sawah → Elang Jawa. <strong>Hutan Hujan:</strong> Pohon/Buah → Rusa/Kera → Ular → Harimau Sumatra. <strong>Laut Tropis:</strong> Fitoplankton → Zooplankton → Ikan Kecil → Ikan Besar → Hiu. Di setiap bioma, beberapa rantai makanan saling beririsan membentuk <strong>jaring-jaring makanan</strong>."
        },
        {
          heading: "4. Pengurai & Keseimbangan Ekosistem",
          body: "<strong>Pengurai (dekomposer)</strong> seperti jamur, cacing tanah, dan bakteri menguraikan sisa makhluk hidup menjadi <strong>unsur hara</strong> bagi produsen. Jika predator puncak hilang (mis. ular diburu), populasi hama seperti tikus dapat <strong>meledak</strong> dan merusak panen."
        }
      ],
      examples: [
        "Melestarikan ular sawah dan burung hantu — pengendali alami hama tikus di lahan pertanian.",
        "Menjaga terumbu karang dari bom ikan dan sampah plastik — tempat hidup ikan kecil dan udang.",
        "Menghindari kemarau/deforestasi ekstrem dengan menanam pohon — menjaga air tanah dan habitat satwa."
      ],
      conclusion: "Ekosistem yang sehat ditopang oleh <strong>keseimbangan komponen biotik dan abiotik</strong>, <strong>jaring-jaring makanan</strong> yang saling terhubung, serta peran penting <strong>pengurai</strong> yang mengembalikan unsur hara ke alam."
    },
    organ: {
      title: "Materi: Organ Tubuh (Napas, Cerna & Darah)",
      meta: "IPAS · Fase C (Kelas 5–6 SD)",
      goal: "Setelah mempelajari materi dan mencoba simulasi Organ Tubuh, kamu dapat menjelaskan cara kerja sistem pernapasan, pencernaan, dan peredaran darah manusia serta hubungannya dengan kebiasaan hidup sehat.",
      sections: [
        {
          heading: "1. Sistem Pernapasan & Peran Diafragma",
          body: "Udara masuk lewat <strong>hidung</strong> (disaring rambut halus &amp; lendir), melewati <strong>trakea</strong> dan bronkus, lalu sampai di <strong>paru-paru</strong>. Di ujungnya terdapat <strong>alveolus</strong> tempat oksigen (O₂) masuk ke darah dan karbon dioksida (CO₂) dibuang keluar. Saat menarik napas, <strong>otot diafragma mendatar turun</strong>; saat menghembus napas, diafragma <strong>melengkung naik</strong>."
        },
        {
          heading: "2. Sistem Pencernaan dari Mulut ke Anus",
          body: "Makanan dicerna berurutan: di <strong>mulut</strong> dikunyah gigi &amp; air ludah; di <strong>kerongkongan</strong> didorong dengan gerak meremas (<em>peristaltik</em>); di <strong>lambung</strong> diaduk menjadi bubur halus dengan cairan asam; di <strong>usus halus</strong> sari makanan diserap ke darah; di <strong>usus besar</strong> air diserap sebelum sisa dikeluarkan melalui anus."
        },
        {
          heading: "3. Peredaran Darah Ganda & Detak Jantung",
          body: "<strong>Jantung</strong> memiliki 4 ruang (2 serambi, 2 bilik) yang terus memompa darah. Darah <strong>merah</strong> membawa oksigen (O₂) dari paru-paru ke seluruh tubuh lewat <em>arteri</em>; darah <strong>biru</strong> membawa karbon dioksida (CO₂) kembali ke paru-paru lewat <em>vena</em>. Saat berlari atau olahraga, detak jantung (<strong>BPM</strong>) meningkat agar O₂ cepat sampai ke otot."
        },
        {
          heading: "4. Kerja Sama Tiga Sistem & Hidup Sehat",
          body: "<strong>Usus halus</strong> menyerap sari makanan, <strong>paru-paru</strong> mengambil oksigen, lalu <strong>darah</strong> mengantarkan keduanya ke seluruh tubuh untuk menghasilkan energi. Karena itu, hindari asap/polusi, makan makanan bergizi berserat, cukup minum air putih, tidur cukup, dan rutin berolahraga."
        }
      ],
      examples: [
        "Memakai masker di jalanan berdebu — melindungi hidung, trakea, dan alveolus dari partikel asap.",
        "Sarapan nasi, lauk, sayur, buah, dan air putih — meringankan kerja lambung dan melancarkan usus besar.",
        "Lari pagi atau bersepeda — melatih otot jantung memompa kuat dan paru-paru tetap lega."
      ],
      conclusion: "Sistem <strong>pernapasan</strong>, <strong>pencernaan</strong>, dan <strong>peredaran darah</strong> bekerja bersama memberi tenaga bagi seluruh tubuh. Menjaga udara bersih, gizi seimbang, air putih, dan olahraga adalah kunci tubuh tetap bugar."
    },
    gaya: {
      title: "Materi: Arena Laboratorium Gaya & Gerak",
      meta: "IPAS · Fase B (Kelas 3–4 SD)",
      goal: "Setelah membaca materi dan mencoba 4 stasiun virtual, kamu mampu membedakan gaya dorong/tarik, gesek, magnet, pegas/perubahan bentuk, serta gravitasi beserta pengaruhnya terhadap gerak, arah, dan bentuk benda.",
      sections: [
        {
          heading: "1. Gaya Dorong, Tarik & Gaya Gesek",
          body: "<strong>Gaya</strong> adalah tarikan atau dorongan (diukur dalam <strong>Newton / N</strong>). Saat benda bergerak di atas lantai, muncul <strong>gaya gesek</strong> yang arahnya selalu <em>melawan gerak</em>. Lantai licin (<em>es</em>) punya gaya gesek kecil sehingga balok meluncur cepat, sedangkan lantai kasar (<em>karpet</em>) menahan balok lebih kuat."
        },
        {
          heading: "2. Gaya Magnet (Kutub U–S & Benda Magnetis)",
          body: "Setiap magnet memiliki kutub <strong>Utara (U)</strong> dan <strong>Selatan (S)</strong>. Kutub berbeda (<em>U–S</em>) akan <strong>tarik-menarik</strong>, sedangkan kutub senama (<em>U–U / S–S</em>) akan <strong>tolak-menolak</strong>. Magnet hanya menarik benda <em>magnetis</em> seperti besi dan baja, bukan karet atau kayu."
        },
        {
          heading: "3. Gaya Pegas & Perubahan Bentuk Benda",
          body: "Gaya dapat mengubah bentuk benda dengan dua sifat berbeda: benda <strong>elastis</strong> (<em>pegas/karet</em>) mengalami perubahan <em>sementara</em> dan kembali ke bentuk semula saat gaya dilepas, sedangkan benda <strong>plastis</strong> (<em>plastisin/tanah liat</em>) berubah bentuk secara <em>permanen</em>."
        },
        {
          heading: "4. Gaya Gravitasi & Hambatan Udara",
          body: "<strong>Gravitasi Bumi</strong> menarik semua benda ke arah bawah. Di <em>udara normal</em>, bulu dan kertas jatuh lebih lambat daripada bola besi karena tertahan <strong>hambatan udara</strong>. Di <em>ruang hampa</em> (tanpa udara), ketiganya jatuh dan tiba di dasar secara <strong>bersamaan</strong>!"
        }
      ],
      examples: [
        "Rem sepeda & sepatu beralur — sengaja memperbesar gaya gesek agar berhenti aman dan tidak terpeleset.",
        "Pintu kulkas & kompas — memanfaatkan gaya magnet untuk menutup rapat dan menunjukkan arah utara–selatan.",
        "Parasut & suspensi sepeda — memanfaatkan hambatan udara untuk mendarat pelan dan pegas untuk meredam guncangan."
      ],
      conclusion: "Gaya (sentuh maupun tak sentuh) mengubah <strong>gerak, arah, kecepatan, dan bentuk benda</strong>. Dengan mengamati gaya gesek, magnet, pegas/plastisin, serta gravitasi secara langsung, kita bisa menjelaskan banyak peristiwa gerak di sekitar kita."
    },
    pc: {
      title: "Materi: Keamanan Digital & Rakit PC",
      meta: "Koding & KA · Fase C (Kelas 5–6 SD)",
      goal: "Setelah membaca materi dan mencoba simulasi Rakit PC, Data Pribadi, dan Lab Kekuatan Sandi, kamu memahami alur kerja komputer (Input → Proses → Output), cara menjaga data rahasia, mengenali phishing, dan membuat sandi kuat.",
      sections: [
        {
          heading: "1. Siklus Kerja Komputer: Input → Proses → Output",
          body: "Setiap komputer bekerja dalam tiga tahap berurutan: <strong>Input</strong> (<em>Keyboard, Mouse, Mikrofon</em>) memasukkan data, <strong>Proses</strong> (<em>CPU &amp; RAM</em> pada papan induk) mengolah data dalam bilangan biner <strong>0 dan 1</strong>, lalu <strong>Output</strong> (<em>Monitor, Speaker, Printer</em>) menampilkan hasilnya."
        },
        {
          heading: "2. Menjaga Data Pribadi vs Boleh Dibagikan",
          body: "Informasi umum seperti <em>hobi, warna favorit, dan makanan kesukaan</em> <strong>boleh dibagikan</strong> secara wajar. Sebaliknya, <strong>data rahasia</strong> seperti <em>password, alamat rumah, NIK, dan jadwal rumah kosong</em> <strong>wajib dirahasiakan</strong> agar tidak disalahgunakan."
        },
        {
          heading: "3. Mengenali Pesan Phishing & Penipuan Daring",
          body: "<strong>Phishing</strong> adalah tipuan pesan atau tautan palsu (mis. <em>menang hadiah HP gratis</em> atau <em>ancaman akun dihapus 1 jam lagi</em>) untuk mencuri password. Jangan pernah mengklik tautan asing — segera lapor kepada orang tua atau guru."
        },
        {
          heading: "4. Membuat Sandi Kuat & Sehat Berdigital",
          body: "Sandi kuat memiliki <strong>minimal 8 karakter</strong> dengan kombinasi <em>huruf besar, huruf kecil, angka, dan simbol</em> (mis. <code>WanDrone!2026#</code>). Biasakan pula <strong>logout</strong> di perangkat bersama dan istirahatkan mata tiap 20 menit!"
        }
      ],
      examples: [
        "Mengetik tugas lalu mencetaknya — Keyboard (Input) → CPU & RAM (Proses) → Monitor & Printer (Output).",
        "Pesan hadiah palsu di chat — selalu abaikan dan jangan pernah memberikan password atau kode OTP.",
        "Mengganti sandi '123456' menjadi kombinasi unik — melindungi akun belajar dari pencurian."
      ],
      conclusion: "Literasi digital memadukan pemahaman <strong>cara kerja perangkat keras (Input–Proses–Output)</strong> dengan kebiasaan <strong>aman &amp; beretika di internet</strong>: jaga data pribadi, waspadai phishing, gunakan sandi kuat, dan tetap sopan saat berkomunikasi daring."
    }
  };

  const DIAGRAMS = {
    listrik: {
      caption: "Aliran elektron terus bergerak dari kutub (−) ke (+) selama saklar ON dan rangkaian tertutup tanpa celah.",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <defs>
          <linearGradient id="wmBatBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#334155"/><stop offset="45%" stop-color="#1E293B"/><stop offset="100%" stop-color="#0F172A"/>
          </linearGradient>
          <linearGradient id="wmBatGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FDE68A"/><stop offset="50%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#B45309"/>
          </linearGradient>
          <radialGradient id="wmBulbGlow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stop-color="#FEF9C3" stop-opacity="0.95"/><stop offset="55%" stop-color="#FACC15" stop-opacity="0.5"/><stop offset="100%" stop-color="#FACC15" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect x="6" y="6" width="668" height="198" rx="16" fill="#0B1E42"/>
        <rect x="128" y="62" width="424" height="104" rx="22" fill="none" stroke="#1E3A8A" stroke-width="10"/>
        <rect x="128" y="62" width="424" height="104" rx="22" fill="none" stroke="#38BDF8" stroke-width="4" stroke-dasharray="10 10" class="wan-m-flow"/>
        <!-- Baterai 1.5V realistis -->
        <g transform="translate(86,68)">
          <rect x="16" y="-8" width="24" height="10" rx="3" fill="#CBD5E1" stroke="#64748B" stroke-width="1.5"/>
          <rect x="0" y="0" width="56" height="86" rx="8" fill="url(#wmBatBody)" stroke="#475569" stroke-width="2"/>
          <rect x="0" y="0" width="56" height="24" rx="6" fill="url(#wmBatGold)"/>
          <text x="28" y="17" text-anchor="middle" fill="#451A03" font-size="15" font-weight="900">+</text>
          <text x="28" y="54" text-anchor="middle" fill="#F8FAFC" font-size="12" font-weight="800">1,5V</text>
          <text x="28" y="77" text-anchor="middle" fill="#94A3B8" font-size="16" font-weight="900">−</text>
        </g>
        <!-- Bohlam kaca realistis dengan sinar -->
        <g transform="translate(340,62)">
          <circle cx="0" cy="-16" r="46" fill="url(#wmBulbGlow)" class="wan-m-pulse"/>
          <g stroke="#FDE047" stroke-width="2.5" stroke-linecap="round" class="wan-m-pulse">
            <line x1="0" y1="-54" x2="0" y2="-44"/><line x1="-34" y1="-42" x2="-26" y2="-34"/>
            <line x1="34" y1="-42" x2="26" y2="-34"/><line x1="-42" y1="-16" x2="-32" y2="-16"/><line x1="42" y1="-16" x2="32" y2="-16"/>
          </g>
          <path d="M-20,-16 A20,20 0 1,1 20,-16 C20,-4 12,2 10,10 L-10,10 C-12,2 -20,-4 -20,-16 Z" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.2"/>
          <path d="M-6,-8 L-3,-20 L0,-12 L3,-20 L6,-8" fill="none" stroke="#B45309" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="-11" y="9" width="22" height="14" rx="3" fill="#94A3B8" stroke="#475569" stroke-width="1.5"/>
          <line x1="-10" y1="14" x2="10" y2="14" stroke="#475569" stroke-width="1.5"/><line x1="-10" y1="19" x2="10" y2="19" stroke="#475569" stroke-width="1.5"/>
        </g>
        <!-- Saklar Tertutup (ON) -->
        <g transform="translate(340,166)">
          <rect x="-46" y="-12" width="92" height="24" rx="8" fill="#1E293B" stroke="#10B981" stroke-width="2"/>
          <circle cx="-26" cy="0" r="5" fill="#F59E0B"/><circle cx="26" cy="0" r="5" fill="#F59E0B"/>
          <line x1="-26" y1="0" x2="26" y2="0" stroke="#34D399" stroke-width="4" stroke-linecap="round"/>
          <text x="0" y="29" text-anchor="middle" fill="#6EE7B7" font-size="11" font-weight="800">Saklar Tertutup (ON)</text>
        </g>
        <!-- Label edukatif -->
        <text x="114" y="182" text-anchor="middle" fill="#FDE68A" font-size="11" font-weight="800">Baterai</text>
        <text x="340" y="106" text-anchor="middle" fill="#FEF08A" font-size="11" font-weight="800">Bohlam Menyala</text>
        <text x="560" y="118" text-anchor="middle" fill="#7DD3FC" font-size="11" font-weight="800">Kabel</text>
        <text x="560" y="133" text-anchor="middle" fill="#94A3B8" font-size="10" font-weight="700">(Konduktor)</text>
        <text x="234" y="52" text-anchor="middle" fill="#7DD3FC" font-size="10" font-weight="700">Aliran Elektron →</text>
        <text x="448" y="52" text-anchor="middle" fill="#7DD3FC" font-size="10" font-weight="700">→ Mengalir Penuh</text>
      </svg>`
    },
    wujud: {
      caption: "Saat menerima panas, jarak antarpartikel melebar: es batu mencair (0°C) lalu air menguap menjadi gas (100°C).",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <defs>
          <linearGradient id="wmGlass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.7"/><stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.35"/><stop offset="100%" stop-color="#BAE6FD" stop-opacity="0.7"/>
          </linearGradient>
          <linearGradient id="wmWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#0369A1"/>
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="668" height="198" rx="16" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
        <line x1="36" y1="168" x2="644" y2="168" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
        <!-- Wadah 1: Padat (Es Batu) -->
        <g transform="translate(115,62)">
          <rect x="-48" y="0" width="96" height="104" rx="10" fill="url(#wmGlass)" stroke="#64748B" stroke-width="2.2"/>
          <g class="wan-m-vib">
            <rect x="-34" y="62" width="28" height="28" rx="5" fill="#7DD3FC" stroke="#0284C7" stroke-width="2"/>
            <rect x="-4" y="64" width="28" height="28" rx="5" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
            <rect x="-19" y="37" width="28" height="28" rx="5" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
          </g>
          <text x="0" y="130" text-anchor="middle" fill="#0E3F82" font-size="13" font-weight="800">PADAT (0°C)</text>
          <text x="0" y="144" text-anchor="middle" fill="#64748B" font-size="10" font-weight="700">Partikel sangat rapat</text>
        </g>
        <!-- Panah Mencair -->
        <g transform="translate(228,108)">
          <path d="M-34,0 L28,0 M18,-9 L30,0 L18,9" fill="none" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="-2" y="-14" text-anchor="middle" fill="#B45309" font-size="11" font-weight="800">+ Panas</text>
          <text x="-2" y="20" text-anchor="middle" fill="#0E3F82" font-size="11" font-weight="800">Mencair</text>
        </g>
        <!-- Wadah 2: Cair (Air) -->
        <g transform="translate(340,62)">
          <rect x="-48" y="0" width="96" height="104" rx="10" fill="url(#wmGlass)" stroke="#64748B" stroke-width="2.2"/>
          <path d="M-45,48 Q-22,42 0,48 T45,48 L45,98 Q45,102 40,102 L-40,102 Q-45,102 -45,98 Z" fill="url(#wmWater)" opacity="0.88"/>
          <g class="wan-m-drift" fill="#E0F2FE">
            <circle cx="-22" cy="70" r="5"/><circle cx="0" cy="84" r="5"/><circle cx="20" cy="68" r="5"/><circle cx="-10" cy="60" r="4.5"/><circle cx="14" cy="86" r="4.5"/>
          </g>
          <text x="0" y="130" text-anchor="middle" fill="#0E3F82" font-size="13" font-weight="800">CAIR (25°C)</text>
          <text x="0" y="144" text-anchor="middle" fill="#64748B" font-size="10" font-weight="700">Agak renggang, mengalir</text>
        </g>
        <!-- Panah Menguap -->
        <g transform="translate(452,108)">
          <path d="M-34,0 L28,0 M18,-9 L30,0 L18,9" fill="none" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="-2" y="-14" text-anchor="middle" fill="#B91C1C" font-size="11" font-weight="800">+ Panas</text>
          <text x="-2" y="20" text-anchor="middle" fill="#0E3F82" font-size="11" font-weight="800">Menguap</text>
        </g>
        <!-- Wadah 3: Gas (Uap Air + Api) -->
        <g transform="translate(565,62)">
          <rect x="-48" y="0" width="96" height="104" rx="10" fill="url(#wmGlass)" stroke="#64748B" stroke-width="2.2"/>
          <path d="M-45,78 L45,78 L45,98 Q45,102 40,102 L-40,102 Q-45,102 -45,98 Z" fill="url(#wmWater)" opacity="0.82"/>
          <g class="wan-m-float" fill="none" stroke="#38BDF8" stroke-width="2.8" stroke-linecap="round">
            <path d="M-24,62 C-30,44 -14,34 -22,12"/><path d="M0,58 C8,38 -8,28 2,6"/><path d="M24,62 C16,44 32,32 22,10"/>
          </g>
          <g class="wan-m-pulse">
            <path d="M-16,105 C-16,96 -4,94 0,88 C4,94 16,96 16,105 Z" fill="#F97316"/>
            <path d="M-8,105 C-8,99 -2,98 0,94 C2,98 8,99 8,105 Z" fill="#FDE047"/>
          </g>
          <text x="0" y="130" text-anchor="middle" fill="#B91C1C" font-size="13" font-weight="800">GAS (100°C)</text>
          <text x="0" y="144" text-anchor="middle" fill="#64748B" font-size="10" font-weight="700">Berjauhan &amp; bebas terbang</text>
        </g>
      </svg>`
    },
    energi: {
      caption: "Energi cahaya matahari ditangkap panel surya menjadi listrik, lalu memutar kipas angin menjadi energi gerak.",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <defs>
          <linearGradient id="wmSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#E0F2FE"/><stop offset="100%" stop-color="#F8FAFC"/>
          </linearGradient>
          <radialGradient id="wmSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FEF08A"/><stop offset="70%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect x="6" y="6" width="668" height="198" rx="16" fill="url(#wmSky)" stroke="#BAE6FD" stroke-width="1.5"/>
        <!-- Sinar matahari menuju panel surya -->
        <g stroke="#F59E0B" stroke-width="3.5" stroke-dasharray="8 7" class="wan-m-flow" opacity="0.85">
          <line x1="142" y1="78" x2="262" y2="108"/><line x1="138" y1="96" x2="258" y2="126"/>
        </g>
        <!-- Kabel listrik dari panel surya ke kipas -->
        <path d="M396,120 L512,120" stroke="#0E3F82" stroke-width="8" stroke-linecap="round"/>
        <path d="M396,120 L512,120" stroke="#38BDF8" stroke-width="3.5" stroke-dasharray="9 8" class="wan-m-flow"/>
        <!-- Matahari -->
        <g transform="translate(106,86)">
          <circle cx="0" cy="0" r="56" fill="url(#wmSun)" class="wan-m-pulse"/>
          <g class="wan-m-orbit" style="transform-origin:0 0;animation-duration:18s" stroke="#EAB308" stroke-width="3" stroke-linecap="round">
            <line x1="0" y1="-48" x2="0" y2="-36"/><line x1="0" y1="36" x2="0" y2="48"/>
            <line x1="-48" y1="0" x2="-36" y2="0"/><line x1="36" y1="0" x2="48" y2="0"/>
            <line x1="-34" y1="-34" x2="-26" y2="-26"/><line x1="26" y1="26" x2="34" y2="34"/>
            <line x1="-34" y1="34" x2="-26" y2="26"/><line x1="26" y1="-26" x2="34" y2="-34"/>
          </g>
          <circle cx="0" cy="0" r="28" fill="#FACC15" stroke="#D97706" stroke-width="2.5"/>
        </g>
        <!-- Panel Surya realistis miring -->
        <g transform="translate(332,122)">
          <rect x="-6" y="16" width="12" height="34" fill="#475569"/>
          <rect x="-26" y="46" width="52" height="8" rx="4" fill="#334155"/>
          <g transform="skewX(-18)">
            <rect x="-56" y="-34" width="112" height="58" rx="6" fill="#0F4593" stroke="#0A2F66" stroke-width="3"/>
            <g stroke="#60A5FA" stroke-width="1.6" opacity="0.85">
              <line x1="-56" y1="-15" x2="56" y2="-15"/><line x1="-56" y1="5" x2="56" y2="5"/>
              <line x1="-28" y1="-34" x2="-28" y2="24"/><line x1="0" y1="-34" x2="0" y2="24"/><line x1="28" y1="-34" x2="28" y2="24"/>
            </g>
          </g>
        </g>
        <!-- Kipas angin realistis berputar -->
        <g transform="translate(556,104)">
          <rect x="-6" y="34" width="12" height="32" fill="#475569"/>
          <rect x="-26" y="62" width="52" height="8" rx="4" fill="#0E3F82"/>
          <circle cx="0" cy="0" r="42" fill="#FFFFFF" fill-opacity="0.7" stroke="#0E3F82" stroke-width="3"/>
          <g class="wan-m-orbit" style="transform-origin:0 0;animation-duration:2.2s">
            <path d="M0,0 C-14,-20 8,-34 14,-22 C18,-14 10,-4 0,0 Z" fill="#10B981"/>
            <path d="M0,0 C20,-14 34,8 22,14 C14,18 4,10 0,0 Z" fill="#0D9488"/>
            <path d="M0,0 C14,20 -8,34 -14,22 C-18,14 -10,4 0,0 Z" fill="#10B981"/>
            <path d="M0,0 C-20,14 -34,-8 -22,-14 C-14,-18 -4,-10 0,0 Z" fill="#0D9488"/>
          </g>
          <circle cx="0" cy="0" r="7" fill="#F59E0B" stroke="#0E3F82" stroke-width="2"/>
          <g class="wan-m-drift" stroke="#0EA5E9" stroke-width="2.6" stroke-linecap="round">
            <line x1="50" y1="-12" x2="72" y2="-12"/><line x1="54" y1="0" x2="78" y2="0"/><line x1="50" y1="12" x2="70" y2="12"/>
          </g>
        </g>
        <!-- Badge label bawah -->
        <rect x="64" y="168" width="84" height="22" rx="11" fill="#FEF3C7" stroke="#F59E0B"/>
        <text x="106" y="183" text-anchor="middle" fill="#92400E" font-size="11" font-weight="800">1. CAHAYA</text>
        <rect x="288" y="168" width="88" height="22" rx="11" fill="#DBEAFE" stroke="#1D4ED8"/>
        <text x="332" y="183" text-anchor="middle" fill="#0E3F82" font-size="11" font-weight="800">2. LISTRIK</text>
        <rect x="514" y="168" width="84" height="22" rx="11" fill="#D1FAE5" stroke="#059669"/>
        <text x="556" y="183" text-anchor="middle" fill="#064E3B" font-size="11" font-weight="800">3. GERAK</text>
      </svg>`
    },
    optik: {
      caption: "Cahaya senter yang merambat lurus diurai oleh prisma kaca menjadi warna pelangi (MeJiKuHiBiNiU).",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <defs>
          <linearGradient id="wmPrism" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.72"/><stop offset="50%" stop-color="#BAE6FD" stop-opacity="0.35"/><stop offset="100%" stop-color="#DDD6FE" stop-opacity="0.65"/>
          </linearGradient>
          <linearGradient id="wmTorch" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#64748B"/><stop offset="50%" stop-color="#334155"/><stop offset="100%" stop-color="#0F172A"/>
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="668" height="198" rx="16" fill="#071530"/>
        <!-- Senter realistis -->
        <g transform="translate(88,108)">
          <rect x="-46" y="-14" width="60" height="28" rx="6" fill="url(#wmTorch)" stroke="#94A3B8" stroke-width="1.5"/>
          <rect x="-12" y="-18" width="12" height="5" rx="2" fill="#EF4444"/>
          <path d="M14,-14 L30,-22 L30,22 L14,14 Z" fill="#475569" stroke="#CBD5E1" stroke-width="1.5"/>
          <ellipse cx="30" cy="0" rx="4" ry="18" fill="#FEF08A"/>
          <text x="-12" y="38" text-anchor="middle" fill="#CBD5E1" font-size="11" font-weight="800">Senter Putih</text>
        </g>
        <!-- Berkas cahaya putih masuk -->
        <line x1="122" y1="108" x2="296" y2="108" stroke="#FFFFFF" stroke-width="8" opacity="0.3"/>
        <line x1="122" y1="108" x2="296" y2="108" stroke="#FEF9C3" stroke-width="4" stroke-dasharray="10 6" class="wan-m-flow"/>
        <!-- Spektrum pelangi keluar -->
        <g stroke-width="4.5" stroke-linecap="round">
          <line x1="364" y1="96" x2="564" y2="40" stroke="#EF4444"/>
          <line x1="368" y1="101" x2="564" y2="62" stroke="#F97316"/>
          <line x1="371" y1="106" x2="564" y2="84" stroke="#FACC15"/>
          <line x1="374" y1="111" x2="564" y2="106" stroke="#22C55E"/>
          <line x1="376" y1="116" x2="564" y2="128" stroke="#38BDF8"/>
          <line x1="378" y1="121" x2="564" y2="150" stroke="#6366F1"/>
          <line x1="380" y1="126" x2="564" y2="172" stroke="#A855F7"/>
        </g>
        <!-- Prisma kaca realistis -->
        <polygon points="334,36 410,166 258,166" fill="url(#wmPrism)" stroke="#BAE6FD" stroke-width="3"/>
        <line x1="322" y1="62" x2="282" y2="144" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
        <text x="334" y="188" text-anchor="middle" fill="#BAE6FD" font-size="11" font-weight="800">Prisma Kaca</text>
        <!-- Label warna spektrum -->
        <text x="576" y="44" fill="#FCA5A5" font-size="11" font-weight="800">Merah</text>
        <text x="576" y="66" fill="#FDBA74" font-size="11" font-weight="800">Jingga</text>
        <text x="576" y="88" fill="#FDE047" font-size="11" font-weight="800">Kuning</text>
        <text x="576" y="110" fill="#86EFAC" font-size="11" font-weight="800">Hijau</text>
        <text x="576" y="132" fill="#7DD3FC" font-size="11" font-weight="800">Biru</text>
        <text x="576" y="154" fill="#A5B4FC" font-size="11" font-weight="800">Nila</text>
        <text x="576" y="176" fill="#D8B4FE" font-size="11" font-weight="800">Ungu</text>
      </svg>`
    },
    pecahan: {
      caption: "Pecahan 1/2, 2/4, dan 4/8 menempati panjang yang sama persis, setara 50 petak dari 100 (50% = 0,50).",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <rect x="6" y="6" width="668" height="198" rx="16" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
        <!-- Pita Pecahan Kiri -->
        <g transform="translate(36,28)">
          <text x="0" y="-4" fill="#0E3F82" font-size="11" font-weight="800">Pita Pecahan Senilai (Garis Sejajar 50%)</text>
          <!-- 1/2 -->
          <rect x="0" y="12" width="160" height="28" rx="6" fill="#0E3F82"/>
          <rect x="164" y="12" width="156" height="28" rx="6" fill="#E2E8F0"/>
          <text x="80" y="30" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">1/2</text>
          <!-- 2/4 -->
          <rect x="0" y="50" width="78" height="28" rx="6" fill="#2563EB"/>
          <rect x="82" y="50" width="78" height="28" rx="6" fill="#3B82F6"/>
          <rect x="164" y="50" width="76" height="28" rx="6" fill="#E2E8F0"/>
          <rect x="244" y="50" width="76" height="28" rx="6" fill="#E2E8F0"/>
          <text x="39" y="68" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">1/4</text>
          <text x="121" y="68" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">1/4</text>
          <!-- 4/8 -->
          <rect x="0" y="88" width="38" height="28" rx="5" fill="#0D9488"/>
          <rect x="41" y="88" width="38" height="28" rx="5" fill="#14B8A6"/>
          <rect x="82" y="88" width="38" height="28" rx="5" fill="#0D9488"/>
          <rect x="123" y="88" width="37" height="28" rx="5" fill="#14B8A6"/>
          <rect x="164" y="88" width="156" height="28" rx="5" fill="#E2E8F0"/>
          <rect x="57" y="93" width="46" height="18" rx="9" fill="#0F172A" opacity="0.68"/>
          <text x="80" y="106" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">4/8</text>
          <!-- Garis sejajar emas -->
          <line x1="162" y1="4" x2="162" y2="128" stroke="#F59E0B" stroke-width="3.5" stroke-dasharray="5 3" class="wan-m-pulse"/>
          <text x="162" y="148" text-anchor="middle" fill="#B45309" font-size="11" font-weight="800">1/2 = 2/4 = 4/8 = 0,50 = 50%</text>
        </g>
        <!-- Panah penghubung -->
        <path d="M376,94 L412,94 M402,86 L412,94 L402,102" fill="none" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Kotak 100 (Setengah Terisi) -->
        <g transform="translate(428,36)">
          <rect x="0" y="0" width="96" height="96" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
          <rect x="4" y="4" width="88" height="44" rx="4" fill="#0E3F82"/>
          <g stroke="#FFFFFF" stroke-width="1.2" opacity="0.6">
            <line x1="4" y1="22" x2="92" y2="22"/><line x1="4" y1="40" x2="92" y2="40"/>
            <line x1="22" y1="4" x2="22" y2="92"/><line x1="40" y1="4" x2="40" y2="92"/><line x1="58" y1="4" x2="58" y2="92"/><line x1="76" y1="4" x2="76" y2="92"/>
          </g>
          <text x="48" y="116" text-anchor="middle" fill="#0E3F82" font-size="11" font-weight="800">50/100</text>
          <text x="48" y="130" text-anchor="middle" fill="#64748B" font-size="10" font-weight="700">(0,50)</text>
        </g>
        <!-- Lingkaran (Pie 50%) -->
        <g transform="translate(594,84)">
          <circle cx="0" cy="0" r="46" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="2"/>
          <path d="M0,-46 A46,46 0 0,1 0,46 Z" fill="#10B981" class="wan-m-pulse"/>
          <circle cx="0" cy="0" r="18" fill="#FFFFFF"/>
          <text x="0" y="5" text-anchor="middle" fill="#064E3B" font-size="12" font-weight="900">50%</text>
          <text x="0" y="68" text-anchor="middle" fill="#064E3B" font-size="11" font-weight="800">Setengah</text>
        </g>
      </svg>`
    },
    planet: {
      caption: "Bumi berotasi pada poros miring 23,5° (siang–malam) sambil mengelilingi Matahari, ditemani Bulan yang mengorbit Bumi.",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <defs>
          <radialGradient id="wmSunBig" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FEF9C3"/><stop offset="45%" stop-color="#FACC15"/><stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="wmEarthG" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#0C4A6E"/>
          </radialGradient>
        </defs>
        <rect x="6" y="6" width="668" height="198" rx="16" fill="#050D26"/>
        <!-- Bintang latar -->
        <g fill="#FFFFFF" opacity="0.7">
          <circle cx="190" cy="34" r="1.4"/><circle cx="268" cy="70" r="1"/><circle cx="312" cy="170" r="1.5"/>
          <circle cx="520" cy="32" r="1.2"/><circle cx="622" cy="64" r="1.6"/><circle cx="610" cy="168" r="1.2"/><circle cx="215" cy="160" r="1"/>
        </g>
        <!-- Matahari di kiri -->
        <g transform="translate(86,105)">
          <circle cx="0" cy="0" r="90" fill="url(#wmSunBig)" class="wan-m-pulse"/>
          <circle cx="0" cy="0" r="46" fill="#FACC15" stroke="#F59E0B" stroke-width="3"/>
          <text x="0" y="72" text-anchor="middle" fill="#FDE047" font-size="11" font-weight="800">Matahari</text>
        </g>
        <!-- Sinar Matahari -->
        <g stroke="#FEF08A" stroke-width="2" stroke-dasharray="6 8" opacity="0.55" class="wan-m-flow">
          <line x1="148" y1="74" x2="352" y2="74"/><line x1="154" y1="105" x2="346" y2="105"/><line x1="148" y1="136" x2="352" y2="136"/>
        </g>
        <!-- Orbit Bulan mengelilingi Bumi -->
        <circle cx="408" cy="105" r="76" fill="none" stroke="rgba(148,163,184,0.4)" stroke-width="1.8" stroke-dasharray="5 5"/>
        <!-- Bumi miring 23.5 derajat + Siang/Malam -->
        <g transform="translate(408,105)">
          <g transform="rotate(23.5)">
            <line x1="0" y1="-58" x2="0" y2="58" stroke="#FDE047" stroke-width="2" stroke-dasharray="4 4"/>
            <defs><clipPath id="wmIndoClip"><circle cx="0" cy="0" r="38"/></clipPath></defs>
            <circle cx="0" cy="0" r="38" fill="url(#wmEarthG)" stroke="#7DD3FC" stroke-width="1.5"/>
            <g clip-path="url(#wmIndoClip)">
              <!-- Garis Khatulistiwa -->
              <line x1="-38" y1="0" x2="38" y2="0" stroke="#FDE047" stroke-width="0.9" stroke-dasharray="3 2" opacity="0.7"/>
              <!-- Semenanjung Malaya / Asia Tenggara -->
              <path d="M-28,-32 L-14,-34 L-10,-22 L-19,-10 L-24,-12 L-22,-22 Z" fill="#15803D"/>
              <!-- Sumatra -->
              <path d="M-29,-6 L-24,-7 L-17,2 L-13,8 L-16,10 L-23,2 Z" fill="#22C55E"/>
              <!-- Jawa -->
              <path d="M-14,10 L-2,10 L0,13 L-13,13 Z" fill="#22C55E"/>
              <!-- Bali & Nusa Tenggara -->
              <path d="M2,11 L12,10 L12,13 L2,13 Z" fill="#4ADE80"/>
              <!-- Kalimantan -->
              <path d="M-13,-11 L-5,-14 L0,-8 L-1,0 L-6,4 L-13,1 L-15,-5 Z" fill="#22C55E"/>
              <!-- Sulawesi (huruf K) -->
              <path d="M2,-6 L8,-7 L7,-4 L4,-3 L7,1 L4,2 L6,6 L3,7 L1,3 L0,6 L-2,5 L0,0 Z" fill="#4ADE80"/>
              <!-- Papua -->
              <path d="M12,-1 L18,-2 L26,0 L29,5 L23,6 L14,3 Z" fill="#22C55E"/>
              <!-- Australia (utara) -->
              <path d="M-2,18 L12,15 L22,19 L25,30 L12,35 L-3,30 Z" fill="#D97706"/>
            </g>
          </g>
          <path d="M0,-38 A38,38 0 0,1 0,38 Z" fill="rgba(2,6,23,0.62)"/>
          <circle cx="-18" cy="4" r="4.5" fill="#F59E0B" stroke="#FFFFFF" stroke-width="1.5"/>
          <text x="-86" y="8" text-anchor="end" fill="#FDE68A" font-size="10.5" font-weight="800">Siang</text>
          <text x="50" y="8" text-anchor="start" fill="#94A3B8" font-size="10.5" font-weight="800">Malam</text>
          <text x="0" y="-66" text-anchor="middle" fill="#7DD3FC" font-size="10" font-weight="800">Poros Miring 23,5°</text>
          <text x="0" y="66" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">Bumi (24 jam)</text>
        </g>
        <!-- Bulan mengorbit -->
        <g class="wan-m-orbit" style="transform-origin:408px 105px;animation-duration:9s">
          <circle cx="484" cy="105" r="14" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.5"/>
          <circle cx="480" cy="100" r="3" fill="#94A3B8" opacity="0.7"/>
          <circle cx="489" cy="110" r="2.2" fill="#94A3B8" opacity="0.6"/>
        </g>
        <text x="580" y="102" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="800">Bulan</text>
        <text x="580" y="117" text-anchor="middle" fill="#94A3B8" font-size="10" font-weight="700">(Orbit ~29,5 hari)</text>
      </svg>`
    },
    robot: {
      caption: "Blok algoritma berurutan (Maju → Ulangi → Jika Buntu → Finis) mengarahkan robot beroda di papan grid 7×7.",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <rect x="6" y="6" width="668" height="198" rx="16" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
        <g transform="translate(38,28)">
          <rect width="160" height="32" rx="8" fill="#0E3F82" class="wan-m-pulse"/>
          <text x="80" y="21" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">1. Maju</text>
          <rect y="40" width="160" height="32" rx="8" fill="#7C3AED"/>
          <text x="80" y="61" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">2. Ulangi 3× Maju</text>
          <rect y="80" width="160" height="32" rx="8" fill="#059669"/>
          <text x="80" y="101" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="800">3. Jika Buntu → Kanan</text>
          <rect y="120" width="160" height="32" rx="8" fill="#D97706"/>
          <text x="80" y="141" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">4. Ambil Bintang</text>
        </g>
        <path d="M214 104 H284" stroke="#0284C7" stroke-width="4" stroke-dasharray="8 6" class="wan-m-flow"/>
        <polygon points="296,104 282,95 282,113" fill="#0284C7"/>
        <g transform="translate(320,25)">
          <rect width="318" height="160" rx="14" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.5"/>
          <path d="M52 124 H210 V54 H270" fill="none" stroke="#0284C7" stroke-width="5" stroke-dasharray="8 6" class="wan-m-flow"/>
          <g transform="translate(52,124)" filter="url(#wm-sh)"><g class="wan-m-drift">
            <rect x="-18" y="-15" width="36" height="30" rx="7" fill="url(#wm-bat)" stroke="#FFFFFF" stroke-width="2"/>
            <circle cx="8" cy="-5" r="3" fill="#38BDF8"/><circle cx="8" cy="5" r="3" fill="#38BDF8"/>
            <polygon points="24,0 16,-6 16,6" fill="#F59E0B"/>
          </g></g>
          <polygon points="210,38 214,48 225,48 216,55 219,65 210,58 201,65 204,55 195,48 206,48" fill="#F59E0B" stroke="#B45309" stroke-width="1.5" class="wan-m-pulse"/>
          <rect x="252" y="34" width="40" height="40" rx="8" fill="#10B981" stroke="#047857" stroke-width="2"/>
          <text x="272" y="59" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">FINIS</text>
          <rect x="108" y="42" width="48" height="48" rx="7" fill="#334155"/>
          <text x="132" y="70" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-weight="700">BLOK</text>
        </g>
      </svg>`
    },
    tari: {
      caption: "Pola lantai Huruf V di atas panggung kayu dengan jalur transisi, level gerak, dan properti selendang.",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <rect x="6" y="6" width="668" height="198" rx="16" fill="#1e293b" stroke="#0891b2" stroke-width="1.8"/>
        <rect x="24" y="22" width="632" height="166" rx="12" fill="#78350f"/>
        <path d="M120 70 L230 105 L340 142 L450 105 L560 70" fill="none" stroke="#bae6fd" stroke-width="3.5" stroke-dasharray="8 6" class="wan-m-flow"/>
        <g fill="#0284c7" stroke="#ffffff" stroke-width="2.5" class="wan-m-pulse">
          <circle cx="120" cy="70" r="18"/><circle cx="230" cy="105" r="18"/><circle cx="340" cy="142" r="20" fill="#f59e0b"/><circle cx="450" cy="105" r="18"/><circle cx="560" cy="70" r="18"/>
        </g>
        <g fill="#ffffff" font-size="13" font-weight="800" text-anchor="middle">
          <text x="120" y="75">1</text><text x="230" y="110">2</text><text x="340" y="147">3</text><text x="450" y="110">4</text><text x="560" y="75">5</text>
        </g>
        <text x="340" y="180" text-anchor="middle" fill="#fef3c7" font-size="11.5" font-weight="800">AREA PENONTON (POLA HURUF V · HITUNGAN 1–8)</text>
      </svg>`
    },
    ai: {
      caption: "AI belajar dari data latih di peta kemiripan (k=3 tetangga terdekat) untuk mengklasifikasi benda baru secara lokal.",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <rect x="6" y="6" width="668" height="198" rx="16" fill="#f8fafc" stroke="#0d9488" stroke-width="1.8"/>
        <g stroke="#0284c7" stroke-width="3" stroke-dasharray="7 6" class="wan-m-flow">
          <line x1="340" y1="104" x2="210" y2="70"/><line x1="340" y1="104" x2="230" y2="144"/><line x1="340" y1="104" x2="460" y2="76"/>
        </g>
        <g class="wan-m-pulse">
          <circle cx="210" cy="70" r="18" fill="#10b981" stroke="#fff" stroke-width="2.5"/><text x="210" y="75" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">A</text>
          <circle cx="230" cy="144" r="18" fill="#10b981" stroke="#fff" stroke-width="2.5"/><text x="230" y="149" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">A</text>
          <circle cx="460" cy="76" r="18" fill="#0284c7" stroke="#fff" stroke-width="2.5"/><text x="460" y="81" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">B</text>
        </g>
        <g transform="translate(340,104)"><g class="wan-m-float"><rect x="-18" y="-18" width="36" height="36" rx="8" transform="rotate(45)" fill="#f59e0b" stroke="#fff" stroke-width="3"/><text y="5" text-anchor="middle" fill="#fff" font-size="15" font-weight="900">?</text></g></g>
        <text x="340" y="182" text-anchor="middle" fill="#0f766e" font-size="11.5" font-weight="800">2 tetangga terdekat A vs 1 B → Ditebak Kelas A</text>
      </svg>`
    },
    terarium: {
      caption: "Siklus hidup menjaga kelestarian makhluk hidup; pohon, sampah terpilah & energi bersih menjaga suhu bumi tetap sejuk.",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <rect x="6" y="6" width="668" height="198" rx="16" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
        <g transform="translate(130,104)"><rect x="-82" y="-56" width="164" height="112" rx="16" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.2"/><text y="-16" text-anchor="middle" fill="#92400e" font-size="14" font-weight="900">SEMPURNA</text><text y="8" text-anchor="middle" fill="#b45309" font-size="11.5" font-weight="700">Kupu-Kupu &amp; Katak</text><text y="30" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">Ada Fase Pupa / Berudu</text></g>
        <path d="M214 104 H254" stroke="#16a34a" stroke-width="4" stroke-dasharray="6 5" class="wan-m-flow"/>
        <g transform="translate(340,104)"><rect x="-82" y="-56" width="164" height="112" rx="16" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/><text y="-16" text-anchor="middle" fill="#166534" font-size="14" font-weight="900">TIDAK SEMPURNA</text><text y="8" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">Belalang &amp; Kacang</text><text y="30" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">Telur → Nimfa → Dewasa</text></g>
        <path d="M424 104 H464" stroke="#0284c7" stroke-width="4" stroke-dasharray="6 5" class="wan-m-flow"/>
        <g transform="translate(550,104)"><rect x="-82" y="-56" width="164" height="112" rx="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/><text y="-16" text-anchor="middle" fill="#0e3f82" font-size="14" font-weight="900">PULAU HIJAU</text><text y="8" text-anchor="middle" fill="#0284c7" font-size="11.5" font-weight="700">Pohon · Pilah · Surya</text><text y="30" text-anchor="middle" fill="#0e3f82" font-size="10.5" font-weight="800">Udara Segar &amp; Sejuk</text></g>
      </svg>`
    },
    ekosistem: {
      caption: "Panah menunjukkan arah aliran energi dari Produsen → Konsumen → Predator Puncak, lalu dikembalikan ke tanah/air oleh Pengurai.",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <rect x="6" y="6" width="668" height="198" rx="16" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
        <g transform="translate(122,105)"><rect x="-82" y="-54" width="164" height="108" rx="16" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/><text y="-14" text-anchor="middle" fill="#166534" font-size="13.5" font-weight="900">PRODUSEN</text><text y="10" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">Padi · Pohon</text><text y="30" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">Fitoplankton</text></g>
        <path d="M206 105 H254" stroke="#16a34a" stroke-width="4" stroke-dasharray="6 5" class="wan-m-flow"/>
        <g transform="translate(340,105)"><rect x="-82" y="-54" width="164" height="108" rx="16" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.2"/><text y="-14" text-anchor="middle" fill="#92400e" font-size="13.5" font-weight="900">KONSUMEN</text><text y="10" text-anchor="middle" fill="#b45309" font-size="11.5" font-weight="700">Belalang · Tikus</text><text y="30" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">Katak · Ikan</text></g>
        <path d="M424 105 H472" stroke="#0284c7" stroke-width="4" stroke-dasharray="6 5" class="wan-m-flow"/>
        <g transform="translate(558,105)"><rect x="-84" y="-54" width="168" height="108" rx="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/><text y="-14" text-anchor="middle" fill="#0e3f82" font-size="12" font-weight="900">PUNCAK &amp; PENGURAI</text><text y="10" text-anchor="middle" fill="#0284c7" font-size="11.5" font-weight="700">Elang · Harimau · Hiu</text><text y="30" text-anchor="middle" fill="#0e3f82" font-size="10.5" font-weight="800">Jamur &amp; Bakteri</text></g>
      </svg>`
    },
    organ: {
      caption: "Tiga sistem organ utama bekerja sama: Paru-paru menyerap O₂, Usus menyerap gizi, dan Jantung memompanya ke seluruh tubuh.",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <rect x="6" y="6" width="668" height="198" rx="16" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.8"/>
        <g transform="translate(130,104)"><rect x="-82" y="-56" width="164" height="112" rx="16" fill="#ffe4e6" stroke="#e11d48" stroke-width="2.2"/><text y="-16" text-anchor="middle" fill="#9f1239" font-size="14" font-weight="900">PERNAPASAN</text><text y="8" text-anchor="middle" fill="#be123c" font-size="11.5" font-weight="700">Paru-paru &amp; Diafragma</text><text y="30" text-anchor="middle" fill="#9f1239" font-size="11" font-weight="800">Ambil O₂ · Buang CO₂</text></g>
        <path d="M214 104 H254" stroke="#0284c7" stroke-width="4" stroke-dasharray="6 5" class="wan-m-flow"/>
        <g transform="translate(340,104)"><rect x="-82" y="-56" width="164" height="112" rx="16" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.2"/><text y="-16" text-anchor="middle" fill="#92400e" font-size="14" font-weight="900">PENCERNAAN</text><text y="8" text-anchor="middle" fill="#b45309" font-size="11.5" font-weight="700">Lambung &amp; Usus</text><text y="30" text-anchor="middle" fill="#92400e" font-size="11" font-weight="800">Serap Sari Makanan</text></g>
        <path d="M424 104 H464" stroke="#0284c7" stroke-width="4" stroke-dasharray="6 5" class="wan-m-flow"/>
        <g transform="translate(550,104)"><rect x="-82" y="-56" width="164" height="112" rx="16" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/><text y="-16" text-anchor="middle" fill="#0e3f82" font-size="14" font-weight="900">PEREDARAN DARAH</text><text y="8" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">Jantung 4 Ruang</text><text y="30" text-anchor="middle" fill="#0e3f82" font-size="11" font-weight="800">Antar O₂ &amp; Gizi</text></g>
      </svg>`
    },
    gaya: {
      caption: "Gaya dorong ke kanan dilawan gaya gesek ke kiri; gaya magnet & gravitasi bekerja tanpa sentuhan.",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <rect x="6" y="6" width="668" height="198" rx="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
        <rect x="24" y="144" width="632" height="44" rx="10" fill="#94a3b8"/>
        <g transform="translate(340,104)"><g class="wan-m-drift">
          <rect x="-46" y="-36" width="92" height="72" rx="12" fill="#0e3f82" stroke="#fff" stroke-width="3"/>
          <text y="5" text-anchor="middle" fill="#fff" font-size="16" font-weight="900">2 kg</text>
        </g></g>
        <path d="M126 104 H280" stroke="#059669" stroke-width="7" stroke-dasharray="10 6" class="wan-m-flow"/>
        <text x="200" y="88" text-anchor="middle" fill="#065f46" font-size="13" font-weight="800">Gaya Dorong (50 N) →</text>
        <path d="M396 144 H536" stroke="#dc2626" stroke-width="6" stroke-dasharray="8 6" class="wan-m-flow"/>
        <text x="470" y="132" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">← Gaya Gesek</text>
      </svg>`
    },
    pc: {
      caption: "Alur data biner 0/1 mengalir dari perangkat Input menuju CPU & RAM lalu tampil di Output.",
      svg: `<svg viewBox="0 0 680 210" preserveAspectRatio="xMidYMid meet" class="wan-m-svg">
        <rect x="6" y="6" width="668" height="198" rx="16" fill="#0f172a" stroke="#0d9488" stroke-width="1.8"/>
        <path d="M168 105 H280 M400 105 H512" stroke="#38bdf8" stroke-width="5" stroke-dasharray="10 7" class="wan-m-flow"/>
        <g class="wan-m-pulse">
          <rect x="38" y="66" width="130" height="78" rx="12" fill="#0e3f82" stroke="#fff" stroke-width="2"/><text x="103" y="102" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">INPUT</text><text x="103" y="122" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="700">Keyboard · Mouse</text>
          <rect x="275" y="54" width="130" height="102" rx="14" fill="#6d28d9" stroke="#fef08a" stroke-width="2.5"/><text x="340" y="100" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">PROSES</text><text x="340" y="120" text-anchor="middle" fill="#ede9fe" font-size="10" font-weight="700">CPU &amp; RAM (0/1)</text>
          <rect x="512" y="66" width="130" height="78" rx="12" fill="#059669" stroke="#fff" stroke-width="2"/><text x="577" y="102" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">OUTPUT</text><text x="577" y="122" text-anchor="middle" fill="#a7f3d0" font-size="10" font-weight="700">Monitor · Printer</text>
        </g>
      </svg>`
    }
  };

  // Visualisasi SVG animatif khusus untuk SETIAP slide Materi Inti (24 slide across 6 modules)
  const SLIDE_VISUALS = {
    listrik: [
      {
        cap: "Kiri: jalur tertutup (ON) membuat lampu menyala · Kanan: jalur terbuka (OFF) memutus arus",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="166" height="184" filter="url(#wm-sh)" rx="14" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>
          <text x="91" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">TERTUTUP (ON)</text>
          <rect x="34" y="64" width="114" height="84" rx="12" fill="none" stroke="#1e293b" stroke-width="5.5"/>
          <rect x="34" y="64" width="114" height="84" rx="12" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 9" class="wan-m-flow"/>
          <rect x="22" y="92" width="24" height="32" rx="4" fill="url(#wm-bat)" stroke="#0a2f66" stroke-width="1.5"/>
          <rect x="27" y="86" width="14" height="6" rx="2" fill="url(#wm-cheese)"/>
          <text x="34" y="112" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">1.5V</text>
          <circle cx="91" cy="64" r="18" fill="#fef08a" opacity="0.7" class="wan-m-pulse"/>
          <circle cx="91" cy="64" r="12" fill="url(#wm-sun)" stroke="#d97706" stroke-width="1.8"/>
          <line x1="74" y1="148" x2="108" y2="148" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
          <circle cx="74" cy="148" r="3.5" fill="#0f172a"/><circle cx="108" cy="148" r="3.5" fill="#0f172a"/>
          <text x="91" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">Arus mengalir · Menyala</text>

          <rect x="186" y="8" width="166" height="184" filter="url(#wm-sh)" rx="14" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
          <text x="269" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">TERBUKA (OFF)</text>
          <rect x="212" y="64" width="114" height="84" rx="12" fill="none" stroke="#94a3b8" stroke-width="3.5"/>
          <rect x="200" y="92" width="24" height="32" rx="4" fill="#475569" stroke="#334155" stroke-width="1.5"/>
          <rect x="205" y="86" width="14" height="6" rx="2" fill="url(#wm-moon)"/>
          <text x="212" y="112" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">1.5V</text>
          <circle cx="269" cy="64" r="12" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
          <rect x="252" y="140" width="34" height="16" fill="#fef2f2"/>
          <line x1="252" y1="148" x2="282" y2="132" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
          <circle cx="252" cy="148" r="3.5" fill="#0f172a"/><circle cx="286" cy="148" r="3.5" fill="#0f172a"/>
          <text x="269" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">Jalur putus · Padam</text>
        </svg>`
      },
      {
        cap: "Seri: satu jalur (redup, saling bergantung) · Paralel: bercabang (terang, mandiri)",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="166" height="184" filter="url(#wm-sh)" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
          <text x="91" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">RANGKAIAN SERI</text>
          <rect x="30" y="62" width="122" height="78" rx="10" fill="none" stroke="#0e3f82" stroke-width="3"/>
          <rect x="30" y="62" width="122" height="78" rx="10" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="6 9" class="wan-m-flow"/>
          <circle cx="68" cy="62" r="11" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
          <circle cx="114" cy="62" r="11" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
          <rect x="76" y="130" width="30" height="20" rx="4" fill="url(#wm-bat)"/>
          <text x="91" y="143" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">BAT</text>
          <text x="91" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">1 jalur · Lebih redup</text>

          <rect x="186" y="8" width="166" height="184" filter="url(#wm-sh)" rx="14" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.5"/>
          <text x="269" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">RANGKAIAN PARALEL</text>
          <rect x="212" y="54" width="114" height="92" rx="10" fill="none" stroke="#0f766e" stroke-width="5"/>
          <line x1="212" y1="98" x2="326" y2="98" stroke="#0f766e" stroke-width="5"/>
          <line x1="212" y1="54" x2="326" y2="54" stroke="#5eead4" stroke-width="1.8" stroke-dasharray="6 8" class="wan-m-flow"/>
          <line x1="212" y1="98" x2="326" y2="98" stroke="#5eead4" stroke-width="1.8" stroke-dasharray="6 8" class="wan-m-flow"/>
          <circle cx="269" cy="54" r="16" fill="#fef08a" opacity="0.65" class="wan-m-pulse"/>
          <circle cx="269" cy="54" r="11" fill="url(#wm-sun)" stroke="#d97706" stroke-width="1.6"/>
          <circle cx="269" cy="98" r="16" fill="#fef08a" opacity="0.65" class="wan-m-pulse"/>
          <circle cx="269" cy="98" r="11" fill="url(#wm-sun)" stroke="#d97706" stroke-width="1.6"/>
          <rect x="254" y="136" width="30" height="20" rx="4" fill="url(#wm-bat)"/>
          <text x="269" y="149" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">BAT</text>
          <text x="269" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">2 cabang · Lebih terang</text>
        </svg>`
      },
      {
        cap: "Konduktor (logam) mengalirkan listrik · Isolator (karet/plastik/kayu) menahannya",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="166" height="184" filter="url(#wm-sh)" rx="14" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>
          <text x="91" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">KONDUKTOR</text>
          <rect x="36" y="64" width="110" height="16" rx="8" fill="url(#wm-metal)" stroke="#334155" stroke-width="1.6"/>
          <line x1="36" y1="72" x2="146" y2="72" stroke="#fde047" stroke-width="3" stroke-dasharray="6 8" class="wan-m-flow"/>
          <text x="91" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Paku Besi · Tembaga</text>
          <circle cx="91" cy="128" r="18" fill="url(#wm-cheese)" fill-opacity="0.22" stroke="#d97706" stroke-width="2"/>
          <text x="91" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">KOIN</text>
          <text x="91" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">Listrik mudah lewat</text>

          <rect x="186" y="8" width="166" height="184" filter="url(#wm-sh)" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
          <text x="269" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">ISOLATOR</text>
          <rect x="214" y="62" width="110" height="20" rx="6" fill="url(#wm-jup)" fill-opacity="0.35" stroke="#92400e" stroke-width="1.8"/>
          <text x="269" y="76" text-anchor="middle" font-size="10" font-weight="800" fill="#78350f">KAYU KERING</text>
          <rect x="214" y="106" width="110" height="30" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
          <text x="269" y="125" text-anchor="middle" font-size="9.2" font-weight="800" fill="#334155">KARET / PLASTIK</text>
          <line x1="255" y1="150" x2="283" y2="150" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="3 3"/>
          <text x="269" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Aman melindungi tangan</text>
        </svg>`
      },
      {
        cap: "Energi listrik diubah ke cahaya (bohlam) atau gerak (dinamo) serta diukur V & A",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="16" y="62" width="66" height="76" rx="10" fill="url(#wm-bat)"/>
          <text x="49" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">BATERAI</text>
          <text x="49" y="112" text-anchor="middle" font-size="9" fill="#fde68a">Panel Surya</text>
          <path d="M84 100 H130" stroke="#1e293b" stroke-width="5.5" stroke-dasharray="5 7" class="wan-m-flow"/>
          <circle cx="158" cy="68" r="24" fill="#fef08a" class="wan-m-pulse"/>
          <circle cx="158" cy="68" r="14" fill="url(#wm-sun)" stroke="#d97706" stroke-width="2"/>
          <text x="158" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Cahaya</text>
          <circle cx="158" cy="148" r="18" fill="url(#wm-bat)" stroke="#0a2f66" stroke-width="2"/>
          <g class="wan-m-spin" style="transform-origin:158px 148px;"><path d="M158 134 v28 M144 148 h28" stroke="#7dd3fc" stroke-width="3.2" stroke-linecap="round"/></g>
          <text x="158" y="182" text-anchor="middle" font-size="10" font-weight="800" fill="#0e3f82">Gerak (Dinamo)</text>
          <rect x="218" y="34" width="122" height="60" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
          <text x="279" y="60" text-anchor="middle" font-size="14" font-weight="800" fill="#0e3f82">V · Voltmeter</text>
          <text x="279" y="79" text-anchor="middle" font-size="10" fill="#475569">Kuat tegangan</text>
          <rect x="218" y="108" width="122" height="60" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          <text x="279" y="134" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">A · Amperemeter</text>
          <text x="279" y="153" text-anchor="middle" font-size="10" fill="#475569">Besar arus</text>
        </svg>`
      }
    ],
    wujud: [
      {
        cap: "Jarak & gerak partikel menentukan wujud benda: Padat (rapat), Cair (longgar), Gas (bebas)",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="106" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>
          <text x="63" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">PADAT</text>
          <g fill="url(#wm-pblue)" class="wan-m-vib">
            <circle cx="43" cy="76" r="7"/><circle cx="63" cy="76" r="7"/><circle cx="83" cy="76" r="7"/>
            <circle cx="43" cy="96" r="7"/><circle cx="63" cy="96" r="7"/><circle cx="83" cy="96" r="7"/>
            <circle cx="43" cy="116" r="7"/><circle cx="63" cy="116" r="7"/><circle cx="83" cy="116" r="7"/>
          </g>
          <text x="63" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Rapat &amp; rapi</text>
          <text x="63" y="170" text-anchor="middle" font-size="9.5" fill="#475569">Bentuk tetap</text>

          <rect x="127" y="14" width="106" height="172" rx="14" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.6"/>
          <text x="180" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">CAIR</text>
          <g fill="url(#wm-earth)" class="wan-m-drift">
            <circle cx="156" cy="84" r="7"/><circle cx="182" cy="80" r="7"/><circle cx="204" cy="92" r="7"/>
            <circle cx="152" cy="108" r="7"/><circle cx="176" cy="112" r="7"/><circle cx="200" cy="116" r="7"/>
            <circle cx="164" cy="128" r="7"/><circle cx="188" cy="130" r="7"/>
          </g>
          <text x="180" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Agak renggang</text>
          <text x="180" y="170" text-anchor="middle" font-size="9.5" fill="#475569">Ikut wadah</text>

          <rect x="244" y="14" width="106" height="172" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.6"/>
          <text x="297" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">GAS</text>
          <g fill="url(#wm-cheese)" class="wan-m-float">
            <circle cx="268" cy="68" r="6"/><circle cx="316" cy="76" r="6"/><circle cx="288" cy="98" r="6"/>
            <circle cx="324" cy="116" r="6"/><circle cx="266" cy="124" r="6"/>
          </g>
          <text x="297" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Berjauhan</text>
          <text x="297" y="170" text-anchor="middle" font-size="9.5" fill="#475569">Mengisi ruang</text>
        </svg>`
      },
      {
        cap: "Menerima panas: Mencair (Padat → Cair), Menguap (Cair → Gas), Menyublim (Padat → Gas)",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="14" y="16" width="332" height="168" rx="16" fill="#fff7ed" stroke="#fdba74" stroke-width="1.6"/>
          <text x="180" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#c2410c">+ MENERIMA PANAS</text>
          <rect x="26" y="68" width="74" height="52" rx="10" fill="url(#wm-bat)" stroke="#0a2f66" stroke-width="2"/>
          <text x="63" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">PADAT</text>
          <path d="M104 94 H140" stroke="#ea580c" stroke-width="3.5" stroke-dasharray="5 5" class="wan-m-flow"/>
          <text x="122" y="80" text-anchor="middle" font-size="8.8" font-weight="800" fill="#c2410c">Mencair</text>
          <rect x="143" y="68" width="74" height="52" rx="10" fill="url(#wm-pteal)" stroke="#0f766e" stroke-width="2"/>
          <text x="180" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">CAIR</text>
          <path d="M221 94 H257" stroke="#ea580c" stroke-width="3.5" stroke-dasharray="5 5" class="wan-m-flow"/>
          <text x="239" y="80" text-anchor="middle" font-size="8.8" font-weight="800" fill="#c2410c">Menguap</text>
          <rect x="260" y="68" width="74" height="52" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="297" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">GAS</text>
          <path d="M63 125 C 120 156, 240 156, 297 125" fill="none" stroke="#f97316" stroke-width="2.5" stroke-dasharray="6 5" class="wan-m-flow"/>
          <text x="180" y="172" text-anchor="middle" font-size="9.5" font-weight="800" fill="#c2410c">Menyublim (kapur barus)</text>
        </svg>`
      },
      {
        cap: "Melepas panas: Membeku (Cair → Padat), Mengembun (Gas → Cair), Mengkristal (Gas → Padat)",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="14" y="16" width="332" height="168" rx="16" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.6"/>
          <text x="180" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">− MELEPAS PANAS (DIDINGINKAN)</text>
          <rect x="26" y="68" width="74" height="52" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="63" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">GAS</text>
          <path d="M104 94 H140" stroke="#0284c7" stroke-width="3.5" stroke-dasharray="5 5" class="wan-m-flow"/>
          <text x="122" y="80" text-anchor="middle" font-size="8.2" font-weight="800" fill="#0369a1">Mengembun</text>
          <rect x="143" y="68" width="74" height="52" rx="10" fill="url(#wm-pteal)" stroke="#0f766e" stroke-width="2"/>
          <text x="180" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">CAIR</text>
          <path d="M221 94 H257" stroke="#0284c7" stroke-width="3.5" stroke-dasharray="5 5" class="wan-m-flow"/>
          <text x="239" y="80" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0369a1">Membeku</text>
          <rect x="260" y="68" width="74" height="52" rx="10" fill="url(#wm-bat)" stroke="#0a2f66" stroke-width="2"/>
          <text x="297" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">PADAT</text>
          <path d="M63 125 C 120 156, 240 156, 297 125" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="6 5" class="wan-m-flow"/>
          <text x="180" y="172" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">Mengkristal (salju / bunga es)</text>
        </svg>`
      },
      {
        cap: "Perbandingan suhu leleh: Es 0°C · Mentega ±32°C · Cokelat ±34°C · Lilin ±60°C",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="18" width="324" height="164" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="180" y="40" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">PERBANDINGAN TITIK LELEH (°C)</text>
          <g font-size="10.5" font-weight="700" fill="#334155">
            <text x="34" y="72">Air / Es</text><rect x="112" y="60" width="18" height="16" rx="5" fill="#38bdf8" class="wan-m-pulse"/><text x="136" y="72" fill="#0369a1">0°C</text>
            <text x="34" y="102">Mentega</text><rect x="112" y="90" width="96" height="16" rx="5" fill="url(#wm-sun)" class="wan-m-pulse"/><text x="214" y="102" fill="#a16207">~32°C</text>
            <text x="34" y="132">Cokelat</text><rect x="112" y="120" width="104" height="16" rx="5" fill="#b45309" class="wan-m-pulse"/><text x="222" y="132" fill="#78350f">~34°C</text>
            <text x="34" y="162">Lilin</text><rect x="112" y="150" width="176" height="16" rx="5" fill="#f97316" class="wan-m-pulse"/><text x="294" y="162" fill="#c2410c">~60°C</text>
          </g>
        </svg>`
      }
    ],
    energi: [
      {
        cap: "Energi berubah bentuk dari satu jenis ke jenis lain tanpa pernah hilang",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="66" width="84" height="68" rx="14" fill="url(#wm-bat)" stroke="#0a2f66" stroke-width="2"/>
          <text x="62" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">LISTRIK</text>
          <text x="62" y="114" text-anchor="middle" font-size="9" fill="#334155">Stopkontak</text>
          <path d="M108 100 H140" stroke="#f59e0b" stroke-width="4" stroke-dasharray="5 5" class="wan-m-flow"/>
          <rect x="142" y="66" width="76" height="68" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="180" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">ALAT</text>
          <text x="180" y="114" text-anchor="middle" font-size="9" fill="#78350f">Lampu / Kipas</text>
          <path d="M222 100 H252" stroke="#059669" stroke-width="4" stroke-dasharray="5 5" class="wan-m-flow"/>
          <rect x="256" y="42" width="84" height="50" rx="12" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
          <text x="298" y="71" text-anchor="middle" font-size="10.5" font-weight="800" fill="#854d0e">CAHAYA</text>
          <rect x="256" y="106" width="84" height="50" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
          <text x="298" y="135" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">PANAS</text>
        </svg>`
      },
      {
        cap: "Sumber energi alam bersih & terbarukan: Matahari, Angin, Air mengalir",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="20" width="104" height="160" rx="14" fill="#fefce8" stroke="#fde047" stroke-width="1.6"/>
          <circle cx="64" cy="78" r="26" fill="url(#wm-sun)" class="wan-m-pulse"/>
          <text x="64" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="#a16207">MATAHARI</text>
          <text x="64" y="149" text-anchor="middle" font-size="9.5" fill="#713f12">Panel Surya</text>
          <rect x="128" y="20" width="104" height="160" rx="14" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.6"/>
          <line x1="180" y1="78" x2="180" y2="114" stroke="#334155" stroke-width="4"/>
          <g class="wan-m-spin" style="transform-origin:180px 76px;">
            <path d="M180 76 L180 48 M180 76 L204 90 M180 76 L156 90" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
          </g>
          <text x="180" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">ANGIN</text>
          <text x="180" y="149" text-anchor="middle" font-size="9.5" fill="#0c4a6e">Turbin Angin</text>
          <rect x="244" y="20" width="104" height="160" rx="14" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.6"/>
          <path d="M266 86 Q282 68 296 86 T326 86" fill="none" stroke="#0d9488" stroke-width="5" stroke-linecap="round" class="wan-m-drift"/>
          <text x="296" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">AIR</text>
          <text x="296" y="149" text-anchor="middle" font-size="9.5" fill="#064e3b">Kincir Air / PLTA</text>
        </svg>`
      },
      {
        cap: "Setiap sumber energi harus dipasangkan ke alat pengubah yang tepat",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <g font-size="10.5" font-weight="800">
            <rect x="20" y="24" width="110" height="38" rx="10" fill="#fef08a" stroke="#ca8a04"/><text x="75" y="47" text-anchor="middle" fill="#854d0e">Cahaya</text>
            <path d="M134 43 H216" stroke="#ca8a04" stroke-width="3" stroke-dasharray="5 5" class="wan-m-flow"/>
            <rect x="220" y="24" width="120" height="38" rx="10" fill="#eff6ff" stroke="#0e3f82"/><text x="280" y="47" text-anchor="middle" fill="#0e3f82">Panel Surya</text>

            <rect x="20" y="81" width="110" height="38" rx="10" fill="url(#wm-pteal)" stroke="#0f766e"/><text x="75" y="104" text-anchor="middle" fill="#0f766e">Angin / Air</text>
            <path d="M134 100 H216" stroke="#0f766e" stroke-width="5" stroke-dasharray="5 5" class="wan-m-flow"/>
            <rect x="220" y="81" width="120" height="38" rx="10" fill="#eff6ff" stroke="#0e3f82"/><text x="280" y="104" text-anchor="middle" fill="#0e3f82">Turbin / Kincir</text>

            <rect x="20" y="138" width="110" height="38" rx="10" fill="#fee2e2" stroke="#dc2626"/><text x="75" y="161" text-anchor="middle" fill="#991b1b">Makanan / Kimia</text>
            <path d="M134 157 H216" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 5" class="wan-m-flow"/>
            <rect x="220" y="138" width="120" height="38" rx="10" fill="#eff6ff" stroke="#0e3f82"/><text x="280" y="161" text-anchor="middle" fill="#0e3f82">Tubuh / Baterai</text>
          </g>
        </svg>`
      },
      {
        cap: "Energi utama (dibutuhkan) sering disertai energi sampingan (panas/bunyi)",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="34" width="154" height="132" rx="14" fill="#fefce8" stroke="#facc15" stroke-width="1.6"/>
          <text x="95" y="58" text-anchor="middle" font-size="11.5" font-weight="800" fill="#854d0e">BOHLAM</text>
          <text x="95" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Utama: Cahaya</text>
          <text x="95" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Sampingan: Panas</text>
          <circle cx="95" cy="145" r="9" fill="url(#wm-sun)" class="wan-m-pulse"/>

          <rect x="188" y="34" width="154" height="132" rx="14" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.6"/>
          <text x="265" y="58" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0e3f82">BLENDER / KIPAS</text>
          <text x="265" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Utama: Gerak</text>
          <text x="265" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Sampingan: Bunyi &amp; Panas</text>
          <path d="M250 144 h30" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
        </svg>`
      }
    ],
    optik: [
      {
        cap: "Cahaya merambat lurus dan memantul rapi pada permukaan cermin",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="278" y="30" width="14" height="140" rx="5" fill="url(#wm-metal)" stroke="#475569" stroke-width="1.6"/>
          <rect x="274" y="30" width="6" height="140" fill="#bae6fd"/>
          <path d="M40 46 L274 100 L40 156" fill="none" stroke="#f59e0b" stroke-width="4" stroke-dasharray="8 6" class="wan-m-flow"/>
          <line x1="180" y1="100" x2="274" y2="100" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4"/>
          <text x="120" y="52" font-size="10.5" font-weight="800" fill="#b45309">Sinar datang</text>
          <text x="120" y="158" font-size="10.5" font-weight="800" fill="#b45309">Sinar pantul</text>
          <text x="316" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Cermin</text>
        </svg>`
      },
      {
        cap: "Lensa cembung memfokuskan cahaya · Prisma menguraikan cahaya putih jadi pelangi",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 100 H136" stroke="#f8fafc" stroke-width="6"/>
          <path d="M24 100 H136" stroke="#0e3f82" stroke-width="2" stroke-dasharray="6 4" class="wan-m-flow"/>
          <polygon points="150,48 206,148 94,148" filter="url(#wm-sh)" fill="url(#wm-glass)" stroke="#0284c7" stroke-width="2.5"/>
          <g class="wan-m-pulse">
            <line x1="176" y1="98" x2="328" y2="54" stroke="#ef4444" stroke-width="4"/>
            <line x1="179" y1="104" x2="328" y2="76" stroke="#f97316" stroke-width="4"/>
            <line x1="182" y1="110" x2="328" y2="98" stroke="#facc15" stroke-width="4"/>
            <line x1="185" y1="116" x2="328" y2="120" stroke="#22c55e" stroke-width="4"/>
            <line x1="188" y1="122" x2="328" y2="142" stroke="#3b82f6" stroke-width="4"/>
            <line x1="191" y1="128" x2="328" y2="164" stroke="#8b5cf6" stroke-width="4"/>
          </g>
          <text x="150" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e3f82">Prisma → Spektrum Pelangi</text>
        </svg>`
      },
      {
        cap: "Bunyi lahir dari benda yang bergetar & merambat lewat padat, cair, atau udara",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <g class="wan-m-vib">
            <rect x="44" y="64" width="12" height="72" rx="6" fill="url(#wm-pblue)"/>
            <rect x="74" y="64" width="12" height="72" rx="6" fill="url(#wm-pblue)"/>
            <rect x="44" y="124" width="42" height="12" rx="6" fill="url(#wm-pblue)"/>
            <rect x="59" y="136" width="12" height="32" rx="4" fill="#0a2f66"/>
          </g>
          <g fill="none" stroke="#0f766e" stroke-width="5" stroke-linecap="round">
            <path d="M114 78 Q128 100 114 122" class="wan-m-pulse"/>
            <path d="M142 64 Q164 100 142 136" class="wan-m-pulse"/>
            <path d="M172 50 Q202 100 172 150" class="wan-m-pulse"/>
          </g>
          <rect x="228" y="42" width="108" height="32" rx="8" fill="#dbeafe"/><text x="282" y="62" text-anchor="middle" font-size="10" font-weight="800" fill="#0e3f82">Padat (tercepat)</text>
          <rect x="228" y="84" width="108" height="32" rx="8" fill="#ccfbf1"/><text x="282" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="#0f766e">Cair (sedang)</text>
          <rect x="228" y="126" width="108" height="32" rx="8" fill="#fef3c7"/><text x="282" y="146" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">Udara (gas)</text>
        </svg>`
      },
      {
        cap: "Frekuensi (rapat gelombang) = tinggi nada · Amplitudo (tinggi puncak) = keras suara",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="14" y="18" width="332" height="72" rx="12" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="28" y="38" font-size="10.5" font-weight="800" fill="#0e3f82">Frekuensi tinggi → Nada tinggi</text>
          <path d="M28 66 Q40 42 52 66 T76 66 T100 66 T124 66 T148 66 T172 66 T196 66 T220 66 T244 66 T268 66 T292 66 T316 66" fill="none" stroke="#1d4ed8" stroke-width="3" class="wan-m-drift"/>
          <rect x="14" y="108" width="332" height="72" rx="12" fill="#fffbeb" stroke="#fcd34d"/>
          <text x="28" y="128" font-size="10.5" font-weight="800" fill="#b45309">Amplitudo besar → Suara keras</text>
          <path d="M28 156 Q62 114 96 156 T164 156 T232 156 T300 156" fill="none" stroke="#d97706" stroke-width="3.5" class="wan-m-vib"/>
        </svg>`
      }
    ],
    pecahan: [
      {
        cap: "1/2 = 2/4 = 4/8 memiliki ukuran bagian yang sama persis (pecahan senilai)",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(68,94)"><circle r="44" fill="#e2e8f0" stroke="#0e3f82" stroke-width="2"/><path d="M0 0 L0 -44 A44 44 0 0 1 0 44 Z" fill="url(#wm-cheese)" class="wan-m-pulse"/><text y="66" text-anchor="middle" font-size="12" font-weight="800" fill="#0e3f82">1/2</text></g>
          <text x="124" y="100" text-anchor="middle" font-size="18" font-weight="800" fill="#475569">=</text>
          <g transform="translate(180,94)"><circle r="44" fill="#e2e8f0" stroke="#0e3f82" stroke-width="2"/><path d="M0 0 L0 -44 A44 44 0 0 1 0 44 Z" fill="url(#wm-cheese)" class="wan-m-pulse"/><line x1="-44" y1="0" x2="44" y2="0" stroke="#0e3f82" stroke-width="1.6"/><line x1="0" y1="-44" x2="0" y2="44" stroke="#0e3f82" stroke-width="1.6"/><text y="66" text-anchor="middle" font-size="12" font-weight="800" fill="#0e3f82">2/4</text></g>
          <text x="236" y="100" text-anchor="middle" font-size="18" font-weight="800" fill="#475569">=</text>
          <g transform="translate(292,94)"><circle r="44" fill="#e2e8f0" stroke="#0e3f82" stroke-width="2"/><path d="M0 0 L0 -44 A44 44 0 0 1 0 44 Z" fill="url(#wm-cheese)" class="wan-m-pulse"/><line x1="-44" y1="0" x2="44" y2="0" stroke="#0e3f82" stroke-width="1.2"/><line x1="0" y1="-44" x2="0" y2="44" stroke="#0e3f82" stroke-width="1.2"/><line x1="-31" y1="-31" x2="31" y2="31" stroke="#0e3f82" stroke-width="1.2"/><line x1="31" y1="-31" x2="-31" y2="31" stroke="#0e3f82" stroke-width="1.2"/><text y="66" text-anchor="middle" font-size="12" font-weight="800" fill="#0e3f82">4/8</text></g>
        </svg>`
      },
      {
        cap: "Pecahan, desimal, dan persen adalah tiga cara berbeda menulis nilai yang sama",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="34" width="320" height="44" rx="10" fill="#e2e8f0"/>
          <rect x="20" y="34" width="240" height="44" rx="10" fill="url(#wm-pblue)" class="wan-m-pulse"/>
          <text x="140" y="61" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">75% terisi</text>
          <rect x="20" y="102" width="96" height="68" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/><text x="68" y="135" text-anchor="middle" font-size="18" font-weight="800" fill="#0e3f82">3/4</text><text x="68" y="154" text-anchor="middle" font-size="10" fill="#475569">Pecahan</text>
          <rect x="132" y="102" width="96" height="68" rx="12" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/><text x="180" y="135" text-anchor="middle" font-size="18" font-weight="800" fill="#0f766e">0,75</text><text x="180" y="154" text-anchor="middle" font-size="10" fill="#475569">Desimal</text>
          <rect x="244" y="102" width="96" height="68" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2"/><text x="292" y="135" text-anchor="middle" font-size="18" font-weight="800" fill="#b45309">75%</text><text x="292" y="154" text-anchor="middle" font-size="10" fill="#475569">Persen</text>
        </svg>`
      },
      {
        cap: "12 dapat disusun rapi sebagai 1×12, 2×6, atau 3×4 → Faktor: 1, 2, 3, 4, 6, 12",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="22" y="24" width="148" height="152" rx="14" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="96" y="46" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">3 × 4 = 12</text>
          <g fill="url(#wm-pblue)" class="wan-m-float">${[0,1,2].map(r=>[0,1,2,3].map(c=>`<circle cx="${52+c*29}" cy="${74+r*28}" r="8"/>`).join("")).join("")}</g>
          <rect x="190" y="24" width="148" height="152" rx="14" fill="#f0fdfa" stroke="#5eead4"/>
          <text x="264" y="46" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">2 × 6 = 12</text>
          <g fill="url(#wm-pteal)" class="wan-m-drift">${[0,1].map(r=>[0,1,2,3,4,5].map(c=>`<circle cx="${214+c*20}" cy="${88+r*28}" r="6.5"/>`).join("")).join("")}</g>
        </svg>`
      },
      {
        cap: "Kelipatan adalah loncatan yang sama besar di garis bilangan (mis. kelipatan 3)",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <line x1="28" y1="126" x2="332" y2="126" stroke="#334155" stroke-width="3"/>
          ${[0,3,6,9,12].map((n,i)=>`<circle cx="${44+i*68}" cy="126" r="6" fill="url(#wm-pblue)"/><text x="${44+i*68}" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#0e3f82">${n}</text>`).join("")}
          ${[0,1,2,3].map(i=>`<path d="M${44+i*68} 120 Q${78+i*68} 58 ${112+i*68} 120" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6 4" class="wan-m-flow"/><text x="${78+i*68}" y="82" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">+3</text>`).join("")}
        </svg>`
      }
    ],
    planet: [
      {
        cap: "8 planet mengorbit Matahari: 4 planet batuan dalam & 4 planet raksasa luar",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="10" width="348" height="180" rx="14" fill="url(#wm-space)"/>
          <circle cx="32" cy="100" r="24" fill="url(#wm-sun)" class="wan-m-pulse"/>
          <circle cx="76" cy="100" r="5" fill="url(#wm-metal)"/><circle cx="98" cy="100" r="7.5" fill="#fb923c"/>
          <circle cx="126" cy="100" r="8" fill="url(#wm-earth)"/><circle cx="152" cy="100" r="6" fill="url(#wm-bmoon)"/>
          <circle cx="196" cy="100" r="19" fill="url(#wm-jup)"/>
          <ellipse cx="250" cy="100" rx="26" ry="7" fill="none" stroke="#fde68a" stroke-width="3.5" transform="rotate(-16 250 100)"/>
          <circle cx="250" cy="100" r="14" fill="url(#wm-sat)"/>
          <circle cx="296" cy="100" r="11" fill="url(#wm-pteal)"/><circle cx="330" cy="100" r="10.5" fill="url(#wm-pblue)"/>
          <text x="114" y="142" text-anchor="middle" font-size="9.5" fill="#bae6fd">Planet Batuan</text>
          <text x="266" y="142" text-anchor="middle" font-size="9.5" fill="#fde68a">Planet Raksasa</text>
        </svg>`
      },
      {
        cap: "Rotasi Bumi 24 jam menimbulkan siang–malam & perbedaan waktu WIB, WITA, WIT",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="10" width="348" height="180" rx="14" fill="url(#wm-space)"/>
          <circle cx="32" cy="100" r="28" fill="url(#wm-sun)" opacity="0.88" class="wan-m-pulse"/>
          <path d="M68 78 H126 M68 100 H126 M68 122 H126" stroke="#fde047" stroke-width="2" stroke-dasharray="5 5" class="wan-m-flow"/>
          <circle cx="204" cy="100" r="52" fill="url(#wm-earth)" stroke="#7dd3fc" stroke-width="2"/>
          <path d="M204 48 A52 52 0 0 1 204 152 Z" fill="rgba(2,6,23,0.72)"/>
          <text x="178" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fef08a">Siang</text>
          <text x="232" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#bae6fd">Malam</text>
          <text x="296" y="80" font-size="10" font-weight="800" fill="#fde68a">WIB</text>
          <text x="296" y="102" font-size="10" font-weight="800" fill="#7dd3fc">WITA (+1j)</text>
          <text x="296" y="124" font-size="10" font-weight="800" fill="#6ee7b7">WIT (+2j)</text>
        </svg>`
      },
      {
        cap: "Kemiringan sumbu 23,5° saat mengelilingi Matahari memicu pergantian 4 musim",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="10" width="348" height="180" rx="14" fill="url(#wm-space)"/>
          <ellipse cx="180" cy="100" rx="118" ry="52" fill="none" stroke="#94a3b8" stroke-dasharray="5 5"/>
          <circle cx="180" cy="100" r="20" fill="url(#wm-sun)" class="wan-m-pulse"/>
          <g transform="translate(62,100) rotate(23.5)"><line y1="-22" y2="22" stroke="#fde047" stroke-width="2"/><circle r="13" fill="url(#wm-earth)"/></g>
          <g transform="translate(298,100) rotate(23.5)"><line y1="-22" y2="22" stroke="#fde047" stroke-width="2"/><circle r="13" fill="url(#wm-earth)"/></g>
          <text x="62" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#bae6fd">Juni</text>
          <text x="298" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#fde68a">Desember</text>
          <text x="180" y="38" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fef08a">Revolusi 365¼ hari · Sumbu miring 23,5°</text>
        </svg>`
      },
      {
        cap: "Fase Bulan berubah tiap ~29,5 hari; gerhana terjadi saat Matahari–Bumi–Bulan segaris",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="10" width="348" height="180" rx="14" fill="url(#wm-space)"/>
          <circle cx="34" cy="100" r="24" fill="url(#wm-sun)" class="wan-m-pulse"/>
          <circle cx="180" cy="100" r="22" fill="url(#wm-earth)" stroke="#7dd3fc" stroke-width="2"/>
          <circle cx="180" cy="100" r="76" fill="none" stroke="#64748b" stroke-dasharray="4 4" class="wan-m-flow"/>
          <circle cx="104" cy="100" r="9" fill="#334155" stroke="#fde047" stroke-width="1.5"/>
          <circle cx="256" cy="100" r="9" fill="url(#wm-bmoon)" stroke="#fca5a5" stroke-width="1.5"/>
          <text x="104" y="128" text-anchor="middle" font-size="9.5" fill="#fde047">Gerhana Matahari</text>
          <text x="256" y="128" text-anchor="middle" font-size="9.5" fill="#fca5a5">Gerhana Bulan</text>
          
          <circle cx="180" cy="24" r="8" fill="url(#wm-moon)"/><circle cx="180" cy="176" r="8" fill="url(#wm-moon)"/>
        </svg>`
      }
    ],
    robot: [
      {
        cap: "Robot menjalankan blok perintah tepat secara berurutan (sekuens) dari atas ke bawah",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="14" width="336" height="172" rx="16" fill="#eff6ff" stroke="#93c5fd"/>
          <g transform="translate(36,34)">
            <rect width="126" height="32" rx="8" fill="#0e3f82" class="wan-m-pulse"/><text x="63" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">1. Maju</text>
            <rect y="48" width="126" height="32" rx="8" fill="#0284c7"/><text x="63" y="69" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">2. Belok Kanan</text>
            <rect y="96" width="126" height="32" rx="8" fill="#d97706"/><text x="63" y="117" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">3. Ambil Bintang</text>
          </g>
          <path d="M180 100 H226" stroke="#0284c7" stroke-width="4" stroke-dasharray="6 5" class="wan-m-flow"/>
          <g transform="translate(278,100)" filter="url(#wm-sh)"><g class="wan-m-drift">
            <rect x="-32" y="-26" width="64" height="52" rx="12" fill="url(#wm-bat)" stroke="#ffffff" stroke-width="2.5"/>
            <rect x="6" y="-16" width="16" height="32" rx="4" fill="#0f172a"/>
            <circle cx="14" cy="-7" r="4" fill="#38bdf8"/><circle cx="14" cy="7" r="4" fill="#38bdf8"/>
            <polygon points="44,0 30,-10 30,10" fill="#f59e0b"/>
          </g></g>
        </svg>`
      },
      {
        cap: "Arah Belok Kiri / Kanan mengikuti arah hadap robot, bukan sisi layar",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="14" width="336" height="172" rx="16" fill="#f0fdfa" stroke="#5eead4"/>
          <circle cx="180" cy="100" r="56" fill="none" stroke="#0d9488" stroke-width="3" stroke-dasharray="8 6" class="wan-m-flow"/>
          <text x="180" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">ATAS</text>
          <text x="180" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">BAWAH</text>
          <text x="92" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">KIRI</text>
          <text x="268" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">KANAN</text>
          <g transform="translate(180,100)"><g class="wan-m-pulse">
            <rect x="-24" y="-20" width="48" height="40" rx="9" fill="url(#wm-bat)" stroke="#ffffff" stroke-width="2"/>
            <polygon points="34,0 22,-8 22,8" fill="#f59e0b"/>
          </g></g>
        </svg>`
      },
      {
        cap: "Blok Ulangi meringkas langkah sama · Blok Jika memilih belok saat depan buntu",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="162" height="172" rx="14" fill="#f5f3ff" stroke="#c4b5fd"/>
          <text x="91" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">ULANGI (LOOP)</text>
          <circle cx="91" cy="100" r="34" fill="none" stroke="#7c3aed" stroke-width="5" stroke-dasharray="14 8" class="wan-m-flow"/>
          <text x="91" y="105" text-anchor="middle" font-size="14" font-weight="900" fill="#5b21b6">5×</text>
          <text x="91" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">Hemat blok perintah</text>
          <rect x="188" y="14" width="162" height="172" rx="14" fill="#ecfdf5" stroke="#6ee7b7"/>
          <text x="269" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">KONDISI (IF–THEN)</text>
          <polygon points="269,62 308,100 269,138 230,100" fill="#10b981" stroke="#047857" stroke-width="2" class="wan-m-pulse"/>
          <text x="269" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Buntu?</text>
          <text x="269" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">Ya → Belok Kanan</text>
        </svg>`
      },
      {
        cap: "Debugging: blok merah menunjukkan letak kesalahan agar mudah diperbaiki",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="14" width="336" height="172" rx="16" fill="#fef2f2" stroke="#fca5a5"/>
          <g transform="translate(36,34)">
            <rect width="144" height="32" rx="8" fill="#0e3f82"/><text x="72" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">1. Maju</text>
            <rect y="48" width="144" height="32" rx="8" fill="#ef4444" stroke="#991b1b" stroke-width="2.5" class="wan-m-vib"/><text x="72" y="69" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">2. Belok Kiri (Bug!)</text>
            <rect y="96" width="144" height="32" rx="8" fill="#059669"/><text x="72" y="117" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">3. Belok Kanan ✓</text>
          </g>
          <path d="M196 98 H234" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="5 5" class="wan-m-flow"/>
          <rect x="242" y="54" width="84" height="84" rx="10" fill="#334155" filter="url(#wm-sh)"/>
          <text x="284" y="94" text-anchor="middle" font-size="11" font-weight="800" fill="#fef08a">DINDING</text>
          <text x="284" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#cbd5e1">Berhenti aman</text>
        </svg>`
      }
    ],
    tari: [
      {
        cap: "4 unsur utama seni tari: Gerak, Ruang, Tenaga, dan Waktu (tempo)",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="14" width="162" height="78" rx="12" fill="#ecfeff" stroke="#22d3ee" class="wan-m-pulse"/><text x="93" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#0e7490">GERAK</text><text x="93" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#155e75">Bahasa tubuh penari</text>
          <rect x="186" y="14" width="162" height="78" rx="12" fill="#eff6ff" stroke="#60a5fa"/><text x="267" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#0e3f82">RUANG</text><text x="267" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">Panggung &amp; pola lantai</text>
          <rect x="12" y="106" width="162" height="78" rx="12" fill="#fffbeb" stroke="#fbbf24"/><text x="93" y="140" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">TENAGA</text><text x="93" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Kuat – lembut gerak</text>
          <rect x="186" y="106" width="162" height="78" rx="12" fill="#ecfdf5" stroke="#34d399"/><text x="267" y="140" text-anchor="middle" font-size="13" font-weight="800" fill="#065f46">WAKTU</text><text x="267" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">Tempo ketukan 1–8</text>
        </svg>`
      },
      {
        cap: "Pola lantai garis lurus (Horizontal/V/Diagonal) vs lengkung (Lingkaran)",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="14" width="336" height="172" rx="14" fill="#78350f"/>
          <path d="M40 58 H150" stroke="#bae6fd" stroke-width="3" stroke-dasharray="6 5" class="wan-m-flow"/>
          <circle cx="48" cy="58" r="9" fill="#0284c7" stroke="#fff" stroke-width="1.8"/><circle cx="95" cy="58" r="9" fill="#0284c7" stroke="#fff" stroke-width="1.8"/><circle cx="142" cy="58" r="9" fill="#0284c7" stroke="#fff" stroke-width="1.8"/>
          <text x="95" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="#fef3c7">Horizontal</text>
          <path d="M210 50 L265 92 L320 50" fill="none" stroke="#fef08a" stroke-width="3" stroke-dasharray="6 5" class="wan-m-flow"/>
          <circle cx="210" cy="50" r="9" fill="#f59e0b" stroke="#fff" stroke-width="1.8"/><circle cx="265" cy="92" r="9" fill="#f59e0b" stroke="#fff" stroke-width="1.8"/><circle cx="320" cy="50" r="9" fill="#f59e0b" stroke="#fff" stroke-width="1.8"/>
          <text x="265" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="#fef3c7">Huruf V</text>
          <circle cx="180" cy="144" r="28" fill="none" stroke="#5eead4" stroke-width="2.5" stroke-dasharray="6 5" class="wan-m-flow"/>
          <circle cx="180" cy="116" r="7" fill="#0d9488" stroke="#fff" stroke-width="1.5"/><circle cx="208" cy="144" r="7" fill="#0d9488" stroke="#fff" stroke-width="1.5"/><circle cx="180" cy="172" r="7" fill="#0d9488" stroke="#fff" stroke-width="1.5"/><circle cx="152" cy="144" r="7" fill="#0d9488" stroke="#fff" stroke-width="1.5"/>
          <text x="265" y="150" text-anchor="middle" font-size="10" font-weight="800" fill="#5eead4">Lingkaran</text>
        </svg>`
      },
      {
        cap: "Kombinasi level gerak Rendah, Sedang, dan Tinggi membuat panggung berlapis",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="14" width="336" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd"/>
          <line x1="28" y1="156" x2="332" y2="156" stroke="#334155" stroke-width="3"/>
          <g class="wan-m-pulse">
            <rect x="52" y="114" width="60" height="42" rx="10" fill="#0d9488"/><text x="82" y="139" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Rendah</text>
            <rect x="150" y="82" width="60" height="74" rx="10" fill="#0284c7"/><text x="180" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Sedang</text>
            <rect x="248" y="42" width="60" height="114" rx="10" fill="#0e3f82"/><text x="278" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Tinggi</text>
          </g>
        </svg>`
      },
      {
        cap: "Properti tari tradisi (Selendang, Kipas, Piring, Payung) & hitungan 1–8",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="14" width="336" height="172" rx="14" fill="#fffbeb" stroke="#fcd34d"/>
          <g transform="translate(56,88)"><g class="wan-m-float"><path d="M-22 8 Q-6 -20 12 4 T32 -10" fill="none" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/></g><text y="42" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Selendang</text></g>
          <g transform="translate(138,88)"><g class="wan-m-pulse"><path d="M0 16 L-24 -12 A28 28 0 0 1 24 -12 Z" fill="#e11d48" stroke="#fef08a" stroke-width="2"/></g><text y="42" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">Kipas</text></g>
          <g transform="translate(222,88)"><g class="wan-m-drift"><circle r="22" fill="#ffffff" stroke="#0284c7" stroke-width="3.5"/><circle r="12" fill="none" stroke="#38bdf8" stroke-width="1.5"/></g><text y="42" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Piring</text></g>
          <g transform="translate(302,88)"><g class="wan-m-pulse"><circle r="22" fill="#0891b2" stroke="#e0f2fe" stroke-width="2.5"/></g><text y="42" text-anchor="middle" font-size="10" font-weight="800" fill="#0e7490">Payung</text></g>
          <text x="180" y="168" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">Transisi Formasi 1 → 2 → 3 · Ketukan 1–8</text>
        </svg>`
      }
    ],
    ai: [
      {
        cap: "Model k-NN menebak label benda baru dari 3 contoh latih terdekat (paling mirip)",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="14" width="336" height="172" rx="14" fill="#f0fdfa" stroke="#5eead4"/>
          <g stroke="#0284c7" stroke-width="3" stroke-dasharray="6 5" class="wan-m-flow">
            <line x1="180" y1="96" x2="108" y2="64"/><line x1="180" y1="96" x2="122" y2="136"/><line x1="180" y1="96" x2="254" y2="72"/>
          </g>
          <circle cx="108" cy="64" r="16" fill="#10b981" stroke="#fff" stroke-width="2" class="wan-m-pulse"/><text x="108" y="69" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">A</text>
          <circle cx="122" cy="136" r="16" fill="#10b981" stroke="#fff" stroke-width="2"/><text x="122" y="141" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">A</text>
          <circle cx="254" cy="72" r="16" fill="#0284c7" stroke="#fff" stroke-width="2"/><text x="254" y="77" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">B</text>
          <g transform="translate(180,96)"><g class="wan-m-float"><rect x="-15" y="-15" width="30" height="30" rx="6" transform="rotate(45)" fill="#f59e0b" stroke="#fff" stroke-width="2.5"/><text y="5" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">?</text></g></g>
          <text x="180" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">3 Tetangga Terdekat → Mayoritas Kelas A</text>
        </svg>`
      },
      {
        cap: "Data Bias (kurang beragam) menurunkan akurasi · Data Adil meningkatkan akurasi",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="14" width="336" height="172" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="34" y="54" font-size="11.5" font-weight="800" fill="#991b1b">Data Bias (Akurasi Rendah)</text>
          <rect x="34" y="64" width="292" height="26" rx="8" fill="#e2e8f0"/><rect x="34" y="64" width="146" height="26" rx="8" fill="#ef4444" class="wan-m-pulse"/><text x="107" y="81" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">50%</text>
          <text x="34" y="124" font-size="11.5" font-weight="800" fill="#065f46">Data Adil &amp; Beragam (Akurasi Tinggi)</text>
          <rect x="34" y="134" width="292" height="26" rx="8" fill="#e2e8f0"/><rect x="34" y="134" width="292" height="26" rx="8" fill="#059669" class="wan-m-pulse"/><text x="180" y="151" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">100%</text>
        </svg>`
      },
      {
        cap: "Mesin biasa mengikuti aturan tetap · Mesin cerdas mengenali pola & beradaptasi",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="162" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="91" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">MESIN BIASA</text>
          <rect x="32" y="66" width="118" height="58" rx="12" fill="#cbd5e1" stroke="#475569" stroke-width="2" class="wan-m-pulse"/>
          <text x="91" y="99" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">ATURAN TETAP</text>
          <text x="91" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Kipas · Kalkulator · Jam</text>
          <rect x="188" y="14" width="162" height="172" rx="14" fill="#f0fdfa" stroke="#5eead4"/>
          <text x="269" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">MESIN CERDAS (KA)</text>
          <rect x="210" y="66" width="118" height="58" rx="12" fill="#0d9488" stroke="#0f766e" stroke-width="2" class="wan-m-pulse"/>
          <text x="269" y="99" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">BELAJAR POLA</text>
          <text x="269" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">Suara · Mobil Otonom</text>
        </svg>`
      },
      {
        cap: "4 sikap etis memakai AI: Jujur, Cek Fakta, Jaga Privasi, & Berempati",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="14" width="336" height="172" rx="14" fill="#fffbeb" stroke="#fcd34d"/>
          <g class="wan-m-pulse">
            <rect x="30" y="34" width="142" height="56" rx="10" fill="#0e3f82"/><text x="101" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Jujur &amp; Sumber</text>
            <rect x="188" y="34" width="142" height="56" rx="10" fill="#0d9488"/><text x="259" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Cek Ulang Fakta</text>
            <rect x="30" y="108" width="142" height="56" rx="10" fill="#059669"/><text x="101" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Jaga Data Pribadi</text>
            <rect x="188" y="108" width="142" height="56" rx="10" fill="#d97706"/><text x="259" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Empati &amp; Aman</text>
          </g>
        </svg>`
      }
    ],
    organ: [
      {
        cap: "Saat menarik napas, diafragma mendatar turun sehingga paru-paru mengembang",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="14" fill="#f0f9ff" stroke="#7dd3fc"/>
          <rect x="170" y="28" width="20" height="44" rx="6" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
          <path d="M162 66 C126 70 106 96 104 128 C104 148 122 156 144 152 C158 150 166 138 166 120 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2" class="wan-m-pulse"/>
          <path d="M198 66 C234 70 254 96 256 128 C256 148 238 156 216 152 C202 150 194 138 194 120 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2" class="wan-m-pulse"/>
          <path d="M96 164 Q180 148 264 164" fill="none" stroke="#ea580c" stroke-width="8" stroke-linecap="round"/>
          <text x="180" y="182" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9a3412">Otot Diafragma &amp; Paru-paru</text>
        </svg>`
      },
      {
        cap: "Urutan pencernaan: Mulut → Kerongkongan → Lambung → Usus Halus → Usus Besar",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="14" fill="#fffbeb" stroke="#fcd34d"/>
          <path d="M40 100 H320" stroke="#f59e0b" stroke-width="4" stroke-dasharray="6 5" class="wan-m-flow"/>
          <g fill="#0e3f82" stroke="#fff" stroke-width="2">
            <rect x="24" y="76" width="54" height="48" rx="10" fill="#e11d48"/><rect x="88" y="76" width="54" height="48" rx="10" fill="#dc2626"/><rect x="152" y="76" width="54" height="48" rx="10" fill="#ea580c"/><rect x="216" y="76" width="54" height="48" rx="10" fill="#d97706"/><rect x="280" y="76" width="54" height="48" rx="10" fill="#059669"/>
          </g>
          <g fill="#fff" font-size="9" font-weight="800" text-anchor="middle">
            <text x="51" y="104">Mulut</text><text x="115" y="104">Kerong.</text><text x="179" y="104">Lambung</text><text x="243" y="104">U. Halus</text><text x="307" y="104">U. Besar</text>
          </g>
          <text x="180" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Sari makanan diserap di Usus Halus</text>
        </svg>`
      },
      {
        cap: "Jantung 4 ruang memompa darah kaya O₂ (merah) & darah kaya CO₂ (biru)",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="14" fill="#fef2f2" stroke="#fca5a5"/>
          <path d="M180 54 C96 54 96 146 180 146" fill="none" stroke="#dc2626" stroke-width="5" stroke-dasharray="7 6" class="wan-m-flow"/>
          <path d="M180 146 C264 146 264 54 180 54" fill="none" stroke="#2563eb" stroke-width="5" stroke-dasharray="7 6" class="wan-m-flow"/>
          <g transform="translate(180,100)"><g class="wan-m-pulse"><circle r="30" fill="#e11d48" stroke="#fff" stroke-width="3"/><text y="4" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">Jantung</text></g></g>
          <text x="68" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">O₂</text>
          <text x="292" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">CO₂</text>
          <text x="180" y="42" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">Paru-Paru</text>
          <text x="180" y="168" text-anchor="middle" font-size="10" font-weight="800" fill="#0e3f82">Seluruh Tubuh</text>
        </svg>`
      },
      {
        cap: "4 kebiasaan sehat utama: Udara bersih, Gizi seimbang, Air putih, dan Olahraga",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="14" fill="#ecfdf5" stroke="#6ee7b7"/>
          <g class="wan-m-pulse">
            <rect x="30" y="34" width="142" height="56" rx="10" fill="#0284c7"/><text x="101" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Udara Bersih</text>
            <rect x="188" y="34" width="142" height="56" rx="10" fill="#059669"/><text x="259" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Gizi &amp; Serat</text>
            <rect x="30" y="108" width="142" height="56" rx="10" fill="#0d9488"/><text x="101" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Air Putih Cukup</text>
            <rect x="188" y="108" width="142" height="56" rx="10" fill="#d97706"/><text x="259" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Olahraga Rutin</text>
          </g>
        </svg>`
      }
    ],
    gaya: [
      {
        cap: "Gaya dorong searah gerak · Gaya gesek selalu melawan arah gerak benda",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="14" fill="#e0f2fe" stroke="#7dd3fc"/>
          <rect x="20" y="138" width="320" height="36" rx="8" fill="#94a3b8"/>
          <g transform="translate(180,104)"><g class="wan-m-drift"><rect x="-32" y="-32" width="64" height="64" rx="10" fill="#0e3f82" stroke="#fff" stroke-width="2.5"/><text y="5" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">2 kg</text></g></g>
          <path d="M40 104 H136" stroke="#059669" stroke-width="6" stroke-dasharray="8 5" class="wan-m-flow"/><text x="86" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Dorong →</text>
          <path d="M224 138 H320" stroke="#dc2626" stroke-width="5" stroke-dasharray="7 5" class="wan-m-flow"/><text x="272" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">← Gesek</text>
        </svg>`
      },
      {
        cap: "Kutub berbeda (U–S) tarik-menarik · Kutub senama (U–U) tolak-menolak",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
          <g class="wan-m-pulse">
            <rect x="34" y="72" width="54" height="48" rx="6" fill="#dc2626"/><text x="61" y="102" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">U</text>
            <rect x="88" y="72" width="54" height="48" rx="6" fill="#0e3f82"/><text x="115" y="102" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">S</text>
            <rect x="218" y="72" width="54" height="48" rx="6" fill="#dc2626"/><text x="245" y="102" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">U</text>
            <rect x="272" y="72" width="54" height="48" rx="6" fill="#0e3f82"/><text x="299" y="102" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">S</text>
          </g>
          <path d="M148 96 H212" stroke="#059669" stroke-width="5" stroke-dasharray="6 5" class="wan-m-flow"/>
          <text x="180" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">S ↔ U : Tarik-Menarik!</text>
        </svg>`
      },
      {
        cap: "Pegas bersifat elastis (sementara) · Plastisin bersifat plastis (permanen)",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="162" height="172" rx="14" fill="#ecfeff" stroke="#22d3ee"/>
          <text x="91" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#0e7490">PEGAS (ELASTIS)</text>
          <path d="M36 96 L52 72 L68 120 L84 72 L100 120 L116 72 L132 120 L146 96" fill="none" stroke="#0e3f82" stroke-width="4.5" stroke-linejoin="round" class="wan-m-drift"/>
          <text x="91" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#0e7490">Kembali Semula</text>
          <rect x="188" y="14" width="162" height="172" rx="14" fill="#fffbeb" stroke="#fcd34d"/>
          <text x="269" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">PLASTISIN</text>
          <ellipse cx="269" cy="108" rx="48" ry="22" fill="#0d9488" class="wan-m-pulse"/>
          <text x="269" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Berubah Permanen</text>
        </svg>`
      },
      {
        cap: "Gravitasi menarik semua benda: di ruang hampa jatuh bersamaan!",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="14" fill="#0f172a"/>
          <rect x="44" y="28" width="272" height="142" rx="12" fill="rgba(56,189,248,0.1)" stroke="#7dd3fc" stroke-width="2"/>
          <g class="wan-m-float">
            <circle cx="110" cy="88" r="14" fill="#94a3b8" stroke="#fff" stroke-width="1.8"/>
            <rect x="166" y="78" width="28" height="20" rx="3" fill="#f8fafc" stroke="#0284c7" stroke-width="1.8"/>
            <ellipse cx="250" cy="88" rx="18" ry="7" fill="#fde047"/>
          </g>
          <text x="180" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#bae6fd">Ruang Hampa: Jatuh Bersamaan!</text>
        </svg>`
      }
    ],
    pc: [
      {
        cap: "Siklus kerja komputer: Input → Proses (CPU & RAM) → Output",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="14" fill="#0f172a"/>
          <path d="M98 100 H136 M224 100 H262" stroke="#38bdf8" stroke-width="4" stroke-dasharray="6 5" class="wan-m-flow"/>
          <g class="wan-m-pulse">
            <rect x="20" y="66" width="84" height="68" rx="10" fill="#0e3f82" stroke="#fff" stroke-width="1.8"/><text x="62" y="104" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">INPUT</text>
            <rect x="136" y="56" width="88" height="88" rx="12" fill="#6d28d9" stroke="#fef08a" stroke-width="2"/><text x="180" y="104" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">CPU &amp; RAM</text>
            <rect x="256" y="66" width="84" height="68" rx="10" fill="#059669" stroke="#fff" stroke-width="1.8"/><text x="298" y="104" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">OUTPUT</text>
          </g>
        </svg>`
      },
      {
        cap: "Pisahkan data umum (boleh dibagikan) dari data pribadi rahasia",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="162" height="172" rx="14" fill="#ecfdf5" stroke="#6ee7b7"/>
          <text x="91" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">BOLEH DIBAGIKAN</text>
          <rect x="26" y="68" width="130" height="58" rx="10" fill="#10b981" class="wan-m-pulse"/><text x="91" y="101" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">Hobi · Warna Favorit</text>
          <rect x="188" y="14" width="162" height="172" rx="14" fill="#fef2f2" stroke="#fca5a5"/>
          <text x="269" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">RAHASIA</text>
          <rect x="204" y="68" width="130" height="58" rx="10" fill="#dc2626" class="wan-m-pulse"/><text x="269" y="101" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">Password · Alamat</text>
        </svg>`
      },
      {
        cap: "Waspadai pesan phishing yang menawarkan hadiah palsu atau meminta OTP",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="14" fill="#fef2f2" stroke="#fca5a5"/>
          <rect x="34" y="44" width="292" height="80" rx="12" fill="#fff" stroke="#ef4444" stroke-width="2.5" class="wan-m-vib"/>
          <text x="180" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">“Menang HP! Kirim passwordmu!”</text>
          <text x="180" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">TANDA PHISHING — JANGAN DIKLIK</text>
          <text x="180" y="158" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e3f82">Segera lapor ke orang tua / guru</text>
        </svg>`
      },
      {
        cap: "Sandi kuat: ≥ 8 karakter, huruf besar & kecil, angka, dan simbol",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd"/>
          <rect x="36" y="48" width="288" height="44" rx="10" fill="#0e3f82" class="wan-m-pulse"/>
          <text x="180" y="76" text-anchor="middle" font-size="18" font-weight="900" fill="#fef08a">WanDrone!2026#</text>
          <rect x="36" y="112" width="288" height="22" rx="8" fill="#e2e8f0"/><rect x="36" y="112" width="288" height="22" rx="8" fill="#059669"/>
          <text x="180" y="162" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Kekuatan 100% — Sangat Kuat!</text>
        </svg>`
      }
    ],
    ekosistem: [
      {
        cap: "Komponen abiotik (Matahari, Air, Suhu, Tanah) mendukung kehidupan seluruh komponen biotik.",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="16" fill="#f0fdf4" stroke="#86efac" stroke-width="1.6"/>
          <circle cx="82" cy="64" r="24" fill="url(#wm-sun)" class="wan-m-pulse" filter="url(#wm-gl)"/>
          <path d="M108 68 L170 108" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6 4" class="wan-m-flow"/>
          <path d="M170 50 C170 50 148 76 148 90 A22 22 0 0 0 192 90 C192 76 170 50 170 50 Z" fill="url(#wm-pblue)" filter="url(#wm-sh)"/>
          <text x="170" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">Air</text>
          <rect x="24" y="138" width="312" height="36" rx="10" fill="url(#wm-wood)"/>
          <text x="180" y="160" text-anchor="middle" font-size="11" font-weight="800" fill="#fef3c7">Tanah &amp; Mineral (Abiotik)</text>
          <g transform="translate(262,102)" filter="url(#wm-sh)">
            <rect x="-52" y="-36" width="104" height="72" rx="14" fill="#fff" stroke="#059669" stroke-width="2.2"/>
            <path d="M-8 14 V-12 M-8 -6 C-8 -20 14 -24 22 -14 C16 -2 2 2 -8 -6 Z" fill="#16a34a"/>
            <path d="M-8 2 C-8 -8 -24 -10 -28 -2 C-24 8 -14 8 -8 2 Z" fill="#22c55e"/>
            <text y="26" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Produsen (Biotik)</text>
          </g>
          <text x="82" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">Matahari</text>
        </svg>`
      },
      {
        cap: "Anak panah selalu menunjuk ke arah aliran energi makanan (dibaca: dimakan oleh).",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="16" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>
          <path d="M58 98 H302" stroke="#0284c7" stroke-width="4" stroke-dasharray="7 5" class="wan-m-flow"/>
          <g font-size="9.5" font-weight="800" text-anchor="middle" filter="url(#wm-sh)">
            <rect x="20" y="62" width="70" height="72" rx="14" fill="#16a34a" stroke="#fff" stroke-width="2"/>
            <text x="55" y="96" fill="#fff">Produsen</text>
            <text x="55" y="112" fill="#dcfce7" font-size="8.5">100% Energi</text>
            <rect x="104" y="62" width="70" height="72" rx="14" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
            <text x="139" y="96" fill="#fff">Konsumen I</text>
            <text x="139" y="112" fill="#fef3c7" font-size="8.5">Herbivora</text>
            <rect x="188" y="62" width="70" height="72" rx="14" fill="#0284c7" stroke="#fff" stroke-width="2"/>
            <text x="223" y="96" fill="#fff">Konsumen II</text>
            <text x="223" y="112" fill="#e0f2fe" font-size="8.5">Karnivora</text>
            <rect x="272" y="58" width="68" height="80" rx="14" fill="#0e3f82" stroke="#fde68a" stroke-width="2.2" class="wan-m-pulse"/>
            <text x="306" y="96" fill="#fff">Puncak</text>
            <text x="306" y="112" fill="#fde68a" font-size="8.5">Predator</text>
          </g>
          <text x="180" y="164" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">Energi berpindah &amp; berkurang di tiap tingkat trofik</text>
        </svg>`
      },
      {
        cap: "Tiga bioma Indonesia: Sawah, Hutan Hujan Tropis, dan Laut Tropis memiliki jaring makanan khas.",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>
          <g font-size="10.5" font-weight="800" text-anchor="middle" filter="url(#wm-sh)">
            <rect x="22" y="34" width="98" height="128" rx="14" fill="#fefce8" stroke="#eab308" stroke-width="2"/>
            <path d="M52 104 Q48 76 62 60 M68 104 Q72 78 82 62 M84 104 Q88 80 96 66" stroke="#ca8a04" stroke-width="4" fill="none" stroke-linecap="round"/>
            <rect x="34" y="106" width="74" height="16" rx="8" fill="#65a30d"/>
            <text x="71" y="140" fill="#854d0e">Sawah</text>
            <text x="71" y="153" font-size="8.5" fill="#a16207">Padi · Elang</text>
            <rect x="131" y="34" width="98" height="128" rx="14" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
            <rect x="174" y="88" width="12" height="32" rx="3" fill="#78350f"/>
            <circle cx="180" cy="74" r="24" fill="#16a34a" class="wan-m-pulse"/>
            <text x="180" y="140" fill="#166534">Hutan Hujan</text>
            <text x="180" y="153" font-size="8.5" fill="#15803d">Rusa · Harimau</text>
            <rect x="240" y="34" width="98" height="128" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <path d="M250 78 Q270 68 289 78 T328 78" stroke="#0284c7" stroke-width="3" fill="none" class="wan-m-drift"/>
            <ellipse cx="290" cy="104" rx="20" ry="10" fill="#0e3f82"/>
            <polygon points="268,104 258,96 258,112" fill="#0284c7"/>
            <text x="289" y="140" fill="#0c4a6e">Laut Tropis</text>
            <text x="289" y="153" font-size="8.5" fill="#0369a1">Plankton · Hiu</text>
          </g>
        </svg>`
      },
      {
        cap: "Pengurai menutup siklus materi dengan mengubah sisa makhluk hidup menjadi unsur hara bagi produsen.",
        svg: `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="340" height="172" rx="16" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.6"/>
          <path d="M78 106 A102 44 0 1 1 282 106" stroke="#b45309" stroke-width="3.5" fill="none" stroke-dasharray="6 5" class="wan-m-flow"/>
          <path d="M282 106 A102 44 0 0 1 78 106" stroke="#16a34a" stroke-width="3.5" fill="none" stroke-dasharray="6 5" class="wan-m-flow"/>
          <g font-size="10.5" font-weight="800" text-anchor="middle" filter="url(#wm-sh)">
            <rect x="24" y="76" width="90" height="58" rx="14" fill="url(#wm-wood)"/>
            <text x="69" y="102" fill="#fef3c7">Sisa Organik</text>
            <text x="69" y="116" font-size="8.5" fill="#fde68a">Daun / Bangkai</text>
            <rect x="135" y="64" width="90" height="78" rx="16" fill="url(#wm-gold)" class="wan-m-pulse"/>
            <text x="180" y="98" fill="#78350f">Pengurai</text>
            <text x="180" y="114" font-size="8.5" fill="#92400e">Jamur · Bakteri</text>
            <rect x="246" y="76" width="90" height="58" rx="14" fill="url(#wm-pteal)"/>
            <text x="291" y="102" fill="#fff">Unsur Hara</text>
            <text x="291" y="116" font-size="8.5" fill="#ccfbf1">Pupuk Alami</text>
          </g>
          <text x="180" y="168" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Menjaga ekosistem tetap subur &amp; seimbang</text>
        </svg>`
      }
    ]
  };

  function injectMateriDefs() {
    if (document.getElementById("wm-shared-defs")) return;
    const h = document.createElement("div");
    h.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;";
    h.innerHTML = `<svg id="wm-shared-defs" xmlns="http://www.w3.org/2000/svg"><defs>
      <filter id="wm-sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.22"/></filter>
      <filter id="wm-gl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <linearGradient id="wm-bat" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="35%" stop-color="#2563eb"/><stop offset="72%" stop-color="#0f4593"/><stop offset="100%" stop-color="#082f49"/></linearGradient>
      <linearGradient id="wm-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="45%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient>
      <linearGradient id="wm-metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="45%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#475569"/></linearGradient>
      <linearGradient id="wm-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d97706"/><stop offset="50%" stop-color="#92400e"/><stop offset="100%" stop-color="#78350f"/></linearGradient>
      <linearGradient id="wm-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.9"/><stop offset="50%" stop-color="#38bdf8" stop-opacity="0.35"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0.65"/></linearGradient>
      <linearGradient id="wm-space" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b183a"/><stop offset="55%" stop-color="#050d26"/><stop offset="100%" stop-color="#020617"/></linearGradient>
      <linearGradient id="wm-solar" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e40af"/><stop offset="50%" stop-color="#0f4593"/><stop offset="100%" stop-color="#082f49"/></linearGradient>
      <radialGradient id="wm-bulb" cx="38%" cy="32%" r="65%"><stop offset="0%" stop-color="#ffffff"/><stop offset="35%" stop-color="#fef08a"/><stop offset="75%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></radialGradient>
      <radialGradient id="wm-sun" cx="40%" cy="38%" r="65%"><stop offset="0%" stop-color="#ffffff"/><stop offset="28%" stop-color="#fef08a"/><stop offset="68%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#c2410c"/></radialGradient>
      <radialGradient id="wm-earth" cx="32%" cy="30%" r="72%"><stop offset="0%" stop-color="#7dd3fc"/><stop offset="40%" stop-color="#0284c7"/><stop offset="82%" stop-color="#0369a1"/><stop offset="100%" stop-color="#082f49"/></radialGradient>
      <radialGradient id="wm-moon" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#ffffff"/><stop offset="58%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#475569"/></radialGradient>
      <radialGradient id="wm-bmoon" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fca5a5"/><stop offset="55%" stop-color="#dc2626"/><stop offset="100%" stop-color="#450a0a"/></radialGradient>
      <radialGradient id="wm-pblue" cx="32%" cy="28%" r="70%"><stop offset="0%" stop-color="#93c5fd"/><stop offset="55%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#0f172a"/></radialGradient>
      <radialGradient id="wm-pteal" cx="32%" cy="28%" r="70%"><stop offset="0%" stop-color="#5eead4"/><stop offset="55%" stop-color="#0d9488"/><stop offset="100%" stop-color="#115e59"/></radialGradient>
      <radialGradient id="wm-pamber" cx="32%" cy="28%" r="70%"><stop offset="0%" stop-color="#fde68a"/><stop offset="55%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#92400e"/></radialGradient>
      <radialGradient id="wm-jup" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fed7aa"/><stop offset="55%" stop-color="#c2410c"/><stop offset="100%" stop-color="#431407"/></radialGradient>
      <radialGradient id="wm-sat" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="55%" stop-color="#ca8a04"/><stop offset="100%" stop-color="#713f12"/></radialGradient>
      <radialGradient id="wm-cheese" cx="38%" cy="35%" r="72%"><stop offset="0%" stop-color="#fef08a"/><stop offset="65%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></radialGradient>
    </defs></svg>`;
    document.body.appendChild(h);
  }

  // Upgrade otomatis bentuk datar di SLIDE_VISUALS ke warna gradasi 3D realistis & bayangan lembut
  function mBulb(x, y, lit, s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#wm-sh)">
      ${lit ? `<circle cx="0" cy="-6" r="22" fill="#fef08a" opacity="0.52" class="wan-m-pulse" filter="url(#wm-gl)"/>` : ""}
      <circle cx="0" cy="-6" r="13" fill="${lit ? "url(#wm-bulb)" : "#e2e8f0"}" stroke="${lit ? "#d97706" : "#64748b"}" stroke-width="1.3"/>
      <ellipse cx="-4.5" cy="-11" rx="3.8" ry="2" transform="rotate(-35 -4.5 -11)" fill="#fff" opacity="0.72"/>
      <rect x="-6.5" y="5" width="13" height="9" rx="2.5" fill="url(#wm-metal)" stroke="#334155" stroke-width="0.9"/>
      <path d="M-5.5 8.5 H5.5 M-5.5 11.5 H5.5" stroke="#334155" stroke-width="0.8"/>
    </g>`;
  }
  function mBat(x, y, s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})" filter="url(#wm-sh)">
      <rect x="-14" y="-20" width="28" height="40" rx="5" fill="url(#wm-bat)"/>
      <rect x="-14" y="-20" width="28" height="10" rx="4" fill="url(#wm-gold)"/>
      <rect x="-6" y="-25" width="12" height="6" rx="2" fill="url(#wm-metal)"/>
      <rect x="-9" y="-15" width="3.5" height="31" rx="1.8" fill="#fff" opacity="0.22"/>
      <text x="0" y="6" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">1.5V</text>
    </g>`;
  }
  function mBall(x, y, r, g) {
    return `<g><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})"/><ellipse cx="${x - r * 0.3}" cy="${y - r * 0.3}" rx="${r * 0.28}" ry="${r * 0.16}" transform="rotate(-30 ${x - r * 0.3} ${y - r * 0.3})" fill="#fff" opacity="0.62"/></g>`;
  }

  function injectStyles() {
    if (document.getElementById("wan-materi-style")) return;
    const st = document.createElement("style");
    st.id = "wan-materi-style";
    st.textContent = `
      .wan-materi-btn {
        display: inline-flex; align-items: center; justify-content: center; gap: 5px;
        height: 36px; padding: 0 11px; border-radius: 12px;
        border: 1px solid #bfdbfe; background: #eff6ff; color: #0e3f82;
        font-family: "Inter", system-ui, sans-serif; font-size: 12px; font-weight: 800;
        cursor: pointer; touch-action: manipulation; flex-shrink: 0;
        transition: background 0.15s ease, transform 0.1s ease;
      }
      .wan-materi-btn:hover { background: #dbeafe; }
      .wan-materi-btn:active { transform: scale(0.97); }
      .wan-materi-backdrop {
        position: fixed !important; inset: 0 !important; z-index: 99999 !important;
        width: 100vw !important; height: 100dvh !important;
        display: flex; align-items: stretch; justify-content: stretch; padding: 0 !important;
        background: #f8fafc;
      }
      .wan-materi-backdrop.is-hidden { display: none !important; }
      .wan-materi-card {
        width: 100vw !important; height: 100dvh !important; max-width: none !important; max-height: none !important;
        background: #f8fafc; border-radius: 0 !important; border: none !important;
        display: flex; flex-direction: column; overflow: hidden;
        font-family: "Inter", system-ui, sans-serif; color: #0f172a;
      }
      .wan-materi-bar { height: 5px; background: linear-gradient(90deg, #0f4593, #1d4ed8, #f59e0b); flex-shrink: 0; }
      .wan-materi-head {
        padding: 10px 18px; border-bottom: 1px solid #e2e8f0; background: #ffffff;
        display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-shrink: 0;
      }
      .wan-materi-title { font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 16.5px; font-weight: 800; margin: 0; color: #0f172a; }
      .wan-materi-meta { font-size: 11px; font-weight: 700; color: #0e3f82; margin-top: 1px; }
      .wan-materi-close {
        width: 34px; height: 34px; border-radius: 10px; border: 1px solid #cbd5e1;
        background: #fff; color: #334155; cursor: pointer; display: inline-flex;
        align-items: center; justify-content: center; flex-shrink: 0;
      }
      .wan-materi-close:hover { background: #f1f5f9; }
      .wan-materi-progress { height: 4px; background: #e2e8f0; width: 100%; flex-shrink: 0; overflow: hidden; }
      .wan-materi-progress-fill { height: 100%; background: linear-gradient(90deg, #0e3f82, #0d9488, #f59e0b); transition: width 240ms ease; }
      .wan-materi-body {
        padding: 12px 14px; overflow-y: auto; flex: 1; min-height: 0;
        display: flex; flex-direction: column; align-items: stretch; justify-content: flex-start;
        width: 100%; box-sizing: border-box;
      }
      .wan-slide {
        width: 100%; max-width: none; margin: 0; flex: 1;
        display: flex; flex-direction: column; gap: 12px;
        animation: wanSlideIn 220ms cubic-bezier(0.16, 1, 0.3, 1);
      }
      @keyframes wanSlideIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      .wan-slide-visual {
        border-radius: 18px; background: #ffffff; border: 1px solid #cbd5e1;
        padding: 16px; text-align: center; box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
        display: flex; flex-direction: column; justify-content: center; align-items: center;
        min-height: 200px; min-width: 0; overflow: hidden; box-sizing: border-box;
      }
      .wan-slide-panel {
        border-radius: 18px; background: #ffffff; border: 1px solid #e2e8f0;
        padding: 18px 22px; box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
        display: flex; flex-direction: column; justify-content: center; gap: 12px;
        min-width: 0; overflow-wrap: break-word; box-sizing: border-box;
      }
      .wan-slide-badge {
        display: inline-flex; align-self: flex-start; align-items: center; gap: 6px;
        padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 800;
        background: #eff6ff; color: #0e3f82; border: 1px solid #bfdbfe; letter-spacing: 0.02em;
      }
      .wan-slide-badge.is-goal { background: #eff6ff; color: #0e3f82; border-color: #bfdbfe; }
      .wan-slide-badge.is-ex { background: #fffbeb; color: #92400e; border-color: #fcd34d; }
      .wan-slide-badge.is-conc { background: #ecfdf5; color: #065f46; border-color: #6ee7b7; }
      .wan-slide-heading { margin: 0; font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 19px; font-weight: 800; line-height: 1.3; color: #0f172a; }
      .wan-slide-text { font-size: 14px; line-height: 1.68; color: #334155; }
      .wan-slide-ex-list { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 9px; }
      .wan-slide-ex-list li {
        display: flex; align-items: flex-start; gap: 10px; padding: 10px 12px;
        border-radius: 12px; background: #fffbeb; border: 1px solid #fde68a;
        font-size: 13px; line-height: 1.5; color: #78350f;
      }
      .wan-slide-ex-num {
        width: 22px; height: 22px; border-radius: 999px; background: #f59e0b; color: #fff;
        font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px;
      }
      .wan-slide-conc-box {
        border-radius: 14px; background: #ecfdf5; border: 2px solid #10b981;
        padding: 14px 16px; font-size: 14px; line-height: 1.65; color: #064e3b;
      }
      .wan-m-svg-wrap {
        flex: 1 1 auto; min-height: 0; width: 100%;
        display: flex; align-items: center; justify-content: center; overflow: hidden;
      }
      .wan-m-svg { width: 100%; max-width: 100%; height: auto; max-height: 100%; display: block; margin: 0 auto; overflow: hidden; }
      .wan-m-cap { font-size: 11.5px; font-weight: 700; color: #475569; margin-top: 8px; line-height: 1.4; flex-shrink: 0; overflow-wrap: break-word; max-width: 100%; }
      @keyframes wanMFlow { to { stroke-dashoffset: -30; } }
      @keyframes wanMPulse { 0%, 100% { transform: scale(1); opacity: 0.92; } 50% { transform: scale(1.06); opacity: 1; } }
      @keyframes wanMVib { 0%, 100% { transform: translate(0, 0); } 25% { transform: translate(1.2px, -0.8px); } 75% { transform: translate(-1.2px, 0.8px); } }
      @keyframes wanMDrift { 0%, 100% { transform: translateX(-3px); } 50% { transform: translateX(3px); } }
      @keyframes wanMFloat { 0%, 100% { transform: translateY(-4px); } 50% { transform: translateY(4px); } }
      @keyframes wanMOrbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      .wan-m-flow { animation: wanMFlow 1.2s linear infinite; }
      .wan-m-pulse { transform-box: fill-box; transform-origin: center; animation: wanMPulse 1.6s ease-in-out infinite; }
      .wan-m-vib { animation: wanMVib 0.35s linear infinite; }
      .wan-m-drift { animation: wanMDrift 1.8s ease-in-out infinite; }
      .wan-m-float { animation: wanMFloat 1.5s ease-in-out infinite; }
      .wan-m-orbit { transform-origin: 180px 55px; animation: wanMOrbit 6s linear infinite; }
      .wan-m-spin { animation: wanMOrbit 1.8s linear infinite; }
      .wan-materi-foot {
        padding: 10px 14px; border-top: 1px solid #e2e8f0; background: #ffffff;
        display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-shrink: 0;
      }
      .wan-slide-dots { display: flex; align-items: center; justify-content: center; gap: 6px; flex-wrap: wrap; }
      .wan-slide-dot {
        width: 8px; height: 8px; border-radius: 999px; border: none; padding: 0;
        background: #cbd5e1; cursor: pointer; transition: width 180ms ease, background 180ms ease;
      }
      .wan-slide-dot.is-active { width: 22px; background: #0e3f82; }
      .wan-slide-nav {
        height: 38px; padding: 0 16px; border-radius: 12px; border: 1px solid #cbd5e1;
        background: #ffffff; color: #0f172a; font-size: 12.5px; font-weight: 800;
        cursor: pointer; touch-action: manipulation; flex-shrink: 0;
        transition: background 150ms ease, transform 100ms ease, border-color 150ms ease;
      }
      .wan-slide-nav:hover:not(:disabled) { background: #eff6ff; border-color: #93c5fd; color: #0e3f82; }
      .wan-slide-nav:active:not(:disabled) { transform: scale(0.96); }
      .wan-slide-nav:disabled { opacity: 0.4; cursor: not-allowed; }
      .wan-slide-nav.is-primary { background: #0e3f82; border-color: #0e3f82; color: #ffffff; }
      .wan-slide-nav.is-primary:hover:not(:disabled) { background: #0a2f66; border-color: #0a2f66; color: #ffffff; }
      .wan-slide-counter { font-family: "JetBrains Mono", monospace; font-size: 11px; font-weight: 700; color: #475569; margin-right: 4px; }
      @media (min-width: 860px) {
        .wan-materi-body { padding: 14px 18px; overflow: hidden; }
        .wan-slide { display: grid; grid-template-columns: minmax(420px, 50%) 1fr; gap: 18px; align-items: stretch; height: 100%; min-height: 0; }
        .wan-slide-visual { height: 100%; min-height: 0; padding: 18px 20px; }
        .wan-slide-panel { height: 100%; min-height: 0; padding: 28px 34px; overflow-y: auto; }
        .wan-m-svg-wrap { height: 100%; min-height: 0; }
        .wan-m-svg { width: 100%; height: 100%; max-width: 100%; max-height: 100%; }
        .wan-m-cap { font-size: 13px; margin-top: 10px; }
        .wan-slide-heading { font-size: clamp(22px, 2.2vw, 30px); }
        .wan-slide-text { font-size: clamp(15.5px, 1.35vw, 18.5px); line-height: 1.72; }
        .wan-slide-ex-list li { font-size: clamp(14px, 1.2vw, 16.5px); padding: 12px 14px; }
        .wan-slide-conc-box { font-size: clamp(15px, 1.3vw, 18px); padding: 18px 20px; }
        .wan-materi-foot { padding: 12px 20px; }
      }
      @media (max-width: 639px) {
        .wan-materi-btn-label { display: none; }
        .wan-materi-btn { padding: 0; width: 34px; height: 34px; border-radius: 10px; }
        .wan-materi-title { font-size: 14.5px; }
        .wan-slide-heading { font-size: 16.5px; }
        .wan-slide-text { font-size: 13px; }
        .wan-slide-panel { padding: 14px 16px; }
        .wan-slide-visual { padding: 10px; min-height: 170px; }
        .wan-slide-nav { height: 36px; padding: 0 12px; font-size: 12px; }
        .wan-slide-counter { display: none; }
      }
      @media (prefers-reduced-motion: reduce) {
        .wan-m-flow, .wan-m-pulse, .wan-m-vib, .wan-m-drift, .wan-m-float, .wan-m-orbit, .wan-m-spin, .wan-slide { animation: none !important; }
      }
    `;
    document.head.appendChild(st);
  }

  function init() {
    const scriptTag = document.currentScript || document.querySelector("script[data-modul]");
    const key = scriptTag ? scriptTag.getAttribute("data-modul") : "";
    const data = MATERI_DATA[key];
    if (!data) return;
    injectMateriDefs();
    injectStyles();

    const helpBtn = document.getElementById("btn-help");
    if (!helpBtn || !helpBtn.parentNode) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btn-materi";
    btn.className = "wan-materi-btn";
    btn.title = "Baca Materi & Kesimpulan";
    btn.setAttribute("aria-label", "Baca Materi dan Kesimpulan");
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;flex-shrink:0;"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" fill="#38BDF8" fill-opacity="0.22"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" fill="#F59E0B" fill-opacity="0.2"/></svg><span class="wan-materi-btn-label">Materi</span>`;
    helpBtn.parentNode.insertBefore(btn, helpBtn);

    // Susun 7 slide terstruktur — SETIAP slide wajib memiliki visualisasi SVG yang relevan
    const svList = SLIDE_VISUALS[key] || [];
    const exSvg = `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="16" width="332" height="168" rx="16" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.6"/>
      <text x="180" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">CONTOH NYATA DI SEKITAR KITA</text>
      <g transform="translate(36,64)">
        <rect width="84" height="92" rx="12" fill="#fff" stroke="#f59e0b" stroke-width="1.8"/>
        <circle cx="42" cy="36" r="16" fill="url(#wm-gold)" stroke="#b45309" stroke-width="2" class="wan-m-pulse"/>
        <text x="42" y="41" text-anchor="middle" font-size="14" font-weight="800" fill="#78350f">1</text>
        <text x="42" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Di Rumah</text>
      </g>
      <g transform="translate(138,64)">
        <rect width="84" height="92" rx="12" fill="#fff" stroke="#0d9488" stroke-width="1.8"/>
        <circle cx="42" cy="36" r="16" fill="url(#wm-pteal)" stroke="#0f766e" stroke-width="2" class="wan-m-pulse"/>
        <text x="42" y="41" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">2</text>
        <text x="42" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#115e59">Di Sekolah</text>
      </g>
      <g transform="translate(240,64)">
        <rect width="84" height="92" rx="12" fill="#fff" stroke="#0e3f82" stroke-width="1.8"/>
        <circle cx="42" cy="36" r="16" fill="url(#wm-bat)" stroke="#0a2f66" stroke-width="2" class="wan-m-pulse"/>
        <text x="42" y="41" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">3</text>
        <text x="42" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#0e3f82">Sehari-hari</text>
      </g>
    </svg>`;
    const concSvg = `<svg class="wan-m-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="16" width="332" height="168" rx="16" fill="#ecfdf5" stroke="#34d399" stroke-width="1.8"/>
      <circle cx="180" cy="76" r="36" fill="url(#wm-pteal)" class="wan-m-pulse" filter="url(#wm-sh)"/><ellipse cx="168" cy="58" rx="12" ry="6" transform="rotate(-25 168 58)" fill="#fff" opacity="0.35"/>
      <path d="M163 76 L175 88 L199 63" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="180" y="138" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">Ringkasan Utama Siap Diingat!</text>
      <text x="180" y="159" text-anchor="middle" font-size="11" font-weight="600" fill="#047857">Lanjutkan ke Simulasi, Misi, atau Kuis Interaktif</text>
    </svg>`;

    const slides = [
      {
        badge: "Tujuan Belajar",
        badgeCls: "is-goal",
        heading: "Apa yang Akan Kamu Pelajari?",
        visual: DIAGRAMS[key] ? DIAGRAMS[key].svg : concSvg,
        cap: DIAGRAMS[key] ? DIAGRAMS[key].caption : data.title,
        content: `<div class="wan-slide-text">${data.goal}</div>`
      },
      ...data.sections.map((s, idx) => ({
        badge: `Materi Inti ${idx + 1}`,
        badgeCls: "",
        heading: s.heading,
        visual: (svList[idx] && svList[idx].svg) || (DIAGRAMS[key] ? DIAGRAMS[key].svg : concSvg),
        cap: (svList[idx] && svList[idx].cap) || s.heading,
        content: `<div class="wan-slide-text">${s.body}</div>`
      })),
      {
        badge: "Contoh Nyata",
        badgeCls: "is-ex",
        heading: "Contoh di Sekitar Kita",
        visual: exSvg,
        cap: "Temukan penerapan konsep ini di rumah, sekolah, dan kegiatan sehari-hari",
        content: `<ul class="wan-slide-ex-list">${data.examples.map((x, i) => `<li><span class="wan-slide-ex-num">${i + 1}</span><span>${x}</span></li>`).join("")}</ul>`
      },
      {
        badge: "Kesimpulan",
        badgeCls: "is-conc",
        heading: "Kesimpulan yang Perlu Diingat",
        visual: concSvg,
        cap: "Gunakan tombol Selesai untuk kembali mencoba simulasi & kuis interaktif",
        content: `<div class="wan-slide-conc-box">${data.conclusion}</div>`
      }
    ];

    let slideIdx = 0;
    const backdrop = document.createElement("div");
    backdrop.id = "wan-materi-modal";
    backdrop.className = "wan-materi-backdrop is-hidden";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.innerHTML = `
      <div class="wan-materi-card">
        <div class="wan-materi-bar"></div>
        <div class="wan-materi-head">
          <div style="min-width:0;">
            <h3 class="wan-materi-title">${data.title}</h3>
            <div class="wan-materi-meta">${data.meta}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            <span class="wan-slide-counter" id="wan-slide-counter">1 / ${slides.length}</span>
            <button type="button" class="wan-materi-close" aria-label="Tutup Materi">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="width:16px;height:16px;"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </div>
        <div class="wan-materi-progress"><div class="wan-materi-progress-fill" id="wan-slide-progress"></div></div>
        <div class="wan-materi-body" id="wan-slide-stage"></div>
        <div class="wan-materi-foot">
          <button type="button" class="wan-slide-nav" id="wan-slide-prev">← Sebelumnya</button>
          <div class="wan-slide-dots" id="wan-slide-dots" aria-label="Pilih slide materi"></div>
          <button type="button" class="wan-slide-nav is-primary" id="wan-slide-next">Berikutnya →</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const stage = backdrop.querySelector("#wan-slide-stage");
    const dotsEl = backdrop.querySelector("#wan-slide-dots");
    const prevBtn = backdrop.querySelector("#wan-slide-prev");
    const nextBtn = backdrop.querySelector("#wan-slide-next");
    const counterEl = backdrop.querySelector("#wan-slide-counter");
    const progressEl = backdrop.querySelector("#wan-slide-progress");

    function renderSlide() {
      const s = slides[slideIdx];
      stage.innerHTML = `
        <div class="wan-slide">
          <div class="wan-slide-visual">
            <div class="wan-m-svg-wrap">${s.visual}</div>
            <div class="wan-m-cap">${s.cap}</div>
          </div>
          <div class="wan-slide-panel">
            <span class="wan-slide-badge ${s.badgeCls}">${s.badge}</span>
            <h4 class="wan-slide-heading">${s.heading}</h4>
            ${s.content}
          </div>
        </div>`;
      stage.scrollTop = 0;
      counterEl.textContent = `${slideIdx + 1} / ${slides.length}`;
      progressEl.style.width = `${((slideIdx + 1) / slides.length) * 100}%`;
      prevBtn.disabled = slideIdx === 0;
      nextBtn.textContent = slideIdx === slides.length - 1 ? "Selesai ✓" : "Berikutnya →";
      dotsEl.innerHTML = slides.map((_, i) => `<button type="button" class="wan-slide-dot ${i === slideIdx ? "is-active" : ""}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>`).join("");
    }

    const goTo = (i) => { slideIdx = Math.max(0, Math.min(slides.length - 1, i)); renderSlide(); };
    const open = () => { slideIdx = 0; renderSlide(); backdrop.classList.remove("is-hidden"); };
    const close = () => backdrop.classList.add("is-hidden");

    btn.addEventListener("click", open);
    backdrop.querySelector(".wan-materi-close").addEventListener("click", close);
    prevBtn.addEventListener("click", () => goTo(slideIdx - 1));
    nextBtn.addEventListener("click", () => { if (slideIdx < slides.length - 1) goTo(slideIdx + 1); else close(); });
    dotsEl.addEventListener("click", (e) => {
      const d = e.target.closest(".wan-slide-dot");
      if (d) goTo(Number(d.dataset.slide));
    });
    backdrop.addEventListener("click", e => { if (e.target === backdrop) close(); });
    document.addEventListener("keydown", e => {
      if (backdrop.classList.contains("is-hidden")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") goTo(slideIdx + 1);
      else if (e.key === "ArrowLeft") goTo(slideIdx - 1);
    });

    // Dukungan gestur swipe kiri/kanan pada layar sentuh HP
    let touchStartX = null;
    stage.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 50) {
        if (dx < 0 && slideIdx < slides.length - 1) goTo(slideIdx + 1);
        else if (dx > 0 && slideIdx > 0) goTo(slideIdx - 1);
      }
    }, { passive: true });

    // Tombol Fullscreen seragam di header (Aturan Emas no. 21) — selalu tampil
    let fsBtn = document.getElementById("btn-fullscreen");
    const icoExpand = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>`;
    const icoExit = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;"><path d="M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3"/></svg>`;
    if (!fsBtn) {
      fsBtn = document.createElement("button");
      fsBtn.type = "button";
      fsBtn.id = "btn-fullscreen";
      fsBtn.className = "wan-materi-btn";
      fsBtn.style.padding = "0";
      fsBtn.style.width = "36px";
      fsBtn.style.background = "#ffffff";
      fsBtn.style.borderColor = "#e2e8f0";
      fsBtn.style.color = "#334155";
      fsBtn.title = "Layar Penuh";
      fsBtn.setAttribute("aria-label", "Masuk atau keluar layar penuh");
      fsBtn.innerHTML = icoExpand;
      helpBtn.parentNode.insertBefore(fsBtn, helpBtn.nextSibling);
    }
    if (key !== "listrik" && !fsBtn.dataset.wanFsBound) {
      fsBtn.dataset.wanFsBound = "1";
      const isFsActive = () => Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      const syncFs = () => {
        const isFs = isFsActive();
        fsBtn.innerHTML = isFs ? icoExit : icoExpand;
        fsBtn.title = isFs ? "Keluar Layar Penuh" : "Layar Penuh";
        fsBtn.setAttribute("aria-pressed", isFs ? "true" : "false");
      };
      fsBtn.addEventListener("click", () => {
        const el = document.documentElement;
        if (!isFsActive()) {
          const req = el.requestFullscreen || el.webkitRequestFullscreen;
          if (req) {
            const p = req.call(el);
            if (p && p.catch) p.catch(() => {});
          }
        } else {
          const ex = document.exitFullscreen || document.webkitExitFullscreen;
          if (ex) {
            const p = ex.call(document);
            if (p && p.catch) p.catch(() => {});
          }
        }
      });
      document.addEventListener("fullscreenchange", syncFs);
      document.addEventListener("webkitfullscreenchange", syncFs);
      syncFs();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
