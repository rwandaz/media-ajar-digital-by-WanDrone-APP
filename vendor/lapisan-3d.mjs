// Seamless 128x128 procedural surface maps (pure CPU, no canvas/network).
// Adapted from the procedural-3d-web skill for Media Ajar Digital by WanDrone APP.
const SIZE = 128, MASK = SIZE - 1, TAU = 2 * Math.PI;
const mix = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
const unit = t => Math.max(0, Math.min(1, t));
const byte = t => Math.max(0, Math.min(255, Math.round(t)));

function lattice(rand, n, m) {
  const cells = Float32Array.from({ length: n * m }, rand);
  return (u, v) => {
    const x = (u - Math.floor(u)) * n, y = (v - Math.floor(v)) * m;
    const a = Math.floor(x), b = Math.floor(y);
    const i = (a + 1) % n, j = (b + 1) % m, t = smooth(x - a);
    return mix(
      mix(cells[b * n + a], cells[b * n + i], t),
      mix(cells[j * n + a], cells[j * n + i], t),
      smooth(y - b)
    );
  };
}

function generateSurfaces(seed = 0x3a71f948) {
  let s = seed >>> 0;
  const rand = () => ((s = Math.imul(s, 1664525) + 1013904223 >>> 0) / 4294967296);
  const warp = lattice(rand, 4, 4);
  const band = lattice(rand, 3, 18);
  const stain = lattice(rand, 6, 6);
  const craters = lattice(rand, 16, 16);
  const pores = lattice(rand, 40, 40);
  const height = new Float32Array(SIZE * SIZE);
  const color = new Uint8Array(4 * SIZE * SIZE);
  const normals = new Uint8Array(4 * SIZE * SIZE);

  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const i = y * SIZE + x, u = x / SIZE, v = y / SIZE;
      const cloud = stain(u, v), crater = craters(u, v), pore = pores(u, v);
      const sw = v + 0.045 * (warp(u, v) - 0.5);
      const stripe = 0.5 + 0.5 * Math.sin(TAU * (sw * 6 + cloud * 0.4));
      const detail = band(u, sw);
      const pit = smooth(unit((crater * 0.65 + pore * 0.35 - 0.66) * 4.8));
      const lum = 250 - 18 * stripe - 12 * detail - 20 * pit + 8 * (pore - 0.5);
      const k = i * 4;
      color[k] = byte(lum);
      color[k + 1] = byte(lum - 2 * stripe);
      color[k + 2] = byte(lum - 4 * stripe);
      color[k + 3] = 255;
      height[i] = 0.25 * stripe + 0.22 * detail - 0.45 * pit + 0.2 * cloud + 0.08 * pore;
    }
  }

  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const k = (y * SIZE + x) * 4;
      const dx = height[y * SIZE + ((x - 1) & MASK)] - height[y * SIZE + ((x + 1) & MASK)];
      const dy = height[((y - 1) & MASK) * SIZE + x] - height[((y + 1) & MASK) * SIZE + x];
      const scale = 127.5 / Math.sqrt(1 + dx * dx + dy * dy);
      normals[k] = byte(127.5 + dx * scale);
      normals[k + 1] = byte(127.5 + dy * scale);
      normals[k + 2] = byte(127.5 + scale);
      normals[k + 3] = 255;
    }
  }
  return { color, normals };
}

let cachedPixels = null;

export function createSurfaceTextures(THREE, seed = 0x3a71f948) {
  if (!cachedPixels) cachedPixels = generateSurfaces(seed);
  function make(name, data, isColor) {
    const tex = new THREE.DataTexture(data, SIZE, SIZE);
    tex.name = name;
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    tex.needsUpdate = true;
    return tex;
  }
  const map = make('Procedural Color', cachedPixels.color, true);
  const normalMap = make('Procedural Normal', cachedPixels.normals, false);
  return {
    map,
    normalMap,
    dispose() {
      map.dispose();
      normalMap.dispose();
    }
  };
}

// Linear-space color grading shader (contrast, saturation, warm highlights, cool shadows).
const GRADES = {
  angkasa: [0.09, 1.12, 0.035, 0.075],
  studio: [0.055, 1.06, 0.035, 0.025],
  alam: [0.06, 1.08, 0.04, 0.03],
};

const MARKER = '#include <colorspace_fragment>';
const OP = `
  {
    vec3 rgb = gl_FragColor.rgb;
    vec3 s = clamp(rgb, 0.0, 1.0);
    rgb += (smoothstep(vec3(0.0), vec3(1.0), s) - s) * wanGrade.x;
    float y = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
    rgb = mix(vec3(y), rgb, wanGrade.y);
    float sunlit = smoothstep(0.16, 0.89, y);
    vec3 tint = mix(vec3(-0.48, 0.22, 1.0) * wanGrade.w,
                    vec3(1.0, 0.48, -0.45) * wanGrade.z, sunlit);
    gl_FragColor.rgb = max(rgb * (1.0 + tint), vec3(0.0));
  }
  #include <colorspace_fragment>`;

const uniformMap = new WeakMap();
export function gradeMaterial(material, preset = 'angkasa') {
  const values = Array.isArray(preset) ? preset : (GRADES[preset] || GRADES.studio);
  const prev = uniformMap.get(material);
  if (prev) {
    prev.value = values;
    return material;
  }
  const uniform = { value: values };
  uniformMap.set(material, uniform);
  const prevCompile = material.onBeforeCompile;
  const cacheKey = material.customProgramCacheKey ? material.customProgramCacheKey() : '';
  material.onBeforeCompile = function (shader, renderer) {
    if (prevCompile) prevCompile.call(this, shader, renderer);
    shader.uniforms.wanGrade = uniform;
    shader.fragmentShader = 'uniform vec4 wanGrade;\n' + shader.fragmentShader.replace(MARKER, OP);
  };
  material.customProgramCacheKey = () => cacheKey + '|wan-grade-1';
  material.needsUpdate = true;
  return material;
}
