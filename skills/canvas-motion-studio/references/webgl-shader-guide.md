# Offscreen WebGL2 & Shader Guide (On-Demand)

Load this guide **only** when a scene uses GPU rendering—procedural 3D (raymarching / SDF / meshes), GLSL transitions, 2D→Shader post-processing filters (bloom, glitch, refraction, scanlines), or high-density GPU particles.

> **Why Offscreen WebGL → `ctx.drawImage()`?**
> The Studio host's main `<canvas>` stays Canvas 2D so 60fps offline Alpha WebM / PNG export, preview scaling, and crisp 2D text compositing work identically for every scene—with zero external libraries and 100% `file://` compatibility.

---

## 1. Quickest Path: `lib.createShaderLayer(fragmentSrc, opts?)`

Best for single-pass fullscreen shaders, procedural 3D SDFs, transitions, and 2D→Shader post-processing.

- Compiles a fullscreen triangle vertex shader automatically and passes `v_uv` (`0..1`).
- Supports both **WebGL 1** (`precision highp float;` + `gl_FragColor`) and **WebGL 2** (start with `#version 300 es`).
- Built-in uniforms (auto-injected if declared): `u_time` (`float`), `u_duration` (`float`), `u_resolution` (`vec2`).
- Auto-converted custom `uniforms`:
  - `number` / `boolean` → `float`
  - `[x, y]` / `[x, y, z]` / `[x, y, z, w]` → `vec2` / `vec3` / `vec4`
  - `'#rrggbb'` hex string → normalized `vec3` (`0..1`)
  - `HTMLImageElement` / `HTMLCanvasElement` / `OffscreenCanvas` / `ImageBitmap` → auto-uploaded & bound as `sampler2D` (`UNPACK_FLIP_Y_WEBGL = true`, `CLAMP_TO_EDGE`, `LINEAR`)
- Automatically caches compiled layers by `fragmentSrc` (up to 8 LRU entries) and adapts backing resolution to Studio preview scaling.

### Minimal Usage Skeleton (Including Optional `sampler2D` Post-Filter)

```js
const FRAG = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec3 u_accent;
  uniform sampler2D u_tex; // optional: pass an offscreen 2D canvas or lib.getImage(...)
  void main() {
    vec4 src = texture2D(u_tex, v_uv);
    // ... shader math ...
    // Premultiply RGB by alpha for clean WebGL -> Canvas 2D transparent compositing:
    gl_FragColor = vec4(src.rgb * src.a, src.a);
  }
`;

// Inside render(ctx, t, duration, params, lib):
const layer = lib.createShaderLayer(FRAG);
layer.renderTo(ctx, {
  width: lib.width,
  height: lib.height,
  t,
  duration,
  uniforms: { u_accent: params.accent, u_tex: offscreen2dCanvas }
});
```

---

## 2. Full Native WebGL2: `lib.createWebGLLayer(opts?)`

Use `lib.createWebGLLayer({ depth: true })` for custom 3D meshes, instanced GPU particles, or **multi-pass FBO post-processing pipelines** (e.g., dual-layer transitions + multi-level selective Bloom + final grading).

- Create the layer **once** in your scene's outer IIFE closure (never inside `render()`).
- Inside `render(ctx, t, duration, params, lib)`:
  1. Call `layer.resize(physW, physH)` (or `lib.width, lib.height`).
  2. Clear with `gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);`.
  3. Render deterministically from `t`.
  4. Composite onto the Studio canvas via `layer.drawTo(ctx, 0, 0, lib.width, lib.height)` so it stays aligned under any preview scale.

---

## 3. Essential Pitfalls

1. **Premultiplied Alpha**: `createWebGLLayer` / `createShaderLayer` default to `premultipliedAlpha: true`. Output `vec4(color * alpha, alpha)` in transparent shaders to avoid dark fringes.
2. **Deterministic `t` Only**: Drive all animation from `t` (`u_time`), never `Date.now()` or `performance.now()`.
3. **Aspect-Safe Coordinates**: Normalize coordinates by `min(u_resolution.x, u_resolution.y)` so 16:9, 9:16, 1:1, and 21:9 never stretch.
4. **Zero-Dependency `file://` Rule**: Keep shaders self-contained—do not import heavy external 3D frameworks or `.glb` models over `file://`.
