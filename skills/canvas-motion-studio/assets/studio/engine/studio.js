// SnoAkari Canvas Motion Studio — Host UI, State, Presets & Playback Controller
(() => {
  const Lib = window.StudioLib;
  const Exp = window.StudioExporter;
  const { clamp, lerp, invLerp, remap, ease, prng, fitFontSize, wrapText, sfx: sfxLib } = Lib;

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
      previewLabel: 'Preview',
      qualAuto: 'Auto',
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
      chooseImage: 'Choose',
      chooseAudio: 'Choose',
      loadFontFile: 'Load .ttf/.woff2',
      clearMedia: 'Clear',
      noImage: 'No image selected',
      noAudio: 'No audio selected',
      imageLoaded: 'Custom image loaded',
      audioLoaded: 'Custom audio loaded',
      fontLoaded: name => `Loaded font "${name}".`,
      fontLoadErr: 'Failed to load font file.',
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
      previewLabel: '预览',
      qualAuto: '自动',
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
      chooseImage: '选图',
      chooseAudio: '选音频',
      loadFontFile: '导入本地字体 (.ttf/.woff2)',
      clearMedia: '清除',
      noImage: '未选择图片',
      noAudio: '未选择音频',
      imageLoaded: '已载入本地图片',
      audioLoaded: '已载入本地音频',
      fontLoaded: name => `已载入字体「${name}」`,
      fontLoadErr: '字体文件解析失败。',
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

  const DEFAULT_FONT_OPTIONS = [
    { value: '"Inter", "PingFang SC", "Microsoft YaHei", sans-serif', label: { en: 'Sans-Serif (Clean)', zh: '黑体无衬线（现代简洁）' } },
    { value: '"Songti SC", "Noto Serif SC", "STSong", "SimSun", Georgia, serif', label: { en: 'Serif (Editorial)', zh: '宋体衬线（文艺杂志）' } },
    { value: '"KaiTi", "STKaiti", "BiauKai", serif', label: { en: 'KaiTi (Calligraphy)', zh: '楷体（书卷风）' } },
    { value: '"JetBrains Mono", "Consolas", "Courier New", monospace', label: { en: 'Monospace (Code/HUD)', zh: '等宽字体（代码/数码）' } },
    { value: '"Impact", "Arial Black", "Microsoft YaHei", sans-serif', label: { en: 'Heavy Display', zh: '粗体标题（冲击感）' } }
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
  // 2. State, Storage & Audio Helpers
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
    logicalW: 1920,
    logicalH: 1080,
    previewQuality: 'auto',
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
  let activeAudioSource = null;
  let audioPlayToken = 0;
  let audioBufferCache = { key: '', buffer: null, promise: null };

  function stopLiveAudio() {
    audioPlayToken++;
    if (activeAudioSource) {
      try {
        activeAudioSource.onended = null;
        activeAudioSource.stop();
        activeAudioSource.disconnect();
      } catch (_) {}
      activeAudioSource = null;
    }
    if (activeMasterGain) {
      try {
        activeMasterGain.gain.cancelScheduledValues(0);
        activeMasterGain.gain.setValueAtTime(0, liveAudioCtx ? liveAudioCtx.currentTime : 0);
        activeMasterGain.disconnect();
      } catch (_) {}
      activeMasterGain = null;
    }
  }

  function invalidateAudioCache() {
    audioBufferCache = { key: '', buffer: null, promise: null };
  }

  function computeAudioCacheKey(scene) {
    if (!scene) return '';
    const compactParams = {};
    for (const [k, v] of Object.entries(state.params || {})) {
      if (typeof v === 'string' && v.length > 160) {
        compactParams[k] = `${v.slice(0, 64)}#${v.length}#${v.slice(-32)}`;
      } else {
        compactParams[k] = v;
      }
    }
    return `${scene.meta.id}|${state.duration.toFixed(2)}|${JSON.stringify(compactParams)}`;
  }

  function collectAudioDataSources(scene) {
    const out = [];
    if (!scene) return out;
    for (const f of scene.schema || []) {
      if (f.type === 'audio' && state.params[f.key]) out.push(state.params[f.key]);
    }
    if (Array.isArray(scene.meta && scene.meta.audioAssets)) {
      for (const a of scene.meta.audioAssets) out.push(a);
    }
    return out;
  }

  async function ensureRenderedAudioBuffer(scene) {
    if (!scene || typeof scene.scheduleAudio !== 'function') return null;
    const key = computeAudioCacheKey(scene);
    if (audioBufferCache.key === key) {
      if (audioBufferCache.buffer) return audioBufferCache.buffer;
      if (audioBufferCache.promise) return audioBufferCache.promise;
    }

    const promise = Exp.renderAudioOffline({
      scene,
      duration: state.duration,
      params: { ...state.params },
      volume: 1.0,
      audioDataSources: collectAudioDataSources(scene)
    })
      .then(buf => {
        if (audioBufferCache.key === key) {
          audioBufferCache.buffer = buf;
          audioBufferCache.promise = null;
        }
        return buf;
      })
      .catch(err => {
        console.warn('[CanvasMotionStudio] Offline audio pre-render fallback:', err);
        if (audioBufferCache.key === key) audioBufferCache.promise = null;
        return null;
      });

    audioBufferCache = { key, buffer: null, promise };
    return promise;
  }

  async function playSceneAudioFrom(scene, offsetSec = 0) {
    stopLiveAudio();
    if (!scene || typeof scene.scheduleAudio !== 'function') return;
    if (!state.sfxEnabled || state.sfxVolume <= 0) return;
    const clampedOffset = clamp(Number.isFinite(offsetSec) ? offsetSec : 0, 0, Math.max(0, state.duration));
    if (clampedOffset >= state.duration - 0.02) return;

    const token = audioPlayToken;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!liveAudioCtx) liveAudioCtx = new AC();
    if (liveAudioCtx.state === 'suspended') {
      try { await liveAudioCtx.resume(); } catch (_) {}
    }
    if (token !== audioPlayToken || !state.playing) return;

    const rendered = await ensureRenderedAudioBuffer(scene);
    if (token !== audioPlayToken || !state.playing) return;

    const master = liveAudioCtx.createGain();
    master.gain.setValueAtTime(state.sfxVolume, liveAudioCtx.currentTime);
    master.connect(liveAudioCtx.destination);
    activeMasterGain = master;

    if (rendered && rendered.duration > 0) {
      // Compensate for any ms elapsed while pre-rendering/resuming
      const liveOffset = clamp(state.currentTime, 0, Math.max(0, rendered.duration - 0.01));
      if (liveOffset >= rendered.duration - 0.015) return;
      const src = liveAudioCtx.createBufferSource();
      src.buffer = rendered;
      src.connect(master);
      src.onended = () => {
        if (activeAudioSource === src) activeAudioSource = null;
      };
      activeAudioSource = src;
      src.start(0, liveOffset);
      return;
    }

    // Fallback: live scheduling from t = 0 if OfflineAudioContext failed
    if (clampedOffset > 0.05) return;
    const sources = collectAudioDataSources(scene);
    if (sources.length) {
      await Lib.predecodeAudioForContext(liveAudioCtx, sources);
    }
    if (token !== audioPlayToken || !state.playing) return;
    try {
      scene.scheduleAudio(liveAudioCtx, master, liveAudioCtx.currentTime + 0.01, state.duration, { ...state.params }, sfxLib);
    } catch (err) {
      console.error('[CanvasMotionStudio] scheduleAudio error:', err);
    }
  }

  function playSceneAudioFromZero(scene) {
    return playSceneAudioFrom(scene, 0);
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
          previewQuality: state.previewQuality,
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
    for (const field of scene.schema || []) defaults[field.key] = field.default;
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

  let saveParamsTimer = null;
  let pendingSaveScene = null;

  function writeParamsNow(scene) {
    if (!scene) return;
    try {
      // Skip storing huge DataURLs (>512KB) in localStorage to avoid quota overflow
      const persistParams = {};
      for (const [k, v] of Object.entries(state.params)) {
        if (typeof v === 'string' && v.startsWith('data:') && v.length > 524288) continue;
        persistParams[k] = v;
      }
      localStorage.setItem(
        sceneStateKey(scene.meta.id),
        JSON.stringify({ params: persistParams, duration: state.duration, loop: state.loop })
      );
    } catch (_) {}
  }

  function flushSaveParams() {
    if (saveParamsTimer) {
      clearTimeout(saveParamsTimer);
      saveParamsTimer = null;
    }
    if (pendingSaveScene) {
      const s = pendingSaveScene;
      pendingSaveScene = null;
      writeParamsNow(s);
    }
  }

  function saveParams(scene) {
    if (!scene) return;
    pendingSaveScene = scene;
    if (saveParamsTimer) clearTimeout(saveParamsTimer);
    saveParamsTimer = setTimeout(() => {
      saveParamsTimer = null;
      const s = pendingSaveScene;
      pendingSaveScene = null;
      writeParamsNow(s);
    }, 250);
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
  // 3. DOM Cache, Custom Dropdowns, Toast & Modal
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
      qualitySwitcher: document.getElementById('qualitySwitcher'),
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

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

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

    sel._uiSelect = { wrap, trigger, labelEl };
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
      menu.style.top = spaceBelow < menuH && rect.top > menuH + 10
        ? `${Math.max(8, rect.top - menuH - 4)}px`
        : `${rect.bottom + 4}px`;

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
    studioToastTimer = setTimeout(() => els.studioToast.classList.remove('show'), 2800);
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
    if (els.presetModal) els.presetModal.classList.add('hidden');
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

  // =========================================================================
  // 4. Resolution, Language, Library & Inspector
  // =========================================================================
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

  function getActiveRenderScale() {
    if (state.isExporting || document.body.classList.contains('obs-mode')) return 1;
    if (state.previewQuality === 'full') return 1;
    if (state.previewQuality === 'half') return 0.5;
    // Auto mode: match displayed canvas pixel size * capped DPR (crisp visually, huge speedup for 4K/heavy scenes)
    const dispW = els.canvasWrapper ? els.canvasWrapper.clientWidth : 0;
    if (!dispW || !state.logicalW) return 1;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    return clamp((dispW * dpr) / state.logicalW, 0.35, 1);
  }

  function syncCanvasBackingSize() {
    const scale = getActiveRenderScale();
    const bw = Math.max(2, Math.round((state.logicalW * scale) / 2) * 2);
    const bh = Math.max(2, Math.round((state.logicalH * scale) / 2) * 2);
    if (els.canvas.width !== bw || els.canvas.height !== bh) {
      els.canvas.width = bw;
      els.canvas.height = bh;
    }
  }

  function applyPreviewQuality(mode) {
    state.previewQuality = ['auto', 'half', 'full'].includes(mode) ? mode : 'auto';
    if (els.qualitySwitcher) {
      els.qualitySwitcher.querySelectorAll('.chip').forEach(c => {
        c.classList.toggle('active', c.dataset.quality === state.previewQuality);
      });
    }
    syncCanvasBackingSize();
    if (!state.playing) renderCurrentFrame();
  }

  function fitCanvasWrapper() {
    if (document.body.classList.contains('obs-mode')) return;
    const vw = els.stageViewport.clientWidth;
    const vh = els.stageViewport.clientHeight;
    if (!vw || !vh) return;
    const cw = state.logicalW || 1920;
    const ch = state.logicalH || 1080;
    const scale = Math.min(vw / cw, vh / ch);
    els.canvasWrapper.style.width = `${Math.floor(cw * scale)}px`;
    els.canvasWrapper.style.height = `${Math.floor(ch * scale)}px`;
    if (state.previewQuality === 'auto') syncCanvasBackingSize();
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

    state.logicalW = w;
    state.logicalH = h;
    els.canvasWrapper.style.aspectRatio = `${w} / ${h}`;
    els.resolutionBadge.textContent = locked ? `${w} × ${h} · ${tr('resLocked')}` : `${w} × ${h} · 60fps`;
    syncCustomSelect(els.resPreset);
    fitCanvasWrapper();
    syncCanvasBackingSize();
    if (!state.playing) renderCurrentFrame();
  }

  function getBgModeLabel() {
    const map = tr('bgModeLabels');
    return (map && map[state.bgMode]) || state.bgMode;
  }

  function updateExportButtonLabel() {
    if (els.btnExportVideo) els.btnExportVideo.textContent = tr('exportVideo')(getBgModeLabel());
  }

  function applyBgMode(mode) {
    state.bgMode = Object.prototype.hasOwnProperty.call(BG_EXPORT_FILLS, mode) ? mode : 'checker';
    els.canvasWrapper.className = `canvas-wrapper bg-${state.bgMode}`;
    els.bgSwitcher.querySelectorAll('.chip').forEach(c => {
      c.classList.toggle('active', c.dataset.bg === state.bgMode);
    });
    updateExportButtonLabel();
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
    for (const [key, label] of catMap.entries()) pills.push({ key, label });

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
      .sort((a, b) => (state.pinnedIds.has(b.meta.id) ? 1 : 0) - (state.pinnedIds.has(a.meta.id) ? 1 : 0));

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

  // Dynamic Inspector Form Builder (supports text, textarea, number, range, select, color, checkbox, image, audio, font)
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
        } else if (field.type === 'image') {
          const box = document.createElement('div');
          box.className = 'media-control';
          const resolved = Lib.resolveAssetSrc(val);
          let thumb;
          if (resolved) {
            thumb = document.createElement('img');
            thumb.className = 'media-thumb';
            thumb.src = resolved;
          } else {
            thumb = document.createElement('div');
            thumb.className = 'media-thumb empty';
            thumb.textContent = '🖼';
          }
          const info = document.createElement('div');
          info.className = 'media-info';
          info.textContent = resolved ? tr('imageLoaded') : tr('noImage');

          const actions = document.createElement('div');
          actions.className = 'media-actions';
          const fileInput = document.createElement('input');
          fileInput.type = 'file';
          fileInput.accept = 'image/*';
          fileInput.style.display = 'none';

          const btnPick = document.createElement('button');
          btnPick.type = 'button';
          btnPick.className = 'btn btn-sm';
          btnPick.textContent = tr('chooseImage');
          btnPick.addEventListener('click', () => fileInput.click());

          const btnClear = document.createElement('button');
          btnClear.type = 'button';
          btnClear.className = 'btn btn-sm btn-icon';
          btnClear.textContent = '✕';
          btnClear.title = tr('clearMedia');
          btnClear.disabled = !val;
          btnClear.addEventListener('click', () => {
            state.params[field.key] = '';
            saveParams(scene);
            buildInspector(scene);
            if (!state.playing) renderCurrentFrame();
          });

          fileInput.addEventListener('change', () => {
            const file = fileInput.files && fileInput.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
              state.params[field.key] = reader.result;
              Lib.getImage(reader.result);
              saveParams(scene);
              buildInspector(scene);
              setTimeout(() => { if (!state.playing) renderCurrentFrame(); }, 60);
            };
            reader.readAsDataURL(file);
          });

          actions.append(btnPick, btnClear, fileInput);
          box.append(thumb, info, actions);
          wrap.appendChild(box);
        } else if (field.type === 'audio') {
          const box = document.createElement('div');
          box.className = 'media-control';
          const resolved = Lib.resolveAssetSrc(val);
          const icon = document.createElement('div');
          icon.className = 'media-thumb empty';
          icon.textContent = resolved ? '🎵' : '🔇';

          const info = document.createElement('div');
          info.className = 'media-info';
          info.textContent = resolved ? tr('audioLoaded') : tr('noAudio');

          const actions = document.createElement('div');
          actions.className = 'media-actions';
          const fileInput = document.createElement('input');
          fileInput.type = 'file';
          fileInput.accept = 'audio/*';
          fileInput.style.display = 'none';

          const btnPick = document.createElement('button');
          btnPick.type = 'button';
          btnPick.className = 'btn btn-sm';
          btnPick.textContent = tr('chooseAudio');
          btnPick.addEventListener('click', () => fileInput.click());

          const btnClear = document.createElement('button');
          btnClear.type = 'button';
          btnClear.className = 'btn btn-sm btn-icon';
          btnClear.textContent = '✕';
          btnClear.title = tr('clearMedia');
          btnClear.disabled = !val;
          btnClear.addEventListener('click', () => {
            state.params[field.key] = '';
            saveParams(scene);
            buildInspector(scene);
          });

          fileInput.addEventListener('change', () => {
            const file = fileInput.files && fileInput.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
              state.params[field.key] = reader.result;
              saveParams(scene);
              buildInspector(scene);
              replay(true);
            };
            reader.readAsDataURL(file);
          });

          actions.append(btnPick, btnClear, fileInput);
          box.append(icon, info, actions);
          wrap.appendChild(box);
        } else if (field.type === 'font') {
          const box = document.createElement('div');
          box.className = 'font-control';
          const sel = document.createElement('select');
          const opts = Array.isArray(field.options) && field.options.length ? field.options : DEFAULT_FONT_OPTIONS;
          let matched = false;
          for (const opt of opts) {
            const o = document.createElement('option');
            o.value = typeof opt === 'string' ? opt : opt.value;
            o.textContent = typeof opt === 'string' ? opt : tLabel(opt.label);
            if (o.value === String(val)) {
              o.selected = true;
              matched = true;
            }
            sel.appendChild(o);
          }
          if (val && !matched) {
            const customOpt = document.createElement('option');
            customOpt.value = String(val);
            customOpt.textContent = String(val).replace(/['"]/g, '');
            customOpt.selected = true;
            sel.appendChild(customOpt);
          }
          sel.addEventListener('change', () => {
            state.params[field.key] = sel.value;
            saveParams(scene);
            if (!state.playing) renderCurrentFrame();
          });

          const fileInput = document.createElement('input');
          fileInput.type = 'file';
          fileInput.accept = '.ttf,.otf,.woff,.woff2';
          fileInput.style.display = 'none';

          const btnFont = document.createElement('button');
          btnFont.type = 'button';
          btnFont.className = 'btn btn-sm';
          btnFont.textContent = tr('loadFontFile');
          btnFont.addEventListener('click', () => fileInput.click());

          fileInput.addEventListener('change', async () => {
            const file = fileInput.files && fileInput.files[0];
            if (!file) return;
            try {
              const family = `Custom_${file.name.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_')}`;
              const buf = await file.arrayBuffer();
              const face = new FontFace(family, buf);
              await face.load();
              document.fonts.add(face);
              state.params[field.key] = `"${family}", sans-serif`;
              saveParams(scene);
              buildInspector(scene);
              showToast(tr('fontLoaded')(family));
              if (!state.playing) renderCurrentFrame();
            } catch (_) {
              showToast(tr('fontLoadErr'), true);
            }
          });

          box.append(sel, btnFont, fileInput);
          wrap.appendChild(box);
          enhanceSelect(sel);
        }
      }

      els.inspectorForm.appendChild(wrap);
    }
  }

  function selectScene(id, playAudio = false) {
    const scene = registry.find(o => o.meta.id === id);
    if (!scene) return;

    flushSaveParams();
    stopLiveAudio();
    invalidateAudioCache();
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

  // =========================================================================
  // 5. Render & Playback Loop
  // =========================================================================
  function renderCurrentFrame() {
    const scene = getActiveScene();
    if (!scene) return;

    const w = state.logicalW || els.canvas.width;
    const h = state.logicalH || els.canvas.height;
    const bw = els.canvas.width || w;
    const bh = els.canvas.height || h;
    const sx = bw / w;
    const sy = bh / h;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, bw, bh);
    if (state.exportBgFill) {
      ctx.fillStyle = state.exportBgFill;
      ctx.fillRect(0, 0, bw, bh);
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
      wrapText,
      getImage: Lib.getImage,
      hexToRgb01: Lib.hexToRgb01,
      createWebGLLayer: Lib.createWebGLLayer,
      createShaderLayer: Lib.createShaderLayer
    };

    ctx.save();
    ctx.setTransform(sx, 0, 0, sy, 0, 0);
    try {
      scene.render(ctx, state.currentTime, state.duration, state.params, lib);
    } catch (err) {
      console.error('[CanvasMotionStudio] render error:', err);
    }
    ctx.restore();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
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
  // 6. Export Orchestration (delegates encoding to StudioExporter)
  // =========================================================================
  async function exportWav() {
    const scene = getActiveScene();
    if (!scene || typeof scene.scheduleAudio !== 'function') return;
    const rendered = await Exp.renderAudioOffline({
      scene,
      duration: state.duration,
      params: state.params,
      volume: state.sfxVolume,
      audioDataSources: collectAudioDataSources(scene)
    });
    Exp.downloadBlob(Exp.audioBufferToWav(rendered), `${scene.meta.id}_audio.wav`);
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
    syncCanvasBackingSize();

    [els.btnExportVideo, els.btnExportPngSeq, els.btnExportWav].forEach(b => (b.disabled = true));
    els.recBadge.classList.add('active');

    try {
      state.exportBgFill = BG_EXPORT_FILLS[mode] ?? null;
      const audioDataSources = collectAudioDataSources(scene);

      // 1. Prefer True Offline 60fps CFR WebCodecs Encoder
      const offlineBlob = await Exp.encodeWebmOffline({
        canvas: els.canvas,
        scene,
        duration: state.duration,
        params: state.params,
        hasAlpha: mode === 'checker',
        preferredCodec,
        includeAudio: state.sfxEnabled,
        volume: state.sfxVolume,
        audioDataSources,
        renderAtTime: t => {
          state.currentTime = t;
          renderCurrentFrame();
          updateTimelineUI();
        },
        onProgress: (cur, tot) => {
          els.recText.textContent = tr('recOffline')(modeLabel, cur, tot);
        },
        onMuxing: () => {
          state.currentTime = state.duration;
          updateTimelineUI();
          els.recText.textContent = tr('recMuxing');
        }
      });

      if (offlineBlob) {
        const suffix = mode === 'checker' ? 'alpha' : mode;
        Exp.downloadBlob(offlineBlob, `${scene.meta.id}_${suffix}.webm`);
        return;
      }

      // 2. Fallback to MediaRecorder if WebCodecs is unavailable
      const mimeType = Exp.pickWebmMime(preferredCodec);
      if (!mimeType) {
        showToast(tr('errNoRecorder'), true);
        return;
      }

      els.recText.textContent = tr('recWarmup');
      state.currentTime = 0;
      renderCurrentFrame();

      const stream = els.canvas.captureStream(0);
      const videoTrack = stream.getVideoTracks()[0];
      const tracks = [videoTrack];
      const pushVideoFrame = () => {
        if (videoTrack && typeof videoTrack.requestFrame === 'function') videoTrack.requestFrame();
      };

      let exportAudioCtx = null;
      const hasAudio = typeof scene.scheduleAudio === 'function';
      if (hasAudio && state.sfxEnabled && state.sfxVolume > 0 && mimeType.includes('opus')) {
        const AC = window.AudioContext || window.webkitAudioContext;
        exportAudioCtx = new AC();
        await Lib.predecodeAudioForContext(exportAudioCtx, audioDataSources);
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
          if (sinceStart - warmupMs < durMs + 60) requestAnimationFrame(step);
          else resolve();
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
      Exp.downloadBlob(blob, `${scene.meta.id}_${suffix}.webm`);
    } catch (err) {
      console.error(err);
      showToast(tr('errExportFail') + (err && err.message ? err.message : err), true);
    } finally {
      state.exportBgFill = null;
      state.isExporting = false;
      syncCanvasBackingSize();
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
    syncCanvasBackingSize();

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
        files.push({ name: `frame_${String(i).padStart(5, '0')}.png`, data });

        if (i % 4 === 0 || i === totalFrames - 1) {
          els.recText.textContent = tr('recPng')(i + 1, totalFrames);
          await new Promise(resolve => setTimeout(resolve, 0));
        }
      }

      state.currentTime = state.duration;
      updateTimelineUI();
      els.recText.textContent = tr('recZip');
      await new Promise(resolve => setTimeout(resolve, 16));
      const suffix = mode === 'checker' ? 'alpha' : mode;
      Exp.downloadBlob(Exp.buildZipBlob(files), `${scene.meta.id}_${suffix}_60fps_png.zip`);
    } catch (err) {
      console.error(err);
      showToast(tr('errExportFail') + (err && err.message ? err.message : err), true);
    } finally {
      state.exportBgFill = null;
      state.isExporting = false;
      syncCanvasBackingSize();
      els.recBadge.classList.remove('active');
      const hasAudio = typeof scene.scheduleAudio === 'function';
      els.btnExportVideo.disabled = false;
      els.btnExportPngSeq.disabled = false;
      els.btnExportWav.disabled = !hasAudio;
      renderCurrentFrame();
    }
  }

  // =========================================================================
  // 7. Wire Events & Manifest Boot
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

    if (els.qualitySwitcher) {
      els.qualitySwitcher.addEventListener('click', e => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        applyPreviewQuality(chip.dataset.quality || 'auto');
        saveGlobalPrefs();
      });
    }

    window.addEventListener('beforeunload', flushSaveParams);

    els.btnReplay.addEventListener('click', () => replay(true));
    els.btnPlayPause.addEventListener('click', () => {
      if (state.currentTime >= state.duration) {
        replay(true);
        return;
      }
      state.playing = !state.playing;
      state.lastTs = performance.now();
      updatePlayPauseBtn();
      if (!state.playing) {
        stopLiveAudio();
      } else {
        playSceneAudioFrom(getActiveScene(), state.currentTime);
      }
    });

    els.btnLoop.addEventListener('click', () => {
      state.loop = !state.loop;
      updateLoopBtn();
      saveParams(getActiveScene());
    });

    let resumeAfterScrub = false;
    let isScrubbing = false;
    const onScrubStart = () => {
      if (!isScrubbing) {
        resumeAfterScrub = state.playing;
        isScrubbing = true;
      }
    };
    els.timelineSlider.addEventListener('pointerdown', onScrubStart);
    els.timelineSlider.addEventListener('mousedown', onScrubStart);

    els.timelineSlider.addEventListener('input', e => {
      state.playing = false;
      stopLiveAudio();
      updatePlayPauseBtn();
      state.currentTime = parseFloat(e.target.value);
      renderCurrentFrame();
      updateTimelineUI();
    });

    els.timelineSlider.addEventListener('change', () => {
      const shouldResume = resumeAfterScrub;
      resumeAfterScrub = false;
      isScrubbing = false;
      if (shouldResume && state.currentTime < state.duration - 0.02) {
        state.playing = true;
        state.lastTs = performance.now();
        updatePlayPauseBtn();
        playSceneAudioFrom(getActiveScene(), state.currentTime);
      }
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
      const payload = {
        studio: 'SnoAkari Canvas Motion Studio',
        version: 1,
        exportedAt: new Date().toISOString(),
        presets: loadAllPresets()
      };
      Exp.downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), 'snoakari_presets.json');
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
          if (addedForScene > 0 && !installedIds.has(sceneId)) missingIds.push(sceneId);
        }
        saveAllPresets(all);
        renderPresetDropdown(getActiveScene());
        if (missingIds.length > 0) showToast(tr('presetImportMissing')(importedCount, missingIds.join(', ')));
        else showToast(tr('presetImportOk')(importedCount));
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
      if (!state.sfxEnabled) {
        stopLiveAudio();
      } else if (state.playing) {
        playSceneAudioFrom(getActiveScene(), state.currentTime);
      }
      saveGlobalPrefs();
    });

    els.sfxVolume.addEventListener('input', e => {
      state.sfxVolume = parseFloat(e.target.value);
      els.sfxVolReadout.textContent = `${Math.round(state.sfxVolume * 100)}%`;
      if (activeMasterGain && liveAudioCtx) {
        try {
          activeMasterGain.gain.setTargetAtTime(state.sfxVolume, liveAudioCtx.currentTime, 0.015);
        } catch (_) {}
      }
      saveGlobalPrefs();
    });

    if (els.codecSelect) els.codecSelect.addEventListener('change', saveGlobalPrefs);

    els.btnExportVideo.addEventListener('click', () => exportWebm());
    els.btnExportPngSeq.addEventListener('click', () => exportPngSequence());
    els.btnExportWav.addEventListener('click', () => exportWav());

    let toastTimer = null;
    function toggleObs(forceOff = false) {
      const next = forceOff ? false : !document.body.classList.contains('obs-mode');
      document.body.classList.toggle('obs-mode', next);
      syncCanvasBackingSize();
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
    registerAsset(key, dataUrl) {
      Lib.registerAsset(key, dataUrl);
    },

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
      if (prefs.previewQuality) state.previewQuality = prefs.previewQuality;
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
      applyPreviewQuality(state.previewQuality);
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
