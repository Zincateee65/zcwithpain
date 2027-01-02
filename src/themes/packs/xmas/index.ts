/* ==========================================================================
   Zincate Lazy Theme Pack: Xmas (Snow Village / Cozy Fireplace)
   - CSS bundled strictly inside this lazy chunk.
   - ZERO MutationObservers — driven purely by ThemeHostContext subscriptions.
   - Strict mount() / unmount() cleanup for all listeners, rAFs, timers & DOM.
   ========================================================================== */
import '../../../../styles/effects/seasonal-xmas.css';
import '../../../../styles/effects/seasonal-xmas-motion.css';
import '../../../../styles/effects/overview-decor-base.css';
import '../../../../styles/effects/xmas-overview.css';

import '../../../effects/seasonal/xmas-config.js';
import '../../../effects/seasonal/xmas-scenes.js';
import '../../../effects/seasonal/santa-avalanche.js';
import '../../../effects/seasonal/avalanche.js';
import '../../../effects/seasonal/snowfall.js';
import '../../../effects/seasonal/confetti.js';
import '../../../effects/seasonal/xmas-widgets.js';

import { isAmbientPausedByFocus, type RouteTransitionOptions, type ThemeHostContext, type ThemeHostSnapshot, type ThemeRuntimeModule } from '../../types';

interface XmasNS {
  state: Record<string, unknown>;
  config: {
    THEME_CLASS: string;
    MODE_FULL_CLASS: string;
    MODE_STATIC_CLASS: string;
    STUDY_QUIET_CLASS: string;
    STUDY_SNOW_CLASS: string;
    STUDY_SNOW_OFF_CLASS: string;
    FINISH_BTN_IDS: Record<string, boolean>;
  };
  helpers: {
    readThemeMode: () => boolean;
    isReducedMotionActive: () => boolean;
    isPrinting: () => boolean;
    getActiveViewId: () => string;
    isQuietStudyView: () => boolean;
    getSnowProfileForView: (viewId: string) => string;
    getEffectTheme: () => string;
    detectInitialQualityTier: () => string;
  };
  scenes: {
    injectPageBackdrop?: () => void;
    injectTopbarDecor: () => void;
    injectFooterScene: () => void;
    syncHeroViewBox: () => void;
    syncBackdropState?: (patch: Record<string, unknown>) => void;
  };
  snowfall: {
    resizeSnowCanvas: () => void;
    syncFlakePoolForProfile: (profile: string) => void;
    stopSnow: () => void;
    syncSnowLoop: () => void;
    destroy: () => void;
  };
  confetti: {
    stopConfetti: () => void;
    launchConfetti: () => void;
    destroy: () => void;
  };
  avalanche: {
    canRunAvalanche: () => boolean;
    isAvalancheBusy: () => boolean;
    scheduleSpriteWarmup: () => void;
    resizeAvalancheCanvas: () => void;
    runAvalancheTransition: (opts: RouteTransitionOptions) => boolean;
    cancelAvalanche: (opts?: { commitPending?: boolean }) => void;
    hasCanvas: () => boolean;
    destroy: () => void;
  };
  widgets: {
    injectHeroPanorama: () => void;
    decorateSubjectCards: () => void;
    decorateDashboardBlocks?: () => void;
    syncDashboardProgressTree: () => void;
    attachGiftRevealIfNeeded: () => void;
  };
}

function getXmasNS(): XmasNS | null {
  const w = window as unknown as { Zincate?: { Effects?: { seasonal?: XmasNS } } };
  return w.Zincate?.Effects?.seasonal || null;
}

let mounted = false;
let currentSnap: ThemeHostSnapshot | null = null;
let cleanupFns: Array<() => void> = [];
let pendingSyncRaf = 0;
let resizeTimer: number | null = null;

function removeXmasDomAndClasses(): void {
  const NS = getXmasNS();
  const ids = [
    'xmasSnowCanvas',
    'xmasAvalancheCanvas',
    'xmasConfettiCanvas',
    'xmasPageBackdrop',
    'xmasTopbarGarland',
    'xmasStringLights',
    'xmasHeroPanorama',
    'xmasProgressTree',
    'xmasFooterScene',
    'xmasToggleWrap'
  ];
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.parentNode) el.parentNode.removeChild(el);
  });

  document
    .querySelectorAll('.xmas-logo-hat, .xmas-card-snow, .xmas-card-ornament, .xmas-block-art, .xmas-subject-scene, .xmas-gift-overlay')
    .forEach((node) => {
      if (node.parentNode) node.parentNode.removeChild(node);
    });

  if (document.body) {
    document.body.classList.remove(
      'theme-xmas',
      'xmas-mode-full',
      'xmas-mode-static',
      'xmas-study-quiet',
      'xmas-study-snow',
      'study-snow-off',
      'xmas-avalanche-busy'
    );
  }

  if (NS?.state) {
    const S = NS.state;
    if (S.giftAutoTimer) {
      window.clearTimeout(S.giftAutoTimer as number);
      S.giftAutoTimer = null;
    }
    S.topbarGarlandEl = null;
    S.stringLightsEl = null;
    S.heroPanoramaEl = null;
    S.heroLightSvgEl = null;
    S.heroDarkSvgEl = null;
    S.footerSceneEl = null;
    S.toggleWrapEl = null;
    S.toggleBtnEl = null;
    S.modeMenuEl = null;
    S.suspended = true;
  }
}

function syncXmasState(NS: XmasNS, snap: ThemeHostSnapshot): void {
  const S = NS.state;
  const C = NS.config;
  const H = NS.helpers;

  const mode = snap.themeMode === 'static' ? 'static' : 'full';
  const isQuiet = isAmbientPausedByFocus(snap);
  const nextProfile = (isQuiet ? 'off' : 'full') as 'full' | 'study' | 'off';
  const reduced = snap.reducedMotion;
  const printing = H.isPrinting();

  S.isDark = snap.colorMode === 'dark';
  S.mode = mode;
  S.suspended = false;
  S.isQuietView = isQuiet;

  if (document.body) {
    document.body.classList.toggle(C.THEME_CLASS, true);
    document.body.classList.toggle(C.MODE_FULL_CLASS, mode === 'full');
    document.body.classList.toggle(C.MODE_STATIC_CLASS, mode === 'static');
    document.body.classList.toggle(C.STUDY_QUIET_CLASS, isQuiet);
    document.body.classList.toggle(C.STUDY_SNOW_CLASS, nextProfile === 'study' && !reduced);
    document.body.classList.toggle(C.STUDY_SNOW_OFF_CLASS, nextProfile === 'off');
  }

  // Ensure injected chrome exists
  NS.scenes.injectPageBackdrop?.();
  NS.scenes.injectTopbarDecor();
  NS.scenes.injectFooterScene();
  if (snap.routeView === 'subjects') {
    NS.widgets.injectHeroPanorama();
    NS.widgets.decorateSubjectCards();
  }
  NS.widgets.decorateDashboardBlocks?.();
  NS.scenes.syncHeroViewBox();

  if (snap.routeView === 'dashboard') {
    NS.widgets.syncDashboardProgressTree();
  } else {
    const ptree = document.getElementById('xmasProgressTree');
    if (ptree && ptree.parentNode) ptree.parentNode.removeChild(ptree);
  }

  if (snap.routeView === 'exam') {
    NS.widgets.attachGiftRevealIfNeeded();
  }

  if (nextProfile !== S.snowProfile) {
    S.snowProfile = nextProfile;
    NS.snowfall.syncFlakePoolForProfile(nextProfile);
  }

  NS.scenes.syncBackdropState?.({
    suspended: false,
    mode,
    profile: nextProfile,
    reducedMotion: reduced,
    tabHidden: document.visibilityState !== 'visible',
    printing
  });

  if (mode !== 'full' || reduced || document.hidden || printing || isQuiet) {
    NS.snowfall.stopSnow();
    NS.confetti.stopConfetti();
  } else {
    NS.snowfall.syncSnowLoop();
  }
}

function scheduleSync(snap: ThemeHostSnapshot): void {
  currentSnap = snap;
  if (!mounted) return;
  if (pendingSyncRaf) window.cancelAnimationFrame(pendingSyncRaf);
  pendingSyncRaf = window.requestAnimationFrame(() => {
    pendingSyncRaf = 0;
    if (!mounted || !currentSnap) return;
    const NS = getXmasNS();
    if (!NS) return;
    syncXmasState(NS, currentSnap);
  });
}

const xmasPack: ThemeRuntimeModule = {
  mount(host: ThemeHostContext) {
    const NS = getXmasNS();
    if (!NS) return;
    if (mounted) {
      xmasPack.unmount();
    }
    mounted = true;
    currentSnap = host.getSnapshot();

    const S = NS.state;
    S.qualityTier = NS.helpers.detectInitialQualityTier();
    S.mode = currentSnap.themeMode === 'static' ? 'static' : 'full';
    S.suspended = false;
    S.isDark = currentSnap.colorMode === 'dark';

    syncXmasState(NS, currentSnap);

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        NS.snowfall.stopSnow();
        NS.confetti.stopConfetti();
        NS.avalanche.cancelAvalanche({ commitPending: true });
      } else if (currentSnap && currentSnap.themeMode === 'full' && !currentSnap.reducedMotion) {
        NS.snowfall.syncSnowLoop();
      }
      if (currentSnap) {
        NS.scenes.syncBackdropState?.({
          suspended: false,
          mode: S.mode,
          profile: S.snowProfile,
          reducedMotion: currentSnap.reducedMotion,
          tabHidden: document.visibilityState !== 'visible',
          printing: NS.helpers.isPrinting()
        });
      }
    };

    const onResize = () => {
      if (NS.avalanche.isAvalancheBusy()) NS.avalanche.resizeAvalancheCanvas();
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeTimer = null;
        if (!mounted) return;
        NS.scenes.syncHeroViewBox();
        NS.snowfall.resizeSnowCanvas();
        if (NS.avalanche.hasCanvas()) NS.avalanche.resizeAvalancheCanvas();
      }, 150);
    };

    const onBeforePrint = () => {
      NS.snowfall.stopSnow();
      NS.confetti.stopConfetti();
      NS.avalanche.cancelAvalanche({ commitPending: true });
      NS.scenes.syncBackdropState?.({ suspended: false, mode: S.mode, profile: S.snowProfile, printing: true });
    };

    const onAfterPrint = () => {
      if (currentSnap && currentSnap.themeMode === 'full' && !currentSnap.reducedMotion) {
        NS.snowfall.syncSnowLoop();
      }
      NS.scenes.syncBackdropState?.({ suspended: false, mode: S.mode, profile: S.snowProfile, printing: false });
    };

    const onFinishClick = (ev: MouseEvent) => {
      if (!mounted || S.mode !== 'full') return;
      const btn = (ev.target as HTMLElement | null)?.closest?.('button') as HTMLButtonElement | null;
      if (btn && !btn.disabled && NS.config.FINISH_BTN_IDS[btn.id]) {
        window.setTimeout(() => {
          if (mounted) NS.confetti.launchConfetti();
        }, 120);
      }
    };

    const onAvalancheEnd = () => {
      if (currentSnap) scheduleSync(currentSnap);
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('beforeprint', onBeforePrint);
    window.addEventListener('afterprint', onAfterPrint);
    document.addEventListener('click', onFinishClick, true);
    window.addEventListener('zincate:avalanche-end', onAvalancheEnd);

    cleanupFns = [
      () => document.removeEventListener('visibilitychange', onVisibility),
      () => window.removeEventListener('resize', onResize),
      () => window.removeEventListener('beforeprint', onBeforePrint),
      () => window.removeEventListener('afterprint', onAfterPrint),
      () => document.removeEventListener('click', onFinishClick, true),
      () => window.removeEventListener('zincate:avalanche-end', onAvalancheEnd)
    ];

    if (currentSnap.pageTransitions) {
      NS.avalanche.scheduleSpriteWarmup();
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
    const NS = getXmasNS();
    if (!NS) return;
    syncXmasState(NS, snapshot);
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

    const NS = getXmasNS();
    if (NS) {
      NS.snowfall.destroy();
      NS.confetti.destroy();
      NS.avalanche.destroy();
    }
    removeXmasDomAndClasses();
  },

  runRouteTransition(opts) {
    const NS = getXmasNS();
    if (NS?.avalanche.canRunAvalanche()) {
      return NS.avalanche.runAvalancheTransition(opts);
    }
    opts.onCover?.();
    return false;
  },

  isRouteTransitionBusy() {
    return Boolean(getXmasNS()?.avalanche.isAvalancheBusy());
  },

  cancelRouteTransition(opts) {
    getXmasNS()?.avalanche.cancelAvalanche(opts);
  },

  celebrate() {
    getXmasNS()?.confetti.launchConfetti();
  }
};

export default xmasPack;
