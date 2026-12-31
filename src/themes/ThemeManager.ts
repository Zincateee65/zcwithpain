/* ==========================================================================
   Zincate ThemeManager — Concurrency-Safe Lazy Pack Loader & Lifecycle Host
   - Loads zero theme chunks in 'clean' or mode === 'off'.
   - Guarantees unmount() of previous pack before mount() of next pack.
   - Replaces legacy global theme-manager.js with a clean React-friendly bus.
   ========================================================================== */
import { getThemePackById } from './registry';
import {
  purgeAllThemeDomArtifacts,
  type RouteTransitionOptions,
  type ThemeHostContext,
  type ThemeHostSnapshot,
  type ThemePackId,
  type ThemeRuntimeModule
} from './types';

type Listener = (snapshot: ThemeHostSnapshot) => void;
type LoadingListener = (loadingPackId: ThemePackId | null) => void;
type ApplySelectionCallback = (pack: ThemePackId, mode: ThemeHostSnapshot['themeMode'], persist: boolean) => void;

class ZincateThemeManager {
  private moduleCache = new Map<ThemePackId, ThemeRuntimeModule>();
  private activePackId: ThemePackId | null = null;
  private activeRuntime: ThemeRuntimeModule | null = null;
  private loadSeq = 0;
  private listeners = new Set<Listener>();
  private loadingListeners = new Set<LoadingListener>();
  private snapshot: ThemeHostSnapshot;
  private applySelectionHandler: ApplySelectionCallback | null = null;
  private host: ThemeHostContext;

  constructor() {
    this.snapshot = {
      themePack: 'clean',
      themeMode: 'full',
      colorMode: 'light',
      routeView: 'subjects',
      activeSubjectId: null,
      reducedMotion: false,
      pageTransitions: false,
      stateVersion: 0
    };

    this.host = {
      getSnapshot: () => this.snapshot,
      subscribe: (listener) => {
        this.listeners.add(listener);
        return () => {
          this.listeners.delete(listener);
        };
      }
    };

    this.exposeCompatBridge();
  }

  private exposeCompatBridge(): void {
    const w = window as unknown as Record<string, unknown>;
    w.ZINCATE_THEME = {
      getPack: () => this.snapshot.themePack,
      getMode: () => this.snapshot.themeMode,
      isPackActive: (pack: ThemePackId) =>
        this.snapshot.themeMode !== 'off' && this.snapshot.themePack === pack,
      applySelection: (pack: ThemePackId, mode: ThemeHostSnapshot['themeMode'], persist = true) => {
        this.applySelectionHandler?.(pack, mode, persist);
      },
      isRouteTransitionBusy: () => Boolean(this.activeRuntime?.isRouteTransitionBusy?.()),
      transitionTheme: (applyFn: () => void, opts?: Record<string, unknown>) =>
        this.transitionTheme(applyFn, opts)
    };
  }

  setApplySelectionHandler(fn: ApplySelectionCallback | null): void {
    this.applySelectionHandler = fn;
  }

  onLoadingChange(listener: LoadingListener): () => void {
    this.loadingListeners.add(listener);
    return () => {
      this.loadingListeners.delete(listener);
    };
  }

  private emitLoading(packId: ThemePackId | null): void {
    this.loadingListeners.forEach((fn) => fn(packId));
  }

  private emitSnapshot(): void {
    this.listeners.forEach((fn) => fn(this.snapshot));
  }

  async sync(next: ThemeHostSnapshot): Promise<void> {
    this.snapshot = next;
    const shouldBeClean = next.themePack === 'clean' || next.themeMode === 'off';
    const targetId: ThemePackId = shouldBeClean ? 'clean' : next.themePack;

    // Fast path: already mounted on target pack
    if (this.activePackId === targetId && this.activeRuntime) {
      if (targetId === 'clean') {
        purgeAllThemeDomArtifacts();
      } else {
        this.activeRuntime.update?.(next);
        this.emitSnapshot();
      }
      return;
    }

    const seq = ++this.loadSeq;

    // Zero-chunk path for Clean / Off mode
    if (targetId === 'clean') {
      this.unmountActive();
      this.activePackId = 'clean';
      this.emitLoading(null);
      return;
    }

    // Dynamic lazy-load pack module
    let runtime = this.moduleCache.get(targetId);
    if (!runtime) {
      this.emitLoading(targetId);
      try {
        const def = getThemePackById(targetId);
        const mod = await def.load();
        runtime = mod.default;
        this.moduleCache.set(targetId, runtime);
      } catch (err) {
        if (seq === this.loadSeq) {
          this.emitLoading(null);
          console.error(`Failed to load theme pack "${targetId}":`, err);
        }
        return;
      }
      if (seq !== this.loadSeq) return;
      this.emitLoading(null);
    }

    // Guarantee old pack is completely unmounted before mounting the new pack
    this.unmountActive();
    this.activePackId = targetId;
    this.activeRuntime = runtime;
    runtime.mount(this.host);
  }

  private unmountActive(): void {
    if (this.activeRuntime) {
      try {
        this.activeRuntime.unmount();
      } catch (err) {
        console.warn('Error unmounting theme pack:', err);
      }
    }
    this.activeRuntime = null;
    this.activePackId = null;
    purgeAllThemeDomArtifacts();
  }

  transitionTheme(applyFn: () => void, opts?: Record<string, unknown>): void {
    const canAnimate =
      this.activeRuntime?.transitionTheme &&
      this.snapshot.themePack !== 'clean' &&
      this.snapshot.themeMode === 'full' &&
      !this.snapshot.reducedMotion;
    if (canAnimate) {
      this.activeRuntime!.transitionTheme!(applyFn, opts);
    } else {
      applyFn();
    }
  }

  runRouteTransition(opts: RouteTransitionOptions): boolean {
    const canAnimate =
      this.snapshot.pageTransitions &&
      this.snapshot.themePack !== 'clean' &&
      this.snapshot.themeMode === 'full' &&
      !this.snapshot.reducedMotion &&
      Boolean(this.activeRuntime?.runRouteTransition);

    if (canAnimate) {
      return this.activeRuntime!.runRouteTransition!(opts);
    }
    opts.onCover?.();
    return false;
  }

  celebrate(detail?: Record<string, unknown>): void {
    if (this.snapshot.themeMode === 'full' && !this.snapshot.reducedMotion) {
      this.activeRuntime?.celebrate?.(detail);
    }
  }

  dispose(): void {
    this.loadSeq += 1;
    this.unmountActive();
    this.listeners.clear();
    this.loadingListeners.clear();
  }
}

export const themeManager = new ZincateThemeManager();
