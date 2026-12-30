# Design System & Kontrak UI — Media Ajar Digital by WanDrone APP

Panduan visual dan tata letak resmi agar halaman portal utama maupun seluruh modul simulasi interaktif di **`belajar.wandrone.web.id`** tampil seragam dengan ekosistem **`e-raport-wandrone`** (**Kemendikdasmen SiMenulis**).

## 1. Palet Warna Resmi

| Peran | Token / Hex | Pemakaian |
|---|---|---|
| Biru Kemendikdasmen (Utama) | `km-blue` / `#0E3F82` | Tombol utama (`Buka Simulasi`, `Portal`), tab/chip aktif, ikon brand, teks aksen |
| Biru Royal & Navy | `km-royal` `#0F4593` / `km-navy` `#0A2F66` | Gradasi hero & header accent bar, hover tombol utama, border gelap |
| Biru Terang | `km-bright` / `#1D4ED8` | Gradasi aksen tengah bar atas & sorotan interaktif |
| Aksen Amber | `km-amber` / `#F59E0B` | Ujung kanan garis aksen 4px, tombol bantuan `?`, ring fokus pencarian |
| Soft Blue | `wan-tutwuriLight` / `#EFF6FF` | Latar badge fase, filter aktif, hover chip sekunder |
| Canvas (Dot-Grid) | `wan-mist` / `#F8FAFC` + `.bg-dot-pattern` | Latar halaman utama berpola titik halus (`#CBD5E1`, ukuran `24px`) |
| Border Garis | `wan-line` / `#E2E8F0` (`#CBD5E1` untuk input/select) | Border kartu putih, header, dropdown, input |
| Ink & Teks | `wan-ink` `#0F172A` / `wan-slate` `#475569` | Judul tegas dan teks isi di latar terang |
| Status Tersedia | `emerald-50` / `emerald-200` / `emerald-700` (`#059669`) | Khusus modul yang **sudah aktif & siap digunakan** |
| Status Segera Hadir | `slate-100` / `slate-200` / `slate-600` | Seluruh modul yang **belum selesai dibuat** |

## 2. Tipografi & Geometri
- **Display / Judul / Kartu:** `Plus Jakarta Sans` (`font-display`), tebal & modern (`letter-spacing: -0.015em`).
- **Body / Label / Tombol:** `Inter` (`font-sans`), nyaman dibaca di layar HP maupun desktop.
- **Kode CP / Nomor / Angka:** `JetBrains Mono` (`font-mono`) + `tabular-nums`.
- **Radius & Bayangan:**
  - Kartu utama, panel filter, dan modal: **`rounded-2xl`** / **`rounded-3xl`** dengan bayangan halus (`0 4px 24px rgb(0 0 0 / 0.04)`).
  - Tombol, chip, input, dan dropdown: **`rounded-xl`** (`rounded-2xl` untuk search bar hero).
- **Ruang Tepi Proporsional:**
  - Container portal: **`max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8`**.
  - Tinggi kontrol sentuh: **`h-10`** di mobile, **`h-9`** di desktop.
  - Dropdown `<select>` memakai padding vertikal alami (`.wan-select`) agar teks selalu rata tengah vertikal di semua browser.

## 3. Arsitektur Shell Portal (Tanpa Sidebar)
1. **Top Accent Bar:** garis tipis `4px` penuh dengan gradasi `linear-gradient(90deg, #0F4593, #1D4ED8, #F59E0B)`.
2. **Header Atas Putih Sticky:** `bg-white/95 backdrop-blur-sm border-b border-slate-200/80 shadow-sm`, berisi logo **`favicon.svg`**, judul **`Media Ajar Digital`** + sublabel **`by WanDrone APP`**, tautan cepat ke modul aktif, dan tombol bantuan lingkaran kuning **`?`**.
3. **Panorama Kelas & Ekosistem WanDrone + Search Bar Utama:** wadah biru gelap (`#0F4593 → #0E3F82 → #0A2F66`) menampilkan **panorama animasi SVG modern bertema Kemendikdasmen SiMenulis + WanDrone APP** (dot-grid halus, aksen navy/sky/teal/amber, Pak Guru + 4 siswa SD berseragam putih-navy/teal, papan digital dengan emblem sayap-buku, dan **mini WanDrone quadcopter** berputar — tanpa warna merah/pink kartun atau teks ganda) dengan **framing `viewBox` adaptif** agar tidak ada karakter terpotong di HP, tablet, maupun desktop, tepat di atas **Search Bar** tunggal (`type="text" inputmode="search"`, hanya 1 tombol hapus `×`, tanpa tag duplikat kata kunci di baris filter aktif).
4. **Panel Filter Terpadu & Ikon Khas WanDrone:** baris chip **Mata Pelajaran** (9 mapel dengan **ikon SVG dual-tone khas WanDrone** + aksen emas `#F59E0B`, tanpa emoji OS; scroll halus + fade mask kanan di tablet/HP, pas 1 baris utuh di `≥1280px`) + 1 baris kontrol ringkas (**Fase**, dropdown gabungan **Status & Gelombang**, **Urutkan** di `sm+`, jumlah media ringkas, tombol **Reset**, dan switcher **Kartu / Daftar Tabel**).
5. **Grid Kartu / Tabel Katalog (Seragam & Setara):**
   - Desktop `xl`: `grid-cols-4`; `lg`: `grid-cols-3`; tablet `sm`: `grid-cols-2`; HP: `grid-cols-1`.
   - **Semua kartu modul tampil identik** (border netral `border-slate-200/90`, latar putih, garis atas & kotak ikon sesuai warna mata pelajaran, 1 baris metadata `Fase` · `Gelombang 1/2/3` tanpa kode CP teknis, deskripsi 2 baris `line-clamp-2`).
   - **Setiap modul wajib punya tombol `Detail`** (dan area judul/deskripsi dapat diklik) untuk membuka modal detail berisi deskripsi lengkap, sasaran kelas, perangkat, mode belajar, akses, **Elemen CP**, dan **Bunyi CP resmi**. Modul **`Tersedia`** menampilkan **`Buka Simulasi`** + **`Detail`** sejajar.
   - **Dilarang** mengistimewakan satu modul dengan ring/gradien khusus maupun pintasan header/footer.
6. **Modal Detail & Bantuan:** menampilkan deskripsi lengkap, ringkasan sasaran/perangkat/mode/akses, acuan **Elemen CP**, dan **Bunyi CP resmi** (tanpa menampilkan kode CP teknis maupun prompt developer di UI publik).

## 4. Kontrak Wajib Setiap Modul Media Ajar (`FolderModul/`)
Setiap aplikasi simulasi yang ditambahkan ke repositori ini **WAJIB** mengikuti aturan berikut:
1. **Garis Aksen 4px Atas:** tampilkan bar gradasi `#0F4593 → #1D4ED8 → #F59E0B` tipis di tepi paling atas agar terasa satu ekosistem.
2. **Tombol Kembali ke Portal (`← Portal`):**
   - Ditempatkan di **paling kiri** header modul (`.header-left`).
   - Wajib menggunakan tautan relatif **`href="../"`** (bukan URL absolut hardcode).
   - Gaya visual: latar `#0E3F82` (hover `#0A2F66`), teks putih tegas, sudut membulat `10–12px`, `aria-label="Kembali ke Portal Media Ajar Digital"`.
   - Responsif HP: pada layar sangat sempit (`< 420px`), label teks boleh disembunyikan sehingga hanya ikon panah `←` yang tampil tanpa memotong judul aplikasi.
3. **Favicon Bersama:** sertakan `<link rel="icon" type="image/svg+xml" href="../favicon.svg">`.
4. **Aksesibilitas & Sentuh HP:** seluruh tombol interaktif memiliki area sentuh nyaman, tanpa overflow horizontal di `360–390px`, dan tanpa ketergantungan backend/login/data pribadi siswa.
5. **Registrasi di Portal:** setelah modul selesai diuji, ubah `status: "live"` dan isi `url: "NamaFolder/"` di `index.html`, lalu perbarui status di `docs/KATALOG_MEDIA_AJAR.md`.
6. **Game & Tantangan Memicu Berpikir:** setiap game atau misi interaktif dalam modul wajib menantang (bukan sekadar klik acak/hafalan pasif), memakai tingkat kesulitan bertahap, melibatkan penalaran sebab-akibat/strategi/eksperimen, dan memberi umpan balik konseptual tanpa langsung membocorkan jawaban.
7. **Soal Latihan / Kuis Interaktif Wajib:** setiap modul wajib menyediakan kuis interaktif mandiri yang mengambil **5 soal acak (tanpa duplikasi)** dari **bank minimal 50 soal unik** di dalam modul; setiap soal yang dijawab menampilkan **kunci jawaban + pembahasan singkat**, serta skor akhir dan tombol ulangi (acak ulang 5 soal).
8. **Kesesuaian Fase & Tingkat Berpikir:** bahasa, panjang teks, istilah, serta tingkat kesulitan misi dan soal kuis (`Dasar` / `Menengah` / `Mahir`) wajib disesuaikan dengan **Fase & kelas sasaran** (Fase A: konkret & sederhana; Fase B: sebab-akibat & penerapan ringan; Fase C: multi-langkah, analisis, dan pemecahan masalah).
9. **Animatif & Interaktif Nyata:** setiap modul wajib menampilkan simulasi yang hidup dan bereaksi real-time terhadap input siswa — dengan **animasi sesuai perilaku fisik objeknya** (mis. roda sepeda berputar di porosnya, hanya baling-baling kincir/kipas yang berputar sementara tiang diam, lampu memancarkan cahaya/sinar, radio memancarkan gelombang bunyi, pemanas memancarkan uap/gelombang panas), bukan sekadar gambar statis atau menggoyang seluruh ikon (tetap menghormati `prefers-reduced-motion: reduce`).
10. **SFX Interaktif Lengkap:** setiap modul wajib menyertakan efek suara interaktif berbasis **Web Audio API** (klik/pilih, valid vs tidak cocok/error, reaksi simulasi, *hint*, jawaban kuis benar/salah, dan perayaan misi/skor) lengkap dengan tombol **toggle suara** di header.
11. **Kompatibilitas Penuh Desktop & HP (Mouse & Layar Sentuh):** gunakan **Pointer Events** terpadu (`pointerdown/move/up/cancel`), `touch-action` yang tepat (`manipulation` untuk tombol, `none` untuk kanvas drag), area sentuh nyaman, dan hindari fitur utama berbasis *hover* saja — mengacu pada standar **`Rangkaian Listrik/`**.
12. **Konsistensi Ikon & Objek Visual (Tanpa Emoji OS):** seluruh ikon, tombol, tab, alat, dan benda eksperimen wajib memakai **inline SVG dual-tone geometris** khas WanDrone APP (`fill-opacity: 0.14–0.28`, `stroke-width: 1.7–2.1` membulat, palet ekosistem + aksen `#F59E0B`), tanpa mencampur emoji OS atau gaya ikon yang berbeda-beda.
13. **Ajarkan Konsep dari yang Termudah & Benda Sehari-hari:** setiap modul wajib menyertakan panduan konsep visual singkat bertahap (*mulai dari ide paling mudah → amati visualisasi → coba sendiri*) beserta **contoh benda sehari-hari di rumah/sekolah** agar siswa langsung mengaitkan konsep dengan kehidupan nyata.
14. **Rasio Aspek Objek Konsisten (Anti-Distorsi):** seluruh kanvas, SVG, dan objek yang diputar/digeser wajib memakai skala seragam (`scaleX === scaleY`, misalnya `Math.min(w/W, h/H)` terpusat atau `preserveAspectRatio="xMidYMid meet"`), dilarang meregangkan sumbu X dan Y berbeda.
15. **Objek Realistis & Sorotan Seleksi (Standar `Rangkaian Listrik/`):** seluruh objek simulasi wajib digambar menyerupai benda aslinya (bingkai, gradasi logam/kaca, kilau, tekstur ringan), dilengkapi **sorotan seleksi bercahaya** (`#0284c7` / `rgba(56, 189, 248, 0.65)` atau aksen `#F59E0B`), kursor `grab`/`grabbing`, dan label objek terpilih saat diinteraksikan.
16. **Materi Lengkap Satu Layar, Visual Animatif & Bahasa Deskriptif (`../materi-modal.js`):** setiap modul wajib menyediakan tombol **`Materi`** di header yang membuka tampilan **satu layar penuh lega (`100vw × 100dvh`)** berisi **Visual/Diagram SVG Animatif → Tujuan Belajar → Materi Inti bertahap sesuai fase → Contoh di Sekitar Kita → Kesimpulan**, ditulis dengan **bahasa deskriptif, konkret, dan perumpamaan sehari-hari** agar murid sekali membaca langsung paham.
17. **Tampilan Pas ke Layar & Tombol Fullscreen:** setiap modul **dan portal utama** wajib mengisi layar secara lega (`min-h-dvh`, bebas overflow horizontal) di desktop & mobile seperti **`Rangkaian Listrik/`**, serta wajib memasang tombol **`#btn-fullscreen`** langsung di HTML header (mendukung `webkitRequestFullscreen` dan tidak disembunyikan oleh `fullscreenEnabled`).
18. **Uji Tombol, Audit CP/TP & Cache-Busting:** seluruh tombol wajib berfungsi halus (tutup modal via `×`/backdrop/`Escape`, umpan balik `active:scale`), visual & misi diaudit sesuai CP/TP sasaran, dan aset JS/CSS bersama wajib memakai query *cache-buster* (`?v=...`) setiap diperbarui.

## 5. Aturan Bahasa & Tag Status
- Gunakan hanya **`Tersedia`** (untuk modul live) dan **`Segera Hadir`** (untuk modul rencana) sebagai tag status, dilengkapi tag prioritas **`Gelombang 1` / `Gelombang 2` / `Gelombang 3`**.
- Dilarang memakai tag **`BARU`** atau label internal pengembang (`PREVIEW`).
- Gunakan Bahasa Indonesia yang jelas, ramah guru & siswa SD.

## 6. Animasi & Transisi Standar (Selaras `guru.wandrone.web.id`)
- **Boot Splash (`.wan-boot-splash`):** layar pembuka gradasi biru (`#0F4593 → #0E3F82 → #0A2F66`), kartu logo putih membulat `72×72`, judul **`Media Ajar Digital`** + sublabel amber **`by WanDrone APP`**, progress bar geser (`wanSlide 1.15s infinite`), memudar halus (`opacity` `380ms`) setelah siap (`~620ms`).
- **Kartu & Kontrol:** animasi masuk kartu bertahap (`.wan-card-in`, jeda `28ms` per kartu, maks. `11` kartu awal), ikon `group-hover:scale-105`, hover kartu `-translate-y-0.5`, serta efek tekan halus `active:scale-[0.98]` pada tombol.
- **Aksesibilitas:** wajib menghormati `@media (prefers-reduced-motion: reduce)`.

