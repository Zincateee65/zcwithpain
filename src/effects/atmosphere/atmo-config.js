/* ==========================================================================
   Zincate Atmosphere — Configuration, Shared State & Helpers (Phase 5)
   Classic Script + IIFE, zero ES modules, zero innerHTML.
   ========================================================================== */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'zincate_v3_theme_mode';
  var THEME_HINT_SEEN_KEY = 'zincate_v3_theme_hint_seen';
  var LEGACY_STORAGE_KEY = 'zincate_atmosphere_mode_v1';
  var ACTIVE_CLASS = 'atmo-active';
  var MODE_FULL_CLASS = 'atmo-mode-full';
  var MODE_STATIC_CLASS = 'atmo-mode-static';
  var STUDY_QUIET_CLASS = 'atmo-study-quiet';
  var ROUTE_BUSY_CLASS = 'atmo-route-busy';
  var THEME_MORPH_CLASS = 'atmo-theme-morphing';
  var SVG_NS = 'http://www.w3.org/2000/svg';

  var MODE_META = {
    full: { label: 'Đầy đủ', sub: 'Cảnh nền & chuyển động nhẹ' },
    static: { label: 'Tĩnh', sub: 'Giữ cảnh minh họa, dừng chuyển động' },
    off: { label: 'Tắt', sub: 'Về giao diện Zincate gốc' }
  };

  var state = {
    mode: 'full',
    suspended: false,
    isDark: false,
    isQuietView: false,
    routeBusy: false,
    themeBusy: false,
    qualityTier: 'high',
    osReducedMotionMql: typeof global.matchMedia === 'function'
      ? global.matchMedia('(prefers-reduced-motion: reduce)')
      : null,
    resizeTimer: null,
    // Shared DOM refs
    toggleWrapEl: null,
    toggleBtnEl: null,
    modeMenuEl: null,
    themeHintEl: null,
    themeHintTimer: null,
    heroContainerEl: null,
    heroPanoramaEl: null,
    heroCopyEl: null,
    heroTitleEl: null,
    heroSubEl: null,
    heroLightSvgEl: null,
    heroDarkSvgEl: null,
    logoOrnamentEl: null,
    topbarDecorEl: null,
    footerSceneEl: null
  };

  function safeGetLocal(key) {
    try {
      return global.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSetLocal(key, val) {
    try {
      global.localStorage.setItem(key, val);
    } catch (e) {
      // ignore storage errors (private mode / quota)
    }
  }

  function svgEl(tag, attrs, parent) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k) &&
            attrs[k] !== null && attrs[k] !== undefined) {
          el.setAttribute(k, String(attrs[k]));
        }
      }
    }
    if (parent) parent.appendChild(el);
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
    global.setTimeout(function () { sr.textContent = text; }, 20);
  }

  function readThemeMode() {
    state.isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return state.isDark;
  }

  function isInAppReducedMotion() {
    return Boolean(
      document.documentElement.classList.contains('motion-reduced') ||
      (global.ZINCATE_MOTION &&
        typeof global.ZINCATE_MOTION.isReducedMotion === 'function' &&
        global.ZINCATE_MOTION.isReducedMotion())
    );
  }

  function isOsReducedMotion() {
    return Boolean(state.osReducedMotionMql && state.osReducedMotionMql.matches);
  }

  function isReducedMotionActive() {
    var explicit = safeGetLocal('zincate_v3_reduced_motion');
    if (explicit === null) explicit = safeGetLocal('zincate-reduced-motion');
    if (explicit === '1') return true;
    if (explicit === '0') return false;
    return isInAppReducedMotion() || isOsReducedMotion();
  }

  function loadInitialMode() {
    var storageSvc = global.Zincate && global.Zincate.Services && global.Zincate.Services.storage;
    if (storageSvc && typeof storageSvc.getThemeMode === 'function') {
      return storageSvc.getThemeMode();
    }
    var saved = safeGetLocal(STORAGE_KEY) || safeGetLocal(LEGACY_STORAGE_KEY);
    if (saved === 'full' || saved === 'static' || saved === 'off') {
      return saved;
    }
    return 'full';
  }

  function isPrinting() {
    var b = document.body;
    if (!b) return false;
    return b.classList.contains('is-printing-mp') ||
      b.classList.contains('is-printing-exam') ||
      Boolean(document.getElementById('mpPrintModal'));
  }

  function getActiveViewId() {
    var active = document.querySelector('.view.active');
    if (active && active.id) return active.id;
    var h = (global.location.hash || '').toLowerCase();
    if (h.indexOf('/practice') !== -1) return 'view-practice';
    if (h.indexOf('/exam') !== -1) return 'view-exam';
    if (h.indexOf('/review') !== -1) return 'view-review';
    if (h.indexOf('/preview') !== -1) return 'view-preview';
    if (h && h !== '#/' && h !== '#') return 'view-dashboard';
    return 'view-subjects';
  }

  function isUserFocusMode() {
    if (global.ZINCATE_THEME && typeof global.ZINCATE_THEME.isFocusMode === 'function') {
      return Boolean(global.ZINCATE_THEME.isFocusMode());
    }
    return Boolean(document.body && document.body.classList.contains('zincate-focus-mode'));
  }

  function isQuietStudyView() {
    return isUserFocusMode();
  }

  function getAmbientProfileForView() {
    return isUserFocusMode() ? 'off' : 'full';
  }

  function detectInitialQualityTier() {
    var w = global.innerWidth || 1280;
    var cores = (global.navigator && global.navigator.hardwareConcurrency) ? Number(global.navigator.hardwareConcurrency) : 6;
    var mem = (global.navigator && global.navigator.deviceMemory) ? Number(global.navigator.deviceMemory) : 6;
    if (w <= 640 || cores <= 2 || mem <= 2) return 'low';
    if (w <= 1024 || cores <= 4 || mem <= 4) return 'mid';
    return 'high';
  }

  function getDprCapForTier(tier) {
    if (tier === 'low') return 1.0;
    if (tier === 'mid') return 1.25;
    return 1.5;
  }

  var api = {
    STORAGE_KEY: STORAGE_KEY,
    THEME_HINT_SEEN_KEY: THEME_HINT_SEEN_KEY,
    ACTIVE_CLASS: ACTIVE_CLASS,
    MODE_FULL_CLASS: MODE_FULL_CLASS,
    MODE_STATIC_CLASS: MODE_STATIC_CLASS,
    STUDY_QUIET_CLASS: STUDY_QUIET_CLASS,
    ROUTE_BUSY_CLASS: ROUTE_BUSY_CLASS,
    THEME_MORPH_CLASS: THEME_MORPH_CLASS,
    SVG_NS: SVG_NS,
    MODE_META: MODE_META,
    state: state,
    helpers: {
      safeGetLocal: safeGetLocal,
      safeSetLocal: safeSetLocal,
      svgEl: svgEl,
      createRng: createRng,
      announce: announce,
      readThemeMode: readThemeMode,
      isInAppReducedMotion: isInAppReducedMotion,
      isOsReducedMotion: isOsReducedMotion,
      isReducedMotionActive: isReducedMotionActive,
      loadInitialMode: loadInitialMode,
      isPrinting: isPrinting,
      getActiveViewId: getActiveViewId,
      isQuietStudyView: isQuietStudyView,
      getAmbientProfileForView: getAmbientProfileForView,
      detectInitialQualityTier: detectInitialQualityTier,
      getDprCapForTier: getDprCapForTier
    }
  };

  if (global.Zincate && typeof global.Zincate.register === 'function') {
    global.Zincate.register('Effects.atmosphere.config', api);
  }
})(typeof window !== 'undefined' ? window : globalThis);
