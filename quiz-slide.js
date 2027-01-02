// Komponen Seragam Kuis Interaktif Berbentuk Slide Bervisualisasi Realistis — Media Ajar Digital by WanDrone APP
// Aturan Emas no. 11, 25 & 26: 5 soal acak dari bank 50 soal, setiap slide bervisualisasi 3D realistis,
// relevan dengan konteks spesifik soal, dan TIDAK ada gambar berulang dalam 1 sesi kuis.
(function () {
  const LETTERS = ["A", "B", "C", "D"];

  function injectSharedDefs() {
    if (document.getElementById("wq-shared-defs")) return;
    const holder = document.createElement("div");
    holder.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;";
    holder.innerHTML = `<svg id="wq-shared-defs" xmlns="http://www.w3.org/2000/svg"><defs>
      <filter id="wq-sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.22"/></filter>
      <filter id="wq-gl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <linearGradient id="wq-bat" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="35%" stop-color="#2563eb"/><stop offset="70%" stop-color="#0f4593"/><stop offset="100%" stop-color="#082f49"/></linearGradient>
      <linearGradient id="wq-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="45%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient>
      <linearGradient id="wq-metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="45%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#475569"/></linearGradient>
      <linearGradient id="wq-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d97706"/><stop offset="50%" stop-color="#92400e"/><stop offset="100%" stop-color="#78350f"/></linearGradient>
      <linearGradient id="wq-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.9"/><stop offset="50%" stop-color="#38bdf8" stop-opacity="0.35"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0.65"/></linearGradient>
      <linearGradient id="wq-space" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b183a"/><stop offset="55%" stop-color="#050d26"/><stop offset="100%" stop-color="#020617"/></linearGradient>
      <linearGradient id="wq-solarpanel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e40af"/><stop offset="50%" stop-color="#0f4593"/><stop offset="100%" stop-color="#082f49"/></linearGradient>
      <linearGradient id="wq-heat" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#ef4444"/><stop offset="55%" stop-color="#f97316"/><stop offset="100%" stop-color="#fef08a"/></linearGradient>
      <radialGradient id="wq-bulb" cx="38%" cy="32%" r="65%"><stop offset="0%" stop-color="#ffffff"/><stop offset="35%" stop-color="#fef08a"/><stop offset="75%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></radialGradient>
      <radialGradient id="wq-sun" cx="40%" cy="38%" r="65%"><stop offset="0%" stop-color="#ffffff"/><stop offset="28%" stop-color="#fef08a"/><stop offset="68%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#c2410c"/></radialGradient>
      <radialGradient id="wq-earth" cx="32%" cy="30%" r="72%"><stop offset="0%" stop-color="#7dd3fc"/><stop offset="40%" stop-color="#0284c7"/><stop offset="82%" stop-color="#0369a1"/><stop offset="100%" stop-color="#082f49"/></radialGradient>
      <radialGradient id="wq-moon" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#ffffff"/><stop offset="58%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#475569"/></radialGradient>
      <radialGradient id="wq-bmoon" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fca5a5"/><stop offset="55%" stop-color="#dc2626"/><stop offset="100%" stop-color="#450a0a"/></radialGradient>
      <radialGradient id="wq-pblue" cx="32%" cy="28%" r="70%"><stop offset="0%" stop-color="#93c5fd"/><stop offset="55%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#0f172a"/></radialGradient>
      <radialGradient id="wq-pteal" cx="32%" cy="28%" r="70%"><stop offset="0%" stop-color="#5eead4"/><stop offset="55%" stop-color="#0d9488"/><stop offset="100%" stop-color="#115e59"/></radialGradient>
      <radialGradient id="wq-pamber" cx="32%" cy="28%" r="70%"><stop offset="0%" stop-color="#fde68a"/><stop offset="55%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#92400e"/></radialGradient>
      <radialGradient id="wq-jup" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fed7aa"/><stop offset="55%" stop-color="#c2410c"/><stop offset="100%" stop-color="#431407"/></radialGradient>
      <radialGradient id="wq-sat" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="55%" stop-color="#ca8a04"/><stop offset="100%" stop-color="#713f12"/></radialGradient>
      <radialGradient id="wq-cheese" cx="38%" cy="35%" r="72%"><stop offset="0%" stop-color="#fef08a"/><stop offset="65%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></radialGradient>
    </defs></svg>`;
    document.body.appendChild(holder);
  }

  const bulb3D = (x, y, lit = true, s = 1) => `
    <g transform="translate(${x},${y}) scale(${s})" filter="url(#wq-sh)">
      ${lit ? `<circle cx="0" cy="-6" r="24" fill="#fef08a" opacity="0.52" class="wq-pulse" filter="url(#wq-gl)"/>
      <g stroke="#facc15" stroke-width="2" stroke-linecap="round" opacity="0.85" class="wq-ray">
        <line x1="0" y1="-26" x2="0" y2="-33"/><line x1="16" y1="-20" x2="22" y2="-25"/><line x1="-16" y1="-20" x2="-22" y2="-25"/>
        <line x1="21" y1="-6" x2="28" y2="-6"/><line x1="-21" y1="-6" x2="-28" y2="-6"/>
      </g>` : ""}
      <circle cx="0" cy="-6" r="14" fill="${lit ? "url(#wq-bulb)" : "#e2e8f0"}" stroke="${lit ? "#d97706" : "#64748b"}" stroke-width="1.4"/>
      <ellipse cx="-5" cy="-11" rx="4" ry="2.2" transform="rotate(-35 -5 -11)" fill="#ffffff" opacity="0.72"/>
      <path d="M-5 6 L-3 -4 Q0 -1 3 -4 L5 6" fill="none" stroke="${lit ? "#b45309" : "#94a3b8"}" stroke-width="1.4"/>
      <rect x="-7" y="6" width="14" height="10" rx="2.5" fill="url(#wq-metal)" stroke="#334155" stroke-width="0.9"/>
      <path d="M-6 9.5 H6 M-6 12.5 H6" stroke="#334155" stroke-width="0.9"/>
    </g>`;

  const battery3D = (x, y, s = 1) => `
    <g transform="translate(${x},${y}) scale(${s})" filter="url(#wq-sh)">
      <rect x="-15" y="-22" width="30" height="44" rx="5" fill="url(#wq-bat)"/>
      <rect x="-15" y="-22" width="30" height="11" rx="4" fill="url(#wq-gold)"/>
      <rect x="-7" y="-27" width="14" height="6" rx="2" fill="url(#wq-metal)"/>
      <rect x="-10" y="-17" width="4" height="35" rx="2" fill="#ffffff" opacity="0.22"/>
      <text x="0" y="6" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">1.5V</text>
      <text x="0" y="-13" text-anchor="middle" font-size="8" font-weight="900" fill="#78350f">+</text>
    </g>`;

  const ball = (x, y, r, g = "wq-pblue") => `
    <g><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})"/><ellipse cx="${x - r * 0.3}" cy="${y - r * 0.32}" rx="${r * 0.28}" ry="${r * 0.16}" transform="rotate(-30 ${x - r * 0.3} ${y - r * 0.32})" fill="#fff" opacity="0.65"/></g>`;

  // 42 visualisasi spesifik 3D realistis (7 per modul) + 1 visual ringkasan
  const VIS = {
    // === LISTRIK (7) ===
    listrik_closed: {
      kw: ["tertutup", "konvensional", "aliran", "kutub", "arus", "bohlam", "pijar", "simulasi", "klek", "sambung"],
      cap: "Rangkaian tertutup 3D: arus mengalir penuh dari kutub (+) ke (−)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="12" y="12" width="336" height="176" rx="18" fill="#f1f5f9" stroke="#cbd5e1"/><rect x="66" y="56" width="228" height="90" rx="16" fill="none" stroke="#1e293b" stroke-width="8" filter="url(#wq-sh)"/><rect x="66" y="56" width="228" height="90" rx="16" fill="none" stroke="#0284c7" stroke-width="4.5"/><rect x="66" y="56" width="228" height="90" rx="16" fill="none" stroke="#fef08a" stroke-width="2.2" stroke-dasharray="7 10" class="wq-flow"/>${battery3D(66,102,1.02)}${bulb3D(180,54,true,1.08)}<g transform="translate(180,146)" filter="url(#wq-sh)"><rect x="-28" y="-8" width="56" height="16" rx="5" fill="url(#wq-metal)"/><line x1="-18" y1="0" x2="18" y2="0" stroke="#059669" stroke-width="5" stroke-linecap="round"/><circle cx="-18" cy="0" r="4.5" fill="url(#wq-gold)"/><circle cx="18" cy="0" r="4.5" fill="url(#wq-gold)"/></g><text x="180" y="176" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Jalur Tertutup · Menyala</text></svg>`
    },
    listrik_open: {
      kw: ["terbuka", "saklar", "putus", "padam", "off", "diagnosis", "korsleting"],
      cap: "Saklar terbuka (OFF) memutus jalur sehingga bohlam kaca padam",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="12" y="12" width="336" height="176" rx="18" fill="#fef2f2" stroke="#fca5a5"/><rect x="66" y="56" width="228" height="90" rx="16" fill="none" stroke="#64748b" stroke-width="7" filter="url(#wq-sh)"/>${battery3D(66,102,1.02)}${bulb3D(180,54,false,1.08)}<g transform="translate(180,146)" filter="url(#wq-sh)"><rect x="-32" y="-10" width="64" height="20" fill="#fef2f2"/><line x1="-22" y1="0" x2="18" y2="-18" stroke="#dc2626" stroke-width="5" stroke-linecap="round" class="wq-drift"/><circle cx="-22" cy="0" r="4.5" fill="#0f172a"/><circle cx="22" cy="0" r="4.5" fill="#0f172a"/></g><text x="180" y="176" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">Jalur Terbuka · Lampu Padam</text></svg>`
    },
    listrik_sp: {
      kw: ["seri", "paralel", "perbandingan", "cabang", "redup", "terang", "susunan"],
      cap: "Perbandingan susunan seri (1 jalur) vs paralel (jalur bercabang)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="8" y="10" width="166" height="180" rx="16" fill="#eff6ff" stroke="#93c5fd"/><text x="91" y="29" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e3f82">SERI (1 JALUR)</text><rect x="30" y="64" width="122" height="78" rx="12" fill="none" stroke="#1e293b" stroke-width="6"/><rect x="30" y="64" width="122" height="78" rx="12" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 9" class="wq-flow"/>${bulb3D(68,60,true,0.72)}${bulb3D(114,60,true,0.72)}${battery3D(91,142,0.62)}<rect x="186" y="10" width="166" height="180" rx="16" fill="#f0fdfa" stroke="#5eead4"/><text x="269" y="29" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">PARALEL (CABANG)</text><rect x="208" y="54" width="122" height="90" rx="12" fill="none" stroke="#0f766e" stroke-width="6"/><line x1="208" y1="99" x2="330" y2="99" stroke="#0f766e" stroke-width="6"/>${bulb3D(269,52,true,0.76)}${bulb3D(269,96,true,0.76)}${battery3D(269,144,0.62)}</svg>`
    },
    listrik_mat: {
      kw: ["konduktor", "isolator", "paku", "koin", "kayu", "karet", "plastik", "keselamatan", "eksperimen", "resistor"],
      cap: "Bahan penghantar (logam, koin, paku) vs penghambat (kayu kering, karet)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="164" height="176" rx="16" fill="#ecfdf5" stroke="#6ee7b7"/><text x="92" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">KONDUKTOR</text><g filter="url(#wq-sh)"><rect x="34" y="68" width="112" height="14" rx="7" fill="url(#wq-metal)"/><rect x="28" y="61" width="10" height="28" rx="3" fill="url(#wq-metal)"/><line x1="38" y1="75" x2="146" y2="75" stroke="#fef08a" stroke-width="3" stroke-dasharray="6 8" class="wq-flow"/><circle cx="92" cy="128" r="24" fill="url(#wq-gold)" stroke="#92400e" stroke-width="1.5"/><text x="92" y="132" text-anchor="middle" font-size="9.5" font-weight="900" fill="#78350f">KOIN</text></g><text x="92" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">Paku &amp; Logam</text><rect x="186" y="12" width="164" height="176" rx="16" fill="#fffbeb" stroke="#fcd34d"/><text x="268" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">ISOLATOR</text><g filter="url(#wq-sh)"><rect x="210" y="62" width="116" height="26" rx="6" fill="url(#wq-wood)"/><rect x="226" y="108" width="84" height="36" rx="12" fill="#334155"/><text x="268" y="132" text-anchor="middle" font-size="9.5" font-weight="800" fill="#f8fafc">KARET</text></g><text x="268" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">Kayu &amp; Karet</text></svg>`
    },
    listrik_solar: {
      kw: ["surya", "panel", "terbarukan", "hemat", "matahari", "cahaya"],
      cap: "Panel surya 3D mengubah cahaya Matahari menjadi tenaga listrik bersih",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="#f0f9ff" stroke="#7dd3fc"/><circle cx="72" cy="64" r="34" fill="#fef08a" opacity="0.48" class="wq-pulse" filter="url(#wq-gl)"/><circle cx="72" cy="64" r="22" fill="url(#wq-sun)"/><path d="M98 76 L146 96" stroke="#f59e0b" stroke-width="3.5" stroke-dasharray="6 5" class="wq-flow"/><g transform="translate(198,108) skewX(-12)" filter="url(#wq-sh)"><rect x="-54" y="-34" width="108" height="68" rx="7" fill="url(#wq-solarpanel)" stroke="#cbd5e1" stroke-width="3"/><path d="M-54 -11 H54 M-54 11 H54 M-18 -34 V34 M18 -34 V34" stroke="#7dd3fc" stroke-width="1.4" opacity="0.78"/></g>${bulb3D(304,98,true,0.92)}</svg>`
    },
    listrik_fan: {
      kw: ["dinamo", "motor", "kipas", "gerak", "baling"],
      cap: "Dinamo motor mengubah energi listrik menjadi energi gerak putar kipas",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="#eff6ff" stroke="#93c5fd"/>${battery3D(74,104,1.0)}<path d="M98 104 H168" stroke="#0284c7" stroke-width="5" stroke-dasharray="6 8" class="wq-flow"/><g transform="translate(232,102)" filter="url(#wq-sh)"><circle r="52" fill="url(#wq-metal)"/><circle r="42" fill="#e0f2fe"/><g class="wq-spin"><path d="M0 0 L0 -32" stroke="#0e3f82" stroke-width="10" stroke-linecap="round"/><path d="M0 0 L28 16" stroke="#0d9488" stroke-width="10" stroke-linecap="round"/><path d="M0 0 L-28 16" stroke="#0284c7" stroke-width="10" stroke-linecap="round"/></g><circle r="10" fill="url(#wq-gold)"/></g></svg>`
    },
    listrik_meter: {
      kw: ["ukur", "volt", "ampere", "tegangan", "baterai", "kimia", "elektron", "sehari"],
      cap: "Multimeter digital: Voltmeter (Volt) & Amperemeter (Ampere)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="#f8fafc" stroke="#cbd5e1"/><g transform="translate(106,100)" filter="url(#wq-sh)"><rect x="-66" y="-58" width="132" height="116" rx="14" fill="#1e293b"/><text x="0" y="-42" text-anchor="middle" font-size="9" font-weight="800" fill="#93c5fd">VOLTMETER</text><rect x="-52" y="-34" width="104" height="42" rx="7" fill="#dcfce7"/><text x="0" y="-6" text-anchor="middle" font-size="19" font-weight="900" fill="#065f46">1.5 V</text><circle cx="0" cy="30" r="16" fill="url(#wq-metal)"/><line x1="0" y1="30" x2="10" y2="20" stroke="#dc2626" stroke-width="3" stroke-linecap="round" class="wq-needle"/></g><g transform="translate(254,100)" filter="url(#wq-sh)"><rect x="-66" y="-58" width="132" height="116" rx="14" fill="#1e293b"/><text x="0" y="-42" text-anchor="middle" font-size="9" font-weight="800" fill="#6ee7b7">AMPEREMETER</text><rect x="-52" y="-34" width="104" height="42" rx="7" fill="#fef3c7"/><text x="0" y="-6" text-anchor="middle" font-size="19" font-weight="900" fill="#92400e">0.5 A</text><circle cx="0" cy="30" r="16" fill="url(#wq-metal)"/><line x1="0" y1="30" x2="-10" y2="20" stroke="#0e3f82" stroke-width="3" stroke-linecap="round" class="wq-needle"/></g></svg>`
    },

    // === WUJUD ZAT (7) ===
    wujud_part: {
      kw: ["partikel", "perbandingan", "rapat", "renggang", "wujud", "zat"],
      cap: "Susunan partikel bola 3D: Padat (rapat), Cair (longgar), Gas (bebas)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="8" y="14" width="108" height="172" rx="16" fill="#eff6ff" stroke="#93c5fd"/><text x="62" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">PADAT</text><g class="wq-vib">${[0,1,2].map(r=>[0,1,2].map(c=>ball(40+c*22,74+r*22,8.5,"wq-pblue")).join("")).join("")}</g><rect x="126" y="14" width="108" height="172" rx="16" fill="#f0fdfa" stroke="#5eead4"/><text x="180" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">CAIR</text><g class="wq-drift">${ball(154,84,8.5,"wq-pteal")}${ball(184,78,8.5,"wq-pteal")}${ball(206,94,8.5,"wq-pteal")}${ball(156,112,8.5,"wq-pteal")}${ball(186,116,8.5,"wq-pteal")}${ball(208,128,8.5,"wq-pteal")}</g><rect x="244" y="14" width="108" height="172" rx="16" fill="#fffbeb" stroke="#fcd34d"/><text x="298" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">GAS</text><g class="wq-float">${ball(268,70,7.5,"wq-pamber")}${ball(320,82,7.5,"wq-pamber")}${ball(290,104,7.5,"wq-pamber")}${ball(324,128,7.5,"wq-pamber")}${ball(270,136,7.5,"wq-pamber")}</g></svg>`
    },
    wujud_melt: {
      kw: ["mencair", "meleleh", "es", "cokelat", "mentega", "lilin"],
      cap: "Mencair: benda padat (es/mentega/lilin) menerima panas menjadi cair",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#fff7ed" stroke="#fdba74"/><g transform="translate(86,96)" filter="url(#wq-sh)"><rect x="-34" y="-34" width="68" height="68" rx="12" fill="url(#wq-glass)" stroke="#0284c7" stroke-width="2.5"/><path d="M-20 -18 L10 -22 L22 -6" stroke="#fff" stroke-width="4" opacity="0.7" fill="none" stroke-linecap="round"/></g><path d="M138 96 H204" stroke="#ea580c" stroke-width="5" stroke-dasharray="6 6" class="wq-flow"/><g transform="translate(264,122)" filter="url(#wq-sh)"><ellipse cx="0" cy="14" rx="54" ry="18" fill="#0ea5e9" opacity="0.82"/><ellipse cx="-14" cy="10" rx="18" ry="6" fill="#bae6fd" opacity="0.75"/></g><text x="180" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c2410c">+ MENERIMA PANAS · MENCAIR</text></svg>`
    },
    wujud_freeze: {
      kw: ["membeku", "dingin", "freezer", "beku", "agar"],
      cap: "Membeku: zat cair melepas panas hingga membeku menjadi padat",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#f0f9ff" stroke="#7dd3fc"/><g transform="translate(90,104)" filter="url(#wq-sh)"><path d="M-28 -28 L28 -28 L22 30 L-22 30 Z" fill="url(#wq-glass)" stroke="#0284c7" stroke-width="2"/><path d="M-23 0 L23 0 L20 28 L-20 28 Z" fill="#0ea5e9" opacity="0.78"/></g><path d="M138 100 H206" stroke="#0284c7" stroke-width="5" stroke-dasharray="6 6" class="wq-flow"/><g transform="translate(268,100)" filter="url(#wq-sh)"><rect x="-32" y="-32" width="64" height="64" rx="10" fill="url(#wq-glass)" stroke="#0369a1" stroke-width="2.5"/><path d="M0 -20 V20 M-20 0 H20 M-14 -14 L14 14 M14 -14 L-14 14" stroke="#fff" stroke-width="2.5" opacity="0.8"/></g><text x="180" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">− MELEPAS PANAS · MEMBEKU</text></svg>`
    },
    wujud_evap: {
      kw: ["menguap", "uap", "didih", "mendidih", "kering", "jemuran", "laut", "siklus", "wangi", "alkohol", "bensin", "habis", "terbuka"],
      cap: "Menguap: zat cair yang dipanaskan berubah menjadi uap gas ke udara",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#fefce8" stroke="#fde047"/><g transform="translate(180,132)" filter="url(#wq-sh)"><path d="M-76 -16 H76 L62 28 H-62 Z" fill="url(#wq-metal)"/><rect x="-66" y="-22" width="132" height="10" rx="4" fill="#38bdf8"/></g><g class="wq-float" fill="#fff" stroke="#cbd5e1" opacity="0.9"><circle cx="144" cy="76" r="14"/><circle cx="176" cy="58" r="18"/><circle cx="212" cy="74" r="15"/></g><text x="180" y="180" text-anchor="middle" font-size="10.5" font-weight="800" fill="#a16207">Air Dipanaskan → Uap Naik (Menguap)</text></svg>`
    },
    wujud_cond: {
      kw: ["mengembun", "embun", "gelas", "titik air", "kaca"],
      cap: "Mengembun: uap air di udara mendingin menjadi titik-titik air di luar gelas",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#ecfdf5" stroke="#6ee7b7"/><g transform="translate(180,104)" filter="url(#wq-sh)"><path d="M-40 -52 H40 L32 54 H-32 Z" fill="url(#wq-glass)" stroke="#0284c7" stroke-width="2.5"/><path d="M-34 -8 H34 L29 50 H-29 Z" fill="#0284c7" opacity="0.55"/><rect x="-18" y="-34" width="18" height="18" rx="4" fill="#e0f2fe" opacity="0.9"/><rect x="4" y="-26" width="16" height="16" rx="4" fill="#e0f2fe" opacity="0.9"/><g class="wq-float">${ball(-38,-8,4.5,"wq-pblue")}${ball(37,8,4,"wq-pblue")}${ball(-34,26,4,"wq-pblue")}${ball(35,-24,3.5,"wq-pblue")}</g></g><text x="180" y="178" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Titik Air di Dinding Gelas (Mengembun)</text></svg>`
    },
    wujud_subl: {
      kw: ["menyublim", "mengkristal", "kapur", "barus", "kamper", "salju", "es kering", "kering"],
      cap: "Menyublim (padat → gas) & Mengkristal (gas → padat) tanpa lewat cair",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#f5f3ff" stroke="#c4b5fd"/><g transform="translate(110,108)" filter="url(#wq-sh)"><circle r="28" fill="#ffffff" stroke="#a78bfa" stroke-width="2.5"/><ellipse cx="-8" cy="-10" rx="10" ry="5" transform="rotate(-25 -8 -10)" fill="#e2e8f0" opacity="0.7"/></g><path d="M148 96 Q206 54 258 94" fill="none" stroke="#7c3aed" stroke-width="4" stroke-dasharray="6 5" class="wq-flow"/><g class="wq-float">${ball(258,74,9,"wq-pamber")}${ball(286,96,7,"wq-pamber")}${ball(248,118,8,"wq-pamber")}</g><text x="180" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">Kapur Barus · Es Kering (Sublimasi / Kristal)</text></svg>`
    },
    wujud_thermo: {
      kw: ["suhu", "titik", "grafik", "analisis", "termometer", "celcius", "°c"],
      cap: "Termometer & skala perbandingan titik leleh/didih yang proporsional (°C)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#f8fafc" stroke="#cbd5e1"/><g transform="translate(56,100)" filter="url(#wq-sh)"><rect x="-12" y="-66" width="24" height="106" rx="12" fill="#e2e8f0" stroke="#475569" stroke-width="2"/><rect x="-6" y="-42" width="12" height="82" rx="6" fill="url(#wq-heat)" class="wq-pulse"/><circle cx="0" cy="48" r="18" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.8" class="wq-pulse"/></g><g font-size="10.5" font-weight="800"><text x="104" y="54" fill="#0369a1">Es Mencair (0°C)</text><rect x="104" y="60" width="18" height="16" rx="5" fill="url(#wq-pblue)" class="wq-pulse"/><text x="104" y="96" fill="#92400e">Mentega (~32°C)</text><rect x="104" y="102" width="76" height="16" rx="5" fill="url(#wq-gold)" class="wq-pulse"/><text x="104" y="138" fill="#991b1b">Air Mendidih (100°C)</text><rect x="104" y="144" width="224" height="16" rx="5" fill="url(#wq-heat)" class="wq-pulse"/></g></svg>`
    },

    // === ENERGI (7) ===
    energi_solar: {
      kw: ["surya", "matahari", "cahaya", "panel"],
      cap: "Panel surya 3D mengubah cahaya Matahari menjadi tenaga listrik bersih",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="#fefce8" stroke="#fde047"/><circle cx="72" cy="70" r="36" fill="#fef08a" opacity="0.48" class="wq-pulse" filter="url(#wq-gl)"/><circle cx="72" cy="70" r="24" fill="url(#wq-sun)"/><path d="M102 82 L152 100" stroke="#f59e0b" stroke-width="4" stroke-dasharray="6 5" class="wq-flow"/><g transform="translate(216,110) skewX(-12)" filter="url(#wq-sh)"><rect x="-56" y="-36" width="112" height="72" rx="8" fill="url(#wq-solarpanel)" stroke="#cbd5e1" stroke-width="3"/><path d="M-56 -12 H56 M-56 12 H56 M-18 -36 V36 M18 -36 V36" stroke="#7dd3fc" stroke-width="1.4" opacity="0.8"/></g><text x="180" y="176" text-anchor="middle" font-size="10.5" font-weight="800" fill="#854d0e">Cahaya Matahari → Energi Listrik</text></svg>`
    },
    energi_wind: {
      kw: ["angin", "turbin", "kincir", "gerak", "baling"],
      cap: "Turbin angin 3D menangkap gerak udara menjadi putaran generator",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="#f0f9ff" stroke="#7dd3fc"/><path d="M28 74 H98 M42 104 H116 M22 132 H84" stroke="#0284c7" stroke-width="3.5" stroke-dasharray="8 8" class="wq-flow"/><g transform="translate(214,88)" filter="url(#wq-sh)"><rect x="-6" y="0" width="12" height="86" rx="4" fill="url(#wq-metal)"/><g class="wq-spin"><path d="M0 0 L0 -54 M0 0 L46 28 M0 0 L-46 28" stroke="url(#wq-bat)" stroke-width="10" stroke-linecap="round"/></g><circle r="10" fill="url(#wq-gold)"/></g><text x="180" y="182" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Energi Angin → Listrik Bersih</text></svg>`
    },
    energi_water: {
      kw: ["plta", "sungai", "bendungan", "kincir air", "turbin air", "aliran air", "ramah", "alternatif"],
      cap: "Aliran air menggerakkan kincir/turbin PLTA menjadi listrik ramah lingkungan",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="#ecfdf5" stroke="#6ee7b7"/><path d="M18 122 Q86 84 156 122 T342 118 L342 178 L18 178 Z" fill="url(#wq-glass)" stroke="#0d9488" stroke-width="2"/><g transform="translate(180,104)" filter="url(#wq-sh)"><g class="wq-spin-slow"><circle r="38" fill="none" stroke="url(#wq-wood)" stroke-width="10"/><path d="M-38 0 H38 M0 -38 V38 M-27 -27 L27 27 M27 -27 L-27 27" stroke="#92400e" stroke-width="5"/></g><circle r="10" fill="url(#wq-gold)"/></g><text x="180" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Kincir Air / PLTA</text></svg>`
    },
    energi_food: {
      kw: ["kimia", "makanan", "tubuh", "baterai", "sepeda"],
      cap: "Energi kimia dalam makanan & baterai menggerakkan tubuh atau alat",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="#fffbeb" stroke="#fcd34d"/>${battery3D(94,100,1.15)}<path d="M128 100 H212" stroke="#f59e0b" stroke-width="5" stroke-dasharray="6 6" class="wq-flow"/><g transform="translate(260,100)" filter="url(#wq-sh)"><circle r="44" fill="url(#wq-cheese)" stroke="#b45309" stroke-width="2"/><path d="M-12 -18 L18 0 L-12 18 Z" fill="#fff" opacity="0.9"/><circle cx="-4" cy="-2" r="4" fill="#d97706"/></g><text x="180" y="176" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Energi Kimia → Gerak &amp; Tenaga</text></svg>`
    },
    energi_heat: {
      kw: ["energi panas", "panas", "pemanggang", "roti", "setrika", "kompor", "gas", "memasak", "panci", "terbuang", "sampingan"],
      cap: "Alat listrik/gas menghasilkan panas (setrika, kompor gas, pemanggang roti)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="#fff7ed" stroke="#fdba74"/><g transform="translate(180,122)" filter="url(#wq-sh)"><rect x="-64" y="-34" width="128" height="68" rx="14" fill="url(#wq-metal)" stroke="#475569" stroke-width="2"/><rect x="-46" y="-44" width="92" height="16" rx="6" fill="url(#wq-wood)"/></g><g class="wq-float" stroke="url(#wq-heat)" stroke-width="4.5" fill="none" stroke-linecap="round"><path d="M142 74 Q134 56 146 42"/><path d="M180 74 Q172 52 184 36"/><path d="M218 74 Q210 56 222 42"/></g><text x="180" y="176" text-anchor="middle" font-size="10.5" font-weight="800" fill="#c2410c">Energi → Panas</text></svg>`
    },
    energi_sound: {
      kw: ["bunyi", "radio", "speaker", "televisi", "suara", "intensitas"],
      cap: "Energi listrik diubah menjadi gelombang bunyi yang terdengar telinga",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="url(#wq-space)"/><g transform="translate(116,100)" filter="url(#wq-sh)"><rect x="-44" y="-56" width="88" height="112" rx="14" fill="#334155" stroke="#94a3b8" stroke-width="2"/><circle cx="0" cy="-24" r="14" fill="#0f172a" stroke="#64748b" stroke-width="2"/><circle cx="0" cy="20" r="24" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/><circle cx="0" cy="20" r="9" fill="url(#wq-gold)"/></g><g fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" filter="url(#wq-gl)"><path d="M196 76 Q216 100 196 124" class="wq-pulse"/><path d="M232 58 Q266 100 232 142" class="wq-pulse"/><path d="M270 40 Q316 100 270 160" class="wq-pulse"/></g></svg>`
    },
    energi_save: {
      kw: ["hemat", "keselamatan", "rantai", "kecocokan", "bentuk", "sumber"],
      cap: "Rantai energi yang tepat & kebiasaan hemat energi di rumah",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="#ecfdf5" stroke="#6ee7b7"/>${bulb3D(92,98,true,1.08)}<path d="M132 100 H202" stroke="#059669" stroke-width="5" stroke-dasharray="6 6" class="wq-flow"/><g transform="translate(264,100)" filter="url(#wq-sh)"><circle r="44" fill="url(#wq-pteal)"/><path d="M-16 0 L-4 12 L18 -12" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g><text x="180" y="176" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Gunakan Energi Secara Bijak &amp; Hemat</text></svg>`
    },

    // === OPTIK & AKUSTIK (7) ===
    optik_reflect: {
      kw: ["pemantulan", "cermin datar", "datar", "periskop", "baur", "ambulans", "bayangan"],
      cap: "Sinar cahaya memantul pada cermin perak dengan sudut datang = sudut pantul",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="url(#wq-space)"/><rect x="278" y="28" width="16" height="144" rx="5" fill="url(#wq-metal)" filter="url(#wq-sh)"/><rect x="274" y="28" width="6" height="144" fill="#bae6fd"/><path d="M40 46 L274 100 L40 156" fill="none" stroke="#fef08a" stroke-width="4.5" stroke-dasharray="10 6" class="wq-flow" filter="url(#wq-gl)"/><line x1="168" y1="100" x2="274" y2="100" stroke="#94a3b8" stroke-dasharray="4 4"/><text x="116" y="48" font-size="10.5" font-weight="800" fill="#fef08a">Sinar Datang</text><text x="116" y="162" font-size="10.5" font-weight="800" fill="#7dd3fc">Sinar Pantul</text></svg>`
    },
    optik_refract: {
      kw: ["pembiasan", "lensa", "lensa cembung", "lensa cekung", "lup", "mata", "fokus", "air", "pensil"],
      cap: "Lensa kaca cembung 3D memfokuskan berkas cahaya ke satu titik fokus",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="url(#wq-space)"/><path d="M24 66 H170 L306 100 M24 100 H306 M24 134 H170 L306 100" fill="none" stroke="#fef08a" stroke-width="3.2" filter="url(#wq-gl)"/><ellipse cx="170" cy="100" rx="22" ry="64" fill="url(#wq-glass)" stroke="#bae6fd" stroke-width="2.5" filter="url(#wq-sh)"/><circle cx="306" cy="100" r="8" fill="#fef08a" class="wq-pulse" filter="url(#wq-gl)"/><text x="306" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="#fef08a">Fokus</text></svg>`
    },
    optik_prism: {
      kw: ["prisma", "pelangi", "penguraian", "spektrum", "warna"],
      cap: "Prisma kaca 3D memisahkan sinar putih menjadi spektrum pelangi",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="url(#wq-space)"/><path d="M24 100 H144" stroke="#ffffff" stroke-width="7" stroke-dasharray="10 6" class="wq-flow" filter="url(#wq-gl)"/><g class="wq-pulse"><line x1="176" y1="96" x2="334" y2="48" stroke="#ef4444" stroke-width="5"/><line x1="179" y1="101" x2="334" y2="74" stroke="#f97316" stroke-width="5"/><line x1="182" y1="106" x2="334" y2="100" stroke="#facc15" stroke-width="5"/><line x1="185" y1="111" x2="334" y2="124" stroke="#22c55e" stroke-width="5"/><line x1="188" y1="116" x2="334" y2="150" stroke="#38bdf8" stroke-width="5"/></g><polygon points="154,44 210,148 98,148" fill="url(#wq-glass)" stroke="#bae6fd" stroke-width="2.5" filter="url(#wq-sh)"/></svg>`
    },
    optik_shadow: {
      kw: ["sifat", "benda", "sumber cahaya", "lurus", "gelap", "bulan"],
      cap: "Cahaya merambat lurus sehingga membentuk bayangan di belakang benda gelap",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="url(#wq-space)"/>${bulb3D(58,104,true,1.0)}<path d="M72 90 L198 62 M72 110 L198 144" stroke="#fef08a" stroke-width="2" stroke-dasharray="5 5" class="wq-flow" opacity="0.7"/><rect x="192" y="64" width="16" height="78" rx="4" fill="url(#wq-wood)" filter="url(#wq-sh)"/><polygon points="208,64 328,36 328,170 208,142" fill="#020617" opacity="0.72"/><text x="276" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#94a3b8">BAYANGAN</text></svg>`
    },
    optik_fork: {
      kw: ["sumber bunyi", "getar", "medium", "musik", "telinga", "pendengaran", "ultrasonik"],
      cap: "Garpu tala logam bergetar menghasilkan gelombang bunyi melalui medium",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="#f0fdfa" stroke="#5eead4"/><g transform="translate(92,102)" filter="url(#wq-sh)"><g class="wq-vib"><rect x="-18" y="-44" width="10" height="58" rx="5" fill="url(#wq-metal)"/><rect x="8" y="-44" width="10" height="58" rx="5" fill="url(#wq-metal)"/><rect x="-18" y="6" width="36" height="10" rx="5" fill="url(#wq-metal)"/><rect x="-5" y="14" width="10" height="34" rx="4" fill="url(#wq-metal)"/></g></g><g fill="none" stroke="#0d9488" stroke-width="4" stroke-linecap="round"><path d="M140 76 Q160 100 140 124" class="wq-pulse"/><path d="M174 58 Q206 100 174 142" class="wq-pulse"/><path d="M210 40 Q254 100 210 160" class="wq-pulse"/></g><text x="292" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">Padat · Cair · Gas</text></svg>`
    },
    optik_wave: {
      kw: ["frekuensi", "amplitudo", "nada", "kuat", "grafik"],
      cap: "Gelombang suara bercahaya: rapat = nada tinggi, tinggi puncak = suara keras",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="url(#wq-space)"/><path d="M28 66 Q44 34 60 66 T92 66 T124 66 T156 66 T188 66 T220 66 T252 66 T284 66 T316 66" fill="none" stroke="#38bdf8" stroke-width="3.5" class="wq-drift" filter="url(#wq-gl)"/><text x="180" y="100" text-anchor="middle" font-size="10.5" font-weight="800" fill="#bae6fd">Frekuensi Tinggi → Nada Tinggi</text><path d="M28 144 Q64 106 100 144 T172 144 T244 144 T316 144" fill="none" stroke="#facc15" stroke-width="3.8" class="wq-vib" filter="url(#wq-gl)"/><text x="180" y="176" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fef08a">Amplitudo Besar → Suara Keras</text></svg>`
    },
    optik_echo: {
      domain: "sound",
      kw: ["gaung", "gema", "penyerapan", "dinding", "pemantulan bunyi", "pantulan bunyi", "jarak", "tebing", "sonar", "penerapan bunyi"],
      cap: "Gelombang bunyi memantul pada dinding keras / dasar laut (gema, gaung, SONAR)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="#eff6ff" stroke="#93c5fd"/><rect x="278" y="32" width="28" height="136" rx="6" fill="url(#wq-wood)" filter="url(#wq-sh)"/><path d="M56 84 H268" stroke="#0e3f82" stroke-width="4" stroke-dasharray="7 6" class="wq-flow"/><path d="M268 122 H56" stroke="#d97706" stroke-width="4" stroke-dasharray="7 6" class="wq-flow"/><text x="160" y="72" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e3f82">Bunyi Datang →</text><text x="160" y="146" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">← Pantul (Gema / SONAR)</text></svg>`
    },
    optik_speaker: {
      domain: "sound",
      kw: ["speaker", "suara", "telinga", "pendengaran", "desibel", "keselamatan telinga", "keras"],
      cap: "Speaker 3D memancarkan gelombang bunyi menuju telinga pendengar",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="url(#wq-space)"/><g transform="translate(110,100)" filter="url(#wq-sh)"><rect x="-42" y="-54" width="84" height="108" rx="14" fill="#334155" stroke="#94a3b8" stroke-width="2"/><circle cx="0" cy="-22" r="14" fill="#0f172a" stroke="#64748b" stroke-width="2"/><circle cx="0" cy="20" r="24" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5" class="wq-pulse"/><circle cx="0" cy="20" r="8" fill="url(#wq-gold)"/></g><g fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" filter="url(#wq-gl)"><path d="M184 74 Q206 100 184 126" class="wq-pulse"/><path d="M220 56 Q254 100 220 144" class="wq-pulse"/><path d="M258 38 Q304 100 258 162" class="wq-pulse"/></g></svg>`
    },
    optik_music: {
      domain: "sound",
      kw: ["musik", "gitar", "drum", "gendang", "senar", "seruling", "alat musik", "ultrasonik"],
      cap: "Alat musik (gitar/drum) bergetar menciptakan tinggi-rendah nada bunyi",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="#ecfdf5" stroke="#6ee7b7"/><g transform="translate(116,104)" filter="url(#wq-sh)"><circle r="48" fill="url(#wq-wood)" stroke="#78350f" stroke-width="2"/><ellipse rx="36" ry="36" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><circle r="12" fill="#78350f"/><line x1="-8" y1="-44" x2="-8" y2="44" stroke="#94a3b8" stroke-width="2" class="wq-vib"/><line x1="0" y1="-46" x2="0" y2="46" stroke="#94a3b8" stroke-width="2" class="wq-vib"/><line x1="8" y1="-44" x2="8" y2="44" stroke="#94a3b8" stroke-width="2" class="wq-vib"/></g><g fill="none" stroke="#0d9488" stroke-width="3.5" stroke-linecap="round"><path d="M196 76 Q216 100 196 124" class="wq-pulse"/><path d="M232 58 Q266 100 232 142" class="wq-pulse"/><path d="M270 40 Q314 100 270 160" class="wq-pulse"/></g></svg>`
    },
    optik_convex: {
      domain: "light",
      kw: ["cermin cembung", "cermin cekung", "cembung", "cekung", "spion", "sudut pandang", "cermin lengkung"],
      cap: "Cermin lengkung (cembung / cekung) memantulkan sinar cahaya membentuk bayangan khas",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="340" height="176" rx="18" fill="url(#wq-space)"/><path d="M40 56 L220 76 L62 110 M40 144 L220 124 L62 90" fill="none" stroke="#fef08a" stroke-width="3" stroke-dasharray="9 6" class="wq-flow" opacity="0.9" filter="url(#wq-gl)"/><path d="M228 40 Q276 100 228 160" fill="none" stroke="url(#wq-metal)" stroke-width="14" stroke-linecap="round" filter="url(#wq-sh)"/><path d="M224 44 Q268 100 224 156" fill="none" stroke="#bae6fd" stroke-width="5" stroke-linecap="round"/><text x="298" y="98" text-anchor="middle" font-size="9.5" font-weight="800" fill="#bae6fd">Cermin</text><text x="298" y="112" text-anchor="middle" font-size="9.5" font-weight="800" fill="#bae6fd">Lengkung</text></svg>`
    },
    optik_both: {
      domain: "both",
      kw: ["perbandingan cahaya", "cahaya dan bunyi", "cahaya & bunyi", "petir", "kilat", "hampa", "kesimpulan"],
      cap: "Perbandingan cepat rambat cahaya (terang) dan gelombang bunyi (suara)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="12" width="164" height="176" rx="16" fill="#fefce8" stroke="#fde047"/><text x="92" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#854d0e">CAHAYA</text>${bulb3D(92,102,true,1.15)}<text x="92" y="172" text-anchor="middle" font-size="9.5" font-weight="700" fill="#a16207">Sangat cepat · Lurus</text><rect x="186" y="12" width="164" height="176" rx="16" fill="#eff6ff" stroke="#93c5fd"/><text x="268" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">BUNYI</text><g fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"><path d="M230 82 Q248 104 230 126" class="wq-pulse"/><path d="M262 66 Q290 104 262 142" class="wq-pulse"/><path d="M294 50 Q332 104 294 158" class="wq-pulse"/></g><text x="268" y="172" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">Butuh medium · Getaran</text></svg>`
    },

    // === PECAHAN, DESIMAL & PERSEN (7) ===
    pecahan_pizza: {
      kw: ["pizza", "dipotong", "potong", "bagian sama", "arti pecahan", "operasi", "kasus"],
      cap: "Potongan piringan pizza 3D menggambarkan bagian dari satu utuh",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#fffbeb" stroke="#fcd34d"/><g transform="translate(180,100)" filter="url(#wq-sh)"><circle r="62" fill="#e2e8f0" stroke="#0e3f82" stroke-width="2.5"/><g class="wq-pulse"><path d="M0 0 L0 -62 A62 62 0 0 1 62 0 Z" fill="url(#wq-cheese)"/><path d="M0 0 L62 0 A62 62 0 0 1 0 62 Z" fill="url(#wq-cheese)"/><circle cx="18" cy="-26" r="6" fill="#dc2626" opacity="0.8"/><circle cx="34" cy="-10" r="5" fill="#dc2626" opacity="0.8"/><circle cx="24" cy="24" r="6" fill="#dc2626" opacity="0.8"/></g><line x1="-62" y1="0" x2="62" y2="0" stroke="#0e3f82" stroke-width="2"/><line x1="0" y1="-62" x2="0" y2="62" stroke="#0e3f82" stroke-width="2"/></g></svg>`
    },
    pecahan_equiv: {
      kw: ["pecahan senilai", "senilai", "sama nilai", "setara", "2/5", "1/2", "2/4"],
      cap: "Pecahan senilai memiliki ukuran bagian yang sama persis (1/2 = 2/4)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#eff6ff" stroke="#93c5fd"/><g transform="translate(104,100)" filter="url(#wq-sh)"><circle r="50" fill="#e2e8f0" stroke="#0e3f82" stroke-width="2"/><path d="M0 0 L0 -50 A50 50 0 0 1 0 50 Z" fill="url(#wq-cheese)" class="wq-pulse"/><text y="70" text-anchor="middle" font-size="13" font-weight="900" fill="#0e3f82">1/2</text></g><text x="180" y="108" text-anchor="middle" font-size="22" font-weight="900" fill="#334155">=</text><g transform="translate(256,100)" filter="url(#wq-sh)"><circle r="50" fill="#e2e8f0" stroke="#0e3f82" stroke-width="2"/><path d="M0 0 L0 -50 A50 50 0 0 1 0 50 Z" fill="url(#wq-cheese)" class="wq-pulse"/><line x1="-50" y1="0" x2="50" y2="0" stroke="#0e3f82" stroke-width="1.8"/><line x1="0" y1="-50" x2="0" y2="50" stroke="#0e3f82" stroke-width="1.8"/><text y="70" text-anchor="middle" font-size="13" font-weight="900" fill="#0e3f82">2/4</text></g></svg>`
    },
    pecahan_dec: {
      kw: ["desimal", "koma", "persepuluh", "perseratus"],
      cap: "Batang progres 3D menunjukkan nilai pecahan dalam bentuk desimal",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#f0fdfa" stroke="#5eead4"/><g transform="translate(36,68)" filter="url(#wq-sh)"><rect width="288" height="44" rx="12" fill="#e2e8f0"/><rect width="216" height="44" rx="12" fill="url(#wq-pteal)" class="wq-pulse"/><text x="108" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">0,75</text></g><text x="180" y="150" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">Persepuluh · Perseratus (Bilangan Koma)</text></svg>`
    },
    pecahan_pct: {
      kw: ["persen", "diskon", "kotak 100", "100", "%"],
      cap: "Grid 100 kotak & tanda persen (%) berarti per seratus",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#f8fafc" stroke="#cbd5e1"/><g transform="translate(46,42)" filter="url(#wq-sh)"><g class="wq-pulse">${Array.from({length:10},(_,r)=>Array.from({length:10},(_,c)=>`<rect x="${c*12}" y="${r*12}" width="10" height="10" rx="2" fill="${(r*10+c)<50?"#0e3f82":"#e2e8f0"}"/>`).join("")).join("")}</g></g><text x="248" y="108" text-anchor="middle" font-size="38" font-weight="900" fill="#0e3f82" class="wq-float">%</text><text x="248" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">Per Seratus</text></svg>`
    },
    pecahan_compare: {
      kw: ["membandingkan", "urutkan", "terkecil", "terbesar", "lebih besar", "lebih kecil", "banding"],
      cap: "Perbandingan batang 3D untuk mengurutkan nilai pecahan/desimal/persen",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#eff6ff" stroke="#93c5fd"/><g filter="url(#wq-sh)"><rect x="38" y="48" width="120" height="28" rx="8" fill="url(#wq-bat)" class="wq-pulse"/><rect x="38" y="88" width="210" height="28" rx="8" fill="url(#wq-pteal)" class="wq-pulse"/><rect x="38" y="128" width="284" height="28" rx="8" fill="url(#wq-gold)" class="wq-pulse"/></g></svg>`
    },
    pecahan_faktor: {
      kw: ["faktor", "pembagi", "susunan", "habis"],
      cap: "Susunan bola 3D menunjukkan faktor pembagi habis dari suatu bilangan",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#eff6ff" stroke="#93c5fd"/><g class="wq-float">${[0,1,2].map(r=>[0,1,2,3].map(c=>ball(108+c*48,66+r*36,12,"wq-pblue")).join("")).join("")}</g><text x="180" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">Susunan Faktor (3 × 4 = 12)</text></svg>`
    },
    pecahan_kelipatan: {
      kw: ["kelipatan", "loncatan", "kpk"],
      cap: "Loncatan busur sama besar di garis bilangan menunjukkan kelipatan",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#f0fdfa" stroke="#5eead4"/><line x1="34" y1="126" x2="326" y2="126" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>${[0,1,2,3,4].map(i=>ball(48+i*66,126,8,"wq-pteal")).join("")}${[0,1,2,3].map(i=>`<path d="M${48+i*66} 116 Q${81+i*66} 56 ${114+i*66} 116" fill="none" stroke="url(#wq-gold)" stroke-width="3.8" stroke-dasharray="6 4" class="wq-flow"/>`).join("")}</svg>`
    },

    // === PLANETARIUM (7) ===
    planet_solar: {
      kw: ["tata surya", "planet dalam", "jupiter", "mars", "venus", "merkurius", "gravitasi", "komet", "meteor", "bintang", "cahaya matahari"],
      cap: "Tata Surya 3D: Matahari berkorona & 8 planet dalam orbitnya",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="6" y="10" width="348" height="180" rx="16" fill="url(#wq-space)"/><circle cx="34" cy="100" r="34" fill="#fef08a" opacity="0.38" class="wq-pulse" filter="url(#wq-gl)"/><circle cx="34" cy="100" r="24" fill="url(#wq-sun)"/>${ball(78,100,5.5,"wq-moon")}${ball(102,100,8,"wq-pamber")}${ball(130,100,9,"wq-earth")}${ball(158,100,6.5,"wq-bmoon")}${ball(202,100,20,"wq-jup")}<ellipse cx="256" cy="100" rx="28" ry="8" fill="none" stroke="#fde68a" stroke-width="4" opacity="0.88" transform="rotate(-16 256 100)"/>${ball(256,100,15,"wq-sat")}${ball(300,100,11.5,"wq-pteal")}${ball(332,100,11,"wq-pblue")}</svg>`
    },
    planet_saturn: {
      kw: ["saturnus", "cincin", "uranus", "neptunus", "planet luar", "terbesar", "raksasa"],
      cap: "Planet raksasa bercincin 3D di bagian luar Tata Surya",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="6" y="10" width="348" height="180" rx="16" fill="url(#wq-space)"/><g transform="translate(180,100) rotate(-18)" filter="url(#wq-sh)"><ellipse rx="108" ry="26" fill="none" stroke="#fde68a" stroke-width="10" stroke-dasharray="14 8" class="wq-flow" opacity="0.72"/><circle r="44" fill="url(#wq-sat)" class="wq-pulse"/><ellipse rx="108" ry="26" fill="none" stroke="#fef08a" stroke-width="10" stroke-dasharray="180 260" opacity="0.9"/></g></svg>`
    },
    planet_earth_day: {
      kw: ["rotasi", "zona waktu", "wib", "wita", "wit", "siang", "malam", "bayangan"],
      cap: "Rotasi Bumi 24 jam menimbulkan siang–malam & WIB · WITA · WIT",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="6" y="10" width="348" height="180" rx="16" fill="url(#wq-space)"/><circle cx="38" cy="100" r="34" fill="#fef08a" opacity="0.35" class="wq-pulse" filter="url(#wq-gl)"/><circle cx="38" cy="100" r="24" fill="url(#wq-sun)"/><path d="M72 80 H126 M72 100 H126 M72 120 H126" stroke="#fde047" stroke-width="2" stroke-dasharray="5 5" class="wq-flow"/><g transform="translate(188,100) rotate(23.5)"><line y1="-60" y2="60" stroke="#fde047" stroke-width="1.8" stroke-dasharray="4 3"/><circle r="50" fill="#38bdf8" opacity="0.24" filter="url(#wq-gl)"/><circle r="44" fill="url(#wq-earth)" stroke="#7dd3fc" stroke-width="1.6"/><path d="M-30 -24 L-12 -32 L-4 -18 L-14 -10 L-26 -14 Z" fill="#15803d" opacity="0.9"/><path d="M-26 -6 L-18 -2 L-12 6 L-24 2 Z" fill="#22c55e"/><path d="M-12 -10 L0 -12 L2 -2 L-10 2 Z" fill="#22c55e"/><path d="M2 -6 L8 -8 L6 2 L2 0 Z" fill="#4ade80"/><path d="M10 -2 L24 0 L22 6 L10 4 Z" fill="#22c55e"/><path d="M-8 14 L8 12 L16 24 L2 32 L-12 24 Z" fill="#d97706" opacity="0.9"/><ellipse cx="-8" cy="-34" rx="16" ry="5" fill="#f0f9ff" opacity="0.82"/><ellipse cx="0" cy="36" rx="18" ry="5" fill="#f0f9ff" opacity="0.78"/><path d="M0 -44 A44 44 0 0 1 0 44 Z" fill="rgba(2,6,23,0.62)"/></g><text x="298" y="88" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde68a">WIB · WITA · WIT</text><text x="298" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#bae6fd">Sumbu 23,5°</text></svg>`
    },
    planet_season: {
      kw: ["revolusi", "musim", "iklim", "khatulistiwa", "indonesia", "hujan", "kemarau"],
      cap: "Revolusi Bumi & kemiringan sumbu 23,5° memicu pergantian musim",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="6" y="10" width="348" height="180" rx="16" fill="url(#wq-space)"/><ellipse cx="180" cy="100" rx="118" ry="52" fill="none" stroke="#94a3b8" stroke-dasharray="5 5"/><circle cx="180" cy="100" r="24" fill="url(#wq-sun)" class="wq-pulse" filter="url(#wq-gl)"/><g transform="translate(62,100) rotate(23.5)"><line y1="-26" y2="26" stroke="#fde047" stroke-width="2"/><circle r="15" fill="url(#wq-earth)"/></g><g transform="translate(298,100) rotate(23.5)"><line y1="-26" y2="26" stroke="#fde047" stroke-width="2"/><circle r="15" fill="url(#wq-earth)"/></g><text x="62" y="148" text-anchor="middle" font-size="10" font-weight="800" fill="#bae6fd">Juni</text><text x="298" y="148" text-anchor="middle" font-size="10" font-weight="800" fill="#fde68a">Desember</text></svg>`
    },
    planet_calendar: {
      kw: ["kabisat", "kalender", "365", "366", "februari", "tahun", "kala"],
      cap: "Kalender 365¼ hari → 4 tahun sekali digabung menjadi 29 Februari (kabisat)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#eff6ff" stroke="#93c5fd"/><g transform="translate(180,104)" filter="url(#wq-sh)"><rect x="-82" y="-62" width="164" height="124" rx="14" fill="#fff" stroke="#cbd5e1"/><rect x="-82" y="-62" width="164" height="34" rx="14" fill="url(#wq-bat)"/><text x="0" y="-40" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">FEBRUARI (KABISAT)</text><text x="0" y="20" text-anchor="middle" font-size="42" font-weight="900" fill="#0e3f82" class="wq-pulse">29</text><text x="0" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">4 × ¼ hari = 1 hari</text></g></svg>`
    },
    planet_solar_ec: {
      kw: ["gerhana matahari", "bulan baru", "satelit", "pasang", "fase", "antara matahari dan bumi"],
      cap: "Posisi Bulan di antara Matahari dan Bumi (Bulan Baru / Gerhana Matahari)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="6" y="10" width="348" height="180" rx="16" fill="url(#wq-space)"/><circle cx="46" cy="100" r="36" fill="#fef08a" opacity="0.38" class="wq-pulse" filter="url(#wq-gl)"/><circle cx="46" cy="100" r="28" fill="url(#wq-sun)"/><polygon points="154,84 268,94 268,106 154,116" fill="rgba(2,6,23,0.75)"/><circle cx="154" cy="100" r="14" fill="url(#wq-moon)" stroke="#fde047" stroke-width="2" class="wq-drift"/><circle cx="272" cy="100" r="34" fill="url(#wq-earth)" stroke="#7dd3fc" stroke-width="2"/><circle cx="242" cy="100" r="6" fill="#020617" opacity="0.8"/></svg>`
    },
    planet_lunar_ec: {
      kw: ["gerhana bulan", "purnama", "umbra", "penumbra", "merah", "antara matahari dan bulan"],
      cap: "Bumi berada di antara Matahari dan Bulan (Purnama / Gerhana Bulan)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="6" y="10" width="348" height="180" rx="16" fill="url(#wq-space)"/><circle cx="40" cy="100" r="34" fill="#fef08a" opacity="0.35" class="wq-pulse" filter="url(#wq-gl)"/><circle cx="40" cy="100" r="26" fill="url(#wq-sun)"/><polygon points="166,70 344,86 344,114 166,130" fill="rgba(2,6,23,0.65)"/><circle cx="166" cy="100" r="32" fill="url(#wq-earth)" stroke="#7dd3fc" stroke-width="2"/><circle cx="288" cy="100" r="18" fill="url(#wq-bmoon)" class="wq-pulse" filter="url(#wq-gl)"/></svg>`
    },
    summary: {
      kw: [],
      cap: "Ringkasan hasil latihan kuis interaktif",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="12" y="14" width="336" height="172" rx="18" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.8"/><circle cx="180" cy="76" r="38" fill="url(#wq-pteal)" class="wq-pulse" filter="url(#wq-sh)"/><ellipse cx="168" cy="58" rx="12" ry="6" transform="rotate(-25 168 58)" fill="#fff" opacity="0.35"/><path d="M162 76 L174 88 L199 63" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/><text x="180" y="140" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">Kuis Selesai!</text><text x="180" y="160" text-anchor="middle" font-size="11" font-weight="600" fill="#047857">Ulangi kuis untuk mencoba soal baru</text></svg>`
    },
    question: {
      kw: [],
      cap: "Baca pertanyaan dengan teliti lalu pilih jawaban yang paling tepat",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="12" y="14" width="336" height="172" rx="18" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.8"/><circle cx="180" cy="82" r="38" fill="url(#wq-pblue)" class="wq-pulse" filter="url(#wq-sh)"/><text x="180" y="96" text-anchor="middle" font-size="40" font-weight="900" fill="#ffffff">?</text><text x="180" y="148" text-anchor="middle" font-size="13" font-weight="800" fill="#0e3f82">Ayo Berpikir!</text><text x="180" y="166" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e40af">Pilih satu jawaban terbaik</text></svg>`
    },

    // === LABIRIN ROBOT & BLOK ALGORITMA (7) ===
    robot_seq: {
      kw: ["algoritma", "urutan", "sekuens", "langkah", "maju", "atas ke bawah", "resep"],
      cap: "Blok perintah berurutan (sekuens) dijalankan robot tepat dari atas ke bawah",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#eff6ff" stroke="#93c5fd"/><g transform="translate(36,36)" filter="url(#wq-sh)"><rect width="128" height="32" rx="8" fill="#0e3f82" class="wq-pulse"/><text x="64" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">1. Maju</text><rect y="46" width="128" height="32" rx="8" fill="#0284c7"/><text x="64" y="67" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">2. Belok Kanan</text><rect y="92" width="128" height="32" rx="8" fill="#059669"/><text x="64" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">3. Maju</text></g><path d="M180 100 H226" stroke="#0284c7" stroke-width="4" stroke-dasharray="6 5" class="wq-flow"/><g transform="translate(278,100)" filter="url(#wq-sh)"><g class="wq-drift"><rect x="-32" y="-26" width="64" height="52" rx="12" fill="url(#wq-bat)" stroke="#ffffff" stroke-width="2.5"/><rect x="6" y="-16" width="16" height="32" rx="4" fill="#0f172a"/><circle cx="14" cy="-7" r="4" fill="#38bdf8"/><circle cx="14" cy="7" r="4" fill="#38bdf8"/><polygon points="44,0 30,-10 30,10" fill="#f59e0b"/></g></g></svg>`
    },
    robot_turn: {
      kw: ["arah", "belok", "kiri", "kanan", "hadap", "90°", "180°", "360°"],
      cap: "Arah Belok Kiri / Kanan mengikuti arah hadap robot (90° per belokan)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#f0fdfa" stroke="#5eead4"/><circle cx="180" cy="100" r="56" fill="none" stroke="#0d9488" stroke-width="3.5" stroke-dasharray="9 6" class="wq-flow"/><text x="180" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">ATAS (0°)</text><text x="180" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">BAWAH (180°)</text><text x="86" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">KIRI</text><text x="274" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">KANAN</text><g transform="translate(180,100)" filter="url(#wq-sh)"><g class="wq-pulse"><rect x="-24" y="-20" width="48" height="40" rx="10" fill="url(#wq-bat)" stroke="#ffffff" stroke-width="2"/><polygon points="34,0 22,-9 22,9" fill="#f59e0b"/></g></g></svg>`
    },
    robot_loop: {
      kw: ["perulangan", "loop", "ulangi", "off-by-one", "berulang", "efisien", "hemat blok"],
      cap: "Blok Ulangi (Loop) meringkas perintah yang sama berulang kali",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#f5f3ff" stroke="#c4b5fd"/><circle cx="180" cy="96" r="48" fill="none" stroke="#7c3aed" stroke-width="8" stroke-dasharray="22 10" class="wq-flow"/><circle cx="180" cy="96" r="32" fill="#ede9fe" stroke="#a78bfa" stroke-width="2" class="wq-pulse"/><text x="180" y="102" text-anchor="middle" font-size="22" font-weight="900" fill="#5b21b6">5×</text><text x="180" y="170" text-anchor="middle" font-size="11" font-weight="800" fill="#6d28d9">Ulangi Perintah → Lebih Ringkas</text></svg>`
    },
    robot_cond: {
      kw: ["kondisi", "if-then", "jika", "buntu", "sensor", "lampu", "penyedot", "percabangan"],
      cap: "Logika Jika–Maka (If–Then): belok kanan otomatis bila jalan di depan buntu",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#ecfdf5" stroke="#6ee7b7"/><polygon points="148,50 208,100 148,150 88,100" fill="#10b981" stroke="#047857" stroke-width="2.5" class="wq-pulse" filter="url(#wq-sh)"/><text x="148" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">Jalan</text><text x="148" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">Buntu?</text><path d="M208 100 H258" stroke="#059669" stroke-width="4" stroke-dasharray="6 5" class="wq-flow"/><rect x="260" y="76" width="76" height="48" rx="10" fill="#0e3f82" filter="url(#wq-sh)"/><text x="298" y="97" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">Belok</text><text x="298" y="112" text-anchor="middle" font-size="10" font-weight="800" fill="#fef08a">Kanan</text></svg>`
    },
    robot_debug: {
      kw: ["debugging", "bug", "error", "merah", "keliru", "perbaiki", "tracing", "kesalahan"],
      cap: "Debugging: temukan blok yang menyala merah lalu perbaiki urutannya",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#fef2f2" stroke="#fca5a5"/><g transform="translate(36,36)" filter="url(#wq-sh)"><rect width="144" height="32" rx="8" fill="#0e3f82"/><text x="72" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">1. Maju</text><rect y="46" width="144" height="32" rx="8" fill="#ef4444" stroke="#991b1b" stroke-width="2.5" class="wq-vib"/><text x="72" y="67" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">2. Blok Salah!</text><rect y="92" width="144" height="32" rx="8" fill="#059669"/><text x="72" y="113" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">3. Diperbaiki ✓</text></g><path d="M196 98 H234" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="5 5" class="wq-flow"/><rect x="242" y="54" width="84" height="84" rx="10" fill="#334155" filter="url(#wq-sh)"/><text x="284" y="94" text-anchor="middle" font-size="11" font-weight="800" fill="#fef08a">DINDING</text><text x="284" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#cbd5e1">Cek Blok Merah</text></svg>`
    },
    robot_star: {
      kw: ["bintang", "target", "finis", "air", "genangan", "jalur", "korsleting", "hijau"],
      cap: "Ambil seluruh bintang emas, hindari air & dinding, lalu berhenti di finis",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#fffbeb" stroke="#fcd34d"/><path d="M58 100 H176 H292" stroke="#0284c7" stroke-width="4" stroke-dasharray="7 6" class="wq-flow"/><rect x="34" y="76" width="48" height="48" rx="10" fill="url(#wq-bat)" filter="url(#wq-sh)"/><text x="58" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">BOT</text><polygon points="180,58 190,82 216,84 196,101 202,126 180,112 158,126 164,101 144,84 170,82" fill="url(#wq-gold)" stroke="#b45309" stroke-width="2" class="wq-pulse" filter="url(#wq-sh)"/><rect x="272" y="76" width="52" height="48" rx="10" fill="#10b981" stroke="#047857" stroke-width="2" filter="url(#wq-sh)"/><text x="298" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">FINIS</text></svg>`
    },
    robot_grid: {
      kw: ["peta", "grid", "7×7", "dekomposisi", "pola", "abstraksi", "komputasional", "lab bebas", "kecepatan"],
      cap: "Berpikir Komputasional di papan 7×7: dekomposisi, pola, abstraksi, & algoritma",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="18" fill="#eff6ff" stroke="#93c5fd"/><g transform="translate(106,26)" filter="url(#wq-sh)">${Array.from({length:5},(_,r)=>Array.from({length:5},(_,c)=>`<rect x="${c*30}" y="${r*30}" width="26" height="26" rx="5" fill="${(r===1&&c===2)||(r===2&&c===2)?"#334155":(r===3&&c===1)?"#38bdf8":(r===0&&c===4)?"#10b981":"#ffffff"}" stroke="#cbd5e1"/>`).join("")).join("")}<path d="M13 133 H73 V73 H133 V13" fill="none" stroke="#0284c7" stroke-width="4" stroke-dasharray="6 5" class="wq-flow"/><circle cx="13" cy="133" r="8" fill="#f59e0b" class="wq-pulse"/></g></svg>`
    },

    // === PANGGUNG KOREOGRAFI & POLA LANTAI (7) ===
    tari_unsur: {
      kw: ["unsur", "gerak", "ruang", "tenaga", "waktu", "volume", "lembut", "tegas", "panggung"],
      cap: "Empat unsur utama seni tari: Gerak, Ruang, Tenaga, dan Waktu",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="164" height="78" rx="12" fill="#ecfeff" stroke="#22d3ee" class="wq-pulse"/><text x="92" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="#0e7490">GERAK</text><text x="92" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#155e75">Bahasa tubuh</text><rect x="186" y="14" width="164" height="78" rx="12" fill="#eff6ff" stroke="#60a5fa"/><text x="268" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="#0e3f82">RUANG</text><text x="268" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">Pola lantai</text><rect x="10" y="108" width="164" height="78" rx="12" fill="#fffbeb" stroke="#fbbf24"/><text x="92" y="144" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">TENAGA</text><text x="92" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Kuat – lembut</text><rect x="186" y="108" width="164" height="78" rx="12" fill="#ecfdf5" stroke="#34d399"/><text x="268" y="144" text-anchor="middle" font-size="13" font-weight="800" fill="#065f46">WAKTU</text><text x="268" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">Tempo 1–8</text></svg>`
    },
    tari_pola: {
      kw: ["pola lantai", "horizontal", "vertikal", "diagonal", "huruf v", "lingkaran", "zig-zag", "saman", "kecak"],
      cap: "Ragam pola lantai panggung: Horizontal, Huruf V, Diagonal, Lingkaran, & Zig-Zag",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="16" fill="#78350f"/><path d="M44 64 L112 104 L180 144 L248 104 L316 64" fill="none" stroke="#fef08a" stroke-width="4" stroke-dasharray="8 6" class="wq-flow"/><g fill="#0284c7" stroke="#fff" stroke-width="2.2" class="wq-pulse"><circle cx="44" cy="64" r="13"/><circle cx="112" cy="104" r="13"/><circle cx="180" cy="144" r="15" fill="#f59e0b"/><circle cx="248" cy="104" r="13"/><circle cx="316" cy="64" r="13"/></g><text x="180" y="176" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fef3c7">Pola Lantai (Tampak Atas Panggung)</text></svg>`
    },
    tari_level: {
      kw: ["level", "rendah", "sedang", "tinggi", "duduk", "jongkok", "melompat", "berdiri"],
      cap: "Tingkatan level gerak tari: Rendah, Sedang, dan Tinggi",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="16" fill="#eff6ff" stroke="#93c5fd"/><line x1="26" y1="158" x2="334" y2="158" stroke="#334155" stroke-width="3"/><g class="wq-pulse" filter="url(#wq-sh)"><rect x="48" y="114" width="66" height="44" rx="10" fill="#0d9488"/><text x="81" y="140" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Rendah</text><rect x="147" y="80" width="66" height="78" rx="10" fill="#0284c7"/><text x="180" y="124" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Sedang</text><rect x="246" y="42" width="66" height="116" rx="10" fill="#0e3f82"/><text x="279" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Tinggi</text></g></svg>`
    },
    tari_arah: {
      kw: ["arah hadap", "hadap", "penonton", "8 arah", "serong", "panah", "kompak", "berhadapan"],
      cap: "Pengaturan 8 arah hadap penari menjaga kekompakan & interaksi panggung",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="16" fill="#f0fdfa" stroke="#5eead4"/><circle cx="180" cy="100" r="56" fill="none" stroke="#0891b2" stroke-width="3" stroke-dasharray="8 6" class="wq-flow"/><g class="wq-pulse" filter="url(#wq-sh)"><circle cx="180" cy="100" r="22" fill="#0284c7" stroke="#fff" stroke-width="2.5"/><polygon points="180,140 168,122 192,122" fill="#f59e0b"/></g><text x="180" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e7490">BELAKANG</text><text x="180" y="176" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e7490">DEPAN (PENONTON)</text></svg>`
    },
    tari_properti: {
      kw: ["properti", "selendang", "kipas", "piring", "payung", "pakarena", "sampur", "tradisi"],
      cap: "Properti tari tradisi Indonesia: Selendang, Kipas, Piring, dan Payung",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="16" fill="#fffbeb" stroke="#fcd34d"/><g transform="translate(56,92)"><g class="wq-float"><path d="M-22 8 Q-6 -20 12 4 T32 -10" fill="none" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/></g><text y="42" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Selendang</text></g><g transform="translate(138,92)"><g class="wq-pulse"><path d="M0 16 L-24 -12 A28 28 0 0 1 24 -12 Z" fill="#e11d48" stroke="#fef08a" stroke-width="2"/></g><text y="42" text-anchor="middle" font-size="10" font-weight="800" fill="#9f1239">Kipas</text></g><g transform="translate(222,92)"><g class="wq-drift"><circle r="22" fill="#fff" stroke="#0284c7" stroke-width="3.5"/></g><text y="42" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Piring</text></g><g transform="translate(302,92)"><g class="wq-pulse"><circle r="22" fill="#0891b2" stroke="#e0f2fe" stroke-width="2.5"/></g><text y="42" text-anchor="middle" font-size="10" font-weight="800" fill="#0e7490">Payung</text></g></svg>`
    },
    tari_tempo: {
      kw: ["hitungan", "tempo", "1–8", "1 sampai 8", "ketukan", "gong", "kendang", "tifa", "pelan", "cepat"],
      cap: "Hitungan ketukan 1–8 menjaga keserempakan dan perpindahan tempo gerak",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="16" fill="#ecfdf5" stroke="#6ee7b7"/><g transform="translate(34,76)">${[1,2,3,4,5,6,7,8].map((n,i)=>`<rect x="${i*37}" y="0" width="32" height="48" rx="8" fill="${n===1?"#d97706":"#0e3f82"}" class="${n===1?"wq-pulse":""}"/><text x="${i*37+16}" y="30" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">${n}</text>`).join("")}</g><text x="180" y="160" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Hitungan 1–8 · Aksen Gong di #1</text></svg>`
    },
    tari_transisi: {
      kw: ["transisi", "formasi", "jalur", "putar koreografi", "terapkan", "penari", "jumlah"],
      cap: "Transisi halus Formasi 1 → 2 → 3 melalui jalur yang aman & teratur",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="16" fill="#eff6ff" stroke="#93c5fd"/><path d="M90 100 H180 H270" stroke="#0891b2" stroke-width="4" stroke-dasharray="7 6" class="wq-flow"/><g filter="url(#wq-sh)" class="wq-pulse"><rect x="34" y="70" width="76" height="60" rx="12" fill="#0e3f82"/><text x="72" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Formasi 1</text><rect x="142" y="70" width="76" height="60" rx="12" fill="#0891b2"/><text x="180" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Formasi 2</text><rect x="250" y="70" width="76" height="60" rx="12" fill="#059669"/><text x="288" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Formasi 3</text></g></svg>`
    },

    // === LAB LATIH AI & DETEKTIF ETIKA (7) ===
    ai_knn: {
      kw: ["data latih", "klasifikasi", "k-nn", "tetangga", "kemiripan", "label", "dataset", "peta kemiripan"],
      cap: "Model k-NN membandingkan jarak ciri ke 3 data latih terdekat untuk menebak label",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#f0fdfa" stroke="#5eead4"/><g stroke="#0284c7" stroke-width="3" stroke-dasharray="6 5" class="wq-flow"><line x1="180" y1="96" x2="108" y2="64"/><line x1="180" y1="96" x2="122" y2="136"/><line x1="180" y1="96" x2="254" y2="72"/></g><circle cx="108" cy="64" r="16" fill="#10b981" stroke="#fff" stroke-width="2" class="wq-pulse"/><text x="108" y="69" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">A</text><circle cx="122" cy="136" r="16" fill="#10b981" stroke="#fff" stroke-width="2"/><text x="122" y="141" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">A</text><circle cx="254" cy="72" r="16" fill="#0284c7" stroke="#fff" stroke-width="2"/><text x="254" y="77" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">B</text><g transform="translate(180,96)"><g class="wq-float"><rect x="-15" y="-15" width="30" height="30" rx="6" transform="rotate(45)" fill="#f59e0b" stroke="#fff" stroke-width="2.5"/><text y="5" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">?</text></g></g><text x="180" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">3 Tetangga Terdekat → Mayoritas A</text></svg>`
    },
    ai_bias: {
      kw: ["bias", "adil", "beragam", "berat sebelah", "apel hijau", "tutup botol"],
      cap: "Perbandingan dampak data bias (akurasi rendah) vs data adil & beragam",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#f8fafc" stroke="#cbd5e1"/><text x="34" y="54" font-size="11.5" font-weight="800" fill="#991b1b">Data Bias (Kurang Beragam)</text><rect x="34" y="64" width="292" height="26" rx="8" fill="#e2e8f0"/><rect x="34" y="64" width="146" height="26" rx="8" fill="#ef4444" class="wq-pulse"/><text x="107" y="81" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">50%</text><text x="34" y="124" font-size="11.5" font-weight="800" fill="#065f46">Data Adil &amp; Beragam</text><rect x="34" y="134" width="292" height="26" rx="8" fill="#e2e8f0"/><rect x="34" y="134" width="292" height="26" rx="8" fill="#059669" class="wq-pulse"/><text x="180" y="151" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">100%</text></svg>`
    },
    ai_acc: {
      kw: ["akurasi", "uji semua", "pengujian", "benda baru", "persen", "50%", "100%"],
      cap: "Mengukur akurasi tebakan AI pada benda baru yang belum pernah dilihat",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd"/><rect x="36" y="68" width="288" height="36" rx="10" fill="#e2e8f0"/><rect x="36" y="68" width="240" height="36" rx="10" fill="#059669" class="wq-pulse"/><text x="156" y="92" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">Akurasi Tinggi</text><text x="180" y="148" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">Benar ÷ Total Uji × 100%</text></svg>`
    },
    ai_machine: {
      kw: ["mesin biasa", "mesin cerdas", "non-cerdas", "kipas", "kalkulator", "blender", "mobil otonom", "asisten suara", "rekomendasi", "sensor"],
      cap: "Perbedaan Mesin Biasa (aturan tetap) vs Mesin Cerdas / KA (belajar pola)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="162" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd"/><text x="91" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">MESIN BIASA</text><rect x="32" y="66" width="118" height="58" rx="12" fill="#cbd5e1" stroke="#475569" stroke-width="2" class="wq-pulse"/><text x="91" y="99" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">ATURAN TETAP</text><text x="91" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Kipas · Kalkulator</text><rect x="188" y="14" width="162" height="172" rx="14" fill="#f0fdfa" stroke="#5eead4"/><text x="269" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">MESIN CERDAS</text><rect x="210" y="66" width="118" height="58" rx="12" fill="#0d9488" stroke="#0f766e" stroke-width="2" class="wq-pulse"/><text x="269" y="99" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">BELAJAR POLA</text><text x="269" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">Suara · Mobil Otonom</text></svg>`
    },
    ai_ethics: {
      kw: ["etika", "kejujuran", "menyontek", "ejekan", "halusinasi", "sumber", "tanggung jawab", "empati"],
      cap: "Etika memakai AI: jujur, cek ulang fakta, empati, dan bertanggung jawab",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#fffbeb" stroke="#fcd34d"/><g class="wq-pulse"><rect x="30" y="34" width="142" height="56" rx="10" fill="#0e3f82"/><text x="101" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Jujur &amp; Sumber</text><rect x="188" y="34" width="142" height="56" rx="10" fill="#0d9488"/><text x="259" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Cek Ulang Fakta</text><rect x="30" y="108" width="142" height="56" rx="10" fill="#059669"/><text x="101" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Jaga Privasi</text><rect x="188" y="108" width="142" height="56" rx="10" fill="#d97706"/><text x="259" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Empati Digital</text></g></svg>`
    },
    ai_privacy: {
      kw: ["privasi", "keamanan", "data pribadi", "password", "hoaks", "suara tiruan", "izin", "deepfake"],
      cap: "Lindungi data pribadi & waspadai suara/gambar tiruan (hoaks)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#ecfdf5" stroke="#6ee7b7"/><g transform="translate(180,92)"><g class="wq-pulse" filter="url(#wq-sh)"><path d="M0 -52 L42 -36 V4 C42 32 22 48 0 56 C-22 48 -42 32 -42 4 V-36 Z" fill="#0e3f82" stroke="#38bdf8" stroke-width="3"/><path d="M-14 2 L-4 12 L16 -10" fill="none" stroke="#fef08a" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g></g><text x="180" y="172" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Rahasiakan Password &amp; Alamat Rumah</text></svg>`
    },
    ai_daily: {
      kw: ["pemanfaatan", "sehari-hari", "pendidikan", "navigasi", "pertanian", "penerjemah", "siklus", "lingkungan"],
      cap: "Siklus pemanfaatan KA positif: Data → Pola → Uji → Etis",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd"/><path d="M68 100 H292" stroke="#0d9488" stroke-width="4" stroke-dasharray="7 6" class="wq-flow"/><g class="wq-pulse" filter="url(#wq-sh)"><rect x="26" y="72" width="68" height="56" rx="10" fill="#0e3f82"/><text x="60" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">Data</text><rect x="108" y="72" width="68" height="56" rx="10" fill="#0284c7"/><text x="142" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">Pola</text><rect x="190" y="72" width="68" height="56" rx="10" fill="#0d9488"/><text x="224" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">Uji</text><rect x="272" y="72" width="68" height="56" rx="10" fill="#059669"/><text x="306" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">Etis</text></g></svg>`
    },

    // === ARENA LABORATORIUM GAYA & GERAK (7) ===
    gaya_push: {
      kw: ["pengertian gaya", "dorong", "tarik", "newton", "massa", "kiper", "raket"],
      cap: "Gaya berupa tarikan atau dorongan (Newton) yang memengaruhi gerak benda",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd"/><path d="M40 100 H156" stroke="#059669" stroke-width="7" stroke-dasharray="9 6" class="wq-flow"/><g transform="translate(226,100)"><g class="wq-drift" filter="url(#wq-sh)"><rect x="-44" y="-36" width="88" height="72" rx="12" fill="#0e3f82" stroke="#fff" stroke-width="2.5"/><text y="6" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">50 N</text></g></g><text x="98" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Dorongan →</text></svg>`
    },
    gaya_fric: {
      kw: ["gesek", "es", "licin", "keramik", "karpet", "kasar", "sepatu", "rem", "oli", "pelumas"],
      cap: "Gaya gesek selalu berlawanan arah dengan gerak benda (Es < Keramik < Karpet)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#e0f2fe" stroke="#7dd3fc"/><rect x="20" y="138" width="320" height="36" rx="8" fill="#94a3b8"/><g transform="translate(180,104)"><g class="wq-drift"><rect x="-32" y="-32" width="64" height="64" rx="10" fill="#0e3f82" stroke="#fff" stroke-width="2.5"/><text y="5" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">2 kg</text></g></g><path d="M40 104 H136" stroke="#059669" stroke-width="6" stroke-dasharray="8 5" class="wq-flow"/><path d="M224 138 H320" stroke="#dc2626" stroke-width="5" stroke-dasharray="7 5" class="wq-flow"/><text x="86" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Dorong →</text><text x="272" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">← Gesek</text></svg>`
    },
    gaya_mag: {
      kw: ["magnet", "kutub", "utara", "selatan", "tarik-menarik", "tolak-menolak", "kompas", "magnetis", "paku", "baja"],
      cap: "Magnet: kutub berbeda (U–S) tarik-menarik, kutub senama (U–U) tolak-menolak",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#f8fafc" stroke="#cbd5e1"/><g class="wq-pulse"><rect x="34" y="72" width="54" height="48" rx="6" fill="#dc2626"/><text x="61" y="102" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">U</text><rect x="88" y="72" width="54" height="48" rx="6" fill="#0e3f82"/><text x="115" y="102" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">S</text><rect x="218" y="72" width="54" height="48" rx="6" fill="#dc2626"/><text x="245" y="102" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">U</text><rect x="272" y="72" width="54" height="48" rx="6" fill="#0e3f82"/><text x="299" y="102" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">S</text></g><path d="M148 96 H212" stroke="#059669" stroke-width="5" stroke-dasharray="6 5" class="wq-flow"/><text x="180" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">U–S Tarik-Menarik</text></svg>`
    },
    gaya_spring: {
      kw: ["pegas", "elastis", "plastis", "plastisin", "karet", "bentuk", "sementara", "permanen", "ketapel"],
      cap: "Pegas/karet elastis (sementara) vs Plastisin plastis (permanen)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="162" height="172" rx="14" fill="#ecfeff" stroke="#22d3ee"/><text x="91" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#0e7490">PEGAS</text><path d="M36 96 L52 72 L68 120 L84 72 L100 120 L116 72 L132 120 L146 96" fill="none" stroke="#0e3f82" stroke-width="4.5" stroke-linejoin="round" class="wq-drift"/><text x="91" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#0e7490">Elastis (Sementara)</text><rect x="188" y="14" width="162" height="172" rx="14" fill="#fffbeb" stroke="#fcd34d"/><text x="269" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">PLASTISIN</text><ellipse cx="269" cy="108" rx="48" ry="22" fill="#0d9488" class="wq-pulse"/><text x="269" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Plastis (Permanen)</text></svg>`
    },
    gaya_grav: {
      kw: ["gravitasi", "jatuh", "ruang hampa", "udara", "bulu", "kertas", "bola besi", "galileo", "parasut"],
      cap: "Gravitasi menarik semua benda ke bawah; di ruang hampa jatuh bersamaan",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#0f172a"/><rect x="44" y="28" width="272" height="142" rx="12" fill="rgba(56,189,248,0.1)" stroke="#7dd3fc" stroke-width="2"/><g class="wq-float"><circle cx="110" cy="88" r="14" fill="#94a3b8" stroke="#fff" stroke-width="1.8"/><rect x="166" y="78" width="28" height="20" rx="3" fill="#f8fafc" stroke="#0284c7" stroke-width="1.8"/><ellipse cx="250" cy="88" rx="18" ry="7" fill="#fde047"/></g><text x="180" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#bae6fd">Besi · Kertas · Bulu (Ruang Hampa)</text></svg>`
    },
    gaya_muscle: {
      kw: ["otot", "sehari-hari", "roda", "tarik tambang", "seimbang", "rumput", "meja"],
      cap: "Gaya otot manusia untuk mendorong, menarik, & menggerakkan benda",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#fffbeb" stroke="#fcd34d"/><path d="M52 100 H136" stroke="#d97706" stroke-width="6" stroke-dasharray="8 5" class="wq-flow"/><path d="M308 100 H224" stroke="#0e3f82" stroke-width="6" stroke-dasharray="8 5" class="wq-flow"/><g class="wq-pulse" filter="url(#wq-sh)"><circle cx="180" cy="100" r="30" fill="#059669" stroke="#fff" stroke-width="3"/><text x="180" y="105" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">SEIMBANG</text></g><text x="180" y="166" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Resultan Gaya = 0 N</text></svg>`
    },
    gaya_compare: {
      kw: ["perbandingan", "tak sentuh", "sentuh", "stasiun", "jenis gaya"],
      cap: "Perbandingan gaya sentuh (otot/gesek/pegas) vs gaya tak sentuh (magnet/gravitasi)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="162" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd"/><text x="91" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">GAYA SENTUH</text><rect x="28" y="68" width="126" height="54" rx="10" fill="#0e3f82" class="wq-pulse"/><text x="91" y="99" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">Otot · Gesek · Pegas</text><rect x="188" y="14" width="162" height="172" rx="14" fill="#f0fdfa" stroke="#5eead4"/><text x="269" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">TAK SENTUH</text><rect x="206" y="68" width="126" height="54" rx="10" fill="#0d9488" class="wq-pulse"/><text x="269" y="99" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">Magnet · Gravitasi</text></svg>`
    },

    // === KEAMANAN DIGITAL & RAKIT PC (7) ===
    pc_ipo: {
      kw: ["input", "proses", "output", "siklus", "biner", "keyboard", "mouse", "mikrofon", "monitor", "printer"],
      cap: "Siklus kerja komputer: Input → Proses (CPU & RAM) → Output",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#0f172a"/><path d="M98 100 H136 M224 100 H262" stroke="#38bdf8" stroke-width="4" stroke-dasharray="6 5" class="wq-flow"/><g class="wq-pulse"><rect x="20" y="66" width="84" height="68" rx="10" fill="#0e3f82" stroke="#fff" stroke-width="1.8"/><text x="62" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">INPUT</text><rect x="136" y="56" width="88" height="88" rx="12" fill="#6d28d9" stroke="#fef08a" stroke-width="2"/><text x="180" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">CPU &amp; RAM</text><rect x="256" y="66" width="84" height="68" rx="10" fill="#059669" stroke="#fff" stroke-width="1.8"/><text x="298" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">OUTPUT</text></g></svg>`
    },
    pc_hw: {
      kw: ["perangkat keras", "hardware", "rakit", "motherboard", "papan induk", "kipas", "speaker"],
      cap: "Komponen fisik (hardware) terhubung pada papan induk komputer",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#064e3b" stroke="#10b981" stroke-width="2"/><g transform="translate(180,100)"><g class="wq-spin"><line x1="-26" y1="0" x2="26" y2="0" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/><line x1="0" y1="-26" x2="0" y2="26" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/></g><circle r="8" fill="#fef08a"/></g><text x="180" y="164" text-anchor="middle" font-size="11" font-weight="800" fill="#a7f3d0">Papan Induk &amp; Kipas Pendingin CPU</text></svg>`
    },
    pc_data: {
      kw: ["data pribadi", "privasi", "rahasia", "boleh dibagikan", "nik", "alamat", "foto", "hobi"],
      cap: "Pilah data umum (boleh dibagikan) vs data rahasia (wajib dijaga)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="162" height="172" rx="14" fill="#ecfdf5" stroke="#6ee7b7"/><text x="91" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">BOLEH</text><rect x="26" y="68" width="130" height="58" rx="10" fill="#10b981" class="wq-pulse"/><text x="91" y="101" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">Hobi · Warna</text><rect x="188" y="14" width="162" height="172" rx="14" fill="#fef2f2" stroke="#fca5a5"/><text x="269" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">RAHASIA</text><rect x="204" y="68" width="130" height="58" rx="10" fill="#dc2626" class="wq-pulse"/><text x="269" y="101" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">Password · NIK</text></svg>`
    },
    pc_phish: {
      kw: ["phishing", "penipuan", "otp", "tautan", "link", "hadiah", "mencurigakan"],
      cap: "Waspadai phishing: pesan hadiah palsu & tautan minta password/OTP",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#fef2f2" stroke="#fca5a5"/><rect x="34" y="44" width="292" height="80" rx="12" fill="#fff" stroke="#ef4444" stroke-width="2.5" class="wq-vib"/><text x="180" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">“Menang HP! Kirim OTP!”</text><text x="180" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">BAHAYA PHISHING</text><text x="180" y="158" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e3f82">Abaikan &amp; lapor guru / orang tua</text></svg>`
    },
    pc_pass: {
      kw: ["sandi", "password", "karakter", "simbol", "kuat", "lemah", "123456"],
      cap: "Sandi kuat: ≥ 8 karakter, huruf besar & kecil, angka, serta simbol",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd"/><rect x="36" y="48" width="288" height="44" rx="10" fill="#0e3f82" class="wq-pulse"/><text x="180" y="76" text-anchor="middle" font-size="18" font-weight="900" fill="#fef08a">WanDrone!2026#</text><rect x="36" y="112" width="288" height="22" rx="8" fill="#e2e8f0"/><rect x="36" y="112" width="288" height="22" rx="8" fill="#059669"/><text x="180" y="162" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Sandi Sangat Kuat (100%)</text></svg>`
    },
    pc_health: {
      kw: ["manfaat", "dampak", "jejak digital", "20-20-20", "logout", "internet", "gawai"],
      cap: "Gunakan perangkat digital secara seimbang, sehat (20-20-20), & aman",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#f0fdfa" stroke="#5eead4"/><g transform="translate(180,92)"><g class="wq-pulse"><circle r="40" fill="#0d9488" stroke="#fff" stroke-width="3"/><text y="5" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">20-20-20</text></g></g><text x="180" y="164" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">Sehat Mata &amp; Jejak Digital Positif</text></svg>`
    },
    pc_ethics: {
      kw: ["komunikasi", "daring", "sopan", "kapital", "hoaks", "cyberbullying", "perundungan", "literasi"],
      cap: "Etika komunikasi daring: sopan, cek fakta sebelum kirim, anti perundungan",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#fffbeb" stroke="#fcd34d"/><g class="wq-pulse"><rect x="30" y="42" width="140" height="60" rx="12" fill="#0e3f82"/><text x="100" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Sopan &amp; Ramah</text><rect x="190" y="42" width="140" height="60" rx="12" fill="#059669"/><text x="260" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Cek Fakta Dulu</text></g><text x="180" y="152" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Tolak Perundungan Siber</text></svg>`
    },

    // === ORGAN TUBUH: NAPAS, CERNA & DARAH (7) ===
    organ_lung: {
      kw: ["paru", "alveolus", "diafragma", "trakea", "hidung", "bronkus", "napas", "oksigen"],
      cap: "Paru-paru & diafragma bekerja bersama menghirup O₂ dan mengeluarkan CO₂",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#f0f9ff" stroke="#7dd3fc"/><rect x="170" y="28" width="20" height="44" rx="6" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/><path d="M162 66 C126 70 106 96 104 128 C104 148 122 156 144 152 C158 150 166 138 166 120 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2" class="wq-pulse"/><path d="M198 66 C234 70 254 96 256 128 C256 148 238 156 216 152 C202 150 194 138 194 120 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2" class="wq-pulse"/><path d="M96 164 Q180 148 264 164" fill="none" stroke="#ea580c" stroke-width="8" stroke-linecap="round"/><text x="180" y="182" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9a3412">Diafragma &amp; Paru-Paru</text></svg>`
    },
    organ_air: {
      kw: ["polusi", "asap", "masker", "debu", "asma", "pohon", "pengap", "jendela", "batuk"],
      cap: "Udara bersih & masker melindungi alveolus dari asap serta debu berbahaya",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="160" height="172" rx="14" fill="#ecfdf5" stroke="#34d399"/><circle cx="90" cy="88" r="34" fill="#10b981" class="wq-pulse"/><text x="90" y="93" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">O₂</text><text x="90" y="152" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Udara Segar</text><rect x="190" y="14" width="160" height="172" rx="14" fill="#f1f5f9" stroke="#94a3b8"/><circle cx="270" cy="88" r="34" fill="#64748b"/><text x="270" y="93" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">ASAP</text><text x="270" y="152" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Polusi Berbahaya</text></svg>`
    },
    organ_digest: {
      kw: ["pencernaan", "mulut", "kerongkongan", "peristaltik", "usus halus", "usus besar", "anus", "sari makanan", "karbohidrat"],
      cap: "Jalur pencernaan berurutan: Mulut → Kerongkongan → Lambung → Usus Halus → Usus Besar",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#fffbeb" stroke="#fcd34d"/><path d="M40 96 H320" stroke="#f59e0b" stroke-width="4" stroke-dasharray="6 5" class="wq-flow"/><rect x="26" y="72" width="56" height="48" rx="10" fill="#e11d48"/><rect x="92" y="72" width="56" height="48" rx="10" fill="#dc2626"/><rect x="158" y="72" width="56" height="48" rx="10" fill="#ea580c"/><rect x="224" y="72" width="56" height="48" rx="10" fill="#d97706"/><rect x="290" y="72" width="50" height="48" rx="10" fill="#059669"/><g fill="#fff" font-size="9" font-weight="800" text-anchor="middle"><text x="54" y="100">Mulut</text><text x="120" y="100">Kerong.</text><text x="186" y="100">Lambung</text><text x="252" y="100">U. Halus</text><text x="315" y="100">U. Besar</text></g><text x="180" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Sari makanan diserap ke darah</text></svg>`
    },
    organ_stomach: {
      kw: ["lambung", "asam", "maag", "pedas", "serat", "sembelit", "diare", "kunyah", "gigi"],
      cap: "Lambung mengaduk makanan halus dengan bantuan asam lambung & enzim",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#fff7ed" stroke="#fdba74"/><g transform="translate(180,98)"><g class="wq-pulse"><path d="M-24 -50 Q32 -54 52 -16 Q68 24 32 42 Q-12 52 -28 22 Q-38 -16 -24 -50 Z" fill="#f97316" stroke="#9a3412" stroke-width="3"/><text x="10" y="4" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">Lambung</text></g></g><text x="180" y="168" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9a3412">Makan teratur &amp; kunyah perlahan</text></svg>`
    },
    organ_heart: {
      kw: ["jantung", "bpm", "detak", "nadi", "ruang", "bilik", "serambi", "olahraga", "tidur"],
      cap: "Jantung 4 ruang memompa darah tanpa henti sesuai aktivitas tubuh (BPM)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#fef2f2" stroke="#fca5a5"/><g transform="translate(180,96)"><g class="wq-pulse"><path d="M0 44 C-46 18 -64 -24 -38 -42 C-20 -54 -4 -40 0 -30 C4 -40 20 -54 38 -42 C64 -24 46 18 0 44 Z" fill="#e11d48" stroke="#881337" stroke-width="3"/><text y="2" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">4 Ruang</text></g></g><text x="180" y="168" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">60 BPM (Tidur) · 130 BPM (Lari)</text></svg>`
    },
    organ_blood: {
      kw: ["pembuluh", "arteri", "vena", "peredaran darah", "sel darah", "lemak", "merah", "biru", "co₂"],
      cap: "Peredaran darah ganda: Arteri bawa O₂ (merah) · Vena bawa CO₂ (biru)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd"/><path d="M60 72 H300" stroke="#dc2626" stroke-width="10" stroke-linecap="round"/><path d="M60 128 H300" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/><g class="wq-drift"><circle cx="130" cy="72" r="8" fill="#fff"/><circle cx="230" cy="128" r="8" fill="#fff"/></g><text x="180" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">Arteri: Kaya Oksigen (O₂)</text><text x="180" y="160" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">Vena: Kaya Karbon Dioksida (CO₂)</text></svg>`
    },
    organ_healthy: {
      kw: ["kebiasaan sehat", "gizi", "seimbang", "pemanasan", "cuci tangan", "bugar", "air putih", "sarapan", "gosok gigi"],
      cap: "Empat pilar tubuh sehat: Udara segar, Gizi seimbang, Air putih, dan Olahraga",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#ecfdf5" stroke="#6ee7b7"/><g class="wq-pulse"><rect x="30" y="34" width="140" height="56" rx="12" fill="#0284c7"/><text x="100" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Udara Bersih</text><rect x="190" y="34" width="140" height="56" rx="12" fill="#059669"/><text x="260" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Gizi &amp; Serat</text><rect x="30" y="108" width="140" height="56" rx="12" fill="#0d9488"/><text x="100" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Air Putih</text><rect x="190" y="108" width="140" height="56" rx="12" fill="#d97706"/><text x="260" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Olahraga</text></g></svg>`
    }
    ,
    // === TERARIUM SIKLUS HIDUP & PULAU HIJAU (7) ===
    terarium_butterfly: {
      kw: ["kupu", "ulat", "larva", "kepompong", "pupa", "kokon", "sayap", "metamorfosis sempurna"],
      cap: "Kupu-kupu: Telur → Ulat (Larva) → Kepompong (Pupa) → Kupu-kupu Dewasa",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#f0fdf4" stroke="#86efac"/><path d="M58 100 H302" stroke="#16a34a" stroke-width="3.5" stroke-dasharray="6 5" class="wq-flow"/><g font-size="10.5" font-weight="800" text-anchor="middle"><circle cx="58" cy="96" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="58" y="100" fill="#92400e">Telur</text><circle cx="138" cy="96" r="24" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="138" y="100" fill="#166534">Ulat</text><circle cx="220" cy="96" r="24" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="220" y="100" fill="#3730a3">Pupa</text><circle cx="302" cy="96" r="26" fill="#0284c7" stroke="#0e3f82" stroke-width="2" class="wq-pulse"/><text x="302" y="100" fill="#fff">Kupu</text></g><text x="180" y="160" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Metamorfosis Sempurna (4 tahap berbeda bentuk)</text></svg>`
    },
    terarium_frog: {
      kw: ["katak", "berudu", "kecebong", "insang", "paru-paru", "amfibi", "ekor", "air dan darat", "berkaki"],
      cap: "Katak hidup di air & darat: Telur → Berudu → Berudu Berkaki → Katak Muda → Katak Dewasa",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#ecfeff" stroke="#67e8f9"/><path d="M10 120 Q90 112 180 120 T350 120 V172 Q350 186 336 186 H24 Q10 186 10 172 Z" fill="#bae6fd"/><g font-size="10" font-weight="800" text-anchor="middle"><rect x="26" y="76" width="60" height="40" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="56" y="100" fill="#92400e">Telur</text><rect x="98" y="76" width="68" height="40" rx="10" fill="#0284c7"/><text x="132" y="100" fill="#fff">Berudu</text><rect x="178" y="76" width="74" height="40" rx="10" fill="#0d9488"/><text x="215" y="100" fill="#fff">Berkaki</text><rect x="264" y="64" width="72" height="52" rx="12" fill="#059669" class="wq-pulse"/><text x="300" y="94" fill="#fff">Katak</text></g><text x="180" y="158" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">Bernapas: insang (air) → paru-paru &amp; kulit (darat)</text></svg>`
    },
    terarium_grasshopper: {
      kw: ["belalang", "nimfa", "tidak sempurna", "kecoak", "capung", "jangkrik", "ganti kulit", "moulting"],
      cap: "Belalang (Tidak Sempurna): Telur → Nimfa → Belalang Dewasa (tanpa fase pupa)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#fefce8" stroke="#fde047"/><path d="M72 96 H288" stroke="#ca8a04" stroke-width="4" stroke-dasharray="6 5" class="wq-flow"/><g font-size="11" font-weight="800" text-anchor="middle"><rect x="34" y="66" width="76" height="60" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="72" y="100" fill="#92400e">Telur</text><rect x="142" y="66" width="76" height="60" rx="12" fill="#65a30d" stroke="#3f6212" stroke-width="2"/><text x="180" y="100" fill="#fff">Nimfa</text><rect x="250" y="66" width="76" height="60" rx="12" fill="#15803d" stroke="#14532d" stroke-width="2" class="wq-pulse"/><text x="288" y="100" fill="#fff">Dewasa</text></g><text x="180" y="160" text-anchor="middle" font-size="11" font-weight="800" fill="#854d0e">Tanpa kepompong · Nimfa mirip versi kecil dewasa</text></svg>`
    },
    terarium_plant: {
      kw: ["kacang", "biji", "kecambah", "tunas", "akar", "bunga", "buah", "tumbuhan", "berbunga", "fotosintesis", "air dan cahaya"],
      cap: "Siklus tumbuhan kacang: Biji → Kecambah → Tumbuhan Muda → Berbunga & Berbuah",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#f0fdf4" stroke="#86efac"/><rect x="10" y="138" width="340" height="48" rx="10" fill="#78350f"/><g font-size="10.5" font-weight="800" text-anchor="middle"><circle cx="58" cy="126" r="14" fill="#d97706" stroke="#fef3c7" stroke-width="2"/><text x="58" y="162" fill="#fef3c7">Biji</text><path d="M138 138 V108" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/><ellipse cx="148" cy="108" rx="11" ry="6" fill="#22c55e"/><text x="138" y="162" fill="#fef3c7">Kecambah</text><path d="M220 138 V82" stroke="#15803d" stroke-width="6" stroke-linecap="round"/><ellipse cx="204" cy="102" rx="16" ry="8" fill="#16a34a"/><ellipse cx="236" cy="96" rx="16" ry="8" fill="#16a34a"/><text x="220" y="162" fill="#fef3c7">Muda</text><path d="M300 138 V66" stroke="#14532d" stroke-width="6" stroke-linecap="round"/><circle cx="300" cy="58" r="14" fill="#f59e0b" class="wq-pulse"/><text x="300" y="162" fill="#fef3c7">Berbuah</text></g></svg>`
    },
    terarium_trees: {
      kw: ["pohon", "oksigen", "karbon dioksida", "o₂", "co₂", "suhu", "rimbun", "penghijauan", "reboisasi", "paru-paru dunia", "iklim"],
      cap: "Semakin banyak pohon: CO₂ terserap, O₂ meningkat, suhu pulau lebih sejuk",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#ecfdf5" stroke="#6ee7b7"/><rect x="10" y="142" width="340" height="44" rx="10" fill="#16a34a"/><g><rect x="78" y="102" width="14" height="44" rx="4" fill="#78350f"/><circle cx="85" cy="86" r="28" fill="#15803d"/><rect x="173" y="90" width="16" height="56" rx="4" fill="#78350f"/><circle cx="181" cy="70" r="34" fill="#16a34a" class="wq-pulse"/><rect x="268" y="102" width="14" height="44" rx="4" fill="#78350f"/><circle cx="275" cy="86" r="28" fill="#22c55e"/></g><text x="180" y="168" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">Serap CO₂ · Hasilkan O₂ · Turunkan Suhu</text></svg>`
    },
    terarium_waste: {
      kw: ["sampah", "pilah", "daur ulang", "organik", "anorganik", "bakar", "sungai", "b3", "kompos", "3r", "limbah"],
      cap: "Pilah sampah 3 warna: Organik (hijau), Anorganik (kuning), dan B3 (merah)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#f8fafc" stroke="#cbd5e1"/><g font-size="11" font-weight="800" text-anchor="middle"><rect x="38" y="64" width="84" height="86" rx="12" fill="#16a34a"/><rect x="34" y="54" width="92" height="14" rx="6" fill="#15803d"/><text x="80" y="108" fill="#fff">Organik</text><text x="80" y="124" font-size="9" fill="#dcfce7">Daun/Sisa</text><rect x="138" y="64" width="84" height="86" rx="12" fill="#f59e0b"/><rect x="134" y="54" width="92" height="14" rx="6" fill="#d97706"/><text x="180" y="108" fill="#fff">Anorganik</text><text x="180" y="124" font-size="9" fill="#fef3c7">Botol/Kertas</text><rect x="238" y="64" width="84" height="86" rx="12" fill="#dc2626"/><rect x="234" y="54" width="92" height="14" rx="6" fill="#b91c1c"/><text x="280" y="108" fill="#fff">B3</text><text x="280" y="124" font-size="9" fill="#fee2e2">Baterai/Kimia</text></g><text x="180" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e3f82">Hindari membakar sampah &amp; membuang ke sungai</text></svg>`
    },
    terarium_eco: {
      kw: ["energi surya", "panel surya", "sepeda", "hemat air", "kendaraan", "asap", "polusi", "ramah lingkungan", "iklim", "energi bersih", "listrik"],
      cap: "Aksi ramah lingkungan: Panel Surya, Sepeda, dan Hemat Air menjaga Pulau Hijau",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd"/><g font-size="10.5" font-weight="800" text-anchor="middle"><rect x="28" y="56" width="94" height="88" rx="14" fill="#0e3f82"/><circle cx="75" cy="88" r="14" fill="#fbbf24" class="wq-pulse"/><text x="75" y="126" fill="#fff">Panel Surya</text><rect x="133" y="56" width="94" height="88" rx="14" fill="#0284c7"/><circle cx="164" cy="94" r="10" fill="none" stroke="#fff" stroke-width="3"/><circle cx="196" cy="94" r="10" fill="none" stroke="#fff" stroke-width="3"/><path d="M164 94 L180 78 L196 94" fill="none" stroke="#fbbf24" stroke-width="3"/><text x="180" y="126" fill="#fff">Bersepeda</text><rect x="238" y="56" width="94" height="88" rx="14" fill="#059669"/><path d="M285 72 Q301 94 285 104 Q269 94 285 72 Z" fill="#bae6fd"/><text x="285" y="126" fill="#fff">Hemat Air</text></g><text x="180" y="168" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">Kurangi asap kendaraan · Jaga bumi tetap sejuk</text></svg>`
    },
    // === SIMULATOR JARING-JARING MAKANAN & EKOSISTEM (7) ===
    eko_chain: {
      kw: ["rantai makanan", "konsumen i", "konsumen ii", "konsumen iii", "herbivora", "panah", "aliran energi", "trofik", "biomassa", "predator puncak"],
      cap: "Panah selalu menunjuk ke arah aliran energi (dibaca: dimakan oleh)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#f0fdf4" stroke="#86efac"/><path d="M58 96 H302" stroke="#059669" stroke-width="4" stroke-dasharray="7 5" class="wq-flow"/><g font-size="9.5" font-weight="800" text-anchor="middle"><rect x="20" y="64" width="66" height="64" rx="12" fill="#16a34a"/><text x="53" y="96" fill="#fff">Produsen</text><text x="53" y="110" fill="#dcfce7" font-size="8.5">100% Energi</text><rect x="102" y="64" width="66" height="64" rx="12" fill="#f59e0b"/><text x="135" y="96" fill="#fff">Konsumen I</text><text x="135" y="110" fill="#fef3c7" font-size="8.5">Herbivora</text><rect x="184" y="64" width="66" height="64" rx="12" fill="#0284c7"/><text x="217" y="96" fill="#fff">Konsumen II</text><text x="217" y="110" fill="#e0f2fe" font-size="8.5">Karnivora</text><rect x="266" y="64" width="74" height="64" rx="12" fill="#0e3f82" class="wq-pulse"/><text x="303" y="96" fill="#fff">Puncak</text><text x="303" y="110" fill="#bfdbfe" font-size="8.5">Predator</text></g><text x="180" y="162" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Arah panah = arah aliran energi makanan</text></svg>`
    },
    eko_web: {
      kw: ["jaring-jaring", "jaring makanan", "keseimbangan", "seimbang", "predasi", "gangguan", "kompleks"],
      cap: "Jaring-jaring makanan lebih tahan gangguan dibanding satu rantai tunggal",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#eff6ff" stroke="#93c5fd"/><g stroke="#0284c7" stroke-width="2.6" stroke-dasharray="5 4" class="wq-flow"><line x1="70" y1="138" x2="155" y2="96"/><line x1="70" y1="138" x2="165" y2="148"/><line x1="155" y1="96" x2="235" y2="62"/><line x1="155" y1="96" x2="235" y2="128"/><line x1="165" y1="148" x2="235" y2="128"/><line x1="235" y1="128" x2="300" y2="94"/><line x1="235" y1="62" x2="300" y2="94"/></g><g font-size="9.5" font-weight="800" text-anchor="middle"><circle cx="70" cy="138" r="22" fill="#16a34a" stroke="#fff" stroke-width="2"/><text x="70" y="141" fill="#fff">Padi</text><circle cx="155" cy="96" r="22" fill="#d97706" stroke="#fff" stroke-width="2"/><text x="155" y="99" fill="#fff">Tikus</text><circle cx="165" cy="148" r="22" fill="#f59e0b" stroke="#fff" stroke-width="2"/><text x="165" y="151" fill="#fff">Belalang</text><circle cx="235" cy="62" r="22" fill="#0284c7" stroke="#fff" stroke-width="2"/><text x="235" y="65" fill="#fff">Ular</text><circle cx="235" cy="128" r="22" fill="#0d9488" stroke="#fff" stroke-width="2"/><text x="235" y="131" fill="#fff">Katak</text><circle cx="300" cy="94" r="24" fill="#0e3f82" stroke="#fde68a" stroke-width="2.5" class="wq-pulse"/><text x="300" y="97" fill="#fff">Elang</text></g></svg>`
    },
    eko_sawah: {
      kw: ["sawah", "padi", "belalang", "tikus", "katak", "ular sawah", "elang jawa", "pestisida", "hama", "panen"],
      cap: "Ekosistem Sawah: menjaga predator alami seperti ular & elang mencegah ledakan tikus",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#fefce8" stroke="#fde047"/><rect x="10" y="126" width="340" height="60" rx="12" fill="#65a30d"/><path d="M55 130 Q50 86 68 62 M70 130 Q75 88 90 66 M88 130 Q90 92 104 68" stroke="#facc15" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M168 126 Q180 96 196 126" fill="#15803d"/><circle cx="280" cy="62" r="22" fill="#f59e0b" opacity="0.9" class="wq-pulse"/><path d="M222 72 Q242 56 262 72 Q242 64 222 72 Z" fill="#0e3f82"/><text x="180" y="160" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fef9c3">Padi → Tikus/Belalang → Katak → Ular → Elang</text></svg>`
    },
    eko_hutan: {
      kw: ["hutan", "rusa", "harimau", "kera", "deforestasi", "pohon", "burung pemakan serangga", "buah-buahan", "piton"],
      cap: "Hutan Hujan Tropis: pohon menyediakan makanan & rumah bagi satwa hingga Harimau Sumatra",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#ecfdf5" stroke="#6ee7b7"/><rect x="10" y="136" width="340" height="50" rx="12" fill="#14532d"/><rect x="64" y="88" width="14" height="52" rx="4" fill="#78350f"/><circle cx="71" cy="70" r="30" fill="#15803d"/><rect x="150" y="74" width="18" height="66" rx="5" fill="#78350f"/><circle cx="159" cy="58" r="36" fill="#16a34a" class="wq-pulse"/><rect x="272" y="92" width="14" height="48" rx="4" fill="#78350f"/><circle cx="279" cy="74" r="28" fill="#059669"/><text x="180" y="166" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dcfce7">Pohon/Buah → Rusa &amp; Kera → Ular → Harimau</text></svg>`
    },
    eko_laut: {
      kw: ["laut", "fitoplankton", "zooplankton", "hiu", "terumbu karang", "udang", "ikan kecil", "ikan besar", "tumpahan minyak", "bom ikan", "karang"],
      cap: "Laut Tropis: fitoplankton menyerap cahaya matahari sebagai produsen utama lautan",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#0c4a6e" stroke="#38bdf8"/><path d="M10 56 Q90 46 180 56 T350 56" stroke="#7dd3fc" stroke-width="3" fill="none" class="wq-drift"/><g font-size="9.5" font-weight="800" text-anchor="middle"><circle cx="62" cy="96" r="18" fill="#22c55e" class="wq-pulse"/><text x="62" y="128" fill="#bae6fd">Fitoplankton</text><circle cx="136" cy="96" r="14" fill="#38bdf8"/><text x="136" y="128" fill="#bae6fd">Zooplankton</text><ellipse cx="212" cy="96" rx="22" ry="11" fill="#fbbf24"/><polygon points="188,96 176,86 176,106" fill="#f59e0b"/><text x="212" y="128" fill="#bae6fd">Ikan Kecil</text><ellipse cx="294" cy="96" rx="28" ry="13" fill="#94a3b8"/><polygon points="264,96 250,84 250,108" fill="#64748b"/><text x="294" y="128" fill="#e0f2fe">Hiu (Puncak)</text></g><text x="180" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="#7dd3fc">Jaga terumbu karang dari limbah &amp; bom ikan</text></svg>`
    },
    eko_abiotic: {
      kw: ["abiotik", "biotik", "cahaya matahari", "kemarau", "suhu", "air hujan", "penguapan", "mineral", "kabut asap", "fotosintesis"],
      cap: "Faktor Abiotik (Matahari, Air, Suhu, Tanah) menentukan kehidupan seluruh Biotik",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#f8fafc" stroke="#cbd5e1"/><g font-size="11" font-weight="800" text-anchor="middle"><rect x="28" y="34" width="144" height="58" rx="12" fill="#f59e0b" class="wq-pulse"/><text x="100" y="68" fill="#fff">Cahaya Matahari</text><rect x="188" y="34" width="144" height="58" rx="12" fill="#0284c7"/><text x="260" y="68" fill="#fff">Air &amp; Hujan</text><rect x="28" y="106" width="144" height="58" rx="12" fill="#dc2626"/><text x="100" y="140" fill="#fff">Suhu Udara</text><rect x="188" y="106" width="144" height="58" rx="12" fill="#78350f"/><text x="260" y="140" fill="#fff">Tanah &amp; Mineral</text></g></svg>`
    },
    eko_decomp: {
      kw: ["pengurai", "dekomposer", "jamur", "bakteri", "cacing", "humus", "hara", "bangkai", "serasah"],
      cap: "Pengurai mengembalikan unsur hara dari sisa makhluk hidup ke tanah/air untuk produsen",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200"><rect x="10" y="14" width="340" height="172" rx="14" fill="#fef3c7" stroke="#f59e0b"/><path d="M90 100 A90 46 0 1 1 270 100" stroke="#92400e" stroke-width="3.5" fill="none" stroke-dasharray="6 5" class="wq-flow"/><g font-size="10.5" font-weight="800" text-anchor="middle"><rect x="28" y="84" width="90" height="54" rx="12" fill="#78350f"/><text x="73" y="114" fill="#fef3c7">Sisa Organik</text><rect x="135" y="70" width="90" height="68" rx="14" fill="#d97706" class="wq-pulse"/><text x="180" y="100" fill="#fff">Jamur &amp;</text><text x="180" y="116" fill="#fff">Bakteri</text><rect x="242" y="84" width="90" height="54" rx="12" fill="#16a34a"/><text x="287" y="114" fill="#fff">Unsur Hara</text></g><text x="180" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="#78350f">Menutup siklus materi kembali ke produsen</text></svg>`
    }
  };

  const MODULE_KEYS = {
    listrik: ["listrik_closed", "listrik_open", "listrik_sp", "listrik_mat", "listrik_solar", "listrik_fan", "listrik_meter"],
    wujud:   ["wujud_part", "wujud_melt", "wujud_freeze", "wujud_evap", "wujud_cond", "wujud_subl", "wujud_thermo"],
    energi:  ["energi_solar", "energi_wind", "energi_water", "energi_food", "energi_heat", "energi_sound", "energi_save"],
    optik:   ["optik_reflect", "optik_refract", "optik_prism", "optik_shadow", "optik_convex", "optik_fork", "optik_wave", "optik_echo", "optik_speaker", "optik_music", "optik_both"],
    pecahan: ["pecahan_pizza", "pecahan_equiv", "pecahan_dec", "pecahan_pct", "pecahan_compare", "pecahan_faktor", "pecahan_kelipatan"],
    planet:  ["planet_solar", "planet_saturn", "planet_earth_day", "planet_season", "planet_calendar", "planet_solar_ec", "planet_lunar_ec"],
    robot:   ["robot_seq", "robot_turn", "robot_loop", "robot_cond", "robot_debug", "robot_star", "robot_grid"],
    tari:    ["tari_unsur", "tari_pola", "tari_level", "tari_arah", "tari_properti", "tari_tempo", "tari_transisi"],
    ai:      ["ai_knn", "ai_bias", "ai_acc", "ai_machine", "ai_ethics", "ai_privacy", "ai_daily"],
    gaya:    ["gaya_push", "gaya_fric", "gaya_mag", "gaya_spring", "gaya_grav", "gaya_muscle", "gaya_compare"],
    pc:      ["pc_ipo", "pc_hw", "pc_data", "pc_phish", "pc_pass", "pc_health", "pc_ethics"],
    organ:   ["organ_lung", "organ_air", "organ_digest", "organ_stomach", "organ_heart", "organ_blood", "organ_healthy"],
    terarium: ["terarium_butterfly", "terarium_frog", "terarium_grasshopper", "terarium_plant", "terarium_trees", "terarium_waste", "terarium_eco"],
    ekosistem: ["eko_chain", "eko_web", "eko_sawah", "eko_hutan", "eko_laut", "eko_abiotic", "eko_decomp"],
  };

  // Kunci domain khusus Optik & Akustik: soal Bunyi DILARANG mendapat gambar Cahaya/Kaca!
  function pickVisualKey(modul, qObj, usedKeys) {
    let pool = (MODULE_KEYS[modul] || ["question"]).slice();
    const topicTxt = String((qObj && qObj.topic) || "").toLowerCase();
    const qTxt = String((qObj && qObj.q) || "").toLowerCase();

    if (modul === "optik") {
      const soundPool = ["optik_fork", "optik_wave", "optik_echo", "optik_speaker", "optik_music"];
      const lightPool = ["optik_reflect", "optik_refract", "optik_prism", "optik_shadow", "optik_convex"];
      const hasSound = /bunyi|suara|gema|gaung|nada|frekuensi|amplitudo|telinga|musik|gitar|drum|gendang|seruling|ultrasonik|sonar|desibel|gelombang bunyi/.test(topicTxt);
      const hasLight = /cahaya|cermin|lensa|prisma|pelangi|bayangan|bias|pantul/.test(topicTxt) && !hasSound;
      if (/perbandingan cahaya|cahaya dan bunyi|cahaya & bunyi|kesimpulan/.test(topicTxt)) {
        pool = ["optik_both", ...soundPool, ...lightPool];
      } else if (hasSound) {
        pool = soundPool; // HANYA visual Bunyi — 5 unik, tidak akan pernah jatuh ke Cermin/Kaca!
      } else if (hasLight) {
        pool = lightPool; // HANYA visual Cahaya
      }
    }

    const scored = pool.map((k, idx) => {
      const kws = (VIS[k] && VIS[k].kw) || [];
      let score = 0;
      for (const kw of kws) {
        if (topicTxt.includes(kw)) score += 6;
        if (qTxt.includes(kw)) score += 2;
      }
      return { k, score, idx };
    }).sort((a, b) => (b.score - a.score) || (a.idx - b.idx));

    const fresh = scored.find((s) => !usedKeys.has(s.k));
    const chosen = fresh ? fresh.k : scored[0].k;
    usedKeys.add(chosen);
    return chosen;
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
      .wq-body { flex: 1; min-height: 0; overflow-y: auto; padding: 12px 14px; display: flex; flex-direction: column; align-items: stretch; justify-content: flex-start; box-sizing: border-box; width: 100%; }
      .wq-slide { width: 100%; max-width: none; margin: 0; flex: 1; display: flex; flex-direction: column; gap: 12px; animation: wqIn 220ms cubic-bezier(0.16, 1, 0.3, 1); }
      @keyframes wqIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      .wq-visual { border-radius: 18px; background: #fff; border: 1px solid #cbd5e1; padding: 16px; text-align: center; box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06); display: flex; flex-direction: column; justify-content: center; align-items: center; min-height: 180px; min-width: 0; overflow: hidden; box-sizing: border-box; }
      .wq-svg-wrap { flex: 1 1 auto; min-height: 0; width: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; }
      .wq-svg { width: 100%; max-width: 100%; height: auto; max-height: 100%; display: block; margin: 0 auto; overflow: hidden; }
      .wq-cap { font-size: 11.5px; font-weight: 700; color: #475569; margin-top: 8px; line-height: 1.4; flex-shrink: 0; overflow-wrap: break-word; max-width: 100%; }
      .wq-panel { border-radius: 18px; background: #fff; border: 1px solid #e2e8f0; padding: 18px 20px; box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04); display: flex; flex-direction: column; gap: 12px; min-width: 0; overflow-wrap: break-word; box-sizing: border-box; }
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
      @keyframes wqFlow { to { stroke-dashoffset: -34; } }
      @keyframes wqSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes wqPulse { 0%, 100% { transform: scale(1); opacity: 0.92; } 50% { transform: scale(1.06); opacity: 1; } }
      @keyframes wqRay { 0%, 100% { opacity: 0.5; transform: scale(0.96); } 50% { opacity: 1; transform: scale(1.08); } }
      @keyframes wqNeedle { 0%, 100% { transform: rotate(-10deg); } 50% { transform: rotate(12deg); } }
      @keyframes wqVib { 0%, 100% { transform: translate(0, 0); } 25% { transform: translate(1.2px, -0.8px); } 75% { transform: translate(-1.2px, 0.8px); } }
      @keyframes wqDrift { 0%, 100% { transform: translateX(-3px); } 50% { transform: translateX(3px); } }
      @keyframes wqFloat { 0%, 100% { transform: translateY(-4px); } 50% { transform: translateY(4px); } }
      .wq-flow { animation: wqFlow 1.2s linear infinite; }
      /* Poros baling-baling, kipas, turbin & kincir wajib di titik tengah hub (0,0) lokal — DILARANG fill-box;center pada path 3 bilah asimetris */
      .wq-spin { transform-box: view-box; transform-origin: 0px 0px; animation: wqSpin 1.6s linear infinite; }
      .wq-spin-slow { transform-box: view-box; transform-origin: 0px 0px; animation: wqSpin 4.5s linear infinite; }
      .wq-ray { transform-box: view-box; transform-origin: 0px -6px; animation: wqRay 1.3s ease-in-out infinite; }
      .wq-needle { transform-box: view-box; transform-origin: 0px 30px; animation: wqNeedle 2.4s ease-in-out infinite; }
      .wq-pulse { transform-box: fill-box; transform-origin: center; animation: wqPulse 1.6s ease-in-out infinite; }
      .wq-vib { animation: wqVib 0.35s linear infinite; }
      .wq-drift { animation: wqDrift 1.8s ease-in-out infinite; }
      .wq-float { animation: wqFloat 1.5s ease-in-out infinite; }
      @media (min-width: 860px) {
        .wq-body { padding: 14px 18px; overflow: hidden; }
        .wq-slide { display: grid; grid-template-columns: minmax(420px, 50%) 1fr; gap: 18px; align-items: stretch; height: 100%; min-height: 0; }
        .wq-visual { height: 100%; min-height: 0; padding: 18px 20px; }
        .wq-panel { height: 100%; min-height: 0; padding: 28px 34px; justify-content: center; overflow-y: auto; gap: 14px; }
        .wq-svg-wrap { height: 100%; min-height: 0; }
        .wq-svg { width: 100%; height: 100%; max-width: 100%; max-height: 100%; }
        .wq-cap { font-size: 13px; margin-top: 10px; }
        .wq-q { font-size: clamp(19px, 1.9vw, 25px); line-height: 1.4; }
        .wq-opt { min-height: 52px; font-size: clamp(13.5px, 1.15vw, 16px); padding: 11px 16px; }
        .wq-opt-key { width: 30px; height: 30px; font-size: 13px; }
        .wq-explain { font-size: clamp(13.5px, 1.1vw, 15px); padding: 13px 16px; }
        .wq-foot { padding: 12px 20px; }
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
        .wq-flow, .wq-spin, .wq-spin-slow, .wq-ray, .wq-needle, .wq-pulse, .wq-vib, .wq-drift, .wq-float, .wq-slide { animation: none !important; }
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

    injectSharedDefs();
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
          <div class="wq-meta" id="wq-meta">Latihan soal interaktif lengkap dengan pembahasan</div>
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

    let session = { qs: [], ans: [], visKeys: [], idx: 0, finishPlayed: false };

    // SFX Web Audio API terpusat untuk Kuis Interaktif (Aturan #14 — lantang & jernih, hormati toggle Suara)
    let qAudioCtx = null;
    function isQuizSoundOn() {
      const offIcon = document.getElementById("icon-sound-off");
      if (offIcon && !offIcon.classList.contains("hidden")) return false;
      const btn = document.getElementById("btn-sound");
      if (btn && /mati|off|bisu|mute/i.test(`${btn.getAttribute("title") || ""} ${btn.getAttribute("aria-label") || ""}`) && !/aktifkan|nyalakan|matikan atau nyalakan/i.test(btn.getAttribute("aria-label") || "")) return false;
      return true;
    }
    function qTone(freq, dur = 0.09, type = "triangle", vol = 0.8, delay = 0) {
      if (!isQuizSoundOn()) return;
      try {
        if (!qAudioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) qAudioCtx = new AC();
        }
        if (!qAudioCtx) return;
        if (qAudioCtx.state === "suspended") qAudioCtx.resume().catch(() => {});
        const t = qAudioCtx.currentTime + delay;
        const o = qAudioCtx.createOscillator(), g = qAudioCtx.createGain();
        o.type = type; o.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.min(0.92, vol), t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(qAudioCtx.destination);
        o.start(t); o.stop(t + dur + 0.02);
      } catch (_) {}
    }
    const QSFX = {
      click: () => qTone(520, 0.06, "triangle", 0.62),
      right: () => { qTone(659.25, 0.11, "triangle", 0.85); qTone(987.77, 0.19, "triangle", 0.88, 0.08); },
      wrong: () => { qTone(290, 0.13, "sawtooth", 0.76); qTone(205, 0.22, "sine", 0.82, 0.09); },
      finish: (ok) => {
        if (ok) [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => qTone(f, 0.2, "triangle", 0.88, i * 0.095));
        else { qTone(392, 0.14, "sine", 0.78); qTone(523.25, 0.22, "triangle", 0.82, 0.1); }
      }
    };

    function render() {
      const totalSlides = session.qs.length + 1;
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
            <div class="wq-visual"><div class="wq-svg-wrap">${VIS.summary.svg}</div><div class="wq-cap">${VIS.summary.cap}</div></div>
            <div class="wq-panel">
              <div class="wq-score">
                <div class="wq-badge" style="margin-bottom:10px;">Ringkasan Skor</div>
                <div class="wq-score-num">${correct} / ${session.qs.length}</div>
                <p style="font-size:13.5px;color:#334155;margin:10px 0 18px;line-height:1.55;">${msg}<br><span style="font-size:12px;color:#64748b;">Terjawab: ${answered} dari ${session.qs.length} soal</span></p>
                <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                  <button type="button" id="wq-retry" class="wq-nav is-primary">Ulangi Kuis</button>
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
      const vis = VIS[session.visKeys[session.idx]] || VIS.question;
      const lvlCls = q.level === "Mahir" ? "is-hard" : q.level === "Menengah" ? "is-mid" : "";

      stage.innerHTML = `
        <div class="wq-slide">
          <div class="wq-visual"><div class="wq-svg-wrap">${vis.svg}</div><div class="wq-cap">${vis.cap}</div></div>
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

    // Deck anti-berulang antar sesi (localStorage) — setiap sesi mengacak 5 soal BARU hingga bank habis
    function drawFreshQuestions(bank, count) {
      const storageKey = `wan_quiz_seen_${modul}`;
      let seen = [];
      try {
        const raw = localStorage.getItem(storageKey);
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) seen = parsed;
      } catch (_) {}

      const seenSet = new Set(seen);
      let unseen = bank.filter((q) => !seenSet.has(q.id));
      const lastIds = new Set(seen.slice(-count));

      if (unseen.length < count) {
        // Bank habis: reset sambil mencegah 5 soal terakhir langsung muncul ulang
        const fallback = bank.filter((q) => !lastIds.has(q.id));
        const pool = unseen.concat(shuffle(fallback.filter((q) => seenSet.has(q.id))));
        const chosen = pool.slice(0, Math.min(count, bank.length));
        try { localStorage.setItem(storageKey, JSON.stringify(chosen.map((q) => q.id))); } catch (_) {}
        return chosen;
      }

      const chosen = shuffle(unseen).slice(0, Math.min(count, bank.length));
      const updated = seen.concat(chosen.map((q) => q.id));
      try { localStorage.setItem(storageKey, JSON.stringify(updated)); } catch (_) {}
      return chosen;
    }

    function startSession() {
      const bank = Array.isArray(window[bankName]) ? window[bankName] : [];
      metaEl.textContent = `Latihan soal interaktif lengkap dengan pembahasan`;
      const qs = drawFreshQuestions(bank, 5);
      const usedKeys = new Set();
      const visKeys = qs.map((q) => pickVisualKey(modul, q, usedKeys));
      session = { qs, ans: [], visKeys, idx: 0, finishPlayed: false };
      backdrop.classList.remove("is-hidden");
      QSFX.click();
      render();
    }

    const goTo = (i) => {
      const next = Math.max(0, Math.min(session.qs.length, i));
      if (next !== session.idx) QSFX.click();
      session.idx = next;
      if (session.idx >= session.qs.length && !session.finishPlayed && session.qs.length > 0) {
        session.finishPlayed = true;
        const correct = session.qs.reduce((a, q, k) => a + (session.ans[k] === q.answer ? 1 : 0), 0);
        QSFX.finish(correct >= 3);
      }
      render();
    };
    const close = () => backdrop.classList.add("is-hidden");

    quizBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      startSession();
    }, true);

    stage.addEventListener("click", (e) => {
      const ob = e.target.closest("[data-opt]");
      if (!ob || session.ans[session.idx] !== undefined) return;
      const picked = Number(ob.dataset.opt);
      session.ans[session.idx] = picked;
      const q = session.qs[session.idx];
      if (q && picked === q.answer) QSFX.right();
      else QSFX.wrong();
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
