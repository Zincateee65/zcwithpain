/* ==========================================================================
   Zincate Study Suite — High-Fidelity Botanical Christmas Layer (v7)
   - Pure IIFE, zero dependencies, zero raster/base64, zero global pollution
   - Redesigned Topbar Botanical Garland:
       * <g class="xmas-layer-pine">: Non-repeating 1920px organic pine boughs
         with woody stems, 4-tone layered needle sprays & miniature pinecones
       * <g class="xmas-layer-lights">: Organic draped wire + teardrop glass LED
         bulbs with sockets, specular highlights & radialGradient glows
       * <g class="xmas-layer-ornaments">: Glass baubles (ruby, champagne, emerald)
         with fluted metallic crown caps, hanging rings & specular reflections
       * <g class="xmas-layer-bow">: Sculpted 3D satin red ribbon bow with fold
         cavities, silk ridge highlights & flowing swallowtail ends
   - Footer Snow Accumulation + Pines + Snowman + Gifts + Always-Smooth Snowfall
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'zincate_xmas_theme_v1';
  var BANNER_DISMISS_KEY = 'zincate_xmas_banner_dismissed_v1';
  var THEME_CLASS = 'theme-xmas';
  var FOCUS_CLASS = 'xmas-focus-snow';
  var SVG_NS = 'http://www.w3.org/2000/svg';

  var enabled = true;
  var canvas = null;
  var ctx = null;
  var width = 0;
  var height = 0;
  var dpr = 1;
  var flakes = [];
  var burstParticles = [];
  var rafId = null;
  var lastTime = 0;
  var resizeTimer = null;
  var isDark = false;
  var gentleMotion = false;

  var toggleBtn = null;
  var bannerEl = null;
  var topbarGarlandEl = null;
  var footerSceneEl = null;

  var SUBMIT_DIRECT_IDS = {
    btnConfirmSubmitNow: true,
    btnPreviewSubmit: true,
    essayBtnFinishExam: true,
    essayBtnSaveResult: true,
    mpExamSubmit: true,
    mpExamSaveHistory: true,
    mpBtnSubmitExam: true
  };

  var SUBMIT_MAYBE_MODAL_IDS = {
    btnSubmitExam: true,
    btnSubmitExamSide: true,
    btnPracSubmitBatch: true
  };

  function safeGetLocal(key, fallback) {
    try {
      var v = window.localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }

  function safeSetLocal(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (e) {
      // Ignore storage errors
    }
  }

  function safeGetSession(key) {
    try {
      return window.sessionStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSetSession(key, val) {
    try {
      window.sessionStorage.setItem(key, val);
    } catch (e) {
      // Ignore storage errors
    }
  }

  function svgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) {
          el.setAttribute(k, String(attrs[k]));
        }
      }
    }
    return el;
  }

  // Deterministic PRNG for organic, non-repeating handcrafted botanical placement
  function createRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function readThemeMode() {
    isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function readMotionPreference() {
    if (typeof window.matchMedia === 'function') {
      gentleMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } else {
      gentleMotion = false;
    }
  }

  function getTargetFlakeCount() {
    return window.innerWidth < 768 ? 24 : 44;
  }

  function createFlake(randomY) {
    var isCrystal = Math.random() < 0.36;
    var radius = isCrystal
      ? (4.6 + Math.random() * 2.8)
      : (1.8 + Math.random() * 2.2);
    return {
      x: Math.random() * (width || window.innerWidth),
      y: randomY ? Math.random() * (height || window.innerHeight) : -10 - Math.random() * 28,
      r: radius,
      isCrystal: isCrystal,
      vy: isCrystal ? (20 + Math.random() * 22) : (24 + Math.random() * 26),
      amp: 12 + Math.random() * 20,
      freq: 0.45 + Math.random() * 0.75,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.65,
      alpha: Math.random()
    };
  }

  function initFlakes() {
    var target = getTargetFlakeCount();
    flakes = [];
    for (var i = 0; i < target; i++) {
      flakes.push(createFlake(true));
    }
  }

  function ensureCanvas() {
    if (canvas && canvas.parentNode) return canvas;
    var existing = document.getElementById('xmasSnowCanvas');
    if (existing) {
      canvas = existing;
      ctx = canvas.getContext('2d');
      return canvas;
    }
    canvas = document.createElement('canvas');
    canvas.id = 'xmasSnowCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '40';
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');
    resizeCanvas();
    initFlakes();
    return canvas;
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var target = getTargetFlakeCount();
    if (flakes.length > target) {
      flakes.length = target;
    } else {
      while (flakes.length < target) {
        flakes.push(createFlake(true));
      }
    }
  }

  function isPrintingOrModalOpen() {
    var b = document.body;
    if (!b) return false;
    if (b.classList.contains('is-printing-mp') || b.classList.contains('is-printing-exam')) {
      return true;
    }
    return !!document.getElementById('mpPrintModal');
  }

  function shouldAnimate() {
    return enabled && document.visibilityState !== 'hidden' && !isPrintingOrModalOpen();
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTime = 0;
  }

  function clearCanvas() {
    if (ctx && canvas) {
      ctx.clearRect(0, 0, width || canvas.width, height || canvas.height);
    }
  }

  function startLoop() {
    if (!enabled || isPrintingOrModalOpen()) {
      stopLoop();
      return;
    }
    ensureCanvas();
    canvas.hidden = false;

    if (document.visibilityState === 'hidden') {
      stopLoop();
      return;
    }

    if (rafId === null) {
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function drawCrystalFlake(c, r) {
    c.beginPath();
    for (var k = 0; k < 3; k++) {
      var a = (k * Math.PI) / 3;
      var cosA = Math.cos(a);
      var sinA = Math.sin(a);
      c.moveTo(-cosA * r, -sinA * r);
      c.lineTo(cosA * r, sinA * r);

      var br = r * 0.62;
      var twig = r * 0.28;
      var a1 = a + 0.55;
      var a2 = a - 0.55;
      c.moveTo(cosA * br, sinA * br);
      c.lineTo(cosA * br + Math.cos(a1) * twig, sinA * br + Math.sin(a1) * twig);
      c.moveTo(cosA * br, sinA * br);
      c.lineTo(cosA * br + Math.cos(a2) * twig, sinA * br + Math.sin(a2) * twig);

      c.moveTo(-cosA * br, -sinA * br);
      c.lineTo(-cosA * br - Math.cos(a1) * twig, -sinA * br - Math.sin(a1) * twig);
      c.moveTo(-cosA * br, -sinA * br);
      c.lineTo(-cosA * br - Math.cos(a2) * twig, -sinA * br - Math.sin(a2) * twig);
    }
    c.stroke();
  }

  function drawStar(c, x, y, r) {
    c.beginPath();
    c.moveTo(x - r, y);
    c.lineTo(x + r, y);
    c.moveTo(x, y - r);
    c.lineTo(x, y + r);
    var d = r * 0.68;
    c.moveTo(x - d, y - d);
    c.lineTo(x + d, y + d);
    c.moveTo(x + d, y - d);
    c.lineTo(x - d, y + d);
    c.stroke();
  }

  function drawFrame(dt, now) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    var speedScale = gentleMotion ? 0.72 : 1.0;
    var stepDt = dt * speedScale;
    var tSec = now * 0.001;

    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      if (stepDt > 0) {
        f.y += f.vy * stepDt;
        f.x += Math.sin(tSec * f.freq + f.phase) * f.amp * stepDt;
        f.rot += f.vrot * stepDt;

        if (f.y - f.r > height + 6) {
          f.y = -f.r - 6;
          f.x = Math.random() * width;
        }
        if (f.x < -14) f.x = width + 14;
        else if (f.x > width + 14) f.x = -14;
      }

      if (f.isCrystal) {
        var cOp = isDark
          ? (0.44 + f.alpha * 0.36)
          : (0.44 + f.alpha * 0.32);
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.lineWidth = 1.15;
        ctx.lineCap = 'round';
        ctx.strokeStyle = isDark
          ? 'rgba(213, 233, 255, ' + cOp.toFixed(3) + ')'
          : 'rgba(130, 168, 206, ' + cOp.toFixed(3) + ')';
        drawCrystalFlake(ctx, f.r);
        ctx.restore();
      } else {
        var oOp = isDark
          ? (0.40 + f.alpha * 0.40)
          : (0.34 + f.alpha * 0.30);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? 'rgba(213, 233, 255, ' + oOp.toFixed(3) + ')'
          : 'rgba(145, 180, 214, ' + oOp.toFixed(3) + ')';
        ctx.fill();
      }
    }

    if (burstParticles.length > 0 && dt > 0) {
      for (var j = burstParticles.length - 1; j >= 0; j--) {
        var p = burstParticles[j];
        p.age += dt;
        if (p.age >= p.life) {
          burstParticles.splice(j, 1);
          continue;
        }
        p.vy += p.gravity * dt;
        p.vx *= 0.992;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;

        var progress = p.age / p.life;
        var fade = progress < 0.15 ? progress / 0.15 : 1 - (progress - 0.15) / 0.85;
        var alpha = Math.max(0, Math.min(1, fade * p.maxAlpha));

        ctx.save();
        ctx.globalAlpha = alpha;
        if (p.kind === 'flake') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.3;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          drawStar(ctx, 0, 0, p.size);
        } else if (p.kind === 'glitter') {
          ctx.fillStyle = p.color;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillRect(-p.size * 0.7, -p.size * 0.38, p.size * 1.4, p.size * 0.76);
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }

  function tick(now) {
    rafId = null;
    if (!shouldAnimate() || !ctx) {
      return;
    }

    var dt = (now - lastTime) / 1000;
    lastTime = now;
    if (dt < 0 || dt > 0.1) dt = 0.016;

    drawFrame(dt, now);
    rafId = window.requestAnimationFrame(tick);
  }

  function celebrate() {
    if (!enabled || isPrintingOrModalOpen()) return;
    ensureCanvas();
    resizeCanvas();

    var count = 42;
    var gold = isDark ? '#ffd36a' : '#e8b84f';
    var ruby = isDark ? '#e94b52' : '#dc4248';
    var snow = isDark ? '#d5e9ff' : '#8eb3d8';

    for (var i = 0; i < count; i++) {
      var fromLeft = i % 2 === 0;
      var originX = fromLeft ? width * (0.04 + Math.random() * 0.08) : width * (0.88 + Math.random() * 0.08);
      var originY = 12 + Math.random() * 28;
      var angle = fromLeft
        ? (0.18 + Math.random() * 0.72)
        : (Math.PI - 0.18 - Math.random() * 0.72);
      var speed = 150 + Math.random() * 210;

      var r = Math.random();
      var kind = r < 0.38 ? 'flake' : (r < 0.74 ? 'glitter' : 'dot');
      var color = kind === 'flake' ? snow : (kind === 'glitter' ? gold : ruby);

      burstParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.55 - 35,
        gravity: 170 + Math.random() * 90,
        size: kind === 'flake' ? (3.8 + Math.random() * 2.6) : (3 + Math.random() * 2.5),
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 5,
        age: 0,
        life: 1.9 + Math.random() * 0.5,
        maxAlpha: 0.92,
        kind: kind,
        color: color
      });
    }

    startLoop();
  }

  function updateFocusSnowState() {
    if (!document.body) return;
    var hash = (window.location.hash || '').toLowerCase();
    var inExamRoute = hash.indexOf('/exam') !== -1;

    var mcqActive = document.getElementById('examActiveView');
    var mcqRunning = !!(mcqActive && !mcqActive.hidden);

    var essayTimer = document.getElementById('essayExamTimerDisplay');
    var essayRunning = !!(essayTimer && essayTimer.offsetParent !== null);

    var mpTimer = document.getElementById('mpExamTimerText');
    var mpRunning = !!(
      mpTimer &&
      mpTimer.offsetParent !== null &&
      mpTimer.textContent &&
      mpTimer.textContent.indexOf('Đã nộp') === -1
    );

    var shouldFocus = inExamRoute || mcqRunning || essayRunning || mpRunning;
    document.body.classList.toggle(FOCUS_CLASS, enabled && shouldFocus);
  }

  /* ========================================================================
     HIGH-FIDELITY BOTANICAL VECTOR BUILDERS (TOPBAR GARLAND, BAUBLES, BOW)
     ======================================================================== */
  function createSnowflakeSvg(size) {
    var svg = svgEl('svg', {
      viewBox: '0 0 24 24',
      width: size,
      height: size,
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.8',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true'
    });

    var paths = [
      'M12 2.5v19',
      'M3.8 7.25l16.4 9.5',
      'M20.2 7.25l-16.4 9.5',
      'M9.5 5l2.5 2.2L14.5 5',
      'M9.5 19l2.5-2.2L14.5 19',
      'M5.2 10.6l2.8-.6-.8-2.7',
      'M18.8 13.4l-2.8.6.8 2.7',
      'M18.8 10.6l-2.8-.6.8-2.7',
      'M5.2 13.4l2.8.6-.8 2.7'
    ];
    for (var i = 0; i < paths.length; i++) {
      svg.appendChild(svgEl('path', { d: paths[i] }));
    }
    return svg;
  }

  // Append shared material gradients (Glass Baubles, Metallic Caps, Teardrop LED Glows)
  function appendSharedDefs(defs, prefix) {
    function addRadial(id, cx, cy, r, fx, fy, stops) {
      var rg = svgEl('radialGradient', {
        id: prefix + id,
        cx: cx, cy: cy, r: r, fx: fx, fy: fy
      });
      for (var i = 0; i < stops.length; i++) {
        rg.appendChild(svgEl('stop', stops[i]));
      }
      defs.appendChild(rg);
    }

    function addLinear(id, x1, y1, x2, y2, stops) {
      var lg = svgEl('linearGradient', {
        id: prefix + id,
        x1: x1, y1: y1, x2: x2, y2: y2
      });
      for (var i = 0; i < stops.length; i++) {
        lg.appendChild(svgEl('stop', stops[i]));
      }
      defs.appendChild(lg);
    }

    // LED radial halos (zero heavy blur filter — pure crisp radial gradient)
    addRadial('GlowGold', '50%', '50%', '50%', '50%', '50%', [
      { offset: '0%', 'stop-color': 'var(--xmas-led-gold-core)', 'stop-opacity': '0.9' },
      { offset: '38%', 'stop-color': 'var(--xmas-led-gold-glow)', 'stop-opacity': '0.55' },
      { offset: '100%', 'stop-color': 'var(--xmas-led-gold-mid)', 'stop-opacity': '0' }
    ]);
    addRadial('GlowRed', '50%', '50%', '50%', '50%', '50%', [
      { offset: '0%', 'stop-color': 'var(--xmas-led-red-core)', 'stop-opacity': '0.88' },
      { offset: '38%', 'stop-color': 'var(--xmas-led-red-glow)', 'stop-opacity': '0.50' },
      { offset: '100%', 'stop-color': 'var(--xmas-led-red-mid)', 'stop-opacity': '0' }
    ]);
    addRadial('GlowGreen', '50%', '50%', '50%', '50%', '50%', [
      { offset: '0%', 'stop-color': 'var(--xmas-led-green-core)', 'stop-opacity': '0.85' },
      { offset: '38%', 'stop-color': 'var(--xmas-led-green-glow)', 'stop-opacity': '0.45' },
      { offset: '100%', 'stop-color': 'var(--xmas-led-green-mid)', 'stop-opacity': '0' }
    ]);

    // LED Glass Bulb Body Gradients
    addRadial('BulbGold', '42%', '34%', '65%', '38%', '28%', [
      { offset: '0%', 'stop-color': 'var(--xmas-led-gold-core)' },
      { offset: '55%', 'stop-color': 'var(--xmas-led-gold-mid)' },
      { offset: '100%', 'stop-color': 'var(--xmas-champ-deep)' }
    ]);
    addRadial('BulbRed', '42%', '34%', '65%', '38%', '28%', [
      { offset: '0%', 'stop-color': 'var(--xmas-led-red-core)' },
      { offset: '55%', 'stop-color': 'var(--xmas-led-red-mid)' },
      { offset: '100%', 'stop-color': 'var(--xmas-ruby-deep)' }
    ]);
    addRadial('BulbGreen', '42%', '34%', '65%', '38%', '28%', [
      { offset: '0%', 'stop-color': 'var(--xmas-led-green-core)' },
      { offset: '55%', 'stop-color': 'var(--xmas-led-green-mid)' },
      { offset: '100%', 'stop-color': 'var(--xmas-em-deep)' }
    ]);

    // Glass Bauble 3D Sphere Gradients (Ruby, Champagne Gold, Emerald)
    addRadial('BaubleRuby', '50%', '50%', '55%', '34%', '30%', [
      { offset: '0%', 'stop-color': 'var(--xmas-ruby-hi)' },
      { offset: '36%', 'stop-color': 'var(--xmas-ruby-mid)' },
      { offset: '82%', 'stop-color': 'var(--xmas-ruby-deep)' },
      { offset: '100%', 'stop-color': 'var(--xmas-ruby-bounce)' }
    ]);
    addRadial('BaubleGold', '50%', '50%', '55%', '34%', '30%', [
      { offset: '0%', 'stop-color': 'var(--xmas-champ-hi)' },
      { offset: '38%', 'stop-color': 'var(--xmas-champ-mid)' },
      { offset: '82%', 'stop-color': 'var(--xmas-champ-deep)' },
      { offset: '100%', 'stop-color': 'var(--xmas-champ-bounce)' }
    ]);
    addRadial('BaubleEmerald', '50%', '50%', '55%', '34%', '30%', [
      { offset: '0%', 'stop-color': 'var(--xmas-em-hi)' },
      { offset: '38%', 'stop-color': 'var(--xmas-em-mid)' },
      { offset: '82%', 'stop-color': 'var(--xmas-em-deep)' },
      { offset: '100%', 'stop-color': 'var(--xmas-em-bounce)' }
    ]);

    // Metallic Fluted Bauble Cap Gradient
    addLinear('MetalCap', '0%', '0%', '100%', '0%', [
      { offset: '0%', 'stop-color': 'var(--xmas-cap-deep)' },
      { offset: '32%', 'stop-color': 'var(--xmas-cap-hi)' },
      { offset: '65%', 'stop-color': 'var(--xmas-cap-mid)' },
      { offset: '100%', 'stop-color': 'var(--xmas-cap-deep)' }
    ]);
  }

  // Draw a realistic botanical pine branchlet with woody stem + individual curved pine needles
  function buildPineBranchPaths(x0, y0, angleDeg, len, needleLen, density, rng) {
    var rad = (angleDeg * Math.PI) / 180;
    var cosA = Math.cos(rad);
    var sinA = Math.sin(rad);
    var x1 = x0 + cosA * len;
    var y1 = y0 + sinA * len;

    var backD = '';
    var midD = '';
    var tipD = '';

    var steps = Math.max(4, Math.floor(len * density));
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var bx = x0 + (x1 - x0) * t;
      var by = y0 + (y1 - y0) * t;
      // Taper needle length naturally near tip
      var taper = 1 - t * 0.34;
      for (var side = -1; side <= 1; side += 2) {
        var spread = (0.48 + rng() * 0.42) * side;
        var nAngle = rad + spread;
        var nLen = needleLen * taper * (0.76 + rng() * 0.46);
        var nx = bx + Math.cos(nAngle) * nLen;
        var ny = by + Math.sin(nAngle) * nLen;
        // Subtle organic curve control point
        var cx = (bx + nx) * 0.5 + Math.cos(nAngle + side * 0.3) * (nLen * 0.14);
        var cy = (by + ny) * 0.5 + Math.sin(nAngle + side * 0.3) * (nLen * 0.14);
        var seg = 'M' + bx.toFixed(1) + ' ' + by.toFixed(1) +
                  'Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + nx.toFixed(1) + ' ' + ny.toFixed(1);

        var layerPick = rng();
        if (layerPick < 0.34) backD += seg;
        else if (layerPick < 0.72) midD += seg;
        else tipD += seg;
      }
    }

    var stemD = 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + 'L' + x1.toFixed(1) + ' ' + y1.toFixed(1);
    return { stem: stemD, back: backD, mid: midD, tip: tipD };
  }

  // Draw a miniature botanical pinecone with overlapping scales
  function appendPinecone(parent, cx, cy, rotDeg, scale) {
    var g = svgEl('g', {
      transform: 'translate(' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ') rotate(' + rotDeg.toFixed(1) + ') scale(' + scale.toFixed(2) + ')'
    });
    // Base silhouette
    g.appendChild(svgEl('ellipse', {
      cx: '0', cy: '0', rx: '4.6', ry: '6.8',
      fill: 'var(--xmas-cone-dark)'
    }));
    // Overlapping botanical scales (3 rows)
    var scales = [
      { d: 'M-3.4 -4.2 Q0 -1.8 3.4 -4.2 Q1.5 -5.8 -1.5 -5.8 Z', fill: 'var(--xmas-cone-mid)' },
      { d: 'M-4.3 -1.2 Q0 1.6 4.3 -1.2 Q2.2 -3.2 -2.2 -3.2 Z', fill: 'var(--xmas-cone-mid)' },
      { d: 'M-4.1 2.0 Q0 4.8 4.1 2.0 Q2.0 0.0 -2.0 0.0 Z', fill: 'var(--xmas-cone-mid)' },
      { d: 'M-2.6 4.6 Q0 6.8 2.6 4.6 Q1.2 3.2 -1.2 3.2 Z', fill: 'var(--xmas-cone-tip)' }
    ];
    for (var i = 0; i < scales.length; i++) {
      g.appendChild(svgEl('path', { d: scales[i].d, fill: scales[i].fill }));
    }
    // Sunlit scale edge highlights
    g.appendChild(svgEl('path', {
      d: 'M-3.2 -1.0 Q0 0.8 3.2 -1.0 M-3.0 2.1 Q0 3.9 3.0 2.1',
      stroke: 'var(--xmas-cone-tip)',
      'stroke-width': '0.75',
      'stroke-linecap': 'round',
      fill: 'none',
      opacity: '0.82'
    }));
    parent.appendChild(g);
  }

  // Draw a realistic teardrop glass LED bulb with socket, specular highlight & radial halo
  function appendTeardropLed(parent, x, y, rotDeg, scale, tone, animCls, prefix) {
    var glowId = tone === 'gold' ? 'GlowGold' : (tone === 'red' ? 'GlowRed' : 'GlowGreen');
    var bulbId = tone === 'gold' ? 'BulbGold' : (tone === 'red' ? 'BulbRed' : 'BulbGreen');

    var g = svgEl('g', {
      'class': animCls,
      transform: 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + rotDeg.toFixed(1) + ') scale(' + scale.toFixed(2) + ')'
    });

    // Expanding warm radial halo around bulb tip (independently pulsed)
    g.appendChild(svgEl('circle', {
      'class': 'xmas-led-halo',
      cx: '0', cy: '6.4', r: '12.5',
      fill: 'url(#' + prefix + glowId + ')'
    }));
    // Ribbed dark socket collar attached to wire (stays solid & grounded)
    g.appendChild(svgEl('rect', {
      x: '-1.6', y: '0', width: '3.2', height: '2.8', rx: '0.7',
      fill: 'var(--xmas-socket-color)'
    }));
    g.appendChild(svgEl('line', {
      x1: '-1.5', y1: '1.3', x2: '1.5', y2: '1.3',
      stroke: 'rgba(255,255,255,0.18)', 'stroke-width': '0.5'
    }));
    // Twinkling glass bulb body + specular highlight
    var bodyG = svgEl('g', { 'class': 'xmas-led-body' });
    bodyG.appendChild(svgEl('path', {
      d: 'M-1.5 2.6 C-3.2 4.6, -2.7 8.4, 0 9.6 C2.7 8.4, 3.2 4.6, 1.5 2.6 Z',
      fill: 'url(#' + prefix + bulbId + ')'
    }));
    bodyG.appendChild(svgEl('path', {
      d: 'M-1.2 4.1 C-1.7 5.3, -1.4 6.8, -0.5 7.7',
      stroke: '#ffffff',
      'stroke-width': '0.75',
      'stroke-linecap': 'round',
      fill: 'none',
      opacity: '0.88'
    }));
    g.appendChild(bodyG);

    parent.appendChild(g);
  }

  // Draw a high-fidelity 3D Glass Bauble with metallic fluted crown, ring, specular & bounce light
  function appendGlassBauble(parent, x, y, r, tone, wireTopY, prefix, withFiligree) {
    var gradId = tone === 'ruby' ? 'BaubleRuby' : (tone === 'gold' ? 'BaubleGold' : 'BaubleEmerald');
    var g = svgEl('g');

    // Fine metallic hanging thread
    if (wireTopY !== null && wireTopY < y - r - 3) {
      g.appendChild(svgEl('line', {
        x1: x.toFixed(1), y1: wireTopY.toFixed(1),
        x2: x.toFixed(1), y2: (y - r - 3.6).toFixed(1),
        stroke: 'var(--xmas-cap-mid)',
        'stroke-width': '0.85',
        opacity: '0.85'
      }));
    }

    // Metallic hanging ring
    g.appendChild(svgEl('circle', {
      cx: x.toFixed(1), cy: (y - r - 3.6).toFixed(1), r: '1.6',
      fill: 'none',
      stroke: 'var(--xmas-cap-hi)',
      'stroke-width': '0.95'
    }));

    // Fluted metallic crown cap
    var capW = Math.max(4.6, r * 0.56);
    var capH = Math.max(2.6, r * 0.30);
    g.appendChild(svgEl('rect', {
      x: (x - capW * 0.5).toFixed(1),
      y: (y - r - capH + 0.6).toFixed(1),
      width: capW.toFixed(1),
      height: capH.toFixed(1),
      rx: '0.9',
      fill: 'url(#' + prefix + 'MetalCap)'
    }));

    // Main 3D glass sphere
    g.appendChild(svgEl('circle', {
      cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(1),
      fill: 'url(#' + prefix + gradId + ')'
    }));

    // Optional delicate gold filigree band on hero baubles
    if (withFiligree && r >= 8.5) {
      g.appendChild(svgEl('path', {
        d: 'M' + (x - r * 0.92).toFixed(1) + ' ' + (y + r * 0.08).toFixed(1) +
           ' Q' + x.toFixed(1) + ' ' + (y + r * 0.42).toFixed(1) +
           ' ' + (x + r * 0.92).toFixed(1) + ' ' + (y + r * 0.08).toFixed(1),
        fill: 'none',
        stroke: 'var(--xmas-cap-hi)',
        'stroke-width': '0.95',
        opacity: '0.68'
      }));
      g.appendChild(svgEl('circle', {
        cx: x.toFixed(1), cy: (y + r * 0.25).toFixed(1), r: '1.05',
        fill: 'var(--xmas-cap-hi)', opacity: '0.85'
      }));
      g.appendChild(svgEl('circle', {
        cx: (x - r * 0.44).toFixed(1), cy: (y + r * 0.19).toFixed(1), r: '0.75',
        fill: 'var(--xmas-cap-hi)', opacity: '0.75'
      }));
      g.appendChild(svgEl('circle', {
        cx: (x + r * 0.44).toFixed(1), cy: (y + r * 0.19).toFixed(1), r: '0.75',
        fill: 'var(--xmas-cap-hi)', opacity: '0.75'
      }));
    }

    // Curved window-light specular reflection on upper-left glass
    g.appendChild(svgEl('path', {
      d: 'M' + (x - r * 0.56).toFixed(1) + ' ' + (y - r * 0.12).toFixed(1) +
         ' A' + (r * 0.62).toFixed(1) + ' ' + (r * 0.62).toFixed(1) + ' 0 0 1 ' +
         (x - r * 0.14).toFixed(1) + ' ' + (y - r * 0.58).toFixed(1),
      fill: 'none',
      stroke: '#ffffff',
      'stroke-width': Math.max(1.2, r * 0.19).toFixed(1),
      'stroke-linecap': 'round',
      opacity: '0.58'
    }));

    // Secondary crisp pinpoint glint
    g.appendChild(svgEl('circle', {
      cx: (x - r * 0.36).toFixed(1),
      cy: (y - r * 0.42).toFixed(1),
      r: Math.max(0.8, r * 0.13).toFixed(1),
      fill: '#ffffff',
      opacity: '0.82'
    }));

    // Subtle rim bounce light on lower-right curve
    g.appendChild(svgEl('path', {
      d: 'M' + (x + r * 0.18).toFixed(1) + ' ' + (y + r * 0.72).toFixed(1) +
         ' A' + (r * 0.74).toFixed(1) + ' ' + (r * 0.74).toFixed(1) + ' 0 0 0 ' +
         (x + r * 0.70).toFixed(1) + ' ' + (y + r * 0.24).toFixed(1),
      fill: 'none',
      stroke: '#ffffff',
      'stroke-width': '0.75',
      'stroke-linecap': 'round',
      opacity: '0.26'
    }));

    parent.appendChild(g);
  }

  // Sculpted 3D Satin Red Ribbon Bow (with fold cavities, creases, pleated knot & flowing tails)
  function createSculptedBowSvg() {
    var svg = svgEl('svg', {
      'class': 'xmas-garland-bow-wrap',
      viewBox: '0 0 64 42',
      width: '58',
      height: '38',
      fill: 'none',
      'aria-hidden': 'true'
    });

    var defs = svgEl('defs');
    function lin(id, x1, y1, x2, y2, stops) {
      var lg = svgEl('linearGradient', { id: id, x1: x1, y1: y1, x2: x2, y2: y2 });
      for (var i = 0; i < stops.length; i++) lg.appendChild(svgEl('stop', stops[i]));
      defs.appendChild(lg);
    }
    lin('xmasBowLoopL', '0%', '0%', '100%', '100%', [
      { offset: '0%', 'stop-color': 'var(--xmas-bow-hi)' },
      { offset: '55%', 'stop-color': 'var(--xmas-bow-mid)' },
      { offset: '100%', 'stop-color': 'var(--xmas-bow-deep)' }
    ]);
    lin('xmasBowLoopR', '100%', '0%', '0%', '100%', [
      { offset: '0%', 'stop-color': 'var(--xmas-bow-hi)' },
      { offset: '55%', 'stop-color': 'var(--xmas-bow-mid)' },
      { offset: '100%', 'stop-color': 'var(--xmas-bow-deep)' }
    ]);
    lin('xmasBowTail', '0%', '0%', '100%', '100%', [
      { offset: '0%', 'stop-color': 'var(--xmas-bow-deep)' },
      { offset: '45%', 'stop-color': 'var(--xmas-bow-mid)' },
      { offset: '100%', 'stop-color': 'var(--xmas-bow-hi)' }
    ]);
    lin('xmasBowKnot', '0%', '0%', '0%', '100%', [
      { offset: '0%', 'stop-color': 'var(--xmas-bow-hi)' },
      { offset: '55%', 'stop-color': 'var(--xmas-bow-mid)' },
      { offset: '100%', 'stop-color': 'var(--xmas-bow-deep)' }
    ]);
    svg.appendChild(defs);

    var gBow = svgEl('g', { 'class': 'xmas-layer-bow' });

    // Flowing asymmetric swallowtail ribbon tails (back layer)
    gBow.appendChild(svgEl('path', {
      d: 'M29 17 C24 23, 18 29, 13 38 L19.5 34.5 L22.5 40 C26 32, 29 24, 32 18 Z',
      fill: 'url(#xmasBowTail)'
    }));
    gBow.appendChild(svgEl('path', {
      d: 'M35 17 C41 24, 47 29, 52 36.5 L45.5 33.8 L43.5 39.2 C39 31.5, 36 24, 33 18 Z',
      fill: 'url(#xmasBowTail)'
    }));
    // Subtle underside fold shadow on tails near knot
    gBow.appendChild(svgEl('path', {
      d: 'M29 17 L24 25 L29.5 23 Z M35 17 L40 25 L34.5 23 Z',
      fill: 'var(--xmas-bow-cavity)',
      opacity: '0.52'
    }));

    // Left Satin Loop (outer body + dark inner fold cavity + silk crease highlight)
    gBow.appendChild(svgEl('path', {
      d: 'M30 14 C23 4.5, 9 2.5, 5.5 11.5 C3 18.2, 11 23.8, 22 20.5 C26 19.3, 28.5 17.5, 30 16 Z',
      fill: 'url(#xmasBowLoopL)'
    }));
    gBow.appendChild(svgEl('path', {
      d: 'M28 15.2 C21 10.2, 12.5 10.6, 11.2 14.5 C10.4 17.2, 16.5 18.4, 24 16.8 Z',
      fill: 'var(--xmas-bow-cavity)',
      opacity: '0.62'
    }));
    gBow.appendChild(svgEl('path', {
      d: 'M26.5 11.8 C20.5 6.8, 12 6.4, 8.6 10.6',
      stroke: 'rgba(255, 225, 228, 0.55)',
      'stroke-width': '1.25',
      'stroke-linecap': 'round',
      fill: 'none'
    }));

    // Right Satin Loop (slightly larger/asymmetric for organic hand-tied feel)
    gBow.appendChild(svgEl('path', {
      d: 'M34 14 C41.5 4, 55.5 3, 58.8 12.2 C61.2 19, 52.8 24.4, 42 20.8 C38 19.5, 35.5 17.5, 34 16 Z',
      fill: 'url(#xmasBowLoopR)'
    }));
    gBow.appendChild(svgEl('path', {
      d: 'M36 15.2 C43 10.2, 51.5 10.8, 52.6 14.8 C53.4 17.4, 47.2 18.5, 40 16.8 Z',
      fill: 'var(--xmas-bow-cavity)',
      opacity: '0.62'
    }));
    gBow.appendChild(svgEl('path', {
      d: 'M37.5 11.8 C43.5 6.8, 52 6.8, 55.4 11.2',
      stroke: 'rgba(255, 225, 228, 0.55)',
      'stroke-width': '1.25',
      'stroke-linecap': 'round',
      fill: 'none'
    }));

    // Dimensional Pleated Center Knot
    gBow.appendChild(svgEl('path', {
      d: 'M28.2 11.2 C29.8 9.8, 34.2 9.8, 35.8 11.2 C36.8 13.6, 36.8 17.4, 35.6 19.4 C34 20.6, 30 20.6, 28.4 19.4 C27.2 17.4, 27.2 13.6, 28.2 11.2 Z',
      fill: 'url(#xmasBowKnot)'
    }));
    // Knot crease folds & satin highlight
    gBow.appendChild(svgEl('path', {
      d: 'M29.4 12.2 Q32 13.5 34.6 12.2',
      stroke: 'rgba(255, 232, 234, 0.52)',
      'stroke-width': '1',
      'stroke-linecap': 'round',
      fill: 'none'
    }));
    gBow.appendChild(svgEl('path', {
      d: 'M29.5 18.0 Q32 16.8 34.5 18.0',
      stroke: 'var(--xmas-bow-cavity)',
      'stroke-width': '0.9',
      'stroke-linecap': 'round',
      fill: 'none',
      opacity: '0.45'
    }));

    svg.appendChild(gBow);
    return svg;
  }

  // Asymmetric Cascading Corner Botanical Cluster + High-Fidelity Glass Baubles
  function createCornerClusterSvg(sideClass) {
    var isLeft = sideClass === 'is-left';
    var prefix = isLeft ? 'xmasCL_' : 'xmasCR_';
    var rng = createRng(isLeft ? 20261224 : 20261225);

    var svg = svgEl('svg', {
      'class': 'xmas-garland-corner ' + sideClass,
      viewBox: '0 0 116 124',
      preserveAspectRatio: isLeft ? 'xMinYMin meet' : 'xMaxYMin meet',
      fill: 'none',
      'aria-hidden': 'true'
    });

    var defs = svgEl('defs');
    appendSharedDefs(defs, prefix);
    svg.appendChild(defs);

    // 4 Semantic Layers: pine, lights, ornaments
    var gPine = svgEl('g', { 'class': 'xmas-layer-pine' });
    var gLights = svgEl('g', { 'class': 'xmas-layer-lights' });
    var gOrnaments = svgEl('g', { 'class': 'xmas-layer-ornaments' });

    // Lush cascading corner pine boughs extending naturally down the outer gutter
    var branches = isLeft ? [
      { x: -2, y: 2, a: 8, l: 92, nl: 9.4 },
      { x: 0, y: 5, a: 28, l: 48, nl: 10.6 },
      { x: 2, y: 10, a: 58, l: 54, nl: 10.8 },
      { x: 0, y: 16, a: 82, l: 52, nl: 10.2 },
      { x: 18, y: 3, a: 14, l: 44, nl: 8.6 },
      { x: 8, y: 18, a: 46, l: 38, nl: 9.2 },
      { x: 46, y: 1, a: 9, l: 56, nl: 8.0 }
    ] : [
      { x: 118, y: 2, a: 172, l: 94, nl: 9.4 },
      { x: 116, y: 6, a: 152, l: 50, nl: 10.6 },
      { x: 114, y: 10, a: 122, l: 54, nl: 10.8 },
      { x: 116, y: 16, a: 98, l: 52, nl: 10.2 },
      { x: 98, y: 3, a: 166, l: 44, nl: 8.6 },
      { x: 108, y: 18, a: 134, l: 38, nl: 9.2 },
      { x: 70, y: 1, a: 171, l: 56, nl: 8.0 }
    ];

    var allStems = '';
    var allBack = '';
    var allMid = '';
    var allTip = '';
    for (var i = 0; i < branches.length; i++) {
      var b = branches[i];
      var res = buildPineBranchPaths(b.x, b.y, b.a, b.l, b.nl, 0.34, rng);
      allStems += res.stem;
      allBack += res.back;
      allMid += res.mid;
      allTip += res.tip;
    }

    // Layered botanical pine rendering (shadow -> stem -> mid -> sunlit tips)
    gPine.appendChild(svgEl('path', {
      d: allBack, stroke: 'var(--xmas-pine-shadow)', 'stroke-width': '1.65', 'stroke-linecap': 'round'
    }));
    gPine.appendChild(svgEl('path', {
      d: allStems, stroke: 'var(--xmas-stem)', 'stroke-width': '2.1', 'stroke-linecap': 'round'
    }));
    gPine.appendChild(svgEl('path', {
      d: allMid, stroke: 'var(--xmas-pine-mid)', 'stroke-width': '1.35', 'stroke-linecap': 'round'
    }));
    gPine.appendChild(svgEl('path', {
      d: allTip, stroke: 'var(--xmas-pine-tip)', 'stroke-width': '1.05', 'stroke-linecap': 'round'
    }));

    // Miniature botanical pinecones nestled asymmetrically in corner boughs
    if (isLeft) {
      appendPinecone(gPine, 45, 7, -18, 0.64);
    } else {
      appendPinecone(gPine, 94, 17, -32, 0.88);
      appendPinecone(gPine, 70, 7, 22, 0.64);
    }

    // Draped organic corner wire + teardrop LEDs (kept high beyond outer 44px gutter)
    if (isLeft) {
      gLights.appendChild(svgEl('path', {
        d: 'M0 10 Q18 19 36 11 Q58 4 88 5',
        stroke: 'var(--xmas-wire-color)', 'stroke-width': '0.9', fill: 'none', opacity: '0.82'
      }));
      appendTeardropLed(gLights, 38, 10, -14, 0.78, 'red', 'xmas-bulb-b', prefix);
      appendTeardropLed(gLights, 66, 4, 14, 0.74, 'gold', 'xmas-bulb-c', prefix);
    } else {
      gLights.appendChild(svgEl('path', {
        d: 'M112 11 Q92 20 74 11 Q52 4 22 5',
        stroke: 'var(--xmas-wire-color)', 'stroke-width': '0.9', fill: 'none', opacity: '0.82'
      }));
      appendTeardropLed(gLights, 99, 16, -18, 0.90, 'gold', 'xmas-bulb-b', prefix);
      appendTeardropLed(gLights, 76, 10, 14, 0.78, 'green', 'xmas-bulb-c', prefix);
      appendTeardropLed(gLights, 46, 4, -14, 0.74, 'gold', 'xmas-bulb-a', prefix);
    }

    // High-fidelity Glass Baubles draping cleanly past the 57px Topbar bottom rim
    if (isLeft) {
      // Hero Ruby Red glass bauble (spills down to y ~ 93px)
      appendGlassBauble(gOrnaments, 16, 83, 10.4, 'ruby', 28, prefix, true);
      // Champagne Gold glass bauble (straddles Topbar rim at y ~ 58px)
      appendGlassBauble(gOrnaments, 34, 57, 7.6, 'gold', 20, prefix, false);
      // Small nestled Emerald bauble peeking cleanly beneath the satin bow
      appendGlassBauble(gOrnaments, 8, 42, 4.9, 'emerald', 26, prefix, false);
    } else {
      // Asymmetric Right Corner: Hero Champagne Gold lower + Ruby Red mid + Emerald accent
      appendGlassBauble(gOrnaments, 95, 84, 10.2, 'gold', 24, prefix, true);
      appendGlassBauble(gOrnaments, 77, 56, 8.0, 'ruby', 14, prefix, false);
      appendGlassBauble(gOrnaments, 102, 37, 5.2, 'emerald', 22, prefix, false);
    }

    svg.appendChild(gPine);
    svg.appendChild(gLights);
    svg.appendChild(gOrnaments);
    return svg;
  }

  // Non-repeating Full-Width 1920px Botanical Garland (1:1 aspect ratio via xMidYMin slice)
  function createFullWidthBotanicalGarlandSvg() {
    var prefix = 'xmasFG_';
    var rng = createRng(20261221);

    var svg = svgEl('svg', {
      'class': 'xmas-garland-svg',
      viewBox: '0 0 1920 44',
      preserveAspectRatio: 'xMidYMin slice',
      fill: 'none',
      'aria-hidden': 'true'
    });

    var defs = svgEl('defs');
    appendSharedDefs(defs, prefix);
    svg.appendChild(defs);

    var gPine = svgEl('g', { 'class': 'xmas-layer-pine' });
    var gLights = svgEl('g', { 'class': 'xmas-layer-lights' });
    var gOrnaments = svgEl('g', { 'class': 'xmas-layer-ornaments' });

    // Generate lush, natural non-repeating pine boughs along the full 1920px span
    // Full stems visible at y = 0..4px with longer dipping botanical sprigs (behind .topbar-inner at z-index: 2)
    var allStems = '';
    var allBack = '';
    var allMid = '';
    var allTip = '';

    var x = 14;
    while (x < 1908) {
      var distFromCenter = Math.abs(x - 960) / 960; // 0 at center, 1 at edges
      var isCenter = distFromCenter < 0.38;
      var step = isCenter ? (30 + rng() * 14) : (24 + rng() * 12);
      var bLen = isCenter ? (34 + rng() * 14) : (42 + rng() * 16);
      var nLen = isCenter ? (6.4 + rng() * 2.0) : (7.6 + rng() * 2.4);

      // Sweet-spot botanical sweep: full visible boughs (y=0..15px) without crowding text below
      var dirRight = rng() > 0.36;
      var angle = dirRight ? (4 + rng() * 10) : (176 - rng() * 10);
      var startY = -1.2 + rng() * 2.2;

      var res = buildPineBranchPaths(x, startY, angle, bLen, nLen, 0.34, rng);
      allStems += res.stem;
      allBack += res.back;
      allMid += res.mid;
      allTip += res.tip;

      // Secondary crisscrossing botanical sprig for rich multi-layer pine volume
      if (rng() > 0.34) {
        var angle2 = dirRight ? (168 - rng() * 9) : (12 + rng() * 9);
        var res2 = buildPineBranchPaths(x + 8, startY + 0.8, angle2, bLen * 0.72, nLen * 0.84, 0.31, rng);
        allStems += res2.stem;
        allBack += res2.back;
        allMid += res2.mid;
        allTip += res2.tip;
      }

      // Occasional delicate organic dipping pine tassel (natural uneven silhouette)
      if (rng() > 0.78) {
        var dropAngle = dirRight ? (16 + rng() * 8) : (164 - rng() * 8);
        var res3 = buildPineBranchPaths(x + 4, startY + 1.2, dropAngle, 20 + rng() * 8, 6.2 + rng() * 1.6, 0.30, rng);
        allStems += res3.stem;
        allBack += res3.back;
        allMid += res3.mid;
        allTip += res3.tip;
      }

      x += step;
    }

    gPine.appendChild(svgEl('path', {
      d: allBack, stroke: 'var(--xmas-pine-shadow)', 'stroke-width': '1.6', 'stroke-linecap': 'round'
    }));
    gPine.appendChild(svgEl('path', {
      d: allStems, stroke: 'var(--xmas-stem)', 'stroke-width': '1.85', 'stroke-linecap': 'round'
    }));
    gPine.appendChild(svgEl('path', {
      d: allMid, stroke: 'var(--xmas-pine-mid)', 'stroke-width': '1.3', 'stroke-linecap': 'round'
    }));
    gPine.appendChild(svgEl('path', {
      d: allTip, stroke: 'var(--xmas-pine-tip)', 'stroke-width': '1.0', 'stroke-linecap': 'round'
    }));

    // Sparse asymmetric miniature pinecones nestled naturally among boughs
    var cones = [
      { x: 245, y: 8.0, r: 24, s: 0.70 },
      { x: 642, y: 7.0, r: -18, s: 0.64 },
      { x: 1020, y: 6.8, r: 15, s: 0.62 },
      { x: 1295, y: 7.5, r: -21, s: 0.66 },
      { x: 1655, y: 8.2, r: -26, s: 0.72 }
    ];
    for (var c = 0; c < cones.length; c++) {
      appendPinecone(gPine, cones[c].x, cones[c].y, cones[c].r, cones[c].s);
    }

    // Organic hand-draped wire weaving gracefully through the pine garland
    var wirePath = 'M0 4.5 ' +
      'Q95 13 198 5 Q312 14.5 430 6 Q548 12.5 668 5 Q792 12 918 4.5 ' +
      'Q1048 12.5 1172 5 Q1295 13.5 1418 6 Q1542 14.5 1665 6 Q1795 13 1920 4.5';
    gLights.appendChild(svgEl('path', {
      d: wirePath,
      stroke: 'var(--xmas-wire-color)',
      'stroke-width': '0.92',
      fill: 'none',
      opacity: '0.80'
    }));

    // Non-uniform twinkling teardrop glass LED bulbs (4 staggered twinkle channels)
    var ledSpecs = [
      { x: 142, y: 8.8, a: 16, s: 0.88, t: 'gold', cls: 'xmas-bulb-a' },
      { x: 215, y: 6.2, a: -18, s: 0.82, t: 'red', cls: 'xmas-bulb-b' },
      { x: 318, y: 9.8, a: 10, s: 0.92, t: 'gold', cls: 'xmas-bulb-c' },
      { x: 408, y: 7.0, a: -14, s: 0.84, t: 'green', cls: 'xmas-bulb-d' },
      { x: 512, y: 8.8, a: 16, s: 0.88, t: 'gold', cls: 'xmas-bulb-a' },
      { x: 604, y: 6.8, a: -12, s: 0.82, t: 'red', cls: 'xmas-bulb-b' },
      { x: 718, y: 7.8, a: 14, s: 0.85, t: 'gold', cls: 'xmas-bulb-c' },
      { x: 836, y: 7.6, a: -16, s: 0.82, t: 'green', cls: 'xmas-bulb-d' },
      { x: 964, y: 6.8, a: 10, s: 0.86, t: 'gold', cls: 'xmas-bulb-a' },
      { x: 1086, y: 8.4, a: -14, s: 0.84, t: 'red', cls: 'xmas-bulb-b' },
      { x: 1205, y: 6.6, a: 16, s: 0.85, t: 'gold', cls: 'xmas-bulb-c' },
      { x: 1326, y: 9.2, a: -12, s: 0.88, t: 'green', cls: 'xmas-bulb-d' },
      { x: 1438, y: 7.2, a: 15, s: 0.86, t: 'gold', cls: 'xmas-bulb-a' },
      { x: 1546, y: 9.8, a: -16, s: 0.92, t: 'red', cls: 'xmas-bulb-b' },
      { x: 1640, y: 7.2, a: 12, s: 0.86, t: 'gold', cls: 'xmas-bulb-c' },
      { x: 1756, y: 9.4, a: -14, s: 0.90, t: 'gold', cls: 'xmas-bulb-d' },
      { x: 1838, y: 7.0, a: 16, s: 0.84, t: 'green', cls: 'xmas-bulb-a' }
    ];
    for (var l = 0; l < ledSpecs.length; l++) {
      var ld = ledSpecs[l];
      appendTeardropLed(gLights, ld.x, ld.y, ld.a, ld.s, ld.t, ld.cls, prefix);
    }

    // Sparse petite glass accent baubles nestled cleanly in the botanical garland
    var miniBaubles = [
      { x: 274, y: 12.6, r: 3.9, t: 'ruby', w: 5 },
      { x: 468, y: 11.6, r: 3.6, t: 'gold', w: 5 },
      { x: 780, y: 11.0, r: 3.4, t: 'ruby', w: 5 },
      { x: 1140, y: 11.0, r: 3.5, t: 'gold', w: 5 },
      { x: 1482, y: 12.0, r: 3.7, t: 'emerald', w: 5 },
      { x: 1702, y: 12.6, r: 4.0, t: 'ruby', w: 5 }
    ];
    for (var m = 0; m < miniBaubles.length; m++) {
      var mb = miniBaubles[m];
      appendGlassBauble(gOrnaments, mb.x, mb.y, mb.r, mb.t, mb.w, prefix, false);
    }

    svg.appendChild(gPine);
    svg.appendChild(gLights);
    svg.appendChild(gOrnaments);
    return svg;
  }

  function injectTopbarGarland() {
    var existing = document.getElementById('xmasTopbarGarland');
    if (existing) {
      topbarGarlandEl = existing;
      return;
    }
    var topbar = document.querySelector('.topbar');
    if (!topbar) return;

    var wrap = document.createElement('div');
    wrap.id = 'xmasTopbarGarland';
    wrap.className = 'xmas-topbar-garland';
    wrap.setAttribute('aria-hidden', 'true');

    // 1. Non-repeating full-width botanical garland strip
    var strip = document.createElement('div');
    strip.className = 'xmas-garland-strip';
    strip.appendChild(createFullWidthBotanicalGarlandSvg());
    wrap.appendChild(strip);

    // 2. Sculpted 3D satin red ribbon bow (intentional asymmetrical accent)
    wrap.appendChild(createSculptedBowSvg());

    // 3. Asymmetric botanical corner cascades + glass baubles draping below Topbar
    wrap.appendChild(createCornerClusterSvg('is-left'));
    wrap.appendChild(createCornerClusterSvg('is-right'));

    topbar.appendChild(wrap);
    topbarGarlandEl = wrap;
  }

  /* ========================================================================
     FOOTER SNOW ACCUMULATION + PINE TREES + MINI SNOWMAN + GIFTS (PRESERVED)
     ======================================================================== */
  function drawSnowyPineTree(svg, cx, baseY, h, w) {
    var topY = baseY - h;
    svg.appendChild(svgEl('rect', {
      x: (cx - 2.6).toFixed(1),
      y: (baseY - 6).toFixed(1),
      width: '5.2',
      height: '6.5',
      rx: '1',
      fill: '#5c4033'
    }));

    var tiers = [
      { y1: topY + h * 0.42, y2: baseY - 4, hw: w * 0.50, fill: 'var(--christmas-pine-dark)' },
      { y1: topY + h * 0.20, y2: topY + h * 0.68, hw: w * 0.42, fill: 'var(--christmas-pine)' },
      { y1: topY, y2: topY + h * 0.42, hw: w * 0.31, fill: 'var(--christmas-pine-light)' }
    ];

    for (var i = 0; i < tiers.length; i++) {
      var t = tiers[i];
      svg.appendChild(svgEl('path', {
        d: 'M' + cx.toFixed(1) + ' ' + t.y1.toFixed(1) +
           ' L' + (cx - t.hw).toFixed(1) + ' ' + t.y2.toFixed(1) +
           ' Q' + cx.toFixed(1) + ' ' + (t.y2 + 3.2).toFixed(1) + ' ' + (cx + t.hw).toFixed(1) + ' ' + t.y2.toFixed(1) + ' Z',
        fill: t.fill
      }));
      svg.appendChild(svgEl('path', {
        d: 'M' + (cx - t.hw * 0.85).toFixed(1) + ' ' + (t.y2 - 1.5).toFixed(1) +
           ' Q' + (cx - t.hw * 0.35).toFixed(1) + ' ' + (t.y2 + 1.8).toFixed(1) + ' ' + cx.toFixed(1) + ' ' + (t.y2 - 0.5).toFixed(1) +
           ' Q' + (cx + t.hw * 0.4).toFixed(1) + ' ' + (t.y2 + 1.8).toFixed(1) + ' ' + (cx + t.hw * 0.85).toFixed(1) + ' ' + (t.y2 - 1.5).toFixed(1),
        stroke: 'var(--christmas-snow)',
        'stroke-width': '2.1',
        'stroke-linecap': 'round',
        fill: 'none',
        opacity: '0.92'
      }));
    }
  }

  function addTreeLight(svg, cx, cy, color, cls) {
    var g = svgEl('g', { 'class': cls });
    g.appendChild(svgEl('circle', {
      cx: cx,
      cy: cy,
      r: '3.6',
      fill: color,
      opacity: 'var(--christmas-led-glow-opacity)'
    }));
    g.appendChild(svgEl('circle', {
      cx: cx,
      cy: cy,
      r: '1.5',
      fill: color
    }));
    svg.appendChild(g);
  }

  function createFooterLeftCornerSvg() {
    var svg = svgEl('svg', {
      'class': 'xmas-footer-corner is-left',
      viewBox: '0 0 132 78',
      preserveAspectRatio: 'xMinYMax meet',
      fill: 'none',
      'aria-hidden': 'true'
    });

    svg.appendChild(svgEl('ellipse', {
      cx: '26', cy: '68.5', rx: '16', ry: '2.8',
      fill: 'var(--christmas-snow-deep-shadow)'
    }));
    svg.appendChild(svgEl('ellipse', {
      cx: '64', cy: '70.5', rx: '12', ry: '2.4',
      fill: 'var(--christmas-snow-deep-shadow)'
    }));

    drawSnowyPineTree(svg, 26, 68, 58, 38);
    drawSnowyPineTree(svg, 64, 70, 42, 30);

    addTreeLight(svg, 20, 36, 'var(--christmas-gold)', 'xmas-tree-light-a');
    addTreeLight(svg, 32, 48, 'var(--christmas-red)', 'xmas-tree-light-b');
    addTreeLight(svg, 22, 56, 'var(--christmas-gold)', 'xmas-tree-light-b');
    addTreeLight(svg, 65, 46, 'var(--christmas-gold)', 'xmas-tree-light-a');
    addTreeLight(svg, 59, 57, 'var(--christmas-red)', 'xmas-tree-light-b');

    svg.appendChild(svgEl('circle', {
      cx: '26', cy: '10', r: '2.2',
      fill: 'var(--christmas-gold)'
    }));

    return svg;
  }

  function createFooterRightCornerSvg() {
    var svg = svgEl('svg', {
      'class': 'xmas-footer-corner is-right',
      viewBox: '0 0 176 84',
      preserveAspectRatio: 'xMaxYMax meet',
      fill: 'none',
      'aria-hidden': 'true'
    });

    svg.appendChild(svgEl('ellipse', {
      cx: '95', cy: '72.5', rx: '13', ry: '2.6',
      fill: 'var(--christmas-snow-deep-shadow)'
    }));
    svg.appendChild(svgEl('ellipse', {
      cx: '128', cy: '73.5', rx: '16', ry: '2.5',
      fill: 'var(--christmas-snow-deep-shadow)'
    }));
    svg.appendChild(svgEl('ellipse', {
      cx: '150', cy: '72.5', rx: '16', ry: '2.8',
      fill: 'var(--christmas-snow-deep-shadow)'
    }));

    drawSnowyPineTree(svg, 150, 72, 62, 42);
    addTreeLight(svg, 144, 35, 'var(--christmas-gold)', 'xmas-tree-light-a');
    addTreeLight(svg, 157, 47, 'var(--christmas-red)', 'xmas-tree-light-b');
    addTreeLight(svg, 147, 58, 'var(--christmas-gold)', 'xmas-tree-light-b');
    svg.appendChild(svgEl('circle', {
      cx: '150', cy: '10', r: '2.3',
      fill: 'var(--christmas-gold)'
    }));

    var sm = svgEl('g');
    sm.appendChild(svgEl('path', {
      d: 'M84 52 L72 44 M76 47 L73 42 M106 52 L118 45 M113 48 L117 43',
      stroke: '#6e4e37',
      'stroke-width': '1.6',
      'stroke-linecap': 'round'
    }));
    sm.appendChild(svgEl('circle', {
      cx: '95', cy: '59', r: '13.5',
      fill: 'var(--christmas-snow)',
      stroke: 'var(--christmas-snowman-stroke)',
      'stroke-width': '1.1'
    }));
    sm.appendChild(svgEl('path', {
      d: 'M85 65 A12 12 0 0 0 105 65 A13 10 0 0 1 85 65 Z',
      fill: 'var(--christmas-snow-shadow)',
      opacity: '0.45'
    }));
    sm.appendChild(svgEl('circle', {
      cx: '95', cy: '38', r: '9.2',
      fill: 'var(--christmas-snow)',
      stroke: 'var(--christmas-snowman-stroke)',
      'stroke-width': '1.1'
    }));
    sm.appendChild(svgEl('circle', { cx: '91.8', cy: '36.2', r: '1.25', fill: '#222a35' }));
    sm.appendChild(svgEl('circle', { cx: '98.2', cy: '36.2', r: '1.25', fill: '#222a35' }));
    sm.appendChild(svgEl('path', {
      d: 'M95 38.2 L101.5 39.6 L95 40.6 Z',
      fill: '#ea7a2a'
    }));
    sm.appendChild(svgEl('path', {
      d: 'M92 42.2 Q95 44.2 98 42.2',
      stroke: '#2c3645',
      'stroke-width': '1',
      'stroke-linecap': 'round',
      fill: 'none'
    }));
    sm.appendChild(svgEl('circle', { cx: '95', cy: '55', r: '1.35', fill: '#2c3645' }));
    sm.appendChild(svgEl('circle', { cx: '95', cy: '61', r: '1.35', fill: '#2c3645' }));
    sm.appendChild(svgEl('rect', {
      x: '86', y: '45.2', width: '18', height: '4.2', rx: '2.1',
      fill: 'var(--christmas-red)'
    }));
    sm.appendChild(svgEl('path', {
      d: 'M98 48.5 L103.5 57.5 L99.2 58.6 L95 49 Z',
      fill: 'var(--christmas-red-dark)'
    }));
    sm.appendChild(svgEl('path', {
      d: 'M86.5 32.5 C87.5 23.5, 101.5 22.5, 103.5 32.5 Z',
      fill: 'var(--christmas-red)'
    }));
    sm.appendChild(svgEl('rect', {
      x: '85.2', y: '30.5', width: '19.6', height: '3.6', rx: '1.8',
      fill: 'var(--christmas-snow)',
      stroke: 'var(--christmas-snowman-stroke)',
      'stroke-width': '0.8'
    }));
    sm.appendChild(svgEl('circle', {
      cx: '95.5', cy: '23.8', r: '2.3',
      fill: 'var(--christmas-snow)',
      stroke: 'var(--christmas-snowman-stroke)',
      'stroke-width': '0.7'
    }));
    svg.appendChild(sm);

    svg.appendChild(svgEl('rect', {
      x: '114', y: '60', width: '16', height: '13', rx: '1.8',
      fill: 'var(--christmas-red)'
    }));
    svg.appendChild(svgEl('rect', {
      x: '120.6', y: '60', width: '2.8', height: '13',
      fill: 'var(--christmas-gold)'
    }));
    svg.appendChild(svgEl('rect', {
      x: '114', y: '64.8', width: '16', height: '2.6',
      fill: 'var(--christmas-gold)'
    }));
    svg.appendChild(svgEl('path', {
      d: 'M122 60 C119 56.5, 117 58.5, 121.2 60 M122 60 C125 56.5, 127 58.5, 122.8 60',
      stroke: 'var(--christmas-gold)',
      'stroke-width': '1.4',
      'stroke-linecap': 'round'
    }));

    svg.appendChild(svgEl('rect', {
      x: '131', y: '64', width: '12', height: '9.5', rx: '1.5',
      fill: 'var(--christmas-pine)'
    }));
    svg.appendChild(svgEl('rect', {
      x: '135.8', y: '64', width: '2.4', height: '9.5',
      fill: 'var(--christmas-red)'
    }));
    svg.appendChild(svgEl('rect', {
      x: '131', y: '67.5', width: '12', height: '2.1',
      fill: 'var(--christmas-red)'
    }));

    return svg;
  }

  function injectFooterScene() {
    var existing = document.getElementById('xmasFooterScene');
    if (existing) {
      footerSceneEl = existing;
      return;
    }

    var footer = document.querySelector('.site-footer');
    if (!footer) return;

    var scene = document.createElement('div');
    scene.id = 'xmasFooterScene';
    scene.className = 'xmas-footer-scene';
    scene.setAttribute('aria-hidden', 'true');

    var bankWrap = document.createElement('div');
    bankWrap.className = 'xmas-snow-bank-wrap';

    var snowSvg = svgEl('svg', {
      'class': 'xmas-snow-accumulation',
      viewBox: '0 0 1440 64',
      preserveAspectRatio: 'none',
      'aria-hidden': 'true'
    });

    var defs = svgEl('defs');
    var grad = svgEl('linearGradient', {
      id: 'xmasSnowGrad',
      x1: '0%', y1: '0%', x2: '0%', y2: '100%'
    });
    grad.appendChild(svgEl('stop', { offset: '0%', 'stop-color': 'var(--christmas-snow)' }));
    grad.appendChild(svgEl('stop', { offset: '66%', 'stop-color': 'var(--christmas-snow-mid)' }));
    grad.appendChild(svgEl('stop', { offset: '100%', 'stop-color': 'var(--christmas-snow-shadow)' }));
    defs.appendChild(grad);
    snowSvg.appendChild(defs);

    snowSvg.appendChild(svgEl('path', {
      d: 'M0 52 L0 26 C115 10, 225 32, 355 21 C490 8, 615 30, 760 17 C905 6, 1040 28, 1185 15 C1295 7, 1375 21, 1440 14 L1440 52 Z',
      fill: 'var(--christmas-snow-shadow)',
      opacity: '0.68'
    }));

    snowSvg.appendChild(svgEl('path', {
      d: 'M0 53 ' +
         'L0 30 ' +
         'C92 15, 178 36, 290 25 ' +
         'C408 12, 520 38, 650 26 ' +
         'C782 13, 902 35, 1038 22 ' +
         'C1162 10, 1272 32, 1368 19 ' +
         'C1404 15, 1426 19, 1440 21 ' +
         'L1440 52 ' +
         'C1392 59, 1344 50, 1292 56 ' +
         'C1232 62, 1178 51, 1112 55 ' +
         'C1048 59, 992 50, 926 57 ' +
         'C864 62, 808 51, 742 55 ' +
         'C674 59, 612 50, 548 57 ' +
         'C486 62, 424 51, 362 55 ' +
         'C294 59, 232 50, 168 57 ' +
         'C106 62, 48 51, 0 53 Z',
      fill: 'url(#xmasSnowGrad)'
    }));

    snowSvg.appendChild(svgEl('path', {
      d: 'M0 30 C92 15, 178 36, 290 25 C408 12, 520 38, 650 26 C782 13, 902 35, 1038 22 C1162 10, 1272 32, 1368 19 C1404 15, 1426 19, 1440 21',
      fill: 'none',
      stroke: 'var(--christmas-snow-rim)',
      'stroke-width': '1.4',
      'vector-effect': 'non-scaling-stroke'
    }));

    snowSvg.appendChild(svgEl('path', {
      d: 'M0 51 C120 47, 250 53, 390 49 C540 45, 690 52, 845 48 C1000 44, 1150 51, 1300 48 C1365 47, 1410 49, 1440 50',
      fill: 'none',
      stroke: 'var(--christmas-snow-deep-shadow)',
      'stroke-width': '1.2',
      'vector-effect': 'non-scaling-stroke'
    }));

    bankWrap.appendChild(snowSvg);
    scene.appendChild(bankWrap);

    scene.appendChild(createFooterLeftCornerSvg());
    scene.appendChild(createFooterRightCornerSvg());

    footer.insertBefore(scene, footer.firstChild);
    footerSceneEl = scene;
  }

  /* ------------------------------------------------------------------------
     CONTROLS & BANNER INJECTION
     ------------------------------------------------------------------------ */
  function injectToggleButton() {
    if (document.getElementById('xmasToggleBtn')) {
      toggleBtn = document.getElementById('xmasToggleBtn');
      syncToggleButton();
      return;
    }

    var themeBtn = document.getElementById('btnThemeToggle') || document.getElementById('themeToggle');
    var parent = themeBtn ? themeBtn.parentNode : document.querySelector('.topbar-actions');
    if (!parent) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'xmasToggleBtn';
    btn.className = 'icon-btn xmas-toggle-btn';
    btn.setAttribute('title', 'Bật/tắt không khí Giáng sinh');
    btn.setAttribute('aria-label', 'Bật/tắt không khí Giáng sinh');
    btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    btn.appendChild(createSnowflakeSvg(16));

    btn.addEventListener('click', function () {
      toggle();
    });

    if (themeBtn && themeBtn.nextSibling) {
      parent.insertBefore(btn, themeBtn.nextSibling);
    } else {
      parent.appendChild(btn);
    }
    toggleBtn = btn;
    syncToggleButton();
  }

  function syncToggleButton() {
    if (!toggleBtn) return;
    toggleBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
  }

  function injectLobbyBanner() {
    var existing = document.getElementById('xmasHeroBanner');
    if (existing) {
      bannerEl = existing;
      syncBannerVisibility();
      return;
    }

    var lobbyRoot = document.getElementById('view-subjects') || document.getElementById('view-lobby');
    if (!lobbyRoot) return;
    var heroCopy = lobbyRoot.querySelector('.lobby-masthead-copy') || lobbyRoot.querySelector('.lobby-masthead-top') || lobbyRoot;

    var banner = document.createElement('div');
    banner.id = 'xmasHeroBanner';
    banner.className = 'xmas-hero-banner';
    banner.setAttribute('role', 'status');

    var bodySpan = document.createElement('div');
    bodySpan.className = 'xmas-hero-banner-body';

    var iconWrap = document.createElement('span');
    iconWrap.className = 'xmas-hero-banner-icon';
    iconWrap.appendChild(createSnowflakeSvg(15));

    var textSpan = document.createElement('span');
    textSpan.className = 'xmas-hero-banner-text';
    textSpan.innerHTML = '<strong>Giáng sinh an lành</strong> — Chúc mùa ôn thi cuối kì thật vững vàng &amp; rực rỡ';

    bodySpan.appendChild(iconWrap);
    bodySpan.appendChild(textSpan);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'xmas-hero-banner-close';
    closeBtn.setAttribute('aria-label', 'Đóng lời chúc Giáng sinh');
    closeBtn.setAttribute('title', 'Ẩn trong phiên học này');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', function () {
      safeSetSession(BANNER_DISMISS_KEY, '1');
      banner.hidden = true;
    });

    banner.appendChild(bodySpan);
    banner.appendChild(closeBtn);

    heroCopy.insertBefore(banner, heroCopy.firstChild);
    bannerEl = banner;
    syncBannerVisibility();
  }

  function syncBannerVisibility() {
    if (!bannerEl) return;
    var dismissed = safeGetSession(BANNER_DISMISS_KEY) === '1';
    bannerEl.hidden = !enabled || dismissed;
  }

  function syncDecorativeVisibility() {
    var hideDecor = !enabled;
    if (topbarGarlandEl) topbarGarlandEl.hidden = hideDecor;
    if (footerSceneEl) footerSceneEl.hidden = hideDecor;
  }

  function applyState(nextEnabled, persist) {
    enabled = !!nextEnabled;
    if (persist) {
      safeSetLocal(STORAGE_KEY, enabled ? 'on' : 'off');
    }

    if (document.body) {
      document.body.classList.toggle(THEME_CLASS, enabled);
    }

    syncToggleButton();
    syncBannerVisibility();
    syncDecorativeVisibility();
    updateFocusSnowState();

    if (enabled) {
      ensureCanvas();
      if (canvas) canvas.hidden = isPrintingOrModalOpen();
      startLoop();
    } else {
      burstParticles.length = 0;
      stopLoop();
      clearCanvas();
      if (canvas) canvas.hidden = true;
    }
  }

  function enable() {
    applyState(true, true);
  }

  function disable() {
    applyState(false, true);
  }

  function toggle() {
    applyState(!enabled, true);
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  function bindObserversAndEvents() {
    if (typeof MutationObserver === 'function') {
      var htmlObserver = new MutationObserver(function () {
        readThemeMode();
      });
      htmlObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
      });

      var bodyObserver = new MutationObserver(function () {
        var hideCanvas = !enabled || isPrintingOrModalOpen();
        if (canvas) canvas.hidden = hideCanvas;
        if (hideCanvas) {
          stopLoop();
        } else {
          startLoop();
        }
        updateFocusSnowState();
      });
      bodyObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ['class'],
        childList: true
      });
    }

    window.addEventListener('hashchange', function () {
      updateFocusSnowState();
      window.setTimeout(updateFocusSnowState, 120);
    });

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') {
        stopLoop();
      } else if (enabled) {
        startLoop();
      }
    });

    window.addEventListener('resize', function () {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resizeTimer = null;
        resizeCanvas();
      }, 150);
    }, { passive: true });

    if (typeof window.matchMedia === 'function') {
      var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      var onMqChange = function () {
        readMotionPreference();
        if (enabled) {
          startLoop();
        }
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', onMqChange);
      } else if (typeof mq.addListener === 'function') {
        mq.addListener(onMqChange);
      }
    }

    window.addEventListener('beforeprint', function () {
      stopLoop();
      if (canvas) canvas.hidden = true;
    });
    window.addEventListener('afterprint', function () {
      if (enabled && !isPrintingOrModalOpen()) {
        if (canvas) canvas.hidden = false;
        startLoop();
      }
    });

    document.addEventListener('click', function (ev) {
      if (!enabled) return;
      var target = ev.target;
      if (!target || typeof target.closest !== 'function') return;
      var btn = target.closest('button');
      if (!btn || btn.disabled) return;

      var id = btn.id || '';
      if (SUBMIT_DIRECT_IDS[id]) {
        window.setTimeout(function () {
          celebrate();
          updateFocusSnowState();
        }, 60);
      } else if (SUBMIT_MAYBE_MODAL_IDS[id]) {
        window.setTimeout(function () {
          var modal = document.getElementById('confirmSubmitModal');
          var modalOpen = modal && !modal.hidden;
          if (!modalOpen) {
            celebrate();
          }
          updateFocusSnowState();
        }, 80);
      } else if (
        id === 'btnBeginExam' ||
        id === 'essayStartClcBtn' ||
        id === 'essayStartPastBtn' ||
        id === 'essayStartCustomBtn' ||
        id === 'mpBtnStartGenExam' ||
        id === 'mpBtnStartGeneratedExam' ||
        id === 'mpBtnStartPastExam'
      ) {
        window.setTimeout(updateFocusSnowState, 120);
      }
    }, true);
  }

  function init() {
    readThemeMode();
    readMotionPreference();

    var saved = safeGetLocal(STORAGE_KEY, 'on');
    enabled = saved !== 'off';

    injectToggleButton();
    injectTopbarGarland();
    injectFooterScene();
    injectLobbyBanner();
    bindObserversAndEvents();
    applyState(enabled, false);
  }

  window.ZINCATE_XMAS = {
    toggle: toggle,
    enable: enable,
    disable: disable,
    isEnabled: isEnabled,
    celebrate: celebrate
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
