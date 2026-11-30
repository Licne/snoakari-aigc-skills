---
name: canvas-motion-studio
description: >-
  General-purpose workflow and zero-build static WebUI studio for creating,
  managing, and exporting procedural HTML5 Canvas 2D, optional offscreen WebGL
  shaders, and Web Audio motion graphics and transparent video assets (offline
  60fps VP8/VP9 Alpha WebM, green-screen WebM, 60fps PNG sequence ZIP,
  standalone WAV audio, and OBS Browser Source) with customizable text, image,
  audio, and font controls. Use whenever the user wants to generate customizable
  video overlays (titles, lower-thirds, callouts, score cards, checklists,
  badges, watermarks), transitions/stingers, seamless loops, or longer
  procedural motion animations and manage them in a local browser studio.
license: MIT
metadata:
  author: Licne
  repository: https://github.com/Licne/snoakari-aigc-skills
  version: "0.3.2"
---

# Canvas Motion Studio Skill

> **Purpose**: Provide a fixed, zero-build local video studio host (player, timeline, preview scaling, 60fps offline WebM/PNG/WAV export) so AI agents **never waste tokens rebuilding boilerplate players/exporters** and can focus 100% on creative motion—from reusable transparent overlays to full multi-shot Canvas 2D + WebGL animated short films and MVs.
> **Core Principle**: **Infrastructure is fixed; creativity is 100% unconstrained.** This skill imposes zero aesthetic bias, zero mandatory motion structure, and zero rendering limits—scenes have full native browser Canvas 2D, WebGL2, and Web Audio power.

---

## Step 1: Discovery Interview (Clarify Before Coding)

Do **not** guess the user's aesthetic or pacing when details are missing. Before writing a scene module, ask concise questions covering only what is not yet specified:

1. **Mode & Parameter Scope**:
   - **Reusable Overlay / Template** (title card, lower-third, score card, checklist, badge, stinger): clarify which fields should be editable in `schema`.
   - **One-Off Short Film / MV / Multi-Shot Animation**: default to **`schema: []`** (zero inspector boilerplate, or only 1–3 global toggles if explicitly requested) so you can focus 100% on visual craft, shot choreography, and audio sync. Prefer modular shot helper functions over a monolithic `if/else` chain, and target WebM export for long durations.
2. **Visual Style & Exclusions**: What aesthetic direction does the user want, and what clichés should be **avoided**? *(Only read [style-and-motion-guide.md](./references/style-and-motion-guide.md) if the user is unsure and asks for style/structure ideas—skip it whenever the user already has a clear vision.)*
3. **Framing & Backdrop**: Aspect ratio (`16:9` default, `9:16` vertical, or custom), composition placement, and whether the scene uses a transparent background, translucent card/plate, or full-frame opaque canvas.
4. **Motion Structure & Duration**: What pacing fits the scene—one-shot reveal, seamless loop, stinger wipe, multi-beat sequence, or long-form narrative—and target duration (`duration`, optional `defaultLoop`)?
5. **Audio & NLE Target**: Whether to include procedural Web Audio SFX/music cues (and tonal character), plus any target editor notes (alpha WebM vs. green screen).

Keep the interview brief (typically 1 round of 3–5 bullet questions). **Fast-Track Rule**: If the user already specified everything clearly, or explicitly asks to "just build a first draft / 直接做 / 先出一版看看", skip the interview, choose clean neutral defaults, and iterate based on their visual feedback.

---

## Step 2: Check or Bootstrap the Studio Host

Determine the target local workspace directory where the user manages their motion scenes.

- **Studio Mode (Recommended Default)**:
  1. Check if `<target-dir>/engine/studio.js` and `<target-dir>/engine/manifest.js` already exist.
  2. If **not**, copy the entire zero-build static host template from `./assets/studio/` into `<target-dir>/`:
     - `index.html`
     - `engine/studio.css`
     - `engine/lib.js`
     - `engine/exporter.js`
     - `engine/studio.js`
     - `engine/manifest.js`
     - `scenes/demo-snoakari/scene.js` (minimal neutral reference example)
  3. Do **not** rewrite or modify `engine/lib.js`, `engine/exporter.js`, `engine/studio.js`, or `index.html` unless the user explicitly asks to extend host capabilities.
- **Standalone Mode (Optional)**:
  - Only when the user explicitly requests a single self-contained `.html` file without the multi-scene Studio host.

---

## Step 3: Implement & Register the Scene Module

Read [scene-contract.md](./references/scene-contract.md) before writing code. **On-demand GPU/3D reference**: only read [webgl-shader-guide.md](./references/webgl-shader-guide.md) when the scene genuinely calls for procedural 3D lighting/materials, GLSL shader effects, or high-density GPU particles (skip it for standard 2D scenes to save context).

1. **One Folder Per Scene (Self-Contained Layout)**: Create `<target-dir>/scenes/<scene-id>/scene.js` calling `CanvasMotionStudio.register({ meta, schema, render, scheduleAudio? })`. Any scene-specific media assets live beside it under `<target-dir>/scenes/<scene-id>/assets/`.
2. Let the Studio host generate all UI controls automatically from `schema` (including `image`, `audio`, and `font` controls)—do **not** build custom HTML/CSS form controls inside a scene module.
3. **Handling User-Provided Images & Audio (`file://`-Safe Rule)**:
   - **Never** load local images with `img.src = 'assets/logo.png'` (taints `<canvas>` on `file://` and crashes WebM/PNG export) and **never** load local audio with `fetch('assets/sfx.mp3')` (blocked by `file://` CORS).
   - **Never print Base64 strings to stdout or write Base64 manually with `write_file`** (wastes minutes and huge token budgets). Always run the bundled zero-dependency converter script directly from disk to disk:
     ```bash
     node "<skill-dir>/scripts/bundle-asset.js" "<input-file>" "<asset-key>" "<target-dir>/scenes/<scene-id>/assets/<asset-key>.js"
     ```
   - Then set `default: '<asset-key>'` on an `image` or `audio` schema field (so the user can also swap it later in the WebUI), and consume it via `lib.getImage(params.logo)` or `sfx.playAudioData(audioCtx, dest, params.bgm, ...)`.
4. **Auto-Register via Script (Do NOT Manually Read/Edit `manifest.js`)**: After creating or updating a scene folder, run the zero-dependency scanner to regenerate `<target-dir>/engine/manifest.js` automatically (loads each scene's `assets/*.js` before `scene.js`, and stays 100% compatible with legacy flat `scenes/*.js` files):
   ```bash
   node "<skill-dir>/scripts/sync-manifest.js" "<target-dir>"
   ```
5. Preserve `file://` compatibility: wrap code in a plain browser IIFE `(() => { ... })()`—never use ES module `import`/`export` or `fetch()` for local assets, so the user can double-click `index.html` directly without a local server.

---

## Step 4: Pre-Delivery Quality Checklist

Before reporting completion, verify:
- [ ] **Alpha / Backdrop Intent**: Transparent scenes leave empty pixels genuinely transparent (`rgba(0,0,0,0)`); full-frame opaque scenes fill cleanly within `lib.width × lib.height`.
- [ ] **Text Safety**: Dynamic user text uses `lib.fitFontSize(...)` or `lib.wrapText(...)` so long strings never clip or overflow.
- [ ] **Scrubbing & Export Parity**: Prefer deterministic `t`-driven rendering using `lib.prng(seed)` instead of raw `Math.random()` so timeline scrubbing and WebM export match 1:1. (Stateful simulations are permitted if reset cleanly at `t === 0`.)
- [ ] **Boundary Cleanliness**: Seamless loops match frame `t = 0` with `t = duration`; one-shot transparent overlays exit cleanly to `alpha = 0` before `t = duration` to prevent hard cuts.
- [ ] **Syntax & Manifest**: Confirm zero JS syntax errors (`node --check`) and that `engine/manifest.js` includes any asset wrappers and the new scene path.
- [ ] **Optional Visual Smoke Check**: If your environment provides a browser inspection tool, open `index.html` briefly to verify midpoint framing and text legibility; otherwise rely on static checks above.
