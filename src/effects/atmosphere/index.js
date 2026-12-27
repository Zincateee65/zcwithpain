/* ==========================================================================
   Zincate Atmosphere — Orchestrator & Neutral Public API (Phase 5)
   Exposes window.ZINCATE_ATMOSPHERE (zero ZINCATE_XMAS runtime coexistence).
   Coordinates:
     - Single ambient Canvas (atmo-canvas.js)
     - Hero SVG scenes + micro-life (atmo-scenes.js)
     - Full-screen Route Transition (atmo-route-transition.js)
     - In-place Light <-> Dark Theme Transition (atmo-transition.js)
     - Accessible 3-mode control & neutral lobby schedule (atmo-widgets.js)
   ========================================================================== */
(function (global) {
  'use strict';

  var NS = global.Zincate && global.Zincate.Effects && global.Zincate.Effects.atmosphere;
  if (!NS || !NS.config) return;
  var C = NS.config;
  var S = C.state;
  var H = C.helpers;
  var pendingPostRouteSync = false;

  function getSchedule() {
    return global.Zincate && global.Zincate.Features &&
           global.Zincate.Features.subjects && global.Zincate.Features.subjects.schedule;
  }

  function syncCanvasState() {
    if (!NS.canvas || typeof NS.canvas.syncState !== 'function') return;
    var rtBusy = Boolean(NS.routeTransition && NS.routeTransition.isRouteTransitionBusy());
    var profile = typeof H.getAmbientProfileForView === 'function'
      ? H.getAmbientProfileForView(H.getActiveViewId())
      : (S.isQuietView ? 'off' : 'full');
    var themeName = H.readThemeMode() ? 'dark' : 'light';
    var reduced = H.isReducedMotionActive();
    var hidden = Boolean(document.hidden);
    var printing = Boolean(H.isPrinting() || S.browserPrinting);
    if (NS.background && typeof NS.background.syncState === 'function') {
      NS.background.syncState({
        theme: themeName,
        mode: S.mode,
        profile: profile,
        suspended: Boolean(S.suspended),
        reducedMotion: reduced,
        tabHidden: hidden,
        printing: printing
      });
    }
    NS.canvas.syncState({
      theme: themeName,
      mode: S.mode,
      profile: profile,
      suspended: Boolean(S.suspended),
      quiet: profile === 'off',
      reducedMotion: reduced,
      tabHidden: hidden,
      printing: printing,
      routePaused: rtBusy
    });
  }

  function syncViewClassesOnly() {
    if (S.suspended) return;
    var profile = typeof H.getAmbientProfileForView === 'function'
      ? H.getAmbientProfileForView(H.getActiveViewId())
      : 'full';
    S.isQuietView = profile === 'off';
    if (document.body) {
      var wantQuiet = S.mode !== 'off' && profile === 'off';
      var wantStudy = S.mode === 'full' && profile === 'study' && !H.isReducedMotionActive();
      if (document.body.classList.contains(C.STUDY_QUIET_CLASS) !== wantQuiet) {
        document.body.classList.toggle(C.STUDY_QUIET_CLASS, wantQuiet);
      }
      if (document.body.classList.contains('atmo-study-ambient') !== wantStudy) {
        document.body.classList.toggle('atmo-study-ambient', wantStudy);
      }
    }
    if (NS.widgets) {
      if (typeof NS.widgets.syncHeroCopy === 'function') NS.widgets.syncHeroCopy();
      if (typeof NS.widgets.syncDecorVisibility === 'function') NS.widgets.syncDecorVisibility();
    }
  }

  function syncViewState() {
    if (S.suspended) {
      syncCanvasState();
      return;
    }
    var profile = typeof H.getAmbientProfileForView === 'function'
      ? H.getAmbientProfileForView(H.getActiveViewId())
      : 'full';
    S.isQuietView = profile === 'off';
    if (document.body) {
      var wantQuiet = S.mode !== 'off' && profile === 'off';
      var wantStudy = S.mode === 'full' && profile === 'study' && !H.isReducedMotionActive();
      if (document.body.classList.contains(C.STUDY_QUIET_CLASS) !== wantQuiet) {
        document.body.classList.toggle(C.STUDY_QUIET_CLASS, wantQuiet);
      }
      if (document.body.classList.contains('atmo-study-ambient') !== wantStudy) {
        document.body.classList.toggle('atmo-study-ambient', wantStudy);
      }
    }
    if (NS.widgets) {
      if (typeof NS.widgets.syncHeroCopy === 'function') NS.widgets.syncHeroCopy();
      if (typeof NS.widgets.syncDecorVisibility === 'function') NS.widgets.syncDecorVisibility();
    }
    if (NS.scenes && typeof NS.scenes.syncHeroViewBox === 'function') {
      NS.scenes.syncHeroViewBox({
        lightSvg: S.heroLightSvgEl,
        darkSvg: S.heroDarkSvgEl,
        isDark: H.readThemeMode()
      });
    }
    syncCanvasState();
  }

  function setSuspended(flag, modeOverride) {
    S.suspended = Boolean(flag);
    if (modeOverride === 'full' || modeOverride === 'static' || modeOverride === 'off') {
      S.mode = modeOverride;
    }
    var body = document.body;
    if (S.suspended) {
      if (body) {
        body.classList.remove(C.ACTIVE_CLASS, C.MODE_FULL_CLASS, C.MODE_STATIC_CLASS, C.STUDY_QUIET_CLASS, 'atmo-study-ambient');
        if (body.getAttribute('data-atmo-mode') !== 'off') body.setAttribute('data-atmo-mode', 'off');
      }
      if (S.heroContainerEl) S.heroContainerEl.hidden = true;
      if (NS.routeTransition && NS.routeTransition.isRouteTransitionBusy()) {
        NS.routeTransition.cancelRouteTransition({ commitPending: false });
      }
      if (NS.themeTransition && NS.themeTransition.isThemeTransitionBusy()) {
        NS.themeTransition.cancelThemeTransition();
      }
      syncCanvasState();
      if (NS.widgets) {
        NS.widgets.syncSchedulePlacement();
        NS.widgets.syncMenuState();
        if (typeof NS.widgets.syncDecorVisibility === 'function') NS.widgets.syncDecorVisibility();
      }
      return S.suspended;
    }
    applyModeInternal(S.mode, false);
    return S.suspended;
  }

  function applyModeInternal(nextMode, persist) {
    if (nextMode !== 'full' && nextMode !== 'static' && nextMode !== 'off') return S.mode;
    S.mode = nextMode;
    if (persist) {
      H.safeSetLocal(C.STORAGE_KEY, S.mode);
    }

    var body = document.body;
    if (body) {
      var active = !S.suspended && S.mode !== 'off';
      body.classList.toggle(C.ACTIVE_CLASS, active);
      body.classList.toggle(C.MODE_FULL_CLASS, active && S.mode === 'full');
      body.classList.toggle(C.MODE_STATIC_CLASS, active && S.mode === 'static');
      body.setAttribute('data-atmo-motion-root', 'true');
      body.setAttribute('data-atmo-mode', S.suspended ? 'off' : S.mode);
    }

    if (S.heroContainerEl) {
      S.heroContainerEl.hidden = S.suspended || S.mode === 'off';
    }

    if ((S.suspended || S.mode !== 'full') && NS.routeTransition && NS.routeTransition.isRouteTransitionBusy()) {
      NS.routeTransition.cancelRouteTransition({ commitPending: true });
    }
    if ((S.suspended || S.mode !== 'full') && NS.themeTransition && NS.themeTransition.isThemeTransitionBusy()) {
      NS.themeTransition.cancelThemeTransition();
    }

    if (NS.widgets) {
      NS.widgets.syncSchedulePlacement();
      NS.widgets.syncMenuState();
    }
    syncViewState();

    if (global.ZINCATE_MOTION && typeof global.ZINCATE_MOTION.syncAllSegmentedIndicators === 'function') {
      global.requestAnimationFrame(function () {
        global.ZINCATE_MOTION.syncAllSegmentedIndicators(true, true);
      });
    }

    if (persist) {
      var meta = C.MODE_META[S.mode] || C.MODE_META.full;
      H.announce('Chế độ Atmosphere: ' + meta.label);
    }
    return S.mode;
  }

  function setMode(nextMode, persist) {
    if (nextMode !== 'full' && nextMode !== 'static' && nextMode !== 'off') return S.mode;
    if (global.ZINCATE_THEME && typeof global.ZINCATE_THEME.setMode === 'function' && !S.internalApplying) {
      S.internalApplying = true;
      try {
        return global.ZINCATE_THEME.setMode(nextMode, persist !== false);
      } finally {
        S.internalApplying = false;
      }
    }
    return applyModeInternal(nextMode, persist);
  }

  function cycleMode() {
    var order = ['full', 'static', 'off'];
    var next = order[(order.indexOf(S.mode) + 1) % order.length];
    return setMode(next, true);
  }

  function bindObservers() {
    if (typeof MutationObserver === 'function') {
      var htmlObs = new MutationObserver(function () {
        H.readThemeMode();
        if (NS.widgets) {
          NS.widgets.syncHeroCopy();
          if (typeof NS.widgets.syncDashboardAtmoProgress === 'function') NS.widgets.syncDashboardAtmoProgress();
        }
        if (NS.scenes) {
          NS.scenes.syncHeroViewBox({
            lightSvg: S.heroLightSvgEl,
            darkSvg: S.heroDarkSvgEl,
            isDark: S.isDark
          });
        }
        syncCanvasState();
      });
      htmlObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

      var lastPrintState = H.isPrinting();
      var bodyObs = new MutationObserver(function () {
        var nowPrinting = H.isPrinting();
        if (nowPrinting === lastPrintState) return;
        lastPrintState = nowPrinting;
        if (nowPrinting) {
          if (NS.routeTransition) NS.routeTransition.cancelRouteTransition({ commitPending: true });
          if (NS.themeTransition) NS.themeTransition.cancelThemeTransition();
        }
        syncCanvasState();
      });
      bodyObs.observe(document.body, { attributes: true, attributeFilter: ['class'] });

      var syncQueued = false;
      var scheduleSync = function () {
        if (syncQueued) return;
        syncQueued = true;
        var run = function () {
          syncQueued = false;
          if (NS.routeTransition && NS.routeTransition.isRouteTransitionBusy()) {
            pendingPostRouteSync = true;
            syncViewClassesOnly();
          } else {
            syncViewState();
          }
        };
        if (typeof Promise === 'function' && Promise.resolve) Promise.resolve().then(run);
        else global.setTimeout(run, 0);
      };

      var views = document.querySelectorAll('.view');
      for (var i = 0; i < views.length; i++) {
        var vObs = new MutationObserver(scheduleSync);
        vObs.observe(views[i], { attributes: true, attributeFilter: ['class'] });
      }

      var subjGrid = document.getElementById('subjectsGrid');
      if (subjGrid) {
        var gridObs = new MutationObserver(function () {
          if (!S.suspended && S.mode !== 'off' && NS.widgets && typeof NS.widgets.decorateSubjectCards === 'function') {
            NS.widgets.decorateSubjectCards();
          }
        });
        gridObs.observe(subjGrid, { childList: true });
      }

      var dashStats = document.getElementById('dashboardStats');
      if (dashStats) {
        var statsObs = new MutationObserver(function () {
          if (!S.suspended && S.mode !== 'off' && NS.widgets && typeof NS.widgets.syncDashboardAtmoProgress === 'function') {
            NS.widgets.syncDashboardAtmoProgress();
          }
        });
        statsObs.observe(dashStats, { childList: true, subtree: true, characterData: true });
      }

      var essayRoot = document.getElementById('essayDashboardRoot');
      if (essayRoot) {
        var essayObs = new MutationObserver(function () {
          if (!S.suspended && S.mode !== 'off' && NS.widgets && typeof NS.widgets.syncDashboardAtmoProgress === 'function') {
            NS.widgets.syncDashboardAtmoProgress();
          }
        });
        essayObs.observe(essayRoot, { attributes: true, attributeFilter: ['hidden'], childList: true });
      }
    }

    var onMotionChange = function () {
      if (NS.widgets) NS.widgets.syncMenuState();
      if (H.isReducedMotionActive()) {
        if (NS.routeTransition) NS.routeTransition.cancelRouteTransition({ commitPending: true });
        if (NS.themeTransition) NS.themeTransition.cancelThemeTransition();
      }
      syncViewState();
    };

    global.addEventListener('zincate:motion-change', onMotionChange);

    if (S.osReducedMotionMql) {
      if (typeof S.osReducedMotionMql.addEventListener === 'function') {
        S.osReducedMotionMql.addEventListener('change', onMotionChange);
      } else if (typeof S.osReducedMotionMql.addListener === 'function') {
        S.osReducedMotionMql.addListener(onMotionChange);
      }
    }

    global.addEventListener('hashchange', function () {
      if (NS.routeTransition && NS.routeTransition.isRouteTransitionBusy()) {
        pendingPostRouteSync = true;
        if (typeof Promise === 'function' && Promise.resolve) {
          Promise.resolve().then(syncViewClassesOnly);
        } else {
          syncViewClassesOnly();
        }
      } else {
        global.setTimeout(function () {
          syncViewState();
          if (NS.widgets && typeof NS.widgets.syncThemeHintPosition === 'function') {
            NS.widgets.syncThemeHintPosition();
          }
        }, 60);
      }
    });

    global.addEventListener('zincate:route-transition-end', function () {
      pendingPostRouteSync = false;
      syncViewState();
      if (NS.widgets && typeof NS.widgets.syncThemeHintPosition === 'function') {
        NS.widgets.syncThemeHintPosition();
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (NS.routeTransition) NS.routeTransition.cancelRouteTransition({ commitPending: true });
        if (NS.themeTransition) NS.themeTransition.cancelThemeTransition();
      } else {
        var sched = getSchedule();
        if (sched) sched.renderExamCountdown();
      }
      syncCanvasState();
    });

    global.addEventListener('resize', function () {
      if (NS.routeTransition && NS.routeTransition.isRouteTransitionBusy()) {
        NS.routeTransition.resizeCanvas();
      }
      if (S.resizeTimer) global.clearTimeout(S.resizeTimer);
      S.resizeTimer = global.setTimeout(function () {
        S.resizeTimer = null;
        if (NS.scenes) {
          NS.scenes.syncHeroViewBox({
            lightSvg: S.heroLightSvgEl,
            darkSvg: S.heroDarkSvgEl,
            isDark: H.readThemeMode()
          });
        }
        if (NS.routeTransition && NS.routeTransition.hasCanvas()) {
          NS.routeTransition.resizeCanvas();
        }
        if (NS.widgets && typeof NS.widgets.syncThemeHintPosition === 'function') {
          NS.widgets.syncThemeHintPosition();
        }
      }, 150);
    }, { passive: true });

    global.addEventListener('beforeprint', function () {
      S.browserPrinting = true;
      if (NS.routeTransition) NS.routeTransition.cancelRouteTransition({ commitPending: true });
      if (NS.themeTransition) NS.themeTransition.cancelThemeTransition();
      syncCanvasState();
    });
    global.addEventListener('afterprint', function () {
      S.browserPrinting = false;
      syncCanvasState();
    });

    S.countdownTimer = global.setInterval(function () {
      if (!document.hidden) {
        var sched = getSchedule();
        if (sched) sched.renderExamCountdown();
      }
    }, 60000);
  }

  function init() {
    H.readThemeMode();
    S.qualityTier = H.detectInitialQualityTier();
    S.mode = H.loadInitialMode();
    var savedPack = H.safeGetLocal('zincate_theme_pack_v1');
    S.suspended = savedPack === 'xmas';

    if (NS.widgets) {
      NS.widgets.injectModeControl();
      NS.widgets.injectHeroPanorama();
      if (typeof NS.widgets.injectLogoOrnament === 'function') NS.widgets.injectLogoOrnament();
      if (typeof NS.widgets.injectTopbarDecor === 'function') NS.widgets.injectTopbarDecor();
      if (typeof NS.widgets.injectFooterScene === 'function') NS.widgets.injectFooterScene();
    }

    var profile = typeof H.getAmbientProfileForView === 'function'
      ? H.getAmbientProfileForView(H.getActiveViewId())
      : 'full';

    if (NS.background && typeof NS.background.init === 'function') {
      NS.background.init();
      NS.background.syncState({
        theme: H.readThemeMode() ? 'dark' : 'light',
        mode: S.mode,
        profile: profile,
        suspended: S.suspended,
        reducedMotion: H.isReducedMotionActive(),
        tabHidden: Boolean(document.hidden),
        printing: H.isPrinting()
      });
    }

    if (NS.canvas && typeof NS.canvas.init === 'function') {
      NS.canvas.init({
        rootEl: document.body,
        heroEl: S.heroPanoramaEl,
        mountParent: document.body,
        theme: H.readThemeMode() ? 'dark' : 'light',
        mode: S.mode,
        profile: profile,
        suspended: S.suspended,
        quiet: profile === 'off',
        reducedMotion: H.isReducedMotionActive(),
        qualityTier: S.qualityTier
      });
    }

    bindObservers();
    if (S.suspended) {
      setSuspended(true, S.mode);
    } else {
      applyModeInternal(S.mode, false);
    }

    if (NS.routeTransition && typeof NS.routeTransition.scheduleSpriteWarmup === 'function') {
      NS.routeTransition.scheduleSpriteWarmup();
    }
  }

  var controllerApi = {
    syncViewState: syncViewState,
    setMode: setMode,
    setSuspended: setSuspended,
    cycleMode: cycleMode,
    init: init
  };

  if (global.Zincate && typeof global.Zincate.register === 'function') {
    global.Zincate.register('Effects.atmosphere.controller', controllerApi);
  }

  global.ZINCATE_ATMOSPHERE = {
    setMode: function (m) { return setMode(m, true); },
    getMode: function () { return S.mode; },
    setSuspended: setSuspended,
    isSuspended: function () { return Boolean(S.suspended); },
    cycleMode: cycleMode,
    isEnabled: function () { return !S.suspended && S.mode !== 'off'; },
    getQualityTier: function () { return S.qualityTier; },
    celebrate: function (detail) {
      return (NS.canvas && typeof NS.canvas.triggerCelebration === 'function')
        ? NS.canvas.triggerCelebration(detail || { source: 'api' })
        : { fired: false, reason: 'unavailable' };
    },
    getAmbientMetrics: function () {
      return (NS.canvas && typeof NS.canvas.getMetrics === 'function') ? NS.canvas.getMetrics() : null;
    },
    canRunRouteTransition: function () {
      return Boolean(NS.routeTransition && NS.routeTransition.canRunRouteTransition());
    },
    isRouteTransitionBusy: function () {
      return Boolean(NS.routeTransition && NS.routeTransition.isRouteTransitionBusy());
    },
    getRouteTransitionState: function () {
      return NS.routeTransition ? NS.routeTransition.getRouteTransitionState() : 'IDLE';
    },
    runRouteTransition: function (opts) {
      if (!NS.routeTransition) {
        if (opts && typeof opts.onCover === 'function') opts.onCover();
        return false;
      }
      return NS.routeTransition.runRouteTransition(opts);
    },
    runRouteReveal: function (opts) {
      return Boolean(NS.routeTransition && NS.routeTransition.runRouteReveal(opts));
    },
    cancelRouteTransition: function (opts) {
      if (NS.routeTransition) NS.routeTransition.cancelRouteTransition(opts);
    },
    getRouteTransitionMetrics: function () {
      return NS.routeTransition ? NS.routeTransition.getRouteTransitionMetrics() : null;
    },
    transitionTheme: function (applyFn, opts) {
      if (NS.themeTransition && typeof NS.themeTransition.transitionTheme === 'function') {
        return NS.themeTransition.transitionTheme(applyFn, opts);
      }
      if (typeof applyFn === 'function') applyFn();
      return false;
    },
    isThemeTransitionBusy: function () {
      return Boolean(NS.themeTransition && NS.themeTransition.isThemeTransitionBusy());
    },
    inspectRouteFrame: function (opts) {
      return (NS.routeTransition && typeof NS.routeTransition.inspectFrame === 'function')
        ? NS.routeTransition.inspectFrame(opts)
        : null;
    },
    clearInspectRouteFrame: function () {
      if (NS.routeTransition && typeof NS.routeTransition.clearInspectFrame === 'function') {
        NS.routeTransition.clearInspectFrame();
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
