# Procedural 3D Web Patterns

Reusable snippets distilled from the Arkana Kids (`src/benda.mjs`, `src/papan.mjs`,
`web/dunia.mjs`, `web/lapisan.mjs`) Three.js r182 architecture.

## 1. Geometry Baking (Multi-Part Group → 1 Draw Call)

Convert a procedural `THREE.Group` (with one opaque `MeshBasicMaterial` color per
mesh) into a single vertex-colored `BufferGeometry` with dominant-axis box UVs:

```js
function bake(group, { BufferGeometry, Float32BufferAttribute }) {
  const positions = [], normals = [], colors = []
  for (const child of group.children) {
    const { position, normal } = child.geometry.attributes
    const { r, g, b } = child.material.color
    positions.push(...position.array)
    normals.push(...normal.array)
    for (let i = 0; i < position.count; i++) colors.push(r, g, b)
    child.geometry.dispose()
    child.material.dispose()
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geo.setAttribute('normal', new Float32BufferAttribute(normals, 3))
  geo.setAttribute('color', new Float32BufferAttribute(colors, 3))

  // Project UVs along each triangle's dominant normal axis
  const uv = []
  for (let i = 0; i < positions.length; i += 9) {
    const [nx, ny, nz] = normals.slice(i, i + 3).map(Math.abs)
    const axis = nx >= ny && nx >= nz ? 0 : ny >= nz ? 1 : 2
    for (let j = i; j < i + 9; j += 3) {
      uv.push(positions[j + (axis === 0 ? 2 : 0)], positions[j + (axis === 1 ? 2 : 1)])
    }
  }
  geo.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  geo.center()
  return geo
}
```

> **Tip:** When calling `put(rawGeo, color, ...)`, convert indexed geometries to
> non-indexed (`raw.index ? raw.toNonIndexed() : raw`) and remove unused `uv`
> attributes before translating/rotating so every child has matching attributes.

## 2. Seamless 128×128 Procedural Textures + Normal Map

Pure-CPU seeded value noise with periodic wrap across tile edges (zero canvas,
zero decoded images). Keep `pixels` cached on CPU; allocate `DataTexture` per scene.

```js
const size = 128, mask = size - 1, tau = 2 * Math.PI
const mix = (a, b, t) => a + (b - a) * t
const smooth = t => t * t * (3 - 2 * t)
const unit = t => Math.max(0, Math.min(1, t))
const byte = t => Math.max(0, Math.min(255, Math.round(t)))

function lattice(random, n, m) {
  const cells = Float32Array.from({ length: n * m }, random)
  return (u, v) => {
    const x = (u - Math.floor(u)) * n, y = (v - Math.floor(v)) * m
    const a = Math.floor(x), b = Math.floor(y)
    const i = (a + 1) % n, j = (b + 1) % m, t = smooth(x - a)
    return mix(
      mix(cells[b * n + a], cells[b * n + i], t),
      mix(cells[j * n + a], cells[j * n + i], t),
      smooth(y - b)
    )
  }
}

function generateSurfaces(seed = 0x3a71f948) {
  const rand = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296)
  const warp = lattice(rand, 3, 5), fibre = lattice(rand, 7, 48)
  const stain = lattice(rand, 5, 5), chips = lattice(rand, 22, 23)
  const pores = lattice(rand, 46, 49), damp = lattice(rand, 4, 6)
  const height = new Float32Array(size * size), scuff = new Float32Array(size * size)
  const color = new Uint8Array(4 * size * size)
  const aged = new Uint8Array(4 * size * size)
  const normals = new Uint8Array(4 * size * size)

  // Hairline scratches along the grain
  for (let n = 0; n < 88; n++) {
    const x = rand() * size, y = rand() * size, slope = rand() - 0.5
    const len = 3 + Math.floor(rand() * 14)
    for (let j = 0; j < len; j++) {
      const idx = ((Math.round(y + j * slope) & mask) * size) + (Math.floor(x + j) & mask)
      scuff[idx] = Math.sin(Math.PI * j / len) * (0.55 + 0.45 * rand())
    }
  }

  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x, u = x / size, v = y / size
    const cloud = stain(u, v), chip = chips(u, v), pore = pores(u, v)
    const bend = v + 0.054 * (warp(u, v) - 0.5) + 0.016 * Math.sin(tau * (u + v * 2))
    const vein = (0.5 + 0.5 * Math.sin(tau * (bend * 12 + cloud * 0.55))) ** 5
    const thread = fibre(u, bend)
    const spot = smooth(unit((chip * 0.45 + pore * 0.55 - 0.72) * 5.4))
    const wear = scuff[i], dust = unit((cloud - 0.53) * 2)
    const light = 256 - 8 * dust - 11 * vein - 9 * thread - 14 * spot - 17 * wear + 3 * (pore - 0.5)
    const k = i * 4

    color[k] = byte(light)
    color[k + 1] = byte(light - 1 - dust * 3)
    color[k + 2] = byte(light - 3 - dust * 6)
    color[k + 3] = 255

    const moisture = 0.6 * damp(u, v) + 0.24 * chip + 0.16 * pore
    const moss = smooth(unit((moisture - 0.591) * 5.8))
    const base = light - 8 - 23 * dust - 14 * spot - 21 * wear + 9 * (pore - 0.5)
    aged[k] = byte(base - moss * 76)
    aged[k + 1] = byte(base - 4 - dust * 6 - moss * 14)
    aged[k + 2] = byte(base - 12 - dust * 15 - moss * 75)
    aged[k + 3] = 255

    height[i] = 0.27 * thread - 0.31 * vein - 0.43 * wear - 0.27 * spot + 0.32 * cloud + 0.105 * pore
  }

  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const k = (y * size + x) * 4
    const dx = height[y * size + ((x - 1) & mask)] - height[y * size + ((x + 1) & mask)]
    const dy = height[((y - 1) & mask) * size + x] - height[((y + 1) & mask) * size + x]
    const scale = 127.5 / Math.sqrt(1 + dx * dx + dy * dy)
    normals[k] = byte(127.5 + dx * scale)
    normals[k + 1] = byte(127.5 + dy * scale)
    normals[k + 2] = byte(127.5 + scale)
    normals[k + 3] = 255
  }
  return { color, aged, normals }
}
```

## 3. Shared Linear-Space Color Grading Shader

Inject a 4-float uniform `(contrast, saturation, warmHighlights, coolShadows)`
before `#include <colorspace_fragment>` so every scene shares **one** shader program:

```js
const marker = '#include <colorspace_fragment>'
const op = `
  {
    vec3 rgb = gl_FragColor.rgb;
    vec3 s = clamp(rgb, 0.0, 1.0);
    rgb += (smoothstep(vec3(0.0), vec3(1.0), s) - s) * toyGrade.x;
    float y = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
    rgb = mix(vec3(y), rgb, toyGrade.y);
    float sunlit = smoothstep(0.16, 0.89, y);
    vec3 tint = mix(vec3(-0.48, 0.22, 1.0) * toyGrade.w,
                    vec3(1.0, 0.48, -0.45) * toyGrade.z, sunlit);
    gl_FragColor.rgb = max(rgb * (1.0 + tint), vec3(0.0));
  }
  #include <colorspace_fragment>`

const uniforms = new WeakMap()
export function grade(material, values = [0.06, 1.07, 0.04, 0.035]) {
  const prev = uniforms.get(material)
  if (prev) { prev.value = values; return material }
  const uniform = { value: values }
  uniforms.set(material, uniform)
  const compile = material.onBeforeCompile
  const cacheKey = material.customProgramCacheKey()
  material.onBeforeCompile = function (shader, renderer) {
    compile.call(this, shader, renderer)
    shader.uniforms.toyGrade = uniform
    shader.fragmentShader = 'uniform vec4 toyGrade;\n' + shader.fragmentShader.replace(marker, op)
  }
  material.customProgramCacheKey = () => cacheKey + '|proc-grade-1'
  material.needsUpdate = true
  return material
}
```

## 4. Shared-Buffer Planar Water Reflection

Mirrors an `InstancedMesh` across `y = waterline` without duplicating geometry or
instance matrix buffers:

```js
function createReflection(parts, { InstancedMesh, MeshBasicMaterial }, waterline = -0.54, maxDepth = 2.25) {
  const surface = new MeshBasicMaterial({ color: 0x96dfe8, transparent: true, opacity: 0.30 })
  surface.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 vMirror;\n' + shader.vertexShader.replace(
      '#include <project_vertex>',
      `#include <project_vertex>
       vMirror = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`
    )
    shader.fragmentShader = 'varying vec3 vMirror;\n' + shader.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
       float depthBelow = ${waterline.toFixed(2)} - vMirror.y;
       if (depthBelow < 0.0 || depthBelow > ${maxDepth.toFixed(2)}) discard;
       float ripple = sin(41.0 * vMirror.z + 23.0 * depthBelow + 2.1 * vMirror.x);
       diffuseColor.a *= (1.0 - smoothstep(0.0, ${maxDepth.toFixed(2)}, depthBelow)) * (0.76 + 0.24 * ripple);`
    )
  }
  const mirror = new InstancedMesh(parts.geometry, surface, 0)
  mirror.instanceMatrix = parts.instanceMatrix
  mirror.scale.y = -1
  mirror.position.y = waterline * 2
  mirror.frustumCulled = false
  return mirror
}
```

## 5. Pixel Budget, Device Tier & Clean Disposal

```js
const modest = navigator.deviceMemory <= 3 || navigator.hardwareConcurrency <= 3
const shadowSize = modest ? 256 : 512
const maxPixels = 620000 // up to 840000 for full-viewport game boards

function resize(canvas, renderer, w, h, draft = false) {
  if (!w || !h) return
  const dpr = Math.min(devicePixelRatio || 1, draft ? 1.1 : (modest ? 1.3 : 2), Math.sqrt(maxPixels / (w * h)))
  renderer.setSize(Math.floor(w * dpr), Math.floor(h * dpr), false)
}

function destroy() {
  cancelAnimationFrame(frame)
  observer.disconnect()
  listeners.abort()
  shadow.dispose()
  mirror?.dispose()
  mirror?.material.dispose()
  textures.dispose()
  parts.dispose()
  geometry.dispose()
  material.dispose()
  renderer.dispose()
  if (!context.isContextLost()) renderer.forceContextLoss()
}
```
