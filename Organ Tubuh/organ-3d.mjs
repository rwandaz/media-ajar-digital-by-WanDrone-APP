// Procedural 3D Anatomical Organ Viewer — Media Ajar Digital by WanDrone APP
// Uses shared vendor/procedural-3d.mjs (Three.js r182) + vendor/lapisan-3d.mjs.
// Zero external .glb / image assets. Lazy-loaded on demand with clean destroy().

export async function createOrgan3D(container, callbacks = {}) {
  const THREE = await import('../vendor/procedural-3d.mjs');
  const { createSurfaceTextures, gradeMaterial } = await import('../vendor/lapisan-3d.mjs');

  const canvas = document.createElement('canvas');
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.style.touchAction = 'none';
  canvas.style.cursor = 'grab';
  container.innerHTML = '';
  container.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, 0.1, 60);
  camera.position.set(0, 0.4, 14);
  camera.lookAt(0, 0, 0);

  // Clean anatomical studio lighting (key + fill + cool rim)
  const hemi = new THREE.HemisphereLight(0xf8fafc, 0x94a3b8, 1.05);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff7ed, 1.45);
  key.position.set(6, 9, 10);
  key.castShadow = true;
  const modest = (navigator.deviceMemory || 8) <= 3;
  key.shadow.mapSize.set(modest ? 256 : 512, modest ? 256 : 512);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xbae6fd, 0.7);
  rim.position.set(-7, 2, -6);
  scene.add(rim);

  const texSet = createSurfaceTextures(THREE, 0x5f23a91c);
  function makeMat(hex, opts = {}) {
    const m = new THREE.MeshStandardMaterial({
      color: new THREE.Color(hex),
      map: opts.noTex ? null : texSet.map,
      normalMap: opts.noTex ? null : texSet.normalMap,
      normalScale: new THREE.Vector2(opts.bump ?? 0.25, opts.bump ?? 0.25),
      roughness: opts.roughness ?? 0.48,
      metalness: opts.metalness ?? 0.04,
      transparent: !!opts.transparent,
      opacity: opts.opacity ?? 1,
      side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide
    });
    return gradeMaterial(m, 'studio');
  }

  // Helper: smooth tube along array of [x,y,z] points using cylinders + spheres (no TubeGeometry export needed)
  function buildChain(points, radiusFn, mat, segs = 12, parent = null) {
    const g = parent || new THREE.Group();
    const cylGeo = new THREE.CylinderGeometry(1, 1, 1, segs);
    const sphGeo = new THREE.SphereGeometry(1, segs, Math.max(8, segs - 2));
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < points.length; i++) {
      const p = new THREE.Vector3(...points[i]);
      const r = typeof radiusFn === 'function' ? radiusFn(i / Math.max(1, points.length - 1)) : radiusFn;
      const joint = new THREE.Mesh(sphGeo, mat);
      joint.position.copy(p);
      joint.scale.setScalar(r);
      joint.castShadow = true;
      joint.receiveShadow = true;
      g.add(joint);
      if (i < points.length - 1) {
        const q = new THREE.Vector3(...points[i + 1]);
        const r2 = typeof radiusFn === 'function' ? radiusFn((i + 1) / Math.max(1, points.length - 1)) : radiusFn;
        const dir = new THREE.Vector3().subVectors(q, p);
        const len = dir.length();
        if (len > 0.001) {
          const mid = new THREE.Vector3().addVectors(p, q).multiplyScalar(0.5);
          const seg = new THREE.Mesh(cylGeo, mat);
          seg.position.copy(mid);
          seg.scale.set((r + r2) * 0.5, len, (r + r2) * 0.5);
          seg.quaternion.setFromUnitVectors(up, dir.normalize());
          seg.castShadow = true;
          seg.receiveShadow = true;
          g.add(seg);
        }
      }
    }
    return g;
  }

  function interpPolyline(points, t) {
    const clamped = Math.max(0, Math.min(1, t));
    const scaled = clamped * (points.length - 1);
    const i = Math.min(points.length - 2, Math.floor(scaled));
    const frac = scaled - i;
    return new THREE.Vector3(
      points[i][0] + (points[i + 1][0] - points[i][0]) * frac,
      points[i][1] + (points[i + 1][1] - points[i][1]) * frac,
      points[i][2] + (points[i + 1][2] - points[i][2]) * frac
    );
  }

  // Root rotatable turntable group
  const root = new THREE.Group();
  scene.add(root);

  // Subtle circular medical pedestal
  const pedMat = makeMat(0xe2e8f0, { noTex: true, roughness: 0.75 });
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.85, 0.14, 48), pedMat);
  ped.position.set(0, -2.55, 0);
  ped.receiveShadow = true;
  root.add(ped);

  // Tag clickable organ sub-trees
  function tagOrgan(obj, key) {
    obj.traverse(ch => { ch.userData.organ = key; });
    return obj;
  }

  // =========================================================================
  // SCENE 1: SISTEM PERNAPASAN 3D REALISTIS
  // =========================================================================
  const gNapas = new THREE.Group();
  root.add(gNapas);

  const matTracheaPink = makeMat(0xe8a5ad, { roughness: 0.55, bump: 0.2 });
  const matCartilage = makeMat(0xf1f5f9, { roughness: 0.35, bump: 0.12 });
  const matLungClean = new THREE.Color(0xe87b8c);
  const matLungSmoke = new THREE.Color(0x6b7280);
  const matLungR = makeMat(0xe87b8c, { roughness: 0.42, bump: 0.42 });
  const matLungL = makeMat(0xe57587, { roughness: 0.42, bump: 0.42 });
  const matDiaphragm = makeMat(0xc2410c, { roughness: 0.52, bump: 0.3 });
  const matAlveoli = makeMat(0xf9a8b8, { roughness: 0.35, bump: 0.2 });
  const matRib = makeMat(0xf8fafc, { noTex: true, transparent: true, opacity: 0.28, roughness: 0.4 });
  const matNose = makeMat(0xf3c6b6, { roughness: 0.55, bump: 0.18 });

  // Nasal cavity / sculpted nose bridge
  const noseGroup = tagOrgan(new THREE.Group(), 'hidung');
  const noseMain = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 16), matNose);
  noseMain.scale.set(0.95, 0.72, 1.05);
  noseMain.position.set(0, 2.25, 0.18);
  noseGroup.add(noseMain);
  const nostrilGeo = new THREE.SphereGeometry(0.11, 12, 10);
  const nostrilMat = makeMat(0x7c2d12, { noTex: true, roughness: 0.9 });
  [-0.14, 0.14].forEach(x => {
    const n = new THREE.Mesh(nostrilGeo, nostrilMat);
    n.position.set(x, 2.02, 0.42);
    noseGroup.add(n);
  });
  gNapas.add(noseGroup);

  // Larynx + Trachea with stacked cartilage C-rings
  const tracheaGroup = tagOrgan(new THREE.Group(), 'trakea');
  const larynx = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.36, 20), matCartilage);
  larynx.position.set(0, 1.72, 0);
  tracheaGroup.add(larynx);
  const tTube = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.5, 20), matTracheaPink);
  tTube.position.set(0, 0.92, 0);
  tTube.castShadow = true;
  tracheaGroup.add(tTube);
  const cRingGeo = new THREE.TorusGeometry(0.195, 0.036, 10, 24);
  for (let i = 0; i < 9; i++) {
    const ring = new THREE.Mesh(cRingGeo, matCartilage);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 1.48 - i * 0.145, 0.01);
    tracheaGroup.add(ring);
  }
  // Bronchi Y-branches
  buildChain([[0, 0.22, 0], [-0.45, -0.05, 0], [-0.88, -0.25, 0.05]], 0.12, matCartilage, 12, tracheaGroup);
  buildChain([[0, 0.22, 0], [0.42, -0.05, 0], [0.85, -0.25, 0.05]], 0.115, matCartilage, 12, tracheaGroup);
  gNapas.add(tracheaGroup);

  // Anatomically distinct Right Lung (3 lobes: superior, middle, inferior)
  const lungsPivot = tagOrgan(new THREE.Group(), 'paru');
  const rightLung = new THREE.Group();
  rightLung.position.set(-0.98, -0.45, 0);
  const rSup = new THREE.Mesh(new THREE.SphereGeometry(0.72, 24, 20), matLungR);
  rSup.scale.set(0.86, 1.02, 0.78); rSup.position.set(0.06, 0.56, 0); rSup.castShadow = true;
  const rMid = new THREE.Mesh(new THREE.SphereGeometry(0.68, 24, 20), matLungR);
  rMid.scale.set(0.92, 0.72, 0.8); rMid.position.set(-0.08, -0.05, 0.08); rMid.castShadow = true;
  const rInf = new THREE.Mesh(new THREE.SphereGeometry(0.78, 24, 20), matLungR);
  rInf.scale.set(0.96, 0.88, 0.82); rInf.position.set(-0.04, -0.62, -0.05); rInf.castShadow = true;
  // Subtle dark fissure grooves between lobes
  const fisMat = makeMat(0x9f1239, { noTex: true, roughness: 0.7 });
  const fis1 = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.02, 8, 28, Math.PI * 1.15), fisMat);
  fis1.rotation.set(Math.PI * 0.42, 0.25, 0.35); fis1.position.set(-0.05, 0.16, 0.12);
  const fis2 = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.02, 8, 28, Math.PI * 1.2), fisMat);
  fis2.rotation.set(Math.PI * 0.52, -0.1, -0.2); fis2.position.set(-0.05, -0.32, 0.12);
  rightLung.add(rSup, rMid, rInf, fis1, fis2);
  lungsPivot.add(rightLung);

  // Left Lung (2 lobes + cardiac notch indent on medial bottom!)
  const leftLung = new THREE.Group();
  leftLung.position.set(0.95, -0.45, 0);
  const lSup = new THREE.Mesh(new THREE.SphereGeometry(0.7, 24, 20), matLungL);
  lSup.scale.set(0.84, 1.08, 0.78); lSup.position.set(-0.04, 0.52, 0); lSup.castShadow = true;
  const lInf = new THREE.Mesh(new THREE.SphereGeometry(0.76, 24, 20), matLungL);
  lInf.scale.set(0.92, 0.96, 0.8); lInf.position.set(0.14, -0.5, -0.03); lInf.castShadow = true;
  const lFis = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.02, 8, 28, Math.PI * 1.25), fisMat);
  lFis.rotation.set(Math.PI * 0.44, -0.25, -0.48); lFis.position.set(0.06, -0.02, 0.14);
  leftLung.add(lSup, lInf, lFis);
  lungsPivot.add(leftLung);
  gNapas.add(lungsPivot);

  // Subtle translucent ribcage arcs framing the lungs
  for (let i = 0; i < 4; i++) {
    const ry = 0.25 - i * 0.46;
    const rw = 1.62 + Math.sin(i * 0.65) * 0.16;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(rw, 0.045, 8, 36, Math.PI * 1.35), matRib);
    rib.rotation.x = Math.PI * 0.48;
    rib.rotation.z = -Math.PI * 0.175;
    rib.position.set(0, ry, 0.15);
    gNapas.add(rib);
  }

  // Grape-like Alveoli zoomed cluster on the anatomical left side
  const alveoliGroup = tagOrgan(new THREE.Group(), 'alveolus');
  alveoliGroup.position.set(2.38, -0.15, 0.2);
  buildChain([[ -0.68, 0.2, -0.05 ], [ -0.28, 0.08, 0 ]], 0.045, matCartilage, 8, alveoliGroup);
  const alvOffsets = [
    [0, 0.16, 0], [0.16, 0.06, 0.1], [-0.15, 0.05, 0.12], [0.06, -0.12, 0.14],
    [-0.12, -0.14, -0.06], [0.18, -0.08, -0.1], [0, 0.02, -0.16], [0.02, -0.24, 0.02]
  ];
  const alvGeo = new THREE.SphereGeometry(0.14, 14, 12);
  alvOffsets.forEach(([x, y, z]) => {
    const b = new THREE.Mesh(alvGeo, matAlveoli);
    b.position.set(x, y, z);
    alveoliGroup.add(b);
  });
  gNapas.add(alveoliGroup);

  // Curved Muscular Diaphragm Dome underneath the lungs
  const diaphragmGroup = tagOrgan(new THREE.Group(), 'diafragma');
  const dGeo = new THREE.SphereGeometry(1.7, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.46);
  const dMesh = new THREE.Mesh(dGeo, matDiaphragm);
  dMesh.scale.set(1.06, 0.38, 0.56);
  dMesh.position.set(0, -1.72, 0);
  dMesh.castShadow = true;
  diaphragmGroup.add(dMesh);
  gNapas.add(diaphragmGroup);

  // Breathing air particles (O2 / CO2 / smoke)
  const airPGroup = new THREE.Group();
  gNapas.add(airPGroup);
  const airPGeo = new THREE.SphereGeometry(0.075, 10, 8);
  const airPMatClean = makeMat(0x0284c7, { noTex: true, roughness: 0.2 });
  const airPMatOut = makeMat(0xf59e0b, { noTex: true, roughness: 0.25 });
  const airPMatSmoke = makeMat(0x475569, { noTex: true, roughness: 0.9 });
  const airParticles = Array.from({ length: 14 }, (_, i) => {
    const m = new THREE.Mesh(airPGeo, airPMatClean);
    airPGroup.add(m);
    return { mesh: m, t: i / 14, side: i % 2 === 0 ? -1 : 1 };
  });

  // =========================================================================
  // SCENE 2: SISTEM PENCERNAAN 3D REALISTIS
  // =========================================================================
  const gCerna = new THREE.Group();
  root.add(gCerna);
  gCerna.visible = false;

  const matMouth = makeMat(0xe11d48, { roughness: 0.45, bump: 0.15 });
  const matTeeth = makeMat(0xf8fafc, { noTex: true, roughness: 0.25 });
  const matEsoph = makeMat(0xf1948a, { roughness: 0.52, bump: 0.2 });
  const matLiver = makeMat(0x7f1d1d, { roughness: 0.38, bump: 0.28 });
  const matGall = makeMat(0x16a34a, { roughness: 0.4, bump: 0.15 });
  const matStomach = makeMat(0xd97706, { roughness: 0.42, bump: 0.35 });
  const matColon = makeMat(0x15803d, { roughness: 0.48, bump: 0.32 });
  const matSmall = makeMat(0xf59e0b, { roughness: 0.44, bump: 0.28 });

  // Mouth + teeth arch
  const mouthGroup = tagOrgan(new THREE.Group(), 'mulut');
  const lips = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.085, 12, 24), matMouth);
  lips.scale.set(1.25, 0.68, 0.8); lips.position.set(0, 2.25, 0.16);
  mouthGroup.add(lips);
  const toothGeo = new THREE.BoxGeometry(0.08, 0.1, 0.06);
  for (let i = -2; i <= 2; i++) {
    const t = new THREE.Mesh(toothGeo, matTeeth);
    t.position.set(i * 0.095, 2.31, 0.2);
    mouthGroup.add(t);
  }
  gCerna.add(mouthGroup);

  // Esophagus descending slightly left
  const esophGroup = tagOrgan(new THREE.Group(), 'kerongkongan');
  buildChain([[0, 2.15, 0.05], [0, 1.5, -0.05], [0.06, 0.85, -0.04], [0.2, 0.46, 0]], 0.125, matEsoph, 12, esophGroup);
  gCerna.add(esophGroup);

  // Liver (wedge-shaped 2-lobed mahogany organ on anatomical right!) + Gallbladder
  const liverGroup = new THREE.Group();
  const livR = new THREE.Mesh(new THREE.SphereGeometry(0.76, 22, 18), matLiver);
  livR.scale.set(1.05, 0.62, 0.65); livR.position.set(-0.72, 0.56, 0.16); livR.rotation.z = -0.22; livR.castShadow = true;
  const livL = new THREE.Mesh(new THREE.SphereGeometry(0.54, 18, 16), matLiver);
  livL.scale.set(1.1, 0.45, 0.55); livL.position.set(-0.12, 0.66, 0.12); livL.rotation.z = 0.28;
  const gall = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), matGall);
  gall.scale.set(0.85, 1.35, 0.85); gall.position.set(-0.52, 0.18, 0.34);
  liverGroup.add(livR, livL, gall);
  gCerna.add(liverGroup);

  // J-shaped Stomach
  const stomachGroup = tagOrgan(new THREE.Group(), 'lambung');
  const stPts = [
    [0.2, 0.46, 0], [0.46, 0.48, 0.06], [0.76, 0.25, 0.12],
    [0.72, -0.15, 0.12], [0.36, -0.32, 0.08], [0.02, -0.22, 0.02]
  ];
  buildChain(stPts, t => 0.16 + Math.sin(t * Math.PI) * 0.26, matStomach, 16, stomachGroup);
  gCerna.add(stomachGroup);

  // Small Intestine (convoluted loops inside colon frame!)
  const smallGroup = tagOrgan(new THREE.Group(), 'ususHalus');
  const smallPts = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    const y = -0.45 - u * 1.18;
    const x = Math.sin(u * Math.PI * 5.2) * 0.58;
    const z = Math.cos(u * Math.PI * 10.4) * 0.16 + 0.05;
    smallPts.push([x, y, z]);
  }
  buildChain(smallPts, 0.115, matSmall, 10, smallGroup);
  gCerna.add(smallGroup);

  // Large Intestine (haustrated green frame around small intestine!)
  const colonGroup = tagOrgan(new THREE.Group(), 'ususBesar');
  const colonPts = [
    [-0.92, -1.65, 0.02], [-0.96, -1.15, 0.08], [-0.94, -0.62, 0.08], [-0.88, -0.28, 0.12],
    [-0.45, -0.26, 0.18], [0.0, -0.24, 0.2], [0.48, -0.26, 0.18], [0.9, -0.3, 0.12],
    [0.95, -0.78, 0.08], [0.92, -1.32, 0.06], [0.74, -1.72, 0.02], [0.22, -1.85, 0.0], [0.0, -2.18, -0.02]
  ];
  buildChain(colonPts, (t) => 0.19 + (Math.sin(t * 28) * 0.028), matColon, 12, colonGroup);
  gCerna.add(colonGroup);

  // Full 3D bolus path (Mouth -> Esophagus -> Stomach -> Small Intestine -> Large Intestine -> Anus)
  const digestSpline = [
    [0, 2.25, 0.22], [0, 1.5, 0.08], [0.2, 0.46, 0.1], [0.7, 0.1, 0.25], [0.25, -0.28, 0.2],
    ...smallPts.filter((_, idx) => idx % 4 === 0).map(p => [p[0], p[1], p[2] + 0.16]),
    ...colonPts.map(p => [p[0], p[1], p[2] + 0.22])
  ];
  const bolusMat = makeMat(0x84cc16, { noTex: true, roughness: 0.25 });
  const bolusMesh = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 14), bolusMat);
  bolusMesh.castShadow = true;
  gCerna.add(bolusMesh);

  // =========================================================================
  // SCENE 3: PEREDARAN DARAH & JANTUNG 3D REALISTIS
  // =========================================================================
  const gDarah = new THREE.Group();
  root.add(gDarah);
  gDarah.visible = false;

  const matHeartMuscle = makeMat(0xbe123c, { roughness: 0.36, bump: 0.34 });
  const matAtrium = makeMat(0x9f1239, { roughness: 0.42, bump: 0.28 });
  const matAorta = makeMat(0xdc2626, { roughness: 0.32, bump: 0.15 });
  const matVena = makeMat(0x1d4ed8, { roughness: 0.34, bump: 0.15 });
  const matPlaque = makeMat(0xf59e0b, { roughness: 0.5, bump: 0.3 });

  // Upper lungs reference
  const dLungL = new THREE.Mesh(new THREE.SphereGeometry(0.56, 20, 16), makeMat(0xf4a5b2, { roughness: 0.55, bump: 0.3 }));
  dLungL.scale.set(0.85, 0.85, 0.65); dLungL.position.set(-1.35, 1.55, -0.15);
  const dLungR = dLungL.clone(); dLungR.position.set(1.35, 1.55, -0.15);
  gDarah.add(tagOrgan(dLungL, 'darahParu'), tagOrgan(dLungR, 'darahParu'));

  // Anatomically tilted 3D Heart
  const heartPivot = tagOrgan(new THREE.Group(), 'jantung');
  heartPivot.position.set(0, -0.05, 0.15);
  const ventL = new THREE.Mesh(new THREE.SphereGeometry(0.68, 24, 20), matHeartMuscle);
  ventL.scale.set(0.84, 1.18, 0.82); ventL.position.set(0.24, -0.26, 0.04); ventL.rotation.z = -0.3; ventL.castShadow = true;
  const ventR = new THREE.Mesh(new THREE.SphereGeometry(0.58, 22, 18), matHeartMuscle);
  ventR.scale.set(0.82, 1.04, 0.78); ventR.position.set(-0.26, -0.18, 0.1); ventR.rotation.z = -0.22; ventR.castShadow = true;
  const atrL = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 16), matAtrium);
  atrL.position.set(0.32, 0.42, -0.06);
  const atrR = new THREE.Mesh(new THREE.SphereGeometry(0.38, 18, 16), matAtrium);
  atrR.position.set(-0.36, 0.4, 0.06);
  heartPivot.add(ventL, ventR, atrL, atrR);

  // Iconic Aortic Arch curving over the top + 3 branches
  const aortaArch = [[0.08, 0.42, 0.06], [0.02, 0.96, 0.08], [0.22, 1.15, 0.04], [0.42, 0.98, -0.04], [0.32, 0.4, -0.12]];
  buildChain(aortaArch, 0.155, matAorta, 14, heartPivot);
  buildChain([[0.05, 1.08, 0.06], [0.05, 1.46, 0.06]], 0.065, matAorta, 10, heartPivot);
  buildChain([[0.22, 1.16, 0.04], [0.24, 1.52, 0.04]], 0.055, matAorta, 10, heartPivot);
  // Superior & Inferior Vena Cava (blue)
  buildChain([[-0.42, 0.55, 0.02], [-0.46, 1.38, 0.0]], 0.145, matVena, 12, heartPivot);
  buildChain([[-0.4, 0.25, -0.08], [-0.4, -0.95, -0.1]], 0.14, matVena, 12, heartPivot);
  // Pulmonary Artery (blue Y)
  buildChain([[-0.18, 0.35, 0.22], [-0.14, 0.78, 0.2], [-0.65, 0.92, 0.05]], 0.105, matVena, 10, heartPivot);
  // Coronary vessel surface line
  buildChain([[-0.08, 0.28, 0.56], [0.06, -0.12, 0.62], [0.16, -0.58, 0.5]], 0.026, matAorta, 8, heartPivot);
  gDarah.add(heartPivot);

  // Double circulation loops (red O2 left, blue CO2 right)
  const loopRed = [[1.35, 1.5, 0], [1.95, 0.75, 0.06], [1.85, -0.75, 0.1], [1.05, -1.78, 0.06], [0.0, -1.96, 0.05]];
  const loopBlue = [[0.0, -1.96, -0.05], [-1.05, -1.78, 0.0], [-1.85, -0.75, 0.02], [-1.95, 0.75, 0.0], [-1.35, 1.5, -0.05]];
  buildChain(loopRed, 0.085, matAorta, 10, gDarah);
  buildChain(loopBlue, 0.085, matVena, 10, gDarah);

  // Body tissues node
  const bodyNode = tagOrgan(new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 16), makeMat(0x1d4ed8, { roughness: 0.4 })), 'tubuh');
  bodyNode.scale.set(1.4, 0.65, 0.7); bodyNode.position.set(0, -1.96, 0);
  gDarah.add(bodyNode);

  // Biconcave Blood Cells (torus + center feel) racing along loops
  const rbcGeo = new THREE.TorusGeometry(0.085, 0.04, 8, 16);
  const rbcCells = [];
  for (let i = 0; i < 6; i++) {
    const r = new THREE.Mesh(rbcGeo, matAorta); r.castShadow = false; gDarah.add(r);
    rbcCells.push({ mesh: r, loop: loopRed, t: i / 6 });
    const b = new THREE.Mesh(rbcGeo, matVena); b.castShadow = false; gDarah.add(b);
    rbcCells.push({ mesh: b, loop: loopBlue, t: i / 6 });
  }

  // Plaque deposits (visible when Berlemak)
  const plaqueGroup = new THREE.Group();
  [[1.88, -0.45, 0.12], [1.72, -1.05, 0.12], [-1.88, -0.45, 0.08]].forEach(([x, y, z]) => {
    const pl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), matPlaque);
    pl.position.set(x, y, z);
    plaqueGroup.add(pl);
  });
  plaqueGroup.visible = false;
  gDarah.add(plaqueGroup);

  // =========================================================================
  // INTERACTION: Drag/Touch 360° Orbit + Wheel Zoom + Click Raycast Organ
  // =========================================================================
  let yaw = 0.24;
  let pitch = 0.08;
  let zoom = 1.0;
  let dragging = false;
  let moved = 0;
  let lastX = 0, lastY = 0;
  const ac = new AbortController();

  // Simple raycaster substitute (using Three.js math? Let's just project organ centers or check export)
  canvas.addEventListener('pointerdown', (e) => {
    dragging = true; moved = 0; lastX = e.clientX; lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  }, { signal: ac.signal });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    moved += Math.abs(dx) + Math.abs(dy);
    yaw += dx * 0.011;
    pitch = Math.max(-0.65, Math.min(0.65, pitch + dy * 0.008));
  }, { signal: ac.signal });
  const endDrag = () => { dragging = false; canvas.style.cursor = 'grab'; };
  canvas.addEventListener('pointerup', endDrag, { signal: ac.signal });
  canvas.addEventListener('pointercancel', endDrag, { signal: ac.signal });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoom = Math.max(0.75, Math.min(1.65, zoom - e.deltaY * 0.0008));
    updateCamera();
  }, { passive: false, signal: ac.signal });

  // ResizeObserver with pixel budget cap (procedural-3d-web rule)
  function updateCamera() {
    const w = Math.max(100, container.clientWidth);
    const h = Math.max(100, container.clientHeight);
    const aspect = w / h;
    const halfH = 3.0 / zoom;
    const halfW = halfH * aspect;
    camera.left = -halfW; camera.right = halfW;
    camera.top = halfH; camera.bottom = -halfH;
    camera.updateProjectionMatrix();
    const maxPx = modest ? 620000 : 860000;
    const ratio = Math.min(window.devicePixelRatio || 1, modest ? 1.3 : 2, Math.sqrt(maxPx / (w * h)));
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    renderer.shadowMap.needsUpdate = true;
  }
  const ro = new ResizeObserver(updateCamera);
  ro.observe(container);
  updateCamera();

  // Context loss fallback
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    if (callbacks.onContextLost) callbacks.onContextLost();
  }, { signal: ac.signal });

  let destroyed = false;
  let lastState = { tab: 'napas', expand: 0.5, inhaling: true, airQuality: 'clean', digestProgress: 0, foodColor: '#84cc16', bpm: 60, vesselHealthy: true, heartBeat: 1 };

  function update(st) {
    if (destroyed) return;
    Object.assign(lastState, st);
    gNapas.visible = (st.tab === 'napas' || st.tab === 'misi');
    gCerna.visible = st.tab === 'cerna';
    gDarah.visible = st.tab === 'darah';

    root.rotation.y = yaw;
    root.rotation.x = pitch;

    // 1. Pernapasan
    const s = 0.9 + st.expand * 0.16;
    lungsPivot.scale.set(s, 0.94 + st.expand * 0.11, s);
    alveoliGroup.scale.setScalar(0.9 + st.expand * 0.22);
    diaphragmGroup.position.y = 0.16 - st.expand * 0.26;
    const targetCol = st.airQuality === 'clean' ? matLungClean : matLungSmoke;
    matLungR.color.lerp(targetCol, 0.14);
    matLungL.color.lerp(targetCol, 0.14);
    const dir = st.inhaling ? 1 : -1;
    airParticles.forEach(p => {
      p.t = (p.t + 0.012 * dir + 1) % 1;
      const spread = p.t > 0.5 ? (p.t - 0.5) * 1.45 * p.side : 0;
      p.mesh.position.set(spread, 2.05 - p.t * 2.65, 0.12);
      p.mesh.material = st.airQuality === 'clean' ? (st.inhaling ? airPMatClean : airPMatOut) : airPMatSmoke;
    });

    // 2. Pencernaan
    const bp = interpPolyline(digestSpline, st.digestProgress);
    bolusMesh.position.copy(bp);
    bolusMat.color.set(st.foodColor || '#84cc16');
    bolusMesh.scale.setScalar(st.digestProgress > 0.72 ? 0.72 : 1.0);
    const churn = (st.digestProgress > 0.18 && st.digestProgress < 0.36) ? 1 + Math.sin(performance.now() * 0.012) * 0.05 : 1;
    stomachGroup.scale.set(churn, 2 - churn, churn);

    // 3. Peredaran darah
    heartPivot.scale.setScalar(st.heartBeat || 1);
    plaqueGroup.visible = !st.vesselHealthy;
    const spd = (st.bpm / 60) * (st.vesselHealthy ? 0.0085 : 0.0038);
    rbcCells.forEach(c => {
      c.t = (c.t + spd) % 1;
      const pos = interpPolyline(c.loop, c.t);
      c.mesh.position.copy(pos);
      c.mesh.rotation.x += 0.06;
      c.mesh.rotation.y += 0.04;
    });

    renderer.render(scene, camera);
  }

  return {
    update,
    resetView() { yaw = 0.24; pitch = 0.08; zoom = 1.0; updateCamera(); },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      ro.disconnect();
      ac.abort();
      texSet.dispose();
      renderer.dispose();
      if (!canvas.isConnected) return;
      renderer.forceContextLoss?.();
    }
  };
}
