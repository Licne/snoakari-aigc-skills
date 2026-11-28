(() => {
  // =========================================================================
  // 1. i18n Dictionary (EN / 中文)
  // =========================================================================
  const I18N = {
    en: {
      obsMode: 'OBS / Clean View',
      libraryTitle: 'Scenes',
      searchPlaceholder: 'Filter scenes or categories...',
      libraryFooter: 'Add modules to <code>scenes/</code> and register them in <code>engine/manifest.js</code>.',
      bgChecker: 'Alpha Grid',
      bgDark: 'Dark',
      bgLight: 'Light',
      bgGreen: 'Green',
      bgBlue: 'Blue',
      shortcutHint: 'Space: Replay · Esc: Exit Clean View',
      replay: '▶ Replay',
      pause: '⏸ Pause',
      resume: '▶ Resume',
      loopOn: '🔁 Loop: On',
      loopOff: '🔁 Loop: Off',
      duration: 'Duration',
      inspectorTitle: 'Inspector',
      resetDefaults: 'Reset',
      noParams: 'This scene has no editable parameters.',
      exportTitle: 'Audio & Export',
      enableAudio: 'Enable Procedural Audio',
      volume: 'Volume',
      exportVideo: modeLabel => `Export Video · ${modeLabel} (.webm)`,
      exportWav: 'Audio Only (.wav)',
      ffmpegSummary: 'FFmpeg ProRes 4444 Alpha Command',
      obsToast: 'Clean Transparent Mode · Space to replay · Esc to exit',
      recVideo: (modeLabel, cur, tot) => `Recording (${modeLabel}) ${cur}s / ${tot}s`,
      bgModeLabels: {
        checker: 'Transparent Alpha',
        dark: 'Dark BG',
        light: 'Light BG',
        green: 'Green Screen',
        blue: 'Blue Screen'
      },
      resDefault: 'Scene Default',
      resCustom: 'Custom...',
      resLocked: 'Locked',
      errNoRecorder: 'MediaRecorder WebM export is not supported in this browser. Please open in Chrome or Edge.',
      errExportFail: 'Export failed: '
    },
    zh: {
      obsMode: '纯净全屏 / OBS',
      libraryTitle: '场景素材库',
      searchPlaceholder: '搜索场景名称或分类...',
      libraryFooter: '在 <code>scenes/</code> 添加模块并在 <code>engine/manifest.js</code> 注册即可载入。',
      bgChecker: '透明棋盘格',
      bgDark: '深色',
      bgLight: '浅色',
      bgGreen: '绿幕',
      bgBlue: '蓝幕',
      shortcutHint: 'Space 重播 · Esc 退出纯净模式',
      replay: '▶ 重播',
      pause: '⏸ 暂停',
      resume: '▶ 继续',
      loopOn: '🔁 循环: 开',
      loopOff: '🔁 循环: 关',
      duration: '时长',
      inspectorTitle: '参数配置',
      resetDefaults: '恢复默认',
      noParams: '此场景无自定义参数。',
      exportTitle: '音频与导出',
      enableAudio: '启用程序化音效',
      volume: '音量',
      exportVideo: modeLabel => `导出视频 · ${modeLabel} (.webm)`,
      exportWav: '导出独立音效 (.wav)',
      ffmpegSummary: 'FFmpeg 转 ProRes 4444 无损透明命令',
      obsToast: '纯净透明模式 · 按 Space 重播 · 按 Esc 退出',
      recVideo: (modeLabel, cur, tot) => `录制中（${modeLabel}）${cur}s / ${tot}s`,
      bgModeLabels: {
        checker: '透明通道',
        dark: '深色底',
        light: '浅色底',
        green: '绿幕',
        blue: '蓝幕'
      },
      resDefault: '跟随模块默认',
      resCustom: '自定义尺寸...',
      resLocked: '比例锁定',
      errNoRecorder: '当前浏览器不支持 WebM 录制，请使用最新版 Chrome 或 Edge 打开。',
      errExportFail: '导出失败：'
    }
  };

  const BG_EXPORT_FILLS = {
    checker: null,
    dark: '#0a0b0e',
    light: '#e2e4ea',
    green: '#00ff00',
    blue: '#0000ff'
  };

  const RES_PRESETS = [
    { id: 'default', labelKey: 'resDefault', w: 0, h: 0 },
    { id: '1920x1080', label: { en: '16:9 HD (1920×1080)', zh: '16:9 横屏 (1920×1080)' }, w: 1920, h: 1080 },
    { id: '3840x2160', label: { en: '16:9 4K (3840×2160)', zh: '16:9 4K (3840×2160)' }, w: 3840, h: 2160 },
    { id: '1080x1920', label: { en: '9:16 Vertical (1080×1920)', zh: '9:16 竖屏 (1080×1920)' }, w: 1080, h: 1920 },
    { id: '1440x1080', label: { en: '4:3 Classic (1440×1080)', zh: '4:3 复古 (1440×1080)' }, w: 1440, h: 1080 },
    { id: '1080x1440', label: { en: '3:4 Portrait (1080×1440)', zh: '3:4 竖版 (1080×1440)' }, w: 1080, h: 1440 },
    { id: '2560x1080', label: { en: '21:9 Cinema (2560×1080)', zh: '21:9 电影宽屏 (2560×1080)' }, w: 2560, h: 1080 },
    { id: '1080x1080', label: { en: '1:1 Square (1080×1080)', zh: '1:1 方形 (1080×1080)' }, w: 1080, h: 1080 },
    { id: 'custom', labelKey: 'resCustom', w: 0, h: 0 }
  ];

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem('snoakari-cms:lang');
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (_) {}
    return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
  }

  let currentLang = detectInitialLang();
  const tr = key => (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  const tLabel = val => {
    if (val && typeof val === 'object') return val[currentLang] || val.en || val.zh || '';
    return val ?? '';
  };

  // =========================================================================
  // 2. Utility Libraries Passed to Scenes (lib & sfx)
  // =========================================================================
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

  function tick(ctx, dest, opts) {
    const { start = 0, freq = 640, gain = 0.07, dur = 0.035 } = opts || {};
    return tone(ctx, dest, { freq, endFreq: freq * 0.78, start, dur, type: 'triangle', gain, attack: 0.004 });
  }

  function chord(ctx, dest, freqs, start, dur, opts) {
    const { gain = 0.1, stagger = 0.04, type = 'sine', lpFreq = 2200 } = opts || {};
    return (freqs || []).map((f, idx) =>
      tone(ctx, dest, { freq: f, start: start + idx * stagger, dur, type, gain, attack: 0.018, lpFreq })
    );
  }

  const sfxLib = { createNoise, tone, whoosh, tick, chord };

  // =========================================================================
  // 3. Studio State & Registry
  // =========================================================================
  const registry = [];
  const state = {
    activeId: null,
    params: {},
    bgMode: 'checker',
    resPresetId: 'default',
    customW: 1920,
    customH: 1080,
    duration: 5.0,
    loop: false,
    playing: true,
    currentTime: 0,
    lastTs: 0,
    sfxEnabled: true,
    sfxVolume: 0.8,
    isExporting: false,
    exportBgFill: null
  };

  let liveAudioCtx = null;
  let activeMasterGain = null;

  function stopLiveAudio() {
    if (activeMasterGain) {
      try {
        activeMasterGain.gain.cancelScheduledValues(0);
        activeMasterGain.gain.setValueAtTime(0, liveAudioCtx ? liveAudioCtx.currentTime : 0);
        activeMasterGain.disconnect();
      } catch (_) {}
      activeMasterGain = null;
    }
  }

  function playSceneAudioFromZero(scene) {
    stopLiveAudio();
    if (!scene || typeof scene.scheduleAudio !== 'function') return;
    if (!state.sfxEnabled || state.sfxVolume <= 0) return;

    const AC = window.AudioContext || window.webkitAudioContext;
    if (!liveAudioCtx) liveAudioCtx = new AC();
    if (liveAudioCtx.state === 'suspended') liveAudioCtx.resume();

    const master = liveAudioCtx.createGain();
    master.gain.setValueAtTime(state.sfxVolume, liveAudioCtx.currentTime);
    master.connect(liveAudioCtx.destination);
    activeMasterGain = master;

    try {
      scene.scheduleAudio(liveAudioCtx, master, liveAudioCtx.currentTime + 0.01, state.duration, { ...state.params }, sfxLib);
    } catch (err) {
      console.error('[CanvasMotionStudio] scheduleAudio error:', err);
    }
  }

  function getActiveScene() {
    return registry.find(o => o.meta.id === state.activeId) || null;
  }

  function storageKey(id) {
    return `snoakari-cms:params:${id}`;
  }

  function loadSavedParams(scene) {
    const defaults = {};
    for (const field of scene.schema || []) {
      defaults[field.key] = field.default;
    }
    try {
      const raw = localStorage.getItem(storageKey(scene.meta.id));
      if (raw) return { ...defaults, ...JSON.parse(raw) };
    } catch (_) {}
    return defaults;
  }

  function saveParams(scene) {
    try {
      localStorage.setItem(storageKey(scene.meta.id), JSON.stringify(state.params));
    } catch (_) {}
  }

  // =========================================================================
  // 4. DOM & UI Rendering
  // =========================================================================
  let els = {};
  let ctx = null;

  function cacheElements() {
    els = {
      resPreset: document.getElementById('resPreset'),
      resCustom: document.getElementById('resCustom'),
      customW: document.getElementById('customW'),
      customH: document.getElementById('customH'),
      resolutionBadge: document.getElementById('resolutionBadge'),
      langSwitch: document.getElementById('langSwitch'),
      sceneCount: document.getElementById('sceneCount'),
      sceneSearch: document.getElementById('sceneSearch'),
      sceneList: document.getElementById('sceneList'),
      libraryFooter: document.getElementById('libraryFooter'),
      bgSwitcher: document.getElementById('bgSwitcher'),
      stageViewport: document.querySelector('.stage-viewport'),
      canvasWrapper: document.getElementById('canvasWrapper'),
      canvas: document.getElementById('renderCanvas'),
      recBadge: document.getElementById('recBadge'),
      recText: document.getElementById('recText'),
      btnReplay: document.getElementById('btnReplay'),
      btnPlayPause: document.getElementById('btnPlayPause'),
      btnLoop: document.getElementById('btnLoop'),
      timeReadout: document.getElementById('timeReadout'),
      activeSceneTitle: document.getElementById('activeSceneTitle'),
      timelineSlider: document.getElementById('timelineSlider'),
      durationInput: document.getElementById('durationInput'),
      inspectorForm: document.getElementById('inspectorForm'),
      btnResetParams: document.getElementById('btnResetParams'),
      audioControls: document.getElementById('audioControls'),
      sfxEnabled: document.getElementById('sfxEnabled'),
      sfxVolume: document.getElementById('sfxVolume'),
      sfxVolReadout: document.getElementById('sfxVolReadout'),
      btnExportVideo: document.getElementById('btnExportVideo'),
      btnExportWav: document.getElementById('btnExportWav'),
      btnObsMode: document.getElementById('btnObsMode'),
      obsToast: document.getElementById('obsToast')
    };
    ctx = els.canvas.getContext('2d', { alpha: true });
  }

  function populateResPresets() {
    els.resPreset.innerHTML = '';
    for (const p of RES_PRESETS) {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.labelKey ? tr(p.labelKey) : tLabel(p.label);
      if (p.id === state.resPresetId) opt.selected = true;
      els.resPreset.appendChild(opt);
    }
  }

  function fitCanvasWrapper() {
    if (document.body.classList.contains('obs-mode')) return;
    const vw = els.stageViewport.clientWidth;
    const vh = els.stageViewport.clientHeight;
    if (!vw || !vh) return;
    const cw = els.canvas.width || 1920;
    const ch = els.canvas.height || 1080;
    const scale = Math.min(vw / cw, vh / ch);
    els.canvasWrapper.style.width = `${Math.floor(cw * scale)}px`;
    els.canvasWrapper.style.height = `${Math.floor(ch * scale)}px`;
  }

  function applyResolution() {
    const scene = getActiveScene();
    const defW = (scene && scene.meta.width) || 1920;
    const defH = (scene && scene.meta.height) || 1080;
    const locked = Boolean(scene && scene.meta.lockAspect);

    els.resPreset.disabled = locked;
    if (locked) {
      state.resPresetId = 'default';
      els.resPreset.value = 'default';
      els.resCustom.classList.add('hidden');
    } else {
      els.resCustom.classList.toggle('hidden', state.resPresetId !== 'custom');
    }

    let w = defW;
    let h = defH;
    if (!locked && state.resPresetId === 'custom') {
      w = clamp(Math.round((parseInt(els.customW.value, 10) || defW) / 2) * 2, 240, 7680);
      h = clamp(Math.round((parseInt(els.customH.value, 10) || defH) / 2) * 2, 240, 7680);
      state.customW = w;
      state.customH = h;
      els.customW.value = w;
      els.customH.value = h;
    } else if (!locked && state.resPresetId !== 'default') {
      const preset = RES_PRESETS.find(p => p.id === state.resPresetId);
      if (preset && preset.w && preset.h) {
        w = preset.w;
        h = preset.h;
      }
    }

    els.canvas.width = w;
    els.canvas.height = h;
    els.canvasWrapper.style.aspectRatio = `${w} / ${h}`;
    els.resolutionBadge.textContent = locked ? `${w} × ${h} · ${tr('resLocked')}` : `${w} × ${h} · 60fps`;
    fitCanvasWrapper();
    if (!state.playing) renderCurrentFrame();
  }

  function applyLanguage() {
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    els.langSwitch.querySelectorAll('.lang-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === currentLang);
    });
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = tr(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = tr(el.dataset.i18nPlaceholder);
    });
    els.libraryFooter.innerHTML = tr('libraryFooter');
    els.obsToast.textContent = tr('obsToast');

    populateResPresets();
    applyResolution();
    updateExportButtonLabel();
    updatePlayPauseBtn();
    updateLoopBtn();
    renderSceneList(els.sceneSearch.value);

    const active = getActiveScene();
    if (active) {
      els.activeSceneTitle.textContent = tLabel(active.meta.name) || active.meta.id;
      buildInspector(active);
    }
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderSceneList(filterText = '') {
    const q = filterText.trim().toLowerCase();
    const filtered = registry.filter(o => {
      if (!q) return true;
      return (
        tLabel(o.meta.name).toLowerCase().includes(q) ||
        tLabel(o.meta.category).toLowerCase().includes(q) ||
        (o.meta.id || '').toLowerCase().includes(q)
      );
    });

    els.sceneCount.textContent = String(registry.length);
    els.sceneList.innerHTML = '';

    for (const o of filtered) {
      const btn = document.createElement('button');
      btn.className = 'scene-item' + (o.meta.id === state.activeId ? ' active' : '');
      const name = tLabel(o.meta.name) || o.meta.id;
      const cat = tLabel(o.meta.category) || 'Scene';
      const desc = tLabel(o.meta.description);
      btn.innerHTML = `
        <div class="scene-item-top">
          <span class="scene-item-name">${escapeHtml(name)}</span>
          <span class="scene-item-cat">${escapeHtml(cat)}</span>
        </div>
        ${desc ? `<div class="scene-item-desc">${escapeHtml(desc)}</div>` : ''}
      `;
      btn.addEventListener('click', () => selectScene(o.meta.id));
      els.sceneList.appendChild(btn);
    }
  }

  function buildInspector(scene) {
    els.inspectorForm.innerHTML = '';
    const schema = scene.schema || [];
    if (!schema.length) {
      els.inspectorForm.innerHTML = `<div style="color:var(--text-muted);font-size:12px;">${escapeHtml(tr('noParams'))}</div>`;
      return;
    }

    for (const field of schema) {
      const wrap = document.createElement('div');
      wrap.className = 'field';
      const val = state.params[field.key];
      const labelText = tLabel(field.label) || field.key;

      if (field.type === 'checkbox') {
        const label = document.createElement('label');
        label.className = 'checkbox-row';
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.checked = Boolean(val);
        input.addEventListener('change', () => {
          state.params[field.key] = input.checked;
          saveParams(scene);
          if (!state.playing) renderCurrentFrame();
        });
        const span = document.createElement('span');
        span.textContent = labelText;
        label.append(input, span);
        wrap.appendChild(label);
      } else {
        const head = document.createElement('div');
        head.className = 'field-head';
        const title = document.createElement('span');
        title.textContent = labelText;
        head.appendChild(title);

        let valueBadge = null;
        if (field.type === 'range' || field.type === 'color') {
          valueBadge = document.createElement('span');
          valueBadge.className = 'field-value';
          valueBadge.textContent = `${val}${field.unit || ''}`;
          head.appendChild(valueBadge);
        }
        wrap.appendChild(head);

        if (field.type === 'text' || !field.type) {
          const input = document.createElement('input');
          input.type = 'text';
          input.value = val ?? '';
          if (field.maxLength) input.maxLength = field.maxLength;
          if (field.placeholder) input.placeholder = tLabel(field.placeholder);
          input.addEventListener('input', () => {
            state.params[field.key] = input.value;
            saveParams(scene);
            if (!state.playing) renderCurrentFrame();
          });
          wrap.appendChild(input);

          if (Array.isArray(field.presets) && field.presets.length) {
            const chips = document.createElement('div');
            chips.className = 'chip-group';
            for (const p of field.presets) {
              const c = document.createElement('button');
              c.type = 'button';
              c.className = 'chip';
              c.textContent = p;
              c.addEventListener('click', () => {
                input.value = p;
                state.params[field.key] = p;
                saveParams(scene);
                if (!state.playing) renderCurrentFrame();
              });
              chips.appendChild(c);
            }
            wrap.appendChild(chips);
          }
        } else if (field.type === 'textarea') {
          const ta = document.createElement('textarea');
          ta.value = val ?? '';
          ta.rows = field.rows || 3;
          ta.addEventListener('input', () => {
            state.params[field.key] = ta.value;
            saveParams(scene);
            if (!state.playing) renderCurrentFrame();
          });
          wrap.appendChild(ta);
        } else if (field.type === 'number') {
          const input = document.createElement('input');
          input.type = 'number';
          input.value = val ?? 0;
          if (field.min !== undefined) input.min = field.min;
          if (field.max !== undefined) input.max = field.max;
          if (field.step !== undefined) input.step = field.step;
          input.addEventListener('input', () => {
            const n = parseFloat(input.value);
            state.params[field.key] = Number.isNaN(n) ? 0 : n;
            saveParams(scene);
            if (!state.playing) renderCurrentFrame();
          });
          wrap.appendChild(input);
        } else if (field.type === 'range') {
          const input = document.createElement('input');
          input.type = 'range';
          input.min = field.min ?? 0;
          input.max = field.max ?? 100;
          input.step = field.step ?? 1;
          input.value = val ?? input.min;
          input.addEventListener('input', () => {
            const n = parseFloat(input.value);
            state.params[field.key] = n;
            if (valueBadge) valueBadge.textContent = `${n}${field.unit || ''}`;
            saveParams(scene);
            if (!state.playing) renderCurrentFrame();
          });
          wrap.appendChild(input);
        } else if (field.type === 'select') {
          const sel = document.createElement('select');
          for (const opt of field.options || []) {
            const o = document.createElement('option');
            o.value = typeof opt === 'string' ? opt : opt.value;
            o.textContent = typeof opt === 'string' ? opt : tLabel(opt.label);
            if (o.value === String(val)) o.selected = true;
            sel.appendChild(o);
          }
          sel.addEventListener('change', () => {
            state.params[field.key] = sel.value;
            saveParams(scene);
            if (!state.playing) renderCurrentFrame();
          });
          wrap.appendChild(sel);
        } else if (field.type === 'color') {
          const row = document.createElement('div');
          row.className = 'color-row';
          const picker = document.createElement('input');
          picker.type = 'color';
          picker.value = val || '#ffffff';
          const hex = document.createElement('input');
          hex.type = 'text';
          hex.value = val || '#ffffff';
          const sync = v => {
            state.params[field.key] = v;
            picker.value = v;
            hex.value = v;
            if (valueBadge) valueBadge.textContent = v;
            saveParams(scene);
            if (!state.playing) renderCurrentFrame();
          };
          picker.addEventListener('input', () => sync(picker.value));
          hex.addEventListener('change', () => {
            if (/^#[0-9a-fA-F]{6}$/.test(hex.value.trim())) sync(hex.value.trim());
          });
          row.append(picker, hex);
          wrap.appendChild(row);
        }
      }

      els.inspectorForm.appendChild(wrap);
    }
  }

  function selectScene(id, playAudio = false) {
    const scene = registry.find(o => o.meta.id === id);
    if (!scene) return;

    stopLiveAudio();
    state.activeId = scene.meta.id;
    state.params = loadSavedParams(scene);
    state.duration = scene.meta.defaultDuration || 5.0;
    state.loop = Boolean(scene.meta.defaultLoop);

    applyResolution();

    els.durationInput.min = scene.meta.minDuration || 0.5;
    els.durationInput.max = scene.meta.maxDuration || 120;
    els.durationInput.value = state.duration.toFixed(1);
    els.activeSceneTitle.textContent = tLabel(scene.meta.name) || scene.meta.id;

    const hasAudio = typeof scene.scheduleAudio === 'function';
    els.audioControls.classList.toggle('hidden', !hasAudio);
    els.btnExportWav.disabled = !hasAudio;

    updateLoopBtn();
    renderSceneList(els.sceneSearch.value);
    buildInspector(scene);
    replay(playAudio);
  }

  function renderCurrentFrame() {
    const scene = getActiveScene();
    if (!scene) return;

    const w = els.canvas.width;
    const h = els.canvas.height;
    ctx.clearRect(0, 0, w, h);
    if (state.exportBgFill) {
      ctx.fillStyle = state.exportBgFill;
      ctx.fillRect(0, 0, w, h);
    }

    const lib = {
      width: w,
      height: h,
      aspect: w / h,
      isPortrait: h > w,
      scaleRef: Math.min(w, h) / 1080,
      clamp,
      lerp,
      invLerp,
      remap,
      ease,
      prng,
      fitFontSize,
      wrapText
    };

    ctx.save();
    try {
      scene.render(ctx, state.currentTime, state.duration, state.params, lib);
    } catch (err) {
      console.error('[CanvasMotionStudio] render error:', err);
    }
    ctx.restore();
  }

  function updateTimelineUI() {
    const t = clamp(state.currentTime, 0, state.duration);
    els.timelineSlider.max = state.duration.toFixed(2);
    els.timelineSlider.value = t.toFixed(2);
    els.timeReadout.textContent = `${t.toFixed(2)}s / ${state.duration.toFixed(2)}s`;
  }

  function updatePlayPauseBtn() {
    els.btnPlayPause.textContent = state.playing ? tr('pause') : tr('resume');
  }

  function updateLoopBtn() {
    els.btnLoop.textContent = state.loop ? tr('loopOn') : tr('loopOff');
    els.btnLoop.classList.toggle('btn-active', state.loop);
  }

  function replay(withAudio = true) {
    state.currentTime = 0;
    state.playing = true;
    state.lastTs = performance.now();
    updatePlayPauseBtn();
    if (withAudio) playSceneAudioFromZero(getActiveScene());
  }

  function tick(ts) {
    if (!state.lastTs) state.lastTs = ts;
    const dt = Math.min(0.05, (ts - state.lastTs) / 1000);
    state.lastTs = ts;

    if (state.playing && !state.isExporting) {
      state.currentTime += dt;
      if (state.currentTime >= state.duration) {
        if (state.loop) {
          state.currentTime = state.currentTime % state.duration;
          playSceneAudioFromZero(getActiveScene());
        } else {
          state.currentTime = state.duration;
          state.playing = false;
          updatePlayPauseBtn();
        }
      }
    }

    renderCurrentFrame();
    updateTimelineUI();
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // 5. Export: Transparent WebM, Green Screen WebM, Standalone WAV
  // =========================================================================
  function pickWebmMime() {
    const list = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm'
    ];
    for (const m of list) {
      if (window.MediaRecorder && MediaRecorder.isTypeSupported(m)) return m;
    }
    return '';
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(url);
    }, 1200);
  }

  function audioBufferToWav(buffer) {
    const numCh = buffer.numberOfChannels;
    const length = buffer.length * numCh * 2 + 44;
    const ab = new ArrayBuffer(length);
    const view = new DataView(ab);
    const channels = Array.from({ length: numCh }, (_, i) => buffer.getChannelData(i));
    let pos = 0;
    const u16 = d => { view.setUint16(pos, d, true); pos += 2; };
    const u32 = d => { view.setUint32(pos, d, true); pos += 4; };

    u32(0x46464952); u32(length - 8); u32(0x45564157);
    u32(0x20746d66); u32(16); u16(1); u16(numCh);
    u32(buffer.sampleRate); u32(buffer.sampleRate * 2 * numCh);
    u16(numCh * 2); u16(16); u32(0x61746164); u32(length - pos - 4);

    for (let i = 0; i < buffer.length; i++) {
      for (let ch = 0; ch < numCh; ch++) {
        const s = clamp(channels[ch][i], -1, 1);
        view.setInt16(pos, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        pos += 2;
      }
    }
    return new Blob([ab], { type: 'audio/wav' });
  }

  async function exportWav() {
    const scene = getActiveScene();
    if (!scene || typeof scene.scheduleAudio !== 'function') return;
    const sr = 48000;
    const offline = new OfflineAudioContext(2, Math.ceil(sr * state.duration), sr);
    const master = offline.createGain();
    master.gain.setValueAtTime(state.sfxVolume, 0);
    master.connect(offline.destination);
    scene.scheduleAudio(offline, master, 0.01, state.duration, { ...state.params }, sfxLib);
    const rendered = await offline.startRendering();
    downloadBlob(audioBufferToWav(rendered), `${scene.meta.id}_audio.wav`);
  }

  function getBgModeLabel() {
    const map = tr('bgModeLabels');
    return (map && map[state.bgMode]) || state.bgMode;
  }

  function updateExportButtonLabel() {
    if (!els.btnExportVideo) return;
    els.btnExportVideo.textContent = tr('exportVideo')(getBgModeLabel());
  }

  async function exportWebm() {
    const scene = getActiveScene();
    if (!scene || state.isExporting) return;

    const mimeType = pickWebmMime();
    if (!mimeType) {
      alert(tr('errNoRecorder'));
      return;
    }

    const mode = state.bgMode;
    const modeLabel = getBgModeLabel();
    state.isExporting = true;
    state.playing = false;
    stopLiveAudio();
    state.exportBgFill = BG_EXPORT_FILLS[mode] ?? null;

    [els.btnExportVideo, els.btnExportWav].forEach(b => (b.disabled = true));
    els.recBadge.classList.add('active');

    try {
      state.currentTime = 0;
      renderCurrentFrame();

      const stream = els.canvas.captureStream(60);
      const tracks = [...stream.getVideoTracks()];

      let exportAudioCtx = null;
      const hasAudio = typeof scene.scheduleAudio === 'function';
      if (hasAudio && state.sfxEnabled && state.sfxVolume > 0 && mimeType.includes('opus')) {
        const AC = window.AudioContext || window.webkitAudioContext;
        exportAudioCtx = new AC();
        const dest = exportAudioCtx.createMediaStreamDestination();
        const master = exportAudioCtx.createGain();
        master.gain.setValueAtTime(state.sfxVolume, exportAudioCtx.currentTime);
        master.connect(dest);
        tracks.push(...dest.stream.getAudioTracks());
        scene.scheduleAudio(exportAudioCtx, master, exportAudioCtx.currentTime + 0.04, state.duration, { ...state.params }, sfxLib);
      }

      const chunks = [];
      const recorder = new MediaRecorder(new MediaStream(tracks), {
        mimeType,
        videoBitsPerSecond: 14_000_000,
        audioBitsPerSecond: 192_000
      });
      recorder.ondataavailable = e => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };
      const done = new Promise(resolve => (recorder.onstop = resolve));

      recorder.start();
      const startPerf = performance.now();
      const durMs = state.duration * 1000;

      await new Promise(resolve => {
        function step(now) {
          const elapsed = (now - startPerf) / 1000;
          state.currentTime = Math.min(elapsed, state.duration);
          renderCurrentFrame();
          updateTimelineUI();
          els.recText.textContent = tr('recVideo')(modeLabel, state.currentTime.toFixed(1), state.duration.toFixed(1));
          if (now - startPerf < durMs + 60) {
            requestAnimationFrame(step);
          } else {
            resolve();
          }
        }
        requestAnimationFrame(step);
      });

      recorder.stop();
      await done;
      if (exportAudioCtx) {
        try { await exportAudioCtx.close(); } catch (_) {}
      }

      const blob = new Blob(chunks, { type: mimeType });
      const suffix = mode === 'checker' ? 'alpha' : mode;
      downloadBlob(blob, `${scene.meta.id}_${suffix}.webm`);
    } catch (err) {
      console.error(err);
      alert(tr('errExportFail') + (err && err.message ? err.message : err));
    } finally {
      state.exportBgFill = null;
      state.isExporting = false;
      els.recBadge.classList.remove('active');
      const hasAudio = typeof scene.scheduleAudio === 'function';
      els.btnExportVideo.disabled = false;
      els.btnExportWav.disabled = !hasAudio;
      renderCurrentFrame();
    }
  }

  // =========================================================================
  // 6. Wire Events & Manifest Boot
  // =========================================================================
  function bindEvents() {
    els.langSwitch.addEventListener('click', e => {
      const btn = e.target.closest('.lang-btn');
      if (!btn || btn.dataset.lang === currentLang) return;
      currentLang = btn.dataset.lang;
      try { localStorage.setItem('snoakari-cms:lang', currentLang); } catch (_) {}
      applyLanguage();
    });

    els.resPreset.addEventListener('change', e => {
      state.resPresetId = e.target.value;
      applyResolution();
    });

    els.customW.addEventListener('change', applyResolution);
    els.customH.addEventListener('change', applyResolution);

    if (window.ResizeObserver) {
      new ResizeObserver(() => fitCanvasWrapper()).observe(els.stageViewport);
    } else {
      window.addEventListener('resize', fitCanvasWrapper);
    }

    els.sceneSearch.addEventListener('input', e => renderSceneList(e.target.value));

    els.bgSwitcher.addEventListener('click', e => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      els.bgSwitcher.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.bgMode = chip.dataset.bg || 'checker';
      els.canvasWrapper.className = `canvas-wrapper bg-${state.bgMode}`;
      updateExportButtonLabel();
    });

    els.btnReplay.addEventListener('click', () => replay(true));
    els.btnPlayPause.addEventListener('click', () => {
      if (state.currentTime >= state.duration) {
        replay(true);
        return;
      }
      state.playing = !state.playing;
      if (!state.playing) stopLiveAudio();
      state.lastTs = performance.now();
      updatePlayPauseBtn();
    });

    els.btnLoop.addEventListener('click', () => {
      state.loop = !state.loop;
      updateLoopBtn();
    });

    els.timelineSlider.addEventListener('input', e => {
      state.playing = false;
      stopLiveAudio();
      updatePlayPauseBtn();
      state.currentTime = parseFloat(e.target.value);
      renderCurrentFrame();
      updateTimelineUI();
    });

    els.durationInput.addEventListener('change', e => {
      const scene = getActiveScene();
      const min = (scene && scene.meta.minDuration) || 0.5;
      const max = (scene && scene.meta.maxDuration) || 120;
      state.duration = clamp(parseFloat(e.target.value) || 5.0, min, max);
      els.durationInput.value = state.duration.toFixed(1);
      if (state.currentTime > state.duration) state.currentTime = state.duration;
      updateTimelineUI();
    });

    els.btnResetParams.addEventListener('click', () => {
      const scene = getActiveScene();
      if (!scene) return;
      try { localStorage.removeItem(storageKey(scene.meta.id)); } catch (_) {}
      state.params = loadSavedParams(scene);
      buildInspector(scene);
      replay(false);
    });

    els.sfxEnabled.addEventListener('change', e => {
      state.sfxEnabled = e.target.checked;
      if (!state.sfxEnabled) stopLiveAudio();
    });

    els.sfxVolume.addEventListener('input', e => {
      state.sfxVolume = parseFloat(e.target.value);
      els.sfxVolReadout.textContent = `${Math.round(state.sfxVolume * 100)}%`;
    });

    els.btnExportVideo.addEventListener('click', () => exportWebm());
    els.btnExportWav.addEventListener('click', () => exportWav());

    let toastTimer = null;
    function toggleObs(forceOff = false) {
      const next = forceOff ? false : !document.body.classList.contains('obs-mode');
      document.body.classList.toggle('obs-mode', next);
      if (next) {
        els.obsToast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => els.obsToast.classList.remove('show'), 2400);
        replay(true);
      } else {
        els.obsToast.classList.remove('show');
      }
    }

    els.btnObsMode.addEventListener('click', () => toggleObs(false));

    window.addEventListener('keydown', e => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        replay(true);
      } else if (e.code === 'Escape' && document.body.classList.contains('obs-mode')) {
        toggleObs(true);
      }
    });
  }

  function loadScriptsSequentially(urls) {
    return urls.reduce(
      (chain, url) =>
        chain.then(
          () =>
            new Promise(resolve => {
              const s = document.createElement('script');
              s.src = url;
              s.onload = () => resolve();
              s.onerror = () => {
                console.warn('[CanvasMotionStudio] Failed to load scene:', url);
                resolve();
              };
              document.body.appendChild(s);
            })
        ),
      Promise.resolve()
    );
  }

  window.CanvasMotionStudio = {
    register(spec) {
      if (!spec || !spec.meta || !spec.meta.id || typeof spec.render !== 'function') {
        console.warn('[CanvasMotionStudio] Invalid scene spec ignored:', spec);
        return;
      }
      const existingIdx = registry.findIndex(o => o.meta.id === spec.meta.id);
      if (existingIdx >= 0) registry[existingIdx] = spec;
      else registry.push(spec);
    },

    async boot() {
      cacheElements();
      bindEvents();
      applyLanguage();
      const manifest = Array.isArray(window.CANVAS_MOTION_MANIFEST) ? window.CANVAS_MOTION_MANIFEST : [];
      await loadScriptsSequentially(manifest);
      renderSceneList();
      if (registry.length > 0) {
        selectScene(registry[0].meta.id, false);
      }

      const splash = document.getElementById('studioSplash');
      const params = new URLSearchParams(window.location.search);
      const skipSplash = params.get('obs') === '1' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (splash && !skipSplash) {
        state.playing = false;
        state.currentTime = 0;
        let dismissed = false;
        const dismissSplash = () => {
          if (dismissed) return;
          dismissed = true;
          splash.classList.add('is-leaving');
          replay(false);
          setTimeout(() => splash.classList.add('is-gone'), 460);
        };
        splash.addEventListener('click', dismissSplash, { once: true });
        window.addEventListener('keydown', dismissSplash, { once: true });
        setTimeout(dismissSplash, 1050);
      } else if (splash) {
        splash.classList.add('is-gone');
      }

      requestAnimationFrame(tick);
    }
  };
})();
