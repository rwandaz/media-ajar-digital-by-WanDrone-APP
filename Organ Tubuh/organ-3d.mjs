// Realistic Clinical 3D Organ Viewer (GLTFLoader + OrbitControls + CC-BY NIH 3D Models)
// - Pernapasan: real lungs.glb + continuous sculpted muscular diaphragm dome (outer rim anchored, flattens on inhale)
// - Pencernaan: real liver/stomach/small/large intestine .glb + esophagus tube; organs turn semi-transparent while food bolus travels INSIDE!
// - Peredaran Darah: real 14-mesh heart.glb (color-coded 4 chambers + 4 pearl valves!) + Paru-Paru + Seluruh Tubuh + animated O₂/CO₂ double-circulation tubes + cholesterol plaques!

export async function createOrgan3D(container, callbacks = {}) {
  const THREE = await import('three');
  const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
  const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');
  const { RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js');

  const canvas = document.createElement('canvas');
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.style.touchAction = 'none';
  container.innerHTML = '';
  container.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(1.05, 0.35, 7.6);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 2.6;
  controls.maxDistance = 12.5;
  controls.target.set(0, -0.05, 0);
  controls.update();

  scene.add(new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.0));
  const key = new THREE.DirectionalLight(0xfffaf2, 1.85);
  key.position.set(5, 8, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(512, 512);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xe0f2fe, 0.85);
  fill.position.set(-6, 2, 5);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 0.72);
  rim.position.set(-2, 4, -7);
  scene.add(rim);

  const loader = new GLTFLoader();
  const groupNapas = new THREE.Group();
  const groupCerna = new THREE.Group();
  const groupDarah = new THREE.Group();
  scene.add(groupNapas, groupCerna, groupDarah);
  groupCerna.visible = false;
  groupDarah.visible = false;

  const lungMaterials = [];
  const smokeTint = new THREE.Color(0x525866);
  const digestMaterials = [];

  function loadGLB(url) {
    return new Promise((resolve, reject) => loader.load(url, g => resolve(g.scene), undefined, reject));
  }

  function normalizeModel(obj, targetSize = 3.0) {
    const box = new THREE.Box3().setFromObject(obj);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = targetSize / maxDim;
    obj.position.sub(center).multiplyScalar(scale);
    obj.scale.setScalar(scale);
    obj.traverse(ch => { if (ch.isMesh) { ch.castShadow = true; ch.receiveShadow = true; } });
    const wrap = new THREE.Group();
    wrap.add(obj);
    return wrap;
  }

  function makeOrganicMat(obj, hex, roughness = 0.36, collectDigest = false) {
    obj.traverse(ch => {
      if (!ch.isMesh) return;
      const m = new THREE.MeshStandardMaterial({
        color: new THREE.Color(hex),
        roughness,
        metalness: 0.04,
        transparent: false,
        opacity: 1
      });
      ch.material = m;
      if (collectDigest) digestMaterials.push(m);
    });
  }

  // =========================================================================
  // 1. PERNAPASAN: Sculpted Continuous Musculotendinous Diaphragm Sheet
  //    Outer rim stays strictly anchored under both lung bases while the
  //    central dome apex flattens downward on INHALE and rises on EXHALE.
  // =========================================================================
  const diaGeo = new THREE.PlaneGeometry(3.2, 1.8, 44, 24);
  diaGeo.rotateX(-Math.PI / 2);
  const diaBasePos = diaGeo.attributes.position.array.slice();
  const diaMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.48,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  // Round the diaphragm sheet outer contour into a smooth anatomical oval (not a square mat!)
  for (let i = 0; i < diaGeo.attributes.position.count; i++) {
    const x = diaBasePos[i * 3];
    const z = diaBasePos[i * 3 + 2];
    const rx = x / 1.56;
    const rz = z / 0.86;
    const len = Math.hypot(rx, rz);
    if (len > 1) {
      diaBasePos[i * 3] = (rx / len) * 1.56;
      diaBasePos[i * 3 + 2] = (rz / len) * 0.86;
      diaGeo.attributes.position.setX(i, diaBasePos[i * 3]);
      diaGeo.attributes.position.setZ(i, diaBasePos[i * 3 + 2]);
    }
  }
  const diaColors = new Float32Array(diaGeo.attributes.position.count * 3);
  const colMuscle = new THREE.Color(0xb93c28);
  const colTendon = new THREE.Color(0xe5e7eb);
  for (let i = 0; i < diaGeo.attributes.position.count; i++) {
    const x = diaBasePos[i * 3];
    const z = diaBasePos[i * 3 + 2];
    const tendonMix = Math.exp(-(x * x * 4.2 + z * z * 8.5));
    const c = colMuscle.clone().lerp(colTendon, tendonMix * 0.85);
    diaColors[i * 3] = c.r; diaColors[i * 3 + 1] = c.g; diaColors[i * 3 + 2] = c.b;
  }
  diaGeo.setAttribute('color', new THREE.BufferAttribute(diaColors, 3));
  const diaSheet = new THREE.Mesh(diaGeo, diaMat);
  diaSheet.position.set(0, -1.16, 0.04);
  groupNapas.add(diaSheet);

  function updateDiaphragmShape(expand) {
    // expand: 0 = exhaled (tall dual-dome arch), 1 = inhaled (flattened downward)
    const pos = diaGeo.attributes.position;
    const flatten = 1.0 - expand * 0.72; // flattens cleanly from 100% down to 28% height!
    for (let i = 0; i < pos.count; i++) {
      const x = diaBasePos[i * 3];
      const z = diaBasePos[i * 3 + 2];
      // Oval rim mask: strictly 0 along the outer rib border so edges stay ANCHORED!
      const r2 = (x / 1.56) ** 2 + (z / 0.86) ** 2;
      const mask = Math.max(0, 1 - r2);
      // Right hemidiaphragm (viewer-left, x<0) slightly higher than left for the liver!
      const rBump = Math.exp(-(((x + 0.62) ** 2) * 1.9 + (z ** 2) * 2.8)) * 0.44;
      const lBump = Math.exp(-(((x - 0.62) ** 2) * 1.9 + (z ** 2) * 2.8)) * 0.36;
      const y = mask * (rBump + lBump) * flatten - (mask * 0.14 * expand);
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
    diaGeo.computeVertexNormals();
  }
  updateDiaphragmShape(0);

  // Air particles (O2 / CO2 / smoke)
  const airGeo = new THREE.SphereGeometry(0.055, 12, 10);
  const airMatIn = new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0284c7, emissiveIntensity: 0.35 });
  const airMatOut = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.3 });
  const airMatSmoke = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 });
  const airParticles = Array.from({ length: 12 }, (_, i) => {
    const m = new THREE.Mesh(airGeo, airMatIn);
    groupNapas.add(m);
    return { mesh: m, t: i / 12, side: i % 2 === 0 ? -1 : 1 };
  });

  // =========================================================================
  // 2. PEREDARAN DARAH: Full Double Circulation + Color-Coded 4-Chamber Heart
  //    Paru-Paru (atas) ↔ Jantung 4 Ruang + 4 Katup (tengah) ↔ Seluruh Tubuh (bawah)
  // =========================================================================
  const matArtery = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.32, metalness: 0.04 });
  const matVein = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.34, metalness: 0.04 });
  const matPlaque = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45 });

  // Double circulation spline curves (anatomical: viewer-LEFT = CO2 blue, viewer-RIGHT = O2 red)
  const cBodyToHeart = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.35, -1.95, 0.0),
    new THREE.Vector3(-1.35, -1.45, 0.08),
    new THREE.Vector3(-1.45, -0.35, 0.1),
    new THREE.Vector3(-0.55, 0.25, 0.05)
  ]);
  const cHeartToPulm = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.38, 0.42, 0.05),
    new THREE.Vector3(-1.05, 1.05, 0.08),
    new THREE.Vector3(-1.05, 1.62, 0.0)
  ]);
  const cPulmToHeart = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.05, 1.62, 0.0),
    new THREE.Vector3(1.05, 1.05, 0.08),
    new THREE.Vector3(0.38, 0.42, 0.05)
  ]);
  const cHeartToBody = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.55, 0.25, 0.05),
    new THREE.Vector3(1.45, -0.35, 0.1),
    new THREE.Vector3(1.35, -1.45, 0.08),
    new THREE.Vector3(0.35, -1.95, 0.0)
  ]);

  groupDarah.add(
    new THREE.Mesh(new THREE.TubeGeometry(cBodyToHeart, 36, 0.075, 14, false), matVein),
    new THREE.Mesh(new THREE.TubeGeometry(cHeartToPulm, 28, 0.075, 14, false), matVein),
    new THREE.Mesh(new THREE.TubeGeometry(cPulmToHeart, 28, 0.075, 14, false), matArtery),
    new THREE.Mesh(new THREE.TubeGeometry(cHeartToBody, 36, 0.075, 14, false), matArtery)
  );

  // Upper Lungs reference pair (mini sculpted lobes flanking airway)
  const miniLungMat = new THREE.MeshStandardMaterial({ color: 0xf4a0ae, roughness: 0.42 });
  const miniL = new THREE.Mesh(new THREE.SphereGeometry(0.46, 26, 20), miniLungMat);
  miniL.scale.set(0.95, 1.15, 0.65); miniL.position.set(-1.05, 1.72, -0.05);
  const miniR = new THREE.Mesh(new THREE.SphereGeometry(0.44, 26, 20), miniLungMat);
  miniR.scale.set(0.88, 1.18, 0.65); miniR.position.set(1.05, 1.72, -0.05);
  groupDarah.add(miniL, miniR);

  // Lower Body Tissues node
  const bodyNode = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.32, 0.9, 12, 24),
    new THREE.MeshStandardMaterial({ color: 0x0e3f82, roughness: 0.38 })
  );
  bodyNode.rotation.z = Math.PI / 2;
  bodyNode.position.set(0, -1.98, 0);
  groupDarah.add(bodyNode);

  // Animated biconcave blood cells (RBCs) along all 4 curves
  const rbcGeo = new THREE.TorusGeometry(0.085, 0.036, 12, 24);
  const bloodCells = [];
  [[cBodyToHeart, matVein], [cHeartToPulm, matVein], [cPulmToHeart, matArtery], [cHeartToBody, matArtery]].forEach(([curve, mat]) => {
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(rbcGeo, mat);
      groupDarah.add(m);
      bloodCells.push({ mesh: m, curve, t: i / 4 });
    }
  });

  // Cholesterol plaque deposits (shown when toggle = "Berlemak")
  const plaqueGroup = new THREE.Group();
  [
    cHeartToBody.getPointAt(0.42),
    cHeartToBody.getPointAt(0.68),
    cBodyToHeart.getPointAt(0.48)
  ].forEach(p => {
    const pl = new THREE.Mesh(new THREE.SphereGeometry(0.145, 18, 14), matPlaque);
    pl.position.copy(p);
    plaqueGroup.add(pl);
  });
  plaqueGroup.visible = false;
  groupDarah.add(plaqueGroup);

  // =========================================================================
  // 3. PENCERNAAN: Exact Connected Esophagus + Bolus Path INSIDE Organs
  // =========================================================================
  const digestCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.08, 1.95, 0.12),   // Kerongkongan atas
    new THREE.Vector3(0.14, 1.28, 0.1),    // Kerongkongan bawah
    new THREE.Vector3(0.45, 0.72, 0.14),   // Lambung cardia/fundus
    new THREE.Vector3(0.68, 0.35, 0.16),   // Lambung body
    new THREE.Vector3(0.32, 0.18, 0.12),   // Pylorus -> duodenum
    new THREE.Vector3(-0.08, -0.35, 0.14), // Jejunum
    new THREE.Vector3(0.28, -0.68, 0.14),  // Ileum loop 1
    new THREE.Vector3(-0.28, -0.95, 0.14), // Ileum loop 2
    new THREE.Vector3(-0.78, -1.12, -0.05),// Cecum (viewer-left lower)
    new THREE.Vector3(-0.78, -0.25, -0.05),// Ascending colon
    new THREE.Vector3(0.0, -0.1, -0.02),   // Transverse colon
    new THREE.Vector3(0.76, -0.28, -0.05), // Descending colon
    new THREE.Vector3(0.68, -1.18, -0.05), // Sigmoid colon
    new THREE.Vector3(0.04, -1.48, -0.08)  // Rectum
  ]);

  const esophCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.08, 1.95, 0.12),
    new THREE.Vector3(0.14, 1.24, 0.1),
    new THREE.Vector3(0.46, 0.6, 0.12)
  ]);
  const esophMat = new THREE.MeshStandardMaterial({ color: 0xea938d, roughness: 0.42, transparent: false, opacity: 1 });
  digestMaterials.push(esophMat);
  const esophMesh = new THREE.Mesh(new THREE.TubeGeometry(esophCurve, 24, 0.1, 14, false), esophMat);
  groupCerna.add(esophMesh);

  // Lazy loaders
  const loaded = { napas: false, cerna: false, darah: false };
  const loadingNow = { napas: false, cerna: false, darah: false };
  let lungPivot = null;
  let stomachRef = null;
  let heartPivot = null;
  let bolusOrb = null;

  const notifyLoading = (flag, label) => callbacks.onLoading && callbacks.onLoading(flag, label);

  async function ensureNapas() {
    if (loaded.napas || loadingNow.napas) return;
    loadingNow.napas = true;
    notifyLoading(true, 'Memuat model 3D Paru-Paru klinis...');
    try {
      const lungs = await loadGLB('./models/lungs.glb');
      lungs.traverse(ch => {
        if (ch.isMesh && ch.material) {
          (Array.isArray(ch.material) ? ch.material : [ch.material]).forEach(m => {
            lungMaterials.push({ mat: m, origColor: m.color ? m.color.clone() : new THREE.Color(0xe88c99) });
          });
        }
      });
      lungPivot = normalizeModel(lungs, 2.7);
      lungPivot.position.set(0, 0.28, 0);
      groupNapas.add(lungPivot);
      loaded.napas = true;
    } catch (e) {
      if (callbacks.onError) callbacks.onError(e);
    } finally {
      loadingNow.napas = false;
      notifyLoading(false, '');
    }
  }

  async function ensureCerna() {
    if (loaded.cerna || loadingNow.cerna) return;
    loadingNow.cerna = true;
    notifyLoading(true, 'Memuat model 3D Hati, Lambung & Usus klinis...');
    try {
      const [liverRaw, stomachRaw, smallRaw, largeRaw] = await Promise.all([
        loadGLB('./models/liver.glb'),
        loadGLB('./models/stomach.glb'),
        loadGLB('./models/small_intestine.glb'),
        loadGLB('./models/large_intestine.glb')
      ]);
      makeOrganicMat(liverRaw, 0x7c1d1d, 0.34, true);
      makeOrganicMat(stomachRaw, 0xd97336, 0.38, true);
      makeOrganicMat(smallRaw, 0xe59f47, 0.42, true);
      makeOrganicMat(largeRaw, 0x2a7d50, 0.44, true);

      const liver = normalizeModel(liverRaw, 1.68);
      liver.position.set(-0.62, 0.72, 0.14);

      const stomach = normalizeModel(stomachRaw, 1.38);
      stomach.position.set(0.56, 0.56, 0.12);
      stomachRef = stomach;

      const small = normalizeModel(smallRaw, 1.48);
      small.position.set(0.0, -0.78, 0.12);

      const large = normalizeModel(largeRaw, 2.18);
      large.position.set(0.0, -0.72, -0.08);

      groupCerna.add(large, small, liver, stomach);

      bolusOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 22, 18),
        new THREE.MeshStandardMaterial({ color: 0x84cc16, emissive: 0x65a30d, emissiveIntensity: 0.75, roughness: 0.2 })
      );
      bolusOrb.renderOrder = 10;
      groupCerna.add(bolusOrb);
      loaded.cerna = true;
    } catch (e) {
      if (callbacks.onError) callbacks.onError(e);
    } finally {
      loadingNow.cerna = false;
      notifyLoading(false, '');
    }
  }

  async function ensureDarah() {
    if (loaded.darah || loadingNow.darah) return;
    loadingNow.darah = true;
    notifyLoading(true, 'Memuat model 3D Jantung 4 Ruang klinis...');
    try {
      const heartRaw = await loadGLB('./models/heart.glb');
      // Accurate per-chamber & per-valve clinical color coding matching exact NIH 3D node names!
      heartRaw.traverse(ch => {
        if (!ch.isMesh) return;
        const nm = (ch.name || '').toLowerCase();
        if (nm.includes('valve')) {
          ch.material = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28, metalness: 0.05 });
        } else if (nm.includes('right_cardiac_atrium') || nm.includes('right_ventricle')) {
          ch.material = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.36, metalness: 0.04 });
        } else if (nm.includes('left_cardiac_atrium') || nm.includes('left_ventricle')) {
          ch.material = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.32, metalness: 0.04 });
        } else if (nm.includes('septum')) {
          ch.material = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.44, metalness: 0.02 });
        } else {
          ch.material = new THREE.MeshStandardMaterial({ color: 0xbe123c, roughness: 0.36, metalness: 0.04 });
        }
      });
      heartPivot = normalizeModel(heartRaw, 1.95);
      heartPivot.position.set(0, 0.06, 0.08);
      groupDarah.add(heartPivot);
      loaded.darah = true;
    } catch (e) {
      if (callbacks.onError) callbacks.onError(e);
    } finally {
      loadingNow.darah = false;
      notifyLoading(false, '');
    }
  }

  function updateSize() {
    const w = Math.max(100, container.clientWidth);
    const h = Math.max(100, container.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const maxPx = 920000;
    const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(maxPx / (w * h)));
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
  }
  const ro = new ResizeObserver(updateSize);
  ro.observe(container);
  updateSize();

  const onLost = (e) => { e.preventDefault(); if (callbacks.onContextLost) callbacks.onContextLost(); };
  canvas.addEventListener('webglcontextlost', onLost);

  ensureNapas();

  let destroyed = false;
  let lastTab = '';

  function update(st) {
    if (destroyed) return;
    const tab = st.tab === 'misi' ? 'napas' : st.tab;
    if (tab !== lastTab) {
      lastTab = tab;
      groupNapas.visible = tab === 'napas';
      groupCerna.visible = tab === 'cerna';
      groupDarah.visible = tab === 'darah';
      if (tab === 'napas') ensureNapas();
      else if (tab === 'cerna') ensureCerna();
      else if (tab === 'darah') ensureDarah();
    }

    // 1. Pernapasan: real lung breathing + anchored continuous diaphragm sheet!
    const e = st.expand ?? 0.5;
    if (lungPivot) {
      lungPivot.scale.set(0.95 + e * 0.08, 0.94 + e * 0.11, 0.95 + e * 0.08);
    }
    updateDiaphragmShape(e);
    lungMaterials.forEach(({ mat, origColor }) => {
      if (mat.color) mat.color.lerp(st.airQuality === 'clean' ? origColor : smokeTint, 0.12);
    });
    const dir = st.inhaling ? 1 : -1;
    airParticles.forEach(p => {
      p.t = (p.t + 0.011 * dir + 1) % 1;
      const spread = p.t > 0.48 ? (p.t - 0.48) * 1.3 * p.side : 0;
      p.mesh.position.set(spread, 1.85 - p.t * 2.25, 0.25);
      p.mesh.material = st.airQuality === 'clean' ? (st.inhaling ? airMatIn : airMatOut) : airMatSmoke;
    });

    // 2. Pencernaan: organs smoothly become SEMI-TRANSPARENT while food travels INSIDE!
    const p = Math.max(0, Math.min(1, st.digestProgress || 0));
    const activeEating = p > 0.01 && p < 0.99;
    const targetOpacity = activeEating ? 0.42 : 1.0;
    digestMaterials.forEach(m => {
      const next = m.opacity + (targetOpacity - m.opacity) * 0.14;
      m.opacity = next;
      m.transparent = next < 0.99;
      m.depthWrite = next >= 0.95;
    });
    if (bolusOrb) {
      bolusOrb.position.copy(digestCurve.getPointAt(p));
      bolusOrb.material.color.set(st.foodColor || '#84cc16');
      bolusOrb.scale.setScalar(p > 0.72 ? 0.78 : 1.05);
    }
    if (stomachRef) {
      const ch = (p > 0.14 && p < 0.34) ? 1 + Math.sin(performance.now() * 0.012) * 0.045 : 1;
      stomachRef.scale.set(ch, 2 - ch, ch);
    }

    // 3. Peredaran Darah: complete Paru ↔ Jantung ↔ Tubuh loop + blood cells + plaques
    if (heartPivot) heartPivot.scale.setScalar(st.heartBeat || 1);
    plaqueGroup.visible = !st.vesselHealthy;
    const spd = (st.bpm / 60) * (st.vesselHealthy ? 0.0085 : 0.0038);
    bloodCells.forEach(c => {
      c.t = (c.t + spd) % 1;
      c.mesh.position.copy(c.curve.getPointAt(c.t));
      c.mesh.rotation.x += 0.06;
      c.mesh.rotation.y += 0.04;
    });

    controls.update();
    renderer.render(scene, camera);
  }

  return {
    update,
    resetView() {
      camera.position.set(1.05, 0.35, 7.6);
      controls.target.set(0, -0.05, 0);
      controls.update();
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      ro.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
      controls.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (canvas.isConnected) renderer.forceContextLoss?.();
    }
  };
}
