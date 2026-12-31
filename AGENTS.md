# AGENTS.md — Konstitusi Proyek Media Ajar Digital by WanDrone APP

Dokumen ini adalah pedoman wajib bagi setiap pengembang maupun AI agent yang mengubah repositori **`rwandaz/media-ajar-digital-by-WanDrone-APP`** (**https://belajar.wandrone.web.id/**). Aturan ini mengadaptasi konstitusi proyek **`e-raport-wandrone`** (`guru.wandrone.web.id`) agar seluruh ekosistem **WanDrone APP** tampil seragam, rapi, responsif, dan stabil.

## 1. Visi & Prinsip Inti
- **Nama resmi aplikasi:** **Media Ajar Digital by WanDrone APP** (repo GitHub `rwandaz/media-ajar-digital-by-WanDrone-APP`, domain `https://belajar.wandrone.web.id/`).
- **Arah produk:** Portal terpadu simulasi dan laboratorium virtual SD lintas **9 mata pelajaran Kurikulum Merdeka (Fase A–C)** berbasis acuan CP **Kep. Kepala BSKAP No. 046/H/KR/2025**.
- **Mandiri & Aman Anak:** Setiap media ajar dirancang sebagai aplikasi web statis mandiri (tanpa backend, tanpa login, tanpa mengumpulkan data pribadi siswa), responsif layar sentuh HP/tablet/PC, dan ringan dijalankan langsung di browser maupun disematkan di Blogger.
- **Zero Breaking Changes:** Penambahan media ajar baru dilarang merusak portal utama (`index.html`), modul yang sudah aktif (`Rangkaian Listrik/`), maupun tautan URL publiknya.

## 2. Aturan Emas Konsistensi (Wajib)
0. **Catat Setiap Aturan Baku:** Setiap kali pemilik proyek menetapkan aturan baku baru di percakapan, agen WAJIB langsung mencatatnya ke `AGENTS.md` ini (dan dokumen `docs/*.md` terkait bila perlu) agar selalu dipatuhi pada sesi berikutnya.
1. **Portal Terpadu Polos, Setara & Bebas Embel-Embel:**
   - Halaman utama (`index.html`) adalah **Portal Terpadu** **tanpa bilah samping (sidebar)** baik di desktop maupun ponsel.
   - Elemen paling menonjol adalah **panorama animasi SVG kelas ramai** (Pak Guru + siswa SD belajar IPA, Matematika, membaca, dan koding/robot mengisi penuh area atas tanpa ruang kosong atau teks ganda) diikuti **Search Bar polos** (`type="text" inputmode="search"` agar hanya ada **1 tombol hapus `×`**, pintasan keyboard `/`, dan **tidak** mengulang kata kunci pencarian sebagai tag ganda di baris filter aktif) serta **1 Panel Filter terpadu** (chip **Mata Pelajaran** tanpa scrollbar terlihat di HP, dropdown **Fase A/B/C**, dropdown gabungan **Status & Gelombang**, **Urutkan** di desktop, tombol **Reset**, serta toggle **Kartu / Daftar**).
   - **Mode Kartu & Mode Daftar Berbasis 3 Pilar Seimbang (`xl:grid-cols-3`, Adaptasi `E-RAPORT`):** kedua mode tetap mengelompokkan modul ke dalam **3 Pilar** ber-banner ilustrasi SVG tematik WanDrone — **Sains & Alam** (`IPAS`), **Matematika & Logika** (`Matematika` + `Koding & KA`), dan **Bahasa, Pancasila & Seni** (`Bahasa Indonesia`, `Pendidikan Pancasila`, `Seni Rupa/Musik/Tari/Teater`). **Mode Kartu (`grid`)** menampilkan `grid-cols-1 sm:grid-cols-2` kartu minimalis berlatar putih bersih polos (tanpa gradasi latar kartu), ikon gradasi `48×48px`, judul `12.5px` tanpa pentol, sublabel `Mapel · Fase`, status ringkas (`Tersedia` / `Gelombang`), dan tombol `Buka` / `Detail` (`h-8`). **Mode Daftar (`list`)** menampilkan baris fitur minimalis 1 baris (`[Ikon gradasi 36×36px]`, `[Judul tanpa pentol + sublabel]`, `[Buka]` & `[Detail]`).
   - **Kesetaraan Visual & Detail Wajib di Semua Modul:** **SEMUA** baris modul wajib memiliki desain identik — bingkai netral (`border-slate-200/85`), latar putih, kotak ikon gradasi warna mengikuti mata pelajaran — serta **SETIAP** modul (baik yang sudah **`Tersedia`** maupun **`Segera Hadir`**) **WAJIB** menyediakan tombol **`Detail`** (juga bisa diklik lewat ikon/judul baris) untuk melihat deskripsi lengkap, sasaran kelas, mode belajar, elemen, dan bunyi CP. Modul **`Tersedia`** menambahkan tombol **`Buka`** (`#0E3F82`) di sebelah kiri **`Detail`**. **Dilarang** memberi border/ring/gradien khusus atau tautan pintasan permanen di header/footer untuk satu modul tertentu.
   - Gunakan tata letak terpusat proporsional **`max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8`** sejajar antara header, konten, dan footer.
2. **Tombol Wajib Kembali ke Portal (`← Portal`) di Setiap Media Ajar:**
   - **SETIAP** modul/aplikasi media ajar digital (baik yang sudah ada seperti `Rangkaian Listrik/` maupun seluruh 38 media ajar berikutnya) **WAJIB** memiliki tombol kembali ke portal utama di sisi **kiri header** yang mengarah ke jalur relatif **`../`** (sehingga bekerja di `belajar.wandrone.web.id`, `*.pages.dev`, maupun `localhost`).
   - Gaya standar tombol: **Biru Kemendikdasmen `#0E3F82`** teks putih (`hover:bg-[#0A2F66]`), radius `rounded-xl` (`10–12px`), ikon panah/rumah jelas + label singkat **`Portal`** (boleh ringkas ikon-saja pada layar ponsel sangat sempit `< 420px`).
   - Tautan kartu dari portal menuju modul aktif membuka di **tab yang sama** (`href="FolderModul/"`, bukan `target="_blank"`) agar perpindahan Portal ↔ Simulasi terasa sebagai satu aplikasi utuh.
3. **Standar Tag Status & Tag Gelombang (Jelas & Jujur):**
   - Hanya modul yang **benar-benar sudah aktif & dapat dijalankan** yang memakai status **`Tersedia`** (emerald `#059669`, dengan tombol **`Buka Simulasi`**).
   - Seluruh modul lain yang belum selesai dibuat **WAJIB** memakai tag status seragam **`Segera Hadir`**, didampingi tag prioritas **`Gelombang 1`** (amber), **`Gelombang 2`** (biru), atau **`Gelombang 3`** (abu/netral) pada 1 baris metadata kartu (`Fase` · `Gelombang`), kolom tabel daftar, dan modal detail.
   - **Dilarang menampilkan kode CP teknis** (seperti `CP-B-IPAS-01`, `kka.json — 1.1`, dll.) di UI publik kartu, tabel, maupun modal detail; gunakan nama **`Elemen`** dan bunyi CP yang ramah guru/siswa (kode CP cukup disimpan sebagai arsip internal di `docs/KATALOG_MEDIA_AJAR.md`).
   - **Dilarang** menampilkan tag `BARU` maupun menghilangkan status `Segera Hadir` pada modul yang belum aktif.
4. **Tema Visual Resmi (Adaptasi SiMenulis Kemendikdasmen — Selaras `e-raport-wandrone`):**
   - Garis aksen gradasi **4px** di atas header (`#0F4593 → #1D4ED8 → #F59E0B`).
   - Palet inti: Biru Kemendikdasmen **`#0E3F82`**, Biru Royal **`#0F4593`**, Navy **`#0A2F66`**, Biru Terang **`#1D4ED8`**, Aksen Amber **`#F59E0B`**, Status Tersedia Emerald **`#059669`**, Soft Blue **`#EFF6FF`**, Border **`#E2E8F0`** / **`#CBD5E1`**.
   - Latar area kerja: **`#F8FAFC`** berpola titik halus (`.bg-dot-pattern`).
   - Tipografi: **`Plus Jakarta Sans`** (judul/display), **`Inter`** (body/UI/tombol), **`JetBrains Mono`** (kode CP, nomor, angka `tabular-nums`).
   - **Animasi Seragam Ekosistem:** sertakan layar muat awal **`.wan-boot-splash`** (gradasi `#0F4593 → #0E3F82 → #0A2F66`, logo putih membulat, sublabel amber `by WanDrone APP`, bar geser `wanSlide`) yang memudar mulus saat halaman siap, disertai **panorama animasi SVG bertema murni WanDrone Kemendikdasmen** (palet royal blue `#0F4593`, navy `#0A2F66`, teal `#0D9488`/`#2DD4BF`, putih, dan amber `#F59E0B` — **tanpa** seragam merah/pink kartun atau bunting pesta; wajib menampilkan **WanDrone quadcopter mini** dan **emblem sayap-buku** di papan digital), framing `viewBox` responsif per breakpoint (desktop/tablet/mobile), animasi masuk kartu halus (`.wan-card-in`), `group-hover:scale-105` pada ikon, dan dukungan penuh `prefers-reduced-motion: reduce`.
   - **Ikon Khas WanDrone APP (Tanpa Emoji OS):** seluruh ikon mata pelajaran, kartu modul, baris tabel, modal detail, dan empty state **WAJIB** memakai sistem ikon vektor **inline SVG dual-tone geometris** (`WAN_SUBJECT_ICON` / `WAN_MEDIA_ICON`: soft fill `0.14`, stroke tegas `1.9`, plus aksen emas `#F59E0B` khas WanDrone APP) agar tampil tajam dan seragam di Windows, Android, maupun iOS.
   - **Kesejajaran Chip & Kartu:** seluruh 10 chip mata pelajaran pada desktop (`≥ 1280px`) wajib pas pada **1 baris tanpa chip yatim**; di tablet/ponsel gunakan scroll horizontal halus (`no-scrollbar` + fade hint kanan). Tinggi judul (`min-h-[40px]`) dan deskripsi kartu (`min-h-[36px]`) seragam agar baris metadata dan tombol sejajar horizontal di tiap baris.
   - Rincian token & geometri lengkap tersedia di [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md).
5. **Label Tombol Polos & Ringkas:**
   - Gunakan label aksi yang singkat, polos, dan ramah pengguna awam (mis. `Portal`, `Buka Simulasi`, `Detail`, `Reset`, `Mengerti`).
   - Hindari menyisipkan keterangan teknis, singkatan kaku, atau angka dinamis yang berlebihan di dalam label tombol utama.
6. **Tanpa Judul, Indikator, atau Konten Pengembang Berulang di UI Publik:**
   - Hindari mengulang judul aplikasi/info yang sudah ada di header ke dalam hero banner secara identik.
   - Jangan menampilkan prompt developer, catatan internal `PREVIEW`, atau data uji di UI publik `index.html`. Seluruh blueprint prompt pengembangan disimpan rapi di [docs/KATALOG_MEDIA_AJAR.md](./docs/KATALOG_MEDIA_AJAR.md).
7. **Desktop & HP Sejak Awal (Responsif Sentuh):**
   - Target sentuh utama **`h-10`** di mobile dan **`h-9`** di desktop.
   - Tidak boleh ada overflow horizontal pada viewport ponsel (`390px` maupun `360px`).
   - Chip filter mata pelajaran boleh digulir horizontal (`overflow-x-auto`) di dalam wadahnya di ponsel.
   - Tabel mode daftar menggunakan wadah `overflow-x-auto` agar tetap nyaman dibaca.
8. **Struktur Folder & Arsip Bersih:**
   - Setiap media ajar digital ditempatkan di foldernya sendiri di root repositori (mis. `Rangkaian Listrik/`, `Perubahan Wujud Zat/`, dst.) dengan entry point `index.html`.
   - File sementara (mis. `preview-*.html`) wajib dihapus atau dipindahkan sebelum merilis ke `main` agar tidak mencemari deployment Cloudflare Pages.
   - Gunakan `favicon.svg` di root sebagai ikon tab bersama seluruh portal dan modul (`href="favicon.svg"` dari root, `href="../favicon.svg"` dari subfolder modul).
9. **Deployment & Alur Rilis:**
   - Deployment terhubung otomatis melalui **Cloudflare Pages** dari branch `main` ke **`https://belajar.wandrone.web.id/`**.
   - Jangan commit rahasia, token, `.env*`, atau file lokal sementara.
10. **Game & Tantangan Wajib Menantang dan Memicu Anak Berpikir:**
    - Setiap game, misi, atau tantangan di dalam media ajar digital **WAJIB dirancang menantang dan memicu anak berpikir** (bukan sekadar klik acak, hafalan pasif, atau terlalu mudah ditebak).
    - Libatkan elemen **pemecahan masalah, penalaran sebab-akibat, pengambilan keputusan, strategi, atau eksperimen coba-uji** sesuai tahap perkembangan siswa SD (Fase A–C).
    - Gunakan **tingkat kesulitan bertahap** (mulai dari pemahaman dasar menuju tantangan lebih kompleks/kasus nyata) dan berikan **umpan balik yang menjelaskan alasan/konsep** ketika jawaban benar maupun keliru, bukan sekadar "Benar/Salah".
    - Hindari petunjuk yang langsung membocorkan jawaban; beri petunjuk (*hint*) bertahap hanya jika anak membutuhkannya agar proses berpikir tetap terjadi.
11. **Soal Latihan / Kuis Interaktif Wajib di Setiap Media Ajar (5 Acak dari Bank 50 Soal):**
    - **SETIAP** media ajar digital **WAJIB** menyediakan fitur **Soal Latihan / Kuis Interaktif** mandiri (tanpa backend/login) yang mudah diakses dari antarmuka modul.
    - Setiap media ajar **WAJIB** memiliki **database/bank minimal 50 soal unik** sesuai materi & CP modul tersebut.
    - Setiap sesi latihan **mengacak (*roll random*) 5 soal tanpa duplikasi** dari bank 50 soal. Saat siswa mengulang latihan, sistem kembali mengacak 5 soal baru.
    - **Alur interaktif wajib:** soal ditampilkan untuk dijawab siswa → setelah menjawab (atau saat selesai), tampilkan **kunci jawaban yang benar** beserta **penjelasan/pembahasan konsep singkat** mengapa jawaban tersebut benar → di akhir sesi tampilkan ringkasan skor dan tombol ulangi latihan.
    - Kualitas soal wajib selaras dengan Aturan no. 10: memicu pemahaman dan penalaran siswa SD (Fase A–C), bukan hafalan dangkal.
    - **Kuis Wajib Berupa Slide Interaktif Bervisualisasi (Kompatibel Penuh Desktop & HP):** seluruh sesi kuis **WAJIB** tampil dalam format **slide satu layar penuh (`100vw × 100dvh`)** melalui komponen seragam `../quiz-slide.js` — **setiap slide soal (dan slide ringkasan skor) wajib memiliki visualisasi SVG yang relevan dengan topik materi soal**, dilengkapi navigasi **`← Sebelumnya` / `Berikutnya →`**, titik indikator slide yang dapat diklik, *progress bar*, keyboard **`←` / `→` / `Escape`**, serta *swipe* kiri/kanan di HP (2 kolom di Desktop, tumpukan vertikal rapi di HP tanpa overflow).
12. **Kesesuaian Misi & Soal dengan Fase dan Tingkat Berpikir Kelas (Wajib):**
    - Setiap misi, tantangan, dan soal kuis **WAJIB disesuaikan dengan Fase dan tingkat berpikir siswa SD pada kelas sasaran modul**:
      - **Fase A (Kelas 1–2 SD):** bahasa sangat sederhana dengan kalimat pendek, konkret dan dekat dengan kehidupan sehari-hari anak, fokus pada mengenali, mengelompokkan, membandingkan sederhana, serta mencoba langsung dengan sedikit langkah (ranah berpikir dasar/konkret).
      - **Fase B (Kelas 3–4 SD):** penalaran sebab-akibat sederhana, membandingkan sifat atau pola, eksperimen terarah, dan penerapan pada kasus nyata yang akrab bagi anak (pemahaman & penerapan).
      - **Fase C (Kelas 5–6 SD):** pemecahan masalah multi-langkah, analisis data/grafik/pengukuran, diagnosis penyebab masalah, serta membandingkan strategi atau solusi alternatif (penerapan, analisis, hingga evaluasi sederhana).
    - **Dilarang** membuat soal/misi yang terlalu abstrak atau melampaui perkembangan usia kelas sasaran, maupun sebaliknya terlalu mudah/kekanak-kanakan untuk fase yang lebih tinggi.
    - Bahasa, istilah ilmiah, panjang teks soal, dan tingkat kesulitan `Dasar` / `Menengah` / `Mahir` wajib mencerminkan rentang kemampuan fase tersebut (bukan menyamaratakan standar antar fase).
13. **Animatif & Interaktif Nyata (Dilarang Hanya Gambar Statis):**
    - Setiap media ajar digital **WAJIB menghadirkan simulasi yang animatif dan interaktif secara nyata** (mis. `canvas` 60 FPS, SVG beranimasi dinamis, transisi fisik real-time, pergerakan partikel/aliran/objek yang bereaksi langsung saat pengguna mengubah input, menggeser slider, menyambungkan komponen, atau menekan kontrol).
    - **Animasi wajib sesuai perilaku fisik objek aslinya:** bagian yang bergerak/memancar harus terpisah dari rangka diamnya (mis. lampu memancarkan cahaya & sinar di atas fitting diam, sepeda rodanya berputar di poros masing-masing, kincir/turbin/kipas hanya baling-balingnya yang berputar sementara tiang diam, radio memancarkan gelombang bunyi, setrika/pemanggang memancarkan gelombang panas) — bukan sekadar menggoyang atau memperbesar seluruh gambar.
    - **Dilarang** membuat media ajar yang hanya berupa gambar statis, poster digital, teks pasif, atau kartu klik yang tidak memicu perubahan visual/gerak bermakna.
    - Setiap aksi siswa (mengubah suhu, menambah gaya, merangkai komponen, mengubah pecahan, dsb.) **wajib menghasilkan umpan balik visual/animasi langsung** yang membantu siswa memahami konsep sebab-akibat secara intuitif (tetap menghormati `prefers-reduced-motion: reduce`).
14. **Efek Suara (SFX) Interaktif Lengkap di Setiap Media Ajar:**
    - Setiap media ajar digital **WAJIB memiliki efek suara (SFX) interaktif lengkap** berbasis **Web Audio API** mandiri (tanpa ketergantungan file MP3 eksternal agar ringan dan selalu berfungsi).
    - Sediakan bunyi yang lembut, ramah telinga anak, dan berbeda untuk setiap interaksi penting: klik/pilih alat & tombol, sambungan berhasil vs tidak cocok/error, reaksi perubahan simulasi (transisi proses/suhu/gerak/aliran), pembukaan petunjuk (*hint*), jawaban kuis benar/salah, serta fanfare perayaan saat misi/kuis selesai.
    - **Wajib** menyediakan tombol **toggle nyalakan/matikan suara (`Suara`)** yang mudah dijangkau di header dan menghormati kebijakan autoplay browser (mengaktifkan `AudioContext` pada interaksi pertama pengguna).
15. **Kompatibilitas Penuh Desktop & HP (Mouse & Layar Sentuh — Standar `Rangkaian Listrik/`):**
    - Setiap media ajar digital **WAJIB kompatibel penuh di desktop maupun ponsel (`360px`–`1920px+`)**, tanpa overflow horizontal, tanpa teks/tombol terpotong, dan tetap rapi di mode potret maupun lanskap.
    - Semua interaksi kanvas, drag-and-drop, putar objek, slider, dan tombol **WAJIB bekerja mulus dengan mouse maupun layar sentuh** menggunakan **Pointer Events** terpadu (`pointerdown`, `pointermove`, `pointerup`, `pointercancel` + `setPointerCapture`), `touch-action: manipulation` pada kontrol, serta `touch-action: none` pada area kanvas interaktif.
    - **Dilarang** menyembunyikan fungsi utama di balik *hover* mouse saja; sediakan area sentuh nyaman (`min 36–44px` di HP) dan tata letak adaptif mengikuti standar kenyamanan **`Rangkaian Listrik/`**.
    - **Standar Anti-Kliping Header & Toast HP:** gunakan `overflow-x-clip` pada `body` (bukan `overflow-x-hidden`, agar header `sticky` tetap aktif), `flex-wrap` pada baris kontrol header HP, `min-w-0 max-w-full overflow-x-auto` pada `tablist` agar tidak pernah bertumpuk dengan tombol utilitas, serta `white-space: normal` + `max-width: calc(100vw - 24px)` pada kapsul toast status di layar sempit.
16. **Konsistensi Ikon, Alat & Objek Visual Khas WanDrone APP (Tanpa Emoji OS):**
    - **SEMUA** ikon mata pelajaran, tombol, tab, kartu, alat ukur, benda eksperimen, dan ilustrasi objek di **portal maupun di dalam setiap modul media ajar** **WAJIB** menggunakan gaya **inline SVG dual-tone geometris khas WanDrone APP** (soft fill `fill-opacity: 0.14–0.28`, stroke tegas & membulat `stroke-width: 1.7–2.1`, `round` cap/join, serta aksen emas **`#F59E0B`**).
    - **Dilarang** mencampur **emoji bawaan OS** (`⚡`, `🔋`, `💡`, `🛠️`, `🏆`, `🎉`, dll.), ikon dari library berbeda yang tidak serasi, atau gambar objek bergaya kartun acak pada antarmuka utama dan komponen simulasi.
    - Pastikan seluruh objek visual mengikuti palet ekosistem Kemendikdasmen SiMenulis (`#0E3F82`, `#0F4593`, `#1D4ED8`, `#0D9488`, `#059669`, `#F59E0B`, `#64748B`) agar tampil tajam dan seragam di Windows, macOS, Android, maupun iOS.
17. **Mengajarkan Konsep dari yang Termudah Melalui Visualisasi:**
    - Setiap media ajar digital **WAJIB mengajarkan konsep inti secara bertahap mulai dari yang paling mudah dipahami**, sehingga siswa mengerti *mengapa* suatu fenomena terjadi lewat **visualisasi interaktif aplikasi**, bukan langsung melempar istilah rumit atau soal sulit.
    - Sediakan **panduan konsep singkat & visual** (cukup ringkas di dalam modal bantuan `?` atau umpan balik langsung di simulasi — **tanpa** bar/banner bertele-tele atau label bernuansa AI di atas area kerja utama) agar antarmuka tetap bersih dan langsung fokus ke simulasi.
    - **Visualisasi wajib dekat dengan benda sehari-hari:** sertakan contoh konkret yang akrab di rumah atau sekolah (mis. es teh berembun, potongan pizza, senter, saklar lampu kamar, spion, gitar, diskon toko, baterai HP) agar konsep terasa nyata dan mudah diingat siswa.
    - Urutan contoh, misi (`Dasar` → `Menengah` → `Mahir`), dan kontrol awal wajib dimulai dari **kasus paling konkret dan mudah berhasil** agar menumbuhkan rasa percaya diri siswa sejak detik pertama.
18. **Rasio Aspek Objek Wajib Konsisten Saat Diputar & Dipindahkan (Anti-Distorsi):**
    - Setiap kanvas simulasi, SVG, maupun objek interaktif yang **diputar, digeser, di-zoom, atau ditampilkan di ukuran layar berbeda (HP/tablet/desktop)** **WAJIB memakai skala seragam (`scaleX === scaleY`)** — mis. `Math.min(w / W, h / H)` terpusat pada `canvas`, `aspect-[...]` proporsional, atau `preserveAspectRatio="xMidYMid meet"` pada SVG.
    - **Dilarang** meregangkan sumbu X dan Y dengan faktor berbeda (`w/W` vs `h/H`) atau memakai `preserveAspectRatio="none"` yang membuat lingkaran menjadi oval, bintang penyok, atau cermin/prisma/lensa berubah panjang saat diputar.
19. **Standar Objek Realistis & Sorotan Seleksi (Ekstraksi dari `Rangkaian Listrik/`):**
    - **Bentuk Objek Menyerupai Benda Asli:** setiap komponen atau benda di kanvas simulasi maupun kotak alat **WAJIB digambar dengan detail fisik yang mudah dikenali siswa sebagai benda nyata** (mis. gradasi logam/kaca, kilau pantulan, ulir/bingkai/pegangan, tekstur sederhana — **bukan** sekadar garis polos, kotak polos, atau lingkaran datar).
    - **Sorotan Benda yang Dipilih (*Selection Glow*):** setiap objek yang sedang dipilih/aktif **WAJIB disorot jelas dan bercahaya** menggunakan standar **`Rangkaian Listrik/`** — halo biru terang (`drop-shadow(0 0 6px #0284c7)` + `rgba(56, 189, 248, 0.65)` atau garis tepi putus-putus/emas `#F59E0B`), disertai label nama objek terpilih dan kontrol aksi cepat (putar/hapus/ganti).
    - **Umpan Balik Interaksi Fisik:** tampilkan indikasi visual langsung saat objek disentuh, digeser, disambungkan, atau berhasil aktif (mis. kursor `grab`/`grabbing`, *snap halo* hijau `#22c55e` saat terhubung valid, serta bayangan lembut yang memisahkan objek dari papan kerja).
20. **Materi Wajib Berupa Slide Interaktif Bervisualisasi (Lengkap Hingga Kesimpulan):**
    - Setiap media ajar digital **WAJIB menyediakan fitur `Materi` dalam bentuk slide presentasi interaktif** (bukan dinding teks panjang atau satu halaman penuh kartu yang padat) melalui komponen seragam `../materi-modal.js` yang dibuka dari tombol **`Materi`** di header.
    - **Setiap Slide Wajib Memiliki Visualisasi Relevan:** **SETIAP** slide (`Tujuan Belajar`, setiap poin `Materi Inti`, `Contoh di Sekitar Kita`, dan `Kesimpulan`) **WAJIB menyertakan ilustrasi/diagram SVG animatif atau visualisasi jelas yang secara langsung menerangkan materi di slide tersebut** — dilarang ada slide berisi teks saja.
    - **Navigasi Slide Lengkap & Kompatibel Penuh Desktop maupun HP:** tampilan `Materi` wajib memenuhi satu layar penuh yang lega (`100vw × 100dvh`), menyediakan tombol **`Sebelumnya` / `Berikutnya`** (berubah menjadi **`Selesai`** di slide terakhir), indikator nomor (`Slide X / N`) & titik slide yang dapat diklik, *progress bar* di bawah header, dukungan keyboard (**`←` / `→` / `Escape`**), serta **gestur *swipe* kiri/kanan di layar sentuh HP**. Di desktop gunakan tata letak 2 kolom lega (Visual di kiri + teks ramah baca di kanan); di HP gunakan tumpukan vertikal (`flex-direction: column`) tanpa tumpang-tindih, tanpa overflow horizontal, dan dengan footer navigasi tetap mudah dijangkau.
    - **Bahasa Deskriptif & Sekali Baca Langsung Paham:** setiap kalimat di dalam `Materi` **WAJIB ditulis deskriptif, konkret, runtut, dan ramah usia SD** — menggunakan perumpamaan sehari-hari serta penjelasan *sebab-akibat* yang jelas sesuai Fase A/B/C.
    - **Urutan Slide Wajib:** **(1) Tujuan Belajar**, **(2–N) Materi Inti bertahap** (1 konsep fokus per slide + visualisasinya), **(N+1) Contoh di Sekitar Kita**, dan **(N+2) Kesimpulan** yang jelas & mudah diingat.
21. **Tampilan Pas ke Layar & Tombol Layar Penuh (`Fullscreen`):**
    - Setiap media ajar digital **WAJIB tampil pas dan lega memenuhi layar (`min-h-dvh`)** baik di desktop maupun ponsel (standar **`Rangkaian Listrik/`**), tanpa overflow horizontal maupun margin/padding berlebihan yang menyempitkan simulasi.
    - **WAJIB** menyediakan tombol **Layar Penuh (`Fullscreen`)** langsung di markup HTML header portal utama **maupun** setiap modul (`#btn-fullscreen`), dengan ikon SVG WanDrone expand/exit, dukungan `requestFullscreen` + `webkitRequestFullscreen`, dan **dilarang** menyembunyikan tombol berdasarkan `document.fullscreenEnabled`.
22. **Audit Kualitas, Kelancaran Tombol, CP/TP & Cache-Busting Sebelum Rilis:**
    - **Audit Ganda (Developer + Guru SD):** sebelum dirilis, setiap modul wajib diperiksa secara teknis (bebas bug/error, tanpa ID duplikat, kanvas hemat baterai & `dpr`-safe) dan pedagogis (benar-benar mewakili **CP & TP sasaran** dengan pendekatan **Pembelajaran Mendalam**: *berkesadaran, bermakna, menggembirakan*).
    - **Semua Tombol Wajib Berfungsi & Halus:** setiap `<button>` wajib terikat handler yang valid, memberi umpan balik tekan halus (`transition` + `active: scale(0.96)`), dan semua modal wajib bisa ditutup lewat tombol tutup `×`, klik area luar (*backdrop*), maupun tombol keyboard **`Escape`**.
    - **Cache-Busting Aset Bersama:** setiap kali memperbarui file JS/CSS bersama (seperti `../materi-modal.js`, `style.css`, `script.js`), **WAJIB menaikkan query versi (`?v=YYYYMMDDx`)** pada tag `<script>`/`<link>` di seluruh HTML terkait agar browser dan CDN Cloudflare Pages langsung menyajikan versi terbaru.
    - **Verifikasi Visual Multi-Viewport Wajib:** sebelum dianggap tuntas, audit langsung di browser nyata pada **Desktop (`1280×800`)** serta **HP (`390×844` dan `360×800`)** untuk memastikan `0` overflow horizontal, `0` tombol terpotong/tertimpa, dan `0` console error.
23. **Akurasi Geografis, Bentuk Nyata & Konteks Lokal Indonesia (Anti-Bentuk Asal/Abstrak):**
    - **Dilarang** melabeli bentuk abstrak/acak sebagai objek nyata yang spesifik (mis. menempel label `"Indonesia"` di atas dua oval hijau acak pada globe Bumi, atau menggambar peta/bangun/alat ukur/hewan/tumbuhan yang tidak menyerupai bentuk aslinya).
    - Setiap ilustrasi **peta atau globe Bumi yang menyebut Indonesia** **WAJIB** menampilkan siluet kepulauan Indonesia yang langsung dikenali siswa (**Sumatra, Jawa, Kalimantan, Sulawesi, Bali–Nusa Tenggara, Maluku, dan Papua** — beserta konteks Asia daratan di utara, Australia di selatan, **Garis Khatulistiwa**, serta penanda **WIB / WITA / WIT** bila membahas waktu).
    - Prinsip yang sama berlaku untuk seluruh modul lain: setiap simbol, peta, mata uang, rambu, alat musik tradisional, pola lantai, maupun benda keseharian **WAJIB akurat secara bentuk dan relevan dengan konteks lokal Indonesia**.
24. **Proaktif Perbaiki Masalah & Laporkan (Masalah → Solusi → Verifikasi):**
    - Setiap kali menemukan masalah saat pengerjaan, audit visual, maupun pengujian (mis. teks terpotong, overflow, tombol tidak responsif, error console, ketidaksesuaian ikon/aturan), agen **WAJIB langsung mencari dan menerapkan solusinya** — jangan hanya meninggalkan catatan kecil tanpa diperbaiki (kecuali bila membutuhkan keputusan produk/destruktif dari pemilik proyek).
    - Setelah selesai memperbaiki, agen **WAJIB menyertakan laporan ringkas** berisi: **(1) Masalah yang ditemukan**, **(2) Solusi yang diterapkan**, dan **(3) Hasil verifikasi** sesudah perbaikan.
25. **Visualisasi Slide Materi & Kuis Wajib Realistis (Bukan Sekadar Gambar Garis/Datar):**
    - Setiap ilustrasi/diagram SVG pada **slide `Materi`** (`../materi-modal.js`) dan **slide `Kuis`** (`../quiz-slide.js`) **WAJIB digambar realistis** — menggunakan gradasi warna (`linearGradient` / `radialGradient`), kedalaman/shading 3D, kilau pantulan (*specular highlight*), bayangan lembut (*drop shadow*/glow), dan bentuk fisik benda nyata (mis. baterai silinder berkutub logam, bohlam kaca berulir, partikel bola 3D glossy, prisma kaca transparan, potongan pizza/piringan 3D, planet berkorona & Bumi berbenua/awan/atmosfer, Bulan berkawah lembut).
    - **Dilarang** hanya memakai gambar garis kawat polos, kotak datar satu warna, atau lingkaran polos tanpa tekstur/dimensi.
26. **Visualisasi Slide Kuis Wajib Sesuai Konteks Soal & Tidak Berulang dalam 1 Sesi:**
    - Setiap slide soal pada **Kuis Interaktif (`../quiz-slide.js`)** **WAJIB menampilkan ilustrasi yang sesuai dengan konteks spesifik soal** (memetakan kombinasi `topic` dan isi pertanyaan `q`, bukan 1 gambar generik untuk seluruh modul).
    - Dalam **1 sesi kuis (5 soal acak)**, **DILARANG ada 2 slide soal yang memakai gambar visualisasi yang sama/berulang** — gunakan pemilihan kandidat berbasis skor kecocokan + daftar `usedKeys` per sesi agar **5 dari 5 slide soal selalu unik dan relevan**.
27. **Slide Kuis & Materi Wajib Memenuhi Layar (Minim Ruang Kosong):**
    - Tampilan slide **`Materi`** (`../materi-modal.js`) dan **`Kuis`** (`../quiz-slide.js`) **WAJIB memenuhi area layar yang tersedia (`width: 100%; height: 100%` di dalam `100vw × 100dvh`)** — **dilarang** membatasi lebar dengan `max-width` sempit yang meninggalkan margin/ruang kosong besar di desktop maupun proyektor kelas.
    - Di desktop (`≥ 860px`), kedua kolom (Visual Kiri & Teks/Pilihan Kanan) wajib meregang penuh setinggi ruang konten dengan ukuran SVG, judul, teks materi/pertanyaan, dan tombol pilihan yang besar, tegas, dan jelas dibaca. Di HP (`< 860px`), tata letak vertikal tetap rapat rapi tanpa overflow.
28. **Slide Kuis & Materi Wajib Bebas Gambar/Tulisan Terpotong (Anti-Clipping):**
    - **Dilarang** ada teks, label SVG, tombol pilihan, caption, atau bagian gambar yang terpotong di tepi `viewBox`, keluar dari bingkai kartu, atau tertutup *overflow* pada **Desktop maupun HP (`360px–1920px+`)**.
    - Setiap `<svg>` wajib memiliki `viewBox` proporsional, `preserveAspectRatio="xMidYMid meet"`, `overflow: visible` bila ada halo/drop-shadow di dekat tepi, dan margin aman bagi seluruh elemen `<text>`. Panel teks/tombol wajib memakai `word-break: break-word` dan `min-width: 0` agar selalu membungkus rapi.

## 3. Daftar Dokumen Acuan
- [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) — Token warna, tipografi, komponen standar, tombol `Portal`, dan kontrak responsif.
- [docs/KATALOG_MEDIA_AJAR.md](./docs/KATALOG_MEDIA_AJAR.md) — Katalog lengkap 38 rencana media ajar digital (CP BSKAP 046/H/KR/2025) beserta prompt siap salin untuk pengembangan bertahap.

## 4. Checklist Sebelum Push / Rilis
- [ ] Pastikan setiap kartu modul yang belum live berstatus **`Segera Hadir`** (hanya modul yang benar-benar berfungsi yang berstatus **`Tersedia`**).
- [ ] Pastikan setiap modul aktif memiliki tombol **`Portal`** (`href="../"`) di sisi kiri header dan berfungsi di desktop serta ponsel.
- [ ] Pastikan pencarian, filter mapel/fase/prioritas/status, mode kartu/daftar, dan modal detail bebas error console.
- [ ] Pastikan tidak ada overflow horizontal di layar ponsel (`~390px`).
- [ ] Pastikan tidak ada file pratinjau sementara (`preview-*.html`) yang tertinggal di root.
- [ ] Pastikan setiap modul aktif memiliki game/tantangan yang menantang, bertahap, dan memicu anak berpikir dengan umpan balik konseptual.
- [ ] Pastikan setiap modul aktif memiliki Kuis Interaktif berbentuk **slide satu layar penuh** (`../quiz-slide.js`) berisi **5 soal acak dari bank minimal 50 soal unik**, **setiap slide memiliki visualisasi relevan**, kunci jawaban & pembahasan, serta kompatibel penuh di Desktop & HP.
- [ ] Pastikan seluruh misi dan soal kuis sesuai dengan Fase (A/B/C), rentang kelas, bahasa, dan tingkat berpikir siswa sasaran.
- [ ] Pastikan media ajar menampilkan simulasi animatif dan interaktif yang bereaksi real-time terhadap input siswa (bukan hanya gambar statis).
- [ ] Pastikan setiap modul aktif memiliki SFX interaktif lengkap (Web Audio API) beserta tombol toggle suara di header.
- [ ] Pastikan seluruh interaksi (tombol, slider, drag/geser kanvas) bekerja penuh di desktop (mouse) maupun HP (layar sentuh) tanpa overflow atau elemen terpotong.
- [ ] Pastikan seluruh ikon, alat, dan objek visual memakai inline SVG dual-tone konsisten khas WanDrone APP (tanpa emoji OS).
- [ ] Pastikan media ajar mengajarkan konsep secara bertahap dari yang termudah lewat visualisasi aplikasi (panel konsep singkat + alur belajar `Dasar` → `Menengah` → `Mahir`).
- [ ] Pastikan seluruh kanvas & objek visual memakai skala seragam (`scaleX === scaleY`) sehingga rasio objek selalu konsisten saat diputar, dipindahkan, maupun di layar HP/desktop.
- [ ] Pastikan objek simulasi menyerupai benda asli (detail fisik/gradasi/kilau) dan memiliki sorotan jelas (`#0284c7`/`#38BDF8` glow + indikator nama/aksi) saat dipilih, mengikuti standar `Rangkaian Listrik/`.
- [ ] Pastikan setiap modul aktif memiliki tombol & modal **`Materi`** berbentuk **slide interaktif** (navigasi `Sebelumnya`/`Berikutnya`, indikator slide, `←`/`→`, *swipe* HP), **setiap slide memiliki visualisasi yang relevan**, serta kompatibel penuh di Desktop & HP melalui `../materi-modal.js`.
- [ ] Pastikan setiap modul tampil pas dan lega ke layar (`min-h-dvh`) di desktop & HP serta memiliki tombol **Fullscreen** di header.
- [ ] Pastikan seluruh tombol berfungsi & halus (0 ID duplikat, 0 unbound button, modal tutup lewat `×`/backdrop/`Escape`) dan sudah diaudit kesesuaian CP/TP-nya.
- [ ] Pastikan query *cache-buster* (`?v=...`) dinaikkan saat mengubah file JS/CSS bersama (`materi-modal.js`, `style.css`, `script.js`).
- [ ] Pastikan setiap ilustrasi objek spesifik & konteks lokal (terutama peta/globe **Indonesia**: Sumatra, Jawa, Kalimantan, Sulawesi, Bali–Nusa Tenggara, Maluku, Papua, serta benda nyata lain) akurat secara bentuk — bukan bentuk abstrak/asal.
- [ ] Pastikan setiap ilustrasi visualisasi pada **slide `Materi`** dan **slide `Kuis`** tampil **realistis** (gradasi 3D, shading, kilau pantulan, bayangan lembut, bentuk benda nyata — bukan hanya gambar garis/kotak datar).
- [ ] Pastikan dalam setiap sesi **Kuis Interaktif (5 soal acak)**, seluruh gambar visualisasi **sesuai konteks spesifik soal** dan **tidak ada gambar berulang** (`0` duplikat per sesi).
- [ ] Pastikan slide **`Materi`** dan **`Kuis`** **memenuhi layar penuh** (`width: 100%; height: 100%`, tanpa `max-width` sempit) sehingga teks dan visual tampak besar, jelas, dan minim ruang kosong di Desktop maupun HP.
- [ ] Pastikan tidak ada **gambar, label SVG, maupun tulisan yang terpotong** di dalam slide **`Materi`** maupun **`Kuis`** pada Desktop maupun HP (`360px–1920px+`).
- [ ] Pastikan setiap masalah yang ditemukan selama pengerjaan/audit sudah langsung diperbaiki serta dilaporkan (Masalah → Solusi → Hasil Verifikasi).
- [ ] Perbarui `README.md` dan `docs/KATALOG_MEDIA_AJAR.md` bila ada media ajar baru yang selesai dirilis.
