/* ==========================================================================
   Zincate Seasonal Effects (Christmas Edition) — Orchestrator & Public API
   Exposes window.ZINCATE_XMAS with 100% backward-compatible signatures.
   ========================================================================== */
(function () {
  'use strict';

  var NS = window.Zincate.Effects.seasonal;
  var S = NS.state;
  var C = NS.config;
  var H = NS.helpers;
  var THEME_CLASS = C.THEME_CLASS;
  var MODE_FULL_CLASS = C.MODE_FULL_CLASS;
  var MODE_STATIC_CLASS = C.MODE_STATIC_CLASS;
  var STUDY_QUIET_CLASS = C.STUDY_QUIET_CLASS;
  var STUDY_SNOW_CLASS = C.STUDY_SNOW_CLASS;
  var STORAGE_KEY_V2 = C.STORAGE_KEY_V2;
  var FINISH_BTN_IDS = C.FINISH_BTN_IDS;
  var STUDY_SNOW_OFF_CLASS = C.STUDY_SNOW_OFF_CLASS;
  var LEGACY_STORAGE_KEY = C.LEGACY_STORAGE_KEY;
  var MODE_META = C.MODE_META;
  var safeSetLocal = H.safeSetLocal;
  var announce = H.announce;
  var readThemeMode = H.readThemeMode;
  var isReducedMotionActive = H.isReducedMotionActive;
  var isPrinting = H.isPrinting;
  var loadInitialMode = H.loadInitialMode;
  var getActiveViewId = H.getActiveViewId;
  var isQuietStudyView = H.isQuietStudyView;
  var getSnowProfileForView = H.getSnowProfileForView;
  var getEffectTheme = H.getEffectTheme;
  var detectInitialQualityTier = H.detectInitialQualityTier;

  /* ----------------------------------------------------------------------
     10. STATE SYNCHRONIZATION & OBSERVERS
     ---------------------------------------------------------------------- */
  function syncViewState() {
    if (S.suspended) return;
    var vid = getActiveViewId();
    S.isQuietView = isQuietStudyView();
    var nextProfile = getSnowProfileForView(vid);
    var th = getEffectTheme();
    var studySnowOn = th !== 'none' && nextProfile === 'study' && !isReducedMotionActive();
    if (document.body) {
      document.body.classList.toggle(STUDY_QUIET_CLASS, S.mode !== 'off' && S.isQuietView);
      document.body.classList.toggle(STUDY_SNOW_CLASS, studySnowOn);
      document.body.classList.toggle(STUDY_SNOW_OFF_CLASS, nextProfile === 'off');
    }
    if (nextProfile !== S.snowProfile) {
      S.snowProfile = nextProfile;
      NS.snowfall.syncFlakePoolForProfile(S.snowProfile);
    }
    if (S.mode !== 'off') {
      NS.widgets.decorateSubjectCards();
      NS.widgets.syncDashboardProgressTree();
      NS.widgets.attachGiftRevealIfNeeded();
    } else {
      var ptree = document.getElementById('xmasProgressTree');
      if (ptree) ptree.remove();
    }
    if (NS.scenes && typeof NS.scenes.syncBackdropState === 'function') {
      NS.scenes.syncBackdropState({
        suspended: Boolean(S.suspended),
        mode: S.mode,
        profile: S.snowProfile,
        reducedMotion: isReducedMotionActive(),
        tabHidden: document.visibilityState !== 'visible',
        printing: isPrinting()
      });
    }
    NS.snowfall.syncSnowLoop();
  }

  function setSuspended(flag) {
    S.suspended = Boolean(flag);
    var body = document.body;
    if (S.suspended) {
      if (body) {
        body.classList.remove(THEME_CLASS, MODE_FULL_CLASS, MODE_STATIC_CLASS, STUDY_QUIET_CLASS, STUDY_SNOW_CLASS, STUDY_SNOW_OFF_CLASS);
      }
      if (S.topbarGarlandEl) S.topbarGarlandEl.hidden = true;
      if (S.stringLightsEl) S.stringLightsEl.hidden = true;
      if (S.heroPanoramaEl) S.heroPanoramaEl.hidden = true;
      if (S.footerSceneEl) S.footerSceneEl.hidden = true;
      var ptree = document.getElementById('xmasProgressTree');
      if (ptree) ptree.remove();
      if (NS.scenes && typeof NS.scenes.syncBackdropState === 'function') {
        NS.scenes.syncBackdropState({
          suspended: true,
          mode: S.mode,
          profile: 'off',
          reducedMotion: isReducedMotionActive(),
          tabHidden: document.visibilityState !== 'visible',
          printing: isPrinting()
        });
      }
      NS.snowfall.stopSnow();
      NS.confetti.stopConfetti();
      if (NS.avalanche.isAvalancheBusy()) {
        NS.avalanche.cancelAvalanche({ commitPending: false });
      }
    } else {
      setMode(S.mode, false);
    }
    return S.suspended;
  }

  function setMode(nextMode, persist) {
    if (nextMode !== 'full' && nextMode !== 'static' && nextMode !== 'off') return S.mode;
    var changed = nextMode !== S.mode;
    S.mode = nextMode;
    if (persist) {
      var storageSvc = window.Zincate && window.Zincate.Services && window.Zincate.Services.storage;
      if (storageSvc && typeof storageSvc.setThemeMode === 'function') {
        storageSvc.setThemeMode(S.mode);
      } else {
        safeSetLocal(STORAGE_KEY_V2, S.mode);
      }
    }
    if (S.suspended) return S.mode;

    function commitMode() {
      var body = document.body;
      if (body) {
        body.classList.toggle(THEME_CLASS, S.mode !== 'off');
        body.classList.toggle(MODE_FULL_CLASS, S.mode === 'full');
        body.classList.toggle(MODE_STATIC_CLASS, S.mode === 'static');
      }

      var hideDecor = S.mode === 'off';
      if (S.topbarGarlandEl) S.topbarGarlandEl.hidden = hideDecor;
      if (S.stringLightsEl) S.stringLightsEl.hidden = hideDecor;
      if (S.heroPanoramaEl) S.heroPanoramaEl.hidden = hideDecor;
      if (S.footerSceneEl) S.footerSceneEl.hidden = hideDecor;

      if (S.mode !== 'full') {
        NS.confetti.stopConfetti();
      }
      if (NS.avalanche.isAvalancheBusy()) {
        NS.avalanche.cancelAvalanche({ commitPending: true });
      }
      NS.snowfall.syncFlakePoolForProfile(S.snowProfile);

      NS.widgets.syncMenuState();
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
        window.ZINCATE_MOTION.pulseSnowSpin(S.toggleBtnEl);
      }
    } else {
      commitMode();
    }

    if (persist) {
      announce('Chế độ Giáng sinh: ' + MODE_META[S.mode].label);
    }
    return S.mode;
  }

  function cycleMode() {
    var order = ['full', 'static', 'off'];
    var next = order[(order.indexOf(S.mode) + 1) % order.length];
    return setMode(next, true);
  }

  function bindObservers() {
    if (typeof MutationObserver === 'function') {
      var htmlObs = new MutationObserver(function () {
        readThemeMode();
        NS.scenes.syncHeroViewBox();
      });
      htmlObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

      var bodyObs = new MutationObserver(function () {
        if (S.suspended) return;
        if (isPrinting()) {
          NS.snowfall.stopSnow();
          NS.confetti.stopConfetti();
          NS.avalanche.cancelAvalanche({ commitPending: true });
        } else {
          NS.snowfall.syncSnowLoop();
        }
        if (NS.scenes && typeof NS.scenes.syncBackdropState === 'function') {
          NS.scenes.syncBackdropState({
            suspended: Boolean(S.suspended),
            mode: S.mode,
            profile: S.snowProfile,
            reducedMotion: isReducedMotionActive(),
            tabHidden: document.visibilityState !== 'visible',
            printing: isPrinting()
          });
        }
      });
      bodyObs.observe(document.body, { attributes: true, attributeFilter: ['class'] });

      var grid = document.getElementById('subjectsGrid');
      if (grid) {
        var gridObs = new MutationObserver(function () {
          if (!S.suspended && S.mode !== 'off') NS.widgets.decorateSubjectCards();
        });
        gridObs.observe(grid, { childList: true });
      }

      var dashStats = document.getElementById('dashboardStats');
      if (dashStats) {
        var dsObs = new MutationObserver(function () {
          if (!S.suspended) NS.widgets.syncDashboardProgressTree();
        });
        dsObs.observe(dashStats, { childList: true, subtree: true });
      }

      var essayRoot = document.getElementById('essayDashboardRoot');
      if (essayRoot) {
        var erObs = new MutationObserver(function (mutations) {
          if (S.suspended) return;
          for (var i = 0; i < mutations.length; i++) {
            if (mutations[i].target === essayRoot || (mutations[i].addedNodes && mutations[i].addedNodes.length)) {
              if (!essayRoot.querySelector('#xmasProgressTree')) {
                NS.widgets.syncDashboardProgressTree();
              }
              break;
            }
          }
        });
        erObs.observe(essayRoot, { childList: true, attributes: true, attributeFilter: ['hidden'] });
      }

      var resultHero = document.getElementById('examResultHero');
      if (resultHero) {
        var resObs = new MutationObserver(function () {
          if (!S.suspended) NS.widgets.attachGiftRevealIfNeeded();
        });
        resObs.observe(resultHero, { childList: true, subtree: true });
      }

      var syncQueued = false;
      function scheduleSyncViewState() {
        if (S.suspended || syncQueued) return;
        syncQueued = true;
        var run = function () {
          syncQueued = false;
          syncViewState();
        };
        if (typeof Promise === 'function' && Promise.resolve) {
          Promise.resolve().then(run);
        } else {
          window.setTimeout(run, 0);
        }
      }

      var views = document.querySelectorAll('.view');
      for (var i = 0; i < views.length; i++) {
        var vObs = new MutationObserver(scheduleSyncViewState);
        vObs.observe(views[i], { attributes: true, attributeFilter: ['class'] });
      }
    }

    window.addEventListener('zincate:motion-change', function () {
      NS.widgets.syncMenuState();
      if (isReducedMotionActive()) {
        NS.avalanche.cancelAvalanche({ commitPending: true });
      }
      syncViewState();
    });

    if (S.osReducedMotionMql) {
      var onOsMotionChange = function () {
        NS.widgets.syncMenuState();
        if (isReducedMotionActive()) {
          NS.avalanche.cancelAvalanche({ commitPending: true });
        }
        syncViewState();
      };
      if (typeof S.osReducedMotionMql.addEventListener === 'function') {
        S.osReducedMotionMql.addEventListener('change', onOsMotionChange);
      } else if (typeof S.osReducedMotionMql.addListener === 'function') {
        S.osReducedMotionMql.addListener(onOsMotionChange);
      }
    }

    window.addEventListener('hashchange', function () {
      if (S.suspended) return;
      if (NS.avalanche.isAvalancheBusy()) {
        if (typeof Promise === 'function' && Promise.resolve) {
          Promise.resolve().then(syncViewState);
        } else {
          syncViewState();
        }
      } else {
        window.setTimeout(syncViewState, 60);
      }
    });

    window.addEventListener('zincate:avalanche-end', function () {
      if (S.suspended) return;
      if (S.pendingPostAvalancheSync) {
        S.pendingPostAvalancheSync = false;
        syncViewState();
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (S.suspended) return;
      if (document.visibilityState === 'hidden') {
        NS.snowfall.stopSnow();
        NS.confetti.stopConfetti();
        NS.avalanche.cancelAvalanche({ commitPending: true });
      } else {
        NS.snowfall.syncSnowLoop();
      }
      if (NS.scenes && typeof NS.scenes.syncBackdropState === 'function') {
        NS.scenes.syncBackdropState({
          suspended: Boolean(S.suspended),
          mode: S.mode,
          profile: S.snowProfile,
          reducedMotion: isReducedMotionActive(),
          tabHidden: document.visibilityState !== 'visible',
          printing: isPrinting()
        });
      }
    });

    window.addEventListener('resize', function () {
      if (S.suspended) return;
      if (NS.avalanche.isAvalancheBusy()) {
        NS.avalanche.resizeAvalancheCanvas();
      }
      if (S.resizeTimer) window.clearTimeout(S.resizeTimer);
      S.resizeTimer = window.setTimeout(function () {
        S.resizeTimer = null;
        NS.scenes.syncHeroViewBox();
        NS.snowfall.resizeSnowCanvas();
        if (NS.avalanche.hasCanvas()) NS.avalanche.resizeAvalancheCanvas();
      }, 150);
    }, { passive: true });

    window.addEventListener('beforeprint', function () {
      NS.snowfall.stopSnow();
      NS.confetti.stopConfetti();
      NS.avalanche.cancelAvalanche({ commitPending: true });
      if (NS.scenes && typeof NS.scenes.syncBackdropState === 'function') {
        NS.scenes.syncBackdropState({ suspended: Boolean(S.suspended), mode: S.mode, profile: S.snowProfile, printing: true });
      }
    });
    window.addEventListener('afterprint', function () {
      if (!S.suspended) NS.snowfall.syncSnowLoop();
      if (NS.scenes && typeof NS.scenes.syncBackdropState === 'function') {
        NS.scenes.syncBackdropState({ suspended: Boolean(S.suspended), mode: S.mode, profile: S.snowProfile, printing: false });
      }
    });

    document.addEventListener('click', function (ev) {
      if (S.suspended || S.mode !== 'full') return;
      var btn = ev.target && typeof ev.target.closest === 'function' ? ev.target.closest('button') : null;
      if (btn && !btn.disabled && FINISH_BTN_IDS[btn.id]) {
        window.setTimeout(NS.confetti.launchConfetti, 120);
      }
    }, true);
  }

  function init() {
    readThemeMode();
    S.qualityTier = detectInitialQualityTier();
    S.mode = loadInitialMode();
    var storageSvc = window.Zincate && window.Zincate.Services && window.Zincate.Services.storage;
    var savedPack = (storageSvc && typeof storageSvc.getThemePack === 'function')
      ? storageSvc.getThemePack()
      : (H.safeGetLocal('zincate_v3_theme_pack') || H.safeGetLocal('zincate_theme_pack_v1'));
    S.suspended = savedPack !== 'xmas';

    NS.widgets.injectModeControl();
    if (NS.scenes && typeof NS.scenes.injectPageBackdrop === 'function') {
      NS.scenes.injectPageBackdrop();
    }
    NS.scenes.injectTopbarDecor();
    NS.widgets.injectHeroPanorama();
    NS.scenes.injectFooterScene();
    bindObservers();
    if (S.suspended) {
      setSuspended(true);
    } else {
      NS.widgets.decorateSubjectCards();
      setMode(S.mode, false);
    }
    NS.avalanche.scheduleSpriteWarmup();
  }

  window.Zincate.register('Effects.seasonal.controller', {
    syncViewState: syncViewState,
    setMode: setMode,
    setSuspended: setSuspended,
    cycleMode: cycleMode,
    init: init
  });

  window.ZINCATE_XMAS = {
    setMode: function (m) { return setMode(m, true); },
    getMode: function () { return S.mode; },
    setSuspended: setSuspended,
    isSuspended: function () { return Boolean(S.suspended); },
    isSnowRunning: NS.snowfall.isRunning,
    toggle: cycleMode,
    enable: function () { return setMode('full', true); },
    disable: function () { return setMode('off', true); },
    isEnabled: function () { return S.mode !== 'off'; },
    celebrate: NS.confetti.launchConfetti,
    canRunAvalanche: NS.avalanche.canRunAvalanche,
    isAvalancheBusy: NS.avalanche.isAvalancheBusy,
    getAvalancheState: NS.avalanche.getAvalancheState,
    getSnowProfile: function () { return S.snowProfile; },
    getSnowFlakeCount: NS.snowfall.getFlakeCount,
    getEffectTheme: getEffectTheme,
    getQualityTier: function () { return S.qualityTier; },
    getPerfMetrics: NS.avalanche.getPerfMetrics,
    runAvalancheTransition: NS.avalanche.runAvalancheTransition,
    runAvalancheReveal: NS.avalanche.runAvalancheReveal,
    cancelAvalanche: NS.avalanche.cancelAvalanche
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
