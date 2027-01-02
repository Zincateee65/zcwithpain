/* ==========================================================================
   Zincate Theme Pack Plugin SDK — Types (Phase 4)
   Defines the contract for lazy-loaded Theme Packs so new themes can be
   added without bloating the core bundle or touching AppShell/Router.
   ========================================================================== */
import type { EffectIntensity, ThemeMode, ThemePackId } from '../types/schema';

export type { ThemePackId, EffectIntensity, ThemeMode };

export interface ThemeHostSnapshot {
  themePack: ThemePackId;
  themeMode: EffectIntensity;
  colorMode: ThemeMode;
  routeView: string;
  activeSubjectId: string | null;
  reducedMotion: boolean;
  pageTransitions: boolean;
  stateVersion: number;
  catalogReady: boolean;
  focusMode?: boolean;
}

/** Shared single-source-of-truth check: ambient effects pause ONLY in user Focus Mode (not by route). */
export function isAmbientPausedByFocus(snap?: ThemeHostSnapshot | null): boolean {
  if (snap?.focusMode) return true;
  if (typeof document !== 'undefined' && document.body?.classList.contains('zincate-focus-mode')) {
    return true;
  }
  return false;
}

export interface ThemeHostContext {
  getSnapshot: () => ThemeHostSnapshot;
  subscribe: (listener: (snapshot: ThemeHostSnapshot) => void) => () => void;
}

export interface RouteTransitionOptions {
  onCover?: () => void;
  direction?: 'forward' | 'reverse';
}

export interface ThemeRuntimeModule {
  mount: (host: ThemeHostContext) => void;
  update?: (snapshot: ThemeHostSnapshot) => void;
  syncDom?: (snapshot: ThemeHostSnapshot) => void;
  unmount: () => void;
  transitionTheme?: (applyFn: () => void, opts?: Record<string, unknown>) => boolean | void;
  runRouteTransition?: (opts: RouteTransitionOptions) => boolean;
  isRouteTransitionBusy?: () => boolean;
  cancelRouteTransition?: (opts?: { commitPending?: boolean }) => void;
  celebrate?: (detail?: Record<string, unknown>) => unknown;
}

export interface ThemePackPreview {
  lightSwatches: string[];
  darkSwatches: string[];
}

export interface ThemePackDefinition {
  id: ThemePackId;
  name: string;
  lightTagline: string;
  darkTagline: string;
  tagline?: string;
  author: string;
  badge?: string;
  supportedModes: Exclude<EffectIntensity, 'off'>[];
  preview?: ThemePackPreview;
  load: () => Promise<{ default: ThemeRuntimeModule }>;
}

export function purgeAllThemeDomArtifacts(): void {
  if (typeof document === 'undefined') return;

  const ids = [
    // Atmosphere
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
    'atmoThemeHint',
    // Xmas
    'xmasSnowCanvas',
    'xmasAvalancheCanvas',
    'xmasConfettiCanvas',
    'xmasPageBackdrop',
    'xmasTopbarGarland',
    'xmasStringLights',
    'xmasHeroPanorama',
    'xmasProgressTree',
    'xmasFooterScene',
    'xmasToggleWrap',
    // Kyoto Spring
    'kyotoPageBackdrop',
    'kyotoAmbientCanvas',
    'kyotoHeroSkyCanvas',
    'kyotoHeroWaterCanvas',
    'kyotoRouteCanvas',
    'kyotoThemeVeil',
    'kyotoThemeMorphVeil',
    'kyotoHeroContainer',
    'kyotoHeroPanorama',
    'kyotoLogoOrnament',
    'kyotoTopbarDecor',
    'kyotoFooterScene'
  ];

  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.parentNode) el.parentNode.removeChild(el);
  });

  const selectors = [
    '.atmo-card-rim',
    '.atmo-card-accent',
    '.atmo-card-ornament',
    '.atmo-block-art',
    '.atmo-subject-scene',
    '.atmo-theme-morph-veil',
    '.xmas-logo-hat',
    '.xmas-card-snow',
    '.xmas-card-ornament',
    '.xmas-block-art',
    '.xmas-subject-scene',
    '.xmas-gift-overlay',
    '.kyoto-card-rim',
    '.kyoto-card-ornament',
    '.kyoto-card-hanko',
    '.kyoto-block-art',
    '.kyoto-subject-scene',
    '.kyoto-theme-morph-veil'
  ];
  selectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((node) => {
      if (node.parentNode) node.parentNode.removeChild(node);
    });
  });

  if (document.body) {
    document.body.classList.remove(
      'atmo-active',
      'atmo-mode-full',
      'atmo-mode-static',
      'atmo-study-quiet',
      'atmo-study-ambient',
      'atmo-route-busy',
      'atmo-theme-morphing',
      'theme-xmas',
      'xmas-mode-full',
      'xmas-mode-static',
      'xmas-study-quiet',
      'xmas-study-snow',
      'study-snow-off',
      'xmas-avalanche-busy',
      'theme-kyoto',
      'kyoto-mode-full',
      'kyoto-mode-static',
      'kyoto-study-quiet',
      'kyoto-route-busy',
      'kyoto-theme-morphing'
    );
    [
      'data-atmo-motion-root',
      'data-atmo-mode',
      'data-atmo-quiet',
      'data-atmo-reduced',
      'data-atmo-tab-hidden'
    ].forEach((attr) => document.body.removeAttribute(attr));
  }
}
