# Scene Module Contract & Studio API Reference

Every scene lives in `<workspace>/scenes/<id>/scene.js` (optional assets in `<workspace>/scenes/<id>/assets/`) as a plain browser IIFE (no ES modules, for `file://` compatibility) registering via `window.CanvasMotionStudio.register(spec)`.

---

## 1. Module Specification (`CanvasMotionStudio.register(spec)`)

Text labels in `meta` and `schema` accept either a plain string (`'Title'`) or a bilingual object (`{ en: 'Title', zh: '主标题' }`), automatically adapting to the Studio's `EN / 中文` language toggle.

```js
(() => {
  window.CanvasMotionStudio.register({
    meta: {
      id: 'my-scene',            // Unique kebab-case identifier
      name: { en: 'My Scene', zh: '我的场景' },
      category: { en: 'Title', zh: '标题' },
      description: { en: 'Short note', zh: '简短说明' },
      width: 1920,               // Optional default width, defaults to 1920
      height: 1080,              // Optional default height, defaults to 1080
      lockAspect: false,         // Optional: true to lock Studio resolution switcher to width×height
      defaultDuration: 5.0,      // Seconds
      minDuration: 1.0,          // Optional, defaults to 0.5
      maxDuration: 60.0,         // Optional, defaults to 120.0 (supports long animations)
      defaultLoop: false         // Optional: true for seamless loops
    },

    // Declarative form schema — Studio auto-generates the right-hand inspector
    schema: [
      { key: 'title', label: { en: 'Title', zh: '主标题' }, type: 'text', default: 'HELLO', maxLength: 40, presets: ['HELLO', 'CHAPTER 01'] },
      { key: 'lines', label: { en: 'Lines', zh: '多行文案' }, type: 'textarea', default: 'Line 1\nLine 2', rows: 3 },
      { key: 'scale', label: { en: 'Scale', zh: '缩放' }, type: 'range', min: 0.5, max: 1.5, step: 0.05, default: 1.0, unit: 'x' },
      { key: 'count', label: { en: 'Count', zh: '数量' }, type: 'number', min: 0, max: 100, step: 1, default: 10 },
      { key: 'align', label: { en: 'Align', zh: '对齐' }, type: 'select', default: 'center', options: [
        { value: 'left', label: { en: 'Left', zh: '居左' } },
        { value: 'center', label: { en: 'Center', zh: '居中' } }
      ]},
      { key: 'accent', label: { en: 'Accent', zh: '强调色' }, type: 'color', default: '#a5b4fc' },
      { key: 'showRule', label: { en: 'Show Divider', zh: '显示分割线' }, type: 'checkbox', default: true },
      { key: 'logo', label: { en: 'Logo Image', zh: 'Logo 图片' }, type: 'image', default: '' },
      { key: 'bgm', label: { en: 'Custom Audio', zh: '自定义音效' }, type: 'audio', default: '' },
      { key: 'fontFamily', label: { en: 'Font', zh: '字体' }, type: 'font', default: '"Inter", "PingFang SC", sans-serif' }
    ],

    // Required: Canvas 2D frame renderer (canvas is pre-cleared to transparent by host)
    render(ctx, t, duration, params, lib) {
      // Draw using ctx (width = lib.width, height = lib.height)
    },

    // Optional: Synchronized Web Audio SFX/cue scheduler (live playback, WebM, and WAV export)
    scheduleAudio(audioCtx, dest, startTime, duration, params, sfx) {
      // Schedule nodes connected to `dest` relative to `startTime`
    }
  });
})();
```

---

## 2. Host Canvas Helper Library (`lib`) & Creative Rendering Freedom

Passed as the 5th argument to `render(ctx, t, duration, params, lib)`:

> **Creative Rendering Rule**: `ctx` is an unrestricted native `CanvasRenderingContext2D` and `lib.createWebGLLayer()` exposes a native `WebGL2RenderingContext`. Freely combine Canvas 2D, WebGL2 layers, and 2D→Shader `sampler2D` post-processing in the same scene—`lib.*` helpers below are strictly optional, so never let `lib.*` or the minimal `demo-snoakari` example limit your design.

- **Math**:
  - `lib.clamp(v, min, max)`
  - `lib.lerp(a, b, t)`
  - `lib.invLerp(a, b, v)` — clamped `0..1` progress between `a` and `b`
  - `lib.remap(v, inMin, inMax, outMin, outMax)`
- **Easing** (`lib.ease.*`, input clamped `0..1`):
  - `linear`, `outCubic`, `inCubic`, `inOutCubic`, `outQuart`, `outExpo`, `outBack`, `inOutSine`
- **Deterministic Random**:
  - `lib.prng(seed)` → returns a deterministic `() => number` in `[0, 1)`. Prefer over `Math.random()` so scrubbing and export match 1:1.
- **Typography Helpers**:
  - `lib.fitFontSize(ctx, text, maxWidth, maxSize, minSize, fontSpecFn)` — shrinks font size until `text` fits `maxWidth`.
  - `lib.wrapText(ctx, text, maxWidth)` — CJK & Latin friendly line wrapper using current `ctx.font`.
- **Image Assets (`file://`-Safe)**:
  - `lib.getImage(srcOrKey)` — resolves a DataURL (from a `type: 'image'` field) or a registered asset key (from `CanvasMotionStudio.registerAsset(key, dataUrl)`) and returns a cached, ready `HTMLImageElement` (or `null` while loading / empty). Never taints `<canvas>`.
- **Offscreen WebGL / Procedural 3D & Shader Helpers** (optional; see [webgl-shader-guide.md](./webgl-shader-guide.md) when needed):
  - `lib.createShaderLayer(fragmentSrc, opts?)` — zero-dependency cached fullscreen GLSL shader layer (`renderTo(ctx, { width, height, t, duration, uniforms })`), auto-converting `#rrggbb` to `vec3`, `HTMLImageElement`/`HTMLCanvasElement` to `sampler2D`, and preserving transparent alpha & preview scaling.
  - `lib.createWebGLLayer(opts?)` — raw offscreen WebGL2/WebGL1 layer (`{ canvas, gl, isWebGL2, resize, drawTo, dispose }`) with `preserveDrawingBuffer: true` for custom 3D meshes, multi-pass FBO post-processing, or GPU particles.
  - `lib.hexToRgb01(hex)` — converts `#rgb` / `#rrggbb` to normalized `[r, g, b]` in `0..1`.
- **Dimensions & Responsive Helpers** (Studio supports switching 16:9, 4K, 9:16, 4:3, 3:4, 21:9, 1:1, and custom `W × H` live):
  - `lib.width`, `lib.height` — active canvas dimensions.
  - `lib.aspect` — `lib.width / lib.height`.
  - `lib.isPortrait` — `true` when `lib.height > lib.width`.
  - `lib.scaleRef` — `Math.min(lib.width, lib.height) / 1080` (use as a responsive scale factor so scenes scale cleanly across 1080p, 4K, vertical, and ultrawide ratios).

---

## 3. Host Audio Primitives (`sfx`) & Creative Web Audio Freedom

Passed as the 6th argument to `scheduleAudio(audioCtx, dest, startTime, duration, params, sfx)`:

> **Creative Audio Rule**: `sfx.*` helpers below are strictly optional shortcuts—do **not** fall back to the same repetitive `whoosh + tick + sine chord` recipe. You have the full native Web Audio API via `audioCtx` (FM synthesis, filters, envelopes, `WaveShaperNode`, `DelayNode`/`ConvolverNode`, stereo panning, filtered-noise foley, rhythmic percussion) to design bespoke audio for each scene.

Optional convenience helpers on `sfx`:
- `sfx.createNoise(ctx, dur, color = 'pink')` — deterministic `'white'` or `'pink'` `AudioBuffer`.
- `sfx.tone(ctx, dest, { freq, endFreq, start, dur, type = 'sine', gain = 0.14, attack = 0.012, lpFreq })` — simple enveloped oscillator.
- `sfx.whoosh(ctx, dest, { start, dur = 0.45, fromFreq = 260, toFreq = 1400, gain = 0.14, q = 1.6, color = 'pink' })` — simple filtered noise sweep.
- `sfx.tick(ctx, dest, { start, freq = 640, gain = 0.07, dur = 0.035 })` — simple short click/tick.
- `sfx.chord(ctx, dest, freqs, start, dur, { gain = 0.1, stagger = 0.04, type = 'sine', lpFreq = 2200 })` — simple staggered multi-note chord.
- `sfx.playAudioData(ctx, dest, srcOrKey, { start = 0, offset = 0, dur = null, gain = 1.0 })` — plays a pre-decoded DataURL audio clip (from a `type: 'audio'` schema field or `CanvasMotionStudio.registerAsset(key, dataUrl)`). Note: if a scene uses registered audio keys not bound to a `type: 'audio'` schema field, list those keys in `meta.audioAssets: ['my-sfx']` so the host pre-decodes them before live playback and offline export.

> **Technical Audio Rule**: Always schedule all audio relative to `startTime` (never `0` or `Date.now()`), connect final output into `dest`, and never reference global `AudioContext` so `OfflineAudioContext` WAV/WebM rendering works identically to live playback.

---

## 4. Scene Folder Layout, Assets & Auto-Manifest (`file://`-Safe)

```text
scenes/
  <scene-id>/
    scene.js
    assets/           # Optional: bundled local images or audio
      brand-logo.js
      boom-sfx.js
```

Use the bundled zero-dependency CLI scripts (never print/write Base64 manually and never edit `engine/manifest.js` manually):

```bash
# 1. Convert local image/audio -> file://-safe registerAsset() wrapper
node "<skill-dir>/scripts/bundle-asset.js" "<input-file>" "<asset-key>" "<target-dir>/scenes/<scene-id>/assets/<asset-key>.js"

# 2. Auto-scan scenes/ and regenerate engine/manifest.js (assets ordered before scene.js)
node "<skill-dir>/scripts/sync-manifest.js" "<target-dir>"
```
