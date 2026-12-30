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
    }
  };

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
      .wan-materi-body {
        padding: 12px 14px; overflow-y: auto; flex: 1; min-height: 0;
        display: flex; flex-direction: column; gap: 12px;
        width: 100%; box-sizing: border-box;
      }
      .wan-materi-col-left, .wan-materi-col-right {
        display: flex; flex-direction: column; gap: 10px; flex-shrink: 0;
      }
      .wan-materi-visual {
        border-radius: 16px; background: #ffffff; border: 1px solid #cbd5e1;
        padding: 12px; text-align: center; box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
        display: flex; flex-direction: column; justify-content: center; align-items: center;
      }
      .wan-m-svg { width: 100%; max-width: 100%; height: auto; max-height: 310px; display: block; margin: 0 auto; }
      .wan-m-cap { font-size: 11.5px; font-weight: 700; color: #475569; margin-top: 6px; line-height: 1.4; }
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
      .wan-materi-grid {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 10px; flex: 1;
      }
      .wan-materi-goal {
        border-radius: 14px; background: #eff6ff; border: 1px solid #bfdbfe;
        padding: 10px 14px; font-size: 12.5px; line-height: 1.5; color: #0a2f66;
      }
      .wan-materi-sec {
        border-radius: 14px; background: #ffffff; border: 1px solid #e2e8f0;
        padding: 11px 14px; font-size: 12.5px; line-height: 1.55; color: #334155;
        display: flex; flex-direction: column; justify-content: flex-start;
      }
      .wan-materi-sec h4 { margin: 0 0 4px; font-size: 13px; font-weight: 800; color: #0f172a; }
      .wan-materi-ex {
        border-radius: 14px; background: #fffbeb; border: 1px solid #fcd34d;
        padding: 10px 14px; font-size: 12px; line-height: 1.48; color: #78350f;
      }
      .wan-materi-ex ul { margin: 4px 0 0 18px; padding: 0; }
      .wan-materi-conc {
        border-radius: 14px; background: #ecfdf5; border: 2px solid #10b981;
        padding: 11px 14px; font-size: 12.5px; line-height: 1.52; color: #064e3b;
      }
      .wan-materi-foot {
        padding: 9px 18px; border-top: 1px solid #e2e8f0; background: #ffffff;
        display: flex; justify-content: flex-end; flex-shrink: 0;
      }
      .wan-materi-ok {
        height: 36px; padding: 0 22px; border-radius: 12px; border: none;
        background: #0e3f82; color: #fff; font-size: 12.5px; font-weight: 800; cursor: pointer;
      }
      .wan-materi-ok:hover { background: #0a2f66; }
      @media (min-width: 980px) {
        .wan-materi-body {
          padding: 12px 18px;
          display: grid;
          grid-template-columns: minmax(360px, 43%) 1fr;
          align-items: stretch;
          align-content: stretch;
        }
        .wan-materi-col-left, .wan-materi-col-right { min-height: 0; flex-shrink: 1; }
        .wan-materi-visual { flex: 1 1 auto; }
        .wan-materi-grid { grid-template-columns: repeat(2, 1fr); }
      }
      @media (min-width: 1360px) {
        .wan-materi-sec, .wan-materi-goal, .wan-materi-conc { font-size: 13px; line-height: 1.58; }
        .wan-materi-ex { font-size: 12.5px; }
        .wan-materi-sec h4 { font-size: 13.5px; }
      }
      @media (max-width: 639px) {
        .wan-materi-btn-label { display: none; }
        .wan-materi-btn { padding: 0; width: 34px; height: 34px; border-radius: 10px; }
      }
      @media (prefers-reduced-motion: reduce) {
        .wan-m-flow, .wan-m-pulse, .wan-m-vib, .wan-m-drift, .wan-m-float, .wan-m-orbit { animation: none !important; }
      }
    `;
    document.head.appendChild(st);
  }

  function init() {
    const scriptTag = document.currentScript || document.querySelector("script[data-modul]");
    const key = scriptTag ? scriptTag.getAttribute("data-modul") : "";
    const data = MATERI_DATA[key];
    if (!data) return;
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

    const backdrop = document.createElement("div");
    backdrop.id = "wan-materi-modal";
    backdrop.className = "wan-materi-backdrop is-hidden";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.innerHTML = `
      <div class="wan-materi-card">
        <div class="wan-materi-bar"></div>
        <div class="wan-materi-head">
          <div>
            <h3 class="wan-materi-title">${data.title}</h3>
            <div class="wan-materi-meta">${data.meta}</div>
          </div>
          <button type="button" class="wan-materi-close" aria-label="Tutup Materi">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="width:16px;height:16px;"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="wan-materi-body">
          <div class="wan-materi-col-left">
            ${DIAGRAMS[key] ? `<div class="wan-materi-visual">${DIAGRAMS[key].svg}<div class="wan-m-cap">${DIAGRAMS[key].caption}</div></div>` : ""}
            <div class="wan-materi-goal"><strong>Tujuan Belajar:</strong> ${data.goal}</div>
            <div class="wan-materi-ex"><strong>Contoh di Sekitar Kita:</strong><ul>${data.examples.map(x => `<li>${x}</li>`).join("")}</ul></div>
          </div>
          <div class="wan-materi-col-right">
            <div class="wan-materi-grid">
              ${data.sections.map(s => `<div class="wan-materi-sec"><h4>${s.heading}</h4><div>${s.body}</div></div>`).join("")}
            </div>
            <div class="wan-materi-conc"><strong>Kesimpulan:</strong> ${data.conclusion}</div>
          </div>
        </div>
        <div class="wan-materi-foot">
          <button type="button" class="wan-materi-ok">Selesai Membaca</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const open = () => backdrop.classList.remove("is-hidden");
    const close = () => backdrop.classList.add("is-hidden");
    btn.addEventListener("click", open);
    backdrop.querySelector(".wan-materi-close").addEventListener("click", close);
    backdrop.querySelector(".wan-materi-ok").addEventListener("click", close);
    backdrop.addEventListener("click", e => { if (e.target === backdrop) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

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
