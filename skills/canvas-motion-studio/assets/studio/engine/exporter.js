// SnoAkari Canvas Motion Studio — Offline 60fps CFR WebM, PNG ZIP & WAV Exporter
(() => {
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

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

  // =========================================================================
  // Zero-Dependency Uncompressed ZIP (STORE) Builder for 60fps PNG Sequences
  // =========================================================================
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
      lv.setUint16(8, 0, true);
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

  // =========================================================================
  // WAV PCM Encoder
  // =========================================================================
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

  // =========================================================================
  // EBML / WebM Alpha Muxer + Offline 60fps CFR WebCodecs Encoder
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
      ebmlUint(0x2ad7b1, 1000000),
      ebmlStr(0x4d80, 'SnoAkariStudio'),
      ebmlStr(0x5741, 'SnoAkariStudio'),
      ebmlFloat64(0x4489, durationSec * 1000)
    ]);

    const videoProps = [ebmlUint(0xb0, width), ebmlUint(0xba, height)];
    if (hasAlpha) videoProps.push(ebmlUint(0x53c0, 1));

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
          ebmlEl(0xe1, [ebmlFloat64(0xb5, 48000), ebmlUint(0x9f, 2)])
        ])
      );
    }

    const tracksEl = ebmlEl(0x1654ae6b, trackEntries);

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
        hdr[0] = 0x81;
        new DataView(hdr.buffer).setInt16(1, rel, false);
        hdr[3] = hasAlpha ? 0x00 : (vf.isKey ? 0x80 : 0x00);

        if (hasAlpha && vf.alphaData) {
          const blockData = concatU8([hdr, vf.data]);
          const blockMore = ebmlEl(0xa6, [ebmlUint(0xee, 1), ebmlEl(0xa5, vf.alphaData)]);
          const bgParts = [ebmlEl(0xa1, blockData), ebmlEl(0x75a1, [blockMore])];
          if (!vf.isKey) bgParts.push(ebmlSint(0xfb, Math.min(-1, prevVideoTimeMs - vf.timeMs)));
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
        hdr[0] = 0x82;
        new DataView(hdr.buffer).setInt16(1, rel, false);
        hdr[3] = 0x80;
        curBlocks.push(ebmlEl(0xa3, concatU8([hdr, ap.data])));
      }
    }
    flushCluster();

    const segment = ebmlEl(0x18538067, [info, tracksEl, ...clusters]);
    return new Blob([ebmlHeader, segment], { type: 'video/webm' });
  }

  async function renderAudioOffline({ scene, duration, params, volume, audioDataSources }) {
    const sr = 48000;
    const offline = new OfflineAudioContext(2, Math.ceil(sr * duration), sr);
    await window.StudioLib.predecodeAudioForContext(offline, audioDataSources);
    const master = offline.createGain();
    master.gain.setValueAtTime(volume, 0);
    master.connect(offline.destination);
    scene.scheduleAudio(offline, master, 0.01, duration, { ...params }, window.StudioLib.sfx);
    return offline.startRendering();
  }

  async function encodeOpusOffline({ scene, duration, params, volume, audioDataSources }) {
    if (typeof AudioEncoder === 'undefined' || typeof AudioData === 'undefined') return [];
    const sr = 48000;
    const support = await AudioEncoder.isConfigSupported({
      codec: 'opus',
      sampleRate: sr,
      numberOfChannels: 2,
      bitrate: 192000
    });
    if (!support || !support.supported) return [];

    const rendered = await renderAudioOffline({ scene, duration, params, volume, audioDataSources });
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
    const frameSize = 960;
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

  async function encodeWebmOffline({
    canvas,
    scene,
    duration,
    params,
    hasAlpha,
    preferredCodec,
    includeAudio,
    volume,
    audioDataSources,
    renderAtTime,
    onProgress,
    onMuxing
  }) {
    if (typeof VideoEncoder === 'undefined' || typeof VideoFrame === 'undefined') return null;

    const fps = 60;
    const totalFrames = Math.max(1, Math.round(duration * fps));
    const w = canvas.width;
    const h = canvas.height;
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
      renderAtTime(i / fps);
      srcCtx.clearRect(0, 0, w, h);
      srcCtx.drawImage(canvas, 0, 0);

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
        onProgress && onProgress(i + 1, totalFrames);
        await new Promise(resolve => setTimeout(resolve, 0));
      }
    }

    onMuxing && onMuxing();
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
    if (includeAudio && typeof scene.scheduleAudio === 'function' && volume > 0) {
      try {
        audioPackets = await encodeOpusOffline({ scene, duration, params, volume, audioDataSources });
      } catch (err) {
        console.warn('[CanvasMotionStudio] Offline Opus skipped:', err);
      }
    }

    return muxWebm({
      width: w,
      height: h,
      fps,
      durationSec: duration,
      codecId: chosen.matroska,
      hasAlpha,
      videoFrames,
      audioPackets
    });
  }

  window.StudioExporter = {
    downloadBlob,
    pickWebmMime,
    buildZipBlob,
    audioBufferToWav,
    renderAudioOffline,
    encodeWebmOffline
  };
})();
