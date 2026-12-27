/* ==========================================================================
   Zincate Atmosphere — Conservatory Glass Droplets & Optical Refraction (v2)
   Classic Script + IIFE (zero ES modules, zero innerHTML, zero npm deps).
   No internal RAF loop — driven strictly by atmo-canvas.js single scheduler.

   Strictly scoped to the Hero Conservatory Glass plane:
     - 16 prerendered organic water-dome & gravity-sagged meniscus overlays
       (transparent centers so optical lens refraction reads cleanly).
     - High-contrast analytical conservatory backdrop buffer (280x84, 100%
       file://-safe, zero SVG taint) + inverted-Y lens buffer so foreground
       droplets visibly refract inverted sky (bright bottom) & foliage (dark top).
     - Stratified grid-jitter placement + 2 focal depths (micro-beads vs sharp
       optical water lenses) + subtle glass condensation vignette.
     - O(1) amortized spatial-cell coalescence conserving droplet area.
     - Stick–slide (sawtooth) gravity rivulets with glossy dual-meniscus wet
       trails and fading residual micro-beads.
     - Subtle diagonal conservatory glass sheen ribbon.
   ========================================================================== */
(function (global) {
  'use strict';

  var TWO_PI = Math.PI * 2;
  var TRAIL_LEN = 26;
  var GRID_COLS = 11;
  var GRID_ROWS = 5;
  var GRID_TOTAL = GRID_COLS * GRID_ROWS;
  var BACKDROP_W = 280;
  var BACKDROP_H = 84;

  function makeRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  var rng = makeRng(91847);

  function makeOffscreen(w, h) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  /* ----------------------------------------------------------------------
     16 PRERENDERED ORGANIC WATER-DOME & MENISCUS SPRITES
     Stationary drops are natural flattened domes (NOT pointy cartoon teardrops);
     only heavy sliding/sagged drops develop a gentle upper waist.
     Classes: 0..4 micro-beads, 5..10 clinging organic domes, 11..15 heavy sagged
     ---------------------------------------------------------------------- */
  var spriteVariants = null;

  function traceNaturalDrop(cx, mx, my, rx, ry, asym, sag, squish) {
    var lBulge = rx * (1 - asym * 0.14);
    var rBulge = rx * (1 + asym * 0.14);
    var topY = my - ry * (0.94 + sag * 0.24);
    var botY = my + ry * (0.96 - squish * 0.06);
    var topCtrlX = mx + asym * rx * 0.12;
    var upperW = 0.64 - sag * 0.20;
    var lowerW = 1.02 + squish * 0.06;

    cx.beginPath();
    cx.moveTo(topCtrlX, topY);
    cx.bezierCurveTo(
      mx + rBulge * upperW, topY + ry * (0.08 + sag * 0.24),
      mx + rBulge * lowerW, my + ry * (0.48 + squish * 0.12),
      mx, botY
    );
    cx.bezierCurveTo(
      mx - lBulge * lowerW, my + ry * (0.48 + squish * 0.12),
      mx - lBulge * upperW, topY + ry * (0.08 + sag * 0.24),
      topCtrlX, topY
    );
    cx.closePath();
  }

  function buildDropVariant(size, asym, sag, squish, specAngle, specShift, causticAlpha, isLensOverlay) {
    var w = size;
    var h = Math.round(size * (1.04 + sag * 0.16));
    var c = makeOffscreen(w, h);
    var cx = c.getContext('2d');
    var mx = w * 0.5;
    var my = h * 0.48;
    var rx = w * 0.30;
    var ry = h * (0.30 + sag * 0.02);

    // 1. Transmitted caustic light pool cast onto glass directly beneath the drop
    var cPoolX = mx + rx * 0.08;
    var cPoolY = my + ry * 0.96;
    var cPool = cx.createRadialGradient(cPoolX, cPoolY, rx * 0.05, cPoolX, cPoolY, rx * 0.92);
    cPool.addColorStop(0, 'rgba(248, 255, 255, ' + (isLensOverlay ? (causticAlpha * 0.52).toFixed(2) : (causticAlpha * 0.36).toFixed(2)) + ')');
    cPool.addColorStop(0.55, 'rgba(226, 246, 246, ' + (causticAlpha * 0.18).toFixed(2) + ')');
    cPool.addColorStop(1, 'rgba(226, 246, 246, 0)');
    cx.fillStyle = cPool;
    cx.beginPath();
    cx.ellipse(cPoolX, cPoolY, rx * 0.88, ry * 0.42, 0, 0, TWO_PI);
    cx.fill();

    // 2. Subtle offset contact shadow beneath lower-right edge
    var shX = mx + rx * 0.14 + asym * rx * 0.08;
    var shY = my + ry * 0.52;
    var shGrad = cx.createRadialGradient(shX, shY, rx * 0.12, shX, shY, rx * 1.06);
    shGrad.addColorStop(0, isLensOverlay ? 'rgba(10, 32, 38, 0.36)' : 'rgba(12, 36, 42, 0.38)');
    shGrad.addColorStop(0.62, 'rgba(10, 32, 38, 0.15)');
    shGrad.addColorStop(1, 'rgba(12, 34, 40, 0)');
    cx.fillStyle = shGrad;
    cx.beginPath();
    cx.ellipse(shX, shY, rx * 0.96, ry * 0.54, 0, 0, TWO_PI);
    cx.fill();

    // 3. Water body optical Fresnel shading (crystal-clear center for lens overlay!)
    var bodyGrad = cx.createLinearGradient(mx, my - ry * 1.0, mx, my + ry * 0.96);
    if (isLensOverlay) {
      bodyGrad.addColorStop(0, 'rgba(14, 42, 50, 0.30)');
      bodyGrad.addColorStop(0.24, 'rgba(28, 66, 74, 0.05)');
      bodyGrad.addColorStop(0.66, 'rgba(226, 246, 246, 0.06)');
      bodyGrad.addColorStop(0.90, 'rgba(246, 255, 255, 0.44)');
      bodyGrad.addColorStop(1, 'rgba(255, 255, 255, 0.68)');
    } else {
      bodyGrad.addColorStop(0, 'rgba(20, 52, 60, 0.42)');
      bodyGrad.addColorStop(0.32, 'rgba(116, 162, 168, 0.14)');
      bodyGrad.addColorStop(0.72, 'rgba(218, 240, 240, 0.24)');
      bodyGrad.addColorStop(1, 'rgba(248, 255, 255, 0.78)');
    }
    traceNaturalDrop(cx, mx, my, rx, ry, asym, sag, squish);
    cx.fillStyle = bodyGrad;
    cx.fill();

    // 4. Internal inverted-lens crescent & upper dark meniscus clipped inside drop
    cx.save();
    traceNaturalDrop(cx, mx, my, rx, ry, asym, sag, squish);
    cx.clip();

    // Bright internal bottom focus crescent (characteristic of spherical water refraction)
    var cGrad = cx.createRadialGradient(
      mx - asym * rx * 0.12, my + ry * 0.66, rx * 0.04,
      mx, my + ry * 0.60, rx * 0.78
    );
    cGrad.addColorStop(0, 'rgba(255, 255, 255, ' + (isLensOverlay ? (causticAlpha * 0.74).toFixed(2) : causticAlpha.toFixed(2)) + ')');
    cGrad.addColorStop(0.48, 'rgba(226, 250, 248, ' + (causticAlpha * 0.34).toFixed(2) + ')');
    cGrad.addColorStop(1, 'rgba(226, 250, 248, 0)');
    cx.fillStyle = cGrad;
    cx.fillRect(0, 0, w, h);

    // Dark upper-rim Fresnel meniscus
    var mGrad = cx.createRadialGradient(
      mx + specShift * rx * 0.22, my - ry * 0.68, rx * 0.06,
      mx, my - ry * 0.48, rx * 0.88
    );
    mGrad.addColorStop(0, isLensOverlay ? 'rgba(10, 36, 44, 0.52)' : 'rgba(14, 42, 50, 0.56)');
    mGrad.addColorStop(1, 'rgba(12, 38, 46, 0)');
    cx.fillStyle = mGrad;
    cx.fillRect(0, 0, w, h);
    cx.restore();

    // 5. Hairline Fresnel rim (delicate, NOT a heavy cartoon outline!)
    traceNaturalDrop(cx, mx, my, rx, ry, asym, sag, squish);
    cx.strokeStyle = isLensOverlay ? 'rgba(22, 58, 66, 0.48)' : 'rgba(26, 64, 72, 0.52)';
    cx.lineWidth = Math.max(0.65, w * 0.017);
    cx.stroke();

    // Crisp bright lower internal rim arc
    cx.strokeStyle = 'rgba(252, 255, 255, 0.78)';
    cx.lineWidth = Math.max(0.55, w * 0.014);
    cx.beginPath();
    cx.arc(mx, my + ry * 0.16, rx * 0.72, Math.PI * 0.20, Math.PI * 0.80);
    cx.stroke();

    // 6. Sharp off-axis specular window highlight + tiny secondary pin-glint
    var spX = mx - rx * (0.30 + specShift * 0.16);
    var spY = my - ry * (0.28 - Math.abs(specShift) * 0.10);
    cx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    cx.beginPath();
    cx.ellipse(spX, spY, rx * 0.21, ry * 0.12, specAngle, 0, TWO_PI);
    cx.fill();

    cx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    cx.beginPath();
    cx.arc(mx + rx * (0.14 - specShift * 0.12), my + ry * 0.24, Math.max(0.55, rx * 0.065), 0, TWO_PI);
    cx.fill();

    return { canvas: c, w: w, h: h, asym: asym, sag: sag, squish: squish };
  }

  function ensureSprites() {
    if (spriteVariants) return spriteVariants;
    var configs = [
      // Micro condensation beads (0..4) — rounded organic beads
      { sz: 18, asym: -0.18, sag: 0.00, sq: 0.12, ang: -0.42, sh: 0.22, ca: 0.76 },
      { sz: 20, asym: 0.24, sag: 0.02, sq: 0.04, ang: -0.64, sh: -0.14, ca: 0.80 },
      { sz: 18, asym: -0.08, sag: 0.04, sq: 0.18, ang: -0.34, sh: 0.34, ca: 0.74 },
      { sz: 22, asym: 0.32, sag: 0.01, sq: 0.08, ang: -0.56, sh: 0.06, ca: 0.84 },
      { sz: 20, asym: -0.28, sag: 0.03, sq: 0.15, ang: -0.48, sh: -0.22, ca: 0.78 },
      // Clinging organic water-lens domes (5..10) — subtly flattened & varied
      { sz: 34, asym: -0.42, sag: 0.10, sq: 0.18, ang: -0.50, sh: 0.18, ca: 0.88 },
      { sz: 36, asym: 0.48, sag: 0.14, sq: 0.08, ang: -0.70, sh: -0.20, ca: 0.90 },
      { sz: 32, asym: -0.26, sag: 0.18, sq: 0.22, ang: -0.38, sh: 0.30, ca: 0.86 },
      { sz: 38, asym: 0.36, sag: 0.08, sq: 0.14, ang: -0.58, sh: -0.08, ca: 0.92 },
      { sz: 36, asym: -0.50, sag: 0.16, sq: 0.06, ang: -0.46, sh: 0.24, ca: 0.89 },
      { sz: 34, asym: 0.22, sag: 0.12, sq: 0.24, ang: -0.62, sh: -0.16, ca: 0.87 },
      // Heavy gravity-sagged & sliding drops (11..15)
      { sz: 46, asym: -0.36, sag: 0.44, sq: 0.04, ang: -0.54, sh: 0.16, ca: 0.94 },
      { sz: 48, asym: 0.42, sag: 0.54, sq: 0.02, ang: -0.66, sh: -0.18, ca: 0.94 },
      { sz: 44, asym: 0.18, sag: 0.62, sq: 0.00, ang: -0.42, sh: 0.26, ca: 0.95 },
      { sz: 50, asym: -0.48, sag: 0.38, sq: 0.06, ang: -0.60, sh: -0.22, ca: 0.96 },
      { sz: 46, asym: 0.30, sag: 0.48, sq: 0.03, ang: -0.50, sh: 0.10, ca: 0.93 }
    ];
    var solid = new Array(configs.length);
    var lens = new Array(configs.length);
    for (var i = 0; i < configs.length; i++) {
      var cf = configs[i];
      solid[i] = buildDropVariant(cf.sz, cf.asym, cf.sag, cf.sq, cf.ang, cf.sh, cf.ca, false);
      lens[i] = buildDropVariant(cf.sz, cf.asym, cf.sag, cf.sq, cf.ang, cf.sh, cf.ca, true);
    }
    spriteVariants = { solid: solid, lens: lens };
    return spriteVariants;
  }

  /* ----------------------------------------------------------------------
     HIGH-CONTRAST ANALYTICAL CONSERVATORY BACKDROP BUFFER (100% file://-safe)
     Encodes bright overcast sky, dark glass arch mullion, misty ridges, deep
     emerald botanicals & warm lantern glow so inverted refraction inside each
     foreground drop creates unmistakable 3D water-lens optics.
     ---------------------------------------------------------------------- */
  var backdropCanvas = null;
  var backdropInvCanvas = null;
  var backdropModeKey = '';

  function ensureBackdrop(isDesktop) {
    var key = isDesktop ? 'desk' : 'mob';
    if (backdropCanvas && backdropInvCanvas && backdropModeKey === key) return;
    backdropModeKey = key;
    if (!backdropCanvas) backdropCanvas = makeOffscreen(BACKDROP_W, BACKDROP_H);
    if (!backdropInvCanvas) backdropInvCanvas = makeOffscreen(BACKDROP_W, BACKDROP_H);

    var bx = backdropCanvas.getContext('2d');
    var w = BACKDROP_W;
    var h = BACKDROP_H;

    // 1. Luminous overcast sky top-to-mid
    var skyG = bx.createLinearGradient(0, 0, 0, h);
    skyG.addColorStop(0, '#6a909b');
    skyG.addColorStop(0.36, '#b8d0d2');
    skyG.addColorStop(0.68, '#eaf3f2');
    skyG.addColorStop(1, '#c8dcdc');
    bx.fillStyle = skyG;
    bx.fillRect(0, 0, w, h);

    // 2. Bright overcast cloud break bloom (refracts as luminous lower meniscus inside drops)
    var bloomX = isDesktop ? w * 0.72 : w * 0.56;
    var bloom = bx.createRadialGradient(bloomX, h * 0.16, 2, bloomX, h * 0.16, w * 0.44);
    bloom.addColorStop(0, 'rgba(255, 255, 255, 0.94)');
    bloom.addColorStop(0.50, 'rgba(232, 245, 244, 0.44)');
    bloom.addColorStop(1, 'rgba(220, 234, 232, 0)');
    bx.fillStyle = bloom;
    bx.fillRect(0, 0, w, h);

    // 3. Distant misty hill silhouettes
    bx.fillStyle = '#75999b';
    bx.beginPath();
    bx.moveTo(0, h * 0.54);
    bx.bezierCurveTo(w * 0.25, h * 0.42, w * 0.52, h * 0.50, w * 0.76, h * 0.34);
    bx.bezierCurveTo(w * 0.88, h * 0.28, w * 0.94, h * 0.40, w, h * 0.42);
    bx.lineTo(w, h); bx.lineTo(0, h); bx.closePath();
    bx.fill();

    bx.fillStyle = '#426b6a';
    bx.beginPath();
    bx.moveTo(0, h * 0.66);
    bx.bezierCurveTo(w * 0.22, h * 0.52, w * 0.46, h * 0.64, w * 0.70, h * 0.50);
    bx.bezierCurveTo(w * 0.86, h * 0.40, w * 0.95, h * 0.54, w, h * 0.56);
    bx.lineTo(w, h); bx.lineTo(0, h); bx.closePath();
    bx.fill();

    // 4. Deep emerald botanical foliage & conservatory steel arch bar (creates rich dark top inside inverted lens!)
    bx.fillStyle = '#1b473e';
    bx.beginPath();
    bx.arc(w * (isDesktop ? 0.58 : 0.30), h * 0.76, h * 0.28, 0, TWO_PI);
    bx.arc(w * (isDesktop ? 0.74 : 0.62), h * 0.74, h * 0.32, 0, TWO_PI);
    bx.arc(w * (isDesktop ? 0.89 : 0.88), h * 0.80, h * 0.26, 0, TWO_PI);
    bx.fill();

    // Dark conservatory arch bar silhouette for crisp optical refraction distortion
    bx.strokeStyle = 'rgba(24, 52, 54, 0.72)';
    bx.lineWidth = 2.6;
    bx.beginPath();
    bx.moveTo(w * (isDesktop ? 0.40 : 0.0), h * 0.04);
    bx.quadraticCurveTo(w * 0.78, h * 0.08, w * 0.98, h * 0.44);
    bx.stroke();

    // 5. Warm lantern golden glint in lower-right for subtle amber optical pop
    var warmG = bx.createRadialGradient(w * 0.87, h * 0.74, 1, w * 0.87, h * 0.74, w * 0.16);
    warmG.addColorStop(0, 'rgba(250, 212, 132, 0.78)');
    warmG.addColorStop(0.55, 'rgba(242, 196, 114, 0.28)');
    warmG.addColorStop(1, 'rgba(246, 206, 130, 0)');
    bx.fillStyle = warmG;
    bx.fillRect(0, 0, w, h);

    // 6. Inverted-Y refraction lookup buffer (real spherical lens optical inversion!)
    var ix = backdropInvCanvas.getContext('2d');
    ix.save();
    ix.translate(0, h);
    ix.scale(1, -1);
    ix.drawImage(backdropCanvas, 0, 0);
    ix.restore();
  }

  /* ----------------------------------------------------------------------
     CONSERVATORY ARCH GEOMETRY HELPER
     Keeps droplets naturally clinging below the main roof arch curve and
     within the conservatory glass pane (never floating above the steel roof).
     ---------------------------------------------------------------------- */
  function getArchYAtNormX(nx, isDesktop, h) {
    // Mirrors atmo-scenes.js ARCH_P0..P3 in normalized canvas coords
    var t;
    if (isDesktop) {
      if (nx <= 0.41) return h * 0.02;
      t = Math.max(0, Math.min(1, (nx - 0.41) / 0.56));
    } else {
      t = Math.max(0, Math.min(1, nx * 0.96));
    }
    var archNormY = -0.02 + 0.04 * t + 0.36 * t * t * t;
    return Math.max(h * 0.03, archNormY * h + 10);
  }

  /* ----------------------------------------------------------------------
     POOL CREATION & STRATIFIED GRID-JITTER SEEDING
     ---------------------------------------------------------------------- */
  function createGlassPool(maxDrops, maxTrickles) {
    var i;
    var drops = new Array(maxDrops);
    for (i = 0; i < maxDrops; i++) {
      drops[i] = {
        active: false, x: 0, y: 0, r: 2.0, maxR: 6.0, grow: 0.25,
        alpha: 0, phase: 0, variantIdx: 0, depth: 1,
        elongation: 1.0, respawnDelay: 0, cellIdx: -1
      };
    }
    var trickles = new Array(maxTrickles);
    for (i = 0; i < maxTrickles; i++) {
      trickles[i] = {
        active: false, x: 0, y: 0, vy: 0, maxVy: 112, r: 4.8,
        phase: 0, pauseT: 0, burstT: 0.4, maxY: 260, life: 0,
        variantIdx: 11, wobbleAmp: 11,
        head: 0, count: 0, sampleAcc: 0,
        trailX: new Float32Array(TRAIL_LEN),
        trailY: new Float32Array(TRAIL_LEN),
        trailW: new Float32Array(TRAIL_LEN),
        trailA: new Float32Array(TRAIL_LEN),
        beadR: new Float32Array(TRAIL_LEN)
      };
    }
    return {
      w: 1232,
      h: 356,
      cDrops: 0,
      cTrickles: 0,
      drops: drops,
      trickles: trickles,
      cellHead: new Int32Array(GRID_TOTAL),
      nextInCell: new Int32Array(maxDrops),
      zoneX0: 492,
      zoneX1: 1188,
      zoneY0: 14,
      zoneY1: 248,
      isDesktop: true
    };
  }

  function updateZoneBounds(pool, isDesktop) {
    var w = pool.w;
    var h = pool.h;
    pool.isDesktop = Boolean(isDesktop);
    if (isDesktop) {
      pool.zoneX0 = w * 0.42;
      pool.zoneX1 = w * 0.945;
    } else {
      pool.zoneX0 = w * 0.04;
      pool.zoneX1 = w * 0.94;
    }
    pool.zoneY0 = h * 0.05;
    pool.zoneY1 = h * 0.70;
  }

  function placeDropInCell(d, pool, cellIdx, initial) {
    var col = cellIdx % GRID_COLS;
    var row = Math.floor(cellIdx / GRID_COLS);
    var zw = Math.max(10, pool.zoneX1 - pool.zoneX0);
    var zh = Math.max(10, pool.zoneY1 - pool.zoneY0);
    var cellW = zw / GRID_COLS;
    var cellH = zh / GRID_ROWS;

    d.x = pool.zoneX0 + (col + 0.14 + rng() * 0.72) * cellW;
    var archMinY = getArchYAtNormX(d.x / Math.max(1, pool.w), pool.isDesktop, pool.h);
    var rawY = pool.zoneY0 + (row + 0.14 + rng() * 0.72) * cellH;
    d.y = Math.max(archMinY + 6, Math.min(pool.zoneY1, rawY));

    d.cellIdx = cellIdx;
    d.phase = rng() * TWO_PI;
    d.respawnDelay = 0;
    d.active = true;

    // Natural spatial density: more fine mist beads near glass edges, balanced lens drops mid-pane
    var edgeBias = Math.abs((col / GRID_COLS) - 0.5) * 0.45 + (1 - row / GRID_ROWS) * 0.30;
    var depthRoll = rng();
    if (depthRoll < 0.46) {
      // Depth 0: delicate misty micro-beads clinging on glass film
      d.depth = 0;
      d.variantIdx = Math.floor(rng() * 5);
      d.maxR = 1.45 + rng() * 1.45;
      d.r = initial ? (d.maxR * (0.55 + rng() * 0.42)) : (d.maxR * 0.34);
      d.grow = 0.045 + rng() * 0.075;
      d.alpha = initial ? (0.44 + rng() * 0.24) : 0.08;
      d.elongation = 1.0 + rng() * 0.05;
    } else {
      // Depth 1: sharp foreground optical water-lens droplets
      d.depth = 1;
      var heavyRoll = rng() + edgeBias * 0.22;
      if (heavyRoll < 0.64) {
        d.variantIdx = 5 + Math.floor(rng() * 6);
        d.maxR = 3.8 + rng() * 2.1;
      } else {
        d.variantIdx = 11 + Math.floor(rng() * 5);
        d.maxR = 5.6 + rng() * 2.5;
      }
      d.r = initial ? (d.maxR * (0.48 + rng() * 0.44)) : (d.maxR * 0.26);
      d.grow = 0.14 + rng() * 0.22;
      d.alpha = initial ? (0.80 + rng() * 0.18) : 0.12;
      d.elongation = 1.0 + (d.r / d.maxR) * 0.16;
    }
  }

  function spawnTrickle(pool, x, y, maxY, startR) {
    for (var i = 0; i < pool.cTrickles; i++) {
      var tr = pool.trickles[i];
      if (tr.active) continue;
      var archMinY = getArchYAtNormX(x / Math.max(1, pool.w), pool.isDesktop, pool.h);
      tr.active = true;
      tr.x = x;
      tr.y = Math.max(archMinY + 8, y);
      tr.r = Math.max(4.2, Math.min(7.4, startR || (4.8 + rng() * 1.8)));
      tr.maxVy = 72 + rng() * 88;
      tr.vy = tr.maxVy * 0.30;
      tr.phase = rng() * TWO_PI;
      tr.pauseT = 0.08 + rng() * 0.14;
      tr.burstT = 0.26 + rng() * 0.54;
      tr.maxY = Math.min(pool.h * 0.74, maxY || (pool.h * 0.73));
      tr.life = 0;
      tr.variantIdx = 11 + Math.floor(rng() * 5);
      tr.wobbleAmp = 7 + rng() * 12;
      tr.head = 0;
      tr.count = 0;
      tr.sampleAcc = 0;
      return tr;
    }
    return null;
  }

  function preseedTrickles(pool, isDesktop) {
    var count = Math.min(pool.cTrickles, isDesktop ? 4 : 3);
    var w = pool.w;
    var h = pool.h;
    var x0 = pool.zoneX0 + (pool.zoneX1 - pool.zoneX0) * 0.08;
    var span = (pool.zoneX1 - pool.zoneX0) * 0.80;
    for (var i = 0; i < count; i++) {
      var x = x0 + (i / Math.max(1, count)) * span + rng() * (w * 0.03);
      var archMinY = getArchYAtNormX(x / Math.max(1, w), isDesktop, h);
      var startY = Math.max(archMinY + 34, h * (0.24 + rng() * 0.28));
      var tr = spawnTrickle(pool, x, startY, h * 0.73, 4.9 + rng() * 1.8);
      if (tr) {
        var preSteps = 10;
        for (var k = preSteps; k >= 1; k--) {
          var py = startY - k * 9.2;
          if (py < archMinY + 4) continue;
          var px = x + Math.sin(py * 0.048 + tr.phase) * 4.4;
          tr.trailX[tr.head] = px;
          tr.trailY[tr.head] = py;
          tr.trailW[tr.head] = 1.4 + (1 - k / preSteps) * 2.0;
          tr.trailA[tr.head] = 0.72 - k * 0.052;
          tr.beadR[tr.head] = 0.75 + rng() * 1.35;
          tr.head = (tr.head + 1) % TRAIL_LEN;
          if (tr.count < TRAIL_LEN) tr.count += 1;
        }
      }
    }
  }

  function configure(pool, w, h, dropCount, trickleCount, isDesktop) {
    ensureSprites();
    ensureBackdrop(isDesktop);
    pool.w = Math.max(1, w);
    pool.h = Math.max(1, h);
    pool.cDrops = Math.min(pool.drops.length, Math.max(0, Math.round(dropCount)));
    pool.cTrickles = Math.min(pool.trickles.length, Math.max(0, Math.round(trickleCount)));
    updateZoneBounds(pool, isDesktop);

    var order = new Int32Array(GRID_TOTAL);
    var i, j, tmp;
    for (i = 0; i < GRID_TOTAL; i++) order[i] = i;
    for (i = GRID_TOTAL - 1; i > 0; i--) {
      j = Math.floor(rng() * (i + 1));
      tmp = order[i]; order[i] = order[j]; order[j] = tmp;
    }

    for (i = 0; i < pool.drops.length; i++) {
      if (i < pool.cDrops) {
        placeDropInCell(pool.drops[i], pool, order[i % GRID_TOTAL], true);
      } else {
        pool.drops[i].active = false;
      }
    }
    for (i = 0; i < pool.trickles.length; i++) {
      pool.trickles[i].active = false;
    }
    preseedTrickles(pool, isDesktop);
  }

  /* ----------------------------------------------------------------------
     SPATIAL GRID REBUILD (O(N), zero allocations)
     ---------------------------------------------------------------------- */
  function rebuildSpatialGrid(pool) {
    var head = pool.cellHead;
    var next = pool.nextInCell;
    var i;
    for (i = 0; i < GRID_TOTAL; i++) head[i] = -1;

    var zw = Math.max(1, pool.zoneX1 - pool.zoneX0);
    var zh = Math.max(1, pool.zoneY1 - pool.zoneY0);

    for (i = 0; i < pool.cDrops; i++) {
      var d = pool.drops[i];
      if (!d.active) continue;
      var col = Math.floor(((d.x - pool.zoneX0) / zw) * GRID_COLS);
      var row = Math.floor(((d.y - pool.zoneY0) / zh) * GRID_ROWS);
      if (col < 0) col = 0; else if (col >= GRID_COLS) col = GRID_COLS - 1;
      if (row < 0) row = 0; else if (row >= GRID_ROWS) row = GRID_ROWS - 1;
      var ci = row * GRID_COLS + col;
      d.cellIdx = ci;
      next[i] = head[ci];
      head[ci] = i;
    }
  }

  function absorbNearbyDrops(pool, x, y, radius, onAbsorb) {
    var zw = Math.max(1, pool.zoneX1 - pool.zoneX0);
    var zh = Math.max(1, pool.zoneY1 - pool.zoneY0);
    var baseCol = Math.floor(((x - pool.zoneX0) / zw) * GRID_COLS);
    var baseRow = Math.floor(((y - pool.zoneY0) / zh) * GRID_ROWS);
    var head = pool.cellHead;
    var next = pool.nextInCell;

    for (var dr = -1; dr <= 1; dr++) {
      var rr = baseRow + dr;
      if (rr < 0 || rr >= GRID_ROWS) continue;
      for (var dc = -1; dc <= 1; dc++) {
        var cc = baseCol + dc;
        if (cc < 0 || cc >= GRID_COLS) continue;
        var idx = head[rr * GRID_COLS + cc];
        while (idx !== -1) {
          var target = pool.drops[idx];
          if (target.active) {
            var dx = target.x - x;
            var dy = target.y - y;
            var hitDist = (radius + target.r) * 0.88;
            if (dx * dx + dy * dy <= hitDist * hitDist) {
              var absorbedR = target.r;
              var absorbedX = target.x;
              target.active = false;
              target.respawnDelay = 1.6 + rng() * 2.8;
              onAbsorb(absorbedR, absorbedX - x);
            }
          }
          idx = next[idx];
        }
      }
    }
  }

  /* ----------------------------------------------------------------------
     DRAW HELPERS (SUBTLE GLASS PLANE SHEEN + TRUE OPTICAL LENS REFRACTION)
     ---------------------------------------------------------------------- */
  function drawGlassSheen(ctx, w, h, isDesktop) {
    var xStart = isDesktop ? (w * 0.60) : (w * 0.22);
    var grad = ctx.createLinearGradient(xStart, 0, w * 0.92, h * 0.58);
    grad.addColorStop(0, 'rgba(244, 252, 252, 0)');
    grad.addColorStop(0.44, 'rgba(244, 252, 252, 0.075)');
    grad.addColorStop(0.54, 'rgba(255, 255, 255, 0.035)');
    grad.addColorStop(1, 'rgba(244, 252, 252, 0)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(xStart, 0);
    ctx.lineTo(xStart + w * 0.13, 0);
    ctx.lineTo(xStart - w * 0.08, h * 0.72);
    ctx.lineTo(xStart - w * 0.19, h * 0.72);
    ctx.closePath();
    ctx.fill();

    // Soft cool condensation haze along far-right upper glass edge
    var fogX = isDesktop ? w * 0.86 : w * 0.82;
    var fog = ctx.createRadialGradient(fogX, h * 0.14, 10, fogX, h * 0.14, w * (isDesktop ? 0.22 : 0.40));
    fog.addColorStop(0, 'rgba(232, 244, 244, 0.11)');
    fog.addColorStop(1, 'rgba(232, 244, 244, 0)');
    ctx.fillStyle = fog;
    ctx.fillRect(isDesktop ? w * 0.55 : 0, 0, isDesktop ? w * 0.45 : w, h * 0.55);
  }

  function drawDrop(ctx, x, y, r, elongation, variantIdx, alpha, useRefraction, poolW, poolH) {
    var pack = useRefraction ? spriteVariants.lens : spriteVariants.solid;
    var sp = pack[variantIdx] || pack[0];
    var dw = r * 3.16;
    var dh = r * 3.16 * (sp.h / sp.w) * (0.94 + (elongation - 1) * 0.24);

    if (useRefraction && backdropInvCanvas) {
      var rx = r * 0.94;
      var ry = r * (0.94 + (elongation - 1) * 0.36);
      var u = Math.max(0.06, Math.min(0.94, x / Math.max(1, poolW)));
      var vInv = Math.max(0.06, Math.min(0.94, 1 - y / Math.max(1, poolH)));
      // Wider sampling window creates natural fisheye magnification of inverted scenery
      var sampleW = 46;
      var sampleH = 30;
      var sx = Math.max(0, Math.min(BACKDROP_W - sampleW, u * BACKDROP_W - sampleW * 0.5));
      var sy = Math.max(0, Math.min(BACKDROP_H - sampleH, vInv * BACKDROP_H - sampleH * 0.5));

      ctx.save();
      ctx.globalAlpha = Math.min(0.88, alpha * 0.90);
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, sp.asym * 0.12, 0, TWO_PI);
      ctx.clip();
      ctx.drawImage(backdropInvCanvas, sx, sy, sampleW, sampleH, x - rx * 1.12, y - ry * 1.12, rx * 2.24, ry * 2.24);
      ctx.restore();
    }

    ctx.globalAlpha = alpha;
    ctx.drawImage(sp.canvas, x - dw * 0.5, y - dh * 0.48, dw, dh);
  }

  /* ----------------------------------------------------------------------
     FRAME RENDER (HERO GLASS ONLY)
     ---------------------------------------------------------------------- */
  function render(ctx, pool, dt, elapsedSec, opts) {
    var isDesktop = Boolean(opts && opts.isDesktop);
    var enableRefraction = Boolean(opts && opts.enableRefraction);
    var maxRefractDrops = opts && typeof opts.maxRefractDrops === 'number' ? opts.maxRefractDrops : 22;
    var w = pool.w;
    var h = pool.h;

    ensureSprites();
    ensureBackdrop(isDesktop);

    // 1. Subtle diagonal conservatory glass sheen & corner condensation mist
    drawGlassSheen(ctx, w, h, isDesktop);

    // Rebuild spatial grid once per frame for O(1) coalescence
    rebuildSpatialGrid(pool);

    var i, d, tr, refractUsed = 0;
    var surge = 0.86 + 0.18 * Math.sin(elapsedSec * 0.23) + 0.10 * Math.sin(elapsedSec * 0.59 + 2.1);

    // 2. Background misty micro-beads (depth 0)
    for (i = 0; i < pool.cDrops; i++) {
      d = pool.drops[i];
      if (!d.active) {
        d.respawnDelay -= dt;
        if (d.respawnDelay <= 0) {
          placeDropInCell(d, pool, Math.floor(rng() * GRID_TOTAL), false);
        }
        continue;
      }
      if (d.depth !== 0) continue;
      d.r += d.grow * surge * dt;
      d.alpha = Math.min(0.66, d.alpha + dt * 0.35);
      if (d.r >= d.maxR) {
        placeDropInCell(d, pool, Math.floor(rng() * GRID_TOTAL), false);
        continue;
      }
      drawDrop(ctx, d.x, d.y, d.r, 1.0, d.variantIdx, d.alpha, false, w, h);
    }

    // 3. Foreground clinging & swelling optical water-lens droplets (depth 1)
    for (i = 0; i < pool.cDrops; i++) {
      d = pool.drops[i];
      if (!d.active || d.depth !== 1) continue;
      d.r += d.grow * surge * dt;
      d.alpha = Math.min(0.95, d.alpha + dt * 0.56);
      var fullness = Math.min(1, d.r / Math.max(1, d.maxR));
      d.elongation = 1.0 + fullness * fullness * 0.28;

      if (d.r >= d.maxR) {
        spawnTrickle(pool, d.x, d.y, h * 0.74, d.maxR * 0.86);
        d.active = false;
        d.respawnDelay = 0.9 + rng() * 2.0;
        continue;
      }

      var canRefract = enableRefraction && d.r >= 3.6 && refractUsed < maxRefractDrops;
      if (canRefract) refractUsed += 1;
      var shimmer = 0.93 + 0.07 * Math.sin(elapsedSec * 1.15 + d.phase);
      drawDrop(ctx, d.x, d.y, d.r, d.elongation, d.variantIdx, d.alpha * shimmer, canRefract, w, h);
    }

    // 4. Stick–slide (sawtooth) gravity rivulets + coalescence + wet refractive trails
    for (i = 0; i < pool.cTrickles; i++) {
      tr = pool.trickles[i];
      if (!tr.active) continue;
      tr.life += dt;

      if (tr.pauseT > 0) {
        tr.pauseT -= dt;
        tr.vy = 8 + 3.5 * Math.sin(elapsedSec * 5.5 + tr.phase);
      } else {
        tr.burstT -= dt;
        tr.vy = Math.min(tr.maxVy, tr.vy + 205 * dt);
        if (tr.burstT <= 0) {
          tr.pauseT = 0.16 + rng() * 0.30;
          tr.burstT = 0.24 + rng() * 0.54;
        }
      }

      tr.x += Math.sin(tr.y * 0.048 + tr.phase) * tr.wobbleAmp * dt;
      tr.y += tr.vy * dt;

      // O(1) spatial-grid coalescence: rivulet swallows droplets in its path!
      absorbNearbyDrops(pool, tr.x, tr.y, tr.r * 1.08, function (absR, relX) {
        tr.r = Math.min(8.2, Math.hypot(tr.r, absR * 0.48));
        tr.vy = Math.min(tr.maxVy * 1.22, tr.vy + absR * 13);
        tr.x += relX * 0.24;
        tr.pauseT = 0;
        tr.burstT = Math.max(tr.burstT, 0.36);
      });

      tr.sampleAcc += tr.vy * dt;
      if (tr.sampleAcc >= 6.8) {
        tr.sampleAcc = 0;
        tr.trailX[tr.head] = tr.x;
        tr.trailY[tr.head] = tr.y;
        tr.trailW[tr.head] = Math.max(1.2, tr.r * 0.52);
        tr.trailA[tr.head] = 0.80;
        tr.beadR[tr.head] = 0.65 + rng() * 1.35;
        tr.head = (tr.head + 1) % TRAIL_LEN;
        if (tr.count < TRAIL_LEN) tr.count += 1;
      }

      // Draw glossy wet refractive channel with dual meniscus edges
      if (tr.count >= 2) {
        var idxStart = (tr.head - tr.count + TRAIL_LEN) % TRAIL_LEN;
        var tk, ti, prevTi;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (tk = 1; tk < tr.count; tk++) {
          prevTi = (idxStart + tk - 1) % TRAIL_LEN;
          ti = (idxStart + tk) % TRAIL_LEN;
          var segA = tr.trailA[ti];
          tr.trailA[prevTi] = Math.max(0, tr.trailA[prevTi] - dt * 0.24);
          if (segA <= 0.04) continue;

          // Subtle dark meniscus border
          ctx.globalAlpha = segA * 0.26;
          ctx.strokeStyle = 'rgba(22, 56, 64, 0.72)';
          ctx.lineWidth = tr.trailW[ti] + 1.2;
          ctx.beginPath();
          ctx.moveTo(tr.trailX[prevTi] + 0.6, tr.trailY[prevTi]);
          ctx.lineTo(tr.trailX[ti] + 0.6, tr.trailY[ti]);
          ctx.stroke();

          // Bright specular core streak
          ctx.globalAlpha = segA * 0.58;
          ctx.strokeStyle = 'rgba(244, 254, 254, 0.92)';
          ctx.lineWidth = Math.max(0.85, tr.trailW[ti] * 0.58);
          ctx.beginPath();
          ctx.moveTo(tr.trailX[prevTi] - 0.3, tr.trailY[prevTi]);
          ctx.lineTo(tr.trailX[ti] - 0.3, tr.trailY[ti]);
          ctx.stroke();
        }
        var lastTi = (tr.head - 1 + TRAIL_LEN) % TRAIL_LEN;
        ctx.globalAlpha = 0.44;
        ctx.strokeStyle = 'rgba(246, 254, 254, 0.88)';
        ctx.lineWidth = Math.max(1.1, tr.r * 0.32);
        ctx.beginPath();
        ctx.moveTo(tr.trailX[lastTi], tr.trailY[lastTi]);
        ctx.lineTo(tr.x, tr.y);
        ctx.stroke();

        // Residual clinging micro-beads left behind along the wet channel
        for (tk = 0; tk < tr.count; tk += 2) {
          ti = (idxStart + tk) % TRAIL_LEN;
          if (tr.trailA[ti] <= 0.14) continue;
          ctx.globalAlpha = tr.trailA[ti] * 0.68;
          ctx.fillStyle = '#f2fcfc';
          ctx.beginPath();
          ctx.arc(tr.trailX[ti], tr.trailY[ti], tr.beadR[ti], 0, TWO_PI);
          ctx.fill();
        }
        tr.trailA[lastTi] = Math.max(0, tr.trailA[lastTi] - dt * 0.20);
      }

      var fadeTail = tr.y > tr.maxY - 34 ? Math.max(0, (tr.maxY - tr.y) / 34) : 1;
      var rivRefract = enableRefraction && refractUsed < maxRefractDrops + 5;
      if (rivRefract) refractUsed += 1;
      drawDrop(ctx, tr.x, tr.y, tr.r, 1.24, tr.variantIdx, 0.96 * fadeTail, rivRefract, w, h);

      if (tr.y >= tr.maxY || tr.life > 14) {
        tr.active = false;
      }
    }

    ctx.globalAlpha = 1;
  }

  var api = {
    createGlassPool: createGlassPool,
    configure: configure,
    render: render
  };

  if (global.Zincate && typeof global.Zincate.register === 'function') {
    global.Zincate.register('Effects.atmosphere.glassRenderer', api);
  }
})(typeof window !== 'undefined' ? window : globalThis);
