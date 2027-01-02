/* ==========================================================================
   Zincate React AppContext & Hash Router (Phase 3)
   Manages catalog loading, lazy per-subject JSON fetching (with race guard),
   theme/font/motion prefs, modals, toasts, SR announcements, and exposes a
   lightweight bridge on `window.Zincate` for storage-service & effects.
   ========================================================================== */
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import {
  ensureSubjectDataLoaded,
  getSubjectById,
  getSubjects,
  isSubjectDataLoaded,
  isSubjectReady,
  loadCatalog,
  loadPreviewSamples
} from '../services/data-service';
import {
  GLOBAL_KEY,
  clearAllData,
  getPageTransitions,
  getReducedMotion,
  getThemeMode,
  getThemePack,
  initStorage,
  saveGlobalSettings,
  setPageTransitions as persistPageTransitions,
  setReducedMotion as persistReducedMotion,
  setThemeMode as persistThemeMode,
  setThemePack as persistThemePack
} from '../services/storage-service';
import { engineRegistry, stopAllTimers } from '../core/engine-registry';
import { themeManager } from '../themes/ThemeManager';
import { decodeShareToken } from '../services/share-codec';
import type { ObjectiveSessionItem } from '../engines/objective/objective-logic';
import type {
  EffectIntensity,
  GlobalSettings,
  ReadingLayout,
  SubjectMeta,
  ThemeMode,
  ThemePackId
} from '../types/schema';
import type { ToastItem } from '../components/ToastContainer';

export type RouteView =
  | 'subjects'
  | 'dashboard'
  | 'practice'
  | 'exam'
  | 'review'
  | 'preview'
  | 'share'
  | 'loading';

export interface ParsedRoute {
  view: Exclude<RouteView, 'loading'>;
  subjectId: string | null;
  shareToken?: string | null;
}

export type ShareLaunchRequest =
  | {
    kind: 'exam';
    subjectId: string;
    durationSec: number;
    mixMode: string;
    isQuickExam?: boolean;
    quickDurationMin?: number;
    examCode?: string | null;
    items: ObjectiveSessionItem[];
  }
  | {
    kind: 'practice';
    subjectId: string;
    title: string;
    items: ObjectiveSessionItem[];
  }
  | {
    kind: 'topic';
    subjectId: string;
    topicId: string;
  }
  | {
    kind: 'quick-exam';
    subjectId: string;
    minutes: 10 | 15;
  };

export interface ConfirmModalConfig {
  title: string;
  message: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  onConfirm: () => void;
}

export interface ExamPdfModalConfig {
  subject: SubjectMeta;
  hasActiveExam: boolean;
  getCurrentExamData?: () => Record<string, unknown> | null;
  generateNewExamData?: (excludeCode?: string | null) => Record<string, unknown> | null;
}

export interface AppContextValue {
  subjects: SubjectMeta[];
  catalogReady: boolean;
  catalogError: string | null;
  retryCatalog: () => void;

  routeView: RouteView;
  activeSubjectId: string | null;
  activeSubject: SubjectMeta | null;
  loadingSubject: SubjectMeta | null;
  loadError: { title: string; message: string; retry: () => void; showBack: boolean } | null;
  shareToken: string | null;
  pendingLaunch: ShareLaunchRequest | null;
  setPendingLaunch: (req: ShareLaunchRequest | null) => void;
  clearPendingLaunch: () => void;

  theme: ThemeMode;
  fontScale: number;
  readingLayout: ReadingLayout;
  reducedMotion: boolean;
  themePack: ThemePackId;
  themeMode: EffectIntensity;
  pageTransitions: boolean;
  loadingThemePackId: ThemePackId | null;
  themeGalleryOpen: boolean;
  setTheme: (next: ThemeMode, animate?: boolean) => void;
  toggleTheme: () => void;
  setFontScale: (scale: number, showFeedback?: boolean) => void;
  setReadingLayout: (layout: ReadingLayout) => void;
  setReducedMotion: (enabled: boolean) => void;
  selectThemePack: (pack: ThemePackId) => void;
  setThemeMode: (mode: EffectIntensity) => void;
  setPageTransitions: (enabled: boolean) => void;
  openThemeGallery: () => void;
  closeThemeGallery: () => void;

  stateVersion: number;
  resetSeq: number;
  bumpStateVersion: () => void;

  navigateHash: (hash: string) => void;
  resetActiveSubjectProgress: () => void;
  resetAllSubjectsProgress: () => void;

  toasts: ToastItem[];
  /** `opts.key`: toasts sharing a key replace each other (no stacking) and restart their timer. */
  showToast: (message: string, tone?: ToastItem['tone'], opts?: { key?: string }) => void;
  announceSR: (message: string) => void;
  srStatus: string;

  backupOpen: boolean;
  openBackupModal: () => void;
  closeBackupModal: () => void;
  shortcutsOpen: boolean;
  openShortcutsModal: () => void;
  closeShortcutsModal: () => void;
  confirmConfig: ConfirmModalConfig | null;
  openConfirmModal: (cfg: ConfirmModalConfig) => void;
  closeConfirmModal: () => void;
  examPdfConfig: ExamPdfModalConfig | null;
  openExamPdfModal: (cfg: ExamPdfModalConfig) => void;
  closeExamPdfModal: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}

function parseHashRoute(): ParsedRoute {
  const raw = (typeof window !== 'undefined' ? window.location.hash : '') || '';
  const cleaned = raw.replace(/^#\/?/, '').trim();
  if (!cleaned) return { view: 'subjects', subjectId: null };
  if (cleaned.startsWith('s/')) {
    return { view: 'share', subjectId: null, shareToken: cleaned.slice(2) };
  }
  const parts = cleaned.split('/').filter(Boolean);
  if (parts[0] === 'preview' && parts[1]) {
    return { view: 'preview', subjectId: parts[1] };
  }
  const subjId = parts[0];
  const sub = parts[1] || 'dashboard';
  if (sub === 'practice' || sub === 'exam' || sub === 'review' || sub === 'dashboard') {
    return { view: sub, subjectId: subjId };
  }
  return { view: 'subjects', subjectId: null };
}

function readInitialGlobal(): GlobalSettings {
  try {
    const raw = window.localStorage.getItem(GLOBAL_KEY) || window.localStorage.getItem('zincate_quiz_global_v1');
    if (raw) {
      const p = JSON.parse(raw) as Partial<GlobalSettings>;
      return {
        theme: p.theme === 'dark' ? 'dark' : 'light',
        fontScale: typeof p.fontScale === 'number' ? Math.max(0.84, Math.min(1.4, p.fontScale)) : 1,
        readingLayout: p.readingLayout === 'vertical' ? 'vertical' : 'split'
      };
    }
  } catch { /* ignore */ }
  return { theme: 'light', fontScale: 1, readingLayout: 'split' };
}

interface WindowBridge {
  Zincate?: {
    State?: Record<string, unknown>;
    Core?: Record<string, unknown>;
    Components?: Record<string, unknown>;
    register?: (path: string, api: unknown) => unknown;
  };
  ZINCATE_THEME?: {
    transitionTheme?: (cb: () => void, opts?: Record<string, unknown>) => void;
  };
  ZINCATE_MOTION?: {
    isReducedMotion?: () => boolean;
    setReducedMotion?: (enabled: boolean, persist: boolean) => void;
    syncAllSegmentedIndicators?: (immediate?: boolean, force?: boolean) => void;
    syncFocusMode?: (viewName: string) => void;
  };
  ZINCATE_REACT_OPEN_PDF_MODAL?: (cfg: ExamPdfModalConfig) => void;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialGlobal = useMemo(() => readInitialGlobal(), []);
  const [subjects, setSubjects] = useState<SubjectMeta[]>([]);
  const [catalogReady, setCatalogReady] = useState(false);
  const [catalogError, setCatalogError] = useState<string | null>(null);

  const [routeView, setRouteView] = useState<RouteView>('subjects');
  const [activeSubjectId, setActiveSubjectId] = useState<string | null>(null);
  const [loadingSubject, setLoadingSubject] = useState<SubjectMeta | null>(null);
  const [loadError, setLoadError] = useState<AppContextValue['loadError']>(null);
  const [shareToken, setShareToken] = useState<string | null>(null);
  const [pendingLaunch, setPendingLaunch] = useState<ShareLaunchRequest | null>(null);

  const [theme, setThemeState] = useState<ThemeMode>(initialGlobal.theme);
  const [fontScale, setFontScaleState] = useState<number>(initialGlobal.fontScale);
  const [readingLayout, setReadingLayoutState] = useState<ReadingLayout>(initialGlobal.readingLayout);
  const [reducedMotion, setReducedMotionState] = useState<boolean>(() => getReducedMotion());
  const [themePack, setThemePackState] = useState<ThemePackId>(() => getThemePack());
  const [themeMode, setThemeModeState] = useState<EffectIntensity>(() => getThemeMode());
  const [pageTransitions, setPageTransitionsState] = useState<boolean>(() => getPageTransitions());
  const [loadingThemePackId, setLoadingThemePackId] = useState<ThemePackId | null>(null);
  const [themeGalleryOpen, setThemeGalleryOpen] = useState(false);

  const [stateVersion, setStateVersion] = useState(0);
  const [resetSeq, setResetSeq] = useState(0);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const srRafRef = useRef<number | null>(null);

  const [backupOpen, setBackupOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [confirmConfig, setConfirmConfig] = useState<ConfirmModalConfig | null>(null);
  const [examPdfConfig, setExamPdfConfig] = useState<ExamPdfModalConfig | null>(null);

  const routeSeqRef = useRef(0);
  const toastIdRef = useRef(0);
  const themeRef = useRef(theme);
  const fontScaleRef = useRef(fontScale);
  const readingLayoutRef = useRef(readingLayout);
  const activeSubjectIdRef = useRef(activeSubjectId);
  const themePackRef = useRef(themePack);
  const themeModeRef = useRef(themeMode);
  const pageTransitionsRef = useRef(pageTransitions);
  const reducedMotionRef = useRef(reducedMotion);

  themeRef.current = theme;
  fontScaleRef.current = fontScale;
  readingLayoutRef.current = readingLayout;
  activeSubjectIdRef.current = activeSubjectId;
  themePackRef.current = themePack;
  themeModeRef.current = themeMode;
  pageTransitionsRef.current = pageTransitions;
  reducedMotionRef.current = reducedMotion;

  const bumpStateVersion = useCallback(() => {
    setStateVersion((v) => v + 1);
  }, []);

  const announceSR = useCallback((message: string) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById('srStatus');
    if (el) el.textContent = '';
    if (srRafRef.current !== null) {
      window.cancelAnimationFrame(srRafRef.current);
    }
    srRafRef.current = window.requestAnimationFrame(() => {
      srRafRef.current = null;
      const node = document.getElementById('srStatus');
      if (node) node.textContent = message;
    });
  }, []);

  useEffect(() => () => {
    if (srRafRef.current !== null) {
      window.cancelAnimationFrame(srRafRef.current);
      srRafRef.current = null;
    }
  }, []);

  const showToast = useCallback((message: string, tone: ToastItem['tone'] = 'default', opts?: { key?: string }) => {
    const id = ++toastIdRef.current;
    const key = opts?.key;
    setToasts((prev) => {
      const rest = key ? prev.filter((t) => t.key !== key) : prev;
      return [...rest.slice(-3), { id, message, tone, key }];
    });
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const syncGlobalToStorage = useCallback((next: GlobalSettings) => {
    const gw = window as unknown as WindowBridge;
    if (gw.Zincate?.State) {
      gw.Zincate.State.globalSettings = { ...next };
    }
    try {
      window.localStorage.setItem(GLOBAL_KEY, JSON.stringify(next));
    } catch {
      saveGlobalSettings();
    }
  }, []);

  const setTheme = useCallback((next: ThemeMode, animate = false) => {
    const isDark = next === 'dark';
    const commit = () => {
      document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
      setThemeState(isDark ? 'dark' : 'light');
      syncGlobalToStorage({
        theme: isDark ? 'dark' : 'light',
        fontScale: fontScaleRef.current,
        readingLayout: readingLayoutRef.current
      });
    };
    if (animate) {
      themeManager.transitionTheme(commit, { animate: true, toTheme: next });
    } else {
      commit();
    }
  }, [syncGlobalToStorage]);

  const toggleTheme = useCallback(() => {
    setTheme(themeRef.current === 'dark' ? 'light' : 'dark', true);
  }, [setTheme]);

  const setFontScale = useCallback((scale: number, showFeedback = false) => {
    const clamped = Math.max(0.84, Math.min(1.4, Number(Number(scale || 1).toFixed(2))));
    const pct = Math.round(clamped * 100);
    document.documentElement.style.setProperty('--font-scale', String(clamped));
    setFontScaleState(clamped);
    syncGlobalToStorage({
      theme: themeRef.current,
      fontScale: clamped,
      readingLayout: readingLayoutRef.current
    });
    announceSR(`Tỉ lệ cỡ chữ: ${pct}%`);
    if (showFeedback) showToast(`Cỡ chữ: ${pct}%`, 'info');
    const gw = window as unknown as WindowBridge;
    if (gw.ZINCATE_MOTION?.syncAllSegmentedIndicators) {
      window.requestAnimationFrame(() => gw.ZINCATE_MOTION?.syncAllSegmentedIndicators?.(true, true));
    }
  }, [announceSR, showToast, syncGlobalToStorage]);

  const setReadingLayout = useCallback((layout: ReadingLayout) => {
    setReadingLayoutState(layout);
    syncGlobalToStorage({
      theme: themeRef.current,
      fontScale: fontScaleRef.current,
      readingLayout: layout
    });
  }, [syncGlobalToStorage]);

  const setReducedMotion = useCallback((enabled: boolean) => {
    setReducedMotionState(enabled);
    persistReducedMotion(enabled);
    document.documentElement.classList.toggle('motion-reduced', enabled);
    try {
      window.dispatchEvent(new CustomEvent('zincate:motion-change', { detail: { reduced: enabled } }));
    } catch { /* ignore */ }
  }, []);

  const selectThemePack = useCallback((pack: ThemePackId) => {
    persistThemePack(pack);
    setThemePackState(pack);
    if (pack !== 'clean' && themeModeRef.current === 'off') {
      const osReduce = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const nextMode: EffectIntensity = osReduce ? 'static' : 'full';
      persistThemeMode(nextMode);
      setThemeModeState(nextMode);
    }
    const label =
      pack === 'clean' ? 'Tối giản' :
      pack === 'atmosphere' ? 'Khí quyển' :
      pack === 'xmas' ? 'Giáng sinh' :
      pack === 'kyoto-spring' ? 'Xuân Kyoto & Khai Bút' : pack;
    announceSR(`Chủ đề giao diện: ${label}`);
  }, [announceSR]);

  const setThemeMode = useCallback((mode: EffectIntensity) => {
    persistThemeMode(mode);
    setThemeModeState(mode);
    if (mode === 'static') {
      setReducedMotion(true);
    } else if (mode === 'full') {
      setReducedMotion(false);
    }
    const label = mode === 'full' ? 'Động' : mode === 'static' ? 'Tĩnh' : 'Tắt hiệu ứng';
    announceSR(`Hiệu ứng nền: ${label}`);
  }, [announceSR, setReducedMotion]);

  const setPageTransitions = useCallback((enabled: boolean) => {
    persistPageTransitions(enabled);
    setPageTransitionsState(enabled);
    announceSR(enabled ? 'Đã bật hiệu ứng chuyển trang' : 'Đã tắt hiệu ứng chuyển trang');
  }, [announceSR]);

  const navigateHash = useCallback((hash: string) => {
    const target = hash.startsWith('#') ? hash : `#${hash}`;
    const go = () => {
      if (window.location.hash === target) {
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      } else {
        window.location.hash = target;
      }
    };
    const shouldAnimate =
      pageTransitionsRef.current &&
      themePackRef.current !== 'clean' &&
      themeModeRef.current === 'full' &&
      !reducedMotionRef.current &&
      window.location.hash !== target;
    if (shouldAnimate) {
      themeManager.runRouteTransition({ onCover: go, direction: target === '#/' ? 'reverse' : 'forward' });
    } else {
      go();
    }
  }, []);

  const resolveRoute = useCallback(() => {
    const seq = ++routeSeqRef.current;
    const parsed = parseHashRoute();
    setLoadError(null);

    if (parsed.view === 'share') {
      stopAllTimers();
      const token = parsed.shareToken || '';
      setShareToken(token);
      const dec = decodeShareToken(token);
      if (!dec.ok) {
        setActiveSubjectId(null);
        setLoadingSubject(null);
        setRouteView('share');
        window.scrollTo({ top: 0 });
        return;
      }
      const subj = getSubjectById(dec.payload.sid);
      if (!subj || !isSubjectReady(subj)) {
        setActiveSubjectId(null);
        setLoadingSubject(null);
        setRouteView('share');
        window.scrollTo({ top: 0 });
        return;
      }
      if (isSubjectDataLoaded(subj.id)) {
        setActiveSubjectId(subj.id);
        setLoadingSubject(null);
        setRouteView('share');
        window.scrollTo({ top: 0 });
        return;
      }
      setActiveSubjectId(subj.id);
      setLoadingSubject(subj);
      setRouteView('loading');
      ensureSubjectDataLoaded(subj.id)
        .then(() => {
          if (seq !== routeSeqRef.current) return;
          setLoadingSubject(null);
          setRouteView('share');
          bumpStateVersion();
          window.scrollTo({ top: 0 });
        })
        .catch((err) => {
          if (seq !== routeSeqRef.current) return;
          setLoadingSubject(null);
          setLoadError({
            title: `Không thể tải ${subj.title}`,
            message: (err && err.message) || 'Lỗi mạng khi nạp ngân hàng câu hỏi cho link chia sẻ.',
            retry: () => resolveRoute(),
            showBack: true
          });
          setRouteView('loading');
        });
      return;
    }

    if (parsed.view === 'subjects' || !parsed.subjectId) {
      stopAllTimers();
      setActiveSubjectId(null);
      setLoadingSubject(null);
      setShareToken(null);
      setRouteView('subjects');
      window.scrollTo({ top: 0 });
      return;
    }

    const subj = getSubjectById(parsed.subjectId);
    if (!subj) {
      showToast('Không tìm thấy học phần yêu cầu.');
      navigateHash('#/');
      return;
    }

    if (parsed.view === 'preview') {
      stopAllTimers();
      setActiveSubjectId(subj.id);
      setLoadingSubject(subj);
      setRouteView('loading');
      loadPreviewSamples()
        .then(() => {
          if (seq !== routeSeqRef.current) return;
          setLoadingSubject(null);
          setRouteView('preview');
          window.scrollTo({ top: 0 });
        })
        .catch((err) => {
          if (seq !== routeSeqRef.current) return;
          setLoadingSubject(null);
          setLoadError({
            title: 'Không thể tải mẫu xem trước',
            message: (err && err.message) || 'Lỗi mạng khi tải preview_samples.json.',
            retry: () => resolveRoute(),
            showBack: true
          });
          setRouteView('loading');
        });
      return;
    }

    if (!isSubjectReady(subj)) {
      showToast(`Học phần ${subj.code} đang chờ nạp ngân hàng câu hỏi.`);
      navigateHash('#/');
      return;
    }

    if (activeSubjectIdRef.current !== subj.id) {
      stopAllTimers();
    }

    if (isSubjectDataLoaded(subj.id)) {
      setActiveSubjectId(subj.id);
      setLoadingSubject(null);
      setRouteView(parsed.view);
      window.scrollTo({ top: 0 });
      return;
    }

    setActiveSubjectId(subj.id);
    setLoadingSubject(subj);
    setRouteView('loading');
    ensureSubjectDataLoaded(subj.id)
      .then(() => {
        if (seq !== routeSeqRef.current) return;
        setLoadingSubject(null);
        setRouteView(parsed.view);
        bumpStateVersion();
        window.scrollTo({ top: 0 });
      })
      .catch((err) => {
        if (seq !== routeSeqRef.current) return;
        setLoadingSubject(null);
        const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
        setLoadError({
          title: offline ? `Đang mất mạng — chưa tải được ${subj.code}` : `Không thể tải ${subj.title}`,
          message: offline
            ? `Môn ${subj.title} chưa được lưu ngoại tuyến trên thiết bị này. Hãy kết nối mạng để tải lần đầu, hoặc quay lại các môn bạn đã từng mở.`
            : ((err && err.message) || 'Lỗi mạng khi nạp ngân hàng câu hỏi.'),
          retry: () => {
            ensureSubjectDataLoaded(subj.id, { force: true })
              .then(() => resolveRoute())
              .catch(() => resolveRoute());
          },
          showBack: true
        });
        setRouteView('loading');
      });
  }, [bumpStateVersion, navigateHash, showToast]);

  const loadCatalogSafe = useCallback((force = false) => {
    setCatalogError(null);
    loadCatalog({ force })
      .then((list) => {
        initStorage();
        setSubjects(list.slice());
        setCatalogReady(true);
        if (!window.location.hash) {
          window.location.hash = '#/';
        }
        resolveRoute();
      })
      .catch((err) => {
        setCatalogError((err && err.message) || 'Không thể tải data/catalog.json.');
      });
  }, [resolveRoute]);

  const resetActiveSubjectProgress = useCallback(() => {
    if (!activeSubjectIdRef.current) return;
    const subj = getSubjectById(activeSubjectIdRef.current);
    if (!subj) return;
    engineRegistry.getEngineForSubject(subj).resetState(subj.id, subj);
    setResetSeq((n) => n + 1);
    bumpStateVersion();
    showToast(`Đã đặt lại tiến độ môn ${subj.code}.`);
  }, [bumpStateVersion, showToast]);

  const resetAllSubjectsProgress = useCallback(() => {
    stopAllTimers();
    clearAllData();
    setResetSeq((n) => n + 1);
    bumpStateVersion();
    showToast('Đã đặt lại toàn bộ tiến độ tất cả các môn.');
  }, [bumpStateVersion, showToast]);

  // Apply initial DOM attributes & register lightweight window.Zincate bridge
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.setProperty('--font-scale', String(fontScale));
    document.documentElement.classList.toggle('motion-reduced', reducedMotion);

    const gw = window as unknown as WindowBridge;
    if (gw.Zincate?.register) {
      gw.Zincate.register('State', {
        get globalSettings() {
          return {
            theme: themeRef.current,
            fontScale: fontScaleRef.current,
            readingLayout: readingLayoutRef.current
          };
        },
        set globalSettings(v: GlobalSettings) {
          if (v?.theme) setThemeState(v.theme);
          if (typeof v?.fontScale === 'number') setFontScaleState(v.fontScale);
          if (v?.readingLayout) setReadingLayoutState(v.readingLayout);
        },
        get activeSubjectId() { return activeSubjectIdRef.current; },
        get activeSubject() { return activeSubjectIdRef.current ? getSubjectById(activeSubjectIdRef.current) || null : null; },
        get currentRouteView() { return routeView; },
        get isPreviewMode() { return routeView === 'preview'; },
        defaultGlobalSettings: () => ({ theme: 'light', fontScale: 1, readingLayout: 'split' }),
        defaultSubjectState: () => ({
          version: 2,
          settings: { instantFeedback: true, shufflePractice: true },
          progress: {},
          starred: [],
          wrongPool: [],
          examHistory: [],
          examGenCounter: 0,
          recentExamIds: []
        }),
        resetRuntimeSessions: () => {}
      });
      gw.Zincate.register('Components.toast', { showToast });
      gw.Zincate.register('Core.app', {
        applyTheme: (t: string) => setTheme(t === 'dark' ? 'dark' : 'light', false),
        applyFontScale: (s: number) => setFontScale(s, false)
      });
      gw.Zincate.register('Core.router', {
        handleHashChange: () => {
          bumpStateVersion();
          resolveRoute();
        },
        updateNavBadge: () => bumpStateVersion()
      });
    }
    gw.ZINCATE_REACT_OPEN_PDF_MODAL = (cfg: ExamPdfModalConfig) => setExamPdfConfig(cfg);
  }, [bumpStateVersion, fontScale, reducedMotion, resolveRoute, routeView, setFontScale, setTheme, showToast, theme]);

  // Listen to OS prefers-reduced-motion changes when user hasn't set an explicit override
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => {
      try {
        const explicit = window.localStorage.getItem('zincate_v3_reduced_motion');
        if (explicit === null) {
          setReducedMotionState(e.matches);
          document.documentElement.classList.toggle('motion-reduced', e.matches);
        }
      } catch { /* ignore */ }
    };
    mql.addEventListener?.('change', handler);
    return () => mql.removeEventListener?.('change', handler);
  }, []);

  // Load catalog on mount + hashchange listener
  useEffect(() => {
    loadCatalogSafe(false);
  }, [loadCatalogSafe]);

  useEffect(() => {
    if (!catalogReady) return;
    const onHash = () => resolveRoute();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [catalogReady, resolveRoute]);

  // Wire ThemeManager loading status & backup restore handler
  useEffect(() => {
    const offLoading = themeManager.onLoadingChange(setLoadingThemePackId);
    themeManager.setApplySelectionHandler((pack, mode, persist) => {
      if (persist) {
        persistThemePack(pack);
        persistThemeMode(mode);
      }
      setThemePackState(pack);
      setThemeModeState(mode);
    });
    return () => {
      offLoading();
      themeManager.setApplySelectionHandler(null);
    };
  }, []);

  // Guard ThemeManager async lifecycle across React StrictMode mount -> cleanup -> remount
  useEffect(() => {
    return () => {
      themeManager.resetLifecycle();
    };
  }, []);

  // Sync lazy Theme Pack lifecycle with React state (zero MutationObservers)
  const stateVersionRef = useRef(stateVersion);
  stateVersionRef.current = stateVersion;
  useEffect(() => {
    const effectivePack: ThemePackId = themeMode === 'off' ? 'clean' : themePack;
    document.documentElement.setAttribute('data-theme-pack', effectivePack);
    document.documentElement.setAttribute('data-effect-level', themeMode);
    void themeManager.sync({
      themePack,
      themeMode,
      colorMode: theme,
      routeView,
      activeSubjectId,
      reducedMotion,
      pageTransitions,
      stateVersion: stateVersionRef.current,
      catalogReady
    });
  }, [themePack, themeMode, theme, routeView, activeSubjectId, reducedMotion, pageTransitions, catalogReady]);

  useEffect(() => {
    document.documentElement.setAttribute('data-route-view', routeView);
    const gw = window as unknown as WindowBridge;
    if (gw.ZINCATE_MOTION?.syncFocusMode) {
      gw.ZINCATE_MOTION.syncFocusMode(routeView);
    }
    try {
      window.dispatchEvent(new CustomEvent('zincate:route-change', { detail: { view: routeView } }));
    } catch { /* ignore */ }
  }, [routeView]);

  // Refresh subjects metadata if needed
  const currentSubjects = subjects.length ? subjects : getSubjects();
  const activeSubject = activeSubjectId ? getSubjectById(activeSubjectId) || null : null;

  const value = useMemo<AppContextValue>(() => ({
    subjects: currentSubjects,
    catalogReady,
    catalogError,
    retryCatalog: () => loadCatalogSafe(true),

    routeView,
    activeSubjectId,
    activeSubject,
    loadingSubject,
    loadError,
    shareToken,
    pendingLaunch,
    setPendingLaunch,
    clearPendingLaunch: () => setPendingLaunch(null),

    theme,
    fontScale,
    readingLayout,
    reducedMotion,
    themePack,
    themeMode,
    pageTransitions,
    loadingThemePackId,
    themeGalleryOpen,
    setTheme,
    toggleTheme,
    setFontScale,
    setReadingLayout,
    setReducedMotion,
    selectThemePack,
    setThemeMode,
    setPageTransitions,
    openThemeGallery: () => setThemeGalleryOpen(true),
    closeThemeGallery: () => setThemeGalleryOpen(false),

    stateVersion,
    resetSeq,
    bumpStateVersion,

    navigateHash,
    resetActiveSubjectProgress,
    resetAllSubjectsProgress,

    toasts,
    showToast,
    announceSR,
    srStatus: '',

    backupOpen,
    openBackupModal: () => setBackupOpen(true),
    closeBackupModal: () => setBackupOpen(false),
    shortcutsOpen,
    openShortcutsModal: () => setShortcutsOpen(true),
    closeShortcutsModal: () => setShortcutsOpen(false),
    confirmConfig,
    openConfirmModal: (cfg) => setConfirmConfig(cfg),
    closeConfirmModal: () => setConfirmConfig(null),
    examPdfConfig,
    openExamPdfModal: (cfg) => setExamPdfConfig(cfg),
    closeExamPdfModal: () => setExamPdfConfig(null)
  }), [
    currentSubjects, catalogReady, catalogError, loadCatalogSafe,
    routeView, activeSubjectId, activeSubject, loadingSubject, loadError, shareToken, pendingLaunch,
    theme, fontScale, readingLayout, reducedMotion, themePack, themeMode, pageTransitions, loadingThemePackId, themeGalleryOpen,
    setTheme, toggleTheme, setFontScale, setReadingLayout, setReducedMotion, selectThemePack, setThemeMode, setPageTransitions,
    stateVersion, resetSeq, bumpStateVersion,
    navigateHash, resetActiveSubjectProgress, resetAllSubjectsProgress,
    toasts, showToast, announceSR,
    backupOpen, shortcutsOpen, confirmConfig, examPdfConfig
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
