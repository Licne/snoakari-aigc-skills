// SnoAkari Canvas Motion Studio — Pure Canvas, Typography, Asset & Web Audio Primitives
(() => {
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const invLerp = (a, b, v) => (a === b ? 0 : clamp((v - a) / (b - a), 0, 1));
  const remap = (v, inMin, inMax, outMin, outMax) => lerp(outMin, outMax, invLerp(inMin, inMax, v));

  const ease = {
    linear: t => clamp(t, 0, 1),
    outCubic: t => 1 - Math.pow(1 - clamp(t, 0, 1), 3),
    inCubic: t => Math.pow(clamp(t, 0, 1), 3),
    inOutCubic: t => {
      const x = clamp(t, 0, 1);
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    },
    outQuart: t => 1 - Math.pow(1 - clamp(t, 0, 1), 4),
    outExpo: t => {
      const x = clamp(t, 0, 1);
      return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
    },
    outBack: t => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      const x = clamp(t, 0, 1);
      return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    },
    inOutSine: t => -(Math.cos(Math.PI * clamp(t, 0, 1)) - 1) / 2
  };

  function prng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function fitFontSize(ctx, text, maxWidth, maxSize, minSize, fontSpecFn) {
    let size = maxSize;
    ctx.font = fontSpecFn(size);
    while (ctx.measureText(text).width > maxWidth && size > minSize) {
      size = Math.max(minSize, size - 2);
      ctx.font = fontSpecFn(size);
    }
    return size;
  }

  function wrapText(ctx, text, maxWidth) {
    const paragraphs = String(text || '').split('\n');
    const lines = [];
    for (const para of paragraphs) {
      if (!para) {
        lines.push('');
        continue;
      }
      let current = '';
      for (const ch of para) {
        const next = current + ch;
        if (ctx.measureText(next).width > maxWidth && current) {
          lines.push(current);
          current = ch;
        } else {
          current = next;
        }
      }
      if (current) lines.push(current);
    }
    return lines;
  }

  // =========================================================================
  // DataURL Asset Registry & Image / Audio Decoders (100% file:// safe)
  // =========================================================================
  const assetRegistry = new Map();
  const imageCache = new Map();
  const audioBytesCache = new Map();
  const decodedAudioCache = new WeakMap();

  function registerAsset(key, dataUrl) {
    if (typeof key === 'string' && typeof dataUrl === 'string') {
      assetRegistry.set(key, dataUrl);
    }
  }

  function resolveAssetSrc(srcOrKey) {
    if (!srcOrKey || typeof srcOrKey !== 'string') return '';
    return assetRegistry.has(srcOrKey) ? assetRegistry.get(srcOrKey) : srcOrKey;
  }

  // Returns a ready HTMLImageElement for a DataURL or registered asset key, or null while loading
  function getImage(srcOrKey) {
    const src = resolveAssetSrc(srcOrKey);
    if (!src) return null;
    let entry = imageCache.get(src);
    if (!entry) {
      const img = new Image();
      entry = { img, loaded: false, failed: false };
      img.onload = () => {
        entry.loaded = true;
      };
      img.onerror = () => {
        entry.failed = true;
      };
      img.src = src;
      imageCache.set(src, entry);
    }
    return entry.loaded && !entry.failed && entry.img.naturalWidth > 0 ? entry.img : null;
  }

  function dataUrlToArrayBuffer(dataUrl) {
    if (audioBytesCache.has(dataUrl)) {
      return audioBytesCache.get(dataUrl).slice(0);
    }
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx < 0) return null;
    const base64 = dataUrl.slice(commaIdx + 1);
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    audioBytesCache.set(dataUrl, bytes.buffer);
    return bytes.buffer.slice(0);
  }

  async function predecodeAudioForContext(audioCtx, sources) {
    if (!audioCtx || !Array.isArray(sources) || !sources.length) return;
    let ctxMap = decodedAudioCache.get(audioCtx);
    if (!ctxMap) {
      ctxMap = new Map();
      decodedAudioCache.set(audioCtx, ctxMap);
    }
    for (const raw of sources) {
      const src = resolveAssetSrc(raw);
      if (!src || !src.startsWith('data:audio') || ctxMap.has(src)) continue;
      try {
        const ab = dataUrlToArrayBuffer(src);
        if (!ab) continue;
        const decoded = await audioCtx.decodeAudioData(ab);
        ctxMap.set(src, decoded);
      } catch (err) {
        console.warn('[CanvasMotionStudio] Failed to decode audio DataURL:', err);
      }
    }
  }

  // =========================================================================
  // Web Audio Primitives (Live AudioContext + OfflineAudioContext compatible)
  // =========================================================================
  function createNoise(ctx, dur = 1.0, color = 'pink') {
    const sr = ctx.sampleRate;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    const rand = prng(4242);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = rand() * 2 - 1;
      if (color === 'pink') {
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = clamp((b0 + b1 + b2 + white * 0.05) * 1.8, -1, 1);
      } else {
        data[i] = white;
      }
    }
    return buf;
  }

  function tone(ctx, dest, opts) {
    const {
      freq = 440,
      endFreq = freq,
      start = 0,
      dur = 0.3,
      type = 'sine',
      gain = 0.14,
      attack = 0.012,
      lpFreq = null
    } = opts || {};

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + dur);
    }

    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(gain, start + Math.min(attack, dur * 0.4));
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    if (lpFreq) {
      const filt = ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(lpFreq, start);
      osc.connect(filt).connect(g).connect(dest);
    } else {
      osc.connect(g).connect(dest);
    }

    osc.start(start);
    osc.stop(start + dur + 0.03);
    return osc;
  }

  function whoosh(ctx, dest, opts) {
    const {
      start = 0,
      dur = 0.45,
      fromFreq = 260,
      toFreq = 1400,
      gain = 0.14,
      q = 1.6,
      color = 'pink'
    } = opts || {};

    const src = ctx.createBufferSource();
    src.buffer = createNoise(ctx, dur + 0.05, color);
    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.Q.setValueAtTime(q, start);
    filt.frequency.setValueAtTime(fromFreq, start);
    filt.frequency.exponentialRampToValueAtTime(Math.max(40, toFreq), start + dur * 0.85);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(gain, start + dur * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    src.connect(filt).connect(g).connect(dest);
    src.start(start);
    src.stop(start + dur + 0.04);
    return src;
  }

  function sfxTick(ctx, dest, opts) {
    const { start = 0, freq = 640, gain = 0.07, dur = 0.035 } = opts || {};
    return tone(ctx, dest, { freq, endFreq: freq * 0.78, start, dur, type: 'triangle', gain, attack: 0.004 });
  }

  function chord(ctx, dest, freqs, start, dur, opts) {
    const { gain = 0.1, stagger = 0.04, type = 'sine', lpFreq = 2200 } = opts || {};
    return (freqs || []).map((f, idx) =>
      tone(ctx, dest, { freq: f, start: start + idx * stagger, dur, type, gain, attack: 0.018, lpFreq })
    );
  }

  // Plays a pre-decoded DataURL audio asset (uploaded via schema type:'audio' or registerAsset)
  function playAudioData(ctx, dest, srcOrKey, opts) {
    const src = resolveAssetSrc(srcOrKey);
    if (!src) return null;
    const ctxMap = decodedAudioCache.get(ctx);
    const buffer = ctxMap && ctxMap.get(src);
    if (!buffer) return null;

    const { start = 0, offset = 0, dur = null, gain = 1.0 } = opts || {};
    const node = ctx.createBufferSource();
    node.buffer = buffer;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, start);
    node.connect(g).connect(dest);
    if (typeof dur === 'number' && dur > 0) {
      node.start(start, offset, dur);
    } else {
      node.start(start, offset);
    }
    return node;
  }

  window.StudioLib = {
    clamp,
    lerp,
    invLerp,
    remap,
    ease,
    prng,
    fitFontSize,
    wrapText,
    registerAsset,
    resolveAssetSrc,
    getImage,
    predecodeAudioForContext,
    sfx: {
      createNoise,
      tone,
      whoosh,
      tick: sfxTick,
      chord,
      playAudioData
    }
  };
})();
