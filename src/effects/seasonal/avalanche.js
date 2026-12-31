/* ==========================================================================
   Zincate Seasonal Effects — Avalanche / Academic Wave Route Transition Engine
   Zero-churn pre-allocated pools & offscreen sprite atlases.
   ========================================================================== */
(function () {
  'use strict';

  var NS = window.Zincate.Effects.seasonal;
  var S = NS.state;
  var C = NS.config;
  var H = NS.helpers;
  var isReducedMotionActive = H.isReducedMotionActive;
  var isPrinting = H.isPrinting;
  var getEffectTheme = H.getEffectTheme;
  var getAvalancheDprCap = H.getAvalancheDprCap;
  var createRng = H.createRng;
  var detectInitialQualityTier = H.detectInitialQualityTier;
  var readThemeMode = H.readThemeMode;

  var AV_STATES = {
    IDLE: 'IDLE',
    COLLAPSING: 'COLLAPSING',
    COVERING: 'COVERING',
    ROUTE_COMMIT: 'ROUTE_COMMIT',
    RELEASING: 'RELEASING'
  };
  var MAX_REAR = 52;
  var MAX_BILLOW = 18;
  var MAX_CHUNK = 48;
  var MAX_CLUMP = 10;
  var MAX_FG = 64;
  var MAX_SPECKLE = 48;
  var MAX_PROPS = 18;
  var MAX_ACAD_TOKENS = 44;

  var avCanvas = null;
  var avCtx = null;
  var avW = 0;
  var avH = 0;
  var avDpr = 1;
  var avState = AV_STATES.IDLE;
  var avRafId = null;
  var avSafetyTimer = null;
  var avStartTs = 0;
  var avLastTs = 0;
  var avElapsed = 0;
  var avTotalDur = 1640;
  var avDirection = 1; // +1 forward, -1 reverse
  var avMode = 'full'; // 'full' | 'reveal'
  var avTheme = 'xmas'; // 'xmas' | 'academic'
  var avVariant = 'snow-light'; // 'snow-light' | 'santa-dark' | 'academic'
  var avRouteCommitted = false;
  var avOnCover = null;
  var avSeed = 1;
  var avPrevSnowResumed = false;

  // Sprite atlases (warmed up asynchronously on idle; rebuilt only on Light/Dark switch)
  var avSpriteThemeKey = null;
  var acadSpriteThemeKey = null;
  var avPuffSprite = null;
  var avBillowSprite = null;
  var avGlintSprite = null;
  var avChunkSprites = [];
  var avClumpSprite = null;
  var avPropSprites = {};
  var avPropKeys = ['giftRed', 'giftGreen', 'ornamentRuby', 'ornamentEmerald', 'bell', 'pine', 'candycane', 'stocking', 'snowman', 'star'];

  var ACAD_SYMBOLS = C.ACAD_SYMBOLS;
  var acadSprites = {}; // symbol -> array of 4 color variants
  var acadMoteSprite = null;
  var acadMistSprite = null;

  // Pre-allocated zero-churn pools (mutated in-place, never reallocated per frame/transition)
  var avRearPuffs = new Array(MAX_REAR);
  var avBillows = new Array(MAX_BILLOW);
  var avChunks = new Array(MAX_CHUNK);
  var avClumps = new Array(MAX_CLUMP);
  var avFgParticles = new Array(MAX_FG);
  var avSpeckles = new Array(MAX_SPECKLE);
  var avActiveProps = new Array(MAX_PROPS);
  var avAcadTokens = new Array(MAX_ACAD_TOKENS);
  var avRearCount = 0;
  var avBillowCount = 0;
  var avChunkCount = 0;
  var avClumpCount = 0;
  var avFgCount = 0;
  var avSpeckleCount = 0;
  var avPropCount = 0;
  var avAcadCount = 0;
  var avPropDepths = new Uint8Array(MAX_PROPS);
  var avPropBag = [];
  var avNoiseSeeds = [0, 1.3, 2.7, 4.1, 5.5];
  var avWaveSpan = 18;
  var avLeadPts = new Float32Array(avWaveSpan + 1);
  var avTailPts = new Float32Array(avWaveSpan + 1);
  var avColX = new Float32Array(avWaveSpan + 1);
  var avGeom = { leadY: 0, tailY: 0, windStrength: 0, residualAlpha: 1, state: AV_STATES.IDLE };

  // Pre-allocated strata specs (no per-frame allocation)
  var AV_STRATA_REL = [0.22, 0.50, 0.78];
  var AV_STRATA_SPEED = [0.78, 1.00, 1.22];
  var AV_STRATA_AMP = [22, 30, 26];
  var AV_STRATA_FREQ = [5.0, 4.1, 5.8];

  // Telemetry & adaptive frame-time governor
  var avFrameCount = 0;
  var avSlowFrames = 0;
  var avFrameSumMs = 0;
  var avFrameMaxMs = 0;
  var avWarmupScheduled = false;
  var lastTransitionStats = {
    fps: 0,
    avgMs: 0,
    maxMs: 0,
    frames: 0,
    slowFrames: 0,
    particles: 0,
    props: 0,
    tier: 'high',
    theme: 'xmas',
    canvasPx: '0x0'
  };

  /* ----------------------------------------------------------------------
     1B. HIGH-PERFORMANCE DUAL-THEME AVALANCHE ENGINE
     - Christmas Mode ('xmas'): Full-mass 5-layer Snow Avalanche + 10 cached 3D props
     - Normal Mode ('academic'): Frosted Academic Avalanche + tumbling A / 9.0 / 10 / 8.5 tokens
     - Zero hot-loop gradients, zero ctx.clip() mask, zero per-frame object allocations,
       adaptive DPR cap + idle sprite warm-up + live frame-time governor.
     State machine: IDLE -> COLLAPSING -> COVERING -> ROUTE_COMMIT -> RELEASING -> IDLE
     ---------------------------------------------------------------------- */
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeInQuad(t) { return t * t; }
  function easeOutQuad(t) { return 1 - (1 - t) * (1 - t); }
  function easeInCubic(t) { return t * t * t; }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function canRunAvalanche() {
    return getEffectTheme() !== 'none' &&
      !isPrinting() &&
      !isReducedMotionActive() &&
      document.visibilityState === 'visible';
  }

  function isAvalancheBusy() { return avState !== AV_STATES.IDLE; }
  function getAvalancheState() { return avState; }

  function buildOffscreenCanvas(w, h) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  /* ----- Pre-rendered Academic Sprite Atlas (A, 9.0, 10, 8.5 x 4 colors) ----- */
  function ensureAcademicSprites() {
    var themeKey = S.isDark ? 'dark' : 'light';
    if (acadSpriteThemeKey === themeKey && acadMoteSprite && acadMistSprite && acadSprites.A) return;
    acadSpriteThemeKey = themeKey;

    var palette = S.isDark
      ? ['#EAF4FF', '#9BC8F5', '#73AEE8', '#F0C36D']
      : ['#5B86B8', '#3D6A9E', '#78A3CE', '#C78A38'];
    var glowCol = S.isDark ? 'rgba(155, 200, 245, 0.34)' : 'rgba(91, 134, 184, 0.16)';

    acadSprites = {};
    for (var s = 0; s < ACAD_SYMBOLS.length; s++) {
      var sym = ACAD_SYMBOLS[s];
      var isLetter = sym === 'A';
      var list = [];
      for (var v = 0; v < palette.length; v++) {
        var c = buildOffscreenCanvas(112, 80);
        var cx = c.getContext('2d');
        // Subtle baked soft halo (zero runtime shadowBlur!)
        var hg = cx.createRadialGradient(56, 40, 4, 56, 40, isLetter ? 28 : 38);
        hg.addColorStop(0, v === 3 ? (S.isDark ? 'rgba(240,195,109,0.28)' : 'rgba(199,138,56,0.16)') : glowCol);
        hg.addColorStop(1, 'rgba(255,255,255,0)');
        cx.fillStyle = hg;
        cx.fillRect(0, 0, 112, 80);

        cx.textAlign = 'center';
        cx.textBaseline = 'middle';
        cx.font = isLetter
          ? '700 48px Georgia, "Lora", serif'
          : '700 38px "Be Vietnam Pro", system-ui, -apple-system, sans-serif';
        cx.fillStyle = palette[v];
        // Subtle edge outline for crisp legibility on light/dark cards & wave
        cx.lineWidth = S.isDark ? 1.5 : 1.0;
        cx.strokeStyle = S.isDark ? 'rgba(11, 26, 42, 0.35)' : 'rgba(255, 255, 255, 0.65)';
        cx.strokeText(sym, 56, 41);
        cx.fillText(sym, 56, 41);
        list.push(c);
      }
      acadSprites[sym] = list;
    }

    // Soft luminous knowledge mote (28x28)
    acadMoteSprite = buildOffscreenCanvas(28, 28);
    var mCtx = acadMoteSprite.getContext('2d');
    var mg = mCtx.createRadialGradient(14, 14, 0, 14, 14, 13);
    if (S.isDark) {
      mg.addColorStop(0, 'rgba(255,255,255,1)');
      mg.addColorStop(0.38, 'rgba(176,216,255,0.68)');
      mg.addColorStop(1, 'rgba(120,178,240,0)');
    } else {
      mg.addColorStop(0, 'rgba(255,255,255,0.95)');
      mg.addColorStop(0.38, 'rgba(116,162,216,0.52)');
      mg.addColorStop(1, 'rgba(116,162,216,0)');
    }
    mCtx.fillStyle = mg;
    mCtx.fillRect(0, 0, 28, 28);

    // Frosted academic mist puff (96x96)
    acadMistSprite = buildOffscreenCanvas(96, 96);
    var fCtx = acadMistSprite.getContext('2d');
    var fg = fCtx.createRadialGradient(48, 46, 5, 48, 48, 46);
    if (S.isDark) {
      fg.addColorStop(0, 'rgba(218, 236, 255, 0.90)');
      fg.addColorStop(0.38, 'rgba(104, 148, 198, 0.56)');
      fg.addColorStop(0.74, 'rgba(34, 62, 98, 0.22)');
      fg.addColorStop(1, 'rgba(18, 34, 58, 0)');
    } else {
      fg.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      fg.addColorStop(0.36, 'rgba(222, 236, 252, 0.72)');
      fg.addColorStop(0.70, 'rgba(164, 196, 232, 0.26)');
      fg.addColorStop(1, 'rgba(140, 178, 222, 0)');
    }
    fCtx.fillStyle = fg;
    fCtx.fillRect(0, 0, 96, 96);
  }

  /* ----- Handcrafted 10 Christmas Prop Drawers (rendered ONCE into offscreen cache) ----- */
  function paintGiftBox(ctx, primary, darkSide, midLid, ribbonHi, ribbonMid, ribbonDark) {
    ctx.fillStyle = darkSide;
    ctx.beginPath(); ctx.moveTo(14, -10); ctx.lineTo(28, -17); ctx.lineTo(28, 13); ctx.lineTo(14, 21); ctx.closePath(); ctx.fill();
    ctx.fillStyle = ribbonDark;
    ctx.beginPath(); ctx.moveTo(19, -12.5); ctx.lineTo(23.5, -14.8); ctx.lineTo(23.5, 15.6); ctx.lineTo(19, 18.2); ctx.closePath(); ctx.fill();
    var fG = ctx.createLinearGradient(-22, -10, 14, 21);
    fG.addColorStop(0, primary); fG.addColorStop(1, darkSide);
    ctx.fillStyle = fG;
    ctx.beginPath(); ctx.moveTo(-22, -10); ctx.lineTo(14, -10); ctx.lineTo(14, 21); ctx.lineTo(-22, 21); ctx.closePath(); ctx.fill();
    var rG = ctx.createLinearGradient(-8, -10, 2, 21);
    rG.addColorStop(0, ribbonHi); rG.addColorStop(0.5, ribbonMid); rG.addColorStop(1, ribbonDark);
    ctx.fillStyle = rG;
    ctx.fillRect(-8, -10, 8, 31); ctx.fillRect(-22, 2, 36, 7);
    ctx.fillStyle = midLid;
    ctx.beginPath(); ctx.moveTo(-25, -14); ctx.lineTo(-10, -23); ctx.lineTo(30, -23); ctx.lineTo(16, -14); ctx.closePath(); ctx.fill();
    ctx.fillStyle = primary; ctx.fillRect(-25, -14, 41, 7.5);
    ctx.fillStyle = darkSide;
    ctx.beginPath(); ctx.moveTo(16, -14); ctx.lineTo(30, -23); ctx.lineTo(30, -16); ctx.lineTo(16, -6.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = ribbonMid;
    ctx.beginPath(); ctx.moveTo(-9, -14); ctx.lineTo(6, -23); ctx.lineTo(13, -23); ctx.lineTo(-2, -14); ctx.closePath(); ctx.fill();
    ctx.fillRect(-9, -14, 7, 7.5);
    ctx.fillStyle = ribbonDark;
    ctx.beginPath(); ctx.ellipse(-7, -23, 10, 5.5, -0.55, 0, Math.PI * 2); ctx.ellipse(11, -23, 10, 5.5, 0.55, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = ribbonHi; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(-7, -24, 8, 3.6, -0.55, Math.PI, Math.PI * 2); ctx.ellipse(11, -24, 8, 3.6, 0.55, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = ribbonMid;
    ctx.beginPath(); ctx.arc(2, -21, 4.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath(); ctx.ellipse(-16, -16, 7, 2.8, -0.15, 0, Math.PI * 2); ctx.fill();
  }

  function paintOrnament(ctx, isEmerald) {
    ctx.strokeStyle = '#E8BE5A'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, -29, 4.6, 0, Math.PI * 2); ctx.stroke();
    var capG = ctx.createLinearGradient(-8, -26, 8, -18);
    capG.addColorStop(0, '#8C6214'); capG.addColorStop(0.38, '#FBE6A2'); capG.addColorStop(0.72, '#CFA03B'); capG.addColorStop(1, '#7A5410');
    ctx.fillStyle = capG;
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(-8, -26, 16, 8.5, 2); ctx.fill(); } else { ctx.fillRect(-8, -26, 16, 8.5); }
    var gG = ctx.createRadialGradient(-9, -7, 3, 2, 4, 27);
    if (isEmerald) {
      gG.addColorStop(0, '#A5F0CB'); gG.addColorStop(0.32, '#1D9460'); gG.addColorStop(0.78, '#0E4E31'); gG.addColorStop(1, '#1B6E4A');
    } else {
      gG.addColorStop(0, '#FFABB4'); gG.addColorStop(0.32, '#D42838'); gG.addColorStop(0.78, '#7A101B'); gG.addColorStop(1, '#B82B3A');
    }
    ctx.fillStyle = gG;
    ctx.beginPath(); ctx.arc(0, 2, 23.5, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 2, 23.5, 0, Math.PI * 2); ctx.clip();
    ctx.strokeStyle = 'rgba(247,214,128,0.88)'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(-26, 6); ctx.quadraticCurveTo(0, 14, 26, 6); ctx.stroke();
    ctx.fillStyle = '#FCE69B';
    var xs = [-13, 0, 13];
    for (var s = 0; s < xs.length; s++) {
      var sx = xs[s], sy = s === 1 ? 1.5 : -0.5;
      ctx.beginPath(); ctx.moveTo(sx, sy - 4); ctx.lineTo(sx + 2.6, sy); ctx.lineTo(sx, sy + 4); ctx.lineTo(sx - 2.6, sy); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.82)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 2, 16.5, Math.PI * 1.08, Math.PI * 1.44); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.beginPath(); ctx.arc(-8, -11, 2.4, 0, Math.PI * 2); ctx.fill();
  }

  function paintBell(ctx) {
    // Red ribbon bow at top
    ctx.fillStyle = '#C82232'; ctx.strokeStyle = '#780D18'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(-10, -22, 10, 5.5, -0.42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(10, -22, 10, 5.5, 0.42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#E63946'; ctx.beginPath(); ctx.arc(0, -21, 4.2, 0, Math.PI * 2); ctx.fill();
    // 3D Gold bell body
    var bG = ctx.createLinearGradient(-22, -16, 22, 16);
    bG.addColorStop(0, '#9E6E14'); bG.addColorStop(0.28, '#FCE49A'); bG.addColorStop(0.56, '#E8B642'); bG.addColorStop(0.84, '#A87416'); bG.addColorStop(1, '#7D540D');
    ctx.fillStyle = bG; ctx.strokeStyle = '#78500C'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -17);
    ctx.bezierCurveTo(-15, -17, -18, 0, -20, 12);
    ctx.lineTo(-24, 18); ctx.lineTo(24, 18); ctx.lineTo(20, 12);
    ctx.bezierCurveTo(18, 0, 15, -17, 0, -17);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Rim & clapper
    ctx.fillStyle = '#D9A436';
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(-25, 16, 50, 6.5, 3); ctx.fill(); ctx.stroke(); } else { ctx.fillRect(-25, 16, 50, 6.5); }
    ctx.fillStyle = '#9E1B24'; ctx.beginPath(); ctx.arc(0, 25, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,240,0.82)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-9, -8); ctx.quadraticCurveTo(-12, 2, -14, 12); ctx.stroke();
  }

  function paintPine(ctx) {
    ctx.strokeStyle = '#5B3A24'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-30, 6); ctx.quadraticCurveTo(0, 1, 30, -5); ctx.stroke();
    var tones = ['#0D3F29', '#166341', '#268C5F'];
    for (var layer = 0; layer < 3; layer++) {
      ctx.strokeStyle = tones[layer]; ctx.lineWidth = 3.2 - layer * 0.55;
      for (var i = -5; i <= 6; i++) {
        var bx = i * 4.6, by = 2.5 - i * 0.65;
        var len = (17 - Math.abs(i - 0.5) * 1.35) * (layer === 0 ? 1.08 : (layer === 1 ? 0.96 : 0.78));
        var spread = 0.62 + (layer - 1) * 0.14;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + len * 0.52, by - Math.sin(spread) * len);
        ctx.moveTo(bx, by); ctx.lineTo(bx + len * 0.44, by + Math.sin(spread + 0.08) * len); ctx.stroke();
      }
    }
    ctx.save(); ctx.translate(-10, 4); ctx.rotate(0.45);
    ctx.fillStyle = '#5E3B23'; ctx.beginPath(); ctx.ellipse(0, 0, 7, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8F5E38'; ctx.beginPath(); ctx.arc(-2, -3, 3.2, 0, Math.PI * 2); ctx.arc(2.5, -1, 3, 0, Math.PI * 2); ctx.arc(-1, 3.2, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    var berries = [{ x: 6, y: -3, r: 5.2 }, { x: 14, y: 1, r: 4.8 }, { x: 8, y: 6, r: 4.6 }];
    for (var b = 0; b < berries.length; b++) {
      var br = berries[b];
      var bg = ctx.createRadialGradient(br.x - 1.5, br.y - 1.8, 0.8, br.x, br.y, br.r);
      bg.addColorStop(0, '#FF808A'); bg.addColorStop(0.45, '#CC1E2C'); bg.addColorStop(1, '#6E0C15');
      ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(br.x, br.y, br.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.beginPath(); ctx.arc(br.x - 1.7, br.y - 1.7, 1.3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.ellipse(-18, -7, 8, 4.2, -0.35, 0, Math.PI * 2); ctx.ellipse(-1, -11, 9.5, 4.6, -0.1, 0, Math.PI * 2); ctx.ellipse(18, -8, 8, 4, 0.2, 0, Math.PI * 2); ctx.fill();
  }

  function paintCandyCane(ctx) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = '#9DB3C9'; ctx.lineWidth = 14.5;
    ctx.beginPath(); ctx.moveTo(-12, -10); ctx.arc(0, -10, 12, Math.PI, 0, false); ctx.lineTo(12, 26); ctx.stroke();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.moveTo(-12, -10); ctx.arc(0, -10, 12, Math.PI, 0, false); ctx.lineTo(12, 26); ctx.stroke();
    ctx.strokeStyle = '#D42232'; ctx.lineWidth = 5.5; ctx.setLineDash([7, 8]);
    ctx.beginPath(); ctx.moveTo(-12, -10); ctx.arc(0, -10, 12, Math.PI, 0, false); ctx.lineTo(12, 26); ctx.stroke();
    ctx.setLineDash([]);
    // Glossy highlight strip
    ctx.strokeStyle = 'rgba(255,255,255,0.72)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-10, -10); ctx.arc(0, -10, 9.5, Math.PI, -0.1, false); ctx.lineTo(9.5, 22); ctx.stroke();
    // Holly leaf accent
    ctx.fillStyle = '#14563B';
    ctx.beginPath(); ctx.ellipse(6, -12, 9, 4.5, -0.5, 0, Math.PI * 2); ctx.ellipse(14, -8, 8, 4, 0.45, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#E63946'; ctx.beginPath(); ctx.arc(9, -9, 3.2, 0, Math.PI * 2); ctx.fill();
  }

  function paintStocking(ctx) {
    ctx.save(); ctx.rotate(-0.12);
    // Crimson sock body
    var sG = ctx.createLinearGradient(-14, -22, 16, 26);
    sG.addColorStop(0, '#E23342'); sG.addColorStop(1, '#981622');
    ctx.fillStyle = sG; ctx.strokeStyle = '#6E0C15'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-12, -14); ctx.lineTo(13, -14); ctx.lineTo(13, 8);
    ctx.bezierCurveTo(13, 18, 9, 26, -6, 26);
    ctx.lineTo(-18, 26);
    ctx.bezierCurveTo(-26, 26, -26, 12, -16, 10);
    ctx.lineTo(-12, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Gold heel & toe patches
    ctx.fillStyle = '#F2C14E';
    ctx.beginPath(); ctx.arc(10, 14, 7, Math.PI * 0.45, Math.PI * 1.45); ctx.fill();
    ctx.beginPath(); ctx.arc(-18, 18, 7.5, Math.PI * 0.5, Math.PI * 1.5); ctx.fill();
    // White fluffy cuff
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#B2C8DE'; ctx.lineWidth = 1.2;
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(-15, -26, 31, 14, 6); ctx.fill(); ctx.stroke(); } else { ctx.fillRect(-15, -26, 31, 14); }
    ctx.fillStyle = '#D9A436'; ctx.beginPath(); ctx.arc(0, -1, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function paintSnowman(ctx) {
    ctx.strokeStyle = '#6A462C'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-14, 4); ctx.lineTo(-30, -7); ctx.moveTo(-24, -2.5); ctx.lineTo(-27, -10);
    ctx.moveTo(14, 4); ctx.lineTo(30, -6); ctx.moveTo(23, -1.5); ctx.lineTo(28, 3); ctx.stroke();
    var bG = ctx.createRadialGradient(-6, 4, 3, 2, 13, 22);
    bG.addColorStop(0, '#FFFFFF'); bG.addColorStop(0.58, '#EDF5FC'); bG.addColorStop(1, '#A9C4DF');
    ctx.fillStyle = bG; ctx.beginPath(); ctx.arc(0, 12, 19, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1E293B';
    ctx.beginPath(); ctx.arc(0, 7, 2.1, 0, Math.PI * 2); ctx.arc(0, 14, 2.2, 0, Math.PI * 2); ctx.arc(0, 21, 2.1, 0, Math.PI * 2); ctx.fill();
    // Red scarf
    ctx.fillStyle = '#B81D2B';
    ctx.beginPath(); ctx.moveTo(-6, -4); ctx.quadraticCurveTo(-20, -2, -30, 8); ctx.lineTo(-25, 14); ctx.quadraticCurveTo(-15, 5, -2, 1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#DC2636';
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(-14, -7, 28, 7.5, 3.8); ctx.fill(); } else { ctx.fillRect(-14, -7, 28, 7.5); }
    ctx.fillStyle = '#F7CF6E'; ctx.fillRect(-7, -7, 3.5, 7.5); ctx.fillRect(4, -7, 3.5, 7.5);
    var hG = ctx.createRadialGradient(-4, -21, 2, 2, -16, 15);
    hG.addColorStop(0, '#FFFFFF'); hG.addColorStop(0.6, '#EFF6FC'); hG.addColorStop(1, '#ADC7E1');
    ctx.fillStyle = hG; ctx.beginPath(); ctx.arc(0, -16, 13.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#182230';
    ctx.beginPath(); ctx.arc(-4.8, -18.5, 1.9, 0, Math.PI * 2); ctx.arc(4.8, -18.5, 1.9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(235,98,110,0.48)';
    ctx.beginPath(); ctx.ellipse(-7.5, -14.5, 2.7, 1.6, 0, 0, Math.PI * 2); ctx.ellipse(7.5, -14.5, 2.7, 1.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ED7B22'; ctx.beginPath(); ctx.moveTo(-1, -16.5); ctx.lineTo(13, -13.5); ctx.lineTo(-1, -12.8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#D12232'; ctx.strokeStyle = '#7E0F1A'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-13, -25); ctx.quadraticCurveTo(-4, -44, 15, -33); ctx.quadraticCurveTo(18, -28, 14, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#99B5D0'; ctx.lineWidth = 1.1;
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(-14.5, -27.5, 29, 6.2, 3.1); ctx.fill(); ctx.stroke(); } else { ctx.fillRect(-14.5, -27.5, 29, 6.2); }
    ctx.beginPath(); ctx.arc(17, -28, 4.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  function paintStar(ctx) {
    var stG = ctx.createRadialGradient(-5, -6, 2, 0, 0, 28);
    stG.addColorStop(0, '#FFF8CC'); stG.addColorStop(0.45, '#F5C445'); stG.addColorStop(1, '#B37A12');
    ctx.fillStyle = stG; ctx.strokeStyle = '#8C5B0C'; ctx.lineWidth = 1.4; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + (i * Math.PI) / 5;
      var r = i % 2 === 0 ? 25 : 11;
      var px = Math.cos(a) * r, py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Facet specular highlight
    ctx.fillStyle = 'rgba(255,255,240,0.58)';
    ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(4, -5); ctx.lineTo(-10, -4); ctx.closePath(); ctx.fill();
  }

  function makePropSprite(drawFn) {
    var c = buildOffscreenCanvas(120, 120);
    var cx = c.getContext('2d');
    cx.save();
    cx.translate(60, 62);
    cx.scale(1.18, 1.18);
    drawFn(cx);
    cx.restore();
    return c;
  }

  function makeChunkSprite(seed) {
    var c = buildOffscreenCanvas(48, 48);
    var cx = c.getContext('2d');
    var rng = createRng(seed);
    var n = 8, verts = [];
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2 + (rng() - 0.5) * 0.25;
      var rad = (0.72 + rng() * 0.34) * 16;
      verts.push({ x: 24 + Math.cos(a) * rad, y: 24 + Math.sin(a) * rad });
    }
    cx.beginPath();
    cx.moveTo((verts[n - 1].x + verts[0].x) * 0.5, (verts[n - 1].y + verts[0].y) * 0.5);
    for (var j = 0; j < n; j++) {
      var vc = verts[j], vn = verts[(j + 1) % n];
      cx.quadraticCurveTo(vc.x, vc.y, (vc.x + vn.x) * 0.5, (vc.y + vn.y) * 0.5);
    }
    cx.closePath();
    var g = cx.createRadialGradient(19, 18, 2, 24, 24, 19);
    if (S.isDark) {
      g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.60, '#DFEEFB'); g.addColorStop(1, '#92B4D6');
    } else {
      g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.62, '#F1F7FD'); g.addColorStop(1, '#C2D7EC');
    }
    cx.fillStyle = g; cx.fill();
    return c;
  }

  function ensureXmasSprites() {
    var themeKey = S.isDark ? 'dark' : 'light';
    if (avSpriteThemeKey === themeKey && avPuffSprite && avBillowSprite && avGlintSprite && avChunkSprites.length === 4 && avPropSprites.giftRed) return;
    avSpriteThemeKey = themeKey;

    // Soft radial powder cloud (96x96)
    avPuffSprite = buildOffscreenCanvas(96, 96);
    var pCtx = avPuffSprite.getContext('2d');
    var pG = pCtx.createRadialGradient(48, 45, 5, 48, 48, 46);
    if (S.isDark) {
      pG.addColorStop(0, 'rgba(248,252,255,0.94)'); pG.addColorStop(0.32, 'rgba(224,239,252,0.70)'); pG.addColorStop(0.66, 'rgba(166,196,226,0.26)'); pG.addColorStop(1, 'rgba(130,166,204,0)');
    } else {
      pG.addColorStop(0, 'rgba(255,255,255,0.98)'); pG.addColorStop(0.36, 'rgba(242,248,255,0.76)'); pG.addColorStop(0.68, 'rgba(202,222,242,0.28)'); pG.addColorStop(1, 'rgba(182,208,232,0)');
    }
    pCtx.fillStyle = pG; pCtx.fillRect(0, 0, 96, 96);

    // Organic matte multi-lobe snow-cloud cluster (180x140)
    avBillowSprite = buildOffscreenCanvas(180, 140);
    var bCtx = avBillowSprite.getContext('2d');
    var lobes = [
      { x: 52, y: 76, r: 36 }, { x: 92, y: 60, r: 44 }, { x: 130, y: 79, r: 34 },
      { x: 70, y: 89, r: 33 }, { x: 112, y: 89, r: 35 }, { x: 90, y: 80, r: 39 }
    ];
    for (var li = 0; li < lobes.length; li++) {
      var lb = lobes[li];
      var shG = bCtx.createRadialGradient(lb.x, lb.y + 10, lb.r * 0.1, lb.x, lb.y + 12, lb.r * 1.12);
      shG.addColorStop(0, S.isDark ? 'rgba(148,182,214,0.58)' : 'rgba(166,196,224,0.54)');
      shG.addColorStop(1, 'rgba(166,196,224,0)');
      bCtx.fillStyle = shG; bCtx.beginPath(); bCtx.arc(lb.x, lb.y + 12, lb.r * 1.12, 0, Math.PI * 2); bCtx.fill();
    }
    for (var lj = 0; lj < lobes.length; lj++) {
      var lm = lobes[lj];
      var mG = bCtx.createRadialGradient(lm.x - lm.r * 0.18, lm.y - lm.r * 0.26, lm.r * 0.08, lm.x, lm.y, lm.r);
      mG.addColorStop(0, 'rgba(255,255,255,1)');
      mG.addColorStop(0.50, S.isDark ? 'rgba(232,244,255,0.95)' : 'rgba(246,251,255,0.96)');
      mG.addColorStop(0.84, S.isDark ? 'rgba(186,212,238,0.54)' : 'rgba(210,228,246,0.52)');
      mG.addColorStop(1, 'rgba(192,214,236,0)');
      bCtx.fillStyle = mG; bCtx.beginPath(); bCtx.arc(lm.x, lm.y, lm.r, 0, Math.PI * 2); bCtx.fill();
    }

    // Crisp 4-point sparkle (28x28)
    avGlintSprite = buildOffscreenCanvas(28, 28);
    var gCtx = avGlintSprite.getContext('2d');
    var gG = gCtx.createRadialGradient(14, 14, 0, 14, 14, 12);
    gG.addColorStop(0, 'rgba(255,255,255,1)'); gG.addColorStop(0.36, 'rgba(196,226,250,0.62)'); gG.addColorStop(1, 'rgba(196,226,250,0)');
    gCtx.fillStyle = gG; gCtx.beginPath(); gCtx.arc(14, 14, 12, 0, Math.PI * 2); gCtx.fill();
    gCtx.fillStyle = '#FFFFFF';
    gCtx.beginPath(); gCtx.moveTo(14, 2); gCtx.quadraticCurveTo(15.2, 12.8, 26, 14); gCtx.quadraticCurveTo(15.2, 15.2, 14, 26); gCtx.quadraticCurveTo(12.8, 15.2, 2, 14); gCtx.quadraticCurveTo(12.8, 12.8, 14, 2); gCtx.closePath(); gCtx.fill();

    // 4 pre-shaded snow clods + 1 large detached snow clump
    avChunkSprites = [makeChunkSprite(101), makeChunkSprite(202), makeChunkSprite(303), makeChunkSprite(404)];
    avClumpSprite = buildOffscreenCanvas(96, 84);
    var clCtx = avClumpSprite.getContext('2d');
    var clLobes = [{ x: 32, y: 46, r: 22 }, { x: 52, y: 36, r: 26 }, { x: 64, y: 50, r: 20 }, { x: 44, y: 54, r: 20 }];
    for (var ci = 0; ci < clLobes.length; ci++) {
      var cl = clLobes[ci];
      var cg = clCtx.createRadialGradient(cl.x - 5, cl.y - 6, 3, cl.x, cl.y + 2, cl.r);
      cg.addColorStop(0, '#FFFFFF');
      cg.addColorStop(0.60, S.isDark ? '#DCEBF9' : '#EEF5FC');
      cg.addColorStop(1, S.isDark ? 'rgba(136,172,208,0.18)' : 'rgba(182,208,234,0.18)');
      clCtx.fillStyle = cg; clCtx.beginPath(); clCtx.arc(cl.x, cl.y, cl.r, 0, Math.PI * 2); clCtx.fill();
    }

    // 10 handcrafted Christmas props (built once per theme!)
    if (!avPropSprites.giftRed) {
      avPropSprites = {
        giftRed: makePropSprite(function (c) { paintGiftBox(c, '#DC2C3A', '#82131C', '#EF4452', '#FCE394', '#E4B145', '#B88424'); }),
        giftGreen: makePropSprite(function (c) { paintGiftBox(c, '#1C7D53', '#0D442B', '#289C68', '#FFD6D9', '#E63946', '#9E1B24'); }),
        ornamentRuby: makePropSprite(function (c) { paintOrnament(c, false); }),
        ornamentEmerald: makePropSprite(function (c) { paintOrnament(c, true); }),
        bell: makePropSprite(paintBell),
        pine: makePropSprite(paintPine),
        candycane: makePropSprite(paintCandyCane),
        stocking: makePropSprite(paintStocking),
        snowman: makePropSprite(paintSnowman),
        star: makePropSprite(paintStar)
      };
    }
  }

  function scheduleSpriteWarmup() {
    if (avWarmupScheduled) return;
    avWarmupScheduled = true;
    var warmActive = function () {
      try {
        ensureAvalancheCanvas();
        readThemeMode();
        var theme = getEffectTheme();
        if (theme === 'academic') {
          ensureAcademicSprites();
        } else if (S.isDark && NS.santaAvalanche) {
          NS.santaAvalanche.ensureSprites();
        } else {
          ensureXmasSprites();
        }
      } catch (e) { /* ignore */ }

      // Stagger secondary atlases so idle warmup never blocks a single frame
      window.setTimeout(function () {
        try {
          readThemeMode();
          if (getEffectTheme() === 'academic') ensureXmasSprites();
          else ensureAcademicSprites();
        } catch (e) { /* ignore */ }
      }, 220);

      window.setTimeout(function () {
        try {
          if (NS.santaAvalanche) NS.santaAvalanche.ensureSprites();
          ensureXmasSprites();
        } catch (e) { /* ignore */ }
      }, 440);
    };
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(warmActive, { timeout: 600 });
    } else {
      window.setTimeout(warmActive, 280);
    }
  }

  function getEffectiveDprCap() {
    if (avVariant === 'santa-dark') {
      if (S.qualityTier === 'low') return 1.0;
      if (S.qualityTier === 'medium') return 1.25;
      return 1.5;
    }
    return getAvalancheDprCap();
  }

  function resizeAvalancheCanvas() {
    if (!avCanvas || !avCtx) return;
    var oldW = avW || window.innerWidth;
    var oldH = avH || window.innerHeight;
    avW = window.innerWidth;
    avH = window.innerHeight;
    avDpr = Math.min(window.devicePixelRatio || 1, getEffectiveDprCap());
    avCanvas.width = Math.max(1, Math.floor(avW * avDpr));
    avCanvas.height = Math.max(1, Math.floor(avH * avDpr));
    avCtx.setTransform(avDpr, 0, 0, avDpr, 0, 0);

    if (avState !== AV_STATES.IDLE && oldW > 0 && oldH > 0) {
      var sx = avW / oldW, sy = avH / oldH, i;
      if (avVariant === 'santa-dark' && NS.santaAvalanche) {
        NS.santaAvalanche.resize(avW, avH, sx, sy);
        return;
      }
      for (i = 0; i < avFgCount; i++) { avFgParticles[i].x *= sx; avFgParticles[i].y *= sy; }
      for (i = 0; i < avPropCount; i++) { avActiveProps[i].x *= sx; avActiveProps[i].y *= sy; }
      for (i = 0; i < avAcadCount; i++) { avAcadTokens[i].x *= sx; avAcadTokens[i].y *= sy; }
      for (i = 0; i < avChunkCount; i++) { avChunks[i].x *= sx; }
      for (i = 0; i < avClumpCount; i++) { avClumps[i].x *= sx; }
    }
  }

  function ensureAvalancheCanvas() {
    if (avCanvas && avCanvas.parentNode) return avCanvas;
    avCanvas = document.getElementById('xmasAvalancheCanvas');
    if (!avCanvas) {
      avCanvas = document.createElement('canvas');
      avCanvas.id = 'xmasAvalancheCanvas';
      avCanvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(avCanvas);
    }
    avCtx = avCanvas.getContext('2d');
    resizeAvalancheCanvas();
    return avCanvas;
  }

  function pickNextPropKey(rng) {
    if (avPropBag.length === 0) {
      avPropBag = avPropKeys.slice();
      for (var j = avPropBag.length - 1; j > 0; j--) {
        var k = Math.floor(rng() * (j + 1));
        var tmp = avPropBag[j]; avPropBag[j] = avPropBag[k]; avPropBag[k] = tmp;
      }
    }
    return avPropBag.pop();
  }

  /* ----- Zero-Allocation In-Place Pool Reset ----- */
  function resetAvalanchePools(rng) {
    var isMob = avW < 640;
    var tier = S.qualityTier;
    var i;

    for (i = 0; i < 5; i++) avNoiseSeeds[i] = rng() * 10;

    if (avTheme === 'academic') {
      avRearCount = isMob ? 16 : (tier === 'low' ? 20 : 28);
      avBillowCount = 0;
      avChunkCount = 0;
      avClumpCount = 0;
      avSpeckleCount = isMob ? 16 : 28;
      avPropCount = 0;
      avFgCount = isMob ? 18 : (tier === 'low' ? 24 : 36);
      avAcadCount = avMode === 'reveal' ? (isMob ? 12 : 20) : (isMob ? 18 : (tier === 'low' ? 22 : (tier === 'medium' ? 28 : 36)));

      for (i = 0; i < avRearCount; i++) {
        var rp = avRearPuffs[i] || (avRearPuffs[i] = {});
        rp.isWake = i % 2 === 0;
        rp.nx = rng() * 1.16 - 0.08;
        rp.offsetY = rp.isWake ? (-rng() * 120 - 6) : (rng() * 120 + 10);
        rp.baseSize = (isMob ? 74 : 112) + rng() * (isMob ? 70 : 120);
        rp.driftSpeed = (18 + rng() * 38) * avDirection;
        rp.swayFreq = 1.4 + rng() * 1.8;
        rp.swayPhase = rng() * Math.PI * 2;
        rp.alpha = 0.24 + rng() * 0.34;
        rp.scaleGrow = 0.85 + rng() * 0.45;
      }

      for (i = 0; i < avSpeckleCount; i++) {
        var skA = avSpeckles[i] || (avSpeckles[i] = {});
        skA.nx = rng(); skA.ny = rng(); skA.r = 2 + rng() * 4.5;
        skA.speedY = 0.35 + rng() * 0.55; skA.speedX = (0.04 + rng() * 0.09) * avDirection;
        skA.alpha = 0.16 + rng() * 0.24; skA.shade = rng() < 0.6 ? 'light' : 'cool';
      }

      for (i = 0; i < avAcadCount; i++) {
        var tk = avAcadTokens[i] || (avAcadTokens[i] = {});
        var cols = isMob ? 4 : 8;
        var col = i % cols;
        var layerRoll = rng();
        var dLayer = layerRoll < 0.24 ? 0 : (layerRoll < 0.78 ? 1 : 2);
        tk.symIdx = i % ACAD_SYMBOLS.length;
        tk.variant = rng() < 0.22 ? 3 : (i % 3); // rich gold accents mixed into ice-blue/white
        tk.depthLayer = dLayer;
        tk.x = ((col + 0.14 + rng() * 0.72) / cols) * avW;
        tk.y = -80;
        // Distribute across ENTIRE wave: rear (18%), middle (52%), leading edge (30%)
        var zRoll = rng();
        tk.relBand = zRoll < 0.18 ? (0.08 + rng() * 0.20) : (zRoll < 0.70 ? (0.30 + rng() * 0.48) : (0.80 + rng() * 0.19));
        tk.vx = avDirection * (24 + rng() * 58) * (dLayer === 2 ? 1.25 : 1.0);
        tk.scale = (isMob ? 0.64 : 0.78) * (dLayer === 0 ? 0.68 : (dLayer === 1 ? 1.0 : 1.38)) * (0.90 + rng() * 0.22);
        tk.alpha = dLayer === 0 ? 0.58 : (dLayer === 1 ? 0.88 : 1.0);
        tk.rot = (rng() - 0.5) * 0.6;
        tk.vrot = (rng() < 0.5 ? -1 : 1) * (0.8 + rng() * 1.9);
        tk.bounceFreq = 2.6 + rng() * 1.5;
        tk.bouncePhase = rng() * Math.PI * 2;
        tk.bounceAmp = isMob ? 12 : (18 + rng() * 20);
      }

      for (i = 0; i < avFgCount; i++) {
        var fA = avFgParticles[i] || (avFgParticles[i] = {});
        fA.kind = rng() < 0.68 ? 'mote' : 'streak';
        fA.x = rng() * avW;
        fA.y = avMode === 'reveal' ? rng() * avH : (-rng() * avH * 0.7 - 16);
        fA.vx = avDirection * (90 + rng() * 210);
        fA.vy = 420 + rng() * 440;
        fA.size = fA.kind === 'streak' ? (16 + rng() * 26) : (8 + rng() * 12);
        fA.alpha = fA.kind === 'streak' ? (0.16 + rng() * 0.20) : (0.42 + rng() * 0.44);
        fA.parallax = 1.2 + rng() * 0.35;
      }
      return;
    }

    // Christmas Snow Avalanche counts scaled by adaptive quality tier
    avAcadCount = 0;
    avRearCount = isMob ? 24 : (tier === 'low' ? 30 : (tier === 'medium' ? 40 : 48));
    avBillowCount = isMob ? 10 : (tier === 'low' ? 12 : (tier === 'medium' ? 15 : 18));
    avChunkCount = isMob ? 22 : (tier === 'low' ? 28 : (tier === 'medium' ? 38 : 48));
    avClumpCount = isMob ? 5 : (tier === 'low' ? 6 : (tier === 'medium' ? 8 : 10));
    avSpeckleCount = isMob ? 20 : (tier === 'low' ? 26 : 40);
    avFgCount = isMob ? 28 : (tier === 'low' ? 36 : (tier === 'medium' ? 48 : 60));
    avPropCount = avMode === 'reveal' ? (isMob ? 4 : 6) : (isMob ? 8 : (tier === 'low' ? 10 : (tier === 'medium' ? 12 : 16)));

    for (i = 0; i < avRearCount; i++) {
      var pf = avRearPuffs[i] || (avRearPuffs[i] = {});
      pf.isWake = i % 2 === 0;
      pf.nx = rng() * 1.18 - 0.09;
      pf.offsetY = pf.isWake ? (-rng() * (isMob ? 90 : 140) - 6) : (rng() * (isMob ? 90 : 140) + 10);
      pf.baseSize = (isMob ? 74 : 112) + rng() * (isMob ? 80 : 128);
      pf.driftSpeed = (18 + rng() * 44) * avDirection;
      pf.swayFreq = 1.4 + rng() * 2.0;
      pf.swayPhase = rng() * Math.PI * 2;
      pf.alpha = 0.28 + rng() * 0.38;
      pf.scaleGrow = 0.84 + rng() * 0.48;
    }

    for (i = 0; i < avBillowCount; i++) {
      var bl = avBillows[i] || (avBillows[i] = {});
      var tPos = avBillowCount > 1 ? i / (avBillowCount - 1) : 0.5;
      bl.nx = tPos + (rng() - 0.5) * (0.65 / avBillowCount);
      bl.radius = (isMob ? 62 : 94) + rng() * (isMob ? 44 : 70);
      bl.lagOffset = (rng() - 0.45) * (isMob ? 32 : 54);
      bl.frontLayer = bl.lagOffset >= 2;
      bl.surgeAmp = (isMob ? 12 : 18) + rng() * (isMob ? 12 : 22);
      bl.surgeFreq = 2.0 + rng() * 2.4;
      bl.surgePhase = rng() * Math.PI * 2;
      bl.rot = (rng() - 0.5) * 0.26;
      bl.vrot = 0.14 + rng() * 0.18;
      bl.flip = rng() < 0.5 ? -1 : 1;
      bl.aspectX = 1.0 + rng() * 0.22;
      bl.aspectY = 0.86 + rng() * 0.20;
      bl.alpha = 0.90 + rng() * 0.10;
    }

    // Chunks distributed across leading crest (45%), MIDDLE MASS (35%), and trailing edge (20%)
    for (i = 0; i < avChunkCount; i++) {
      var ch = avChunks[i] || (avChunks[i] = {});
      var zc = rng();
      ch.zone = zc < 0.45 ? 0 : (zc < 0.80 ? 1 : 2); // 0=lead, 1=mid, 2=tail
      ch.relBand = 0.16 + rng() * 0.72;
      ch.x = rng() * avW;
      ch.vx = avDirection * (36 + rng() * 125) + (rng() - 0.5) * 60;
      ch.size = (isMob ? 12 : 15) + rng() * (isMob ? 16 : 24);
      ch.rot = rng() * Math.PI * 2;
      ch.vrot = (rng() < 0.5 ? -1 : 1) * (1.6 + rng() * 4.2);
      ch.offsetFromEdge = ch.zone === 2 ? (-rng() * 56 + 10) : (rng() * 120 - 20);
      ch.bouncePhase = rng() * Math.PI * 2;
      ch.bounceAmp = 8 + rng() * 22;
      ch.spriteIdx = i % 4;
      ch.alpha = 0.84 + rng() * 0.16;
    }

    // Larger detached snow clumps rolling inside the middle & front of the wave
    for (i = 0; i < avClumpCount; i++) {
      var cl = avClumps[i] || (avClumps[i] = {});
      cl.x = ((i + 0.15 + rng() * 0.7) / avClumpCount) * avW;
      cl.relBand = 0.18 + rng() * 0.74;
      cl.vx = avDirection * (24 + rng() * 48);
      cl.size = (isMob ? 40 : 58) + rng() * (isMob ? 26 : 38);
      cl.rot = rng() * Math.PI * 2;
      cl.vrot = (rng() < 0.5 ? -1 : 1) * (0.9 + rng() * 1.5);
      cl.alpha = 0.58 + rng() * 0.30;
    }

    for (i = 0; i < avSpeckleCount; i++) {
      var sk = avSpeckles[i] || (avSpeckles[i] = {});
      sk.nx = rng(); sk.ny = rng();
      sk.r = 2.4 + rng() * 6.4;
      sk.speedY = 0.35 + rng() * 0.62;
      sk.speedX = (0.04 + rng() * 0.10) * avDirection;
      sk.alpha = 0.20 + rng() * 0.26;
      sk.shade = rng() < 0.56 ? 'light' : 'cool';
    }

    for (i = 0; i < avFgCount; i++) {
      var fp = avFgParticles[i] || (avFgParticles[i] = {});
      var kr = rng();
      fp.kind = kr < 0.52 ? 'dust' : (kr < 0.78 ? 'glint' : 'streak');
      fp.x = rng() * avW;
      fp.y = avMode === 'reveal' ? rng() * avH : (-rng() * avH * 0.85 - 18);
      fp.vx = avDirection * (110 + rng() * 230);
      fp.vy = fp.kind === 'streak' ? (760 + rng() * 500) : (470 + rng() * 420);
      fp.size = fp.kind === 'glint' ? (9 + rng() * 13) : (fp.kind === 'streak' ? (18 + rng() * 28) : (2.2 + rng() * 5.0));
      fp.rot = rng() * Math.PI * 2;
      fp.vrot = (rng() - 0.5) * 4.2;
      fp.alpha = fp.kind === 'streak' ? (0.18 + rng() * 0.22) : (0.50 + rng() * 0.42);
      fp.twinkleFreq = 5 + rng() * 7;
      fp.twinklePhase = rng() * Math.PI * 2;
      fp.parallax = 1.24 + rng() * 0.32;
    }

    // FULL-MASS Christmas Object Distribution across ALL 5 zones & 3 depth layers!
    for (i = 0; i < avPropCount; i++) {
      var pr = avActiveProps[i] || (avActiveProps[i] = {});
      var slotFrac = avPropCount > 1 ? (i / avPropCount) : 0.5;
      // Stratified X across 0.08..0.92 with jitter so props spread edge-to-edge AND fill the center
      var laneX = 0.08 + ((slotFrac * 0.84 + (rng() - 0.5) * 0.14) + 0.84) % 0.84;
      var zp = i / avPropCount;
      var relBand, dLayer, pScale, pAlpha;
      if (zp < 0.16) {
        // Rear wake zone (smaller, slightly softer background objects)
        relBand = 0.08 + rng() * 0.20;
        dLayer = 0;
        pScale = (isMob ? 0.50 : 0.62) * (0.9 + rng() * 0.2);
        pAlpha = 0.76 + rng() * 0.14;
      } else if (zp < 0.58) {
        // MIDDLE SNOW MASS (42% — dense rich tumbling gifts, bells, candy canes, stockings, stars!)
        relBand = 0.30 + rng() * 0.50;
        dLayer = rng() < 0.28 ? 0 : 1;
        pScale = (isMob ? 0.66 : 0.86) * (0.88 + rng() * 0.24);
        pAlpha = dLayer === 0 ? 0.82 : 0.96;
      } else if (zp < 0.84) {
        // Leading crest zone (26% — submerging & breaching behind front billows)
        relBand = 0.82 + rng() * 0.17;
        dLayer = 1;
        pScale = (isMob ? 0.78 : 1.02) * (0.92 + rng() * 0.18);
        pAlpha = 1.0;
      } else if (zp < 0.92) {
        // Airborne toss zone
        relBand = 0.62 + rng() * 0.32;
        dLayer = 1;
        pScale = (isMob ? 0.72 : 0.92) * (0.9 + rng() * 0.2);
        pAlpha = 0.98;
      } else {
        // Foreground hero objects (larger, faster parallax)
        relBand = 0.42 + rng() * 0.44;
        dLayer = 2;
        pScale = (isMob ? 0.94 : 1.24) * (0.95 + rng() * 0.12);
        pAlpha = 1.0;
      }

      pr.key = pickNextPropKey(rng);
      pr.depthLayer = dLayer;
      pr.x = laneX * avW;
      pr.y = -140;
      pr.vx = avDirection * (26 + rng() * 48) * (dLayer === 0 ? 0.78 : (dLayer === 2 ? 1.22 : 1.0));
      pr.relBand = relBand;
      pr.baseScale = pScale;
      pr.alpha = pAlpha;
      pr.rot = (rng() - 0.5) * 0.9;
      pr.vrot = (i % 2 === 0 ? 1 : -1) * (1.8 + rng() * 1.9) * avDirection;
      pr.bounceFreq = 2.8 + rng() * 1.6;
      pr.bouncePhase = rng() * Math.PI * 2;
      pr.bounceAmp = (isMob ? 12 : 22) * (zp >= 0.84 && zp < 0.92 ? 1.65 : 1.0);
      pr.submergeFreq = 2.1 + rng() * 1.0;
      pr.submergePhase = rng() * Math.PI * 2;
      pr.prevSubmerged = false;
      pr.splashAlpha = 0;
      pr.splashR = 0;
      avPropDepths[i] = 0;
    }
  }

  function computeBandGeometry(elapsed, dur) {
    var leadY, tailY, windStrength, residualAlpha, state;
    if (avMode === 'reveal') {
      var rp = clamp01(elapsed / dur);
      var releaseEnd = 0.74;
      if (rp <= releaseEnd) {
        var u = rp / releaseEnd;
        var revEase = u * (0.45 + 0.55 * u);
        leadY = lerp(1.38 * avH, 2.45 * avH, revEase);
        tailY = lerp(-0.18 * avH, 1.26 * avH, revEase);
        windStrength = lerp(0.85, 0.22, u);
        residualAlpha = 1;
      } else {
        var ru = (rp - releaseEnd) / (1 - releaseEnd);
        leadY = 2.55 * avH;
        tailY = 1.32 * avH;
        windStrength = lerp(0.22, 0.04, ru);
        residualAlpha = 1 - easeOutQuad(ru);
      }
      state = AV_STATES.RELEASING;
    } else {
      var p = clamp01(elapsed / dur);
      var moveEnd = 0.90;
      var uFull = clamp01(p / moveEnd);
      var flow = 0.14 * uFull + 0.86 * Math.pow(uFull, 1.38);
      var bandH = 1.72 * avH;
      leadY = lerp(-0.14 * avH, 2.98 * avH, flow);
      tailY = leadY - bandH;
      windStrength = p < moveEnd
        ? (0.45 + 0.55 * Math.sin(uFull * Math.PI * 0.82))
        : lerp(0.55, 0.05, (p - moveEnd) / (1 - moveEnd));
      residualAlpha = p < moveEnd ? 1 : (1 - easeOutQuad((p - moveEnd) / (1 - moveEnd)));
      if (leadY < 0.72 * avH) state = AV_STATES.COLLAPSING;
      else if (leadY < 1.12 * avH) state = AV_STATES.COVERING;
      else if (tailY < -0.12 * avH) state = AV_STATES.ROUTE_COMMIT;
      else state = AV_STATES.RELEASING;
    }
    avGeom.leadY = leadY;
    avGeom.tailY = tailY;
    avGeom.windStrength = windStrength;
    avGeom.residualAlpha = residualAlpha;
    avGeom.state = state;
    return avGeom;
  }

  function evalWaveEdges(geom, tSec) {
    var tiltPx = Math.min(avH * 0.10, 76) * avDirection;
    var leadAmp = Math.min(avH * 0.052, 46);
    var tailAmp = Math.min(avH * 0.044, 38);
    var bleed = 64;
    var s0 = avNoiseSeeds[0], s1 = avNoiseSeeds[1], s2 = avNoiseSeeds[2], s3 = avNoiseSeeds[3];

    for (var i = 0; i <= avWaveSpan; i++) {
      var u = i / avWaveSpan;
      avColX[i] = -bleed + u * (avW + bleed * 2);
      var slope = (u - 0.5) * tiltPx;
      var lWave = (
        Math.sin(u * 5.2 + tSec * 3.1 + s0) * 0.46 +
        Math.sin(u * 11.7 - tSec * 4.4 + s1) * 0.32 +
        Math.sin(u * 19.3 + tSec * 6.2 + s2) * 0.22
      ) * leadAmp;
      var tWave = (
        Math.sin(u * 4.6 - tSec * 2.7 + s2) * 0.52 +
        Math.sin(u * 10.9 + tSec * 3.9 + s0) * 0.32 +
        Math.cos(u * 17.5 - tSec * 5.1 + s3) * 0.16
      ) * tailAmp;
      avLeadPts[i] = geom.leadY + slope + lWave;
      avTailPts[i] = geom.tailY - slope * 0.65 + tWave;
    }
  }

  function sampleEdgeY(arr, x) {
    var bleed = 64;
    var spanW = avW + bleed * 2;
    var f = clamp01((x + bleed) / spanW) * avWaveSpan;
    var idx = Math.min(avWaveSpan - 1, Math.floor(f));
    return arr[idx] + (arr[idx + 1] - arr[idx]) * (f - idx);
  }

  function drawCachedProp(ctx, p, puff) {
    var sp = avPropSprites[p.key];
    if (!sp) return;
    if (puff && p.depthLayer >= 1) {
      var wSz = 84 * p.baseScale;
      ctx.globalAlpha = 0.42 * p.alpha;
      ctx.drawImage(puff, p.x - avDirection * 18 * p.baseScale - wSz * 0.5, p.y - 14 * p.baseScale - wSz * 0.5, wSz, wSz);
    }
    var sz = 92 * p.baseScale;
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.drawImage(sp, -sz * 0.5, -sz * 0.5, sz, sz);
    ctx.restore();

    if (p.splashAlpha > 0.03 && puff) {
      var spSz = p.splashR * 2.1;
      ctx.globalAlpha = p.splashAlpha * 0.62;
      ctx.drawImage(puff, p.x - spSz * 0.5, p.y - spSz * 0.5, spSz, spSz);
    }
    ctx.globalAlpha = 1;
  }

  function drawCrestBillowPass(ctx, frontOnly, tSec, alphaMul) {
    if (!avBillowSprite || alphaMul <= 0.01) return;
    for (var i = 0; i < avBillowCount; i++) {
      var b = avBillows[i];
      if (b.frontLayer !== frontOnly) continue;
      var bx = b.nx * avW;
      var by = sampleEdgeY(avLeadPts, bx) - b.radius * 0.16 - b.lagOffset + Math.sin(tSec * b.surgeFreq + b.surgePhase) * b.surgeAmp;
      if (by < -b.radius * 1.8 || by > avH + b.radius * 1.8) continue;
      var drawW = b.radius * 2.32 * b.aspectX;
      var drawH = b.radius * 1.80 * b.aspectY;
      ctx.save();
      ctx.globalAlpha = b.alpha * alphaMul;
      ctx.translate(bx, by);
      ctx.rotate(b.rot + Math.sin(tSec * b.vrot * 5 + b.surgePhase) * 0.08);
      if (b.flip < 0) ctx.scale(-1, 1);
      ctx.drawImage(avBillowSprite, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
      ctx.restore();
    }
  }

  function commitAvalancheRouteOnce() {
    if (avRouteCommitted) return;
    avRouteCommitted = true;
    var cb = avOnCover;
    avOnCover = null;
    if (typeof cb === 'function') {
      try { cb(); } catch (err) {
        if (window.console && typeof window.console.error === 'function') window.console.error('Avalanche route commit error:', err);
      }
    }
  }

  function finishAvalanche(commitPending) {
    if (avRafId !== null) {
      window.cancelAnimationFrame(avRafId);
      avRafId = null;
    }
    if (avSafetyTimer !== null) {
      window.clearTimeout(avSafetyTimer);
      avSafetyTimer = null;
    }
    if (commitPending) commitAvalancheRouteOnce();
    else avOnCover = null;

    if (avFrameCount > 0) {
      var avgMs = avFrameSumMs / avFrameCount;
      lastTransitionStats.fps = +(1000 / Math.max(1, avgMs)).toFixed(1);
      lastTransitionStats.avgMs = +avgMs.toFixed(2);
      lastTransitionStats.maxMs = +avFrameMaxMs.toFixed(2);
      lastTransitionStats.frames = avFrameCount;
      lastTransitionStats.slowFrames = avSlowFrames;
      if (avVariant === 'santa-dark' && NS.santaAvalanche) {
        var scCounts = NS.santaAvalanche.getMetricsCount();
        lastTransitionStats.particles = scCounts.total;
        lastTransitionStats.props = scCounts.gifts;
        lastTransitionStats.theme = 'xmas-dark-santa';
        lastTransitionStats.backend = 'canvas2d';
        lastTransitionStats.dpr = avDpr;
        lastTransitionStats.canvasPx = avCanvas ? (avCanvas.width + 'x' + avCanvas.height) : '0x0';
      } else {
        lastTransitionStats.particles = avTheme === 'academic'
          ? (avRearCount + avSpeckleCount + avFgCount + avAcadCount)
          : (avRearCount + avBillowCount + avChunkCount + avClumpCount + avSpeckleCount + avFgCount + avPropCount);
        lastTransitionStats.props = avTheme === 'academic' ? avAcadCount : avPropCount;
        lastTransitionStats.theme = avTheme;
        lastTransitionStats.backend = 'canvas2d';
        lastTransitionStats.dpr = avDpr;
        lastTransitionStats.canvasPx = avCanvas ? (avCanvas.width + 'x' + avCanvas.height) : '0x0';
      }
      lastTransitionStats.tier = S.qualityTier;

      // Adaptive live frame-time governor (step down if sustained slow frames occur)
      if (avFrameCount >= 18 && avSlowFrames / avFrameCount > 0.35) {
        if (S.qualityTier === 'high') S.qualityTier = 'medium';
        else if (S.qualityTier === 'medium') S.qualityTier = 'low';
      }
    }

    if (NS.santaAvalanche && typeof NS.santaAvalanche.clearZoom === 'function') {
      NS.santaAvalanche.clearZoom();
    }
    if (avCtx && avCanvas) {
      avCtx.clearRect(0, 0, avW, avH);
      avCanvas.classList.remove('is-active');
    }
    avState = AV_STATES.IDLE;
    S.avalanchePausesSnow = false;
    if (document.body) document.body.classList.remove(C.AVALANCHE_BUSY_CLASS);

    // Defer ambient snowfall restart & post-avalanche event to the next frame
    // so transition teardown and background loop startup never contend.
    window.requestAnimationFrame(function () {
      if (avState !== AV_STATES.IDLE) return;
      NS.snowfall.syncSnowLoop();
      try {
        window.dispatchEvent(new CustomEvent('zincate:avalanche-end'));
      } catch (e) { /* ignore */ }
    });
  }

  function cancelAvalanche(opts) {
    var shouldCommit = Boolean(opts && opts.commitPending);
    if (avState === AV_STATES.IDLE) {
      if (shouldCommit && avOnCover) commitAvalancheRouteOnce();
      return;
    }
    finishAvalanche(shouldCommit);
  }

  function renderAcademicWaveFrame(ctx, geom, tSec, dt) {
    var i;
    var resAlpha = geom.residualAlpha;
    var mist = acadMistSprite;
    var bandVisible = geom.leadY > -140 && geom.tailY < avH + 140;

    // 1. Soft atmospheric frosted mist ahead & behind the academic wave
    if (mist) {
      for (i = 0; i < avRearCount; i++) {
        var pf = avRearPuffs[i];
        var px = ((pf.nx * avW + tSec * pf.driftSpeed) % (avW + 240) + (avW + 240)) % (avW + 240) - 120;
        var py = (pf.isWake ? sampleEdgeY(avTailPts, px) : sampleEdgeY(avLeadPts, px)) + pf.offsetY;
        var pSize = pf.baseSize * (pf.scaleGrow + geom.windStrength * 0.2);
        if (py < -pSize || py > avH + pSize) continue;
        ctx.globalAlpha = pf.alpha * resAlpha * 0.72;
        ctx.drawImage(mist, px - pSize * 0.5, py - pSize * 0.5, pSize, pSize);
      }
      ctx.globalAlpha = 1;
    }

    // 2. Sculpted frosted academic wave band (1 fill, zero ctx.clip()!)
    if (bandVisible) {
      ctx.beginPath();
      ctx.moveTo(avColX[0], avTailPts[0]);
      for (i = 1; i <= avWaveSpan; i++) ctx.lineTo(avColX[i], avTailPts[i]);
      for (i = avWaveSpan; i >= 0; i--) ctx.lineTo(avColX[i], avLeadPts[i]);
      ctx.closePath();

      var topY = Math.max(-avH, geom.tailY);
      var botY = Math.max(topY + 120, Math.min(avH * 1.4, geom.leadY + 20));
      var g = ctx.createLinearGradient(0, topY, 0, botY);
      if (S.isDark) {
        g.addColorStop(0, '#13273F');
        g.addColorStop(0.22, '#1B3A5C');
        g.addColorStop(0.54, '#244E7A');
        g.addColorStop(0.84, '#183656');
        g.addColorStop(1, '#0F233A');
      } else {
        g.addColorStop(0, '#D4E4F5');
        g.addColorStop(0.20, '#EEF5FC');
        g.addColorStop(0.52, '#FFFFFF');
        g.addColorStop(0.84, '#E0ECF9');
        g.addColorStop(1, '#C6DBF2');
      }
      ctx.fillStyle = g;
      ctx.fill();

      // Subtle internal luminous ribbon curves (no clip needed, strictly bounded)
      var bandH = Math.max(240, geom.leadY - geom.tailY);
      for (var st = 0; st < 3; st++) {
        var syBase = geom.tailY + bandH * AV_STRATA_REL[st];
        if (syBase < -120 || syBase > avH + 120) continue;
        ctx.beginPath();
        for (i = 0; i <= avWaveSpan; i++) {
          var uS = i / avWaveSpan;
          var wy = syBase + Math.sin(uS * AV_STRATA_FREQ[st] + tSec * 3.1 * AV_STRATA_SPEED[st] + avNoiseSeeds[st]) * AV_STRATA_AMP[st];
          if (i === 0) ctx.moveTo(avColX[i], wy); else ctx.lineTo(avColX[i], wy);
        }
        ctx.strokeStyle = S.isDark ? 'rgba(182, 218, 255, 0.24)' : 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    }

    // 3. Tumbling A / 9.0 / 10 / 8.5 tokens distributed across ENTIRE wave (rear, middle, leading)
    for (i = 0; i < avAcadCount; i++) {
      var tk = avAcadTokens[i];
      tk.x += tk.vx * dt;
      if (tk.x < -50) tk.x = avW + 40;
      else if (tk.x > avW + 50) tk.x = -40;
      tk.rot += tk.vrot * dt;
      var bandRef = lerp(geom.tailY, geom.leadY, tk.relBand);
      var hop = Math.sin(tSec * tk.bounceFreq + tk.bouncePhase) * tk.bounceAmp;
      tk.y = bandRef + hop - (avMode === 'reveal' ? 30 : 0);
      if (tk.y < -60 || tk.y > avH + 60) continue;

      var sym = ACAD_SYMBOLS[tk.symIdx % ACAD_SYMBOLS.length];
      var arr = acadSprites[sym];
      var sp = arr ? arr[tk.variant % arr.length] : null;
      if (!sp) continue;
      var sw = 104 * tk.scale, sh = 74 * tk.scale;
      ctx.save();
      ctx.globalAlpha = tk.alpha * resAlpha;
      ctx.translate(tk.x, tk.y);
      ctx.rotate(tk.rot);
      ctx.drawImage(sp, -sw * 0.5, -sh * 0.5, sw, sh);
      ctx.restore();
    }

    // 4. Foreground knowledge motes & speed lines
    for (i = 0; i < avFgCount; i++) {
      var fp = avFgParticles[i];
      fp.x += fp.vx * geom.windStrength * fp.parallax * dt;
      fp.y += fp.vy * (0.45 + geom.windStrength * 0.55) * fp.parallax * dt;
      if (resAlpha > 0.35 && fp.y > avH + 24) {
        fp.y = -20; fp.x = ((fp.x + avW * 0.37) % avW + avW) % avW;
      }
      var fa = fp.alpha * resAlpha;
      if (fa <= 0.01) continue;
      if (fp.kind === 'streak') {
        ctx.globalAlpha = fa * geom.windStrength;
        ctx.strokeStyle = S.isDark ? 'rgba(182, 218, 255, 0.72)' : 'rgba(91, 134, 184, 0.44)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(fp.x, fp.y); ctx.lineTo(fp.x - avDirection * fp.size * 0.4, fp.y - fp.size); ctx.stroke();
      } else if (acadMoteSprite) {
        ctx.globalAlpha = fa;
        ctx.drawImage(acadMoteSprite, fp.x - fp.size * 0.5, fp.y - fp.size * 0.5, fp.size, fp.size);
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderXmasWaveFrame(ctx, geom, tSec, dt) {
    var i;
    var resAlpha = geom.residualAlpha;
    var puff = avPuffSprite;
    var bandVisible = geom.leadY > -140 && geom.tailY < avH + 140;

    // ---------- LAYER 1: REAR POWDER CLOUD (ahead of crest + wake behind tail) ----------
    if (puff) {
      for (i = 0; i < avRearCount; i++) {
        var pf = avRearPuffs[i];
        var px = ((pf.nx * avW + tSec * pf.driftSpeed) % (avW + 240) + (avW + 240)) % (avW + 240) - 120;
        var py = (pf.isWake ? sampleEdgeY(avTailPts, px) : sampleEdgeY(avLeadPts, px)) + pf.offsetY + Math.sin(tSec * pf.swayFreq + pf.swayPhase) * 12;
        var pSize = pf.baseSize * (pf.scaleGrow + geom.windStrength * 0.22);
        if (py < -pSize || py > avH + pSize) continue;
        var pAlpha = pf.alpha * resAlpha * (pf.isWake ? 0.70 : (0.48 + geom.windStrength * 0.34));
        if (pAlpha <= 0.01) continue;
        ctx.globalAlpha = pAlpha;
        ctx.drawImage(puff, px - pSize * 0.5, py - pSize * 0.5, pSize, pSize);
      }
      ctx.globalAlpha = 1;
    }

    // ---------- LAYER 2: MAIN SNOW MASS (NO ctx.clip(), NO hot-loop chunk gradients!) ----------
    if (bandVisible) {
      // Soft depth shadow ahead of leading crest
      ctx.beginPath();
      ctx.moveTo(avColX[0], avLeadPts[0] - 18);
      for (i = 1; i <= avWaveSpan; i++) ctx.lineTo(avColX[i], avLeadPts[i] - 18);
      for (i = avWaveSpan; i >= 0; i--) ctx.lineTo(avColX[i], avLeadPts[i] + 40);
      ctx.closePath();
      ctx.fillStyle = S.isDark ? 'rgba(3, 10, 22, 0.42)' : 'rgba(22, 44, 72, 0.20)';
      ctx.fill();

      // Main packed snow mass polygon
      ctx.beginPath();
      ctx.moveTo(avColX[0], avTailPts[0]);
      for (i = 1; i <= avWaveSpan; i++) ctx.lineTo(avColX[i], avTailPts[i]);
      for (i = avWaveSpan; i >= 0; i--) ctx.lineTo(avColX[i], avLeadPts[i]);
      ctx.closePath();

      var topGradY = Math.max(-avH, geom.tailY);
      var botGradY = Math.max(topGradY + 120, Math.min(avH * 1.4, geom.leadY + 20));
      var bodyGrad = ctx.createLinearGradient(0, topGradY, 0, botGradY);
      if (S.isDark) {
        bodyGrad.addColorStop(0, '#9BBAD8'); bodyGrad.addColorStop(0.14, '#D6E8F8');
        bodyGrad.addColorStop(0.46, '#F2F8FF'); bodyGrad.addColorStop(0.78, '#C4DCF1'); bodyGrad.addColorStop(1, '#789DC2');
      } else {
        bodyGrad.addColorStop(0, '#C2D8EC'); bodyGrad.addColorStop(0.14, '#EFF6FD');
        bodyGrad.addColorStop(0.46, '#FFFFFF'); bodyGrad.addColorStop(0.78, '#DCEAF8'); bodyGrad.addColorStop(1, '#B0CAE3');
      }
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      // 3 smooth undulating internal snow-ridge strokes (zero flat seam, minimal pixel overdraw!)
      var bandH = Math.max(240, geom.leadY - geom.tailY);
      ctx.lineWidth = 52;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = S.isDark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.34)';
      for (var st = 0; st < 3; st++) {
        var syBase = geom.tailY + bandH * AV_STRATA_REL[st];
        if (syBase < -100 || syBase > avH + 100) continue;
        ctx.beginPath();
        for (i = 0; i <= avWaveSpan; i++) {
          var uS = i / avWaveSpan;
          var wy = syBase + Math.sin(uS * AV_STRATA_FREQ[st] + tSec * 3.5 * AV_STRATA_SPEED[st] + avNoiseSeeds[st]) * AV_STRATA_AMP[st];
          if (i === 0) ctx.moveTo(avColX[i], wy); else ctx.lineTo(avColX[i], wy);
        }
        ctx.stroke();
      }

      // Internal smooth powder mist banks (creates deep churning snow volume!)
      if (puff) {
        var innerCount = avW < 640 ? 6 : 11;
        ctx.globalAlpha = S.isDark ? 0.24 : 0.34;
        for (i = 0; i < innerCount; i++) {
          var ix = ((i / innerCount + tSec * 0.055 * avDirection) % 1 + 1) % 1 * (avW + 200) - 100;
          var iy = geom.tailY + bandH * (0.16 + ((i * 0.37) % 0.68));
          if (iy < -160 || iy > avH + 160) continue;
          var iSz = (avW < 640 ? 190 : 300) + (i % 3) * 55;
          ctx.drawImage(puff, ix - iSz * 0.5, iy - iSz * 0.36, iSz, iSz * 0.72);
        }
        ctx.globalAlpha = 1;
      }

      // Background drift speckles (fast plain circles)
      ctx.fillStyle = S.isDark ? '#98BBE0' : '#B4CEE6';
      for (i = 0; i < avSpeckleCount; i++) {
        var sk = avSpeckles[i];
        var skY = geom.tailY + ((sk.ny + tSec * sk.speedY * 0.28) % 1) * bandH;
        if (skY < -14 || skY > avH + 14) continue;
        var skX = ((sk.nx + tSec * sk.speedX) % 1 + 1) % 1 * avW;
        ctx.globalAlpha = sk.alpha;
        ctx.beginPath(); ctx.arc(skX, skY, sk.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Update prop positions ONCE per frame
      for (i = 0; i < avPropCount; i++) {
        var pr = avActiveProps[i];
        var bRef = lerp(geom.tailY, geom.leadY, pr.relBand);
        pr.x += pr.vx * dt;
        if (pr.x < -70) pr.x = avW + 60;
        else if (pr.x > avW + 70) pr.x = -60;
        pr.y = bRef - Math.abs(Math.sin(tSec * pr.bounceFreq + pr.bouncePhase)) * pr.bounceAmp - (avMode === 'reveal' ? 30 : 0);
        pr.rot += pr.vrot * dt;
        var sub = Math.sin(tSec * pr.submergeFreq + pr.submergePhase) > 0.26;
        if (pr.prevSubmerged && !sub && pr.relBand >= 0.78) { pr.splashAlpha = 0.90; pr.splashR = 22; }
        pr.prevSubmerged = sub;
        if (pr.splashAlpha > 0) { pr.splashAlpha = Math.max(0, pr.splashAlpha - dt * 2.5); pr.splashR += dt * 72; }
        avPropDepths[i] = sub ? 1 : 0;
      }

      // DEPTH 0: Background props (rear wake & deep inside snow mass)
      for (i = 0; i < avPropCount; i++) {
        if (avActiveProps[i].depthLayer === 0 && avActiveProps[i].y > -90 && avActiveProps[i].y < avH + 90) {
          drawCachedProp(ctx, avActiveProps[i], puff);
        }
      }

      // Larger detached snow clumps rolling across middle & front of the wave
      if (avClumpSprite) {
        for (i = 0; i < avClumpCount; i++) {
          var cl = avClumps[i];
          cl.x += cl.vx * dt;
          if (cl.x < -60) cl.x = avW + 50;
          else if (cl.x > avW + 60) cl.x = -50;
          cl.rot += cl.vrot * dt;
          var cly = lerp(geom.tailY, geom.leadY, cl.relBand);
          if (cly < -60 || cly > avH + 60) continue;
          ctx.save();
          ctx.globalAlpha = cl.alpha * resAlpha;
          ctx.translate(cl.x, cly);
          ctx.rotate(cl.rot);
          ctx.drawImage(avClumpSprite, -cl.size * 0.5, -cl.size * 0.44, cl.size, cl.size * 0.88);
          ctx.restore();
        }
      }

      // Trailing snow feather puffs revealing new screen cleanly
      if (puff && geom.tailY > -80 && geom.tailY < avH + 80) {
        var skirtCount = avW < 640 ? 10 : 18;
        ctx.globalAlpha = 0.58;
        for (i = 0; i < skirtCount; i++) {
          var sx = (i / (skirtCount - 1)) * avW + Math.sin(tSec * 3.0 + i * 1.7) * 12;
          var sy = sampleEdgeY(avTailPts, sx) - 8;
          var sSz = (avW < 640 ? 64 : 92) + Math.sin(i * 2.4 + tSec * 2) * 14;
          ctx.drawImage(puff, sx - sSz * 0.5, sy - sSz * 0.5, sSz, sSz);
        }
        ctx.globalAlpha = 1;
      }
    }

    // ---------- LAYER 3A: BACK CREST BILLOWS ----------
    if (bandVisible) drawCrestBillowPass(ctx, false, tSec, resAlpha);

    // DEPTH 1 (midground & submerged crest props)
    for (i = 0; i < avPropCount; i++) {
      if (avActiveProps[i].depthLayer === 1 && avPropDepths[i] === 1 && avActiveProps[i].y > -90 && avActiveProps[i].y < avH + 90) {
        drawCachedProp(ctx, avActiveProps[i], puff);
      }
    }

    // ---------- LAYER 3B: FRONT CREST BILLOWS (buries submerged crest props naturally) ----------
    if (bandVisible) drawCrestBillowPass(ctx, true, tSec, resAlpha);

    // DEPTH 1 (breaching & middle-mass props) + DEPTH 2 (foreground hero props)
    for (i = 0; i < avPropCount; i++) {
      var prFg = avActiveProps[i];
      if (((prFg.depthLayer === 1 && avPropDepths[i] === 0) || prFg.depthLayer === 2) && prFg.y > -90 && prFg.y < avH + 90) {
        drawCachedProp(ctx, prFg, puff);
      }
    }

    // Cached organic snow clods (edge + middle mass + tail — zero per-frame gradients!)
    if (avChunkSprites.length === 4) {
      for (i = 0; i < avChunkCount; i++) {
        var ch = avChunks[i];
        ch.x += ch.vx * dt;
        if (ch.x < -30) ch.x = avW + 25;
        else if (ch.x > avW + 30) ch.x = -25;
        ch.rot += ch.vrot * dt;
        var anchor = ch.zone === 1
          ? lerp(geom.tailY, geom.leadY, ch.relBand)
          : (ch.zone === 2 ? sampleEdgeY(avTailPts, ch.x) : sampleEdgeY(avLeadPts, ch.x));
        var cy = anchor + ch.offsetFromEdge + Math.sin(tSec * 4.4 + ch.bouncePhase) * ch.bounceAmp;
        if (cy < -34 || cy > avH + 34) continue;
        ctx.save();
        ctx.globalAlpha = ch.alpha * resAlpha;
        ctx.translate(ch.x, cy);
        ctx.rotate(ch.rot);
        ctx.drawImage(avChunkSprites[ch.spriteIdx], -ch.size * 0.5, -ch.size * 0.5, ch.size, ch.size);
        ctx.restore();
      }
    }

    // ---------- LAYER 5: FOREGROUND POWDER, WIND STREAKS & ICE CRYSTALS ----------
    for (i = 0; i < avFgCount; i++) {
      var fp = avFgParticles[i];
      fp.x += fp.vx * geom.windStrength * fp.parallax * dt;
      fp.y += fp.vy * (0.42 + geom.windStrength * 0.58) * fp.parallax * dt;
      if (resAlpha > 0.35 && fp.y > avH + 28) {
        fp.y = -20 - (i % 7) * 14;
        fp.x = ((fp.x + avW * 0.37) % avW + avW) % avW;
      }
      if (fp.x < -30) fp.x = avW + 24;
      else if (fp.x > avW + 30) fp.x = -24;

      var fAlpha = fp.alpha * resAlpha;
      if (fAlpha <= 0.01) continue;
      if (fp.kind === 'glint' && avGlintSprite) {
        ctx.globalAlpha = fAlpha * (0.62 + 0.38 * Math.sin(tSec * fp.twinkleFreq + fp.twinklePhase));
        ctx.drawImage(avGlintSprite, fp.x - fp.size * 0.5, fp.y - fp.size * 0.5, fp.size, fp.size);
      } else if (fp.kind === 'streak') {
        ctx.globalAlpha = fAlpha * geom.windStrength;
        ctx.strokeStyle = S.isDark ? 'rgba(232,244,255,0.85)' : 'rgba(255,255,255,0.92)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(fp.x, fp.y); ctx.lineTo(fp.x - avDirection * fp.size * 0.42, fp.y - fp.size); ctx.stroke();
      } else {
        ctx.globalAlpha = fAlpha;
        ctx.fillStyle = S.isDark ? '#F0F7FF' : '#FFFFFF';
        ctx.beginPath(); ctx.arc(fp.x, fp.y, fp.size, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderAvalancheFrame(ts) {
    avRafId = null;
    if (avState === AV_STATES.IDLE) return;
    try {
      if (isPrinting() || isReducedMotionActive() || getEffectTheme() === 'none' || document.visibilityState === 'hidden') {
        finishAvalanche(true);
        return;
      }
      var rawDtMs = ts - avLastTs;
      avLastTs = ts;
      var stepMs = avFrameCount === 0 ? 0 : Math.min(48, Math.max(4, rawDtMs));
      avElapsed += stepMs;
      var elapsed = avElapsed;
      var dt = Math.min(0.05, Math.max(0.001, (stepMs > 0 ? stepMs : 16.67) / 1000));
      var tSec = elapsed * 0.001;

      if (avFrameCount > 0 && rawDtMs > 0) {
        avFrameSumMs += rawDtMs;
        if (rawDtMs > avFrameMaxMs) avFrameMaxMs = rawDtMs;
        if (rawDtMs > 24) avSlowFrames++;
      }
      avFrameCount++;

      if (elapsed >= avTotalDur) {
        finishAvalanche(true);
        return;
      }

      if (avVariant === 'santa-dark' && NS.santaAvalanche) {
        avState = NS.santaAvalanche.getStateAt(elapsed, avMode);
        if (avMode === 'full' && !avRouteCommitted && elapsed >= NS.santaAvalanche.getRouteCommitMs()) {
          commitAvalancheRouteOnce();
        }
        avCtx.clearRect(0, 0, avW, avH);
        NS.santaAvalanche.render(avCtx, elapsed, avTotalDur, dt);
      } else {
        var geom = computeBandGeometry(elapsed, avTotalDur);
        avState = geom.state;

        if (avMode === 'full' && !avRouteCommitted && elapsed >= avTotalDur * 0.48) {
          commitAvalancheRouteOnce();
        }

        evalWaveEdges(geom, tSec);
        var ctx = avCtx;
        ctx.clearRect(0, 0, avW, avH);

        if (avTheme === 'academic') {
          ensureAcademicSprites();
          renderAcademicWaveFrame(ctx, geom, tSec, dt);
        } else {
          ensureXmasSprites();
          renderXmasWaveFrame(ctx, geom, tSec, dt);
        }
      }

      avRafId = window.requestAnimationFrame(renderAvalancheFrame);
    } catch (err) {
      if (window.console && typeof window.console.error === 'function') window.console.error('Avalanche animation error:', err);
      finishAvalanche(true);
    }
  }

  function startAvalancheCore(modeName, direction, onCover) {
    try {
      readThemeMode();
      avTheme = getEffectTheme();
      if (avTheme === 'none') {
        if (onCover) onCover();
        return false;
      }
      avVariant = avTheme === 'academic'
        ? 'academic'
        : (S.isDark && NS.santaAvalanche ? 'santa-dark' : 'snow-light');

      ensureAvalancheCanvas();
      resizeAvalancheCanvas();

      // Pause background snowfall IMMEDIATELY so two rAF loops never compete during transition!
      if (modeName === 'full') {
        S.avalanchePausesSnow = true;
        NS.snowfall.stopSnow();
      }

      avMode = modeName;
      avDirection = direction === 'reverse' ? -1 : 1;
      avRouteCommitted = modeName === 'reveal';
      avPrevSnowResumed = modeName === 'reveal';
      avOnCover = modeName === 'reveal' ? null : onCover;
      avSeed = (avSeed * 1664525 + 1013904223) >>> 0;

      if (avVariant === 'santa-dark' && NS.santaAvalanche) {
        NS.santaAvalanche.ensureSprites();
        avTotalDur = NS.santaAvalanche.getDuration(modeName);
        NS.santaAvalanche.reset(avW, avH, modeName, avDirection, createRng(avSeed ^ Math.floor(performance.now())));
      } else {
        if (avTheme === 'academic') ensureAcademicSprites();
        else ensureXmasSprites();
        avTotalDur = modeName === 'reveal' ? 700 : (avDirection === -1 ? 1360 : 1480);
        resetAvalanchePools(createRng(avSeed ^ Math.floor(performance.now())));
      }

      avFrameCount = 0;
      avSlowFrames = 0;
      avFrameSumMs = 0;
      avFrameMaxMs = 0;
      avElapsed = 0;

      avState = modeName === 'reveal' ? AV_STATES.RELEASING : AV_STATES.COLLAPSING;
      if (document.body && modeName === 'full') document.body.classList.add(C.AVALANCHE_BUSY_CLASS);
      avCanvas.classList.add('is-active');
      avStartTs = performance.now();
      avLastTs = avStartTs;
      if (avSafetyTimer !== null) window.clearTimeout(avSafetyTimer);
      avSafetyTimer = window.setTimeout(function () {
        avSafetyTimer = null;
        if (avState !== AV_STATES.IDLE) finishAvalanche(true);
      }, avTotalDur + 600);
      avRafId = window.requestAnimationFrame(renderAvalancheFrame);
      return true;
    } catch (err) {
      if (window.console && typeof window.console.error === 'function') window.console.error('Avalanche start error:', err);
      finishAvalanche(true);
      return false;
    }
  }

  function runAvalancheTransition(opts) {
    var options = opts || {};
    var onCover = typeof options.onCover === 'function' ? options.onCover : null;
    if (!canRunAvalanche()) { if (onCover) onCover(); return false; }
    if (isAvalancheBusy()) return false;
    return startAvalancheCore('full', options.direction, onCover);
  }

  function runAvalancheReveal(opts) {
    var options = opts || {};
    if (!canRunAvalanche() || isAvalancheBusy()) return false;
    return startAvalancheCore('reveal', options.direction, null);
  }


  function destroy() {
    cancelAvalanche({ commitPending: false });
    if (avSafetyTimer !== null) {
      window.clearTimeout(avSafetyTimer);
      avSafetyTimer = null;
    }
    if (avCanvas && avCanvas.parentNode) avCanvas.parentNode.removeChild(avCanvas);
    avCanvas = null;
    avCtx = null;
    avWarmupScheduled = false;
  }

  window.Zincate.register('Effects.seasonal.avalanche', {
    canRunAvalanche,
    isAvalancheBusy,
    getAvalancheState,
    scheduleSpriteWarmup,
    resizeAvalancheCanvas,
    runAvalancheTransition,
    runAvalancheReveal,
    cancelAvalanche,
    destroy,
    getPerfMetrics: function () { return lastTransitionStats; },
    getAcademicSprites: function () {
      ensureAcademicSprites();
      return { sprites: acadSprites, mote: acadMoteSprite, mist: acadMistSprite };
    },
    hasCanvas: function () { return Boolean(avCanvas); }
  });

})();
