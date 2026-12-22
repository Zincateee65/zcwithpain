/* ==========================================================================
   Zincate Seasonal Effects — Dark Mode "Santa & Gift Avalanche" (Aurora Edition)
   Flat 2D Vector Storybook style matching Zincate's Dark Mode Christmas scene,
   enhanced with recycled elements from the Aurora transition:
   - Cached offscreen Polar Aurora sky & starfield curtain (640x360, built once)
   - Slender diagonal Shooting Star gliding behind Santa's sleigh (180x24)
   - Aurora emerald-teal stardust glints mixed with warm gold stars
   - Pure Offscreen Canvas drawImage() in rAF (60fps+, zero shadowBlur)
   - 5-stage 1420ms non-stop torrent with route swap at ~800ms under 100% occlusion
   ========================================================================== */
(function () {
  'use strict';

  var NS = window.Zincate && window.Zincate.Effects && window.Zincate.Effects.seasonal;
  if (!NS) return;

  var FULL_DURATION_MS = 1420;
  var REVEAL_DURATION_MS = 640;
  var ROUTE_COMMIT_MS = 800;
  var NAVY_BACKDROP = '#0E1A24';
  var INK = '#1A1014';

  // Sprite cache (built once, zero per-frame allocations)
  var spritesReady = false;
  var giftSprites = [];
  var candyCaneSprite = null;
  var hollySprite = null;
  var starSprite = null;
  var auroraStarSprite = null;
  var auroraSkySprite = null;
  var auroraSkySoftSprite = null;
  var shootingStarSprite = null;
  var santaFrames = [];

  // Sprite geometry constants for exact occlusion calculation
  // Logical drawing coordinates are 160x160; backing canvas is 256x256 for crisp outlines
  var GIFT_CANVAS_SIZE = 160;
  var GIFT_BITMAP_SIZE = 256;
  var GIFT_BODY_CENTER_Y = 92; // visual vertical center of solid box inside 160x160
  var GIFT_OPAQUE_W = 122;     // solid box width incl. lid overhang (x: 19..141)
  var GIFT_OPAQUE_H = 104;     // solid box height incl. lid (y: 40..144)

  // Active transition pools (mutated in-place, reused across transitions)
  var scW = 0;
  var scH = 0;
  var scMode = 'full';
  var scDir = 1;
  var wallGifts = [];
  var wallDrawOrder = [];
  var farGifts = [];
  var fgGifts = [];
  var accents = [];
  var trailStars = [];
  var activeCounts = { total: 0, gifts: 0, accents: 0 };
  var wallCols = 6;
  var wallRows = 4;

  // Deterministic math helpers
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeOutQuad(t) { return 1 - (1 - t) * (1 - t); }
  function easeInOutQuad(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOutCubic(t) { var inv = 1 - t; return 1 - inv * inv * inv; }

  function makeCanvas(w, h) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function drawFourPointStarPath(ctx, cx, cy, outerR, innerR) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    ctx.quadraticCurveTo(cx + innerR * 0.45, cy - innerR * 0.45, cx + outerR, cy);
    ctx.quadraticCurveTo(cx + innerR * 0.45, cy + innerR * 0.45, cx, cy + outerR);
    ctx.quadraticCurveTo(cx - innerR * 0.45, cy + innerR * 0.45, cx - outerR, cy);
    ctx.quadraticCurveTo(cx - innerR * 0.45, cy - innerR * 0.45, cx, cy - outerR);
    ctx.closePath();
  }

  function drawHollyTopper(ctx, cx, cy, scale) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    var drawLeaf = function (angle, fill, hi) {
      ctx.save();
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-12, -8, -18, -2);
      ctx.quadraticCurveTo(-15, -12, -26, -10);
      ctx.quadraticCurveTo(-20, -2, -32, 0);
      ctx.quadraticCurveTo(-20, 4, -26, 12);
      ctx.quadraticCurveTo(-15, 10, -18, 2);
      ctx.quadraticCurveTo(-11, 9, 0, 0);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = hi;
      ctx.fillRect(-34, -14, 36, 14);
      ctx.restore();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-2, 0);
      ctx.lineTo(-24, 0);
      ctx.strokeStyle = '#0F2E24';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    };

    drawLeaf(-0.42, '#1B4D3E', '#2A6B55');
    drawLeaf(3.56, '#1B4D3E', '#2A6B55');

    var berries = [
      { x: -5.5, y: 2.5, r: 5.8 },
      { x: 5.5, y: 2.5, r: 5.8 },
      { x: 0, y: -4.5, r: 6.2 }
    ];
    for (var i = 0; i < berries.length; i++) {
      var b = berries[i];
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = '#C42830';
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.0;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(b.x - b.r * 0.32, b.y - b.r * 0.32, b.r * 0.28, 0, Math.PI * 2);
      ctx.fillStyle = '#F5E6CC';
      ctx.fill();
    }

    ctx.restore();
  }

  /* ----------------------------------------------------------------------
     1. RECYCLED AURORA SKY, SHOOTING STAR & EMERALD STARDUST SPRITES
     ---------------------------------------------------------------------- */
  function makeAuroraSkySprite(transparentBottom) {
    var w = 640;
    var h = 360;
    var c = makeCanvas(w, h);
    var ctx = c.getContext('2d');

    if (!transparentBottom) {
      // Deep polar night sky gradient (#050C17 -> #0E1A24)
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#050C17');
      bg.addColorStop(0.55, '#0A1829');
      bg.addColorStop(1, NAVY_BACKDROP);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
    }

    // Two gentle folded Northern Lights ribbons with vertical rays
    var rng = NS.helpers.createRng(20261223);
    var drawRibbon = function (baseY, amp, freq, phase, rayCount, heightPx, alphaScale) {
      for (var i = 0; i < rayCount; i++) {
        var u = i / (rayCount - 1);
        var x = u * (w + 40) - 20;
        var yBot = baseY + Math.sin(u * freq + phase) * amp + Math.cos(u * freq * 1.9 + phase * 1.3) * (amp * 0.36);
        var rayStr = 0.28 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(u * 29.0 + phase * 2.1 + rng() * 1.4), 1.5);
        var rayH = heightPx * (0.62 + 0.56 * rayStr);
        var rw = (w / rayCount) * (1.8 + rng() * 0.8);
        var g = ctx.createLinearGradient(x, yBot, x, yBot - rayH);
        var a = rayStr * alphaScale;
        g.addColorStop(0, 'rgba(217, 70, 143, ' + (a * 0.20).toFixed(3) + ')'); // delicate N2 magenta fringe
        g.addColorStop(0.08, 'rgba(28, 232, 155, ' + (a * 0.90).toFixed(3) + ')'); // emerald #1CE89B
        g.addColorStop(0.32, 'rgba(18, 158, 154, ' + (a * 0.62).toFixed(3) + ')'); // teal #129E9A
        g.addColorStop(0.62, 'rgba(26, 102, 158, ' + (a * 0.36).toFixed(3) + ')'); // arctic blue #1A669E
        g.addColorStop(0.86, 'rgba(107, 53, 176, ' + (a * 0.22).toFixed(3) + ')'); // night violet #6B35B0
        g.addColorStop(1, 'rgba(43, 27, 84, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(x - rw * 0.5, yBot - rayH, rw, rayH + 6);
      }
    };

    // Distant violet-blue veil + closer emerald S-curve curtain
    drawRibbon(h * 0.44, 24, 5.1, 2.2, 54, 155, transparentBottom ? 0.16 : 0.22);
    drawRibbon(h * 0.56, 30, 6.2, 0.5, 68, 178, transparentBottom ? 0.24 : 0.32);

    // Subtle crisp starfield pinpricks
    for (var s = 0; s < 58; s++) {
      var sx = rng() * w;
      var sy = rng() * (transparentBottom ? h * 0.58 : h * 0.85);
      var sr = 0.6 + rng() * 1.15;
      var sa = (transparentBottom ? 0.45 : 0.62) * (0.4 + rng() * 0.6);
      ctx.fillStyle = rng() < 0.35 ? 'rgba(255, 240, 206, ' + sa.toFixed(2) + ')' : 'rgba(220, 238, 255, ' + sa.toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    if (transparentBottom) {
      // Softly erase lower half so Stage 1 atmospheric veil blends smoothly into Zincate UI
      ctx.globalCompositeOperation = 'destination-in';
      var mask = ctx.createLinearGradient(0, 0, 0, h);
      mask.addColorStop(0, 'rgba(255,255,255,0.92)');
      mask.addColorStop(0.46, 'rgba(255,255,255,0.68)');
      mask.addColorStop(0.84, 'rgba(255,255,255,0.08)');
      mask.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = mask;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
    }

    return c;
  }

  function makeShootingStarSprite() {
    var c = makeCanvas(180, 24);
    var ctx = c.getContext('2d');
    var g = ctx.createLinearGradient(10, 12, 168, 12);
    g.addColorStop(0, 'rgba(220, 248, 255, 0)');
    g.addColorStop(0.58, 'rgba(130, 236, 224, 0.38)');
    g.addColorStop(0.92, 'rgba(244, 248, 255, 0.90)');
    g.addColorStop(1, 'rgba(255, 250, 228, 1)');
    ctx.strokeStyle = g;
    ctx.lineCap = 'round';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(10, 12);
    ctx.lineTo(166, 12);
    ctx.stroke();

    // Soft glowing head
    var hg = ctx.createRadialGradient(166, 12, 0.5, 166, 12, 9);
    hg.addColorStop(0, 'rgba(255, 252, 236, 1)');
    hg.addColorStop(0.35, 'rgba(160, 246, 228, 0.65)');
    hg.addColorStop(1, 'rgba(160, 246, 228, 0)');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(166, 12, 9, 0, Math.PI * 2);
    ctx.fill();
    return c;
  }

  function makeStarSprite(outerCol, shadeCol, coreCol, haloRgba) {
    var c = makeCanvas(96, 96);
    var ctx = c.getContext('2d');
    ctx.scale(1.5, 1.5);
    ctx.beginPath();
    ctx.arc(32, 32, 24, 0, Math.PI * 2);
    ctx.fillStyle = haloRgba;
    ctx.fill();

    drawFourPointStarPath(ctx, 32, 32, 22, 6.8);
    ctx.fillStyle = outerCol;
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    ctx.moveTo(32, 32);
    ctx.lineTo(58, 32);
    ctx.lineTo(32, 58);
    ctx.closePath();
    ctx.fillStyle = shadeCol;
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(32, 32, 3.8, 0, Math.PI * 2);
    ctx.fillStyle = coreCol;
    ctx.fill();
    return c;
  }

  /* ----------------------------------------------------------------------
     2. HIGH-RES FLAT 2D VECTOR STORYBOOK GIFT & SANTA SPRITES
     ---------------------------------------------------------------------- */
  function makeGiftSprite(cfg) {
    var c = makeCanvas(GIFT_BITMAP_SIZE, GIFT_BITMAP_SIZE);
    var ctx = c.getContext('2d');
    var s = GIFT_BITMAP_SIZE / GIFT_CANVAS_SIZE;
    ctx.scale(s, s);

    var bx = 26;
    var by = 60;
    var bw = 108;
    var bh = 84;
    var lx = 19;
    var ly = 40;
    var lw = 122;
    var lh = 26;

    roundRectPath(ctx, bx, by, bw, bh, 6);
    ctx.fillStyle = cfg.base;
    ctx.fill();

    ctx.save();
    roundRectPath(ctx, bx, by, bw, bh, 6);
    ctx.clip();

    if (cfg.pattern === 'dots') {
      ctx.fillStyle = cfg.patternColor;
      var dotRows = [
        [38, 74], [62, 74], [86, 74], [110, 74], [128, 74],
        [49, 96], [73, 96], [97, 96], [121, 96],
        [38, 118], [62, 118], [86, 118], [110, 118], [128, 118],
        [49, 136], [73, 136], [97, 136], [121, 136]
      ];
      for (var d = 0; d < dotRows.length; d++) {
        ctx.beginPath();
        ctx.arc(dotRows[d][0], dotRows[d][1], 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (cfg.pattern === 'stars') {
      ctx.fillStyle = cfg.patternColor;
      var stars = [
        [42, 78, 8.5], [116, 80, 7.5], [52, 122, 7.2],
        [108, 124, 9.0], [36, 102, 5.2], [124, 104, 5.5]
      ];
      for (var st = 0; st < stars.length; st++) {
        drawFourPointStarPath(ctx, stars[st][0], stars[st][1], stars[st][2], stars[st][2] * 0.36);
        ctx.fill();
      }
    } else if (cfg.pattern === 'plaid') {
      ctx.fillStyle = cfg.plaidBand;
      ctx.fillRect(bx + 10, by, 18, bh);
      ctx.fillRect(bx + 78, by, 18, bh);
      ctx.fillRect(bx, by + 18, bw, 16);
      ctx.fillRect(bx, by + 56, bw, 16);
      ctx.fillStyle = cfg.plaidAccent;
      ctx.fillRect(bx + 18, by, 2.6, bh);
      ctx.fillRect(bx + 86, by, 2.6, bh);
      ctx.fillRect(bx, by + 25, bw, 2.4);
      ctx.fillRect(bx, by + 63, bw, 2.4);
    } else if (cfg.pattern === 'stripes') {
      ctx.strokeStyle = cfg.patternColor;
      ctx.lineWidth = 11;
      for (var sx = -80; sx < 220; sx += 24) {
        ctx.beginPath();
        ctx.moveTo(sx, by + bh + 10);
        ctx.lineTo(sx + 76, by - 10);
        ctx.stroke();
      }
    }

    ctx.fillStyle = 'rgba(14, 10, 16, 0.24)';
    ctx.fillRect(bx + bw - 22, by, 22, bh);
    ctx.fillStyle = 'rgba(245, 230, 204, 0.10)';
    ctx.fillRect(bx, by, 12, bh);

    var rThick = 18;
    var rvx = 80 - rThick * 0.5;
    var rhy = by + 34;
    ctx.fillStyle = cfg.ribbon;
    ctx.fillRect(bx, rhy, bw, rThick);
    ctx.fillStyle = 'rgba(14, 10, 16, 0.18)';
    ctx.fillRect(bx + bw - 22, rhy, 22, rThick);

    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(bx, rhy); ctx.lineTo(bx + bw, rhy);
    ctx.moveTo(bx, rhy + rThick); ctx.lineTo(bx + bw, rhy + rThick);
    ctx.stroke();

    ctx.fillStyle = cfg.ribbon;
    ctx.fillRect(rvx, by, rThick, bh);
    ctx.fillStyle = cfg.ribbonHi;
    ctx.fillRect(rvx + 3, by, 4, bh);
    ctx.beginPath();
    ctx.moveTo(rvx, by); ctx.lineTo(rvx, by + bh);
    ctx.moveTo(rvx + rThick, by); ctx.lineTo(rvx + rThick, by + bh);
    ctx.stroke();

    ctx.fillStyle = 'rgba(14, 10, 16, 0.34)';
    ctx.fillRect(bx, by, bw, 9);
    ctx.restore();

    roundRectPath(ctx, bx, by, bw, bh, 6);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    roundRectPath(ctx, lx, ly, lw, lh, 5);
    ctx.fillStyle = cfg.lid || cfg.base;
    ctx.fill();

    ctx.save();
    roundRectPath(ctx, lx, ly, lw, lh, 5);
    ctx.clip();
    if (cfg.pattern === 'stripes') {
      ctx.strokeStyle = cfg.patternColor;
      ctx.lineWidth = 10;
      for (var lsx = -40; lsx < 190; lsx += 24) {
        ctx.beginPath();
        ctx.moveTo(lsx, ly + lh + 6);
        ctx.lineTo(lsx + 32, ly - 6);
        ctx.stroke();
      }
    } else if (cfg.pattern === 'plaid') {
      ctx.fillStyle = cfg.plaidBand;
      ctx.fillRect(lx + 17, ly, 18, lh);
      ctx.fillRect(lx + 85, ly, 18, lh);
    } else if (cfg.pattern === 'dots') {
      ctx.fillStyle = cfg.patternColor;
      ctx.beginPath();
      ctx.arc(lx + 24, ly + 13, 3.6, 0, Math.PI * 2);
      ctx.arc(lx + 96, ly + 13, 3.6, 0, Math.PI * 2);
      ctx.fill();
    } else if (cfg.pattern === 'stars') {
      ctx.fillStyle = cfg.patternColor;
      drawFourPointStarPath(ctx, lx + 26, ly + 13, 5.8, 2.2);
      ctx.fill();
      drawFourPointStarPath(ctx, lx + 96, ly + 13, 5.8, 2.2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(245, 230, 204, 0.16)';
    ctx.fillRect(lx, ly, lw, 5);
    ctx.fillStyle = 'rgba(14, 10, 16, 0.24)';
    ctx.fillRect(lx + lw - 24, ly, 24, lh);
    ctx.fillStyle = cfg.ribbon;
    ctx.fillRect(rvx, ly, rThick, lh);
    ctx.fillStyle = cfg.ribbonHi;
    ctx.fillRect(rvx + 3, ly, 4, lh);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(rvx, ly); ctx.lineTo(rvx, ly + lh);
    ctx.moveTo(rvx + rThick, ly); ctx.lineTo(rvx + rThick, ly + lh);
    ctx.stroke();
    ctx.restore();

    roundRectPath(ctx, lx, ly, lw, lh, 5);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    if (cfg.tag) {
      ctx.save();
      ctx.translate(106, 56);
      ctx.rotate(0.42);
      ctx.beginPath();
      ctx.moveTo(-6, -10);
      ctx.lineTo(14, -10);
      ctx.lineTo(20, 0);
      ctx.lineTo(14, 10);
      ctx.lineTo(-6, 10);
      ctx.closePath();
      ctx.fillStyle = '#EFE2CC';
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(13, 0, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = '#9B2226';
      ctx.fill();
      ctx.restore();
    }

    if (cfg.hollyTopper) {
      drawHollyTopper(ctx, 80, 35, 1.05);
    } else {
      ctx.fillStyle = cfg.ribbonDark || cfg.ribbon;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(76, 38); ctx.lineTo(54, 54); ctx.lineTo(62, 50); ctx.lineTo(64, 58); ctx.lineTo(80, 42);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(84, 38); ctx.lineTo(106, 54); ctx.lineTo(98, 50); ctx.lineTo(96, 58); ctx.lineTo(80, 42);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      var drawLoop = function (dir) {
        ctx.beginPath();
        ctx.moveTo(80, 36);
        ctx.bezierCurveTo(80 + dir * 10, 12, 80 + dir * 42, 12, 80 + dir * 32, 34);
        ctx.bezierCurveTo(80 + dir * 24, 42, 80 + dir * 8, 40, 80, 36);
        ctx.closePath();
        ctx.fillStyle = cfg.bow || cfg.ribbon;
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.4;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(80 + dir * 9, 32);
        ctx.quadraticCurveTo(80 + dir * 20, 22, 80 + dir * 26, 30);
        ctx.strokeStyle = cfg.ribbonHi;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.stroke();
      };
      drawLoop(-1);
      drawLoop(1);

      roundRectPath(ctx, 71, 28, 18, 16, 6);
      ctx.fillStyle = cfg.ribbonHi;
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }

    return c;
  }

  function makeCandyCaneSprite() {
    var c = makeCanvas(88, 118);
    var ctx = c.getContext('2d');
    ctx.save();
    ctx.translate(46, 56);
    ctx.rotate(-0.18);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    var drawPath = function () {
      ctx.beginPath();
      ctx.moveTo(-18, -12);
      ctx.arc(0, -12, 18, Math.PI, 0, false);
      ctx.lineTo(18, 40);
    };

    drawPath();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 24;
    ctx.stroke();

    drawPath();
    ctx.strokeStyle = '#EFE2CC';
    ctx.lineWidth = 18.5;
    ctx.stroke();

    drawPath();
    ctx.lineCap = 'butt';
    ctx.strokeStyle = '#A8242C';
    ctx.lineWidth = 18.5;
    ctx.setLineDash([11, 11]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(-14, -12);
    ctx.arc(0, -12, 14, Math.PI * 1.05, -0.15, false);
    ctx.lineTo(14, 34);
    ctx.strokeStyle = 'rgba(245, 230, 204, 0.34)';
    ctx.lineWidth = 3.2;
    ctx.stroke();

    drawHollyTopper(ctx, 17, 2, 0.56);
    ctx.restore();
    return c;
  }

  function makeHollySprite() {
    var c = makeCanvas(96, 96);
    var ctx = c.getContext('2d');
    drawHollyTopper(ctx, 48, 50, 1.32);
    return c;
  }

  function drawReindeer(ctx, x, y, scale, coat, belly, stridePhase, isLead) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    var legSwing = stridePhase === 0 ? 1 : -1;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.strokeStyle = INK;
    ctx.lineWidth = 9.5;
    ctx.beginPath();
    ctx.moveTo(-20, 8); ctx.lineTo(-34 - legSwing * 8, 28 + (legSwing > 0 ? 3 : -3));
    ctx.moveTo(16, 8); ctx.lineTo(32 + legSwing * 9, 26 + (legSwing > 0 ? -4 : 3));
    ctx.stroke();
    ctx.strokeStyle = '#62381C';
    ctx.lineWidth = 5.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-28, -4);
    ctx.quadraticCurveTo(-39, -10, -36, -1);
    ctx.closePath();
    ctx.fillStyle = belly;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-14, 10); ctx.lineTo(-26 + legSwing * 10, 32 + (legSwing > 0 ? -4 : 2));
    ctx.moveTo(22, 6); ctx.lineTo(40 - legSwing * 8, 16 + (legSwing > 0 ? 6 : -5));
    ctx.stroke();
    ctx.strokeStyle = coat;
    ctx.lineWidth = 5.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 0, 30, 15.5, -0.06, 0, Math.PI * 2);
    ctx.fillStyle = coat;
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    ctx.ellipse(2, 13, 24, 9.5, -0.05, 0, Math.PI * 2);
    ctx.fillStyle = belly;
    ctx.fill();
    ctx.fillStyle = 'rgba(26, 16, 20, 0.14)';
    ctx.fillRect(-32, 8, 64, 12);
    ctx.restore();
    ctx.beginPath();
    ctx.ellipse(0, 0, 30, 15.5, -0.06, 0, Math.PI * 2);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(15, -6);
    ctx.lineTo(31, -28);
    ctx.lineTo(42, -23);
    ctx.lineTo(29, 4);
    ctx.closePath();
    ctx.fillStyle = coat;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(19, -7);
    ctx.lineTo(33, 2);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.strokeStyle = '#C42830';
    ctx.lineWidth = 5.8;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(32, 6, 4.4, 0, Math.PI * 2);
    ctx.fillStyle = '#F4C451';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 5.6;
    ctx.beginPath();
    ctx.moveTo(31, -34); ctx.lineTo(23, -55);
    ctx.moveTo(27, -45); ctx.lineTo(17, -49);
    ctx.moveTo(26, -50); ctx.lineTo(31, -59);
    ctx.moveTo(35, -35); ctx.lineTo(41, -56);
    ctx.moveTo(38, -46); ctx.lineTo(49, -49);
    ctx.stroke();
    ctx.strokeStyle = '#4A2511';
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(27, -30, 5.5, 3.2, -0.5, 0, Math.PI * 2);
    ctx.fillStyle = coat;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(39, -27, 13.5, 8.8, 0.14, 0, Math.PI * 2);
    ctx.fillStyle = coat;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(40, -29.5, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = INK;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(40.8, -30.3, 0.75, 0, Math.PI * 2);
    ctx.fillStyle = '#F5E6CC';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(52, -25, isLead ? 4.4 : 3.2, 0, Math.PI * 2);
    ctx.fillStyle = isLead ? '#D62839' : '#3A1F14';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    if (isLead) {
      ctx.beginPath();
      ctx.arc(50.8, -26.2, 1.3, 0, Math.PI * 2);
      ctx.fillStyle = '#F5E6CC';
      ctx.fill();
    }

    ctx.restore();
  }

  function makeSantaFrame(stridePhase) {
    var c = makeCanvas(550, 225);
    var ctx = c.getContext('2d');
    ctx.scale(1.25, 1.25);

    ctx.save();
    ctx.translate(16, 18);

    drawReindeer(ctx, 294, 74, 0.92, '#784725', '#CFAF8A', stridePhase === 0 ? 1 : 0, false);

    ctx.strokeStyle = '#B37D36';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(156, 86); ctx.quadraticCurveTo(212, 84, 286, 76);
    ctx.moveTo(158, 92); ctx.quadraticCurveTo(222, 92, 336, 94);
    ctx.stroke();

    drawReindeer(ctx, 326, 96, 1.0, '#965B32', '#DFC29E', stridePhase, true);

    ctx.save();
    roundRectPath(ctx, 26, 48, 22, 20, 3);
    ctx.fillStyle = '#1B4D3E'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#E5A93B'; ctx.fillRect(35, 48, 4, 20);

    roundRectPath(ctx, 44, 42, 22, 24, 3);
    ctx.fillStyle = '#D99B26'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#9B2226'; ctx.fillRect(53, 42, 4, 24);

    roundRectPath(ctx, 18, 56, 18, 18, 3);
    ctx.fillStyle = '#9B2226'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(22, 66);
    ctx.quadraticCurveTo(4, 86, 16, 112);
    ctx.lineTo(74, 110);
    ctx.quadraticCurveTo(80, 82, 62, 66);
    ctx.closePath();
    ctx.fillStyle = '#6B3B1E';
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#4A2511';
    ctx.fillRect(46, 60, 40, 60);
    ctx.restore();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.strokeStyle = '#E5A93B';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(24, 70);
    ctx.quadraticCurveTo(42, 74, 60, 68);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(108, 66);

    var waveAng = stridePhase === 0 ? -0.45 : -0.18;
    ctx.save();
    ctx.translate(14, -4);
    ctx.rotate(waveAng);
    roundRectPath(ctx, 0, -7, 26, 14, 7);
    ctx.fillStyle = '#C42830'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
    roundRectPath(ctx, 19, -8, 8, 16, 4);
    ctx.fillStyle = '#F2E6D2'; ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(31, 0, 6.2, 0, Math.PI * 2);
    ctx.fillStyle = '#4A2511'; ctx.fill();
    ctx.stroke();
    ctx.restore();

    roundRectPath(ctx, -20, -6, 40, 40, 12);
    ctx.fillStyle = '#C42830'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = '#F2E6D2';
    ctx.fillRect(-3, -6, 7, 38);
    ctx.fillStyle = INK;
    ctx.fillRect(-20, 14, 40, 7);
    ctx.fillStyle = '#F4C451';
    ctx.fillRect(-5, 13, 10, 9);
    ctx.fillStyle = INK;
    ctx.fillRect(-2.5, 15.5, 5, 4);

    ctx.beginPath();
    ctx.arc(0, -18, 15, 0, Math.PI * 2);
    ctx.fillStyle = '#F0C2A0'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();

    ctx.beginPath();
    ctx.arc(8, -17, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#D96D6D'; ctx.fill();
    ctx.beginPath();
    ctx.arc(5, -21, 2.0, 0, Math.PI * 2);
    ctx.fillStyle = INK; ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-13, -15);
    ctx.quadraticCurveTo(-16, 4, 2, 7);
    ctx.quadraticCurveTo(18, 4, 15, -14);
    ctx.quadraticCurveTo(6, -10, 0, -14);
    ctx.quadraticCurveTo(-6, -10, -13, -15);
    ctx.closePath();
    ctx.fillStyle = '#F2E6D2'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-14, -25);
    ctx.quadraticCurveTo(-10, -49, -29, -37);
    ctx.quadraticCurveTo(-22, -32, -16, -30);
    ctx.quadraticCurveTo(-6, -33, 14, -25);
    ctx.closePath();
    ctx.fillStyle = '#C42830'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
    roundRectPath(ctx, -17, -29, 34, 8.5, 4.2);
    ctx.fillStyle = '#F2E6D2'; ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-30, -35, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = '#F2E6D2'; ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(22, 84);
    ctx.quadraticCurveTo(32, 118, 66, 120);
    ctx.lineTo(148, 120);
    ctx.quadraticCurveTo(166, 118, 168, 92);
    ctx.quadraticCurveTo(154, 96, 146, 102);
    ctx.lineTo(74, 102);
    ctx.quadraticCurveTo(54, 100, 42, 74);
    ctx.quadraticCurveTo(30, 72, 22, 84);
    ctx.closePath();
    ctx.fillStyle = '#C42830';
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#9B2226';
    ctx.fillRect(20, 106, 152, 18);
    ctx.restore();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(24, 84);
    ctx.quadraticCurveTo(36, 75, 44, 78);
    ctx.quadraticCurveTo(56, 102, 76, 104);
    ctx.lineTo(144, 104);
    ctx.quadraticCurveTo(156, 98, 167, 94);
    ctx.strokeStyle = '#F4C451';
    ctx.lineWidth = 3.6;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.strokeStyle = '#9A6A16';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(58, 120); ctx.lineTo(54, 134);
    ctx.moveTo(126, 120); ctx.lineTo(130, 134);
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 9.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(26, 134);
    ctx.lineTo(154, 134);
    ctx.bezierCurveTo(176, 134, 182, 114, 170, 108);
    ctx.stroke();
    ctx.strokeStyle = '#E5A93B';
    ctx.lineWidth = 5.2;
    ctx.stroke();

    ctx.fillStyle = '#F4C451';
    drawFourPointStarPath(ctx, 88, 111, 5.5, 2.0); ctx.fill();
    drawFourPointStarPath(ctx, 118, 111, 5.5, 2.0); ctx.fill();

    ctx.restore();
    return c;
  }

  function ensureSprites() {
    if (spritesReady) return;
    spritesReady = true;

    giftSprites = [
      makeGiftSprite({ base: '#9B2226', lid: '#C42830', ribbon: '#E5A93B', ribbonHi: '#F4C451', ribbonDark: '#B57C18', bow: '#E5A93B' }),
      makeGiftSprite({ base: '#1B4D3E', lid: '#246350', ribbon: '#C42830', ribbonHi: '#DC4B52', ribbonDark: '#8B1A20', bow: '#C42830' }),
      makeGiftSprite({ base: '#D99B26', lid: '#E5AD3D', ribbon: '#1B4D3E', ribbonHi: '#2E705B', ribbonDark: '#12362B', bow: '#1B4D3E' }),
      makeGiftSprite({ base: '#4A2511', lid: '#5E3017', pattern: 'dots', patternColor: '#F5E6CC', ribbon: '#E5A93B', ribbonHi: '#F4C451', ribbonDark: '#B57C18', bow: '#E5A93B' }),
      makeGiftSprite({ base: '#16293D', lid: '#1F3954', pattern: 'stars', patternColor: '#F4C451', ribbon: '#E5A93B', ribbonHi: '#F4C451', ribbonDark: '#B57C18', bow: '#E5A93B' }),
      makeGiftSprite({ base: '#9B2226', lid: '#9B2226', pattern: 'plaid', plaidBand: '#1B4D3E', plaidAccent: '#D99B26', ribbon: '#E5A93B', ribbonHi: '#F4C451', ribbonDark: '#B57C18', bow: '#E5A93B' }),
      makeGiftSprite({ base: '#E8D9C0', lid: '#E8D9C0', pattern: 'stripes', patternColor: '#9B2226', ribbon: '#1B4D3E', ribbonHi: '#2E705B', ribbonDark: '#12362B', bow: '#1B4D3E', tag: true }),
      makeGiftSprite({ base: '#A6262C', lid: '#C42830', ribbon: '#D99B26', ribbonHi: '#F4C451', ribbonDark: '#9A6A16', hollyTopper: true })
    ];

    candyCaneSprite = makeCandyCaneSprite();
    hollySprite = makeHollySprite();
    starSprite = makeStarSprite('#F4C451', '#D99B26', '#FBE6A2', 'rgba(244, 196, 81, 0.20)');
    auroraStarSprite = makeStarSprite('#2AF5A8', '#129E9A', '#E6FFF4', 'rgba(42, 245, 168, 0.20)');
    auroraSkySprite = makeAuroraSkySprite(false);
    auroraSkySoftSprite = makeAuroraSkySprite(true);
    shootingStarSprite = makeShootingStarSprite();
    santaFrames = [makeSantaFrame(0), makeSantaFrame(1)];
  }

  /* ----------------------------------------------------------------------
     3. COMPOSITOR-SAFE ZOOM NO-OP (removed #appRoot will-change teardown hitch)
     ---------------------------------------------------------------------- */
  function clearZoom() {
    var root = document.getElementById('appRoot');
    if (document.body) document.body.classList.remove('xmas-gift-zoom');
    if (root) root.style.removeProperty('--gift-ui-scale');
  }

  /* ----------------------------------------------------------------------
     4. DETERMINISTIC POOL GENERATION (45–60 TOTAL OBJECTS)
     ---------------------------------------------------------------------- */
  function shuffleIndices(arr, rng) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
  }

  function reset(w, h, modeName, direction, rng) {
    ensureSprites();
    scW = Math.max(1, w);
    scH = Math.max(1, h);
    scMode = modeName === 'reveal' ? 'reveal' : 'full';
    scDir = direction === -1 ? -1 : 1;

    var isPortrait = scH > scW;
    var ratio = isPortrait ? (scH / scW) : (scW / scH);

    if (isPortrait) {
      wallCols = 3;
      wallRows = ratio > 1.9 ? 11 : 9;
    } else {
      wallCols = 6;
      wallRows = 6;
    }

    var cellW = scW / wallCols;
    var rowStep = isPortrait ? ((scH * 1.48) / (wallRows - 1)) : (scH * 0.245);
    var opaqueTargetW = cellW * (isPortrait ? 1.56 : 1.48);
    var opaqueTargetH = rowStep * (isPortrait ? 1.50 : 1.54);
    var wallSpriteScale = Math.max(opaqueTargetW / GIFT_OPAQUE_W, opaqueTargetH / GIFT_OPAQUE_H);
    var wallDrawSize = GIFT_CANVAS_SIZE * wallSpriteScale;
    var opaqueH = GIFT_OPAQUE_H * wallSpriteScale;
    var baseCell = Math.min(cellW, rowStep);

    wallGifts.length = 0;
    wallDrawOrder.length = 0;

    var spriteBag = [];
    var pickSprite = function () {
      if (spriteBag.length === 0) {
        spriteBag = [0, 1, 2, 3, 4, 5, 6, 7];
        shuffleIndices(spriteBag, rng);
      }
      return spriteBag.pop();
    };

    var tBase = 0.22;
    var v0 = scH * 1.65;
    var g = scH * 1.60;

    var idx = 0;
    for (var r = 0; r < wallRows; r++) {
      for (var c = 0; c < wallCols; c++) {
        var jitterX = (rng() - 0.5) * cellW * 0.20;
        var jitterY = (rng() - 0.5) * rowStep * 0.14;
        var x0 = (c + 0.5) * cellW + jitterX;
        var y0 = -0.06 * scH - opaqueH * 0.5 - (wallRows - 1 - r) * rowStep + jitterY;

        var colFrac = wallCols > 1 ? (c / (wallCols - 1)) : 0.5;
        var colDelay = (scDir === 1 ? colFrac : (1 - colFrac)) * 0.032;
        var tStart = tBase + colDelay;

        wallGifts.push({
          spriteIdx: pickSprite(),
          row: r,
          col: c,
          x0: x0,
          y0: y0,
          size: wallDrawSize * (0.96 + rng() * 0.08),
          tStart: tStart,
          v0: v0,
          g: g,
          vxDrift: scDir * (18 + rng() * 26),
          rot0: (rng() - 0.5) * 0.34,
          vrot: (rng() < 0.5 ? -1 : 1) * (0.28 + rng() * 0.40)
        });
        wallDrawOrder.push(idx++);
      }
    }
    shuffleIndices(wallDrawOrder, rng);

    // Layer 0: 6 smaller background gifts (parallax far layer)
    farGifts.length = 0;
    for (var fi = 0; fi < 6; fi++) {
      var fSize = baseCell * (0.64 + rng() * 0.22);
      var fTStart = 0.09 + fi * 0.044 + rng() * 0.04;
      farGifts.push({
        spriteIdx: pickSprite(),
        x0: ((fi + 0.15 + rng() * 0.7) / 6) * scW,
        y0: -fSize * 0.7,
        vx: scDir * (45 + rng() * 55),
        vy0: scH * (0.38 + rng() * 0.22),
        g: scH * 3.1,
        size: fSize,
        tStart: fTStart,
        rot0: rng() * Math.PI * 2,
        vrot: (rng() < 0.5 ? -1 : 1) * (1.2 + rng() * 1.4),
        alpha: 0.78 + rng() * 0.12
      });
    }

    // Layer 2: 5 large foreground hero gifts (first 3 pour beneath Santa's sleigh!)
    fgGifts.length = 0;
    for (var gi = 0; gi < 5; gi++) {
      var isFromSleigh = gi < 3;
      var gSize = baseCell * (isPortrait ? 1.05 : 1.08) * (0.94 + rng() * 0.20);
      var gx0, gy0, gtStart, gvx, gvy0, gg;
      if (isFromSleigh) {
        var frac = 0.16 + gi * 0.18;
        gtStart = 0.08 + gi * 0.07;
        gx0 = scW * (scDir === 1 ? frac : (1 - frac));
        gy0 = scH * ((isPortrait ? 0.30 : 0.27) - Math.sin(frac * Math.PI) * 0.06);
        gvx = scDir * (45 + rng() * 45);
        gvy0 = scH * 0.22;
        gg = scH * 4.2;
      } else {
        gtStart = 0.34 + (gi - 3) * 0.12;
        gx0 = scW * (0.24 + (gi - 3) * 0.52 + (rng() - 0.5) * 0.10);
        gy0 = -gSize * 0.7;
        gvx = scDir * (72 + rng() * 68);
        gvy0 = scH * 0.55;
        gg = scH * 4.9;
      }
      fgGifts.push({
        spriteIdx: pickSprite(),
        x0: gx0,
        y0: gy0,
        vx: gvx,
        vy0: gvy0,
        g: gg,
        size: gSize,
        tStart: gtStart,
        rot0: (rng() - 0.5) * 0.6,
        vrot: (gi % 2 === 0 ? 1 : -1) * (1.4 + rng() * 1.1)
      });
    }

    // Accents: 5 candy canes / holly sprigs + 6 stars (mixing gold + aurora emerald!)
    accents.length = 0;
    for (var ai = 0; ai < 5; ai++) {
      var kind = ai % 2 === 0 ? 'candy' : 'holly';
      accents.push({
        kind: kind,
        x0: scW * (0.10 + (ai / 4) * 0.80 + (rng() - 0.5) * 0.08),
        y0: -64,
        vx: scDir * (38 + rng() * 62),
        vy0: scH * (0.42 + rng() * 0.28),
        g: scH * (3.6 + rng() * 1.2),
        size: baseCell * (kind === 'candy' ? 0.56 : 0.52) * (0.9 + rng() * 0.22),
        tStart: 0.20 + ai * 0.095,
        rot0: (rng() - 0.5) * 0.9,
        vrot: (rng() < 0.5 ? -1 : 1) * (2.0 + rng() * 1.8)
      });
    }

    trailStars.length = 0;
    for (var ti = 0; ti < 6; ti++) {
      var isLateFade = ti >= 4;
      var sFrac = isLateFade ? (0.30 + (ti - 4) * 0.36) : (0.16 + ti * 0.19);
      trailStars.push({
        isLate: isLateFade,
        isAurora: ti % 2 === 1, // alternate warm gold & aurora emerald-teal stardust!
        x0: isLateFade ? (scW * sFrac) : 0,
        y0: isLateFade ? (scH * (0.68 + (ti - 4) * 0.09)) : 0,
        sFrac: sFrac,
        tSpawn: isLateFade ? 1.00 : (0.04 + ti * 0.065),
        life: 0.42,
        vx: scDir * (18 + rng() * 26),
        vy: isLateFade ? (scH * 0.08) : (scH * 0.22 + rng() * 60),
        size: isLateFade ? (24 + rng() * 16) : (20 + rng() * 14),
        rot0: rng() * Math.PI,
        vrot: (ti % 2 === 0 ? 1 : -1) * 1.6
      });
    }

    var totalGifts = wallGifts.length + farGifts.length + fgGifts.length;
    var totalAccents = accents.length + trailStars.length;
    activeCounts.gifts = totalGifts;
    activeCounts.accents = totalAccents;
    // 1 Santa + 1 shooting star + gifts + accents = 51..60 (strictly 45..60)
    activeCounts.total = 2 + totalGifts + totalAccents;
  }

  function resize(newW, newH, sx, sy) {
    scW = Math.max(1, newW);
    scH = Math.max(1, newH);
    var scaleMax = Math.max(sx, sy);
    var i;
    for (i = 0; i < wallGifts.length; i++) {
      var wg = wallGifts[i];
      wg.x0 *= sx; wg.y0 *= sy;
      wg.v0 *= sy; wg.g *= sy;
      wg.vxDrift *= sx; wg.size *= scaleMax;
    }
    for (i = 0; i < farGifts.length; i++) {
      farGifts[i].x0 *= sx; farGifts[i].y0 *= sy;
      farGifts[i].vy0 *= sy; farGifts[i].g *= sy; farGifts[i].size *= scaleMax;
    }
    for (i = 0; i < fgGifts.length; i++) {
      fgGifts[i].x0 *= sx; fgGifts[i].y0 *= sy;
      fgGifts[i].vy0 *= sy; fgGifts[i].g *= sy; fgGifts[i].size *= scaleMax;
    }
    for (i = 0; i < accents.length; i++) {
      accents[i].x0 *= sx; accents[i].y0 *= sy;
      accents[i].vy0 *= sy; accents[i].g *= sy; accents[i].size *= scaleMax;
    }
    for (i = 0; i < trailStars.length; i++) {
      trailStars[i].x0 *= sx; trailStars[i].y0 *= sy;
    }
  }

  /* ----------------------------------------------------------------------
     5. KINEMATICS & RENDER PASS (PURE drawImage)
     ---------------------------------------------------------------------- */
  function evalWallGiftY(wg, tSec) {
    var tau = tSec - wg.tStart;
    if (tau <= 0) return wg.y0;
    return wg.y0 + wg.v0 * tau + 0.5 * wg.g * tau * tau;
  }

  function evalSantaPose(tSec) {
    var dur = 0.43;
    var u = clamp01(tSec / dur);
    var spriteW = scH > scW
      ? Math.min(Math.max(scW * 0.68, 240), 340)
      : Math.min(Math.max(scW * 0.36, 300), 460);
    var spriteH = spriteW * (180 / 440);
    var startX = -spriteW * 0.65;
    var endX = scW + spriteW * 0.65;
    var x = scDir === 1 ? lerp(startX, endX, u) : lerp(endX, startX, u);
    var baseY = scH * (scH > scW ? 0.26 : 0.22);
    var arcLift = Math.sin(u * Math.PI) * (scH * 0.07);
    var y = baseY - arcLift;
    var slope = -Math.cos(u * Math.PI) * 0.11 * scDir;
    return { x: x, y: y, w: spriteW, h: spriteH, rot: slope, u: u };
  }

  function drawGift(ctx, sp, x, y, size, rot, alpha) {
    if (!sp || alpha <= 0.01) return;
    if (y < -size || y > scH + size || x < -size || x > scW + size) return;
    var centerOffsetY = ((GIFT_BODY_CENTER_Y - GIFT_CANVAS_SIZE * 0.5) / GIFT_CANVAS_SIZE) * size;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.drawImage(sp, -size * 0.5, -size * 0.5 - centerOffsetY, size, size);
    ctx.restore();
  }

  function render(ctx, elapsedMs, totalDurMs) {
    ensureSprites();

    var vMs = scMode === 'reveal'
      ? (880 + clamp01(elapsedMs / Math.max(1, totalDurMs)) * (FULL_DURATION_MS - 880))
      : elapsedMs;
    var tSec = vMs * 0.001;

    var i, item, y, x, rot, tau;

    // 0. Recycled Aurora atmospheric sky veil during Stage 1 flyby (0–460ms)
    if (scMode === 'full' && vMs < 500 && auroraSkySoftSprite) {
      var veilA = Math.sin(clamp01(vMs / 500) * Math.PI) * 0.85;
      if (veilA > 0.01) {
        ctx.globalAlpha = veilA;
        ctx.drawImage(auroraSkySoftSprite, 0, 0, scW, scH * 0.62);
        ctx.globalAlpha = 1;
      }
    }

    // 0b. Recycled slender diagonal shooting star behind Santa during Stage 1 (70–440ms)
    if (scMode === 'full' && vMs >= 70 && vMs <= 440 && shootingStarSprite) {
      var su = (vMs - 70) / 370;
      var sAlpha = Math.sin(su * Math.PI) * 0.92;
      var sxPos = scDir === 1 ? lerp(scW * 0.42, scW * 0.88, su) : lerp(scW * 0.58, scW * 0.12, su);
      var syPos = lerp(scH * 0.06, scH * 0.24, su);
      var sLen = Math.min(Math.max(scW * 0.16, 110), 180);
      ctx.save();
      ctx.globalAlpha = sAlpha;
      ctx.translate(sxPos, syPos);
      ctx.rotate(scDir * 0.34);
      if (scDir === -1) ctx.scale(-1, 1);
      ctx.drawImage(shootingStarSprite, -sLen, -12, sLen, 24);
      ctx.restore();
    }

    // 1. Layer 0: Smaller background parallax gifts
    if (vMs < 1320) {
      for (i = 0; i < farGifts.length; i++) {
        item = farGifts[i];
        if (tSec < item.tStart) continue;
        tau = tSec - item.tStart;
        y = item.y0 + item.vy0 * tau + 0.5 * item.g * tau * tau;
        if (y > scH + item.size) continue;
        x = item.x0 + item.vx * tau;
        rot = item.rot0 + item.vrot * tau;
        drawGift(ctx, giftSprites[item.spriteIdx], x, y, item.size, rot, item.alpha);
      }
    }

    // Precompute innermost top & bottom opaque edges of the moving gift torrent
    // so the backing aurora curtain never peeks above/below staggered columns
    var maxTopRowEdge = -999;
    var minBotRowEdge = scH + 999;
    for (i = 0; i < wallGifts.length; i++) {
      var wTest = wallGifts[i];
      if (wTest.row === 0 || wTest.row === wallRows - 1) {
        var wyTest = evalWallGiftY(wTest, tSec);
        var halfOpH = (GIFT_OPAQUE_H / GIFT_CANVAS_SIZE) * wTest.size * 0.5;
        if (wTest.row === 0) {
          var opTop = wyTest - halfOpH;
          if (opTop > maxTopRowEdge) maxTopRowEdge = opTop;
        }
        if (wTest.row === wallRows - 1) {
          var opBot = wyTest + halfOpH;
          if (opBot < minBotRowEdge) minBotRowEdge = opBot;
        }
      }
    }

    // 2. Recycled Polar Aurora Night Sky Backing Curtain (locked inside moving gift torrent)
    var curtainTop = Math.max(0, maxTopRowEdge + 28);
    var curtainBot = Math.min(scH, minBotRowEdge - 28);
    if (curtainBot > curtainTop) {
      var curtainAlpha = curtainTop <= 0 ? 1 : clamp01((scH - curtainTop) / (scH * 0.22));
      if (curtainAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = curtainAlpha;
        if (auroraSkySprite) {
          var srcY = (curtainTop / scH) * auroraSkySprite.height;
          var srcH = Math.max(1, ((curtainBot - curtainTop) / scH) * auroraSkySprite.height);
          ctx.drawImage(auroraSkySprite, 0, srcY, auroraSkySprite.width, srcH, 0, curtainTop, scW, curtainBot - curtainTop);
        } else {
          ctx.fillStyle = NAVY_BACKDROP;
          ctx.fillRect(0, curtainTop, scW, curtainBot - curtainTop);
        }
        ctx.restore();
      }
    }

    // 3. Layer 1: Non-stop Accelerating Gift Wall
    for (i = 0; i < wallDrawOrder.length; i++) {
      item = wallGifts[wallDrawOrder[i]];
      if (tSec < item.tStart - 0.02) continue;
      y = evalWallGiftY(item, tSec);
      if (y < -item.size * 0.9 || y > scH + item.size * 0.9) continue;
      var tauDrift = Math.max(0, tSec - item.tStart);
      x = item.x0 + tauDrift * item.vxDrift;
      rot = item.rot0 + tauDrift * item.vrot;
      drawGift(ctx, giftSprites[item.spriteIdx], x, y, item.size, rot, 1);
    }

    // 4. Mid-layer Candy Canes & Holly Sprigs
    for (i = 0; i < accents.length; i++) {
      item = accents[i];
      if (tSec < item.tStart) continue;
      tau = tSec - item.tStart;
      y = item.y0 + item.vy0 * tau + 0.5 * item.g * tau * tau;
      if (y > scH + item.size) continue;
      x = item.x0 + item.vx * tau;
      rot = item.rot0 + item.vrot * tau;
      var spA = item.kind === 'candy' ? candyCaneSprite : hollySprite;
      if (spA) {
        var sw = item.kind === 'candy' ? item.size * 0.75 : item.size;
        ctx.save();
        ctx.globalAlpha = 0.96;
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.drawImage(spA, -sw * 0.5, -item.size * 0.5, sw, item.size);
        ctx.restore();
      }
    }

    // 5. Layer 2: Large foreground hero gifts (pour cleanly BELOW Santa's sleigh!)
    for (i = 0; i < fgGifts.length; i++) {
      item = fgGifts[i];
      if (tSec < item.tStart) continue;
      tau = tSec - item.tStart;
      y = item.y0 + item.vy0 * tau + 0.5 * item.g * tau * tau;
      if (y > scH + item.size) continue;
      x = item.x0 + item.vx * tau;
      rot = item.rot0 + item.vrot * tau;
      drawGift(ctx, giftSprites[item.spriteIdx], x, y, item.size, rot, 1);
    }

    // 6. Santa Sleigh Hero Sprite (above sleigh-drop gifts so Santa waves clearly!)
    if (scMode === 'full' && vMs < 440) {
      var pose = evalSantaPose(tSec);
      var frameIdx = Math.floor(vMs / 110) % 2;
      var hero = santaFrames[frameIdx];
      if (hero) {
        ctx.save();
        ctx.translate(pose.x, pose.y);
        ctx.rotate(pose.rot);
        if (scDir === -1) ctx.scale(-1, 1);
        ctx.drawImage(hero, -pose.w * 0.5, -pose.h * 0.5, pose.w, pose.h);
        ctx.restore();
      }
    }

    // 7. Mixed Warm Gold & Aurora Emerald 4-point stars (Stage 5 fadeout to alpha = 0)
    if (starSprite || auroraStarSprite) {
      var endFade = vMs >= 1320 ? (1 - clamp01((vMs - 1320) / (FULL_DURATION_MS - 1320))) : 1;
      for (i = 0; i < trailStars.length; i++) {
        var st = trailStars[i];
        if (scMode === 'reveal' && !st.isLate) continue;
        if (tSec < st.tSpawn) continue;
        var sTau = tSec - st.tSpawn;
        if (sTau > st.life) continue;
        var sProg = sTau / st.life;
        var sx, sy;
        if (st.isLate) {
          sx = st.x0 + st.vx * sTau;
          sy = st.y0 + st.vy * sTau;
        } else {
          var spawnPose = evalSantaPose(st.tSpawn);
          sx = spawnPose.x - scDir * spawnPose.w * 0.28 + st.vx * sTau;
          sy = spawnPose.y + spawnPose.h * 0.08 + st.vy * sTau;
        }
        var sAlpha = Math.sin(sProg * Math.PI) * endFade;
        if (sAlpha <= 0.01) continue;
        var sSz = st.size * (0.72 + 0.40 * Math.sin(sProg * Math.PI));
        var stImg = st.isAurora && auroraStarSprite ? auroraStarSprite : starSprite;
        ctx.save();
        ctx.globalAlpha = sAlpha;
        ctx.translate(sx, sy);
        ctx.rotate(st.rot0 + st.vrot * sTau);
        ctx.drawImage(stImg, -sSz * 0.5, -sSz * 0.5, sSz, sSz);
        ctx.restore();
      }
    }

    ctx.globalAlpha = 1;
  }

  function getDuration(modeName) {
    return modeName === 'reveal' ? REVEAL_DURATION_MS : FULL_DURATION_MS;
  }

  function getRouteCommitMs() {
    return ROUTE_COMMIT_MS;
  }

  function getStateAt(elapsedMs, modeName) {
    if (modeName === 'reveal') return 'RELEASING';
    if (elapsedMs < 280) return 'COLLAPSING';
    if (elapsedMs < 740) return 'COVERING';
    if (elapsedMs < 940) return 'ROUTE_COMMIT';
    return 'RELEASING';
  }

  function getMetricsCount() {
    return {
      total: activeCounts.total,
      gifts: activeCounts.gifts,
      accents: activeCounts.accents
    };
  }

  window.Zincate.register('Effects.seasonal.santaAvalanche', {
    ensureSprites: ensureSprites,
    reset: reset,
    resize: resize,
    render: render,
    clearZoom: clearZoom,
    getDuration: getDuration,
    getRouteCommitMs: getRouteCommitMs,
    getStateAt: getStateAt,
    getMetricsCount: getMetricsCount
  });
})();
