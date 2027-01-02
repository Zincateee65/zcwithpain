/* ==========================================================================
   Zincate Atmosphere — Dual-Surface Single-Loop Ambient Canvas (v4)
   Classic Script + IIFE (zero ES modules, zero innerHTML, zero npm deps).
   Strictly ONE requestAnimationFrame loop (`activeLoops === 1`) driving:
     1. #atmoAmbientCanvas (z-index: 0, behind all cards)
        - Light: Delicate distant rainfall (dimmed in central reading band)
                 + subtle mist bokeh motes. Zero giant glass drops over content!
        - Dark:  Sparse magnitude-distributed starfield + rare outer-margin
                 shooting stars (disabled in study profile).
     2. #atmoHeroCanvas (z-index: 2, inside #atmoHeroPanorama below copy)
        - Light: 3-depth falling exterior rain + localized parapet splashes
                 + conservatory glass droplets, coalescence, stick-slide
                 rivulets & optical lens refraction.
        - Dark:  Soft multi-ribbon aurora + horizon airglow + clustered
                 magnitude starfield + rare shooting stars/comet.
        - Skipped automatically when heroOffscreen === true.
     3. #atmoCelebCanvas (z-index: 60, unhidden only during 2.1s burst).

   Delegates rendering to:
     - Effects.atmosphere.rainRenderer
     - Effects.atmosphere.glassRenderer
     - Effects.atmosphere.skyRenderer
   ========================================================================== */
(function (global) {
  'use strict';

  var CANVAS_ID = 'atmoAmbientCanvas';
  var HERO_CANVAS_ID = 'atmoHeroCanvas';
  var CELEB_CANVAS_ID = 'atmoCelebCanvas';
  var CELEB_EVENT = 'zincate:assessment-completed';
  var CELEB_DURATION_MS = 2100;
  var FRAME_WINDOW = 60;
  var STARTUP_IGNORE_FRAMES = 16;
  var WARMUP_FRAMES = 44;
  var STEPDOWN_P95_MS = 24;
  var STEPDOWN_COOLDOWN_MS = 4500;
  var MAX_DT_SEC = 0.05;

  var TIERS = {
    high: {
      dprCap: 1.5,
      bgRain: 84, bgMotes: 16,
      heroRain: 74, heroGlass: 60, heroTrickles: 8, heroSplashes: 12,
      bgStars: 96, bgComets: 8, bgSparks: 26,
      heroStars: 96, heroComets: 8, heroSparks: 22,
      celebCount: 52,
      enableRefraction: true,
      maxRefractDrops: 24,
      enableFlares: true
    },
    mid: {
      dprCap: 1.25,
      bgRain: 56, bgMotes: 10,
      heroRain: 52, heroGlass: 42, heroTrickles: 6, heroSplashes: 8,
      bgStars: 68, bgComets: 7, bgSparks: 18,
      heroStars: 68, heroComets: 7, heroSparks: 16,
      celebCount: 36,
      enableRefraction: true,
      maxRefractDrops: 14,
      enableFlares: true
    },
    low: {
      dprCap: 1.0,
      bgRain: 34, bgMotes: 0,
      heroRain: 36, heroGlass: 28, heroTrickles: 4, heroSplashes: 5,
      bgStars: 46, bgComets: 6, bgSparks: 12,
      heroStars: 48, heroComets: 6, heroSparks: 12,
      celebCount: 22,
      enableRefraction: true,
      maxRefractDrops: 6,
      enableFlares: false
    }
  };
  var TIER_ORDER = ['high', 'mid', 'low'];

  var LIGHT_CELEB_COLORS = ['#3b7d72', '#b88f64', '#7aa4b8', '#c98e88', '#23504e', '#e6f4f2'];
  var DARK_CELEB_COLORS_DEFAULT = ['#8eb2c6', '#e4e9ed', '#7cc2a4', '#c7a87e', '#bdd2df', '#ddb874'];

  function getDarkCelebColors() {
    if (!document.body || typeof global.getComputedStyle !== 'function') return DARK_CELEB_COLORS_DEFAULT;
    var cs = global.getComputedStyle(document.body);
    var c1 = (cs.getPropertyValue('--primary-text') || '').trim();
    var c2 = (cs.getPropertyValue('--text') || '').trim();
    var c3 = (cs.getPropertyValue('--success') || '').trim();
    var c4 = (cs.getPropertyValue('--accent') || '').trim();
    var c5 = (cs.getPropertyValue('--atmo-sky-star-2') || '').trim();
    var c6 = (cs.getPropertyValue('--warning') || '').trim();
    if (!c1 || !c2 || !c3 || !c4) return DARK_CELEB_COLORS_DEFAULT;
    return [c1, c2, c3, c4, c5 || '#bdd2df', c6 || '#ddb874'];
  }

  function getRenderers() {
    var ns = global.Zincate && global.Zincate.Effects && global.Zincate.Effects.atmosphere;
    return {
      rain: ns && ns.rainRenderer ? ns.rainRenderer : null,
      glass: ns && ns.glassRenderer ? ns.glassRenderer : null,
      sky: ns && ns.skyRenderer ? ns.skyRenderer : null
    };
  }

  var bgRainPool = null;
  var heroRainPool = null;
  var heroGlassPool = null;
  var bgSkyPool = null;
  var heroSkyPool = null;
  var celebPool = [];

  var state = {
    initialized: false,
    suspended: false,

    canvas: null,
    ctx: null,
    heroCanvas: null,
    heroCtx: null,
    celebCanvas: null,
    celebCtx: null,

    rootEl: null,
    heroEl: null,
    mountParent: null,
    observer: null,
    resizeTimer: null,
    scrollRaf: 0,
    reducedMq: null,
    reducedMqHandler: null,

    theme: 'light',
    mode: 'full',
    profile: 'full',
    quiet: false,
    reducedMotion: false,
    reducedOverride: null,
    tabHidden: false,
    heroOffscreen: false,
    printing: false,
    routePaused: false,

    viewportW: 1280,
    viewportH: 720,
    heroW: 1232,
    heroH: 356,
    dpr: 1,
    qualityTier: 'high',
    heroBottomPx: 380,

    rafId: 0,
    activeLoops: 0,
    lastTs: 0,
    elapsedSec: 0,

    celebActive: false,
    celebStartMs: 0,
    celebActiveCount: 0,
    celebrationCount: 0,
    celebrationBlockedCount: 0,
    lastCelebrationSource: '',

    frameSamples: new Float32Array(FRAME_WINDOW),
    frameSortBuf: new Float32Array(FRAME_WINDOW),
    frameSampleHead: 0,
    frameSampleCount: 0,
    totalFrames: 0,
    droppedFrames: 0,
    lastFrameMs: 0,
    maxFrameMs: 0,
    stepDownCount: 0,
    lastStepDownMs: 0
  };

  function makeRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  var rng = makeRng(40219);

  function detectInitialTier() {
    var w = global.innerWidth || 1280;
    var mem = (global.navigator && global.navigator.deviceMemory) ? Number(global.navigator.deviceMemory) : 8;
    var cores = (global.navigator && global.navigator.hardwareConcurrency) ? Number(global.navigator.hardwareConcurrency) : 8;
    if (w <= 640 || mem <= 2 || cores <= 2) return 'low';
    if (w <= 1024 || mem <= 4 || cores <= 4) return 'mid';
    return 'high';
  }

  /* ----------------------------------------------------------------------
     POOL ALLOCATION (ONCE AT INIT)
     ---------------------------------------------------------------------- */
  function initPools() {
    var R = getRenderers();
    var h = TIERS.high;
    if (R.rain) {
      bgRainPool = R.rain.createRainPool(h.bgRain, 0, h.bgMotes);
      heroRainPool = R.rain.createRainPool(h.heroRain, h.heroSplashes, 0);
    }
    if (R.glass) {
      heroGlassPool = R.glass.createGlassPool(h.heroGlass, h.heroTrickles);
    }
    if (R.sky) {
      bgSkyPool = R.sky.createSkyPool(h.bgStars, h.bgComets, h.bgSparks);
      heroSkyPool = R.sky.createSkyPool(h.heroStars, h.heroComets, h.heroSparks);
    }
    celebPool.length = 0;
    for (var i = 0; i < h.celebCount; i++) {
      celebPool.push({
        x: 0, y: 0, vx: 0, vy: 0, rot: 0, vrot: 0,
        w: 6, h: 4, color: '#f2cf7e', alpha: 1, life: 0, maxLife: 1.4, shape: 0
      });
    }
  }

  /* ----------------------------------------------------------------------
     SURFACE MOUNTING & RESIZING
     ---------------------------------------------------------------------- */
  function ensureBgCanvas() {
    var existing = document.getElementById(CANVAS_ID);
    if (existing && existing.tagName && existing.tagName.toLowerCase() === 'canvas') {
      state.canvas = existing;
    } else {
      var c = document.createElement('canvas');
      c.id = CANVAS_ID;
      c.className = 'atmo-ambient-canvas';
      c.setAttribute('aria-hidden', 'true');
      var backdrop = document.getElementById('atmoPageBackdrop');
      if (backdrop && backdrop.parentNode === state.mountParent) {
        state.mountParent.insertBefore(c, backdrop.nextSibling);
      } else if (state.mountParent.firstChild) {
        state.mountParent.insertBefore(c, state.mountParent.firstChild);
      } else {
        state.mountParent.appendChild(c);
      }
      state.canvas = c;
    }
    state.ctx = state.canvas.getContext('2d', { alpha: true });
  }

  function ensureHeroCanvas() {
    if (!state.heroEl) {
      state.heroCanvas = null;
      state.heroCtx = null;
      return;
    }
    var existing = document.getElementById(HERO_CANVAS_ID);
    if (existing && existing.parentNode === state.heroEl) {
      state.heroCanvas = existing;
    } else {
      var c = existing || document.createElement('canvas');
      c.id = HERO_CANVAS_ID;
      c.className = 'atmo-hero-canvas';
      c.setAttribute('aria-hidden', 'true');
      var firstFg = state.heroEl.querySelector('.atmo-hero-fg');
      var copyEl = state.heroEl.querySelector('.atmo-hero-copy');
      if (firstFg) state.heroEl.insertBefore(c, firstFg);
      else if (copyEl) state.heroEl.insertBefore(c, copyEl);
      else state.heroEl.appendChild(c);
      state.heroCanvas = c;
    }
    state.heroCtx = state.heroCanvas.getContext('2d', { alpha: true });
  }

  function ensureCelebCanvas() {
    var existing = document.getElementById(CELEB_CANVAS_ID);
    if (existing && existing.tagName && existing.tagName.toLowerCase() === 'canvas') {
      state.celebCanvas = existing;
    } else {
      var c = document.createElement('canvas');
      c.id = CELEB_CANVAS_ID;
      c.className = 'atmo-celeb-canvas';
      c.setAttribute('aria-hidden', 'true');
      c.setAttribute('data-atmo-hidden', 'true');
      state.mountParent.appendChild(c);
      state.celebCanvas = c;
    }
    state.celebCtx = state.celebCanvas.getContext('2d', { alpha: true });
  }

  function updateHeroBounds() {
    if (!state.heroEl || typeof state.heroEl.getBoundingClientRect !== 'function' ||
        state.heroEl.offsetParent === null) {
      state.heroOffscreen = true;
      state.heroBottomPx = Math.min(380, state.viewportH * 0.48);
      return;
    }
    var r = state.heroEl.getBoundingClientRect();
    state.heroBottomPx = Math.max(120, Math.min(state.viewportH, r.bottom > 0 ? r.bottom : 380));
    state.heroOffscreen = r.width <= 0 || r.height <= 0 || r.bottom <= 8 || r.top >= state.viewportH - 8;
  }

  function resizeHeroCanvas() {
    if (!state.heroCanvas || !state.heroCtx || !state.heroEl) return;
    var cw = state.heroCanvas.clientWidth || state.heroEl.clientWidth || 0;
    var ch = state.heroCanvas.clientHeight || state.heroEl.clientHeight || 0;
    if (cw <= 10 || ch <= 10) return;
    var dpr = state.dpr || 1;
    var targetW = Math.round(cw);
    var targetH = Math.round(ch);
    var pxW = Math.round(targetW * dpr);
    var pxH = Math.round(targetH * dpr);
    state.heroW = targetW;
    state.heroH = targetH;
    if (state.heroCanvas.width !== pxW || state.heroCanvas.height !== pxH) {
      state.heroCanvas.width = pxW;
      state.heroCanvas.height = pxH;
    }
    state.heroCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function resizeCanvas() {
    if (!state.canvas || !state.ctx) return;
    var cfg = TIERS[state.qualityTier] || TIERS.mid;
    var w = Math.max(1, Math.round(global.innerWidth || 1280));
    var h = Math.max(1, Math.round(global.innerHeight || 720));
    var rawDpr = Number(global.devicePixelRatio) || 1;
    var dpr = Math.min(Math.max(1, rawDpr), cfg.dprCap);
    var pxW = Math.round(w * dpr);
    var pxH = Math.round(h * dpr);
    var cssW = w + 'px';
    var cssH = h + 'px';

    state.viewportW = w;
    state.viewportH = h;
    state.dpr = dpr;

    if (state.canvas.width !== pxW || state.canvas.height !== pxH) {
      state.canvas.width = pxW;
      state.canvas.height = pxH;
    }
    if (state.canvas.style.width !== cssW) state.canvas.style.width = cssW;
    if (state.canvas.style.height !== cssH) state.canvas.style.height = cssH;
    state.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (state.celebCanvas && state.celebCtx) {
      if (state.celebCanvas.width !== pxW || state.celebCanvas.height !== pxH) {
        state.celebCanvas.width = pxW;
        state.celebCanvas.height = pxH;
      }
      if (state.celebCanvas.style.width !== cssW) state.celebCanvas.style.width = cssW;
      if (state.celebCanvas.style.height !== cssH) state.celebCanvas.style.height = cssH;
      state.celebCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    updateHeroBounds();
    resizeHeroCanvas();
  }

  function configurePools() {
    var R = getRenderers();
    var cfg = TIERS[state.qualityTier] || TIERS.mid;
    var isDesktop = state.viewportW > 1024;
    var isStudy = state.profile === 'study';
    var rainScale = isStudy ? 0.58 : 1;
    var starScale = isStudy ? 0.62 : 1;

    if (R.rain && bgRainPool && heroRainPool) {
      R.rain.configure(
        bgRainPool, state.viewportW, state.viewportH,
        Math.max(16, Math.round(cfg.bgRain * rainScale)), 0, isStudy ? Math.round(cfg.bgMotes * 0.40) : cfg.bgMotes,
        false, isDesktop
      );
      R.rain.configure(
        heroRainPool, Math.max(20, state.heroW), Math.max(20, state.heroH),
        cfg.heroRain, cfg.heroSplashes, 0,
        true, isDesktop
      );
    }
    if (R.glass && heroGlassPool) {
      R.glass.configure(
        heroGlassPool, Math.max(20, state.heroW), Math.max(20, state.heroH),
        cfg.heroGlass, cfg.heroTrickles, isDesktop
      );
    }
    if (R.sky && bgSkyPool && heroSkyPool) {
      R.sky.configure(
        bgSkyPool, state.viewportW, state.viewportH,
        Math.max(24, Math.round(cfg.bgStars * starScale)),
        cfg.bgComets, cfg.bgSparks,
        false, isDesktop, state.elapsedSec
      );
      R.sky.configure(
        heroSkyPool, Math.max(20, state.heroW), Math.max(20, state.heroH),
        cfg.heroStars, cfg.heroComets, cfg.heroSparks,
        true, isDesktop, state.elapsedSec
      );
    }
  }

  function configureHeroPoolsOnly() {
    var R = getRenderers();
    var cfg = TIERS[state.qualityTier] || TIERS.mid;
    var isDesktop = state.viewportW > 1024;
    if (R.rain && heroRainPool) {
      R.rain.configure(
        heroRainPool, Math.max(20, state.heroW), Math.max(20, state.heroH),
        cfg.heroRain, cfg.heroSplashes, 0, true, isDesktop
      );
    }
    if (R.glass && heroGlassPool) {
      R.glass.configure(
        heroGlassPool, Math.max(20, state.heroW), Math.max(20, state.heroH),
        cfg.heroGlass, cfg.heroTrickles, isDesktop
      );
    }
    if (R.sky && heroSkyPool) {
      R.sky.configure(
        heroSkyPool, Math.max(20, state.heroW), Math.max(20, state.heroH),
        cfg.heroStars, cfg.heroComets, cfg.heroSparks, true, isDesktop, state.elapsedSec
      );
    }
  }

  /* ----------------------------------------------------------------------
     CELEBRATION BURST (LAZY OVERLAY CANVAS z-index: 60, SAME RAF LOOP)
     ---------------------------------------------------------------------- */
  function drawCelebration(ctx, dt, nowMs) {
    if (!state.celebActive || !ctx) return;
    var elapsed = Math.max(0, nowMs - state.celebStartMs);
    if (elapsed >= CELEB_DURATION_MS) {
      state.celebActive = false;
      state.celebActiveCount = 0;
      ctx.clearRect(0, 0, state.viewportW, state.viewportH);
      setAttrIfChanged(state.celebCanvas, 'data-atmo-hidden', 'true');
      return;
    }
    ctx.clearRect(0, 0, state.viewportW, state.viewportH);
    var fadeOut = elapsed > CELEB_DURATION_MS - 480 ? Math.max(0, (CELEB_DURATION_MS - elapsed) / 480) : 1;
    var gravity = state.theme === 'dark' ? 110 : 148;
    for (var i = 0; i < state.celebActiveCount; i++) {
      var c = celebPool[i];
      c.life += dt;
      if (c.life >= c.maxLife) continue;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.vy += gravity * dt;
      c.vx *= 0.99;
      c.rot += c.vrot * dt;
      ctx.globalAlpha = Math.max(0, c.alpha * (1 - c.life / c.maxLife) * fadeOut);
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      if (state.theme === 'dark' && c.shape === 1) {
        var sr = c.w * 0.78;
        var ir = sr * 0.30;
        ctx.fillStyle = c.color;
        ctx.beginPath();
        ctx.moveTo(0, -sr);
        ctx.quadraticCurveTo(ir * 0.45, -ir * 0.45, sr, 0);
        ctx.quadraticCurveTo(ir * 0.45, ir * 0.45, 0, sr);
        ctx.quadraticCurveTo(-ir * 0.45, ir * 0.45, -sr, 0);
        ctx.quadraticCurveTo(-ir * 0.45, -ir * 0.45, 0, -sr);
        ctx.closePath(); ctx.fill();
      } else if (state.theme === 'light' && c.shape === 1) {
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(0, 0, c.w * 0.45, 0, Math.PI * 2); ctx.stroke();
      } else {
        ctx.fillStyle = c.color;
        ctx.beginPath(); ctx.ellipse(0, 0, c.w * 0.5, c.h * 0.5, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  /* ----------------------------------------------------------------------
     LOOP CONTROL & ATTRIBUTE SYNC
     ---------------------------------------------------------------------- */
  function setAttrIfChanged(el, name, val) {
    if (el && el.getAttribute(name) !== val) el.setAttribute(name, val);
  }

  function syncRootAttrs() {
    if (state.rootEl) {
      setAttrIfChanged(state.rootEl, 'data-atmo-motion-root', 'true');
      setAttrIfChanged(state.rootEl, 'data-atmo-mode', state.suspended ? 'off' : state.mode);
      setAttrIfChanged(state.rootEl, 'data-atmo-quiet', (state.quiet || state.profile === 'off') ? 'true' : 'false');
      setAttrIfChanged(state.rootEl, 'data-atmo-reduced', state.reducedMotion ? 'true' : 'false');
      setAttrIfChanged(state.rootEl, 'data-atmo-tab-hidden', state.tabHidden ? 'true' : 'false');
      var hasOff = state.rootEl.classList.contains('is-hero-offscreen');
      if (state.heroOffscreen && !hasOff) state.rootEl.classList.add('is-hero-offscreen');
      else if (!state.heroOffscreen && hasOff) state.rootEl.classList.remove('is-hero-offscreen');
    }
    var hideAll = state.suspended || state.printing || state.mode !== 'full' ||
      state.reducedMotion || state.quiet || state.profile === 'off' || state.routePaused;
    if (state.canvas) setAttrIfChanged(state.canvas, 'data-atmo-hidden', hideAll ? 'true' : 'false');
    if (state.heroCanvas) setAttrIfChanged(state.heroCanvas, 'data-atmo-hidden', (hideAll || state.heroOffscreen) ? 'true' : 'false');
    if (state.celebCanvas) setAttrIfChanged(state.celebCanvas, 'data-atmo-hidden', (hideAll || !state.celebActive) ? 'true' : 'false');
  }

  function getPausedReason() {
    if (!state.initialized || !state.canvas || !state.ctx) return 'uninitialized';
    if (state.suspended) return 'suspended';
    if (state.printing) return 'print';
    if (state.routePaused) return 'route-transition';
    if (state.mode !== 'full') return state.mode === 'static' ? 'static' : 'off';
    if (state.reducedMotion) return 'reduced-motion';
    if (state.quiet || state.profile === 'off') return 'quiet-mode';
    if (state.tabHidden) return 'tab-hidden';
    return '';
  }

  function clearAll() {
    if (state.ctx) state.ctx.clearRect(0, 0, state.viewportW, state.viewportH);
    if (state.heroCtx) state.heroCtx.clearRect(0, 0, state.heroW, state.heroH);
    if (state.celebCtx) state.celebCtx.clearRect(0, 0, state.viewportW, state.viewportH);
  }

  function cancelLoop() {
    if (state.rafId) { global.cancelAnimationFrame(state.rafId); state.rafId = 0; }
    state.activeLoops = 0;
    state.lastTs = 0;
  }

  function stopAndClear() {
    cancelLoop();
    clearAll();
  }

  function computeFramePercentiles() {
    var n = state.frameSampleCount;
    if (!n) return { avg: 0, p50: 0, p95: 0 };
    var buf = state.frameSortBuf;
    var sum = 0;
    for (var i = 0; i < n; i++) {
      var v = state.frameSamples[i];
      buf[i] = v;
      sum += v;
    }
    var view = buf.subarray(0, n);
    view.sort();
    return {
      avg: sum / n,
      p50: view[Math.min(n - 1, Math.floor((n - 1) * 0.5))],
      p95: view[Math.min(n - 1, Math.floor((n - 1) * 0.95))]
    };
  }

  function stepDownTier(nowMs) {
    var idx = TIER_ORDER.indexOf(state.qualityTier);
    if (idx < 0 || idx >= TIER_ORDER.length - 1) return;
    state.qualityTier = TIER_ORDER[idx + 1];
    state.stepDownCount += 1;
    state.lastStepDownMs = nowMs;
    resizeCanvas();
    configurePools();
  }

  function recordFrameSample(dtMs) {
    state.totalFrames += 1;
    // Ignore initial layout/font-decode stall frames so fast desktops stay on high tier
    if (state.totalFrames <= STARTUP_IGNORE_FRAMES) return;
    state.lastFrameMs = dtMs;
    if (dtMs > state.maxFrameMs) state.maxFrameMs = dtMs;
    if (dtMs > 33.3) state.droppedFrames += 1;
    state.frameSamples[state.frameSampleHead] = dtMs;
    state.frameSampleHead = (state.frameSampleHead + 1) % FRAME_WINDOW;
    if (state.frameSampleCount < FRAME_WINDOW) state.frameSampleCount += 1;
    if (state.totalFrames >= WARMUP_FRAMES && state.totalFrames % 30 === 0 && state.frameSampleCount >= 48 && state.qualityTier !== 'low') {
      var now = performance.now ? performance.now() : Date.now();
      if (now - state.lastStepDownMs >= STEPDOWN_COOLDOWN_MS && computeFramePercentiles().p95 > STEPDOWN_P95_MS) {
        stepDownTier(now);
      }
    }
  }

  function tick(ts) {
    if (!state.initialized) { cancelLoop(); return; }
    if (getPausedReason()) { stopAndClear(); return; }

    var rawDtMs = state.lastTs ? (ts - state.lastTs) : 16.67;
    state.lastTs = ts;
    if (rawDtMs > 0 && rawDtMs < 250) recordFrameSample(rawDtMs);
    var dt = Math.min(MAX_DT_SEC, Math.max(0.001, rawDtMs / 1000));
    state.elapsedSec += dt;

    var R = getRenderers();
    var cfg = TIERS[state.qualityTier] || TIERS.mid;
    var isDesktop = state.viewportW > 1024;
    var isStudy = state.profile === 'study';

    // Surface 1: Full-page subtle atmospheric canvas (z-index: 0, behind ALL cards)
    state.ctx.clearRect(0, 0, state.viewportW, state.viewportH);
    if (state.theme === 'dark') {
      if (R.sky && bgSkyPool) {
        R.sky.render(state.ctx, bgSkyPool, dt, state.elapsedSec, {
          isHero: false,
          isDesktop: isDesktop,
          isStudy: isStudy,
          enableFlares: cfg.enableFlares,
          allowParallax: !state.reducedMotion && !isStudy
        });
      }
    } else {
      if (R.rain && bgRainPool) {
        R.rain.render(state.ctx, bgRainPool, dt, state.elapsedSec, {
          isHero: false,
          isDesktop: isDesktop,
          isStudy: isStudy
        });
      }
    }

    // Surface 2: Hero Conservatory / Observatory Canvas (z-index: 2, skipped when offscreen)
    if (!state.heroOffscreen && state.heroCtx && state.heroW > 20 && state.heroH > 20) {
      state.heroCtx.clearRect(0, 0, state.heroW, state.heroH);
      if (state.theme === 'dark') {
        if (R.sky && heroSkyPool) {
          R.sky.render(state.heroCtx, heroSkyPool, dt, state.elapsedSec, {
            isHero: true,
            isDesktop: isDesktop,
            isStudy: false,
            enableFlares: cfg.enableFlares,
            allowParallax: !state.reducedMotion
          });
        }
      } else {
        if (R.rain && heroRainPool) {
          R.rain.render(state.heroCtx, heroRainPool, dt, state.elapsedSec, {
            isHero: true,
            isDesktop: isDesktop,
            isStudy: false
          });
        }
        if (R.glass && heroGlassPool) {
          R.glass.render(state.heroCtx, heroGlassPool, dt, state.elapsedSec, {
            isDesktop: isDesktop,
            enableRefraction: cfg.enableRefraction,
            maxRefractDrops: cfg.maxRefractDrops
          });
        }
      }
    }

    // Surface 3: Lazy Celebration Overlay (z-index: 60)
    if (state.celebActive && state.celebCtx) {
      drawCelebration(state.celebCtx, dt, ts);
    }

    if (getPausedReason()) { stopAndClear(); return; }
    state.rafId = global.requestAnimationFrame(tick);
  }

  function evaluateRunState() {
    syncRootAttrs();
    if (getPausedReason()) { stopAndClear(); return; }
    if (!state.rafId) {
      state.activeLoops = 1;
      state.lastTs = 0;
      state.rafId = global.requestAnimationFrame(tick);
    }
  }

  /* ----------------------------------------------------------------------
     EVENTS & PUBLIC API
     ---------------------------------------------------------------------- */
  function triggerCelebration(detail) {
    var blockedReason = '';
    if (!state.initialized) blockedReason = 'uninitialized';
    else if (state.suspended) blockedReason = 'suspended';
    else if (state.printing) blockedReason = 'print';
    else if (state.mode !== 'full') blockedReason = state.mode;
    else if (state.reducedMotion) blockedReason = 'reduced-motion';
    else if (state.quiet || state.profile === 'off') blockedReason = 'quiet-mode';
    else if (state.tabHidden) blockedReason = 'tab-hidden';

    if (blockedReason) {
      state.celebrationBlockedCount += 1;
      return { fired: false, reason: blockedReason };
    }

    if (!state.celebCanvas) ensureCelebCanvas();
    var cfg = TIERS[state.qualityTier] || TIERS.mid;
    var n = cfg.celebCount;
    var palette = state.theme === 'dark' ? getDarkCelebColors() : LIGHT_CELEB_COLORS;
    var w = state.viewportW;
    var originX = w * 0.5;
    var originY = Math.max(120, Math.min(state.viewportH * 0.34, state.heroBottomPx * 0.65));

    for (var i = 0; i < n; i++) {
      var c = celebPool[i];
      var spread = -Math.PI * 0.90 + rng() * Math.PI * 0.80;
      var spd = 110 + rng() * 185;
      c.x = originX + (rng() - 0.5) * Math.min(300, w * 0.30);
      c.y = originY + (rng() - 0.5) * 34;
      c.vx = Math.cos(spread) * spd * 0.9;
      c.vy = Math.sin(spread) * spd - 45;
      c.rot = rng() * Math.PI * 2;
      c.vrot = (rng() - 0.5) * 5.2;
      c.w = 6 + rng() * 5.5;
      c.h = 3.2 + rng() * 2.8;
      c.color = palette[i % palette.length];
      c.alpha = 0.82 + rng() * 0.18;
      c.life = 0;
      c.maxLife = 1.35 + rng() * 0.65;
      c.shape = i % 3 === 0 ? 1 : 0;
    }

    state.celebActive = true;
    state.celebActiveCount = n;
    state.celebStartMs = performance.now ? performance.now() : Date.now();
    state.celebrationCount += 1;
    state.lastCelebrationSource = (detail && detail.source) ? String(detail.source) : 'event';
    setAttrIfChanged(state.celebCanvas, 'data-atmo-hidden', 'false');
    evaluateRunState();
    return { fired: true, count: n, durationMs: CELEB_DURATION_MS };
  }

  function onAssessmentCompleted(ev) { triggerCelebration(ev && ev.detail ? ev.detail : { source: CELEB_EVENT }); }
  function onVisibilityChange() { state.tabHidden = Boolean(document.hidden); evaluateRunState(); }
  function onBeforePrint() { state.printing = true; evaluateRunState(); }
  function onAfterPrint() { state.printing = false; evaluateRunState(); }

  function onScroll() {
    if (state.scrollRaf) return;
    state.scrollRaf = global.requestAnimationFrame(function () {
      state.scrollRaf = 0;
      var wasOff = state.heroOffscreen;
      updateHeroBounds();
      if (wasOff !== state.heroOffscreen) {
        if (state.heroOffscreen && state.heroCtx) state.heroCtx.clearRect(0, 0, state.heroW, state.heroH);
        else resizeHeroCanvas();
        syncRootAttrs();
      }
    });
  }

  function onResize() {
    if (state.resizeTimer) global.clearTimeout(state.resizeTimer);
    state.resizeTimer = global.setTimeout(function () {
      state.resizeTimer = null;
      resizeCanvas();
      configurePools();
    }, 150);
  }

  function attachIntersectionObserver() {
    if (state.observer) { state.observer.disconnect(); state.observer = null; }
    if (!state.heroEl || typeof global.IntersectionObserver !== 'function') {
      updateHeroBounds();
      return;
    }
    state.observer = new global.IntersectionObserver(function () {
      var wasOff = state.heroOffscreen;
      updateHeroBounds();
      if (wasOff !== state.heroOffscreen) {
        if (state.heroOffscreen && state.heroCtx) state.heroCtx.clearRect(0, 0, state.heroW, state.heroH);
        else resizeHeroCanvas();
      }
      syncRootAttrs();
    }, { threshold: [0, 0.02] });
    state.observer.observe(state.heroEl);
  }

  function syncReducedMotion() {
    if (typeof state.reducedOverride === 'boolean') { state.reducedMotion = state.reducedOverride; return; }
    var sys = state.reducedMq ? Boolean(state.reducedMq.matches) : false;
    state.reducedMotion = sys || document.documentElement.classList.contains('motion-reduced');
  }

  function init(opts) {
    var o = opts || {};
    if (state.initialized) { syncState(o); return getMetrics(); }

    initPools();
    state.rootEl = o.rootEl || document.getElementById('previewShell') || document.body;
    state.heroEl = o.heroEl || document.getElementById('atmoHeroPanorama') || document.querySelector('[data-zincate-hero]');
    state.mountParent = o.mountParent || document.body;
    state.theme = o.theme === 'dark' ? 'dark' : 'light';
    state.mode = (o.mode === 'static' || o.mode === 'off') ? o.mode : 'full';
    state.profile = (o.profile === 'study' || o.profile === 'off') ? o.profile : 'full';
    state.suspended = Boolean(o.suspended);
    state.quiet = Boolean(o.quiet);
    state.reducedOverride = typeof o.reducedMotion === 'boolean' ? o.reducedMotion : null;
    state.qualityTier = (o.qualityTier && TIERS[o.qualityTier]) ? o.qualityTier : detectInitialTier();
    state.tabHidden = Boolean(document.hidden);
    state.printing = false;

    if (typeof global.matchMedia === 'function') {
      state.reducedMq = global.matchMedia('(prefers-reduced-motion: reduce)');
      state.reducedMqHandler = function () { syncReducedMotion(); evaluateRunState(); };
      if (typeof state.reducedMq.addEventListener === 'function') state.reducedMq.addEventListener('change', state.reducedMqHandler);
      else if (typeof state.reducedMq.addListener === 'function') state.reducedMq.addListener(state.reducedMqHandler);
    }
    syncReducedMotion();

    ensureBgCanvas();
    ensureHeroCanvas();
    ensureCelebCanvas();

    state.initialized = true;
    resizeCanvas();
    configurePools();

    document.addEventListener('visibilitychange', onVisibilityChange);
    global.addEventListener('beforeprint', onBeforePrint);
    global.addEventListener('afterprint', onAfterPrint);
    global.addEventListener('resize', onResize, { passive: true });
    global.addEventListener('scroll', onScroll, { passive: true });
    global.addEventListener(CELEB_EVENT, onAssessmentCompleted);

    attachIntersectionObserver();
    evaluateRunState();
    return getMetrics();
  }

  function syncState(patch) {
    if (!patch) { updateHeroBounds(); resizeHeroCanvas(); evaluateRunState(); return getMetrics(); }
    var needReconfig = false;
    if (patch.theme === 'dark' || patch.theme === 'light') {
      if (patch.theme !== state.theme) {
        state.theme = patch.theme;
        needReconfig = true;
        var Rtheme = getRenderers();
        if (patch.theme === 'dark' && Rtheme.sky && typeof Rtheme.sky.refreshPalette === 'function') {
          Rtheme.sky.refreshPalette();
        }
      }
    }
    if (patch.profile === 'full' || patch.profile === 'study' || patch.profile === 'off') {
      if (patch.profile !== state.profile) { state.profile = patch.profile; needReconfig = true; }
    }
    if (typeof patch.suspended === 'boolean' && patch.suspended !== state.suspended) {
      state.suspended = patch.suspended;
      if (state.suspended) { state.celebActive = false; state.celebActiveCount = 0; }
      else needReconfig = true;
    }
    if (patch.mode === 'full' || patch.mode === 'static' || patch.mode === 'off') {
      if (patch.mode !== state.mode) {
        state.mode = patch.mode;
        if (patch.mode !== 'full') { state.celebActive = false; state.celebActiveCount = 0; }
        else needReconfig = true;
      }
    }
    if (typeof patch.quiet === 'boolean') {
      state.quiet = patch.quiet;
      if (patch.quiet) { state.celebActive = false; state.celebActiveCount = 0; }
    }
    if (patch.reducedMotion === null || typeof patch.reducedMotion === 'boolean') {
      state.reducedOverride = patch.reducedMotion;
      syncReducedMotion();
      if (state.reducedMotion) { state.celebActive = false; state.celebActiveCount = 0; }
    }
    if (typeof patch.tabHidden === 'boolean') state.tabHidden = patch.tabHidden;
    if (typeof patch.printing === 'boolean') state.printing = patch.printing;
    if (typeof patch.routePaused === 'boolean') state.routePaused = patch.routePaused;
    if (patch.qualityTier && TIERS[patch.qualityTier]) {
      state.qualityTier = patch.qualityTier;
      resizeCanvas();
      needReconfig = true;
    }
    if (patch.heroEl && (patch.heroEl !== state.heroEl || !state.heroCanvas || state.heroCanvas.parentNode !== patch.heroEl)) {
      state.heroEl = patch.heroEl;
      ensureHeroCanvas();
      updateHeroBounds();
      attachIntersectionObserver();
      resizeHeroCanvas();
      needReconfig = true;
    } else {
      var prevOff = state.heroOffscreen;
      updateHeroBounds();
      if (!state.heroOffscreen && (prevOff || (state.heroCanvas && (state.heroCanvas.width <= 1 || state.heroW <= 20)))) {
        resizeHeroCanvas();
        if (state.heroCanvas) configureHeroPoolsOnly();
      } else if (!prevOff && state.heroOffscreen && state.heroCtx) {
        state.heroCtx.clearRect(0, 0, state.heroW, state.heroH);
      }
    }
    if (patch.rootEl && patch.rootEl !== state.rootEl) state.rootEl = patch.rootEl;

    if (needReconfig) configurePools();
    evaluateRunState();
    return getMetrics();
  }

  function stop() { state.celebActive = false; state.celebActiveCount = 0; stopAndClear(); return getMetrics(); }

  function destroy() {
    stop();
    var R = getRenderers();
    if (R.sky && typeof R.sky.destroy === 'function') R.sky.destroy();
    if (state.observer) { state.observer.disconnect(); state.observer = null; }
    if (state.resizeTimer) { global.clearTimeout(state.resizeTimer); state.resizeTimer = null; }
    if (state.scrollRaf) { global.cancelAnimationFrame(state.scrollRaf); state.scrollRaf = 0; }
    document.removeEventListener('visibilitychange', onVisibilityChange);
    global.removeEventListener('beforeprint', onBeforePrint);
    global.removeEventListener('afterprint', onAfterPrint);
    global.removeEventListener('resize', onResize);
    global.removeEventListener('scroll', onScroll);
    global.removeEventListener(CELEB_EVENT, onAssessmentCompleted);
    if (state.reducedMq && state.reducedMqHandler) {
      if (typeof state.reducedMq.removeEventListener === 'function') state.reducedMq.removeEventListener('change', state.reducedMqHandler);
      else if (typeof state.reducedMq.removeListener === 'function') state.reducedMq.removeListener(state.reducedMqHandler);
    }
    if (state.canvas && state.canvas.parentNode) state.canvas.parentNode.removeChild(state.canvas);
    if (state.heroCanvas && state.heroCanvas.parentNode) state.heroCanvas.parentNode.removeChild(state.heroCanvas);
    if (state.celebCanvas && state.celebCanvas.parentNode) state.celebCanvas.parentNode.removeChild(state.celebCanvas);
    state.canvas = state.heroCanvas = state.celebCanvas = null;
    state.ctx = state.heroCtx = state.celebCtx = null;
    state.initialized = false;
  }

  function getMetrics() {
    var pct = computeFramePercentiles();
    var heroOn = Boolean(!state.heroOffscreen && state.heroCanvas);
    var isLight = state.theme === 'light';
    var rainCnt = isLight ? ((bgRainPool ? bgRainPool.cRain : 0) + (heroOn && heroRainPool ? heroRainPool.cRain : 0)) : 0;
    var glassCnt = isLight && heroOn && heroGlassPool ? heroGlassPool.cDrops : 0;
    var trickleCnt = isLight && heroOn && heroGlassPool ? heroGlassPool.cTrickles : 0;
    var starCnt = !isLight ? ((bgSkyPool ? bgSkyPool.cStars : 0) + (heroOn && heroSkyPool ? heroSkyPool.cStars : 0)) : 0;
    var meteorCnt = !isLight ? ((bgSkyPool ? bgSkyPool.cComets : 0) + (heroOn && heroSkyPool ? heroSkyPool.cComets : 0)) : 0;

    return {
      activeLoops: state.activeLoops,
      running: Boolean(state.rafId),
      pausedReason: getPausedReason(),
      suspended: state.suspended,
      mode: state.mode,
      profile: state.profile,
      theme: state.theme,
      quiet: state.quiet,
      reducedMotion: state.reducedMotion,
      tabHidden: state.tabHidden,
      heroOffscreen: state.heroOffscreen,
      heroCanvasActive: heroOn,
      bgZIndex: state.canvas ? Number(getComputedStyle(state.canvas).zIndex || 0) : -1,
      printing: state.printing,
      routePaused: state.routePaused,
      qualityTier: state.qualityTier,
      dpr: Number(state.dpr.toFixed(2)),
      rainCount: rainCnt,
      glassDropCount: glassCnt,
      trickleCount: trickleCnt,
      meteorCount: meteorCnt,
      starCount: starCnt,
      particleCount: isLight ? (rainCnt + glassCnt + trickleCnt) : (starCnt + meteorCnt),
      celebrationActive: state.celebActive,
      celebrationCount: state.celebrationCount,
      celebrationBlockedCount: state.celebrationBlockedCount,
      lastCelebrationSource: state.lastCelebrationSource,
      lastFrameMs: Number(state.lastFrameMs.toFixed(2)),
      avgFrameMs: Number(pct.avg.toFixed(2)),
      p50FrameMs: Number(pct.p50.toFixed(2)),
      p95FrameMs: Number(pct.p95.toFixed(2)),
      maxFrameMs: Number(state.maxFrameMs.toFixed(2)),
      droppedFrames: state.droppedFrames,
      sampleCount: state.frameSampleCount,
      totalFrames: state.totalFrames,
      stepDownCount: state.stepDownCount
    };
  }

  var api = {
    CANVAS_ID: CANVAS_ID,
    HERO_CANVAS_ID: HERO_CANVAS_ID,
    CELEB_CANVAS_ID: CELEB_CANVAS_ID,
    CELEB_EVENT: CELEB_EVENT,
    CELEB_DURATION_MS: CELEB_DURATION_MS,
    init: init,
    syncState: syncState,
    triggerCelebration: triggerCelebration,
    getMetrics: getMetrics,
    stop: stop,
    destroy: destroy
  };

  if (global.Zincate && typeof global.Zincate.register === 'function') {
    global.Zincate.register('Effects.atmosphere.canvas', api);
  } else {
    global.Zincate = global.Zincate || {};
    global.Zincate.Effects = global.Zincate.Effects || {};
    global.Zincate.Effects.atmosphere = global.Zincate.Effects.atmosphere || {};
    global.Zincate.Effects.atmosphere.canvas = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
