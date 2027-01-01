/* ==========================================================================
   Zincate Seasonal Effects (Christmas Edition) — Configuration, Shared State & Helpers
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY_V2 = 'zincate_v3_theme_mode';
  var LEGACY_STORAGE_KEY = 'zincate_xmas_mode_v2';
  var LEGACY_STORAGE_KEY_V1 = 'zincate_xmas_theme_v1';
  var THEME_CLASS = 'theme-xmas';
  var MODE_FULL_CLASS = 'xmas-mode-full';
  var MODE_STATIC_CLASS = 'xmas-mode-static';
  var STUDY_QUIET_CLASS = 'xmas-study-quiet';
  var STUDY_SNOW_CLASS = 'xmas-study-snow';
  var STUDY_SNOW_OFF_CLASS = 'study-snow-off';
  var AVALANCHE_BUSY_CLASS = 'xmas-avalanche-busy';
  var SVG_NS = 'http://www.w3.org/2000/svg';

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

  var state = {
    mode: 'full',
    suspended: true,
    isDark: false,
    isQuietView: false,
    snowProfile: 'full',
    avalanchePausesSnow: false,
    qualityTier: 'high',
    osReducedMotionMql: typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null,
    resizeTimer: null,
    giftAutoTimer: null,
    // Shared DOM refs
    toggleWrapEl: null,
    toggleBtnEl: null,
    modeMenuEl: null,
    topbarGarlandEl: null,
    stringLightsEl: null,
    heroPanoramaEl: null,
    heroLightSvgEl: null,
    heroDarkSvgEl: null,
    footerSceneEl: null
  };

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
    state.isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function isInAppReducedMotion() {
    return Boolean(
      window.ZINCATE_MOTION &&
      typeof window.ZINCATE_MOTION.isReducedMotion === 'function' &&
      window.ZINCATE_MOTION.isReducedMotion()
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
    var storageSvc = window.Zincate && window.Zincate.Services && window.Zincate.Services.storage;
    if (storageSvc && typeof storageSvc.getThemeMode === 'function') {
      return storageSvc.getThemeMode();
    }
    var savedV3 = safeGetLocal(STORAGE_KEY_V2) || safeGetLocal(LEGACY_STORAGE_KEY);
    if (savedV3 === 'full' || savedV3 === 'static' || savedV3 === 'off') {
      return savedV3;
    }
    var legacy = safeGetLocal(LEGACY_STORAGE_KEY_V1);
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

  function isUserFocusMode() {
    if (window.ZINCATE_THEME && typeof window.ZINCATE_THEME.isFocusMode === 'function') {
      return Boolean(window.ZINCATE_THEME.isFocusMode());
    }
    return Boolean(document.body && document.body.classList.contains('zincate-focus-mode'));
  }

  function isQuietStudyView() {
    return isUserFocusMode();
  }

  function getSnowProfileForView() {
    return isUserFocusMode() ? 'off' : 'full';
  }

  function getEffectTheme() {
    if (state.suspended) return 'none';
    if (state.mode === 'full') return 'xmas';
    return 'none';
  }

  function detectInitialQualityTier() {
    var w = window.innerWidth || 1280;
    var cores = (window.navigator && window.navigator.hardwareConcurrency) || 4;
    var mem = (window.navigator && window.navigator.deviceMemory) || 4;
    if (w < 640 || cores <= 4 || mem <= 4) return 'low';
    if (w < 1280 || cores <= 8) return 'medium';
    return 'high';
  }

  function getAvalancheDprCap() {
    if (state.qualityTier === 'low') return 1.0;
    if (state.qualityTier === 'medium') return 1.15;
    return 1.25;
  }

  function getTargetFlakeCount(profile, theme) {
    var th = theme || getEffectTheme();
    if (th === 'none' || profile === 'off') return 0;
    var isMob = window.innerWidth < 640;
    if (th === 'academic') {
      if (profile === 'study') return isMob ? 10 : (state.qualityTier === 'low' ? 16 : 22);
      return isMob ? 24 : (state.qualityTier === 'low' ? 30 : (state.qualityTier === 'medium' ? 42 : 52));
    }
    if (profile === 'full') return isMob ? 38 : 74;
    if (profile === 'study') return isMob ? 14 : 28;
    return 0;
  }

  function pickStudyX(w) {
    if (w < 960) return Math.random() * w;
    var zone = Math.random();
    if (zone < 0.22) return Math.random() * (w * 0.14);               // left margin strip
    if (zone < 0.55) return w * (0.66 + Math.random() * 0.34);        // right gutter / below palette
    return Math.random() * w;                                         // gentle uniform fill
  }


  window.Zincate.register('Effects.seasonal', {
    config: {
      STORAGE_KEY_V2: STORAGE_KEY_V2,
      LEGACY_STORAGE_KEY: LEGACY_STORAGE_KEY,
      THEME_CLASS: THEME_CLASS,
      MODE_FULL_CLASS: MODE_FULL_CLASS,
      MODE_STATIC_CLASS: MODE_STATIC_CLASS,
      STUDY_QUIET_CLASS: STUDY_QUIET_CLASS,
      STUDY_SNOW_CLASS: STUDY_SNOW_CLASS,
      STUDY_SNOW_OFF_CLASS: STUDY_SNOW_OFF_CLASS,
      AVALANCHE_BUSY_CLASS: AVALANCHE_BUSY_CLASS,
      SVG_NS: SVG_NS,
      MODE_META: MODE_META,
      ORNAMENT_BY_CODE: ORNAMENT_BY_CODE,
      FINISH_BTN_IDS: FINISH_BTN_IDS,
      ACAD_SYMBOLS: ['A', '9.0', '10', '8.5']
    },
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
      getActiveSubjectId: getActiveSubjectId,
      isQuietStudyView: isQuietStudyView,
      getSnowProfileForView: getSnowProfileForView,
      getEffectTheme: getEffectTheme,
      detectInitialQualityTier: detectInitialQualityTier,
      getAvalancheDprCap: getAvalancheDprCap,
      getTargetFlakeCount: getTargetFlakeCount,
      pickStudyX: pickStudyX
    }
  });
})();
