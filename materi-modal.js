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
      caption: "Aliran elektron terus bergerak selama rangkaian tertutup.",
      svg: `<svg viewBox="0 0 360 110" class="wan-m-svg"><rect x="44" y="24" width="272" height="62" rx="14" fill="none" stroke="#38BDF8" stroke-width="4" stroke-dasharray="9 6" class="wan-m-flow"/><rect x="26" y="40" width="38" height="30" rx="5" fill="#1E293B" stroke="#F59E0B" stroke-width="2.5"/><text x="45" y="59" text-anchor="middle" fill="#FDE68A" font-size="11" font-weight="800">+</text><circle cx="180" cy="24" r="16" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.5" class="wan-m-pulse"/><text x="180" y="28" text-anchor="middle" fill="#78350F" font-size="9" font-weight="800">Lampu</text><rect x="150" y="76" width="60" height="18" rx="9" fill="#10B981"/><text x="180" y="88" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">ON</text></svg>`
    },
    wujud: {
      caption: "Panas membuat partikel bergerak makin cepat & berjauhan.",
      svg: `<svg viewBox="0 0 360 110" class="wan-m-svg"><rect x="16" y="18" width="94" height="72" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/><text x="63" y="103" text-anchor="middle" fill="#0E3F82" font-size="11" font-weight="800">Padat</text><g class="wan-m-vib"><circle cx="42" cy="42" r="6" fill="#0284C7"/><circle cx="63" cy="42" r="6" fill="#0284C7"/><circle cx="84" cy="42" r="6" fill="#0284C7"/><circle cx="42" cy="64" r="6" fill="#0284C7"/><circle cx="63" cy="64" r="6" fill="#0284C7"/><circle cx="84" cy="64" r="6" fill="#0284C7"/></g><rect x="133" y="18" width="94" height="72" rx="12" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><text x="180" y="103" text-anchor="middle" fill="#0E3F82" font-size="11" font-weight="800">Cair</text><g class="wan-m-drift"><circle cx="155" cy="60" r="6" fill="#1D4ED8"/><circle cx="180" cy="70" r="6" fill="#1D4ED8"/><circle cx="204" cy="56" r="6" fill="#1D4ED8"/><circle cx="168" cy="44" r="6" fill="#1D4ED8"/><circle cx="195" cy="40" r="6" fill="#1D4ED8"/></g><rect x="250" y="18" width="94" height="72" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/><text x="297" y="103" text-anchor="middle" fill="#92400E" font-size="11" font-weight="800">Gas</text><g class="wan-m-float"><circle cx="272" cy="36" r="5.5" fill="#F59E0B"/><circle cx="318" cy="44" r="5.5" fill="#F59E0B"/><circle cx="288" cy="68" r="5.5" fill="#F59E0B"/><circle cx="326" cy="72" r="5.5" fill="#F59E0B"/></g></svg>`
    },
    energi: {
      caption: "Energi tidak hilang, melainkan berubah bentuk dari satu tahap ke tahap lain.",
      svg: `<svg viewBox="0 0 360 110" class="wan-m-svg"><line x1="78" y1="54" x2="282" y2="54" stroke="#38BDF8" stroke-width="6" stroke-dasharray="10 7" class="wan-m-flow"/><circle cx="62" cy="54" r="24" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.5" class="wan-m-pulse"/><text x="62" y="58" text-anchor="middle" fill="#78350F" font-size="10" font-weight="800">Cahaya</text><rect x="144" y="30" width="72" height="48" rx="12" fill="#EFF6FF" stroke="#0E3F82" stroke-width="2.5"/><text x="180" y="58" text-anchor="middle" fill="#0E3F82" font-size="10" font-weight="800">Listrik</text><circle cx="298" cy="54" r="24" fill="#D1FAE5" stroke="#059669" stroke-width="2.5" class="wan-m-pulse"/><text x="298" y="58" text-anchor="middle" fill="#064E3B" font-size="10" font-weight="800">Gerak</text></svg>`
    },
    optik: {
      caption: "Cahaya putih terurai menjadi warna pelangi saat melewati prisma kaca.",
      svg: `<svg viewBox="0 0 360 110" class="wan-m-svg"><line x1="26" y1="58" x2="152" y2="58" stroke="#FEF08A" stroke-width="5" stroke-dasharray="8 4" class="wan-m-flow"/><polygon points="180,18 224,90 136,90" fill="rgba(56,189,248,0.22)" stroke="#0284C7" stroke-width="2.5"/><line x1="205" y1="54" x2="334" y2="28" stroke="#EF4444" stroke-width="3"/><line x1="205" y1="57" x2="334" y2="44" stroke="#F97316" stroke-width="3"/><line x1="205" y1="60" x2="334" y2="60" stroke="#FACC15" stroke-width="3"/><line x1="205" y1="63" x2="334" y2="76" stroke="#10B981" stroke-width="3"/><line x1="205" y1="66" x2="334" y2="92" stroke="#3B82F6" stroke-width="3"/></svg>`
    },
    pecahan: {
      caption: "Pecahan 1/2, 2/4, dan 4/8 menempati panjang yang sama persis (50%).",
      svg: `<svg viewBox="0 0 360 110" class="wan-m-svg"><rect x="44" y="16" width="136" height="20" rx="5" fill="#0E3F82"/><rect x="180" y="16" width="136" height="20" rx="5" fill="#E2E8F0"/><text x="112" y="30" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">1/2</text><rect x="44" y="44" width="68" height="20" rx="5" fill="#2563EB"/><rect x="112" y="44" width="68" height="20" rx="5" fill="#3B82F6"/><rect x="180" y="44" width="136" height="20" rx="5" fill="#E2E8F0"/><text x="112" y="58" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">2/4</text><rect x="44" y="72" width="136" height="20" rx="5" fill="#10B981"/><rect x="180" y="72" width="136" height="20" rx="5" fill="#E2E8F0"/><text x="112" y="86" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">50% = 0,50</text><line x1="180" y1="8" x2="180" y2="100" stroke="#F59E0B" stroke-width="3" stroke-dasharray="4 3" class="wan-m-pulse"/></svg>`
    },
    planet: {
      caption: "Bumi mengelilingi Matahari (revolusi) sambil berputar pada porosnya (rotasi).",
      svg: `<svg viewBox="0 0 360 110" class="wan-m-svg"><ellipse cx="180" cy="55" rx="126" ry="38" fill="none" stroke="rgba(148,163,184,0.45)" stroke-width="2" stroke-dasharray="5 5"/><circle cx="180" cy="55" r="22" fill="#FACC15" stroke="#F59E0B" stroke-width="3" class="wan-m-pulse"/><g class="wan-m-orbit"><circle cx="298" cy="55" r="11" fill="#38BDF8" stroke="#0E3F82" stroke-width="2"/><circle cx="316" cy="49" r="4" fill="#CBD5E1"/></g></svg>`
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
        position: fixed; inset: 0; z-index: 9000;
        display: flex; align-items: stretch; justify-content: stretch; padding: 0;
        background: #f8fafc;
      }
      .wan-materi-backdrop.is-hidden { display: none; }
      .wan-materi-card {
        width: 100vw; height: 100dvh; max-width: none; max-height: none;
        background: #f8fafc; border-radius: 0; border: none;
        display: flex; flex-direction: column; overflow: hidden;
        font-family: "Inter", system-ui, sans-serif; color: #0f172a;
      }
      .wan-materi-bar { height: 5px; background: linear-gradient(90deg, #0f4593, #1d4ed8, #f59e0b); flex-shrink: 0; }
      .wan-materi-head {
        padding: 12px 20px; border-bottom: 1px solid #e2e8f0; background: #ffffff;
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
      }
      .wan-materi-title { font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 17px; font-weight: 800; margin: 0; color: #0f172a; }
      .wan-materi-meta { font-size: 11px; font-weight: 700; color: #0e3f82; margin-top: 2px; }
      .wan-materi-close {
        width: 36px; height: 36px; border-radius: 10px; border: 1px solid #cbd5e1;
        background: #fff; color: #334155; cursor: pointer; display: inline-flex;
        align-items: center; justify-content: center; flex-shrink: 0;
      }
      .wan-materi-close:hover { background: #f1f5f9; }
      .wan-materi-body {
        padding: 18px 20px 28px; overflow-y: auto; flex: 1;
        display: flex; flex-direction: column; gap: 14px;
        width: 100%; max-width: 1080px; margin: 0 auto; box-sizing: border-box;
      }
      .wan-materi-visual {
        border-radius: 18px; background: #ffffff; border: 1px solid #cbd5e1;
        padding: 14px; text-align: center; box-shadow: 0 4px 18px rgba(15, 23, 42, 0.04);
      }
      .wan-m-svg { width: 100%; max-width: 480px; height: auto; display: block; margin: 0 auto; }
      .wan-m-cap { font-size: 12px; font-weight: 700; color: #475569; margin-top: 8px; }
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
        display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px;
      }
      .wan-materi-goal {
        border-radius: 14px; background: #eff6ff; border: 1px solid #bfdbfe;
        padding: 12px 15px; font-size: 13px; line-height: 1.55; color: #0a2f66;
      }
      .wan-materi-sec {
        border-radius: 14px; background: #ffffff; border: 1px solid #e2e8f0;
        padding: 13px 15px; font-size: 13px; line-height: 1.6; color: #334155;
      }
      .wan-materi-sec h4 { margin: 0 0 4px; font-size: 13.5px; font-weight: 800; color: #0f172a; }
      .wan-materi-ex {
        border-radius: 14px; background: #fffbeb; border: 1px solid #fcd34d;
        padding: 12px 15px; font-size: 12.5px; line-height: 1.55; color: #78350f;
      }
      .wan-materi-ex ul { margin: 4px 0 0 18px; padding: 0; }
      .wan-materi-conc {
        border-radius: 14px; background: #ecfdf5; border: 2px solid #10b981;
        padding: 13px 16px; font-size: 13px; line-height: 1.6; color: #064e3b;
      }
      .wan-materi-foot {
        padding: 12px 20px; border-top: 1px solid #e2e8f0; background: #ffffff;
        display: flex; justify-content: flex-end;
      }
      .wan-materi-ok {
        height: 38px; padding: 0 22px; border-radius: 12px; border: none;
        background: #0e3f82; color: #fff; font-size: 13px; font-weight: 800; cursor: pointer;
      }
      .wan-materi-ok:hover { background: #0a2f66; }
      @media (max-width: 440px) {
        .wan-materi-btn-label { display: none; }
        .wan-materi-btn { padding: 0; width: 36px; }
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
          ${DIAGRAMS[key] ? `<div class="wan-materi-visual">${DIAGRAMS[key].svg}<div class="wan-m-cap">${DIAGRAMS[key].caption}</div></div>` : ""}
          <div class="wan-materi-goal"><strong>Tujuan Belajar:</strong> ${data.goal}</div>
          <div class="wan-materi-grid">
            ${data.sections.map(s => `<div class="wan-materi-sec"><h4>${s.heading}</h4><div>${s.body}</div></div>`).join("")}
          </div>
          <div class="wan-materi-ex"><strong>Contoh di Sekitar Kita:</strong><ul>${data.examples.map(x => `<li>${x}</li>`).join("")}</ul></div>
          <div class="wan-materi-conc"><strong>Kesimpulan:</strong> ${data.conclusion}</div>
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
