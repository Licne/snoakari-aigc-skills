# Neutral Visual Style & Motion Pattern Reference

Use this reference **only as a vocabulary menu** when aligning with the user during Step 1. Never impose any style or motion structure as a default.

---

## 1. Visual Style Vocabulary (Neutral Menu)

| Direction | Typical Visual Traits | Common Exclusions ("Avoid") |
| :--- | :--- | :--- |
| **Minimal Typographic** | Bare text, crisp hierarchy, generous negative space, thin 1px rules | Heavy cards, drop shadows, particles |
| **Editorial / Literary** | Serif typography, translucent paper/ink plates, double hairlines, subtle stamps | Neon glow, RGB glitch, camera shake, sci-fi grids |
| **Clean Broadcast / Modern UI** | Geometric sans-serif, high-contrast pills, rounded cards, clear color coding | Cluttered textures, excessive ornaments |
| **Cinematic / Film** | Letterboxed framing, muted warm/cool tones, slow opacity & tracking motion | Bouncy cartoon easing, harsh saturated colors |
| **Tactical / Tech HUD** | Chamfered corners, telemetry ticks, glowing arcs, chromatic flash | Soft pastel palettes, serif fonts |
| **Retro / Pixel / Arcade** | Crisp pixel edges (`imageSmoothingEnabled = false`), stepped motion, limited palette | Smooth gradients, soft blurs |
| **Playful / Sticker** | Bold outlines, chunky rounded shapes, squash-and-stretch overshoot, bright accents | Stiff linear motion, dark corporate tones |

---

## 2. Motion Structure Archetypes (Unconstrained)

Do **not** force every scene into a fixed Intro → Hold → Outro template. Choose whatever matches the user's goal:

1. **One-Shot Overlay** (title card, lower-third, score card, callout):
   - Enters, remains legible, and exits cleanly to `alpha = 0` before `t = duration`.
2. **Seamless Loop** (`meta.defaultLoop: true`, ambient particles, rotating badge, stream border, visualizer):
   - Frame at `t = 0` matches `t = duration` seamlessly (use periodic functions or modulo wrapping).
3. **Stinger / Full-Frame Transition** (1–2s wipe, ink splash, geometric shutters):
   - Covers the entire frame at midpoint (`t ≈ duration * 0.5`) to hide a video cut, then clears back to `alpha = 0`.
4. **Multi-Beat / Long-Form Sequence** (countdown, animated checklist, kinetic typography, explainer, data chart):
   - Divides a longer timeline (e.g., 10s–60s) into choreographed scenes or beats driven by user inputs.
5. **Subtle Persistent Graphic** (corner watermark, live indicator):
   - Minimal or zero entry/exit; gentle ambient motion only.

---

## 3. Video Editing & Export Notes

- **Transparent WebM (VP9 Alpha)**: Supported natively by DaVinci Resolve, OBS, modern Premiere Pro, and FFmpeg.
- **Green / Blue Screen WebM**: Best fallback for NLEs with limited WebM alpha support (e.g., CapCut / 剪映 or older Premiere builds).
- **ProRes 4444 Conversion (Lossless Alpha `.mov`)**:
  ```bash
  ffmpeg -c:v libvpx-vp9 -i input.webm -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le -c:a pcm_s16le output.mov
  ```
- **OBS Browser Source**: Enable Pure Fullscreen / OBS mode in the Studio header (`body` and `canvas` become 100% transparent).
