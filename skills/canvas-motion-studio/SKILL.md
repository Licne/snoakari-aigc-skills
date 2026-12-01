---
name: canvas-motion-studio
description: >-
  Zero-build local WebUI studio for creating, managing, and exporting HTML5
  Canvas 2D, WebGL2/GLSL, and Web Audio motion graphics—from reusable
  transparent overlays (titles, lower-thirds, transitions, loops, OBS) to
  multi-shot animated short films and MVs, with customizable inspector controls
  and offline transparent video/audio export.
license: MIT
metadata:
  author: Licne
  repository: https://github.com/Licne/snoakari-aigc-skills
  version: "0.3.2"
---

# Canvas Motion Studio Skill

> **Core Rule**: Never rebuild players, timelines, or exporters—the fixed Studio host handles all of them. Focus 100% on creative scenes with zero aesthetic bias, zero mandatory motion structure, and full native Canvas 2D, WebGL2, and Web Audio power.

---

## Step 1: Discovery Interview (Clarify Before Coding)

Do **not** guess the user's aesthetic or pacing when details are missing. Ask concise questions covering **only** what is not yet specified:

1. **Mode & Parameters**:
   - **Reusable Overlay / Template**: which fields should be editable in `schema`?
   - **One-Off Short Film / MV / Multi-Shot Animation**: default to **`schema: []`** (or 1–3 global toggles only if requested) so effort stays focused on visuals and choreography.
2. **Visual Style & Exclusions**: What aesthetic direction does the user want, and what clichés should be **avoided**? *(Only read [style-and-motion-guide.md](./references/style-and-motion-guide.md) if the user is unsure and asks for style ideas.)*
3. **Framing & Backdrop**: Aspect ratio (`16:9` default, `9:16` vertical, or custom), placement, and transparent vs. opaque backdrop.
4. **Motion Structure & Duration**: Pacing (one-shot reveal, seamless loop, stinger wipe, multi-beat sequence, or narrative short) and target `duration` / `defaultLoop`.
5. **Audio**: Procedural Web Audio SFX/music (and tonal character), user-supplied audio file, or silent.

Keep it brief (1 round of 3–5 bullets). **Fast-Track Rule**: If the user already specified everything clearly, or asks to "just build a first draft / 直接做 / 先出一版看看", skip the interview, choose clean neutral defaults, and iterate from visual feedback.

---

## Step 2: Check or Bootstrap the Studio Host

Determine the target local workspace directory (`<target-dir>`):

- **Studio Mode (Recommended Default)**:
  1. Check if `<target-dir>/engine/studio.js` and `<target-dir>/engine/manifest.js` exist.
  2. If **not**, copy the entire `./assets/studio/` template directory into `<target-dir>/`.
  3. Do **not** modify `engine/*` or `index.html` unless the user explicitly asks to extend host capabilities.
- **Standalone Mode (Optional)**: Only if the user explicitly asks for a single self-contained `.html` file without the Studio host.

---

## Step 3: Implement & Register the Scene Module

Read [scene-contract.md](./references/scene-contract.md) before coding. **On-demand GPU reference**: only read [webgl-shader-guide.md](./references/webgl-shader-guide.md) when the scene uses procedural 3D, GLSL shaders/filters, or GPU particles.

1. **Self-Contained Folder**: Create `<target-dir>/scenes/<scene-id>/scene.js` calling `CanvasMotionStudio.register({ meta, schema, render, scheduleAudio? })`. For multi-shot short films/MVs, organize into modular shot helper functions rather than a monolithic `if/else` chain.
2. **Inspector Controls**: Let the host generate all controls from `schema` (`text`, `textarea`, `number`, `range`, `select`, `color`, `checkbox`, `image`, `audio`, `font`)—never inject custom HTML/CSS form controls.
3. **User Images & Audio (`file://`-Safe)**:
   - Never use `img.src = 'assets/...'` (taints `<canvas>` on `file://` and breaks export) or `fetch()` on local files (CORS-blocked).
   - **Never print Base64 to stdout or write Base64 manually with `write_file`**. Run the bundled zero-dependency CLI tool directly from disk to disk:
     ```bash
     node "<skill-dir>/scripts/bundle-asset.js" "<input-file>" "<asset-key>" "<target-dir>/scenes/<scene-id>/assets/<asset-key>.js"
     ```
   - Bind `<asset-key>` as `default` on an `image`/`audio` schema field (or in `meta.audioAssets`) and consume via `lib.getImage(...)` / `sfx.playAudioData(...)`.
4. **Auto-Register (`sync-manifest.js`)**: Never manually read or edit `engine/manifest.js`. Run:
   ```bash
   node "<skill-dir>/scripts/sync-manifest.js" "<target-dir>"
   ```
5. **`file://` Runtime Rule**: Wrap in a plain browser IIFE `(() => { ... })()`—no ES module `import`/`export` or local `fetch()`.

---

## Step 4: Pre-Delivery Checklist

- [ ] **Alpha / Backdrop**: Transparent scenes leave empty pixels genuinely transparent (`rgba(0,0,0,0)`); opaque scenes fill `lib.width × lib.height` cleanly.
- [ ] **Text Safety**: Dynamic text uses `lib.fitFontSize(...)` or `lib.wrapText(...)` to prevent clipping/overflow.
- [ ] **Scrubbing & Export Parity**: Prefer deterministic `t`-driven rendering with `lib.prng(seed)` over raw `Math.random()`.
- [ ] **Boundaries**: Seamless loops match `t = 0` with `t = duration`; one-shot transparent overlays exit cleanly to `alpha = 0` before `t = duration`.
- [ ] **Syntax & Manifest**: Run `node --check` on `scene.js` and verify `sync-manifest.js` succeeded cleanly.
- [ ] **Optional Visual Smoke Check**: If a browser tool is available, open `index.html` briefly to verify framing and legibility.
