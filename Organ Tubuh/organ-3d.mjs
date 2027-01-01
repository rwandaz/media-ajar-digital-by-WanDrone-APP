// Procedural 3D Anatomical Organ Viewer — Clinical Reference Edition
// Faithful human anatomy & biomechanics (patient-right = viewer-left):
// - Real diaphragm contraction: base rim anchored at lower ribs, dome apex flattens downward on inhale
// - Asymmetric lungs: Right (3 lobes, shorter/wider), Left (2 lobes, narrower, cardiac notch)
// - Liver (viewer-left) + Gallbladder, J-shaped Stomach (viewer-right) -> C-duodenum, Cecum+Appendix -> Colon
// - Heart tilted toward viewer-right (apex down-left), SVC/IVC on viewer-left, Aortic arch curving viewer-right
// Uses shared vendor/procedural-3d.mjs (Three.js r182) + vendor/lapisan-3d.mjs.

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
  camera.position.set(0, 0.25, 14);
  camera.lookAt(0, 0, 0);

  // Neutral Cycles-like studio lighting (three-quarter view, sharp focus, soft shadows)
  scene.add(new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.38));
  const key = new THREE.DirectionalLight(0xfffcf7, 1.35);
  key.position.set(6, 9, 12);
  key.castShadow = true;
  const modest = (navigator.deviceMemory || 8) <= 3;
  key.shadow.mapSize.set(modest ? 256 : 512, modest ? 256 : 512);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xe0f2fe, 0.72);
  rim.position.set(-8, 3, -7);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xf8fafc, 0.5);
  fill.position.set(-3, -5, 7);
  scene.add(fill);

  const texSet = createSurfaceTextures(THREE, 0x5f23a91c);
  function makeMat(hex, opts = {}) {
    const m = new THREE.MeshStandardMaterial({
      color: new THREE.Color(hex),
      map: null,
      normalMap: opts.noTex ? null : texSet.normalMap,
      normalScale: new THREE.Vector2(opts.bump ?? 0.06, opts.bump ?? 0.06),
      roughness: opts.roughness ?? 0.34,
      metalness: opts.metalness ?? 0.02,
      transparent: !!opts.transparent,
      opacity: opts.opacity ?? 1,
      side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide
    });
    return gradeMaterial(m, 'studio');
  }

  function subdivide(pts, stepsPerSeg = 5) {
    if (pts.length < 2) return pts.slice();
    const out = [];
    const get = (idx) => pts[Math.max(0, Math.min(pts.length - 1, idx))];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
      for (let s = 0; s < stepsPerSeg; s++) {
        const t = s / stepsPerSeg, t2 = t * t, t3 = t2 * t;
        out.push([0, 1, 2].map(k =>
          0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)
        ));
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }

  function buildSmoothTube(rawPoints, radiusFn, mat, { segs = 22, smoothSteps = 5, parent = null } = {}) {
    const g = parent || new THREE.Group();
    const points = smoothSteps > 1 ? subdivide(rawPoints, smoothSteps) : rawPoints;
    const cylGeo = new THREE.CylinderGeometry(1, 1, 1, segs);
    const sphGeo = new THREE.SphereGeometry(1, segs, Math.max(12, Math.round(segs * 0.72)));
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
          seg.scale.set(rr, len * 1.05, rr);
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
    const c = Math.max(0, Math.min(1, t)) * (points.length - 1);
    const i = Math.min(points.length - 2, Math.floor(c));
    const f = c - i;
    return new THREE.Vector3(
      points[i][0] + (points[i + 1][0] - points[i][0]) * f,
      points[i][1] + (points[i + 1][1] - points[i][1]) * f,
      points[i][2] + (points[i + 1][2] - points[i][2]) * f
    );
  }

  // Anatomically tapered lung geometry with flat concave diaphragmatic base
  function makeLungLobe(mat, isLeft) {
    const profile = [
      new THREE.Vector2(0.01, -0.96),
      new THREE.Vector2(0.68, -0.95), // broad concave base resting on diaphragm dome!
      new THREE.Vector2(0.84, -0.78),
      new THREE.Vector2(0.82, -0.35),
      new THREE.Vector2(0.73, 0.12),
      new THREE.Vector2(0.56, 0.56),
      new THREE.Vector2(0.32, 0.88),
      new THREE.Vector2(0.01, 1.02)
    ];
    const geo = new THREE.LatheGeometry(profile, 44);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      // Flatten mediastinal (inner) face toward midline
      if (isLeft && x < 0) {
        x *= 0.65;
        // Real cardiac notch indentation on lower-medial edge of LEFT lung!
        if (y < -0.15 && y > -0.92 && z > -0.25) {
          const notch = Math.sin(((y + 0.92) / 0.77) * Math.PI);
          x += notch * 0.34;
        }
      } else if (!isLeft && x > 0) {
        x *= 0.68;
      }
      // Subtle concave arch underneath so lung cups over diaphragm dome
      if (y < -0.8) {
        const r = Math.hypot(x, z);
        y += Math.max(0, 0.14 - r * 0.14);
      }
      pos.setXYZ(i, x, y, z * 0.78);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }

  const root = new THREE.Group();
  scene.add(root);

  const ped = new THREE.Mesh(
    new THREE.CylinderGeometry(2.75, 2.92, 0.1, 64),
    makeMat(0xe5e7eb, { noTex: true, roughness: 0.75 })
  );
  ped.position.set(0, -2.42, 0);
  ped.receiveShadow = true;
  root.add(ped);

  function tagOrgan(obj, key) { obj.traverse(ch => { ch.userData.organ = key; }); return obj; }

  // =========================================================================
  // SCENE 1: SISTEM PERNAPASAN (Real asymmetric lobes + anchored diaphragm!)
  // =========================================================================
  const gNapas = new THREE.Group();
  root.add(gNapas);

  const matTrachea = makeMat(0xe9a4ae, { roughness: 0.42, bump: 0.04 });
  const matCartilage = makeMat(0xf1f5f9, { roughness: 0.26, bump: 0.03 });
  const colLungClean = new THREE.Color(0xe68494);
  const colLungSmoke = new THREE.Color(0x6b7280);
  const matLungR = makeMat(0xe68494, { roughness: 0.34, bump: 0.08 });
  const matLungL = makeMat(0xe27b8b, { roughness: 0.34, bump: 0.08 });
  const matFissure = makeMat(0x9f1239, { noTex: true, roughness: 0.6 });
  const matDiaphragm = makeMat(0xb93c28, { roughness: 0.44, bump: 0.07, doubleSide: true });
  const matAlveoli = makeMat(0xf8a8b7, { roughness: 0.3, bump: 0.05 });
  const matRib = makeMat(0xf1f5f9, { noTex: true, transparent: true, opacity: 0.22, roughness: 0.35 });
  const matNose = makeMat(0xebc1b2, { roughness: 0.46, bump: 0.04 });

  // Nasal bridge / airway entry
  const noseGroup = tagOrgan(new THREE.Group(), 'hidung');
  const noseBridge = new THREE.Mesh(new THREE.SphereGeometry(0.38, 32, 24), matNose);
  noseBridge.scale.set(0.9, 0.72, 1.0); noseBridge.position.set(0, 2.25, 0.14);
  noseGroup.add(noseBridge);
  const nostrilMat = makeMat(0x7c2d12, { noTex: true, roughness: 0.85 });
  [-0.12, 0.12].forEach(x => {
    const n = new THREE.Mesh(new THREE.SphereGeometry(0.095, 18, 14), nostrilMat);
    n.position.set(x, 2.02, 0.38); noseGroup.add(n);
  });
  gNapas.add(noseGroup);

  // Larynx (shield cartilage) + Trachea with C-rings + Carina bifurcation
  const tracheaGroup = tagOrgan(new THREE.Group(), 'trakea');
  const larynx = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.34, 32), matCartilage);
  larynx.position.set(0, 1.72, 0); tracheaGroup.add(larynx);
  const tTube = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.48, 32), matTrachea);
  tTube.position.set(0, 0.92, 0); tTube.castShadow = true; tracheaGroup.add(tTube);
  const cRingGeo = new THREE.TorusGeometry(0.185, 0.03, 16, 40);
  for (let i = 0; i < 10; i++) {
    const ring = new THREE.Mesh(cRingGeo, matCartilage);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 1.5 - i * 0.132, 0.01);
    tracheaGroup.add(ring);
  }
  // Right main bronchus is wider & steeper; left is narrower & more horizontal (real anatomy!)
  buildSmoothTube([[0, 0.2, 0], [-0.46, -0.1, 0], [-0.88, -0.34, 0.02]], 0.115, matCartilage, { segs: 20, smoothSteps: 4, parent: tracheaGroup });
  buildSmoothTube([[0, 0.2, 0], [0.52, -0.02, 0], [0.96, -0.22, 0.02]], 0.098, matCartilage, { segs: 20, smoothSteps: 4, parent: tracheaGroup });
  gNapas.add(tracheaGroup);

  // Lungs anchored from hilum (expands laterally & inferiorly without floating off diaphragm!)
  const lungsPivot = tagOrgan(new THREE.Group(), 'paru');
  lungsPivot.position.set(0, 0.52, 0);

  // Patient's RIGHT lung (viewer's LEFT): broader, slightly shorter, 3 lobes (horizontal + oblique fissure)
  const rightLung = new THREE.Group();
  rightLung.position.set(-0.88, -0.96, 0);
  const rMesh = makeLungLobe(matLungR, false);
  rMesh.scale.set(1.06, 1.0, 1.0);
  const rHoriz = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.016, 12, 40, Math.PI * 0.95), matFissure);
  rHoriz.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.55); rHoriz.position.set(-0.14, 0.02, 0.08);
  const rObliq = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.016, 12, 40, Math.PI * 1.05), matFissure);
  rObliq.rotation.set(Math.PI * 0.42, 0.28, Math.PI * 0.52); rObliq.position.set(-0.1, -0.36, 0.08);
  rightLung.add(rMesh, rHoriz, rObliq);
  lungsPivot.add(rightLung);

  // Patient's LEFT lung (viewer's RIGHT): narrower, slightly taller, 2 lobes + cardiac notch!
  const leftLung = new THREE.Group();
  leftLung.position.set(0.92, -0.98, 0);
  const lMesh = makeLungLobe(matLungL, true);
  lMesh.scale.set(0.96, 1.04, 1.0);
  const lObliq = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.016, 12, 40, Math.PI * 1.02), matFissure);
  lObliq.rotation.set(Math.PI * 0.42, -0.3, -Math.PI * 0.52); lObliq.position.set(0.12, -0.18, 0.08);
  leftLung.add(lMesh, lObliq);
  lungsPivot.add(leftLung);
  gNapas.add(lungsPivot);

  // Subtle translucent ribcage arcs
  for (let i = 0; i < 4; i++) {
    const ry = 0.24 - i * 0.44;
    const rw = 1.66 + Math.sin(i * 0.65) * 0.14;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(rw, 0.032, 12, 52, Math.PI * 1.3), matRib);
    rib.rotation.x = Math.PI * 0.48;
    rib.rotation.z = -Math.PI * 0.15;
    rib.position.set(0, ry, 0.16);
    gNapas.add(rib);
  }

  // Realistically anchored DIAPHRAGM:
  // Outer rim stays FIXED at the lower rib margin (y = -1.48).
  // ONLY the dome height (scale.y) flattens downward on INHALE and arches upward on EXHALE!
  const diaphragmBase = tagOrgan(new THREE.Group(), 'diafragma');
  diaphragmBase.position.set(0, -1.52, 0);
  const rightDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.95, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.5),
    matDiaphragm
  );
  rightDome.position.set(-0.76, 0, 0); // slightly higher right hemidiaphragm (liver underneath!)
  rightDome.scale.set(1.05, 0.52, 0.72);
  const leftDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.92, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.5),
    matDiaphragm
  );
  leftDome.position.set(0.76, 0, 0);
  leftDome.scale.set(1.02, 0.44, 0.72);
  const centralTendon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.48, 0.06, 28),
    makeMat(0xe2e8f0, { noTex: true, roughness: 0.48 })
  );
  centralTendon.position.set(0, 0.28, 0);
  centralTendon.scale.set(1.3, 1, 0.78);
  diaphragmBase.add(rightDome, leftDome, centralTendon);
  gNapas.add(diaphragmBase);

  // Alveoli zoomed cluster (right side)
  const alveoliGroup = tagOrgan(new THREE.Group(), 'alveolus');
  alveoliGroup.position.set(2.48, -0.05, 0.18);
  buildSmoothTube([[-0.76, 0.22, -0.04], [-0.24, 0.06, 0]], 0.036, matCartilage, { segs: 14, smoothSteps: 3, parent: alveoliGroup });
  const alvGeo = new THREE.SphereGeometry(0.14, 24, 20);
  [[0, 0.16, 0], [0.16, 0.06, 0.08], [-0.15, 0.05, 0.1], [0.06, -0.12, 0.12],
   [-0.12, -0.13, -0.05], [0.18, -0.08, -0.08], [0, 0.02, -0.14], [0.02, -0.24, 0.02]].forEach(([x, y, z]) => {
    const b = new THREE.Mesh(alvGeo, matAlveoli);
    b.position.set(x, y, z); alveoliGroup.add(b);
  });
  gNapas.add(alveoliGroup);

  // Air particles (O2 blue / CO2 amber / smoke grey)
  const airPGroup = new THREE.Group(); gNapas.add(airPGroup);
  const airPGeo = new THREE.SphereGeometry(0.068, 14, 12);
  const airPMatClean = makeMat(0x0284c7, { noTex: true, roughness: 0.2 });
  const airPMatOut = makeMat(0xf59e0b, { noTex: true, roughness: 0.22 });
  const airPMatSmoke = makeMat(0x475569, { noTex: true, roughness: 0.85 });
  const airParticles = Array.from({ length: 14 }, (_, i) => {
    const m = new THREE.Mesh(airPGeo, airPMatClean);
    airPGroup.add(m);
    return { mesh: m, t: i / 14, side: i % 2 === 0 ? -1 : 1 };
  });

  // =========================================================================
  // SCENE 2: SISTEM PENCERNAAN (Liver viewer-left, Stomach J viewer-right, Cecum+Appendix!)
  // =========================================================================
  const gCerna = new THREE.Group();
  root.add(gCerna);
  gCerna.visible = false;

  const matMouth = makeMat(0xe11d48, { roughness: 0.36, bump: 0.04 });
  const matTeeth = makeMat(0xf8fafc, { noTex: true, roughness: 0.2 });
  const matEsoph = makeMat(0xee958d, { roughness: 0.4, bump: 0.05 });
  const matLiver = makeMat(0x7c1d1d, { roughness: 0.28, bump: 0.08 });
  const matGall = makeMat(0x16a34a, { roughness: 0.3, bump: 0.04 });
  const matStomach = makeMat(0xd97336, { roughness: 0.34, bump: 0.08 });
  const matColon = makeMat(0x2a7d50, { roughness: 0.4, bump: 0.08 });
  const matSmall = makeMat(0xe59f47, { roughness: 0.36, bump: 0.06 });

  const mouthGroup = tagOrgan(new THREE.Group(), 'mulut');
  const lips = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.078, 20, 44), matMouth);
  lips.scale.set(1.25, 0.65, 0.8); lips.position.set(0, 2.24, 0.14); mouthGroup.add(lips);
  const toothGeo = new THREE.SphereGeometry(0.044, 12, 10);
  for (let i = -2; i <= 2; i++) {
    const t = new THREE.Mesh(toothGeo, matTeeth);
    t.scale.set(0.9, 1.25, 0.7); t.position.set(i * 0.088, 2.29, 0.19); mouthGroup.add(t);
  }
  gCerna.add(mouthGroup);

  const esophGroup = tagOrgan(new THREE.Group(), 'kerongkongan');
  buildSmoothTube([[0, 2.12, 0.04], [0, 1.48, -0.06], [0.06, 0.88, -0.04], [0.24, 0.52, 0.0]], 0.105, matEsoph, { segs: 20, smoothSteps: 4, parent: esophGroup });
  gCerna.add(esophGroup);

  // Wedge-shaped Liver (viewer-LEFT = patient RIGHT!) + pear-shaped Gallbladder
  const liverGroup = new THREE.Group();
  const livR = new THREE.Mesh(new THREE.SphereGeometry(0.76, 36, 28), matLiver);
  livR.scale.set(1.06, 0.58, 0.62); livR.position.set(-0.68, 0.62, 0.14); livR.rotation.z = -0.22; livR.castShadow = true;
  const livL = new THREE.Mesh(new THREE.SphereGeometry(0.52, 32, 24), matLiver);
  livL.scale.set(1.18, 0.42, 0.52); livL.position.set(-0.08, 0.72, 0.1); livL.rotation.z = 0.24;
  const gall = new THREE.Mesh(new THREE.SphereGeometry(0.125, 22, 18), matGall);
  gall.scale.set(0.82, 1.38, 0.82); gall.position.set(-0.56, 0.22, 0.34);
  liverGroup.add(livR, livL, gall);
  gCerna.add(liverGroup);

  // Anatomically accurate J-shaped Stomach (fundus up, pylorus curving back medially to C-duodenum!)
  const stomachGroup = tagOrgan(new THREE.Group(), 'lambung');
  const stPts = [
    [0.24, 0.52, 0.0],  // cardia
    [0.54, 0.62, 0.04], // fundus (upper dome!)
    [0.82, 0.3, 0.1],   // greater curvature body
    [0.74, -0.14, 0.1], // antrum
    [0.34, -0.28, 0.06],// pylorus curving back medially!
    [-0.02, -0.14, 0.0] // duodenum start
  ];
  buildSmoothTube(stPts, t => 0.13 + Math.sin(t * Math.PI) * 0.28, matStomach, { segs: 26, smoothSteps: 5, parent: stomachGroup });
  gCerna.add(stomachGroup);

  // C-shaped Duodenum curving into Jejunum/Ileum loops
  const smallGroup = tagOrgan(new THREE.Group(), 'ususHalus');
  const smallPts = [[-0.02, -0.14, 0.0], [-0.26, -0.34, -0.02], [-0.08, -0.52, 0.04]];
  for (let i = 0; i <= 50; i++) {
    const u = i / 50;
    smallPts.push([
      Math.sin(u * Math.PI * 5.2) * 0.54,
      -0.55 - u * 1.08,
      Math.cos(u * Math.PI * 10.4) * 0.14 + 0.05
    ]);
  }
  buildSmoothTube(smallPts, 0.105, matSmall, { segs: 16, smoothSteps: 2, parent: smallGroup });
  gCerna.add(smallGroup);

  // Large Intestine: Cecum + Appendix (viewer-LEFT bottom!) -> Ascending -> Transverse -> Descending -> Sigmoid -> Rectum
  const colonGroup = tagOrgan(new THREE.Group(), 'ususBesar');
  const colonPts = [
    [-0.92, -1.62, 0.04], // cecum (viewer-left lower)
    [-0.94, -1.08, 0.08], // ascending colon
    [-0.9, -0.45, 0.1],   // hepatic flexure
    [-0.45, -0.32, 0.16], // transverse colon
    [0.05, -0.34, 0.18],
    [0.52, -0.32, 0.16],
    [0.92, -0.44, 0.1],   // splenic flexure
    [0.94, -1.02, 0.08],  // descending colon
    [0.86, -1.56, 0.06],
    [0.54, -1.78, 0.04],  // sigmoid colon S-bend
    [0.14, -1.84, 0.0],
    [0.0, -2.18, -0.02]   // rectum
  ];
  buildSmoothTube(colonPts, (t) => 0.18 + Math.sin(t * 32) * 0.02, matColon, { segs: 20, smoothSteps: 4, parent: colonGroup });
  // Tiny Appendix hanging from cecum!
  buildSmoothTube([[-0.92, -1.72, 0.08], [-0.84, -1.96, 0.12], [-0.74, -2.02, 0.08]], 0.048, matColon, { segs: 12, smoothSteps: 3, parent: colonGroup });
  gCerna.add(colonGroup);

  const digestSpline = subdivide([
    [0, 2.22, 0.2], [0, 1.48, 0.08], [0.24, 0.52, 0.1], [0.76, 0.12, 0.22], [0.24, -0.26, 0.18],
    ...smallPts.filter((_, idx) => idx % 7 === 0).map(p => [p[0], p[1], p[2] + 0.14]),
    ...colonPts.map(p => [p[0], p[1], p[2] + 0.18])
  ], 3);
  const bolusMat = makeMat(0x84cc16, { noTex: true, roughness: 0.22 });
  const bolusMesh = new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 20), bolusMat);
  gCerna.add(bolusMesh);

  // =========================================================================
  // SCENE 3: PEREDARAN DARAH & JANTUNG (Real tilted apex -> viewer-RIGHT!)
  // =========================================================================
  const gDarah = new THREE.Group();
  root.add(gDarah);
  gDarah.visible = false;

  const matHeartMuscle = makeMat(0xb81d3e, { roughness: 0.3, bump: 0.09 });
  const matAtrium = makeMat(0x931532, { roughness: 0.34, bump: 0.07 });
  const matAorta = makeMat(0xdc2626, { roughness: 0.26, bump: 0.03 });
  const matVena = makeMat(0x1d4ed8, { roughness: 0.28, bump: 0.03 });
  const matPlaque = makeMat(0xf59e0b, { roughness: 0.4, bump: 0.1 });

  const dLungL = makeLungLobe(makeMat(0xf1a1b0, { roughness: 0.4, bump: 0.06 }), false);
  dLungL.scale.set(0.68, 0.62, 0.52); dLungL.position.set(-1.42, 1.48, -0.15);
  const dLungR = makeLungLobe(makeMat(0xf1a1b0, { roughness: 0.4, bump: 0.06 }), true);
  dLungR.scale.set(0.64, 0.62, 0.52); dLungR.position.set(1.42, 1.48, -0.15);
  gDarah.add(tagOrgan(dLungL, 'darahParu'), tagOrgan(dLungR, 'darahParu'));

  // Anatomically tilted Heart: apex points DOWN and to PATIENT'S LEFT (VIEWER'S RIGHT!)
  const heartPivot = tagOrgan(new THREE.Group(), 'jantung');
  heartPivot.position.set(0.06, -0.05, 0.16);

  const ventL = new THREE.Mesh(new THREE.SphereGeometry(0.68, 40, 32), matHeartMuscle);
  ventL.scale.set(0.84, 1.2, 0.8); ventL.position.set(0.28, -0.28, 0.02); ventL.rotation.z = -0.34; ventL.castShadow = true;
  const ventR = new THREE.Mesh(new THREE.SphereGeometry(0.58, 36, 28), matHeartMuscle);
  ventR.scale.set(0.82, 1.04, 0.78); ventR.position.set(-0.24, -0.2, 0.1); ventR.rotation.z = -0.24; ventR.castShadow = true;
  const atrR = new THREE.Mesh(new THREE.SphereGeometry(0.38, 30, 24), matAtrium); // patient's RIGHT (viewer-left)
  atrR.position.set(-0.38, 0.4, 0.04);
  const atrL = new THREE.Mesh(new THREE.SphereGeometry(0.35, 30, 24), matAtrium); // patient's LEFT (viewer-right)
  atrL.position.set(0.32, 0.42, -0.08);
  heartPivot.add(ventL, ventR, atrR, atrL);

  // Iconic Aortic Arch curving UP and to VIEWER-RIGHT (patient's left!) with 3 superior branches
  buildSmoothTube([[0.04, 0.44, 0.04], [-0.02, 1.0, 0.08], [0.22, 1.22, 0.02], [0.46, 0.98, -0.08], [0.32, 0.3, -0.18]], 0.15, matAorta, { segs: 24, smoothSteps: 5, parent: heartPivot });
  buildSmoothTube([[-0.02, 1.12, 0.06], [-0.08, 1.54, 0.06]], 0.058, matAorta, { segs: 16, smoothSteps: 3, parent: heartPivot }); // brachiocephalic
  buildSmoothTube([[0.16, 1.22, 0.04], [0.16, 1.6, 0.04]], 0.048, matAorta, { segs: 16, smoothSteps: 3, parent: heartPivot });   // left common carotid
  buildSmoothTube([[0.34, 1.16, -0.02], [0.38, 1.54, -0.02]], 0.046, matAorta, { segs: 16, smoothSteps: 3, parent: heartPivot });// left subclavian

  // Superior & Inferior Vena Cava on VIEWER-LEFT (patient's right!)
  buildSmoothTube([[-0.44, 0.56, 0.0], [-0.48, 1.44, -0.02]], 0.14, matVena, { segs: 20, smoothSteps: 4, parent: heartPivot });
  buildSmoothTube([[-0.42, 0.24, -0.1], [-0.42, -0.98, -0.12]], 0.135, matVena, { segs: 20, smoothSteps: 4, parent: heartPivot });

  // Pulmonary Trunk bifurcating to both lungs
  buildSmoothTube([[-0.18, 0.32, 0.24], [-0.14, 0.8, 0.22], [-0.72, 0.96, 0.04]], 0.098, matVena, { segs: 18, smoothSteps: 4, parent: heartPivot });
  buildSmoothTube([[-0.14, 0.8, 0.22], [0.58, 0.92, 0.02]], 0.09, matVena, { segs: 18, smoothSteps: 4, parent: heartPivot });

  // Anterior Interventricular Coronary Artery wrapping diagonally over ventricles
  buildSmoothTube([[-0.06, 0.24, 0.56], [0.08, -0.18, 0.62], [0.22, -0.62, 0.48]], 0.024, matAorta, { segs: 12, smoothSteps: 4, parent: heartPivot });
  gDarah.add(heartPivot);

  const loopRedRaw = [[1.42, 1.45, 0], [1.98, 0.68, 0.06], [1.84, -0.78, 0.1], [1.05, -1.76, 0.06], [0.0, -1.94, 0.05]];
  const loopBlueRaw = [[0.0, -1.94, -0.05], [-1.05, -1.76, 0.0], [-1.84, -0.78, 0.02], [-1.98, 0.68, 0.0], [-1.42, 1.45, -0.05]];
  const loopRed = subdivide(loopRedRaw, 6);
  const loopBlue = subdivide(loopBlueRaw, 6);
  buildSmoothTube(loopRedRaw, 0.078, matAorta, { segs: 16, smoothSteps: 6, parent: gDarah });
  buildSmoothTube(loopBlueRaw, 0.078, matVena, { segs: 16, smoothSteps: 6, parent: gDarah });

  const bodyNode = tagOrgan(new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 24), makeMat(0x1d4ed8, { roughness: 0.32 })), 'tubuh');
  bodyNode.scale.set(1.42, 0.6, 0.66); bodyNode.position.set(0, -1.94, 0);
  gDarah.add(bodyNode);

  const rbcGeo = new THREE.TorusGeometry(0.082, 0.036, 14, 28);
  const rbcCells = [];
  for (let i = 0; i < 6; i++) {
    const r = new THREE.Mesh(rbcGeo, matAorta); gDarah.add(r);
    rbcCells.push({ mesh: r, loop: loopRed, t: i / 6 });
    const b = new THREE.Mesh(rbcGeo, matVena); gDarah.add(b);
    rbcCells.push({ mesh: b, loop: loopBlue, t: i / 6 });
  }

  const plaqueGroup = new THREE.Group();
  [[1.88, -0.45, 0.12], [1.72, -1.05, 0.12], [-1.88, -0.45, 0.08]].forEach(([x, y, z]) => {
    const pl = new THREE.Mesh(new THREE.SphereGeometry(0.145, 22, 18), matPlaque);
    pl.position.set(x, y, z); plaqueGroup.add(pl);
  });
  plaqueGroup.visible = false;
  gDarah.add(plaqueGroup);

  // =========================================================================
  // INTERACTION: Three-quarter default view, Drag/Touch 360° Orbit, Wheel Zoom
  // =========================================================================
  let yaw = 0.28;
  let pitch = 0.08;
  let zoom = 1.0;
  let dragging = false;
  let lastX = 0, lastY = 0;
  const ac = new AbortController();

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing';
  }, { signal: ac.signal });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    yaw += (e.clientX - lastX) * 0.011;
    pitch = Math.max(-0.65, Math.min(0.65, pitch + (e.clientY - lastY) * 0.008));
    lastX = e.clientX; lastY = e.clientY;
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
    const halfH = 2.95 / zoom;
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

    // 1. REAL BIOMECHANICS: Diaphragm base rim stays ANCHORED to ribs while dome height flattens on inhale!
    const e = st.expand; // 0 = exhaled (domed high), 1 = inhaled (flattened low)
    const rightDomeH = 0.54 - e * 0.4; // flattens from 0.54 down to 0.14 on inhale!
    const leftDomeH = 0.46 - e * 0.34; // left slightly lower than right
    rightDome.scale.set(1.05, rightDomeH, 0.72);
    leftDome.scale.set(1.02, leftDomeH, 0.72);
    centralTendon.position.y = 0.3 - e * 0.22;

    // Lungs expand downward (following the flattening diaphragm) and outward laterally!
    lungsPivot.scale.set(0.95 + e * 0.085, 0.94 + e * 0.14, 0.95 + e * 0.085);
    alveoliGroup.scale.setScalar(0.92 + e * 0.18);

    const targetCol = st.airQuality === 'clean' ? colLungClean : colLungSmoke;
    matLungR.color.lerp(targetCol, 0.14);
    matLungL.color.lerp(targetCol, 0.14);
    const dir = st.inhaling ? 1 : -1;
    airParticles.forEach(p => {
      p.t = (p.t + 0.012 * dir + 1) % 1;
      const spread = p.t > 0.5 ? (p.t - 0.5) * 1.45 * p.side : 0;
      p.mesh.position.set(spread, 2.04 - p.t * 2.6, 0.12);
      p.mesh.material = st.airQuality === 'clean' ? (st.inhaling ? airPMatClean : airPMatOut) : airPMatSmoke;
    });

    // 2. Pencernaan
    bolusMesh.position.copy(interpPolyline(digestSpline, st.digestProgress));
    bolusMat.color.set(st.foodColor || '#84cc16');
    bolusMesh.scale.setScalar(st.digestProgress > 0.72 ? 0.72 : 1.0);
    const churn = (st.digestProgress > 0.18 && st.digestProgress < 0.36) ? 1 + Math.sin(performance.now() * 0.012) * 0.045 : 1;
    stomachGroup.scale.set(churn, 2 - churn, churn);

    // 3. Peredaran darah
    heartPivot.scale.setScalar(st.heartBeat || 1);
    plaqueGroup.visible = !st.vesselHealthy;
    const spd = (st.bpm / 60) * (st.vesselHealthy ? 0.0085 : 0.0038);
    rbcCells.forEach(c => {
      c.t = (c.t + spd) % 1;
      c.mesh.position.copy(interpPolyline(c.loop, c.t));
      c.mesh.rotation.x += 0.06;
      c.mesh.rotation.y += 0.04;
    });

    renderer.render(scene, camera);
  }

  return {
    update,
    resetView() { yaw = 0.28; pitch = 0.08; zoom = 1.0; updateCamera(); },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      ro.disconnect(); ac.abort(); texSet.dispose(); renderer.dispose();
      if (canvas.isConnected) renderer.forceContextLoss?.();
    }
  };
}
