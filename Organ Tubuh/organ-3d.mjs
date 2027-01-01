// Realistic Clinical 3D Organ Viewer (GLTFLoader + OrbitControls + CC-BY NIH 3D Models)
// Loads real anatomical .glb meshes from ./models/ on demand with smooth breathing,
// lub-dub heartbeat synced to BPM, digestive bolus indicator, and neutral studio lighting.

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
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();

  // Neutral studio IBL environment (Cycles-like crisp organic reflections)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(1.15, 0.45, 7.2);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 2.6;
  controls.maxDistance = 11.5;
  controls.target.set(0, 0, 0);
  controls.update();

  // Balanced neutral 3-point studio lighting
  scene.add(new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 0.95));
  const key = new THREE.DirectionalLight(0xfffaf2, 1.85);
  key.position.set(5, 8, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(512, 512);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xe0f2fe, 0.85);
  fill.position.set(-6, 2, 5);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 0.75);
  rim.position.set(-2, 4, -7);
  scene.add(rim);

  const loader = new GLTFLoader();
  const groupNapas = new THREE.Group();
  const groupCerna = new THREE.Group();
  const groupDarah = new THREE.Group();
  scene.add(groupNapas, groupCerna, groupDarah);
  groupCerna.visible = false;
  groupDarah.visible = false;

  // Store original lung material colors for clean vs smoke blending
  const lungMaterials = [];
  const smokeTint = new THREE.Color(0x525866);

  function loadGLB(url) {
    return new Promise((resolve, reject) => {
      loader.load(url, gltf => resolve(gltf.scene), undefined, reject);
    });
  }

  function normalizeModel(obj, targetSize = 3.2) {
    const box = new THREE.Box3().setFromObject(obj);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = targetSize / maxDim;
    obj.position.sub(center).multiplyScalar(scale);
    obj.scale.setScalar(scale);
    obj.traverse(ch => {
      if (ch.isMesh) {
        ch.castShadow = true;
        ch.receiveShadow = true;
      }
    });
    const wrap = new THREE.Group();
    wrap.add(obj);
    return wrap;
  }

  function tintFallbackMaterial(obj, hex, roughness = 0.36) {
    obj.traverse(ch => {
      if (!ch.isMesh) return;
      const m = ch.material;
      if (!m || !m.map) {
        ch.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color(hex),
          roughness,
          metalness: 0.04
        });
      } else {
        m.roughness = Math.min(0.65, m.roughness ?? 0.4);
      }
    });
  }

  // Real anchored diaphragm dome below lungs (outer rim fixed, apex flattens downward on inhale!)
  const diaMat = new THREE.MeshStandardMaterial({ color: 0xb93c28, roughness: 0.46, metalness: 0.02, side: THREE.DoubleSide });
  const diaBase = new THREE.Group();
  diaBase.position.set(0, -1.36, 0);
  const rightDome = new THREE.Mesh(new THREE.SphereGeometry(0.95, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.5), diaMat);
  rightDome.position.set(-0.62, 0, 0);
  rightDome.scale.set(0.92, 0.46, 0.65);
  const leftDome = new THREE.Mesh(new THREE.SphereGeometry(0.9, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.5), diaMat);
  leftDome.position.set(0.62, 0, 0);
  leftDome.scale.set(0.88, 0.38, 0.65);
  diaBase.add(rightDome, leftDome);
  groupNapas.add(diaBase);

  // Subtle air particles
  const airGeo = new THREE.SphereGeometry(0.055, 12, 10);
  const airMatIn = new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0284c7, emissiveIntensity: 0.35, roughness: 0.25 });
  const airMatOut = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.3, roughness: 0.25 });
  const airMatSmoke = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 });
  const airParticles = Array.from({ length: 12 }, (_, i) => {
    const m = new THREE.Mesh(airGeo, airMatIn);
    groupNapas.add(m);
    return { mesh: m, t: i / 12, side: i % 2 === 0 ? -1 : 1 };
  });

  // Loading state tracker per tab
  const loaded = { napas: false, cerna: false, darah: false };
  const loadingNow = { napas: false, cerna: false, darah: false };
  let lungPivot = null;
  let stomachRef = null;
  let heartPivot = null;
  let bolusOrb = null;

  function notifyLoading(flag, label) {
    if (callbacks.onLoading) callbacks.onLoading(flag, label);
  }

  async function ensureNapas() {
    if (loaded.napas || loadingNow.napas) return;
    loadingNow.napas = true;
    notifyLoading(true, 'Memuat model 3D Paru-Paru klinis...');
    try {
      const lungs = await loadGLB('./models/lungs.glb');
      lungs.traverse(ch => {
        if (ch.isMesh && ch.material) {
          const mats = Array.isArray(ch.material) ? ch.material : [ch.material];
          mats.forEach(m => {
            lungMaterials.push({ mat: m, origColor: m.color ? m.color.clone() : new THREE.Color(0xe88c99) });
          });
        }
      });
      lungPivot = normalizeModel(lungs, 2.62);
      lungPivot.position.set(0, 0.14, 0);
      groupNapas.add(lungPivot);
      loaded.napas = true;
    } catch (e) {
      console.warn('Gagal memuat lungs.glb:', e);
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
      tintFallbackMaterial(liverRaw, 0x7c1d1d, 0.32);
      tintFallbackMaterial(stomachRaw, 0xd97336, 0.38);
      tintFallbackMaterial(smallRaw, 0xe59f47, 0.42);
      tintFallbackMaterial(largeRaw, 0x2a7d50, 0.44);

      const liver = normalizeModel(liverRaw, 1.72);
      liver.position.set(-0.62, 0.72, 0.14);

      const stomach = normalizeModel(stomachRaw, 1.38);
      stomach.position.set(0.58, 0.54, 0.12);
      stomachRef = stomach;

      const small = normalizeModel(smallRaw, 1.48);
      small.position.set(0.0, -0.78, 0.1);

      const large = normalizeModel(largeRaw, 2.18);
      large.position.set(0.0, -0.72, -0.14);

      groupCerna.add(large, small, liver, stomach);

      bolusOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 20, 16),
        new THREE.MeshStandardMaterial({ color: 0x84cc16, emissive: 0x4d7c0f, emissiveIntensity: 0.4, roughness: 0.25 })
      );
      groupCerna.add(bolusOrb);
      loaded.cerna = true;
    } catch (e) {
      console.warn('Gagal memuat model pencernaan GLB:', e);
      if (callbacks.onError) callbacks.onError(e);
    } finally {
      loadingNow.cerna = false;
      notifyLoading(false, '');
    }
  }

  async function ensureDarah() {
    if (loaded.darah || loadingNow.darah) return;
    loadingNow.darah = true;
    notifyLoading(true, 'Memuat model 3D Jantung klinis...');
    try {
      const heartRaw = await loadGLB('./models/heart.glb');
      tintFallbackMaterial(heartRaw, 0xb81d3e, 0.34);
      heartPivot = normalizeModel(heartRaw, 2.38);
      heartPivot.position.set(0, 0.0, 0);
      // Differentiate major vessel meshes by name for clearer clinical readability
      heartRaw.traverse(ch => {
        if (!ch.isMesh) return;
        const nm = (ch.name || '').toLowerCase();
        if (/vena|cava|pulmonary_artery|pulm_art|right_atrium|right_vent/.test(nm)) {
          ch.material = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.34, metalness: 0.04 });
        } else if (/aort/.test(nm)) {
          ch.material = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3, metalness: 0.04 });
        }
      });
      groupDarah.add(heartPivot);

      loaded.darah = true;
    } catch (e) {
      console.warn('Gagal memuat heart.glb:', e);
      if (callbacks.onError) callbacks.onError(e);
    } finally {
      loadingNow.darah = false;
      notifyLoading(false, '');
    }
  }

  // Digestive path curve matching placed organs
  const digestPts = [
    new THREE.Vector3(0.05, 1.95, 0.2),
    new THREE.Vector3(0.45, 1.15, 0.35),
    new THREE.Vector3(0.58, 0.65, 0.45),
    new THREE.Vector3(0.08, -0.25, 0.42),
    new THREE.Vector3(-0.35, -0.65, 0.42),
    new THREE.Vector3(0.32, -0.95, 0.4),
    new THREE.Vector3(-0.85, -1.05, 0.25),
    new THREE.Vector3(-0.82, -0.1, 0.28),
    new THREE.Vector3(0.0, 0.1, 0.35),
    new THREE.Vector3(0.84, -0.15, 0.28),
    new THREE.Vector3(0.8, -1.15, 0.25),
    new THREE.Vector3(0.05, -1.55, 0.12)
  ];
  const digestCurve = new THREE.CatmullRomCurve3(digestPts);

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

  // Start loading default tab right away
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

    // 1. Pernapasan: real lung breathing + anchored diaphragm dome flattening!
    const e = st.expand ?? 0.5;
    if (lungPivot) {
      lungPivot.scale.set(0.95 + e * 0.08, 0.94 + e * 0.11, 0.95 + e * 0.08);
    }
    rightDome.scale.set(0.92, 0.48 - e * 0.34, 0.65);
    leftDome.scale.set(0.88, 0.4 - e * 0.28, 0.65);
    lungMaterials.forEach(({ mat, origColor }) => {
      if (!mat.color) return;
      mat.color.lerp(st.airQuality === 'clean' ? origColor : smokeTint, 0.12);
    });
    const dir = st.inhaling ? 1 : -1;
    airParticles.forEach(p => {
      p.t = (p.t + 0.011 * dir + 1) % 1;
      const spread = p.t > 0.48 ? (p.t - 0.48) * 1.3 * p.side : 0;
      p.mesh.position.set(spread, 1.85 - p.t * 2.25, 0.25);
      p.mesh.material = st.airQuality === 'clean' ? (st.inhaling ? airMatIn : airMatOut) : airMatSmoke;
    });

    // 2. Pencernaan: food bolus moving smoothly along real 3D organs
    if (bolusOrb) {
      const bp = digestCurve.getPointAt(Math.max(0, Math.min(1, st.digestProgress || 0)));
      bolusOrb.position.copy(bp);
      bolusOrb.material.color.set(st.foodColor || '#84cc16');
      bolusOrb.scale.setScalar((st.digestProgress || 0) > 0.72 ? 0.72 : 1);
    }
    if (stomachRef) {
      const ch = (st.digestProgress > 0.15 && st.digestProgress < 0.35) ? 1 + Math.sin(performance.now() * 0.012) * 0.04 : 1;
      stomachRef.scale.set(ch, 2 - ch, ch);
    }

    // 3. Peredaran darah: real heart beating smoothly in lub-dub rhythm
    if (heartPivot) {
      heartPivot.scale.setScalar(st.heartBeat || 1);
    }

    controls.update();
    renderer.render(scene, camera);
  }

  return {
    update,
    resetView() {
      camera.position.set(1.15, 0.45, 7.2);
      controls.target.set(0, 0, 0);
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
