// Komponen Seragam Kuis Interaktif Berbentuk Slide Bervisualisasi Realistis — Media Ajar Digital by WanDrone APP
// Aturan Emas no. 11 & 25: 5 soal acak dari bank minimal 50 soal, setiap slide wajib bervisualisasi 3D realistis, kompatibel Desktop & HP.
(function () {
  const LETTERS = ["A", "B", "C", "D"];

  // Definisi gradasi 3D, glow, dan bayangan bersama untuk seluruh ilustrasi SVG realistis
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
      <linearGradient id="wq-solarpanel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e40af"/><stop offset="50%" stop-color="#0f4593"/><stop offset="100%" stop-color="#082f49"/></linearGradient>
    </defs></svg>`;
    document.body.appendChild(holder);
  }

  // Helper benda nyata 3D (baterai, bohlam, partikel bola)
  const bulb3D = (x, y, lit = true, s = 1) => `
    <g transform="translate(${x},${y}) scale(${s})" filter="url(#wq-sh)">
      ${lit ? `<circle cx="0" cy="-6" r="24" fill="#fef08a" opacity="0.5" class="wq-pulse" filter="url(#wq-gl)"/>` : ""}
      <circle cx="0" cy="-6" r="14" fill="${lit ? "url(#wq-bulb)" : "#e2e8f0"}" stroke="${lit ? "#d97706" : "#64748b"}" stroke-width="1.4"/>
      <ellipse cx="-5" cy="-11" rx="4" ry="2.2" transform="rotate(-35 -5 -11)" fill="#ffffff" opacity="0.72"/>
      <path d="M-5 6 L-3 -4 Q0 -1 3 -4 L5 6" fill="none" stroke="${lit ? "#b45309" : "#94a3b8"}" stroke-width="1.4"/>
      <rect x="-7" y="6" width="14" height="10" rx="2.5" fill="url(#wq-metal)" stroke="#334155" stroke-width="0.9"/>
      <path d="M-6 9.5 H6 M-6 12.5 H6" stroke="#334155" stroke-width="0.9"/>
      <rect x="-3.5" y="16" width="7" height="3" rx="1.2" fill="#334155"/>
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

  // Pemetaan visual SVG realistis sesuai modul & topik soal (tanpa membocorkan jawaban)
  const VIS = {
    listrik_closed: {
      cap: "Rangkaian tertutup 3D: baterai silinder, kabel berisolasi & bohlam kaca menyala",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="12" width="336" height="176" rx="18" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="66" y="58" width="228" height="90" rx="16" fill="none" stroke="#1e293b" stroke-width="8" filter="url(#wq-sh)"/>
        <rect x="66" y="58" width="228" height="90" rx="16" fill="none" stroke="#0284c7" stroke-width="4.5"/>
        <rect x="66" y="58" width="228" height="90" rx="16" fill="none" stroke="#fef08a" stroke-width="2.2" stroke-dasharray="7 10" class="wq-flow"/>
        ${battery3D(66, 104, 1.05)}
        ${bulb3D(180, 56, true, 1.1)}
        <g transform="translate(180,148)" filter="url(#wq-sh)">
          <rect x="-28" y="-8" width="56" height="16" rx="5" fill="url(#wq-metal)"/>
          <line x1="-18" y1="0" x2="18" y2="0" stroke="#059669" stroke-width="5" stroke-linecap="round"/>
          <circle cx="-18" cy="0" r="4.5" fill="url(#wq-gold)"/><circle cx="18" cy="0" r="4.5" fill="url(#wq-gold)"/>
        </g>
        <text x="180" y="176" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">Saklar ON · Arus Mengalir</text>
      </svg>`
    },
    listrik_sp: {
      cap: "Bandingkan nyala bohlam kaca pada jalur seri (satu jalur) vs paralel (bercabang)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="10" width="166" height="180" rx="16" fill="#eff6ff" stroke="#93c5fd"/>
        <text x="91" y="29" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e3f82">JALUR SERI</text>
        <rect x="30" y="64" width="122" height="78" rx="12" fill="none" stroke="#1e293b" stroke-width="6"/>
        <rect x="30" y="64" width="122" height="78" rx="12" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 9" class="wq-flow"/>
        ${bulb3D(68, 60, true, 0.72)}${bulb3D(114, 60, true, 0.72)}
        ${battery3D(91, 142, 0.62)}
        <rect x="186" y="10" width="166" height="180" rx="16" fill="#f0fdfa" stroke="#5eead4"/>
        <text x="269" y="29" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">JALUR PARALEL</text>
        <rect x="208" y="54" width="122" height="90" rx="12" fill="none" stroke="#0f766e" stroke-width="6"/>
        <line x1="208" y1="99" x2="330" y2="99" stroke="#0f766e" stroke-width="6"/>
        <line x1="208" y1="54" x2="330" y2="54" stroke="#5eead4" stroke-width="2" stroke-dasharray="6 8" class="wq-flow"/>
        <line x1="208" y1="99" x2="330" y2="99" stroke="#5eead4" stroke-width="2" stroke-dasharray="6 8" class="wq-flow"/>
        ${bulb3D(269, 52, true, 0.76)}${bulb3D(269, 96, true, 0.76)}
        ${battery3D(269, 144, 0.62)}
      </svg>`
    },
    listrik_mat: {
      cap: "Benda nyata penguji: paku baja & koin logam vs balok kayu & pelindung karet",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="12" width="164" height="176" rx="16" fill="#ecfdf5" stroke="#6ee7b7"/>
        <text x="92" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">KONDUKTOR</text>
        <g filter="url(#wq-sh)">
          <rect x="34" y="68" width="112" height="14" rx="7" fill="url(#wq-metal)"/>
          <rect x="28" y="61" width="10" height="28" rx="3" fill="url(#wq-metal)"/>
          <line x1="38" y1="75" x2="146" y2="75" stroke="#fef08a" stroke-width="3" stroke-dasharray="6 8" class="wq-flow"/>
          <circle cx="92" cy="128" r="24" fill="url(#wq-gold)" stroke="#92400e" stroke-width="1.5"/>
          <ellipse cx="84" cy="118" rx="8" ry="4" transform="rotate(-30 84 118)" fill="#fff" opacity="0.5"/>
          <text x="92" y="132" text-anchor="middle" font-size="9.5" font-weight="900" fill="#78350f">KOIN</text>
        </g>
        <text x="92" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">Paku &amp; Logam</text>
        <rect x="186" y="12" width="164" height="176" rx="16" fill="#fffbeb" stroke="#fcd34d"/>
        <text x="268" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">ISOLATOR</text>
        <g filter="url(#wq-sh)">
          <rect x="210" y="62" width="116" height="26" rx="6" fill="url(#wq-wood)"/>
          <path d="M218 70 Q268 78 318 69 M218 79 Q268 85 318 78" stroke="#fef3c7" stroke-width="1" opacity="0.35" fill="none"/>
          <rect x="226" y="108" width="84" height="36" rx="12" fill="#334155" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="234" y="114" width="68" height="7" rx="3.5" fill="#94a3b8" opacity="0.45"/>
          <text x="268" y="132" text-anchor="middle" font-size="9.5" font-weight="800" fill="#f8fafc">KARET</text>
        </g>
        <text x="268" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">Kayu &amp; Karet</text>
      </svg>`
    },
    listrik_dev: {
      cap: "Panel surya, baterai, bohlam, kipas dinamo & multimeter V/A realistis",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="12" width="340" height="176" rx="18" fill="#f8fafc" stroke="#cbd5e1"/>
        <g transform="translate(64,66) skewX(-10)" filter="url(#wq-sh)">
          <rect x="-40" y="-26" width="80" height="52" rx="6" fill="url(#wq-solarpanel)" stroke="#cbd5e1" stroke-width="2.5"/>
          <path d="M-40 -9 H40 M-40 9 H40 M-13 -26 V26 M13 -26 V26" stroke="#7dd3fc" stroke-width="1.3" opacity="0.7"/>
        </g>
        ${battery3D(64, 146, 0.76)}
        ${bulb3D(172, 68, true, 0.92)}
        <g transform="translate(172,144)" filter="url(#wq-sh)">
          <circle r="22" fill="url(#wq-metal)"/><circle r="15" fill="#e0f2fe"/>
          <path d="M0 0 L0 -12 M0 0 L11 6 M0 0 L-11 6" stroke="#0284c7" stroke-width="4.5" stroke-linecap="round"/>
          <circle r="4" fill="#0e3f82"/>
        </g>
        <g transform="translate(284,64)" filter="url(#wq-sh)">
          <rect x="-44" y="-28" width="88" height="56" rx="10" fill="#1e293b"/>
          <rect x="-36" y="-20" width="72" height="28" rx="5" fill="#dcfce7"/>
          <text x="0" y="-1" text-anchor="middle" font-size="13" font-weight="900" fill="#065f46">1.5 V</text>
          <text x="0" y="21" text-anchor="middle" font-size="9" font-weight="800" fill="#93c5fd">VOLTMETER</text>
        </g>
        <g transform="translate(284,138)" filter="url(#wq-sh)">
          <rect x="-44" y="-28" width="88" height="56" rx="10" fill="#1e293b"/>
          <rect x="-36" y="-20" width="72" height="28" rx="5" fill="#fef3c7"/>
          <text x="0" y="-1" text-anchor="middle" font-size="13" font-weight="900" fill="#92400e">0.5 A</text>
          <text x="0" y="21" text-anchor="middle" font-size="9" font-weight="800" fill="#6ee7b7">AMPEREMETER</text>
        </g>
      </svg>`
    },
    wujud_part: {
      cap: "Molekul bola 3D pada wujud Padat (rapat), Cair (longgar), dan Gas (bebas)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="14" width="108" height="172" rx="16" fill="#eff6ff" stroke="#93c5fd"/>
        <text x="62" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#0e3f82">PADAT</text>
        <g class="wq-vib">${[0,1,2].map(r=>[0,1,2].map(c=>ball(40+c*22,74+r*22,8.5,"wq-pblue")).join("")).join("")}</g>
        <text x="62" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Es · Rapat</text>
        <rect x="126" y="14" width="108" height="172" rx="16" fill="#f0fdfa" stroke="#5eead4"/>
        <text x="180" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">CAIR</text>
        <g class="wq-drift">${ball(154,84,8.5,"wq-pteal")}${ball(184,78,8.5,"wq-pteal")}${ball(206,94,8.5,"wq-pteal")}${ball(156,112,8.5,"wq-pteal")}${ball(186,116,8.5,"wq-pteal")}${ball(208,128,8.5,"wq-pteal")}</g>
        <text x="180" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Air · Mengalir</text>
        <rect x="244" y="14" width="108" height="172" rx="16" fill="#fffbeb" stroke="#fcd34d"/>
        <text x="298" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">GAS</text>
        <g class="wq-float">${ball(268,70,7.5,"wq-pamber")}${ball(320,82,7.5,"wq-pamber")}${ball(290,104,7.5,"wq-pamber")}${ball(324,128,7.5,"wq-pamber")}${ball(270,136,7.5,"wq-pamber")}</g>
        <text x="298" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Uap · Bebas</text>
      </svg>`
    },
    wujud_temp: {
      cap: "Kubus es kristal, gelas air berkilau & awan uap saat suhu berubah",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="14" width="340" height="172" rx="18" fill="#f8fafc" stroke="#cbd5e1"/>
        <g transform="translate(68,100)" filter="url(#wq-sh)">
          <rect x="-26" y="-26" width="52" height="52" rx="10" fill="url(#wq-glass)" stroke="#0284c7" stroke-width="2"/>
          <path d="M-18 -14 L6 -18 L18 -4" stroke="#fff" stroke-width="3" opacity="0.7" fill="none" stroke-linecap="round"/>
          <text y="46" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e3f82">ES (PADAT)</text>
        </g>
        <g transform="translate(180,100)" filter="url(#wq-sh)">
          <path d="M-24 -22 L24 -22 L19 26 L-19 26 Z" fill="url(#wq-glass)" stroke="#0284c7" stroke-width="2"/>
          <path d="M-20 0 L20 0 L17 24 L-17 24 Z" fill="#0ea5e9" opacity="0.75"/>
          <ellipse cx="0" cy="0" rx="20" ry="4" fill="#bae6fd" opacity="0.9"/>
          <text y="46" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">AIR (CAIR)</text>
        </g>
        <g transform="translate(290,94)" filter="url(#wq-sh)" class="wq-float">
          <circle cx="-14" cy="4" r="14" fill="#f8fafc" stroke="#cbd5e1"/><circle cx="2" cy="-6" r="17" fill="#fff" stroke="#cbd5e1"/><circle cx="18" cy="4" r="13" fill="#f1f5f9" stroke="#cbd5e1"/>
          <text y="52" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">UAP (GAS)</text>
        </g>
        <path d="M104 82 H148 M212 82 H256" stroke="#ea580c" stroke-width="3.5" stroke-dasharray="5 5" class="wq-flow"/>
        <path d="M256 114 H212 M148 114 H104" stroke="#0284c7" stroke-width="3.5" stroke-dasharray="5 5" class="wq-flow"/>
        <text x="180" y="38" text-anchor="middle" font-size="10.5" font-weight="800" fill="#c2410c">+ Terima Panas →</text>
        <text x="180" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">← Lepas Panas −</text>
      </svg>`
    },
    energi_chain: {
      cap: "Rantai perubahan energi nyata: Matahari → Panel Surya → Bohlam & Kipas",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="14" width="340" height="172" rx="18" fill="#f8fafc" stroke="#cbd5e1"/>
        <circle cx="56" cy="96" r="34" fill="#fef08a" opacity="0.45" class="wq-pulse" filter="url(#wq-gl)"/>
        <circle cx="56" cy="96" r="24" fill="url(#wq-sun)"/>
        <path d="M88 96 H124" stroke="#f59e0b" stroke-width="4" stroke-dasharray="5 5" class="wq-flow"/>
        <g transform="translate(174,96) skewX(-8)" filter="url(#wq-sh)">
          <rect x="-38" y="-26" width="76" height="52" rx="7" fill="url(#wq-solarpanel)" stroke="#cbd5e1" stroke-width="2.5"/>
          <path d="M-38 -9 H38 M-38 9 H38 M-12 -26 V26 M12 -26 V26" stroke="#7dd3fc" stroke-width="1.4" opacity="0.75"/>
        </g>
        <path d="M222 86 H262 M222 108 H262" stroke="#059669" stroke-width="3.5" stroke-dasharray="5 5" class="wq-flow"/>
        ${bulb3D(298, 66, true, 0.92)}
        <g transform="translate(298,136)" filter="url(#wq-sh)">
          <circle r="20" fill="url(#wq-metal)"/><circle r="14" fill="#e0f2fe"/>
          <path d="M0 0 L0 -11 M0 0 L10 6 M0 0 L-10 6" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
        </g>
      </svg>`
    },
    energi_clean: {
      cap: "Energi alam terbarukan: Surya, Angin & Air mengalir jernih",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="14" width="106" height="172" rx="16" fill="#fefce8" stroke="#fde047"/>
        <circle cx="63" cy="76" r="28" fill="#fef08a" opacity="0.55" class="wq-pulse"/>
        <circle cx="63" cy="76" r="20" fill="url(#wq-sun)"/>
        <text x="63" y="144" text-anchor="middle" font-size="10.5" font-weight="800" fill="#854d0e">SURYA</text>
        <rect x="127" y="14" width="106" height="172" rx="16" fill="#f0f9ff" stroke="#7dd3fc"/>
        <rect x="176" y="78" width="8" height="46" rx="3" fill="url(#wq-metal)"/>
        <path d="M180 78 L180 46 M180 78 L208 94 M180 78 L152 94" stroke="url(#wq-bat)" stroke-width="6" stroke-linecap="round"/>
        <circle cx="180" cy="78" r="6" fill="url(#wq-gold)"/>
        <text x="180" y="144" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">ANGIN</text>
        <rect x="244" y="14" width="106" height="172" rx="16" fill="#ecfdf5" stroke="#6ee7b7"/>
        <path d="M262 84 Q280 58 298 84 T332 84 L332 112 L262 112 Z" fill="url(#wq-glass)" stroke="#0d9488" stroke-width="1.8"/>
        <text x="297" y="144" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">AIR</text>
      </svg>`
    },
    optik_light: {
      cap: "Prisma kaca 3D memisahkan sinar putih menjadi spektrum cahaya pelangi",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="12" width="340" height="176" rx="18" fill="url(#wq-space)"/>
        <path d="M24 100 H144" stroke="#ffffff" stroke-width="7" opacity="0.92" filter="url(#wq-gl)"/>
        <line x1="176" y1="96" x2="334" y2="48" stroke="#ef4444" stroke-width="5" opacity="0.92"/>
        <line x1="179" y1="101" x2="334" y2="74" stroke="#f97316" stroke-width="5" opacity="0.92"/>
        <line x1="182" y1="106" x2="334" y2="100" stroke="#facc15" stroke-width="5" opacity="0.92"/>
        <line x1="185" y1="111" x2="334" y2="124" stroke="#22c55e" stroke-width="5" opacity="0.92"/>
        <line x1="188" y1="116" x2="334" y2="150" stroke="#38bdf8" stroke-width="5" opacity="0.92"/>
        <polygon points="154,44 210,148 98,148" fill="url(#wq-glass)" stroke="#bae6fd" stroke-width="2.5" filter="url(#wq-sh)"/>
        <line x1="154" y1="52" x2="112" y2="138" stroke="#ffffff" stroke-width="2" opacity="0.55"/>
      </svg>`
    },
    optik_sound: {
      cap: "Garpu tala logam & gelombang suara bercahaya (frekuensi & amplitudo)",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="12" width="340" height="176" rx="18" fill="url(#wq-space)"/>
        <g transform="translate(52,102)" class="wq-vib" filter="url(#wq-sh)">
          <rect x="-18" y="-44" width="10" height="58" rx="5" fill="url(#wq-metal)"/>
          <rect x="8" y="-44" width="10" height="58" rx="5" fill="url(#wq-metal)"/>
          <rect x="-18" y="6" width="36" height="10" rx="5" fill="url(#wq-metal)"/>
          <rect x="-5" y="14" width="10" height="34" rx="4" fill="url(#wq-metal)"/>
        </g>
        <path d="M98 72 Q114 38 130 72 T162 72 T194 72 T226 72 T258 72 T290 72 T322 72" fill="none" stroke="#38bdf8" stroke-width="3.5" filter="url(#wq-gl)"/>
        <text x="210" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#bae6fd">Rapat = Nada Tinggi</text>
        <path d="M98 142 Q130 112 162 142 T226 142 T290 142 T334 142" fill="none" stroke="#facc15" stroke-width="3.5" filter="url(#wq-gl)"/>
        <text x="210" y="172" text-anchor="middle" font-size="10" font-weight="800" fill="#fef08a">Tinggi = Suara Keras</text>
      </svg>`
    },
    pecahan_frac: {
      cap: "Potongan piringan keju 3D glossy menunjukkan pecahan, desimal & persen",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="14" width="340" height="172" rx="18" fill="#f8fafc" stroke="#cbd5e1"/>
        <g transform="translate(88,100)" filter="url(#wq-sh)">
          <circle r="52" fill="#e2e8f0" stroke="#0e3f82" stroke-width="2.2"/>
          <path d="M0 0 L0 -52 A52 52 0 0 1 52 0 Z" fill="url(#wq-cheese)"/>
          <path d="M0 0 L52 0 A52 52 0 0 1 0 52 Z" fill="url(#wq-pteal)"/>
          <circle cx="16" cy="-22" r="5" fill="#dc2626" opacity="0.75"/><circle cx="28" cy="-8" r="4" fill="#dc2626" opacity="0.75"/>
          <ellipse cx="-14" cy="-24" rx="16" ry="8" transform="rotate(-25 -14 -24)" fill="#fff" opacity="0.4"/>
          <line x1="-52" y1="0" x2="52" y2="0" stroke="#0e3f82" stroke-width="1.6"/>
          <line x1="0" y1="-52" x2="0" y2="52" stroke="#0e3f82" stroke-width="1.6"/>
        </g>
        <g filter="url(#wq-sh)">
          <rect x="168" y="42" width="156" height="34" rx="10" fill="url(#wq-bat)"/><text x="246" y="64" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">Pecahan (a/b)</text>
          <rect x="168" y="84" width="156" height="34" rx="10" fill="url(#wq-pteal)"/><text x="246" y="106" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">Desimal (0,…)</text>
          <rect x="168" y="126" width="156" height="34" rx="10" fill="url(#wq-gold)"/><text x="246" y="148" text-anchor="middle" font-size="13" font-weight="800" fill="#78350f">Persen (…%)</text>
        </g>
      </svg>`
    },
    pecahan_fk: {
      cap: "Susunan bola 3D untuk faktor & loncatan busur bercahaya untuk kelipatan",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="14" width="340" height="172" rx="18" fill="#f0fdfa" stroke="#5eead4"/>
        <g>${[0,1,2].map(r=>[0,1,2,3].map(c=>ball(44+c*26,60+r*26,9,"wq-pblue")).join("")).join("")}</g>
        <text x="84" y="154" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e3f82">Faktor (Susunan)</text>
        <line x1="176" y1="112" x2="328" y2="112" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
        ${[0,1,2,3].map(i=>ball(188+i*42,112,7,"wq-pteal")).join("")}
        ${[0,1,2].map(i=>`<path d="M${188+i*42} 104 Q${209+i*42} 58 ${230+i*42} 104" fill="none" stroke="url(#wq-gold)" stroke-width="3.2" stroke-dasharray="6 4" class="wq-flow"/>`).join("")}
        <text x="252" y="154" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f766e">Kelipatan (Loncatan)</text>
      </svg>`
    },
    planet_solar: {
      cap: "Tata Surya 3D: Matahari berkorona & 8 planet bergradasi dalam orbitnya",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="10" width="348" height="180" rx="16" fill="url(#wq-space)"/>
        <circle cx="34" cy="100" r="34" fill="#fef08a" opacity="0.38" class="wq-pulse" filter="url(#wq-gl)"/>
        <circle cx="34" cy="100" r="24" fill="url(#wq-sun)"/>
        ${ball(78,100,5.5,"wq-moon")}${ball(102,100,8,"wq-pamber")}${ball(130,100,9,"wq-earth")}${ball(158,100,6.5,"wq-bmoon")}
        ${ball(202,100,20,"wq-jup")}
        <ellipse cx="256" cy="100" rx="28" ry="8" fill="none" stroke="#fde68a" stroke-width="4" opacity="0.88" transform="rotate(-16 256 100)"/>
        ${ball(256,100,15,"wq-sat")}
        ${ball(300,100,11.5,"wq-pteal")}${ball(332,100,11,"wq-pblue")}
      </svg>`
    },
    planet_earth: {
      cap: "Globe Bumi 3D: atmosfer biru, awan, sumbu 23,5° & zona waktu WIB · WITA · WIT",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="10" width="348" height="180" rx="16" fill="url(#wq-space)"/>
        <circle cx="38" cy="100" r="34" fill="#fef08a" opacity="0.35" class="wq-pulse" filter="url(#wq-gl)"/>
        <circle cx="38" cy="100" r="24" fill="url(#wq-sun)"/>
        <path d="M72 80 H126 M72 100 H126 M72 120 H126" stroke="#fde047" stroke-width="2" stroke-dasharray="5 5" class="wq-flow"/>
        <g transform="translate(188,100) rotate(23.5)">
          <line y1="-60" y2="60" stroke="#fde047" stroke-width="1.8" stroke-dasharray="4 3"/>
          <circle r="50" fill="#38bdf8" opacity="0.24" filter="url(#wq-gl)"/>
          <circle r="44" fill="url(#wq-earth)" stroke="#7dd3fc" stroke-width="1.6"/>
          <ellipse cx="-14" cy="-8" rx="14" ry="8" fill="#22c55e" opacity="0.8"/>
          <ellipse cx="-6" cy="12" rx="10" ry="6" fill="#4ade80" opacity="0.75"/>
          <ellipse cx="-8" cy="-22" rx="18" ry="4.5" fill="#fff" opacity="0.35"/>
          <path d="M0 -44 A44 44 0 0 1 0 44 Z" fill="rgba(2,6,23,0.68)"/>
        </g>
        <text x="298" y="88" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde68a">WIB · WITA · WIT</text>
        <text x="298" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#bae6fd">Sumbu 23,5°</text>
      </svg>`
    },
    planet_moon: {
      cap: "Bulan berkawah lembut, Bumi beratmosfer & bayangan saat Gerhana",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="10" width="348" height="180" rx="16" fill="url(#wq-space)"/>
        <circle cx="34" cy="100" r="32" fill="#fef08a" opacity="0.38" filter="url(#wq-gl)"/>
        <circle cx="34" cy="100" r="24" fill="url(#wq-sun)"/>
        <polygon points="180,78 346,92 346,108 180,122" fill="rgba(2,6,23,0.6)"/>
        <circle cx="180" cy="100" r="26" fill="#38bdf8" opacity="0.25" filter="url(#wq-gl)"/>
        <circle cx="180" cy="100" r="22" fill="url(#wq-earth)" stroke="#7dd3fc" stroke-width="1.6"/>
        <circle cx="180" cy="100" r="74" fill="none" stroke="#64748b" stroke-dasharray="4 4"/>
        <circle cx="106" cy="100" r="10" fill="url(#wq-moon)" stroke="#fde047" stroke-width="1.6"/>
        <circle cx="254" cy="100" r="10" fill="url(#wq-bmoon)" filter="url(#wq-gl)"/>
        <circle cx="180" cy="26" r="8.5" fill="url(#wq-moon)"/><circle cx="180" cy="174" r="8.5" fill="url(#wq-moon)"/>
      </svg>`
    },
    summary: {
      cap: "Hasil latihan kuis 5 soal acak dari bank 50 soal unik",
      svg: `<svg class="wq-svg" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="14" width="336" height="172" rx="18" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.8"/>
        <circle cx="180" cy="76" r="38" fill="url(#wq-pteal)" class="wq-pulse" filter="url(#wq-sh)"/>
        <ellipse cx="168" cy="58" rx="12" ry="6" transform="rotate(-25 168 58)" fill="#fff" opacity="0.35"/>
        <path d="M162 76 L174 88 L199 63" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="180" y="140" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">Kuis Selesai!</text>
        <text x="180" y="160" text-anchor="middle" font-size="11" font-weight="600" fill="#047857">Ulangi untuk mendapatkan 5 soal acak baru</text>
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
      @keyframes wqFlow { to { stroke-dashoffset: -34; } }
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
