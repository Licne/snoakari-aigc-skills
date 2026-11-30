# Offscreen WebGL & Procedural 3D / Shader Guide

Load this guide **only** when a scene genuinely benefits from GPU rendering—such as procedural 3D geometry with lighting/reflections (raymarching / SDF), liquid glass refraction, fluid aurora/plasma shaders, glow/glitch post-effects, or high-density GPU particles. For standard 2D typography, cards, and light 2.5D wireframes, stick to pure Canvas 2D.

> **Why Offscreen WebGL → `ctx.drawImage()`?**
> The Studio host's main `<canvas>` is always Canvas 2D so 60fps WebCodecs VP9/VP8 Alpha export, 60fps PNG sequence ZIP export, and crisp 2D text compositing work identically for every scene. By rendering WebGL on an offscreen canvas and compositing it onto `ctx`, you get full GPU power + transparent alpha export + 2D text overlays with **zero external libraries** and **100% `file://` compatibility**.

---

## 1. Quickest Path: `lib.createShaderLayer(fragmentSrc, opts?)`

Best for **raymarched 3D emblems/objects**, **fluid/aurora backdrops**, **procedural light/refraction**, and **fullscreen shader transitions**.

- Compiles a fullscreen triangle vertex shader automatically and passes `v_uv` (`0..1`).
- Supports both **WebGL 1** (`precision highp float;` + `gl_FragColor`) and **WebGL 2** (start shader with `#version 300 es`).
- Automatically injects built-in uniforms if declared in your shader:
  - `uniform float u_time;`
  - `uniform float u_duration;`
  - `uniform vec2 u_resolution;`
- Auto-converts custom `uniforms` values:
  - `number` / `boolean` → `float`
  - `[x, y]` / `[x, y, z]` / `[x, y, z, w]` → `vec2` / `vec3` / `vec4`
  - `'#rrggbb'` hex color string → normalized `vec3` (`0.0..1.0`) — pass `params.accent` directly!
  - `HTMLImageElement` / `HTMLCanvasElement` / `OffscreenCanvas` / `ImageBitmap` → auto-uploaded & bound as `sampler2D` (`UNPACK_FLIP_Y_WEBGL = true`, `CLAMP_TO_EDGE`, `LINEAR`) — ideal for GPU post-processing filters (glitch, liquid glass refraction, ripple, dissolve) on 2D text/logos or user images!
- Automatically caches compiled layers by `fragmentSrc` (up to 8 LRU entries), preventing WebGL context leaks even if called inside `render()`.

### Example: Transparent Raymarched 3D Prism + Crisp 2D Title Overlay

```js
(() => {
  const FRAG = `
    precision highp float;
    varying vec2 v_uv;
    uniform float u_time;
    uniform vec2 u_resolution;
    uniform vec3 u_accent;
    uniform float u_alpha;

    float sdOctahedron(vec3 p, float s) {
      p = abs(p);
      return (p.x + p.y + p.z - s) * 0.57735027;
    }

    mat2 rot(float a) {
      float c = cos(a), s = sin(a);
      return mat2(c, -s, s, c);
    }

    float map(vec3 p) {
      p.xz *= rot(u_time * 0.9);
      p.xy *= rot(u_time * 0.55);
      return sdOctahedron(p, 0.78);
    }

    vec3 calcNormal(vec3 p) {
      vec2 e = vec2(0.0015, 0.0);
      return normalize(vec3(
        map(p + e.xyy) - map(p - e.xyy),
        map(p + e.yxy) - map(p - e.yxy),
        map(p + e.yyx) - map(p - e.yyx)
      ));
    }

    void main() {
      vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) / min(u_resolution.x, u_resolution.y);
      vec3 ro = vec3(0.0, 0.0, 2.6);
      vec3 rd = normalize(vec3(p, -1.6));

      float d = 0.0;
      bool hit = false;
      for (int i = 0; i < 64; i++) {
        float h = map(ro + rd * d);
        if (h < 0.0015) { hit = true; break; }
        if (d > 6.0) break;
        d += h;
      }

      if (!hit) {
        gl_FragColor = vec4(0.0);
        return;
      }

      vec3 pos = ro + rd * d;
      vec3 n = calcNormal(pos);
      vec3 lightDir = normalize(vec3(0.6, 0.8, 0.9));
      float diff = max(dot(n, lightDir), 0.0);
      float spec = pow(max(dot(reflect(-lightDir, n), -rd), 0.0), 32.0);
      float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);

      vec3 col = mix(vec3(0.08, 0.10, 0.16), u_accent, 0.35 + diff * 0.65);
      col += vec3(1.0) * spec * 0.75 + u_accent * fresnel * 0.65;

      // Premultiply RGB by alpha for clean WebGL -> Canvas 2D transparent compositing
      float a = clamp(u_alpha, 0.0, 1.0);
      gl_FragColor = vec4(col * a, a);
    }
  `;

  window.CanvasMotionStudio.register({
    meta: { /* ... */ },
    schema: [ /* ... */ ],
    render(ctx, t, duration, params, lib) {
      const layer = lib.createShaderLayer(FRAG);
      const alpha = lib.ease.outCubic(lib.invLerp(0, 0.6, t)) * (1 - lib.ease.inCubic(lib.invLerp(duration - 0.6, duration, t)));
      if (alpha <= 0.001) return;

      // 1. Render GPU 3D prism onto the main transparent 2D canvas
      layer.renderTo(ctx, {
        width: lib.width,
        height: lib.height,
        t,
        duration,
        uniforms: {
          u_accent: params.accent, // hex string auto-converts to vec3
          u_alpha: alpha
        }
      });

      // 2. Composite crisp 2D typography on top
      ctx.save();
      ctx.globalAlpha = alpha;
      // ... draw 2D text/UI ...
      ctx.restore();
    }
  });
})();
```

---

## 2. Custom Geometry / GPU Particles: `lib.createWebGLLayer(opts?)`

Use `lib.createWebGLLayer({ depth: true })` when you need custom vertex buffers (e.g., 3D mesh triangles, instanced ribbons, or tens of thousands of `gl.POINTS` particles).

- Create the layer **once** in your scene's outer IIFE closure (never inside `render()`).
- Inside `render(ctx, t, duration, params, lib)`:
  1. Call `layer.resize(lib.width, lib.height)` (only reallocates when dimensions change).
  2. Clear with `gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);`.
  3. Draw your deterministic `t`-driven scene.
  4. Composite onto the Studio canvas via `layer.drawTo(ctx)`.

---

## 3. Essential Rules & Pitfalls

1. **Premultiplied Alpha Output**: `createWebGLLayer` / `createShaderLayer` use `premultipliedAlpha: true` by default (matching Canvas 2D compositing). Always output `vec4(color * alpha, alpha)` in transparent shaders so glowing edges and soft falloffs never get dark fringes or washed-out halos.
2. **Deterministic `t` Only**: Drive all rotation, noise, and particle math strictly from the `t` argument (`u_time`). Never use `Date.now()` or `performance.now()`—this guarantees timeline scrubbing and 60fps offline WebM/PNG export match frame-for-frame.
3. **Aspect-Safe Coordinates**: Always normalize screen coordinates by `min(u_resolution.x, u_resolution.y)` so your 3D object never stretches when the user switches between 16:9, 9:16 vertical, 1:1, and 21:9.
4. **Stay Within the Lightweight Sweet Spot**: Keep shaders self-contained and zero-dependency. Do **not** bundle heavy 3D frameworks or external `.glb` models over `file://`; use procedural SDFs, native WebGL geometry, and hybrid WebGL + Canvas 2D composition instead.
