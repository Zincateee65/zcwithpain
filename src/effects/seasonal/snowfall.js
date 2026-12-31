/* ==========================================================================
   Zincate Seasonal Effects — Unified Parallax Snowfall (Xmas & Academic Modes)
   ========================================================================== */
(function () {
  'use strict';

  var NS = window.Zincate.Effects.seasonal;
  var S = NS.state;
  var C = NS.config;
  var H = NS.helpers;
  var ACAD_SYMBOLS = C.ACAD_SYMBOLS;
  var isReducedMotionActive = H.isReducedMotionActive;
  var isPrinting = H.isPrinting;
  var getEffectTheme = H.getEffectTheme;
  var getTargetFlakeCount = H.getTargetFlakeCount;
  var pickStudyX = H.pickStudyX;
  var getActiveViewId = H.getActiveViewId;
  var getSnowProfileForView = H.getSnowProfileForView;
  var getAvalancheDprCap = H.getAvalancheDprCap;

  var snowCanvas = null;
  var snowCtx = null;
  var snowW = 0;
  var snowH = 0;
  var flakes = [];
  var snowRafId = null;
  var snowLastTs = 0;
  var snowThemeActive = 'xmas';

  /* ----------------------------------------------------------------------
     1. UNIFIED BACKGROUND PARTICLE CANVAS (Xmas Snowfall / Academic Snowfall)
     ---------------------------------------------------------------------- */
  function resetFlakeInPlace(f, randomY, profile, slotIdx, slotTotal) {
    var p = profile || S.snowProfile;
    var th = getEffectTheme();
    var w = snowW || window.innerWidth;
    var h = snowH || window.innerHeight;
    f.profile = p;
    f.theme = th;

    if (th === 'academic') {
      // Controlled stratified placement so A, 9.0, 10, 8.5 spread evenly across entire viewport
      var total = Math.max(1, slotTotal || flakes.length || 1);
      var slot = typeof slotIdx === 'number' ? slotIdx : Math.floor(Math.random() * total);
      var cols = w < 640 ? 4 : (p === 'study' ? 6 : 9);
      var col = slot % cols;
      var baseX = ((col + 0.15 + Math.random() * 0.70) / cols) * w;
      if (p === 'study' && w >= 960 && Math.random() < 0.38) {
        baseX = pickStudyX(w);
      }
      f.x = baseX;
      if (randomY) {
        // Golden-ratio vertical stagger prevents rows/clumping
        var gy = ((slot * 0.61803398875 + Math.random() * 0.14) % 1);
        f.y = gy * h;
      } else {
        f.y = -28 - Math.random() * 68;
      }
      var rollA = Math.random();
      var aLayer;
      if (p === 'study') {
        aLayer = rollA < 0.55 ? 0 : 1; // background & midground only in Practice/Exam
        f.isMote = Math.random() < 0.25;
        f.vy = aLayer === 0 ? (11 + Math.random() * 7) : (18 + Math.random() * 8);
        f.scale = aLayer === 0 ? (0.40 + Math.random() * 0.14) : (0.56 + Math.random() * 0.18);
        f.alpha = aLayer === 0 ? (0.28 + Math.random() * 0.12) : (0.38 + Math.random() * 0.14);
        f.sway = 6 + aLayer * 5 + Math.random() * 5;
      } else {
        aLayer = rollA < 0.45 ? 0 : (rollA < 0.85 ? 1 : 2);
        f.isMote = Math.random() < 0.14;
        f.vy = aLayer === 0 ? (14 + Math.random() * 8) : (aLayer === 1 ? (24 + Math.random() * 12) : (38 + Math.random() * 12));
        f.scale = aLayer === 0 ? (0.42 + Math.random() * 0.16) : (aLayer === 1 ? (0.66 + Math.random() * 0.22) : (0.94 + Math.random() * 0.20));
        f.alpha = aLayer === 0 ? (0.24 + Math.random() * 0.14) : (aLayer === 1 ? (0.44 + Math.random() * 0.20) : (0.62 + Math.random() * 0.18));
        f.sway = 10 + aLayer * 9 + Math.random() * 8;
      }
      f.layer = aLayer;
      f.symIdx = slot % ACAD_SYMBOLS.length;
      // Vary color variant with subtle gold accent (~14%)
      var cRoll = Math.random();
      f.variant = cRoll < 0.14 ? 3 : (cRoll < 0.48 ? 0 : (cRoll < 0.78 ? 1 : 2));
      f.freq = 0.28 + Math.random() * 0.42;
      f.phase = Math.random() * Math.PI * 2;
      f.rot = (Math.random() - 0.5) * 0.34;
      f.rockAmp = aLayer === 0 ? 0.12 : (aLayer === 1 ? 0.20 : 0.26);
      f.rockFreq = 0.45 + Math.random() * 0.55;
      f.r = 2 + aLayer * 1.4;
      f.isCrystal = false;
      return f;
    }

    // Christmas Snowfall
    if (p === 'study') {
      var sLayer = Math.random() < 0.48 ? 0 : 1; // far & mid only, zero giant layer 2
      f.layer = sLayer;
      f.x = pickStudyX(w);
      f.y = randomY ? Math.random() * h : (-10 - Math.random() * 22);
      f.r = sLayer === 0 ? (1.9 + Math.random() * 1.0) : (3.0 + Math.random() * 1.3);
      f.vy = sLayer === 0 ? (13 + Math.random() * 8) : (22 + Math.random() * 12);
      f.sway = 7 + sLayer * 6 + Math.random() * 6;
      f.freq = 0.32 + Math.random() * 0.42;
      f.phase = Math.random() * Math.PI * 2;
      f.rot = Math.random() * Math.PI * 2;
      f.vrot = (Math.random() - 0.5) * 0.45;
      f.isCrystal = sLayer === 1 && Math.random() < 0.35;
      f.isMote = false;
      f.alpha = sLayer === 0 ? (0.45 + Math.random() * 0.17) : (0.62 + Math.random() * 0.18);
      return f;
    }

    var roll = Math.random();
    var layer = roll < 0.42 ? 0 : (roll < 0.78 ? 1 : 2); // 0=far, 1=mid, 2=near
    var r = layer === 0 ? (1.4 + Math.random() * 1.1) : (layer === 1 ? (2.5 + Math.random() * 1.5) : (4.0 + Math.random() * 2.4));
    f.layer = layer;
    f.x = Math.random() * w;
    f.y = randomY ? Math.random() * h : (-10 - Math.random() * 24);
    f.r = r;
    f.vy = layer === 0 ? (14 + Math.random() * 10) : (layer === 1 ? (26 + Math.random() * 16) : (42 + Math.random() * 22));
    f.sway = 10 + layer * 10 + Math.random() * 10;
    f.freq = 0.38 + Math.random() * 0.55;
    f.phase = Math.random() * Math.PI * 2;
    f.rot = Math.random() * Math.PI * 2;
    f.vrot = (Math.random() - 0.5) * 0.6;
    f.isCrystal = layer === 2 && Math.random() < 0.48;
    f.isMote = false;
    f.alpha = layer === 0 ? (0.32 + Math.random() * 0.16) : (layer === 1 ? (0.52 + Math.random() * 0.18) : (0.72 + Math.random() * 0.22));
    return f;
  }

  function createFlake(randomY, profile, slotIdx, slotTotal) {
    return resetFlakeInPlace({}, randomY, profile, slotIdx, slotTotal);
  }

  function syncFlakePoolForProfile(nextProfile) {
    var th = getEffectTheme();
    var target = getTargetFlakeCount(nextProfile, th);
    if (flakes.length > target) flakes.length = target;
    if (target === 0) return;
    var forceAll = snowThemeActive !== th;
    snowThemeActive = th;
    for (var i = 0; i < flakes.length; i++) {
      if (forceAll || flakes[i].profile !== nextProfile || flakes[i].theme !== th) {
        resetFlakeInPlace(flakes[i], true, nextProfile, i, target);
      }
    }
    while (flakes.length < target) {
      flakes.push(createFlake(true, nextProfile, flakes.length, target));
    }
  }

  function initFlakes() {
    var th = getEffectTheme();
    var target = getTargetFlakeCount(S.snowProfile, th);
    snowThemeActive = th;
    flakes = [];
    for (var i = 0; i < target; i++) {
      flakes.push(createFlake(true, S.snowProfile, i, target));
    }
  }

  function ensureSnowCanvas() {
    if (snowCanvas && snowCanvas.parentNode) return snowCanvas;
    snowCanvas = document.getElementById('xmasSnowCanvas');
    if (!snowCanvas) {
      snowCanvas = document.createElement('canvas');
      snowCanvas.id = 'xmasSnowCanvas';
      snowCanvas.setAttribute('aria-hidden', 'true');
      document.body.insertBefore(snowCanvas, document.body.firstChild);
    }
    snowCtx = snowCanvas.getContext('2d');
    resizeSnowCanvas();
    if (flakes.length === 0) initFlakes();
    return snowCanvas;
  }

  function resizeSnowCanvas() {
    if (!snowCanvas || !snowCtx) return;
    snowW = window.innerWidth;
    snowH = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, S.qualityTier === 'low' ? 1.0 : 1.5);
    snowCanvas.width = Math.max(1, Math.floor(snowW * dpr));
    snowCanvas.height = Math.max(1, Math.floor(snowH * dpr));
    snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var target = getTargetFlakeCount(S.snowProfile, getEffectTheme());
    if (flakes.length > target) flakes.length = target;
    while (flakes.length < target) flakes.push(createFlake(true, S.snowProfile, flakes.length, target));
  }

  function drawCrystal(ctx, r) {
    ctx.beginPath();
    for (var k = 0; k < 3; k++) {
      var a = (k * Math.PI) / 3;
      var ca = Math.cos(a), sa = Math.sin(a);
      ctx.moveTo(-ca * r, -sa * r);
      ctx.lineTo(ca * r, sa * r);
      var br = r * 0.58, tw = r * 0.28;
      var a1 = a + 0.55, a2 = a - 0.55;
      ctx.moveTo(ca * br, sa * br);
      ctx.lineTo(ca * br + Math.cos(a1) * tw, sa * br + Math.sin(a1) * tw);
      ctx.moveTo(ca * br, sa * br);
      ctx.lineTo(ca * br + Math.cos(a2) * tw, sa * br + Math.sin(a2) * tw);
      ctx.moveTo(-ca * br, -sa * br);
      ctx.lineTo(-ca * br - Math.cos(a1) * tw, -sa * br - Math.sin(a1) * tw);
      ctx.moveTo(-ca * br, -sa * br);
      ctx.lineTo(-ca * br - Math.cos(a2) * tw, -sa * br - Math.sin(a2) * tw);
    }
    ctx.stroke();
  }

  function canRunSnow() {
    return !S.suspended &&
      getEffectTheme() !== 'none' &&
      S.snowProfile !== 'off' &&
      !S.avalanchePausesSnow &&
      !isPrinting() &&
      !isReducedMotionActive() &&
      document.visibilityState === 'visible';
  }

  function stopSnow() {
    if (snowRafId !== null) {
      window.cancelAnimationFrame(snowRafId);
      snowRafId = null;
    }
    snowLastTs = 0;
    if (snowCtx) snowCtx.clearRect(0, 0, snowW, snowH);
  }

  function tickSnow(ts) {
    snowRafId = null;
    if (!canRunSnow() || !snowCtx) return;
    var dt = (ts - snowLastTs) / 1000;
    snowLastTs = ts;
    if (dt < 0 || dt > 0.08) dt = 0.016;
    var t = ts * 0.001;
    var isStudy = S.snowProfile === 'study';
    var th = getEffectTheme();
    var attenuateCenter = isStudy && snowW >= 960;

    var acadPack = (th === 'academic' && NS.avalanche && typeof NS.avalanche.getAcademicSprites === 'function')
      ? NS.avalanche.getAcademicSprites()
      : null;

    snowCtx.clearRect(0, 0, snowW, snowH);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.vy * dt;
      f.x += Math.sin(t * f.freq + f.phase) * f.sway * dt;
      if (f.y > snowH + (th === 'academic' ? 42 : (f.r + 8))) {
        if (f.profile !== S.snowProfile || f.theme !== th) {
          resetFlakeInPlace(f, false, S.snowProfile, i, flakes.length);
        } else {
          f.y = th === 'academic' ? (-32 - Math.random() * 24) : (-f.r - 8);
          f.x = isStudy ? pickStudyX(snowW) : (th === 'academic'
            ? ((((i % (snowW < 640 ? 4 : 9)) + 0.15 + Math.random() * 0.70) / (snowW < 640 ? 4 : 9)) * snowW)
            : (Math.random() * snowW));
        }
      }
      if (f.x < -34) f.x = snowW + 30;
      else if (f.x > snowW + 34) f.x = -30;

      var drawAlpha = f.alpha;
      if (attenuateCenter) {
        var nx = f.x / snowW;
        var centerFactor = 1;
        var minC = th === 'academic' ? 0.72 : 0.80;
        var diffC = 1 - minC;
        if (nx >= 0.18 && nx <= 0.82) {
          centerFactor = minC;
        } else if (nx > 0.08 && nx < 0.18) {
          var tL = (nx - 0.08) / 0.10;
          centerFactor = 1 - diffC * (0.5 - 0.5 * Math.cos(tL * Math.PI));
        } else if (nx > 0.82 && nx < 0.92) {
          var tR = (nx - 0.82) / 0.10;
          centerFactor = minC + diffC * (0.5 - 0.5 * Math.cos(tR * Math.PI));
        }
        drawAlpha *= centerFactor;
      }

      snowCtx.globalAlpha = drawAlpha;
      if (th === 'academic') {
        if (f.isMote && acadPack && acadPack.mote) {
          var ms = 10 + f.layer * 5;
          snowCtx.drawImage(acadPack.mote, f.x - ms * 0.5, f.y - ms * 0.5, ms, ms);
        } else if (acadPack && acadPack.sprites) {
          var sym = ACAD_SYMBOLS[f.symIdx % ACAD_SYMBOLS.length];
          var arr = acadPack.sprites[sym];
          var sp = arr ? arr[f.variant % arr.length] : null;
          if (sp) {
            var sw = 72 * f.scale;
            var sh = 52 * f.scale;
            var rock = f.rot + Math.sin(t * f.rockFreq + f.phase) * f.rockAmp;
            snowCtx.save();
            snowCtx.translate(f.x, f.y);
            snowCtx.rotate(rock);
            snowCtx.drawImage(sp, -sw * 0.5, -sh * 0.5, sw, sh);
            snowCtx.restore();
          }
        }
      } else {
        if (f.isCrystal) {
          f.rot += f.vrot * dt;
          snowCtx.save();
          snowCtx.translate(f.x, f.y);
          snowCtx.rotate(f.rot);
          snowCtx.lineWidth = isStudy ? 1.05 : 1.15;
          snowCtx.lineCap = 'round';
          snowCtx.strokeStyle = S.isDark ? '#E8F4FF' : (isStudy ? '#5B8EC0' : '#7CA6CC');
          drawCrystal(snowCtx, f.r);
          snowCtx.restore();
        } else {
          snowCtx.beginPath();
          snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          snowCtx.fillStyle = S.isDark ? '#ECF5FF' : (isStudy ? '#6D9EC9' : '#95B9DA');
          snowCtx.fill();
          if (f.layer === 2) {
            snowCtx.lineWidth = 0.75;
            snowCtx.strokeStyle = S.isDark ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.88)';
            snowCtx.stroke();
          }
        }
      }
    }
    snowCtx.globalAlpha = 1;
    snowRafId = window.requestAnimationFrame(tickSnow);
  }

  function syncSnowLoop() {
    if (!canRunSnow()) {
      stopSnow();
      return;
    }
    ensureSnowCanvas();
    if (snowRafId === null) {
      snowLastTs = performance.now();
      snowRafId = window.requestAnimationFrame(tickSnow);
    }
  }


  function destroy() {
    stopSnow();
    if (snowCanvas && snowCanvas.parentNode) snowCanvas.parentNode.removeChild(snowCanvas);
    snowCanvas = null;
    snowCtx = null;
    flakes = [];
    snowW = 0;
    snowH = 0;
  }

  window.Zincate.register('Effects.seasonal.snowfall', {
    initFlakes,
    ensureSnowCanvas,
    resizeSnowCanvas,
    syncFlakePoolForProfile,
    canRunSnow,
    stopSnow,
    syncSnowLoop,
    destroy,
    getFlakeCount: function () { return flakes.length; },
    hasCanvas: function () { return Boolean(snowCanvas); },
    isRunning: function () { return snowRafId !== null; }
  });

})();
