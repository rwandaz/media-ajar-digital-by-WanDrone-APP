# Katalog Media Ajar Digital SD — WanDrone APP

Acuan Capaian Pembelajaran: **Kep. Kepala BSKAP No. 046/H/KR/2025**  
Portal Live: **https://belajar.wandrone.web.id/**  
Total Katalog: **39 media** (**2 Tersedia**, **37 Segera Hadir**).

> **Catatan Pengembang:** Setiap media baru WAJIB mengikuti [AGENTS.md](../AGENTS.md) dan [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), termasuk tombol **`← Portal`** (`href="../"`) di sisi kiri header, garis aksen gradasi 4px atas, dan `favicon.svg` bersama (`../favicon.svg`).

## Ringkasan per Mata Pelajaran

| Mata Pelajaran | Total | Tersedia | Segera Hadir | Gel. 1 | Gel. 2 | Gel. 3 |
|---|---:|---:|---:|---:|---:|---:|
| IPAS | 12 | 2 | 10 | 2 | 1 | 7 |
| Matematika | 12 | 0 | 12 | 1 | 0 | 11 |
| Bahasa Indonesia | 3 | 0 | 3 | 0 | 0 | 3 |
| Pendidikan Pancasila | 3 | 0 | 3 | 0 | 0 | 3 |
| Seni Rupa | 2 | 0 | 2 | 0 | 0 | 2 |
| Seni Musik | 2 | 0 | 2 | 0 | 0 | 2 |
| Seni Tari | 1 | 0 | 1 | 0 | 1 | 0 |
| Seni Teater | 1 | 0 | 1 | 0 | 0 | 1 |
| Koding & KA | 3 | 0 | 3 | 0 | 2 | 1 |

---

## IPAS (12)

### LIVE — Simulasi Rangkaian Listrik

- **Status:** Tersedia (Live)
- **Fase:** Fase B–C
- **Elemen CP:** Pemahaman IPAS
- **Kode CP:** `CP-B/C-IPAS-01`
- **Bunyi CP:** Memahami gejala kelistrikan, rangkaian seri & paralel, perubahan energi listrik, serta benda konduktor dan isolator.
- **Folder / URL:** `Rangkaian%20Listrik/`

**Deskripsi:** Rakit kabel fisik fleksibel dengan snap magnetik, baterai & panel surya 0–24V, saklar, bohlam pijar, dinamo berputar, resistor 10Ω, benda uji konduktor/isolator, serta Voltmeter & Amperemeter digital. Lengkap Mode Lab Bebas dan 6 Tantangan Misi.

### #01 — Lab Pemanas & Pendingin Wujud Zat

- **Status:** Tersedia (Live)
- **Fase:** Fase B
- **Elemen CP:** Pemahaman IPAS
- **Kode CP:** `CP-B-IPAS-01`
- **Bunyi CP:** Menyimpulkan proses perubahan wujud zat.
- **Folder / URL:** `Perubahan%20Wujud%20Zat/`

**Deskripsi:** Simulator ruang eksperimen zat (air, lilin, cokelat, mentega, kamper, es kering). Murid meletakkan zat ke wadah di atas kompor/freezer/ruang terbuka, menggeser slider suhu (-20°C s.d. 120°C), dan melihat partikel molekul bergerak rapat/renggang/bebas 60 FPS lengkap dengan termometer digital, label proses (mencair, membeku, menguap, mengembun, menyublim, mengkristal), dan grafik suhu real-time. Dilengkapi Mode Lab Bebas dan Tantangan Misi (6 level).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html lengkap (HTML/CSS/JS, Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi interaktif "Lab Perubahan Wujud Zat" untuk murid SD Fase B. Desain modern ceria palet sky-500, amber-500, emerald-500, latar slate-50, responsif layar sentuh HP & desktop. Tampilkan header glassmorphism, Kotak Alat kiri (Es Batu, Air, Lilin, Cokelat, Kapur Barus, Tutup Kaca Dingin), kanvas tengah berisi wadah eksperimen + kompor/pendingin dengan slider suhu (-20°C sampai 120°C), termometer merkuri digital, serta jendela mikroskop zoom partikel zat padat/cair/gas bergerak real-time 60 FPS. Saat suhu berubah, tampilkan animasi mencair, membeku, menguap, mengembun (tetes air di tutup kaca), menyublim, dan mengkristal beserta badge panah "Menyerap Kalor / Melepas Kalor" dan grafik suhu live. Sediakan toggle "Lab Bebas" dan "Tantangan Misi" (6 misi seperti: "Buat es menjadi uap air lalu embunkan lagi") dengan perayaan konfeti saat lulus, tombol Reset, dan efek suara Web Audio halus opsional. Tanpa backend dan tanpa data pribadi murid.
```

</details>

### #02 — Rantai Mesin Perubahan Energi

- **Status:** Segera Hadir (Gelombang 1)
- **Fase:** Fase B
- **Elemen CP:** Pemahaman IPAS
- **Kode CP:** `CP-B-IPAS-01`
- **Bunyi CP:** Menjelaskan sumber dan bentuk energi, serta proses perubahan bentuk energi dalam kehidupan sehari-hari.

**Deskripsi:** Mirip Simulasi Rangkaian Listrik: murid merangkai Sumber Energi → Konverter → Output dengan snap magnetik (contoh: Matahari → Panel Surya → Lampu; Angin → Kincir → Generator → Kipas; Makanan → Sepeda → Dinamo → Bohlam; Air Terjun → Turbin → TV). Setiap blok menampilkan batang energi berwarna (kimia, gerak, cahaya, panas, listrik, bunyi) yang mengalir dan berubah warna saat berpindah blok.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Rantai Perubahan Energi" untuk murid SD Fase B. Desain ceria ala Ayo Praktekin (sky, amber, emerald, slate). Ada Kotak Alat 3 kelompok yang bisa di-drag & snap magnetik di kanvas: (1) Sumber: Matahari, Angin, Air Mengalir, Orang Bersepeda, Baterai, Api; (2) Pengubah: Panel Surya, Kincir Angin, Turbin Air, Dinamo, Kompor; (3) Hasil: Bohlam, Kipas, Setrika, Radio, Pemanggang. Saat dirangkai valid, animasikan aliran bola-bola energi berwarna sesuai bentuknya (kuning=cahaya, merah=panas, biru=listrik, hijau=gerak, ungu=bunyi, oranye=kimia) dengan kecepatan mengikuti intensitas input (slider kecepatan angin/cahaya matahari/arus air). Sertakan label otomatis rantai perubahan energi (mis. "Gerak → Listrik → Cahaya + Panas"), mode "Lab Bebas" dan "Tantangan Misi" (6 misi), tombol Hapus/Reset, dan dukungan penuh sentuh HP.
```

</details>

### #03 — Arena Laboratorium Gaya & Gerak

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase B
- **Elemen CP:** Pemahaman IPAS
- **Kode CP:** `CP-B-IPAS-01`
- **Bunyi CP:** Membedakan jenis gaya dan pengaruhnya terhadap arah, gerak, dan bentuk benda.

**Deskripsi:** Lintasan fisika 2D interaktif dengan 4 stasiun mini: (1) Tarik-Dorong & Gesek (dorong kotak di es, kayu, karpet, aspal dengan vektor panah gaya Newton), (2) Magnet (geser dua magnet batang N/S tarik-menarik & tolak-menolak + uji benda logam/kayu), (3) Pegas/Elastis (ketapel/pegas tarik), (4) Gravitasi (jatuhkan bola/bulu di udara vs hampa).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Arena Gaya & Gerak" untuk murid SD Fase B. Responsif HP & desktop. Buat 4 tab eksperimen: (1) Dorong & Gaya Gesek (slider gaya dorong, pilih lantai Es/Keramik/Kayu/Karpet, tampilkan panah gaya dorong vs gesek dan kecepatan balok), (2) Magnet (drag dua magnet N/S yang otomatis tarik-menolak beserta garis medan magnet halus + benda uji Paku, Koin, Karet, Kayu), (3) Gaya Pegas & Ubah Bentuk (tekan plastisin/tarik karet untuk melihat perubahan bentuk permanen vs sementara), (4) Gravitasi (jatuhkan bola besi, kertas, bulu dalam tabung udara vs ruang hampa). Tambahkan tab "Tantangan Misi" (6 soal praktek interaktif), reset per stasiun, dan efek konfeti saat misi selesai. Tanpa backend.
```

</details>

### #04 — Terarium Siklus Hidup & Pulau Hijau

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase B
- **Elemen CP:** Pemahaman IPAS
- **Kode CP:** `CP-B-IPAS-01`
- **Bunyi CP:** Menganalisis siklus hidup makhluk hidup dan upaya pelestariannya; solusi pelestarian SDA sebagai mitigasi perubahan iklim.

**Deskripsi:** Dua modul terhubung: (1) Roda Siklus Hidup drag-and-drop (kupu-kupu, katak, belalang, nyamuk, ayam, tanaman kacang) yang langsung hidup beranimasi bila urutannya benar; (2) Simulator Pulau Hijau: murid menambah/mengurangi pohon, kendaraan, pabrik, panel surya, dan pemilahan sampah sambil memantau meteran Suhu Bumi, Kualitas Udara, dan Ketersediaan Air.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Siklus Hidup & Pulau Hijau" untuk murid SD Fase B. Sediakan 2 tab utama: (1) "Roda Siklus Hidup" — murid menyusun kartu tahapan makhluk hidup (Kupu-kupu, Katak, Belalang, Ayam, Tanaman Kacang) pada lintasan melingkar dengan snap magnetik, membedakan metamorfosis sempurna vs tidak sempurna; saat benar, ikon beranimasi hidup dan narasi muncul; (2) "Pulau Hijau Lestari" — kanvas pulau 2D interaktif dengan tombol tanam pohon, pasang panel surya, bank sampah, versus bangun pabrik/mobil berlebih, menampilkan indikator real-time Suhu (°C), Udara Bersih (%), dan Kesehatan Alam serta perubahan visual langit cerah/berkabut. Tambahkan mode "Tantangan Misi" (6 level penyelamatan bumi), responsif layar sentuh.
```

</details>

### #05 — Explorer Interaktif Pancaindra

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase B
- **Elemen CP:** Pemahaman IPAS
- **Kode CP:** `CP-B-IPAS-01`
- **Bunyi CP:** Menjelaskan bentuk dan fungsi pancaindra.

**Deskripsi:** Murid memilih salah satu dari 5 indra (Mata, Telinga, Hidung, Lidah, Kulit), melakukan simulasi rangsangan langsung (mis. atur terang/gelap pada mata melihat pupil membesar/mengecil; sentuh es/air hangat pada kulit; dekatkan suara keras/pelan pada telinga), dan memasangkan bagian organ dengan fungsinya.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa media interaktif "Explorer Pancaindra" untuk murid SD Fase B. Buat 5 tab organ dengan ilustrasi SVG interaktif: Mata (slider cahaya membuat pupil membesar/mengecil + arah fokus lensa), Telinga (slider volume & frekuensi membuat gendang telinga bergetar cepat/lambat), Hidung (uji partikel aroma menuju reseptor), Lidah (klik area/uji rasa manis, asin, asam, pahit), dan Kulit (drag benda panas/dingin/halus/kasar memicu sinyal saraf ke otak). Sertakan mode kuis drag-and-drop "Pasangkan Bagian & Cara Merawat Indra" dengan skor, bintang, dan responsif HP.
```

</details>

### #06 — Peta Bentang Alam & Pasar Pintar

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase B
- **Elemen CP:** Pemahaman IPAS
- **Kode CP:** `CP-B-IPAS-01`
- **Bunyi CP:** Mengenali letak kabupaten/kota & provinsi via peta digital; ragam bentang alam & profesi; nilai mata uang & mengelola keuangan bijak.

**Deskripsi:** Gabungan 2 wahana: (1) Peta Bentang Alam (pantai, dataran rendah, perbukitan, pegunungan, sungai) di mana murid menyeret ikon profesi, rumah adat, dan komoditas ke wilayah yang cocok; (2) Simulasi Pasar Pintar & Celengan: murid diberi uang saku virtual, berbelanja kebutuhan vs keinginan menggunakan pecahan Rupiah visual, menghitung kembalian, dan menyisihkan tabungan.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Bentang Alam & Pasar Pintar" untuk murid SD Fase B. Tab 1 "Peta Bentang Alam": kanvas ilustrasi lanskap dari Pantai → Dataran Rendah → Bukit → Pegunungan dengan zona snap; murid menyeret kartu profesi (nelayan, petani padi, peternak, pemetik teh, penambang pasir, pemandu wisata), flora, dan produk khas ke tempat tepat. Tab 2 "Pasar Pintar & Uangku": rak barang berlabel "Kebutuhan" dan "Keinginan", dompet uang Rupiah bergambar (Rp1.000 s.d. Rp100.000), murid menarik uang ke kasir untuk membayar pas/menerima kembalian, lalu membagi sisa ke toples "Tabungan", "Jajan", dan "Berbagi". Sertakan 6 Tantangan Misi dan dukungan sentuh HP.
```

</details>

### #07 — Lab Optik & Akustik SD

- **Status:** Segera Hadir (Gelombang 1)
- **Fase:** Fase C
- **Elemen CP:** Pemahaman IPAS
- **Kode CP:** `CP-C-IPAS-01`
- **Bunyi CP:** Menjelaskan fenomena gelombang bunyi dan cahaya dalam kehidupan sehari-hari.

**Deskripsi:** Mirip Circuit Construction Kit, namun untuk cahaya & bunyi: murid menyeret Senter Laser, Cermin Datar/Cembung/Cekung, Prisma, Lensa, Kaca Bening/Buram/Tembok, lalu melihat berkas cahaya memantul, membias menjadi pelangi, atau terhalang membentuk bayangan real-time. Di tab Bunyi, murid memukul garpu tala/mengatur slider frekuensi & amplitudo untuk melihat gelombang longitudinal udara & tinggi/rendahnya nada.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Lab Optik & Akustik" untuk murid SD Fase C dengan fisika ray-casting 2D 60 FPS di HTML5 Canvas. Tab 1 "Lab Cahaya": Kotak Alat berisi Senter/Laser (bisa diputar), Cermin Datar, Cermin Cekung, Cermin Cembung, Prisma (mengurai cahaya putih menjadi spektrum pelangi), Lensa Cembung/Cekung, Benda Bening/Buram/Gelap (menghasilkan bayangan). Garis sinar cahaya langsung terhitung memantul/membias real-time. Tab 2 "Lab Bunyi": slider Frekuensi (Hz) & Amplitudo + toggle Medium (Udara/Air/Besi/Ruang Hampa) lengkap visualisasi partikel bergetar, grafik gelombang, dan nada audio Web Audio API opsional. Sertakan 6 Tantangan Misi (mis. "Pantulkan sinar mengenai target bintang lewat 2 cermin!"), zoom/reset, responsif sentuh HP.
```

</details>

### #08 — Planetarium & Simulator Rotasi–Revolusi

- **Status:** Segera Hadir (Gelombang 2)
- **Fase:** Fase C
- **Elemen CP:** Pemahaman IPAS
- **Kode CP:** `CP-C-IPAS-01`
- **Bunyi CP:** Menjelaskan sistem tata surya, serta kaitannya dengan rotasi dan revolusi bumi.

**Deskripsi:** Simulasi Tata Surya interaktif 60 FPS (skala nyaman dilihat SD): murid menekan planet untuk melihat info orbit, suhu, satelit; mengubah kecepatan waktu; masuk ke mode Siang-Malam & Musim (terlihat sumbu miring 23,5°, titik kota Indonesia bergerak antara zona terang-gelap), serta mode Fase Bulan & Gerhana (Matahari–Bumi–Bulan sejajar).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Planetarium & Gerak Bumi" untuk murid SD Fase C dengan tema malam luar angkasa elegan namun ramah anak. Buat 3 tab interaktif: (1) "Tata Surya": 8 planet mengorbit Matahari di Canvas 60 FPS dengan kontrol Play/Pause, slider kecepatan, zoom, klik planet untuk kartu fakta (urutan, diameter relatif, kala rotasi/revolusi, ciri khas); (2) "Rotasi & Revolusi Bumi": perlihatkan bumi miring 23,5° berputar dengan pin "Indonesia" untuk menjelaskan siang-malam, perbedaan waktu, dan pergantian musim; (3) "Fase Bulan & Gerhana": slider posisi Bulan mengelilingi Bumi menampilkan tampilan Bulan dari Bumi secara live + otomatis mendeteksi Gerhana Matahari dan Gerhana Bulan. Sertakan 6 Tantangan Misi, responsif layar sentuh HP.
```

</details>

### #09 — Simulator Organ Tubuh: Napas, Cerna & Darah

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase C
- **Elemen CP:** Pemahaman IPAS
- **Kode CP:** `CP-C-IPAS-01`
- **Bunyi CP:** Merefleksikan sistem organ tubuh manusia yang dikaitkan dengan cara menjaga kesehatan tubuhnya.

**Deskripsi:** Simulasi animasi aliran nyata di dalam tubuh manusia: (1) Pernapasan (drag diafragma turun-naik melihat paru mengembang/mengempis, bandingkan udara bersih vs asap rokok), (2) Pencernaan (ikuti perjalanan sepotong roti dari mulut ke usus besar), (3) Peredaran Darah (pompa jantung + slider olahraga/istirahat memengaruhi detak BPM dan aliran darah kaya O₂ vs CO₂).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Sistem Organ Tubuh Interaktif" untuk murid SD Fase C. Buat 3 tab SVG/Canvas beranimasi 60 FPS: (1) "Sistem Pernapasan": tombol/slider Tarik & Hembus Napas menggerakkan otot diafragma & ukuran paru-paru + toggle "Udara Bersih" vs "Polusi/Asap" memperlihatkan dampak kesehatan; (2) "Sistem Pencernaan": animasi bolus makanan bergerak melalui Mulut → Kerongkongan → Lambung → Usus Halus → Usus Besar dengan kartu penjelasan tiap klik organ; (3) "Peredaran Darah": animasi sel darah merah (kaya O₂) & biru (CO₂) melewati Jantung-Paru-Tubuh dengan pilihan aktivitas Tidur/Jalan/Lari yang mengubah kecepatan detak jantung (BPM). Sertakan mini kuis "Pilih Kebiasaan Sehat" (6 misi) dan responsif HP.
```

</details>

### #10 — Simulator Jaring-Jaring Makanan & Ekosistem

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase C
- **Elemen CP:** Pemahaman IPAS
- **Kode CP:** `CP-C-IPAS-01`
- **Bunyi CP:** Menganalisis hubungan antar komponen biotik dan abiotik, serta pengaruhnya terhadap ekosistem.

**Deskripsi:** Murid menyusun rantai/jaring makanan (sawah, hutan, laut) dengan menarik panah energi dari produsen → konsumen I–III → pengurai, lalu masuk ke mode Simulasi Populasi: murid mengubah jumlah predator/hama/air/cahaya dan melihat grafik populasi berubah secara dinamis (mis. ular habis → tikus meledak → padi habis!).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Lab Ekosistem & Jaring Makanan" untuk murid SD Fase C. Pilih 3 bioma (Sawah, Hutan, Laut). Mode 1 "Rakit Jaring Makanan": seret kartu organisme (mis. Padi, Belalang, Tikus, Katak, Ular, Elang, Jamur) dan hubungkan dengan garis panah magnetik "dimakan oleh". Mode 2 "Simulasi Keseimbangan": slider jumlah faktor Biotik & Abiotik (air, cahaya matahari, populasi predator/hama) yang secara live menggerakkan grafik garis populasi dan animasi ikon organisme di kanvas (menunjukkan ledakan hama atau kelaparan jika tidak seimbang). Sertakan 6 Tantangan Misi penyelamatan ekosistem dan responsif sentuh HP.
```

</details>

### #11 — Rumah Hemat Energi & Pembangkit Hijau

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase C
- **Elemen CP:** Pemahaman IPAS
- **Kode CP:** `CP-C-IPAS-01`
- **Bunyi CP:** Menghasilkan upaya penghematan energi dan pemanfaatan sumber energi alternatif; serta keterampilan proses ilmiah (CP-B-IPAS-02 & CP-C-IPAS-02).

**Deskripsi:** Murid mengelola sebuah Rumah Pintar dengan saklar lampu, AC, kulkas, TV, mesin cuci, serta memasang panel surya/kincir angin/biogas. Meteran Watt, Tagihan Rupiah/Bulan, dan Emisi CO₂ berhitung real-time (lengkap slider jam pagi-siang-malam). Termasuk panel Catatan Penyelidikan (Hipotesis → Tabel Data → Grafik Otomatis → Kesimpulan) yang melatih Keterampilan Proses IPAS.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Rumah Hemat Energi & Pembangkit Hijau" untuk murid SD Fase C. Tampilkan rumah 2 lantai interaktif dengan ruangan berisi lampu pijar/LED, kipas/AC, kulkas, TV, dan pompa air yang bisa dinyalakan/dimatikan, ditambah slider waktu (Pagi/Siang/Sore/Malam) & cuaca (Cerah/Berawan/Berangin). Kotak Alat energi alternatif: Panel Surya, Kincir Angin, Biogas, Baterai Penyimpan. Tampilkan dashboard live: Pemakaian Daya (Watt), Energi Hijau (%), Estimasi Tagihan Listrik (Rp/bulan), dan Jejak Karbon (CO₂). Sertakan tab "Buku Penyelidikan" agar murid bisa mencatat hipotesis, mengambil 4 titik data simulasi menjadi tabel & grafik batang otomatis, lalu menyimpulkan. Tambahkan 6 Tantangan Misi hemat energi, responsif HP.
```

</details>

## Matematika (12)

### #12 — Papan Balok Puluhan & Kue Pecahan

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase A
- **Elemen CP:** Bilangan
- **Kode CP:** `CP-A-MTK-01`
- **Bunyi CP:** Intuisi bilangan cacah s.d. 100, nilai tempat, penjumlahan/pengurangan benda konkret s.d. 20, pecahan setengah & seperempat.

**Deskripsi:** Kanvas meja belajar kayu berisi blok satuan/puluhan magnetik: 10 balok satuan otomatis melebur/snap menjadi 1 batang puluhan (dan sebaliknya bisa dipecah!). Tersedia tab Pecahan Kue memotong pizza/kue bulat menjadi ½ dan ¼ dengan pisau virtual.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa media interaktif "Papan Balok Nilai Tempat & Pecahan Mini" untuk murid SD Fase A. Tab 1 "Nilai Tempat (1–100)": dua kolom besar "Puluhan" dan "Satuan"; murid drag kubus satuan (1) dan batang puluhan (10), saat terkumpul 10 satuan muncul tombol ajaib "Gabung Jadi 1 Puluhan" beranimasi, serta tombol "Pecah 1 Puluhan"; tampilkan angka besar & cara bacanya secara live. Tab 2 "Hitung Benda (s.d. 20)": keranjang apel/bintang drag untuk tambah & kurang. Tab 3 "Bagi Kue Adil": kue bulat & persegi dengan pisau virtual untuk membagi 2 (½) dan 4 (¼) bagian sama besar. Sertakan 6 Tantangan Misi ramah anak, audio ceria opsional, dan 100% ramah layar sentuh HP.
```

</details>

### #13 — Timbangan Sama Dengan & Mesin Pola

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase A
- **Elemen CP:** Aljabar
- **Kode CP:** `CP-A-MTK-02`
- **Bunyi CP:** Makna simbol "=" dalam penjumlahan/pengurangan s.d. 20 dan pola bukan bilangan (gambar, warna, bunyi).

**Deskripsi:** Neraca jungkat-jungkit fisika: tanda = hanya muncul hijau jika lengan kiri dan kanan benar-benar seimbang! Murid menaruh kubus angka di kedua sisi. Tab kedua berupa Mesin Pola Kereta (merah-biru-segitiga-?) yang juga bisa memainkan pola bunyi (tek-ting-tek-?).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Timbangan Sama Dengan & Mesin Pola" untuk murid SD Fase A. Tab 1 "Timbangan '='": animasi neraca fisika miring sesuai berat total kiri vs kanan; murid drag kelereng/balok angka (1–10) ke dua mangkuk hingga seimbang dan simbol '=' menyala hijau disertai kalimat matematika otomatis (mis. 5 + 3 = 6 + 2). Tab 2 "Kereta Pola": gerbong berisi pola warna, bentuk geometri, atau nada bunyi (Web Audio); murid menyeret gerbong jawaban yang tepat untuk melanjutkan pola (AB, AAB, ABC, ABB). Sertakan Mode Lab Bebas (membuat pola sendiri) & 6 Tantangan Misi berhadiah konfeti, responsif HP.
```

</details>

### #14 — Meja Ukur Satuan Tidak Baku & Timbangan

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase A
- **Elemen CP:** Pengukuran
- **Kode CP:** `CP-A-MTK-03`
- **Bunyi CP:** Membandingkan panjang, berat, durasi waktu; mengukur dengan satuan tidak baku.

**Deskripsi:** Meja ukur interaktif: murid mengukur pensil/buku/sepatu menggunakan klip kertas, korek api, jengkal, atau sedotan berjajar snap ujung ke ujung; membandingkan berat buah di timbangan gantung; dan membandingkan durasi waktu (cepat vs lambat) dengan timer pasir animasi.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Meja Ukur Ajaib" untuk murid SD Fase A. Tab 1 "Ukur Panjang": pilih objek (pensil, buku, sisir, botol) lalu drag alat satuan tidak baku (klip kertas, penghapus, korek api, pensil warna) yang saling snap lurus di bawah objek dan otomatis menghitung jumlahnya (mengajarkan mengapa hasilnya berbeda jika alat ukur berbeda). Tab 2 "Bandingkan Berat": timbangan dua lengan untuk meletakkan buah/benda guna mengurutkan dari paling ringan ke berat. Tab 3 "Waktu Sebentar vs Lama": jam pasir animasi untuk membandingkan durasi 2 kegiatan. Sertakan 6 Tantangan Misi dan dukungan penuh sentuh HP.
```

</details>

### #15 — Tangram Pintar & Peta Posisi Kamar

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase A
- **Elemen CP:** Geometri
- **Kode CP:** `CP-A-MTK-04`
- **Bunyi CP:** Bangun datar & bangun ruang, komposisi/dekomposisi, posisi benda (kanan, kiri, atas, bawah, depan, belakang).

**Deskripsi:** Studio papan magnet berisi segitiga, segiempat, lingkaran untuk digeser/diputar/digabung menjadi bentuk rumah, kapal, roket (atau dipecah balik); plus tab Detektif Posisi berupa kamar 2D di mana murid meletakkan kucing/bola/buku sesuai instruksi posisi spasial.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa media interaktif "Tangram Pintar & Peta Posisi" untuk murid SD Fase A. Tab 1 "Susun Bangun Datar": kanvas snap magnetik dengan potongan segitiga, persegi, persegi panjang, lingkaran yang bisa di-drag & diputar 45°; ada Mode Siluet (susun menjadi Rumah, Perahu, Ikan, Roket) & Mode Bebas. Tab 2 "Kenali Bangun Ruang": putar balok, kubus, kerucut, bola sederhana di kanvas untuk melihat sisi/sudut/bisa menggelinding atau tidak. Tab 3 "Posisi Benda": kamar interaktif untuk menempatkan boneka, bola, tas di kanan/kiri/atas/bawah/depan/belakang meja sesuai tantangan misi. Responsif layar sentuh HP.
```

</details>

### #16 — Papan Sortir, Turus & Piktogram

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase A
- **Elemen CP:** Analisis Data
- **Kode CP:** `CP-A-MTK-05`
- **Bunyi CP:** Mengurutkan, menyortir, mengelompokkan, menyajikan data dengan turus & piktogram (maks. 4 kategori).

**Deskripsi:** Tumpukan mainan/buah acak (maks. 4 jenis) yang diseret murid ke 4 kotak sortir; setiap benda masuk ke kotak otomatis menuliskan goresan turus (4 garis tegak + 1 coret miring) dan menumpuk ikon piktogram yang bisa langsung dibandingkan paling banyak/sedikit.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Sortir Data, Turus & Piktogram" untuk murid SD Fase A. Sediakan tema acak (Buah di Pasar, Hewan Peliharaan, Mainan Kelas, Transportasi). Murid menyeret benda acak ke 4 keranjang kategori; otomatis muncul tabel Turus dengan coretan miring per kelipatan 5 serta grafik Piktogram berderet real-time. Sediakan slider "Acak Data Baru" dan panel pertanyaan otomatis ("Mana paling banyak?", "Berapa selisihnya?") serta 6 Tantangan Misi. Desain cerah ramah anak, responsif HP.
```

</details>

### #17 — Lab Pecahan Senilai, Desimal & Persen

- **Status:** Segera Hadir (Gelombang 1)
- **Fase:** Fase B
- **Elemen CP:** Bilangan
- **Kode CP:** `CP-B-MTK-01`
- **Bunyi CP:** Bilangan s.d. 10.000, operasi hitung, kelipatan & faktor, pecahan senilai, desimal & persen.

**Deskripsi:** Papan batang pecahan (Fraction Bars) + lingkaran + kotak 100 (Grid Persen) yang terhubung real-time: saat murid mewarnai 1/2, otomatis sejajar garis vertikal ke 2/4, 3/6, 4/8, 0,5, dan 50%! Ada juga mode visual susun array untuk perkalian, pembagian, kelipatan & faktor.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Lab Pecahan Senilai, Desimal & Persen" untuk murid SD Fase B. Tab 1 "Pita Pecahan Senilai": tumpukan pita dari 1/1 s.d. 1/12 yang bisa diklik per kotak untuk diwarnai + penggaris garis vertikal transparan untuk menemukan pecahan yang sama panjang, langsung menampilkan bentuk desimal & persen di kotak 10×10 (100 petak). Tab 2 "Kotak Array Faktor & Kelipatan": slider angka 1–36 membentuk persegi panjang titik-titik untuk menemukan semua pasangan faktornya dan loncatan kelipatan di garis bilangan. Sertakan Mode Lab Bebas & 6 Tantangan Misi, responsif HP.
```

</details>

### #18 — Mesin Kotak Misteri & Jembatan Pola

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase B
- **Elemen CP:** Aljabar
- **Kode CP:** `CP-B-MTK-02`
- **Bunyi CP:** Nilai tak diketahui dalam kalimat matematika (± s.d. 100) & pola bilangan membesar/mengecil.

**Deskripsi:** Tampilan mesin pabrik kartun: angka masuk → Kotak Misteri (± ?) → angka keluar; murid menguji/menebak nilai kotak misteri dan memverifikasinya di pita lompatan bilangan. Tab kedua berupa jembatan batu bernomor dengan celah kosong untuk pola membesar/mengecil.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Mesin Kotak Misteri & Jembatan Pola" untuk murid SD Fase B. Tab 1 "Tebak Kotak Misteri": tampilkan persamaan seperti 34 + [?] = 72 atau [?] - 19 = 28 dilengkapi timbangan & garis bilangan interaktif untuk menguji angka tebakan (naik/turun ±1, ±5, ±10) sampai akurat. Tab 2 "Jembatan Pola Bilangan": murid melihat barisan batu angka membesar/mengecil (penjumlahan/pengurangan tetap), menarik blok aturan "+6" atau "-4", lalu mengisi batu yang hilang agar karakter bisa menyeberang. Sertakan generator soal acak & 6 Tantangan Misi, responsif HP.
```

</details>

### #19 — Tangga Konversi & Ubin Luas/Volume

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase B
- **Elemen CP:** Pengukuran
- **Kode CP:** `CP-B-MTK-03`
- **Bunyi CP:** Satuan baku cm-m, g-kg, serta estimasi & ukur luas/volume satuan tidak baku/baku.

**Deskripsi:** Tampilan Tangga Satuan (km–mm, kg–g) di mana karakter melompat naik/turun sambil otomatis mengalikan/membagi 10; plus Kanvas Ubin Luas (seret persegi satuan menutup bentuk bebas) dan Wadah Kubus Volume (isi kotak transparan dengan kubus satuan).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Tangga Konversi & Lab Luas-Volume" untuk murid SD Fase B. Tab 1 "Tangga Satuan Panjang & Berat": visual tangga hidup (km-hm-dam-m-dm-cm-mm dan kg-hg-dag-g-dg-cg-mg); murid drag angka ke anak tangga dan menekan panah naik/turun melihat karakter melompat serta titik desimal/angka nol bergeser otomatis. Tab 2 "Pengubin Luas": papan petak tempat murid menggambar/mengisi poligon dengan ubin satuan (plus perbandingan estimasi vs hitungan asli). Tab 3 "Kotak Volume": isi wadah balok transparan dengan kubus satuan 1×1×1 lapis demi lapis sambil menghitung jumlahnya. Sertakan 6 Tantangan Misi, responsif HP.
```

</details>

### #20 — Papan Geoboard Karet Digital

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase B
- **Elemen CP:** Geometri
- **Kode CP:** `CP-B-MTK-04`
- **Bunyi CP:** Ciri bangun datar, komposisi & dekomposisi dengan lebih dari satu cara.

**Deskripsi:** Papan paku 10×10 tempat murid menarik karet gelang warna-warni antar paku untuk membentuk segitiga, persegi, trapesium, layang-layang, segi lima, lalu otomatis mendeteksi nama bangun, jumlah sisi, titik sudut, simetri lipat, dan apakah bisa dibagi menjadi 2–3 bangun berbeda.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Papan Geoboard Karet Digital" untuk murid SD Fase B. Papan paku grid 10×10 interaktif (tarik & kaitkan karet gelang warna-warni via sentuh/mouse). Sistem otomatis mendeteksi bentuk bangun datar yang tertutup, menampilkan kartu info ciri (jumlah sisi, titik sudut, sisi sama panjang, jenis sudut). Tambahkan tombol "Gunting/Bagi Bangun" agar murid mencoba minimal 2 cara berbeda mengurai satu segiempat/segibanyak menjadi segitiga & persegi panjang. Sertakan 6 Tantangan Misi geometri dan tombol Reset/Undo, responsif HP.
```

</details>

### #21 — Studio Diagram Batang Pintar

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase B
- **Elemen CP:** Analisis Data
- **Kode CP:** `CP-B-MTK-05`
- **Bunyi CP:** Tabel, diagram gambar, piktogram, diagram batang (skala 1 satuan).

**Deskripsi:** Murid mengetik/menambah data survei kelas (mis. warna favorit, olahraga, camilan) atau mengambil preset, lalu melihat 4 tampilan sinkron seketika: Tabel, Turus, Piktogram, dan Diagram Batang (bisa di-drag langsung tinggi batangnya!).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Studio Diagram Batang & Survei Kelas" untuk murid SD Fase B. Murid bebas mengisi/mengubah hingga 6 kategori data via tombol + / - atau langsung MENARIK puncak batang pada grafik ke atas/bawah dengan mouse/jari. Sinkronkan secara real-time 4 representasi: Tabel Frekuensi, Turus, Piktogram (ikon bisa dipilih), dan Diagram Batang skala 1 satuan. Tambahkan panel otomatis "Analisis Cepat" (modus, tertinggi, terendah, total, selisih) dan 6 Tantangan Misi membaca grafik, tombol Cetak/Download gambar PNG hasil grafik (canvas toDataURL). Tanpa backend.
```

</details>

### #22 — Lab KPK–FPB, Pecahan & Racikan Rasio

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase C
- **Elemen CP:** Bilangan & Aljabar
- **Kode CP:** `CP-C-MTK-01 & 02`
- **Bunyi CP:** Operasi pecahan & desimal, KPK & FPB, masalah uang, rasio/proporsi & pola kali-bagi.

**Deskripsi:** Tiga tab terpadu: (1) Garis Lompatan KPK & FPB (dua katak melompat setiap a dan b hingga bertemu di kelipatan persekutuan terkecil, plus bagi permen ke piring untuk FPB), (2) Area Model Kali/Bagi Pecahan (arsir tumpang tindih baris × kolom), (3) Dapur Rasio (ubah jumlah porsi kue, bahan otomatis dikali/bagi proporsional).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Lab KPK-FPB, Pecahan & Rasio" untuk murid SD Fase C. Tab 1 "Lompatan KPK & Pembagi FPB": dua ikon hewan melompat pada garis bilangan 1–60 sesuai slider angka A & B hingga bertemu tepat di KPK (lampu menyala emas); plus tab mini "Bagi Sama Rata" visual piring untuk menemukan FPB. Tab 2 "Arsiran Operasi Pecahan": dua grid tumpang tindih untuk membuktikan penjumlahan, pengurangan, perkalian, dan pembagian pecahan secara visual. Tab 3 "Dapur Rasio": ubah jumlah porsi resep/gelas sirup, lihat perubahan bahan & perbandingan senilai secara otomatis. Sertakan 6 Tantangan Misi dan responsif HP.
```

</details>

### #23 — Lab Sudut, Jaring 3D & Roda Peluang

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase C
- **Elemen CP:** Pengukuran, Geometri & Peluang
- **Kode CP:** `CP-C-MTK-03 s.d. 05`
- **Bunyi CP:** Luas/keliling gabungan, busur derajat, kubus/balok & visualisasi spasial, lokasi peta berpetak, peluang percobaan acak.

**Deskripsi:** Studio lengkap Fase C dalam 4 tab: (1) Busur Derajat Virtual (drag & putar busur transparan mengukur sudut lancip/siku/tumpul/garis berpotongan), (2) Jaring-Jaring 3D Lipat (slider 0%–100% melipat jaring-jaring kubus/balok menjadi bangun ruang + lihat tampak depan/atas/samping), (3) Peta Koordinat Berpetak (cari harta karun di grid huruf-angka), (4) Simulator Peluang (putar roda warna/dadu 1–100× sekaligus melihat grafik frekuensi!).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi 4-in-1 "Lab Sudut, 3D, Peta & Peluang" untuk murid SD Fase C. Tab 1 "Busur Derajat Virtual": busur semi-transparan draggable & rotatable di atas berbagai bangun datar dan 2 garis berpotongan untuk membaca sudut lancip/siku-siku/tumpul serta hitung luas/keliling gabungan grid. Tab 2 "Lipat Jaring 3D": kanvas CSS 3D/Canvas dengan slider 0%–100% yang melipat jaring-jaring kubus & balok (termasuk deteksi jaring valid vs gagal) serta pratinjau tampak Depan, Atas, Samping dari susunan kubus. Tab 3 "Peta Harta Berpetak": sistem koordinat (A–H, 1–8) dengan tantangan klik lokasi/rute. Tab 4 "Roda & Dadu Peluang": atur warna irisan roda, klik Putar 1×/10×/100×, lihat histogram peluang real-time vs prediksi. Responsif sentuh HP.
```

</details>

## Bahasa Indonesia (3)

### #24 — Papan Suku Kata Magnetik & Buku Suara

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase A
- **Elemen CP:** Menyimak, Membaca, Berbicara & Menulis
- **Kode CP:** `CP-A-BIND-01 s.d. 04`
- **Bunyi CP:** Membaca kata sederhana fasih, menulis permulaan, memahami pesan & menceritakan kembali.

**Deskripsi:** Papan magnet warna-warni huruf & suku kata (ba-bi-bu-be-bo dst.) dengan fitur Web Speech API (membacakan bunyi suku kata & kata utuh dalam Bahasa Indonesia!), tempat murid menyusun kata dari gambar, plus papan latihan Menjiplak Huruf dengan jari di layar sentuh dan menyusun 3 panel cerita bergambar.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa media interaktif "Papan Suku Kata Magnetik & Latihan Menulis" untuk murid SD Fase A. Gunakan Web Speech API (bahasa id-ID) untuk membacakan suku kata, kata, dan kalimat sederhana. Tab 1 "Rakit Kata": kartu gambar (buku, baju, sapi, bola, meja, dll.) + ubin suku kata magnetik yang snap & berbunyi saat dirangkai. Tab 2 "Jiplak Huruf": kanvas garis putus-putus huruf besar/kecil dengan kuas jari (drag touch/mouse) dan tombol bersihkan/ganti huruf. Tab 3 "Urutkan Cerita": 3–4 kartu gambar kejadian sehari-hari yang diurutkan lalu dibacakan ulang sebagai dongeng pendek + pertanyaan pemahaman lisan. Desain ceria, tombol besar ramah anak, 100% responsif HP.
```

</details>

### #25 — Detektif Ide Pokok & Pabrik Kalimat

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase B
- **Elemen CP:** Menyimak, Membaca, Berbicara & Menulis
- **Kode CP:** `CP-B-BIND-01 s.d. 04`
- **Bunyi CP:** Ide pokok & pendukung, kosakata denotatif baru, merangkai kalimat beragam & teks sederhana.

**Deskripsi:** Permainan detektif membaca: murid diberi paragraf pendek dengan stabilo virtual (kuning = ide pokok, biru = ide pendukung, hijau = kosakata baru). Tab kedua berupa Pabrik Kalimat S-P-O-K drag-and-drop blok warna untuk menyusun kalimat efektif, lengkap detektor otomatis tanda baca/huruf kapital & pembuat paragraf singkat.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa media interaktif "Detektif Ide Pokok & Pabrik Kalimat" untuk murid SD Fase B. Tab 1 "Detektif Paragraf": sediakan 6 teks cerita/informasi SD (bisa juga dibacakan dengan Web Speech API id-ID); murid menandai kalimat menggunakan stabilo Kuning (Ide Pokok), Biru (Ide Pendukung), atau Hijau (Kosakata Baru) lalu menekan "Periksa" dengan penjelasan lembut. Tab 2 "Pabrik Kalimat S-P-O-K": kotak alat kartu Subjek (merah), Predikat (biru), Objek (hijau), Keterangan (kuning) yang di-snap ke rel kalimat + tombol "Ubah Kapital & Titik", menyusun 3 kalimat menjadi 1 paragraf. Tab 3 "Kamus Kosakata": kuis pasangan kata baru dan maknanya. Sertakan 6 Tantangan Misi, skor bintang, responsif HP.
```

</details>

### #26 — Studio Editor Teks Kreatif & Majas

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase C
- **Elemen CP:** Menyimak, Membaca, Berbicara & Menulis
- **Kode CP:** `CP-C-BIND-01 s.d. 04`
- **Bunyi CP:** Analisis teks visual/audiovisual, makna denotatif vs konotatif, kalimat kompleks kreatif & presentasi gagasan.

**Deskripsi:** Laboratorium menulis ala studio modern: (1) Lab Denotatif vs Konotatif (geser saklar kalimat dari makna lugas ke makna kiasan/majas dan lihat ilustrasi perbedaannya), (2) Perakit Kalimat Kompleks (sambungkan 2 klausa memakai kata hubung karena, sehingga, walaupun, ketika), (3) Prompter Presentasi dengan timer latihan berbicara & daftar cek intonasi.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Studio Kalimat Kompleks & Makna Kiasan" untuk murid SD Fase C. Tab 1 "Denotatif vs Konotatif": kartu kalimat dengan saklar "Lugas ↔ Kiasan" (contoh: "Tangan kanannya sakit" vs "Ia adalah tangan kanan kepala sekolah") lengkap penjelasan makna & kuis tebak jenis makna. Tab 2 "Penyambung Kalimat Kompleks": seret dua klausa sederhana dan pilih balok kata penghubung (karena, sehingga, walaupun, meskipun, ketika, agar) untuk melihat apakah hubungan sebab-akibat/pertentangan/waktu sudah logis. Tab 3 "Studio Presentasi & Teks": ruang ketik mini 1 paragraf (hitung jumlah kata, deteksi huruf kapital/tanda baca dasar) + mode Baca Cepat/Prompter dengan timer latihan presentasi 60 detik. Sertakan 6 Tantangan Misi, tanpa backend.
```

</details>

## Pendidikan Pancasila (3)

### #27 — Papan Magnet Garuda & Rumah Aturan

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase A
- **Elemen CP:** Pancasila, UUD 1945, Bhinneka & NKRI
- **Kode CP:** `CP-A-PPKN-01 s.d. 04`
- **Bunyi CP:** Bendera, lagu, simbol & sila Pancasila; aturan rumah; keberagaman diri; kerja sama lingkungan.

**Deskripsi:** Tiga wahana ramah kelas 1–2: (1) Perisai Garuda Magnetik (pasang 5 simbol emas ke perisai + bunyi sila, plus lagu Indonesia Raya instrumen Web Audio sederhana), (2) Rumah Aturan (drag situasi baik/buruk ke lampu hijau/merah), (3) Taman Teman Beragam (kenali hobi, bahasa, agama, dan kerja sama bersih-bersih).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa media interaktif "Papan Magnet Garuda & Rumah Aturan" untuk murid SD Fase A. Tab 1 "Perisai Garuda": ilustrasi SVG perisai kosong di tengah, murid menyeret 5 simbol sila (Bintang, Rantai, Pohon Beringin, Kepala Banteng, Padi & Kapas) ke ruang tepat sambil memunculkan bunyi sila & contoh perilaku di rumah (tombol suara Web Speech id-ID). Tab 2 "Rumah Aturan": sortir kartu kegiatan di rumah (merapikan mainan, tidur larut, izin orang tua, berebut mainan) ke zona "Patuh Aturan" atau "Perlu Diperbaiki". Tab 3 "Taman Keberagaman & Kerja Sama": pilih karakter teman beragam (hobi, bahasa, agama) untuk merayakan perbedaan & simulasi piket bersama. Sertakan 6 Tantangan Misi berhadiah bintang/konfeti, responsif HP.
```

</details>

### #28 — Papan Hak–Kewajiban & Peta Lingkungan

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase B
- **Elemen CP:** Pancasila, UUD 1945, Bhinneka & NKRI
- **Kode CP:** `CP-B-PPKN-01 s.d. 04`
- **Bunyi CP:** Makna sila & penerapan, aturan sekolah & hak-kewajiban, menghargai suku/budaya, peta RT–kecamatan.

**Deskripsi:** Murid memainkan Timbangan Hak vs Kewajiban (setiap kartu hak di sekolah/rumah punya pasangan kewajiban agar seimbang!), Peta Wilayah Berjenjang (zoom dari Rumah → RT → RW → Desa/Kelurahan → Kecamatan → NKRI), dan Galeri Suku & Budaya Nusantara (pilih daerah, cocokkan rumah adat/pakaian/makanan/bahasa).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa media interaktif "Hak-Kewajiban & Peta Wilayahku" untuk murid SD Fase B. Tab 1 "Timbangan Hak & Kewajiban": papan 2 kolom drag-and-drop; setiap murid menempatkan kartu Hak (mis. mendapat nilai, kelas bersih, bermain saat istirahat), mereka harus memasangkan kartu Kewajiban yang seimbang agar timbangan tetap datar! Tab 2 "Zoom Wilayah NKRI": tampilan lingkaran konsentris interaktif dengan slider dari Rumah → RT → RW → Desa/Kelurahan → Kecamatan → NKRI disertai penjelasan tugas ketua RT/RW/Lurah/Camat. Tab 3 "Pasar Budaya Nusantara": kartu drag-and-drop menghargai perbedaan suku, agama, bahasa, makanan daerah. Sertakan 6 Tantangan Misi, responsif HP.
```

</details>

### #29 — Linimasa Sejarah Pancasila & Simulator Musyawarah

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase C
- **Elemen CP:** Pancasila, UUD 1945, Bhinneka & NKRI
- **Kode CP:** `CP-C-PPKN-01 s.d. 04`
- **Bunyi CP:** Sejarah kelahiran Pancasila, norma & musyawarah, melestarikan budaya, kabupaten/provinsi & gotong royong bela negara.

**Deskripsi:** (1) Linimasa Interaktif 1945 (BPUPKI, tokoh pengusul, Piagam Jakarta, 18 Agustus 1945), (2) Simulator Musyawarah Kelas (choose-your-path interaktif: menghadapi perbedaan pendapat liburan/piket kelas dengan memilih sikap adil, menghargai suara minoritas, dan menyepakati aturan bersama!), (3) Peta Gotong Royong Provinsi.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Linimasa Pancasila & Simulator Musyawarah" untuk murid SD Fase C. Tab 1 "Linimasa 1945": garis waktu horizontal interaktif (Sidang BPUPKI I 29 Mei–1 Juni 1945, Panitia Sembilan 22 Juni 1945, Proklamasi 17 Agustus, Pengesahan UUD & Pancasila 18 Agustus 1945) dengan kartu tokoh perumus & mini kuis urutkan kronologi. Tab 2 "Simulator Musyawarah Kelas": skenario bercabang ala permainan keputusan (menentukan tujuan karyawisata / aturan piket / sanksi norma); setiap pilihan memengaruhi meteran "Persatuan", "Keadilan", dan "Kesejahteraan" disertai refleksi Pembukaan UUD 1945. Tab 3 "Peta Provinsi & Bela Negara": kuis peta sederhana konteks kabupaten/kota/provinsi + skenario gotong royong. Responsif HP.
```

</details>

## Seni Rupa (2)

### #30 — Studio Pencampur Warna & Unsur Rupa

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase A–B
- **Elemen CP:** Mengalami, Berpikir Artistik & Menciptakan
- **Kode CP:** `CP-A/B-SBD_RUPA-01 s.d. 05`
- **Bunyi CP:** Unsur rupa (garis, bentuk, warna, tekstur), prinsip desain, uji alat/bahan.

**Deskripsi:** Laboratorium warna & seni digital: murid meneteskan warna primer (Merah, Kuning, Biru) ke palet pencampur fisik yang langsung menghasilkan sekunder/tersier + roda warna interaktif; tab Kanvas Garis, Bentuk & Pola (garis lurus/lengkung/zig-zag, tekstur visual, motif batik sederhana simetris!).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Studio Pencampur Warna & Unsur Rupa" untuk murid SD Fase A–B. Tab 1 "Lab Pencampur Warna": tiga botol cat primer (Merah, Kuning, Biru) + Putih & Hitam; klik/drag tetesan cat ke mangkuk palet untuk melihat perubahan warna real-time (Primer → Sekunder → Tersier, Terang/Gelap, Hangat/Dingin) lengkap nama warnanya. Tab 2 "Kanvas Pola & Simetri": alat kuas, stempel bentuk geometri, jenis garis (lurus, bergelombang, zig-zag, putus-putus), dan tombol "Cermin Simetri 2× / 4×" untuk menciptakan motif dekoratif keren. Sediakan tombol Undo, Reset, dan "Simpan Karya PNG" serta 6 Tantangan Misi (mis. "Buat warna ungu muda!"), responsif sentuh HP.
```

</details>

### #31 — Galeri Prinsip Desain & Apresiasi Karya

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase C
- **Elemen CP:** Mengalami, Berpikir Artistik & Menciptakan
- **Kode CP:** `CP-C-SBD_RUPA-01 s.d. 05`
- **Bunyi CP:** Prinsip desain (keseimbangan, ritme, proporsi, pusat perhatian), variasi teknik & apresiasi karya.

**Deskripsi:** Kanvas kolase interaktif di mana murid memindahkan elemen poster/lukisan sambil melihat garis bantu keseimbangan simetris/asimetris, ritme, kontras, proporsi, dan titik fokus; plus mode Kurator Cilik (menilai karya dengan kosakata seni rupa yang tepat).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Lab Prinsip Desain & Kurator Cilik" untuk murid SD Fase C. Tab 1 "Studio Komposisi": kanvas poster dengan toggle garis bantu (Rule of Thirds, Sumbu Simetri) & objek SVG (pohon, rumah, matahari, teks judul, bentuk abstrak) yang bisa digeser/skala/ubah warna untuk menguji prinsip Keseimbangan (simetris vs asimetris), Ritme/Pengulangan, Penekanan (kontras warna/ukuran), dan Proporsi; berikan skor keseimbangan visual real-time. Tab 2 "Kurator Cilik": tampilkan 4 contoh poster/karya, murid memilih kosakata apresiasi seni rupa (harmonis, kontras, proporsional, tekstur, perspektif) sesuai karya tersebut. Sediakan ekspor PNG dan 6 Tantangan Misi desain, responsif HP.
```

</details>

## Seni Musik (2)

### #32 — Studio Beat & Pola Irama Tubuh

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase A–B
- **Elemen CP:** Mengalami & Menciptakan
- **Kode CP:** `CP-A/B-SBD_MUSIK-01/04`
- **Bunyi CP:** Unsur musik (nada & irama), membuat pola irama tubuh/alat musik ritmis & melodis sederhana.

**Deskripsi:** Drum-machine ramah anak (Web Audio API): 4 baris instrumen ritmis (Tepuk Tangan, Petik Jari, Hentak Kaki, Kendang/Tamborin) dengan 8 atau 16 ketukan menyala berjalan, slider tempo Lambat–Sedang–Cepat, plus Xylophone/Pianika Warna Do–Re–Mi–Fa–Sol–La–Si–Do untuk mencoba melodi!

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Studio Pola Irama & Pianika Ceria" untuk murid SD Fase A–B menggunakan Web Audio API murni (tanpa file mp3 eksternal!). Tab 1 "Mesin Pola Irama": grid sequencer 4 baris (Tepuk Tangan, Hentak Kaki, Tamborin, Drum/Kendang) × 8 ketukan; klik kotak untuk menyalakan ketukan, Play/Stop, slider Tempo BPM (60–150), serta indikator birama 2/4, 3/4, 4/4 dan highlight kolom berjalan. Tab 2 "Pianika Pelangi": bilah nada Do-Re-Mi-Fa-Sol-La-Si-Do berwarna yang berbunyi jernih saat ditekan layar sentuh/keyboard komputer, dilengkapi contoh partitur angka sederhana (mis. Balonku/Pelangi-Pelangi). Sertakan 6 Tantangan Misi ("Tiru pola irama!") dan responsif HP.
```

</details>

### #33 — Mixer Irama Nusantara & Tebak Unsur Musik

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase C
- **Elemen CP:** Mengalami, Merefleksikan & Menciptakan
- **Kode CP:** `CP-C-SBD_MUSIK-01/02/04/05`
- **Bunyi CP:** Nada, irama, melodi & pola irama berbasis kearifan lokal; umpan balik memakai istilah musik tepat.

**Deskripsi:** Sequencer ritmis & melodi dengan nuansa alat musik daerah (simulasi suara sintesis Web Audio mirip Gendang/Tifa, Gong/Kenong, Angklung/Saron), lengkap Metronom, Dinamika (p–mf–f), serta mode kuis umpan balik memakai istilah musik (tempo, dinamika, birama, melodi, ritme, timbre).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Mixer Irama Nusantara" untuk murid SD Fase C berbasis Web Audio API (sintesis tanpa file eksternal). Tab 1 "Komposer Nusantara": grid 16 ketukan dengan suara sintesis mirip Kendang/Tifa, Kenong, Gong Besar, dan Saron/Angklung tangga nada pentatonik & diatonik; sediakan kontrol Tempo (Largo/Andante/Allegro), Dinamika (p=pelan, mf=sedang, f=keras), preset pola (Melayu, Jawa, Bali, Papua), serta tombol "Simpan/Muat Pola" (via localStorage). Tab 2 "Kuis Istilah Musik": dengarkan contoh pendek lalu identifikasi tempo, dinamika, birama, atau pola irama menggunakan istilah musik tepat. Responsif HP.
```

</details>

## Seni Tari (1)

### #34 — Panggung Koreografi & Pola Lantai Digital

- **Status:** Segera Hadir (Gelombang 2)
- **Fase:** Fase A–C
- **Elemen CP:** Mengalami, Merefleksikan & Menciptakan
- **Kode CP:** `CP-A/B/C-SBD_TARI-01/02/04`
- **Bunyi CP:** Unsur utama tari (gerak, ruang, tenaga, waktu), level, arah hadap, pola lantai & unsur pendukung tari tradisi.

**Deskripsi:** Simulator panggung tari dilihat dari atas (denah pola lantai) sekaligus pratinjau siluet penari: murid menaruh 3–8 penari, membentuk pola lantai (Lurus, Diagonal, V, Melingkar, Zig-Zag), mengatur Level (Rendah/Sedang/Tinggi), Arah Hadap, Tenaga & Tempo, serta kostum/properti daerah (selendang, kipas, piring, payung), lalu menekan Play melihat koreografi bergerak dengan hitungan 1–8!

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Panggung Koreografi & Pola Lantai" untuk murid SD Fase A–C. Kanvas panggung 2D top-down + bilah pratinjau samping: murid menambah 1–8 penari, mengatur posisi tiap "Formasi" (Formasi 1, 2, 3) menggunakan drag-and-drop atau preset (Horizontal, Vertikal, Diagonal, Huruf V, Lingkaran, Zig-Zag). Setiap penari bisa diatur Level (Rendah/Sedang/Tinggi), Arah Hadap (panah 8 arah), Properti (Selendang/Kipas/Piring/Payung), dan kecepatan tempo/tenaga. Tekan "Putar Koreografi" untuk animasi transisi mulus antar formasi mengikuti ketukan 1–8 (bunyi klik metronom Web Audio opsional). Sertakan tab "Galeri Tari Tradisi" dan 6 Tantangan Misi menyusun formasi, responsif HP.
```

</details>

## Seni Teater (1)

### #35 — Panggung Mini Sutradara & Properti

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase A–C
- **Elemen CP:** Mengalami, Bekerja Artistik & Menciptakan
- **Kode CP:** `CP-A/B/C-SBD_TEATER-01/03/04/05`
- **Bunyi CP:** Mimesis gerak/suara & emosi, properti panggung, improvisasi & merangkai lakon sederhana.

**Deskripsi:** Panggung boneka/teater virtual 2D: murid memilih latar panggung (hutan, kelas, rumah, laut, istana), menaruh aktor/tokoh dengan ekspresi wajah & pose emosi (senang, sedih, marah, kaget, takut), menyeret properti cerita, dan menulis balon dialog + efek suara tombol (tepuk tangan, angin, hujan, pintu terbuka) untuk diputar sebagai adegan lakon pendek!

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Panggung Mini Sutradara" untuk murid SD Fase A–C. Tampilkan panggung ber-tirai merah interaktif (Canvas/SVG). Kotak Alat kiri: (1) Latar (Hutan, Sekolah, Rumah, Pasar, Pantai), (2) Tokoh (anak, guru, kakek, raja, kelinci, robot — bisa diganti ekspresi Senang/Sedih/Marah/Takut/Kaget & arah hadap), (3) Properti (pohon, meja, kursi, mahkota, buku, payung), (4) Efek Suara Sintesis (Hujan, Angin, Tepuk Tangan, Bell, Langkah). Murid membuat hingga 4 adegan storyboard berisi dialog teks (dan tombol "Bacakan Dialog" via Web Speech id-ID) lalu menekan "Putar Pertunjukan". Sertakan 6 Tantangan Misi sutradara, responsif HP.
```

</details>

## Koding & KA (3)

### #36 — Labirin Robot & Blok Algoritma

- **Status:** Segera Hadir (Gelombang 2)
- **Fase:** Fase C
- **Elemen CP:** Berpikir Komputasional
- **Kode CP:** `kka.json — 1.1`
- **Bunyi CP:** Memecahkan masalah sistematis & menuliskan instruksi logis terstruktur menggunakan kosakata/simbol.

**Deskripsi:** Papan grid labirin tempat murid menyeret blok perintah berwarna (Maju, Belok Kiri, Belok Kanan, Ulangi N×, Jika Ada Dinding) untuk memandu robot mengambil bintang ke garis finis. Jika nabrak, muncul debugging mode menyorot blok mana yang salah — persis konsep coding tanpa ribet!

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Labirin Robot & Blok Algoritma" untuk murid SD Fase C. Papan grid 7×7 dengan dinding, bintang target, genangan air, dan garis finis. Di panel perintah, murid drag/klik blok logika berwarna: "Maju", "Belok Kiri", "Belok Kanan", "Ambil Bintang", "Ulangi (2×–5×)", dan "Jika Jalan Buntu → Belok Kanan". Tekan "Jalankan": robot bergerak langkah demi langkah 60 FPS sambil menyorot blok yang sedang aktif; jika salah/menabrak, hentikan dan tandai blok merah sebagai petunjuk debugging. Sediakan "Lab Bebas" (mode gambar dinding sendiri) & 8 level Tantangan Misi bertahap, responsif sentuh HP.
```

</details>

### #37 — Simulator Keamanan Digital & Rakit PC

- **Status:** Segera Hadir (Gelombang 3)
- **Fase:** Fase C
- **Elemen CP:** Literasi Digital
- **Kode CP:** `kka.json — 1.2`
- **Bunyi CP:** Sistem komputer pradasar, pengamanan informasi pribadi dalam komunikasi daring, manfaat/dampak digital.

**Deskripsi:** Dua mini lab: (1) Rakit Sistem Komputer (Input → Proses → Output: pasangkan keyboard, mouse, kamera, CPU, RAM, monitor, speaker dengan snap magnetik agar komputer menyala!), (2) Perisai Data Pribadi (chat/formulir simulasi: murid memutuskan mana data aman dibagikan vs rahasia seperti alamat, kata sandi, foto rumah, nomor HP + pembuat sandi kuat meteran).

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Rakit Komputer & Perisai Data Pribadi" untuk murid SD Fase C. Tab 1 "Rakit Input–Proses–Output": kanvas papan induk sederhana dengan zona snap untuk Keyboard, Mouse, Mikrofon (Input), CPU & Memori (Proses), Monitor, Speaker, Printer (Output); saat terpasang benar, animasi data biner 0/1 mengalir dari input ke output. Tab 2 "Uji Keamanan Digital": simulasi gelembung chat & form daring (tanpa data asli!); murid menilai apakah pesan aman/phishing/berisiko dan memilah kartu "Boleh Dibagikan" (hobi, warna favorit) vs "Rahasia" (password, alamat, NIK, jadwal pergi). Tambah "Lab Kekuatan Sandi" meteran real-time (tanpa menyimpan input!). 6 Tantangan Misi, responsif HP.
```

</details>

### #38 — Lab Latih AI Sederhana & Detektif Etika

- **Status:** Segera Hadir (Gelombang 2)
- **Fase:** Fase C
- **Elemen CP:** Literasi, Etika & Pemanfaatan KA
- **Kode CP:** `kka.json — 1.3 & 1.4`
- **Bunyi CP:** Perbedaan mesin cerdas vs non-cerdas, etika penggunaan KA, serta simulasi kerja KA mengenali pola & mengklasifikasi benda konkret.

**Deskripsi:** Cara super seru agar anak SD paham cara kerja AI: murid melatih "Robot Pintar" mengelompokkan buah/bentuk/sampah dengan memberi contoh data latih (kotak A vs kotak B). Jika data latihnya sedikit atau berat sebelah (bias!), robot akan salah menebak — anak belajar sendiri mengapa data latih yang adil & beragam itu penting! Plus mode bandingkan Mesin Biasa vs Mesin Cerdas dan studi kasus etika KA.

<details>
<summary>Prompt Lengkap (Siap Salin)</summary>

```text
Buatkan satu file index.html standalone (Tailwind CSS CDN, font Fredoka, Plus Jakarta Sans, JetBrains Mono) berupa simulasi "Lab Latih AI Sederhana & Detektif Etika" untuk murid SD Fase C (100% simulasi rule/k-NN lokal di browser, tanpa API key/internet!). Tab 1 "Latih Robot Klasifikasi": murid memasukkan contoh gambar/kartu benda (mis. Sampah Organik vs Anorganik, atau Buah Bulat/Panjang berwarna) sebagai DATA LATIH ke 2 keranjang (Kelas A & B) dan menguji akurasi robot terhadap benda baru. Tampilkan fitur "Coba Data Bias!" untuk memperlihatkan kalau data latih cuma warna merah semua, robot bisa salah tebak benda hijau! Tampilkan grafik akurasi sederhana & indikator jarak kemiripan. Tab 2 "Mesin Biasa vs Cerdas": sortir benda (kipas angin biasa, kalkulator, lampu sensor, asisten suara, mobil otonom). Tab 3 "Detektif Etika KA": 6 skenario empati & kejujuran memakai KA (tidak menyontek, tidak membuat gambar menyakiti teman). Responsif HP.
```

</details>

