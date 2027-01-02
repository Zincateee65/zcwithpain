/* ==========================================================================
   Zincate Atmosphere — In-Place Light <-> Dark Theme Transition (Phase 5)
   STRICTLY separate from Route Transition (atmo-route-transition.js):
   - Short 280ms crossfade/morph IN PLACE at the Hero (never fires route wave)
   - Single-flight queue-latest spam-click handling
   - Instant swap fallback on static / off / Quiet / Reduced Motion / hidden
   - Zero innerHTML, Classic Script + IIFE
   ========================================================================== */
(function (global) {
  'use strict';

  var MORPH_MS = 380;
  var PULSE_MS = 320;
  var VEIL_ID = 'atmoThemeMorphVeil';

  var busy = false;
  var veilEl = null;
  var cleanupTimer = 0;
  var pulseTimer = 0;
  var queuedApply = null;
  var queuedOpts = null;
  var transitionCount = 0;

  function getCfg() {
    return global.Zincate && global.Zincate.Effects &&
           global.Zincate.Effects.atmosphere && global.Zincate.Effects.atmosphere.config;
  }

  function getRouteRt() {
    return global.Zincate && global.Zincate.Effects &&
           global.Zincate.Effects.atmosphere && global.Zincate.Effects.atmosphere.routeTransition;
  }

  function getScenes() {
    return global.Zincate && global.Zincate.Effects &&
           global.Zincate.Effects.atmosphere && global.Zincate.Effects.atmosphere.scenes;
  }

  function canMorphInPlace() {
    var cfg = getCfg();
    if (!cfg) return false;
    var s = cfg.state;
    var h = cfg.helpers;
    if (s.mode !== 'full') return false;
    if (h.isReducedMotionActive() || h.isPrinting()) return false;
    if (document.visibilityState === 'hidden') return false;
    var rt = getRouteRt();
    if (rt && typeof rt.isRouteTransitionBusy === 'function' && rt.isRouteTransitionBusy()) return false;
    return true;
  }

  function ensureVeilEl() {
    if (veilEl && veilEl.parentNode) return veilEl;
    var existing = document.getElementById(VEIL_ID);
    if (existing) {
      veilEl = existing;
      return veilEl;
    }
    if (!document.body) return null;
    var el = document.createElement('div');
    el.id = VEIL_ID;
    el.className = 'atmo-theme-morph-veil';
    el.setAttribute('aria-hidden', 'true');
    el.hidden = true;
    document.body.appendChild(el);
    veilEl = el;
    return veilEl;
  }

  function clearMorphClasses() {
    var cfg = getCfg();
    if (document.body && cfg) {
      document.body.classList.remove(cfg.THEME_MORPH_CLASS);
      document.body.removeAttribute('data-atmo-morph-dir');
    }
    if (veilEl) {
      veilEl.classList.remove('is-sweeping', 'is-to-dark', 'is-to-light');
      veilEl.hidden = true;
    }
    if (cfg && cfg.state) {
      cfg.state.themeBusy = false;
    }
  }

  function pulseToggleBtn() {
    var btn = document.getElementById('btnThemeToggle');
    if (!btn) return;
    if (pulseTimer) {
      global.clearTimeout(pulseTimer);
      pulseTimer = 0;
    }
    btn.classList.remove('is-atmo-pulsing');
    void btn.offsetWidth;
    btn.classList.add('is-atmo-pulsing');
    pulseTimer = global.setTimeout(function () {
      pulseTimer = 0;
      btn.classList.remove('is-atmo-pulsing');
    }, PULSE_MS);
  }

  function finishMorph() {
    if (cleanupTimer) {
      global.clearTimeout(cleanupTimer);
      cleanupTimer = 0;
    }
    clearMorphClasses();
    busy = false;

    if (typeof queuedApply === 'function') {
      var nextFn = queuedApply;
      var nextOpts = queuedOpts;
      queuedApply = null;
      queuedOpts = null;
      transitionTheme(nextFn, nextOpts);
    }
  }

  function cancelThemeTransition() {
    queuedApply = null;
    queuedOpts = null;
    if (cleanupTimer) {
      global.clearTimeout(cleanupTimer);
      cleanupTimer = 0;
    }
    if (pulseTimer) {
      global.clearTimeout(pulseTimer);
      pulseTimer = 0;
      var btn = document.getElementById('btnThemeToggle');
      if (btn) btn.classList.remove('is-atmo-pulsing');
    }
    clearMorphClasses();
    busy = false;
  }

  function commitInstant(applyFn) {
    if (typeof applyFn === 'function') {
      try { applyFn(); } catch (e) { /* keep UI stable */ }
    }
    var scenes = getScenes();
    var cfg = getCfg();
    if (scenes && cfg) {
      var isDark = cfg.helpers.readThemeMode();
      scenes.syncHeroViewBox({
        lightSvg: cfg.state.heroLightSvgEl,
        darkSvg: cfg.state.heroDarkSvgEl,
        isDark: isDark
      });
    }
  }

  function transitionTheme(applyFn, opts) {
    if (typeof applyFn !== 'function') return false;
    var o = opts || {};

    // Instant commit when animations are disabled or explicitly skipped
    if (!o.animate || !canMorphInPlace()) {
      cancelThemeTransition();
      commitInstant(applyFn);
      return false;
    }

    // Cancel-and-retarget single-flight policy: commit latest theme immediately
    // so data-theme & S.globalSettings.theme never lag behind rapid clicks.
    if (busy && cleanupTimer) {
      global.clearTimeout(cleanupTimer);
      cleanupTimer = 0;
    }

    var cfg = getCfg();
    var prevDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var nextDir = o.toTheme ? (o.toTheme === 'dark' ? 'to-dark' : 'to-light') : (prevDark ? 'to-light' : 'to-dark');

    busy = true;
    transitionCount += 1;
    if (cfg && cfg.state) cfg.state.themeBusy = true;

    pulseToggleBtn();

    if (document.body && cfg) {
      document.body.setAttribute('data-atmo-morph-dir', nextDir);
      document.body.classList.add(cfg.THEME_MORPH_CLASS);
    }
    var veil = ensureVeilEl();
    if (veil) {
      veil.classList.remove('is-sweeping', 'is-to-dark', 'is-to-light');
      veil.hidden = false;
      void veil.offsetWidth;
      veil.classList.add('is-sweeping', nextDir === 'to-dark' ? 'is-to-dark' : 'is-to-light');
    }

    // Commit data-theme & S.globalSettings.theme in this frame while Hero SVGs
    // crossfade smoothly in-place around the exact same soaring pavilion arch!
    try {
      void (document.body && document.body.offsetWidth);
      commitInstant(applyFn);
    } catch (err) {
      finishMorph();
      return false;
    }

    cleanupTimer = global.setTimeout(finishMorph, MORPH_MS + 30);
    return true;
  }

  function isThemeTransitionBusy() {
    return busy;
  }

  function getStats() {
    return {
      busy: busy,
      transitionCount: transitionCount,
      durationMs: MORPH_MS
    };
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden && busy) {
      finishMorph();
    }
  });

  var api = {
    MORPH_MS: MORPH_MS,
    canMorphInPlace: canMorphInPlace,
    transitionTheme: transitionTheme,
    cancelThemeTransition: cancelThemeTransition,
    isThemeTransitionBusy: isThemeTransitionBusy,
    getStats: getStats
  };

  if (global.Zincate && typeof global.Zincate.register === 'function') {
    global.Zincate.register('Effects.atmosphere.themeTransition', api);
  }
})(typeof window !== 'undefined' ? window : globalThis);
