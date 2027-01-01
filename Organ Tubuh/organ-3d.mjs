// Procedural 3D Anatomical Organ Viewer (Ultra-Smooth Organic Edition)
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
  camera.position.set(0, 0.35, 14);
  camera.lookAt(0, 0, 0);

  // Soft medical-atlas studio lighting (silky gradients, no harsh dark blotches)
  const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.32);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfffaf3, 1.25);
  key.position.set(5, 8, 12);
  key.castShadow = true;
  const modest = (navigator.deviceMemory || 8) <= 3;
  key.shadow.mapSize.set(modest ? 256 : 512, modest ? 256 : 512);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xdbeafe, 0.78);
  rim.position.set(-7, 3, -6);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xfce7f3, 0.45);
  fill.position.set(0, -6, 6);
  scene.add(fill);

  const texSet = createSurfaceTextures(THREE, 0x5f23a91c);
  function makeMat(hex, opts = {}) {
    const m = new THREE.MeshStandardMaterial({
      color: new THREE.Color(hex),
      map: null, // clean silky organic shading without grainy stripe bands
      normalMap: opts.noTex ? null : texSet.normalMap,
      normalScale: new THREE.Vector2(opts.bump ?? 0.08, opts.bump ?? 0.08),
      roughness: opts.roughness ?? 0.36,
      metalness: opts.metalness ?? 0.03,
      transparent: !!opts.transparent,
      opacity: opts.opacity ?? 1,
      side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide
    });
    return gradeMaterial(m, 'studio');
  }

  // Smooth Catmull-Rom subdivision for organic curves (no sharp corners or stepping)
  function subdivide(pts, stepsPerSeg = 4) {
    if (pts.length < 2) return pts.slice();
    const out = [];
    const get = (idx) => pts[Math.max(0, Math.min(pts.length - 1, idx))];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
      for (let s = 0; s < stepsPerSeg; s++) {
        const t = s / stepsPerSeg;
        const t2 = t * t, t3 = t2 * t;
        const c = [0, 1, 2].map(k =>
          0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)
        );
        out.push(c);
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }

  // Seamless high-res organic tube using tapered cylinders + high-seg spheres
  function buildSmoothTube(rawPoints, radiusFn, mat, { segs = 22, smoothSteps = 4, parent = null } = {}) {
    const g = parent || new THREE.Group();
    const points = smoothSteps > 1 ? subdivide(rawPoints, smoothSteps) : rawPoints;
    const cylGeo = new THREE.CylinderGeometry(1, 1, 1, segs);
    const sphGeo = new THREE.SphereGeometry(1, segs, Math.max(12, Math.round(segs * 0.75)));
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
          const rr = (r + r2) * 0.5;
          seg.scale.set(rr, len * 1.04, rr);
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

  // Sculpted smooth lung lobe using LatheGeometry for seamless anatomical teardrop profile
  function makeLungMesh(mat, scaleX, scaleY, scaleZ) {
    const profile = [
      new THREE.Vector2(0.01, -1.0),
      new THREE.Vector2(0.45, -0.92),
      new THREE.Vector2(0.76, -0.7),
      new THREE.Vector2(0.84, -0.35),
      new THREE.Vector2(0.78, 0.08),
      new THREE.Vector2(0.62, 0.52),
      new THREE.Vector2(0.38, 0.85),
      new THREE.Vector2(0.01, 1.02)
    ];
    const geo = new THREE.LatheGeometry(profile, 40);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.scale.set(scaleX, scaleY, scaleZ);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  const root = new THREE.Group();
  scene.add(root);

  // Soft studio pedestal
  const ped = new THREE.Mesh(
    new THREE.CylinderGeometry(2.7, 2.9, 0.12, 64),
    makeMat(0xe2e8f0, { noTex: true, roughness: 0.72 })
  );
  ped.position.set(0, -2.55, 0);
  ped.receiveShadow = true;
  root.add(ped);

  function tagOrgan(obj, key) {
    obj.traverse(ch => { ch.userData.organ = key; });
    return obj;
  }

  // =========================================================================
  // SCENE 1: SISTEM PERNAPASAN 3D HALUS & ANATOMIS
  // =========================================================================
  const gNapas = new THREE.Group();
  root.add(gNapas);

  const matTracheaPink = makeMat(0xeea7b0, { roughness: 0.42, bump: 0.05 });
  const matCartilage = makeMat(0xf1f5f9, { roughness: 0.28, bump: 0.04 });
  const colLungClean = new THREE.Color(0xec8393);
  const colLungSmoke = new THREE.Color(0x6b7280);
  const matLungR = makeMat(0xec8393, { roughness: 0.34, bump: 0.1 });
  const matLungL = makeMat(0xe87b8c, { roughness: 0.34, bump: 0.1 });
  const matDiaphragm = makeMat(0xc84b18, { roughness: 0.44, bump: 0.08 });
  const matAlveoli = makeMat(0xf9a8b8, { roughness: 0.3, bump: 0.06 });
  const matRib = makeMat(0xf8fafc, { noTex: true, transparent: true, opacity: 0.26, roughness: 0.35 });
  const matNose = makeMat(0xf3c6b6, { roughness: 0.45, bump: 0.05 });

  // Smooth Nose
  const noseGroup = tagOrgan(new THREE.Group(), 'hidung');
  const noseMain = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 24), matNose);
  noseMain.scale.set(0.92, 0.7, 1.05);
  noseMain.position.set(0, 2.28, 0.16);
  noseGroup.add(noseMain);
  const nostrilMat = makeMat(0x7c2d12, { noTex: true, roughness: 0.85 });
  [-0.14, 0.14].forEach(x => {
    const n = new THREE.Mesh(new THREE.SphereGeometry(0.105, 18, 14), nostrilMat);
    n.position.set(x, 2.04, 0.42);
    noseGroup.add(n);
  });
  gNapas.add(noseGroup);

  // Smooth Larynx + Trachea with smooth cartilage C-rings
  const tracheaGroup = tagOrgan(new THREE.Group(), 'trakea');
  const larynx = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.21, 0.34, 32), matCartilage);
  larynx.position.set(0, 1.72, 0);
  tracheaGroup.add(larynx);
  const tTube = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 1.48, 32), matTracheaPink);
  tTube.position.set(0, 0.92, 0);
  tTube.castShadow = true;
  tracheaGroup.add(tTube);
  const cRingGeo = new THREE.TorusGeometry(0.19, 0.032, 16, 40);
  for (let i = 0; i < 9; i++) {
    const ring = new THREE.Mesh(cRingGeo, matCartilage);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 1.48 - i * 0.145, 0.01);
    tracheaGroup.add(ring);
  }
  buildSmoothTube([[0, 0.22, 0], [-0.42, -0.02, 0], [-0.88, -0.26, 0.04]], 0.115, matCartilage, { segs: 20, smoothSteps: 4, parent: tracheaGroup });
  buildSmoothTube([[0, 0.22, 0], [0.4, -0.02, 0], [0.85, -0.26, 0.04]], 0.11, matCartilage, { segs: 20, smoothSteps: 4, parent: tracheaGroup });
  gNapas.add(tracheaGroup);

  // Seamless Sculpted Lungs (LatheGeometry silhouettes + subtle fissures)
  const lungsPivot = tagOrgan(new THREE.Group(), 'paru');
  const fisMat = makeMat(0x9f1239, { noTex: true, roughness: 0.65 });

  const rightLung = new THREE.Group();
  rightLung.position.set(-0.96, -0.45, 0);
  const rBody = makeLungMesh(matLungR, 0.96, 1.18, 0.8);
  rBody.rotation.z = -0.08;
  const fis1 = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.016, 12, 40, Math.PI * 1.1), fisMat);
  fis1.rotation.set(Math.PI * 0.45, 0.15, 0.28); fis1.position.set(0.02, 0.14, 0.08);
  const fis2 = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.016, 12, 40, Math.PI * 1.15), fisMat);
  fis2.rotation.set(Math.PI * 0.52, -0.05, -0.12); fis2.position.set(0.0, -0.34, 0.12);
  rightLung.add(rBody, fis1, fis2);
  lungsPivot.add(rightLung);

  const leftLung = new THREE.Group();
  leftLung.position.set(0.94, -0.45, 0);
  const lBody = makeLungMesh(matLungL, 0.9, 1.16, 0.78);
  lBody.rotation.z = 0.1;
  const lFis = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.016, 12, 40, Math.PI * 1.18), fisMat);
  lFis.rotation.set(Math.PI * 0.44, -0.18, -0.38); lFis.position.set(-0.02, -0.05, 0.1);
  leftLung.add(lBody, lFis);
  lungsPivot.add(leftLung);
  gNapas.add(lungsPivot);

  // Smooth translucent ribcage arcs
  for (let i = 0; i < 4; i++) {
    const ry = 0.24 - i * 0.46;
    const rw = 1.62 + Math.sin(i * 0.65) * 0.15;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(rw, 0.038, 14, 52, Math.PI * 1.32), matRib);
    rib.rotation.x = Math.PI * 0.48;
    rib.rotation.z = -Math.PI * 0.16;
    rib.position.set(0, ry, 0.14);
    gNapas.add(rib);
  }

  // Smooth Alveoli grape cluster
  const alveoliGroup = tagOrgan(new THREE.Group(), 'alveolus');
  alveoliGroup.position.set(2.38, -0.12, 0.2);
  buildSmoothTube([[-0.68, 0.2, -0.04], [-0.24, 0.06, 0]], 0.04, matCartilage, { segs: 14, smoothSteps: 3, parent: alveoliGroup });
  const alvGeo = new THREE.SphereGeometry(0.145, 24, 20);
  [[0, 0.16, 0], [0.17, 0.06, 0.09], [-0.15, 0.05, 0.11], [0.06, -0.12, 0.13],
   [-0.12, -0.13, -0.05], [0.18, -0.08, -0.09], [0, 0.02, -0.15], [0.02, -0.24, 0.02]].forEach(([x, y, z]) => {
    const b = new THREE.Mesh(alvGeo, matAlveoli);
    b.position.set(x, y, z);
    alveoliGroup.add(b);
  });
  gNapas.add(alveoliGroup);

  // Smooth Diaphragm Dome
  const diaphragmGroup = tagOrgan(new THREE.Group(), 'diafragma');
  const dGeo = new THREE.SphereGeometry(1.74, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.44);
  const dMesh = new THREE.Mesh(dGeo, matDiaphragm);
  dMesh.scale.set(1.06, 0.34, 0.56);
  dMesh.position.set(0, -1.72, 0);
  dMesh.castShadow = true;
  diaphragmGroup.add(dMesh);
  gNapas.add(diaphragmGroup);

  // Air particles
  const airPGroup = new THREE.Group();
  gNapas.add(airPGroup);
  const airPGeo = new THREE.SphereGeometry(0.072, 16, 14);
  const airPMatClean = makeMat(0x0284c7, { noTex: true, roughness: 0.2 });
  const airPMatOut = makeMat(0xf59e0b, { noTex: true, roughness: 0.22 });
  const airPMatSmoke = makeMat(0x475569, { noTex: true, roughness: 0.85 });
  const airParticles = Array.from({ length: 14 }, (_, i) => {
    const m = new THREE.Mesh(airPGeo, airPMatClean);
    airPGroup.add(m);
    return { mesh: m, t: i / 14, side: i % 2 === 0 ? -1 : 1 };
  });

  // =========================================================================
  // SCENE 2: SISTEM PENCERNAAN 3D HALUS & ANATOMIS
  // =========================================================================
  const gCerna = new THREE.Group();
  root.add(gCerna);
  gCerna.visible = false;

  const matMouth = makeMat(0xe11d48, { roughness: 0.36, bump: 0.04 });
  const matTeeth = makeMat(0xf8fafc, { noTex: true, roughness: 0.2 });
  const matEsoph = makeMat(0xf1948a, { roughness: 0.4, bump: 0.06 });
  const matLiver = makeMat(0x881f1f, { roughness: 0.3, bump: 0.1 });
  const matGall = makeMat(0x16a34a, { roughness: 0.32, bump: 0.05 });
  const matStomach = makeMat(0xe07a16, { roughness: 0.34, bump: 0.1 });
  const matColon = makeMat(0x16803e, { roughness: 0.38, bump: 0.1 });
  const matSmall = makeMat(0xf59e0b, { roughness: 0.34, bump: 0.08 });

  // Mouth
  const mouthGroup = tagOrgan(new THREE.Group(), 'mulut');
  const lips = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.082, 20, 44), matMouth);
  lips.scale.set(1.25, 0.66, 0.82); lips.position.set(0, 2.26, 0.16);
  mouthGroup.add(lips);
  const toothGeo = new THREE.SphereGeometry(0.048, 12, 10);
  for (let i = -2; i <= 2; i++) {
    const t = new THREE.Mesh(toothGeo, matTeeth);
    t.scale.set(0.9, 1.25, 0.7);
    t.position.set(i * 0.092, 2.31, 0.2);
    mouthGroup.add(t);
  }
  gCerna.add(mouthGroup);

  // Smooth Esophagus
  const esophGroup = tagOrgan(new THREE.Group(), 'kerongkongan');
  buildSmoothTube([[0, 2.15, 0.05], [0, 1.5, -0.05], [0.05, 0.88, -0.04], [0.18, 0.46, 0]], 0.12, matEsoph, { segs: 22, smoothSteps: 4, parent: esophGroup });
  gCerna.add(esophGroup);

  // Smooth 2-Lobed Liver + Gallbladder
  const liverGroup = new THREE.Group();
  const livR = new THREE.Mesh(new THREE.SphereGeometry(0.76, 36, 28), matLiver);
  livR.scale.set(1.06, 0.58, 0.64); livR.position.set(-0.72, 0.56, 0.16); livR.rotation.z = -0.2; livR.castShadow = true;
  const livL = new THREE.Mesh(new THREE.SphereGeometry(0.54, 32, 24), matLiver);
  livL.scale.set(1.12, 0.44, 0.55); livL.position.set(-0.14, 0.66, 0.12); livL.rotation.z = 0.26;
  const gall = new THREE.Mesh(new THREE.SphereGeometry(0.135, 22, 18), matGall);
  gall.scale.set(0.85, 1.35, 0.85); gall.position.set(-0.52, 0.18, 0.34);
  liverGroup.add(livR, livL, gall);
  gCerna.add(liverGroup);

  // Silky J-shaped Stomach
  const stomachGroup = tagOrgan(new THREE.Group(), 'lambung');
  const stPts = [
    [0.18, 0.46, 0], [0.45, 0.48, 0.06], [0.76, 0.22, 0.12],
    [0.7, -0.16, 0.12], [0.34, -0.34, 0.08], [0.02, -0.24, 0.02]
  ];
  buildSmoothTube(stPts, t => 0.15 + Math.sin(t * Math.PI) * 0.27, matStomach, { segs: 26, smoothSteps: 5, parent: stomachGroup });
  gCerna.add(stomachGroup);

  // Smooth Convoluted Small Intestine
  const smallGroup = tagOrgan(new THREE.Group(), 'ususHalus');
  const smallPts = [];
  for (let i = 0; i <= 52; i++) {
    const u = i / 52;
    const y = -0.45 - u * 1.18;
    const x = Math.sin(u * Math.PI * 5.2) * 0.56;
    const z = Math.cos(u * Math.PI * 10.4) * 0.15 + 0.05;
    smallPts.push([x, y, z]);
  }
  buildSmoothTube(smallPts, 0.112, matSmall, { segs: 16, smoothSteps: 2, parent: smallGroup });
  gCerna.add(smallGroup);

  // Smooth Large Intestine (gentle haustra waves)
  const colonGroup = tagOrgan(new THREE.Group(), 'ususBesar');
  const colonPts = [
    [-0.92, -1.65, 0.02], [-0.96, -1.15, 0.08], [-0.94, -0.62, 0.08], [-0.86, -0.28, 0.12],
    [-0.45, -0.26, 0.18], [0.0, -0.24, 0.2], [0.48, -0.26, 0.18], [0.88, -0.3, 0.12],
    [0.95, -0.78, 0.08], [0.92, -1.32, 0.06], [0.74, -1.72, 0.02], [0.22, -1.85, 0.0], [0.0, -2.18, -0.02]
  ];
  buildSmoothTube(colonPts, (t) => 0.19 + Math.sin(t * 28) * 0.018, matColon, { segs: 20, smoothSteps: 4, parent: colonGroup });
  gCerna.add(colonGroup);

  // Bolus path
  const digestSpline = subdivide([
    [0, 2.25, 0.22], [0, 1.5, 0.08], [0.18, 0.46, 0.1], [0.68, 0.08, 0.24], [0.24, -0.28, 0.2],
    ...smallPts.filter((_, idx) => idx % 6 === 0).map(p => [p[0], p[1], p[2] + 0.15]),
    ...colonPts.map(p => [p[0], p[1], p[2] + 0.2])
  ], 3);
  const bolusMat = makeMat(0x84cc16, { noTex: true, roughness: 0.22 });
  const bolusMesh = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 20), bolusMat);
  bolusMesh.castShadow = true;
  gCerna.add(bolusMesh);

  // =========================================================================
  // SCENE 3: PEREDARAN DARAH & JANTUNG 3D HALUS & ANATOMIS
  // =========================================================================
  const gDarah = new THREE.Group();
  root.add(gDarah);
  gDarah.visible = false;

  const matHeartMuscle = makeMat(0xc81e46, { roughness: 0.3, bump: 0.1 });
  const matAtrium = makeMat(0xa31438, { roughness: 0.34, bump: 0.08 });
  const matAorta = makeMat(0xdc2626, { roughness: 0.28, bump: 0.04 });
  const matVena = makeMat(0x1d4ed8, { roughness: 0.3, bump: 0.04 });
  const matPlaque = makeMat(0xf59e0b, { roughness: 0.42, bump: 0.12 });

  // Upper lungs sculpted smooth
  const dLungL = makeLungMesh(makeMat(0xf4a5b2, { roughness: 0.42, bump: 0.08 }), 0.65, 0.62, 0.5);
  dLungL.position.set(-1.38, 1.52, -0.15);
  const dLungR = makeLungMesh(makeMat(0xf4a5b2, { roughness: 0.42, bump: 0.08 }), 0.65, 0.62, 0.5);
  dLungR.position.set(1.38, 1.52, -0.15);
  gDarah.add(tagOrgan(dLungL, 'darahParu'), tagOrgan(dLungR, 'darahParu'));

  // Smooth anatomically tilted 3D Heart
  const heartPivot = tagOrgan(new THREE.Group(), 'jantung');
  heartPivot.position.set(0, -0.05, 0.15);
  const ventL = new THREE.Mesh(new THREE.SphereGeometry(0.68, 40, 32), matHeartMuscle);
  ventL.scale.set(0.84, 1.18, 0.82); ventL.position.set(0.24, -0.26, 0.04); ventL.rotation.z = -0.3; ventL.castShadow = true;
  const ventR = new THREE.Mesh(new THREE.SphereGeometry(0.58, 36, 28), matHeartMuscle);
  ventR.scale.set(0.82, 1.04, 0.78); ventR.position.set(-0.26, -0.18, 0.1); ventR.rotation.z = -0.22; ventR.castShadow = true;
  const atrL = new THREE.Mesh(new THREE.SphereGeometry(0.36, 30, 24), matAtrium);
  atrL.position.set(0.32, 0.42, -0.06);
  const atrR = new THREE.Mesh(new THREE.SphereGeometry(0.38, 30, 24), matAtrium);
  atrR.position.set(-0.36, 0.4, 0.06);
  heartPivot.add(ventL, ventR, atrL, atrR);

  // Smooth Aortic Arch + branches
  buildSmoothTube([[0.08, 0.42, 0.06], [0.02, 0.96, 0.08], [0.22, 1.16, 0.04], [0.42, 0.96, -0.04], [0.32, 0.4, -0.12]], 0.15, matAorta, { segs: 24, smoothSteps: 5, parent: heartPivot });
  buildSmoothTube([[0.05, 1.08, 0.06], [0.05, 1.48, 0.06]], 0.06, matAorta, { segs: 16, smoothSteps: 3, parent: heartPivot });
  buildSmoothTube([[0.22, 1.16, 0.04], [0.24, 1.54, 0.04]], 0.052, matAorta, { segs: 16, smoothSteps: 3, parent: heartPivot });
  // Smooth Vena Cava
  buildSmoothTube([[-0.42, 0.55, 0.02], [-0.46, 1.38, 0.0]], 0.14, matVena, { segs: 20, smoothSteps: 4, parent: heartPivot });
  buildSmoothTube([[-0.4, 0.25, -0.08], [-0.4, -0.95, -0.1]], 0.135, matVena, { segs: 20, smoothSteps: 4, parent: heartPivot });
  // Pulmonary Artery
  buildSmoothTube([[-0.18, 0.35, 0.22], [-0.14, 0.78, 0.2], [-0.66, 0.94, 0.05]], 0.1, matVena, { segs: 18, smoothSteps: 4, parent: heartPivot });
  // Coronary vessel surface line
  buildSmoothTube([[-0.08, 0.28, 0.56], [0.06, -0.12, 0.62], [0.16, -0.58, 0.5]], 0.024, matAorta, { segs: 12, smoothSteps: 4, parent: heartPivot });
  gDarah.add(heartPivot);

  // Smooth double circulation loops
  const loopRedRaw = [[1.38, 1.48, 0], [1.96, 0.72, 0.06], [1.84, -0.75, 0.1], [1.05, -1.78, 0.06], [0.0, -1.96, 0.05]];
  const loopBlueRaw = [[0.0, -1.96, -0.05], [-1.05, -1.78, 0.0], [-1.84, -0.75, 0.02], [-1.96, 0.72, 0.0], [-1.38, 1.48, -0.05]];
  const loopRed = subdivide(loopRedRaw, 6);
  const loopBlue = subdivide(loopBlueRaw, 6);
  buildSmoothTube(loopRedRaw, 0.082, matAorta, { segs: 16, smoothSteps: 6, parent: gDarah });
  buildSmoothTube(loopBlueRaw, 0.082, matVena, { segs: 16, smoothSteps: 6, parent: gDarah });

  const bodyNode = tagOrgan(new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 24), makeMat(0x1d4ed8, { roughness: 0.32 })), 'tubuh');
  bodyNode.scale.set(1.42, 0.64, 0.68); bodyNode.position.set(0, -1.96, 0);
  gDarah.add(bodyNode);

  // Smooth biconcave blood cells
  const rbcGeo = new THREE.TorusGeometry(0.084, 0.038, 14, 28);
  const rbcCells = [];
  for (let i = 0; i < 6; i++) {
    const r = new THREE.Mesh(rbcGeo, matAorta); gDarah.add(r);
    rbcCells.push({ mesh: r, loop: loopRed, t: i / 6 });
    const b = new THREE.Mesh(rbcGeo, matVena); gDarah.add(b);
    rbcCells.push({ mesh: b, loop: loopBlue, t: i / 6 });
  }

  const plaqueGroup = new THREE.Group();
  [[1.88, -0.45, 0.12], [1.72, -1.05, 0.12], [-1.88, -0.45, 0.08]].forEach(([x, y, z]) => {
    const pl = new THREE.Mesh(new THREE.SphereGeometry(0.15, 22, 18), matPlaque);
    pl.position.set(x, y, z);
    plaqueGroup.add(pl);
  });
  plaqueGroup.visible = false;
  gDarah.add(plaqueGroup);

  // =========================================================================
  // INTERACTION: Drag/Touch 360° Orbit + Wheel Zoom
  // =========================================================================
  let yaw = 0.24;
  let pitch = 0.08;
  let zoom = 1.0;
  let dragging = false;
  let lastX = 0, lastY = 0;
  const ac = new AbortController();

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  }, { signal: ac.signal });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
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

  function updateCamera() {
    const w = Math.max(100, container.clientWidth);
    const h = Math.max(100, container.clientHeight);
    const aspect = w / h;
    const halfH = 3.0 / zoom;
    const halfW = halfH * aspect;
    camera.left = -halfW; camera.right = halfW;
    camera.top = halfH; camera.bottom = -halfH;
    camera.updateProjectionMatrix();
    const maxPx = modest ? 620000 : 880000;
    const ratio = Math.min(window.devicePixelRatio || 1, modest ? 1.3 : 2, Math.sqrt(maxPx / (w * h)));
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    renderer.shadowMap.needsUpdate = true;
  }
  const ro = new ResizeObserver(updateCamera);
  ro.observe(container);
  updateCamera();

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    if (callbacks.onContextLost) callbacks.onContextLost();
  }, { signal: ac.signal });

  let destroyed = false;

  function update(st) {
    if (destroyed) return;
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
    const targetCol = st.airQuality === 'clean' ? colLungClean : colLungSmoke;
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
