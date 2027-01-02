/* ==========================================================================
   Zincate Lazy Theme Pack: Atmosphere (Conservatory Rain / Alpine Starlight)
   - CSS bundled strictly inside this lazy chunk.
   - ZERO MutationObservers — driven purely by ThemeHostContext subscriptions.
   - Strict mount() / unmount() cleanup for all listeners, rAFs, timers & DOM.
   ========================================================================== */
import '../../../../styles/effects/atmosphere-base.css';
import '../../../../styles/effects/atmosphere-motion.css';
import '../../../../styles/effects/overview-decor-base.css';
import '../../../../styles/effects/atmo-overview.css';

import '../../../effects/atmosphere/atmo-config.js';
import '../../../effects/atmosphere/atmo-scenes.js';
import '../../../effects/atmosphere/atmo-background.js';
import '../../../effects/atmosphere/atmo-rain-renderer.js';
import '../../../effects/atmosphere/atmo-glass-renderer.js';
import '../../../effects/atmosphere/atmo-sky-renderer.js';
import '../../../effects/atmosphere/atmo-canvas.js';
import '../../../effects/atmosphere/atmo-route-transition.js';
import '../../../effects/atmosphere/atmo-transition.js';
import '../../../effects/atmosphere/atmo-widgets.js';

import { isAmbientPausedByFocus, type RouteTransitionOptions, type ThemeHostContext, type ThemeHostSnapshot, type ThemeRuntimeModule } from '../../types';

interface AtmoNS {
  config: {
    ACTIVE_CLASS: string;
    MODE_FULL_CLASS: string;
    MODE_STATIC_CLASS: string;
    STUDY_QUIET_CLASS: string;
    state: Record<string, unknown>;
    helpers: {
      readThemeMode: () => boolean;
      isReducedMotionActive: () => boolean;
      isPrinting: () => boolean;
      getActiveViewId: () => string;
      getAmbientProfileForView: (viewId: string) => string;
      detectInitialQualityTier: () => string;
    };
  };
  scenes?: {
    syncHeroViewBox?: (opts: { lightSvg: unknown; darkSvg: unknown; isDark: boolean }) => void;
  };
  background?: {
    init: () => void;
    syncState: (patch: Record<string, unknown>) => void;
    destroy: () => void;
  };
  canvas?: {
    init: (opts: Record<string, unknown>) => void;
    syncState: (patch: Record<string, unknown>) => void;
    triggerCelebration?: (detail?: Record<string, unknown>) => unknown;
    destroy: () => void;
  };
  routeTransition?: {
    canRunRouteTransition: () => boolean;
    isRouteTransitionBusy: () => boolean;
    runRouteTransition: (opts: RouteTransitionOptions) => boolean;
    cancelRouteTransition: (opts?: { commitPending?: boolean }) => void;
    scheduleSpriteWarmup?: () => void;
    resizeCanvas?: () => void;
    hasCanvas?: () => boolean;
    destroy: () => void;
  };
  themeTransition?: {
    transitionTheme: (applyFn: () => void, opts?: Record<string, unknown>) => boolean;
    cancelThemeTransition: () => void;
    isThemeTransitionBusy: () => boolean;
  };
  widgets?: {
    injectHeroPanorama: () => void;
    syncHeroCopy: () => void;
    injectLogoOrnament: () => void;
    injectTopbarDecor: () => void;
    injectFooterScene: () => void;
    decorateSubjectCards: () => void;
    decorateDashboardBlocks?: () => void;
    syncDashboardAtmoProgress: () => void;
    syncDecorVisibility: () => void;
  };
}

function getAtmoNS(): AtmoNS | null {
  const w = window as unknown as { Zincate?: { Effects?: { atmosphere?: AtmoNS } } };
  return w.Zincate?.Effects?.atmosphere || null;
}

let mounted = false;
let currentSnap: ThemeHostSnapshot | null = null;
let cleanupFns: Array<() => void> = [];
let pendingSyncRaf = 0;
let resizeTimer: number | null = null;

function removeAtmoDomAndClasses(): void {
  const NS = getAtmoNS();
  const ids = [
    'atmoAmbientCanvas',
    'atmoHeroCanvas',
    'atmoCelebCanvas',
    'atmoRouteCanvas',
    'atmoPageBackdrop',
    'atmoThemeVeil',
    'atmoHeroContainer',
    'atmoLogoOrnament',
    'atmoTopbarDecor',
    'atmoProgressWidget',
    'atmoFooterScene',
    'atmoToggleWrap',
    'atmoThemeHint'
  ];
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.parentNode) el.parentNode.removeChild(el);
  });
  document
    .querySelectorAll('.atmo-card-rim, .atmo-card-accent, .atmo-card-ornament, .atmo-block-art, .atmo-subject-scene, .atmo-theme-morph-veil')
    .forEach((node) => {
      if (node.parentNode) node.parentNode.removeChild(node);
    });
  if (document.documentElement?.style) {
    document.documentElement.style.removeProperty('--atmo-grain-url');
  }

  if (document.body) {
    document.body.classList.remove(
      'atmo-active',
      'atmo-mode-full',
      'atmo-mode-static',
      'atmo-study-quiet',
      'atmo-study-ambient',
      'atmo-route-busy',
      'atmo-theme-morphing'
    );
    [
      'data-atmo-motion-root',
      'data-atmo-mode',
      'data-atmo-quiet',
      'data-atmo-reduced',
      'data-atmo-tab-hidden'
    ].forEach((attr) => document.body.removeAttribute(attr));
  }

  if (NS?.config?.state) {
    const S = NS.config.state;
    S.heroContainerEl = null;
    S.heroPanoramaEl = null;
    S.heroLightSvgEl = null;
    S.heroDarkSvgEl = null;
    S.heroCopyEl = null;
    S.heroTitleEl = null;
    S.heroSubEl = null;
    S.logoOrnamentEl = null;
    S.topbarDecorEl = null;
    S.footerSceneEl = null;
    S.toggleWrapEl = null;
    S.toggleBtnEl = null;
    S.modeMenuEl = null;
    S.suspended = true;
  }
}

function getProfile(_NS: AtmoNS, snap: ThemeHostSnapshot): string {
  return isAmbientPausedByFocus(snap) ? 'off' : 'full';
}

function applyBodyClasses(NS: AtmoNS, snap: ThemeHostSnapshot): { mode: 'full' | 'static'; profile: string; reduced: boolean } {
  const S = NS.config.state;
  const mode: 'full' | 'static' = snap.themeMode === 'static' ? 'static' : 'full';
  const profile = getProfile(NS, snap);
  const reduced = snap.reducedMotion;

  S.isDark = snap.colorMode === 'dark';
  S.mode = mode;
  S.suspended = false;
  S.isQuietView = profile === 'off';

  const body = document.body;
  if (body) {
    body.classList.toggle(NS.config.ACTIVE_CLASS, true);
    body.classList.toggle(NS.config.MODE_FULL_CLASS, mode === 'full');
    body.classList.toggle(NS.config.MODE_STATIC_CLASS, mode === 'static');
    body.classList.toggle(NS.config.STUDY_QUIET_CLASS, profile === 'off');
    body.classList.toggle('atmo-study-ambient', mode === 'full' && profile === 'study' && !reduced);
    body.setAttribute('data-atmo-motion-root', 'true');
    body.setAttribute('data-atmo-mode', mode);
  }

  return { mode, profile, reduced };
}

function syncCanvasAndBackdrop(NS: AtmoNS, snap: ThemeHostSnapshot): void {
  const S = NS.config.state;
  const isDark = snap.colorMode === 'dark';
  const { mode, profile, reduced } = applyBodyClasses(NS, snap);
  const hidden = Boolean(document.hidden);
  const printing = Boolean(NS.config.helpers.isPrinting() || S.browserPrinting);
  const rtBusy = Boolean(NS.routeTransition && NS.routeTransition.isRouteTransitionBusy());

  NS.background?.syncState({
    theme: isDark ? 'dark' : 'light',
    mode,
    profile,
    suspended: false,
    reducedMotion: reduced,
    tabHidden: hidden,
    printing
  });

  NS.canvas?.syncState({
    theme: isDark ? 'dark' : 'light',
    mode,
    profile,
    suspended: false,
    quiet: profile === 'off',
    reducedMotion: reduced,
    tabHidden: hidden,
    printing,
    routePaused: rtBusy,
    heroEl: (S.heroPanoramaEl as Element | null) || document.getElementById('atmoHeroPanorama')
  });
}

function syncDecorations(NS: AtmoNS, snap: ThemeHostSnapshot): void {
  const S = NS.config.state;
  const W = NS.widgets;
  if (!W) return;

  W.injectLogoOrnament();
  W.injectTopbarDecor();
  if (snap.routeView === 'subjects') {
    W.injectHeroPanorama();
    W.decorateSubjectCards();
  }
  W.decorateDashboardBlocks?.();
  W.injectFooterScene();
  W.syncHeroCopy();
  W.syncDecorVisibility();

  if (snap.routeView === 'dashboard') {
    W.syncDashboardAtmoProgress();
  } else {
    const oldProg = document.getElementById('atmoProgressWidget');
    if (oldProg && oldProg.parentNode) oldProg.parentNode.removeChild(oldProg);
  }

  if (NS.scenes?.syncHeroViewBox) {
    NS.scenes.syncHeroViewBox({
      lightSvg: S.heroLightSvgEl,
      darkSvg: S.heroDarkSvgEl,
      isDark: snap.colorMode === 'dark'
    });
  }
}

function scheduleSync(snap: ThemeHostSnapshot): void {
  currentSnap = snap;
  if (!mounted) return;
  if (pendingSyncRaf) window.cancelAnimationFrame(pendingSyncRaf);
  pendingSyncRaf = window.requestAnimationFrame(() => {
    pendingSyncRaf = 0;
    if (!mounted || !currentSnap) return;
    const NS = getAtmoNS();
    if (!NS) return;
    syncDecorations(NS, currentSnap);
    syncCanvasAndBackdrop(NS, currentSnap);
  });
}

const atmospherePack: ThemeRuntimeModule = {
  mount(host: ThemeHostContext) {
    const NS = getAtmoNS();
    if (!NS) return;
    if (mounted) {
      atmospherePack.unmount();
    }
    mounted = true;
    currentSnap = host.getSnapshot();

    const S = NS.config.state;
    S.qualityTier = NS.config.helpers.detectInitialQualityTier();
    const { mode, profile, reduced } = applyBodyClasses(NS, currentSnap);

    const W = NS.widgets;
    if (W) {
      W.injectLogoOrnament();
      W.injectTopbarDecor();
      if (currentSnap.routeView === 'subjects') {
        W.injectHeroPanorama();
        W.decorateSubjectCards();
      }
      W.decorateDashboardBlocks?.();
      W.injectFooterScene();
      W.syncHeroCopy();
      W.syncDecorVisibility();
      if (currentSnap.routeView === 'dashboard') {
        W.syncDashboardAtmoProgress();
      }
    }

    NS.background?.init();
    NS.background?.syncState({
      theme: currentSnap.colorMode,
      mode,
      profile,
      suspended: false,
      reducedMotion: reduced,
      tabHidden: Boolean(document.hidden),
      printing: NS.config.helpers.isPrinting()
    });

    NS.canvas?.init({
      rootEl: document.body,
      heroEl: S.heroPanoramaEl || document.getElementById('atmoHeroPanorama'),
      mountParent: document.body,
      theme: currentSnap.colorMode,
      mode,
      profile,
      suspended: false,
      quiet: profile === 'off',
      reducedMotion: reduced,
      qualityTier: S.qualityTier
    });

    syncCanvasAndBackdrop(NS, currentSnap);

    // Event listeners with strict cleanup tracking
    const onVisibility = () => {
      if (document.hidden) {
        NS.routeTransition?.cancelRouteTransition({ commitPending: true });
        NS.themeTransition?.cancelThemeTransition();
      }
      if (currentSnap) syncCanvasAndBackdrop(NS, currentSnap);
    };
    const onResize = () => {
      if (NS.routeTransition?.isRouteTransitionBusy()) {
        NS.routeTransition.resizeCanvas?.();
      }
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeTimer = null;
        if (!mounted) return;
        NS.scenes?.syncHeroViewBox?.({
          lightSvg: S.heroLightSvgEl,
          darkSvg: S.heroDarkSvgEl,
          isDark: NS.config.helpers.readThemeMode()
        });
        if (NS.routeTransition?.hasCanvas?.()) NS.routeTransition.resizeCanvas?.();
      }, 150);
    };
    const onBeforePrint = () => {
      S.browserPrinting = true;
      NS.routeTransition?.cancelRouteTransition({ commitPending: true });
      NS.themeTransition?.cancelThemeTransition();
      if (currentSnap) syncCanvasAndBackdrop(NS, currentSnap);
    };
    const onAfterPrint = () => {
      S.browserPrinting = false;
      if (currentSnap) syncCanvasAndBackdrop(NS, currentSnap);
    };
    const onRouteEnd = () => {
      if (currentSnap) scheduleSync(currentSnap);
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('beforeprint', onBeforePrint);
    window.addEventListener('afterprint', onAfterPrint);
    window.addEventListener('zincate:route-transition-end', onRouteEnd);

    cleanupFns = [
      () => document.removeEventListener('visibilitychange', onVisibility),
      () => window.removeEventListener('resize', onResize),
      () => window.removeEventListener('beforeprint', onBeforePrint),
      () => window.removeEventListener('afterprint', onAfterPrint),
      () => window.removeEventListener('zincate:route-transition-end', onRouteEnd)
    ];

    // Warm up route transition sprites only if user enabled canvas page transitions
    if (currentSnap.pageTransitions) {
      NS.routeTransition?.scheduleSpriteWarmup?.();
    }
  },

  update(snapshot: ThemeHostSnapshot) {
    scheduleSync(snapshot);
  },

  syncDom(snapshot: ThemeHostSnapshot) {
    currentSnap = snapshot;
    if (!mounted) return;
    if (pendingSyncRaf) {
      window.cancelAnimationFrame(pendingSyncRaf);
      pendingSyncRaf = 0;
    }
    const NS = getAtmoNS();
    if (!NS) return;
    applyBodyClasses(NS, snapshot);
    syncDecorations(NS, snapshot);
    syncCanvasAndBackdrop(NS, snapshot);
  },

  unmount() {
    mounted = false;
    currentSnap = null;
    if (pendingSyncRaf) {
      window.cancelAnimationFrame(pendingSyncRaf);
      pendingSyncRaf = 0;
    }
    if (resizeTimer !== null) {
      window.clearTimeout(resizeTimer);
      resizeTimer = null;
    }
    cleanupFns.forEach((fn) => {
      try { fn(); } catch { /* ignore */ }
    });
    cleanupFns = [];

    const NS = getAtmoNS();
    if (NS) {
      NS.routeTransition?.destroy();
      NS.themeTransition?.cancelThemeTransition();
      NS.canvas?.destroy();
      NS.background?.destroy();
    }
    removeAtmoDomAndClasses();
  },

  transitionTheme(applyFn, opts) {
    const NS = getAtmoNS();
    if (NS?.themeTransition?.transitionTheme) {
      return NS.themeTransition.transitionTheme(applyFn, opts);
    }
    applyFn();
    return false;
  },

  runRouteTransition(opts) {
    const NS = getAtmoNS();
    if (NS?.routeTransition?.canRunRouteTransition()) {
      return NS.routeTransition.runRouteTransition(opts);
    }
    opts.onCover?.();
    return false;
  },

  isRouteTransitionBusy() {
    const NS = getAtmoNS();
    return Boolean(NS?.routeTransition?.isRouteTransitionBusy());
  },

  cancelRouteTransition(opts) {
    getAtmoNS()?.routeTransition?.cancelRouteTransition(opts);
  },

  celebrate(detail) {
    return getAtmoNS()?.canvas?.triggerCelebration?.(detail || { source: 'api' });
  }
};

export default atmospherePack;
