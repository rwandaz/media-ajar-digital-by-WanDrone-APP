// Lazy-loaded Procedural 3D Solar System renderer for Planetarium.
// Built with the procedural-3d-web skill (zero external 3D/image assets).
import {
  WebGLRenderer, Scene, OrthographicCamera, Group, Mesh, InstancedMesh,
  SphereGeometry, TorusGeometry, DodecahedronGeometry, CircleGeometry,
  MeshLambertMaterial, MeshBasicMaterial, HemisphereLight, DirectionalLight,
  Fog, Color, Object3D, Vector2, Vector3,
  DataTexture, CanvasTexture, RepeatWrapping, SRGBColorSpace, LinearFilter, LinearMipmapLinearFilter,
  DoubleSide, FrontSide
} from '../vendor/procedural-3d.mjs';
import { createSurfaceTextures, gradeMaterial } from '../vendor/lapisan-3d.mjs';

const THREE_TEX = {
  DataTexture, RepeatWrapping, SRGBColorSpace, LinearFilter, LinearMipmapLinearFilter
};

// High-detail procedural equirectangular world map (1024x512, zero external images).
// Longitude 115°E (Indonesia) is placed at u = 0.25 (+Z) to align with the amber pin.
let cachedWorldCanvas = null;
function buildWorldCanvas() {
  if (cachedWorldCanvas) return cachedWorldCanvas;
  const W = 1024, H = 512;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');

  // Rich ocean gradient (tropical turquoise near equator, deep royal blue at poles)
  const og = g.createLinearGradient(0, 0, 0, H);
  og.addColorStop(0, '#0a2d5c');
  og.addColorStop(0.18, '#0b4f8a');
  og.addColorStop(0.42, '#0284c7');
  og.addColorStop(0.5, '#0396c7');
  og.addColorStop(0.58, '#0284c7');
  og.addColorStop(0.82, '#0b4f8a');
  og.addColorStop(1, '#0a2d5c');
  g.fillStyle = og;
  g.fillRect(0, 0, W, H);

  // Unwrapped longitude mapping — drawPoly shifts by [-W, 0, W] so continents
  // crossing the wrap seam (Europe, Africa, Sahara) never stretch horizontally!
  const lonToX = lon => ((lon - 115) / 360 + 0.25) * W;
  const latToY = lat => ((90 - lat) / 180) * H;

  // Subtle school-globe graticule (every 30° lon/lat)
  g.strokeStyle = 'rgba(186, 230, 253, 0.14)';
  g.lineWidth = 1;
  for (let lon = -180; lon < 180; lon += 30) {
    const x = lonToX(lon);
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    if (lat === 0) continue;
    const y = latToY(lat);
    g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
  }

  // Soft shallow coastal shelf helper + main continent fill
  function drawPoly(pts, fill = '#22c55e', stroke = '#14532d', shelf = true) {
    for (const shift of [-W, 0, W]) {
      g.beginPath();
      pts.forEach(([lon, lat], i) => {
        const x = lonToX(lon) + shift;
        const y = latToY(lat);
        if (i === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      });
      g.closePath();
      if (shelf) {
        g.strokeStyle = 'rgba(56, 189, 248, 0.45)';
        g.lineWidth = 5;
        g.lineJoin = 'round';
        g.stroke();
      }
      g.fillStyle = fill;
      g.fill();
      if (stroke) {
        g.strokeStyle = stroke;
        g.lineWidth = 1.4;
        g.lineJoin = 'round';
        g.stroke();
      }
    }
  }

  // === EURASIA (with India peninsula, Indochina, Arabia, Scandinavia, Europe) ===
  drawPoly([
    [-9, 37], [-9, 43], [-2, 48], [3, 51], [8, 54], [10, 58], [5, 62],
    [12, 68], [28, 71], [42, 67], [55, 69], [72, 73], [98, 76], [128, 73],
    [156, 70], [174, 66], [162, 59], [142, 54], [135, 45], [129, 36], [124, 39],
    [120, 34], [122, 29], [116, 22], [109, 21], [109, 12], [104, 10], [101, 13],
    [100, 6], [104, 1.3], [100, 2], [97, 8], [96, 16], [90, 22], [86, 20],
    [80, 12], [77, 8], [73, 15], [70, 22], [62, 25], [56, 26], [59, 22],
    [52, 16], [44, 13], [43, 16], [39, 22], [35, 30], [32, 32], [35, 37],
    [27, 38], [24, 37], [22, 40], [16, 41], [18, 40], [12, 44], [6, 43],
    [3, 41], [-1, 37], [-5, 36]
  ], '#2eb85c', '#14532d');
  // UK & Ireland
  drawPoly([[-6, 50], [-5, 58], [-1, 58], [1.5, 52], [-2, 50]], '#2eb85c', '#14532d', false);
  drawPoly([[-10, 52], [-9, 55], [-6, 54.5], [-6.5, 52]], '#2eb85c', '#14532d', false);
  // Desert belts (Arabia, Central Asia / Gobi)
  drawPoly([[36, 20], [54, 18], [58, 25], [48, 30], [38, 29]], '#d8aa5c', null, false);
  drawPoly([[56, 36], [76, 38], [106, 42], [108, 46], [84, 46], [58, 44]], '#c99c58', null, false);
  // Himalayas snow ridge
  drawPoly([[72, 35], [84, 31], [96, 30], [92, 35], [78, 37]], '#e2e8f0', null, false);
  // Sri Lanka
  drawPoly([[79.8, 9.6], [81.8, 7.6], [80.6, 5.9], [79.7, 7.2]], '#16a34a', '#14532d', false);
  // Japan
  drawPoly([[130, 31], [133, 33], [136, 35], [140, 36], [141, 41], [144, 44], [140, 45], [137, 38], [132, 34]], '#22c55e', '#14532d');
  // Taiwan & Philippines
  drawPoly([[120, 22], [121.8, 25], [121.5, 22]], '#22c55e', '#14532d', false);
  drawPoly([[120, 18.5], [122.5, 17], [123.5, 13], [125.5, 11], [126, 7], [123, 7], [121.5, 11], [120, 14]], '#22c55e', '#14532d');

  // === INDONESIA (clear, recognizable archipelago!) ===
  // Sumatra
  drawPoly([[95.3, 5.4], [97.5, 3.8], [99.8, 1.8], [102.5, -0.5], [104.8, -3.2], [105.7, -5.9], [103.8, -5.6], [101.2, -3.0], [98.5, 0.2], [95.8, 3.2]], '#16a34a', '#052e16');
  // Jawa
  drawPoly([[105.6, -6.1], [108.5, -6.4], [111.5, -6.9], [114.5, -7.8], [114.3, -8.7], [110.8, -8.1], [106.4, -7.4]], '#16a34a', '#052e16');
  // Bali & Nusa Tenggara chain
  drawPoly([[114.5, -8.1], [115.6, -8.2], [115.5, -8.8], [114.5, -8.6]], '#22c55e', '#052e16', false);
  drawPoly([[116.0, -8.3], [119.2, -8.5], [119.0, -9.1], [116.0, -8.9]], '#22c55e', '#052e16', false);
  drawPoly([[120.0, -8.4], [125.2, -8.4], [124.8, -9.5], [119.8, -9.2]], '#22c55e', '#052e16', false);
  // Kalimantan (Borneo)
  drawPoly([[109.0, 1.8], [111.8, 2.5], [114.8, 5.2], [117.5, 6.2], [118.8, 4.2], [118.5, 1.2], [116.8, -1.6], [116.2, -3.8], [113.5, -3.5], [110.5, -3.0], [109.1, -0.5]], '#16a34a', '#052e16');
  // Sulawesi (distinct K-shape!)
  drawPoly([
    [119.2, -5.2], [120.2, -3.0], [119.4, -0.8], [120.5, 1.1], [124.8, 1.6], [124.5, 0.4],
    [121.6, 0.2], [121.2, -1.2], [123.5, -1.2], [123.0, -2.1], [121.4, -2.1],
    [122.4, -4.6], [121.3, -4.8], [120.5, -3.2], [120.0, -5.4]
  ], '#16a34a', '#052e16');
  // Halmahera / Maluku
  drawPoly([[127.4, 1.8], [128.6, 1.2], [128.2, -0.6], [127.2, 0.2]], '#22c55e', '#052e16', false);
  // Papua (bird-head silhouette!)
  drawPoly([[130.6, -1.4], [132.5, -0.8], [134.2, -2.1], [135.8, -1.6], [138.8, -2.2], [141.0, -2.8], [141.0, -8.9], [138.2, -8.2], [136.4, -5.0], [134.2, -4.2], [132.0, -3.4], [130.8, -2.6]], '#16a34a', '#052e16');

  // === AUSTRALIA & NEW ZEALAND ===
  drawPoly([[114, -22], [122, -17.5], [130, -14], [133, -12], [137, -14], [141, -16], [143, -11], [146, -18], [151, -24], [153.5, -28], [150, -37], [145, -38.5], [138, -35.5], [132, -32], [125, -34], [116, -34.5], [113.5, -27]], '#d99a4e', '#78350f');
  drawPoly([[144, -17], [152, -26], [149, -37], [142, -34], [143, -24]], '#4ade80', null, false);
  drawPoly([[172, -35], [178, -38], [175, -42], [170, -46], [167, -45], [173, -39]], '#22c55e', '#14532d', false);

  // === AFRICA ===
  drawPoly([
    [-17, 15], [-16, 22], [-10, 32], [-5, 36], [10, 37], [12, 33], [22, 32], [32, 31],
    [35, 22], [41, 13], [49, 12], [51, 10], [43, 0], [40, -10], [36, -24], [28, -33],
    [18.5, -34.5], [15, -26], [12, -15], [12, -5], [9, 4], [2, 6], [-8, 5], [-14, 10]
  ], '#38b058', '#14532d');
  // Sahara desert
  drawPoly([[-15, 17], [32, 17], [34, 29], [12, 32], [-9, 30], [-14, 24]], '#dfb062', null, false);
  // Madagascar
  drawPoly([[44, -24.5], [47, -14], [49.8, -12.5], [50.2, -18], [47, -25.5]], '#22c55e', '#14532d');

  // === NORTH & CENTRAL AMERICA ===
  drawPoly([
    [-168, 65], [-156, 71], [-132, 70], [-110, 69], [-94, 66], [-84, 60], [-80, 52],
    [-70, 58], [-60, 52], [-66, 44], [-72, 41], [-76, 35], [-81, 25], [-83, 29],
    [-90, 29], [-97, 26], [-96, 19], [-88, 21], [-87, 16], [-83, 9], [-78, 8],
    [-85, 12], [-92, 15], [-104, 20], [-112, 26], [-117, 32], [-124, 40], [-126, 50],
    [-138, 58], [-150, 60], [-162, 56]
  ], '#34a853', '#14532d');
  // Cuba & Caribbean
  drawPoly([[-84, 22], [-76, 20], [-74, 21], [-80, 23]], '#22c55e', '#14532d', false);
  // Greenland
  drawPoly([[-58, 62], [-46, 74], [-40, 82], [-18, 80], [-20, 70], [-36, 62], [-48, 60]], '#e2e8f0', '#64748b');

  // === SOUTH AMERICA ===
  drawPoly([
    [-79, 10], [-70, 12], [-60, 9], [-50, 1], [-40, -3], [-35, -7], [-39, -15],
    [-42, -23], [-50, -30], [-56, -37], [-64, -46], [-68, -55], [-74, -52],
    [-74, -40], [-71, -24], [-76, -15], [-81, -5], [-78, 3]
  ], '#2eb85c', '#14532d');

  // === POLAR ICE & ANTARCTICA ===
  g.fillStyle = '#f1f5f9';
  g.fillRect(0, 0, W, 24);
  drawPoly([[-180, -68], [-120, -72], [-60, -65], [0, -70], [60, -68], [120, -67], [180, -70], [180, -90], [-180, -90]], '#f1f5f9', '#94a3b8', false);

  // Subtle crisp Equator line (0°)
  g.strokeStyle = 'rgba(253, 224, 71, 0.58)';
  g.lineWidth = 1.6;
  g.setLineDash([7, 6]);
  g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
  g.setLineDash([]);

  // Light wispy clouds (kept subtle so continents stay crystal clear)
  g.fillStyle = 'rgba(255, 255, 255, 0.16)';
  [[80, 160, 62, 10], [280, 232, 74, 11], [480, 190, 64, 9], [680, 280, 78, 10], [860, 152, 58, 9], [220, 326, 68, 10], [560, 360, 76, 10]].forEach(([x, y, rx, ry]) => {
    g.beginPath(); g.ellipse(x, y, rx, ry, 0.12, 0, Math.PI * 2); g.fill();
  });

  cachedWorldCanvas = c;
  return c;
}

function createEarthMapTexture() {
  const tex = new CanvasTexture(buildWorldCanvas());
  tex.colorSpace = SRGBColorSpace;
  tex.wrapS = RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function createPlanetBandTexture(id) {
  const W = 256, H = 128;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const bandSchemes = {
    jupiter: ['#f8e0c2', '#d98c54', '#f2cfa0', '#a65127', '#f6dfc0', '#c46f3b', '#e5b887', '#8c3d1e', '#efd2b0'],
    saturnus: ['#fae8b4', '#e5c17b', '#f5dca0', '#c9a15a', '#f7e4b2', '#d7b46a', '#eed594'],
    mars: ['#c2410c', '#dc5b2f', '#ea7347', '#b4340a', '#d9532b'],
    venus: ['#fde68a', '#f5be4e', '#f9d478', '#d99326', '#fae09a'],
    merkurius: ['#94a3b8', '#7b8798', '#aeb8c7', '#64748b', '#9aa5b5'],
    uranus: ['#67e8f9', '#45d5ea', '#7ff0ff', '#22b8cf', '#6ee7f7'],
    neptunus: ['#3b82f6', '#2563eb', '#60a5fa', '#1d4ed8', '#3b82f6'],
  };
  const colors = bandSchemes[id] || ['#cbd5e1', '#94a3b8'];
  const bandH = H / colors.length;
  colors.forEach((col, i) => {
    g.fillStyle = col;
    g.fillRect(0, i * bandH, W, bandH + 1);
  });
  if (id === 'jupiter') {
    // Great Red Spot
    g.fillStyle = '#b9381c';
    g.beginPath(); g.ellipse(W * 0.35, H * 0.62, 18, 9, 0.08, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#fcd34d'; g.lineWidth = 2; g.stroke();
  } else if (id === 'mars') {
    g.fillStyle = 'rgba(241,245,249,0.75)';
    g.fillRect(0, 0, W, 9);
    g.fillRect(0, H - 7, W, 7);
    g.fillStyle = 'rgba(124,45,18,0.45)';
    [[50, 50, 14, 10], [160, 74, 18, 12], [210, 42, 11, 8]].forEach(([x, y, rx, ry]) => {
      g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill();
    });
  } else if (id === 'merkurius') {
    g.fillStyle = 'rgba(51,65,85,0.42)';
    [[40, 42, 9], [110, 66, 12], [180, 38, 7], [215, 86, 10], [72, 92, 6]].forEach(([x, y, r]) => {
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    });
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.wrapS = RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

// Representative orbiting moons per planet for 3D Solar System
const PLANET_MOONS_3D = {
  bumi:     [{ r: 0.27, dist: 1.75, speed: 5.5, color: 0xe2e8f0 }],
  mars:     [{ r: 0.16, dist: 1.55, speed: 6.4, color: 0xcbd5e1 }, { r: 0.12, dist: 2.05, speed: 4.1, color: 0xa8a29e }],
  jupiter:  [
    { r: 0.16, dist: 1.48, speed: 5.4, color: 0xfde047 }, // Io
    { r: 0.14, dist: 1.82, speed: 4.1, color: 0xe0f2fe }, // Europa
    { r: 0.19, dist: 2.18, speed: 3.0, color: 0xcbd5e1 }, // Ganymede
    { r: 0.17, dist: 2.55, speed: 2.1, color: 0x94a3b8 }  // Callisto
  ],
  saturnus: [
    { r: 0.18, dist: 2.45, speed: 3.2, color: 0xfbbf24 }, // Titan
    { r: 0.11, dist: 2.15, speed: 4.9, color: 0xf8fafc }, // Enceladus
    { r: 0.13, dist: 2.82, speed: 2.2, color: 0xd6d3d1 }  // Rhea
  ],
  uranus:   [
    { r: 0.14, dist: 1.95, speed: 3.8, color: 0xe2e8f0 }, // Titania
    { r: 0.12, dist: 2.38, speed: 2.6, color: 0x94a3b8 }  // Oberon
  ],
  neptunus: [{ r: 0.16, dist: 1.95, speed: 3.4, color: 0xbae6fd }] // Triton
};

export function createSolar3D(container, canvas, planets, opts = {}) {
  const { onSelectPlanet, onFallback } = opts;
  const ctx = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' });
  if (!ctx) {
    if (onFallback) onFallback('webgl2-unavailable');
    return null;
  }

  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, context: ctx, alpha: true, antialias: true });
  } catch (e) {
    if (onFallback) onFallback('renderer-error');
    return null;
  }

  const scene = new Scene();
  scene.background = new Color(0x03091a);
  scene.fog = new Fog(0x03091a, 1400, 2600);

  const camera = new OrthographicCamera(-360, 360, 260, -260, 1, 3200);
  const modest = (navigator.deviceMemory || 4) <= 3 || (navigator.hardwareConcurrency || 4) <= 3;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const on = (el, ev, fn, opt) => el.addEventListener(ev, fn, { signal: listeners.signal, ...opt });

  // Procedural seamless surface textures + normal map
  const textures = createSurfaceTextures(THREE_TEX, 0x52a1c7);

  // Lighting: bright warm Sun origin feel + cool cosmic fill + rim
  scene.add(new HemisphereLight(0xb9d8ff, 0x162447, 0.85));
  const keyLight = new DirectionalLight(0xfff4d6, 2.25);
  keyLight.position.set(160, 320, 260);
  scene.add(keyLight);
  const rimLight = new DirectionalLight(0x38bdf8, 0.72);
  rimLight.position.set(-240, -140, -220);
  scene.add(rimLight);

  // Root tilt group for orbit controls
  const root = new Group();
  scene.add(root);

  // Background instanced starfield (1 draw call)
  const starCount = modest ? 90 : 160;
  const starGeo = new SphereGeometry(1, 5, 4);
  const starMat = new MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.82 });
  const stars = new InstancedMesh(starGeo, starMat, starCount);
  const starDummy = new Object3D();
  const starColor = new Color();
  const starPalette = [0xffffff, 0xe0f2fe, 0xfef3c7, 0xcbd5e1];
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const dist = 540 + Math.random() * 480;
    starDummy.position.set(
      dist * Math.sin(phi) * Math.cos(theta),
      dist * Math.cos(phi),
      dist * Math.sin(phi) * Math.sin(theta)
    );
    starDummy.scale.setScalar(0.9 + Math.random() * 1.9);
    starDummy.updateMatrix();
    stars.setMatrixAt(i, starDummy.matrix);
    stars.setColorAt(i, starColor.setHex(starPalette[i % starPalette.length]));
  }
  stars.instanceMatrix.needsUpdate = true;
  if (stars.instanceColor) stars.instanceColor.needsUpdate = true;
  scene.add(stars);

  // Sun core + layered corona halo
  const sunGeo = new SphereGeometry(30, 28, 20);
  const sunMat = new MeshBasicMaterial({ color: 0xfef08a });
  const sunMesh = new Mesh(sunGeo, sunMat);
  root.add(sunMesh);

  const coronaGeo1 = new SphereGeometry(38, 22, 16);
  const coronaMat1 = new MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.28, depthWrite: false });
  const corona1 = new Mesh(coronaGeo1, coronaMat1);
  root.add(corona1);

  const coronaGeo2 = new SphereGeometry(50, 22, 16);
  const coronaMat2 = new MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.13, depthWrite: false });
  const corona2 = new Mesh(coronaGeo2, coronaMat2);
  root.add(corona2);

  // Instanced Asteroid Belt between Mars (138) & Jupiter (176) — 1 draw call
  const asteroidCount = modest ? 80 : 130;
  const asteroidGeo = new DodecahedronGeometry(1, 0);
  const asteroidMat = gradeMaterial(new MeshLambertMaterial({
    color: 0x94a3b8,
    map: textures.map,
    normalMap: textures.normalMap,
    normalScale: new Vector2(0.8, 0.8)
  }), 'angkasa');
  const asteroidBelt = new InstancedMesh(asteroidGeo, asteroidMat, asteroidCount);
  const asteroidData = [];
  const astDummy = new Object3D();
  for (let i = 0; i < asteroidCount; i++) {
    const a = (i / asteroidCount) * Math.PI * 2 + Math.sin(i * 17.3) * 0.12;
    const r = 152 + ((i * 37) % 14);
    const y = (Math.sin(i * 11.7) * 5);
    const s = 1.15 + ((i * 13) % 8) * 0.2;
    asteroidData.push({ a, r, y, s, rx: Math.random() * 6, ry: Math.random() * 6 });
    astDummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
    astDummy.scale.setScalar(s);
    astDummy.rotation.set(asteroidData[i].rx, asteroidData[i].ry, 0);
    astDummy.updateMatrix();
    asteroidBelt.setMatrixAt(i, astDummy.matrix);
  }
  asteroidBelt.instanceMatrix.needsUpdate = true;
  root.add(asteroidBelt);

  // Build 8 planets + orbit rings + selection halo + Saturn rings + Earth Moon
  const sharedSphere = new SphereGeometry(1, 24, 18);
  const planetEntries = [];
  const disposableGeos = [starGeo, sunGeo, coronaGeo1, coronaGeo2, asteroidGeo, sharedSphere];
  const disposableMats = [starMat, sunMat, coronaMat1, coronaMat2, asteroidMat];
  const disposableTexs = [];

  const haloGeo = new TorusGeometry(1.55, 0.08, 8, 36);
  const haloMat = new MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92, side: DoubleSide });
  const selectionHalo = new Mesh(haloGeo, haloMat);
  selectionHalo.rotation.x = Math.PI / 2;
  disposableGeos.push(haloGeo);
  disposableMats.push(haloMat);

  for (const p of planets) {
    // Orbit track
    const orbitGeo = new TorusGeometry(p.orbit, 0.75, 6, 96);
    const orbitMat = new MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.34 });
    const orbitMesh = new Mesh(orbitGeo, orbitMat);
    orbitMesh.rotation.x = Math.PI / 2;
    root.add(orbitMesh);
    disposableGeos.push(orbitGeo);
    disposableMats.push(orbitMat);

    // Planet holder (positioned on orbit)
    const holder = new Group();
    root.add(holder);

    const pTex = p.id === 'bumi' ? createEarthMapTexture() : createPlanetBandTexture(p.id);
    disposableTexs.push(pTex);
    const mat = gradeMaterial(new MeshLambertMaterial({
      color: 0xffffff,
      map: pTex,
      normalMap: textures.normalMap,
      normalScale: new Vector2(p.id === 'bumi' ? 0.32 : 0.45, p.id === 'bumi' ? 0.32 : 0.45),
      side: FrontSide
    }), 'angkasa');
    disposableMats.push(mat);

    const radius = Math.max(9.5, p.r * 1.56);
    const body = new Mesh(sharedSphere, mat);
    body.scale.setScalar(radius);
    if (p.id === 'uranus') body.rotation.z = 1.45;
    else body.rotation.z = 0.22;
    holder.add(body);

    // Orbiting moons for every planet that has them!
    const moonSpecs = PLANET_MOONS_3D[p.id] || [];
    const moonPivots = [];
    for (let mi = 0; mi < moonSpecs.length; mi++) {
      const ms = moonSpecs[mi];
      const pivot = new Group();
      pivot.rotation.y = mi * 1.7;
      pivot.rotation.z = (mi % 2 ? 0.14 : -0.1);
      const mMat = new MeshLambertMaterial({ color: ms.color, normalMap: textures.normalMap });
      const mMesh = new Mesh(sharedSphere, mMat);
      mMesh.scale.setScalar(Math.max(1.8, radius * ms.r));
      mMesh.position.set(radius * ms.dist, 0, 0);
      pivot.add(mMesh);
      holder.add(pivot);
      disposableMats.push(mMat);
      moonPivots.push({ pivot, speed: ms.speed, offset: mi * 1.7 });
    }

    if (p.ring) {
      const outerGeo = new TorusGeometry(radius * 1.85, radius * 0.26, 6, 48);
      const outerMat = new MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.78 });
      const outerRing = new Mesh(outerGeo, outerMat);
      outerRing.scale.set(1, 1, 0.14);
      outerRing.rotation.x = Math.PI / 2 - 0.36;
      holder.add(outerRing);

      const innerGeo = new TorusGeometry(radius * 1.44, radius * 0.12, 6, 40);
      const innerMat = new MeshBasicMaterial({ color: 0xd97706, transparent: true, opacity: 0.62 });
      const innerRing = new Mesh(innerGeo, innerMat);
      innerRing.scale.set(1, 1, 0.14);
      innerRing.rotation.x = Math.PI / 2 - 0.36;
      holder.add(innerRing);

      disposableGeos.push(outerGeo, innerGeo);
      disposableMats.push(outerMat, innerMat);
    } else if (p.id === 'uranus') {
      const uRingGeo = new TorusGeometry(radius * 1.6, 0.65, 6, 36);
      const uRingMat = new MeshBasicMaterial({ color: 0xa5f3fc, transparent: true, opacity: 0.48 });
      const uRing = new Mesh(uRingGeo, uRingMat);
      uRing.rotation.y = Math.PI / 2 - 0.2;
      holder.add(uRing);
      disposableGeos.push(uRingGeo);
      disposableMats.push(uRingMat);
    }

    planetEntries.push({ data: p, holder, body, orbitMesh, orbitMat, radius, moonPivots });
  }

  // Soft ecliptic center disc for visual depth
  const eclipticGeo = new CircleGeometry(300, 64);
  const eclipticMat = new MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.18, side: DoubleSide, depthWrite: false });
  const ecliptic = new Mesh(eclipticGeo, eclipticMat);
  ecliptic.rotation.x = Math.PI / 2;
  ecliptic.position.y = -14;
  root.add(ecliptic);
  disposableGeos.push(eclipticGeo);
  disposableMats.push(eclipticMat);

  // State
  let alive = true;
  let active = true;
  let width = 0, height = 0;
  let yaw = 0.25;
  let pitch = 0.58; // nice 3D elevated view
  let zoom = 1;
  let selectedId = 'bumi';
  let simTime = 1.4;
  let tick = 0;
  let drag = null;
  const proj = new Vector3();

  function updateCamera() {
    if (!width || !height) return;
    const aspect = width / height;
    const span = 315 / zoom;
    const halfH = aspect >= 1 ? span : span / aspect;
    const halfW = halfH * aspect;
    camera.left = -halfW;
    camera.right = halfW;
    camera.top = halfH;
    camera.bottom = -halfH;
    camera.position.set(0, 0, 950);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }

  function resize() {
    if (!alive) return;
    const rect = container.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    if (!width || !height) return;
    const maxPixels = 720000;
    const dpr = Math.min(window.devicePixelRatio || 1, modest ? 1.3 : 2, Math.sqrt(maxPixels / (width * height)));
    renderer.setSize(Math.floor(width * dpr), Math.floor(height * dpr), false);
    updateCamera();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(container);

  function setSelected(id) {
    selectedId = id;
    for (const entry of planetEntries) {
      const isSel = entry.data.id === id;
      entry.orbitMat.color.setHex(isSel ? 0x38bdf8 : 0x64748b);
      entry.orbitMat.opacity = isSel ? 0.85 : 0.32;
      if (isSel) {
        entry.holder.add(selectionHalo);
        selectionHalo.scale.setScalar(entry.radius);
      }
    }
  }
  setSelected(selectedId);

  function renderFrame(solarTime, animTick) {
    if (!alive || !active || document.hidden || !width || !height) return;
    simTime = solarTime;
    tick = animTick;

    root.rotation.x = pitch;
    root.rotation.y = yaw;

    // Gentle Sun corona pulse (skipped under reduced motion)
    const pulse = motion.matches ? 1 : 1 + 0.045 * Math.sin(tick * 2.4);
    corona1.scale.setScalar(pulse);
    corona2.scale.setScalar(1 + (pulse - 1) * 1.4);

    // Subtle asteroid belt orbit
    asteroidBelt.rotation.y = -simTime * 0.22;

    // Slowly drift background starfield
    stars.rotation.y = yaw * 0.2 + tick * 0.004;
    stars.rotation.x = pitch * 0.15;

    // Update planets & all orbiting moons
    for (const entry of planetEntries) {
      const p = entry.data;
      const ang = simTime * p.speed + p.order * 0.9;
      entry.holder.position.set(Math.cos(ang) * p.orbit, 0, Math.sin(ang) * p.orbit);
      entry.body.rotation.y = simTime * (p.id === 'jupiter' ? 1.8 : 1.1);
      for (const mp of entry.moonPivots) {
        mp.pivot.rotation.y = mp.offset + simTime * mp.speed;
      }
    }

    if (selectionHalo.parent) {
      selectionHalo.rotation.z = motion.matches ? 0 : tick * 1.1;
    }

    try {
      renderer.render(scene, camera);
    } catch (_) {
      if (onFallback) onFallback('render-error');
    }
  }

  function pickAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    let best = null;
    let bestDist = Infinity;
    for (const entry of planetEntries) {
      entry.holder.getWorldPosition(proj);
      proj.project(camera);
      const sx = (proj.x * 0.5 + 0.5) * rect.width;
      const sy = (-proj.y * 0.5 + 0.5) * rect.height;
      const screenR = Math.max(20, entry.radius * (rect.height / (camera.top - camera.bottom)) * 1.45);
      const d = Math.hypot(px - sx, py - sy);
      if (d <= screenR && d < bestDist) {
        bestDist = d;
        best = entry.data.id;
      }
    }
    return best;
  }

  on(canvas, 'pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw, pitch, moved: false };
  });

  on(canvas, 'pointermove', e => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > 6) drag.moved = true;
    if (drag.moved) {
      yaw = drag.yaw + dx * 0.008;
      pitch = Math.max(0.14, Math.min(1.45, drag.pitch + dy * 0.007));
      renderFrame(simTime, tick);
    }
  });

  on(canvas, 'pointerup', e => {
    if (!drag || drag.id !== e.pointerId) return;
    const wasTap = !drag.moved;
    drag = null;
    if (wasTap) {
      const hitId = pickAt(e.clientX, e.clientY);
      if (hitId) {
        setSelected(hitId);
        if (onSelectPlanet) onSelectPlanet(hitId);
      }
    }
  });

  on(canvas, 'pointercancel', () => { drag = null; });
  on(canvas, 'wheel', e => {
    e.preventDefault();
    zoom = Math.max(0.75, Math.min(1.9, zoom - e.deltaY * 0.001));
    updateCamera();
    renderFrame(simTime, tick);
  }, { passive: false });

  on(canvas, 'webglcontextlost', e => {
    e.preventDefault();
    if (alive && onFallback) onFallback('context-lost');
  });

  resize();

  return {
    render: renderFrame,
    setSelected,
    setActive(flag) {
      active = flag;
      if (active) resize();
    },
    resetView() {
      yaw = 0.25;
      pitch = 0.58;
      zoom = 1;
      updateCamera();
      renderFrame(simTime, tick);
    },
    destroy() {
      if (!alive) return;
      alive = false;
      observer.disconnect();
      listeners.abort();
      disposableGeos.forEach(g => g.dispose());
      disposableMats.forEach(m => m.dispose());
      disposableTexs.forEach(t => t.dispose());
      stars.dispose();
      asteroidBelt.dispose();
      textures.dispose();
      renderer.dispose();
      if (!ctx.isContextLost()) renderer.forceContextLoss();
    }
  };
}

// Shared helper for orbit-controlled cosmic stages (Gerak Bumi & Bulan)
function setupCosmicStage(container, canvas, spanBase, initYaw, initPitch, onFallback) {
  const ctx = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' });
  if (!ctx) {
    if (onFallback) onFallback('webgl2-unavailable');
    return null;
  }
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, context: ctx, alpha: true, antialias: true });
  } catch (_) {
    if (onFallback) onFallback('renderer-error');
    return null;
  }

  const scene = new Scene();
  scene.background = new Color(0x040b1f);
  scene.fog = new Fog(0x040b1f, 900, 1900);
  const camera = new OrthographicCamera(-200, 200, 150, -150, 1, 2200);
  const modest = (navigator.deviceMemory || 4) <= 3 || (navigator.hardwareConcurrency || 4) <= 3;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const on = (el, ev, fn, opt) => el.addEventListener(ev, fn, { signal: listeners.signal, ...opt });
  const textures = createSurfaceTextures(THREE_TEX, 0x3b82f6);

  const root = new Group();
  scene.add(root);

  // Starfield (1 draw call)
  const starCount = modest ? 80 : 140;
  const starGeo = new SphereGeometry(1, 5, 4);
  const starMat = new MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.78 });
  const stars = new InstancedMesh(starGeo, starMat, starCount);
  const dummy = new Object3D();
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const dist = 420 + Math.random() * 380;
    dummy.position.set(
      dist * Math.sin(phi) * Math.cos(theta),
      dist * Math.cos(phi),
      dist * Math.sin(phi) * Math.sin(theta)
    );
    dummy.scale.setScalar(0.8 + Math.random() * 1.4);
    dummy.updateMatrix();
    stars.setMatrixAt(i, dummy.matrix);
  }
  stars.instanceMatrix.needsUpdate = true;
  scene.add(stars);

  let alive = true, active = true, width = 0, height = 0;
  let yaw = initYaw, pitch = initPitch, zoom = 1;
  let drag = null;
  let onDirty = null;

  function updateCamera() {
    if (!width || !height) return;
    const aspect = width / height;
    const span = spanBase / zoom;
    const halfH = aspect >= 1 ? span : span / aspect;
    const halfW = halfH * aspect;
    camera.left = -halfW;
    camera.right = halfW;
    camera.top = halfH;
    camera.bottom = -halfH;
    camera.position.set(0, 0, 750);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }

  function resize() {
    if (!alive) return;
    const rect = container.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    if (!width || !height) return;
    const maxPixels = 720000;
    const dpr = Math.min(window.devicePixelRatio || 1, modest ? 1.3 : 2, Math.sqrt(maxPixels / (width * height)));
    renderer.setSize(Math.floor(width * dpr), Math.floor(height * dpr), false);
    updateCamera();
    if (onDirty) onDirty();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(container);

  on(canvas, 'pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw, pitch };
  });
  on(canvas, 'pointermove', e => {
    if (!drag || drag.id !== e.pointerId) return;
    yaw = drag.yaw + (e.clientX - drag.x) * 0.008;
    pitch = Math.max(-0.9, Math.min(1.35, drag.pitch + (e.clientY - drag.y) * 0.007));
    if (onDirty) onDirty();
  });
  on(canvas, 'pointerup', () => { drag = null; });
  on(canvas, 'pointercancel', () => { drag = null; });
  on(canvas, 'wheel', e => {
    e.preventDefault();
    zoom = Math.max(0.7, Math.min(2.0, zoom - e.deltaY * 0.001));
    updateCamera();
    if (onDirty) onDirty();
  }, { passive: false });
  on(canvas, 'webglcontextlost', e => {
    e.preventDefault();
    if (alive && onFallback) onFallback('context-lost');
  });

  resize();

  return {
    scene, root, camera, renderer, textures, stars, starGeo, starMat, motion,
    isLive: () => alive && active && !document.hidden && width > 0 && height > 0,
    getView: () => ({ yaw, pitch }),
    setActive(flag) { active = flag; if (flag) resize(); },
    setOnDirty(fn) { onDirty = fn; },
    resetView() { yaw = initYaw; pitch = initPitch; zoom = 1; updateCamera(); if (onDirty) onDirty(); },
    destroyBase(geos, mats) {
      if (!alive) return;
      alive = false;
      observer.disconnect();
      listeners.abort();
      geos.forEach(g => g.dispose());
      mats.forEach(m => m.dispose());
      starGeo.dispose();
      starMat.dispose();
      stars.dispose();
      textures.dispose();
      renderer.dispose();
      if (!ctx.isContextLost()) renderer.forceContextLoss();
    }
  };
}

// 3D Earth Rotation & Revolution Stage
export function createEarth3D(container, canvas, opts = {}) {
  const base = setupCosmicStage(container, canvas, 148, 0.25, 0.42, opts.onFallback);
  if (!base) return null;
  const { scene, root, camera, renderer, textures, motion } = base;
  const geos = [], mats = [];
  const keepG = g => (geos.push(g), g);
  const keepM = m => (mats.push(m), m);

  // Subtle ambient + directional sunlight coming from the Sun toward Earth
  scene.add(new HemisphereLight(0x93c5fd, 0x0f172a, 0.42));
  const sunLight = new DirectionalLight(0xfffbeb, 3.0);
  scene.add(sunLight);
  scene.add(sunLight.target);

  // Central Sun
  const sunMesh = new Mesh(keepG(new SphereGeometry(24, 24, 18)), keepM(new MeshBasicMaterial({ color: 0xfef08a })));
  root.add(sunMesh);
  const sunHalo1 = new Mesh(keepG(new SphereGeometry(33, 20, 14)), keepM(new MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.28, depthWrite: false })));
  root.add(sunHalo1);
  const sunHalo2 = new Mesh(keepG(new SphereGeometry(44, 20, 14)), keepM(new MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.12, depthWrite: false })));
  root.add(sunHalo2);

  // Earth orbit track (radius 118)
  const orbitR = 118;
  const orbitRing = new Mesh(keepG(new TorusGeometry(orbitR, 0.9, 6, 96)), keepM(new MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.42 })));
  orbitRing.rotation.x = Math.PI / 2;
  root.add(orbitRing);

  // Tilted Earth group (fixed 23.5° cosmic tilt!)
  const earthPos = new Group();
  root.add(earthPos);
  const tiltGroup = new Group();
  tiltGroup.rotation.z = -23.5 * Math.PI / 180;
  earthPos.add(tiltGroup);

  // Earth rotation axis rod
  const axisRod = new Mesh(
    keepG(new TorusGeometry(1, 0.01, 4, 4)),
    keepM(new MeshBasicMaterial({ color: 0x94a3b8 }))
  );
  // Use a thin BoxGeometry-like stretched sphere for crisp rod without extra import
  axisRod.geometry.dispose();
  geos.pop();
  const rodGeo = keepG(new SphereGeometry(1, 6, 6));
  axisRod.geometry = rodGeo;
  axisRod.scale.set(0.95, 36, 0.95);
  tiltGroup.add(axisRod);

  // Earth spinning body with procedural World Map (Indonesia aligned to +Z pin!)
  const spinGroup = new Group();
  tiltGroup.add(spinGroup);
  const eRadius = 35;
  const earthMapTex = createEarthMapTexture();
  const earthMesh = new Mesh(
    keepG(new SphereGeometry(eRadius, 36, 24)),
    keepM(gradeMaterial(new MeshLambertMaterial({
      color: 0xffffff,
      map: earthMapTex,
      normalMap: textures.normalMap,
      normalScale: new Vector2(0.28, 0.28)
    }), 'angkasa'))
  );
  spinGroup.add(earthMesh);

  // Atmosphere glow
  const atmo = new Mesh(
    keepG(new SphereGeometry(eRadius + 1.6, 24, 18)),
    keepM(new MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16, depthWrite: false }))
  );
  spinGroup.add(atmo);

  // Amber glowing beacon marking Indonesia on the equator (+Z)
  const pinMat = keepM(new MeshBasicMaterial({ color: 0xf59e0b }));
  const pin = new Mesh(keepG(new SphereGeometry(2.3, 12, 10)), pinMat);
  pin.position.set(0, -1.2, eRadius + 1.8);
  spinGroup.add(pin);
  const pinGlow = new Mesh(keepG(new SphereGeometry(4.2, 12, 10)), keepM(new MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.42, depthWrite: false })));
  pinGlow.position.copy(pin.position);
  spinGroup.add(pinGlow);

  let lastHour = 12, lastMonth = 6, lastTick = 0;

  function renderFrame(earthHour, earthMonth, tick = 0) {
    lastHour = earthHour;
    lastMonth = earthMonth;
    lastTick = tick;
    if (!base.isLive()) return;

    const { yaw, pitch } = base.getView();
    root.rotation.x = pitch;
    root.rotation.y = yaw;

    // Position Earth around the Sun: month 6 (June) on +X so North Pole tilts toward Sun!
    const revAng = ((earthMonth - 6) / 12) * Math.PI * 2;
    const ex = Math.cos(revAng) * orbitR;
    const ez = Math.sin(revAng) * orbitR;
    earthPos.position.set(ex, 0, ez);

    // Light comes from the Sun (origin) to Earth's world position
    const sunWorld = new Vector3(0, 0, 0).applyMatrix4(root.matrixWorld);
    const earthWorld = new Vector3(ex, 0, ez).applyMatrix4(root.matrixWorld);
    sunLight.position.copy(sunWorld);
    sunLight.target.position.copy(earthWorld);
    sunLight.target.updateMatrixWorld();

    // Rotate Earth so hour=12 puts Indonesia beacon (+Z) facing directly toward the Sun!
    const toSunAngle = Math.atan2(-ex, -ez);
    const hourOffset = ((earthHour - 12) / 24) * Math.PI * 2;
    spinGroup.rotation.y = toSunAngle + hourOffset;

    // Gentle Sun corona & pin pulse
    const pulse = motion.matches ? 1 : 1 + 0.04 * Math.sin(tick * 2.5);
    sunHalo1.scale.setScalar(pulse);
    sunHalo2.scale.setScalar(1 + (pulse - 1) * 1.4);
    pinGlow.scale.setScalar(motion.matches ? 1 : 0.9 + 0.25 * Math.sin(tick * 4));

    try { renderer.render(scene, camera); } catch (_) { if (opts.onFallback) opts.onFallback('render-error'); }
  }

  base.setOnDirty(() => renderFrame(lastHour, lastMonth, lastTick));

  return {
    render: renderFrame,
    setActive: base.setActive,
    resetView: base.resetView,
    destroy: () => { earthMapTex.dispose(); base.destroyBase(geos, mats); }
  };
}

// 3D Moon Phases & Eclipses Stage
export function createMoon3D(container, canvas, opts = {}) {
  const base = setupCosmicStage(container, canvas, 132, 0.12, 0.48, opts.onFallback);
  if (!base) return null;
  const { scene, root, camera, renderer, textures, motion } = base;
  const geos = [], mats = [];
  const keepG = g => (geos.push(g), g);
  const keepM = m => (mats.push(m), m);

  // Sunlight from the far LEFT (-X) shining toward +X
  scene.add(new HemisphereLight(0x93c5fd, 0x091124, 0.28));
  const sunLight = new DirectionalLight(0xfffbeb, 3.2);
  sunLight.position.set(-400, 30, 60);
  scene.add(sunLight);

  // Sun glowing edge indicator on the left
  const sunOrb = new Mesh(keepG(new SphereGeometry(36, 22, 16)), keepM(new MeshBasicMaterial({ color: 0xfef08a })));
  sunOrb.position.set(-220, 0, 0);
  root.add(sunOrb);
  const sunGlow = new Mesh(keepG(new SphereGeometry(54, 20, 14)), keepM(new MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.2, depthWrite: false })));
  sunGlow.position.copy(sunOrb.position);
  root.add(sunGlow);

  // Central Earth with procedural World Map
  const earthRadius = 38;
  const earthGroup = new Group();
  root.add(earthGroup);
  const earthMapTex = createEarthMapTexture();
  const earthMesh = new Mesh(
    keepG(new SphereGeometry(earthRadius, 36, 24)),
    keepM(gradeMaterial(new MeshLambertMaterial({
      color: 0xffffff,
      map: earthMapTex,
      normalMap: textures.normalMap,
      normalScale: new Vector2(0.28, 0.28)
    }), 'angkasa'))
  );
  earthGroup.add(earthMesh);

  // Earth shadow cone (umbra) pointing right (+X)
  const umbraGeo = keepG(new SphereGeometry(earthRadius * 0.92, 16, 12));
  const umbraMat = keepM(new MeshBasicMaterial({ color: 0x020617, transparent: true, opacity: 0.42, depthWrite: false }));
  const umbra = new Mesh(umbraGeo, umbraMat);
  umbra.scale.set(3.2, 0.88, 0.88);
  umbra.position.set(earthRadius + 62, 0, 0);
  root.add(umbra);

  // Solar eclipse shadow spot projected on Earth's sunlit left face (shown near 0°/360°)
  const spotMat = keepM(new MeshBasicMaterial({ color: 0x020617, transparent: true, opacity: 0.85 }));
  const eclipseSpot = new Mesh(keepG(new SphereGeometry(9.5, 16, 12)), spotMat);
  eclipseSpot.position.set(-earthRadius + 1.5, 0, 0);
  eclipseSpot.scale.set(0.35, 1, 1);
  eclipseSpot.visible = false;
  earthGroup.add(eclipseSpot);

  // Moon orbit track (radius 92)
  const moonOrbitR = 92;
  const orbitRing = new Mesh(keepG(new TorusGeometry(moonOrbitR, 0.85, 6, 96)), keepM(new MeshBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.42 })));
  orbitRing.rotation.x = Math.PI / 2;
  root.add(orbitRing);

  // Moon sphere
  const moonMat = keepM(gradeMaterial(new MeshLambertMaterial({
    color: 0xe2e8f0,
    map: textures.map,
    normalMap: textures.normalMap,
    normalScale: new Vector2(1.05, 1.05)
  }), 'angkasa'));
  const moonMesh = new Mesh(keepG(new SphereGeometry(16.5, 24, 18)), moonMat);
  root.add(moonMesh);

  let lastAngle = 180, lastTick = 0;

  function renderFrame(moonAngleDeg, tick = 0) {
    lastAngle = moonAngleDeg;
    lastTick = tick;
    if (!base.isLive()) return;

    const { yaw, pitch } = base.getView();
    root.rotation.x = pitch;
    root.rotation.y = yaw;

    // 0° = between Sun (-X) and Earth (0,0,0), 180° = behind Earth (+X, lunar eclipse!)
    const rad = moonAngleDeg * Math.PI / 180;
    const mx = -Math.cos(rad) * moonOrbitR;
    const mz = Math.sin(rad) * moonOrbitR;
    moonMesh.position.set(mx, 0, mz);
    moonMesh.rotation.y = rad;

    // Lunar eclipse (blood moon tint near 180°)
    const distLunar = Math.abs(moonAngleDeg - 180);
    if (distLunar <= 14) {
      const f = 1 - distLunar / 14;
      moonMat.color.setRGB(0.89 - f * 0.14, 0.89 - f * 0.56, 0.94 - f * 0.68);
    } else {
      moonMat.color.setHex(0xe2e8f0);
    }

    // Solar eclipse (shadow spot on Earth near 0°/360°)
    const distSolar = Math.min(moonAngleDeg, 360 - moonAngleDeg);
    eclipseSpot.visible = distSolar <= 14;

    if (!motion.matches) {
      earthMesh.rotation.y = tick * 0.25;
      sunGlow.scale.setScalar(1 + 0.04 * Math.sin(tick * 2.2));
    }

    try { renderer.render(scene, camera); } catch (_) { if (opts.onFallback) opts.onFallback('render-error'); }
  }

  base.setOnDirty(() => renderFrame(lastAngle, lastTick));

  return {
    render: renderFrame,
    setActive: base.setActive,
    resetView: base.resetView,
    destroy: () => { earthMapTex.dispose(); base.destroyBase(geos, mats); }
  };
}
