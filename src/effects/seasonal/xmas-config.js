/* ==========================================================================
   Zincate Seasonal Effects (Christmas Edition) — Configuration, Shared State & Helpers
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY_V2 = 'zincate_xmas_mode_v2';
  var LEGACY_STORAGE_KEY = 'zincate_xmas_theme_v1';
  var THEME_CLASS = 'theme-xmas';
  var MODE_FULL_CLASS = 'xmas-mode-full';
  var MODE_STATIC_CLASS = 'xmas-mode-static';
  var STUDY_QUIET_CLASS = 'xmas-study-quiet';
  var STUDY_SNOW_CLASS = 'xmas-study-snow';
  var STUDY_SNOW_OFF_CLASS = 'study-snow-off';
  var AVALANCHE_BUSY_CLASS = 'xmas-avalanche-busy';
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

  var state = {
    mode: 'full',
    isDark: false,
    isQuietView: false,
    snowProfile: 'full',
    avalanchePausesSnow: false,
    qualityTier: 'high',
    osReducedMotionMql: typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null,
    resizeTimer: null,
    countdownTimer: null,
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
    return isInAppReducedMotion() || isOsReducedMotion();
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

  function getSnowProfileForView(vid) {
    if (vid === 'view-subjects' || vid === 'view-dashboard') return 'full';
    if (vid === 'view-practice' || vid === 'view-exam') return 'study';
    return 'off';
  }

  function getEffectTheme() {
    if (state.mode === 'full') return 'xmas';
    if (state.mode === 'off') return 'academic';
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
      EXAM_SCHEDULE: EXAM_SCHEDULE,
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
