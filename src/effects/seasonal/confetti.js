/* ==========================================================================
   Zincate Seasonal Effects — Celebratory Confetti Burst (< 3.5s)
   ========================================================================== */
(function () {
  'use strict';

  var NS = window.Zincate.Effects.seasonal;
  var S = NS.state;
  var H = NS.helpers;
  var isReducedMotionActive = H.isReducedMotionActive;
  var isPrinting = H.isPrinting;

  var confettiCanvas = null;
  var confettiCtx = null;
  var confettiParticles = [];
  var confettiRafId = null;
  var confettiStartTs = 0;
  var confettiResizeBound = false;
  var CONFETTI_MAX_MS = 3500;

  function resizeConfettiCanvas() {
    if (!confettiCanvas || !confettiCtx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
    confettiCanvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
    confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /* ----------------------------------------------------------------------
     2. SHORT CONFETTI CELEBRATION (< 3.5s, dedicated canvas)
     ---------------------------------------------------------------------- */
  function ensureConfettiCanvas() {
    if (confettiCanvas && confettiCanvas.parentNode) {
      resizeConfettiCanvas();
      return confettiCanvas;
    }
    confettiCanvas = document.getElementById('xmasConfettiCanvas');
    if (!confettiCanvas) {
      confettiCanvas = document.createElement('canvas');
      confettiCanvas.id = 'xmasConfettiCanvas';
      confettiCanvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(confettiCanvas);
    }
    confettiCtx = confettiCanvas.getContext('2d');
    resizeConfettiCanvas();
    if (!confettiResizeBound) {
      confettiResizeBound = true;
      window.addEventListener('resize', resizeConfettiCanvas, { passive: true });
    }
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
    if (S.mode !== 'full' || isPrinting() || document.visibilityState === 'hidden') return;
    ensureConfettiCanvas();
    var w = window.innerWidth;
    var palette = S.isDark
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
      if (S.mode !== 'full' || isPrinting() || document.visibilityState === 'hidden') {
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

  function destroy() {
    stopConfetti();
    if (confettiResizeBound) {
      confettiResizeBound = false;
      window.removeEventListener('resize', resizeConfettiCanvas);
    }
    if (confettiCanvas && confettiCanvas.parentNode) confettiCanvas.parentNode.removeChild(confettiCanvas);
    confettiCanvas = null;
    confettiCtx = null;
  }

  window.Zincate.register('Effects.seasonal.confetti', {
    ensureConfettiCanvas,
    stopConfetti,
    launchConfetti,
    destroy
  });

})();
