/* ==========================================================================
   Zincate Atmosphere — Alpine Observatory Night Sky Renderer (v4 Celestial Theater)
   Classic Script + IIFE (zero ES modules, zero innerHTML, zero npm deps).
   No internal RAF loop — driven strictly by atmo-canvas.js single scheduler.

   Signature Moving Celestial & Observatory Phenomena:
     1. Live undulating volumetric Aurora Borealis silk curtains (Hero & Ambient).
     2. Grand Twin-Tailed Great Comet (straight blue ion tail + curved gold dust
        tail + emerald-cyan coma halo) gliding across Hero & full-page sky.
     3. Orbiting Space Station / Satellite Pass with golden solar arrays,
        blinking nav strobe & cinematic mid-pass Iridium Flare.
     4. Fragmenting Fireball Bolide Meteors + regular & twin shooting stars
        with persistent fading ionization smoke trails & ember sparks.
     5. Drifting silver-lined translucent nocturnal cirrus clouds (3D depth).
     6. Warm bioluminescent alpine fireflies weaving along organic figure-8 paths
        above the observatory horizon & lower page margins.
     7. Subtle Observatory Laser Guide Star beam from the refractor telescope
        + traveling starlight pulse tracing along the constellation map.
     8. Shooting stars, Great Comet, satellite passes & starfield stay ACTIVE
        in Lobby, Dashboard, Practice, AND Exam views!
   ========================================================================== */
(function (global) {
  'use strict';

  var TWO_PI = Math.PI * 2;
  var STAR_COLORS = ['#ffffff', '#bfe6ff', '#f7dfaa', '#7ae8c4', '#e4f2fc', '#ebd092'];
  var skyPal = {
    star1: '#ffffff',
    star2: '#bfe6ff',
    star3: '#f7dfaa',
    star4: '#7ae8c4',
    aurora1: '58, 178, 214',
    aurora2: '46, 216, 168',
    meteorTail: '132, 214, 252',
    meteorCore: '#ffffff',
    sig: ''
  };

  function readSkyPalette() {
    if (!document.body || typeof global.getComputedStyle !== 'function') return skyPal;
    var cs = global.getComputedStyle(document.body);
    var s1 = (cs.getPropertyValue('--atmo-sky-star-1') || '').trim() || '#ffffff';
    var s2 = (cs.getPropertyValue('--atmo-sky-star-2') || '').trim() || '#bfe6ff';
    var s3 = (cs.getPropertyValue('--atmo-sky-star-3') || '').trim() || '#f7dfaa';
    var s4 = (cs.getPropertyValue('--atmo-sky-star-4') || '').trim() || '#7ae8c4';
    var a1 = (cs.getPropertyValue('--atmo-sky-aurora-1') || '').trim() || '58, 178, 214';
    var a2 = (cs.getPropertyValue('--atmo-sky-aurora-2') || '').trim() || '46, 216, 168';
    var mt = (cs.getPropertyValue('--atmo-sky-meteor-tail') || '').trim() || '132, 214, 252';
    var mc = (cs.getPropertyValue('--atmo-sky-meteor-core') || '').trim() || '#ffffff';
    var sig = [s1, s2, s3, s4, a1, a2, mt, mc].join('|');
    if (sig !== skyPal.sig) {
      skyPal.star1 = s1;
      skyPal.star2 = s2;
      skyPal.star3 = s3;
      skyPal.star4 = s4;
      skyPal.aurora1 = a1;
      skyPal.aurora2 = a2;
      skyPal.meteorTail = mt;
      skyPal.meteorCore = mc;
      skyPal.sig = sig;
      STAR_COLORS = [s1, '#f4f9fc', s2, s3, s4, '#ebd092'];
      sprites.ready = false;
    }
    return skyPal;
  }

  function makeRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  var rng = makeRng(53281);

  function makeOffscreen(w, h) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  /* ----------------------------------------------------------------------
     PRERENDERED GLOW, COMA, GALACTIC NEBULA, CLOUD & SILK AURORA SPRITES
     ---------------------------------------------------------------------- */
  var sprites = {
    ready: false,
    starIce: null,
    starGold: null,
    starMoon: null,
    starBrass: null,
    fireflyWarm: null,
    fireflyGold: null,
    cometComa: null,
    cometGold: null,
    cometMoon: null,
    nebulaBand: null,
    cloudWisp: null
  };

  function buildStarGlow(size, coreRgba, midRgba, outerRgba) {
    var c = makeOffscreen(size, size);
    var cx = c.getContext('2d');
    var h = size * 0.5;
    var g = cx.createRadialGradient(h, h, 0, h, h, h);
    g.addColorStop(0, coreRgba);
    g.addColorStop(0.22, midRgba);
    g.addColorStop(0.58, outerRgba || 'rgba(116, 174, 224, 0.10)');
    g.addColorStop(1, 'rgba(116, 174, 224, 0)');
    cx.fillStyle = g;
    cx.fillRect(0, 0, size, size);
    return c;
  }

  function buildCometComa(size, innerRgba, midRgba, outerRgba) {
    var c = makeOffscreen(size, size);
    var cx = c.getContext('2d');
    var h = size * 0.5;
    var g = cx.createRadialGradient(h, h, 0, h, h, h);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.16, innerRgba);
    g.addColorStop(0.40, midRgba);
    g.addColorStop(0.72, outerRgba);
    g.addColorStop(1, 'rgba(72, 132, 198, 0)');
    cx.fillStyle = g;
    cx.fillRect(0, 0, size, size);
    return c;
  }

  /* Wispy silver-lined high-altitude nocturnal cirrus cloud */
  function buildNocturnalCloudWisp(w, h) {
    var c = makeOffscreen(w, h);
    var cx = c.getContext('2d');
    var blobs = [
      [0.24, 0.56, 0.24, 0.34, '22, 30, 38', 0.36],
      [0.44, 0.48, 0.30, 0.40, '30, 41, 52', 0.42],
      [0.64, 0.52, 0.26, 0.34, '26, 36, 46', 0.36],
      [0.78, 0.60, 0.18, 0.26, '20, 28, 36', 0.28]
    ];
    for (var i = 0; i < blobs.length; i++) {
      var b = blobs[i];
      cx.save();
      cx.translate(w * b[0], h * b[1]);
      cx.scale(w * b[2], h * b[3]);
      var g = cx.createRadialGradient(0, 0, 0.05, 0, 0, 1);
      g.addColorStop(0, 'rgba(' + b[4] + ', ' + b[5] + ')');
      g.addColorStop(0.65, 'rgba(' + b[4] + ', ' + (b[5] * 0.35).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(' + b[4] + ', 0)');
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(0, 0, 1, 0, TWO_PI);
      cx.fill();
      cx.restore();
    }
    // Delicate silver-moonlit upper rim highlight
    cx.save();
    cx.translate(w * 0.48, h * 0.36);
    cx.scale(w * 0.34, h * 0.14);
    var rg = cx.createRadialGradient(0, 0, 0.04, 0, 0, 1);
    rg.addColorStop(0, 'rgba(206, 234, 255, 0.26)');
    rg.addColorStop(0.60, 'rgba(156, 206, 244, 0.10)');
    rg.addColorStop(1, 'rgba(156, 206, 244, 0)');
    cx.fillStyle = rg;
    cx.beginPath();
    cx.arc(0, 0, 1, 0, TWO_PI);
    cx.fill();
    cx.restore();
    return c;
  }

  function buildNebulaBand(w, h) {
    var c = makeOffscreen(w, h);
    var cx = c.getContext('2d');
    var puffs = [
      [0.18, 0.70, 0.30, 0.32, '30, 58, 92', 0.18],
      [0.38, 0.54, 0.32, 0.30, '42, 108, 146', 0.18],
      [0.56, 0.40, 0.30, 0.28, '50, 148, 176', 0.16],
      [0.74, 0.28, 0.26, 0.26, '44, 186, 156', 0.15],
      [0.88, 0.18, 0.22, 0.22, '124, 194, 228', 0.14],
      [0.48, 0.46, 0.18, 0.16, '188, 230, 248', 0.12]
    ];
    for (var i = 0; i < puffs.length; i++) {
      var pf = puffs[i];
      cx.save();
      cx.translate(w * pf[0], h * pf[1]);
      cx.scale(w * pf[2], h * pf[3]);
      var g = cx.createRadialGradient(0, 0, 0.04, 0, 0, 1);
      g.addColorStop(0, 'rgba(' + pf[4] + ', ' + pf[5] + ')');
      g.addColorStop(0.55, 'rgba(' + pf[4] + ', ' + (pf[5] * 0.42).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(' + pf[4] + ', 0)');
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(0, 0, 1, 0, TWO_PI);
      cx.fill();
      cx.restore();
    }
    return c;
  }

  function ensureSprites() {
    readSkyPalette();
    if (sprites.ready) return;
    sprites.starIce = buildStarGlow(36, 'rgba(255,255,255,0.98)', 'rgba(176,226,255,0.64)', 'rgba(78,166,224,0.16)');
    sprites.starGold = buildStarGlow(36, 'rgba(255,252,238,0.98)', 'rgba(245,216,148,0.58)', 'rgba(196,162,104,0.14)');
    sprites.starMoon = buildStarGlow(36, 'rgba(244,251,255,0.98)', 'rgba(136,204,244,0.62)', 'rgba(64,136,196,0.16)');
    sprites.starBrass = buildStarGlow(36, 'rgba(240,255,250,0.98)', 'rgba(84,226,184,0.54)', 'rgba(46,166,196,0.14)');
    sprites.fireflyWarm = buildStarGlow(32, 'rgba(255,250,218,0.98)', 'rgba(242,207,126,0.58)', 'rgba(196,168,118,0.12)');
    sprites.fireflyGold = buildStarGlow(32, 'rgba(232,255,248,0.96)', 'rgba(92,226,186,0.56)', 'rgba(48,176,206,0.14)');
    sprites.cometComa = buildCometComa(64, 'rgba(238,254,255,0.98)', 'rgba(66,222,190,0.60)', 'rgba(62,148,214,0.20)');
    sprites.cometGold = buildCometComa(52, 'rgba(255,250,232,0.96)', 'rgba(242,208,136,0.56)', 'rgba(116,178,224,0.16)');
    sprites.cometMoon = buildCometComa(52, 'rgba(236,250,255,0.96)', 'rgba(78,216,200,0.56)', 'rgba(68,144,210,0.18)');
    sprites.nebulaBand = buildNebulaBand(320, 140);
    sprites.cloudWisp = buildNocturnalCloudWisp(240, 64);
    sprites.ready = true;
  }

  function refreshPalette() {
    readSkyPalette();
    ensureSprites();
  }

  /* ----------------------------------------------------------------------
     FINE-POINTER MICRO-PARALLAX (DESKTOP ONLY)
     ---------------------------------------------------------------------- */
  var pointer = {
    enabled: false,
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
    bound: false
  };

  function onPointerMove(ev) {
    if (!pointer.enabled) return;
    var vw = Math.max(1, global.innerWidth || 1280);
    var vh = Math.max(1, global.innerHeight || 720);
    pointer.targetX = ((ev.clientX / vw) - 0.5) * 2;
    pointer.targetY = ((ev.clientY / vh) - 0.5) * 2;
  }

  function syncPointerListener(canParallax) {
    pointer.enabled = Boolean(canParallax);
    if (!pointer.enabled) {
      pointer.targetX = 0;
      pointer.targetY = 0;
      return;
    }
    if (!pointer.bound && typeof global.matchMedia === 'function') {
      var mq = global.matchMedia('(pointer: fine) and (hover: hover)');
      if (mq && mq.matches) {
        global.addEventListener('pointermove', onPointerMove, { passive: true });
        pointer.bound = true;
      } else {
        pointer.enabled = false;
      }
    }
  }

  function destroyPointer() {
    if (pointer.bound) {
      global.removeEventListener('pointermove', onPointerMove);
      pointer.bound = false;
    }
    pointer.enabled = false;
    pointer.curX = pointer.curY = pointer.targetX = pointer.targetY = 0;
  }

  /* ----------------------------------------------------------------------
     POOL CREATION (ZERO PER-FRAME ALLOCATIONS)
     ---------------------------------------------------------------------- */
  function createSkyPool(maxStars, maxComets, maxSparks) {
    var i;
    var stars = new Array(maxStars);
    for (i = 0; i < maxStars; i++) {
      stars[i] = {
        x: 0, y: 0, baseX: 0, baseY: 0, r: 0.7, alpha: 0.3,
        phase: 0, speed: 1.0, twinkles: false, twAmp: 0,
        depth: 0.5, tintIdx: 0, color: '#dceeff', mag: 0
      };
    }
    var comets = new Array(maxComets);
    for (i = 0; i < maxComets; i++) {
      comets[i] = {
        active: false, x: 0, y: 0, vx: 0, vy: 0, len: 120, width: 1.6,
        tier: 0, colorMode: 0, life: 0, maxLife: 1.0, sparkAcc: 0,
        splitDone: false, startX: 0, startY: 0
      };
    }
    var sparks = new Array(maxSparks);
    for (i = 0; i < maxSparks; i++) {
      sparks[i] = { active: false, x: 0, y: 0, vx: 0, vy: 0, r: 1.2, life: 0, maxLife: 0.5, gold: false };
    }
    // Persistent fading ionization smoke trails left behind by bolide meteors
    var trails = new Array(4);
    for (i = 0; i < trails.length; i++) {
      trails[i] = { active: false, x1: 0, y1: 0, x2: 0, y2: 0, life: 0, maxLife: 1.5, colorMode: 0 };
    }
    // Bioluminescent Alpine Fireflies weaving near horizon & lower margins
    var fireflies = new Array(16);
    for (i = 0; i < fireflies.length; i++) {
      fireflies[i] = {
        baseX: 0, baseY: 0, x: 0, y: 0,
        ampX: 24, ampY: 12, freqX: 0.5, freqY: 0.7,
        phase: 0, blinkFreq: 1.4, blinkPhase: 0,
        r: 2.0, warm: true, driftX: 4
      };
    }
    // Drifting nocturnal cirrus clouds (Hero only, 3 wisps)
    var clouds = new Array(3);
    for (i = 0; i < clouds.length; i++) {
      clouds[i] = { x: 0, y: 0, w: 260, h: 64, vx: 6, alpha: 0.45 };
    }
    // Orbiting Space Station / Satellite Pass (1 active orbital actor per surface)
    var satellite = {
      active: false,
      x0: 0, y0: 0, x1: 0, y1: 0, arcLift: 34,
      t: 0, duration: 9.5,
      flareAt: 0.48, flareDone: false,
      nextPassSec: 2.4
    };
    // Grand Twin-Tailed Great Comet (1 majestic showcase actor per surface)
    var greatComet = {
      active: false,
      x: 0, y: 0, vx: 0, vy: 0,
      life: 0, maxLife: 6.5,
      scale: 1,
      sparkAcc: 0,
      nextSec: 1.1
    };

    return {
      w: 1280,
      h: 720,
      cStars: 0,
      cComets: 0,
      cSparks: 0,
      cFireflies: 0,
      cClouds: 0,
      stars: stars,
      comets: comets,
      sparks: sparks,
      trails: trails,
      fireflies: fireflies,
      clouds: clouds,
      satellite: satellite,
      greatComet: greatComet,
      constellationIdx: [],
      nextMeteorSec: 0.65,
      nextBolideSec: 4.2,
      startedAtSec: 0
    };
  }

  function placeStar(s, w, h, isHero, isDesktopHero) {
    var u, v;
    var clustered = rng() < 0.44;

    if (isHero) {
      var xMin = isDesktopHero ? 0.36 : 0.02;
      var xSpan = isDesktopHero ? 0.62 : 0.96;
      if (clustered) {
        var t = rng();
        u = xMin + t * xSpan;
        var bandCenter = 0.50 - t * 0.34;
        var spread = ((rng() + rng()) * 0.5 - 0.5) * 0.28;
        v = Math.max(0.03, Math.min(0.62, bandCenter + spread));
      } else {
        u = xMin + rng() * xSpan;
        v = 0.03 + rng() * 0.60;
      }
      s.baseX = w * u;
      s.baseY = h * v;
    } else {
      if (rng() < 0.68) {
        var onLeft = rng() < 0.48;
        s.baseX = onLeft ? (rng() * w * 0.24) : (w * (0.76 + rng() * 0.24));
      } else {
        s.baseX = rng() * w;
      }
      s.baseY = rng() * h;
    }
    s.x = s.baseX;
    s.y = s.baseY;

    var mRoll = rng();
    if (mRoll < 0.72) {
      s.mag = 0;
      s.r = 0.55 + rng() * 0.52;
      s.alpha = (isHero ? 0.30 : 0.24) + rng() * (isHero ? 0.36 : 0.28);
      s.depth = 0.25 + rng() * 0.30;
    } else if (mRoll < 0.92) {
      s.mag = 1;
      s.r = 1.05 + rng() * 0.48;
      s.alpha = (isHero ? 0.64 : 0.48) + rng() * (isHero ? 0.26 : 0.22);
      s.depth = 0.56 + rng() * 0.26;
    } else {
      s.mag = 2;
      s.r = 1.55 + rng() * 0.60;
      s.alpha = (isHero ? 0.88 : 0.66) + rng() * 0.12;
      s.depth = 0.85 + rng() * 0.22;
    }

    s.phase = rng() * TWO_PI;
    s.speed = 1.15 + rng() * 2.15;
    s.twinkles = rng() < 0.64;
    s.twAmp = s.mag === 2 ? 0.46 : (s.mag === 1 ? 0.38 : 0.30);
    s.tintIdx = Math.floor(rng() * STAR_COLORS.length);
    s.color = STAR_COLORS[s.tintIdx];
  }

  function seedFirefly(ff, w, h, isHero, isDesktopHero) {
    if (isDesktopHero) {
      ff.baseX = w * (0.42 + rng() * 0.55);
      ff.baseY = h * (0.52 + rng() * 0.36);
    } else if (isHero) {
      ff.baseX = w * (0.06 + rng() * 0.88);
      ff.baseY = h * (0.50 + rng() * 0.38);
    } else {
      // Page ambient: drift warmly along outer left/right margins and lower band
      ff.baseX = rng() < 0.5 ? (rng() * w * 0.20) : (w * (0.80 + rng() * 0.20));
      ff.baseY = h * (0.28 + rng() * 0.68);
    }
    ff.x = ff.baseX;
    ff.y = ff.baseY;
    ff.ampX = (isHero ? 26 : 32) + rng() * 26;
    ff.ampY = (isHero ? 12 : 18) + rng() * 14;
    ff.freqX = 0.36 + rng() * 0.42;
    ff.freqY = 0.52 + rng() * 0.54;
    ff.phase = rng() * TWO_PI;
    ff.blinkFreq = 1.2 + rng() * 1.6;
    ff.blinkPhase = rng() * TWO_PI;
    ff.r = (isHero ? 2.0 : 1.8) + rng() * 1.4;
    ff.warm = rng() < 0.72;
    ff.driftX = (rng() < 0.5 ? -1 : 1) * (3 + rng() * 5);
  }

  function seedClouds(pool, isDesktopHero) {
    var w = pool.w;
    var h = pool.h;
    var xBase = isDesktopHero ? w * 0.40 : 0;
    var span = isDesktopHero ? w * 0.62 : w;
    for (var i = 0; i < pool.clouds.length; i++) {
      var cl = pool.clouds[i];
      cl.w = (isDesktopHero ? 240 : 210) + i * 55;
      cl.h = 54 + i * 12;
      cl.x = xBase + (i / pool.clouds.length) * span + rng() * 60;
      cl.y = h * (0.14 + i * 0.13);
      cl.vx = (i === 1 ? -6.5 : 5.2 + i * 2.1);
      cl.alpha = 0.42 + i * 0.10;
    }
  }

  function configure(pool, w, h, starCount, cometCount, sparkCount, isHero, isDesktop, elapsedSec) {
    ensureSprites();
    pool.w = Math.max(1, w);
    pool.h = Math.max(1, h);
    pool.cStars = Math.min(pool.stars.length, Math.max(0, Math.round(starCount)));
    pool.cComets = Math.min(pool.comets.length, Math.max(0, Math.round(cometCount)));
    pool.cSparks = Math.min(pool.sparks.length, Math.max(0, Math.round(sparkCount)));
    pool.cFireflies = isHero ? 14 : 10;
    pool.cClouds = isHero ? 3 : 0;

    var isDesktopHero = Boolean(isHero && isDesktop);
    var i;
    for (i = 0; i < pool.cStars; i++) {
      placeStar(pool.stars[i], pool.w, pool.h, isHero, isDesktopHero);
    }
    for (i = 0; i < pool.cFireflies; i++) {
      seedFirefly(pool.fireflies[i], pool.w, pool.h, isHero, isDesktopHero);
    }
    if (isHero) seedClouds(pool, isDesktopHero);

    for (i = 0; i < pool.comets.length; i++) pool.comets[i].active = false;
    for (i = 0; i < pool.sparks.length; i++) pool.sparks[i].active = false;
    for (i = 0; i < pool.trails.length; i++) pool.trails[i].active = false;
    pool.satellite.active = false;
    pool.greatComet.active = false;

    // Build a graceful 5-star constellation chain in Hero sky
    pool.constellationIdx.length = 0;
    if (isHero && pool.cStars >= 12) {
      var bright = [];
      for (i = 0; i < pool.cStars; i++) {
        var st = pool.stars[i];
        if (st.mag >= 1 && st.baseY < pool.h * 0.44 && st.baseX > pool.w * (isDesktopHero ? 0.48 : 0.14)) {
          bright.push({ idx: i, x: st.baseX });
        }
      }
      bright.sort(function (a, b) { return a.x - b.x; });
      for (i = 0; i < Math.min(5, bright.length); i++) {
        pool.constellationIdx.push(bright[i].idx);
      }
    }

    var now = typeof elapsedSec === 'number' ? elapsedSec : 0;
    pool.startedAtSec = now;
    // Immediate impressive celestial motion within first 1-3 seconds!
    pool.nextMeteorSec = now + (isHero ? 0.55 : 1.0);
    pool.nextBolideSec = now + (isHero ? 3.2 : 5.2);
    pool.greatComet.nextSec = now + (isHero ? 0.9 : 2.6);
    pool.satellite.nextPassSec = now + (isHero ? 1.8 : 4.2);
  }

  /* ----------------------------------------------------------------------
     LAUNCHERS: SHOOTING STARS, BOLIDES, GREAT COMET & ORBITING SATELLITE
     ---------------------------------------------------------------------- */
  function launchMeteor(pool, tier, isHero, isDesktopHero, isStudy) {
    var i, m = null;
    for (i = 0; i < pool.cComets; i++) {
      if (!pool.comets[i].active) { m = pool.comets[i]; break; }
    }
    if (!m) return;

    var w = pool.w;
    var h = pool.h;
    var angle = (140 + rng() * 20) * (Math.PI / 180);
    var speed;

    if (tier === 0) {
      speed = 540 + rng() * 190;
      m.len = isHero ? (82 + rng() * 54) : (96 + rng() * 64);
      m.width = 1.45;
      m.maxLife = 0.65 + rng() * 0.34;
    } else if (tier === 1) {
      speed = 430 + rng() * 150;
      m.len = isHero ? (138 + rng() * 70) : (158 + rng() * 82);
      m.width = 2.1;
      m.maxLife = 0.90 + rng() * 0.42;
    } else {
      // Tier 2: Fragmenting Fireball Bolide!
      speed = isHero ? (350 + rng() * 90) : (390 + rng() * 110);
      m.len = isHero ? (185 + rng() * 75) : (215 + rng() * 85);
      m.width = 2.9;
      m.maxLife = 1.15 + rng() * 0.38;
    }

    m.tier = tier;
    var cRoll = rng();
    m.colorMode = tier === 2 ? (rng() < 0.55 ? 2 : 1) : (cRoll < 0.46 ? 0 : (cRoll < 0.78 ? 1 : 2));
    m.vx = Math.cos(angle) * speed;
    m.vy = Math.sin(angle) * speed;

    if (isDesktopHero) {
      m.x = w * (0.58 + rng() * 0.40);
      m.y = h * (0.03 + rng() * 0.24);
    } else if (isHero) {
      m.x = w * (0.34 + rng() * 0.64);
      m.y = h * (0.03 + rng() * 0.26);
    } else if (isStudy) {
      var sideRoll = rng();
      if (sideRoll < 0.55) {
        m.x = w * (0.74 + rng() * 0.26);
        m.y = h * (0.02 + rng() * 0.38);
      } else if (sideRoll < 0.82) {
        m.x = w * (0.28 + rng() * 0.46);
        m.y = h * (0.01 + rng() * 0.14);
      } else {
        m.x = w * (0.14 + rng() * 0.16);
        m.y = h * (0.04 + rng() * 0.32);
      }
    } else {
      m.x = w * (rng() < 0.68 ? (0.68 + rng() * 0.32) : (0.20 + rng() * 0.35));
      m.y = h * (0.02 + rng() * 0.28);
    }
    m.startX = m.x;
    m.startY = m.y;
    m.life = 0;
    m.sparkAcc = 0;
    m.splitDone = false;
    m.active = true;
  }

  function spawnFragment(pool, parent) {
    for (var i = 0; i < pool.cComets; i++) {
      var f = pool.comets[i];
      if (f.active) continue;
      f.active = true;
      f.tier = 0;
      f.colorMode = parent.colorMode;
      f.x = parent.x;
      f.y = parent.y;
      f.startX = parent.x;
      f.startY = parent.y;
      var defl = (rng() < 0.5 ? -1 : 1) * (0.10 + rng() * 0.14);
      var c = Math.cos(defl), s = Math.sin(defl);
      f.vx = (parent.vx * c - parent.vy * s) * 0.78;
      f.vy = (parent.vx * s + parent.vy * c) * 0.78;
      f.len = 48 + rng() * 34;
      f.width = 1.3;
      f.life = 0;
      f.maxLife = 0.42 + rng() * 0.24;
      f.sparkAcc = 0;
      f.splitDone = true;
      return;
    }
  }

  function spawnIonizationTrail(pool, m) {
    for (var i = 0; i < pool.trails.length; i++) {
      var tr = pool.trails[i];
      if (tr.active) continue;
      tr.active = true;
      tr.x1 = m.startX;
      tr.y1 = m.startY;
      tr.x2 = m.x;
      tr.y2 = m.y;
      tr.life = 0;
      tr.maxLife = 1.45;
      tr.colorMode = m.colorMode;
      return;
    }
  }

  function spawnSpark(pool, x, y, mvx, mvy, isGold) {
    for (var i = 0; i < pool.cSparks; i++) {
      var sp = pool.sparks[i];
      if (sp.active) continue;
      sp.active = true;
      sp.x = x + (rng() - 0.5) * 4;
      sp.y = y + (rng() - 0.5) * 4;
      sp.vx = -mvx * (0.04 + rng() * 0.08) + (rng() - 0.5) * 28;
      sp.vy = -mvy * (0.04 + rng() * 0.08) + (rng() - 0.5) * 28;
      sp.r = 1.0 + rng() * 1.4;
      sp.life = 0;
      sp.maxLife = 0.38 + rng() * 0.34;
      sp.gold = Boolean(isGold);
      return;
    }
  }

  function launchGreatComet(pool, isHero, isDesktopHero) {
    var gc = pool.greatComet;
    var w = pool.w;
    var h = pool.h;
    gc.active = true;
    gc.life = 0;
    gc.sparkAcc = 0;
    if (isDesktopHero) {
      gc.x = w * 0.96;
      gc.y = h * (0.10 + rng() * 0.14);
      gc.vx = -(w * 0.52) / 7.2;
      gc.vy = (h * 0.24) / 7.2;
      gc.maxLife = 7.2;
      gc.scale = 1.0;
    } else if (isHero) {
      gc.x = w * 0.96;
      gc.y = h * (0.12 + rng() * 0.14);
      gc.vx = -(w * 0.84) / 7.2;
      gc.vy = (h * 0.24) / 7.2;
      gc.maxLife = 7.2;
      gc.scale = 0.88;
    } else {
      gc.x = w * 0.98;
      gc.y = h * (0.06 + rng() * 0.16);
      gc.vx = -(w * 0.42) / 8.0;
      gc.vy = (h * 0.18) / 8.0;
      gc.maxLife = 8.0;
      gc.scale = 0.92;
    }
  }

  function launchSatellite(pool, isHero, isDesktopHero) {
    var sat = pool.satellite;
    var w = pool.w;
    var h = pool.h;
    var leftToRight = rng() < 0.65;
    sat.active = true;
    sat.t = 0;
    sat.duration = isHero ? (8.5 + rng() * 3.0) : (10.5 + rng() * 3.5);
    sat.flareAt = 0.38 + rng() * 0.24;
    sat.flareDone = false;

    if (isDesktopHero) {
      sat.x0 = leftToRight ? w * 0.40 : w * 0.99;
      sat.x1 = leftToRight ? w * 0.99 : w * 0.40;
      sat.y0 = h * (0.28 + rng() * 0.12);
      sat.y1 = h * (0.12 + rng() * 0.14);
      sat.arcLift = 32 + rng() * 18;
    } else if (isHero) {
      sat.x0 = leftToRight ? w * 0.04 : w * 0.96;
      sat.x1 = leftToRight ? w * 0.96 : w * 0.04;
      sat.y0 = h * (0.28 + rng() * 0.14);
      sat.y1 = h * (0.12 + rng() * 0.14);
      sat.arcLift = 28 + rng() * 16;
    } else {
      sat.x0 = leftToRight ? w * 0.02 : w * 0.98;
      sat.x1 = leftToRight ? w * 0.98 : w * 0.02;
      sat.y0 = h * (0.16 + rng() * 0.12);
      sat.y1 = h * (0.06 + rng() * 0.12);
      sat.arcLift = 48 + rng() * 24;
    }
  }

  /* ----------------------------------------------------------------------
     RENDERING: LIVING AURORA, CLOUDS, LASER BEAM, GREAT COMET, SATELLITE,
     FIREFLIES, BOLIDES & IONIZATION TRAILS
     ---------------------------------------------------------------------- */
  /* Volumetric Feathered Aurora Curtain Renderer:
     - Strictly borderless multi-layered filled smooth polygons (ZERO ctx.stroke(),
       ZERO discrete fillRect bars, ZERO sliced drawImage).
     - Fine curve sampling (<= 3.2px step) on low-frequency waves (1.0-1.35 cycles)
       with slow phase drift so each ribbon drapes like natural atmospheric silk.
     - Diffused soft foot (6-8px downward) + tall feathered ascent (45-65px upward),
       continuous moonlight azure -> twilight sapphire -> midnight-indigo gradient
       with subtle warm antique starlight shimmer, tapering seamlessly to alpha 0. */
  var VOLUMETRIC_SHELLS_PRIMARY = [
    { d: 1.15, u: 1.18, rgb: '32, 92, 138',   a: 0.074, fp: 0.0 },
    { d: 0.94, u: 0.92, rgb: '44, 132, 178',  a: 0.096, fp: 0.45 },
    { d: 0.74, u: 0.68, rgb: '54, 176, 214',  a: 0.118, fp: 0.90 },
    { d: 0.56, u: 0.46, rgb: '46, 206, 186',  a: 0.128, fp: 1.35 },
    { d: 0.40, u: 0.28, rgb: '42, 224, 168',  a: 0.124, fp: 1.80 },
    { d: 0.26, u: 0.16, rgb: '116, 242, 206', a: 0.096, fp: 2.25 },
    { d: 0.14, u: 0.08, rgb: '198, 250, 236', a: 0.068, fp: 2.65 },
    { d: 1.06, u: 0.50, rgb: '54, 176, 214',  a: 0.048, fp: 3.10 }
  ];

  var VOLUMETRIC_SHELLS_UPPER = [
    { d: 1.12, u: 1.18, rgb: '28, 84, 130',   a: 0.070, fp: 0.30 },
    { d: 0.88, u: 0.90, rgb: '46, 128, 176',  a: 0.092, fp: 0.75 },
    { d: 0.68, u: 0.64, rgb: '62, 172, 214',  a: 0.106, fp: 1.20 },
    { d: 0.50, u: 0.40, rgb: '52, 204, 188',  a: 0.106, fp: 1.65 },
    { d: 0.34, u: 0.23, rgb: '64, 222, 174',  a: 0.090, fp: 2.10 },
    { d: 0.20, u: 0.11, rgb: '156, 244, 220', a: 0.064, fp: 2.50 },
    { d: 1.02, u: 0.46, rgb: '44, 132, 178',  a: 0.040, fp: 2.95 }
  ];

  // Reusable scratch buffers for zero per-frame garbage pressure
  var _aurBufCap = 0;
  var _aurXs = null;
  var _aurYs = null;
  var _aurUps = null;
  var _aurDns = null;
  var _aurBotY = null;
  var _aurTopY = null;

  function ensureAuroraBuffers(n) {
    if (n <= _aurBufCap) return;
    _aurBufCap = n;
    _aurXs = new Float32Array(n);
    _aurYs = new Float32Array(n);
    _aurUps = new Float32Array(n);
    _aurDns = new Float32Array(n);
    _aurBotY = new Float32Array(n);
    _aurTopY = new Float32Array(n);
  }

  function traceSmoothClosedRibbon(ctx, xs, botY, topY, n) {
    ctx.beginPath();
    ctx.moveTo(xs[0], botY[0]);
    for (var k = 1; k < n - 1; k++) {
      ctx.quadraticCurveTo(xs[k], botY[k], (xs[k] + xs[k + 1]) * 0.5, (botY[k] + botY[k + 1]) * 0.5);
    }
    ctx.lineTo(xs[n - 1], botY[n - 1]);
    ctx.lineTo(xs[n - 1], topY[n - 1]);
    for (var r = n - 2; r >= 1; r--) {
      ctx.quadraticCurveTo(xs[r], topY[r], (xs[r] + xs[r - 1]) * 0.5, (topY[r] + topY[r - 1]) * 0.5);
    }
    ctx.lineTo(xs[0], topY[0]);
    ctx.closePath();
  }

  function drawSmoothAuroraRibbon(ctx, x0, yCenter, spanW, hUpBase, hDownBase, elapsedSec, cfg) {
    // Fine sampling <= 3.2px along the ribbon length
    var steps = Math.max(88, Math.min(280, Math.ceil(spanW / 3.2)));
    var n = steps + 1;
    ensureAuroraBuffers(n);

    var slope = cfg.slope || 0;
    var amp1 = cfg.amp1 || 18;
    var amp2 = cfg.amp2 || 4.5;
    // Low-frequency waves: 1.0 - 1.35 gentle cycles over full span, very slow phase drift
    var cycles1 = cfg.cycles1 || 1.15;
    var cycles2 = cfg.cycles2 || 2.05;
    var speed1 = cfg.speed1 || 0.11;
    var speed2 = cfg.speed2 || 0.07;
    var phase = cfg.phase || 0;
    var baseAlpha = cfg.alpha || 0.72;
    var shells = cfg.upper ? VOLUMETRIC_SHELLS_UPPER : VOLUMETRIC_SHELLS_PRIMARY;
    var breath = 0.90 + 0.10 * Math.sin(elapsedSec * (cfg.breathSpeed || 0.22) + phase);
    var alpha = baseAlpha * breath;

    var i, u, s, smoothEnv, fold, x, y;
    for (i = 0; i < n; i++) {
      u = i / steps;
      s = Math.sin(u * Math.PI);
      smoothEnv = s * s * (3 - 2 * s);
      x = x0 + u * spanW;
      y = yCenter
        + (0.5 - u) * slope
        + Math.sin(u * TWO_PI * cycles1 - elapsedSec * speed1 + phase) * amp1 * (0.45 + 0.55 * s)
        + Math.sin(u * TWO_PI * cycles2 + elapsedSec * speed2 + phase * 1.6) * amp2 * smoothEnv;

      // Gentle silk curtain swell along the arc; tapers cleanly to 0 at both tips
      fold = 0.72 + 0.28 * Math.sin(u * TWO_PI * 1.45 - elapsedSec * (speed1 * 1.35) + phase * 0.7);
      _aurXs[i] = x;
      _aurYs[i] = y;
      _aurUps[i] = hUpBase * fold * (0.14 + 0.86 * smoothEnv);
      _aurDns[i] = hDownBase * (0.20 + 0.80 * smoothEnv);
    }

    ctx.save();
    for (var si = 0; si < shells.length; si++) {
      var sh = shells[si];
      var dMul = sh.d;
      var uMul = sh.u;
      var fp = sh.fp;

      for (i = 0; i < n; i++) {
        u = i / steps;
        // Subtle per-shell undulating upper silhouette for organic volumetric silk folds
        var uSwell = 0.90 + 0.10 * Math.sin(u * TWO_PI * 2.1 - elapsedSec * (speed1 * 1.6) + phase + fp);
        _aurBotY[i] = _aurYs[i] + _aurDns[i] * dMul;
        _aurTopY[i] = _aurYs[i] - _aurUps[i] * uMul * uSwell;
      }

      // Horizontal gradient guarantees smooth fade to 0 at both ends + gentle longitudinal shimmer
      var hg = ctx.createLinearGradient(x0, 0, x0 + spanW, 0);
      var la = alpha * sh.a;
      var m1 = 0.78 + 0.22 * Math.sin(elapsedSec * 0.18 + phase + fp);
      var m2 = 0.82 + 0.18 * Math.cos(elapsedSec * 0.15 + phase * 1.3 + fp);
      var m3 = 0.78 + 0.22 * Math.sin(elapsedSec * 0.20 + phase * 0.7 + fp + 1.5);
      hg.addColorStop(0.00, 'rgba(' + sh.rgb + ', 0)');
      hg.addColorStop(0.10, 'rgba(' + sh.rgb + ', ' + (la * 0.34 * m1).toFixed(4) + ')');
      hg.addColorStop(0.26, 'rgba(' + sh.rgb + ', ' + (la * 0.88 * m1).toFixed(4) + ')');
      hg.addColorStop(0.48, 'rgba(' + sh.rgb + ', ' + (la * 1.00 * m2).toFixed(4) + ')');
      hg.addColorStop(0.72, 'rgba(' + sh.rgb + ', ' + (la * 0.86 * m3).toFixed(4) + ')');
      hg.addColorStop(0.90, 'rgba(' + sh.rgb + ', ' + (la * 0.30 * m3).toFixed(4) + ')');
      hg.addColorStop(1.00, 'rgba(' + sh.rgb + ', 0)');

      traceSmoothClosedRibbon(ctx, _aurXs, _aurBotY, _aurTopY, n);
      ctx.fillStyle = hg;
      ctx.fill();
    }
    ctx.restore();
  }

  function drawAuroraAndAirglow(ctx, w, h, elapsedSec, isHero, isDesktopHero, isStudy, px, py) {
    if (isHero) {
      var xBase = isDesktopHero ? (w * 0.34) : -w * 0.04;
      var spanW = isDesktopHero ? (w * 0.70) : (w * 1.08);

      // Soft Arctic Emerald -> Cyan horizon airglow
      var hg = ctx.createLinearGradient(0, h * 0.44, 0, h * 0.80);
      hg.addColorStop(0, 'rgba(8, 14, 22, 0)');
      hg.addColorStop(0.50, 'rgba(' + skyPal.aurora2 + ', 0.042)');
      hg.addColorStop(0.76, 'rgba(' + skyPal.aurora1 + ', 0.056)');
      hg.addColorStop(0.92, 'rgba(176, 226, 248, 0.032)');
      hg.addColorStop(1, 'rgba(6, 10, 15, 0.01)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = hg;
      ctx.fillRect(xBase - w * 0.04, h * 0.44, spanW + w * 0.08, h * 0.36);

      if (sprites.nebulaBand) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = 0.48 + 0.05 * Math.sin(elapsedSec * 0.22);
        ctx.translate(xBase + spanW * 0.02 + px * 0.24, h * 0.02 + py * 0.24);
        ctx.drawImage(sprites.nebulaBand, 0, 0, spanW * 0.98, h * 0.60);
        ctx.restore();
      }

      // Strictly 2 thin, long, smoothly undulating volumetric aurora ribbons (~85-90% width)
      var aurX = isDesktopHero ? (w * 0.11) : (-w * 0.04);
      var aurW = isDesktopHero ? (w * 0.87) : (w * 1.08);
      var hUp1 = Math.max(46, Math.min(58, h * 0.155));
      var hUp2 = Math.max(54, Math.min(68, h * 0.188));
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      // Ribbon 1 (upper arctic blue -> night violet silk ribbon)
      drawSmoothAuroraRibbon(ctx, aurX + aurW * 0.02 + px * 0.20, h * 0.26 + py * 0.12, aurW * 0.96, hUp1, 7.0, elapsedSec, {
        slope: h * 0.13, amp1: h * 0.046, amp2: h * 0.011,
        cycles1: 1.08, cycles2: 1.95, speed1: 0.09, speed2: 0.06, phase: 2.15,
        alpha: 0.80, upper: true, breathSpeed: 0.20
      });
      // Ribbon 2 (lower-mid bright emerald -> arctic blue -> violet ribbon)
      drawSmoothAuroraRibbon(ctx, aurX - aurW * 0.02 + px * 0.38, h * 0.46 + py * 0.20, aurW * 1.02, hUp2, 8.2, elapsedSec, {
        slope: h * 0.16, amp1: h * 0.054, amp2: h * 0.013,
        cycles1: 1.22, cycles2: 2.10, speed1: 0.12, speed2: 0.08, phase: 0.55,
        alpha: 0.94, upper: false, breathSpeed: 0.24
      });
      ctx.restore();
      return;
    }

    // Full-page upper-sky (top 1/4 of screen, 110% width): strictly 2 long, thin volumetric ribbons
    var studyMul = isStudy ? 0.32 : 1.0;
    var bgUp1 = Math.max(46, Math.min(54, h * 0.070));
    var bgUp2 = Math.max(54, Math.min(64, h * 0.086));
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    drawSmoothAuroraRibbon(ctx, -w * 0.05, h * 0.11, w * 1.10, bgUp1, 6.4, elapsedSec, {
      slope: h * 0.036, amp1: 14, amp2: 3.5,
      cycles1: 1.05, cycles2: 1.90, speed1: 0.08, speed2: 0.05, phase: 2.05,
      alpha: 0.22 * studyMul, upper: true, breathSpeed: 0.18
    });
    drawSmoothAuroraRibbon(ctx, -w * 0.05, h * 0.205, w * 1.10, bgUp2, 7.6, elapsedSec, {
      slope: h * 0.048, amp1: 18, amp2: 4.5,
      cycles1: 1.24, cycles2: 2.08, speed1: 0.11, speed2: 0.07, phase: 0.62,
      alpha: 0.28 * studyMul, upper: false, breathSpeed: 0.22
    });
    ctx.restore();
  }

  /* Subtle Observatory Laser Guide Star beam from refractor telescope aperture */
  function drawTelescopeGuideBeam(ctx, w, h, elapsedSec, isDesktopHero) {
    if (!isDesktopHero) return;
    // Aligned to telescope aperture in Dark SVG (baseX=978, tube points up-left at 28 deg)
    var ox = w * 0.728;
    var oy = h * 0.565;
    var sweep = Math.sin(elapsedSec * 0.28) * 0.028;
    var ang = (-152 * Math.PI / 180) + sweep;
    var len = w * 0.34;
    var ex = ox + Math.cos(ang) * len;
    var ey = oy + Math.sin(ang) * len;
    var breath = 0.22 + 0.12 * Math.sin(elapsedSec * 0.85);

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    // Soft volumetric outer cone
    var perpX = -Math.sin(ang);
    var perpY = Math.cos(ang);
    var coneGrad = ctx.createLinearGradient(ox, oy, ex, ey);
    coneGrad.addColorStop(0, 'rgba(247, 223, 164, ' + (breath * 0.28).toFixed(3) + ')');
    coneGrad.addColorStop(0.26, 'rgba(148, 206, 250, ' + (breath * 0.24).toFixed(3) + ')');
    coneGrad.addColorStop(1, 'rgba(110, 174, 240, 0)');
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(ox + perpX * 2.2, oy + perpY * 2.2);
    ctx.lineTo(ex + perpX * 22, ey + perpY * 22);
    ctx.lineTo(ex - perpX * 22, ey - perpY * 22);
    ctx.lineTo(ox - perpX * 2.2, oy - perpY * 2.2);
    ctx.closePath();
    ctx.fill();

    // Fine moonlight blue-silver laser guide ray core
    var rayGrad = ctx.createLinearGradient(ox, oy, ex, ey);
    rayGrad.addColorStop(0, 'rgba(232, 246, 255, ' + (breath * 0.72).toFixed(3) + ')');
    rayGrad.addColorStop(0.55, 'rgba(148, 204, 252, ' + (breath * 0.34).toFixed(3) + ')');
    rayGrad.addColorStop(1, 'rgba(148, 204, 252, 0)');
    ctx.strokeStyle = rayGrad;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.restore();
  }

  /* Grand Twin-Tailed Great Comet (Ion Tail + Curved Dust Tail + Emerald Coma) */
  function drawGreatComet(ctx, gc, dt, pool, isHero, isStudy) {
    if (!gc.active) return;
    gc.life += dt;
    gc.x += gc.vx * dt;
    gc.y += gc.vy * dt;
    if (gc.life >= gc.maxLife) {
      gc.active = false;
      return;
    }

    var prog = gc.life / gc.maxLife;
    var env = prog < 0.14 ? (prog / 0.14) : (prog > 0.78 ? (1 - prog) / 0.22 : 1);
    var alpha = Math.max(0, env) * (isHero ? 0.96 : (isStudy ? 0.76 : 0.86));
    var spd = Math.hypot(gc.vx, gc.vy) || 1;
    var ux = gc.vx / spd;
    var uy = gc.vy / spd;
    var px = -uy;
    var py = ux;
    var sc = gc.scale;

    gc.sparkAcc += dt;
    if (gc.sparkAcc >= 0.055) {
      gc.sparkAcc = 0;
      spawnSpark(pool, gc.x, gc.y, gc.vx * 2.4, gc.vy * 2.4, true);
    }

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // 1. Curved warm golden-ivory Dust Tail (sweeping softly upward behind trajectory)
    var dustLen = (isHero ? 195 : 225) * sc;
    var dustEndX = gc.x - ux * dustLen - px * (26 * sc);
    var dustEndY = gc.y - uy * dustLen - py * (26 * sc);
    var dustCtrlX = gc.x - ux * (dustLen * 0.48) - px * (8 * sc);
    var dustCtrlY = gc.y - uy * (dustLen * 0.48) - py * (8 * sc);
    var fan = 20 * sc;

    var dustGrad = ctx.createLinearGradient(dustEndX, dustEndY, gc.x, gc.y);
    dustGrad.addColorStop(0, 'rgba(244, 194, 108, 0)');
    dustGrad.addColorStop(0.45, 'rgba(248, 214, 146, 0.24)');
    dustGrad.addColorStop(0.84, 'rgba(255, 242, 206, 0.62)');
    dustGrad.addColorStop(1, 'rgba(255, 255, 248, 0.95)');

    ctx.globalAlpha = alpha;
    ctx.fillStyle = dustGrad;
    ctx.beginPath();
    ctx.moveTo(gc.x + px * 3.5, gc.y + py * 3.5);
    ctx.quadraticCurveTo(dustCtrlX + px * (fan * 0.55), dustCtrlY + py * (fan * 0.55), dustEndX + px * fan, dustEndY + py * fan);
    ctx.lineTo(dustEndX - px * (fan * 0.55), dustEndY - py * (fan * 0.55));
    ctx.quadraticCurveTo(dustCtrlX - px * (fan * 0.35), dustCtrlY - py * (fan * 0.35), gc.x - px * 3.5, gc.y - py * 3.5);
    ctx.closePath();
    ctx.fill();

    // 2. Straight electric-cyan/blue Ion Tail (solar-wind vector, slightly offset angle)
    var ionLen = (isHero ? 240 : 275) * sc;
    var ionEndX = gc.x - ux * ionLen + px * (16 * sc);
    var ionEndY = gc.y - uy * ionLen + py * (16 * sc);
    var ionGrad = ctx.createLinearGradient(ionEndX, ionEndY, gc.x, gc.y);
    ionGrad.addColorStop(0, 'rgba(72, 182, 255, 0)');
    ionGrad.addColorStop(0.42, 'rgba(92, 212, 255, 0.36)');
    ionGrad.addColorStop(0.82, 'rgba(182, 244, 255, 0.78)');
    ionGrad.addColorStop(1, 'rgba(255, 255, 255, 1)');

    ctx.strokeStyle = ionGrad;
    ctx.lineWidth = 3.2 * sc;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ionEndX, ionEndY);
    ctx.lineTo(gc.x, gc.y);
    ctx.stroke();

    // Inner bright ion filament
    ctx.strokeStyle = ionGrad;
    ctx.lineWidth = 1.4 * sc;
    ctx.beginPath();
    ctx.moveTo(ionEndX, ionEndY);
    ctx.lineTo(gc.x, gc.y);
    ctx.stroke();

    // 3. Multi-layered Emerald-Cyan Coma Halo + Incandescent Nucleus
    var cSz = (isHero ? 44 : 50) * sc;
    ctx.drawImage(sprites.cometComa, gc.x - cSz * 0.5, gc.y - cSz * 0.5, cSz, cSz);
    ctx.restore();
  }

  /* Orbiting Space Station / Satellite Pass with Solar Wings & Iridium Flare */
  function drawSatellitePass(ctx, sat, dt, elapsedSec, isHero, isStudy) {
    if (!sat.active) return;
    sat.t += dt;
    if (sat.t >= sat.duration) {
      sat.active = false;
      return;
    }
    var u = sat.t / sat.duration;
    var env = u < 0.12 ? (u / 0.12) : (u > 0.88 ? (1 - u) / 0.12 : 1);
    var alpha = Math.max(0, env) * (isHero ? 0.94 : (isStudy ? 0.78 : 0.86));

    // Quadratic orbital arc across the sky
    var x = sat.x0 + (sat.x1 - sat.x0) * u;
    var y = sat.y0 + (sat.y1 - sat.y0) * u - Math.sin(u * Math.PI) * sat.arcLift;

    // Previous point for heading angle and gossamer orbital wake
    var uPrev = Math.max(0, u - 0.045);
    var xPrev = sat.x0 + (sat.x1 - sat.x0) * uPrev;
    var yPrev = sat.y0 + (sat.y1 - sat.y0) * uPrev - Math.sin(uPrev * Math.PI) * sat.arcLift;
    var ang = Math.atan2(y - yPrev, x - xPrev);

    ctx.save();
    // Faint orbital wake trail
    var wakeGrad = ctx.createLinearGradient(xPrev, yPrev, x, y);
    wakeGrad.addColorStop(0, 'rgba(164, 224, 255, 0)');
    wakeGrad.addColorStop(1, 'rgba(218, 244, 255, 0.34)');
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = wakeGrad;
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(xPrev, yPrev);
    ctx.lineTo(x, y);
    ctx.stroke();

    // Tiny recognizable orbital station / satellite silhouette (golden solar wings + core)
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.fillStyle = '#f2cf7e';
    ctx.globalAlpha = alpha * 0.92;
    ctx.fillRect(-1.8, -5.8, 3.6, 3.8);
    ctx.fillRect(-1.8, 2.0, 3.6, 3.8);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-3.0, -1.1, 6.0, 2.2);
    // Subtle blinking cyan/red navigation strobe
    var strobe = Math.sin(elapsedSec * 7.5) > 0.35;
    if (strobe) {
      ctx.fillStyle = '#7bf5ff';
      ctx.beginPath();
      ctx.arc(3.2, 0, 1.2, 0, TWO_PI);
      ctx.fill();
    }
    ctx.restore();

    // Cinematic Iridium Flare bloom when solar panels catch sunlight near apex!
    var distFlare = Math.abs(u - sat.flareAt);
    if (distFlare < 0.095) {
      var fInt = Math.pow(1 - distFlare / 0.095, 2);
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      var fSz = 18 + fInt * 36;
      ctx.globalAlpha = alpha * fInt * 0.96;
      ctx.drawImage(sprites.starGold, x - fSz * 0.5, y - fSz * 0.5, fSz, fSz);
      ctx.strokeStyle = '#fff9e6';
      ctx.lineWidth = 1.25;
      var arm = 6 + fInt * 22;
      ctx.beginPath();
      ctx.moveTo(x - arm, y); ctx.lineTo(x + arm, y);
      ctx.moveTo(x, y - arm); ctx.lineTo(x, y + arm);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawStarFlare(ctx, x, y, r, color, glowImg, alpha, pulse) {
    if (glowImg) {
      var gs = r * (10.5 + pulse * 2.2);
      ctx.globalAlpha = alpha * 0.66;
      ctx.drawImage(glowImg, x - gs * 0.5, y - gs * 0.5, gs, gs);
    }
    ctx.globalAlpha = alpha * 0.90;
    ctx.strokeStyle = color;
    ctx.lineWidth = 0.9;
    var arm = r * (3.2 + pulse * 0.9);
    ctx.beginPath();
    ctx.moveTo(x - arm, y); ctx.lineTo(x + arm, y);
    ctx.moveTo(x, y - arm); ctx.lineTo(x, y + arm);
    ctx.stroke();

    ctx.globalAlpha = alpha * 0.42;
    var dArm = arm * 0.48;
    ctx.beginPath();
    ctx.moveTo(x - dArm, y - dArm); ctx.lineTo(x + dArm, y + dArm);
    ctx.moveTo(x - dArm, y + dArm); ctx.lineTo(x + dArm, y - dArm);
    ctx.stroke();

    // Curved 4-point diamond star core (recycled from Xmas aurora stars: #C4DDF4 / #F2CF7E)
    var outerR = r * (2.3 + pulse * 0.45);
    var innerR = outerR * 0.28;
    ctx.globalAlpha = alpha * 0.94;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - outerR);
    ctx.quadraticCurveTo(x + innerR * 0.45, y - innerR * 0.45, x + outerR, y);
    ctx.quadraticCurveTo(x + innerR * 0.45, y + innerR * 0.45, x, y + outerR);
    ctx.quadraticCurveTo(x - innerR * 0.45, y + innerR * 0.45, x - outerR, y);
    ctx.quadraticCurveTo(x - innerR * 0.45, y - innerR * 0.45, x, y - outerR);
    ctx.closePath();
    ctx.fill();

    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0.95, r * 0.65), 0, TWO_PI);
    ctx.fill();
  }

  function drawMeteorOrBolide(ctx, m, alpha, isHero) {
    var spd = Math.hypot(m.vx, m.vy) || 1;
    var ux = m.vx / spd;
    var uy = m.vy / spd;
    var tailX = m.x - ux * m.len;
    var tailY = m.y - uy * m.len;

    // Outer luminous ice-cyan / warm-gold meteor glow
    var glowGrad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
    glowGrad.addColorStop(0, 'rgba(' + skyPal.meteorTail + ', 0)');
    glowGrad.addColorStop(0.62, m.colorMode === 1 ? 'rgba(242, 207, 126, 0.42)' : (m.colorMode === 2 ? 'rgba(124, 208, 248, 0.44)' : 'rgba(176, 226, 255, 0.38)'));
    glowGrad.addColorStop(1, 'rgba(255, 255, 255, 0.88)');
    ctx.globalAlpha = alpha * 0.90;
    ctx.strokeStyle = glowGrad;
    ctx.lineWidth = m.width * (m.tier === 2 ? 3.0 : 2.4);
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(m.x, m.y);
    ctx.stroke();

    // Hot white core
    var grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
    grad.addColorStop(0, 'rgba(' + skyPal.meteorTail + ', 0)');
    grad.addColorStop(0.55, m.colorMode === 1 ? 'rgba(247, 223, 164, 0.76)' : (m.colorMode === 2 ? 'rgba(188, 232, 255, 0.78)' : 'rgba(196, 234, 255, 0.72)'));
    grad.addColorStop(1, skyPal.meteorCore);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = grad;
    ctx.lineWidth = m.width;
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(m.x, m.y);
    ctx.stroke();

    var fSz = m.tier === 2 ? (isHero ? 34 : 38) : (m.tier === 1 ? (isHero ? 22 : 24) : (isHero ? 14 : 16));
    var headSprite = m.tier === 2
      ? (m.colorMode === 1 ? sprites.cometGold : sprites.cometMoon)
      : (m.colorMode === 1 ? sprites.starGold : (m.colorMode === 2 ? sprites.starMoon : sprites.starIce));
    ctx.drawImage(headSprite, m.x - fSz * 0.5, m.y - fSz * 0.5, fSz, fSz);
  }

  /* ----------------------------------------------------------------------
     FRAME RENDER
     ---------------------------------------------------------------------- */
  function render(ctx, pool, dt, elapsedSec, opts) {
    var isHero = Boolean(opts && opts.isHero);
    var isDesktop = Boolean(opts && opts.isDesktop);
    var isStudy = Boolean(opts && opts.isStudy);
    var enableFlares = opts && typeof opts.enableFlares === 'boolean' ? opts.enableFlares : true;
    var allowParallax = Boolean(opts && opts.allowParallax && isDesktop && !isStudy);
    var isDesktopHero = isHero && isDesktop;
    var w = pool.w;
    var h = pool.h;

    ensureSprites();
    syncPointerListener(allowParallax);

    var lerpK = Math.min(1, dt * 3.5);
    pointer.curX += (pointer.targetX - pointer.curX) * lerpK;
    pointer.curY += (pointer.targetY - pointer.curY) * lerpK;
    var px = pointer.enabled ? (pointer.curX * 6.5) : 0;
    var py = pointer.enabled ? (pointer.curY * 3.8) : 0;

    // 1. Living undulating Aurora Borealis curtains, Milky Way nebula & horizon airglow
    drawAuroraAndAirglow(ctx, w, h, elapsedSec, isHero, isDesktopHero, isStudy, px, py);

    // 2. Subtle Observatory Laser Guide Star beam (Hero desktop)
    if (isHero) {
      drawTelescopeGuideBeam(ctx, w, h, elapsedSec, isDesktopHero);
    }

    // 3. Drifting silver-lined translucent nocturnal cirrus clouds (Hero 3D depth)
    var i;
    if (isHero && pool.cClouds > 0 && sprites.cloudWisp) {
      var xMinC = isDesktopHero ? w * 0.30 : -260;
      var xMaxC = w + 120;
      for (i = 0; i < pool.cClouds; i++) {
        var cl = pool.clouds[i];
        cl.x += cl.vx * dt;
        if (cl.vx > 0 && cl.x > xMaxC) cl.x = xMinC - cl.w * 0.6;
        else if (cl.vx < 0 && cl.x + cl.w < xMinC) cl.x = xMaxC;
        ctx.globalAlpha = cl.alpha;
        ctx.drawImage(sprites.cloudWisp, cl.x + px * 0.45, cl.y + py * 0.30, cl.w, cl.h);
      }
      ctx.globalAlpha = 1;
    }

    // 4. Constellation filaments with traveling starlight pulse (Hero)
    if (isHero && pool.constellationIdx.length >= 3) {
      var nC = pool.constellationIdx.length;
      var cBreath = 0.20 + 0.12 * Math.sin(elapsedSec * 0.55);
      ctx.save();
      ctx.strokeStyle = 'rgba(154, 218, 252, ' + cBreath.toFixed(3) + ')';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      for (i = 0; i < nC; i++) {
        var cs = pool.stars[pool.constellationIdx[i]];
        var cxPos = cs.baseX + (allowParallax ? px * cs.depth : 0);
        var cyPos = cs.baseY + (allowParallax ? py * cs.depth : 0);
        if (i === 0) ctx.moveTo(cxPos, cyPos);
        else ctx.lineTo(cxPos, cyPos);
      }
      ctx.stroke();

      // Traveling starlight pulse gliding along constellation edges
      var segs = nC - 1;
      var pulseU = (elapsedSec * 0.32) % (segs + 1.2);
      if (pulseU < segs) {
        var segIdx = Math.floor(pulseU);
        var frac = pulseU - segIdx;
        var sA = pool.stars[pool.constellationIdx[segIdx]];
        var sB = pool.stars[pool.constellationIdx[segIdx + 1]];
        var lx = (sA.baseX + (sB.baseX - sA.baseX) * frac) + (allowParallax ? px * sA.depth : 0);
        var ly = (sA.baseY + (sB.baseY - sA.baseY) * frac) + (allowParallax ? py * sA.depth : 0);
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = 0.88;
        ctx.drawImage(sprites.starMoon, lx - 10, ly - 10, 20, 20);
      }
      ctx.restore();
    }

    // 5. Living magnitude-distributed starfield with breathing twinkle & flares
    var s, tw, a, pulse;
    var studyStarMul = (isStudy && !isHero) ? 0.84 : 1.0;
    for (i = 0; i < pool.cStars; i++) {
      s = pool.stars[i];
      if (allowParallax) {
        s.x = s.baseX + px * s.depth;
        s.y = s.baseY + py * s.depth;
      } else {
        s.x = s.baseX;
        s.y = s.baseY;
      }
      var copyFade = 1;
      if (isDesktopHero && s.x < w * 0.44) {
        copyFade = Math.max(0, (s.x - w * 0.34) / (w * 0.10));
        if (copyFade <= 0.02) continue;
      }
      pulse = Math.sin(elapsedSec * s.speed + s.phase);
      tw = s.twinkles ? (1 - s.twAmp * 0.5 + s.twAmp * 0.5 * pulse) : 1;
      a = s.alpha * tw * copyFade * studyStarMul;

      if (s.mag === 2 && enableFlares) {
        var gImg = s.tintIdx === 2 ? sprites.starGold : (s.tintIdx === 3 ? sprites.starMoon : (s.tintIdx === 4 ? sprites.starBrass : sprites.starIce));
        drawStarFlare(ctx, s.x, s.y, s.r, s.color, gImg, a, 0.5 + 0.5 * pulse);
      } else {
        ctx.globalAlpha = a;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, TWO_PI);
        ctx.fill();
      }
    }

    // 6. Grand Twin-Tailed Great Comet (overview only — disabled during study to keep reading calm)
    if (!isStudy) {
      if (!pool.greatComet.active && elapsedSec >= pool.greatComet.nextSec) {
        launchGreatComet(pool, isHero, isDesktopHero);
        pool.greatComet.nextSec = elapsedSec + (isHero ? (13.0 + rng() * 6.0) : (16.0 + rng() * 8.0));
      }
      if (pool.greatComet.active) {
        drawGreatComet(ctx, pool.greatComet, dt, pool, isHero, false);
      }
    } else {
      pool.greatComet.active = false;
    }

    // 7. Orbiting Space Station / Satellite Pass with Iridium Flare (overview only)
    if (!isStudy) {
      if (!pool.satellite.active && elapsedSec >= pool.satellite.nextPassSec) {
        launchSatellite(pool, isHero, isDesktopHero);
        pool.satellite.nextPassSec = elapsedSec + (isHero ? (11.0 + rng() * 5.0) : (14.0 + rng() * 7.0));
      }
      if (pool.satellite.active) {
        drawSatellitePass(ctx, pool.satellite, dt, elapsedSec, isHero, false);
      }
    } else {
      pool.satellite.active = false;
    }

    // 8. Persistent fading ionization smoke trails from Fireball Bolides
    for (i = 0; i < pool.trails.length; i++) {
      var tr = pool.trails[i];
      if (!tr.active) continue;
      tr.life += dt;
      if (tr.life >= tr.maxLife) { tr.active = false; continue; }
      var trFade = Math.pow(1 - tr.life / tr.maxLife, 1.5);
      var driftY = tr.life * 6;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.strokeStyle = tr.colorMode === 1
        ? 'rgba(248, 212, 148, ' + (trFade * 0.24).toFixed(3) + ')'
        : 'rgba(139, 184, 224, ' + (trFade * 0.26).toFixed(3) + ')';
      ctx.lineWidth = 5.5 + tr.life * 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tr.x1, tr.y1 + driftY);
      ctx.lineTo(tr.x2, tr.y2 + driftY);
      ctx.stroke();
      ctx.restore();
    }

    // 9. Active Shooting Stars, Twin Showers & Fragmenting Fireball Bolides
    if (pool.cComets > 0) {
      if (elapsedSec >= pool.nextMeteorSec) {
        var tierRoll = rng() < 0.56 ? 1 : 0;
        launchMeteor(pool, tierRoll, isHero, isDesktopHero, isStudy);
        if (rng() < (isHero ? 0.36 : 0.26)) {
          launchMeteor(pool, 0, isHero, isDesktopHero, isStudy);
        }
        pool.nextMeteorSec = elapsedSec + (isHero
          ? (2.4 + rng() * 2.4)
          : (isStudy ? (6.5 + rng() * 4.0) : (2.8 + rng() * 2.6)));
      }
      if (!isStudy && elapsedSec >= pool.nextBolideSec) {
        launchMeteor(pool, 2, isHero, isDesktopHero, false);
        pool.nextBolideSec = elapsedSec + (isHero ? (8.5 + rng() * 5.5) : (11.0 + rng() * 7.0));
      }

      ctx.lineCap = 'round';
      for (i = 0; i < pool.cComets; i++) {
        var m = pool.comets[i];
        if (!m.active) continue;
        m.life += dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;

        var prog = m.life / m.maxLife;
        // Mid-flight bolide fragmentation + ionization trail!
        if (m.tier === 2 && !m.splitDone && prog >= 0.44) {
          m.splitDone = true;
          spawnFragment(pool, m);
          spawnFragment(pool, m);
          spawnIonizationTrail(pool, m);
        }

        if (m.life >= m.maxLife || m.x < -340 || m.y > (isHero ? h * 0.78 : h + 280) || (isDesktopHero && m.x < w * 0.32)) {
          m.active = false;
          continue;
        }

        if (m.tier >= 1) {
          m.sparkAcc += dt;
          var sparkStep = m.tier === 2 ? 0.036 : 0.08;
          if (m.sparkAcc >= sparkStep) {
            m.sparkAcc = 0;
            spawnSpark(pool, m.x, m.y, m.vx, m.vy, m.colorMode === 1);
          }
        }

        var env = prog < 0.14 ? (prog / 0.14) : (prog > 0.66 ? (1 - prog) / 0.34 : 1);
        var mAlpha = Math.max(0, env) * (isHero ? 0.95 : (isStudy ? 0.56 : 0.84));
        if (isDesktopHero && m.x < w * 0.46) {
          mAlpha *= Math.max(0, (m.x - w * 0.32) / (w * 0.14));
        }
        drawMeteorOrBolide(ctx, m, mAlpha, isHero);
      }

      for (i = 0; i < pool.cSparks; i++) {
        var sp = pool.sparks[i];
        if (!sp.active) continue;
        sp.life += dt;
        if (sp.life >= sp.maxLife) { sp.active = false; continue; }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        ctx.globalAlpha = (1 - sp.life / sp.maxLife) * 0.86;
        ctx.fillStyle = sp.gold ? '#ffe4a8' : '#b8eeff';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * (1 - (sp.life / sp.maxLife) * 0.45), 0, TWO_PI);
        ctx.fill();
      }
    }

    // 10. Warm Bioluminescent Alpine Fireflies (organic figure-8 weaving flight)
    if (pool.cFireflies > 0) {
      var ffMul = (isStudy && !isHero) ? 0.38 : 1.0;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (i = 0; i < pool.cFireflies; i++) {
        var ff = pool.fireflies[i];
        ff.baseX += ff.driftX * dt;
        if (isDesktopHero) {
          if (ff.baseX < w * 0.38) ff.baseX = w * 0.98;
          else if (ff.baseX > w * 0.99) ff.baseX = w * 0.40;
        } else {
          if (ff.baseX < -20) ff.baseX = w + 16;
          else if (ff.baseX > w + 20) ff.baseX = -16;
        }
        ff.x = ff.baseX + Math.sin(elapsedSec * ff.freqX + ff.phase) * ff.ampX;
        ff.y = ff.baseY + Math.sin(elapsedSec * ff.freqY + ff.phase * 1.4) * ff.ampY;

        var blink = 0.5 + 0.5 * Math.sin(elapsedSec * ff.blinkFreq + ff.blinkPhase);
        var glowA = (0.18 + 0.78 * blink * blink) * ffMul;
        var fSprite = ff.warm ? sprites.fireflyWarm : sprites.fireflyGold;
        var fSz = ff.r * (6.2 + blink * 2.8);
        ctx.globalAlpha = glowA;
        ctx.drawImage(fSprite, ff.x - fSz * 0.5, ff.y - fSz * 0.5, fSz, fSz);
      }
      ctx.restore();
    }

    ctx.globalAlpha = 1;
  }

  var api = {
    createSkyPool: createSkyPool,
    configure: configure,
    render: render,
    refreshPalette: refreshPalette,
    destroy: destroyPointer
  };

  if (global.Zincate && typeof global.Zincate.register === 'function') {
    global.Zincate.register('Effects.atmosphere.skyRenderer', api);
  }
})(typeof window !== 'undefined' ? window : globalThis);
