// Minimal reference scene matching the SnoAkari Studio geometric emblem.
(() => {
  window.CanvasMotionStudio.register({
    meta: {
      id: 'demo-snoakari',
      name: { en: 'SnoAkari Sample', zh: 'SnoAkari 示例' },
      category: { en: 'Demo', zh: '示例' },
      description: {
        en: 'Minimal reference scene demonstrating the CanvasMotionStudio contract',
        zh: '与工作台视觉呼应的极简参考示例'
      },
      width: 1920,
      height: 1080,
      defaultDuration: 4.5,
      minDuration: 2.0,
      maxDuration: 15.0,
      defaultLoop: false
    },

    schema: [
      { key: 'title', label: { en: 'Title', zh: '主标题' }, type: 'text', default: 'SnoAkari', maxLength: 32 },
      { key: 'subtitle', label: { en: 'Subtitle', zh: '副标题' }, type: 'text', default: 'Canvas Motion Studio', maxLength: 48 },
      { key: 'accent', label: { en: 'Accent Color', zh: '强调色' }, type: 'color', default: '#a5b4fc' },
      {
        key: 'position',
        label: { en: 'Position', zh: '位置' },
        type: 'select',
        default: 'center',
        options: [
          { value: 'center', label: { en: 'Center', zh: '居中' } },
          { value: 'bottom-left', label: { en: 'Bottom Left', zh: '左下角' } }
        ]
      },
      { key: 'scale', label: { en: 'Scale', zh: '缩放' }, type: 'range', min: 0.6, max: 1.5, step: 0.05, default: 1.0, unit: 'x' }
    ],

    render(ctx, t, duration, params, lib) {
      const enter = lib.ease.outQuart(lib.invLerp(0.0, 0.72, t));
      const exit = lib.ease.inCubic(lib.invLerp(Math.max(0.8, duration - 0.65), duration, t));
      const alpha = lib.clamp(enter * (1 - exit), 0, 1);
      if (alpha <= 0.001) return;

      const isCenter = params.position === 'center';
      const u = lib.scaleRef;
      const effectiveScale = params.scale * u;
      const marginX = lib.width * 0.08;
      const anchorX = isCenter ? lib.width * 0.5 : marginX;
      const anchorY = isCenter ? lib.height * 0.5 : lib.height * 0.84;
      const offsetY = (lib.lerp(18, 0, enter) + lib.lerp(0, -14, exit)) * u;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(anchorX, anchorY + offsetY);
      ctx.scale(effectiveScale, effectiveScale);

      // Fit cleanly within current canvas aspect ratio (16:9, 9:16, 4:3, 3:4, 21:9, 1:1, 4K)
      const maxTextW = Math.max(260, (lib.width * (isCenter ? 0.78 : 0.74)) / effectiveScale - 84);
      const titleText = String(params.title || '').trim() || 'SnoAkari';
      const subText = String(params.subtitle || '').trim();
      const titleSize = lib.fitFontSize(ctx, titleText, maxTextW, 66, 26, sz => `700 ${sz}px "Inter", "PingFang SC", sans-serif`);
      const titleW = ctx.measureText(titleText).width;
      const emblemGap = 76;
      const groupLeft = isCenter ? -(titleW + emblemGap) / 2 : 0;

      // Geometric SnoAkari prism emblem (matches header mark)
      const markScale = lib.lerp(0.65, 1.0, enter);
      const markRot = Math.PI / 4 + lib.lerp(-0.35, 0, enter);
      ctx.save();
      ctx.translate(groupLeft + 26, -6);
      ctx.scale(markScale, markScale);
      ctx.rotate(markRot);

      const grad = ctx.createLinearGradient(-24, -24, 24, 24);
      grad.addColorStop(0, '#f8fafc');
      grad.addColorStop(1, params.accent);

      ctx.strokeStyle = grad;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.roundRect(-22, -22, 44, 44, 6);
      ctx.stroke();

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(-7, -7, 14, 14, 2.5);
      ctx.fill();
      ctx.restore();

      // Title
      const textX = groupLeft + emblemGap;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.font = `700 ${titleSize}px "Inter", "PingFang SC", sans-serif`;
      const textGrad = ctx.createLinearGradient(textX, -56, textX + Math.max(200, titleW), 10);
      textGrad.addColorStop(0, '#ffffff');
      textGrad.addColorStop(1, params.accent);
      ctx.fillStyle = textGrad;
      ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
      ctx.shadowBlur = 16;
      ctx.fillText(titleText, textX, 6);

      // Subtitle
      if (subText) {
        const subReveal = lib.ease.outCubic(lib.invLerp(0.24, 0.88, t));
        ctx.globalAlpha = alpha * subReveal * 0.82;
        lib.fitFontSize(ctx, subText, maxTextW, 24, 14, sz => `400 ${sz}px "Inter", "PingFang SC", sans-serif`);
        ctx.fillStyle = '#d4d8e8';
        ctx.fillText(subText, textX + 2, 42);
      }

      ctx.restore();
    },

    scheduleAudio(audioCtx, dest, startTime, duration, params, sfx) {
      sfx.whoosh(audioCtx, dest, { start: startTime + 0.02, dur: 0.34, fromFreq: 300, toFreq: 1150, gain: 0.08 });
      sfx.chord(audioCtx, dest, [440, 554.37, 659.25], startTime + 0.16, 1.2, { gain: 0.06, stagger: 0.045 });
    }
  });
})();
