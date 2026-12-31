/* ==========================================================================
   Zincate Atmosphere — Full-Screen Route Transition Engine (v7)
   High-detail artwork + zero-stutter anti-hitch architecture:
     - Light: Conservatory Rainwave (frosted glasshouse iron-rib arches, soft
       botanical silhouettes, warm lantern glow, light shafts, bokeh pearls,
       dual feathered mist crests, crisp water-rim glint, mist spray sparkles,
       6 high-res 128x128 botanical sprites in 2 depth layers incl. Morning
       Glory, 3-depth rain curtains & refractive droplets — ZERO mandala)
     - Dark:  Celestial Flyby 2.5D (deep-space star-chart/constellation/aurora
       obsidian veil, twin shooting meteors, 22-facet comet nucleus with 3
       sublimation gas jets & glowing veins, parabolic bow-shock coma,
       4 sinuous feathered plasma ion filaments in screen blend, 6 faceted
       crystal shards with dual-layer trails & sparkle wake)
   Classic Script + IIFE, zero ES modules, zero innerHTML, zero hot-loop
   allocations/closures or shadowBlur. Real 32x18 coverage gate (>= 98%).
   ========================================================================== */
(function (global) {
  'use strict';

  var CFG = global.Zincate && global.Zincate.Effects &&
            global.Zincate.Effects.atmosphere && global.Zincate.Effects.atmosphere.config;
  var H = CFG ? CFG.helpers : null;
  var S = CFG ? CFG.state : null;

  var STATES = {
    IDLE: 'IDLE',
    APPROACHING: 'APPROACHING',
    COVERING: 'COVERING',
    ROUTE_COMMIT: 'ROUTE_COMMIT',
    RELEASING: 'RELEASING'
  };

  var CANVAS_ID = 'atmoRouteCanvas';
  var COV_W = 32;
  var COV_H = 18;
  var COV_TOTAL = COV_W * COV_H;
  var COVERAGE_THRESHOLD = 98.0;
  var TWO_PI = Math.PI * 2;

  var WAVE_SPAN = 20;
  var SPINE_N = 22;

  var MAX_RAIN_PUFFS = 36;
  var MAX_RAIN_CRESTS = 22;
  var MAX_RAIN_SPRAYS = 26;
  var MAX_RAIN_STREAKS = 52;
  var MAX_RAIN_DROPS = 22;
  var MAX_RAIN_LEAVES = 18;

  var MAX_SHARDS = 22;
  var MAX_STAR_STREAKS = 18;
  var MAX_DUST_MOTES = 44;

  // Hoisted plasma filament specifications (zero per-frame allocation)
  var ION_SPECS = [
    { offMult: 0.16,  widthFrac: 0.030, alphaCore: 0.84, alphaSheath: 0.19, bow: 0.048,  kinkAmp: 0.011, kinkPhase: 0.4,  tint: 'emerald', startMin: 0.02 },
    { offMult: -0.20, widthFrac: 0.022, alphaCore: 0.72, alphaSheath: 0.16, bow: -0.052, kinkAmp: 0.014, kinkPhase: 2.1,  tint: 'violet',  startMin: 0.04 },
    { offMult: -0.03, widthFrac: 0.017, alphaCore: 0.76, alphaSheath: 0.17, bow: 0.018,  kinkAmp: 0.009, kinkPhase: 3.7,  tint: 'cyan',    startMin: 0.03 },
    { offMult: 0.05,  widthFrac: 0.010, alphaCore: 0.88, alphaSheath: 0.14, bow: -0.016, kinkAmp: 0.007, kinkPhase: 5.0,  tint: 'silver',  startMin: 0.05 }
  ];

  var canvas = null;
  var ctx = null;
  var covCanvas = null;
  var covCtx = null;

  var viewW = 0;
  var viewH = 0;
  var viewDpr = 1;

  var curState = STATES.IDLE;
  var rafId = 0;
  var safetyTimer = 0;
  var lastTs = 0;
  var elapsedMs = 0;
  var totalDurMs = 1480;
  var commitMinMs = 540;
  var commitMaxMs = 840;

  var runTheme = 'light'; // 'light' | 'dark'
  var runMode = 'full';   // 'full' | 'reveal'
  var runDir = 1;         // +1 forward, -1 reverse
  var runSeed = 1337;
  var committed = false;
  var postCommitFrames = 0;
  var commitFrameMs = 0;
  var onCoverCb = null;
  var onFinishCb = null;

  var warmupScheduled = false;
  var lightSpritesBuilt = false;
  var darkSpritesBuilt = false;

  // Offscreen sprite caches (Light — Conservatory Rainwave)
  var spRainPuff = null;
  var spRainCrestA = null;
  var spRainCrestB = null;
  var spSpraySparkle = null;
  var spConservatoryVeil = null;
  var spGlassSheen = null;
  var spDrop = null;
  var spLeaves = [];

  // Offscreen sprite caches (Dark — Celestial Flyby 2.5D)
  var spNucleus = null;
  var spComa = null;
  var spDustPuff = null;
  var spShards = [];
  var spCosmicVeil = null;
  var spAuroraSilk = null;
  var spMeteorShoot = null;
  var spStarSparkleViolet = null;
  var spStarSparkleMint = null;

  // Pre-allocated Rainwave pools & edge buffers
  var rainColU = new Float32Array(WAVE_SPAN + 1);
  var rainLeadOff = new Float32Array(WAVE_SPAN + 1);
  var rainTailOff = new Float32Array(WAVE_SPAN + 1);
  var rainNoise = new Float32Array(6);
  var rainBasis = { startX: 0, startY: 0, dX: 0, dY: 0, pX: 0, pY: 0, halfSpan: 0 };
  var rainPuffs = new Array(MAX_RAIN_PUFFS);
  var rainCrests = new Array(MAX_RAIN_CRESTS);
  var rainSprays = new Array(MAX_RAIN_SPRAYS);
  var rainStreaks = new Array(MAX_RAIN_STREAKS);
  var rainDrops = new Array(MAX_RAIN_DROPS);
  var rainLeaves = new Array(MAX_RAIN_LEAVES);
  var rainCounts = { puffs: 0, crests: 0, sprays: 0, streaks: 0, drops: 0, leaves: 0 };

  // Pre-allocated Celestial Flyby pools & spine buffers
  var spineX = new Float32Array(SPINE_N + 1);
  var spineY = new Float32Array(SPINE_N + 1);
  var spineNx = new Float32Array(SPINE_N + 1);
  var spineNy = new Float32Array(SPINE_N + 1);
  var spineU = new Float32Array(SPINE_N + 1);
  var cometShards = new Array(MAX_SHARDS);
  var starStreaks = new Array(MAX_STAR_STREAKS);
  var dustMotes = new Array(MAX_DUST_MOTES);
  var cometCounts = { shards: 0, streaks: 0, motes: 0 };

  // Hoisted scalar parameters read by module-level ribbon width functions
  var curNucSize = 100;
  var curDiag = 1600;
  var curCrossScale = 1.34;
  var curFlare = 1.0;
  var curTSec = 0;
  var curP = 0;
  var curIonWidthFrac = 0.02;
  var curIonWidthScale = 1.0;
  var curIonKinkAmp = 0.01;
  var curIonKinkPhase = 0;

  // Reusable point buffers to avoid tiny object churn in hot loops
  var ptHead = { x: 0, y: 0, ux: 0, uy: 0, nx: 0, ny: 0 };
  var ptTail = { x: 0, y: 0, ux: 0, uy: 0, nx: 0, ny: 0 };
  var ptTmp = { x: 0, y: 0, ux: 0, uy: 0, nx: 0, ny: 0 };
  var tlOut = { p: 0, headU: 0, tailEndU: 0, flare: 0, alphaFade: 1 };
  var waveOut = { diagLen: 0, leadPos: 0, tailPos: 0, bandDepth: 0, alphaMul: 1 };

  // Metrics
  var frameSamples = new Float32Array(120);
  var frameSampleCount = 0;
  var frameCount = 0;
  var slowFrames = 0;
  var frameSumMs = 0;
  var frameMaxMs = 0;
  var lastCoveragePct = 0;
  var commitCoveragePct = 0;
  var commitElapsedMs = 0;
  var totalRuns = 0;
  var totalOnCoverCalls = 0;

  var lastMetrics = {
    state: STATES.IDLE,
    theme: 'light',
    direction: 'forward',
    tier: 'high',
    dpr: 1,
    durationMs: 0,
    commitElapsedMs: 0,
    commitCoveragePct: 0,
    commitFrameMs: 0,
    onCoverCalls: 0,
    totalRuns: 0,
    frames: 0,
    slowFrames: 0,
    avgMs: 0,
    p50Ms: 0,
    p95Ms: 0,
    maxMs: 0,
    particles: 0,
    shards: 0,
    canvasPx: '0x0'
  };

  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeOutQuad(t) { return 1 - (1 - t) * (1 - t); }
  function easeInOutQuad(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeInQuadLike(t) {
    var x = clamp01(t);
    return 0.28 * x + 0.72 * x * x;
  }

  function makeRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function makeOffscreen(w, h) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function getTier() {
    if (S && S.qualityTier) return S.qualityTier;
    return H ? H.detectInitialQualityTier() : 'high';
  }

  function getDprCap() {
    var t = getTier();
    if (t === 'low') return 1.0;
    if (t === 'mid') return 1.25;
    return 1.5;
  }

  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function canRunRouteTransition() {
    if (!S || S.suspended || S.mode !== 'full') return false;
    if (H && (H.isPrinting() || H.isReducedMotionActive())) return false;
    if (document.visibilityState === 'hidden') return false;
    try {
      var test = document.createElement('canvas');
      return Boolean(test && typeof test.getContext === 'function' && test.getContext('2d'));
    } catch (e) {
      return false;
    }
  }

  function isRouteTransitionBusy() {
    return curState !== STATES.IDLE;
  }

  function getRouteTransitionState() {
    return curState;
  }

  /* ----------------------------------------------------------------------
     PRE-ALLOCATE OBJECT POOLS
     ---------------------------------------------------------------------- */
  function initPools() {
    var i;
    for (i = 0; i < MAX_RAIN_PUFFS; i++) {
      rainPuffs[i] = { u: 0, off: 0, size: 120, alpha: 0.4, speedU: 0, phase: 0, isWake: false };
    }
    for (i = 0; i < MAX_RAIN_CRESTS; i++) {
      rainCrests[i] = { u: 0, lag: 0, rad: 96, flip: 1, rot: 0, phase: 0, alpha: 0.9, variant: 0, isTrail: false };
    }
    for (i = 0; i < MAX_RAIN_SPRAYS; i++) {
      rainSprays[i] = { u: 0, off: 0, size: 14, alpha: 0.7, speedU: 0, phase: 0 };
    }
    for (i = 0; i < MAX_RAIN_STREAKS; i++) {
      rainStreaks[i] = { x: 0, y: 0, len: 48, vx: 0, vy: 0, alpha: 0.3, layer: 1, width: 1.3 };
    }
    for (i = 0; i < MAX_RAIN_DROPS; i++) {
      rainDrops[i] = { x: 0, y: 0, vx: 0, vy: 0, size: 18, alpha: 0.75 };
    }
    for (i = 0; i < MAX_RAIN_LEAVES; i++) {
      rainLeaves[i] = { u: 0, band: 0.5, size: 52, rot: 0, vrot: 1, spriteIdx: 0, speedU: 0.08, alpha: 0.9, phase: 0, depth: 1 };
    }

    for (i = 0; i < MAX_SHARDS; i++) {
      cometShards[i] = {
        layer: 1, spriteIdx: 0, tStart: 0,
        ox: 0, oy: 0, speed: 1, size: 22, rot: 0, vrot: 1.5,
        trail: 34, alpha: 0.85, angleJitter: 0
      };
    }
    for (i = 0; i < MAX_STAR_STREAKS; i++) {
      starStreaks[i] = { x: 0, y: 0, len: 42, alpha: 0.3, layer: 0 };
    }
    for (i = 0; i < MAX_DUST_MOTES; i++) {
      dustMotes[i] = { sOff: 0, perpOff: 0, r: 2, alpha: 0.5, kind: 0, drift: 0, phase: 0 };
    }
  }
  initPools();

  /* ----------------------------------------------------------------------
     LIGHT SPRITE BUILDERS (128x128 BOTANICALS, CONSERVATORY VEIL, WATER)
     ---------------------------------------------------------------------- */
  function buildLeafSprite(kind) {
    var c = makeOffscreen(128, 128);
    var cx = c.getContext('2d');
    cx.save();
    cx.translate(64, 66);
    var i;

    if (kind === 'monstera') {
      // Split Monstera Deliciosa with deep lobes, fenestrations & water bead
      cx.beginPath();
      cx.moveTo(0, 44);
      cx.bezierCurveTo(-24, 34, -44, 16, -44, -6);
      cx.lineTo(-22, -4);
      cx.lineTo(-42, -16);
      cx.bezierCurveTo(-40, -34, -26, -46, -12, -52);
      cx.lineTo(-10, -32);
      cx.lineTo(-2, -54);
      cx.bezierCurveTo(16, -54, 34, -40, 42, -22);
      cx.lineTo(20, -14);
      cx.lineTo(44, -6);
      cx.bezierCurveTo(44, 18, 24, 34, 0, 44);
      cx.closePath();
      var mg = cx.createLinearGradient(-34, -48, 34, 42);
      mg.addColorStop(0.0, '#4d9882');
      mg.addColorStop(0.45, '#2f6e5c');
      mg.addColorStop(1.0, '#183f35');
      cx.fillStyle = mg;
      cx.fill();
      cx.strokeStyle = 'rgba(20, 56, 46, 0.55)';
      cx.lineWidth = 1.6;
      cx.stroke();

      // Subtle fenestration holes using destination-out
      cx.save();
      cx.globalCompositeOperation = 'destination-out';
      cx.fillStyle = '#000';
      cx.beginPath(); cx.ellipse(-16, 12, 5.2, 2.8, -0.55, 0, TWO_PI); cx.fill();
      cx.beginPath(); cx.ellipse(17, 10, 5.0, 2.6, 0.52, 0, TWO_PI); cx.fill();
      cx.beginPath(); cx.ellipse(-13, -18, 4.4, 2.3, -0.45, 0, TWO_PI); cx.fill();
      cx.restore();

      // Crisp pale veins
      cx.strokeStyle = 'rgba(182, 224, 212, 0.78)';
      cx.lineWidth = 1.8;
      cx.lineCap = 'round';
      cx.beginPath();
      cx.moveTo(0, 42); cx.quadraticCurveTo(-2, -6, 0, -48);
      cx.moveTo(0, 18); cx.lineTo(-28, 6);
      cx.moveTo(0, 16); cx.lineTo(28, 4);
      cx.moveTo(0, -4); cx.lineTo(-26, -18);
      cx.moveTo(0, -6); cx.lineTo(28, -20);
      cx.moveTo(0, -26); cx.lineTo(-16, -38);
      cx.moveTo(0, -26); cx.lineTo(18, -36);
      cx.stroke();

      // Tiny glistening water bead
      var bg = cx.createRadialGradient(14, -4, 0.5, 15, -3, 4.5);
      bg.addColorStop(0, 'rgba(255,255,255,0.96)');
      bg.addColorStop(0.55, 'rgba(216,244,240,0.75)');
      bg.addColorStop(1, 'rgba(72,138,124,0.2)');
      cx.fillStyle = bg;
      cx.beginPath(); cx.arc(15, -3, 4.2, 0, TWO_PI); cx.fill();
    } else if (kind === 'fern') {
      // Boston fern frond with 9 tapered serrated pinnae pairs & sunlit tips
      cx.strokeStyle = '#2b614b';
      cx.lineWidth = 2.6;
      cx.lineCap = 'round';
      cx.beginPath();
      cx.moveTo(-40, 38);
      cx.quadraticCurveTo(-4, -2, 40, -44);
      cx.stroke();
      for (i = 1; i <= 9; i++) {
        var tf = i / 10;
        var fx = -40 + tf * 80;
        var fy = 38 - tf * 82;
        var env = 1 - Math.abs(tf - 0.42) * 1.32;
        var flen = Math.max(9, env * 27);
        cx.fillStyle = i % 2 === 0 ? '#508f6c' : '#356d50';
        cx.beginPath();
        cx.ellipse(fx - flen * 0.50, fy - flen * 0.36, flen * 0.58, 4.2 + env * 1.1, -0.44, 0, TWO_PI);
        cx.fill();
        cx.beginPath();
        cx.ellipse(fx + flen * 0.48, fy + flen * 0.36, flen * 0.56, 4.0 + env * 1.0, 0.86, 0, TWO_PI);
        cx.fill();
        // Delicate sunlit tip highlight
        cx.fillStyle = 'rgba(186, 228, 206, 0.45)';
        cx.beginPath();
        cx.ellipse(fx - flen * 0.72, fy - flen * 0.50, flen * 0.22, 1.8, -0.44, 0, TWO_PI);
        cx.fill();
      }
      cx.fillStyle = '#6ba882';
      cx.beginPath();
      cx.ellipse(42, -46, 5.5, 3.2, -0.78, 0, TWO_PI);
      cx.fill();
    } else if (kind === 'eucalyptus') {
      // Silver-dollar eucalyptus sprig with woody stem, sage leaves & buds
      cx.strokeStyle = '#536e66';
      cx.lineWidth = 2.2;
      cx.lineCap = 'round';
      cx.beginPath();
      cx.moveTo(-38, 36);
      cx.quadraticCurveTo(-2, 4, 34, -40);
      cx.stroke();
      var pairs = [[-26, 24, 11], [-12, 11, 13.5], [4, -4, 12.5], [18, -20, 10.5], [28, -32, 7.8]];
      for (i = 0; i < pairs.length; i++) {
        var ex = pairs[i][0], ey = pairs[i][1], er = pairs[i][2];
        var egL = cx.createRadialGradient(ex - 13, ey - 10, 2, ex - 11, ey - 7, er * 1.1);
        egL.addColorStop(0, '#9fcac0');
        egL.addColorStop(1, '#4c8073');
        cx.fillStyle = egL;
        cx.beginPath(); cx.ellipse(ex - 11, ey - 7, er * 0.94, er * 0.68, -0.52, 0, TWO_PI); cx.fill();
        cx.strokeStyle = 'rgba(220, 244, 238, 0.55)';
        cx.lineWidth = 0.9;
        cx.stroke();

        var egR = cx.createRadialGradient(ex + 9, ey + 5, 2, ex + 11, ey + 7, er * 1.05);
        egR.addColorStop(0, '#88b9ad');
        egR.addColorStop(1, '#406f64');
        cx.fillStyle = egR;
        cx.beginPath(); cx.ellipse(ex + 11, ey + 7, er * 0.88, er * 0.64, 0.48, 0, TWO_PI); cx.fill();
        cx.stroke();
      }
      cx.fillStyle = '#b4dad0';
      cx.beginPath(); cx.ellipse(36, -42, 6.2, 4.6, -0.72, 0, TWO_PI); cx.fill();
    } else if (kind === 'morningGlory') {
      // Hero/Topbar signature Morning Glory blossom (periwinkle-violet + white 5-point star)
      cx.save();
      cx.translate(0, -2);
      var outerR = 38;
      var mgPet = cx.createRadialGradient(0, 0, 6, 0, 0, outerR);
      mgPet.addColorStop(0.00, '#c8cdff');
      mgPet.addColorStop(0.32, '#8b93ee');
      mgPet.addColorStop(0.75, '#686fd1');
      mgPet.addColorStop(1.00, '#4f55b2');
      cx.beginPath();
      for (i = 0; i < 60; i++) {
        var ang = (i / 60) * TWO_PI - Math.PI * 0.5;
        var wave = 1 + 0.08 * Math.cos(ang * 5);
        var px = Math.cos(ang) * outerR * wave;
        var py = Math.sin(ang) * outerR * wave;
        if (i === 0) cx.moveTo(px, py);
        else cx.lineTo(px, py);
      }
      cx.closePath();
      cx.fillStyle = mgPet;
      cx.fill();
      cx.strokeStyle = 'rgba(232, 236, 255, 0.65)';
      cx.lineWidth = 1.4;
      cx.stroke();

      // White 5-point star throat radiating from center
      cx.beginPath();
      for (i = 0; i < 10; i++) {
        var sa = (i / 10) * TWO_PI - Math.PI * 0.5;
        var sr = i % 2 === 0 ? 31 : 10;
        var sx = Math.cos(sa) * sr;
        var sy = Math.sin(sa) * sr;
        if (i === 0) cx.moveTo(sx, sy);
        else cx.lineTo(sx, sy);
      }
      cx.closePath();
      var sg = cx.createRadialGradient(0, 0, 2, 0, 0, 30);
      sg.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      sg.addColorStop(0.6, 'rgba(236, 238, 255, 0.72)');
      sg.addColorStop(1, 'rgba(208, 214, 255, 0.14)');
      cx.fillStyle = sg;
      cx.fill();

      // Soft golden throat center
      var tg = cx.createRadialGradient(0, 0, 1, 0, 0, 9.5);
      tg.addColorStop(0, '#fff7d0');
      tg.addColorStop(0.55, '#ecc060');
      tg.addColorStop(1, 'rgba(216, 152, 58, 0.0)');
      cx.fillStyle = tg;
      cx.beginPath(); cx.arc(0, 0, 9.5, 0, TWO_PI); cx.fill();

      // Tiny morning-glory leaf tucked behind rim
      cx.globalCompositeOperation = 'destination-over';
      cx.fillStyle = '#336b58';
      cx.beginPath(); cx.ellipse(26, 24, 18, 12, 0.7, 0, TWO_PI); cx.fill();
      cx.restore();
    } else if (kind === 'ivy') {
      // Conservatory ivy cluster: 3 veined emerald-jade heart leaves + curled vine tendril
      cx.strokeStyle = '#2d5c4c';
      cx.lineWidth = 2.0;
      cx.lineCap = 'round';
      cx.beginPath();
      cx.moveTo(-36, 28);
      cx.bezierCurveTo(-18, 18, -6, 0, 8, -22);
      cx.bezierCurveTo(18, -36, 36, -38, 38, -26);
      cx.bezierCurveTo(38, -16, 26, -16, 28, -24);
      cx.stroke();

      var ivyLeaves = [
        { x: -16, y: 12, rot: -0.9, sc: 0.92, col1: '#489074', col2: '#235242' },
        { x: 10,  y: 10, rot: 0.85, sc: 0.88, col1: '#539e80', col2: '#285c4a' },
        { x: -4,  y: -18, rot: -0.15, sc: 1.06, col1: '#3e8468', col2: '#1f493b' }
      ];
      for (i = 0; i < ivyLeaves.length; i++) {
        var il = ivyLeaves[i];
        cx.save();
        cx.translate(il.x, il.y);
        cx.rotate(il.rot);
        cx.scale(il.sc, il.sc);
        cx.beginPath();
        cx.moveTo(0, 18);
        cx.bezierCurveTo(-18, 12, -20, -4, -10, -14);
        cx.lineTo(0, -24);
        cx.lineTo(10, -14);
        cx.bezierCurveTo(20, -4, 18, 12, 0, 18);
        cx.closePath();
        var ig = cx.createLinearGradient(-14, -20, 14, 16);
        ig.addColorStop(0, il.col1);
        ig.addColorStop(1, il.col2);
        cx.fillStyle = ig;
        cx.fill();
        cx.strokeStyle = 'rgba(182, 224, 206, 0.72)';
        cx.lineWidth = 1.1;
        cx.beginPath();
        cx.moveTo(0, 16); cx.lineTo(0, -18);
        cx.moveTo(0, 4); cx.lineTo(-10, -4);
        cx.moveTo(0, 4); cx.lineTo(10, -4);
        cx.stroke();
        cx.restore();
      }
    } else {
      // Cream Conservatory Camellia: 2 layered rings of warm ivory petals + golden center
      for (var ring = 0; ring < 2; ring++) {
        var petals = ring === 0 ? 7 : 5;
        var rad = ring === 0 ? 22 : 13;
        var pw = ring === 0 ? 13 : 9.5;
        var ph = ring === 0 ? 19 : 13;
        var rotOff = ring === 0 ? 0 : 0.45;
        for (i = 0; i < petals; i++) {
          cx.save();
          cx.rotate(rotOff + (i / petals) * TWO_PI);
          var pg = cx.createLinearGradient(0, -rad - ph, 0, -rad + ph);
          pg.addColorStop(0, ring === 0 ? '#fdfbf5' : '#fffdf8');
          pg.addColorStop(1, ring === 0 ? '#e8dfd0' : '#f0e6d2');
          cx.fillStyle = pg;
          cx.strokeStyle = 'rgba(104, 136, 126, 0.36)';
          cx.lineWidth = 1.05;
          cx.beginPath();
          cx.ellipse(0, -rad, pw, ph, 0, 0, TWO_PI);
          cx.fill();
          cx.stroke();
          cx.restore();
        }
      }
      var cg = cx.createRadialGradient(0, 0, 1, 0, 0, 11);
      cg.addColorStop(0, '#fff4c4');
      cg.addColorStop(0.58, '#e8b556');
      cg.addColorStop(1, '#bd832c');
      cx.fillStyle = cg;
      cx.beginPath(); cx.arc(0, 0, 9.6, 0, TWO_PI); cx.fill();
      cx.fillStyle = '#fff9df';
      for (i = 0; i < 8; i++) {
        var pa = (i / 8) * TWO_PI;
        cx.beginPath();
        cx.arc(Math.cos(pa) * 6.8, Math.sin(pa) * 6.8, 1.35, 0, TWO_PI);
        cx.fill();
      }
    }

    cx.restore();
    return c;
  }

  function buildConservatoryVeil() {
    var w = 840, h = 520;
    var c = makeOffscreen(w, h);
    var cx = c.getContext('2d');
    var i;

    // 1. Soft diagonal sun-through-rain light shafts
    cx.save();
    cx.rotate(-0.42);
    var shafts = [
      { x: 60, w: 96, a: 0.16 },
      { x: 280, w: 128, a: 0.12 },
      { x: 520, w: 84, a: 0.14 }
    ];
    for (i = 0; i < shafts.length; i++) {
      var sf = shafts[i];
      var sfg = cx.createLinearGradient(sf.x, -260, sf.x + sf.w, -260);
      sfg.addColorStop(0, 'rgba(255,255,255,0)');
      sfg.addColorStop(0.5, 'rgba(252, 255, 248, ' + sf.a.toFixed(2) + ')');
      sfg.addColorStop(1, 'rgba(255,255,255,0)');
      cx.fillStyle = sfg;
      cx.fillRect(sf.x, -300, sf.w, 1200);
    }
    cx.restore();

    // 2. Depth-softened botanical silhouettes seen through frosted rainy glass (blurred once)
    var sil = makeOffscreen(w, h);
    var sx = sil.getContext('2d');
    sx.fillStyle = 'rgba(32, 86, 76, 0.24)';
    // Left lower monstera-like palm silhouette
    for (i = 0; i < 5; i++) {
      sx.save();
      sx.translate(65 + i * 28, h - 18);
      sx.rotate(-0.78 + i * 0.28);
      sx.beginPath();
      sx.ellipse(0, -110, 26, 98, 0, 0, TWO_PI);
      sx.fill();
      sx.restore();
    }
    // Right hanging ivy silhouette garlands
    sx.strokeStyle = 'rgba(36, 90, 80, 0.22)';
    sx.lineWidth = 4;
    var vines = [610, 680, 745, 795];
    for (i = 0; i < vines.length; i++) {
      var vx = vines[i];
      var vLen = 130 + (i % 2) * 95;
      sx.beginPath();
      sx.moveTo(vx, -10);
      sx.quadraticCurveTo(vx + (i % 2 === 0 ? 18 : -18), vLen * 0.5, vx, vLen);
      sx.stroke();
      for (var k = 1; k <= 5; k++) {
        var ky = (k / 5.5) * vLen;
        var kx = vx + Math.sin(k * 1.4 + i) * 14;
        sx.beginPath();
        sx.ellipse(kx, ky, 15, 9, k % 2 === 0 ? 0.55 : -0.55, 0, TWO_PI);
        sx.fill();
      }
    }
    // Soft right-corner fern fronds
    for (i = 0; i < 4; i++) {
      sx.save();
      sx.translate(w - 30, h + 10);
      sx.rotate(-1.05 + i * 0.26);
      sx.beginPath();
      sx.ellipse(0, -125, 22, 108, 0, 0, TWO_PI);
      sx.fill();
      sx.restore();
    }
    if (typeof cx.filter === 'string') {
      cx.filter = 'blur(8px)';
      cx.drawImage(sil, 0, 0);
      cx.filter = 'none';
    } else {
      cx.drawImage(sil, 0, 0);
    }

    // 3. Delicate curved Conservatory iron-rib arch mullions anchored cleanly beyond viewport edges
    cx.lineCap = 'round';
    var ribs = [
      { x0: -40, cy: 135, x1: w + 40, baseY: h + 80 },
      { x0: -80, cy: 25,  x1: w * 0.78, baseY: h + 95 },
      { x0: w * 0.18, cy: 40, x1: w + 90, baseY: h + 95 }
    ];
    for (i = 0; i < ribs.length; i++) {
      var rb = ribs[i];
      cx.strokeStyle = 'rgba(26, 72, 66, 0.11)';
      cx.lineWidth = 3.0;
      cx.beginPath();
      cx.moveTo(rb.x0, rb.baseY);
      cx.quadraticCurveTo((rb.x0 + rb.x1) * 0.5, rb.cy, rb.x1, rb.baseY);
      cx.stroke();
      cx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      cx.lineWidth = 1.4;
      cx.beginPath();
      cx.moveTo(rb.x0 + 2, rb.baseY - 2);
      cx.quadraticCurveTo((rb.x0 + rb.x1) * 0.5, rb.cy - 2, rb.x1 + 2, rb.baseY - 2);
      cx.stroke();
    }
    // Cross glazing bars
    cx.strokeStyle = 'rgba(26, 72, 66, 0.08)';
    cx.lineWidth = 1.6;
    cx.beginPath();
    cx.moveTo(0, h * 0.34); cx.quadraticCurveTo(w * 0.5, h * 0.22, w, h * 0.36);
    cx.moveTo(0, h * 0.68); cx.quadraticCurveTo(w * 0.5, h * 0.58, w, h * 0.70);
    cx.stroke();

    // 4. Warm honey-amber lantern glow accent & dreamy translucent rain-bokeh pearls
    var lg = cx.createRadialGradient(w * 0.36, h * 0.44, 14, w * 0.36, h * 0.44, 240);
    lg.addColorStop(0.0, 'rgba(255, 238, 190, 0.34)');
    lg.addColorStop(0.45, 'rgba(240, 210, 144, 0.13)');
    lg.addColorStop(1.0, 'rgba(240, 210, 144, 0)');
    cx.fillStyle = lg;
    cx.fillRect(0, 0, w, h);

    var rng = makeRng(8421);
    for (i = 0; i < 20; i++) {
      var bx = rng() * w;
      var by = rng() * h;
      var br = 12 + rng() * 34;
      var colRoll = i % 3;
      var rgb = colRoll === 0 ? '255, 246, 218' : (colRoll === 1 ? '210, 244, 236' : '242, 246, 255');
      var bg = cx.createRadialGradient(bx, by, 0, bx, by, br);
      bg.addColorStop(0, 'rgba(' + rgb + ', ' + (0.09 + rng() * 0.10).toFixed(3) + ')');
      bg.addColorStop(0.76, 'rgba(' + rgb + ', ' + (0.04 + rng() * 0.05).toFixed(3) + ')');
      bg.addColorStop(1, 'rgba(' + rgb + ', 0)');
      cx.fillStyle = bg;
      cx.beginPath();
      cx.arc(bx, by, br, 0, TWO_PI);
      cx.fill();
    }

    return c;
  }

  function buildGlassSheenSprite() {
    var c = makeOffscreen(320, 512);
    var cx = c.getContext('2d');
    var g = cx.createLinearGradient(0, 0, 320, 0);
    g.addColorStop(0.00, 'rgba(246, 253, 251, 0)');
    g.addColorStop(0.32, 'rgba(246, 253, 251, 0.12)');
    g.addColorStop(0.48, 'rgba(255, 255, 255, 0.32)');
    g.addColorStop(0.62, 'rgba(232, 248, 244, 0.14)');
    g.addColorStop(1.00, 'rgba(246, 253, 251, 0)');
    cx.fillStyle = g;
    cx.fillRect(0, 0, 320, 512);
    return c;
  }

  function buildMistCrestSprite(variant) {
    var raw = makeOffscreen(280, 170);
    var crCtx = raw.getContext('2d');
    var lobes = variant === 0
      ? [
          { x: 64, y: 92, rx: 62, ry: 42, a: 0.56 },
          { x: 138, y: 74, rx: 78, ry: 52, a: 0.78 },
          { x: 208, y: 94, rx: 62, ry: 42, a: 0.56 },
          { x: 140, y: 102, rx: 98, ry: 38, a: 0.46 }
        ]
      : [
          { x: 76, y: 82, rx: 68, ry: 46, a: 0.64 },
          { x: 152, y: 96, rx: 72, ry: 40, a: 0.56 },
          { x: 204, y: 72, rx: 60, ry: 44, a: 0.68 },
          { x: 134, y: 90, rx: 92, ry: 42, a: 0.42 }
        ];
    for (var lj = 0; lj < lobes.length; lj++) {
      var lm = lobes[lj];
      crCtx.save();
      crCtx.translate(lm.x, lm.y);
      crCtx.scale(lm.rx, lm.ry);
      var mg = crCtx.createRadialGradient(0, -0.1, 0.05, 0, 0, 1);
      mg.addColorStop(0.00, 'rgba(248, 253, 252, ' + lm.a.toFixed(2) + ')');
      mg.addColorStop(0.50, 'rgba(188, 224, 219, ' + (lm.a * 0.56).toFixed(2) + ')');
      mg.addColorStop(1.00, 'rgba(106, 166, 155, 0)');
      crCtx.fillStyle = mg;
      crCtx.beginPath();
      crCtx.arc(0, 0, 1, 0, TWO_PI);
      crCtx.fill();
      crCtx.restore();
    }
    var outC = makeOffscreen(280, 170);
    var out = outC.getContext('2d');
    if (typeof out.filter === 'string') {
      out.filter = 'blur(10px)';
      out.drawImage(raw, 0, 0);
      out.filter = 'none';
    } else {
      out.drawImage(raw, 0, 0);
    }
    return outC;
  }

  function buildSpraySparkleSprite() {
    var c = makeOffscreen(32, 32);
    var cx = c.getContext('2d');
    cx.save();
    cx.translate(16, 16);
    var g = cx.createRadialGradient(0, 0, 0, 0, 0, 14);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
    g.addColorStop(0.42, 'rgba(218, 246, 240, 0.55)');
    g.addColorStop(1, 'rgba(218, 246, 240, 0)');
    cx.fillStyle = g;
    cx.fillRect(-16, -16, 32, 32);
    cx.fillStyle = '#ffffff';
    cx.beginPath();
    cx.moveTo(0, -10);
    cx.quadraticCurveTo(1.8, -1.8, 10, 0);
    cx.quadraticCurveTo(1.8, 1.8, 0, 10);
    cx.quadraticCurveTo(-1.8, 1.8, -10, 0);
    cx.quadraticCurveTo(-1.8, -1.8, 0, -10);
    cx.closePath();
    cx.fill();
    cx.restore();
    return c;
  }

  function ensureLightSprites() {
    if (lightSpritesBuilt && spRainPuff && spConservatoryVeil) return;

    spRainPuff = makeOffscreen(128, 128);
    var rCtx = spRainPuff.getContext('2d');
    var rg = rCtx.createRadialGradient(64, 62, 6, 64, 64, 62);
    rg.addColorStop(0, 'rgba(244, 252, 250, 0.94)');
    rg.addColorStop(0.36, 'rgba(182, 219, 214, 0.72)');
    rg.addColorStop(0.70, 'rgba(106, 166, 155, 0.28)');
    rg.addColorStop(1, 'rgba(46, 109, 99, 0)');
    rCtx.fillStyle = rg;
    rCtx.fillRect(0, 0, 128, 128);

    spRainCrestA = buildMistCrestSprite(0);
    spRainCrestB = buildMistCrestSprite(1);
    spSpraySparkle = buildSpraySparkleSprite();
    spConservatoryVeil = buildConservatoryVeil();
    spGlassSheen = buildGlassSheenSprite();

    // Upgraded crystal glass droplet (36x64) with internal refraction crescent & wet tail bead
    spDrop = makeOffscreen(36, 64);
    var dCtx = spDrop.getContext('2d');
    // Delicate trailing wet bead
    dCtx.fillStyle = 'rgba(220, 244, 240, 0.56)';
    dCtx.beginPath();
    dCtx.arc(18, 10, 2.2, 0, TWO_PI);
    dCtx.fill();
    dCtx.beginPath();
    dCtx.moveTo(18, 16);
    dCtx.bezierCurveTo(29, 34, 31, 48, 18, 56);
    dCtx.bezierCurveTo(5, 48, 7, 34, 18, 16);
    dCtx.closePath();
    var dg = dCtx.createRadialGradient(14, 36, 2, 18, 40, 18);
    dg.addColorStop(0.00, 'rgba(255, 255, 255, 0.96)');
    dg.addColorStop(0.48, 'rgba(206, 238, 234, 0.78)');
    dg.addColorStop(0.84, 'rgba(66, 128, 118, 0.56)');
    dg.addColorStop(1.00, 'rgba(30, 74, 68, 0.62)');
    dCtx.fillStyle = dg;
    dCtx.fill();
    dCtx.strokeStyle = 'rgba(30, 78, 72, 0.52)';
    dCtx.lineWidth = 1.1;
    dCtx.stroke();
    // Internal lower refraction crescent
    dCtx.strokeStyle = 'rgba(236, 252, 248, 0.88)';
    dCtx.lineWidth = 2.0;
    dCtx.lineCap = 'round';
    dCtx.beginPath();
    dCtx.arc(18, 42, 7.5, Math.PI * 0.18, Math.PI * 0.82);
    dCtx.stroke();
    // Crisp top-left specular highlight
    dCtx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    dCtx.beginPath();
    dCtx.ellipse(13.5, 36, 2.7, 5.2, -0.25, 0, TWO_PI);
    dCtx.fill();

    spLeaves = [
      buildLeafSprite('monstera'),
      buildLeafSprite('fern'),
      buildLeafSprite('eucalyptus'),
      buildLeafSprite('morningGlory'),
      buildLeafSprite('ivy'),
      buildLeafSprite('camellia')
    ];

    lightSpritesBuilt = true;
  }

  /* ----------------------------------------------------------------------
     DARK SPRITE BUILDERS (384x384 NUCLEUS, 440x280 BOW-SHOCK, COSMIC VEIL)
     ---------------------------------------------------------------------- */
  function buildCosmicVeil() {
    var w = 840, h = 520;
    var c = makeOffscreen(w, h);
    var cx = c.getContext('2d');
    var i;

    // 1. Soft startup-blurred amethyst & cosmic teal-indigo nebula clouds
    var neb = makeOffscreen(w, h);
    var nx = neb.getContext('2d');
    var clouds = [
      { x: 220, y: 180, rx: 240, ry: 120, rot: -0.28, rgb: '54, 95, 117', a: 0.28 },
      { x: 580, y: 270, rx: 260, ry: 135, rot: 0.22, rgb: '40, 178, 164', a: 0.22 },
      { x: 430, y: 390, rx: 220, ry: 95, rot: -0.14, rgb: '78, 120, 144', a: 0.20 },
      { x: 700, y: 110, rx: 180, ry: 95, rot: -0.35, rgb: '56, 152, 224', a: 0.18 }
    ];
    for (i = 0; i < clouds.length; i++) {
      var cl = clouds[i];
      nx.save();
      nx.translate(cl.x, cl.y);
      nx.rotate(cl.rot);
      nx.scale(cl.rx, cl.ry);
      var ng = nx.createRadialGradient(0, 0, 0.05, 0, 0, 1);
      ng.addColorStop(0.0, 'rgba(' + cl.rgb + ', ' + cl.a.toFixed(2) + ')');
      ng.addColorStop(0.55, 'rgba(' + cl.rgb + ', ' + (cl.a * 0.42).toFixed(2) + ')');
      ng.addColorStop(1.0, 'rgba(' + cl.rgb + ', 0)');
      nx.fillStyle = ng;
      nx.beginPath(); nx.arc(0, 0, 1, 0, TWO_PI); nx.fill();
      nx.restore();
    }
    if (typeof cx.filter === 'string') {
      cx.filter = 'blur(18px)';
      cx.drawImage(neb, 0, 0);
      cx.filter = 'none';
    } else {
      cx.drawImage(neb, 0, 0);
    }

    // 2. Subtle distant ringed Saturn & hair-thin crescent silhouette
    cx.save();
    cx.translate(128, 122);
    cx.rotate(-0.24);
    cx.strokeStyle = 'rgba(189, 210, 223, 0.28)';
    cx.lineWidth = 2.4;
    cx.beginPath(); cx.ellipse(0, 0, 34, 8.5, 0, 0, TWO_PI); cx.stroke();
    var satG = cx.createRadialGradient(-4, -4, 1, 0, 0, 15);
    satG.addColorStop(0, '#b8cbd8');
    satG.addColorStop(0.65, '#465e70');
    satG.addColorStop(1, '#19232c');
    cx.fillStyle = satG;
    cx.beginPath(); cx.arc(0, 0, 13.5, 0, TWO_PI); cx.fill();
    cx.strokeStyle = 'rgba(210, 224, 234, 0.34)';
    cx.lineWidth = 1.6;
    cx.beginPath(); cx.ellipse(0, 0, 34, 8.5, 0, 0.05, Math.PI - 0.05); cx.stroke();
    cx.restore();

    // True transparent crescent moon cut via destination-out on offscreen canvas (no dark disc!)
    var moonC = makeOffscreen(56, 56);
    var mxC = moonC.getContext('2d');
    mxC.fillStyle = 'rgba(232, 238, 255, 0.56)';
    mxC.beginPath(); mxC.arc(28, 28, 17, 0, TWO_PI); mxC.fill();
    mxC.globalCompositeOperation = 'destination-out';
    mxC.beginPath(); mxC.arc(34.5, 25, 15.5, 0, TWO_PI); mxC.fill();
    mxC.globalCompositeOperation = 'source-over';
    cx.drawImage(moonC, 700, 80);

    // 3. Delicate astronomical constellation diagrams + orbital reticles
    var constellations = [
      { pts: [[180, 240], [238, 196], [308, 212], [352, 168], [326, 268]], reticle: 1 },
      { pts: [[518, 146], [576, 118], [626, 158], [602, 214], [542, 206]], reticle: 2 },
      { pts: [[364, 386], [428, 352], [492, 378], [552, 336]], reticle: 1 }
    ];
    cx.strokeStyle = 'rgba(192, 210, 222, 0.24)';
    cx.lineWidth = 0.9;
    cx.lineCap = 'round';
    for (i = 0; i < constellations.length; i++) {
      var con = constellations[i];
      cx.beginPath();
      cx.moveTo(con.pts[0][0], con.pts[0][1]);
      for (var p = 1; p < con.pts.length; p++) cx.lineTo(con.pts[p][0], con.pts[p][1]);
      cx.stroke();
      for (var q = 0; q < con.pts.length; q++) {
        var nxP = con.pts[q][0], nyP = con.pts[q][1];
        if (q === con.reticle) {
          cx.strokeStyle = 'rgba(142, 198, 176, 0.34)';
          cx.lineWidth = 0.85;
          cx.beginPath(); cx.arc(nxP, nyP, 8.5, 0, TWO_PI); cx.stroke();
          cx.strokeStyle = 'rgba(192, 210, 222, 0.24)';
          cx.lineWidth = 0.9;
        }
        cx.fillStyle = q === con.reticle ? '#a8d5c2' : '#e4e9ed';
        cx.beginPath(); cx.arc(nxP, nyP, q === con.reticle ? 2.4 : 1.7, 0, TWO_PI); cx.fill();
      }
    }

    // 4. ~190 deterministic multi-magnitude stars
    var rng = makeRng(9107);
    var starPalette = ['#e4e9ed', '#bdd2df', '#98cdb6', '#bae6fd'];
    for (i = 0; i < 190; i++) {
      var sx = rng() * w;
      var sy = rng() * h;
      var mag = rng();
      var sr = mag < 0.72 ? (0.6 + rng() * 0.8) : (mag < 0.94 ? (1.1 + rng() * 0.9) : (1.8 + rng() * 0.7));
      cx.globalAlpha = 0.28 + mag * 0.62;
      cx.fillStyle = starPalette[i % starPalette.length];
      cx.beginPath(); cx.arc(sx, sy, sr, 0, TWO_PI); cx.fill();
    }
    cx.globalAlpha = 1;

    // 5. 8 crisp 4-point diffraction hero stars with soft halos
    var heroes = [
      [112, 312, 9], [286, 118, 10], [452, 244, 12], [656, 316, 11],
      [744, 248, 8], [218, 408, 9], [574, 422, 8], [394, 96, 10]
    ];
    for (i = 0; i < heroes.length; i++) {
      var hx = heroes[i][0], hy = heroes[i][1], hSz = heroes[i][2];
      var hg = cx.createRadialGradient(hx, hy, 0, hx, hy, hSz * 1.45);
      hg.addColorStop(0, 'rgba(255,255,255,0.72)');
      hg.addColorStop(0.4, i % 2 === 0 ? 'rgba(189,210,223,0.28)' : 'rgba(124,194,164,0.28)');
      hg.addColorStop(1, 'rgba(54,95,117,0)');
      cx.fillStyle = hg;
      cx.beginPath(); cx.arc(hx, hy, hSz * 1.45, 0, TWO_PI); cx.fill();
      cx.fillStyle = '#ffffff';
      cx.beginPath();
      cx.moveTo(hx, hy - hSz);
      cx.quadraticCurveTo(hx + 1.5, hy - 1.5, hx + hSz, hy);
      cx.quadraticCurveTo(hx + 1.5, hy + 1.5, hx, hy + hSz);
      cx.quadraticCurveTo(hx - 1.5, hy + 1.5, hx - hSz, hy);
      cx.quadraticCurveTo(hx - 1.5, hy - 1.5, hx, hy - hSz);
      cx.closePath();
      cx.fill();
    }

    return c;
  }

  /* Upgraded 384x384 22-Facet Obsidian-Ice Comet Nucleus with 3 Gas Jets & 6 Craters */
  function buildNucleusSprite() {
    var c = makeOffscreen(384, 384);
    var cx = c.getContext('2d');
    cx.save();
    cx.translate(192, 192);
    cx.scale(3.25, 3.25);

    // 3 sunlit sublimation gas-jet plumes erupting from active leading fissures
    var jets = [
      { x0: 14, y0: -22, x1: 52, y1: -44, w: 7, c0: 'rgba(124, 194, 164, 0.78)', c1: 'rgba(127, 161, 179, 0.28)' },
      { x0: -12, y0: -28, x1: -46, y1: -50, w: 6, c0: 'rgba(218, 236, 255, 0.68)', c1: 'rgba(124, 194, 162, 0.24)' },
      { x0: 32, y0: -4, x1: 58, y1: -16, w: 5, c0: 'rgba(189, 210, 223, 0.62)', c1: 'rgba(104, 152, 176, 0.16)' }
    ];
    var i;
    for (i = 0; i < jets.length; i++) {
      var jt = jets[i];
      var jdx = jt.x1 - jt.x0, jdy = jt.y1 - jt.y0;
      var jl = Math.hypot(jdx, jdy) || 1;
      var pnx = -jdy / jl, pny = jdx / jl;
      var jg = cx.createLinearGradient(jt.x0, jt.y0, jt.x1, jt.y1);
      jg.addColorStop(0, jt.c0);
      jg.addColorStop(0.5, jt.c1);
      jg.addColorStop(1, 'rgba(54, 95, 117, 0)');
      cx.fillStyle = jg;
      cx.beginPath();
      cx.moveTo(jt.x0 - pnx * 1.6, jt.y0 - pny * 1.6);
      cx.lineTo(jt.x1 - pnx * jt.w, jt.y1 - pny * jt.w);
      cx.lineTo(jt.x1 + pnx * jt.w, jt.y1 + pny * jt.w);
      cx.lineTo(jt.x0 + pnx * 1.6, jt.y0 + pny * 1.6);
      cx.closePath();
      cx.fill();
    }

    // Irregular 13-vertex obsidian-ice boulder silhouette
    var outer = [
      [-40, -14], [-30, -34], [-10, -44], [12, -41], [29, -28], [41, -10],
      [43, 8], [34, 26], [16, 37], [-4, 41], [-26, 31], [-40, 14], [-43, -2]
    ];
    cx.beginPath();
    cx.moveTo(outer[0][0], outer[0][1]);
    for (i = 1; i < outer.length; i++) cx.lineTo(outer[i][0], outer[i][1]);
    cx.closePath();
    cx.fillStyle = '#11171d';
    cx.fill();

    // 22 crystalline shading facets (sunlit upper silver -> lavender mid -> deep obsidian)
    var facets = [
      { pts: [[-40,-14],[-30,-34],[-18,-18]], fill: '#728ea3' },
      { pts: [[-30,-34],[-10,-44],[-12,-20],[-18,-18]], fill: '#bdd0de' },
      { pts: [[-10,-44],[12,-41],[6,-18],[-12,-20]], fill: '#e8eff4' },
      { pts: [[12,-41],[29,-28],[18,-14],[6,-18]], fill: '#d5e2eb' },
      { pts: [[29,-28],[41,-10],[22,-4],[18,-14]], fill: '#93aec1' },
      { pts: [[41,-10],[43,8],[26,6],[22,-4]], fill: '#5d788c' },
      { pts: [[-40,-14],[-18,-18],[-24,0],[-43,-2]], fill: '#4e6678' },
      { pts: [[-18,-18],[-12,-20],[-4,-4],[-24,0]], fill: '#819db2' },
      { pts: [[-12,-20],[6,-18],[8,-2],[-4,-4]], fill: '#cbdbe5' },
      { pts: [[6,-18],[18,-14],[22,-4],[8,-2]], fill: '#8aa6ba' },
      { pts: [[-43,-2],[-24,0],[-26,16],[-40,14]], fill: '#394f60' },
      { pts: [[-24,0],[-4,-4],[-6,12],[-26,16]], fill: '#496173' },
      { pts: [[-4,-4],[8,-2],[10,14],[-6,12]], fill: '#69859a' },
      { pts: [[8,-2],[22,-4],[26,6],[10,14]], fill: '#567084' },
      { pts: [[22,-4],[43,8],[34,26],[26,6]], fill: '#2c3c4b' },
      { pts: [[26,6],[34,26],[18,24],[10,14]], fill: '#253340' },
      { pts: [[-40,14],[-26,16],[-26,31]], fill: '#263340' },
      { pts: [[-26,16],[-6,12],[-10,28],[-26,31]], fill: '#1b252f' },
      { pts: [[-6,12],[10,14],[4,30],[-10,28]], fill: '#212d39' },
      { pts: [[10,14],[18,24],[16,37],[4,30]], fill: '#182129' },
      { pts: [[-26,31],[-10,28],[-4,41]], fill: '#141b22' },
      { pts: [[-10,28],[4,30],[16,37],[-4,41]], fill: '#11171d' }
    ];
    for (i = 0; i < facets.length; i++) {
      var fp = facets[i].pts;
      cx.beginPath();
      cx.moveTo(fp[0][0], fp[0][1]);
      for (var k = 1; k < fp.length; k++) cx.lineTo(fp[k][0], fp[k][1]);
      cx.closePath();
      cx.fillStyle = facets[i].fill;
      cx.fill();
    }

    // 6 tiered impact craters with dark basins & bright crescent rims
    var craters = [
      [-16, 12, 4.9, 3.1, -0.35],
      [18, 20, 3.8, 2.3, 0.4],
      [-5, -26, 3.3, 2.0, -0.2],
      [12, 4, 2.8, 1.8, 0.12],
      [-28, -8, 2.6, 1.7, -0.5],
      [2, 26, 3.0, 1.8, 0.28]
    ];
    for (i = 0; i < craters.length; i++) {
      var cObj = craters[i];
      cx.fillStyle = 'rgba(8, 9, 18, 0.52)';
      cx.beginPath();
      cx.ellipse(cObj[0], cObj[1], cObj[2], cObj[3], cObj[4], 0, TWO_PI);
      cx.fill();
      cx.strokeStyle = 'rgba(218, 230, 238, 0.38)';
      cx.lineWidth = 0.65;
      cx.beginPath();
      cx.ellipse(cObj[0] + 0.35, cObj[1] - 0.3, cObj[2] * 0.90, cObj[3] * 0.85, cObj[4], Math.PI * 0.92, Math.PI * 1.98);
      cx.stroke();
    }

    // Illuminated leading silver-white ice-rim bevel
    cx.strokeStyle = 'rgba(248, 250, 255, 0.94)';
    cx.lineWidth = 2.0;
    cx.lineCap = 'round';
    cx.lineJoin = 'round';
    cx.beginPath();
    cx.moveTo(-38, -14); cx.lineTo(-29, -33); cx.lineTo(-10, -43);
    cx.lineTo(12, -40); cx.lineTo(28, -27); cx.lineTo(40, -10);
    cx.stroke();

    // Branching emerald-mint & astral-violet luminous fracture veins + hot-spots
    cx.strokeStyle = 'rgba(124, 194, 164, 0.78)';
    cx.lineWidth = 1.05;
    cx.beginPath();
    cx.moveTo(-12, -20); cx.lineTo(-10, -42);
    cx.moveTo(-12, -20); cx.lineTo(6, -18); cx.lineTo(18, -14);
    cx.moveTo(6, -18); cx.lineTo(8, -2);
    cx.stroke();

    cx.strokeStyle = 'rgba(189, 210, 223, 0.70)';
    cx.lineWidth = 0.95;
    cx.beginPath();
    cx.moveTo(-4, -4); cx.lineTo(8, -2); cx.lineTo(10, 14);
    cx.moveTo(18, -14); cx.lineTo(22, -4); cx.lineTo(26, 6);
    cx.moveTo(-12, -20); cx.lineTo(-18, -18);
    cx.stroke();

    var hotspots = [[6, -18, 2.2, '#e8f3ee'], [8, -2, 1.9, '#e4edf3'], [-12, -20, 1.8, '#a8d5c2']];
    for (i = 0; i < hotspots.length; i++) {
      cx.fillStyle = hotspots[i][3];
      cx.beginPath(); cx.arc(hotspots[i][0], hotspots[i][1], hotspots[i][2], 0, TWO_PI); cx.fill();
    }

    // Deep obsidian shadow crevasses
    cx.strokeStyle = 'rgba(6, 7, 14, 0.78)';
    cx.lineWidth = 1.25;
    cx.beginPath();
    cx.moveTo(-24, 0); cx.lineTo(-10, 28); cx.lineTo(-4, 40);
    cx.moveTo(22, -4); cx.lineTo(26, 6); cx.lineTo(34, 26);
    cx.stroke();

    cx.restore();
    return c;
  }

  /* Sculpted 440x280 Parabolic Crescent Bow-Shock Coma */
  function buildComaSprite() {
    var c = makeOffscreen(440, 280);
    var cx = c.getContext('2d');
    cx.save();

    // Soft outer astral-violet & emerald-cyan anisotropic halo
    cx.save();
    cx.translate(220, 140);
    cx.scale(1.0, 0.64);
    cx.translate(-220, -140);
    var cmg = cx.createRadialGradient(156, 140, 10, 200, 140, 210);
    cmg.addColorStop(0.00, 'rgba(255, 255, 255, 0.96)');
    cmg.addColorStop(0.18, 'rgba(130, 248, 218, 0.78)');
    cmg.addColorStop(0.42, 'rgba(127, 161, 179, 0.42)');
    cmg.addColorStop(0.74, 'rgba(48, 76, 96, 0.16)');
    cmg.addColorStop(1.00, 'rgba(9, 9, 15, 0)');
    cx.fillStyle = cmg;
    cx.fillRect(0, 0, 440, 280);
    cx.restore();

    // Twin curved parabolic bow-shock plasma sheaths wrapping around leading face
    var bowOuter = cx.createLinearGradient(74, 140, 390, 140);
    bowOuter.addColorStop(0.00, 'rgba(244, 255, 252, 0.92)');
    bowOuter.addColorStop(0.28, 'rgba(92, 236, 204, 0.56)');
    bowOuter.addColorStop(0.66, 'rgba(96, 138, 162, 0.24)');
    bowOuter.addColorStop(1.00, 'rgba(54, 95, 117, 0)');
    cx.strokeStyle = bowOuter;
    cx.lineWidth = 10;
    cx.lineCap = 'round';
    cx.beginPath();
    cx.moveTo(378, 34);
    cx.quadraticCurveTo(38, 140, 378, 246);
    cx.stroke();

    // Crisp inner compressed shock arc
    var bowInner = cx.createLinearGradient(96, 140, 326, 140);
    bowInner.addColorStop(0.00, 'rgba(255, 255, 255, 0.94)');
    bowInner.addColorStop(0.35, 'rgba(176, 252, 234, 0.62)');
    bowInner.addColorStop(1.00, 'rgba(189, 210, 223, 0)');
    cx.strokeStyle = bowInner;
    cx.lineWidth = 3.2;
    cx.beginPath();
    cx.moveTo(324, 62);
    cx.quadraticCurveTo(64, 140, 324, 218);
    cx.stroke();

    // Subtle concentric plasma shock ripple
    cx.strokeStyle = 'rgba(186, 248, 232, 0.26)';
    cx.lineWidth = 1.6;
    cx.beginPath();
    cx.moveTo(276, 86);
    cx.quadraticCurveTo(96, 140, 276, 194);
    cx.stroke();

    cx.restore();
    return c;
  }

  /* 6 high-detail faceted crystalline ice-obsidian & mint-quartz shards (84x84) */
  function buildShardSprite(variant) {
    var c = makeOffscreen(84, 84);
    var cx = c.getContext('2d');
    cx.save();
    cx.translate(42, 42);
    cx.scale(2.55, 2.55);
    var shapes = [
      [[-11, 2], [-2, -10], [11, -2], [4, 8], [-6, 6]],
      [[-9, -3], [3, -9], [11, 3], [0, 9]],
      [[-8, 5], [-3, -11], [9, -3], [6, 7]],
      [[-10, 0], [0, -9], [12, -4], [4, 9], [-7, 5]],
      [[-12, -1], [-1, -8], [10, 0], [6, 9], [-4, 8]],
      [[-7, -6], [6, -9], [10, 4], [-2, 10], [-10, 2]]
    ];
    var pts = shapes[variant % shapes.length];
    var isMint = variant % 3 === 1;
    var isSilver = variant % 3 === 2;
    cx.beginPath();
    cx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) cx.lineTo(pts[i][0], pts[i][1]);
    cx.closePath();
    cx.fillStyle = isMint ? '#b8f0e2' : (isSilver ? '#dce6ed' : '#cad8e3');
    cx.fill();
    // Mid-facet plane
    cx.beginPath();
    cx.moveTo(pts[0][0], pts[0][1]);
    cx.lineTo(pts[1][0], pts[1][1]);
    cx.lineTo(1, 1);
    cx.closePath();
    cx.fillStyle = isMint ? '#e2fff6' : '#f4f6ff';
    cx.fill();
    // Shadow facet on lower-right half
    cx.beginPath();
    cx.moveTo(pts[1][0], pts[1][1]);
    cx.lineTo(pts[2][0], pts[2][1]);
    cx.lineTo(pts[3][0], pts[3][1]);
    cx.lineTo(0, 1);
    cx.closePath();
    cx.fillStyle = isMint ? '#27505c' : '#364d5e';
    cx.fill();
    // Crisp bright ridge highlight
    cx.strokeStyle = 'rgba(250, 252, 255, 0.86)';
    cx.lineWidth = 0.9;
    cx.lineJoin = 'round';
    cx.beginPath();
    cx.moveTo(pts[0][0], pts[0][1]);
    cx.lineTo(pts[1][0], pts[1][1]);
    cx.lineTo(pts[2][0], pts[2][1]);
    cx.stroke();
    cx.restore();
    return c;
  }

  /* Smooth feathered volumetric aurora silk curtain (blurred once at startup — zero vertical bars!) */
  function buildAuroraSilkCurtain(w, h) {
    var raw = makeOffscreen(w, h);
    var cx = raw.getContext('2d');
    var ribbons = [
      { cy: 0.44, amp: 34, cycles: 1.15, phase: 0.6, up: 120, dn: 44, rgb: '124, 92, 236', a: 0.46 },
      { cy: 0.56, amp: 38, cycles: 1.24, phase: 1.4, up: 138, dn: 52, rgb: '40, 218, 174', a: 0.52 },
      { cy: 0.52, amp: 30, cycles: 1.08, phase: 2.2, up: 94,  dn: 34, rgb: '104, 152, 176', a: 0.44 },
      { cy: 0.58, amp: 26, cycles: 1.32, phase: 1.8, up: 46,  dn: 20, rgb: '186, 255, 234', a: 0.32 }
    ];
    var steps = 56;
    for (var ri = 0; ri < ribbons.length; ri++) {
      var L = ribbons[ri];
      cx.beginPath();
      for (var i = 0; i <= steps; i++) {
        var u = i / steps;
        var x = u * w;
        var env = Math.sin(u * Math.PI);
        var eS = env * env * (3 - 2 * env);
        var y = h * L.cy + Math.sin(u * TWO_PI * L.cycles + L.phase) * L.amp - L.up * (0.15 + 0.85 * eS);
        if (i === 0) cx.moveTo(x, y);
        else cx.lineTo(x, y);
      }
      for (var j = steps; j >= 0; j--) {
        var uj = j / steps;
        var xj = uj * w;
        var envJ = Math.sin(uj * Math.PI);
        var eSJ = envJ * envJ * (3 - 2 * envJ);
        var yj = h * L.cy + Math.sin(uj * TWO_PI * L.cycles + L.phase) * L.amp + L.dn * (0.18 + 0.82 * eSJ);
        cx.lineTo(xj, yj);
      }
      cx.closePath();
      var vg = cx.createLinearGradient(0, h * L.cy - L.up, 0, h * L.cy + L.dn);
      vg.addColorStop(0.00, 'rgba(' + L.rgb + ', 0)');
      vg.addColorStop(0.32, 'rgba(' + L.rgb + ', ' + (L.a * 0.46).toFixed(3) + ')');
      vg.addColorStop(0.68, 'rgba(' + L.rgb + ', ' + L.a.toFixed(3) + ')');
      vg.addColorStop(1.00, 'rgba(' + L.rgb + ', 0)');
      cx.fillStyle = vg;
      cx.fill();
    }

    var c = makeOffscreen(w, h);
    var out = c.getContext('2d');
    if (typeof out.filter === 'string') {
      out.filter = 'blur(16px)';
      out.drawImage(raw, 0, 0);
      out.filter = 'none';
    } else {
      out.drawImage(raw, 0, 0);
    }
    out.globalCompositeOperation = 'destination-in';
    var mask = out.createLinearGradient(0, 0, 0, h);
    mask.addColorStop(0.00, 'rgba(255,255,255,0)');
    mask.addColorStop(0.18, 'rgba(255,255,255,0.96)');
    mask.addColorStop(0.82, 'rgba(255,255,255,0.92)');
    mask.addColorStop(1.00, 'rgba(255,255,255,0)');
    out.fillStyle = mask;
    out.fillRect(0, 0, w, h);
    out.globalCompositeOperation = 'source-over';
    return c;
  }

  function buildStarSparkleSprite(tintRgb) {
    var c = makeOffscreen(44, 44);
    var cx = c.getContext('2d');
    cx.save();
    cx.translate(22, 22);
    var g = cx.createRadialGradient(0, 0, 0, 0, 0, 18);
    g.addColorStop(0, 'rgba(255,255,255,0.98)');
    g.addColorStop(0.35, 'rgba(' + tintRgb + ', 0.48)');
    g.addColorStop(1, 'rgba(' + tintRgb + ', 0)');
    cx.fillStyle = g;
    cx.fillRect(-22, -22, 44, 44);
    cx.fillStyle = '#ffffff';
    cx.beginPath();
    cx.moveTo(0, -15);
    cx.quadraticCurveTo(2.2, -2.2, 15, 0);
    cx.quadraticCurveTo(2.2, 2.2, 0, 15);
    cx.quadraticCurveTo(-2.2, 2.2, -15, 0);
    cx.quadraticCurveTo(-2.2, -2.2, 0, -15);
    cx.closePath();
    cx.fill();
    cx.restore();
    return c;
  }

  function ensureDarkSprites() {
    if (darkSpritesBuilt && spNucleus && spCosmicVeil) return;

    spNucleus = buildNucleusSprite();
    spComa = buildComaSprite();

    spDustPuff = makeOffscreen(128, 128);
    var dpCtx = spDustPuff.getContext('2d');
    var dpg = dpCtx.createRadialGradient(64, 64, 6, 64, 64, 62);
    dpg.addColorStop(0, 'rgba(164, 190, 206, 0.42)');
    dpg.addColorStop(0.42, 'rgba(50, 78, 98, 0.44)');
    dpg.addColorStop(0.76, 'rgba(20, 20, 38, 0.24)');
    dpg.addColorStop(1, 'rgba(7, 7, 13, 0)');
    dpCtx.fillStyle = dpg;
    dpCtx.fillRect(0, 0, 128, 128);

    spShards = [
      buildShardSprite(0), buildShardSprite(1), buildShardSprite(2),
      buildShardSprite(3), buildShardSprite(4), buildShardSprite(5)
    ];
    spCosmicVeil = buildCosmicVeil();
    spAuroraSilk = buildAuroraSilkCurtain(760, 420);
    spStarSparkleViolet = buildStarSparkleSprite('189, 210, 223');
    spStarSparkleMint = buildStarSparkleSprite('124, 194, 164');

    // Crisp emerald-cyan -> white shooting meteor inside clipped Shadow Veil (220x28)
    spMeteorShoot = makeOffscreen(220, 28);
    var ssCtx = spMeteorShoot.getContext('2d');
    var ssg = ssCtx.createLinearGradient(8, 14, 204, 14);
    ssg.addColorStop(0.00, 'rgba(78, 120, 144, 0)');
    ssg.addColorStop(0.38, 'rgba(104, 152, 176, 0.42)');
    ssg.addColorStop(0.84, 'rgba(64, 234, 182, 0.90)');
    ssg.addColorStop(1.00, 'rgba(255, 255, 255, 1)');
    ssCtx.strokeStyle = ssg;
    ssCtx.lineCap = 'round';
    ssCtx.lineWidth = 2.8;
    ssCtx.beginPath();
    ssCtx.moveTo(8, 14);
    ssCtx.lineTo(204, 14);
    ssCtx.stroke();
    var shg = ssCtx.createRadialGradient(204, 14, 0, 204, 14, 13);
    shg.addColorStop(0, 'rgba(255, 255, 255, 1)');
    shg.addColorStop(0.36, 'rgba(130, 248, 218, 0.76)');
    shg.addColorStop(1, 'rgba(78, 120, 144, 0)');
    ssCtx.fillStyle = shg;
    ssCtx.beginPath();
    ssCtx.arc(204, 14, 13, 0, TWO_PI);
    ssCtx.fill();

    darkSpritesBuilt = true;
  }

  function ensureSprites() {
    ensureLightSprites();
    ensureDarkSprites();
  }

  function ensureCanvas() {
    if (!canvas || !canvas.parentNode) {
      var existing = document.getElementById(CANVAS_ID);
      if (existing && existing.tagName && existing.tagName.toLowerCase() === 'canvas') {
        canvas = existing;
      } else {
        canvas = document.createElement('canvas');
        canvas.id = CANVAS_ID;
        canvas.className = 'atmo-route-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);
      }
      ctx = canvas.getContext('2d', { alpha: true });
    }
    if (!covCanvas) {
      covCanvas = makeOffscreen(COV_W, COV_H);
      covCtx = covCanvas.getContext('2d', { alpha: true, willReadFrequently: true });
    }
    resizeCanvas();
    return canvas;
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    var oldW = viewW || global.innerWidth || 1280;
    var oldH = viewH || global.innerHeight || 720;
    viewW = Math.max(1, Math.round(global.innerWidth || 1280));
    viewH = Math.max(1, Math.round(global.innerHeight || 720));
    var rawDpr = Number(global.devicePixelRatio) || 1;
    viewDpr = Math.min(Math.max(1, rawDpr), getDprCap());
    var pxW = Math.round(viewW * viewDpr);
    var pxH = Math.round(viewH * viewDpr);
    var cssW = viewW + 'px';
    var cssH = viewH + 'px';

    if (canvas.width !== pxW || canvas.height !== pxH) {
      canvas.width = pxW;
      canvas.height = pxH;
    }
    if (canvas.style.width !== cssW) canvas.style.width = cssW;
    if (canvas.style.height !== cssH) canvas.style.height = cssH;
    ctx.setTransform(viewDpr, 0, 0, viewDpr, 0, 0);

    if (curState !== STATES.IDLE && oldW > 0 && oldH > 0 && (oldW !== viewW || oldH !== viewH)) {
      var sx = viewW / oldW;
      var sy = viewH / oldH;
      var i;
      for (i = 0; i < rainCounts.streaks; i++) { rainStreaks[i].x *= sx; rainStreaks[i].y *= sy; }
      for (i = 0; i < rainCounts.drops; i++) { rainDrops[i].x *= sx; rainDrops[i].y *= sy; }
      for (i = 0; i < cometCounts.streaks; i++) { starStreaks[i].x *= sx; starStreaks[i].y *= sy; }
    }
  }

  /* 2-stage staggered sprite warmup so startup stays responsive and clicks hit warm caches */
  function scheduleIdleTask(fn, timeoutMs) {
    if (typeof global.requestIdleCallback === 'function') {
      global.requestIdleCallback(fn, { timeout: timeoutMs });
    } else {
      global.setTimeout(fn, Math.min(timeoutMs, 260));
    }
  }

  function scheduleSpriteWarmup() {
    if (warmupScheduled) return;
    warmupScheduled = true;
    scheduleIdleTask(function () {
      var activeDark = getCurrentTheme() === 'dark';
      try {
        ensureCanvas();
        if (activeDark) ensureDarkSprites();
        else ensureLightSprites();
      } catch (e) { /* non-fatal */ }

      scheduleIdleTask(function () {
        try {
          if (activeDark) ensureLightSprites();
          else ensureDarkSprites();
        } catch (e2) { /* non-fatal */ }
      }, 650);
    }, 500);
  }

  /* ----------------------------------------------------------------------
     POOL RESETTERS (LIGHT RAINWAVE & DARK CELESTIAL FLYBY)
     ---------------------------------------------------------------------- */
  function resetRainPools(rng) {
    var tier = getTier();
    var isMob = viewW <= 640;
    rainCounts.puffs = isMob ? 18 : (tier === 'low' ? 20 : (tier === 'mid' ? 28 : 36));
    rainCounts.crests = isMob ? 12 : (tier === 'low' ? 14 : (tier === 'mid' ? 18 : 22));
    rainCounts.sprays = isMob ? 12 : (tier === 'low' ? 14 : (tier === 'mid' ? 20 : 26));
    rainCounts.streaks = isMob ? 24 : (tier === 'low' ? 28 : (tier === 'mid' ? 40 : 52));
    rainCounts.drops = isMob ? 12 : (tier === 'low' ? 14 : (tier === 'mid' ? 18 : 22));
    rainCounts.leaves = isMob ? 10 : (tier === 'low' ? 11 : (tier === 'mid' ? 14 : 18));

    var i;
    for (i = 0; i < 6; i++) rainNoise[i] = rng() * TWO_PI;

    for (i = 0; i < rainCounts.puffs; i++) {
      var p = rainPuffs[i];
      p.isWake = i % 2 === 0;
      p.u = rng() * 1.12 - 0.06;
      p.off = p.isWake ? (-rng() * 110 - 12) : (rng() * 110 + 12);
      p.size = (isMob ? 90 : 132) + rng() * (isMob ? 75 : 118);
      p.alpha = 0.24 + rng() * 0.28;
      p.speedU = (rng() - 0.5) * 0.14;
      p.phase = rng() * TWO_PI;
    }

    for (i = 0; i < rainCounts.crests; i++) {
      var cr = rainCrests[i];
      cr.u = (i / Math.max(1, rainCounts.crests - 1)) + (rng() - 0.5) * 0.05;
      cr.lag = (rng() - 0.45) * (isMob ? 28 : 46);
      cr.rad = (isMob ? 68 : 102) + rng() * (isMob ? 42 : 66);
      cr.flip = rng() < 0.5 ? -1 : 1;
      cr.rot = (rng() - 0.5) * 0.34;
      cr.phase = rng() * TWO_PI;
      cr.alpha = 0.72 + rng() * 0.24;
      cr.variant = i % 2;
      cr.isTrail = i % 3 === 0;
    }

    for (i = 0; i < rainCounts.sprays; i++) {
      var sp = rainSprays[i];
      sp.u = rng();
      sp.off = (rng() - 0.42) * 86;
      sp.size = (isMob ? 10 : 12) + rng() * 14;
      sp.alpha = 0.52 + rng() * 0.42;
      sp.speedU = (rng() - 0.5) * 0.10;
      sp.phase = rng() * TWO_PI;
    }

    for (i = 0; i < rainCounts.streaks; i++) {
      var st = rainStreaks[i];
      var depth = i % 3; // 0=far drizzle, 1=mid teal rain, 2=fg specular
      st.layer = depth;
      st.x = rng() * viewW;
      st.y = rng() * viewH;
      st.len = (depth === 0 ? 22 : (depth === 1 ? 46 : 72)) + rng() * (depth === 0 ? 18 : 34);
      st.vx = -runDir * (depth === 0 ? 145 : (depth === 1 ? 305 : 460));
      st.vy = (depth === 0 ? 215 : (depth === 1 ? 470 : 710)) + rng() * 165;
      st.alpha = depth === 0 ? (0.14 + rng() * 0.10) : (depth === 1 ? (0.20 + rng() * 0.15) : (0.36 + rng() * 0.24));
      st.width = depth === 0 ? 0.9 : (depth === 1 ? 1.35 : 1.7);
    }

    for (i = 0; i < rainCounts.drops; i++) {
      var dr = rainDrops[i];
      dr.x = rng() * viewW;
      dr.y = rng() * viewH;
      dr.vx = -runDir * (90 + rng() * 140);
      dr.vy = 165 + rng() * 245;
      dr.size = (isMob ? 14 : 18) + rng() * 16;
      dr.alpha = 0.58 + rng() * 0.30;
    }

    for (i = 0; i < rainCounts.leaves; i++) {
      var lf = rainLeaves[i];
      var isMid = i % 3 === 0;
      lf.depth = isMid ? 0 : 1;
      lf.u = 0.06 + (i / Math.max(1, rainCounts.leaves - 1)) * 0.88 + (rng() - 0.5) * 0.07;
      lf.band = 0.12 + rng() * 0.76;
      lf.spriteIdx = i % spLeaves.length;
      var isFlower = lf.spriteIdx === 3 || lf.spriteIdx === 5;
      var baseSz = isFlower ? (isMob ? 34 : 46) : (isMob ? 46 : 64);
      lf.size = (baseSz + rng() * (isFlower ? 14 : 26)) * (isMid ? 0.76 : 1.0);
      lf.rot = rng() * TWO_PI;
      lf.vrot = (rng() < 0.5 ? -1 : 1) * (1.0 + rng() * 1.9);
      lf.speedU = (rng() - 0.5) * (isMid ? 0.05 : 0.10);
      lf.alpha = isMid ? (0.36 + rng() * 0.14) : (0.86 + rng() * 0.12);
      lf.phase = rng() * TWO_PI;
    }
  }

  function resetCometPools(rng) {
    var tier = getTier();
    var isMob = viewW <= 640;
    cometCounts.shards = isMob ? 12 : (tier === 'low' ? 12 : (tier === 'mid' ? 17 : 22));
    cometCounts.streaks = isMob ? 10 : (tier === 'low' ? 10 : (tier === 'mid' ? 14 : 18));
    cometCounts.motes = isMob ? 20 : (tier === 'low' ? 22 : (tier === 'mid' ? 32 : 44));

    var i;
    for (i = 0; i < cometCounts.shards; i++) {
      var sh = cometShards[i];
      var layerRoll = i % 3;
      sh.layer = layerRoll;
      sh.spriteIdx = i % 6;
      sh.tStart = 0.06 + (i / cometCounts.shards) * 0.44;
      var side = i % 2 === 0 ? 1 : -1;
      var latMin = layerRoll === 2 ? 0.17 : 0.05;
      sh.ox = side * (latMin + rng() * 0.27);
      sh.oy = (rng() - 0.5) * 0.22;
      sh.speed = layerRoll === 0 ? 0.72 : (layerRoll === 1 ? 1.0 : 1.42);
      sh.size = (isMob ? 15 : 20) * (layerRoll === 0 ? 0.65 : (layerRoll === 1 ? 1.08 : 1.62)) * (0.85 + rng() * 0.35);
      sh.rot = rng() * TWO_PI;
      sh.vrot = (rng() < 0.5 ? -1 : 1) * (1.4 + rng() * 2.8);
      sh.trail = layerRoll === 0 ? 24 : (layerRoll === 1 ? 42 : 64);
      sh.alpha = layerRoll === 0 ? 0.58 : (layerRoll === 1 ? 0.86 : 0.96);
      sh.angleJitter = (rng() - 0.5) * 0.14;
    }

    for (i = 0; i < cometCounts.streaks; i++) {
      var sk = starStreaks[i];
      sk.x = rng() * viewW;
      sk.y = rng() * viewH;
      sk.len = 30 + rng() * 52;
      sk.alpha = 0.20 + rng() * 0.24;
      sk.layer = i % 2;
    }

    for (i = 0; i < cometCounts.motes; i++) {
      var dm = dustMotes[i];
      dm.sOff = rng();
      dm.perpOff = (rng() - 0.5) * 1.18;
      dm.r = 1.4 + rng() * 2.9;
      dm.alpha = 0.42 + rng() * 0.48;
      dm.kind = i % 5; // 0=violet sparkle, 1=mint sparkle, 2=lavender dot, 3=emerald dot, 4=silver dot
      dm.drift = (rng() - 0.5) * 34;
      dm.phase = rng() * TWO_PI;
    }
  }

  /* ----------------------------------------------------------------------
     LIGHT — HIGH-DETAIL CONSERVATORY RAINWAVE (ZERO CENTER MANDALA)
     ---------------------------------------------------------------------- */
  function computeRainWaveParams(p) {
    var diagLen = Math.hypot(viewW, viewH);
    var bandDepth = diagLen * 1.16;
    var leadPos, tailPos, alphaMul;

    if (runMode === 'reveal') {
      var rp = clamp01(p);
      var release = easeInOutQuad(rp);
      leadPos = lerp(diagLen * 1.24, diagLen * 2.38, release);
      tailPos = lerp(-diagLen * 0.12, diagLen * 1.22, release);
      alphaMul = rp > 0.78 ? (1 - easeOutQuad((rp - 0.78) / 0.22)) : 1;
    } else {
      var u = clamp01(p);
      var flow = 0.12 * u + 0.88 * Math.pow(u, 1.18);
      leadPos = lerp(-diagLen * 0.10, diagLen * 2.42, flow);
      tailPos = leadPos - bandDepth;
      alphaMul = u > 0.86 ? (1 - easeOutQuad((u - 0.86) / 0.14)) : 1;
    }

    waveOut.diagLen = diagLen;
    waveOut.leadPos = leadPos;
    waveOut.tailPos = tailPos;
    waveOut.bandDepth = bandDepth;
    waveOut.alphaMul = alphaMul;
    return waveOut;
  }

  function computeRainWaveEdges(params, tSec, dir) {
    var diag = Math.max(1, params.diagLen);
    var dX = (-viewW / diag) * dir;
    var dY = (viewH / diag) * dir;
    var pX = -dY;
    var pY = dX;
    var halfSpan = diag * 0.72;
    var startX = dir === 1 ? viewW : 0;
    var startY = dir === 1 ? 0 : viewH;
    var ampLead = Math.min(58, diag * 0.042);
    var ampTail = Math.min(50, diag * 0.036);

    var i, u, wLead, wTail;
    for (i = 0; i <= WAVE_SPAN; i++) {
      u = i / WAVE_SPAN;
      rainColU[i] = u;
      wLead = (
        Math.sin(u * 5.2 + tSec * 2.6 + rainNoise[0]) * 0.48 +
        Math.sin(u * 11.4 - tSec * 3.8 + rainNoise[1]) * 0.30 +
        Math.sin(u * 17.8 + tSec * 4.9 + rainNoise[2]) * 0.22
      ) * ampLead;
      wTail = (
        Math.sin(u * 4.8 - tSec * 2.2 + rainNoise[2]) * 0.52 +
        Math.sin(u * 10.6 + tSec * 3.4 + rainNoise[3]) * 0.30 +
        Math.cos(u * 16.2 - tSec * 4.2 + rainNoise[4]) * 0.18
      ) * ampTail;
      rainLeadOff[i] = params.leadPos + wLead;
      rainTailOff[i] = params.tailPos + wTail;
    }

    rainBasis.startX = startX;
    rainBasis.startY = startY;
    rainBasis.dX = dX;
    rainBasis.dY = dY;
    rainBasis.pX = pX;
    rainBasis.pY = pY;
    rainBasis.halfSpan = halfSpan;
    return rainBasis;
  }

  function traceRainWavePath(targetCtx, basis) {
    var i, s, tx, ty, lx, ly;
    targetCtx.beginPath();
    for (i = 0; i <= WAVE_SPAN; i++) {
      s = (rainColU[i] - 0.5) * 2 * basis.halfSpan;
      tx = basis.startX + basis.dX * rainTailOff[i] + basis.pX * s;
      ty = basis.startY + basis.dY * rainTailOff[i] + basis.pY * s;
      if (i === 0) targetCtx.moveTo(tx, ty);
      else targetCtx.lineTo(tx, ty);
    }
    for (i = WAVE_SPAN; i >= 0; i--) {
      s = (rainColU[i] - 0.5) * 2 * basis.halfSpan;
      lx = basis.startX + basis.dX * rainLeadOff[i] + basis.pX * s;
      ly = basis.startY + basis.dY * rainLeadOff[i] + basis.pY * s;
      targetCtx.lineTo(lx, ly);
    }
    targetCtx.closePath();
  }

  function sampleRainEdge(arr, u) {
    var f = clamp01(u) * WAVE_SPAN;
    var idx = Math.min(WAVE_SPAN - 1, Math.floor(f));
    return arr[idx] + (arr[idx + 1] - arr[idx]) * (f - idx);
  }

  function renderRainWave(targetCtx, p, tSec, dt, checkCoverage) {
    var params = computeRainWaveParams(p);
    var resA = params.alphaMul;
    var dir = runDir;
    var basis = computeRainWaveEdges(params, tSec, dir);
    var i;

    if (checkCoverage && covCtx) {
      covCtx.clearRect(0, 0, COV_W, COV_H);
      covCtx.save();
      covCtx.scale(COV_W / viewW, COV_H / viewH);
      traceRainWavePath(covCtx, basis);
      covCtx.fillStyle = '#000000';
      covCtx.fill();
      covCtx.restore();
      lastCoveragePct = measureMaskCoverage();
    }

    // 1. Rear mist puffs ahead of front and in trailing wake
    if (spRainPuff) {
      for (i = 0; i < rainCounts.puffs; i++) {
        var pf = rainPuffs[i];
        var pu = ((pf.u + tSec * pf.speedU) % 1 + 1) % 1;
        var s = (pu - 0.5) * 2 * basis.halfSpan;
        var dist = (pf.isWake ? sampleRainEdge(rainTailOff, pu) : sampleRainEdge(rainLeadOff, pu)) + pf.off;
        var px = basis.startX + basis.dX * dist + basis.pX * s;
        var py = basis.startY + basis.dY * dist + basis.pY * s;
        if (px < -pf.size || px > viewW + pf.size || py < -pf.size || py > viewH + pf.size) continue;
        targetCtx.globalAlpha = pf.alpha * resA;
        targetCtx.drawImage(spRainPuff, px - pf.size * 0.5, py - pf.size * 0.5, pf.size, pf.size);
      }
      targetCtx.globalAlpha = 1;
    }

    // 2. Build wave polygon ONCE, fill opaque glasshouse mist backing & clip interior
    traceRainWavePath(targetCtx, basis);
    var bg = targetCtx.createLinearGradient(
      basis.startX + basis.dX * params.tailPos,
      basis.startY + basis.dY * params.tailPos,
      basis.startX + basis.dX * params.leadPos,
      basis.startY + basis.dY * params.leadPos
    );
    bg.addColorStop(0.00, 'rgba(31, 77, 72, 0.96)');
    bg.addColorStop(0.14, 'rgba(76, 134, 127, 1.0)');
    bg.addColorStop(0.48, 'rgba(174, 212, 206, 1.0)');
    bg.addColorStop(0.84, 'rgba(226, 242, 240, 1.0)');
    bg.addColorStop(1.00, 'rgba(76, 134, 127, 0.95)');
    targetCtx.globalAlpha = resA;
    targetCtx.fillStyle = bg;
    targetCtx.fill();

    // 3. Inside clipped mist: frosted Conservatory Veil + gliding Glass Sheen + mid-depth leaves
    targetCtx.save();
    targetCtx.clip();

    if (spConservatoryVeil) {
      var vShiftX = (p - 0.5) * -viewW * 0.14 * dir;
      var vShiftY = (p - 0.5) * viewH * 0.06 * dir;
      targetCtx.globalAlpha = resA * 0.94;
      targetCtx.drawImage(spConservatoryVeil, vShiftX - viewW * 0.08, vShiftY - viewH * 0.06, viewW * 1.16, viewH * 1.12);
    }

    if (spGlassSheen) {
      var shAngle = Math.atan2(basis.pY, basis.pX);
      var shBandPositions = [0.34, 0.70];
      for (var sb = 0; sb < 2; sb++) {
        var sDist = lerp(params.tailPos, params.leadPos, shBandPositions[sb]);
        var sxC = basis.startX + basis.dX * sDist;
        var syC = basis.startY + basis.dY * sDist;
        targetCtx.save();
        targetCtx.globalAlpha = (sb === 0 ? 0.85 : 0.55) * resA;
        targetCtx.translate(sxC, syC);
        targetCtx.rotate(shAngle + Math.PI * 0.5);
        targetCtx.drawImage(spGlassSheen, -viewW * 0.14, -basis.halfSpan, viewW * 0.28, basis.halfSpan * 2);
        targetCtx.restore();
      }
    }

    // Mid-depth misty botanical leaves seen behind the front glass
    drawLeafLayer(targetCtx, 0, params, basis, tSec, dt, resA);

    targetCtx.restore();

    // 4. Rolling dual-variant silky watercolor crests along front & wake
    if (spRainCrestA && spRainCrestB) {
      var crestAngleBase = Math.atan2(basis.pY, basis.pX);
      for (i = 0; i < rainCounts.crests; i++) {
        var cr = rainCrests[i];
        var cs = (cr.u - 0.5) * 2 * basis.halfSpan;
        var edgeBase = cr.isTrail ? sampleRainEdge(rainTailOff, cr.u) : sampleRainEdge(rainLeadOff, cr.u);
        var cDist = edgeBase + (cr.isTrail ? 10 : -cr.lag) + Math.sin(tSec * 2.8 + cr.phase) * 16;
        var crx = basis.startX + basis.dX * cDist + basis.pX * cs;
        var cry = basis.startY + basis.dY * cDist + basis.pY * cs;
        if (crx < -cr.rad * 2 || crx > viewW + cr.rad * 2 || cry < -cr.rad * 2 || cry > viewH + cr.rad * 2) continue;
        targetCtx.save();
        targetCtx.globalAlpha = (cr.isTrail ? 0.24 : cr.alpha * 0.78) * resA;
        targetCtx.translate(crx, cry);
        targetCtx.rotate(crestAngleBase + cr.rot * 0.25);
        if (cr.flip < 0) targetCtx.scale(-1, 1);
        targetCtx.drawImage(cr.variant === 0 ? spRainCrestA : spRainCrestB, -cr.rad * 1.65, -cr.rad * 0.58, cr.rad * 3.30, cr.rad * 1.16);
        targetCtx.restore();
      }
    }

    // 5. Crisp luminous glass-water leading rim (soft glow + fine specular crest)
    targetCtx.save();
    targetCtx.lineCap = 'round';
    targetCtx.lineJoin = 'round';
    targetCtx.beginPath();
    for (i = 0; i <= WAVE_SPAN; i++) {
      var rsS = (rainColU[i] - 0.5) * 2 * basis.halfSpan;
      var rx = basis.startX + basis.dX * rainLeadOff[i] + basis.pX * rsS;
      var ry = basis.startY + basis.dY * rainLeadOff[i] + basis.pY * rsS;
      if (i === 0) targetCtx.moveTo(rx, ry);
      else targetCtx.lineTo(rx, ry);
    }
    targetCtx.strokeStyle = '#eafaf7';
    targetCtx.globalAlpha = 0.22 * resA;
    targetCtx.lineWidth = 11;
    targetCtx.stroke();
    targetCtx.strokeStyle = '#ffffff';
    targetCtx.globalAlpha = 0.64 * resA;
    targetCtx.lineWidth = 2.2;
    targetCtx.stroke();
    targetCtx.restore();

    // 6. Mist spray glints sparkling along the rolling leading edge
    if (spSpraySparkle) {
      for (i = 0; i < rainCounts.sprays; i++) {
        var sp = rainSprays[i];
        var su = ((sp.u + tSec * sp.speedU) % 1 + 1) % 1;
        var sOff = (su - 0.5) * 2 * basis.halfSpan;
        var sDist = sampleRainEdge(rainLeadOff, su) + sp.off + Math.sin(tSec * 3.2 + sp.phase) * 14;
        var spx = basis.startX + basis.dX * sDist + basis.pX * sOff;
        var spy = basis.startY + basis.dY * sDist + basis.pY * sOff;
        if (spx < -24 || spx > viewW + 24 || spy < -24 || spy > viewH + 24) continue;
        var pulse = 0.62 + 0.38 * Math.sin(tSec * 5.2 + sp.phase);
        var sz = sp.size * pulse;
        targetCtx.globalAlpha = sp.alpha * pulse * resA;
        targetCtx.drawImage(spSpraySparkle, spx - sz * 0.5, spy - sz * 0.5, sz, sz);
      }
      targetCtx.globalAlpha = 1;
    }

    // 7. Foreground wind-swept botanical leaves & blossoms (incl. Morning Glory)
    drawLeafLayer(targetCtx, 1, params, basis, tSec, dt, resA);

    // 8. 3-depth diagonal rain curtains
    targetCtx.lineCap = 'round';
    for (i = 0; i < rainCounts.streaks; i++) {
      var rs = rainStreaks[i];
      rs.x += rs.vx * dt;
      rs.y += rs.vy * dt;
      if (rs.y > viewH + 80) { rs.y = -48; rs.x = ((rs.x + viewW * 1.37) % viewW); }
      if (rs.x < -80) rs.x = viewW + 48;
      else if (rs.x > viewW + 80) rs.x = -48;
      targetCtx.globalAlpha = rs.alpha * resA;
      targetCtx.strokeStyle = rs.layer === 2 ? '#f4fcfa' : (rs.layer === 1 ? '#215852' : '#4a857e');
      targetCtx.lineWidth = rs.width;
      targetCtx.beginPath();
      targetCtx.moveTo(rs.x, rs.y);
      targetCtx.lineTo(rs.x - dir * rs.len * 0.42, rs.y + rs.len);
      targetCtx.stroke();
    }

    // 9. Specular refractive glass water droplets
    if (spDrop) {
      for (i = 0; i < rainCounts.drops; i++) {
        var dr = rainDrops[i];
        dr.x += dr.vx * dt;
        dr.y += dr.vy * dt;
        if (dr.y > viewH + 64) { dr.y = -48; dr.x = ((dr.x + viewW * 0.61) % viewW); }
        if (dr.x < -50) dr.x = viewW + 36;
        else if (dr.x > viewW + 50) dr.x = -36;
        targetCtx.globalAlpha = dr.alpha * resA;
        targetCtx.drawImage(spDrop, dr.x - dr.size * 0.28, dr.y - dr.size * 0.5, dr.size * 0.56, dr.size);
      }
    }
    targetCtx.globalAlpha = 1;
    targetCtx.globalCompositeOperation = 'source-over';
  }

  function drawLeafLayer(targetCtx, depthIdx, params, basis, tSec, dt, resA) {
    if (!spLeaves.length) return;
    for (var li = 0; li < rainCounts.leaves; li++) {
      var lf = rainLeaves[li];
      if (lf.depth !== depthIdx) continue;
      var lu = ((lf.u + tSec * lf.speedU) % 1 + 1) % 1;
      var lDist = lerp(params.tailPos, params.leadPos, lf.band) + Math.sin(tSec * 2.2 + lf.phase) * 26;
      var ls = (lu - 0.5) * 2 * basis.halfSpan;
      var lx = basis.startX + basis.dX * lDist + basis.pX * ls;
      var ly = basis.startY + basis.dY * lDist + basis.pY * ls;
      if (lx < -96 || lx > viewW + 96 || ly < -96 || ly > viewH + 96) continue;
      lf.rot += lf.vrot * dt;
      var lDrawSz = lf.size * 1.24;
      targetCtx.save();
      targetCtx.globalAlpha = lf.alpha * resA;
      targetCtx.translate(lx, ly);
      targetCtx.rotate(lf.rot);
      targetCtx.drawImage(spLeaves[lf.spriteIdx], -lDrawSz * 0.5, -lDrawSz * 0.5, lDrawSz, lDrawSz);
      targetCtx.restore();
    }
    targetCtx.globalAlpha = 1;
  }

  /* ----------------------------------------------------------------------
     DARK — HIGH-DETAIL CELESTIAL FLYBY 2.5D (HOISTED ZERO-CLOSURE MATH)
     ---------------------------------------------------------------------- */
  function evalCometPointInto(out, u, dir, w, h) {
    var isPortrait = h > w;
    var p0x, p0y, c1x, c1y, p1x, p1y;
    if (dir === 1) {
      p0x = w * (isPortrait ? 1.08 : 1.06);
      p0y = h * -0.06;
      c1x = w * (isPortrait ? 0.64 : 0.66);
      c1y = h * (isPortrait ? 0.34 : 0.32);
      p1x = w * (isPortrait ? -0.28 : -0.26);
      p1y = h * (isPortrait ? 1.18 : 1.16);
    } else {
      p0x = w * (isPortrait ? -0.08 : -0.06);
      p0y = h * 1.06;
      c1x = w * (isPortrait ? 0.36 : 0.34);
      c1y = h * (isPortrait ? 0.66 : 0.68);
      p1x = w * (isPortrait ? 1.28 : 1.26);
      p1y = h * (isPortrait ? -0.18 : -0.16);
    }

    var inv = 1 - u;
    out.x = inv * inv * p0x + 2 * inv * u * c1x + u * u * p1x;
    out.y = inv * inv * p0y + 2 * inv * u * c1y + u * u * p1y;
    var tx = 2 * inv * (c1x - p0x) + 2 * u * (p1x - c1x);
    var ty = 2 * inv * (c1y - p0y) + 2 * u * (p1y - c1y);
    var tLen = Math.hypot(tx, ty) || 1;
    out.ux = tx / tLen;
    out.uy = ty / tLen;
    out.nx = -out.uy;
    out.ny = out.ux;
    return out;
  }

  function evalCometScale(u, w, h) {
    var base = Math.min(w, h);
    var isPortrait = h > w;
    var s = clamp01(u);
    var persp = 0.16 + Math.pow(s, 1.85) * (isPortrait ? 2.20 : 2.65);
    return (base * 0.16) * persp;
  }

  function computeTailTimeline(p) {
    var headU, tailEndU, flare, alphaFade;
    if (runMode === 'reveal') {
      var rp = clamp01(p);
      var v = 0.58 + rp * 0.42;
      headU = 1.24 + rp * 0.40;
      tailEndU = lerp(-0.18, 1.38, easeInOutQuad(rp));
      flare = lerp(1.0, 0.72, rp);
      alphaFade = v > 0.88 ? (1 - easeOutQuad((v - 0.88) / 0.12)) : 1;
      tlOut.p = v; tlOut.headU = headU; tlOut.tailEndU = tailEndU; tlOut.flare = flare; tlOut.alphaFade = alphaFade;
      return tlOut;
    }

    var u = clamp01(p);
    headU = u < 0.58
      ? (easeInQuadLike(u / 0.58) * 1.18)
      : (1.18 + (u - 0.58) * 1.10);

    if (u < 0.58) {
      tailEndU = Math.min(headU - 0.14, lerp(-0.12, -0.34, clamp01(u / 0.46)));
    } else {
      tailEndU = lerp(-0.34, 1.42, easeInOutQuad((u - 0.58) / 0.42));
    }

    flare = u < 0.20
      ? lerp(0.08, 0.28, u / 0.20)
      : (u < 0.46
        ? lerp(0.28, 0.96, easeInOutQuad((u - 0.20) / 0.26))
        : (u < 0.62
          ? lerp(0.96, 1.28, (u - 0.46) / 0.16)
          : lerp(1.28, 0.78, (u - 0.62) / 0.38)));

    alphaFade = u > 0.88 ? (1 - easeOutQuad((u - 0.88) / 0.12)) : 1;
    tlOut.p = u; tlOut.headU = headU; tlOut.tailEndU = tailEndU; tlOut.flare = flare; tlOut.alphaFade = alphaFade;
    return tlOut;
  }

  // Hoisted module-level width functions (zero per-frame closures)
  function shadowHalfW(s, idx) {
    var fan = Math.pow(1 - s, 0.72);
    var core = Math.max(curNucSize * 0.28, curDiag * 0.025);
    var peak = curDiag * 0.78 * curCrossScale * curFlare;
    var edgeWave = Math.sin(s * 7.2 - curTSec * 3.1 + idx * 0.35) * curDiag * 0.018 * (1 - s);
    var rearCap = (curP > 0.56 && s < 0.14) ? (0.42 + 0.58 * (s / 0.14)) : 1.0;
    return Math.max(2, (core + fan * peak + edgeWave) * rearCap);
  }

  function dustHalfW(s, idx) {
    var fan = Math.pow(1 - s, 0.80);
    var core = Math.max(curNucSize * 0.22, curDiag * 0.018);
    var peak = curDiag * 0.54 * curCrossScale * curFlare;
    var edgeWave = Math.cos(s * 9.0 - curTSec * 3.8 + idx * 0.42) * curDiag * 0.016 * (1 - s);
    return Math.max(2, core + fan * peak + edgeWave);
  }

  function dustTaperW(s, idx) {
    var tip = s < 0.18 ? Math.pow(s / 0.18, 0.72) : 1.0;
    return Math.max(2, dustHalfW(s, idx) * tip);
  }

  function ionHalfW(s) {
    var rearFeather = s < 0.40 ? Math.pow(s / 0.40, 1.4) : 1.0;
    var headPinch = s > 0.86 ? (0.46 + 0.54 * (1 - (s - 0.86) / 0.14)) : 1.0;
    var breathe = 1 + 0.12 * Math.sin(s * 10.5 - curTSec * 4.6 + curIonKinkPhase);
    return Math.max(1.0, curDiag * curIonWidthFrac * curIonWidthScale * curFlare * rearFeather * headPinch * breathe);
  }

  function buildCometRibbonPolygon(targetCtx, headU, tailEndU, halfWidthFn, dir, w, h, curveOffsetScale, kinkAmp, kinkPhase) {
    var i, s, uVal, hw, curveOff, kinkOff;
    for (i = 0; i <= SPINE_N; i++) {
      s = i / SPINE_N;
      uVal = lerp(tailEndU, headU, s);
      evalCometPointInto(ptTmp, uVal, dir, w, h);
      curveOff = Math.sin(s * Math.PI) * curveOffsetScale * (1 - s * 0.65);
      kinkOff = kinkAmp ? Math.sin(s * 13.5 - curTSec * 5.8 + kinkPhase) * kinkAmp * (1 - s * 0.55) : 0;
      spineU[i] = s;
      spineX[i] = ptTmp.x + ptTmp.nx * (curveOff + kinkOff);
      spineY[i] = ptTmp.y + ptTmp.ny * (curveOff + kinkOff);
      spineNx[i] = ptTmp.nx;
      spineNy[i] = ptTmp.ny;
    }

    targetCtx.beginPath();
    for (i = 0; i <= SPINE_N; i++) {
      hw = halfWidthFn(spineU[i], i);
      var lx = spineX[i] + spineNx[i] * hw;
      var ly = spineY[i] + spineNy[i] * hw;
      if (i === 0) targetCtx.moveTo(lx, ly);
      else targetCtx.lineTo(lx, ly);
    }
    for (i = SPINE_N; i >= 0; i--) {
      hw = halfWidthFn(spineU[i], i);
      var rx = spineX[i] - spineNx[i] * hw;
      var ry = spineY[i] - spineNy[i] * hw;
      targetCtx.lineTo(rx, ry);
    }
    targetCtx.closePath();
  }

  function renderCelestialFlyby(targetCtx, p, tSec, dt, checkCoverage) {
    var tl = computeTailTimeline(p);
    var dir = runDir;
    var w = viewW;
    var h = viewH;
    var diag = Math.hypot(w, h);
    var isPortrait = h > w;
    var resA = tl.alphaFade;
    var i;

    evalCometPointInto(ptHead, tl.headU, dir, w, h);
    curNucSize = evalCometScale(Math.min(1.06, tl.headU), w, h);
    curDiag = diag;
    curCrossScale = isPortrait ? 1.50 : 1.34;
    curFlare = tl.flare;
    curTSec = tSec;
    curP = tl.p;

    if (checkCoverage && covCtx) {
      covCtx.clearRect(0, 0, COV_W, COV_H);
      covCtx.save();
      covCtx.scale(COV_W / w, COV_H / h);
      buildCometRibbonPolygon(covCtx, tl.headU, tl.tailEndU, shadowHalfW, dir, w, h, diag * 0.055 * dir, 0, 0);
      covCtx.fillStyle = '#000000';
      covCtx.fill();
      covCtx.restore();
      lastCoveragePct = measureMaskCoverage();
    }

    // 1. Converging background star speed streaks behind approaching comet
    targetCtx.lineCap = 'round';
    for (i = 0; i < cometCounts.streaks; i++) {
      var sk = starStreaks[i];
      var speedAlpha = (tl.p < 0.72 ? Math.sin(clamp01(tl.p / 0.72) * Math.PI) : 0) * sk.alpha * resA;
      if (speedAlpha <= 0.01) continue;
      sk.x += ptHead.ux * (sk.layer === 0 ? 115 : 230) * dt;
      sk.y += ptHead.uy * (sk.layer === 0 ? 115 : 230) * dt;
      if (sk.x < -60) sk.x += w + 120;
      else if (sk.x > w + 60) sk.x -= w + 120;
      if (sk.y < -60) sk.y += h + 120;
      else if (sk.y > h + 60) sk.y -= h + 120;
      targetCtx.globalAlpha = speedAlpha;
      targetCtx.strokeStyle = i % 3 === 0 ? '#bdd2df' : '#dce6ed';
      targetCtx.lineWidth = sk.layer === 0 ? 1.0 : 1.55;
      targetCtx.beginPath();
      targetCtx.moveTo(sk.x, sk.y);
      targetCtx.lineTo(sk.x - ptHead.ux * sk.len, sk.y - ptHead.uy * sk.len);
      targetCtx.stroke();
    }
    targetCtx.globalAlpha = 1;

    // 2. LAYER 1: Curved OBSIDIAN SHADOW VEIL ribbon (100% solid core)
    evalCometPointInto(ptTail, tl.tailEndU, dir, w, h);
    buildCometRibbonPolygon(targetCtx, tl.headU, tl.tailEndU, shadowHalfW, dir, w, h, diag * 0.055 * dir, 0, 0);
    var veilGrad = targetCtx.createLinearGradient(ptTail.x, ptTail.y, ptHead.x, ptHead.y);
    veilGrad.addColorStop(0.00, 'rgba(7, 7, 13, 1.0)');
    veilGrad.addColorStop(0.32, 'rgba(13, 15, 28, 1.0)');
    veilGrad.addColorStop(0.76, 'rgba(22, 24, 44, 1.0)');
    veilGrad.addColorStop(1.00, 'rgba(36, 40, 70, 0.96)');
    targetCtx.globalAlpha = resA;
    targetCtx.fillStyle = veilGrad;
    targetCtx.fill();

    // 2B. Inside clipped Shadow Veil: Deep-Space Star Chart Veil + Aurora Silk + Twin Meteors
    targetCtx.save();
    targetCtx.clip();

    if (spCosmicVeil) {
      var cShiftX = (tl.p - 0.5) * -w * 0.12 * dir;
      var cShiftY = (tl.p - 0.5) * h * 0.06 * dir;
      targetCtx.globalAlpha = 0.92 * resA;
      targetCtx.drawImage(spCosmicVeil, cShiftX - w * 0.07, cShiftY - h * 0.06, w * 1.14, h * 1.12);
    }

    targetCtx.globalCompositeOperation = 'screen';
    if (spAuroraSilk) {
      var auEnv = Math.sin(clamp01(tl.p) * Math.PI);
      var auShift = (tl.p - 0.5) * w * 0.26 * dir;
      targetCtx.globalAlpha = (0.52 + 0.36 * auEnv) * resA;
      targetCtx.save();
      targetCtx.translate(w * 0.5 + auShift, h * 0.48);
      targetCtx.rotate(-0.11 * dir);
      targetCtx.drawImage(spAuroraSilk, -w * 0.74, -h * 0.44, w * 1.48, h * 0.88);
      targetCtx.restore();
    }

    if (spMeteorShoot && tl.p > 0.08 && tl.p < 0.88) {
      var shootA = Math.sin(clamp01((tl.p - 0.08) / 0.80) * Math.PI) * resA;
      targetCtx.globalAlpha = shootA * 0.96;
      for (var es = 0; es < 2; es++) {
        var ep = clamp01((tl.p - (0.09 + es * 0.15)) / 0.52);
        if (ep <= 0 || ep >= 1) continue;
        var ex = dir > 0 ? lerp(-200, w + 220, ep) : lerp(w + 200, -220, ep);
        var ey = h * (0.20 + es * 0.31) + (ep - 0.5) * h * 0.16;
        targetCtx.save();
        targetCtx.translate(ex, ey);
        targetCtx.rotate(dir > 0 ? 0.14 : (Math.PI - 0.14));
        targetCtx.drawImage(spMeteorShoot, -204, -14, 220, 28);
        targetCtx.restore();
      }
    }
    targetCtx.restore();

    // 3. LAYER 2: Broad curved DUST TAIL ribbon (obsidian-lavender-silver smoke)
    buildCometRibbonPolygon(targetCtx, tl.headU, tl.tailEndU, dustTaperW, dir, w, h, -diag * 0.025 * dir, 0, 0);
    var dustGrad = targetCtx.createLinearGradient(ptTail.x, ptTail.y, ptHead.x, ptHead.y);
    dustGrad.addColorStop(0.00, 'rgba(26, 36, 46, 0.0)');
    dustGrad.addColorStop(0.24, 'rgba(44, 68, 86, 0.28)');
    dustGrad.addColorStop(0.62, 'rgba(127, 161, 179, 0.44)');
    dustGrad.addColorStop(0.90, 'rgba(184, 206, 220, 0.64)');
    dustGrad.addColorStop(1.00, 'rgba(236, 242, 255, 0.84)');
    targetCtx.globalAlpha = resA;
    targetCtx.fillStyle = dustGrad;
    targetCtx.fill();

    // Elongated wispy dust streaks stretched along travel vector
    if (spDustPuff && tl.flare > 0.22) {
      var puffCount = isPortrait ? 6 : 8;
      for (var pf = 0; pf < puffCount; pf++) {
        var ps = 0.14 + (pf / puffCount) * 0.72;
        var pu = lerp(tl.tailEndU, tl.headU, ps);
        evalCometPointInto(ptTmp, pu, dir, w, h);
        var side = (pf % 2 === 0 ? 1 : -1) * dustHalfW(ps, pf) * 0.54;
        var pSz = (diag * 0.26) * (1 - ps * 0.40) * Math.min(1.15, tl.flare);
        targetCtx.save();
        targetCtx.globalAlpha = (0.16 + 0.12 * (1 - ps)) * resA;
        targetCtx.translate(ptTmp.x + ptTmp.nx * side, ptTmp.y + ptTmp.ny * side);
        targetCtx.rotate(Math.atan2(ptTmp.uy, ptTmp.ux));
        targetCtx.scale(2.2, 0.42);
        targetCtx.drawImage(spDustPuff, -pSz * 0.5, -pSz * 0.5, pSz, pSz);
        targetCtx.restore();
      }
    }

    // 4. LAYER 3: 4 Sinuous Feathered ION PLASMA FILAMENTS (ZERO flat ruler stripes!)
    var ionAlphaMul = tl.p > 0.62 ? lerp(1, 0.44, (tl.p - 0.62) / 0.38) : 1;
    targetCtx.save();
    targetCtx.globalCompositeOperation = 'screen';
    for (var io = 0; io < ION_SPECS.length; io++) {
      var spc = ION_SPECS[io];
      var ionStart = tl.p > 0.62 ? (0.12 + (tl.p - 0.62) * 0.62) : spc.startMin;
      var ionTailU = lerp(tl.tailEndU, tl.headU, ionStart);
      evalCometPointInto(ptTail, ionTailU, dir, w, h);
      curIonWidthFrac = spc.widthFrac;
      curIonKinkAmp = diag * spc.kinkAmp;
      curIonKinkPhase = spc.kinkPhase;

      var curveOff = diag * spc.bow * dir + diag * 0.04 * spc.offMult;
      var ig = targetCtx.createLinearGradient(ptTail.x, ptTail.y, ptHead.x, ptHead.y);
      if (spc.tint === 'emerald') {
        ig.addColorStop(0.00, 'rgba(110, 174, 156, 0)');
        ig.addColorStop(0.32, 'rgba(104, 152, 176, 0.28)');
        ig.addColorStop(0.72, 'rgba(110, 240, 208, 0.78)');
        ig.addColorStop(1.00, 'rgba(244, 255, 252, 0.98)');
      } else if (spc.tint === 'violet') {
        ig.addColorStop(0.00, 'rgba(54, 95, 117, 0)');
        ig.addColorStop(0.32, 'rgba(114, 152, 174, 0.28)');
        ig.addColorStop(0.74, 'rgba(189, 210, 223, 0.72)');
        ig.addColorStop(1.00, 'rgba(248, 246, 255, 0.96)');
      } else if (spc.tint === 'cyan') {
        ig.addColorStop(0.00, 'rgba(56, 182, 236, 0)');
        ig.addColorStop(0.38, 'rgba(104, 210, 248, 0.34)');
        ig.addColorStop(0.78, 'rgba(176, 236, 255, 0.76)');
        ig.addColorStop(1.00, 'rgba(248, 253, 255, 0.96)');
      } else {
        ig.addColorStop(0.00, 'rgba(186, 204, 218, 0)');
        ig.addColorStop(0.45, 'rgba(214, 226, 236, 0.38)');
        ig.addColorStop(0.86, 'rgba(246, 248, 255, 0.86)');
        ig.addColorStop(1.00, 'rgba(255, 255, 255, 1.0)');
      }
      targetCtx.fillStyle = ig;

      // 4-pass feathered width ramp so plasma edges melt smoothly without sharp ruler borders
      curIonWidthScale = 3.1;
      buildCometRibbonPolygon(targetCtx, tl.headU, ionTailU, ionHalfW, dir, w, h, curveOff, curIonKinkAmp, curIonKinkPhase);
      targetCtx.globalAlpha = spc.alphaSheath * 0.42 * ionAlphaMul * resA;
      targetCtx.fill();

      curIonWidthScale = 2.0;
      buildCometRibbonPolygon(targetCtx, tl.headU, ionTailU, ionHalfW, dir, w, h, curveOff, curIonKinkAmp, curIonKinkPhase);
      targetCtx.globalAlpha = spc.alphaSheath * 0.72 * ionAlphaMul * resA;
      targetCtx.fill();

      curIonWidthScale = 1.15;
      buildCometRibbonPolygon(targetCtx, tl.headU, ionTailU, ionHalfW, dir, w, h, curveOff, curIonKinkAmp, curIonKinkPhase);
      targetCtx.globalAlpha = spc.alphaCore * 0.30 * ionAlphaMul * resA;
      targetCtx.fill();

      curIonWidthScale = 0.44;
      buildCometRibbonPolygon(targetCtx, tl.headU, ionTailU, ionHalfW, dir, w, h, curveOff, curIonKinkAmp, curIonKinkPhase);
      targetCtx.globalAlpha = spc.alphaCore * 0.86 * ionAlphaMul * resA;
      targetCtx.fill();
    }
    targetCtx.restore();

    // 5. Shimmering plasma dust beads & dual-tint 4-point wake sparkles
    for (i = 0; i < cometCounts.motes; i++) {
      var dm = dustMotes[i];
      var ms = dm.sOff;
      var mu = lerp(tl.tailEndU, tl.headU, ms);
      evalCometPointInto(ptTmp, mu, dir, w, h);
      var spread = dustHalfW(ms, i) * dm.perpOff;
      var mx = ptTmp.x + ptTmp.nx * spread + Math.sin(tSec * 2.2 + dm.phase) * dm.drift * 0.25;
      var my = ptTmp.y + ptTmp.ny * spread + Math.cos(tSec * 1.9 + dm.phase) * dm.drift * 0.25;
      if (mx < -22 || mx > w + 22 || my < -22 || my > h + 22) continue;
      if (dm.kind <= 1 && spStarSparkleViolet && spStarSparkleMint) {
        var spSz = (12 + dm.r * 4.0) * (0.62 + 0.38 * Math.sin(tSec * 4.6 + dm.phase));
        targetCtx.globalAlpha = dm.alpha * resA;
        targetCtx.drawImage(dm.kind === 0 ? spStarSparkleViolet : spStarSparkleMint, mx - spSz * 0.5, my - spSz * 0.5, spSz, spSz);
      } else {
        targetCtx.globalAlpha = dm.alpha * resA;
        targetCtx.fillStyle = dm.kind === 2 ? '#bdd2df' : (dm.kind === 3 ? '#7cc2a4' : '#e4e9ed');
        targetCtx.beginPath();
        targetCtx.arc(mx, my, dm.r * (0.65 + 0.55 * Math.min(1, tl.flare)), 0, TWO_PI);
        targetCtx.fill();
      }
    }
    targetCtx.globalAlpha = 1;

    // 6. Far & Mid parallax crystalline shards (behind nucleus)
    drawShardLayer(targetCtx, 0, tl, dir, w, h, resA);
    drawShardLayer(targetCtx, 1, tl, dir, w, h, resA);

    // 7. Sculpted Parabolic Bow-Shock COMA + 22-Facet Obsidian-Ice NUCLEUS
    if (runMode === 'full' && tl.headU >= -0.04 && tl.headU <= 1.38) {
      var velAngle = Math.atan2(ptHead.uy, ptHead.ux);
      if (spComa) {
        targetCtx.save();
        targetCtx.globalCompositeOperation = 'screen';
        targetCtx.globalAlpha = 0.96 * resA;
        targetCtx.translate(ptHead.x - ptHead.ux * curNucSize * 0.14, ptHead.y - ptHead.uy * curNucSize * 0.14);
        targetCtx.rotate(velAngle + Math.PI);
        var cw = curNucSize * 3.10;
        var ch = curNucSize * 1.98;
        targetCtx.drawImage(spComa, -cw * 0.42, -ch * 0.5, cw, ch);
        targetCtx.restore();
      }
      if (spNucleus) {
        targetCtx.save();
        targetCtx.globalAlpha = resA;
        targetCtx.translate(ptHead.x, ptHead.y);
        var spin = (dir === 1 ? -0.32 : 0.32) + tl.p * 0.85 * dir;
        targetCtx.rotate(spin);
        targetCtx.drawImage(spNucleus, -curNucSize * 0.5, -curNucSize * 0.5, curNucSize, curNucSize);
        targetCtx.restore();
      }
    }

    // 8. Foreground parallax crystalline shards sweeping near camera lens
    drawShardLayer(targetCtx, 2, tl, dir, w, h, resA);
    targetCtx.globalAlpha = 1;
    targetCtx.globalCompositeOperation = 'source-over';
  }

  function drawShardLayer(targetCtx, layerIdx, tl, dir, w, h, resA) {
    if (!spShards.length) return;
    var diag = Math.hypot(w, h);
    targetCtx.lineCap = 'round';
    for (var i = 0; i < cometCounts.shards; i++) {
      var sh = cometShards[i];
      if (sh.layer !== layerIdx || tl.p < sh.tStart) continue;
      var localU = clamp01((tl.p - sh.tStart) / 0.72);
      var su = lerp(-0.08, 1.32, localU * sh.speed * 0.92);
      evalCometPointInto(ptTmp, su, dir, w, h);
      var sx = ptTmp.x + ptTmp.nx * sh.ox * diag + ptTmp.ux * sh.oy * diag;
      var sy = ptTmp.y + ptTmp.ny * sh.ox * diag + ptTmp.uy * sh.oy * diag;
      if (sx < -100 || sx > w + 100 || sy < -100 || sy > h + 100) continue;

      var sScale = 0.45 + Math.pow(localU, 1.3) * 1.15;
      var sz = sh.size * sScale;
      var a = Math.sin(clamp01(localU) * Math.PI) * sh.alpha * resA;
      if (a <= 0.02) continue;

      // Dual-layer luminous meteor trail (wide soft tinted glow + crisp bright silver core)
      var tx = sx - ptTmp.ux * sh.trail * sScale;
      var ty = sy - ptTmp.uy * sh.trail * sScale;
      targetCtx.globalAlpha = a * 0.30;
      targetCtx.strokeStyle = sh.spriteIdx % 2 === 0 ? '#7fa1b3' : '#7cc2a4';
      targetCtx.lineWidth = layerIdx === 2 ? 5.2 : 3.2;
      targetCtx.beginPath(); targetCtx.moveTo(sx, sy); targetCtx.lineTo(tx, ty); targetCtx.stroke();

      targetCtx.globalAlpha = a * 0.78;
      targetCtx.strokeStyle = '#f2f5ff';
      targetCtx.lineWidth = layerIdx === 2 ? 1.7 : 1.1;
      targetCtx.beginPath(); targetCtx.moveTo(sx, sy); targetCtx.lineTo(tx, ty); targetCtx.stroke();

      targetCtx.save();
      targetCtx.globalAlpha = a;
      targetCtx.translate(sx, sy);
      targetCtx.rotate(sh.rot + localU * sh.vrot);
      targetCtx.drawImage(spShards[sh.spriteIdx], -sz * 0.5, -sz * 0.5, sz, sz);
      targetCtx.restore();
    }
  }

  /* ----------------------------------------------------------------------
     COVERAGE MASK & ROUTE COMMIT
     ---------------------------------------------------------------------- */
  function measureMaskCoverage() {
    if (!covCtx) return 0;
    var data = covCtx.getImageData(0, 0, COV_W, COV_H).data;
    var opaque = 0;
    for (var i = 3; i < data.length; i += 4) {
      if (data[i] >= 232) opaque++;
    }
    return (opaque / COV_TOTAL) * 100;
  }

  function commitRouteOnce(reasonCoveragePct) {
    if (committed) return;
    committed = true;
    postCommitFrames = 2;
    commitElapsedMs = Math.round(elapsedMs);
    commitCoveragePct = Number((typeof reasonCoveragePct === 'number' ? reasonCoveragePct : lastCoveragePct).toFixed(1));
    totalOnCoverCalls += 1;
    var cb = onCoverCb;
    onCoverCb = null;
    if (typeof cb === 'function') {
      try {
        cb();
      } catch (err) {
        if (global.console && typeof global.console.error === 'function') {
          global.console.error('Atmosphere route commit error:', err);
        }
      }
    }
  }

  function recordMetrics() {
    var avg = 0, p50 = 0, p95 = 0;
    var count = Math.min(frameSampleCount, frameSamples.length);
    if (count > 0) {
      var arr = new Array(count);
      for (var i = 0; i < count; i++) arr[i] = frameSamples[i];
      arr.sort(function (a, b) { return a - b; });
      avg = frameSumMs / Math.max(1, frameSampleCount);
      p50 = arr[Math.min(count - 1, Math.floor((count - 1) * 0.50))];
      p95 = arr[Math.min(count - 1, Math.floor((count - 1) * 0.95))];
    }

    lastMetrics = {
      state: STATES.IDLE,
      theme: runTheme === 'dark' ? 'celestial-flyby' : 'conservatory-rainwave',
      direction: runDir === -1 ? 'reverse' : 'forward',
      tier: getTier(),
      dpr: Number(viewDpr.toFixed(2)),
      durationMs: Math.round(elapsedMs || totalDurMs),
      commitElapsedMs: commitElapsedMs,
      commitCoveragePct: commitCoveragePct,
      commitFrameMs: Number(commitFrameMs.toFixed(2)),
      onCoverCalls: totalOnCoverCalls,
      totalRuns: totalRuns,
      frames: frameCount,
      slowFrames: slowFrames,
      avgMs: Number(avg.toFixed(2)),
      p50Ms: Number(p50.toFixed(2)),
      p95Ms: Number(p95.toFixed(2)),
      maxMs: Number(frameMaxMs.toFixed(2)),
      particles: runTheme === 'dark'
        ? (cometCounts.shards + cometCounts.streaks + cometCounts.motes)
        : (rainCounts.puffs + rainCounts.crests + rainCounts.sprays + rainCounts.streaks + rainCounts.drops + rainCounts.leaves),
      shards: runTheme === 'dark' ? cometCounts.shards : rainCounts.leaves,
      canvasPx: canvas ? (canvas.width + 'x' + canvas.height) : '0x0'
    };

    // Smarter live tier governor: avoid premature downgrade on minor hiccups
    if (frameCount >= 22 && slowFrames / frameCount > 0.45 && p95 > 34 && S) {
      if (S.qualityTier === 'high') S.qualityTier = 'mid';
      else if (S.qualityTier === 'mid') S.qualityTier = 'low';
    }
  }

  function finishTransition(commitPending) {
    if (rafId) {
      global.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (safetyTimer) {
      global.clearTimeout(safetyTimer);
      safetyTimer = 0;
    }

    if (commitPending) {
      commitRouteOnce(lastCoveragePct);
    } else {
      onCoverCb = null;
    }

    recordMetrics();

    if (ctx && canvas) {
      ctx.clearRect(0, 0, viewW, viewH);
      canvas.classList.remove('is-active');
    }
    curState = STATES.IDLE;
    if (S) S.routeBusy = false;
    if (document.body && CFG) document.body.classList.remove(CFG.ROUTE_BUSY_CLASS);

    var endCb = onFinishCb;
    onFinishCb = null;
    if (typeof endCb === 'function') {
      try { endCb(); } catch (e) { /* ignore */ }
    }

    // Defer ambient loop restart & post-route sync to the next frame so teardown never contends
    global.requestAnimationFrame(function () {
      if (curState !== STATES.IDLE) return;
      try {
        global.dispatchEvent(new CustomEvent('zincate:route-transition-end', {
          detail: { theme: lastMetrics.theme, direction: lastMetrics.direction }
        }));
      } catch (e) { /* ignore */ }
    });
  }

  function cancelRouteTransition(opts) {
    var commitPending = Boolean(opts && opts.commitPending);
    if (curState === STATES.IDLE) {
      if (commitPending && typeof onCoverCb === 'function') {
        commitRouteOnce(lastCoveragePct);
      }
      return;
    }
    finishTransition(commitPending);
  }

  function tick(ts) {
    rafId = 0;
    if (curState === STATES.IDLE) return;
    try {
      if ((H && (H.isPrinting() || H.isReducedMotionActive())) || document.visibilityState === 'hidden') {
        finishTransition(true);
        return;
      }

      var rawDtMs = lastTs ? (ts - lastTs) : 16.67;
      lastTs = ts;
      var stepMs;

      if (postCommitFrames > 0) {
        if (postCommitFrames === 2 && rawDtMs > commitFrameMs) commitFrameMs = rawDtMs;
        postCommitFrames -= 1;
        stepMs = Math.min(18, Math.max(8, rawDtMs));
      } else {
        stepMs = frameCount === 0 ? 0 : Math.min(34, Math.max(4, rawDtMs));
        if (frameCount > 0 && rawDtMs > 0 && rawDtMs < 250) {
          frameSamples[frameSampleCount % frameSamples.length] = rawDtMs;
          frameSampleCount += 1;
          frameSumMs += rawDtMs;
          if (rawDtMs > frameMaxMs) frameMaxMs = rawDtMs;
          if (rawDtMs > 24) slowFrames++;
        }
      }

      elapsedMs += stepMs;
      var dt = Math.min(0.05, Math.max(0.001, (stepMs > 0 ? stepMs : 16.67) / 1000));
      var tSec = elapsedMs * 0.001;
      frameCount++;

      if (elapsedMs >= totalDurMs) {
        finishTransition(true);
        return;
      }

      var p = clamp01(elapsedMs / totalDurMs);
      var shouldCheckCov = runMode === 'full' && !committed && elapsedMs >= commitMinMs;

      ctx.clearRect(0, 0, viewW, viewH);
      if (runTheme === 'dark') {
        renderCelestialFlyby(ctx, p, tSec, dt, shouldCheckCov);
      } else {
        renderRainWave(ctx, p, tSec, dt, shouldCheckCov);
      }

      if (runMode === 'reveal') {
        curState = STATES.RELEASING;
      } else if (p < 0.22) {
        curState = STATES.APPROACHING;
      } else if (!committed) {
        curState = STATES.COVERING;
        if (shouldCheckCov && (lastCoveragePct >= COVERAGE_THRESHOLD || elapsedMs >= commitMaxMs)) {
          curState = STATES.ROUTE_COMMIT;
          commitRouteOnce(lastCoveragePct);
        }
      } else {
        curState = p < 0.62 ? STATES.ROUTE_COMMIT : STATES.RELEASING;
      }

      rafId = global.requestAnimationFrame(tick);
    } catch (err) {
      if (global.console && typeof global.console.error === 'function') {
        global.console.error('Atmosphere route transition error:', err);
      }
      finishTransition(true);
    }
  }

  function startTransition(modeName, opts) {
    var o = opts || {};
    var onCover = typeof o.onCover === 'function' ? o.onCover : null;
    try {
      ensureCanvas();
      runTheme = (o.theme === 'dark' || o.theme === 'light') ? o.theme : getCurrentTheme();
      if (runTheme === 'dark') ensureDarkSprites();
      else ensureLightSprites();
      resizeCanvas();

      runMode = modeName === 'reveal' ? 'reveal' : 'full';
      runDir = o.direction === 'reverse' ? -1 : 1;
      runSeed = (runSeed * 1664525 + 1013904223) >>> 0;

      var tier = getTier();
      if (runMode === 'reveal') {
        totalDurMs = runTheme === 'dark' ? 620 : 600;
        commitMinMs = 0;
        commitMaxMs = 0;
      } else {
        totalDurMs = runTheme === 'dark'
          ? (tier === 'high' ? 1480 : 1360)
          : (tier === 'high' ? 1380 : 1260);
        commitMinMs = Math.round(totalDurMs * (runTheme === 'dark' ? 0.44 : 0.40));
        commitMaxMs = Math.round(totalDurMs * (runTheme === 'dark' ? 0.56 : 0.52));
      }

      var rng = makeRng(runSeed ^ Math.floor((global.performance && global.performance.now) ? global.performance.now() : Date.now()));
      if (runTheme === 'dark') resetCometPools(rng);
      else resetRainPools(rng);

      committed = runMode === 'reveal';
      postCommitFrames = 0;
      commitFrameMs = 0;
      onCoverCb = runMode === 'reveal' ? null : onCover;
      onFinishCb = typeof o.onFinish === 'function' ? o.onFinish : null;

      frameSampleCount = 0;
      frameCount = 0;
      slowFrames = 0;
      frameSumMs = 0;
      frameMaxMs = 0;
      elapsedMs = 14;
      lastCoveragePct = 0;
      commitCoveragePct = 0;
      commitElapsedMs = 0;
      totalRuns += 1;

      curState = runMode === 'reveal' ? STATES.RELEASING : STATES.APPROACHING;
      if (S) S.routeBusy = true;
      if (document.body && CFG) document.body.classList.add(CFG.ROUTE_BUSY_CLASS);

      var atmoCanvas = global.Zincate && global.Zincate.Effects &&
                       global.Zincate.Effects.atmosphere && global.Zincate.Effects.atmosphere.canvas;
      if (atmoCanvas && typeof atmoCanvas.syncState === 'function') {
        atmoCanvas.syncState({ routePaused: true });
      }

      canvas.classList.add('is-active');
      lastTs = (global.performance && global.performance.now) ? global.performance.now() : 0;
      if (safetyTimer) global.clearTimeout(safetyTimer);
      safetyTimer = global.setTimeout(function () {
        safetyTimer = 0;
        if (curState !== STATES.IDLE) finishTransition(true);
      }, totalDurMs + 600);

      rafId = global.requestAnimationFrame(tick);
      return true;
    } catch (err) {
      if (global.console && typeof global.console.error === 'function') {
        global.console.error('Atmosphere route transition start error:', err);
      }
      if (onCover) {
        try { onCover(); } catch (e2) { /* ignore */ }
      }
      finishTransition(false);
      return false;
    }
  }

  function runRouteTransition(opts) {
    var o = opts || {};
    var onCover = typeof o.onCover === 'function' ? o.onCover : null;
    if (!canRunRouteTransition()) {
      if (onCover) onCover();
      return false;
    }
    if (isRouteTransitionBusy()) {
      return false;
    }
    return startTransition('full', o);
  }

  function runRouteReveal(opts) {
    var o = opts || {};
    if (!canRunRouteTransition() || isRouteTransitionBusy()) {
      return false;
    }
    return startTransition('reveal', o);
  }

  /* Deterministic frame painter for visual QA / storyboard captures only */
  function inspectFrame(opts) {
    var o = opts || {};
    ensureCanvas();
    runTheme = o.theme === 'dark' ? 'dark' : 'light';
    if (runTheme === 'dark') ensureDarkSprites();
    else ensureLightSprites();
    resizeCanvas();

    runMode = o.mode === 'reveal' ? 'reveal' : 'full';
    runDir = o.direction === 'reverse' ? -1 : 1;
    var dur = o.durationMs || (runTheme === 'dark' ? 1480 : 1380);
    var ms = typeof o.elapsedMs === 'number' ? o.elapsedMs : Math.round(dur * 0.52);
    var p = clamp01(ms / Math.max(1, dur));

    var rng = makeRng(o.seed || 7701);
    if (runTheme === 'dark') resetCometPools(rng);
    else resetRainPools(rng);

    canvas.classList.add('is-active');
    ctx.clearRect(0, 0, viewW, viewH);
    if (runTheme === 'dark') {
      renderCelestialFlyby(ctx, p, ms * 0.001, 0.016, true);
    } else {
      renderRainWave(ctx, p, ms * 0.001, 0.016, true);
    }
    return {
      theme: runTheme,
      direction: runDir === -1 ? 'reverse' : 'forward',
      p: Number(p.toFixed(3)),
      coveragePct: Number(lastCoveragePct.toFixed(1)),
      viewW: viewW,
      viewH: viewH,
      dpr: viewDpr
    };
  }

  function clearInspectFrame() {
    if (ctx && canvas && curState === STATES.IDLE) {
      ctx.clearRect(0, 0, viewW, viewH);
      canvas.classList.remove('is-active');
    }
  }

  function getRouteTransitionMetrics() {
    return Object.assign({}, lastMetrics, { state: curState });
  }

  function destroy() {
    cancelRouteTransition({ commitPending: false });
    if (rafId) {
      global.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    canvas = null;
    ctx = null;
    covCanvas = null;
    covCtx = null;
    warmupScheduled = false;
  }

  var api = {
    CANVAS_ID: CANVAS_ID,
    STATES: STATES,
    COVERAGE_THRESHOLD: COVERAGE_THRESHOLD,
    canRunRouteTransition: canRunRouteTransition,
    isRouteTransitionBusy: isRouteTransitionBusy,
    getRouteTransitionState: getRouteTransitionState,
    runRouteTransition: runRouteTransition,
    runRouteReveal: runRouteReveal,
    cancelRouteTransition: cancelRouteTransition,
    getRouteTransitionMetrics: getRouteTransitionMetrics,
    scheduleSpriteWarmup: scheduleSpriteWarmup,
    resizeCanvas: resizeCanvas,
    hasCanvas: function () { return Boolean(canvas); },
    inspectFrame: inspectFrame,
    clearInspectFrame: clearInspectFrame,
    destroy: destroy
  };

  if (global.Zincate && typeof global.Zincate.register === 'function') {
    global.Zincate.register('Effects.atmosphere.routeTransition', api);
  }
})(typeof window !== 'undefined' ? window : globalThis);
