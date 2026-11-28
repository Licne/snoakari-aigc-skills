(() => {
  // =========================================================================
  // 1. i18n Dictionary (EN / 中文)
  // =========================================================================
  const I18N = {
    en: {
      obsMode: 'OBS / Clean View',
      libraryTitle: 'Scenes',
      searchPlaceholder: 'Filter scenes or categories...',
      catAll: 'All',
      catPinned: '★ Pinned',
      emptyScenes: 'No matching scenes.',
      pinTip: 'Pin to top',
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
      exportPresets: 'Export',
      importPresets: 'Import',
      savePreset: 'Save',
      savePresetTitle: 'Save Preset',
      savePresetDesc: 'Save current parameters, duration, background, and aspect ratio.',
      presetNamePlaceholder: 'e.g. Vertical Gold Edition',
      cancel: 'Cancel',
      confirmSave: 'Save',
      presetSaved: name => `Saved preset "${name}".`,
      presetDeleted: name => `Deleted preset "${name}".`,
      presetPlaceholder: count => (count ? `Presets (${count})...` : 'No saved presets'),
      presetImportOk: n => `Imported ${n} preset(s).`,
      presetImportMissing: (n, names) => `Imported ${n} preset(s). Uninstalled scene(s): ${names} (saved for later).`,
      presetImportErr: 'Invalid preset JSON file.',
      noParams: 'This scene has no editable parameters.',
      exportTitle: 'Export',
      exportMore: 'More Options',
      exportLess: 'Less',
      enableAudio: 'Enable Procedural Audio',
      volume: 'Volume',
      codecLabel: 'WebM Codec',
      codecVp8: 'VP8 · Smooth 60fps',
      codecVp9: 'VP9 · High Quality',
      exportVideo: modeLabel => `Export Video · ${modeLabel} (.webm)`,
      exportPngSeq: '60fps PNG Seq (.zip)',
      exportWav: 'Audio Only (.wav)',
      ffmpegSummary: 'FFmpeg ProRes 4444 Alpha Commands',
      obsToast: 'Clean Transparent Mode · Space to replay · Esc to exit',
      recWarmup: 'Warming up encoder...',
      recOffline: (modeLabel, cur, tot) => `Offline Rendering (${modeLabel}) ${cur} / ${tot} (60fps)`,
      recMuxing: 'Muxing WebM (60fps CFR)...',
      recVideo: (modeLabel, cur, tot) => `Recording (${modeLabel}) ${cur}s / ${tot}s`,
      recPng: (cur, tot) => `Rendering PNG ${cur} / ${tot} (60fps)...`,
      recZip: 'Packing ZIP archive...',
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
      catAll: '全部',
      catPinned: '★ 置顶',
      emptyScenes: '未找到匹配的场景。',
      pinTip: '置顶常用素材',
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
      resetDefaults: '重置',
      exportPresets: '导出',
      importPresets: '导入',
      savePreset: '存预设',
      savePresetTitle: '保存命名预设',
      savePresetDesc: '将保存当前参数、时长、循环状态、画布底色与画幅设置。',
      presetNamePlaceholder: '例如：高分金版 / 竖屏版',
      cancel: '取消',
      confirmSave: '保存',
      presetSaved: name => `已保存预设「${name}」`,
      presetDeleted: name => `已删除预设「${name}」`,
      presetPlaceholder: count => (count ? `已存预设 (${count})...` : '暂无已存预设'),
      presetImportOk: n => `已成功导入 ${n} 条预设。`,
      presetImportMissing: (n, names) => `已导入 ${n} 条预设（其中含未安装场景：${names}，后续放入对应脚本后自动可用）。`,
      presetImportErr: '预设 JSON 文件格式无效。',
      noParams: '此场景无自定义参数。',
      exportTitle: '导出素材',
      exportMore: '更多设置',
      exportLess: '收起',
      enableAudio: '启用程序化音效',
      volume: '音量',
      codecLabel: 'WebM 编码',
      codecVp8: 'VP8 · 流畅 60fps 优先',
      codecVp9: 'VP9 · 高画质压缩',
      exportVideo: modeLabel => `导出视频 · ${modeLabel} (.webm)`,
      exportPngSeq: '60fps 序列帧 (.zip)',
      exportWav: '独立音效 (.wav)',
      ffmpegSummary: 'FFmpeg 转 ProRes 4444 无损透明命令',
      obsToast: '纯净透明模式 · 按 Space 重播 · 按 Esc 退出',
      recWarmup: '编码器预热中...',
      recOffline: (modeLabel, cur, tot) => `离线逐帧渲染（${modeLabel}）${cur} / ${tot} (60fps)`,
      recMuxing: '正在封装 60fps 恒定帧率 WebM...',
      recVideo: (modeLabel, cur, tot) => `录制中（${modeLabel}）${cur}s / ${tot}s`,
      recPng: (cur, tot) => `逐帧渲染 PNG ${cur} / ${tot} (60fps)...`,
      recZip: '正在打包 ZIP...',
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

  const sfxLib = { createNoise, tone, whoosh, tick: sfxTick, chord };

  // =========================================================================
  // 3. Studio State & Registry
  // =========================================================================
  const registry = [];
  const state = {
    activeId: null,
    activeCategory: '__all__',
    pinnedIds: new Set(),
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

  function loadPinnedIds() {
    try {
      const raw = localStorage.getItem('snoakari-cms:pins');
      if (raw) return new Set(JSON.parse(raw));
    } catch (_) {}
    return new Set();
  }

  function savePinnedIds() {
    try {
      localStorage.setItem('snoakari-cms:pins', JSON.stringify([...state.pinnedIds]));
    } catch (_) {}
  }

  function togglePin(id) {
    if (state.pinnedIds.has(id)) state.pinnedIds.delete(id);
    else state.pinnedIds.add(id);
    savePinnedIds();
    renderCategoryBar();
    renderSceneList(els.sceneSearch.value);
  }

  function storageKey(id) {
    return `snoakari-cms:params:${id}`;
  }

  function sceneStateKey(id) {
    return `snoakari-cms:state:${id}`;
  }

  function loadGlobalPrefs() {
    try {
      const raw = localStorage.getItem('snoakari-cms:prefs');
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveGlobalPrefs() {
    try {
      localStorage.setItem(
        'snoakari-cms:prefs',
        JSON.stringify({
          bgMode: state.bgMode,
          resPresetId: state.resPresetId,
          customW: state.customW,
          customH: state.customH,
          sfxEnabled: state.sfxEnabled,
          sfxVolume: state.sfxVolume,
          codec: (els.codecSelect && els.codecSelect.value) || 'vp8',
          lastSceneId: state.activeId
        })
      );
    } catch (_) {}
  }

  function loadSceneMemory(scene) {
    const defaults = {};
    for (const field of scene.schema || []) {
      defaults[field.key] = field.default;
    }
    let duration = scene.meta.defaultDuration || 5.0;
    let loop = Boolean(scene.meta.defaultLoop);
    let params = { ...defaults };

    try {
      const rawState = localStorage.getItem(sceneStateKey(scene.meta.id));
      if (rawState) {
        const parsed = JSON.parse(rawState);
        if (parsed.params && typeof parsed.params === 'object') params = { ...defaults, ...parsed.params };
        if (typeof parsed.duration === 'number' && Number.isFinite(parsed.duration)) {
          duration = clamp(parsed.duration, scene.meta.minDuration || 0.5, scene.meta.maxDuration || 120);
        }
        if (typeof parsed.loop === 'boolean') loop = parsed.loop;
        return { params, duration, loop };
      }
      const legacy = localStorage.getItem(storageKey(scene.meta.id));
      if (legacy) params = { ...defaults, ...JSON.parse(legacy) };
    } catch (_) {}
    return { params, duration, loop };
  }

  function saveParams(scene) {
    if (!scene) return;
    try {
      localStorage.setItem(
        sceneStateKey(scene.meta.id),
        JSON.stringify({ params: state.params, duration: state.duration, loop: state.loop })
      );
    } catch (_) {}
  }

  function loadAllPresets() {
    try {
      const raw = localStorage.getItem('snoakari-cms:presets');
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveAllPresets(all) {
    try {
      localStorage.setItem('snoakari-cms:presets', JSON.stringify(all));
    } catch (_) {}
  }

  function getScenePresets(sceneId) {
    const all = loadAllPresets();
    return Array.isArray(all[sceneId]) ? all[sceneId] : [];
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
      sceneSearchClear: document.getElementById('sceneSearchClear'),
      categoryBar: document.getElementById('categoryBar'),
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
      presetSelect: document.getElementById('presetSelect'),
      btnSavePreset: document.getElementById('btnSavePreset'),
      btnDeletePreset: document.getElementById('btnDeletePreset'),
      btnExportPresets: document.getElementById('btnExportPresets'),
      btnImportPresets: document.getElementById('btnImportPresets'),
      presetFileInput: document.getElementById('presetFileInput'),
      btnResetParams: document.getElementById('btnResetParams'),
      btnToggleExportMore: document.getElementById('btnToggleExportMore'),
      exportMore: document.getElementById('exportMore'),
      audioControls: document.getElementById('audioControls'),
      sfxEnabled: document.getElementById('sfxEnabled'),
      sfxVolume: document.getElementById('sfxVolume'),
      sfxVolReadout: document.getElementById('sfxVolReadout'),
      codecSelect: document.getElementById('codecSelect'),
      btnExportVideo: document.getElementById('btnExportVideo'),
      btnExportPngSeq: document.getElementById('btnExportPngSeq'),
      btnExportWav: document.getElementById('btnExportWav'),
      btnObsMode: document.getElementById('btnObsMode'),
      obsToast: document.getElementById('obsToast'),
      studioToast: document.getElementById('studioToast'),
      presetModal: document.getElementById('presetModal'),
      presetNameInput: document.getElementById('presetNameInput'),
      btnPresetCancel: document.getElementById('btnPresetCancel'),
      btnPresetConfirm: document.getElementById('btnPresetConfirm')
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
    syncCustomSelect(els.resPreset);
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
    syncCustomSelect(els.resPreset);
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
    if (els.presetNameInput) els.presetNameInput.placeholder = tr('presetNamePlaceholder');
    updateExportToggleLabel();
    syncCustomSelect(els.codecSelect);

    populateResPresets();
    applyResolution();
    updateExportButtonLabel();
    updatePlayPauseBtn();
    updateLoopBtn();
    renderCategoryBar();
    renderSceneList(els.sceneSearch.value);

    const active = getActiveScene();
    if (active) {
      els.activeSceneTitle.textContent = tLabel(active.meta.name) || active.meta.id;
      renderPresetDropdown(active);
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

  function getSceneCategoryKey(o) {
    const raw = o.meta.category;
    if (raw && typeof raw === 'object') return raw.en || raw.zh || 'Scene';
    return String(raw || 'Scene');
  }

  function renderCategoryBar() {
    if (!els.categoryBar) return;
    const catMap = new Map();
    for (const o of registry) {
      const key = getSceneCategoryKey(o);
      if (!catMap.has(key)) catMap.set(key, tLabel(o.meta.category) || key);
    }

    const pills = [{ key: '__all__', label: tr('catAll') }];
    if (state.pinnedIds.size > 0) {
      pills.push({ key: '__pinned__', label: `${tr('catPinned')} (${state.pinnedIds.size})` });
    } else if (state.activeCategory === '__pinned__') {
      state.activeCategory = '__all__';
    }
    for (const [key, label] of catMap.entries()) {
      pills.push({ key, label });
    }

    els.categoryBar.innerHTML = '';
    for (const p of pills) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-pill' + (state.activeCategory === p.key ? ' active' : '');
      b.textContent = p.label;
      b.addEventListener('click', () => {
        state.activeCategory = p.key;
        renderCategoryBar();
        renderSceneList(els.sceneSearch.value);
      });
      els.categoryBar.appendChild(b);
    }
  }

  function renderSceneList(filterText = '') {
    const q = filterText.trim().toLowerCase();
    const filtered = registry
      .filter(o => {
        if (state.activeCategory === '__pinned__' && !state.pinnedIds.has(o.meta.id)) return false;
        if (state.activeCategory !== '__all__' && state.activeCategory !== '__pinned__' && getSceneCategoryKey(o) !== state.activeCategory) {
          return false;
        }
        if (!q) return true;
        return (
          tLabel(o.meta.name).toLowerCase().includes(q) ||
          tLabel(o.meta.category).toLowerCase().includes(q) ||
          tLabel(o.meta.description).toLowerCase().includes(q) ||
          (o.meta.id || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        const pa = state.pinnedIds.has(a.meta.id) ? 1 : 0;
        const pb = state.pinnedIds.has(b.meta.id) ? 1 : 0;
        return pb - pa;
      });

    els.sceneCount.textContent =
      filtered.length === registry.length ? String(registry.length) : `${filtered.length}/${registry.length}`;
    els.sceneList.innerHTML = '';

    if (!filtered.length) {
      els.sceneList.innerHTML = `<div class="scene-empty">${escapeHtml(tr('emptyScenes'))}</div>`;
      return;
    }

    for (const o of filtered) {
      const item = document.createElement('div');
      item.className = 'scene-item' + (o.meta.id === state.activeId ? ' active' : '');
      item.setAttribute('role', 'button');
      item.tabIndex = 0;

      const name = tLabel(o.meta.name) || o.meta.id;
      const cat = tLabel(o.meta.category) || 'Scene';
      const desc = tLabel(o.meta.description);
      const isPinned = state.pinnedIds.has(o.meta.id);
      const durText = `${(o.meta.defaultDuration || 5).toFixed(1)}s`;
      const hasLoop = Boolean(o.meta.defaultLoop);
      const hasAudio = typeof o.scheduleAudio === 'function';

      if (desc) item.title = desc;

      item.innerHTML = `
        <div class="scene-item-top">
          <span class="scene-item-name">${escapeHtml(name)}</span>
          <button type="button" class="scene-pin-btn${isPinned ? ' pinned' : ''}" title="${escapeHtml(tr('pinTip'))}">${isPinned ? '★' : '☆'}</button>
        </div>
        <div class="scene-item-meta">
          <span class="scene-item-cat">${escapeHtml(cat)}</span>
          <span class="scene-item-badge">${durText}</span>
          ${hasLoop ? '<span class="scene-item-badge" title="Loop">🔁</span>' : ''}
          ${hasAudio ? '<span class="scene-item-badge" title="Audio">🔊</span>' : ''}
        </div>
        ${desc ? `<div class="scene-item-desc">${escapeHtml(desc)}</div>` : ''}
      `;

      item.querySelector('.scene-pin-btn').addEventListener('click', e => {
        e.stopPropagation();
        togglePin(o.meta.id);
      });
      item.addEventListener('click', () => selectScene(o.meta.id));
      item.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectScene(o.meta.id);
        }
      });

      els.sceneList.appendChild(item);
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
          enhanceSelect(sel);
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

  // =========================================================================
  // Custom Styled Dark Dropdown (replaces OS native <select> popup)
  // =========================================================================
  let openCustomSelect = null;
  let sharedSelectMenu = null;

  function ensureSharedSelectMenu() {
    if (!sharedSelectMenu) {
      sharedSelectMenu = document.createElement('div');
      sharedSelectMenu.className = 'ui-select-menu';
      sharedSelectMenu.setAttribute('role', 'listbox');
      document.body.appendChild(sharedSelectMenu);
    }
    return sharedSelectMenu;
  }

  function closeAllCustomSelects() {
    if (openCustomSelect) {
      openCustomSelect.wrap.classList.remove('is-open');
      openCustomSelect = null;
    }
    if (sharedSelectMenu) sharedSelectMenu.classList.remove('open');
  }

  function syncCustomSelect(sel) {
    if (!sel || !sel._uiSelect) return;
    const { trigger, labelEl } = sel._uiSelect;
    const selectedOpt = sel.options[sel.selectedIndex];
    labelEl.textContent = selectedOpt ? selectedOpt.textContent : '';
    trigger.disabled = Boolean(sel.disabled);
  }

  function enhanceSelect(sel, { compact = false, inline = false } = {}) {
    if (!sel) return;
    if (sel._uiSelect) {
      syncCustomSelect(sel);
      return;
    }

    sel.classList.add('is-enhanced');
    const wrap = document.createElement('div');
    wrap.className = 'ui-select' + (compact ? ' ui-select-compact' : '') + (inline ? ' ui-select-inline' : '');

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'ui-select-trigger';

    const labelEl = document.createElement('span');
    labelEl.className = 'ui-select-label';

    const caret = document.createElement('span');
    caret.className = 'ui-select-caret';
    caret.textContent = '▾';

    trigger.append(labelEl, caret);
    wrap.appendChild(trigger);
    sel.parentNode.insertBefore(wrap, sel.nextSibling);

    const api = { wrap, trigger, labelEl };
    sel._uiSelect = api;
    syncCustomSelect(sel);

    trigger.addEventListener('click', e => {
      e.stopPropagation();
      if (sel.disabled) return;
      if (openCustomSelect && openCustomSelect.sel === sel) {
        closeAllCustomSelects();
        return;
      }
      closeAllCustomSelects();

      const menu = ensureSharedSelectMenu();
      menu.innerHTML = '';
      for (let i = 0; i < sel.options.length; i++) {
        const opt = sel.options[i];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ui-select-option' + (i === sel.selectedIndex ? ' selected' : '');
        btn.innerHTML = `<span>${escapeHtml(opt.textContent)}</span><span class="ui-select-check">✓</span>`;
        btn.addEventListener('click', ev => {
          ev.stopPropagation();
          sel.value = opt.value;
          syncCustomSelect(sel);
          closeAllCustomSelects();
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        });
        menu.appendChild(btn);
      }

      const rect = trigger.getBoundingClientRect();
      menu.style.minWidth = `${Math.max(150, Math.round(rect.width))}px`;
      menu.style.left = `${Math.min(window.innerWidth - Math.max(160, rect.width) - 8, Math.max(8, rect.left))}px`;
      menu.classList.add('open');

      const menuH = menu.offsetHeight || 180;
      const spaceBelow = window.innerHeight - rect.bottom - 10;
      if (spaceBelow < menuH && rect.top > menuH + 10) {
        menu.style.top = `${Math.max(8, rect.top - menuH - 4)}px`;
      } else {
        menu.style.top = `${rect.bottom + 4}px`;
      }

      wrap.classList.add('is-open');
      openCustomSelect = { sel, wrap };
    });
  }

  let studioToastTimer = null;
  function showToast(msg, isError = false) {
    if (!els.studioToast) return;
    els.studioToast.textContent = msg;
    els.studioToast.classList.toggle('is-error', Boolean(isError));
    els.studioToast.classList.add('show');
    clearTimeout(studioToastTimer);
    studioToastTimer = setTimeout(() => els.studioToast.classList.remove('show'), 2600);
  }

  function setExportMoreOpen(open) {
    if (!els.exportMore || !els.btnToggleExportMore) return;
    els.exportMore.classList.toggle('collapsed', !open);
    els.btnToggleExportMore.setAttribute('aria-expanded', open ? 'true' : 'false');
    updateExportToggleLabel();
    try { localStorage.setItem('snoakari-cms:exportOpen', open ? '1' : '0'); } catch (_) {}
  }

  function updateExportToggleLabel() {
    if (!els.btnToggleExportMore) return;
    const isOpen = els.btnToggleExportMore.getAttribute('aria-expanded') === 'true';
    const span = els.btnToggleExportMore.querySelector('[data-i18n]');
    if (span) span.textContent = isOpen ? tr('exportLess') : tr('exportMore');
  }

  function openPresetModal(initialName = '') {
    if (!els.presetModal || !els.presetNameInput) return;
    els.presetNameInput.value = initialName;
    els.presetModal.classList.remove('hidden');
    requestAnimationFrame(() => {
      els.presetNameInput.focus();
      els.presetNameInput.select();
    });
  }

  function closePresetModal() {
    if (!els.presetModal) return;
    els.presetModal.classList.add('hidden');
  }

  function confirmSavePreset() {
    const scene = getActiveScene();
    if (!scene) return closePresetModal();
    const rawName = (els.presetNameInput.value || '').trim();
    if (!rawName) {
      els.presetNameInput.focus();
      return;
    }
    const name = rawName.slice(0, 40);
    const all = loadAllPresets();
    const list = Array.isArray(all[scene.meta.id]) ? all[scene.meta.id] : [];
    const entry = {
      name,
      params: { ...state.params },
      duration: state.duration,
      loop: state.loop,
      bgMode: state.bgMode,
      resPresetId: state.resPresetId,
      customW: state.customW,
      customH: state.customH
    };
    const idx = list.findIndex(p => p.name === name);
    if (idx >= 0) list[idx] = entry;
    else list.push(entry);
    all[scene.meta.id] = list;
    saveAllPresets(all);
    renderPresetDropdown(scene, name);
    closePresetModal();
    showToast(tr('presetSaved')(name));
  }

  function renderPresetDropdown(scene, selectedName = '') {
    if (!els.presetSelect || !scene) return;
    const list = getScenePresets(scene.meta.id);
    els.presetSelect.innerHTML = '';

    const ph = document.createElement('option');
    ph.value = '';
    ph.textContent = tr('presetPlaceholder')(list.length);
    els.presetSelect.appendChild(ph);

    for (const p of list) {
      const opt = document.createElement('option');
      opt.value = p.name;
      opt.textContent = p.name;
      if (p.name === selectedName) opt.selected = true;
      els.presetSelect.appendChild(opt);
    }
    els.btnDeletePreset.disabled = !els.presetSelect.value;
    syncCustomSelect(els.presetSelect);
  }

  function applyBgMode(mode) {
    state.bgMode = BG_EXPORT_FILLS.hasOwnProperty(mode) ? mode : 'checker';
    els.canvasWrapper.className = `canvas-wrapper bg-${state.bgMode}`;
    els.bgSwitcher.querySelectorAll('.chip').forEach(c => {
      c.classList.toggle('active', c.dataset.bg === state.bgMode);
    });
    updateExportButtonLabel();
  }

  function applyPreset(scene, preset) {
    if (!scene || !preset) return;
    const defaults = {};
    for (const f of scene.schema || []) defaults[f.key] = f.default;
    state.params = { ...defaults, ...(preset.params || {}) };
    if (typeof preset.duration === 'number') {
      state.duration = clamp(preset.duration, scene.meta.minDuration || 0.5, scene.meta.maxDuration || 120);
      els.durationInput.value = state.duration.toFixed(1);
    }
    if (typeof preset.loop === 'boolean') {
      state.loop = preset.loop;
      updateLoopBtn();
    }
    if (preset.bgMode) applyBgMode(preset.bgMode);
    if (preset.resPresetId && !scene.meta.lockAspect) {
      state.resPresetId = preset.resPresetId;
      if (preset.customW) {
        state.customW = preset.customW;
        els.customW.value = preset.customW;
      }
      if (preset.customH) {
        state.customH = preset.customH;
        els.customH.value = preset.customH;
      }
      populateResPresets();
      applyResolution();
    }
    saveParams(scene);
    saveGlobalPrefs();
    buildInspector(scene);
    replay(true);
  }

  function selectScene(id, playAudio = false) {
    const scene = registry.find(o => o.meta.id === id);
    if (!scene) return;

    stopLiveAudio();
    state.activeId = scene.meta.id;
    const mem = loadSceneMemory(scene);
    state.params = mem.params;
    state.duration = mem.duration;
    state.loop = mem.loop;

    applyResolution();

    els.durationInput.min = scene.meta.minDuration || 0.5;
    els.durationInput.max = scene.meta.maxDuration || 120;
    els.durationInput.value = state.duration.toFixed(1);
    els.activeSceneTitle.textContent = tLabel(scene.meta.name) || scene.meta.id;

    const hasAudio = typeof scene.scheduleAudio === 'function';
    els.audioControls.classList.toggle('hidden', !hasAudio);
    els.btnExportWav.disabled = !hasAudio;

    saveGlobalPrefs();
    updateLoopBtn();
    renderSceneList(els.sceneSearch.value);
    renderPresetDropdown(scene);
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

  function playbackLoop(ts) {
    if (typeof ts !== 'number' || !Number.isFinite(ts)) {
      requestAnimationFrame(playbackLoop);
      return;
    }
    if (!Number.isFinite(state.lastTs) || !state.lastTs) state.lastTs = ts;
    const dt = clamp((ts - state.lastTs) / 1000, 0, 0.05);
    state.lastTs = ts;

    if (state.isExporting) {
      requestAnimationFrame(playbackLoop);
      return;
    }

    if (!Number.isFinite(state.currentTime)) state.currentTime = 0;

    if (state.playing) {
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
    requestAnimationFrame(playbackLoop);
  }

  // =========================================================================
  // 5. Export: Transparent WebM, Green Screen WebM, Standalone WAV
  // =========================================================================
  function pickWebmMime(preferred = 'vp8') {
    const vp8First = [
      'video/webm;codecs=vp8,opus',
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8',
      'video/webm;codecs=vp9',
      'video/webm'
    ];
    const vp9First = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm'
    ];
    const list = preferred === 'vp9' ? vp9First : vp8First;
    for (const m of list) {
      if (window.MediaRecorder && MediaRecorder.isTypeSupported(m)) return m;
    }
    return '';
  }

  // Zero-dependency uncompressed ZIP (STORE) builder for 60fps PNG sequences
  const CRC32_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC32_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function buildZipBlob(files) {
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const f of files) {
      const nameBytes = encoder.encode(f.name);
      const data = f.data;
      const crc = crc32(data);
      const size = data.length;

      const local = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0, true);
      lv.setUint16(8, 0, true); // STORE
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      local.set(nameBytes, 30);
      localParts.push(local, data);

      const central = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(central.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      central.set(nameBytes, 46);
      centralParts.push(central);

      offset += local.length + size;
    }

    const centralSize = centralParts.reduce((s, a) => s + a.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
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

  // =========================================================================
  // Offline 60fps CFR WebM Muxer & WebCodecs Encoder (Zero Dropped Frames)
  // =========================================================================
  function ebmlVint(size) {
    if (size < 0x7f) return new Uint8Array([0x80 | size]);
    if (size < 0x3fff) return new Uint8Array([0x40 | (size >> 8), size & 0xff]);
    if (size < 0x1fffff) return new Uint8Array([0x20 | (size >> 16), (size >> 8) & 0xff, size & 0xff]);
    if (size < 0x0fffffff) {
      return new Uint8Array([0x10 | (size >>> 24), (size >>> 16) & 0xff, (size >>> 8) & 0xff, size & 0xff]);
    }
    const out = new Uint8Array(8);
    out[0] = 0x01;
    let v = BigInt(size);
    for (let i = 7; i >= 1; i--) {
      out[i] = Number(v & 0xffn);
      v >>= 8n;
    }
    return out;
  }

  function ebmlIdBytes(id) {
    if (id < 0x100) return new Uint8Array([id]);
    if (id < 0x10000) return new Uint8Array([(id >> 8) & 0xff, id & 0xff]);
    if (id < 0x1000000) return new Uint8Array([(id >> 16) & 0xff, (id >> 8) & 0xff, id & 0xff]);
    return new Uint8Array([(id >>> 24) & 0xff, (id >>> 16) & 0xff, (id >>> 8) & 0xff, id & 0xff]);
  }

  function concatU8(parts) {
    let total = 0;
    for (const p of parts) total += p.length;
    const out = new Uint8Array(total);
    let offset = 0;
    for (const p of parts) {
      out.set(p, offset);
      offset += p.length;
    }
    return out;
  }

  function ebmlEl(id, payload) {
    const body = Array.isArray(payload) ? concatU8(payload) : payload;
    return concatU8([ebmlIdBytes(id), ebmlVint(body.length), body]);
  }

  function ebmlUint(id, val) {
    const bytes = [];
    let v = val;
    do {
      bytes.unshift(v & 0xff);
      v = Math.floor(v / 256);
    } while (v > 0);
    return ebmlEl(id, new Uint8Array(bytes));
  }

  function ebmlSint(id, val) {
    if (val >= -128 && val <= 127) return ebmlEl(id, new Uint8Array([val & 0xff]));
    const buf = new ArrayBuffer(2);
    new DataView(buf).setInt16(0, val, false);
    return ebmlEl(id, new Uint8Array(buf));
  }

  function ebmlFloat64(id, val) {
    const buf = new ArrayBuffer(8);
    new DataView(buf).setFloat64(0, val, false);
    return ebmlEl(id, new Uint8Array(buf));
  }

  function ebmlStr(id, str) {
    return ebmlEl(id, new TextEncoder().encode(str));
  }

  function muxWebm({ width, height, fps, durationSec, codecId, hasAlpha, videoFrames, audioPackets }) {
    const ebmlHeader = ebmlEl(0x1a45dfa3, [
      ebmlUint(0x4286, 1),
      ebmlUint(0x42f7, 1),
      ebmlUint(0x42f2, 4),
      ebmlUint(0x42f3, 8),
      ebmlStr(0x4282, 'webm'),
      ebmlUint(0x4287, 4),
      ebmlUint(0x4285, 2)
    ]);

    const info = ebmlEl(0x1549a966, [
      ebmlUint(0x2ad7b1, 1000000), // 1ms timecode scale
      ebmlStr(0x4d80, 'SnoAkariStudio'),
      ebmlStr(0x5741, 'SnoAkariStudio'),
      ebmlFloat64(0x4489, durationSec * 1000)
    ]);

    const videoProps = [
      ebmlUint(0xb0, width),
      ebmlUint(0xba, height)
    ];
    if (hasAlpha) videoProps.push(ebmlUint(0x53c0, 1)); // AlphaMode = 1

    const trackEntries = [
      ebmlEl(0xae, [
        ebmlUint(0xd7, 1),
        ebmlUint(0x73c5, 1),
        ebmlUint(0x83, 1),
        ebmlStr(0x86, codecId),
        ebmlUint(0x23e383, Math.round(1e9 / fps)),
        ebmlEl(0xe0, videoProps)
      ])
    ];

    const hasAudioTrack = Array.isArray(audioPackets) && audioPackets.length > 0;
    if (hasAudioTrack) {
      // Standard 19-byte OpusHead (v1, 2ch, pre-skip 312, 48kHz)
      const opusHead = new Uint8Array([
        0x4f, 0x70, 0x75, 0x73, 0x48, 0x65, 0x61, 0x64,
        0x01, 0x02, 0x38, 0x01, 0x80, 0xbb, 0x00, 0x00,
        0x00, 0x00, 0x00
      ]);
      trackEntries.push(
        ebmlEl(0xae, [
          ebmlUint(0xd7, 2),
          ebmlUint(0x73c5, 2),
          ebmlUint(0x83, 2),
          ebmlStr(0x86, 'A_OPUS'),
          ebmlEl(0x63a2, opusHead),
          ebmlUint(0x56aa, 6500000),
          ebmlUint(0x56bb, 80000000),
          ebmlEl(0xe1, [
            ebmlFloat64(0xb5, 48000),
            ebmlUint(0x9f, 2)
          ])
        ])
      );
    }

    const tracksEl = ebmlEl(0x1654ae6b, trackEntries);

    // Merge and sort video frames + audio packets by timestamp (ms)
    const items = [];
    for (const vf of videoFrames) items.push({ kind: 'v', timeMs: vf.timeMs, frame: vf });
    if (hasAudioTrack) {
      for (const ap of audioPackets) items.push({ kind: 'a', timeMs: ap.timeMs, pkt: ap });
    }
    items.sort((a, b) => a.timeMs - b.timeMs || (a.kind === 'v' ? -1 : 1));

    const clusters = [];
    let curClusterTime = 0;
    let curBlocks = [];
    let prevVideoTimeMs = 0;

    const flushCluster = () => {
      if (!curBlocks.length) return;
      clusters.push(ebmlEl(0x1f43b675, [ebmlUint(0xe7, curClusterTime), ...curBlocks]));
      curBlocks = [];
    };

    for (const it of items) {
      if (it.kind === 'v') {
        const vf = it.frame;
        if (curBlocks.length > 0 && (vf.isKey || vf.timeMs - curClusterTime > 2000)) {
          flushCluster();
          curClusterTime = vf.timeMs;
        } else if (curBlocks.length === 0) {
          curClusterTime = vf.timeMs;
        }
        const rel = clamp(vf.timeMs - curClusterTime, -32768, 32767);
        const hdr = new Uint8Array(4);
        hdr[0] = 0x81; // track 1
        new DataView(hdr.buffer).setInt16(1, rel, false);
        hdr[3] = hasAlpha ? 0x00 : (vf.isKey ? 0x80 : 0x00);

        if (hasAlpha && vf.alphaData) {
          const blockData = concatU8([hdr, vf.data]);
          const blockMore = ebmlEl(0xa6, [
            ebmlUint(0xee, 1),
            ebmlEl(0xa5, vf.alphaData)
          ]);
          const bgParts = [
            ebmlEl(0xa1, blockData),
            ebmlEl(0x75a1, [blockMore])
          ];
          if (!vf.isKey) {
            bgParts.push(ebmlSint(0xfb, Math.min(-1, prevVideoTimeMs - vf.timeMs)));
          }
          curBlocks.push(ebmlEl(0xa0, bgParts));
        } else {
          curBlocks.push(ebmlEl(0xa3, concatU8([hdr, vf.data])));
        }
        prevVideoTimeMs = vf.timeMs;
      } else {
        const ap = it.pkt;
        if (curBlocks.length === 0) curClusterTime = ap.timeMs;
        const rel = clamp(ap.timeMs - curClusterTime, -32768, 32767);
        const hdr = new Uint8Array(4);
        hdr[0] = 0x82; // track 2
        new DataView(hdr.buffer).setInt16(1, rel, false);
        hdr[3] = 0x80;
        curBlocks.push(ebmlEl(0xa3, concatU8([hdr, ap.data])));
      }
    }
    flushCluster();

    const segment = ebmlEl(0x18538067, [info, tracksEl, ...clusters]);
    return new Blob([ebmlHeader, segment], { type: 'video/webm' });
  }

  async function encodeOpusOffline(scene, duration) {
    if (typeof AudioEncoder === 'undefined' || typeof AudioData === 'undefined') return [];
    const sr = 48000;
    const support = await AudioEncoder.isConfigSupported({
      codec: 'opus',
      sampleRate: sr,
      numberOfChannels: 2,
      bitrate: 192000
    });
    if (!support || !support.supported) return [];

    const offline = new OfflineAudioContext(2, Math.ceil(sr * duration), sr);
    const master = offline.createGain();
    master.gain.setValueAtTime(state.sfxVolume, 0);
    master.connect(offline.destination);
    scene.scheduleAudio(offline, master, 0.01, duration, { ...state.params }, sfxLib);
    const rendered = await offline.startRendering();

    const packets = [];
    const encoder = new AudioEncoder({
      output: chunk => {
        const data = new Uint8Array(chunk.byteLength);
        chunk.copyTo(data);
        packets.push({ timeMs: Math.round(chunk.timestamp / 1000), data });
      },
      error: err => console.warn('[CanvasMotionStudio] AudioEncoder error:', err)
    });
    encoder.configure({ codec: 'opus', sampleRate: sr, numberOfChannels: 2, bitrate: 192000 });

    const left = rendered.getChannelData(0);
    const right = rendered.numberOfChannels > 1 ? rendered.getChannelData(1) : left;
    const frameSize = 960; // 20ms at 48kHz
    for (let offset = 0; offset < rendered.length; offset += frameSize) {
      const count = Math.min(frameSize, rendered.length - offset);
      const planar = new Float32Array(count * 2);
      planar.set(left.subarray(offset, offset + count), 0);
      planar.set(right.subarray(offset, offset + count), count);
      const ad = new AudioData({
        format: 'f32-planar',
        sampleRate: sr,
        numberOfFrames: count,
        numberOfChannels: 2,
        timestamp: Math.round((offset / sr) * 1e6),
        data: planar
      });
      encoder.encode(ad);
      ad.close();
    }

    await encoder.flush();
    encoder.close();
    return packets;
  }

  async function encodeWebmOffline({ scene, mode, modeLabel, preferredCodec }) {
    if (typeof VideoEncoder === 'undefined' || typeof VideoFrame === 'undefined') return null;

    const fps = 60;
    const totalFrames = Math.max(1, Math.round(state.duration * fps));
    const hasAlpha = mode === 'checker';
    const w = els.canvas.width;
    const h = els.canvas.height;
    const bitrate = Math.min(20_000_000, Math.max(4_000_000, Math.round(w * h * 8)));

    const codecCandidates = preferredCodec === 'vp9'
      ? [{ webcodecs: 'vp09.00.41.08', matroska: 'V_VP9' }, { webcodecs: 'vp8', matroska: 'V_VP8' }]
      : [{ webcodecs: 'vp8', matroska: 'V_VP8' }, { webcodecs: 'vp09.00.41.08', matroska: 'V_VP9' }];

    let chosen = null;
    for (const c of codecCandidates) {
      try {
        const res = await VideoEncoder.isConfigSupported({
          codec: c.webcodecs,
          width: w,
          height: h,
          framerate: fps,
          bitrate
        });
        if (res && res.supported) {
          chosen = c;
          break;
        }
      } catch (_) {}
    }
    if (!chosen) return null;

    const rgbChunks = [];
    const alphaChunks = [];
    const rgbEncoder = new VideoEncoder({
      output: chunk => {
        const data = new Uint8Array(chunk.byteLength);
        chunk.copyTo(data);
        rgbChunks.push({ timeMs: Math.round(chunk.timestamp / 1000), isKey: chunk.type === 'key', data });
      },
      error: err => console.error('[CanvasMotionStudio] RGB VideoEncoder error:', err)
    });
    rgbEncoder.configure({ codec: chosen.webcodecs, width: w, height: h, framerate: fps, bitrate });

    let alphaEncoder = null;
    if (hasAlpha) {
      alphaEncoder = new VideoEncoder({
        output: chunk => {
          const data = new Uint8Array(chunk.byteLength);
          chunk.copyTo(data);
          alphaChunks.push({ timeMs: Math.round(chunk.timestamp / 1000), isKey: chunk.type === 'key', data });
        },
        error: err => console.error('[CanvasMotionStudio] Alpha VideoEncoder error:', err)
      });
      alphaEncoder.configure({ codec: chosen.webcodecs, width: w, height: h, framerate: fps, bitrate: Math.round(bitrate * 0.5) });
    }

    const srcCanvas = document.createElement('canvas');
    srcCanvas.width = w;
    srcCanvas.height = h;
    const srcCtx = srcCanvas.getContext('2d', { alpha: true, willReadFrequently: true });

    let rgbCanvas = srcCanvas;
    let rgbCtx = srcCtx;
    let alphaCanvas = null;
    let alphaCtx = null;
    let rgbImg = null;
    let alphaImg = null;
    if (hasAlpha) {
      rgbCanvas = document.createElement('canvas');
      rgbCanvas.width = w;
      rgbCanvas.height = h;
      rgbCtx = rgbCanvas.getContext('2d', { alpha: false });
      rgbImg = rgbCtx.createImageData(w, h);

      alphaCanvas = document.createElement('canvas');
      alphaCanvas.width = w;
      alphaCanvas.height = h;
      alphaCtx = alphaCanvas.getContext('2d', { alpha: false });
      alphaImg = alphaCtx.createImageData(w, h);
    }

    const frameDurUs = Math.round(1e6 / fps);

    for (let i = 0; i < totalFrames; i++) {
      state.currentTime = i / fps;
      renderCurrentFrame();
      updateTimelineUI();

      srcCtx.clearRect(0, 0, w, h);
      srcCtx.drawImage(els.canvas, 0, 0);

      const tsUs = Math.round((i * 1e6) / fps);
      const isKey = i % 60 === 0;

      if (hasAlpha) {
        const raw = srcCtx.getImageData(0, 0, w, h).data;
        const rOut = rgbImg.data;
        const aOut = alphaImg.data;
        for (let p = 0; p < raw.length; p += 4) {
          const a = raw[p + 3];
          if (a > 0) {
            rOut[p] = raw[p];
            rOut[p + 1] = raw[p + 1];
            rOut[p + 2] = raw[p + 2];
          } else {
            rOut[p] = 0;
            rOut[p + 1] = 0;
            rOut[p + 2] = 0;
          }
          rOut[p + 3] = 255;
          aOut[p] = a;
          aOut[p + 1] = a;
          aOut[p + 2] = a;
          aOut[p + 3] = 255;
        }
        rgbCtx.putImageData(rgbImg, 0, 0);
        alphaCtx.putImageData(alphaImg, 0, 0);

        const rf = new VideoFrame(rgbCanvas, { timestamp: tsUs, duration: frameDurUs });
        const af = new VideoFrame(alphaCanvas, { timestamp: tsUs, duration: frameDurUs });
        rgbEncoder.encode(rf, { keyFrame: isKey });
        alphaEncoder.encode(af, { keyFrame: isKey });
        rf.close();
        af.close();
      } else {
        const rf = new VideoFrame(srcCanvas, { timestamp: tsUs, duration: frameDurUs });
        rgbEncoder.encode(rf, { keyFrame: isKey });
        rf.close();
      }

      while (rgbEncoder.encodeQueueSize > 8 || (alphaEncoder && alphaEncoder.encodeQueueSize > 8)) {
        await new Promise(resolve => setTimeout(resolve, 4));
      }

      if (i % 4 === 0 || i === totalFrames - 1) {
        els.recText.textContent = tr('recOffline')(modeLabel, i + 1, totalFrames);
        await new Promise(resolve => setTimeout(resolve, 0));
      }
    }

    state.currentTime = state.duration;
    updateTimelineUI();

    els.recText.textContent = tr('recMuxing');
    await rgbEncoder.flush();
    rgbEncoder.close();
    if (alphaEncoder) {
      await alphaEncoder.flush();
      alphaEncoder.close();
    }

    const videoFrames = rgbChunks.map((rc, idx) => ({
      timeMs: rc.timeMs,
      isKey: rc.isKey,
      data: rc.data,
      alphaData: hasAlpha && alphaChunks[idx] ? alphaChunks[idx].data : null
    }));

    let audioPackets = [];
    const hasAudio = typeof scene.scheduleAudio === 'function';
    if (hasAudio && state.sfxEnabled && state.sfxVolume > 0) {
      try {
        audioPackets = await encodeOpusOffline(scene, state.duration);
      } catch (err) {
        console.warn('[CanvasMotionStudio] Offline Opus skipped:', err);
      }
    }

    return muxWebm({
      width: w,
      height: h,
      fps,
      durationSec: state.duration,
      codecId: chosen.matroska,
      hasAlpha,
      videoFrames,
      audioPackets
    });
  }

  async function exportWebm() {
    const scene = getActiveScene();
    if (!scene || state.isExporting) return;

    const preferredCodec = (els.codecSelect && els.codecSelect.value) || 'vp8';
    const mode = state.bgMode;
    const modeLabel = getBgModeLabel();
    const warmupMs = 200;
    state.isExporting = true;
    state.playing = false;
    stopLiveAudio();

    [els.btnExportVideo, els.btnExportPngSeq, els.btnExportWav].forEach(b => (b.disabled = true));
    els.recBadge.classList.add('active');

    try {
      state.exportBgFill = BG_EXPORT_FILLS[mode] ?? null;

      // 1. Prefer True Offline 60fps CFR WebCodecs Encoder (zero dropped frames)
      const offlineBlob = await encodeWebmOffline({ scene, mode, modeLabel, preferredCodec });
      if (offlineBlob) {
        const suffix = mode === 'checker' ? 'alpha' : mode;
        downloadBlob(offlineBlob, `${scene.meta.id}_${suffix}.webm`);
        return;
      }

      // 2. Fallback to real-time MediaRecorder only if WebCodecs is unavailable
      const mimeType = pickWebmMime(preferredCodec);
      if (!mimeType) {
        alert(tr('errNoRecorder'));
        return;
      }

      els.recText.textContent = tr('recWarmup');
      state.currentTime = 0;
      renderCurrentFrame();

      const stream = els.canvas.captureStream(0);
      const videoTrack = stream.getVideoTracks()[0];
      const tracks = [videoTrack];

      const pushVideoFrame = () => {
        if (videoTrack && typeof videoTrack.requestFrame === 'function') {
          videoTrack.requestFrame();
        }
      };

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
        scene.scheduleAudio(exportAudioCtx, master, exportAudioCtx.currentTime + warmupMs / 1000, state.duration, { ...state.params }, sfxLib);
      }

      const chunks = [];
      const recorder = new MediaRecorder(new MediaStream(tracks), {
        mimeType,
        videoBitsPerSecond: 16_000_000,
        audioBitsPerSecond: 192_000
      });
      recorder.ondataavailable = e => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };
      const done = new Promise(resolve => (recorder.onstop = resolve));

      recorder.start();
      const recStartPerf = performance.now();
      const durMs = state.duration * 1000;

      await new Promise(resolve => {
        function step(now) {
          const sinceStart = now - recStartPerf;
          if (sinceStart < warmupMs) {
            state.currentTime = 0;
            renderCurrentFrame();
            pushVideoFrame();
            requestAnimationFrame(step);
            return;
          }
          const elapsed = (sinceStart - warmupMs) / 1000;
          state.currentTime = Math.min(elapsed, state.duration);
          renderCurrentFrame();
          pushVideoFrame();
          updateTimelineUI();
          els.recText.textContent = tr('recVideo')(modeLabel, state.currentTime.toFixed(1), state.duration.toFixed(1));
          if (sinceStart - warmupMs < durMs + 60) {
            requestAnimationFrame(step);
          } else {
            resolve();
          }
        }
        requestAnimationFrame(step);
      });

      state.currentTime = state.duration;
      updateTimelineUI();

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
      els.btnExportPngSeq.disabled = false;
      els.btnExportWav.disabled = !hasAudio;
      renderCurrentFrame();
    }
  }

  async function exportPngSequence() {
    const scene = getActiveScene();
    if (!scene || state.isExporting) return;

    const fps = 60;
    const totalFrames = Math.max(1, Math.round(state.duration * fps));
    const mode = state.bgMode;

    state.isExporting = true;
    state.playing = false;
    stopLiveAudio();

    [els.btnExportVideo, els.btnExportPngSeq, els.btnExportWav].forEach(b => (b.disabled = true));
    els.recBadge.classList.add('active');

    try {
      state.exportBgFill = BG_EXPORT_FILLS[mode] ?? null;

      const files = [];
      for (let i = 0; i < totalFrames; i++) {
        state.currentTime = i / fps;
        renderCurrentFrame();
        updateTimelineUI();

        const blob = await new Promise(resolve => els.canvas.toBlob(resolve, 'image/png'));
        const data = new Uint8Array(await blob.arrayBuffer());
        const name = `frame_${String(i).padStart(5, '0')}.png`;
        files.push({ name, data });

        if (i % 4 === 0 || i === totalFrames - 1) {
          els.recText.textContent = tr('recPng')(i + 1, totalFrames);
          await new Promise(resolve => setTimeout(resolve, 0));
        }
      }

      state.currentTime = state.duration;
      updateTimelineUI();

      els.recText.textContent = tr('recZip');
      await new Promise(resolve => setTimeout(resolve, 16));
      const zipBlob = buildZipBlob(files);
      const suffix = mode === 'checker' ? 'alpha' : mode;
      downloadBlob(zipBlob, `${scene.meta.id}_${suffix}_60fps_png.zip`);
    } catch (err) {
      console.error(err);
      alert(tr('errExportFail') + (err && err.message ? err.message : err));
    } finally {
      state.exportBgFill = null;
      state.isExporting = false;
      els.recBadge.classList.remove('active');
      const hasAudio = typeof scene.scheduleAudio === 'function';
      els.btnExportVideo.disabled = false;
      els.btnExportPngSeq.disabled = false;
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
      saveGlobalPrefs();
    });

    els.customW.addEventListener('change', () => {
      applyResolution();
      saveGlobalPrefs();
    });
    els.customH.addEventListener('change', () => {
      applyResolution();
      saveGlobalPrefs();
    });

    if (window.ResizeObserver) {
      new ResizeObserver(() => fitCanvasWrapper()).observe(els.stageViewport);
    } else {
      window.addEventListener('resize', fitCanvasWrapper);
    }

    els.sceneSearch.addEventListener('input', e => {
      els.sceneSearchClear.classList.toggle('hidden', !e.target.value);
      renderSceneList(e.target.value);
    });

    els.sceneSearchClear.addEventListener('click', () => {
      els.sceneSearch.value = '';
      els.sceneSearchClear.classList.add('hidden');
      renderSceneList('');
      els.sceneSearch.focus();
    });

    els.bgSwitcher.addEventListener('click', e => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      applyBgMode(chip.dataset.bg || 'checker');
      saveGlobalPrefs();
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
      saveParams(getActiveScene());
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
      saveParams(scene);
      updateTimelineUI();
    });

    els.presetSelect.addEventListener('change', e => {
      const scene = getActiveScene();
      const name = e.target.value;
      els.btnDeletePreset.disabled = !name;
      if (!scene || !name) return;
      const found = getScenePresets(scene.meta.id).find(p => p.name === name);
      if (found) applyPreset(scene, found);
    });

    els.btnSavePreset.addEventListener('click', () => {
      const scene = getActiveScene();
      if (!scene) return;
      openPresetModal(els.presetSelect.value || '');
    });

    els.btnPresetCancel.addEventListener('click', closePresetModal);
    els.btnPresetConfirm.addEventListener('click', confirmSavePreset);
    els.presetModal.addEventListener('click', e => {
      if (e.target === els.presetModal) closePresetModal();
    });
    els.presetNameInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        confirmSavePreset();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closePresetModal();
      }
    });

    els.btnDeletePreset.addEventListener('click', () => {
      const scene = getActiveScene();
      const name = els.presetSelect.value;
      if (!scene || !name) return;
      const all = loadAllPresets();
      const list = Array.isArray(all[scene.meta.id]) ? all[scene.meta.id] : [];
      all[scene.meta.id] = list.filter(p => p.name !== name);
      saveAllPresets(all);
      renderPresetDropdown(scene);
      showToast(tr('presetDeleted')(name));
    });

    els.btnToggleExportMore.addEventListener('click', () => {
      const isOpen = els.btnToggleExportMore.getAttribute('aria-expanded') === 'true';
      setExportMoreOpen(!isOpen);
    });

    els.btnExportPresets.addEventListener('click', () => {
      const all = loadAllPresets();
      const payload = {
        studio: 'SnoAkari Canvas Motion Studio',
        version: 1,
        exportedAt: new Date().toISOString(),
        presets: all
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      downloadBlob(blob, 'snoakari_presets.json');
    });

    els.btnImportPresets.addEventListener('click', () => {
      els.presetFileInput.value = '';
      els.presetFileInput.click();
    });

    els.presetFileInput.addEventListener('change', async e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        const incoming = parsed && typeof parsed.presets === 'object' ? parsed.presets : parsed;
        if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) throw new Error('bad format');

        const all = loadAllPresets();
        const installedIds = new Set(registry.map(o => o.meta.id));
        const missingIds = [];
        let importedCount = 0;
        for (const [sceneId, arr] of Object.entries(incoming)) {
          if (!Array.isArray(arr)) continue;
          const cur = Array.isArray(all[sceneId]) ? all[sceneId] : [];
          let addedForScene = 0;
          for (const item of arr) {
            if (!item || typeof item.name !== 'string' || !item.name.trim()) continue;
            const idx = cur.findIndex(p => p.name === item.name);
            if (idx >= 0) cur[idx] = item;
            else cur.push(item);
            importedCount++;
            addedForScene++;
          }
          all[sceneId] = cur;
          if (addedForScene > 0 && !installedIds.has(sceneId)) {
            missingIds.push(sceneId);
          }
        }
        saveAllPresets(all);
        renderPresetDropdown(getActiveScene());
        if (missingIds.length > 0) {
          showToast(tr('presetImportMissing')(importedCount, missingIds.join(', ')));
        } else {
          showToast(tr('presetImportOk')(importedCount));
        }
      } catch (_) {
        showToast(tr('presetImportErr'), true);
      }
    });

    els.btnResetParams.addEventListener('click', () => {
      const scene = getActiveScene();
      if (!scene) return;
      try {
        localStorage.removeItem(storageKey(scene.meta.id));
        localStorage.removeItem(sceneStateKey(scene.meta.id));
      } catch (_) {}
      const mem = loadSceneMemory(scene);
      state.params = mem.params;
      state.duration = mem.duration;
      state.loop = mem.loop;
      els.durationInput.value = state.duration.toFixed(1);
      updateLoopBtn();
      renderPresetDropdown(scene);
      buildInspector(scene);
      replay(false);
    });

    els.sfxEnabled.addEventListener('change', e => {
      state.sfxEnabled = e.target.checked;
      if (!state.sfxEnabled) stopLiveAudio();
      saveGlobalPrefs();
    });

    els.sfxVolume.addEventListener('input', e => {
      state.sfxVolume = parseFloat(e.target.value);
      els.sfxVolReadout.textContent = `${Math.round(state.sfxVolume * 100)}%`;
      saveGlobalPrefs();
    });

    if (els.codecSelect) {
      els.codecSelect.addEventListener('change', saveGlobalPrefs);
    }

    els.btnExportVideo.addEventListener('click', () => exportWebm());
    els.btnExportPngSeq.addEventListener('click', () => exportPngSequence());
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
      state.pinnedIds = loadPinnedIds();
      const prefs = loadGlobalPrefs();
      if (prefs.bgMode) state.bgMode = prefs.bgMode;
      if (prefs.resPresetId) state.resPresetId = prefs.resPresetId;
      if (typeof prefs.customW === 'number') state.customW = prefs.customW;
      if (typeof prefs.customH === 'number') state.customH = prefs.customH;
      if (typeof prefs.sfxEnabled === 'boolean') state.sfxEnabled = prefs.sfxEnabled;
      if (typeof prefs.sfxVolume === 'number') state.sfxVolume = prefs.sfxVolume;

      cacheElements();
      els.customW.value = state.customW;
      els.customH.value = state.customH;
      els.sfxEnabled.checked = state.sfxEnabled;
      els.sfxVolume.value = state.sfxVolume;
      els.sfxVolReadout.textContent = `${Math.round(state.sfxVolume * 100)}%`;
      if (prefs.codec && els.codecSelect) els.codecSelect.value = prefs.codec;

      bindEvents();
      enhanceSelect(els.resPreset, { compact: true, inline: true });
      enhanceSelect(els.presetSelect, { compact: true });
      enhanceSelect(els.codecSelect, { compact: true });
      document.addEventListener('click', closeAllCustomSelects);
      window.addEventListener('resize', closeAllCustomSelects);
      applyLanguage();
      applyBgMode(state.bgMode);
      try {
        setExportMoreOpen(localStorage.getItem('snoakari-cms:exportOpen') === '1');
      } catch (_) {
        setExportMoreOpen(false);
      }

      const manifest = Array.isArray(window.CANVAS_MOTION_MANIFEST) ? window.CANVAS_MOTION_MANIFEST : [];
      await loadScriptsSequentially(manifest);
      renderCategoryBar();
      renderSceneList();
      if (registry.length > 0) {
        const initialId =
          prefs.lastSceneId && registry.some(o => o.meta.id === prefs.lastSceneId)
            ? prefs.lastSceneId
            : registry[0].meta.id;
        selectScene(initialId, false);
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

      requestAnimationFrame(playbackLoop);
    }
  };
})();
