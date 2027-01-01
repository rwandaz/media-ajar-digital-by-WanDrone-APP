---
name: procedural-3d-web
description: >-
  Build lightweight, offline-ready, procedural 3D web apps and interactive games
  using Three.js + WebGL2 without external .glb/.obj model or image assets. Use
  this skill whenever the user wants to build 3D web scenes, interactive 3D boards,
  educational 3D games, or stylized toy-like 3D visuals with high FPS, small bundle
  size, procedural textures/normal maps, instanced rendering, planar water
  reflections, shadows, or 2D fallback.
---

# Procedural 3D Web (Arkana Pattern)

Build stylized, tactile, zero-asset-download 3D web experiences using pure Three.js,
bundled cleanly with `esbuild`, rendered on demand for mobile-friendly performance
and full offline support.

## Architecture Principles

1. **Zero external 3D/image assets by default**: Construct models procedurally in
   code using primitive helpers (`box`, `ball`, `drum`, `ring`, `rod`, `turned`,
   `tile`, `star`). Bake each multi-part model into **one vertex-colored
   `BufferGeometry`** with dominant-axis UV projection so every object type costs
   **1 draw call** via `InstancedMesh`.
2. **Pure-CPU procedural textures (no Canvas/network)**: Generate seamless 128×128
   `DataTexture` maps (`map`, `agedMap`, `normalMap`) from seeded periodic value
   noise with central-difference normals wrapped across tile edges. Cache immutable
   CPU pixel arrays globally, but allocate GPU textures per scene so disposing one
   scene never invalidates another.
3. **Lightweight stylized lighting & grading**:
   - `HemisphereLight` + warm key `DirectionalLight` (shadow caster) + cool rim light.
   - Atmospheric `Fog` tinted to the background.
   - `PCFShadowMap` with `renderer.shadowMap.autoUpdate = false`; only refresh
     shadows when geometry/layout settles (skip during drags/animations).
   - Inject a 4-float `uniform vec4 grade` via `onBeforeCompile` at
     `#include <colorspace_fragment>` for per-scene contrast, saturation, warm
     highlights, and cool shadows while sharing a single compiled shader program
     (`customProgramCacheKey`).
4. **Cheap planar water reflection**: Share the exact same `geometry` and
   `instanceMatrix` buffer as the main `InstancedMesh`, flip `scale.y = -1`,
   `depthWrite: false`, and fade/ripple/discard in a lightweight fragment shader.
5. **Demand-driven, pixel-budgeted rendering**:
   - Do **not** run a continuous `requestAnimationFrame` loop. Schedule a frame only
     on state change, resize, drag, or active tween; stop immediately when idle,
     hidden (`document.hidden`), or in 2D mode.
   - Cap back-buffer pixels:
     `ratio = Math.min(devicePixelRatio || 1, modest ? 1.3 : 2, Math.sqrt(maxPixels / (w * h)))`
     (use `~620_000`–`840_000` px max, `256` px shadow map on `deviceMemory <= 3`).
   - Optionally drop resolution briefly during slow drags and restore on pointer-up.
6. **Lazy WebGL2 & graceful 2D fallback**:
   - Keep Three.js out of the initial page load; dynamically `import()` the bundled
     runtime only when opening a 3D view.
   - Provide a synchronized 2D/DOM/SVG fallback driven by the same positions and
     state for devices without WebGL2, Save-Data mode, or `webglcontextlost`.
7. **Accessibility & clean lifecycle**:
   - Respect `matchMedia('(prefers-reduced-motion: reduce)')` (jump tweens to `t = 1`).
   - Bind DOM/canvas listeners with `AbortController`; on unmount cancel RAF,
     disconnect `ResizeObserver`, abort listeners, dispose shadow/textures/geometries/
     materials/renderer, and release context with `renderer.forceContextLoss()`.

## Build Workflow (Step-by-Step)

To keep token usage and complexity low, build in **vertical phases**:

1. **Core playable scene (no polish yet)**
   - Define the data/state model separately from the renderer (shared by 3D and 2D).
   - Add `esbuild` + `three` as `devDependencies`. Create a single lazy entry file
     (e.g., `src/scene.mjs`) that exports your board/stage factory and only the
     Three.js symbols your app uses.
   - Wire `OrthographicCamera` (clean toy/isometric feel) or `PerspectiveCamera`,
     basic lighting, `InstancedMesh`, and click/drag interaction via `Raycaster`
     or aligned DOM hit targets.
2. **Procedural models & baking**
   - Write a pure model factory module (e.g., `src/models.mjs`) that returns a
     `THREE.Group` with one opaque `MeshBasicMaterial({ color })` per part.
   - Bake each group into one non-indexed vertex-colored `BufferGeometry` with
     dominant-axis UV projection (see [references/patterns.md](./references/patterns.md)).
3. **Material polish & atmosphere**
   - Add the seamless 128×128 procedural texture set (`map`, `agedMap`, `normalMap`).
   - Attach the shared `grade(material, preset)` `onBeforeCompile` shader hook.
   - Add `PCFShadowMap` (`autoUpdate = false`), `Fog`, and (if water is present)
     the shared-buffer planar reflection.
4. **Hardening & optional 2D atlas**
   - Add reduced-motion support, `deviceMemory` scaling, `visibilitychange` pause,
     `webglcontextlost` fallback, and full `destroy()` cleanup.
   - For offline/no-WebGL 2D fallback, render headless snapshots of each model once
     into a WebP sprite atlas (e.g., via Playwright + FFmpeg `libwebp`).

## Bundle Script Example

```json
{
  "scripts": {
    "build:3d": "esbuild src/scene.mjs --bundle --minify --format=esm --target=es2020 --outfile=web/vendor/scene-3d.mjs"
  },
  "devDependencies": {
    "esbuild": "^0.27.0",
    "three": "^0.182.0"
  }
}
```

## Reference Implementation

Read [references/patterns.md](./references/patterns.md) when implementing:
- Procedural periodic `DataTexture` generator & `normalMap`
- `onBeforeCompile` linear-space color grading shader
- Geometry baking with dominant-axis box UV projection
- Shared-buffer planar water reflection shader
- Pixel-budgeted resize & clean `destroy()` checklist

## Verification Checklist

- [ ] No external `.glb`, `.obj`, `.png`, or `.jpg` requests in the 3D scene.
- [ ] Static scene renders **0 idle RAF frames** when untouched.
- [ ] Shadow map updates only on layout change (`autoUpdate = false`).
- [ ] Reduced motion skips/shortens transitions cleanly.
- [ ] `webglcontextlost` switches smoothly to 2D fallback or error state.
- [ ] Unmounting calls `destroy()` and disposes all GPU resources without errors.
- [ ] Tested on narrow mobile viewport (touch drag + tap) and desktop.
