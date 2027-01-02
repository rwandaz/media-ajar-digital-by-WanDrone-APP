# Media Ajar Digital by WanDrone APP

Portal pembelajaran interaktif SD lintas **9 mata pelajaran Kurikulum Merdeka (Fase A–C)** berbasis web statis mandiri — **100% ramah layar sentuh HP, tablet, dan PC**, tanpa instalasi, tanpa login, dan tanpa backend.

- **Portal Live:** https://belajar.wandrone.web.id/
- **Repositori GitHub:** https://github.com/rwandaz/media-ajar-digital-by-WanDrone-APP
- **Acuan Capaian Pembelajaran:** Kep. Kepala BSKAP No. 046/H/KR/2025

---

## Fitur Portal Terpadu
- **Pencarian Cepat & Fokus Utama:** Hero search bar dengan pintasan keyboard `/` untuk mencari berdasarkan judul, deskripsi, mata pelajaran, fase, atau kode CP.
- **Filter Lengkap:** Chip **9 Mata Pelajaran**, dropdown **Fase (A/B/C)**, **Prioritas**, **Status (`Tersedia` / `Segera Hadir`)**, **Urutkan**, tombol **Reset**, serta toggle **Tampilan Kartu / Daftar Tabel**.
- **Navigasi Satu Ekosistem:** Setiap simulasi dilengkapi tombol **`← Portal`** (`../`) di sisi kiri header untuk kembali ke halaman utama portal.
- **Tema Resmi WanDrone APP:** Mengadopsi design system **Kemendikdasmen SiMenulis** dari **`e-raport-wandrone`** (`#0E3F82` / `#0F4593` / `#0A2F66`, aksen `#F59E0B`, latar `#F8FAFC` dot-grid, font `Plus Jakarta Sans` + `Inter` + `JetBrains Mono`).

---

## Status Media Ajar (39 Katalog)
- **Tersedia (14):**
  - [Simulasi Rangkaian Listrik](https://belajar.wandrone.web.id/Rangkaian%20Listrik/) *(IPAS · Fase B–C)*
  - [Lab Pemanas & Pendingin Wujud Zat](https://belajar.wandrone.web.id/Perubahan%20Wujud%20Zat/) *(IPAS · Fase B)*
  - [Rantai Mesin Perubahan Energi](https://belajar.wandrone.web.id/Perubahan%20Energi/) *(IPAS · Fase B)*
  - [Arena Laboratorium Gaya & Gerak](https://belajar.wandrone.web.id/Gaya%20dan%20Gerak/) *(IPAS · Fase B)*
  - [Lab Optik & Akustik SD](https://belajar.wandrone.web.id/Optik%20dan%20Akustik/) *(IPAS · Fase C)*
  - [Planetarium & Simulator Rotasi–Revolusi](https://belajar.wandrone.web.id/Planetarium/) *(IPAS · Fase C)*
  - [Simulator Organ Tubuh: Napas, Cerna & Darah](https://belajar.wandrone.web.id/Organ%20Tubuh/) *(IPAS · Fase C)*
  - [Terarium Siklus Hidup & Pulau Hijau](https://belajar.wandrone.web.id/Terarium%20Siklus%20Hidup/) *(IPAS · Fase B)*
  - [Simulator Jaring-Jaring Makanan & Ekosistem](https://belajar.wandrone.web.id/Jaring%20Makanan/) *(IPAS · Fase C)*
  - [Lab Pecahan Senilai, Desimal & Persen](https://belajar.wandrone.web.id/Pecahan%20Desimal%20Persen/) *(Matematika · Fase B)*
  - [Belajar Pola Tari](https://belajar.wandrone.web.id/Panggung%20Koreografi/) *(Seni Tari · Fase A–C)*
  - [Labirin Robot & Blok Algoritma](https://belajar.wandrone.web.id/Labirin%20Robot/) *(Koding & KA · Fase C)*
  - [Simulator Keamanan Digital & Rakit PC](https://belajar.wandrone.web.id/Keamanan%20Digital%20dan%20Rakit%20PC/) *(Koding & KA · Fase C)*
  - [Kenali Mesin & Robot Pintar](https://belajar.wandrone.web.id/Lab%20Latih%20AI/) *(Koding & KA · Fase C)*
- **Segera Hadir (25):** Rencana pengembangan lintas IPAS, Matematika, Bahasa Indonesia, Pendidikan Pancasila, Seni Rupa, Seni Musik, Seni Tari, Seni Teater, dan Koding & KA. Daftar lengkap beserta prompt pengembangan tersedia di [docs/KATALOG_MEDIA_AJAR.md](./docs/KATALOG_MEDIA_AJAR.md).

---

## Struktur Repositori

```text
media-ajar-digital-by-WanDrone-APP/
├── index.html                  # Portal Terpadu Media Ajar Digital
├── favicon.svg                 # Ikon tab bersama portal & seluruh modul
├── AGENTS.md                   # Konstitusi & aturan wajib pengembangan proyek
├── README.md                   # Dokumentasi utama
├── docs/
│   ├── DESIGN_SYSTEM.md        # Token warna, tipografi, & standar UI WanDrone APP
│   └── KATALOG_MEDIA_AJAR.md   # Katalog 39 media & blueprint prompt siap salin
├── Rangkaian Listrik/          # Modul aktif: Simulasi Rangkaian Listrik (Tersedia)
│   ├── index.html
│   ├── style.css
│   └── script.js
├── Perubahan Wujud Zat/        # Modul aktif: Lab Pemanas & Pendingin Wujud Zat (Tersedia)
│   ├── index.html
│   └── quiz-data.js
├── Perubahan Energi/           # Modul aktif: Rantai Mesin Perubahan Energi (Tersedia)
│   ├── index.html
│   └── quiz-data.js
├── Optik dan Akustik/          # Modul aktif: Lab Optik & Akustik SD (Tersedia)
│   ├── index.html
│   └── quiz-data.js
├── Pecahan Desimal Persen/     # Modul aktif: Lab Pecahan Senilai, Desimal & Persen (Tersedia)
│   ├── index.html
│   └── quiz-data.js
├── Planetarium/                # Modul aktif: Planetarium & Simulator Rotasi–Revolusi (Tersedia)
│   ├── index.html
│   └── quiz-data.js
├── WEB/                        # Tema XML Blogger & panduan embed lama
└── hapus/                      # Arsip berkas lama
```

---

## Pedoman Pengembangan & Kontribusi
Setiap modul media ajar digital baru **wajib** mematuhi:
1. [AGENTS.md](./AGENTS.md) — aturan umum, standar tag **`Tersedia`** / **`Segera Hadir`**, dan checklist rilis.
2. [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) — palet warna, tipografi, kontrak responsif, dan tombol wajib **`← Portal`** (`href="../"`).

---

## Deployment Otomatis
Repositori ini terhubung ke **Cloudflare Pages** (branch `main`, tanpa build step, output root `/`) dengan domain khusus **`https://belajar.wandrone.web.id/`**. Setiap `git push origin main` akan memperbarui situs secara otomatis.
