// Komponen Seragam Kuis Interaktif Berbentuk Slide Bervisualisasi — Media Ajar Digital by WanDrone APP
// Aturan Emas no. 11: 5 soal acak dari bank minimal 50 soal, setiap slide wajib bervisualisasi, kompatibel Desktop & HP.
(function () {
  const LETTERS = ["A", "B", "C", "D"];

  // Pemetaan visual SVG animatif sesuai modul & topik soal (tanpa membocorkan jawaban)
  const VIS = {
    listrik_closed: {
      cap: "Rangkaian tertutup & aliran listrik dari kutub (+) ke (−)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="20" width="320" height="160" rx="16" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>
        <rect x="64" y="54" width="232" height="92" rx="14" fill="none" stroke="#0e3f82" stroke-width="4"/>
        <rect x="64" y="54" width="232" height="92" rx="14" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="7 9" class="wq-flow"/>
        <rect x="48" y="80" width="32" height="40" rx="5" fill="#0f4593"/><rect x="55" y="72" width="18" height="8" rx="2" fill="#f59e0b"/>
        <text x="64" y="105" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">1.5V</text>
        <circle cx="180" cy="54" r="22" fill="#fef08a" opacity="0.72" class="wq-pulse"/>
        <circle cx="180" cy="54" r="14" fill="#facc15" stroke="#d97706" stroke-width="2"/>
        <line x1="158" y1="146" x2="202" y2="146" stroke="#059669" stroke-width="5" stroke-linecap="round"/>
        <circle cx="158" cy="146" r="4" fill="#0f172a"/><circle cx="202" cy="146" r="4" fill="#0f172a"/>
      </svg>`
    },
    listrik_sp: {
      cap: "Perbandingan susunan satu jalur (seri) dan bercabang (paralel)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="14" width="164" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd"/>
        <text x="92" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">JALUR SERI</text>
        <rect x="34" y="62" width="116" height="80" rx="10" fill="none" stroke="#0e3f82" stroke-width="3"/>
        <circle cx="68" cy="62" r="11" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/>
        <circle cx="116" cy="62" r="11" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/>
        <rect x="76" y="132" width="32" height="18" rx="4" fill="#0f4593"/>
        <rect x="186" y="14" width="164" height="172" rx="14" fill="#f0fdfa" stroke="#5eead4"/>
        <text x="268" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">JALUR PARALEL</text>
        <rect x="210" y="54" width="116" height="90" rx="10" fill="none" stroke="#0d9488" stroke-width="3"/>
        <line x1="210" y1="98" x2="326" y2="98" stroke="#0d9488" stroke-width="3"/>
        <circle cx="268" cy="54" r="12" fill="#facc15" stroke="#d97706" stroke-width="1.6" class="wq-pulse"/>
        <circle cx="268" cy="98" r="12" fill="#facc15" stroke="#d97706" stroke-width="1.6" class="wq-pulse"/>
        <rect x="252" y="134" width="32" height="18" rx="4" fill="#0f4593"/>
      </svg>`
    },
    listrik_mat: {
      cap: "Menguji sifat bahan terhadap aliran listrik & keselamatan",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="16" width="160" height="168" rx="14" fill="#ecfdf5" stroke="#6ee7b7"/>
        <text x="92" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">LOGAM / TEMBAGA</text>
        <rect x="36" y="76" width="112" height="18" rx="9" fill="#64748b"/>
        <line x1="36" y1="85" x2="148" y2="85" stroke="#fde047" stroke-width="3" stroke-dasharray="6 8" class="wq-flow"/>
        <circle cx="92" cy="134" r="18" fill="#f59e0b" fill-opacity="0.25" stroke="#d97706" stroke-width="2"/>
        <rect x="188" y="16" width="160" height="168" rx="14" fill="#fffbeb" stroke="#fcd34d"/>
        <text x="268" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">KARET / KAYU / PLASTIK</text>
        <rect x="212" y="76" width="112" height="22" rx="6" fill="#d97706" fill-opacity="0.35" stroke="#92400e" stroke-width="1.8"/>
        <rect x="226" y="116" width="84" height="32" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
      </svg>`
    },
    listrik_dev: {
      cap: "Sumber daya, perubahan energi listrik, dan alat ukur V / A",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="34" width="100" height="132" rx="14" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
        <text x="66" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#0e3f82">SUMBER</text>
        <text x="66" y="116" text-anchor="middle" font-size="10" fill="#475569">Baterai / Surya</text>
        <path d="M120 100 H156" stroke="#f59e0b" stroke-width="4" stroke-dasharray="5 5" class="wq-flow"/>
        <circle cx="192" cy="70" r="22" fill="#fef08a" stroke="#d97706" stroke-width="2" class="wq-pulse"/>
        <circle cx="192" cy="134" r="22" fill="#dbeafe" stroke="#0e3f82" stroke-width="2"/>
        <path d="M192 118 v32 M176 134 h32" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
        <rect x="242" y="42" width="100" height="50" rx="12" fill="#eff6ff" stroke="#0e3f82" stroke-width="2"/>
        <text x="292" y="72" text-anchor="middle" font-size="14" font-weight="800" fill="#0e3f82">V · Volt</text>
        <rect x="242" y="108" width="100" height="50" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
        <text x="292" y="138" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">A · Ampere</text>
      </svg>`
    },
    wujud_part: {
      cap: "Susunan partikel padat, cair, dan gas saat menerima atau melepas panas",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="16" width="106" height="168" rx="14" fill="#eff6ff" stroke="#93c5fd"/>
        <text x="63" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">PADAT</text>
        <g fill="#0e3f82" class="wq-vib"><circle cx="43" cy="84" r="7"/><circle cx="63" cy="84" r="7"/><circle cx="83" cy="84" r="7"/><circle cx="43" cy="106" r="7"/><circle cx="63" cy="106" r="7"/><circle cx="83" cy="106" r="7"/><circle cx="43" cy="128" r="7"/><circle cx="63" cy="128" r="7"/><circle cx="83" cy="128" r="7"/></g>
        <rect x="127" y="16" width="106" height="168" rx="14" fill="#f0fdfa" stroke="#5eead4"/>
        <text x="180" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">CAIR</text>
        <g fill="#0284c7" class="wq-drift"><circle cx="154" cy="92" r="7"/><circle cx="182" cy="86" r="7"/><circle cx="206" cy="98" r="7"/><circle cx="156" cy="118" r="7"/><circle cx="184" cy="122" r="7"/><circle cx="204" cy="126" r="7"/></g>
        <rect x="244" y="16" width="106" height="168" rx="14" fill="#fffbeb" stroke="#fcd34d"/>
        <text x="297" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">GAS</text>
        <g fill="#f59e0b" class="wq-float"><circle cx="268" cy="76" r="6"/><circle cx="318" cy="86" r="6"/><circle cx="290" cy="110" r="6"/><circle cx="322" cy="134" r="6"/><circle cx="270" cy="140" r="6"/></g>
      </svg>`
    },
    wujud_temp: {
      cap: "Arah perubahan wujud zat akibat menerima (+) atau melepas (−) panas",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="18" width="332" height="164" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>
        <rect x="34" y="72" width="76" height="56" rx="10" fill="#dbeafe" stroke="#0e3f82" stroke-width="2"/><text x="72" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">PADAT</text>
        <rect x="142" y="72" width="76" height="56" rx="10" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/><text x="180" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">CAIR</text>
        <rect x="250" y="72" width="76" height="56" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="288" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">GAS</text>
        <path d="M112 90 H140 M220 90 H248" stroke="#ea580c" stroke-width="3" stroke-dasharray="5 5" class="wq-flow"/>
        <path d="M248 112 H220 M140 112 H112" stroke="#0284c7" stroke-width="3" stroke-dasharray="5 5" class="wq-flow"/>
        <text x="180" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="#c2410c">+ Terima Panas →</text>
        <text x="180" y="158" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">← Lepas Panas −</text>
      </svg>`
    },
    energi_chain: {
      cap: "Rantai perubahan energi dari sumber awal menuju hasil utama & sampingan",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="64" width="88" height="72" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <circle cx="60" cy="92" r="14" fill="#facc15" class="wq-pulse"/>
        <text x="60" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">SUMBER</text>
        <path d="M108 100 H134" stroke="#f59e0b" stroke-width="4" stroke-dasharray="5 5" class="wq-flow"/>
        <rect x="136" y="64" width="88" height="72" rx="14" fill="#eff6ff" stroke="#0e3f82" stroke-width="2"/>
        <text x="180" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e3f82">ALAT</text>
        <text x="180" y="114" text-anchor="middle" font-size="9.5" fill="#475569">Pengubah</text>
        <path d="M228 100 H254" stroke="#059669" stroke-width="4" stroke-dasharray="5 5" class="wq-flow"/>
        <rect x="256" y="64" width="88" height="72" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
        <text x="300" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">HASIL</text>
        <text x="300" y="114" text-anchor="middle" font-size="9.5" fill="#047857">Energi Baru</text>
      </svg>`
    },
    energi_clean: {
      cap: "Sumber energi alam bersih & terbarukan: Matahari, Angin, Air",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="20" width="104" height="160" rx="14" fill="#fefce8" stroke="#fde047"/>
        <circle cx="64" cy="82" r="24" fill="#facc15" class="wq-pulse"/><text x="64" y="140" text-anchor="middle" font-size="10.5" font-weight="800" fill="#854d0e">SURYA</text>
        <rect x="128" y="20" width="104" height="160" rx="14" fill="#f0f9ff" stroke="#7dd3fc"/>
        <line x1="180" y1="84" x2="180" y2="118" stroke="#334155" stroke-width="4"/>
        <path d="M180 82 L180 54 M180 82 L204 96 M180 82 L156 96" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
        <text x="180" y="140" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">ANGIN</text>
        <rect x="244" y="20" width="104" height="160" rx="14" fill="#ecfdf5" stroke="#6ee7b7"/>
        <path d="M266 88 Q282 68 296 88 T326 88" fill="none" stroke="#0d9488" stroke-width="5" stroke-linecap="round" class="wq-drift"/>
        <text x="296" y="140" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">AIR</text>
      </svg>`
    },
    optik_light: {
      cap: "Perambatan cahaya lurus, pemantulan cermin & penguraian prisma",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="16" width="332" height="168" rx="14" fill="#0f172a"/>
        <path d="M28 100 H140" stroke="#fef08a" stroke-width="5"/>
        <polygon points="154,50 206,146 102,146" fill="rgba(186,230,253,0.22)" stroke="#7dd3fc" stroke-width="2.5"/>
        <line x1="178" y1="96" x2="328" y2="54" stroke="#ef4444" stroke-width="4"/>
        <line x1="181" y1="102" x2="328" y2="78" stroke="#f97316" stroke-width="4"/>
        <line x1="184" y1="108" x2="328" y2="100" stroke="#facc15" stroke-width="4"/>
        <line x1="187" y1="114" x2="328" y2="122" stroke="#22c55e" stroke-width="4"/>
        <line x1="190" y1="120" x2="328" y2="146" stroke="#3b82f6" stroke-width="4"/>
      </svg>`
    },
    optik_sound: {
      cap: "Getaran sumber bunyi & karakteristik gelombang (frekuensi / amplitudo)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="18" width="332" height="164" rx="14" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.6"/>
        <path d="M30 74 Q48 36 66 74 T102 74 T138 74 T174 74 T210 74 T246 74 T282 74 T318 74" fill="none" stroke="#0e3f82" stroke-width="3.2"/>
        <text x="180" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e3f82">Rapat = Nada Tinggi (Frekuensi)</text>
        <path d="M30 144 Q66 112 102 144 T174 144 T246 144 T318 144" fill="none" stroke="#d97706" stroke-width="3.5"/>
        <text x="180" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">Tinggi = Suara Keras (Amplitudo)</text>
      </svg>`
    },
    pecahan_frac: {
      cap: "Visualisasi bagian sama besar, pecahan senilai, desimal & persen",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="16" width="332" height="168" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>
        <g transform="translate(88,100)"><circle r="48" fill="#e2e8f0" stroke="#0e3f82" stroke-width="2.2"/><path d="M0 0 L0 -48 A48 48 0 0 1 48 0 Z" fill="#f59e0b"/><path d="M0 0 L48 0 A48 48 0 0 1 0 48 Z" fill="#0d9488"/><line x1="-48" y1="0" x2="48" y2="0" stroke="#0e3f82" stroke-width="1.6"/><line x1="0" y1="-48" x2="0" y2="48" stroke="#0e3f82" stroke-width="1.6"/></g>
        <rect x="164" y="48" width="156" height="32" rx="8" fill="#0e3f82"/><text x="242" y="69" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">Pecahan (a/b)</text>
        <rect x="164" y="88" width="156" height="32" rx="8" fill="#0d9488"/><text x="242" y="109" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">Desimal (0,…)</text>
        <rect x="164" y="128" width="156" height="32" rx="8" fill="#f59e0b"/><text x="242" y="149" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">Persen (…%)</text>
      </svg>`
    },
    pecahan_fk: {
      cap: "Susunan titik faktor & loncatan kelipatan yang sama besar",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="16" width="332" height="168" rx="14" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.6"/>
        <g fill="#0e3f82">${[0,1,2].map(r=>[0,1,2,3].map(c=>`<circle cx="${46+c*26}" cy="${58+r*26}" r="7"/>`).join("")).join("")}</g>
        <text x="86" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e3f82">Faktor (Susunan)</text>
        <line x1="176" y1="112" x2="326" y2="112" stroke="#334155" stroke-width="2.6"/>
        ${[0,1,2,3].map(i=>`<circle cx="${188+i*42}" cy="112" r="5" fill="#0d9488"/>`).join("")}
        ${[0,1,2].map(i=>`<path d="M${188+i*42} 106 Q${209+i*42} 64 ${230+i*42} 106" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-dasharray="5 4" class="wq-flow"/>`).join("")}
        <text x="251" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">Kelipatan (Loncatan)</text>
      </svg>`
    },
    planet_solar: {
      cap: "Susunan Matahari & 8 planet yang mengorbit dalam Tata Surya",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="10" width="348" height="180" rx="14" fill="#050d26"/>
        <circle cx="34" cy="100" r="24" fill="#facc15" class="wq-pulse"/>
        <circle cx="78" cy="100" r="5" fill="#94a3b8"/><circle cx="102" cy="100" r="7.5" fill="#fb923c"/>
        <circle cx="130" cy="100" r="8.5" fill="#0ea5e9"/><circle cx="156" cy="100" r="6" fill="#ef4444"/>
        <circle cx="202" cy="100" r="19" fill="#d97706"/>
        <ellipse cx="256" cy="100" rx="26" ry="7" fill="none" stroke="#fde68a" stroke-width="3.5" transform="rotate(-16 256 100)"/>
        <circle cx="256" cy="100" r="14" fill="#eab308"/>
        <circle cx="300" cy="100" r="11" fill="#22d3ee"/><circle cx="332" cy="100" r="10.5" fill="#3b82f6"/>
      </svg>`
    },
    planet_earth: {
      cap: "Rotasi 24 jam (siang–malam, WIB/WITA/WIT) & Revolusi 365¼ hari (musim)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="10" width="348" height="180" rx="14" fill="#050d26"/>
        <circle cx="38" cy="100" r="24" fill="#facc15" opacity="0.92" class="wq-pulse"/>
        <path d="M72 80 H126 M72 100 H126 M72 120 H126" stroke="#fde047" stroke-width="2" stroke-dasharray="5 5" class="wq-flow"/>
        <g transform="translate(188,100) rotate(23.5)">
          <line y1="-60" y2="60" stroke="#fde047" stroke-width="1.8" stroke-dasharray="4 3"/>
          <circle r="44" fill="#0284c7" stroke="#7dd3fc" stroke-width="2"/>
          <path d="M0 -44 A44 44 0 0 1 0 44 Z" fill="rgba(2,6,23,0.68)"/>
        </g>
        <text x="298" y="88" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde68a">WIB · WITA · WIT</text>
        <text x="298" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#bae6fd">Sumbu 23,5°</text>
      </svg>`
    },
    planet_moon: {
      cap: "Fase Bulan (~29,5 hari) dan posisi segaris saat Gerhana Matahari / Bulan",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="10" width="348" height="180" rx="14" fill="#050d26"/>
        <circle cx="34" cy="100" r="24" fill="#facc15"/>
        <circle cx="180" cy="100" r="22" fill="#0284c7" stroke="#7dd3fc" stroke-width="2"/>
        <circle cx="180" cy="100" r="74" fill="none" stroke="#64748b" stroke-dasharray="4 4"/>
        <circle cx="106" cy="100" r="9" fill="#334155" stroke="#fde047" stroke-width="1.5"/>
        <circle cx="254" cy="100" r="9" fill="#ef4444" stroke="#fca5a5" stroke-width="1.5"/>
        <circle cx="180" cy="26" r="8" fill="#cbd5e1"/><circle cx="180" cy="174" r="8" fill="#cbd5e1"/>
      </svg>`
    },
    summary: {
      cap: "Hasil latihan kuis 5 soal acak dari bank 50 soal unik",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="16" width="332" height="168" rx="16" fill="#ecfdf5" stroke="#34d399" stroke-width="1.8"/>
        <circle cx="180" cy="76" r="34" fill="#10b981" class="wq-pulse"/>
        <path d="M163 76 L175 88 L199 63" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="180" y="138" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">Kuis Selesai!</text>
        <text x="180" y="159" text-anchor="middle" font-size="11" font-weight="600" fill="#047857">Ulangi untuk mendapatkan 5 soal acak baru</text>
      </svg>`
    }
  };

  function pickVisual(modul, topic) {
    const t = String(topic || "").toLowerCase();
    if (modul === "listrik") {
      if (t.includes("seri") || t.includes("paralel") || t.includes("perbandingan")) return VIS.listrik_sp;
      if (t.includes("konduktor") || t.includes("isolator") || t.includes("keselamatan") || t.includes("resistor")) return VIS.listrik_mat;
      if (t.includes("dinamo") || t.includes("surya") || t.includes("ukur") || t.includes("baterai") || t.includes("tegangan") || t.includes("energi")) return VIS.listrik_dev;
      return VIS.listrik_closed;
    }
    if (modul === "wujud") {
      if (t.includes("partikel") || t.includes("perbandingan")) return VIS.wujud_part;
      return VIS.wujud_temp;
    }
    if (modul === "energi") {
      if (t.includes("alam") || t.includes("ramah") || t.includes("alternatif") || t.includes("hemat")) return VIS.energi_clean;
      return VIS.energi_chain;
    }
    if (modul === "optik") {
      if (t.includes("bunyi") || t.includes("nada") || t.includes("frekuensi") || t.includes("amplitudo") || t.includes("gelombang") || t.includes("musik") || t.includes("telinga") || t.includes("gaung") || t.includes("gema") || t.includes("ultrasonik")) return VIS.optik_sound;
      return VIS.optik_light;
    }
    if (modul === "pecahan") {
      if (t.includes("faktor") || t.includes("kelipatan")) return VIS.pecahan_fk;
      return VIS.pecahan_frac;
    }
    if (modul === "planet") {
      if (t.includes("bulan") || t.includes("gerhana") || t.includes("umbra") || t.includes("pasang")) return VIS.planet_moon;
      if (t.includes("rotasi") || t.includes("waktu") || t.includes("revolusi") || t.includes("musim") || t.includes("iklim") || t.includes("kabisat") || t.includes("siang") || t.includes("bayangan")) return VIS.planet_earth;
      return VIS.planet_solar;
    }
    return VIS.summary;
  }

  function injectStyles() {
    if (document.getElementById("wan-quiz-slide-style")) return;
    const st = document.createElement("style");
    st.id = "wan-quiz-slide-style";
    st.textContent = `
      .wq-backdrop { position: fixed !important; inset: 0 !important; z-index: 100000 !important; width: 100vw !important; height: 100dvh !important; background: #f8fafc; display: flex; flex-direction: column; overflow: hidden; font-family: "Inter", system-ui, sans-serif; color: #0f172a; }
      .wq-backdrop.is-hidden { display: none !important; }
      .wq-bar { height: 5px; background: linear-gradient(90deg, #0f4593, #1d4ed8, #f59e0b); flex-shrink: 0; }
      .wq-head { padding: 10px 18px; border-bottom: 1px solid #e2e8f0; background: #fff; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-shrink: 0; }
      .wq-title { margin: 0; font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 16px; font-weight: 800; color: #0f172a; }
      .wq-meta { font-size: 11px; font-weight: 700; color: #059669; margin-top: 1px; }
      .wq-close { width: 34px; height: 34px; border-radius: 10px; border: 1px solid #cbd5e1; background: #fff; color: #334155; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
      .wq-close:hover { background: #f1f5f9; }
      .wq-progress { height: 4px; background: #e2e8f0; flex-shrink: 0; overflow: hidden; }
      .wq-progress-fill { height: 100%; background: linear-gradient(90deg, #0e3f82, #059669, #f59e0b); transition: width 240ms ease; }
      .wq-body { flex: 1; min-height: 0; overflow-y: auto; padding: 16px 14px; display: flex; flex-direction: column; align-items: center; justify-content: center; box-sizing: border-box; }
      .wq-slide { width: 100%; max-width: 1040px; margin: auto; display: flex; flex-direction: column; gap: 14px; animation: wqIn 220ms cubic-bezier(0.16, 1, 0.3, 1); }
      @keyframes wqIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      .wq-visual { border-radius: 18px; background: #fff; border: 1px solid #cbd5e1; padding: 14px; text-align: center; box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06); display: flex; flex-direction: column; justify-content: center; align-items: center; min-height: 180px; }
      .wq-svg { width: 100%; height: auto; max-height: 280px; display: block; margin: 0 auto; }
      .wq-cap { font-size: 11.5px; font-weight: 700; color: #475569; margin-top: 8px; line-height: 1.4; }
      .wq-panel { border-radius: 18px; background: #fff; border: 1px solid #e2e8f0; padding: 18px 20px; box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04); display: flex; flex-direction: column; gap: 12px; }
      .wq-badges { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
      .wq-badge { padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 800; background: #eff6ff; color: #0e3f82; border: 1px solid #bfdbfe; }
      .wq-lvl { padding: 3px 9px; border-radius: 999px; font-size: 10.5px; font-weight: 800; background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; }
      .wq-lvl.is-mid { background: #eff6ff; color: #0e3f82; border-color: #bfdbfe; }
      .wq-lvl.is-hard { background: #fff1f2; color: #9f1239; border-color: #fecdd3; }
      .wq-q { margin: 0; font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 16.5px; font-weight: 800; line-height: 1.4; color: #0f172a; }
      .wq-opts { display: flex; flex-direction: column; gap: 8px; }
      .wq-opt { width: 100%; min-height: 44px; padding: 9px 12px; border-radius: 12px; border: 1.5px solid #cbd5e1; background: #fff; color: #0f172a; text-align: left; font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 10px; cursor: pointer; touch-action: manipulation; transition: all 140ms ease; }
      .wq-opt:hover:not(:disabled) { border-color: #0e3f82; background: #eff6ff; }
      .wq-opt:disabled { cursor: default; }
      .wq-opt-key { width: 26px; height: 26px; border-radius: 8px; background: #f1f5f9; color: #0e3f82; font-family: "JetBrains Mono", monospace; font-size: 12px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
      .wq-opt.is-right { border-color: #059669; background: #ecfdf5; color: #065f46; }
      .wq-opt.is-right .wq-opt-key { background: #059669; color: #fff; }
      .wq-opt.is-wrong { border-color: #dc2626; background: #fef2f2; color: #991b1b; }
      .wq-opt.is-wrong .wq-opt-key { background: #dc2626; color: #fff; }
      .wq-explain { border-radius: 12px; padding: 11px 13px; font-size: 12.5px; line-height: 1.55; border: 1.5px solid #6ee7b7; background: #ecfdf5; color: #064e3b; }
      .wq-explain.is-wrong { border-color: #fca5a5; background: #fef2f2; color: #7f1d1d; }
      .wq-score { text-align: center; padding: 10px 0; }
      .wq-score-num { font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 42px; font-weight: 900; color: #0e3f82; line-height: 1.1; }
      .wq-foot { padding: 10px 14px; border-top: 1px solid #e2e8f0; background: #fff; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-shrink: 0; }
      .wq-dots { display: flex; align-items: center; justify-content: center; gap: 6px; }
      .wq-dot { width: 8px; height: 8px; border-radius: 999px; border: none; padding: 0; background: #cbd5e1; cursor: pointer; transition: width 180ms ease, background 180ms ease; }
      .wq-dot.is-active { width: 22px; background: #0e3f82; }
      .wq-dot.is-ok { background: #10b981; }
      .wq-dot.is-bad { background: #ef4444; }
      .wq-nav { height: 38px; padding: 0 15px; border-radius: 12px; border: 1px solid #cbd5e1; background: #fff; color: #0f172a; font-size: 12.5px; font-weight: 800; cursor: pointer; touch-action: manipulation; flex-shrink: 0; transition: all 140ms ease; }
      .wq-nav:hover:not(:disabled) { background: #eff6ff; border-color: #93c5fd; color: #0e3f82; }
      .wq-nav:disabled { opacity: 0.4; cursor: not-allowed; }
      .wq-nav.is-primary { background: #0e3f82; border-color: #0e3f82; color: #fff; }
      .wq-nav.is-primary:hover:not(:disabled) { background: #0a2f66; border-color: #0a2f66; color: #fff; }
      .wq-counter { font-family: "JetBrains Mono", monospace; font-size: 11px; font-weight: 700; color: #475569; }
      @keyframes wqFlow { to { stroke-dashoffset: -32; } }
      @keyframes wqPulse { 0%, 100% { transform: scale(1); opacity: 0.92; } 50% { transform: scale(1.06); opacity: 1; } }
      @keyframes wqVib { 0%, 100% { transform: translate(0, 0); } 25% { transform: translate(1.2px, -0.8px); } 75% { transform: translate(-1.2px, 0.8px); } }
      @keyframes wqDrift { 0%, 100% { transform: translateX(-3px); } 50% { transform: translateX(3px); } }
      @keyframes wqFloat { 0%, 100% { transform: translateY(-4px); } 50% { transform: translateY(4px); } }
      .wq-flow { animation: wqFlow 1.2s linear infinite; }
      .wq-pulse { transform-box: fill-box; transform-origin: center; animation: wqPulse 1.6s ease-in-out infinite; }
      .wq-vib { animation: wqVib 0.35s linear infinite; }
      .wq-drift { animation: wqDrift 1.8s ease-in-out infinite; }
      .wq-float { animation: wqFloat 1.5s ease-in-out infinite; }
      @media (min-width: 860px) {
        .wq-body { padding: 20px 28px; }
        .wq-slide { display: grid; grid-template-columns: minmax(380px, 46%) 1fr; gap: 22px; align-items: stretch; }
        .wq-visual { min-height: 360px; padding: 20px; }
        .wq-panel { padding: 24px 26px; justify-content: center; }
        .wq-svg { max-height: 340px; }
        .wq-q { font-size: 19px; }
        .wq-foot { padding: 12px 24px; }
      }
      @media (max-width: 639px) {
        .wq-title { font-size: 14.5px; }
        .wq-q { font-size: 15px; }
        .wq-panel { padding: 14px; }
        .wq-visual { padding: 10px; min-height: 150px; }
        .wq-nav { height: 36px; padding: 0 11px; font-size: 12px; }
        .wq-counter { display: none; }
      }
      @media (prefers-reduced-motion: reduce) {
        .wq-flow, .wq-pulse, .wq-vib, .wq-drift, .wq-float, .wq-slide { animation: none !important; }
      }
    `;
    document.head.appendChild(st);
  }

  function shuffle(arr) {
    const c = arr.slice();
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  }

  function init() {
    const scriptTag = document.currentScript || document.querySelector("script[data-quiz-modul]");
    const modul = scriptTag ? scriptTag.getAttribute("data-quiz-modul") : "";
    const bankName = scriptTag ? scriptTag.getAttribute("data-quiz-bank") : "";
    const quizBtn = document.getElementById("tab-quiz");
    if (!modul || !bankName || !quizBtn) return;

    injectStyles();

    const backdrop = document.createElement("div");
    backdrop.id = "wan-quiz-slide-modal";
    backdrop.className = "wq-backdrop is-hidden";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.innerHTML = `
      <div class="wq-bar"></div>
      <div class="wq-head">
        <div style="min-width:0;">
          <h3 class="wq-title">Kuis Interaktif (Slide)</h3>
          <div class="wq-meta" id="wq-meta">5 soal acak dari 50 soal</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
          <span class="wq-counter" id="wq-counter">1 / 6</span>
          <button type="button" class="wq-close" aria-label="Tutup Kuis">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="width:16px;height:16px;"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
      </div>
      <div class="wq-progress"><div class="wq-progress-fill" id="wq-progress"></div></div>
      <div class="wq-body" id="wq-stage"></div>
      <div class="wq-foot">
        <button type="button" class="wq-nav" id="wq-prev">← Sebelumnya</button>
        <div class="wq-dots" id="wq-dots" aria-label="Pilih slide kuis"></div>
        <button type="button" class="wq-nav is-primary" id="wq-next">Berikutnya →</button>
      </div>
    `;
    document.body.appendChild(backdrop);

    const stage = backdrop.querySelector("#wq-stage");
    const dotsEl = backdrop.querySelector("#wq-dots");
    const prevBtn = backdrop.querySelector("#wq-prev");
    const nextBtn = backdrop.querySelector("#wq-next");
    const counterEl = backdrop.querySelector("#wq-counter");
    const progressEl = backdrop.querySelector("#wq-progress");
    const metaEl = backdrop.querySelector("#wq-meta");

    let session = { qs: [], ans: [], idx: 0 };

    function render() {
      const totalSlides = session.qs.length + 1; // 5 soal + 1 slide ringkasan
      const isSummary = session.idx >= session.qs.length;
      counterEl.textContent = `${session.idx + 1} / ${totalSlides}`;
      progressEl.style.width = `${((session.idx + 1) / totalSlides) * 100}%`;
      prevBtn.disabled = session.idx === 0;
      nextBtn.textContent = isSummary ? "Selesai ✓" : (session.idx === session.qs.length - 1 ? "Lihat Skor →" : "Berikutnya →");

      dotsEl.innerHTML = Array.from({ length: totalSlides }, (_, i) => {
        const cls = ["wq-dot"];
        if (i === session.idx) cls.push("is-active");
        else if (i < session.qs.length && session.ans[i] !== undefined) {
          cls.push(session.ans[i] === session.qs[i].answer ? "is-ok" : "is-bad");
        }
        return `<button type="button" class="${cls.join(" ")}" data-i="${i}" aria-label="${i < session.qs.length ? `Soal ${i + 1}` : "Ringkasan"}"></button>`;
      }).join("");

      if (isSummary) {
        const correct = session.qs.reduce((acc, q, i) => acc + (session.ans[i] === q.answer ? 1 : 0), 0);
        const answered = session.ans.filter(x => x !== undefined).length;
        const msg = correct === session.qs.length
          ? "Luar biasa! Semua jawabanmu benar."
          : correct >= 3
          ? "Bagus sekali! Terus berlatih agar semakin mantap."
          : "Tidak apa-apa, pelajari pembahasan tiap soal lalu coba lagi ya!";
        stage.innerHTML = `
          <div class="wq-slide">
            <div class="wq-visual">${VIS.summary.svg}<div class="wq-cap">${VIS.summary.cap}</div></div>
            <div class="wq-panel">
              <div class="wq-score">
                <div class="wq-badge" style="margin-bottom:10px;">Ringkasan Skor</div>
                <div class="wq-score-num">${correct} / ${session.qs.length}</div>
                <p style="font-size:13.5px;color:#334155;margin:10px 0 18px;line-height:1.55;">${msg}<br><span style="font-size:12px;color:#64748b;">Terjawab: ${answered} dari ${session.qs.length} soal</span></p>
                <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                  <button type="button" id="wq-retry" class="wq-nav is-primary">Ulangi 5 Soal Acak</button>
                  <button type="button" id="wq-done" class="wq-nav">Kembali ke Simulasi</button>
                </div>
              </div>
            </div>
          </div>`;
        stage.querySelector("#wq-retry").addEventListener("click", startSession);
        stage.querySelector("#wq-done").addEventListener("click", close);
        return;
      }

      const q = session.qs[session.idx];
      const chosen = session.ans[session.idx];
      const locked = chosen !== undefined;
      const vis = pickVisual(modul, q.topic);
      const lvlCls = q.level === "Mahir" ? "is-hard" : q.level === "Menengah" ? "is-mid" : "";

      stage.innerHTML = `
        <div class="wq-slide">
          <div class="wq-visual">${vis.svg}<div class="wq-cap">${vis.cap}</div></div>
          <div class="wq-panel">
            <div class="wq-badges">
              <span class="wq-badge">Soal ${session.idx + 1} · ${q.topic}</span>
              <span class="wq-lvl ${lvlCls}">${q.level || "Dasar"}</span>
            </div>
            <h4 class="wq-q">${q.q}</h4>
            <div class="wq-opts">
              ${q.options.map((opt, oi) => {
                const cls = ["wq-opt"];
                if (locked) {
                  if (oi === q.answer) cls.push("is-right");
                  else if (oi === chosen) cls.push("is-wrong");
                }
                return `<button type="button" class="${cls.join(" ")}" data-opt="${oi}" ${locked ? "disabled" : ""}>
                  <span class="wq-opt-key">${LETTERS[oi]}</span><span>${opt}</span>
                </button>`;
              }).join("")}
            </div>
            ${locked ? `<div class="wq-explain ${chosen === q.answer ? "" : "is-wrong"}">
              <strong>${chosen === q.answer ? "Benar!" : `Kurang tepat. Jawaban benar: ${LETTERS[q.answer]}.`}</strong> ${q.explain}
            </div>` : ""}
          </div>
        </div>`;
      stage.scrollTop = 0;
    }

    function startSession() {
      const bank = Array.isArray(window[bankName]) ? window[bankName] : [];
      metaEl.textContent = `5 soal acak dari ${bank.length} soal`;
      session = { qs: shuffle(bank).slice(0, Math.min(5, bank.length)), ans: [], idx: 0 };
      backdrop.classList.remove("is-hidden");
      render();
    }

    const goTo = (i) => { session.idx = Math.max(0, Math.min(session.qs.length, i)); render(); };
    const close = () => backdrop.classList.add("is-hidden");

    // Capture phase agar menggantikan modal lama secara seragam di seluruh modul aktif
    quizBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      startSession();
    }, true);

    stage.addEventListener("click", (e) => {
      const ob = e.target.closest("[data-opt]");
      if (!ob || session.ans[session.idx] !== undefined) return;
      session.ans[session.idx] = Number(ob.dataset.opt);
      render();
    });
    dotsEl.addEventListener("click", (e) => {
      const d = e.target.closest(".wq-dot");
      if (d) goTo(Number(d.dataset.i));
    });
    prevBtn.addEventListener("click", () => goTo(session.idx - 1));
    nextBtn.addEventListener("click", () => { if (session.idx < session.qs.length) goTo(session.idx + 1); else close(); });
    backdrop.querySelector(".wq-close").addEventListener("click", close);
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
    document.addEventListener("keydown", (e) => {
      if (backdrop.classList.contains("is-hidden")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") goTo(session.idx + 1);
      else if (e.key === "ArrowLeft") goTo(session.idx - 1);
    });

    // Gestur swipe kiri/kanan di HP
    let tx = null;
    stage.addEventListener("touchstart", (e) => { tx = e.changedTouches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (tx === null) return;
      const dx = e.changedTouches[0].clientX - tx;
      tx = null;
      if (Math.abs(dx) > 50) {
        if (dx < 0 && session.idx < session.qs.length) goTo(session.idx + 1);
        else if (dx > 0 && session.idx > 0) goTo(session.idx - 1);
      }
    }, { passive: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
