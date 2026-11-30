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

  const fitFontCache = new Map();
  const wrapTextCache = new Map();
  const MAX_TEXT_CACHE = 512;

  function setBoundedCache(map, key, val) {
    if (map.size >= MAX_TEXT_CACHE) {
      const oldest = map.keys().next().value;
      map.delete(oldest);
    }
    map.set(key, val);
  }

  function fitFontSize(ctx, text, maxWidth, maxSize, minSize, fontSpecFn) {
    const str = String(text || '');
    const key = `${str}|${Math.round(maxWidth)}|${maxSize}|${minSize}|${fontSpecFn(maxSize)}`;
    const cached = fitFontCache.get(key);
    if (cached !== undefined) {
      ctx.font = fontSpecFn(cached);
      return cached;
    }
    let size = maxSize;
    ctx.font = fontSpecFn(size);
    while (ctx.measureText(str).width > maxWidth && size > minSize) {
      size = Math.max(minSize, size - 2);
      ctx.font = fontSpecFn(size);
    }
    setBoundedCache(fitFontCache, key, size);
    return size;
  }

  function wrapText(ctx, text, maxWidth) {
    const str = String(text || '');
    const key = `${ctx.font}|${Math.round(maxWidth)}|${str}`;
    const cached = wrapTextCache.get(key);
    if (cached !== undefined) return cached.slice();

    const paragraphs = str.split('\n');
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
    setBoundedCache(wrapTextCache, key, lines);
    return lines.slice();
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

  // =========================================================================
  // Offscreen WebGL / GLSL Shader Helpers (Zero-Dependency, Alpha-Safe)
  // =========================================================================
  function hexToRgb01(hex) {
    if (typeof hex !== 'string') return [1, 1, 1];
    const clean = hex.trim().replace(/^#/, '');
    if (clean.length === 3) {
      const r = parseInt(clean[0] + clean[0], 16) / 255;
      const g = parseInt(clean[1] + clean[1], 16) / 255;
      const b = parseInt(clean[2] + clean[2], 16) / 255;
      return [r || 0, g || 0, b || 0];
    }
    if (clean.length >= 6) {
      const r = parseInt(clean.slice(0, 2), 16) / 255;
      const g = parseInt(clean.slice(2, 4), 16) / 255;
      const b = parseInt(clean.slice(4, 6), 16) / 255;
      return [r || 0, g || 0, b || 0];
    }
    return [1, 1, 1];
  }

  function createWebGLLayer(opts) {
    const o = opts || {};
    const canvas = document.createElement('canvas');
    canvas.width = o.width || 1920;
    canvas.height = o.height || 1080;
    const ctxOpts = {
      alpha: o.alpha !== false,
      premultipliedAlpha: o.premultipliedAlpha !== false,
      antialias: o.antialias !== false,
      depth: o.depth === true,
      preserveDrawingBuffer: true
    };
    let gl = null;
    let isWebGL2 = false;
    if (o.preferWebGL1 !== true) {
      gl = canvas.getContext('webgl2', ctxOpts);
      if (gl) isWebGL2 = true;
    }
    if (!gl) {
      gl = canvas.getContext('webgl', ctxOpts) || canvas.getContext('experimental-webgl', ctxOpts);
    }

    function resize(w, h) {
      const nw = Math.max(1, Math.round(w || 1));
      const nh = Math.max(1, Math.round(h || 1));
      if (canvas.width !== nw || canvas.height !== nh) {
        canvas.width = nw;
        canvas.height = nh;
      }
      if (gl) gl.viewport(0, 0, nw, nh);
    }

    function drawTo(ctx, dx = 0, dy = 0, dw = null, dh = null) {
      if (!ctx || !gl || canvas.width <= 0 || canvas.height <= 0) return;
      if (typeof dw === 'number' && typeof dh === 'number') {
        ctx.drawImage(canvas, dx, dy, dw, dh);
      } else {
        ctx.drawImage(canvas, dx, dy);
      }
    }

    function dispose() {
      if (gl) {
        const ext = gl.getExtension('WEBGL_lose_context');
        if (ext) ext.loseContext();
      }
      canvas.width = 1;
      canvas.height = 1;
    }

    return { canvas, gl, isWebGL2, ok: Boolean(gl), resize, drawTo, dispose };
  }

  const shaderLayerCache = new Map();
  const MAX_CACHED_SHADER_LAYERS = 8;

  function createShaderLayer(fragmentSrc, opts) {
    const o = opts || {};
    const useCache = o.cache !== false;
    const cacheKey = useCache ? (o.key || String(fragmentSrc || '')) : null;
    if (cacheKey && shaderLayerCache.has(cacheKey)) {
      return shaderLayerCache.get(cacheKey);
    }

    const src = String(fragmentSrc || '').trim();
    const isGLSL3 = src.startsWith('#version 300 es');
    const base = createWebGLLayer({
      ...o,
      preferWebGL1: !isGLSL3 && o.preferWebGL1 === true
    });

    const gl = base.gl;
    let program = null;
    let vao = null;
    let vbo = null;
    let ok = false;
    const uniformLocs = new Map();
    const textureCache = new Map();

    if (gl && src) {
      const vertSrc = isGLSL3
        ? `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`
        : `attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

      const compile = (type, code) => {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, code);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
          console.error('[CanvasMotionStudio] Shader compile error:', gl.getShaderInfoLog(sh));
          gl.deleteShader(sh);
          return null;
        }
        return sh;
      };

      const vs = compile(gl.VERTEX_SHADER, vertSrc);
      const fs = compile(gl.FRAGMENT_SHADER, src);
      if (vs && fs) {
        program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          console.error('[CanvasMotionStudio] Shader link error:', gl.getProgramInfoLog(program));
          gl.deleteProgram(program);
          program = null;
        } else {
          vbo = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
          const posLoc = gl.getAttribLocation(program, 'a_pos');
          if (base.isWebGL2 && gl.createVertexArray) {
            vao = gl.createVertexArray();
            gl.bindVertexArray(vao);
            gl.enableVertexAttribArray(posLoc);
            gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
            gl.bindVertexArray(null);
          } else if (posLoc >= 0) {
            gl.enableVertexAttribArray(posLoc);
            gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
          }
          ok = true;
        }
      }
    }

    function getUniformLoc(name) {
      if (!uniformLocs.has(name)) {
        uniformLocs.set(name, gl.getUniformLocation(program, name));
      }
      return uniformLocs.get(name);
    }

    function isTextureSource(val) {
      if (!val || typeof val !== 'object') return false;
      if (typeof HTMLImageElement !== 'undefined' && val instanceof HTMLImageElement) {
        return val.complete && val.naturalWidth > 0;
      }
      if (typeof HTMLCanvasElement !== 'undefined' && val instanceof HTMLCanvasElement) {
        return val.width > 0 && val.height > 0;
      }
      if (typeof OffscreenCanvas !== 'undefined' && val instanceof OffscreenCanvas) {
        return val.width > 0 && val.height > 0;
      }
      if (typeof ImageBitmap !== 'undefined' && val instanceof ImageBitmap) {
        return val.width > 0 && val.height > 0;
      }
      return false;
    }

    let nextTexUnit = 0;

    function applyUniform(name, val) {
      const loc = getUniformLoc(name);
      if (!loc) return;
      if (typeof val === 'number') {
        gl.uniform1f(loc, val);
      } else if (typeof val === 'boolean') {
        gl.uniform1f(loc, val ? 1 : 0);
      } else if (typeof val === 'string' && val.trim().startsWith('#')) {
        const rgb = hexToRgb01(val);
        gl.uniform3f(loc, rgb[0], rgb[1], rgb[2]);
      } else if (Array.isArray(val) || ArrayBuffer.isView(val)) {
        if (val.length === 2) gl.uniform2f(loc, val[0], val[1]);
        else if (val.length === 3) gl.uniform3f(loc, val[0], val[1], val[2]);
        else if (val.length === 4) gl.uniform4f(loc, val[0], val[1], val[2], val[3]);
      } else if (isTextureSource(val)) {
        const unit = nextTexUnit++;
        let tex = textureCache.get(name);
        if (!tex) {
          tex = gl.createTexture();
          textureCache.set(name, tex);
        }
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, val);
        gl.uniform1i(loc, unit);
      }
    }

    function renderTo(ctx, frame) {
      if (!ok || !gl || !program) return false;
      nextTexUnit = 0;
      const f = frame || {};
      const logicalW = f.width || (ctx && ctx.canvas ? ctx.canvas.width : base.canvas.width);
      const logicalH = f.height || (ctx && ctx.canvas ? ctx.canvas.height : base.canvas.height);
      // Automatically adapt offscreen WebGL backing resolution to preview scale while keeping logical coordinates intact
      let scale = 1;
      if (ctx && typeof ctx.getTransform === 'function') {
        const m = ctx.getTransform();
        const s = Math.hypot(m.a, m.b);
        if (s > 0.15 && s < 0.999) scale = s;
      }
      const physW = Math.max(2, Math.round(logicalW * scale));
      const physH = Math.max(2, Math.round(logicalH * scale));
      base.resize(physW, physH);

      const cc = f.clearColor || [0, 0, 0, 0];
      gl.clearColor(cc[0], cc[1], cc[2], cc[3]);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);

      applyUniform('u_time', typeof f.t === 'number' ? f.t : 0);
      applyUniform('u_duration', typeof f.duration === 'number' ? f.duration : 1);
      applyUniform('u_resolution', [physW, physH]);

      if (f.uniforms) {
        const keys = Object.keys(f.uniforms);
        for (let i = 0; i < keys.length; i++) {
          applyUniform(keys[i], f.uniforms[keys[i]]);
        }
      }

      if (vao) {
        gl.bindVertexArray(vao);
      } else {
        gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
        const posLoc = gl.getAttribLocation(program, 'a_pos');
        if (posLoc >= 0) {
          gl.enableVertexAttribArray(posLoc);
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
        }
      }

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (vao) gl.bindVertexArray(null);

      if (ctx) {
        const dw = typeof f.dw === 'number' ? f.dw : logicalW;
        const dh = typeof f.dh === 'number' ? f.dh : logicalH;
        base.drawTo(ctx, f.dx || 0, f.dy || 0, dw, dh);
      }
      return true;
    }

    const layer = {
      canvas: base.canvas,
      gl,
      ok,
      renderTo,
      resize: base.resize,
      drawTo: base.drawTo,
      dispose() {
        if (gl) {
          for (const tex of textureCache.values()) {
            try { gl.deleteTexture(tex); } catch (_) {}
          }
          textureCache.clear();
        }
        if (cacheKey) shaderLayerCache.delete(cacheKey);
        base.dispose();
      }
    };

    if (cacheKey) {
      if (shaderLayerCache.size >= MAX_CACHED_SHADER_LAYERS) {
        const oldestKey = shaderLayerCache.keys().next().value;
        const oldest = shaderLayerCache.get(oldestKey);
        shaderLayerCache.delete(oldestKey);
        if (oldest) oldest.dispose();
      }
      shaderLayerCache.set(cacheKey, layer);
    }

    return layer;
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
    hexToRgb01,
    createWebGLLayer,
    createShaderLayer,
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
