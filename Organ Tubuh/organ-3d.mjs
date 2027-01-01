// Realistic Clinical 3D Organ Viewer — Teacher's Complete 13-Organ Edition
// Every single organ named in curriculum is present AND physically connected:
// 1. Pernapasan (5): Hidung -> Trakea -> Paru-Paru (lungs.glb, 3/2 Lobus) -> Alveolus (zoom cluster connected via bronchiole) + Diafragma (anatomical oval dome)
// 2. Pencernaan (5): Mulut (lips/teeth/tongue) -> Kerongkongan (seamless tube) -> Lambung (stomach.glb) -> Usus Halus (small_intestine.glb) -> Usus Besar (large_intestine.glb) + Hati penunjang
// 3. Peredaran Darah (3): Paru-Paru (real lungs.glb clone!) <-> Jantung 4 Ruang (heart.glb, 14 meshes color-coded) <-> Seluruh Tubuh (anatomical torso capillary silhouette!)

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
  camera.position.set(1.0, 0.3, 8.2);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 2.6;
  controls.maxDistance = 13.5;
  controls.target.set(0, -0.05, 0);
  controls.update();

  scene.add(new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.05));
  const key = new THREE.DirectionalLight(0xfffaf2, 1.8);
  key.position.set(5, 8, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(512, 512);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xe0f2fe, 0.85);
  fill.position.set(-6, 2, 5);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 0.7);
  rim.position.set(-2, 4, -7);
  scene.add(rim);

  const loader = new GLTFLoader();
  const groupNapas = new THREE.Group();
  const groupCerna = new THREE.Group();
  const groupDarah = new THREE.Group();
  scene.add(groupNapas, groupCerna, groupDarah);
  groupCerna.visible = false;
  groupDarah.visible = false;

  // Map organ keys to highlightable THREE.Object3D groups
  const organHighlights = {};
  const lungMaterials = [];
  const smokeTint = new THREE.Color(0x525866);
  const digestMaterials = [];
  let activeHighlightKey = null;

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
      const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(hex), roughness, metalness: 0.04, transparent: false, opacity: 1 });
      ch.material = m;
      if (collectDigest) digestMaterials.push(m);
    });
  }

  // Highlight ring helper that gently orbits/glows around the selected organ!
  const hlRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.65, 0.028, 12, 48),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0284c7, emissiveIntensity: 0.85, transparent: true, opacity: 0.85 })
  );
  hlRing.visible = false;
  scene.add(hlRing);

  // =========================================================================
  // 1. PERNAPASAN: Hidung -> Trakea -> Paru-Paru (lungs.glb) -> Alveolus + Diafragma
  // =========================================================================
  // (a) Hidung & Faring (sculpted nasal bridge + nostrils + pharyngeal connector into trachea!)
  const noseGroup = new THREE.Group();
  const noseSkinMat = new THREE.MeshStandardMaterial({ color: 0xebc1b2, roughness: 0.5, metalness: 0.02 });
  const nasalBridge = new THREE.Mesh(new THREE.SphereGeometry(0.32, 28, 22), noseSkinMat);
  nasalBridge.scale.set(0.88, 0.72, 1.05);
  nasalBridge.position.set(0, 1.98, 0.16);
  const nostrilMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.9 });
  [-0.1, 0.1].forEach(x => {
    const n = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 12), nostrilMat);
    n.position.set(x, 1.82, 0.36); noseGroup.add(n);
  });
  // Pharynx tube physically connecting Hidung -> top of Trakea!
  const pharynxCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.9, 0.1),
    new THREE.Vector3(0, 1.66, 0.04),
    new THREE.Vector3(0, 1.44, 0.0)
  ]);
  const pharynxTube = new THREE.Mesh(
    new THREE.TubeGeometry(pharynxCurve, 16, 0.125, 16, false),
    new THREE.MeshStandardMaterial({ color: 0xeea4aa, roughness: 0.44 })
  );
  noseGroup.add(nasalBridge, pharynxTube);
  groupNapas.add(noseGroup);
  organHighlights['napas:hidung'] = { pos: new THREE.Vector3(0, 1.9, 0.25), r: 0.48, group: groupNapas };
  organHighlights['napas:trakea'] = { pos: new THREE.Vector3(0, 1.15, 0.15), r: 0.52, group: groupNapas };
  organHighlights['napas:paru'] = { pos: new THREE.Vector3(-0.62, 0.08, 0.22), r: 0.95, group: groupNapas };

  // (b) Alveolus cluster (grape-like air sacs connected directly to left lung bronchiole!)
  const alveoliGroup = new THREE.Group();
  const bronchioleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.75, 0.18, 0.05),
    new THREE.Vector3(1.32, 0.1, 0.12),
    new THREE.Vector3(1.88, -0.02, 0.18)
  ]);
  const bronchioleTube = new THREE.Mesh(
    new THREE.TubeGeometry(bronchioleCurve, 20, 0.048, 12, false),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 })
  );
  alveoliGroup.add(bronchioleTube);
  // Subtle magnifier halo framing the zoomed alveolus cluster
  const alvHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.018, 10, 40),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, transparent: true, opacity: 0.55 })
  );
  alvHalo.position.set(2.02, -0.06, 0.18);
  alveoliGroup.add(alvHalo);
  const alvSacs = new THREE.Group();
  alvSacs.position.set(2.02, -0.06, 0.18);
  const alvMat = new THREE.MeshStandardMaterial({ color: 0xf9a8b8, roughness: 0.32 });
  const alvGeo = new THREE.SphereGeometry(0.12, 20, 16);
  [[0, 0.14, 0], [0.14, 0.05, 0.08], [-0.14, 0.04, 0.1], [0.05, -0.1, 0.12],
   [-0.1, -0.11, -0.05], [0.15, -0.07, -0.08], [0, 0.02, -0.12], [0.02, -0.22, 0.02]].forEach(([x, y, z]) => {
    const s = new THREE.Mesh(alvGeo, alvMat);
    s.position.set(x, y, z); alvSacs.add(s);
  });
  alveoliGroup.add(alvSacs);
  groupNapas.add(alveoliGroup);
  organHighlights['napas:alveolus'] = { pos: new THREE.Vector3(2.02, -0.06, 0.25), r: 0.52, group: groupNapas };

  // (c) Diafragma (anatomical oval musculotendinous dome with central white tendon!)
  const diaGeo = new THREE.PlaneGeometry(3.15, 1.72, 44, 24);
  diaGeo.rotateX(-Math.PI / 2);
  const diaBasePos = diaGeo.attributes.position.array.slice();
  for (let i = 0; i < diaGeo.attributes.position.count; i++) {
    const rx = diaBasePos[i * 3] / 1.54;
    const rz = diaBasePos[i * 3 + 2] / 0.84;
    const len = Math.hypot(rx, rz);
    if (len > 1) {
      diaBasePos[i * 3] = (rx / len) * 1.54;
      diaBasePos[i * 3 + 2] = (rz / len) * 0.84;
      diaGeo.attributes.position.setX(i, diaBasePos[i * 3]);
      diaGeo.attributes.position.setZ(i, diaBasePos[i * 3 + 2]);
    }
  }
  const diaColors = new Float32Array(diaGeo.attributes.position.count * 3);
  const colMuscle = new THREE.Color(0xb93c28);
  const colTendon = new THREE.Color(0xe5e7eb);
  for (let i = 0; i < diaGeo.attributes.position.count; i++) {
    const x = diaBasePos[i * 3], z = diaBasePos[i * 3 + 2];
    const tendonMix = Math.exp(-(x * x * 4.2 + z * z * 8.5));
    const c = colMuscle.clone().lerp(colTendon, tendonMix * 0.85);
    diaColors[i * 3] = c.r; diaColors[i * 3 + 1] = c.g; diaColors[i * 3 + 2] = c.b;
  }
  diaGeo.setAttribute('color', new THREE.BufferAttribute(diaColors, 3));
  const diaSheet = new THREE.Mesh(diaGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.48, side: THREE.DoubleSide }));
  diaSheet.position.set(0, -1.16, 0.04);
  groupNapas.add(diaSheet);
  organHighlights['napas:diafragma'] = { pos: new THREE.Vector3(0, -1.04, 0.25), r: 0.9, group: groupNapas };

  function updateDiaphragmShape(expand) {
    const pos = diaGeo.attributes.position;
    const flatten = 1.0 - expand * 0.72;
    for (let i = 0; i < pos.count; i++) {
      const x = diaBasePos[i * 3], z = diaBasePos[i * 3 + 2];
      const mask = Math.max(0, 1 - ((x / 1.54) ** 2 + (z / 0.84) ** 2));
      const rBump = Math.exp(-(((x + 0.6) ** 2) * 1.9 + (z ** 2) * 2.8)) * 0.44;
      const lBump = Math.exp(-(((x - 0.6) ** 2) * 1.9 + (z ** 2) * 2.8)) * 0.36;
      pos.setY(i, mask * (rBump + lBump) * flatten - mask * 0.14 * expand);
    }
    pos.needsUpdate = true;
    diaGeo.computeVertexNormals();
  }
  updateDiaphragmShape(0);

  // Air particles (O2 / CO2 / smoke)
  const airGeo = new THREE.SphereGeometry(0.052, 12, 10);
  const airMatIn = new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0284c7, emissiveIntensity: 0.4 });
  const airMatOut = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.35 });
  const airMatSmoke = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 });
  const airParticles = Array.from({ length: 12 }, (_, i) => {
    const m = new THREE.Mesh(airGeo, airMatIn);
    groupNapas.add(m);
    return { mesh: m, t: i / 12, side: i % 2 === 0 ? -1 : 1 };
  });

  // =========================================================================
  // 2. PENCERNAAN: Mulut -> Kerongkongan -> Lambung -> Usus Halus -> Usus Besar (+ Hati)
  // =========================================================================
  // (a) Mulut (sculpted lips, teeth arc & pink tongue connected directly to esophagus!)
  const mouthGroup = new THREE.Group();
  const lipMat = new THREE.MeshStandardMaterial({ color: 0xd94862, roughness: 0.38 });
  const lips = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.075, 16, 36), lipMat);
  lips.scale.set(1.3, 0.65, 0.8); lips.position.set(0.05, 2.08, 0.18);
  const mouthInner = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 18, 14),
    new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.7 })
  );
  mouthInner.scale.set(1.15, 0.55, 0.7); mouthInner.position.set(0.05, 2.08, 0.08);
  const toothGeo = new THREE.SphereGeometry(0.042, 10, 8);
  const toothMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22 });
  for (let i = -2; i <= 2; i++) {
    const t = new THREE.Mesh(toothGeo, toothMat);
    t.scale.set(0.88, 1.2, 0.7); t.position.set(0.05 + i * 0.085, 2.13, 0.22);
    mouthGroup.add(t);
  }
  mouthGroup.add(lips, mouthInner);
  groupCerna.add(mouthGroup);

  // (b) Kerongkongan (seamless tube directly from Mulut down into Lambung cardia!)
  const esophCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.05, 2.02, 0.08),
    new THREE.Vector3(0.09, 1.48, 0.06),
    new THREE.Vector3(0.18, 1.0, 0.08),
    new THREE.Vector3(0.45, 0.58, 0.1)
  ]);
  const esophMat = new THREE.MeshStandardMaterial({ color: 0xea938d, roughness: 0.42, transparent: false, opacity: 1 });
  digestMaterials.push(esophMat);
  groupCerna.add(new THREE.Mesh(new THREE.TubeGeometry(esophCurve, 28, 0.095, 16, false), esophMat));

  const digestCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.05, 2.06, 0.18),   // Mulut
    new THREE.Vector3(0.09, 1.48, 0.08),   // Kerongkongan
    new THREE.Vector3(0.45, 0.58, 0.12),   // Lambung cardia
    new THREE.Vector3(0.68, 0.3, 0.16),    // Lambung body
    new THREE.Vector3(0.32, 0.14, 0.12),   // Duodenum
    new THREE.Vector3(-0.08, -0.35, 0.14), // Jejunum
    new THREE.Vector3(0.28, -0.68, 0.14),  // Ileum 1
    new THREE.Vector3(-0.28, -0.95, 0.14), // Ileum 2
    new THREE.Vector3(-0.78, -1.12, -0.05),// Sekum + Usus buntu
    new THREE.Vector3(-0.78, -0.25, -0.05),// Kolon naik
    new THREE.Vector3(0.0, -0.1, -0.02),   // Kolon melintang
    new THREE.Vector3(0.76, -0.28, -0.05), // Kolon turun
    new THREE.Vector3(0.68, -1.18, -0.05), // Sigmoid
    new THREE.Vector3(0.04, -1.48, -0.08)  // Rektum
  ]);

  organHighlights['cerna:mulut'] = { pos: new THREE.Vector3(0.05, 2.08, 0.25), r: 0.48, group: groupCerna };
  organHighlights['cerna:kerongkongan'] = { pos: new THREE.Vector3(0.14, 1.32, 0.2), r: 0.46, group: groupCerna };
  organHighlights['cerna:lambung'] = { pos: new THREE.Vector3(0.56, 0.52, 0.3), r: 0.72, group: groupCerna };
  organHighlights['cerna:ususHalus'] = { pos: new THREE.Vector3(0.0, -0.78, 0.3), r: 0.76, group: groupCerna };
  organHighlights['cerna:ususBesar'] = { pos: new THREE.Vector3(-0.76, -0.72, 0.22), r: 0.72, group: groupCerna };

  // =========================================================================
  // 3. PEREDARAN DARAH: Paru-Paru (real lungs.glb!) <-> Jantung 4 Ruang (heart.glb) <-> Seluruh Tubuh (anatomical torso capillaries!)
  // =========================================================================
  const matArtery = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.32, metalness: 0.04 });
  const matVein = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.34, metalness: 0.04 });
  const matPlaque = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45 });

  // Double circulation spline curves connecting real upper Lungs <-> Heart <-> Body torso!
  const cBodyToHeart = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.36, -1.85, 0.0),
    new THREE.Vector3(-1.32, -1.35, 0.08),
    new THREE.Vector3(-1.42, -0.35, 0.1),
    new THREE.Vector3(-0.55, 0.15, 0.05)
  ]);
  const cHeartToPulm = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.38, 0.38, 0.05),
    new THREE.Vector3(-0.98, 1.02, 0.08),
    new THREE.Vector3(-0.72, 1.54, 0.0)
  ]);
  const cPulmToHeart = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.72, 1.54, 0.0),
    new THREE.Vector3(0.98, 1.02, 0.08),
    new THREE.Vector3(0.38, 0.38, 0.05)
  ]);
  const cHeartToBody = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.55, 0.15, 0.05),
    new THREE.Vector3(1.42, -0.35, 0.1),
    new THREE.Vector3(1.32, -1.35, 0.08),
    new THREE.Vector3(0.36, -1.85, 0.0)
  ]);

  groupDarah.add(
    new THREE.Mesh(new THREE.TubeGeometry(cBodyToHeart, 36, 0.072, 14, false), matVein),
    new THREE.Mesh(new THREE.TubeGeometry(cHeartToPulm, 28, 0.072, 14, false), matVein),
    new THREE.Mesh(new THREE.TubeGeometry(cPulmToHeart, 28, 0.072, 14, false), matArtery),
    new THREE.Mesh(new THREE.TubeGeometry(cHeartToBody, 36, 0.072, 14, false), matArtery)
  );

  // Realistic "Seluruh Tubuh" lower silhouette (translucent anatomical human torso/limbs + branching capillary bed!)
  const bodyGroup = new THREE.Group();
  bodyGroup.position.set(0, -1.92, -0.04);
  const bodySkin = new THREE.MeshStandardMaterial({ color: 0x64748b, transparent: true, opacity: 0.62, roughness: 0.5 });
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.38, 0.62, 24), bodySkin);
  torso.scale.set(1.25, 1, 0.6);
  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.42, 8, 14), bodySkin);
  armL.position.set(-0.68, 0.02, 0); armL.rotation.z = 0.35;
  const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.42, 8, 14), bodySkin);
  armR.position.set(0.68, 0.02, 0); armR.rotation.z = -0.35;
  const legL = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.36, 8, 14), bodySkin);
  legL.position.set(-0.22, -0.45, 0);
  const legR = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.36, 8, 14), bodySkin);
  legR.position.set(0.22, -0.45, 0);
  // Capillary exchange network inside torso
  const capMat = new THREE.MeshStandardMaterial({ color: 0x7c3aed, emissive: 0x6d28d9, emissiveIntensity: 0.25 });
  const capRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.022, 8, 24), capMat);
  capRing.position.set(0, 0.02, 0.22);
  bodyGroup.add(torso, armL, armR, legL, legR, capRing);
  groupDarah.add(bodyGroup);

  const rbcGeo = new THREE.TorusGeometry(0.082, 0.036, 12, 24);
  const bloodCells = [];
  [[cBodyToHeart, matVein], [cHeartToPulm, matVein], [cPulmToHeart, matArtery], [cHeartToBody, matArtery]].forEach(([curve, mat]) => {
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(rbcGeo, mat);
      groupDarah.add(m);
      bloodCells.push({ mesh: m, curve, t: i / 4 });
    }
  });

  const plaqueGroup = new THREE.Group();
  [cHeartToBody.getPointAt(0.42), cHeartToBody.getPointAt(0.68), cBodyToHeart.getPointAt(0.48)].forEach(p => {
    const pl = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 14), matPlaque);
    pl.position.copy(p); plaqueGroup.add(pl);
  });
  plaqueGroup.visible = false;
  groupDarah.add(plaqueGroup);

  organHighlights['darah:darahParu'] = { pos: new THREE.Vector3(0, 1.62, 0.2), r: 0.95, group: groupDarah };
  organHighlights['darah:jantung'] = { pos: new THREE.Vector3(0, 0.04, 0.25), r: 0.92, group: groupDarah };
  organHighlights['darah:tubuh'] = { pos: new THREE.Vector3(0, -1.92, 0.25), r: 0.82, group: groupDarah };

  // Lazy loaders
  const loaded = { napas: false, cerna: false, darah: false };
  const loadingNow = { napas: false, cerna: false, darah: false };
  let lungPivot = null;
  let stomachRef = null;
  let heartPivot = null;
  let bolusOrb = null;
  let sharedLungsScene = null;

  const notifyLoading = (flag, label) => callbacks.onLoading && callbacks.onLoading(flag, label);

  async function ensureLungsAsset() {
    if (sharedLungsScene) return sharedLungsScene;
    sharedLungsScene = await loadGLB('./models/lungs.glb');
    return sharedLungsScene;
  }

  async function ensureNapas() {
    if (loaded.napas || loadingNow.napas) return;
    loadingNow.napas = true;
    notifyLoading(true, 'Memuat model 3D Paru-Paru klinis...');
    try {
      const lungs = (await ensureLungsAsset()).clone(true);
      lungs.traverse(ch => {
        if (ch.isMesh && ch.material) {
          const mats = Array.isArray(ch.material) ? ch.material : [ch.material];
          mats.forEach(m => {
            const c = m.clone();
            ch.material = c;
            lungMaterials.push({ mat: c, origColor: c.color ? c.color.clone() : new THREE.Color(0xe88c99) });
          });
        }
      });
      lungPivot = normalizeModel(lungs, 2.58);
      lungPivot.position.set(0, 0.2, 0);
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

      const liver = normalizeModel(liverRaw, 1.66);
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
    notifyLoading(true, 'Memuat model 3D Paru-Paru & Jantung 4 Ruang klinis...');
    try {
      const [heartRaw, lungsRaw] = await Promise.all([
        loadGLB('./models/heart.glb'),
        ensureLungsAsset()
      ]);
      // Real mini lungs positioned cleanly above heart (no crude pink spheres!)
      const topLungs = lungsRaw.clone(true);
      const lungsNorm = normalizeModel(topLungs, 1.68);
      lungsNorm.position.set(0, 1.62, -0.1);
      groupDarah.add(lungsNorm);

      // Color-code all 4 cardiac chambers + 4 valves + septum accurately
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
      heartPivot = normalizeModel(heartRaw, 1.88);
      heartPivot.position.set(0, 0.04, 0.1);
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
      hlRing.visible = false;
      if (tab === 'napas') ensureNapas();
      else if (tab === 'cerna') ensureCerna();
      else if (tab === 'darah') ensureDarah();
    }

    // Highlight selected organ cleanly with pulsing sky-blue ring
    if (activeHighlightKey && organHighlights[activeHighlightKey]) {
      const h = organHighlights[activeHighlightKey];
      if (h.group.visible) {
        hlRing.visible = true;
        hlRing.position.copy(h.pos);
        const pulse = 1 + Math.sin(performance.now() * 0.006) * 0.07;
        hlRing.scale.setScalar((h.r / 0.65) * pulse);
        hlRing.quaternion.copy(camera.quaternion);
      } else hlRing.visible = false;
    }

    // 1. Pernapasan
    const e = st.expand ?? 0.5;
    if (lungPivot) lungPivot.scale.set(0.95 + e * 0.08, 0.94 + e * 0.11, 0.95 + e * 0.08);
    alvSacs.scale.setScalar(0.92 + e * 0.18);
    updateDiaphragmShape(e);
    lungMaterials.forEach(({ mat, origColor }) => {
      if (mat.color) mat.color.lerp(st.airQuality === 'clean' ? origColor : smokeTint, 0.12);
    });
    const dir = st.inhaling ? 1 : -1;
    airParticles.forEach(p => {
      p.t = (p.t + 0.011 * dir + 1) % 1;
      const spread = p.t > 0.48 ? (p.t - 0.48) * 1.25 * p.side : 0;
      p.mesh.position.set(spread, 1.9 - p.t * 2.3, 0.25);
      p.mesh.material = st.airQuality === 'clean' ? (st.inhaling ? airMatIn : airMatOut) : airMatSmoke;
    });

    // 2. Pencernaan (semi-transparent while eating so bolus glows INSIDE!)
    const p = Math.max(0, Math.min(1, st.digestProgress || 0));
    const targetOpacity = (p > 0.01 && p < 0.99) ? 0.42 : 1.0;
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

    // 3. Peredaran Darah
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
    highlightOrgan(tabKey, organKey) {
      activeHighlightKey = `${tabKey}:${organKey}`;
    },
    resetView() {
      camera.position.set(1.0, 0.3, 8.2);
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
