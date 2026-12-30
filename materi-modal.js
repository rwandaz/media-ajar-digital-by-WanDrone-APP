// Komponen Seragam Modal Materi Lengkap hingga Kesimpulan — Media Ajar Digital by WanDrone APP
// Aturan Emas no. 20: Setiap modul wajib menyediakan Materi utuh yang ramah siswa sesuai Fase A/B/C.
(function () {
  const MATERI_DATA = {
    listrik: {
      title: "Materi: Rangkaian Listrik",
      meta: "IPAS · Fase B–C (Kelas 5–6 SD)",
      goal: "Memahami syarat rangkaian listrik menyala, perbedaan rangkaian seri & paralel, sifat konduktor–isolator, serta penggunaan listrik yang aman.",
      sections: [
        {
          heading: "1. Rangkaian Tertutup vs Terbuka",
          body: "Arus listrik hanya mengalir jika kabel, baterai, dan lampu membentuk lingkaran tertutup tanpa putus. Jika ada satu celah saja atau saklar dalam posisi OFF, aliran listrik berhenti dan lampu padam."
        },
        {
          heading: "2. Rangkaian Seri & Paralel",
          body: "Pada rangkaian <strong>seri</strong> (satu jalur tanpa cabang), tegangan dibagi sehingga lampu lebih redup; bila satu putus, semua mati. Pada rangkaian <strong>paralel</strong> (bercabang), setiap lampu mendapat tegangan penuh sehingga tetap terang dan berdiri sendiri."
        },
        {
          heading: "3. Konduktor & Isolator",
          body: "<strong>Konduktor</strong> adalah benda yang menghantarkan listrik (paku besi, koin logam, kabel tembaga). <strong>Isolator</strong> menghambat arus listrik (penghapus karet, penggaris plastik, kayu kering) sehingga dipakai membungkus kabel agar aman."
        },
        {
          heading: "4. Perubahan Energi & Alat Ukur",
          body: "Baterai mengubah energi kimia menjadi listrik; panel surya mengubah cahaya menjadi listrik; bohlam menghasilkan cahaya &amp; panas; dinamo menghasilkan gerak. <strong>Voltmeter</strong> mengukur tegangan (Volt) dan <strong>Amperemeter</strong> mengukur arus (Ampere)."
        }
      ],
      examples: [
        "Saklar lampu kamar (membuka & menutup jalur listrik)",
        "Kabel listrik berbungkus karet/plastik (mencegah sengatan)",
        "Instalasi lampu rumah (dirangkai paralel agar saling bebas)"
      ],
      conclusion: "Agar listrik bekerja aman dan bermanfaat, kita memerlukan sumber energi, jalur tertutup berbahan konduktor, beban (lampu/dinamo), serta pengendali dan pelindung (saklar dan isolator). Rangkaian paralel cocok untuk rumah karena tiap lampu tetap terang dan aman diatur sendiri."
    },
    wujud: {
      title: "Materi: Perubahan Wujud Zat",
      meta: "IPAS · Fase B (Kelas 3–4 SD)",
      goal: "Mengenali 6 jenis perubahan wujud zat, memahami pengaruh panas dan dingin terhadap partikel benda, serta mengaitkannya dengan peristiwa sehari-hari.",
      sections: [
        {
          heading: "1. Tiga Wujud Zat & Partikelnya",
          body: "<strong>Padat</strong> memiliki bentuk tetap karena partikelnya sangat rapat. <strong>Cair</strong> mengalir mengikuti bentuk wadah karena partikelnya agak renggang. <strong>Gas</strong> mengisi seluruh ruang karena partikelnya berjauhan dan bergerak bebas."
        },
        {
          heading: "2. Perubahan Karena Menerima Panas",
          body: "Saat benda dipanaskan, partikel bergerak makin cepat dan renggang: <strong>mencair</strong> (padat → cair, mis. es jadi air di 0°C), <strong>menguap</strong> (cair → gas, mis. air mendidih di 100°C), dan <strong>menyublim</strong> (padat → gas, mis. kapur barus &amp; es kering)."
        },
        {
          heading: "3. Perubahan Karena Melepas Panas",
          body: "Saat didinginkan, partikel melambat dan makin rapat: <strong>membeku</strong> (cair → padat, mis. air jadi es), <strong>mengembun</strong> (gas → cair, mis. titik air di tutup kaca dingin), dan <strong>mengkristal</strong> (gas → padat, mis. bunga es atau kristal kapur barus)."
        },
        {
          heading: "4. Titik Leleh Tiap Benda Berbeda",
          body: "Tidak semua benda mencair di suhu yang sama. Di lab ini: es batu mencair di <strong>0°C</strong>, mentega sekitar <strong>32°C</strong>, cokelat sekitar <strong>34°C</strong>, dan lilin sekitar <strong>58°C</strong>."
        }
      ],
      examples: [
        "Gelas es teh berembun di bagian luar (mengembun)",
        "Cokelat batang meleleh saat digenggam (mencair)",
        "Pakaian basah kering dijemur di bawah matahari (menguap)"
      ],
      conclusion: "Perubahan wujud zat terjadi karena benda menerima atau melepas panas. Panas membuat partikel bergerak lebih cepat dan renggang (mencair, menguap, menyublim), sedangkan dingin membuat partikel melambat dan rapat (membeku, mengembun, mengkristal)."
    },
    energi: {
      title: "Materi: Perubahan Bentuk Energi",
      meta: "IPAS · Fase B (Kelas 3–4 SD)",
      goal: "Mengenal berbagai sumber dan bentuk energi serta menjelaskan alur perubahan bentuk energi dalam kehidupan sehari-hari.",
      sections: [
        {
          heading: "1. Energi Tidak Hilang, Hanya Berubah Bentuk",
          body: "Energi tidak dapat hilang begitu saja, tetapi dapat berubah dari satu bentuk ke bentuk lain: <strong>cahaya</strong>, <strong>listrik</strong>, <strong>gerak</strong>, <strong>panas</strong>, <strong>bunyi</strong>, dan <strong>kimia</strong>."
        },
        {
          heading: "2. Sumber Energi Alam & Ramah Lingkungan",
          body: "<strong>Matahari</strong> memberi cahaya &amp; panas, <strong>angin</strong> dan <strong>air mengalir</strong> memberi energi gerak. Ketiganya tersedia terus di alam dan tidak menghasilkan asap kotor."
        },
        {
          heading: "3. Peran Alat Pengubah Energi",
          body: "Setiap alat pengubah hanya cocok dengan sumber tertentu: <strong>panel surya</strong> menangkap cahaya matahari, <strong>kincir angin</strong> berputar karena angin, <strong>turbin air</strong> berputar karena air mengalir, dan <strong>dinamo</strong> mengubah gerak putar sepeda menjadi listrik."
        },
        {
          heading: "4. Energi Utama & Energi Sampingan",
          body: "Pada bohlam, listrik diubah menjadi cahaya (utama) sekaligus sedikit panas (sampingan). Pada kipas, listrik menjadi gerak; pada setrika &amp; pemanggang menjadi panas; pada radio menjadi bunyi."
        }
      ],
      examples: [
        "Senter baterai: kimia → listrik → cahaya",
        "Setrika listrik: listrik → panas",
        "Lampu sepeda berdinamo: gerak → listrik → cahaya"
      ],
      conclusion: "Semua aktivitas dan alat di sekitar kita bekerja karena perubahan bentuk energi. Memilih sumber energi yang tepat dan ramah lingkungan membantu kita hidup hemat dan menjaga Bumi tetap bersih."
    },
    optik: {
      title: "Materi: Cahaya & Bunyi",
      meta: "IPAS · Fase C (Kelas 5–6 SD)",
      goal: "Menjelaskan sifat-sifat cahaya (merambat lurus, memantul, membiaskan, menguraikan warna) dan sifat bunyi (getaran, medium, frekuensi, amplitudo).",
      sections: [
        {
          heading: "1. Sifat Cahaya & Pemantulan",
          body: "Cahaya <strong>merambat lurus</strong> sehingga benda gelap membentuk bayangan di belakangnya. Saat mengenai <strong>cermin datar</strong>, cahaya dipantulkan dengan sudut datang sama besar dengan sudut pantul (prinsip kerja periskop dan cermin spion)."
        },
        {
          heading: "2. Pembiasan, Lensa & Pelangi",
          body: "Cahaya berbelok (<strong>dibiaskan</strong>) saat berpindah dari satu benda bening ke benda bening lain. <strong>Lensa cembung</strong> mengumpulkan sinar (lup/kaca pembesar), sedangkan <strong>prisma</strong> mengurai cahaya putih menjadi spektrum pelangi (MeJiKuHiBiNiU)."
        },
        {
          heading: "3. Sumber Bunyi & Medium Rambat",
          body: "Bunyi berasal dari benda yang <strong>bergetar</strong>. Tidak seperti cahaya, bunyi <strong>wajib memiliki medium</strong> untuk merambat: paling cepat di zat padat (<strong>besi</strong>), sedang di <strong>air</strong>, lambat di <strong>udara</strong>, dan tidak bisa merambat di <strong>ruang hampa</strong>."
        },
        {
          heading: "4. Frekuensi & Amplitudo",
          body: "<strong>Frekuensi (Hz)</strong> menentukan tinggi-rendah nada (makin tinggi, gelombang makin rapat). <strong>Amplitudo</strong> menentukan keras-pelannya suara (makin besar, puncak gelombang makin tinggi)."
        }
      ],
      examples: [
        "Spion mobil & periskop sederhana (pemantulan cermin)",
        "Pelangi setelah hujan (uraian cahaya di butiran air)",
        "Bel sekolah & senar gitar (getaran bunyi lewat udara)"
      ],
      conclusion: "Cahaya dan bunyi sama-sama merupakan gelombang, tetapi berbeda sifat: cahaya merambat lurus tanpa butuh medium, sedangkan bunyi muncul dari getaran dan wajib membutuhkan zat perantara (padat, cair, atau gas)."
    },
    pecahan: {
      title: "Materi: Pecahan Senilai, Desimal & Persen",
      meta: "Matematika · Fase B (Kelas 3–4 SD)",
      goal: "Memahami hubungan pecahan senilai, bilangan desimal, dan persen secara visual, serta mengenal faktor dan kelipatan bilangan.",
      sections: [
        {
          heading: "1. Arti Pecahan & Pecahan Senilai",
          body: "Pecahan menunjukkan bagian dari keseluruhan yang sama besar (<strong>pembilang/penyebut</strong>). Dua pecahan disebut <strong>senilai</strong> jika panjang/besarnya sama, misalnya <strong>1/2 = 2/4 = 3/6 = 5/10</strong>."
        },
        {
          heading: "2. Hubungan Pecahan, Desimal & Persen",
          body: "<strong>Desimal</strong> memakai tanda koma (persepuluh/perseratus), sedangkan <strong>persen (%)</strong> berarti per seratus. Pada kotak 10×10: <strong>1/4 = 0,25 = 25%</strong>, <strong>1/2 = 0,50 = 50%</strong>, dan <strong>3/4 = 0,75 = 75%</strong>."
        },
        {
          heading: "3. Faktor Bilangan (Persegi Panjang Titik)",
          body: "<strong>Faktor</strong> adalah bilangan yang membagi habis suatu bilangan tanpa sisa. Contohnya 12 dapat disusun menjadi <strong>1×12</strong>, <strong>2×6</strong>, dan <strong>3×4</strong> — jadi faktor dari 12 adalah 1, 2, 3, 4, 6, dan 12."
        },
        {
          heading: "4. Kelipatan Bilangan",
          body: "<strong>Kelipatan</strong> diperoleh dengan melompat sama besar di garis bilangan. Misalnya kelipatan 3 adalah 3, 6, 9, 12, ... dan kelipatan 4 adalah 4, 8, 12, ... sehingga 12 merupakan kelipatan bersama keduanya."
        }
      ],
      examples: [
        "Potongan pizza atau kue (1/2, 1/4, 3/4)",
        "Baterai HP 25% (setara 1/4 penuh)",
        "Diskon toko 50% (setengah harga awal)"
      ],
      conclusion: "Pecahan, desimal, dan persen hanyalah tiga cara berbeda untuk menulis nilai bagian yang sama. Dengan bantuan pita pecahan dan kotak seratus, kita bisa membandingkan dan mengubah bentuknya dengan mudah."
    },
    planet: {
      title: "Materi: Tata Surya, Rotasi & Revolusi",
      meta: "IPAS · Fase C (Kelas 5–6 SD)",
      goal: "Memahami susunan tata surya, dampak rotasi & revolusi Bumi, perbedaan zona waktu Indonesia, perubahan fase Bulan, serta terjadinya gerhana.",
      sections: [
        {
          heading: "1. Susunan Tata Surya",
          body: "<strong>Matahari</strong> adalah bintang pusat Tata Surya yang menahan planet di orbitnya dengan gaya gravitasi. Planet berurutan dari terdekat: <strong>Merkurius, Venus, Bumi, Mars</strong> (berbatu), lalu <strong>Jupiter, Saturnus, Uranus, Neptunus</strong> (raksasa gas/es)."
        },
        {
          heading: "2. Rotasi Bumi (24 Jam)",
          body: "Bumi berputar pada porosnya dari barat ke timur setiap <strong>24 jam</strong>. Akibatnya terjadi <strong>siang–malam</strong>, gerak semu harian Matahari, serta 3 zona waktu di Indonesia (<strong>WIB, WITA, WIT</strong>)."
        },
        {
          heading: "3. Revolusi Bumi (365¼ Hari) & Musim",
          body: "Bumi mengelilingi Matahari selama <strong>365¼ hari</strong> dengan poros miring <strong>23,5°</strong>. Kemiringan ini menimbulkan 4 musim di belahan utara &amp; selatan, sedangkan Indonesia di khatulistiwa mengalami 2 musim utama (hujan &amp; kemarau)."
        },
        {
          heading: "4. Fase Bulan & Gerhana",
          body: "Perubahan bagian Bulan yang terkena sinar Matahari menghasilkan siklus <strong>fase Bulan (~29,5 hari)</strong>. Saat segaris tepat: <strong>Matahari–Bulan–Bumi</strong> memicu <strong>Gerhana Matahari</strong>, dan <strong>Matahari–Bumi–Bulan</strong> memicu <strong>Gerhana Bulan</strong>."
        }
      ],
      examples: [
        "Siang–malam & perbedaan jam WIB–WITA–WIT",
        "Kalender Masehi (365/366 hari, tahun kabisat)",
        "Kalender Hijriah (~29,5 hari per bulan dari fase Bulan)"
      ],
      conclusion: "Seluruh peristiwa langit yang kita rasakan setiap hari—siang dan malam, musim, perubahan bentuk Bulan, hingga gerhana—terjadi karena keteraturan gerak rotasi dan revolusi Bumi serta Bulan mengelilingi Matahari."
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
        display: flex; align-items: center; justify-content: center; padding: 14px;
        background: rgba(10, 47, 102, 0.56); backdrop-filter: blur(4px);
      }
      .wan-materi-backdrop.is-hidden { display: none; }
      .wan-materi-card {
        width: 100%; max-width: 640px; max-height: 90dvh;
        background: #ffffff; border-radius: 22px; border: 1px solid #e2e8f0;
        box-shadow: 0 24px 60px rgba(15, 23, 42, 0.28);
        display: flex; flex-direction: column; overflow: hidden;
        font-family: "Inter", system-ui, sans-serif; color: #0f172a;
      }
      .wan-materi-bar { height: 5px; background: linear-gradient(90deg, #0f4593, #1d4ed8, #f59e0b); flex-shrink: 0; }
      .wan-materi-head {
        padding: 14px 18px; border-bottom: 1px solid #e2e8f0;
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
      }
      .wan-materi-title { font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 16px; font-weight: 800; margin: 0; color: #0f172a; }
      .wan-materi-meta { font-size: 11px; font-weight: 700; color: #0e3f82; margin-top: 2px; }
      .wan-materi-close {
        width: 34px; height: 34px; border-radius: 10px; border: 1px solid #e2e8f0;
        background: #fff; color: #475569; cursor: pointer; display: inline-flex;
        align-items: center; justify-content: center; flex-shrink: 0;
      }
      .wan-materi-close:hover { background: #f1f5f9; }
      .wan-materi-body { padding: 16px 18px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; }
      .wan-materi-goal {
        border-radius: 14px; background: #eff6ff; border: 1px solid #bfdbfe;
        padding: 11px 13px; font-size: 12.5px; line-height: 1.5; color: #0a2f66;
      }
      .wan-materi-sec {
        border-radius: 14px; background: #f8fafc; border: 1px solid #e2e8f0;
        padding: 11px 13px; font-size: 12.5px; line-height: 1.55; color: #334155;
      }
      .wan-materi-sec h4 { margin: 0 0 4px; font-size: 13px; font-weight: 800; color: #0f172a; }
      .wan-materi-ex {
        border-radius: 14px; background: #fffbeb; border: 1px solid #fcd34d;
        padding: 11px 13px; font-size: 12px; line-height: 1.5; color: #78350f;
      }
      .wan-materi-ex ul { margin: 4px 0 0 18px; padding: 0; }
      .wan-materi-conc {
        border-radius: 14px; background: #ecfdf5; border: 2px solid #10b981;
        padding: 12px 14px; font-size: 12.5px; line-height: 1.55; color: #064e3b;
      }
      .wan-materi-foot {
        padding: 12px 18px; border-top: 1px solid #e2e8f0; background: #f8fafc;
        display: flex; justify-content: flex-end;
      }
      .wan-materi-ok {
        height: 36px; padding: 0 18px; border-radius: 12px; border: none;
        background: #0e3f82; color: #fff; font-size: 12px; font-weight: 800; cursor: pointer;
      }
      .wan-materi-ok:hover { background: #0a2f66; }
      @media (max-width: 440px) {
        .wan-materi-btn-label { display: none; }
        .wan-materi-btn { padding: 0; width: 36px; }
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
          <div class="wan-materi-goal"><strong>Tujuan Belajar:</strong> ${data.goal}</div>
          ${data.sections.map(s => `<div class="wan-materi-sec"><h4>${s.heading}</h4><div>${s.body}</div></div>`).join("")}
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

    // Tombol Fullscreen seragam di header (Aturan Emas no. 21)
    if (!document.getElementById("btn-fullscreen") && document.fullscreenEnabled !== false) {
      const fsBtn = document.createElement("button");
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
      const icoExpand = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>`;
      const icoExit = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;"><path d="M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3"/></svg>`;
      fsBtn.innerHTML = icoExpand;
      const syncFs = () => {
        const isFs = Boolean(document.fullscreenElement);
        fsBtn.innerHTML = isFs ? icoExit : icoExpand;
        fsBtn.title = isFs ? "Keluar Layar Penuh" : "Layar Penuh";
      };
      fsBtn.addEventListener("click", () => {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.().catch(() => {});
        } else {
          document.exitFullscreen?.().catch(() => {});
        }
      });
      document.addEventListener("fullscreenchange", syncFs);
      helpBtn.parentNode.insertBefore(fsBtn, helpBtn.nextSibling);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
