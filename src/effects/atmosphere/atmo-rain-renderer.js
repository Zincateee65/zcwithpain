/* ==========================================================================
   Zincate Atmosphere — Atmospheric Falling Rain Renderer (v3)
   Classic Script + IIFE (zero ES modules, zero innerHTML, zero npm deps).
   No internal RAF loop — driven strictly by atmo-canvas.js single scheduler.

   Physical cues:
     - 4 depth bands (distant mist drizzle, far, mid, near) with correlated
       speed, length, width, opacity, and wind response.
     - Two-stage tapered streak batching on mid/near drops (soft tail + bright
       luminous lower head) so rain reads as a living weather volume.
     - Individual per-drop angleJitter + dual-harmonic gust + spatial wind wave.
     - Clearly visible gentle rainfall across Lobby, Dashboard, Practice & Exam
       (softly attenuated behind question text while remaining alive in margins).
     - Localized parapet & upper glass-arch micro-splashes (Hero only).
   ========================================================================== */
(function (global) {
  'use strict';

  var TWO_PI = Math.PI * 2;

  function makeRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }
  var rng = makeRng(71293);

  function createRainPool(maxRain, maxSplashes, maxMotes) {
    var i;
    var rain = new Array(maxRain);
    for (i = 0; i < maxRain; i++) {
      rain[i] = {
        x: 0, y: 0, vx: 0, vy: 500, len: 24, width: 1,
        alpha: 0.28, layer: 0, phase: 0, angleJitter: 0,
        windResp: 1, depth: 0.5, glint: false
      };
    }
    var splashes = new Array(maxSplashes);
    for (i = 0; i < maxSplashes; i++) {
      splashes[i] = {
        active: false, x: 0, y: 0, t: 0, maxT: 0.36, maxRx: 6.5,
        d1x: 0, d1y: 0, d2x: 0, d2y: 0, tilt: 0
      };
    }
    var motes = new Array(maxMotes);
    for (i = 0; i < maxMotes; i++) {
      motes[i] = { x: 0, y: 0, vx: 0, vy: 0, r: 2, alpha: 0.12, phase: 0 };
    }
    return {
      w: 1280,
      h: 720,
      cRain: 0,
      cSplashes: 0,
      cMotes: 0,
      rain: rain,
      splashes: splashes,
      motes: motes,
      nextSplashSec: 0.22
    };
  }

  function resetDrop(p, w, h, randomY, isHero, isDesktopHero) {
    var roll = rng();
    // 4 depth bands: 0=mist drizzle, 1=far, 2=mid, 3=near
    if (isHero) {
      p.layer = roll < 0.22 ? 0 : (roll < 0.52 ? 1 : (roll < 0.82 ? 2 : 3));
    } else {
      p.layer = roll < 0.26 ? 0 : (roll < 0.58 ? 1 : (roll < 0.86 ? 2 : 3));
    }
    p.phase = rng() * TWO_PI;
    p.angleJitter = (rng() - 0.5) * 0.082;
    p.glint = (p.layer === 3 && rng() < (isHero ? 0.68 : 0.48)) ||
              (p.layer === 2 && rng() < (isHero ? 0.32 : 0.20));

    if (isDesktopHero) {
      p.x = w * (0.37 + rng() * 0.72);
    } else {
      p.x = rng() * (w + 180) - 45;
    }
    p.y = randomY ? rng() * h : (-20 - rng() * 96);

    if (p.layer === 0) {
      p.depth = 0.18 + rng() * 0.12;
      p.vy = (isHero ? 340 : 295) + rng() * 95;
      p.len = isHero ? (12 + rng() * 8) : (14 + rng() * 9);
      p.width = 0.72;
      p.windResp = 0.44 + rng() * 0.14;
      p.alpha = isHero ? (0.20 + rng() * 0.10) : (0.16 + rng() * 0.08);
    } else if (p.layer === 1) {
      p.depth = 0.36 + rng() * 0.18;
      p.vy = (isHero ? 465 : 405) + rng() * 125;
      p.len = isHero ? (18 + rng() * 11) : (20 + rng() * 12);
      p.width = isHero ? 0.98 : 0.88;
      p.windResp = 0.68 + rng() * 0.16;
      p.alpha = isHero ? (0.28 + rng() * 0.12) : (0.22 + rng() * 0.10);
    } else if (p.layer === 2) {
      p.depth = 0.62 + rng() * 0.18;
      p.vy = (isHero ? 650 : 560) + rng() * 165;
      p.len = isHero ? (28 + rng() * 15) : (29 + rng() * 15);
      p.width = isHero ? 1.36 : 1.20;
      p.windResp = 0.94 + rng() * 0.18;
      p.alpha = isHero ? (0.40 + rng() * 0.14) : (0.30 + rng() * 0.12);
    } else {
      p.depth = 0.88 + rng() * 0.20;
      p.vy = (isHero ? 880 : 760) + rng() * 210;
      p.len = isHero ? (42 + rng() * 20) : (42 + rng() * 22);
      p.width = isHero ? 1.82 : 1.56;
      p.windResp = 1.20 + rng() * 0.22;
      p.alpha = isHero ? (0.52 + rng() * 0.16) : (0.38 + rng() * 0.14);
    }
    p.vx = 0;
  }

  function resetMote(m, w, h, randomY) {
    m.x = rng() * w;
    m.y = randomY ? rng() * h : (h + 18);
    m.vx = (rng() - 0.5) * 9;
    m.vy = -5 - rng() * 9;
    m.r = 2.4 + rng() * 4.4;
    m.alpha = 0.12 + rng() * 0.12;
    m.phase = rng() * TWO_PI;
  }

  function configure(pool, w, h, rainCount, splashCount, moteCount, isHero, isDesktop) {
    pool.w = Math.max(1, w);
    pool.h = Math.max(1, h);
    pool.cRain = Math.min(pool.rain.length, Math.max(0, Math.round(rainCount)));
    pool.cSplashes = Math.min(pool.splashes.length, Math.max(0, Math.round(splashCount)));
    pool.cMotes = Math.min(pool.motes.length, Math.max(0, Math.round(moteCount)));

    var isDesktopHero = Boolean(isHero && isDesktop);
    var i;
    for (i = 0; i < pool.cRain; i++) {
      resetDrop(pool.rain[i], pool.w, pool.h, true, isHero, isDesktopHero);
    }
    for (i = 0; i < pool.splashes.length; i++) {
      pool.splashes[i].active = false;
    }
    for (i = 0; i < pool.cMotes; i++) {
      resetMote(pool.motes[i], pool.w, pool.h, true);
    }
    pool.nextSplashSec = 0.18 + rng() * 0.26;
  }

  function spawnSplash(pool, isDesktopHero, w, h) {
    var i;
    for (i = 0; i < pool.cSplashes; i++) {
      var sp = pool.splashes[i];
      if (sp.active) continue;
      sp.active = true;
      if (rng() < 0.84) {
        sp.x = isDesktopHero ? (w * (0.45 + rng() * 0.50)) : (w * (0.08 + rng() * 0.84));
        sp.y = h * (0.732 + rng() * 0.030);
        sp.tilt = 0;
      } else {
        sp.x = isDesktopHero ? (w * (0.72 + rng() * 0.23)) : (w * (0.56 + rng() * 0.36));
        sp.y = h * (0.14 + rng() * 0.15);
        sp.tilt = 0.24;
      }
      sp.t = 0;
      sp.maxT = 0.28 + rng() * 0.18;
      sp.maxRx = 5.0 + rng() * 5.6;
      sp.d1x = -4.6 - rng() * 7.6;
      sp.d1y = -6.8 - rng() * 7.6;
      sp.d2x = 4.2 + rng() * 8.0;
      sp.d2y = -5.8 - rng() * 7.4;
      return;
    }
  }

  function render(ctx, pool, dt, elapsedSec, opts) {
    var isHero = Boolean(opts && opts.isHero);
    var isDesktop = Boolean(opts && opts.isDesktop);
    var isStudy = Boolean(opts && opts.isStudy);
    var isDesktopHero = isHero && isDesktop;
    var w = pool.w;
    var h = pool.h;

    var surge = 0.88 + 0.15 * Math.sin(elapsedSec * 0.23) + 0.10 * Math.sin(elapsedSec * 0.59 + 2.1);
    var clampedSurge = surge < 0.74 ? 0.74 : (surge > 1.15 ? 1.15 : surge);

    var baseGust = -142 + Math.sin(elapsedSec * 0.42) * 46 + Math.sin(elapsedSec * 1.07 + 1.3) * 20;
    var maxRainY = isHero ? (h * 0.768) : (h + 36);
    var minX = isDesktopHero ? (w * 0.36) : -84;
    var fadeBandStart = w * 0.37;
    var fadeBandEnd = w * 0.49;
    var centerStart = w * 0.18;
    var centerEnd = w * 0.82;
    var i, p, localGust, vx;

    for (i = 0; i < pool.cRain; i++) {
      p = pool.rain[i];
      localGust = baseGust + Math.sin(p.x * 0.0042 + elapsedSec * 0.65 + p.phase * 0.18) * 18;
      vx = localGust * p.windResp;
      p.vx = vx;
      p.x += vx * dt;
      p.y += p.vy * dt * (0.94 + clampedSurge * 0.08);

      if (p.y > maxRainY || p.x < minX) {
        resetDrop(p, w, h, false, isHero, isDesktopHero);
      }
    }

    var layerColor = isHero
      ? ['#688f98', '#42707b', '#275561', '#173e49']
      : ['#5d8892', '#3f6d78', '#2a5763', '#1c4450'];
    var layerWidth = isHero ? [0.72, 1.02, 1.36, 1.76] : [0.66, 0.90, 1.18, 1.48];
    var layerAlpha = isHero
      ? [0.24 * clampedSurge, 0.35 * clampedSurge, 0.47 * clampedSurge, 0.60 * clampedSurge]
      : [0.18 * clampedSurge, 0.27 * clampedSurge, 0.37 * clampedSurge, 0.46 * clampedSurge];

    // Keep rain clearly visible & atmospheric during Practice & Exam (gentle 0.78x)
    if (isStudy && !isHero) {
      layerAlpha[0] *= 0.80;
      layerAlpha[1] *= 0.78;
      layerAlpha[2] *= 0.76;
      layerAlpha[3] *= 0.74;
    }

    ctx.lineCap = 'round';
    var l, dx, dy, c, s, rx, ry;
    for (l = 0; l < 4; l++) {
      // Pass A: Full-length soft streak tail (outer/clear zone)
      ctx.beginPath();
      for (i = 0; i < pool.cRain; i++) {
        p = pool.rain[i];
        if (p.layer !== l) continue;
        if (isDesktopHero) {
          if (p.x < fadeBandEnd) continue;
        } else if (!isHero) {
          if (p.x > centerStart && p.x < centerEnd) continue;
        }
        dx = (p.vx / (p.vy || 1)) * p.len;
        dy = p.len;
        c = Math.cos(p.angleJitter);
        s = Math.sin(p.angleJitter);
        rx = dx * c - dy * s;
        ry = dx * s + dy * c;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + rx, p.y + ry);
      }
      ctx.strokeStyle = layerColor[l];
      ctx.lineWidth = layerWidth[l];
      ctx.globalAlpha = layerAlpha[l] * (l >= 2 ? 0.70 : 1.0);
      ctx.stroke();

      // Pass B: Tapered denser lower head on mid/near streaks
      if (l >= 2) {
        ctx.beginPath();
        for (i = 0; i < pool.cRain; i++) {
          p = pool.rain[i];
          if (p.layer !== l) continue;
          if (isDesktopHero) {
            if (p.x < fadeBandEnd) continue;
          } else if (!isHero) {
            if (p.x > centerStart && p.x < centerEnd) continue;
          }
          dx = (p.vx / (p.vy || 1)) * p.len;
          dy = p.len;
          c = Math.cos(p.angleJitter);
          s = Math.sin(p.angleJitter);
          rx = dx * c - dy * s;
          ry = dx * s + dy * c;
          ctx.moveTo(p.x + rx * 0.46, p.y + ry * 0.46);
          ctx.lineTo(p.x + rx, p.y + ry);
        }
        ctx.strokeStyle = layerColor[l];
        ctx.lineWidth = layerWidth[l] * 1.22;
        ctx.globalAlpha = layerAlpha[l];
        ctx.stroke();
      }

      // Pass C: Attenuated reading-zone / left-copy transition fade
      ctx.beginPath();
      for (i = 0; i < pool.cRain; i++) {
        p = pool.rain[i];
        if (p.layer !== l) continue;
        if (isDesktopHero) {
          if (p.x < fadeBandStart || p.x >= fadeBandEnd) continue;
        } else if (!isHero) {
          if (p.x <= centerStart || p.x >= centerEnd) continue;
        } else {
          continue;
        }
        dx = (p.vx / (p.vy || 1)) * p.len;
        dy = p.len;
        c = Math.cos(p.angleJitter);
        s = Math.sin(p.angleJitter);
        rx = dx * c - dy * s;
        ry = dx * s + dy * c;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + rx, p.y + ry);
      }
      ctx.strokeStyle = layerColor[l];
      ctx.lineWidth = layerWidth[l];
      ctx.globalAlpha = layerAlpha[l] * (isDesktopHero ? 0.34 : (isStudy ? 0.42 : 0.48));
      ctx.stroke();
    }

    // Specular silver-mist glint on leading edge of select mid/near drops
    ctx.beginPath();
    for (i = 0; i < pool.cRain; i++) {
      p = pool.rain[i];
      if (!p.glint) continue;
      if (isDesktopHero && p.x < fadeBandEnd) continue;
      if (!isHero && p.x > centerStart && p.x < centerEnd) continue;
      dx = (p.vx / (p.vy || 1)) * p.len;
      dy = p.len;
      c = Math.cos(p.angleJitter);
      s = Math.sin(p.angleJitter);
      rx = dx * c - dy * s;
      ry = dx * s + dy * c;
      ctx.moveTo(p.x + rx * 0.52 + 1.0, p.y + ry * 0.52 + 0.5);
      ctx.lineTo(p.x + rx + 1.0, p.y + ry + 0.5);
    }
    ctx.strokeStyle = '#f5fcfc';
    ctx.lineWidth = isHero ? 1.05 : 0.85;
    ctx.globalAlpha = (isHero ? 0.58 : (isStudy ? 0.34 : 0.40)) * clampedSurge;
    ctx.stroke();

    // Soft cool mist bokeh motes (active in margins on Lobby/Dashboard/Study)
    if (!isHero && pool.cMotes > 0) {
      ctx.fillStyle = '#eff9f9';
      var moteScale = isStudy ? 0.65 : 1.0;
      for (i = 0; i < pool.cMotes; i++) {
        var m = pool.motes[i];
        m.x += (m.vx + Math.sin(elapsedSec * 0.52 + m.phase) * 5) * dt;
        m.y += m.vy * dt;
        if (m.y < -16 || m.x < -16 || m.x > w + 16) resetMote(m, w, h, false);
        var centerAtten = (m.x > centerStart && m.x < centerEnd) ? 0.30 : 1.0;
        ctx.globalAlpha = m.alpha * centerAtten * moteScale * (0.76 + 0.24 * Math.sin(elapsedSec * 0.85 + m.phase));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, TWO_PI);
        ctx.fill();
      }
    }

    // Localized parapet & upper arch micro-splashes (Hero only)
    if (isHero && pool.cSplashes > 0) {
      if (elapsedSec >= pool.nextSplashSec) {
        spawnSplash(pool, isDesktopHero, w, h);
        pool.nextSplashSec = elapsedSec + (0.16 + rng() * 0.24) / clampedSurge;
      }
      ctx.strokeStyle = '#f4fcfb';
      ctx.fillStyle = '#ffffff';
      ctx.lineWidth = 1.15;
      for (i = 0; i < pool.cSplashes; i++) {
        var sp = pool.splashes[i];
        if (!sp.active) continue;
        sp.t += dt;
        if (sp.t >= sp.maxT) { sp.active = false; continue; }
        var k = sp.t / sp.maxT;
        var fade = (1 - k);
        ctx.globalAlpha = fade * 0.72;
        ctx.beginPath();
        ctx.ellipse(sp.x, sp.y, 1.5 + k * sp.maxRx, 0.8 + k * sp.maxRx * 0.28, sp.tilt, 0, TWO_PI);
        ctx.stroke();

        var gDrop = 26 * k * k;
        var dr = 1.2 * (1 - k * 0.45);
        ctx.beginPath();
        ctx.arc(sp.x + sp.d1x * k, sp.y + sp.d1y * k + gDrop, dr, 0, TWO_PI);
        ctx.arc(sp.x + sp.d2x * k, sp.y + sp.d2y * k + gDrop, dr * 0.88, 0, TWO_PI);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
  }

  var api = {
    createRainPool: createRainPool,
    configure: configure,
    render: render
  };

  if (global.Zincate && typeof global.Zincate.register === 'function') {
    global.Zincate.register('Effects.atmosphere.rainRenderer', api);
  }
})(typeof window !== 'undefined' ? window : globalThis);
