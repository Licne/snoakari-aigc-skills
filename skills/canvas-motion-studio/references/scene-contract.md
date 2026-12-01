# Scene Module Contract & Studio API Reference

Every scene lives in its own self-contained folder `<workspace>/scenes/<id>/scene.js` (with optional scene-specific assets in `<workspace>/scenes/<id>/assets/`) as a plain browser script (IIFE) that registers itself with the Studio host via `window.CanvasMotionStudio.register(spec)`.

> **Why classic `<script>` + IIFE instead of ES Modules?**
> Video creators frequently double-click `index.html` directly over `file://`. Classic `<script>` tags loaded sequentially from `engine/manifest.js` work with zero CORS restrictions and zero build steps.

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

> **Creative Rendering Rule (Do NOT Limit Yourself to `lib.*`)**:
> `ctx` is a **100% full, unrestricted native `CanvasRenderingContext2D`**, and `lib.createWebGLLayer()` exposes a **100% native `WebGL2RenderingContext`**. You can freely combine Canvas 2D (`clip`, `globalCompositeOperation`, `ctx.filter`, `Path2D`, offscreen canvases, custom physics/particles) with WebGL2 layers or 2D→Shader `sampler2D` post-processing filters in the same scene. `lib` helpers below are strictly optional conveniences—never let `lib` or the minimal `demo-snoakari` example narrow your visual ambition. *(For one-off short films/MVs that do not need parameter reuse, `schema: []` is fully supported.)*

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

> **Creative Audio Rule (Do NOT Limit Yourself to `sfx.*`)**:
> The helpers below are **optional minimal shortcuts**, not a closed sound palette. Do **not** fall back to the same repetitive `whoosh + tick + sine chord` recipe for every scene! You have the full Web Audio API via `audioCtx` — design bespoke sound palettes that match each scene's visual aesthetic:
> - **Cinematic / Impact**: pitched sub-bass drops (`80Hz → 28Hz`), layered noise hits, resonant lowpass filter sweeps, algorithmic convolution/delay tails (`DelayNode` feedback or synthetic impulse `ConvolverNode`).
> - **Tactile / Mechanical / Editorial**: short filtered noise bursts (paper/ink/shutter foley), woody marimba/kalimba plucks (fast-decay harmonics), typewriter/relay clicks with slight pitch/timing jitter via `lib.prng`.
> - **Cyber / Retro / Arcade**: FM synthesis (modulator oscillator → carrier frequency), `WaveShaperNode` saturation/bit-crush curves, crisp square/sawtooth arpeggios, chiptune pitch slides.
> - **Organic / Ambient / Musical**: detuned dual-oscillator pads, stereo panning (`StereoPannerNode`), rhythmic percussion loops synced to visual beats, harmonic bell/glass overtones.

Optional convenience helpers on `sfx`:
- `sfx.createNoise(ctx, dur, color = 'pink')` — deterministic `'white'` or `'pink'` `AudioBuffer`.
- `sfx.tone(ctx, dest, { freq, endFreq, start, dur, type = 'sine', gain = 0.14, attack = 0.012, lpFreq })` — simple enveloped oscillator.
- `sfx.whoosh(ctx, dest, { start, dur = 0.45, fromFreq = 260, toFreq = 1400, gain = 0.14, q = 1.6, color = 'pink' })` — simple filtered noise sweep.
- `sfx.tick(ctx, dest, { start, freq = 640, gain = 0.07, dur = 0.035 })` — simple short click/tick.
- `sfx.chord(ctx, dest, freqs, start, dur, { gain = 0.1, stagger = 0.04, type = 'sine', lpFreq = 2200 })` — simple staggered multi-note chord.
- `sfx.playAudioData(ctx, dest, srcOrKey, { start = 0, offset = 0, dur = null, gain = 1.0 })` — plays a pre-decoded DataURL audio clip (from a `type: 'audio'` schema field or `CanvasMotionStudio.registerAsset(key, dataUrl)`). Note: if a scene uses registered audio keys not bound to a `type: 'audio'` schema field, list those keys in `meta.audioAssets: ['my-sfx']` so the host pre-decodes them before live playback and offline export.

> **Technical Audio Rule**: Always schedule all audio relative to `startTime` (never `0` or `Date.now()`), connect final output into `dest`, and never reference global `AudioContext` so `OfflineAudioContext` WAV/WebM rendering works identically to live playback.

---

## 4. Self-Contained Scene Folders, Assets & Auto-Manifest (`file://`-Safe)

Organize every scene in its own self-contained folder so deleting or sharing a scene is a single-folder operation:

```text
scenes/
  <scene-id>/
    scene.js
    assets/           # Optional: only when bundling local images or audio
      brand-logo.js
      boom-sfx.js
```

When the user hands you a local image (`logo.png`) or audio file (`boom.wav` / `bgm.mp3`), **never** print Base64 to stdout or write it manually with `write_file`. Run the built-in zero-dependency CLI helper to convert directly from disk to disk in milliseconds:

```bash
node "<skill-dir>/scripts/bundle-asset.js" "<input-file>" "brand-logo" "<target-dir>/scenes/<scene-id>/assets/brand-logo.js"
```

Then regenerate `<target-dir>/engine/manifest.js` automatically (do **not** manually read or edit `manifest.js`):

```bash
node "<skill-dir>/scripts/sync-manifest.js" "<target-dir>"
```

`sync-manifest.js` automatically orders each scene's `assets/*.js` before its `scene.js` and keeps legacy flat `scenes/*.js` files working seamlessly:

```js
window.CANVAS_MOTION_MANIFEST = [
  "scenes/demo-snoakari/scene.js",
  "scenes/my-scene/assets/brand-logo.js",
  "scenes/my-scene/scene.js"
];
```
