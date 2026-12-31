/* ==========================================================================
   Zincate Unified Theme Pack Manager
   Coordinates mutual exclusion between:
     - 'atmosphere' (Nhà kính Ngày mưa / Đêm sao Đài thiên văn)
     - 'xmas'       (Sáng Giáng sinh / Đêm Noel)
     - 'off'        (Original clean Zincate Study Suite)
   Strict Classic Script + IIFE (zero ES modules, zero innerHTML, zero deps).
   ========================================================================== */
(function (global) {
  'use strict';

  var PACK_KEY = 'zincate_v3_theme_pack';
  var MODE_KEY = 'zincate_v3_theme_mode';
  var LEGACY_PACK_KEY = 'zincate_theme_pack_v1';
  var LEGACY_MODE_KEY = 'zincate_atmosphere_mode_v1';

  var state = {
    pack: 'atmosphere',
    mode: 'full',
    applying: false,
    initialized: false
  };

  function getStorageSvc() {
    return global.Zincate && global.Zincate.Services && global.Zincate.Services.storage;
  }

  function safeGet(key, fallbackKey) {
    try {
      var v = global.localStorage.getItem(key);
      if (v !== null) return v;
      if (fallbackKey) return global.localStorage.getItem(fallbackKey);
      return null;
    } catch (e) { return null; }
  }

  function safeSet(key, val) {
    var st = getStorageSvc();
    if (st && typeof st.safeSetItem === 'function') {
      st.safeSetItem(key, val, { silent: true });
      return;
    }
    try { global.localStorage.setItem(key, val); } catch (e) {}
  }

  function announce(msg) {
    var sr = document.getElementById('srStatus');
    if (!sr) return;
    sr.textContent = '';
    global.setTimeout(function () { sr.textContent = msg; }, 20);
  }

  function getAtmo() {
    return global.ZINCATE_ATMOSPHERE || null;
  }

  function getXmas() {
    return global.ZINCATE_XMAS || null;
  }

  function getAtmoWidgets() {
    return global.Zincate && global.Zincate.Effects &&
           global.Zincate.Effects.atmosphere && global.Zincate.Effects.atmosphere.widgets;
  }

  function loadInitial() {
    var st = getStorageSvc();
    if (st && typeof st.getThemePack === 'function' && typeof st.getThemeMode === 'function') {
      state.pack = st.getThemePack();
      state.mode = st.getThemeMode();
      return;
    }
    var p = safeGet(PACK_KEY, LEGACY_PACK_KEY);
    state.pack = (p === 'xmas' || p === 'atmosphere') ? p : 'atmosphere';
    var m = safeGet(MODE_KEY, LEGACY_MODE_KEY);
    state.mode = (m === 'full' || m === 'static' || m === 'off') ? m : 'full';
  }

  function cancelRunningTransitions() {
    var atmo = getAtmo();
    var xmas = getXmas();
    if (atmo && typeof atmo.isRouteTransitionBusy === 'function' && atmo.isRouteTransitionBusy()) {
      atmo.cancelRouteTransition({ commitPending: true });
    }
    if (xmas && typeof xmas.isAvalancheBusy === 'function' && xmas.isAvalancheBusy()) {
      xmas.cancelAvalanche({ commitPending: true });
    }
  }

  function applySelection(nextPack, nextMode, persist) {
    if (nextPack !== 'atmosphere' && nextPack !== 'xmas') nextPack = state.pack;
    if (nextMode !== 'full' && nextMode !== 'static' && nextMode !== 'off') nextMode = state.mode;

    var prevPack = state.pack;
    var prevMode = state.mode;
    state.pack = nextPack;
    state.mode = nextMode;

    if (persist) {
      safeSet(PACK_KEY, state.pack);
      safeSet(MODE_KEY, state.mode);
    }

    if (state.applying) return { pack: state.pack, mode: state.mode };
    state.applying = true;

    try {
      cancelRunningTransitions();
      var atmo = getAtmo();
      var xmas = getXmas();
      var widgets = getAtmoWidgets();

      if (state.mode === 'off') {
        if (atmo && typeof atmo.setSuspended === 'function') {
          atmo.setSuspended(true, 'off');
        }
        if (xmas && typeof xmas.setSuspended === 'function') {
          xmas.setSuspended(true);
        }
        if (document.body) {
          document.body.classList.remove(
            'atmo-active', 'atmo-mode-full', 'atmo-mode-static', 'atmo-study-quiet', 'atmo-study-ambient',
            'theme-xmas', 'xmas-mode-full', 'xmas-mode-static', 'xmas-study-quiet', 'xmas-study-snow', 'study-snow-off'
          );
        }
      } else if (state.pack === 'xmas') {
        if (atmo && typeof atmo.setSuspended === 'function') {
          atmo.setSuspended(true, state.mode);
        }
        if (xmas) {
          if (typeof xmas.setMode === 'function') {
            var xNS = global.Zincate && global.Zincate.Effects && global.Zincate.Effects.seasonal;
            if (xNS && xNS.controller && typeof xNS.controller.setMode === 'function') {
              xNS.controller.setMode(state.mode, false);
            } else {
              xmas.setMode(state.mode);
            }
          }
          if (typeof xmas.setSuspended === 'function') {
            xmas.setSuspended(false);
          }
        }
      } else {
        if (xmas && typeof xmas.setSuspended === 'function') {
          xmas.setSuspended(true);
        }
        if (atmo && typeof atmo.setSuspended === 'function') {
          atmo.setSuspended(false, state.mode);
        }
      }

      if (widgets) {
        if (typeof widgets.syncMenuState === 'function') widgets.syncMenuState();
      }

      if (global.ZINCATE_MOTION) {
        if (typeof global.ZINCATE_MOTION.initHeroAmbient === 'function') {
          global.ZINCATE_MOTION.initHeroAmbient();
        }
        if (typeof global.ZINCATE_MOTION.syncAllSegmentedIndicators === 'function') {
          global.requestAnimationFrame(function () {
            global.ZINCATE_MOTION.syncAllSegmentedIndicators(true, true);
          });
        }
      }

      if (persist && (prevPack !== state.pack || prevMode !== state.mode)) {
        var packLabel = state.pack === 'xmas' ? 'Giáng sinh' : 'Khí quyển';
        var modeLabel = state.mode === 'full' ? 'Đầy đủ' : (state.mode === 'static' ? 'Tĩnh' : 'Tắt');
        announce(state.mode === 'off' ? 'Đã tắt chủ đề giao diện' : ('Chủ đề: ' + packLabel + ' (' + modeLabel + ')'));
      }
    } finally {
      state.applying = false;
    }

    return { pack: state.pack, mode: state.mode };
  }

  function setPack(nextPack, persist) {
    if (nextPack !== 'atmosphere' && nextPack !== 'xmas') return state.pack;
    var nextMode = state.mode === 'off' ? 'full' : state.mode;
    applySelection(nextPack, nextMode, persist !== false);
    return state.pack;
  }

  function setMode(nextMode, persist) {
    if (nextMode !== 'full' && nextMode !== 'static' && nextMode !== 'off') return state.mode;
    applySelection(state.pack, nextMode, persist !== false);
    return state.mode;
  }

  function isPackActive(pack) {
    return state.mode !== 'off' && state.pack === pack;
  }

  /* Unified Route Transition Facade */
  function canRunRouteTransition() {
    if (state.mode !== 'full') return false;
    if (state.pack === 'xmas') {
      var xmas = getXmas();
      return Boolean(xmas && typeof xmas.canRunAvalanche === 'function' && xmas.canRunAvalanche());
    }
    var atmo = getAtmo();
    return Boolean(atmo && typeof atmo.canRunRouteTransition === 'function' && atmo.canRunRouteTransition());
  }

  function isRouteTransitionBusy() {
    var atmo = getAtmo();
    var xmas = getXmas();
    return Boolean(
      (atmo && typeof atmo.isRouteTransitionBusy === 'function' && atmo.isRouteTransitionBusy()) ||
      (xmas && typeof xmas.isAvalancheBusy === 'function' && xmas.isAvalancheBusy())
    );
  }

  function runRouteTransition(opts) {
    if (state.mode !== 'full') {
      if (opts && typeof opts.onCover === 'function') opts.onCover();
      return false;
    }
    if (state.pack === 'xmas') {
      var xmas = getXmas();
      if (xmas && typeof xmas.runAvalancheTransition === 'function') {
        return xmas.runAvalancheTransition(opts);
      }
    } else {
      var atmo = getAtmo();
      if (atmo && typeof atmo.runRouteTransition === 'function') {
        return atmo.runRouteTransition(opts);
      }
    }
    if (opts && typeof opts.onCover === 'function') opts.onCover();
    return false;
  }

  function runRouteReveal(opts) {
    if (state.mode !== 'full') return false;
    if (state.pack === 'xmas') {
      var xmas = getXmas();
      return Boolean(xmas && typeof xmas.runAvalancheReveal === 'function' && xmas.runAvalancheReveal(opts));
    }
    var atmo = getAtmo();
    return Boolean(atmo && typeof atmo.runRouteReveal === 'function' && atmo.runRouteReveal(opts));
  }

  function cancelRouteTransition(opts) {
    var atmo = getAtmo();
    var xmas = getXmas();
    if (atmo && typeof atmo.cancelRouteTransition === 'function') atmo.cancelRouteTransition(opts);
    if (xmas && typeof xmas.cancelAvalanche === 'function') xmas.cancelAvalanche(opts);
  }

  /* Unified In-Place Theme Transition Facade (Light <-> Dark) */
  function transitionTheme(applyFn, opts) {
    if (state.pack === 'atmosphere' && state.mode !== 'off') {
      var atmo = getAtmo();
      if (atmo && typeof atmo.transitionTheme === 'function') {
        return atmo.transitionTheme(applyFn, opts);
      }
    }
    if (global.ZINCATE_MOTION && typeof global.ZINCATE_MOTION.transitionTheme === 'function') {
      return global.ZINCATE_MOTION.transitionTheme(applyFn, opts);
    }
    if (typeof applyFn === 'function') applyFn();
    return false;
  }

  function init() {
    if (state.initialized) return;
    state.initialized = true;
    loadInitial();
    applySelection(state.pack, state.mode, false);
  }

  var api = {
    PACK_KEY: PACK_KEY,
    MODE_KEY: MODE_KEY,
    getPack: function () { return state.pack; },
    getMode: function () { return state.mode; },
    isPackActive: isPackActive,
    setPack: setPack,
    setMode: setMode,
    applySelection: applySelection,
    canRunRouteTransition: canRunRouteTransition,
    isRouteTransitionBusy: isRouteTransitionBusy,
    runRouteTransition: runRouteTransition,
    runRouteReveal: runRouteReveal,
    cancelRouteTransition: cancelRouteTransition,
    transitionTheme: transitionTheme,
    init: init
  };

  global.ZINCATE_THEME = api;
  if (global.Zincate && typeof global.Zincate.register === 'function') {
    global.Zincate.register('Effects.themeManager', api);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
