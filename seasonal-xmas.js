/* ==========================================================================
   Zincate Study Suite — Full Christmas Edition (v9)
   Pure IIFE, zero dependencies, zero external images, XSS-safe DOM builders.
   Features:
   1. 3-level mode: 'full' (Đầy đủ) | 'static' (Tĩnh) | 'off' (Tắt)
      - Persists in localStorage; always defaults to 'full' for all visitors
      - Includes an opt-in 'Giảm chuyển động' toggle inside the same menu
   2. Hero panorama SVG (sky, moon, Santa sleigh, pine forest, snow hills,
      glowing cottage, grand Christmas tree with star/baubles/gifts)
      + Live personal 7-exam countdown & expandable schedule drawer
   3. Header botanical garland + large multicolor string lights + Santa hat on Logo Z
   4. Subject card snow caps + 6 distinct hanging ornaments
   5. Dashboard progress Christmas tree (100% real progress data, star lights at 100%)
   6. Exam result gift-box reveal + short confetti burst (< 3.5s)
   7. 3-layer parallax snowfall ONLY on lobby & dashboard; quiet in practice/exam
   8. Footer snow bank, snowy pines, snowman & gifts
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY_V2 = 'zincate_xmas_mode_v2';
  var LEGACY_STORAGE_KEY = 'zincate_xmas_theme_v1';
  var THEME_CLASS = 'theme-xmas';
  var MODE_FULL_CLASS = 'xmas-mode-full';
  var MODE_STATIC_CLASS = 'xmas-mode-static';
  var STUDY_QUIET_CLASS = 'xmas-study-quiet';
  var SVG_NS = 'http://www.w3.org/2000/svg';

  /* Personal Exam Schedule (exact timestamps in Asia/Ho_Chi_Minh +07:00) */
  var EXAM_SCHEDULE = [
    {
      subjectId: 'ppdh1',
      code: 'MATH352A',
      name: 'Lý luận và Phương pháp dạy học bộ môn Toán 1',
      displayTime: 'Thứ 3, 29/12 • 09:30 – 11:00',
      start: '2026-12-29T09:30:00+07:00',
      end: '2026-12-29T11:00:00+07:00'
    },
    {
      subjectId: 'math211a',
      code: 'MATH211A',
      name: 'Cấu trúc đại số cơ bản',
      displayTime: 'Thứ 4, 30/12 • 07:30 – 09:00',
      start: '2026-12-30T07:30:00+07:00',
      end: '2026-12-30T09:00:00+07:00'
    },
    {
      subjectId: 'dggd',
      code: 'COMM005',
      name: 'Đánh giá trong giáo dục',
      displayTime: 'Thứ 4, 30/12 • 13:30 – 15:00',
      start: '2026-12-30T13:30:00+07:00',
      end: '2026-12-30T15:00:00+07:00'
    },
    {
      subjectId: 'lsd',
      code: 'POLI204',
      name: 'Lịch sử Đảng Cộng sản Việt Nam',
      displayTime: 'Thứ 4, 30/12 • 15:30 – 17:00',
      start: '2026-12-30T15:30:00+07:00',
      end: '2026-12-30T17:00:00+07:00'
    },
    {
      subjectId: 'ptctnt',
      code: 'COMM004',
      name: 'Phát triển chương trình nhà trường',
      displayTime: 'Thứ 2, 04/01/2027 • 13:30 – 15:00',
      start: '2027-01-04T13:30:00+07:00',
      end: '2027-01-04T15:00:00+07:00'
    },
    {
      subjectId: 'tthcm',
      code: 'POLI202',
      name: 'Tư tưởng Hồ Chí Minh',
      displayTime: 'Thứ 3, 05/01/2027 • 15:30 – 17:00',
      start: '2027-01-05T15:30:00+07:00',
      end: '2027-01-05T17:00:00+07:00'
    },
    {
      subjectId: null,
      code: 'Giải tích',
      name: 'Giải tích thực một biến',
      displayTime: 'Thứ 6, 08/01/2027 • 07:30 – 09:00',
      start: '2027-01-08T07:30:00+07:00',
      end: '2027-01-08T09:00:00+07:00'
    }
  ];

  var MODE_META = {
    full: { label: 'Đầy đủ', sub: 'Trang trí & hiệu ứng' },
    static: { label: 'Tĩnh', sub: 'Giữ trang trí, không chuyển động' },
    off: { label: 'Tắt', sub: 'Về giao diện gốc' }
  };

  var ORNAMENT_BY_CODE = {
    COMM004: 'bell',
    COMM005: 'stocking',
    POLI202: 'candycane',
    POLI204: 'snowman',
    MATH352A: 'gift',
    MATH211A: 'star'
  };

  var FINISH_BTN_IDS = {
    essayBtnFinishExam: true,
    mpBtnSubmitExam: true,
    mpExamSubmit: true
  };

  var mode = 'full';
  var isDark = false;
  var isQuietView = false;

  var snowCanvas = null;
  var snowCtx = null;
  var snowW = 0;
  var snowH = 0;
  var flakes = [];
  var snowRafId = null;
  var snowLastTs = 0;

  var confettiCanvas = null;
  var confettiCtx = null;
  var confettiParticles = [];
  var confettiRafId = null;
  var confettiStartTs = 0;
  var CONFETTI_MAX_MS = 3500;

  var resizeTimer = null;
  var countdownTimer = null;
  var giftAutoTimer = null;

  var toggleWrapEl = null;
  var toggleBtnEl = null;
  var modeMenuEl = null;
  var topbarGarlandEl = null;
  var stringLightsEl = null;
  var heroPanoramaEl = null;
  var heroLightSvgEl = null;
  var heroDarkSvgEl = null;
  var footerSceneEl = null;

  /* ----------------------------------------------------------------------
     Safe Storage & DOM Helpers
     ---------------------------------------------------------------------- */
  function safeGetLocal(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSetLocal(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (e) {
      // ignore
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

  function createRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function announce(text) {
    var sr = document.getElementById('srStatus');
    if (!sr) return;
    sr.textContent = '';
    window.setTimeout(function () { sr.textContent = text; }, 20);
  }

  function readThemeMode() {
    isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function isInAppReducedMotion() {
    return Boolean(
      window.ZINCATE_MOTION &&
      typeof window.ZINCATE_MOTION.isReducedMotion === 'function' &&
      window.ZINCATE_MOTION.isReducedMotion()
    );
  }

  function loadInitialMode() {
    var savedV2 = safeGetLocal(STORAGE_KEY_V2);
    if (savedV2 === 'full' || savedV2 === 'static' || savedV2 === 'off') {
      return savedV2;
    }
    var legacy = safeGetLocal(LEGACY_STORAGE_KEY);
    if (legacy === 'off') {
      return 'off';
    }
    return 'full';
  }

  function isPrinting() {
    var b = document.body;
    if (!b) return false;
    return b.classList.contains('is-printing-mp') ||
      b.classList.contains('is-printing-exam') ||
      !!document.getElementById('mpPrintModal');
  }

  function getActiveViewId() {
    var active = document.querySelector('.view.active');
    if (active && active.id) return active.id;
    var h = (window.location.hash || '').toLowerCase();
    if (h.indexOf('/practice') !== -1) return 'view-practice';
    if (h.indexOf('/exam') !== -1) return 'view-exam';
    if (h.indexOf('/review') !== -1) return 'view-review';
    if (h.indexOf('/preview') !== -1) return 'view-preview';
    if (h && h !== '#/' && h !== '#') return 'view-dashboard';
    return 'view-subjects';
  }

  function getActiveSubjectId() {
    var h = (window.location.hash || '').replace(/^#\/?/, '');
    if (!h) return null;
    var seg = h.split('/')[0];
    if (!seg || seg === 'preview') return null;
    return seg;
  }

  function isQuietStudyView() {
    var vid = getActiveViewId();
    return vid !== 'view-subjects' && vid !== 'view-dashboard';
  }

  /* ----------------------------------------------------------------------
     1. 3-LAYER PARALLAX SNOWFALL CANVAS (Lobby & Dashboard ONLY)
     ---------------------------------------------------------------------- */
  function createFlake(randomY) {
    var roll = Math.random();
    var layer = roll < 0.42 ? 0 : (roll < 0.78 ? 1 : 2); // 0=far, 1=mid, 2=near
    var r = layer === 0 ? (1.4 + Math.random() * 1.1) : (layer === 1 ? (2.5 + Math.random() * 1.5) : (4.0 + Math.random() * 2.4));
    return {
      layer: layer,
      x: Math.random() * (snowW || window.innerWidth),
      y: randomY ? Math.random() * (snowH || window.innerHeight) : (-10 - Math.random() * 24),
      r: r,
      vy: layer === 0 ? (14 + Math.random() * 10) : (layer === 1 ? (26 + Math.random() * 16) : (42 + Math.random() * 22)),
      sway: 10 + layer * 10 + Math.random() * 10,
      freq: 0.38 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.6,
      isCrystal: layer === 2 && Math.random() < 0.48,
      alpha: layer === 0 ? (0.32 + Math.random() * 0.16) : (layer === 1 ? (0.52 + Math.random() * 0.18) : (0.72 + Math.random() * 0.22))
    };
  }

  function initFlakes() {
    var target = window.innerWidth < 640 ? 38 : 74;
    flakes = [];
    for (var i = 0; i < target; i++) {
      flakes.push(createFlake(true));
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
    initFlakes();
    return snowCanvas;
  }

  function resizeSnowCanvas() {
    if (!snowCanvas || !snowCtx) return;
    snowW = window.innerWidth;
    snowH = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    snowCanvas.width = Math.max(1, Math.floor(snowW * dpr));
    snowCanvas.height = Math.max(1, Math.floor(snowH * dpr));
    snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var target = window.innerWidth < 640 ? 38 : 74;
    if (flakes.length > target) flakes.length = target;
    while (flakes.length < target) flakes.push(createFlake(true));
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
    return mode === 'full' && !isQuietView && !isPrinting() && !isInAppReducedMotion() && document.visibilityState === 'visible';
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

    snowCtx.clearRect(0, 0, snowW, snowH);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.vy * dt;
      f.x += Math.sin(t * f.freq + f.phase) * f.sway * dt;
      f.rot += f.vrot * dt;
      if (f.y - f.r > snowH + 8) {
        f.y = -f.r - 8;
        f.x = Math.random() * snowW;
      }
      if (f.x < -14) f.x = snowW + 14;
      else if (f.x > snowW + 14) f.x = -14;

      snowCtx.globalAlpha = f.alpha;
      if (f.isCrystal) {
        snowCtx.save();
        snowCtx.translate(f.x, f.y);
        snowCtx.rotate(f.rot);
        snowCtx.lineWidth = 1.15;
        snowCtx.lineCap = 'round';
        snowCtx.strokeStyle = isDark ? '#E8F4FF' : '#7CA6CC';
        drawCrystal(snowCtx, f.r);
        snowCtx.restore();
      } else {
        snowCtx.beginPath();
        snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        snowCtx.fillStyle = isDark ? '#ECF5FF' : '#95B9DA';
        snowCtx.fill();
        if (f.layer === 2) {
          snowCtx.lineWidth = 0.75;
          snowCtx.strokeStyle = isDark ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.88)';
          snowCtx.stroke();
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

  /* ----------------------------------------------------------------------
     2. SHORT CONFETTI CELEBRATION (< 3.5s, dedicated canvas)
     ---------------------------------------------------------------------- */
  function ensureConfettiCanvas() {
    if (confettiCanvas && confettiCanvas.parentNode) return confettiCanvas;
    confettiCanvas = document.getElementById('xmasConfettiCanvas');
    if (!confettiCanvas) {
      confettiCanvas = document.createElement('canvas');
      confettiCanvas.id = 'xmasConfettiCanvas';
      confettiCanvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(confettiCanvas);
    }
    confettiCtx = confettiCanvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
    confettiCanvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
    confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return confettiCanvas;
  }

  function stopConfetti() {
    if (confettiRafId !== null) {
      window.cancelAnimationFrame(confettiRafId);
      confettiRafId = null;
    }
    confettiParticles = [];
    if (confettiCtx && confettiCanvas) {
      confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function launchConfetti() {
    if (mode !== 'full' || isPrinting() || document.visibilityState === 'hidden') return;
    ensureConfettiCanvas();
    var w = window.innerWidth;
    var palette = isDark
      ? ['#FFD27A', '#E94B52', '#38C47F', '#FFFBF0']
      : ['#9E1B24', '#D9A441', '#14563B', '#E63946'];

    confettiParticles = [];
    for (var i = 0; i < 64; i++) {
      var fromLeft = i % 2 === 0;
      var ox = fromLeft ? w * (0.08 + Math.random() * 0.25) : w * (0.67 + Math.random() * 0.25);
      var oy = 40 + Math.random() * 140;
      var angle = fromLeft ? (-0.9 + Math.random() * 1.1) : (Math.PI - 0.2 + Math.random() * 1.1);
      var speed = 170 + Math.random() * 240;
      confettiParticles.push({
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 120,
        gravity: 340 + Math.random() * 140,
        w: 6 + Math.random() * 5,
        h: 4 + Math.random() * 3,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 9,
        color: palette[i % palette.length],
        life: 2.1 + Math.random() * 1.2,
        age: 0
      });
    }
    confettiStartTs = performance.now();
    var last = confettiStartTs;

    function tickConfetti(ts) {
      confettiRafId = null;
      if (mode !== 'full' || isPrinting() || document.visibilityState === 'hidden') {
        stopConfetti();
        return;
      }
      var elapsed = ts - confettiStartTs;
      if (elapsed >= CONFETTI_MAX_MS || confettiParticles.length === 0) {
        stopConfetti();
        return;
      }
      var dt = Math.min(0.05, Math.max(0, (ts - last) / 1000));
      last = ts;
      confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (var j = confettiParticles.length - 1; j >= 0; j--) {
        var p = confettiParticles[j];
        p.age += dt;
        if (p.age >= p.life) {
          confettiParticles.splice(j, 1);
          continue;
        }
        p.vy += p.gravity * dt;
        p.vx *= 0.99;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;

        var alpha = p.age < p.life * 0.6 ? 1 : (1 - (p.age - p.life * 0.6) / (p.life * 0.4));
        confettiCtx.save();
        confettiCtx.globalAlpha = Math.max(0, Math.min(1, alpha));
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate(p.rot);
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
        confettiCtx.restore();
      }
      confettiRafId = window.requestAnimationFrame(tickConfetti);
    }

    if (confettiRafId === null) {
      confettiRafId = window.requestAnimationFrame(tickConfetti);
    }
  }

  /* ----------------------------------------------------------------------
     3. HEADER: SANTA HAT, BOTANICAL GARLAND & MULTICOLOR STRING LIGHTS
     ---------------------------------------------------------------------- */
  function createSnowflakeIcon(size) {
    var svg = svgEl('svg', {
      viewBox: '0 0 24 24', width: size, height: size,
      fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8',
      'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true'
    });
    var d = [
      'M12 2.5v19', 'M3.8 7.25l16.4 9.5', 'M20.2 7.25l-16.4 9.5',
      'M9.5 5l2.5 2.2L14.5 5', 'M9.5 19l2.5-2.2L14.5 19',
      'M5.2 10.6l2.8-.6-.8-2.7', 'M18.8 13.4l-2.8.6.8 2.7'
    ];
    for (var i = 0; i < d.length; i++) svg.appendChild(svgEl('path', { d: d[i] }));
    return svg;
  }

  function injectLogoSantaHat() {
    var logo = document.querySelector('.brand-logo');
    if (!logo || logo.querySelector('.xmas-logo-hat')) return;
    var hat = svgEl('svg', {
      'class': 'xmas-logo-hat',
      viewBox: '0 0 36 28',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    hat.appendChild(svgEl('path', {
      d: 'M4 21 C6 9 16 4 27 8 C30 9 32 13 31 16 C27 12 21 11 16 14 L25 21 Z',
      fill: '#C82534', stroke: '#7A101B', 'stroke-width': '1.2', 'stroke-linejoin': 'round'
    }));
    hat.appendChild(svgEl('path', {
      d: 'M10 14 C13 9 20 8 26 10',
      fill: 'none', stroke: '#FF9EA6', 'stroke-width': '1.3', 'stroke-linecap': 'round', opacity: '0.65'
    }));
    hat.appendChild(svgEl('rect', {
      x: '2', y: '18.5', width: '25', height: '6.2', rx: '3.1',
      fill: '#FFFFFF', stroke: '#C6D5E4', 'stroke-width': '1.1'
    }));
    hat.appendChild(svgEl('circle', {
      cx: '31', cy: '16.5', r: '3.8',
      fill: '#FFFFFF', stroke: '#C6D5E4', 'stroke-width': '1'
    }));
    logo.appendChild(hat);
  }

  function appendSharedGarlandDefs(defs, prefix) {
    function addRad(id, cx, cy, r, fx, fy, stops) {
      var rg = svgEl('radialGradient', { id: prefix + id, cx: cx, cy: cy, r: r, fx: fx, fy: fy });
      for (var i = 0; i < stops.length; i++) rg.appendChild(svgEl('stop', stops[i]));
      defs.appendChild(rg);
    }
    function addLin(id, x1, y1, x2, y2, stops) {
      var lg = svgEl('linearGradient', { id: prefix + id, x1: x1, y1: y1, x2: x2, y2: y2 });
      for (var i = 0; i < stops.length; i++) lg.appendChild(svgEl('stop', stops[i]));
      defs.appendChild(lg);
    }
    addRad('GlowGold', '50%', '50%', '50%', '50%', '50%', [
      { offset: '0%', 'stop-color': 'var(--xmas-led-gold-core)', 'stop-opacity': '0.92' },
      { offset: '42%', 'stop-color': 'var(--xmas-led-gold-glow)', 'stop-opacity': '0.58' },
      { offset: '100%', 'stop-color': 'var(--xmas-led-gold-mid)', 'stop-opacity': '0' }
    ]);
    addRad('GlowRed', '50%', '50%', '50%', '50%', '50%', [
      { offset: '0%', 'stop-color': 'var(--xmas-led-red-core)', 'stop-opacity': '0.90' },
      { offset: '42%', 'stop-color': 'var(--xmas-led-red-glow)', 'stop-opacity': '0.54' },
      { offset: '100%', 'stop-color': 'var(--xmas-led-red-mid)', 'stop-opacity': '0' }
    ]);
    addRad('GlowGreen', '50%', '50%', '50%', '50%', '50%', [
      { offset: '0%', 'stop-color': 'var(--xmas-led-green-core)', 'stop-opacity': '0.88' },
      { offset: '42%', 'stop-color': 'var(--xmas-led-green-glow)', 'stop-opacity': '0.48' },
      { offset: '100%', 'stop-color': 'var(--xmas-led-green-mid)', 'stop-opacity': '0' }
    ]);
    addRad('BulbGold', '42%', '34%', '65%', '38%', '28%', [
      { offset: '0%', 'stop-color': 'var(--xmas-led-gold-core)' },
      { offset: '55%', 'stop-color': 'var(--xmas-led-gold-mid)' },
      { offset: '100%', 'stop-color': 'var(--xmas-champ-deep)' }
    ]);
    addRad('BulbRed', '42%', '34%', '65%', '38%', '28%', [
      { offset: '0%', 'stop-color': 'var(--xmas-led-red-core)' },
      { offset: '55%', 'stop-color': 'var(--xmas-led-red-mid)' },
      { offset: '100%', 'stop-color': 'var(--xmas-ruby-deep)' }
    ]);
    addRad('BulbGreen', '42%', '34%', '65%', '38%', '28%', [
      { offset: '0%', 'stop-color': 'var(--xmas-led-green-core)' },
      { offset: '55%', 'stop-color': 'var(--xmas-led-green-mid)' },
      { offset: '100%', 'stop-color': 'var(--xmas-em-deep)' }
    ]);
    addRad('BaubleRuby', '50%', '50%', '55%', '34%', '30%', [
      { offset: '0%', 'stop-color': 'var(--xmas-ruby-hi)' },
      { offset: '36%', 'stop-color': 'var(--xmas-ruby-mid)' },
      { offset: '82%', 'stop-color': 'var(--xmas-ruby-deep)' },
      { offset: '100%', 'stop-color': 'var(--xmas-ruby-bounce)' }
    ]);
    addRad('BaubleGold', '50%', '50%', '55%', '34%', '30%', [
      { offset: '0%', 'stop-color': 'var(--xmas-champ-hi)' },
      { offset: '38%', 'stop-color': 'var(--xmas-champ-mid)' },
      { offset: '82%', 'stop-color': 'var(--xmas-champ-deep)' },
      { offset: '100%', 'stop-color': 'var(--xmas-champ-bounce)' }
    ]);
    addRad('BaubleEmerald', '50%', '50%', '55%', '34%', '30%', [
      { offset: '0%', 'stop-color': 'var(--xmas-em-hi)' },
      { offset: '38%', 'stop-color': 'var(--xmas-em-mid)' },
      { offset: '82%', 'stop-color': 'var(--xmas-em-deep)' },
      { offset: '100%', 'stop-color': 'var(--xmas-em-bounce)' }
    ]);
    addLin('MetalCap', '0%', '0%', '100%', '0%', [
      { offset: '0%', 'stop-color': 'var(--xmas-cap-deep)' },
      { offset: '35%', 'stop-color': 'var(--xmas-cap-hi)' },
      { offset: '70%', 'stop-color': 'var(--xmas-cap-mid)' },
      { offset: '100%', 'stop-color': 'var(--xmas-cap-deep)' }
    ]);
  }

  function buildPineBranch(x0, y0, angleDeg, len, nLen, density, rng) {
    var rad = (angleDeg * Math.PI) / 180;
    var x1 = x0 + Math.cos(rad) * len;
    var y1 = y0 + Math.sin(rad) * len;
    var backD = '', midD = '', tipD = '';
    var steps = Math.max(4, Math.floor(len * density));
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var bx = x0 + (x1 - x0) * t;
      var by = y0 + (y1 - y0) * t;
      var taper = 1 - t * 0.30;
      for (var side = -1; side <= 1; side += 2) {
        var na = rad + (0.48 + rng() * 0.42) * side;
        var nl = nLen * taper * (0.78 + rng() * 0.46);
        var nx = bx + Math.cos(na) * nl;
        var ny = by + Math.sin(na) * nl;
        var cx = (bx + nx) * 0.5 + Math.cos(na + side * 0.3) * (nl * 0.14);
        var cy = (by + ny) * 0.5 + Math.sin(na + side * 0.3) * (nl * 0.14);
        var seg = 'M' + bx.toFixed(1) + ' ' + by.toFixed(1) +
                  'Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + nx.toFixed(1) + ' ' + ny.toFixed(1);
        var p = rng();
        if (p < 0.34) backD += seg;
        else if (p < 0.72) midD += seg;
        else tipD += seg;
      }
    }
    return {
      stem: 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + 'L' + x1.toFixed(1) + ' ' + y1.toFixed(1),
      back: backD, mid: midD, tip: tipD
    };
  }

  function appendMiniPinecone(parent, cx, cy, rotDeg, scale) {
    var g = svgEl('g', {
      transform: 'translate(' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ') rotate(' + rotDeg.toFixed(1) + ') scale(' + scale.toFixed(2) + ')'
    });
    g.appendChild(svgEl('ellipse', { cx: '0', cy: '0', rx: '4.6', ry: '6.8', fill: 'var(--xmas-cone-dark)' }));
    g.appendChild(svgEl('path', { d: 'M-3.4 -4.2 Q0 -1.8 3.4 -4.2 Q1.5 -5.8 -1.5 -5.8 Z', fill: 'var(--xmas-cone-mid)' }));
    g.appendChild(svgEl('path', { d: 'M-4.3 -1.2 Q0 1.6 4.3 -1.2 Q2.2 -3.2 -2.2 -3.2 Z', fill: 'var(--xmas-cone-mid)' }));
    g.appendChild(svgEl('path', { d: 'M-4.1 2.0 Q0 4.8 4.1 2.0 Q2.0 0.0 -2.0 0.0 Z', fill: 'var(--xmas-cone-mid)' }));
    g.appendChild(svgEl('path', { d: 'M-2.6 4.6 Q0 6.8 2.6 4.6 Q1.2 3.2 -1.2 3.2 Z', fill: 'var(--xmas-cone-tip)' }));
    parent.appendChild(g);
  }

  function appendGlassBauble(parent, x, y, r, tone, wireY, prefix) {
    var grad = tone === 'ruby' ? 'BaubleRuby' : (tone === 'gold' ? 'BaubleGold' : 'BaubleEmerald');
    var g = svgEl('g');
    if (wireY !== null && wireY < y - r - 3) {
      g.appendChild(svgEl('line', {
        x1: x, y1: wireY, x2: x, y2: y - r - 3,
        stroke: 'var(--xmas-cap-mid)', 'stroke-width': '0.9'
      }));
    }
    g.appendChild(svgEl('circle', {
      cx: x, cy: y - r - 3, r: '1.6', fill: 'none', stroke: 'var(--xmas-cap-hi)', 'stroke-width': '0.9'
    }));
    g.appendChild(svgEl('rect', {
      x: x - r * 0.28, y: y - r - r * 0.28, width: r * 0.56, height: Math.max(2.6, r * 0.3), rx: '0.9',
      fill: 'url(#' + prefix + 'MetalCap)'
    }));
    g.appendChild(svgEl('circle', { cx: x, cy: y, r: r, fill: 'url(#' + prefix + grad + ')' }));
    g.appendChild(svgEl('circle', { cx: x - r * 0.34, cy: y - r * 0.38, r: Math.max(0.9, r * 0.16), fill: '#FFFFFF', opacity: '0.78' }));
    parent.appendChild(g);
  }

  function appendGarlandLed(parent, x, y, rot, s, tone, cls, prefix) {
    var glow = tone === 'gold' ? 'GlowGold' : (tone === 'red' ? 'GlowRed' : 'GlowGreen');
    var bulb = tone === 'gold' ? 'BulbGold' : (tone === 'red' ? 'BulbRed' : 'BulbGreen');
    var g = svgEl('g', { 'class': cls, transform: 'translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')' });
    g.appendChild(svgEl('circle', { 'class': 'xmas-led-halo', cx: '0', cy: '6.4', r: '12', fill: 'url(#' + prefix + glow + ')' }));
    g.appendChild(svgEl('rect', { x: '-1.6', y: '0', width: '3.2', height: '2.8', rx: '0.7', fill: 'var(--xmas-socket-color)' }));
    var body = svgEl('g', { 'class': 'xmas-led-body' });
    body.appendChild(svgEl('path', {
      d: 'M-1.5 2.6 C-3.2 4.6, -2.7 8.4, 0 9.6 C2.7 8.4, 3.2 4.6, 1.5 2.6 Z',
      fill: 'url(#' + prefix + bulb + ')'
    }));
    g.appendChild(body);
    parent.appendChild(g);
  }

  function createBotanicalGarlandSvg() {
    var prefix = 'xmasFG_';
    var rng = createRng(20261221);
    var svg = svgEl('svg', {
      'class': 'xmas-garland-svg', viewBox: '0 0 1920 44',
      preserveAspectRatio: 'xMidYMin slice', fill: 'none', 'aria-hidden': 'true'
    });
    var defs = svgEl('defs');
    appendSharedGarlandDefs(defs, prefix);
    svg.appendChild(defs);

    var gPine = svgEl('g');
    var gOrns = svgEl('g');
    // Continuous woody spine so foliage never breaks apart on any viewport width
    var stems = 'M0 2 L1920 2';
    var back = '', mid = '', tip = '';
    var x = 0;
    while (x < 1928) {
      var distFromCenter = Math.abs(x - 960) / 960;
      var isCenter = distFromCenter < 0.38;
      var step = 18 + rng() * 7;
      var bLen = isCenter ? (40 + rng() * 14) : (46 + rng() * 16);
      var nLen = isCenter ? (7.2 + rng() * 2.0) : (8.0 + rng() * 2.2);
      var dirRight = rng() > 0.36;
      var ang = dirRight ? (3 + rng() * 9) : (177 - rng() * 9);
      var startY = -1 + rng() * 3.5;

      var b = buildPineBranch(x, startY, ang, bLen, nLen, 0.36, rng);
      stems += b.stem; back += b.back; mid += b.mid; tip += b.tip;

      // Dense crisscrossing secondary sprig on almost every iteration for zero gaps
      if (rng() > 0.20) {
        var ang2 = dirRight ? (168 - rng() * 8) : (12 + rng() * 8);
        var b2 = buildPineBranch(x + 8, startY + 0.8, ang2, bLen * 0.78, nLen * 0.88, 0.34, rng);
        stems += b2.stem; back += b2.back; mid += b2.mid; tip += b2.tip;
      }

      // Occasional subtle dipping tassel while keeping nav labels clear (y <= 18px)
      if (rng() > 0.72) {
        var dropAng = dirRight ? (14 + rng() * 7) : (166 - rng() * 7);
        var b3 = buildPineBranch(x + 4, startY + 1.0, dropAng, 22 + rng() * 8, 6.2 + rng() * 1.4, 0.32, rng);
        stems += b3.stem; back += b3.back; mid += b3.mid; tip += b3.tip;
      }

      x += step;
    }
    gPine.appendChild(svgEl('path', { d: back, stroke: 'var(--xmas-pine-shadow)', 'stroke-width': '1.8', 'stroke-linecap': 'round' }));
    gPine.appendChild(svgEl('path', { d: stems, stroke: 'var(--xmas-stem)', 'stroke-width': '2.0', 'stroke-linecap': 'round' }));
    gPine.appendChild(svgEl('path', { d: mid, stroke: 'var(--xmas-pine-mid)', 'stroke-width': '1.45', 'stroke-linecap': 'round' }));
    gPine.appendChild(svgEl('path', { d: tip, stroke: 'var(--xmas-pine-tip)', 'stroke-width': '1.1', 'stroke-linecap': 'round' }));

    var cones = [
      { x: 245, y: 8.0, r: 24, s: 0.70 },
      { x: 642, y: 7.0, r: -18, s: 0.64 },
      { x: 1020, y: 6.8, r: 15, s: 0.62 },
      { x: 1295, y: 7.5, r: -21, s: 0.66 },
      { x: 1655, y: 8.2, r: -26, s: 0.72 }
    ];
    for (var c = 0; c < cones.length; c++) {
      appendMiniPinecone(gPine, cones[c].x, cones[c].y, cones[c].r, cones[c].s);
    }

    var mini = [
      { x: 274, y: 12.6, r: 3.9, t: 'ruby' },
      { x: 568, y: 11.4, r: 3.7, t: 'gold' },
      { x: 960, y: 11.0, r: 3.5, t: 'emerald' },
      { x: 1340, y: 11.4, r: 3.7, t: 'gold' },
      { x: 1656, y: 12.4, r: 4.0, t: 'ruby' }
    ];
    for (var m = 0; m < mini.length; m++) {
      appendGlassBauble(gOrns, mini[m].x, mini[m].y, mini[m].r, mini[m].t, 4, prefix);
    }
    svg.appendChild(gPine);
    svg.appendChild(gOrns);
    return svg;
  }

  function createCornerClusterSvg(sideClass) {
    var isLeft = sideClass === 'is-left';
    var prefix = isLeft ? 'xmasCL_' : 'xmasCR_';
    var rng = createRng(isLeft ? 20261224 : 20261225);
    var svg = svgEl('svg', {
      'class': 'xmas-garland-corner ' + sideClass, viewBox: '0 0 116 124',
      preserveAspectRatio: isLeft ? 'xMinYMin meet' : 'xMaxYMin meet', fill: 'none', 'aria-hidden': 'true'
    });
    var defs = svgEl('defs');
    appendSharedGarlandDefs(defs, prefix);
    svg.appendChild(defs);

    var gPine = svgEl('g');
    var gLights = svgEl('g');
    var gOrns = svgEl('g');
    var list = isLeft
      ? [{ x: -2, y: 2, a: 10, l: 90, nl: 9.2 }, { x: 2, y: 10, a: 58, l: 54, nl: 10.6 }, { x: 0, y: 16, a: 82, l: 52, nl: 10.2 }]
      : [{ x: 118, y: 2, a: 170, l: 90, nl: 9.2 }, { x: 114, y: 10, a: 122, l: 54, nl: 10.6 }, { x: 116, y: 16, a: 98, l: 52, nl: 10.2 }];
    var stems = '', back = '', mid = '', tip = '';
    for (var i = 0; i < list.length; i++) {
      var res = buildPineBranch(list[i].x, list[i].y, list[i].a, list[i].l, list[i].nl, 0.34, rng);
      stems += res.stem; back += res.back; mid += res.mid; tip += res.tip;
    }
    gPine.appendChild(svgEl('path', { d: back, stroke: 'var(--xmas-pine-shadow)', 'stroke-width': '1.65', 'stroke-linecap': 'round' }));
    gPine.appendChild(svgEl('path', { d: stems, stroke: 'var(--xmas-stem)', 'stroke-width': '2.1', 'stroke-linecap': 'round' }));
    gPine.appendChild(svgEl('path', { d: mid, stroke: 'var(--xmas-pine-mid)', 'stroke-width': '1.35', 'stroke-linecap': 'round' }));
    gPine.appendChild(svgEl('path', { d: tip, stroke: 'var(--xmas-pine-tip)', 'stroke-width': '1.05', 'stroke-linecap': 'round' }));

    if (isLeft) {
      appendGarlandLed(gLights, 40, 10, -14, 0.85, 'red', 'xmas-bulb-b', prefix);
      appendGarlandLed(gLights, 68, 5, 14, 0.82, 'gold', 'xmas-bulb-c', prefix);
      appendGlassBauble(gOrns, 16, 84, 10.4, 'ruby', 28, prefix);
      appendGlassBauble(gOrns, 35, 58, 7.8, 'gold', 20, prefix);
    } else {
      appendGarlandLed(gLights, 76, 10, 14, 0.85, 'green', 'xmas-bulb-c', prefix);
      appendGarlandLed(gLights, 48, 5, -14, 0.82, 'gold', 'xmas-bulb-a', prefix);
      appendGlassBauble(gOrns, 95, 84, 10.2, 'gold', 24, prefix);
      appendGlassBauble(gOrns, 76, 56, 8.0, 'ruby', 16, prefix);
    }
    svg.appendChild(gPine);
    svg.appendChild(gLights);
    svg.appendChild(gOrns);
    return svg;
  }

  function createBowSvg() {
    var svg = svgEl('svg', {
      'class': 'xmas-garland-bow-wrap', viewBox: '0 0 64 42', width: '44', height: '29',
      fill: 'none', 'aria-hidden': 'true'
    });
    svg.appendChild(svgEl('path', {
      d: 'M29 17 C24 23, 18 29, 13 38 L19.5 34.5 L22.5 40 C26 32, 29 24, 32 18 Z',
      fill: 'var(--xmas-bow-mid)'
    }));
    svg.appendChild(svgEl('path', {
      d: 'M35 17 C41 24, 47 29, 52 36.5 L45.5 33.8 L43.5 39.2 C39 31.5, 36 24, 33 18 Z',
      fill: 'var(--xmas-bow-mid)'
    }));
    svg.appendChild(svgEl('path', {
      d: 'M30 14 C23 4.5, 9 2.5, 5.5 11.5 C3 18.2, 11 23.8, 22 20.5 Z',
      fill: 'var(--xmas-bow-hi)', stroke: 'var(--xmas-bow-deep)', 'stroke-width': '1'
    }));
    svg.appendChild(svgEl('path', {
      d: 'M34 14 C41.5 4, 55.5 3, 58.8 12.2 C61.2 19, 52.8 24.4, 42 20.8 Z',
      fill: 'var(--xmas-bow-hi)', stroke: 'var(--xmas-bow-deep)', 'stroke-width': '1'
    }));
    svg.appendChild(svgEl('rect', {
      x: '27.5', y: '11', width: '9', height: '9', rx: '3.2',
      fill: 'var(--xmas-bow-deep)'
    }));
    return svg;
  }

  /* Large, unmistakable multicolor draped string lights hanging beneath header */
  function createStringLightsBar() {
    var wrap = document.createElement('div');
    wrap.id = 'xmasStringLights';
    wrap.className = 'xmas-string-lights';
    wrap.setAttribute('aria-hidden', 'true');

    var svg = svgEl('svg', {
      'class': 'xmas-string-lights-svg',
      viewBox: '0 0 1440 30',
      preserveAspectRatio: 'xMidYMin slice',
      'aria-hidden': 'true'
    });
    var defs = svgEl('defs');
    appendSharedGarlandDefs(defs, 'xmasSL_');
    svg.appendChild(defs);

    // Draped scalloped wire across full header width
    svg.appendChild(svgEl('path', {
      d: 'M0 2 Q90 19 180 2 Q270 19 360 2 Q450 19 540 2 Q630 19 720 2 Q810 19 900 2 Q990 19 1080 2 Q1170 19 1260 2 Q1350 19 1440 2',
      fill: 'none', stroke: 'var(--xmas-wire-color)', 'stroke-width': '2'
    }));

    var colors = ['red', 'gold', 'green'];
    var clsList = ['xmas-string-bulb-a', 'xmas-string-bulb-b', 'xmas-string-bulb-c'];
    var bulbIdx = 0;
    for (var s = 0; s < 16; s++) {
      var bx = 45 + s * 90;
      var by = (s % 2 === 0) ? 10.5 : 10.5;
      var tone = colors[bulbIdx % 3];
      var animCls = clsList[bulbIdx % 3];
      var glowId = tone === 'red' ? 'GlowRed' : (tone === 'gold' ? 'GlowGold' : 'GlowGreen');
      var bulbId = tone === 'red' ? 'BulbRed' : (tone === 'gold' ? 'BulbGold' : 'BulbGreen');

      var g = svgEl('g', { transform: 'translate(' + bx + ' ' + by + ')' });
      var innerG = svgEl('g', { 'class': animCls });
      innerG.appendChild(svgEl('circle', { cx: '0', cy: '9.5', r: '13', fill: 'url(#xmasSL_' + glowId + ')' }));
      innerG.appendChild(svgEl('rect', { x: '-2.6', y: '0', width: '5.2', height: '4', rx: '1', fill: '#2B3530' }));
      innerG.appendChild(svgEl('ellipse', { cx: '0', cy: '9.5', rx: '5.2', ry: '6.8', fill: 'url(#xmasSL_' + bulbId + ')' }));
      innerG.appendChild(svgEl('ellipse', { cx: '-1.6', cy: '7.4', rx: '1.4', ry: '2.2', fill: '#FFFFFF', opacity: '0.72' }));
      g.appendChild(innerG);
      svg.appendChild(g);
      bulbIdx++;
    }

    wrap.appendChild(svg);
    return wrap;
  }

  function injectTopbarDecor() {
    var topbar = document.querySelector('.topbar');
    if (!topbar) return;

    injectLogoSantaHat();

    if (!document.getElementById('xmasTopbarGarland')) {
      var wrap = document.createElement('div');
      wrap.id = 'xmasTopbarGarland';
      wrap.className = 'xmas-topbar-garland';
      wrap.setAttribute('aria-hidden', 'true');

      var strip = document.createElement('div');
      strip.className = 'xmas-garland-strip';
      strip.appendChild(createBotanicalGarlandSvg());
      wrap.appendChild(strip);
      wrap.appendChild(createBowSvg());
      wrap.appendChild(createCornerClusterSvg('is-left'));
      wrap.appendChild(createCornerClusterSvg('is-right'));
      topbar.appendChild(wrap);
      topbarGarlandEl = wrap;
    } else {
      topbarGarlandEl = document.getElementById('xmasTopbarGarland');
    }

    if (!document.getElementById('xmasStringLights')) {
      stringLightsEl = createStringLightsBar();
      topbar.appendChild(stringLightsEl);
    } else {
      stringLightsEl = document.getElementById('xmasStringLights');
    }
  }

  /* ----------------------------------------------------------------------
     4. DUAL-PERSPECTIVE HERO SVGS + PERSONAL 7-EXAM COUNTDOWN
        - Light: "Làng tuyết nhìn từ trên cao" (bird's-eye 30°, high horizon)
        - Dark:  "Đêm Noel bên cửa sổ" (eye-level 1-point interior room)
     ---------------------------------------------------------------------- */
  function createLightHeroSvg() {
    var svg = svgEl('svg', {
      id: 'xmasHeroSvgLight',
      'class': 'xmas-hero-svg is-light-scene',
      viewBox: '0 0 1260 360',
      preserveAspectRatio: 'xMidYMid slice',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    svg.innerHTML =
      '<defs>' +
        '<linearGradient id="dlSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8EC2E8"/><stop offset="55%" stop-color="#C6E4F8"/><stop offset="100%" stop-color="#EDF7FE"/></linearGradient>' +
        '<radialGradient id="dlSun" cx="26%" cy="18%" r="52%"><stop offset="0%" stop-color="#FFFBE4" stop-opacity="0.92"/><stop offset="34%" stop-color="#FFEFC0" stop-opacity="0.46"/><stop offset="100%" stop-color="#FFEFC0" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="dlMorningSkyBloom" cx="42%" cy="16%" r="64%"><stop offset="0%" stop-color="#FFF4C6" stop-opacity="0.54"/><stop offset="48%" stop-color="#FFE49E" stop-opacity="0.22"/><stop offset="100%" stop-color="#FFE49E" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="dlGroundSunWave" x1="0" y1="0" x2="1" y2="0.32"><stop offset="0%" stop-color="#FFF4C6" stop-opacity="0"/><stop offset="22%" stop-color="#FFF2BF" stop-opacity="0.16"/><stop offset="50%" stop-color="#FFFBE4" stop-opacity="0.36"/><stop offset="78%" stop-color="#FFE69A" stop-opacity="0.14"/><stop offset="100%" stop-color="#FFE69A" stop-opacity="0"/></linearGradient>' +
        '<linearGradient id="dlPlazaSunSheen" x1="0" y1="0" x2="1" y2="0.42"><stop offset="0%" stop-color="#FFF6CC" stop-opacity="0"/><stop offset="34%" stop-color="#FFEBA0" stop-opacity="0.52"/><stop offset="52%" stop-color="#FFFCE4" stop-opacity="0.68"/><stop offset="72%" stop-color="#FFE082" stop-opacity="0.38"/><stop offset="100%" stop-color="#FFE082" stop-opacity="0"/></linearGradient>' +
        '<linearGradient id="dlRoofSunRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFDF2" stop-opacity="0.96"/><stop offset="55%" stop-color="#FFE89E" stop-opacity="0.72"/><stop offset="100%" stop-color="#FFE082" stop-opacity="0.12"/></linearGradient>' +
        '<linearGradient id="dlSnowField" x1="0.1" y1="0" x2="0.6" y2="1"><stop offset="0%" stop-color="#FCFEFF"/><stop offset="48%" stop-color="#EAF3FA"/><stop offset="100%" stop-color="#D2E4F1"/></linearGradient>' +
        '<linearGradient id="dlTextWash" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#F8FCFF" stop-opacity="0.92"/><stop offset="72%" stop-color="#F8FCFF" stop-opacity="0.72"/><stop offset="100%" stop-color="#F8FCFF" stop-opacity="0"/></linearGradient>' +
        '<linearGradient id="dlMtnLit" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#D7E8F5"/></linearGradient>' +
        '<linearGradient id="dlMtnShade" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#A6C8E0"/><stop offset="100%" stop-color="#C8DFEE"/></linearGradient>' +
        '<linearGradient id="dlPath" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#C5D9E8"/><stop offset="60%" stop-color="#D8E8F4"/><stop offset="100%" stop-color="#E7F1F9"/></linearGradient>' +
        '<linearGradient id="dlPine1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1E7B54"/><stop offset="100%" stop-color="#0E3E2A"/></linearGradient>' +
        '<linearGradient id="dlPine2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#258D61"/><stop offset="100%" stop-color="#125137"/></linearGradient>' +
        '<linearGradient id="dlPine3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2FA06F"/><stop offset="100%" stop-color="#176143"/></linearGradient>' +
        '<radialGradient id="dlRuby" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#FFB2B8"/><stop offset="42%" stop-color="#D62839"/><stop offset="100%" stop-color="#780D18"/></radialGradient>' +
        '<radialGradient id="dlGold" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#FFFBE0"/><stop offset="44%" stop-color="#F0BC42"/><stop offset="100%" stop-color="#9B6B13"/></radialGradient>' +
        '<radialGradient id="dlEmerald" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#A8F2CB"/><stop offset="44%" stop-color="#1B8556"/><stop offset="100%" stop-color="#0B3D27"/></radialGradient>' +
        '<radialGradient id="dlLampGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFE69A" stop-opacity="0.88"/><stop offset="45%" stop-color="#FFD06B" stop-opacity="0.34"/><stop offset="100%" stop-color="#FFD06B" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="dlStarGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFFDF0" stop-opacity="1"/><stop offset="40%" stop-color="#F5CA60" stop-opacity="0.62"/><stop offset="100%" stop-color="#F5CA60" stop-opacity="0"/></radialGradient>' +
        '<clipPath id="dlSkyRightClip"><rect x="640" y="0" width="620" height="108"/></clipPath>' +
        '<clipPath id="dlSleighSkyClip"><rect x="565" y="0" width="695" height="148"/></clipPath>' +
        '<clipPath id="dlSnowSafeClip"><rect x="555" y="88" width="705" height="272"/></clipPath>' +
        '<clipPath id="dlPlazaClip"><ellipse cx="868" cy="247" rx="164" ry="52"/></clipPath>' +
        '<clipPath id="dlWinClipFrontR"><rect x="31" y="-22" width="8" height="8" rx="1"/></clipPath>' +
        '<clipPath id="dlWinClipFrontL"><rect x="5" y="-22" width="8" height="8" rx="1"/></clipPath>' +
      '</defs>' +
      '<rect x="0" y="0" width="1260" height="106" fill="url(#dlSky)"/>' +
      '<circle cx="220" cy="34" r="230" fill="url(#dlSun)"/>' +
      '<g pointer-events="none">' +
        '<ellipse class="xmas-morning-sky-warmth" cx="885" cy="20" rx="285" ry="76" fill="url(#dlMorningSkyBloom)"/>' +
      '</g>' +
      '<g class="xmas-parallax-far">' +
        '<g fill="#FFFFFF" opacity="0.52">' +
          '<path class="xmas-cloud xmas-cloud-1" d="M510 30 Q545 18 585 28 Q610 18 640 30 Z"/>' +
          '<path class="xmas-cloud xmas-cloud-2" d="M890 22 Q928 10 970 22 Q1002 14 1034 24 Z"/>' +
          '<path class="xmas-cloud xmas-cloud-3" d="M1085 38 Q1122 26 1164 38 Z" opacity="0.4"/>' +
        '</g>' +
        '<g clip-path="url(#dlSkyRightClip)">' +
          '<g class="xmas-bird-flock">' +
            '<g class="xmas-bird b1" transform="translate(868 42)">' +
              '<g class="xmas-bird-bob">' +
                '<ellipse cx="0" cy="0" rx="2.7" ry="1.15" fill="#2A4966"/>' +
                '<path class="xmas-bird-wing-l" d="M-0.5 0 Q-5.8 -6.2 -11.0 -1.7 Q-6.0 -2.8 -0.5 0.6 Z" fill="#2A4966"/>' +
                '<path class="xmas-bird-wing-r" d="M0.5 0 Q5.6 -6.4 10.8 -1.9 Q5.8 -2.8 0.5 0.6 Z" fill="#2A4966"/>' +
              '</g>' +
            '</g>' +
            '<g class="xmas-bird b2" transform="translate(842 52) scale(0.84)">' +
              '<g class="xmas-bird-bob">' +
                '<ellipse cx="0" cy="0" rx="2.7" ry="1.15" fill="#365775"/>' +
                '<path class="xmas-bird-wing-l" d="M-0.5 0 Q-5.8 -6.2 -11.0 -1.7 Q-6.0 -2.8 -0.5 0.6 Z" fill="#365775"/>' +
                '<path class="xmas-bird-wing-r" d="M0.5 0 Q5.6 -6.4 10.8 -1.9 Q5.8 -2.8 0.5 0.6 Z" fill="#365775"/>' +
              '</g>' +
            '</g>' +
            '<g class="xmas-bird b3" transform="translate(894 55) scale(0.76)">' +
              '<g class="xmas-bird-bob">' +
                '<ellipse cx="0" cy="0" rx="2.7" ry="1.15" fill="#426584"/>' +
                '<path class="xmas-bird-wing-l" d="M-0.5 0 Q-5.8 -6.2 -11.0 -1.7 Q-6.0 -2.8 -0.5 0.6 Z" fill="#426584"/>' +
                '<path class="xmas-bird-wing-r" d="M0.5 0 Q5.6 -6.4 10.8 -1.9 Q5.8 -2.8 0.5 0.6 Z" fill="#426584"/>' +
              '</g>' +
            '</g>' +
          '</g>' +
        '</g>' +
        '<g>' +
          '<polygon points="0,98 118,34 148,98" fill="url(#dlMtnLit)"/><polygon points="118,34 148,98 258,98" fill="url(#dlMtnShade)"/>' +
          '<polygon points="222,96 364,22 396,96" fill="url(#dlMtnLit)"/><polygon points="364,22 396,96 518,96" fill="url(#dlMtnShade)"/><polygon points="364,22 320,56 346,52 362,64 378,50 398,58" fill="#FFFFFF" opacity="0.82"/>' +
          '<polygon points="528,98 690,26 724,98" fill="url(#dlMtnLit)"/><polygon points="690,26 724,98 860,98" fill="url(#dlMtnShade)"/><polygon points="690,26 650,58 678,54 696,68 720,52" fill="#FFFFFF" opacity="0.78"/>' +
          '<path class="xmas-ridge-lit rl1" d="M558 84 L690 26 L702 52" fill="none" stroke="url(#dlRoofSunRim)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<polygon points="828,98 996,18 1032,98" fill="url(#dlMtnLit)"/><polygon points="996,18 1032,98 1166,98" fill="url(#dlMtnShade)"/><polygon points="996,18 952,52 982,48 1002,64 1028,46 1054,56" fill="#FFFFFF" opacity="0.88"/>' +
          '<path class="xmas-ridge-lit rl2" d="M862 82 L996 18 L1010 48" fill="none" stroke="url(#dlRoofSunRim)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<polygon points="1116,98 1226,30 1264,98" fill="url(#dlMtnLit)"/><polygon points="1226,30 1264,98 1290,98" fill="url(#dlMtnShade)"/>' +
          '<rect x="0" y="76" width="1260" height="28" fill="#EBF5FC" opacity="0.45"/>' +
        '</g>' +
      '</g>' +
      '<path d="M0 90 Q310 83 640 92 T1260 88 L1260 360 L0 360 Z" fill="url(#dlSnowField)"/>' +
      '<rect x="0" y="102" width="590" height="258" fill="url(#dlTextWash)"/>' +
      '<path d="M510 116 Q840 98 1260 132 L1260 174 Q890 146 510 158 Z" fill="#DAEAF5" opacity="0.62"/>' +
      '<path d="M540 202 Q770 184 1090 218 L1260 228 L1260 278 Q880 236 540 248 Z" fill="#DCECF6" opacity="0.46"/>' +
      '<g clip-path="url(#dlSnowSafeClip)" pointer-events="none">' +
        '<g class="xmas-village-sun-sweep">' +
          '<polygon points="500,86 730,86 920,360 660,360" fill="url(#dlGroundSunWave)"/>' +
        '</g>' +
      '</g>' +
      '<g class="dl-forest"></g>' +
      '<g>' +
        '<path d="M180 364 C290 326, 456 322, 566 292 C666 265, 728 256, 804 250" fill="none" stroke="#BBD2E4" stroke-width="64" stroke-linecap="round"/>' +
        '<path d="M180 364 C290 326, 456 322, 566 292 C666 265, 728 256, 804 250" fill="none" stroke="url(#dlPath)" stroke-width="50" stroke-linecap="round"/>' +
        '<path d="M196 364 C300 330, 458 326, 566 298 C662 272, 724 262, 796 256" fill="none" stroke="#ADC6DA" stroke-width="1.6" stroke-dasharray="12 7" opacity="0.7"/>' +
        '<path d="M214 364 C312 336, 464 332, 570 304 C666 278, 728 268, 800 262" fill="none" stroke="#ADC6DA" stroke-width="1.4" stroke-dasharray="12 7" opacity="0.6"/>' +
        '<path d="M890 220 C932 184, 968 148, 1008 114" fill="none" stroke="#CFE0EE" stroke-width="20" stroke-linecap="round"/>' +
        '<path d="M808 218 C772 188, 748 160, 734 134" fill="none" stroke="#D3E3EF" stroke-width="14" stroke-linecap="round"/>' +
      '</g>' +
      '<g>' +
        '<ellipse cx="870" cy="251" rx="176" ry="60" fill="#B6CEE0" opacity="0.72"/>' +
        '<ellipse cx="868" cy="247" rx="166" ry="54" fill="#DCE6EE" stroke="#AEC4D6" stroke-width="2"/>' +
        '<ellipse cx="868" cy="246" rx="146" ry="46" fill="#EBF2F7" stroke="#C1D3E2" stroke-width="1.4" stroke-dasharray="10 6"/>' +
        '<ellipse cx="868" cy="245" rx="118" ry="36" fill="#F5F9FC" stroke="#B7CFE2" stroke-width="1.5" stroke-dasharray="7 5"/>' +
        '<g class="dl-pavers"></g>' +
        '<g clip-path="url(#dlPlazaClip)" pointer-events="none">' +
          '<g class="xmas-plaza-sun-glint">' +
            '<ellipse cx="868" cy="248" rx="96" ry="20" transform="rotate(-14 868 248)" fill="url(#dlPlazaSunSheen)"/>' +
            '<ellipse cx="834" cy="256" rx="52" ry="11" transform="rotate(-12 834 256)" fill="url(#dlPlazaSunSheen)" opacity="0.78"/>' +
          '</g>' +
        '</g>' +
      '</g>' +
      '<g class="dl-houses"></g>' +
      '<g class="dl-lamps"></g>' +
      '<g clip-path="url(#dlSnowSafeClip)" pointer-events="none">' +
        '<g transform="translate(865 184)" fill="#7EA4C4">' +
          '<g class="xmas-sleigh-shadow-route">' +
            '<g class="xmas-sleigh-shadow-depth">' +
              '<g transform="translate(-44 2)">' +
                '<ellipse cx="0" cy="0" rx="22" ry="5.6"/><path d="M18 -1 L106 -10" stroke="#7EA4C4" stroke-width="1.6" opacity="0.58"/>' +
                '<ellipse cx="44" cy="-4" rx="10" ry="3.4"/><ellipse cx="72" cy="-7" rx="10" ry="3.4"/><ellipse cx="100" cy="-10" rx="10" ry="3.4"/>' +
              '</g>' +
            '</g>' +
          '</g>' +
        '</g>' +
      '</g>' +
      '<g class="dl-plaza-tree" transform="translate(868 248)"></g>' +
      '<g class="dl-plaza-life"></g>' +
      '<g clip-path="url(#dlSleighSkyClip)" pointer-events="none">' +
        '<g transform="translate(865 50)">' +
          '<g class="xmas-sleigh-route">' +
            '<g class="xmas-sleigh-depth">' +
              '<g class="xmas-sleigh-bob">' +
                '<g transform="translate(-44 2)">' +
                  '<g class="xmas-sleigh-snow-envelope">' +
                    '<circle class="xmas-sleigh-snow sn1" cx="-34" cy="9" r="1.35" fill="#FFFFFF"/>' +
                    '<circle class="xmas-sleigh-snow sn2" cx="-46" cy="13" r="1.05" fill="#EBF6FF"/>' +
                  '</g>' +
                  '<path d="M-24 14 L18 6 C25 4 28 0 26 -4" fill="none" stroke="#9B6610" stroke-width="2.7" stroke-linecap="round"/>' +
                  '<path d="M-18 19 L22 11 C29 9 32 5 30 1" fill="none" stroke="#7F520B" stroke-width="2.1" stroke-linecap="round"/>' +
                  '<polygon points="-24,6 16,-4 25,8 -15,18" fill="#6F0F17"/>' +
                  '<polygon points="-20,0 16,-8 22,2 -14,10" fill="#B51B27" stroke="#F6D27A" stroke-width="1.35"/>' +
                  '<polygon points="-14,-1 12,-7 16,1 -10,7" fill="#DC3545"/>' +
                  '<ellipse cx="-10" cy="-2" rx="7.2" ry="5.3" fill="#124E35" stroke="#0B3624" stroke-width="0.45"/><ellipse cx="-8" cy="-3" rx="4" ry="2.6" fill="#218059"/>' +
                  '<circle cx="2" cy="-5" r="4.8" fill="#C41E2E" stroke="#7A1019" stroke-width="0.45"/>' +
                  '<ellipse cx="3.2" cy="-4.6" rx="2.6" ry="2.1" fill="#FFFFFF"/>' +
                  '<circle cx="3" cy="-8.2" r="3.4" fill="#F5D3B3"/>' +
                  '<path d="M-0.5 -10 C2 -14.5 7.5 -13.5 8.5 -9 Z" fill="#C41E2E" stroke="#7A1019" stroke-width="0.4"/><circle cx="-1.2" cy="-12" r="1.7" fill="#FFFFFF"/>' +
                  '<g class="xmas-sleigh-reins">' +
                    '<path d="M18 -1 Q46 -3 108 -10" fill="none" stroke="#53331D" stroke-width="1.25" opacity="0.92"/>' +
                    '<path d="M21 3 Q48 1 108 -8" fill="none" stroke="#53331D" stroke-width="1.0" opacity="0.78"/>' +
                  '</g>' +
                  '<g transform="translate(46 -4)">' +
                    '<g class="xmas-reindeer-motion r1">' +
                      '<path class="xmas-reindeer-legs-b r1" d="M-6 2.5 L-10.5 8.5 M-4 -2.5 L-8.5 -6.5" stroke="#4D2C16" stroke-width="1.6" stroke-linecap="round"/>' +
                      '<path class="xmas-reindeer-legs-f r1" d="M5 2.5 L9.5 8.5 M6 -2.5 L10.5 -5.8" stroke="#4D2C16" stroke-width="1.6" stroke-linecap="round"/>' +
                      '<g class="xmas-reindeer-body r1">' +
                        '<ellipse cx="0" cy="0" rx="11.5" ry="4.8" fill="#6D4123" stroke="#422411" stroke-width="0.45"/>' +
                        '<path d="M7 -1 L12 -5 L15 -4 L13 0 Z" fill="#7E4E2D"/>' +
                        '<path d="M12 -5 L11 -10 M12 -8 L15 -10 M11 -5 L8 -9" fill="none" stroke="#422411" stroke-width="1.15" stroke-linecap="round"/>' +
                      '</g>' +
                    '</g>' +
                  '</g>' +
                  '<g transform="translate(74 -7)">' +
                    '<g class="xmas-reindeer-motion r2">' +
                      '<path class="xmas-reindeer-legs-b r2" d="M-6 2.5 L-10.5 8.5 M-4 -2.5 L-8.5 -6.5" stroke="#4D2C16" stroke-width="1.6" stroke-linecap="round"/>' +
                      '<path class="xmas-reindeer-legs-f r2" d="M5 2.5 L9.5 8.5 M6 -2.5 L10.5 -5.8" stroke="#4D2C16" stroke-width="1.6" stroke-linecap="round"/>' +
                      '<g class="xmas-reindeer-body r2">' +
                        '<ellipse cx="0" cy="0" rx="11.5" ry="4.8" fill="#643B1F" stroke="#422411" stroke-width="0.45"/>' +
                        '<path d="M7 -1 L12 -5 L15 -4 L13 0 Z" fill="#7E4E2D"/>' +
                        '<path d="M12 -5 L11 -10 M12 -8 L15 -10 M11 -5 L8 -9" fill="none" stroke="#422411" stroke-width="1.15" stroke-linecap="round"/>' +
                      '</g>' +
                    '</g>' +
                  '</g>' +
                  '<g transform="translate(102 -10)">' +
                    '<g class="xmas-reindeer-motion r3">' +
                      '<path class="xmas-reindeer-legs-b r3" d="M-6 2.5 L-10.5 8.5 M-4 -2.5 L-8.5 -6.5" stroke="#4D2C16" stroke-width="1.6" stroke-linecap="round"/>' +
                      '<path class="xmas-reindeer-legs-f r3" d="M5 2.5 L9.5 8.5 M6 -2.5 L10.5 -5.8" stroke="#4D2C16" stroke-width="1.6" stroke-linecap="round"/>' +
                      '<g class="xmas-reindeer-body r3">' +
                        '<ellipse cx="0" cy="0" rx="12" ry="5" fill="#5B341B" stroke="#3D200E" stroke-width="0.45"/>' +
                        '<path d="M7 -1 L13 -5 L16 -4 L13 0 Z" fill="#7E4E2D"/>' +
                        '<path d="M13 -5 L12 -11 M13 -8 L16 -10 M12 -5 L9 -9" fill="none" stroke="#3D200E" stroke-width="1.2" stroke-linecap="round"/>' +
                        '<circle cx="16.5" cy="-3.5" r="3.4" fill="#E63946" opacity="0.30"/><circle cx="16.5" cy="-3.5" r="1.95" fill="#E63946"/>' +
                      '</g>' +
                    '</g>' +
                  '</g>' +
                '</g>' +
              '</g>' +
            '</g>' +
          '</g>' +
        '</g>' +
      '</g>' +
      '<g class="dl-snow-sparkles" pointer-events="none"></g>' +
      '<g class="xmas-parallax-near"><g class="dl-fg-pines"></g></g>' +
      '<g class="dl-motes" fill="#FFFDF4" opacity="0.72" pointer-events="none"></g>';

    function add(parent, tag, attrs) {
      var el = svgEl(tag, attrs);
      parent.appendChild(el);
      return el;
    }
    var fBack = svg.querySelector('.dl-forest');
    function miniSpruce(x, baseY, h, w, fill, snowOp) {
      var g = add(fBack, 'g');
      var y1 = baseY - h * 0.45, y2 = baseY - h * 0.78, y3 = baseY - h;
      add(g, 'path', { d: 'M' + x + ' ' + (y1 - h * 0.14) + ' L' + (x - w * 0.5) + ' ' + baseY + ' Q' + x + ' ' + (baseY + h * 0.08) + ' ' + (x + w * 0.5) + ' ' + baseY + ' Z', fill: fill });
      add(g, 'path', { d: 'M' + x + ' ' + (y2 - h * 0.1) + ' L' + (x - w * 0.4) + ' ' + y1 + ' Q' + x + ' ' + (y1 + h * 0.07) + ' ' + (x + w * 0.4) + ' ' + y1 + ' Z', fill: fill });
      add(g, 'path', { d: 'M' + x + ' ' + y3 + ' L' + (x - w * 0.28) + ' ' + y2 + ' Q' + x + ' ' + (y2 + h * 0.06) + ' ' + (x + w * 0.28) + ' ' + y2 + ' Z', fill: fill });
      add(g, 'path', { d: 'M' + x + ' ' + y3 + ' L' + (x - w * 0.18) + ' ' + (y3 + h * 0.18) + ' Q' + x + ' ' + (y3 + h * 0.22) + ' ' + (x + w * 0.14) + ' ' + (y3 + h * 0.16) + ' Z', fill: '#FFFFFF', opacity: snowOp });
    }
    [[548,112,26,18],[566,115,32,20],[590,113,24,16],[614,116,30,19],[644,112,28,18],[760,110,28,18],[784,112,34,22],[814,110,26,17],[926,112,30,19],[954,114,35,22],[1036,116,30,19],[1066,118,38,24],[1098,116,32,20],[1128,120,42,26],[1164,118,34,22],[1198,122,40,25],[1234,120,32,20]].forEach(function (t) { miniSpruce(t[0], t[1], t[2], t[3], '#6D9698', 0.45); });
    [[562,146,42,26],[592,152,36,23],[1088,154,48,30],[1124,162,56,34],[1168,166,46,29],[1212,172,58,36]].forEach(function (t) { miniSpruce(t[0], t[1], t[2], t[3], '#24664D', 0.65); });

    var pavers = svg.querySelector('.dl-pavers');
    for (var p = 0; p < 24; p++) {
      var a = (p / 24) * Math.PI * 2;
      add(pavers, 'ellipse', { cx: (868 + Math.cos(a) * 155).toFixed(1), cy: (247 + Math.sin(a) * 50).toFixed(1), rx: '5.5', ry: '2.2', fill: '#C8D8E6', opacity: '0.75' });
    }

    var vh = svg.querySelector('.dl-houses');
    function house(x, y, s, roof, idx) {
      var vCls = ' v' + ((idx % 3) + 1);
      var rwCls = (idx === 2 || idx === 4) ? 'rw1' : (idx === 0 ? 'rw2' : 'rw3');
      var g = add(vh, 'g', { transform: 'translate(' + x + ' ' + y + ') scale(' + s + ')', 'class': 'dl-house h' + idx });
      add(g, 'polygon', { points: '0,0 64,0 92,14 28,14', fill: '#88ABCA', opacity: '0.48' });
      add(g, 'polygon', { points: '0,0 44,0 44,-28 0,-28', fill: '#F5E7D6' });
      add(g, 'polygon', { points: '0,0 44,0 44,-8 0,-8', fill: '#B6A99C' });
      add(g, 'polygon', { points: '44,0 68,-12 68,-38 44,-28', fill: '#CBB6A0' });
      add(g, 'path', { d: 'M14 -28 V-8 M30 -28 V-8 M0 -18 H44', stroke: '#8C6244', 'stroke-width': '1.2', opacity: '0.6' });
      add(g, 'rect', { x: '17', y: '-15', width: '9', height: '15', rx: '1.5', fill: '#6E3824' });
      add(g, 'circle', { cx: '21.5', cy: '-9', r: '2.4', fill: 'none', stroke: '#1E7B53', 'stroke-width': '1.5' });
      add(g, 'rect', { x: '5', y: '-22', width: '8', height: '8', rx: '1', fill: '#FFD575', stroke: '#6E472B', 'stroke-width': '1' });
      add(g, 'rect', { x: '31', y: '-22', width: '8', height: '8', rx: '1', fill: '#FFD575', stroke: '#6E472B', 'stroke-width': '1' });
      // Window glints synchronized strictly with the 32s Morning Light wave (West -> East)
      if (idx === 2 || idx === 4) {
        var wClipR = add(g, 'g', { 'clip-path': 'url(#dlWinClipFrontR)' });
        add(wClipR, 'polygon', { points: '31,-23 34.4,-23 31.2,-13 27.8,-13', fill: '#FFFDF0', 'class': 'xmas-win-glint ' + (idx === 2 ? 'wg1' : 'wg2') });
      }
      if (idx === 1 || idx === 3) {
        var wClipL = add(g, 'g', { 'clip-path': 'url(#dlWinClipFrontL)' });
        add(wClipL, 'polygon', { points: '5,-23 8.4,-23 5.2,-13 1.8,-13', fill: '#FFFDF0', 'class': 'xmas-win-glint ' + (idx === 1 ? 'wg3' : 'wg4') });
      }
      add(g, 'polygon', { points: '52,-20 61,-24 61,-15 52,-11', fill: '#F5C45E', stroke: '#6E472B', 'stroke-width': '0.9' });
      add(g, 'rect', { x: '48', y: '-48', width: '8', height: '18', fill: '#7D3C2C' });
      add(g, 'rect', { x: '46.5', y: '-50', width: '11', height: '3.5', rx: '1.2', fill: '#FFFFFF' });
      // Organic cool-white winter chimney smoke (non-circular wisps, staggered across houses)
      add(g, 'ellipse', { cx: '52.5', cy: '-55', rx: '4.1', ry: '2.9', transform: 'rotate(-12 52.5 -55)', fill: '#B7D0E4', opacity: '0.52', 'class': 'xmas-smoke-puff p1' + vCls });
      add(g, 'ellipse', { cx: '56.8', cy: '-62.5', rx: '5.5', ry: '3.7', transform: 'rotate(-16 56.8 -62.5)', fill: '#C5DAEB', opacity: '0.44', 'class': 'xmas-smoke-puff p2' + vCls });
      add(g, 'ellipse', { cx: '61.5', cy: '-71', rx: '6.6', ry: '4.2', transform: 'rotate(-18 61.5 -71)', fill: '#D4E4F2', opacity: '0.36', 'class': 'xmas-smoke-puff p3' + vCls });
      add(g, 'polygon', { points: '-6,-26 22,-48 50,-26', fill: roof });
      add(g, 'polygon', { points: '22,-48 73,-34 50,-26', fill: '#FFFFFF' });
      add(g, 'path', { d: 'M-6 -26 L22 -48 L50 -26 C40 -22 30 -27 22 -24 C12 -27 4 -22 -6 -26 Z', fill: '#F4FAFF', stroke: '#B8CFE2', 'stroke-width': '1' });
      // Morning Light Stage 3: sunlit rooftop snow-edge rim highlight (staggered West -> East)
      add(g, 'path', { d: 'M-4 -27 L22 -47.5 L48 -27.5', fill: 'none', stroke: 'url(#dlRoofSunRim)', 'stroke-width': '2.4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'class': 'xmas-roof-sun-rim ' + rwCls });
      add(g, 'polygon', { points: '22,-48 48,-40 42,-29 14,-31', fill: '#FFF4C8', 'class': 'xmas-roof-sun-rim ' + rwCls });
      if (idx === 3) {
        var flagG = add(g, 'g', { 'class': 'xmas-roof-flag-wrap' });
        add(flagG, 'line', { x1: '22', y1: '-47', x2: '22', y2: '-64', stroke: '#4A3324', 'stroke-width': '1.45', 'stroke-linecap': 'round' });
        add(flagG, 'circle', { cx: '22', cy: '-64.6', r: '1.4', fill: '#E5B342' });
        var pennant = add(flagG, 'g', { 'class': 'xmas-roof-flag' });
        add(pennant, 'path', { d: 'M22.4 -63.4 Q30.2 -61.8 39.2 -59.2 Q30.4 -57.0 22.4 -54.8 Z', fill: '#A31C26' });
        add(pennant, 'path', { d: 'M22.4 -63.4 Q30.2 -61.8 39.2 -59.2 L22.4 -59.6 Z', fill: '#C8323E', opacity: '0.72' });
        add(pennant, 'path', { d: 'M22.6 -59.3 L34.2 -59.2', stroke: '#F4CE74', 'stroke-width': '0.9', opacity: '0.85' });
      }
    }
    house(712, 134, 0.56, '#A84A4F', 0);
    house(982, 128, 0.62, '#2A6E52', 1);
    house(610, 198, 0.88, '#B5303A', 2);
    house(998, 202, 0.96, '#1B6648', 3);
    house(622, 278, 1.12, '#9E1B24', 4);

    var lamps = svg.querySelector('.dl-lamps');
    [[724,244,0.95],[1004,238,0.92],[546,312,1.05],[768,208,0.72]].forEach(function (lm, li) {
      var g = add(lamps, 'g', { transform: 'translate(' + lm[0] + ' ' + lm[1] + ') scale(' + lm[2] + ')' });
      add(g, 'ellipse', { cx: '10', cy: '2', rx: '12', ry: '2.6', fill: '#88ABCA', opacity: '0.45' });
      add(g, 'circle', { cx: '0', cy: '-30', r: '14', fill: 'url(#dlLampGlow)', 'class': 'xmas-lamp-halo l' + ((li % 4) + 1) });
      add(g, 'line', { x1: '0', y1: '0', x2: '0', y2: '-28', stroke: '#23313F', 'stroke-width': '2.4' });
      add(g, 'polygon', { points: '-4,-26 4,-26 3,-33 -3,-33', fill: '#FFE496', stroke: '#23313F', 'stroke-width': '1' });
      add(g, 'polygon', { points: '-5.5,-33 5.5,-33 0,-38', fill: '#FFFFFF', stroke: '#23313F', 'stroke-width': '0.9' });
    });

    var pt = svg.querySelector('.dl-plaza-tree');
    add(pt, 'ellipse', { cx: '32', cy: '8', rx: '84', ry: '22', fill: '#7EA4C4', opacity: '0.48' });
    add(pt, 'rect', { x: '-11', y: '-12', width: '22', height: '24', rx: '3', fill: '#5E3820' });
    var ptCanopy = add(pt, 'g', { 'class': 'xmas-plaza-tree-canopy' });
    [{ top: -64, bot: -4, hw: 70, g: 'url(#dlPine1)', sw: 4.6 }, { top: -98, bot: -42, hw: 58, g: 'url(#dlPine2)', sw: 4.2 }, { top: -128, bot: -74, hw: 46, g: 'url(#dlPine1)', sw: 3.8 }, { top: -154, bot: -102, hw: 34, g: 'url(#dlPine3)', sw: 3.4 }, { top: -174, bot: -130, hw: 21, g: 'url(#dlPine3)', sw: 2.8 }].forEach(function (t, ti) {
      add(ptCanopy, 'path', { d: 'M0 ' + t.top + ' L-' + t.hw + ' ' + t.bot + ' Q-' + (t.hw * 0.5) + ' ' + (t.bot + 14) + ' 0 ' + (t.bot + 6) + ' Q' + (t.hw * 0.5) + ' ' + (t.bot + 14) + ' ' + t.hw + ' ' + t.bot + ' Z', fill: t.g });
      add(ptCanopy, 'path', { d: 'M-' + (t.hw * 0.86) + ' ' + (t.bot - 1) + ' Q-' + (t.hw * 0.44) + ' ' + (t.bot + 11) + ' 0 ' + (t.bot + 4) + ' Q' + (t.hw * 0.44) + ' ' + (t.bot + 11) + ' ' + (t.hw * 0.84) + ' ' + (t.bot - 2), fill: 'none', stroke: '#FFFFFF', 'stroke-width': t.sw, 'stroke-linecap': 'round', opacity: '0.93' });
      if (ti >= 1 && ti <= 3) {
        add(ptCanopy, 'path', { d: 'M-' + (t.hw * 0.80) + ' ' + (t.bot - 2) + ' Q-' + (t.hw * 0.44) + ' ' + (t.bot + 8) + ' -2 ' + (t.bot + 3), fill: 'none', stroke: '#FFF4C2', 'stroke-width': (t.sw * 0.65).toFixed(1), 'stroke-linecap': 'round', 'class': 'xmas-tree-sun-rim' });
      }
    });
    add(ptCanopy, 'path', { d: 'M-18 -134 Q2 -124 20 -132 M-32 -100 Q0 -84 36 -96 M-48 -60 Q2 -40 52 -56 M-62 -20 Q0 4 64 -16', fill: 'none', stroke: '#F4CE74', 'stroke-width': '2', 'stroke-linecap': 'round', opacity: '0.9' });
    [[-24,-22,6.5,'Ruby'],[6,-14,7,'Gold'],[38,-22,6,'Emerald'],[-38,-56,6.2,'Gold'],[-2,-48,6.8,'Ruby'],[28,-58,5.8,'Ruby'],[-18,-92,5.6,'Emerald'],[18,-86,5.8,'Gold'],[-8,-122,4.8,'Ruby'],[12,-116,4.6,'Gold']].forEach(function (b) {
      add(ptCanopy, 'circle', { cx: b[0], cy: b[1], r: b[2], fill: 'url(#dl' + b[3] + ')' });
      add(ptCanopy, 'circle', { cx: b[0] - b[2] * 0.3, cy: b[1] - b[2] * 0.32, r: (b[2] * 0.24).toFixed(1), fill: '#FFFFFF', opacity: '0.78' });
    });
    [[-46,-26,''],[-12,-28,' b2'],[22,-28,' b3'],[48,-24,' b2'],[-30,-68,' b3'],[8,-68,''],[-14,-104,' b2'],[12,-102,' b3'],[0,-142,'']].forEach(function (l) {
      var bg = add(ptCanopy, 'g', { 'class': 'xmas-plaza-bulb' + l[2] });
      add(bg, 'circle', { cx: l[0], cy: l[1], r: '4.6', fill: '#FFE699', opacity: '0.45' });
      add(bg, 'circle', { cx: l[0], cy: l[1], r: '2.4', fill: '#FFF7D0' });
    });
    var starG = add(ptCanopy, 'g', { transform: 'translate(0 -176)' });
    add(starG, 'circle', { cx: '0', cy: '0', r: '20', fill: 'url(#dlStarGlow)', 'class': 'xmas-topper-halo' });
    add(starG, 'path', { d: 'M0 -13 L3.8 -3.5 L14 -3 L6 3.5 L8.8 13.5 L0 7.5 L-8.8 13.5 L-6 3.5 L-14 -3 L-3.8 -3.5 Z', fill: '#FFE285', stroke: '#B77D16', 'stroke-width': '1' });

    function pGift(x, y, w, h, body, rib) {
      add(pt, 'ellipse', { cx: x + w * 0.62, cy: y + h + 2, rx: w * 0.62, ry: 4.5, fill: '#7D9FB9', opacity: '0.48' });
      add(pt, 'rect', { x: x, y: y, width: w, height: h, rx: '2', fill: body });
      add(pt, 'rect', { x: x + w * 0.4, y: y, width: w * 0.2, height: h, fill: rib });
      add(pt, 'rect', { x: x - 1.5, y: y - 4, width: w + 3, height: 6, rx: '1.5', fill: body });
      add(pt, 'rect', { x: x + w * 0.4, y: y - 4, width: w * 0.2, height: 6, fill: rib });
    }
    pGift(-50, -4, 24, 18, '#B51F2A', '#F4CE74');
    pGift(-24, 2, 18, 14, '#14563B', '#E63946');
    pGift(16, -2, 24, 17, '#D9A441', '#9E1B24');
    pGift(36, 4, 16, 12, '#B51F2A', '#FFFFFF');

    var pl = svg.querySelector('.dl-plaza-life');
    // Stationary snowman with gently fluttering scarf
    add(pl, 'ellipse', { cx: '788', cy: '263', rx: '14', ry: '4.5', fill: '#7EA4C4', opacity: '0.52' });
    add(pl, 'path', { d: 'M773 248 L764 240 M793 248 L802 241', stroke: '#5C3B24', 'stroke-width': '1.6', 'stroke-linecap': 'round' });
    add(pl, 'circle', { cx: '783', cy: '252', r: '10', fill: '#FFFFFF', stroke: '#AEC7DC', 'stroke-width': '1' });
    add(pl, 'circle', { cx: '783', cy: '238', r: '6.8', fill: '#FFFFFF', stroke: '#AEC7DC', 'stroke-width': '1' });
    add(pl, 'circle', { cx: '780.8', cy: '236.5', r: '0.9', fill: '#1E293B' });
    add(pl, 'circle', { cx: '785.2', cy: '236.5', r: '0.9', fill: '#1E293B' });
    add(pl, 'path', { d: 'M783 238 L789 239.2 L783 240.2 Z', fill: '#EA7A2A' });
    add(pl, 'rect', { x: '777', y: '242', width: '12', height: '3.2', rx: '1.6', fill: '#C82534' });
    add(pl, 'path', { d: 'M787 243.5 Q794 245 797 249 L793.5 250.5 Q791 247 786.5 245.5 Z', fill: '#C82534', 'class': 'xmas-snowman-scarf' });
    add(pl, 'rect', { x: '776', y: '230', width: '14', height: '2.5', rx: '1', fill: '#222E3C' });
    add(pl, 'rect', { x: '778.5', y: '223', width: '9', height: '7.5', rx: '1', fill: '#222E3C' });

    // Quiet stationary villagers conversing / admiring the plaza
    [[804,273,'#9E1B24','#F2C864'],[819,276,'#1B4965','#FFFFFF'],[754,261,'#9E1B24','#FFFFFF'],[948,270,'#C86D2D','#FFF3D4']].forEach(function (v) {
      add(pl, 'ellipse', { cx: v[0] + 5, cy: v[1] + 1, rx: '6.2', ry: '2.1', fill: '#7EA4C4', opacity: '0.50' });
      add(pl, 'path', { d: 'M' + (v[0] - 4) + ' ' + v[1] + ' L' + (v[0] - 3) + ' ' + (v[1] - 13) + ' Q' + v[0] + ' ' + (v[1] - 15) + ' ' + (v[0] + 3) + ' ' + (v[1] - 13) + ' L' + (v[0] + 4) + ' ' + v[1] + ' Z', fill: v[2] });
      add(pl, 'circle', { cx: v[0], cy: v[1] - 17, r: '3.2', fill: '#F0CEB2' });
      add(pl, 'path', { d: 'M' + (v[0] - 3.2) + ' ' + (v[1] - 18) + ' Q' + v[0] + ' ' + (v[1] - 24) + ' ' + (v[0] + 3.2) + ' ' + (v[1] - 18) + ' Z', fill: v[3] });
    });

    // P0.3 Living Plaza Activity #1: Villager strolling along the snow road & southern plaza walkway
    var strollerAnchor = add(pl, 'g', { transform: 'translate(682 274)' });
    var strollerRoute = add(strollerAnchor, 'g', { 'class': 'xmas-walker-stroll-route' });
    add(strollerRoute, 'ellipse', { cx: '4.5', cy: '1.2', rx: '6.5', ry: '2.2', fill: '#7EA4C4', opacity: '0.52' });
    var strollerStep = add(strollerRoute, 'g', { 'class': 'xmas-walker-stroll-step' });
    add(strollerStep, 'path', { d: 'M-4 0 L-3 -13 Q0 -15 3 -13 L4 0 Z', fill: '#1B4965' });
    add(strollerStep, 'rect', { x: '-3.2', y: '-13.2', width: '6.4', height: '2.2', rx: '1', fill: '#F4CE74' });
    add(strollerStep, 'circle', { cx: '0', cy: '-17', r: '3.2', fill: '#F0CEB2' });
    add(strollerStep, 'path', { d: 'M-3.2 -18 Q0 -24 3.2 -18 Z', fill: '#C82534' });

    // P0.3 Living Plaza Activity #2: Villager bringing a wrapped gift to the central Christmas tree
    var giftAnchor = add(pl, 'g', { transform: 'translate(966 258)' });
    var giftRoute = add(giftAnchor, 'g', { 'class': 'xmas-walker-gift-route' });
    add(giftRoute, 'ellipse', { cx: '4.5', cy: '1.2', rx: '6.5', ry: '2.2', fill: '#7EA4C4', opacity: '0.52' });
    var giftBody = add(giftRoute, 'g', { 'class': 'xmas-walker-gift-body' });
    add(giftBody, 'path', { d: 'M-4 0 L-3 -13 Q0 -15 3 -13 L4 0 Z', fill: '#14563B' });
    add(giftBody, 'rect', { x: '-3.2', y: '-13.2', width: '6.4', height: '2.1', rx: '1', fill: '#C82534' });
    add(giftBody, 'circle', { cx: '0', cy: '-17', r: '3.2', fill: '#F0CEB2' });
    add(giftBody, 'path', { d: 'M-3.2 -18 Q0 -24 3.2 -18 Z', fill: '#F2C864' });
    var carriedGift = add(giftBody, 'g', { 'class': 'xmas-carried-gift' });
    add(carriedGift, 'rect', { x: '-8.2', y: '-11.5', width: '6.2', height: '5.2', rx: '0.9', fill: '#C82534', stroke: '#7D131B', 'stroke-width': '0.5' });
    add(carriedGift, 'rect', { x: '-5.7', y: '-11.5', width: '1.2', height: '5.2', fill: '#F4CE74' });
    add(carriedGift, 'rect', { x: '-8.2', y: '-9.4', width: '6.2', height: '1.1', fill: '#F4CE74' });

    var fgP = svg.querySelector('.dl-fg-pines');
    function fgPine(x, y, h, w, idx) {
      var g = add(fgP, 'g', { 'class': 'dl-fg-pine-wrap fp' + idx });
      add(g, 'ellipse', { cx: x + 12, cy: y - 4, rx: w * 0.56, ry: '18', fill: '#7D9FB9', opacity: '0.36' });
      var canopy = add(g, 'g', { 'class': 'xmas-fg-pine p' + ((idx % 3) + 1) });
      [{ top: y - h * 0.48, bot: y + 10, hw: w * 0.56, c: '#0B3A26', sw: 5.5 }, { top: y - h * 0.72, bot: y - h * 0.24, hw: w * 0.45, c: '#114D34', sw: 4.8 }, { top: y - h * 0.90, bot: y - h * 0.50, hw: w * 0.34, c: '#166143', sw: 4.2 }, { top: y - h, bot: y - h * 0.72, hw: w * 0.22, c: '#1F7A54', sw: 3.6 }].forEach(function (t) {
        add(canopy, 'path', { d: 'M' + x + ' ' + t.top + ' L' + (x - t.hw) + ' ' + t.bot + ' Q' + (x - t.hw * 0.48) + ' ' + (t.bot + 16) + ' ' + x + ' ' + (t.bot + 6) + ' Q' + (x + t.hw * 0.48) + ' ' + (t.bot + 16) + ' ' + (x + t.hw) + ' ' + t.bot + ' Z', fill: t.c });
        add(canopy, 'path', { d: 'M' + (x - t.hw * 0.88) + ' ' + (t.bot - 1) + ' Q' + (x - t.hw * 0.44) + ' ' + (t.bot + 11) + ' ' + (x - t.hw * 0.04) + ' ' + (t.bot + 3) + ' Q' + (x + t.hw * 0.40) + ' ' + (t.bot + 11) + ' ' + (x + t.hw * 0.82) + ' ' + (t.bot - 3), fill: 'none', stroke: '#FFFFFF', 'stroke-width': t.sw, 'stroke-linecap': 'round', opacity: '0.92' });
        add(canopy, 'path', { d: 'M' + x + ' ' + t.top + ' L' + (x - t.hw * 0.34) + ' ' + (t.top + (t.bot - t.top) * 0.42) + ' L' + (x - t.hw * 0.08) + ' ' + (t.top + (t.bot - t.top) * 0.34) + ' Z', fill: '#F2FAFF', opacity: '0.78' });
      });

      // Micro-storytelling: calm winter robin perched on left upper snow bough of Pine 0
      if (idx === 0) {
        var bx = x - w * 0.21;
        var by = y - h * 0.728;
        var birdG = add(canopy, 'g', { transform: 'translate(' + bx.toFixed(1) + ' ' + by.toFixed(1) + ') scale(1.25)', 'class': 'xmas-perched-bird' });
        add(birdG, 'path', { d: 'M-1.2 1.2 L-1.8 3.2 M1.2 1.2 L1.6 3.2', stroke: '#2E4052', 'stroke-width': '0.95', 'stroke-linecap': 'round' });
        add(birdG, 'path', { d: 'M2.2 0.1 L7.2 2.2 L6.2 0.2 Z', fill: '#2E4052', 'class': 'xmas-perched-bird-tail' });
        add(birdG, 'ellipse', { cx: '0', cy: '-0.6', rx: '3.8', ry: '2.45', fill: '#A83C32' });
        add(birdG, 'path', { d: 'M-1.4 -1.6 Q1.4 -2.5 3.6 -0.4 Q1.0 1.2 -1.4 -0.4 Z', fill: '#334658', 'class': 'xmas-perched-bird-wing' });
        var headG = add(birdG, 'g', { 'class': 'xmas-perched-bird-head' });
        add(headG, 'circle', { cx: '-3.1', cy: '-2.7', r: '2.05', fill: '#7D322A' });
        add(headG, 'polygon', { points: '-4.9,-2.8 -7.2,-2.1 -4.8,-1.5', fill: '#2E4052' });
      }

      // Micro-event: snow slipping & falling off pine branch tip (Pine 0 & Pine 1, rare & staggered)
      if (idx === 0 || idx === 1) {
        var isRightSide = idx === 0;
        var tipX = isRightSide ? (x + w * 0.30) : (x - w * 0.36);
        var tipY = isRightSide ? (y - h * 0.50) : (y - h * 0.54);
        var sdCls = isRightSide ? 'sd1' : 'sd2';

        var bTip = add(canopy, 'g', { 'class': 'xmas-branch-tip ' + sdCls });
        var bPath = isRightSide
          ? 'M' + (tipX - 15).toFixed(1) + ' ' + (tipY - 4).toFixed(1) + ' Q' + (tipX - 4).toFixed(1) + ' ' + (tipY + 1.5).toFixed(1) + ' ' + (tipX + 2.5).toFixed(1) + ' ' + (tipY - 1).toFixed(1)
          : 'M' + (tipX + 17).toFixed(1) + ' ' + (tipY - 4).toFixed(1) + ' Q' + (tipX + 4).toFixed(1) + ' ' + (tipY + 1.5).toFixed(1) + ' ' + (tipX - 3.5).toFixed(1) + ' ' + (tipY - 1).toFixed(1);
        add(bTip, 'path', { d: bPath, fill: 'none', stroke: '#145C3E', 'stroke-width': '3.8', 'stroke-linecap': 'round' });
        add(bTip, 'path', { d: bPath, fill: 'none', stroke: '#FFFFFF', 'stroke-width': '2.5', 'stroke-linecap': 'round', opacity: '0.94' });

        var sdG = add(g, 'g', { transform: 'translate(' + tipX.toFixed(1) + ' ' + tipY.toFixed(1) + ')', 'class': 'xmas-snow-drop ' + sdCls });
        add(sdG, 'ellipse', { cx: '0', cy: '-1.8', rx: '6.0', ry: '2.8', fill: '#FFFFFF', stroke: '#BFD7EA', 'stroke-width': '0.7', 'class': 'xmas-drop-clump' });
        add(sdG, 'circle', { cx: '-2', cy: '2', r: '2.3', fill: '#FFFFFF', 'class': 'xmas-drop-flake f1' });
        add(sdG, 'circle', { cx: '1.4', cy: '3', r: '1.9', fill: '#F0F8FF', 'class': 'xmas-drop-flake f2' });
        add(sdG, 'circle', { cx: '3.6', cy: '1.2', r: '1.5', fill: '#FFFFFF', 'class': 'xmas-drop-flake f3' });
        add(sdG, 'circle', { cx: '-4.2', cy: '3.5', r: '1.3', fill: '#EBF5FC', 'class': 'xmas-drop-flake f4' });
        add(sdG, 'circle', { cx: '0.2', cy: '4.5', r: '1.4', fill: '#FFFFFF', 'class': 'xmas-drop-flake f5' });
      }
    }
    fgPine(1092, 368, 114, 108, 0);
    fgPine(1182, 368, 166, 148, 1);
    fgPine(1254, 368, 128, 114, 2);

    // Morning Light Stage 6: 4 selective sun-triggered snow glints (strictly tied to 32s sun sweep)
    var sparkles = svg.querySelector('.dl-snow-sparkles');
    [[742,278,4.4],[846,290,4.8],[952,266,4.4],[1048,224,4.2]].forEach(function (sp, si) {
      var sg = add(sparkles, 'g', { transform: 'translate(' + sp[0] + ' ' + sp[1] + ')' });
      var r = sp[2];
      var d = 'M0 ' + (-r) + ' Q0.55 -0.55 ' + r + ' 0 Q0.55 0.55 0 ' + r + ' Q-0.55 0.55 ' + (-r) + ' 0 Q-0.55 -0.55 0 ' + (-r) + ' Z';
      add(sg, 'path', { d: d, fill: '#FFFCE6', 'class': 'xmas-snow-sparkle sp' + (si + 1) });
    });

    // Subtle crisp winter morning air motes (trimmed for visual calm)
    var motes = svg.querySelector('.dl-motes');
    [[648,136,1.5],[774,62,1.6],[916,84,1.7],[1034,64,1.8],[1142,118,1.5],[972,188,1.5]].forEach(function (m, mi) {
      add(motes, 'circle', { cx: m[0], cy: m[1], r: m[2], 'class': 'xmas-mote m' + ((mi % 3) + 1) });
    });
    return svg;
  }

  function createDarkHeroSvg() {
    var svg = svgEl('svg', {
      id: 'xmasHeroSvgDark',
      'class': 'xmas-hero-svg is-dark-scene',
      viewBox: '0 0 1260 360',
      preserveAspectRatio: 'xMidYMid slice',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    svg.innerHTML =
      '<defs>' +
        '<clipPath id="ddWinClip"><rect x="720" y="54" width="282" height="184" rx="2"/></clipPath>' +
        '<clipPath id="fireplace-opening-clip"><path d="M578 294 L578 228 Q618 202 658 228 L658 294 Z"/></clipPath>' +
        '<filter id="fire-goo" filterUnits="userSpaceOnUse" x="558" y="195" width="120" height="120" color-interpolation-filters="sRGB">' +
          '<feGaussianBlur in="SourceGraphic" stdDeviation="5.5" result="blur"/>' +
          '<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo"/>' +
        '</filter>' +
        '<linearGradient id="ddWall" x1="0" y1="0" x2="1" y2="0.15"><stop offset="0%" stop-color="#130D11"/><stop offset="46%" stop-color="#221419"/><stop offset="100%" stop-color="#2E1B20"/></linearGradient>' +
        '<linearGradient id="ddWallRight" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#1B1014"/><stop offset="100%" stop-color="#2B181C"/></linearGradient>' +
        '<linearGradient id="ddFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#45271A"/><stop offset="100%" stop-color="#23120B"/></linearGradient>' +
        '<radialGradient id="ddFireFloor" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFB142" stop-opacity="0.92"/><stop offset="44%" stop-color="#E66424" stop-opacity="0.52"/><stop offset="100%" stop-color="#E66424" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="ddFireWall" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FF9A36" stop-opacity="0.62"/><stop offset="55%" stop-color="#B8431B" stop-opacity="0.22"/><stop offset="100%" stop-color="#B8431B" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="ddFireArchGlow" cx="50%" cy="68%" r="58%"><stop offset="0%" stop-color="#FF9A3C" stop-opacity="0.95"/><stop offset="52%" stop-color="#E04A1F" stop-opacity="0.52"/><stop offset="100%" stop-color="#B83214" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="ddNightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#051121"/><stop offset="68%" stop-color="#0D2542"/><stop offset="100%" stop-color="#183A5E"/></linearGradient>' +
        '<radialGradient id="ddMoonGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFFBE0" stop-opacity="1"/><stop offset="35%" stop-color="#FFE09C" stop-opacity="0.48"/><stop offset="100%" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="ddCandleGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFF2B8" stop-opacity="0.92"/><stop offset="38%" stop-color="#FFA93A" stop-opacity="0.44"/><stop offset="100%" stop-color="#FFA93A" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="ddCurtain" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#4A0B12"/><stop offset="28%" stop-color="#8C1A24"/><stop offset="52%" stop-color="#601018"/><stop offset="78%" stop-color="#9A202B"/><stop offset="100%" stop-color="#430910"/></linearGradient>' +
        '<linearGradient id="ddTreeDark1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1B694A"/><stop offset="100%" stop-color="#092B1E"/></linearGradient>' +
        '<linearGradient id="ddTreeDark2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#217955"/><stop offset="100%" stop-color="#0D3626"/></linearGradient>' +
        '<radialGradient id="ddBRuby" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#FFB3BA"/><stop offset="40%" stop-color="#D62839"/><stop offset="100%" stop-color="#6E0B14"/></radialGradient>' +
        '<radialGradient id="ddBGold" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#FFFCE4"/><stop offset="44%" stop-color="#F2C04B"/><stop offset="100%" stop-color="#8F5E10"/></radialGradient>' +
        '<radialGradient id="ddBGreen" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#AEF5D1"/><stop offset="44%" stop-color="#1F8A5B"/><stop offset="100%" stop-color="#0A3A25"/></radialGradient>' +
        '<linearGradient id="ddPot" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#562514"/><stop offset="32%" stop-color="#A8522E"/><stop offset="68%" stop-color="#7D361C"/><stop offset="100%" stop-color="#401A0D"/></linearGradient>' +
      '</defs>' +
      '<rect x="0" y="0" width="1260" height="292" fill="url(#ddWall)"/>' +
      '<rect x="0" y="0" width="1260" height="9" fill="#180E12"/><line x1="0" y1="9" x2="1260" y2="9" stroke="#3D262B" stroke-width="1.2" opacity="0.58"/>' +
      '<rect x="1088" y="0" width="172" height="292" fill="url(#ddWallRight)"/><line x1="1088" y1="0" x2="1088" y2="292" stroke="#10080A" stroke-width="2" opacity="0.6"/>' +
      '<rect x="1050" y="218" width="196" height="54" rx="2" fill="none" stroke="#3A2226" stroke-width="1.2" opacity="0.45"/>' +
      '<line x1="0" y1="210" x2="1260" y2="210" stroke="#362228" stroke-width="1.4" opacity="0.48"/>' +
      '<rect x="0" y="278" width="1260" height="14" fill="#180D0B"/><line x1="0" y1="278" x2="1260" y2="278" stroke="#3D2620" stroke-width="1.2" opacity="0.6"/>' +
      '<rect x="0" y="292" width="1260" height="68" fill="url(#ddFloor)"/>' +
      '<g class="dd-floor-planks"></g>' +
      '<polygon points="730,292 990,292 1040,350 680,350" fill="#82B6E8" opacity="0.09"/>' +
      '<circle cx="622" cy="242" r="205" fill="url(#ddFireWall)" class="fire-glow-arch"/>' +
      '<ellipse cx="732" cy="324" rx="360" ry="68" fill="url(#ddFireFloor)" class="fire-glow-floor"/>' +
      '<g>' +
        '<rect x="556" y="0" width="124" height="140" fill="#46221D"/><rect x="556" y="0" width="124" height="140" fill="none" stroke="#281210" stroke-width="1.4"/>' +
        '<rect x="546" y="0" width="12" height="140" fill="#2A1310" opacity="0.72"/><rect x="678" y="0" width="10" height="140" fill="#2A1310" opacity="0.55"/>' +
        '<rect x="544" y="0" width="146" height="10" fill="#321814"/>' +
        '<polygon points="522,296 714,296 728,314 508,314" fill="#594C49" stroke="#2D2322" stroke-width="1.2"/><polygon points="508,314 728,314 728,320 508,320" fill="#352B29"/>' +
        '<rect x="546" y="150" width="144" height="146" fill="#4E2621"/><rect x="546" y="150" width="144" height="146" fill="none" stroke="#2C1412" stroke-width="1.5"/>' +
        '<g class="dd-bricks"></g>' +
        '<g transform="translate(618 58)">' +
          '<circle cx="0" cy="3" r="24" fill="#180A08" opacity="0.45"/>' +
          '<circle cx="0" cy="0" r="21" fill="none" stroke="#0F4630" stroke-width="9"/>' +
          '<circle cx="0" cy="0" r="20" fill="none" stroke="#1E744F" stroke-width="5.2" stroke-dasharray="9 4"/>' +
          '<circle cx="0" cy="0" r="19" fill="none" stroke="#2E9668" stroke-width="2.2" stroke-dasharray="4 7" opacity="0.8"/>' +
          '<circle cx="-18" cy="-8" r="2.2" fill="#D9323F"/><circle cx="18" cy="-6" r="2.2" fill="#D9323F"/><circle cx="-12" cy="17" r="2.2" fill="#D9323F"/><circle cx="14" cy="16" r="2.2" fill="#D9323F"/><circle cx="-4" cy="-21" r="2" fill="#FFD27A"/><circle cx="8" cy="-19" r="2" fill="#FFD27A"/>' +
          '<path d="M0 -18 C-10 -28 -16 -17 -3 -16 M0 -18 C10 -28 16 -17 3 -16" fill="#C82534" stroke="#6E0E16" stroke-width="0.9"/><path d="M-2 -16 L-7 -6 L-3 -8 L0 -14 M2 -16 L7 -6 L3 -8 L0 -14" fill="#A81D27"/><circle cx="0" cy="-17" r="3" fill="#E63946"/>' +
        '</g>' +
        '<rect x="528" y="136" width="180" height="15" rx="2.5" fill="#3D2118" stroke="#1E0E09" stroke-width="1.2"/><rect x="534" y="151" width="168" height="5" fill="#25120C"/><line x1="532" y1="139" x2="704" y2="139" stroke="#8C593D" stroke-width="1.2" opacity="0.72"/>' +
        '<g transform="translate(558 136)"><rect x="-9" y="-6" width="18" height="6" rx="1.5" fill="#5A331C" stroke="#2D160B" stroke-width="0.8"/><circle cx="0" cy="-16" r="10.5" fill="#B8DDF5" fill-opacity="0.34" stroke="#DCEEFF" stroke-width="1.1"/><path d="M-8 -11 Q0 -15 8 -11 A9.5 9.5 0 0 1 -8 -11 Z" fill="#FFFFFF" opacity="0.92"/><path d="M0 -22 L-4.5 -12 L4.5 -12 Z" fill="#14563B"/><circle cx="-3" cy="-18" r="0.9" fill="#FFFFFF"/><circle cx="3" cy="-16" r="0.8" fill="#FFFFFF"/></g>' +
        '<g transform="translate(618 136)"><ellipse cx="0" cy="-1" rx="18" ry="2.2" fill="#1A0C09" opacity="0.5"/><path d="M-15 0 L-13 -22 Q0 -34 13 -22 L15 0 Z" fill="#522C1D" stroke="#2A120A" stroke-width="1.2"/><circle cx="0" cy="-16" r="9.5" fill="#FFF7DF" stroke="#D9A441" stroke-width="2.2"/><line x1="0" y1="-16" x2="0" y2="-22" stroke="#1E1410" stroke-width="1.3" stroke-linecap="round"/><line x1="0" y1="-16" x2="4.5" y2="-13.5" stroke="#1E1410" stroke-width="1.2" stroke-linecap="round"/><circle cx="0" cy="-16" r="1.2" fill="#9E1B24"/></g>' +
        '<g transform="translate(674 136)"><rect x="6" y="-18" width="14" height="18" rx="1" fill="#FBF5E6" stroke="#C89B3C" stroke-width="1" transform="rotate(6 13 -9)"/><path d="M13 -14 L10 -6 L16 -6 Z" fill="#14563B" transform="rotate(6 13 -9)"/><ellipse cx="-8" cy="-1" rx="6" ry="1.8" fill="#B7862A"/><rect x="-10.5" y="-16" width="5" height="15" rx="1" fill="#FFF2D6"/><circle cx="-8" cy="-21" r="10" fill="url(#ddCandleGlow)" class="xmas-candle-halo c1"/><g class="dd-candle-slot" data-cx="-8" data-cy="-16" data-scale="0.72" data-idx="1" data-tip="0"></g></g>' +
        '<path d="M538 140 Q578 158 618 142 Q658 158 698 140" fill="none" stroke="#0F4630" stroke-width="8" stroke-linecap="round"/><path d="M540 140 Q578 156 618 141 Q658 156 696 140" fill="none" stroke="#248058" stroke-width="3.6" stroke-linecap="round"/>' +
        '<circle cx="556" cy="147" r="2.3" fill="#D9323F"/><circle cx="578" cy="150" r="2.8" fill="#FFD27A"/><circle cx="598" cy="146" r="2.3" fill="#D9323F"/><circle cx="618" cy="142" r="2.8" fill="#FFF2B8"/><circle cx="638" cy="146" r="2.3" fill="#D9323F"/><circle cx="658" cy="150" r="2.8" fill="#FFD27A"/><circle cx="680" cy="147" r="2.3" fill="#D9323F"/>' +
        '<path d="M570 296 L570 222 Q618 190 666 222 L666 296 Z" fill="#160B09" stroke="#361915" stroke-width="5"/><path d="M574 294 L574 226 Q618 197 662 226 L662 294 Z" fill="none" stroke="#783D32" stroke-width="2" stroke-dasharray="10 4" opacity="0.7"/><polygon points="611,196 625,196 622,208 614,208" fill="#6E3930" stroke="#2C1412" stroke-width="1"/>' +
        '<path d="M578 294 L578 228 Q618 202 658 228 L658 294 Z" fill="#230E0A"/>' +
        '<g clip-path="url(#fireplace-opening-clip)">' +
          '<ellipse cx="618" cy="264" rx="44" ry="44" fill="url(#ddFireArchGlow)" class="fire-glow-arch"/>' +
          '<ellipse cx="618" cy="291" rx="33" ry="7" fill="#5E160A" opacity="0.85"/>' +
          '<rect x="588" y="280" width="56" height="9" rx="4" transform="rotate(-10 616 284)" fill="#2D160F"/>' +
          '<rect x="593" y="281" width="52" height="9" rx="4" transform="rotate(10 619 285)" fill="#3A1F15"/>' +
          '<g class="dd-gooey-fire"></g>' +
          '<rect x="590" y="285" width="55" height="8" rx="3.5" transform="rotate(-3 618 289)" fill="#24120C" stroke="#4D1F12" stroke-width="0.9"/>' +
          '<ellipse class="fire-ember-coal ec1" cx="603" cy="288" rx="5.5" ry="2.1" fill="#FF5A1F"/>' +
          '<ellipse class="fire-ember-coal ec2" cx="617" cy="290" rx="6.5" ry="2.2" fill="#9A1B0E"/>' +
          '<ellipse class="fire-ember-coal ec3" cx="629" cy="287" rx="4.8" ry="1.9" fill="#FF5A1F"/>' +
          '<ellipse class="fire-ember-coal ec4" cx="612" cy="286" rx="3.2" ry="1.4" fill="#FF9F1C"/>' +
          '<g class="dd-fire-sparks"></g>' +
        '</g>' +
        '<path d="M586 293 H650 M596 284 V295 M612 284 V295 M628 284 V295 M640 284 V295" stroke="#1C1412" stroke-width="2.2" stroke-linecap="round"/>' +
        '<g transform="translate(524 276)"><ellipse cx="0" cy="30" rx="22" ry="5" fill="#0B0504" opacity="0.6"/><ellipse cx="-8" cy="3" rx="6" ry="4" fill="#E8DCC8" stroke="#6E4E37" stroke-width="1"/><ellipse cx="2" cy="0" rx="6.5" ry="4.5" fill="#EFE4D2" stroke="#6E4E37" stroke-width="1"/><ellipse cx="10" cy="4" rx="5.5" ry="3.8" fill="#E0D0B8" stroke="#6E4E37" stroke-width="1"/><polygon points="-20,6 20,6 15,29 -15,29" fill="#8C5932" stroke="#4D2D15" stroke-width="1.2"/><path d="M-19 12 H19 M-18 18 H18 M-16 24 H16" stroke="#5A3519" stroke-width="1.2" opacity="0.7"/><rect x="-22" y="4" width="44" height="5" rx="2.5" fill="#A46B3E" stroke="#4D2D15" stroke-width="1"/></g>' +
        '<g>' +
          '<g class="xmas-hero-stocking s1"><path d="M566 152 V180 L556 189 C552 194 557 202 564 199 L576 189 C578 187 578 183 578 180 V152 Z" fill="#A81D27" stroke="#5E0E14" stroke-width="1"/><path d="M566 165 H578 M566 173 H578" stroke="#F4EFE6" stroke-width="2" stroke-dasharray="3 2"/><rect x="563" y="149" width="18" height="6.5" rx="3" fill="#F8F3EA" stroke="#C8C0B4" stroke-width="0.9"/></g>' +
          '<g class="xmas-hero-stocking s2"><path d="M612 152 V180 L602 189 C598 194 603 202 610 199 L622 189 C624 187 624 183 624 180 V152 Z" fill="#14563B" stroke="#0B3624" stroke-width="1"/><path d="M612 165 H624 M612 173 H624" stroke="#FFD27A" stroke-width="2" stroke-dasharray="3 2"/><rect x="609" y="149" width="18" height="6.5" rx="3" fill="#F8F3EA" stroke="#C8C0B4" stroke-width="0.9"/></g>' +
          '<g class="xmas-hero-stocking s3"><path d="M658 152 V180 L648 189 C644 194 649 202 656 199 L668 189 C670 187 670 183 670 180 V152 Z" fill="#A81D27" stroke="#5E0E14" stroke-width="1"/><path d="M664 166 L667 171 L664 176 L661 171 Z" fill="#FFD27A"/><rect x="655" y="149" width="18" height="6.5" rx="3" fill="#F8F3EA" stroke="#C8C0B4" stroke-width="0.9"/></g>' +
        '</g>' +
      '</g>' +
      '<g>' +
        '<ellipse cx="640" cy="336" rx="92" ry="20" fill="#0B0504" opacity="0.45"/>' +
        '<ellipse cx="640" cy="334" rx="88" ry="18.5" fill="#7A2424" stroke="#4D1414" stroke-width="1.4"/>' +
        '<ellipse cx="640" cy="334" rx="74" ry="15" fill="#9E3B2B" stroke="#D9A441" stroke-width="1.3" stroke-dasharray="6 4"/>' +
        '<ellipse cx="640" cy="334" rx="54" ry="11" fill="#B55A38" stroke="#6E281C" stroke-width="1"/>' +
        '<ellipse cx="634" cy="330" rx="58" ry="12" fill="#FFB84D" opacity="0.34" class="fire-glow-floor"/>' +
        '<g transform="translate(618 330)">' +
          '<ellipse cx="0" cy="6" rx="28" ry="6.5" fill="#1C0B07" opacity="0.58"/>' +
          '<g class="xmas-cat-breath">' +
            '<path d="M-20 4 C-31 4 -32 -7 -19 -8 C-10 -9 -2 -3 8 0" fill="none" stroke="#C46A28" stroke-width="7.2" stroke-linecap="round"/>' +
            '<path d="M-25 -1 L-20 -7 M-16 -3 L-13 -9" stroke="#7A3A10" stroke-width="2" stroke-linecap="round" opacity="0.72"/>' +
            '<ellipse cx="2" cy="-2" rx="22" ry="12" fill="#DF8538" stroke="#7A3D12" stroke-width="1"/>' +
            '<path class="xmas-cat-rim" d="M-18 -6 C-12 -13 4 -15.5 14 -11.5 C17.5 -14 23 -13.5 26.5 -9.5" fill="none" stroke="#FFD8A8" stroke-width="1.5" stroke-linecap="round"/>' +
            '<path d="M-8 -11 Q-5 -5 -8 1 M0 -13 Q3 -6 0 2 M8 -11 Q11 -6 9 -1" fill="none" stroke="#964615" stroke-width="2.3" stroke-linecap="round" opacity="0.7"/>' +
            '<circle cx="19" cy="-3" r="10.5" fill="#E68F42" stroke="#7A3D12" stroke-width="1"/>' +
            '<polygon points="12,-10 15,-19 20,-12" fill="#E68F42" stroke="#7A3D12" stroke-width="0.9"/><polygon points="14,-11 15.5,-16 18.5,-12" fill="#F2B2A0"/>' +
            '<polygon points="21,-12 26,-19 28,-9" fill="#DF8538" stroke="#7A3D12" stroke-width="0.9"/><polygon points="22.5,-11.5 25.5,-16 26.8,-10" fill="#F2B2A0"/>' +
            '<ellipse cx="24" cy="0" rx="5.5" ry="3.8" fill="#FFF0D8" opacity="0.88"/>' +
            '<path d="M16 -4 Q18.5 -2 21 -4 M23.5 -4 Q25.5 -2.2 27.5 -4" fill="none" stroke="#3D1F0D" stroke-width="1.3" stroke-linecap="round"/>' +
            '<circle cx="24.5" cy="-1.2" r="1.2" fill="#C85B5B"/>' +
          '</g>' +
          '<ellipse cx="14" cy="6" rx="6" ry="3.5" fill="#FFF0D8" stroke="#964615" stroke-width="0.8"/><ellipse cx="23" cy="6.5" rx="5.5" ry="3.2" fill="#FFF0D8" stroke="#964615" stroke-width="0.8"/>' +
        '</g>' +
        '<g transform="translate(684 338)">' +
          '<ellipse cx="2" cy="8.5" rx="12" ry="3.4" fill="#1C0B07" opacity="0.58"/>' +
          '<path d="M-8 4 C-18 11 -27 2 -36 5 C-44 8 -49 3 -54 0" fill="none" stroke="#D9323F" stroke-width="2" stroke-linecap="round"/>' +
          '<circle cx="0" cy="0" r="9.5" fill="#B51F2A" stroke="#6E0E16" stroke-width="1"/>' +
          '<path d="M-8 -4 Q0 0 8 -5 M-9 2 Q0 6 9 1 M-5 -8 Q-1 0 3 9 M4 -8 Q-2 0 -6 8" fill="none" stroke="#F47A84" stroke-width="1.4" stroke-linecap="round" opacity="0.72"/>' +
          '<line x1="-10" y1="7" x2="11" y2="-11" stroke="#CFA06E" stroke-width="2" stroke-linecap="round"/><circle cx="11.5" cy="-11.5" r="2" fill="#8C5932"/>' +
        '</g>' +
        '<g transform="translate(766 322)">' +
          '<ellipse cx="0" cy="22" rx="30" ry="6" fill="#0B0504" opacity="0.62"/>' +
          '<line x1="-20" y1="6" x2="-24" y2="22" stroke="#3B1F14" stroke-width="4.5" stroke-linecap="round"/><line x1="20" y1="6" x2="24" y2="22" stroke="#3B1F14" stroke-width="4.5" stroke-linecap="round"/>' +
          '<line x1="-10" y1="6" x2="-12" y2="20" stroke="#28140C" stroke-width="3.5" stroke-linecap="round"/><line x1="10" y1="6" x2="12" y2="20" stroke="#28140C" stroke-width="3.5" stroke-linecap="round"/>' +
          '<ellipse cx="0" cy="3" rx="28" ry="6.5" fill="#6E3E26" stroke="#2C160C" stroke-width="1.2"/><ellipse cx="0" cy="2" rx="24" ry="4.5" fill="#8C5234" opacity="0.72"/>' +
          '<path d="M9 -12 C15 -12 15 -2 9 -2" fill="none" stroke="#B51F2A" stroke-width="2.6"/><rect x="-8" y="-17" width="18" height="19" rx="3" fill="#B51F2A" stroke="#6E0E16" stroke-width="1"/>' +
          '<ellipse cx="1" cy="-17" rx="8" ry="2.8" fill="#FFF8EB"/><path d="M5 -17 L10 -26 C11 -28 14 -27 13 -24" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/><path d="M6 -19 L9 -24" stroke="#D9323F" stroke-width="2" stroke-linecap="round"/>' +
          '<path class="xmas-cocoa-steam st1" d="M-2 -22 Q-6 -28 -2 -34 Q2 -40 -2 -44" fill="none" stroke="#FFF8EB" stroke-width="1.5" stroke-linecap="round" opacity="0.45"/><path class="xmas-cocoa-steam st2" d="M4 -23 Q8 -29 4 -35" fill="none" stroke="#FFF8EB" stroke-width="1.2" stroke-linecap="round" opacity="0.34"/>' +
        '</g>' +
      '</g>' +
      '<g clip-path="url(#ddWinClip)">' +
        '<rect x="720" y="54" width="282" height="184" fill="url(#ddNightSky)"/>' +
        '<g class="xmas-parallax-far">' +
        '<g fill="#FFF9E6"><circle class="xmas-win-star s1" cx="742" cy="72" r="1.4" opacity="0.8"/><circle class="xmas-win-star s2" cx="776" cy="64" r="1.1" opacity="0.65"/><circle class="xmas-win-star s3" cx="882" cy="74" r="1.7" opacity="0.88"/><circle class="xmas-win-star s1" cx="928" cy="66" r="1.3" opacity="0.7"/><circle class="xmas-win-star s2" cx="964" cy="88" r="1.6" opacity="0.84"/><circle class="xmas-win-star s3" cx="988" cy="70" r="1.2" opacity="0.6"/><circle class="xmas-win-star s2" cx="842" cy="134" r="1.1" opacity="0.58"/><circle class="xmas-win-star s1" cx="944" cy="126" r="1.4" opacity="0.75"/><path class="xmas-win-star s3" d="M908 82 L910 88 L916 90 L910 92 L908 98 L906 92 L900 90 L906 88 Z" opacity="0.88"/></g>' +
        '<g transform="translate(806 106)"><circle class="xmas-moon-halo" cx="0" cy="0" r="54" fill="url(#ddMoonGlow)"/><circle cx="0" cy="0" r="24" fill="#FFF8DC"/><circle cx="-8" cy="-5" r="4.2" fill="#E8D8A6" opacity="0.4"/><circle cx="8" cy="6" r="5.5" fill="#E8D8A6" opacity="0.32"/><circle cx="4" cy="-10" r="2.8" fill="#E8D8A6" opacity="0.3"/></g>' +
        '<g transform="translate(766 102) scale(0.54)" fill="#07111F" stroke="#07111F" stroke-width="0.6"><g class="xmas-win-sleigh"><path d="M0 18 L34 18 C40 18 44 14 42 8" fill="none" stroke-width="2" stroke-linecap="round"/><path d="M4 14 C4 7 9 4 15 4 L18 10 L32 10 L36 5 L39 7 L34 14 Z"/><circle cx="20" cy="2" r="3.4"/><path d="M36 6 Q58 2 108 0" fill="none" stroke-width="1"/><g transform="translate(64 3)"><ellipse cx="0" cy="0" rx="8" ry="3.4"/><path d="M6 -1 L10 -6 M10 -6 L8 -10 M10 -6 L12 -10" stroke-width="1.2"/></g><g transform="translate(88 0)"><ellipse cx="0" cy="0" rx="8" ry="3.4"/><path d="M6 -1 L10 -6 M10 -6 L8 -10 M10 -6 L12 -10" stroke-width="1.2"/></g><g transform="translate(112 -3)"><ellipse cx="0" cy="0" rx="8.2" ry="3.5"/><path d="M6 -1 L10 -6 M10 -6 L8 -10 M10 -6 L12 -10" stroke-width="1.2"/><circle cx="12" cy="-5" r="1.4" fill="#FF5A64"/></g></g></g>' +
        '<path d="M718 198 Q788 182 868 196 T1006 188 L1006 240 L718 240 Z" fill="#132F50"/><path d="M718 210 Q810 198 906 208 T1006 204 L1006 240 L718 240 Z" fill="#2A4D73"/><path d="M718 222 Q825 212 1006 220 L1006 240 L718 240 Z" fill="#5D82A6"/>' +
        '<g fill="#0A1E36"><path d="M730 206 L736 186 L742 206 Z"/><path d="M770 206 L777 182 L784 206 Z"/><path d="M888 206 L896 180 L904 206 Z"/><path d="M976 206 L983 182 L990 206 Z"/></g>' +
        '<g><rect x="742" y="196" width="24" height="17" fill="#0E2036"/><polygon points="738,197 754,183 770,197" fill="#0A182B"/><path d="M738 197 L754 183 L770 197" stroke="#A8C6E4" stroke-width="1.6" fill="none"/><rect x="747" y="201" width="5" height="5" fill="#FFD27A"/><rect x="756" y="201" width="5" height="5" fill="#FFD27A"/></g>' +
        '<g><rect x="920" y="192" width="26" height="22" fill="#0E2036"/><polygon points="916,193 933,174 950,193" fill="#0A182B"/><path d="M916 193 L933 174 L950 193" stroke="#A8C6E4" stroke-width="1.6" fill="none"/><rect x="925" y="198" width="5" height="6" fill="#FFD27A"/><rect x="935" y="198" width="5" height="6" fill="#FFD27A"/><rect x="952" y="198" width="18" height="15" fill="#0C1C30"/><polygon points="949,198 961,187 973,198" fill="#091626"/><rect x="956" y="202" width="4" height="4" fill="#FFD27A"/></g>' +
        '</g>' +
        '<g class="dd-win-snow"></g>' +
      '</g>' +
      '<g>' +
        '<path d="M722 68 Q736 62 744 56 M722 82 Q746 72 758 56 M998 68 Q984 62 976 56 M998 82 Q974 72 962 56" fill="none" stroke="#DCEEFF" stroke-width="1.3" opacity="0.28" stroke-linecap="round"/>' +
        '<rect x="857" y="54" width="9" height="184" fill="#452418"/><line x1="858" y1="54" x2="858" y2="238" stroke="#855138" stroke-width="1" opacity="0.5"/>' +
        '<rect x="720" y="142" width="282" height="9" fill="#452418"/><line x1="720" y1="143" x2="1002" y2="143" stroke="#855138" stroke-width="1" opacity="0.5"/>' +
        '<path d="M720 238 C736 226 756 224 776 232 C798 225 824 222 852 232 C878 222 908 224 934 232 C956 224 980 225 1002 238 Z" fill="#DDECF8"/>' +
        '<path d="M720 238 C738 231 762 230 784 236 C810 230 842 230 868 236 C900 229 934 231 962 236 C978 231 992 231 1002 238" fill="none" stroke="#FFFFFF" stroke-width="1.5" opacity="0.85"/>' +
        '<g transform="translate(932 92)"><g class="xmas-hanging-star"><line x1="0" y1="-38" x2="0" y2="-14" stroke="#D9A441" stroke-width="1.2"/><circle cx="0" cy="0" r="22" fill="url(#ddCandleGlow)" class="xmas-candle-halo c4"/><path d="M0 -17 L4.2 -5 L17 -4.6 L6.8 2.8 L10.2 15 L0 8 L-10.2 15 L-6.8 2.8 L-17 -4.6 L-4.2 -5 Z" fill="#FFE79E" stroke="#C8912E" stroke-width="1"/><circle cx="0" cy="0" r="3" fill="#FFFDF0"/></g></g>' +
        '<rect x="708" y="44" width="306" height="202" rx="4" fill="none" stroke="#4D291C" stroke-width="16"/><rect x="716" y="52" width="290" height="186" rx="2" fill="none" stroke="#7A4832" stroke-width="1.5" opacity="0.65"/>' +
        '<rect x="694" y="242" width="334" height="14" rx="2" fill="#3B2016" stroke="#1E0E09" stroke-width="1"/><line x1="698" y1="244" x2="1024" y2="244" stroke="#8C593D" stroke-width="1.3" opacity="0.7"/>' +
        '<g>' +
          '<circle cx="754" cy="212" r="24" fill="url(#ddCandleGlow)" class="xmas-candle-halo c2"/><ellipse cx="754" cy="242" rx="11" ry="2.6" fill="#B7862A"/><rect x="748" y="220" width="12" height="22" rx="2" fill="#FFF3D4" stroke="#D9C5A0" stroke-width="0.8"/><g class="dd-candle-slot" data-cx="754" data-cy="220" data-scale="1.05" data-idx="2" data-tip="1"></g>' +
          '<circle cx="968" cy="204" r="28" fill="url(#ddCandleGlow)" class="xmas-candle-halo c3"/><ellipse cx="968" cy="242" rx="12" ry="2.8" fill="#B7862A"/><rect x="961" y="212" width="14" height="30" rx="2" fill="#FFF3D4" stroke="#D9C5A0" stroke-width="0.8"/><g class="dd-candle-slot" data-cx="968" data-cy="212" data-scale="1.15" data-idx="3" data-tip="1"></g>' +
          '<circle cx="947" cy="218" r="20" fill="url(#ddCandleGlow)" class="xmas-candle-halo c4"/><ellipse cx="947" cy="242" rx="9.5" ry="2.2" fill="#B7862A"/><rect x="941.5" y="225" width="11" height="17" rx="2" fill="#F0DFC2" stroke="#CDB894" stroke-width="0.8"/><g class="dd-candle-slot" data-cx="947" data-cy="225" data-scale="0.92" data-idx="4" data-tip="1"></g>' +
        '</g>' +
      '</g>' +
      '<g>' +
        '<rect x="676" y="11" width="372" height="5.5" rx="2.5" fill="#C7963B" stroke="#7A5616" stroke-width="0.9"/><circle cx="675" cy="13.8" r="5.5" fill="#E6B854" stroke="#7A5616" stroke-width="1"/><circle cx="1049" cy="13.8" r="5.5" fill="#E6B854" stroke="#7A5616" stroke-width="1"/>' +
        '<g class="xmas-hero-curtain c-left"><path d="M680 15 L724 15 L720 185 Q710 218 716 258 L684 258 Q690 218 680 185 Z" fill="url(#ddCurtain)"/><path d="M694 15 V184 Q690 220 694 258 M708 15 V184 Q704 220 708 258" fill="none" stroke="#36060B" stroke-width="2" opacity="0.55"/><line x1="724" y1="15" x2="720" y2="185" stroke="#D9A441" stroke-width="1.8" opacity="0.78"/><path d="M682 186 Q700 198 719 186" fill="none" stroke="#D9A441" stroke-width="3.5" stroke-linecap="round"/></g>' +
        '<g class="xmas-hero-curtain c-right"><path d="M998 15 L1042 15 L1042 185 Q1032 218 1038 258 L1004 258 Q1010 218 1002 185 Z" fill="url(#ddCurtain)"/><path d="M1014 15 V184 Q1010 220 1014 258 M1028 15 V184 Q1024 220 1028 258" fill="none" stroke="#36060B" stroke-width="2" opacity="0.55"/><line x1="998" y1="15" x2="1002" y2="185" stroke="#D9A441" stroke-width="1.8" opacity="0.78"/><path d="M1003 186 Q1022 198 1041 186" fill="none" stroke="#D9A441" stroke-width="3.5" stroke-linecap="round"/></g>' +
        '<path d="M722 36 Q790 48 861 36 Q932 48 1000 36" fill="none" stroke="#2D3C34" stroke-width="1.3"/><circle class="xmas-win-fairy f1" cx="752" cy="41" r="2.8" fill="#FFD27A"/><circle class="xmas-win-fairy f2" cx="792" cy="42" r="2.8" fill="#FFF4C2"/><circle class="xmas-win-fairy f3" cx="832" cy="40" r="2.8" fill="#FF6B73"/><circle class="xmas-win-fairy f1" cx="890" cy="40" r="2.8" fill="#FFD27A"/><circle class="xmas-win-fairy f2" cx="930" cy="42" r="2.8" fill="#76F2B4"/><circle class="xmas-win-fairy f3" cx="970" cy="41" r="2.8" fill="#FFF4C2"/>' +
      '</g>' +
      '<g class="xmas-parallax-near"><g class="dd-fg-tree" transform="translate(1152 0)"></g></g>';

    function add(parent, tag, attrs) {
      var el = svgEl(tag, attrs);
      parent.appendChild(el);
      return el;
    }

    // SVG Gooey (Metaballs) 3-layer fireplace flame — each color isolated in its own filter group
    var gooHost = svg.querySelector('.dd-gooey-fire');
    if (gooHost) {
      var fireLayers = [
        {
          cls: 'flame-layer-outer',
          color: '#E04A1F',
          base: { cx: 618, cy: 283, rx: 25, ry: 12, dur: 1.9 },
          particles: [
            { cx: 601, cy: 282, r: 12, h: -55, dx: 8,  rd: 1.85, sd: 1.35 },
            { cx: 618, cy: 280, r: 17, h: -64, dx: 9,  rd: 1.62, sd: 1.18 },
            { cx: 634, cy: 282, r: 12, h: -56, dx: 8,  rd: 1.98, sd: 1.44 },
            { cx: 609, cy: 281, r: 15, h: -61, dx: 10, rd: 1.56, sd: 1.24 },
            { cx: 627, cy: 281, r: 15, h: -60, dx: 9,  rd: 1.74, sd: 1.12 },
            { cx: 614, cy: 283, r: 18, h: -63, dx: 7,  rd: 2.04, sd: 1.52 },
            { cx: 623, cy: 283, r: 14, h: -58, dx: 10, rd: 1.68, sd: 1.08 },
            { cx: 604, cy: 284, r: 11, h: -54, dx: 8,  rd: 1.92, sd: 1.38 },
            { cx: 631, cy: 284, r: 11, h: -55, dx: 9,  rd: 1.78, sd: 1.28 },
            { cx: 619, cy: 279, r: 13, h: -62, dx: 10, rd: 1.58, sd: 1.16 },
            { cx: 612, cy: 282, r: 10, h: -57, dx: 7,  rd: 2.00, sd: 1.48 }
          ]
        },
        {
          cls: 'flame-layer-mid',
          color: '#F59E0B',
          base: { cx: 618, cy: 284, rx: 18, ry: 9.5, dur: 1.55 },
          particles: [
            { cx: 606, cy: 283, r: 9,  h: -39, dx: 6, rd: 1.48, sd: 1.18 },
            { cx: 618, cy: 281, r: 13, h: -45, dx: 7, rd: 1.28, sd: 1.02 },
            { cx: 630, cy: 283, r: 9,  h: -38, dx: 6, rd: 1.62, sd: 1.26 },
            { cx: 612, cy: 282, r: 12, h: -43, dx: 5, rd: 1.36, sd: 0.98 },
            { cx: 624, cy: 282, r: 12, h: -42, dx: 7, rd: 1.54, sd: 1.12 },
            { cx: 616, cy: 284, r: 14, h: -44, dx: 5, rd: 1.66, sd: 1.34 },
            { cx: 621, cy: 284, r: 10, h: -40, dx: 6, rd: 1.24, sd: 0.96 },
            { cx: 609, cy: 285, r: 8,  h: -38, dx: 6, rd: 1.42, sd: 1.22 },
            { cx: 627, cy: 285, r: 8,  h: -39, dx: 5, rd: 1.58, sd: 1.08 }
          ]
        },
        {
          cls: 'flame-layer-core',
          color: '#FFF3C4',
          base: { cx: 618, cy: 285, rx: 12, ry: 6.5, dur: 1.25 },
          particles: [
            { cx: 611, cy: 284, r: 6.5, h: -23, dx: 3, rd: 1.12, sd: 0.96 },
            { cx: 618, cy: 282, r: 9.5, h: -27, dx: 4, rd: 0.95, sd: 0.88 },
            { cx: 625, cy: 284, r: 6.5, h: -22, dx: 3, rd: 1.24, sd: 1.08 },
            { cx: 615, cy: 283, r: 8,   h: -25, dx: 4, rd: 1.04, sd: 0.92 },
            { cx: 621, cy: 283, r: 8,   h: -26, dx: 3, rd: 1.18, sd: 1.14 },
            { cx: 618, cy: 286, r: 7,   h: -24, dx: 4, rd: 1.08, sd: 0.86 }
          ]
        }
      ];

      fireLayers.forEach(function (layer) {
        var grp = add(gooHost, 'g', { filter: 'url(#fire-goo)', 'class': layer.cls });
        add(grp, 'ellipse', {
          cx: layer.base.cx,
          cy: layer.base.cy,
          rx: layer.base.rx,
          ry: layer.base.ry,
          fill: layer.color,
          'class': 'flame-base',
          style: 'animation-duration:' + layer.base.dur + 's;animation-delay:-' + (layer.base.dur * 0.35).toFixed(2) + 's;'
        });
        var total = layer.particles.length;
        layer.particles.forEach(function (p, i) {
          var riseDelay = -(p.rd * (i / total));
          var swayDelay = -(p.sd * ((i * 0.37) % 1));
          var swayG = add(grp, 'g', {
            'class': 'flame-sway',
            style: '--flame-dx:' + p.dx + 'px;animation-duration:' + p.sd + 's;animation-delay:' + swayDelay.toFixed(3) + 's;'
          });
          var riseG = add(swayG, 'g', {
            'class': 'flame-rise',
            style: '--flame-h:' + p.h + 'px;animation-duration:' + p.rd + 's;animation-delay:' + riseDelay.toFixed(3) + 's;'
          });
          add(riseG, 'circle', {
            cx: p.cx,
            cy: p.cy,
            r: p.r,
            fill: layer.color
          });
        });
      });
    }

    // Stylized 3-layer Kurzgesagt candle & lantern flames (no extra SVG filters)
    function mountCandleFlame(parent, cx, baseY, scale, idx, withTip) {
      var g = add(parent, 'g', {
        'class': 'xmas-candle-flame cf' + idx,
        transform: 'translate(' + cx + ' ' + baseY + ') scale(' + scale + ')'
      });
      add(g, 'line', {
        x1: '0', y1: '0.5', x2: '0', y2: '-2.2',
        stroke: '#3A1F14', 'stroke-width': '1.2', 'stroke-linecap': 'round'
      });
      add(g, 'path', {
        'class': 'candle-flame-outer',
        d: 'M0 -14.5 C-3.8 -9.5 -4.4 -3.2 0 -1.5 C4.4 -3.2 3.8 -9.5 0 -14.5 Z',
        fill: '#E04A1F'
      });
      add(g, 'path', {
        'class': 'candle-flame-mid',
        d: 'M0 -11.4 C-2.8 -7.4 -3.1 -2.8 0 -1.6 C3.1 -2.8 2.8 -7.4 0 -11.4 Z',
        fill: '#F59E0B'
      });
      add(g, 'path', {
        'class': 'candle-flame-core',
        d: 'M0 -7.2 C-1.6 -5.0 -1.7 -2.4 0 -1.8 C1.7 -2.4 1.6 -5.0 0 -7.2 Z',
        fill: '#FFF3C4'
      });
      if (withTip) {
        add(g, 'circle', {
          'class': 'candle-flame-tip',
          cx: '0', cy: '-12.5', r: '1.25',
          fill: '#F59E0B'
        });
      }
      return g;
    }
    var candleSlots = svg.querySelectorAll('.dd-candle-slot');
    for (var ci = 0; ci < candleSlots.length; ci++) {
      var slot = candleSlots[ci];
      mountCandleFlame(
        slot,
        parseFloat(slot.getAttribute('data-cx') || '0'),
        parseFloat(slot.getAttribute('data-cy') || '0'),
        parseFloat(slot.getAttribute('data-scale') || '1'),
        parseInt(slot.getAttribute('data-idx') || '1', 10),
        slot.getAttribute('data-tip') === '1'
      );
    }

    // Crisp sparks outside #fire-goo (still clipped inside fireplace arch)
    var sparkHost = svg.querySelector('.dd-fire-sparks');
    if (sparkHost) {
      var sparks = [
        { cx: 604, cy: 274, r: 1.5, c: '#FFD166', h: -64, drift: -7, dx: 5, rd: 2.1, sd: 1.2 },
        { cx: 616, cy: 272, r: 1.8, c: '#FF9F1C', h: -72, drift: 6,  dx: 6, rd: 2.5, sd: 1.4 },
        { cx: 628, cy: 274, r: 1.3, c: '#FFD166', h: -66, drift: 9,  dx: 4, rd: 1.9, sd: 1.1 },
        { cx: 611, cy: 275, r: 2.1, c: '#FFD166', h: -74, drift: -5, dx: 5, rd: 2.8, sd: 1.5 },
        { cx: 622, cy: 273, r: 1.4, c: '#FF9F1C', h: -68, drift: 8,  dx: 6, rd: 2.2, sd: 1.3 },
        { cx: 633, cy: 275, r: 1.6, c: '#FFD166', h: -63, drift: -8, dx: 4, rd: 2.6, sd: 1.25 },
        { cx: 619, cy: 271, r: 1.2, c: '#FF9F1C', h: -75, drift: 4,  dx: 5, rd: 2.0, sd: 1.15 }
      ];
      sparks.forEach(function (sp, i) {
        var rDelay = -(sp.rd * (i / sparks.length));
        var sDelay = -(sp.sd * ((i * 0.43) % 1));
        var swayG = add(sparkHost, 'g', {
          'class': 'spark-sway',
          style: '--spark-dx:' + sp.dx + 'px;animation-duration:' + sp.sd + 's;animation-delay:' + sDelay.toFixed(3) + 's;'
        });
        var riseG = add(swayG, 'g', {
          'class': 'spark-rise',
          style: '--spark-h:' + sp.h + 'px;--spark-drift:' + sp.drift + 'px;animation-duration:' + sp.rd + 's;animation-delay:' + rDelay.toFixed(3) + 's;'
        });
        add(riseG, 'circle', {
          cx: sp.cx,
          cy: sp.cy,
          r: sp.r,
          fill: sp.c
        });
      });
    }
    var fp = svg.querySelector('.dd-floor-planks');
    for (var px = -140; px <= 1400; px += 140) {
      var topX = 860 + (px - 860) * ((292 - 200) / (360 - 200));
      add(fp, 'line', { x1: topX.toFixed(1), y1: '292', x2: px, y2: '360', stroke: '#190C07', 'stroke-width': '1.6', opacity: '0.72' });
    }
    [304, 319, 336, 353].forEach(function (hy) {
      add(fp, 'line', { x1: '0', y1: hy, x2: '1260', y2: hy, stroke: '#190C07', 'stroke-width': '1.2', opacity: '0.52' });
    });

    var br = svg.querySelector('.dd-bricks');
    for (var uRow = 0; uRow < 9; uRow++) {
      var uy = 22 + uRow * 14;
      add(br, 'line', { x1: '556', y1: uy, x2: '680', y2: uy, stroke: '#2F1512', 'stroke-width': '1.1', opacity: '0.62' });
      for (var ux = 570 + (uRow % 2) * 15; ux < 676; ux += 30) add(br, 'line', { x1: ux, y1: uy - 14, x2: ux, y2: uy, stroke: '#2F1512', 'stroke-width': '1.1', opacity: '0.52' });
    }
    for (var row = 0; row < 10; row++) {
      var by = 160 + row * 14;
      add(br, 'line', { x1: '546', y1: by, x2: '690', y2: by, stroke: '#351714', 'stroke-width': '1.2', opacity: '0.68' });
      for (var bx = 562 + (row % 2) * 16; bx < 686; bx += 32) {
        if (bx > 568 && bx < 668 && by > 202) continue;
        add(br, 'line', { x1: bx, y1: by - 14, x2: bx, y2: by, stroke: '#351714', 'stroke-width': '1.2', opacity: '0.58' });
      }
    }

    var ws = svg.querySelector('.dd-win-snow');
    var wsG1 = add(ws, 'g', { 'class': 'xmas-win-snow-fall' });
    var wsG2 = add(ws, 'g', { 'class': 'xmas-win-snow-fall w2' });
    var wsG3 = add(ws, 'g', { 'class': 'xmas-win-snow-fall w3' });
    [[736,84,2.0],[784,168,2.2],[842,118,2.5],[896,86,2.1],[946,172,2.4],[990,148,1.8],[828,186,2.0],[964,78,1.4]].forEach(function (sf) {
      add(wsG1, 'circle', { cx: sf[0], cy: sf[1], r: sf[2], fill: '#EDF6FF', opacity: '0.84' });
    });
    [[762,126,1.5],[818,74,1.8],[868,158,1.9],[922,134,1.6],[972,102,2.2],[752,182,1.6],[902,174,1.8],[874,104,1.5]].forEach(function (sf) {
      add(wsG2, 'circle', { cx: sf[0], cy: sf[1], r: sf[2], fill: '#EDF6FF', opacity: '0.78' });
    });
    [[744,102,1.1],[802,148,1.3],[852,72,1.2],[914,164,1.4],[954,114,1.1],[982,178,1.2],[778,194,1.3]].forEach(function (sf) {
      add(wsG3, 'circle', { cx: sf[0], cy: sf[1], r: sf[2], fill: '#DCEEFF', opacity: '0.55' });
    });

    var ft = svg.querySelector('.dd-fg-tree');
    add(ft, 'ellipse', { cx: '-18', cy: '344', rx: '104', ry: '15', fill: '#0A0504', opacity: '0.68' });
    add(ft, 'ellipse', { cx: '-10', cy: '340', rx: '86', ry: '12', fill: '#7D1922', stroke: '#D9A441', 'stroke-width': '1.1', 'stroke-dasharray': '8 4' });
    add(ft, 'polygon', { points: '-36,292 36,292 26,342 -26,342', fill: 'url(#ddPot)', stroke: '#2C1209', 'stroke-width': '1.6' });
    add(ft, 'rect', { x: '-40', y: '284', width: '80', height: '11', rx: '3.5', fill: '#A8522E', stroke: '#3B180C', 'stroke-width': '1.2' });
    add(ft, 'line', { x1: '-14', y1: '295', x2: '-10', y2: '340', stroke: '#4A1F11', 'stroke-width': '1.2', opacity: '0.55' });
    add(ft, 'line', { x1: '14', y1: '295', x2: '10', y2: '340', stroke: '#4A1F11', 'stroke-width': '1.2', opacity: '0.55' });
    add(ft, 'rect', { x: '-14', y: '254', width: '28', height: '34', fill: '#3A1F14' });
    [{ top: 118, bot: 266, hw: 146, g: 'url(#ddTreeDark1)' }, { top: 56, bot: 208, hw: 126, g: 'url(#ddTreeDark2)' }, { top: -4, bot: 146, hw: 106, g: 'url(#ddTreeDark1)' }, { top: -64, bot: 82, hw: 84, g: 'url(#ddTreeDark2)' }].forEach(function (t) {
      add(ft, 'path', { d: 'M0 ' + t.top + ' L-' + t.hw + ' ' + t.bot + ' Q-' + (t.hw * 0.5) + ' ' + (t.bot + 20) + ' 0 ' + (t.bot + 8) + ' Q' + (t.hw * 0.5) + ' ' + (t.bot + 20) + ' ' + t.hw + ' ' + t.bot + ' Z', fill: t.g });
      add(ft, 'path', { d: 'M0 ' + t.top + ' L-' + t.hw + ' ' + t.bot + ' Q-' + (t.hw * 0.65) + ' ' + (t.bot + 10) + ' -' + (t.hw * 0.35) + ' ' + (t.bot - 6) + ' Z', fill: '#FF9E3D', opacity: '0.16' });
    });
    add(ft, 'path', { d: 'M-64 76 Q4 102 68 78 M-90 138 Q0 172 94 140 M-118 206 Q2 246 122 208 M-136 258 Q0 290 134 256', fill: 'none', stroke: '#FFD27A', 'stroke-width': '3', 'stroke-linecap': 'round', opacity: '0.88' });
    [[-46,84],[8,92],[50,82],[-70,150],[-14,162],[44,154],[-92,222],[-36,232],[24,234],[78,220],[-108,266],[-54,274],[10,276],[68,268]].forEach(function (l, li) {
      add(ft, 'circle', { cx: l[0], cy: l[1], r: '10', fill: 'url(#ddCandleGlow)', 'class': 'xmas-candle-halo t' + ((li % 3) + 1) });
      add(ft, 'circle', { cx: l[0], cy: l[1], r: '3.6', fill: '#FFF4C2' });
    });
    [[-30,44,10,'Gold'],[26,56,9.5,'Ruby'],[-62,126,11.5,'Ruby'],[4,122,12,'Gold'],[56,128,10.5,'Green'],[-84,192,12,'Gold'],[-20,196,12.5,'Ruby'],[40,194,11.5,'Gold'],[86,188,10,'Ruby'],[-58,248,11,'Green'],[2,250,12,'Ruby'],[62,244,10.5,'Gold']].forEach(function (b) {
      add(ft, 'circle', { cx: b[0], cy: b[1], r: b[2], fill: 'url(#ddB' + b[3] + ')' });
      add(ft, 'path', { d: 'M' + (b[0] - b[2] * 0.55) + ' ' + (b[1] - b[2] * 0.1) + ' A' + (b[2] * 0.6) + ' ' + (b[2] * 0.6) + ' 0 0 1 ' + (b[0] - b[2] * 0.1) + ' ' + (b[1] - b[2] * 0.55), fill: 'none', stroke: '#FFFFFF', 'stroke-width': '1.9', 'stroke-linecap': 'round', opacity: '0.62' });
    });
    function fGift(x, y, w, h, body, rib) {
      add(ft, 'ellipse', { cx: x + w * 0.5, cy: y + h + 2, rx: w * 0.58, ry: 5, fill: '#0A0504', opacity: '0.62' });
      add(ft, 'rect', { x: x, y: y, width: w, height: h, rx: '3', fill: body });
      add(ft, 'rect', { x: x + w * 0.41, y: y, width: w * 0.18, height: h, fill: rib });
      add(ft, 'rect', { x: x - 2, y: y - 6, width: w + 4, height: 9, rx: '2', fill: body });
      add(ft, 'rect', { x: x + w * 0.41, y: y - 6, width: w * 0.18, height: 9, fill: rib });
      add(ft, 'rect', { x: x, y: y, width: 4, height: h, fill: '#FFAE4D', opacity: '0.28' });
      add(ft, 'path', { d: 'M' + (x + w * 0.5) + ' ' + (y - 6) + ' C' + (x + w * 0.08) + ' ' + (y - 18) + ' ' + (x + w * 0.08) + ' ' + (y - 5) + ' ' + (x + w * 0.5) + ' ' + (y - 6) + ' C' + (x + w * 0.92) + ' ' + (y - 18) + ' ' + (x + w * 0.92) + ' ' + (y - 5) + ' ' + (x + w * 0.5) + ' ' + (y - 6), fill: 'none', stroke: rib, 'stroke-width': '3', 'stroke-linecap': 'round' });
    }
    fGift(-116, 304, 52, 40, '#A81D27', '#FFD27A');
    fGift(-60, 318, 40, 28, '#D9A441', '#9E1B24');
    fGift(26, 312, 44, 34, '#14563B', '#E63946');
    // Glowing vintage brass floor lantern beside gifts
    add(ft, 'circle', { cx: '-138', cy: '330', r: '26', fill: 'url(#ddCandleGlow)', 'class': 'xmas-candle-halo c5' });
    add(ft, 'ellipse', { cx: '-138', cy: '346', rx: '11', ry: '3', fill: '#0A0504', opacity: '0.6' });
    add(ft, 'rect', { x: '-146', y: '322', width: '16', height: '24', rx: '2', fill: '#331F14', stroke: '#C8963B', 'stroke-width': '1.6' });
    add(ft, 'rect', { x: '-143', y: '326', width: '10', height: '16', rx: '1', fill: '#FFE49C', opacity: '0.92' });
    add(ft, 'path', { d: 'M-148 322 L-138 313 L-128 322 Z', fill: '#B78428', stroke: '#6E4A10', 'stroke-width': '1' });
    add(ft, 'circle', { cx: '-138', cy: '311', r: '2.5', fill: 'none', stroke: '#D9A441', 'stroke-width': '1.4' });
    mountCandleFlame(ft, -138, 338.5, 0.68, 5, false);
    return svg;
  }

  function syncHeroViewBox() {
    readThemeMode();
    var isMobile = window.innerWidth <= 640;
    if (heroLightSvgEl) {
      if (heroLightSvgEl.hidden) heroLightSvgEl.hidden = false;
      var lightAct = isDark ? 'false' : 'true';
      if (heroLightSvgEl.getAttribute('data-scene-active') !== lightAct) {
        heroLightSvgEl.setAttribute('data-scene-active', lightAct);
      }
      var lightVb = isMobile ? '590 18 575 342' : '0 0 1260 360';
      if (heroLightSvgEl.getAttribute('viewBox') !== lightVb) {
        heroLightSvgEl.setAttribute('viewBox', lightVb);
      }
    }
    if (heroDarkSvgEl) {
      if (heroDarkSvgEl.hidden) heroDarkSvgEl.hidden = false;
      var darkAct = isDark ? 'true' : 'false';
      if (heroDarkSvgEl.getAttribute('data-scene-active') !== darkAct) {
        heroDarkSvgEl.setAttribute('data-scene-active', darkAct);
      }
      var darkVb = isMobile ? '680 0 580 360' : '0 0 1260 360';
      if (heroDarkSvgEl.getAttribute('viewBox') !== darkVb) {
        heroDarkSvgEl.setAttribute('viewBox', darkVb);
      }
    }
  }

  function computeExamCountdown() {
    var now = Date.now();
    var nextIdx = -1;
    var activeIdx = -1;
    for (var i = 0; i < EXAM_SCHEDULE.length; i++) {
      var sMs = Date.parse(EXAM_SCHEDULE[i].start);
      var eMs = Date.parse(EXAM_SCHEDULE[i].end);
      if (now >= sMs && now <= eMs) {
        activeIdx = i;
        break;
      }
      if (now < sMs && nextIdx === -1) {
        nextIdx = i;
      }
    }

    var pillText = '';
    if (activeIdx !== -1) {
      var ae = EXAM_SCHEDULE[activeIdx];
      pillText = 'Đang thi: ' + ae.name + ' (' + ae.displayTime + ')';
    } else if (nextIdx !== -1) {
      var ne = EXAM_SCHEDULE[nextIdx];
      var diffMs = Date.parse(ne.start) - now;
      var totalMin = Math.max(0, Math.floor(diffMs / 60000));
      var days = Math.floor(totalMin / 1440);
      var hours = Math.floor((totalMin % 1440) / 60);
      var mins = totalMin % 60;
      var prefix = days > 0
        ? ('Còn ' + days + ' ngày ' + hours + ' giờ')
        : ('Còn ' + hours + ' giờ ' + mins + ' phút');
      pillText = prefix + ' • ' + ne.name + ' (' + ne.displayTime + ')';
    } else {
      pillText = 'Đã hoàn thành 7 môn thi! Chúc mừng năm mới 2027!';
    }

    return { pillText: pillText, activeIdx: activeIdx, nextIdx: nextIdx, now: now };
  }

  function renderExamCountdown() {
    var textEl = document.getElementById('xmasExamCountdownText');
    var listEl = document.getElementById('xmasScheduleList');
    if (!textEl && !listEl) return;

    var info = computeExamCountdown();
    if (textEl) textEl.textContent = info.pillText;

    if (listEl) {
      listEl.textContent = '';
      for (var i = 0; i < EXAM_SCHEDULE.length; i++) {
        var ex = EXAM_SCHEDULE[i];
        var eMs = Date.parse(ex.end);
        var isDone = info.now > eMs;
        var isActive = i === info.activeIdx;
        var isNext = i === info.nextIdx;

        var li = document.createElement('li');
        li.className = 'xmas-schedule-item' + (isNext || isActive ? ' is-next' : '') + (isDone ? ' is-done' : '');

        var infoDiv = document.createElement('div');
        infoDiv.className = 'xmas-schedule-info';

        var nameSpan = document.createElement('span');
        nameSpan.className = 'xmas-schedule-name';
        if (ex.subjectId) {
          var a = document.createElement('a');
          a.href = '#/' + ex.subjectId;
          a.textContent = ex.name;
          nameSpan.appendChild(a);
        } else {
          nameSpan.textContent = ex.name;
        }
        var timeSpan = document.createElement('span');
        timeSpan.className = 'xmas-schedule-time';
        timeSpan.textContent = ex.displayTime;

        infoDiv.appendChild(nameSpan);
        infoDiv.appendChild(timeSpan);

        var badge = document.createElement('span');
        badge.className = 'xmas-schedule-badge';
        if (isDone) badge.textContent = 'Đã thi';
        else if (isActive) badge.textContent = 'Đang thi';
        else if (isNext) badge.textContent = 'Môn tiếp theo';
        else {
          var dLeft = Math.max(0, Math.ceil((Date.parse(ex.start) - info.now) / 86400000));
          badge.textContent = 'Còn ' + dLeft + ' ngày';
        }

        li.appendChild(infoDiv);
        li.appendChild(badge);
        listEl.appendChild(li);
      }
    }
  }

  function injectHeroPanorama() {
    if (document.getElementById('xmasHeroPanorama')) {
      heroPanoramaEl = document.getElementById('xmasHeroPanorama');
      heroLightSvgEl = document.getElementById('xmasHeroSvgLight');
      heroDarkSvgEl = document.getElementById('xmasHeroSvgDark');
      renderExamCountdown();
      syncHeroViewBox();
      return;
    }

    var masthead = document.querySelector('#view-subjects .lobby-masthead');
    if (!masthead) return;
    var kpiStrip = document.getElementById('lobbyStats');

    var container = document.createElement('div');
    container.id = 'xmasHeroPanorama';

    var panorama = document.createElement('div');
    panorama.className = 'xmas-hero-panorama';
    heroLightSvgEl = createLightHeroSvg();
    heroDarkSvgEl = createDarkHeroSvg();
    panorama.appendChild(heroLightSvgEl);
    panorama.appendChild(heroDarkSvgEl);

    var copy = document.createElement('div');
    copy.className = 'xmas-hero-copy';

    var eyebrow = document.createElement('div');
    eyebrow.className = 'xmas-hero-eyebrow';
    eyebrow.textContent = 'Thư viện ôn tập đa môn học • Zincate Edition';

    var h1 = document.createElement('h1');
    h1.className = 'xmas-hero-greeting';
    h1.textContent = 'Giáng sinh an lành';

    var sub = document.createElement('p');
    sub.className = 'xmas-hero-sub';
    sub.textContent = 'Chọn học phần để luyện tập & thi thử chuẩn ma trận — chúc mùa thi kết thúc học phần thật vững vàng.';

    var cdWrap = document.createElement('div');
    cdWrap.className = 'xmas-exam-countdown';

    var cdRow = document.createElement('div');
    cdRow.className = 'xmas-countdown-row';

    var pill = document.createElement('div');
    pill.className = 'xmas-countdown-pill';
    pill.setAttribute('role', 'status');
    pill.setAttribute('aria-live', 'polite');

    var calSvg = svgEl('svg', {
      viewBox: '0 0 24 24', width: '18', height: '18', fill: 'none',
      stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round',
      'stroke-linejoin': 'round', 'aria-hidden': 'true'
    });
    calSvg.appendChild(svgEl('rect', { x: '3', y: '4', width: '18', height: '18', rx: '2' }));
    calSvg.appendChild(svgEl('line', { x1: '16', y1: '2', x2: '16', y2: '6' }));
    calSvg.appendChild(svgEl('line', { x1: '8', y1: '2', x2: '8', y2: '6' }));
    calSvg.appendChild(svgEl('line', { x1: '3', y1: '10', x2: '21', y2: '10' }));

    var cdText = document.createElement('span');
    cdText.id = 'xmasExamCountdownText';
    pill.appendChild(calSvg);
    pill.appendChild(cdText);

    var toggleSched = document.createElement('button');
    toggleSched.type = 'button';
    toggleSched.id = 'xmasScheduleToggle';
    toggleSched.className = 'xmas-schedule-toggle';
    toggleSched.setAttribute('aria-expanded', 'false');
    toggleSched.setAttribute('aria-controls', 'xmasScheduleDrawer');

    var toggleSchedLabel = document.createElement('span');
    toggleSchedLabel.className = 'xmas-schedule-toggle-label';
    toggleSchedLabel.textContent = 'Lịch thi (7 môn)';

    var toggleSchedChevron = svgEl('svg', {
      'class': 'xmas-schedule-chevron',
      viewBox: '0 0 16 16',
      width: '14',
      height: '14',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true'
    });
    toggleSchedChevron.appendChild(svgEl('path', { d: 'M4 6l4 4 4-4' }));

    toggleSched.appendChild(toggleSchedLabel);
    toggleSched.appendChild(toggleSchedChevron);

    cdRow.appendChild(pill);
    cdRow.appendChild(toggleSched);
    cdWrap.appendChild(cdRow);

    copy.appendChild(eyebrow);
    copy.appendChild(h1);
    copy.appendChild(sub);
    copy.appendChild(cdWrap);
    panorama.appendChild(copy);

    var drawer = document.createElement('div');
    drawer.id = 'xmasScheduleDrawer';
    drawer.className = 'xmas-schedule-drawer';
    drawer.hidden = true;

    var dHead = document.createElement('div');
    dHead.className = 'xmas-schedule-head';
    var dTitle = document.createElement('strong');
    dTitle.textContent = 'Lịch thi kết thúc học phần';
    var dClose = document.createElement('button');
    dClose.type = 'button';
    dClose.className = 'btn btn-ghost btn-sm';
    dClose.textContent = 'Thu gọn';
    function setScheduleDrawerOpen(nextOpen, returnFocus) {
      toggleSched.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      toggleSchedLabel.textContent = nextOpen ? 'Ẩn lịch thi' : 'Lịch thi (7 môn)';
      var motion = window.ZINCATE_MOTION;
      if (nextOpen) {
        if (motion && typeof motion.openDropdown === 'function') motion.openDropdown(drawer);
        else drawer.hidden = false;
      } else {
        if (motion && typeof motion.closeDropdown === 'function') {
          motion.closeDropdown(drawer, function () {
            if (returnFocus) toggleSched.focus();
          });
        } else {
          drawer.hidden = true;
          if (returnFocus) toggleSched.focus();
        }
      }
    }

    dClose.addEventListener('click', function () {
      setScheduleDrawerOpen(false, true);
    });
    dHead.appendChild(dTitle);
    dHead.appendChild(dClose);

    var list = document.createElement('ul');
    list.id = 'xmasScheduleList';
    list.className = 'xmas-schedule-list';

    drawer.appendChild(dHead);
    drawer.appendChild(list);

    toggleSched.addEventListener('click', function () {
      var isOpen = toggleSched.getAttribute('aria-expanded') === 'true';
      setScheduleDrawerOpen(!isOpen, false);
    });

    container.appendChild(panorama);
    container.appendChild(drawer);

    if (kpiStrip && kpiStrip.parentNode === masthead) {
      masthead.insertBefore(container, kpiStrip);
    } else {
      masthead.insertBefore(container, masthead.firstChild);
    }
    heroPanoramaEl = container;
    syncHeroViewBox();
    renderExamCountdown();
    if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.initHeroAmbient === 'function') {
      window.ZINCATE_MOTION.initHeroAmbient();
    }
  }

  /* ----------------------------------------------------------------------
     5. SUBJECT CARD SNOW CAPS & 6 DISTINCT HANGING ORNAMENTS
     ---------------------------------------------------------------------- */
  function createCardSnowCapSvg() {
    var svg = svgEl('svg', {
      'class': 'xmas-card-snow',
      viewBox: '0 0 560 24',
      preserveAspectRatio: 'none',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    svg.appendChild(svgEl('path', {
      d: 'M2 13 C2 6 12 2 24 4 C46 7 68 2 96 6 C126 10 156 1 190 5 C224 9 258 2 292 6 C324 9 360 1 398 5 C430 8 462 3 496 6 C522 8 544 4 554 11 C558 14 557 18 551 18 C542 18 536 13 525 13 C510 13 504 20 492 20 C480 20 474 13 456 13 C434 13 422 19 404 19 C386 19 374 12 348 12 C320 12 308 18 288 18 C268 18 256 12 230 12 C200 12 186 20 170 20 C154 20 144 12 118 12 C92 12 78 19 62 19 C46 19 38 12 18 14 C8 15 2 17 2 13 Z',
      fill: 'var(--xmas-snow)',
      stroke: 'var(--xmas-snow-rim)',
      'stroke-width': '1.2'
    }));
    return svg;
  }

  function createOrnamentSvg(kind) {
    var svg = svgEl('svg', {
      'class': 'xmas-card-ornament',
      viewBox: '0 0 46 70',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var inner = '<line x1="23" y1="0" x2="23" y2="22" stroke="var(--xmas-accent)" stroke-width="1.8"/>';
    if (kind === 'bell') {
      inner +=
        '<path d="M23 20 C16 12 9 17 17 22 M23 20 C30 12 37 17 29 22" fill="#C82534" stroke="#780D18" stroke-width="0.8"/>' +
        '<circle cx="23" cy="20.5" r="2.5" fill="#E63946"/>' +
        '<path d="M23 26 C14 26 11 36 10 44 C9 49 5 52 5 54 L41 54 C41 52 37 49 36 44 C35 36 32 26 23 26 Z" fill="#F2BF4A" stroke="#8F6112" stroke-width="1.2"/>' +
        '<rect x="6" y="50" width="34" height="4" rx="2" fill="#D9A441" stroke="#8F6112" stroke-width="0.8"/>' +
        '<path d="M16 32 C15 38 14 43 12.5 47" fill="none" stroke="#FFFDF0" stroke-width="2" stroke-linecap="round" opacity="0.72"/>' +
        '<circle cx="23" cy="57.5" r="4" fill="#9E1B24" stroke="#5E0E14" stroke-width="0.8"/>';
    } else if (kind === 'stocking') {
      inner +=
        '<rect x="13" y="21" width="20" height="7" rx="3" fill="#FFFFFF" stroke="#B6C8DA" stroke-width="1"/>' +
        '<path d="M15 28 H31 V44 C31 49 30 52 24 55 L14 60 C9 62 6 58 8 52 C9.5 47.5 15 47 15 42 Z" fill="#C82534" stroke="#780D18" stroke-width="1.2"/>' +
        '<path d="M10 53 Q15 55 18 59" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.9"/>' +
        '<circle cx="23" cy="36" r="2.2" fill="#F4CE74"/>';
    } else if (kind === 'candycane') {
      inner +=
        '<path d="M17 34 C17 21 31 21 31 32 L31 58" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="M17 34 C17 21 31 21 31 32 L31 58" fill="none" stroke="#96A8BA" stroke-width="10.4" stroke-linecap="round" opacity="0.28"/>' +
        '<path d="M17 34 C17 21 31 21 31 32 L31 58" fill="none" stroke="#FFFFFF" stroke-width="8.6" stroke-linecap="round"/>' +
        '<path d="M15 29 L20 25 M23 22 L28 27 M27 33 L35 30 M27 42 L35 39 M27 51 L35 48" stroke="#C82534" stroke-width="3.6" stroke-linecap="round"/>' +
        '<path d="M23 22 C18 16 14 20 20 23 M23 22 C28 16 32 20 26 23" fill="#14563B"/>';
    } else if (kind === 'snowman') {
      inner +=
        '<circle cx="23" cy="48" r="12" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="1.2"/>' +
        '<circle cx="23" cy="32" r="8.5" fill="#FFFFFF" stroke="#9AB2C9" stroke-width="1.2"/>' +
        '<rect x="15" y="38.5" width="16" height="3.8" rx="1.9" fill="#C82534"/>' +
        '<path d="M26 42 L30 50 L27 51 L24 42 Z" fill="#9E1B24"/>' +
        '<circle cx="20" cy="30.5" r="1.2" fill="#1E293B"/>' +
        '<circle cx="26" cy="30.5" r="1.2" fill="#1E293B"/>' +
        '<path d="M23 32 L29 33.4 L23 34.6 Z" fill="#EA7A2A"/>' +
        '<circle cx="23" cy="46" r="1.3" fill="#1E293B"/>' +
        '<circle cx="23" cy="51.5" r="1.3" fill="#1E293B"/>' +
        '<path d="M16 26 C17 19 29 19 30 26 Z" fill="#C82534"/>' +
        '<rect x="14.5" y="24.2" width="17" height="3" rx="1.5" fill="#FFFFFF"/>';
    } else if (kind === 'gift') {
      inner +=
        '<rect x="9" y="30" width="28" height="26" rx="3" fill="#C82534" stroke="#780D18" stroke-width="1.1"/>' +
        '<rect x="20" y="30" width="6" height="26" fill="#F4CE74"/>' +
        '<rect x="9" y="40.5" width="28" height="5.5" fill="#F4CE74"/>' +
        '<rect x="7" y="26" width="32" height="7" rx="2" fill="#DE3542" stroke="#780D18" stroke-width="1"/>' +
        '<rect x="20" y="26" width="6" height="7" fill="#FFE08C"/>' +
        '<path d="M23 26 C16 18 11 22 20 26 M23 26 C30 18 35 22 26 26" fill="none" stroke="#F4CE74" stroke-width="2.6" stroke-linecap="round"/>';
    } else {
      inner +=
        '<path d="M23 21 L27.6 31.8 L39.2 32.6 L30.3 40.3 L33.1 51.8 L23 45.6 L12.9 51.8 L15.7 40.3 L6.8 32.6 L18.4 31.8 Z" fill="#F2BF4A" stroke="#9A6914" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<path d="M23 26 L26 33 L32.5 34 L27.4 38.5 L28.8 45 L23 41.5 Z" fill="#FFF2B2" opacity="0.52"/>';
    }
    svg.innerHTML = inner;
    return svg;
  }

  function decorateSubjectCards() {
    var grid = document.getElementById('subjectsGrid');
    if (!grid) return;
    var cards = grid.querySelectorAll('.subject-card');
    var fallbackOrder = ['bell', 'stocking', 'candycane', 'snowman', 'gift', 'star'];

    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (!card.querySelector('.xmas-card-snow')) {
        card.insertBefore(createCardSnowCapSvg(), card.firstChild);
      }
      if (!card.querySelector('.xmas-card-ornament')) {
        var codeEl = card.querySelector('.subject-code-pill');
        var code = codeEl ? codeEl.textContent.trim().toUpperCase() : '';
        var kind = ORNAMENT_BY_CODE[code] || fallbackOrder[i % fallbackOrder.length];
        card.insertBefore(createOrnamentSvg(kind), card.firstChild);
      }
    }
  }

  /* ----------------------------------------------------------------------
     6. DASHBOARD PROGRESS CHRISTMAS TREE (100% Real Data)
     ---------------------------------------------------------------------- */
  function readRealDashboardProgress() {
    var subjId = getActiveSubjectId();
    if (!subjId) return null;

    if (subjId === 'ppdh1' && window.ZINCATE_ESSAY && typeof window.ZINCATE_ESSAY.getLobbySummary === 'function') {
      var es = window.ZINCATE_ESSAY.getLobbySummary(subjId);
      var t = es.theoryTotal || 0;
      var d = es.masteredCount || 0;
      return {
        done: d,
        total: t,
        pct: t ? Math.round((d / t) * 100) : 0,
        label: 'Lý thuyết đã vững'
      };
    }

    if (subjId === 'math211a' && window.ZINCATE_MATH_PROOF && typeof window.ZINCATE_MATH_PROOF.getLobbySummary === 'function') {
      var ms = window.ZINCATE_MATH_PROOF.getLobbySummary(subjId);
      var mt = ms.totalItems || 0;
      var md = ms.masteredTotal || 0;
      return {
        done: md,
        total: mt,
        pct: mt ? Math.round((md / mt) * 100) : 0,
        label: 'Mục đã thành thạo'
      };
    }

    // Objective MCQ/TF subjects: read directly from rendered #dashboardStats so it matches 100%
    var tile = document.querySelector('#dashboardStats .stat-tile');
    if (tile) {
      var valText = (tile.querySelector('.stat-value') || {}).textContent || '';
      var m = valText.match(/(\d+)\s*\/\s*(\d+)/);
      if (m) {
        var done = parseInt(m[1], 10);
        var total = parseInt(m[2], 10);
        return {
          done: done,
          total: total,
          pct: total ? Math.round((done / total) * 100) : 0,
          label: 'Tiến độ ngân hàng'
        };
      }
    }

    // Fallback to localStorage state directly
    try {
      var raw = window.localStorage.getItem('zincate_quiz_' + subjId + '_state_v1');
      if (raw) {
        var st = JSON.parse(raw);
        var ans = st && st.progress ? Object.keys(st.progress).length : 0;
        var bankTotal = (window.QUIZ_DATA && window.QUIZ_DATA[subjId]) ? window.QUIZ_DATA[subjId].length : 0;
        if (bankTotal > 0) {
          return {
            done: Math.min(ans, bankTotal),
            total: bankTotal,
            pct: Math.round((Math.min(ans, bankTotal) / bankTotal) * 100),
            label: 'Tiến độ ngân hàng'
          };
        }
      }
    } catch (e) {
      // ignore
    }
    return null;
  }

  function createProgressTreeSvg(pct) {
    var litCount = Math.min(10, Math.floor(Math.max(0, pct) / 10));
    var starLit = pct >= 100;
    var bulbs = [
      { cx: 56, cy: 108, c: '#FF6B73' },
      { cx: 74, cy: 112, c: '#FFE07D' },
      { cx: 92, cy: 108, c: '#76F2B4' },
      { cx: 48, cy: 126, c: '#FFE07D' },
      { cx: 74, cy: 128, c: '#FF6B73' },
      { cx: 100, cy: 126, c: '#FFE07D' },
      { cx: 58, cy: 84, c: '#76F2B4' },
      { cx: 88, cy: 84, c: '#FF6B73' },
      { cx: 68, cy: 60, c: '#FFE07D' },
      { cx: 80, cy: 62, c: '#FFF2B2' }
    ];
    var bulbSvg = '';
    for (var i = 0; i < bulbs.length; i++) {
      var b = bulbs[i];
      var isLit = i < litCount;
      if (isLit) {
        bulbSvg += '<circle cx="' + b.cx + '" cy="' + b.cy + '" r="8" fill="' + b.c + '" opacity="0.34"/>';
        bulbSvg += '<circle cx="' + b.cx + '" cy="' + b.cy + '" r="4.2" fill="' + b.c + '"/>';
      } else {
        bulbSvg += '<circle cx="' + b.cx + '" cy="' + b.cy + '" r="3.4" fill="#355246" opacity="0.8"/>';
      }
    }

    var starHtml = starLit
      ? '<circle cx="74" cy="22" r="18" fill="#FFD27A" opacity="0.52" class="xmas-topper-halo"/>' +
        '<path d="M74 6 L78.4 16.5 L89.6 17 L81 24.4 L83.8 35.6 L74 29.4 L64.2 35.6 L67 24.4 L58.4 17 L69.6 16.5 Z" fill="#FFE285" stroke="#B77D16" stroke-width="1"/>'
      : '<path d="M74 9 L77.5 17.5 L86.6 18 L79.8 24 L82 33 L74 28 L66 33 L68.2 24 L61.4 18 L70.5 17.5 Z" fill="#6E7B78" opacity="0.48" stroke="#4D5C58" stroke-width="1"/>';

    var svg = svgEl('svg', { viewBox: '0 0 148 158', width: '132', height: '142', 'aria-hidden': 'true' });
    svg.innerHTML =
      '<ellipse cx="74" cy="146" rx="46" ry="7" fill="rgba(0,0,0,0.28)"/>' +
      '<rect x="65" y="132" width="18" height="16" rx="2" fill="#5A331C"/>' +
      '<path d="M74 74 L24 134 Q74 143 124 134 Z" fill="#104D34"/>' +
      '<path d="M74 48 L36 102 Q74 111 112 102 Z" fill="#176B46"/>' +
      '<path d="M74 28 L49 70 Q74 77 99 70 Z" fill="#23885B"/>' +
      '<path d="M36 128 Q74 138 112 128" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.88"/>' +
      '<path d="M46 97 Q74 106 102 97" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" opacity="0.90"/>' +
      bulbSvg + starHtml;
    return svg;
  }

  function syncDashboardProgressTree() {
    var existing = document.getElementById('xmasProgressTree');
    if (getActiveViewId() !== 'view-dashboard' || mode === 'off') {
      if (existing) existing.remove();
      return;
    }
    var prog = readRealDashboardProgress();
    if (!prog) return;

    var essayRoot = document.getElementById('essayDashboardRoot');
    var useEssay = essayRoot && !essayRoot.hidden;
    var container = useEssay ? essayRoot : document.getElementById('view-dashboard');
    var anchorHero = container ? container.querySelector('.hero-card') : null;
    if (!container || !anchorHero) return;

    var card = existing || document.createElement('div');
    card.id = 'xmasProgressTree';
    card.className = 'xmas-progress-tree-card';
    card.textContent = '';

    var vis = document.createElement('div');
    vis.className = 'xmas-ptree-visual';
    vis.appendChild(createProgressTreeSvg(prog.pct));

    var copy = document.createElement('div');
    copy.className = 'xmas-ptree-copy';

    var eye = document.createElement('span');
    eye.className = 'xmas-ptree-eyebrow';
    eye.textContent = 'Cây thông tiến độ ôn tập';

    var title = document.createElement('h3');
    title.className = 'xmas-ptree-title';
    title.textContent = prog.pct >= 100
      ? 'Hoàn thành 100% — Ngôi sao đỉnh đã sáng rực!'
      : ('Đã hoàn thành ' + prog.pct + '% (' + prog.done + ' / ' + prog.total + ')');

    var meta = document.createElement('p');
    meta.className = 'xmas-ptree-meta';
    var lit = Math.min(10, Math.floor(Math.max(0, prog.pct) / 10));
    meta.textContent = prog.label + ' • Đã thắp sáng ' + lit + ' / 10 bóng đèn Giáng sinh (mỗi 10% sáng thêm 1 bóng, đạt 100% sáng ngôi sao).';

    var track = document.createElement('div');
    track.className = 'progress-track';
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-label', 'Tiến độ thắp sáng cây thông');
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', '100');
    track.setAttribute('aria-valuenow', String(prog.pct));
    var fill = document.createElement('div');
    fill.className = 'progress-fill';
    fill.style.width = prog.pct + '%';
    track.appendChild(fill);

    copy.appendChild(eye);
    copy.appendChild(title);
    copy.appendChild(meta);
    copy.appendChild(track);

    card.appendChild(vis);
    card.appendChild(copy);

    if (anchorHero.nextSibling !== card) {
      if (anchorHero.nextSibling) container.insertBefore(card, anchorHero.nextSibling);
      else container.appendChild(card);
    }
  }

  /* ----------------------------------------------------------------------
     7. EXAM RESULT GIFT-BOX REVEAL
     ---------------------------------------------------------------------- */
  function attachGiftRevealIfNeeded() {
    var resultView = document.getElementById('examResultView');
    if (!resultView || resultView.hidden || mode !== 'full') return;
    var gauge = document.querySelector('#examResultHero .score-gauge');
    if (!gauge || gauge.getAttribute('data-xmas-gift') === 'done') return;

    gauge.setAttribute('data-xmas-gift', 'done');
    var overlay = document.createElement('div');
    overlay.className = 'xmas-gift-overlay';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'xmas-gift-trigger';
    btn.setAttribute('aria-label', 'Mở hộp quà xem điểm thi');

    var svg = svgEl('svg', { viewBox: '0 0 96 86', width: '84', height: '76', 'aria-hidden': 'true' });
    svg.innerHTML =
      '<g class="xmas-gift-lid">' +
        '<rect x="10" y="20" width="76" height="16" rx="4" fill="#D12D39" stroke="#7A0F17" stroke-width="2"/>' +
        '<rect x="42" y="20" width="12" height="16" fill="#F4CE74"/>' +
        '<path d="M48 20 C34 4 22 14 44 20 M48 20 C62 4 74 14 52 20" fill="none" stroke="#F4CE74" stroke-width="5" stroke-linecap="round"/>' +
      '</g>' +
      '<rect x="16" y="36" width="64" height="44" rx="5" fill="#9E1B24" stroke="#7A0F17" stroke-width="2"/>' +
      '<rect x="42" y="36" width="12" height="44" fill="#F4CE74"/>' +
      '<rect x="16" y="54" width="64" height="10" fill="#F4CE74"/>';

    var label = document.createElement('span');
    label.textContent = 'Mở quà xem điểm';
    btn.appendChild(svg);
    btn.appendChild(label);
    overlay.appendChild(btn);
    gauge.appendChild(overlay);

    var opened = false;
    function openGift() {
      if (opened) return;
      opened = true;
      if (giftAutoTimer) {
        window.clearTimeout(giftAutoTimer);
        giftAutoTimer = null;
      }
      overlay.classList.add('is-opening');
      window.setTimeout(function () {
        overlay.classList.add('is-opened');
        launchConfetti();
      }, 280);
      window.setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 900);
    }

    btn.addEventListener('click', openGift);
    giftAutoTimer = window.setTimeout(openGift, 1400);
  }

  /* ----------------------------------------------------------------------
     8. FOOTER SCENE (SNOW BANK, SNOWY PINES, SNOWMAN & GIFTS)
     ---------------------------------------------------------------------- */
  function drawFooterPine(svg, cx, baseY, h, w) {
    var topY = baseY - h;
    svg.appendChild(svgEl('rect', { x: cx - 2.6, y: baseY - 6, width: '5.2', height: '6.5', rx: '1', fill: '#5c4033' }));
    var tiers = [
      { y1: topY + h * 0.42, y2: baseY - 4, hw: w * 0.50, fill: 'var(--christmas-pine-dark)' },
      { y1: topY + h * 0.20, y2: topY + h * 0.68, hw: w * 0.42, fill: 'var(--christmas-pine)' },
      { y1: topY, y2: topY + h * 0.42, hw: w * 0.31, fill: 'var(--christmas-pine-light)' }
    ];
    for (var i = 0; i < tiers.length; i++) {
      var t = tiers[i];
      svg.appendChild(svgEl('path', {
        d: 'M' + cx + ' ' + t.y1 + ' L' + (cx - t.hw) + ' ' + t.y2 + ' Q' + cx + ' ' + (t.y2 + 3.2) + ' ' + (cx + t.hw) + ' ' + t.y2 + ' Z',
        fill: t.fill
      }));
      svg.appendChild(svgEl('path', {
        d: 'M' + (cx - t.hw * 0.85) + ' ' + (t.y2 - 1.5) + ' Q' + cx + ' ' + (t.y2 + 1.5) + ' ' + (cx + t.hw * 0.85) + ' ' + (t.y2 - 1.5),
        stroke: 'var(--christmas-snow)', 'stroke-width': '2', 'stroke-linecap': 'round', fill: 'none', opacity: '0.92'
      }));
    }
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
      'class': 'xmas-snow-accumulation', viewBox: '0 0 1440 64', preserveAspectRatio: 'none', 'aria-hidden': 'true'
    });
    snowSvg.innerHTML =
      '<defs><linearGradient id="xmasSnowGrad" x1="0%" y1="0%" x2="0%" y2="100%">' +
        '<stop offset="0%" stop-color="var(--christmas-snow)"/>' +
        '<stop offset="68%" stop-color="var(--christmas-snow-mid)"/>' +
        '<stop offset="100%" stop-color="var(--christmas-snow-shadow)"/>' +
      '</linearGradient></defs>' +
      '<path d="M0 52 L0 26 C115 10, 225 32, 355 21 C490 8, 615 30, 760 17 C905 6, 1040 28, 1185 15 C1295 7, 1375 21, 1440 14 L1440 52 Z" fill="var(--christmas-snow-shadow)" opacity="0.65"/>' +
      '<path d="M0 53 L0 30 C92 15, 178 36, 290 25 C408 12, 520 38, 650 26 C782 13, 902 35, 1038 22 C1162 10, 1272 32, 1368 19 C1404 15, 1426 19, 1440 21 L1440 56 L0 56 Z" fill="url(#xmasSnowGrad)"/>';
    bankWrap.appendChild(snowSvg);
    scene.appendChild(bankWrap);

    var leftSvg = svgEl('svg', { 'class': 'xmas-footer-corner is-left', viewBox: '0 0 132 78', 'aria-hidden': 'true' });
    drawFooterPine(leftSvg, 26, 68, 58, 38);
    drawFooterPine(leftSvg, 64, 70, 42, 30);
    leftSvg.appendChild(svgEl('circle', { cx: '20', cy: '36', r: '2.2', fill: 'var(--christmas-gold)', 'class': 'xmas-tree-light-a' }));
    leftSvg.appendChild(svgEl('circle', { cx: '32', cy: '48', r: '2.2', fill: 'var(--christmas-red)', 'class': 'xmas-tree-light-b' }));
    leftSvg.appendChild(svgEl('circle', { cx: '26', cy: '10', r: '2.6', fill: 'var(--christmas-gold)' }));

    var rightSvg = svgEl('svg', { 'class': 'xmas-footer-corner is-right', viewBox: '0 0 176 84', 'aria-hidden': 'true' });
    drawFooterPine(rightSvg, 150, 72, 62, 42);
    rightSvg.appendChild(svgEl('circle', { cx: '144', cy: '36', r: '2.2', fill: 'var(--christmas-gold)', 'class': 'xmas-tree-light-a' }));
    rightSvg.appendChild(svgEl('circle', { cx: '156', cy: '48', r: '2.2', fill: 'var(--christmas-red)', 'class': 'xmas-tree-light-b' }));
    rightSvg.appendChild(svgEl('circle', { cx: '150', cy: '10', r: '2.6', fill: 'var(--christmas-gold)' }));
    // Snowman + gifts
    var smG = svgEl('g');
    smG.innerHTML =
      '<path d="M84 52 L72 44 M106 52 L118 45" stroke="#6e4e37" stroke-width="1.6" stroke-linecap="round"/>' +
      '<circle cx="95" cy="59" r="13.5" fill="var(--christmas-snow)" stroke="var(--christmas-snowman-stroke)" stroke-width="1.1"/>' +
      '<circle cx="95" cy="38" r="9.2" fill="var(--christmas-snow)" stroke="var(--christmas-snowman-stroke)" stroke-width="1.1"/>' +
      '<circle cx="91.8" cy="36.2" r="1.25" fill="#222a35"/><circle cx="98.2" cy="36.2" r="1.25" fill="#222a35"/>' +
      '<path d="M95 38.2 L101.5 39.6 L95 40.6 Z" fill="#ea7a2a"/>' +
      '<rect x="86" y="45.2" width="18" height="4.2" rx="2.1" fill="var(--christmas-red)"/>' +
      '<path d="M86.5 32.5 C87.5 23.5, 101.5 22.5, 103.5 32.5 Z" fill="var(--christmas-red)"/>' +
      '<rect x="85.2" y="30.5" width="19.6" height="3.6" rx="1.8" fill="var(--christmas-snow)"/>' +
      '<rect x="114" y="60" width="16" height="13" rx="1.8" fill="var(--christmas-red)"/>' +
      '<rect x="120.6" y="60" width="2.8" height="13" fill="var(--christmas-gold)"/>' +
      '<rect x="114" y="64.8" width="16" height="2.6" fill="var(--christmas-gold)"/>' +
      '<rect x="131" y="64" width="12" height="9.5" rx="1.5" fill="var(--christmas-pine)"/>' +
      '<rect x="135.8" y="64" width="2.4" height="9.5" fill="var(--christmas-red)"/>';
    rightSvg.appendChild(smG);

    scene.appendChild(leftSvg);
    scene.appendChild(rightSvg);
    footer.insertBefore(scene, footer.firstChild);
    footerSceneEl = scene;
  }

  /* ----------------------------------------------------------------------
     9. ACCESSIBLE 3-LEVEL MODE SWITCHER (Đầy đủ / Tĩnh / Tắt)
     ---------------------------------------------------------------------- */
  function closeMenu(returnFocus) {
    if (!modeMenuEl || !toggleBtnEl) return;
    toggleBtnEl.setAttribute('aria-expanded', 'false');
    var motion = window.ZINCATE_MOTION;
    if (motion && typeof motion.closeDropdown === 'function') {
      motion.closeDropdown(modeMenuEl, function () {
        if (returnFocus && toggleBtnEl.getAttribute('aria-expanded') !== 'true') {
          toggleBtnEl.focus();
        }
      });
    } else {
      modeMenuEl.hidden = true;
      if (returnFocus) toggleBtnEl.focus();
    }
  }

  function openMenu() {
    if (!modeMenuEl || !toggleBtnEl) return;
    var motion = window.ZINCATE_MOTION;
    if (motion && typeof motion.openDropdown === 'function') {
      motion.openDropdown(modeMenuEl);
    } else {
      modeMenuEl.hidden = false;
    }
    toggleBtnEl.setAttribute('aria-expanded', 'true');
    var active = modeMenuEl.querySelector('[aria-checked="true"]') || modeMenuEl.querySelector('.xmas-mode-option');
    if (active) active.focus();
  }

  function syncMenuState() {
    if (toggleBtnEl) {
      var m = MODE_META[mode];
      toggleBtnEl.setAttribute('title', 'Giao diện Giáng sinh: ' + m.label);
      toggleBtnEl.setAttribute('aria-label', 'Chọn mức hiệu ứng Giáng sinh (hiện tại: ' + m.label + ')');
    }
    if (modeMenuEl) {
      var opts = modeMenuEl.querySelectorAll('.xmas-mode-option[data-xmas-mode]');
      for (var i = 0; i < opts.length; i++) {
        var opt = opts[i];
        var val = opt.getAttribute('data-xmas-mode');
        var isSel = val === mode;
        opt.setAttribute('aria-checked', isSel ? 'true' : 'false');
        var chk = opt.querySelector('.xmas-mode-check');
        if (chk) chk.textContent = isSel ? '✓' : '';
      }
      var redOpt = modeMenuEl.querySelector('.xmas-mode-option[data-motion-toggle="reduced"]');
      if (redOpt) {
        var redOn = isInAppReducedMotion();
        redOpt.setAttribute('aria-checked', redOn ? 'true' : 'false');
        var redChk = redOpt.querySelector('.xmas-mode-check');
        if (redChk) redChk.textContent = redOn ? '✓' : '';
      }
    }
  }

  function injectModeControl() {
    if (document.getElementById('xmasToggleWrap')) {
      toggleWrapEl = document.getElementById('xmasToggleWrap');
      toggleBtnEl = document.getElementById('xmasToggleBtn');
      modeMenuEl = document.getElementById('xmasModeMenu');
      syncMenuState();
      return;
    }

    var themeBtn = document.getElementById('btnThemeToggle') || document.getElementById('themeToggle');
    var parent = themeBtn ? themeBtn.parentNode : document.querySelector('.topbar-actions');
    if (!parent) return;

    var wrap = document.createElement('div');
    wrap.id = 'xmasToggleWrap';
    wrap.className = 'xmas-toggle-wrap';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'xmasToggleBtn';
    btn.className = 'icon-btn xmas-toggle-btn';
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'xmasModeMenu');
    btn.appendChild(createSnowflakeIcon(17));

    var menu = document.createElement('div');
    menu.id = 'xmasModeMenu';
    menu.className = 'xmas-mode-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', 'Chế độ Giáng sinh');
    menu.hidden = true;

    var keys = ['full', 'static', 'off'];
    for (var i = 0; i < keys.length; i++) {
      (function (key) {
        var opt = document.createElement('button');
        opt.type = 'button';
        opt.className = 'xmas-mode-option';
        opt.setAttribute('role', 'menuitemradio');
        opt.setAttribute('data-xmas-mode', key);
        opt.setAttribute('aria-checked', key === mode ? 'true' : 'false');

        var textBox = document.createElement('span');
        var main = document.createElement('span');
        main.textContent = MODE_META[key].label;
        var sub = document.createElement('span');
        sub.className = 'xmas-mode-option-sub';
        sub.textContent = MODE_META[key].sub;
        textBox.appendChild(main);
        textBox.appendChild(sub);

        var chk = document.createElement('span');
        chk.className = 'xmas-mode-check';
        chk.setAttribute('aria-hidden', 'true');
        chk.textContent = key === mode ? '✓' : '';

        opt.appendChild(textBox);
        opt.appendChild(chk);
        opt.addEventListener('click', function () {
          setMode(key, true);
          closeMenu(true);
        });
        menu.appendChild(opt);
      })(keys[i]);
    }

    var divider = document.createElement('div');
    divider.className = 'xmas-mode-divider';
    divider.setAttribute('role', 'separator');
    menu.appendChild(divider);

    var redBtn = document.createElement('button');
    redBtn.type = 'button';
    redBtn.className = 'xmas-mode-option';
    redBtn.setAttribute('role', 'menuitemcheckbox');
    redBtn.setAttribute('data-motion-toggle', 'reduced');
    redBtn.setAttribute('aria-checked', isInAppReducedMotion() ? 'true' : 'false');

    var redTextBox = document.createElement('span');
    var redMain = document.createElement('span');
    redMain.textContent = 'Giảm chuyển động';
    var redSub = document.createElement('span');
    redSub.className = 'xmas-mode-option-sub';
    redSub.textContent = 'Tắt hoạt ảnh UI & cảnh nền';
    redTextBox.appendChild(redMain);
    redTextBox.appendChild(redSub);

    var redChk = document.createElement('span');
    redChk.className = 'xmas-mode-check';
    redChk.setAttribute('aria-hidden', 'true');
    redChk.textContent = isInAppReducedMotion() ? '✓' : '';

    redBtn.appendChild(redTextBox);
    redBtn.appendChild(redChk);
    redBtn.addEventListener('click', function () {
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.setReducedMotion === 'function') {
        var nextOn = !isInAppReducedMotion();
        window.ZINCATE_MOTION.setReducedMotion(nextOn, true);
        syncMenuState();
        syncSnowLoop();
        announce('Giảm chuyển động: ' + (nextOn ? 'Bật' : 'Tắt'));
      }
      closeMenu(true);
    });
    menu.appendChild(redBtn);

    btn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (btn.getAttribute('aria-expanded') !== 'true') openMenu();
      else closeMenu(false);
    });

    btn.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        openMenu();
      }
    });

    menu.addEventListener('keydown', function (ev) {
      var items = Array.prototype.slice.call(menu.querySelectorAll('.xmas-mode-option'));
      var idx = items.indexOf(document.activeElement);
      if (ev.key === 'Escape') {
        ev.preventDefault();
        closeMenu(true);
      } else if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        items[(idx + 1) % items.length].focus();
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        items[(idx - 1 + items.length) % items.length].focus();
      } else if (ev.key === 'Home') {
        ev.preventDefault();
        items[0].focus();
      } else if (ev.key === 'End') {
        ev.preventDefault();
        items[items.length - 1].focus();
      }
    });

    document.addEventListener('click', function (ev) {
      if (btn.getAttribute('aria-expanded') === 'true' && !wrap.contains(ev.target)) {
        closeMenu(false);
      }
    });

    wrap.appendChild(btn);
    wrap.appendChild(menu);

    if (themeBtn && themeBtn.nextSibling) {
      parent.insertBefore(wrap, themeBtn.nextSibling);
    } else {
      parent.appendChild(wrap);
    }
    toggleWrapEl = wrap;
    toggleBtnEl = btn;
    modeMenuEl = menu;
    syncMenuState();
  }

  /* ----------------------------------------------------------------------
     10. STATE SYNCHRONIZATION & OBSERVERS
     ---------------------------------------------------------------------- */
  function syncViewState() {
    isQuietView = isQuietStudyView();
    if (document.body) {
      document.body.classList.toggle(STUDY_QUIET_CLASS, mode !== 'off' && isQuietView);
    }
    if (mode !== 'off') {
      decorateSubjectCards();
      syncDashboardProgressTree();
      attachGiftRevealIfNeeded();
    } else {
      var ptree = document.getElementById('xmasProgressTree');
      if (ptree) ptree.remove();
    }
    syncSnowLoop();
  }

  function setMode(nextMode, persist) {
    if (nextMode !== 'full' && nextMode !== 'static' && nextMode !== 'off') return mode;
    var changed = nextMode !== mode;
    mode = nextMode;
    if (persist) {
      safeSetLocal(STORAGE_KEY_V2, mode);
      safeSetLocal(LEGACY_STORAGE_KEY, mode === 'off' ? 'off' : 'on');
    }

    function commitMode() {
      var body = document.body;
      if (body) {
        body.classList.toggle(THEME_CLASS, mode !== 'off');
        body.classList.toggle(MODE_FULL_CLASS, mode === 'full');
        body.classList.toggle(MODE_STATIC_CLASS, mode === 'static');
      }

      var hideDecor = mode === 'off';
      if (topbarGarlandEl) topbarGarlandEl.hidden = hideDecor;
      if (stringLightsEl) stringLightsEl.hidden = hideDecor;
      if (heroPanoramaEl) heroPanoramaEl.hidden = hideDecor;
      if (footerSceneEl) footerSceneEl.hidden = hideDecor;

      if (mode !== 'full') {
        stopConfetti();
      }

      syncMenuState();
      syncViewState();
      if (window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.syncAllSegmentedIndicators === 'function') {
        window.requestAnimationFrame(function () {
          window.ZINCATE_MOTION.syncAllSegmentedIndicators(true, true);
        });
      }
    }

    if (persist && changed && window.ZINCATE_MOTION && typeof window.ZINCATE_MOTION.transitionTheme === 'function') {
      window.ZINCATE_MOTION.transitionTheme(commitMode, { animate: true });
      if (typeof window.ZINCATE_MOTION.pulseSnowSpin === 'function') {
        window.ZINCATE_MOTION.pulseSnowSpin(toggleBtnEl);
      }
    } else {
      commitMode();
    }

    if (persist) {
      announce('Chế độ Giáng sinh: ' + MODE_META[mode].label);
    }
    return mode;
  }

  function cycleMode() {
    var order = ['full', 'static', 'off'];
    var next = order[(order.indexOf(mode) + 1) % order.length];
    return setMode(next, true);
  }

  function bindObservers() {
    if (typeof MutationObserver === 'function') {
      var htmlObs = new MutationObserver(function () {
        readThemeMode();
        syncHeroViewBox();
      });
      htmlObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

      var bodyObs = new MutationObserver(function () {
        if (isPrinting()) {
          stopSnow();
          stopConfetti();
        } else {
          syncSnowLoop();
        }
      });
      bodyObs.observe(document.body, { attributes: true, attributeFilter: ['class'] });

      var grid = document.getElementById('subjectsGrid');
      if (grid) {
        var gridObs = new MutationObserver(function () {
          if (mode !== 'off') decorateSubjectCards();
        });
        gridObs.observe(grid, { childList: true });
      }

      var dashStats = document.getElementById('dashboardStats');
      if (dashStats) {
        var dsObs = new MutationObserver(function () { syncDashboardProgressTree(); });
        dsObs.observe(dashStats, { childList: true, subtree: true });
      }

      var essayRoot = document.getElementById('essayDashboardRoot');
      if (essayRoot) {
        var erObs = new MutationObserver(function (mutations) {
          for (var i = 0; i < mutations.length; i++) {
            if (mutations[i].target === essayRoot || (mutations[i].addedNodes && mutations[i].addedNodes.length)) {
              if (!essayRoot.querySelector('#xmasProgressTree')) {
                syncDashboardProgressTree();
              }
              break;
            }
          }
        });
        erObs.observe(essayRoot, { childList: true, attributes: true, attributeFilter: ['hidden'] });
      }

      var resultHero = document.getElementById('examResultHero');
      if (resultHero) {
        var resObs = new MutationObserver(function () { attachGiftRevealIfNeeded(); });
        resObs.observe(resultHero, { childList: true, subtree: true });
      }

      var views = document.querySelectorAll('.view');
      for (var i = 0; i < views.length; i++) {
        var vObs = new MutationObserver(function () { syncViewState(); });
        vObs.observe(views[i], { attributes: true, attributeFilter: ['class'] });
      }
    }

    window.addEventListener('zincate:motion-change', function () {
      syncMenuState();
      syncSnowLoop();
    });

    window.addEventListener('hashchange', function () {
      window.setTimeout(syncViewState, 60);
    });

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') {
        stopSnow();
        stopConfetti();
      } else {
        renderExamCountdown();
        syncSnowLoop();
      }
    });

    window.addEventListener('resize', function () {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resizeTimer = null;
        syncHeroViewBox();
        resizeSnowCanvas();
      }, 150);
    }, { passive: true });

    window.addEventListener('beforeprint', function () {
      stopSnow();
      stopConfetti();
    });
    window.addEventListener('afterprint', function () {
      syncSnowLoop();
    });

    document.addEventListener('click', function (ev) {
      if (mode !== 'full') return;
      var btn = ev.target && typeof ev.target.closest === 'function' ? ev.target.closest('button') : null;
      if (btn && !btn.disabled && FINISH_BTN_IDS[btn.id]) {
        window.setTimeout(launchConfetti, 120);
      }
    }, true);

    countdownTimer = window.setInterval(function () {
      if (document.visibilityState !== 'hidden' && mode !== 'off') {
        renderExamCountdown();
      }
    }, 60000);
  }

  function init() {
    readThemeMode();
    mode = loadInitialMode();

    injectModeControl();
    injectTopbarDecor();
    injectHeroPanorama();
    injectFooterScene();
    decorateSubjectCards();
    bindObservers();
    setMode(mode, false);
  }

  window.ZINCATE_XMAS = {
    setMode: function (m) { return setMode(m, true); },
    getMode: function () { return mode; },
    toggle: cycleMode,
    enable: function () { return setMode('full', true); },
    disable: function () { return setMode('off', true); },
    isEnabled: function () { return mode !== 'off'; },
    celebrate: launchConfetti
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
