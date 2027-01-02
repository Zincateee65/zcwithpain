/* ==========================================================================
   Zincate Storage Service v3 (TypeScript — Phase 2)
   Unified localStorage persistence with prefix `zincate_v3_*`, one-time
   automatic migration from ALL legacy keys (`_v1`, `_v2_`, `legacy*`,
   `zincate_quiz_global_v1`, `zincate-reduced-motion`, theme keys), and safe
   `QuotaExceededError` handling with automatic space reclamation.
   ========================================================================== */
import {
  getItemCommandCount,
  getItemCorrectCommandCount,
  getSubjectById,
  getSubjects
} from './data-service';
import { getThemePacks } from '../themes/registry';
import type {
  BackupPayloadV3,
  EffectIntensity,
  GlobalSettings,
  NormalizedObjectiveBank,
  NormalizedObjectiveQuestion,
  ObjectiveSubjectState,
  SubjectEngine,
  SubjectMeta,
  ThemePackId,
  UserSubjectProgress
} from '../types/schema';

export const GLOBAL_KEY = 'zincate_v3_global';
export const REDUCED_MOTION_KEY = 'zincate_v3_reduced_motion';
export const THEME_PACK_KEY = 'zincate_v3_theme_pack';
export const THEME_MODE_KEY = 'zincate_v3_theme_mode';
export const PAGE_TRANSITIONS_KEY = 'zincate_v3_page_transitions';
export const THEME_HINT_SEEN_KEY = 'zincate_v3_theme_hint_seen';
export const MIGRATION_FLAG_KEY = 'zincate_v3_migrated_v1';

const LEGACY_GLOBAL_KEY = 'zincate_quiz_global_v1';
const LEGACY_REDUCED_MOTION_KEY = 'zincate-reduced-motion';
const LEGACY_THEME_PACK_KEY = 'zincate_theme_pack_v1';
const LEGACY_ATMO_MODE_KEY = 'zincate_atmosphere_mode_v1';
const LEGACY_XMAS_MODE_KEY = 'zincate_xmas_mode_v2';
const LEGACY_XMAS_THEME_KEY = 'zincate_xmas_theme_v1';
const LEGACY_THEME_HINT_KEY = 'zincate_theme_hint_seen_v1';

const MAX_RECENT_EXAM_IDS_DEFAULT = 200;
let lastQuotaToastAt = 0;

// In-memory raw JSON cache for subject state & session keys so hot UI paths
// avoid repeated synchronous localStorage IPC and legacy-key fallback scans.
const stateRawCache = new Map<string, string | null>();
const sessionRawCache = new Map<string, string | null>();
const legacyStateChecked = new Set<string>();
const legacySessionChecked = new Set<string>();
let storageEventWired = false;

function clearStorageCaches(): void {
  stateRawCache.clear();
  sessionRawCache.clear();
  legacyStateChecked.clear();
  legacySessionChecked.clear();
}

function syncCacheOnSet(key: string, value: string): void {
  if (key.startsWith('zincate_v3_state_')) {
    stateRawCache.set(key, value);
    return;
  }
  if (key.startsWith('zincate_v3_session_')) {
    sessionRawCache.set(key, value);
    return;
  }
  if (key.startsWith('zincate_quiz_')) {
    legacyStateChecked.clear();
    legacySessionChecked.clear();
  }
}

function syncCacheOnRemove(key: string): void {
  if (key.startsWith('zincate_v3_state_')) {
    const sid = key.slice('zincate_v3_state_'.length);
    stateRawCache.delete(key);
    legacyStateChecked.delete(sid);
    return;
  }
  if (key.startsWith('zincate_v3_session_')) {
    const sid = key.slice('zincate_v3_session_'.length);
    sessionRawCache.delete(key);
    legacySessionChecked.delete(sid);
    return;
  }
  if (key.startsWith('zincate_quiz_')) {
    legacyStateChecked.clear();
    legacySessionChecked.clear();
  }
}

function ensureStorageEventListener(): void {
  if (storageEventWired) return;
  if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
  storageEventWired = true;
  window.addEventListener('storage', (ev) => {
    if (!ev.key) {
      clearStorageCaches();
    } else {
      syncCacheOnRemove(ev.key);
    }
  });
}

interface ZincateWindow {
  Zincate?: {
    Config?: { MAX_RECENT_EXAM_IDS?: number };
    State?: {
      globalSettings: GlobalSettings;
      currentRouteView: string;
      activeSubjectId: string | null;
      activeSubject: SubjectMeta | null;
      subjectState: ObjectiveSubjectState;
      isPreviewMode: boolean;
      practice: {
        active: boolean;
        items: SessionItem[];
        index: number;
        answers: Record<string, unknown>;
        flagged: Set<string>;
        instant: boolean;
        submitted: boolean;
        title: string;
      };
      exam: {
        status: string;
        examCode: string | null;
        seed: number | null;
        items: SessionItem[];
        index: number;
        answers: Record<string, unknown>;
        flagged: Set<string>;
        durationSec: number;
        remainingSec: number;
        startedAt: number | null;
        reviewFilter: string;
        lastResult: unknown;
      };
      defaultGlobalSettings: () => GlobalSettings;
      defaultSubjectState: () => ObjectiveSubjectState;
      resetRuntimeSessions: () => void;
    };
    Core?: {
      router?: {
        updateNavBadge: () => void;
        handleHashChange: () => void;
      };
      app?: {
        applyTheme: (theme: string) => void;
        applyFontScale: (scale: number) => void;
      };
      engineRegistry?: {
        getEngineForSubject: (subject: SubjectMeta | null | undefined) => SubjectEngine;
        getEngine: (format: string | undefined) => SubjectEngine;
      };
    };
    Components?: {
      toast?: { showToast: (msg: string, tone?: string) => void };
      modal?: { closeModal: (id: string) => void };
    };
    Utils?: {
      dom?: { announceSR?: (msg: string) => void };
    };
    register?: (path: string, api: unknown) => unknown;
  };
  ZINCATE_THEME?: {
    getPack?: () => ThemePackId;
    getMode?: () => EffectIntensity;
    applySelection?: (pack: ThemePackId, mode: EffectIntensity, persist: boolean) => void;
  };
  ZINCATE_MOTION?: {
    isReducedMotion?: () => boolean;
    setReducedMotion?: (enabled: boolean, persist: boolean) => void;
  };
}

interface SessionItem {
  q: NormalizedObjectiveQuestion;
  optOrder?: number[];
  displayOptions?: string[];
  correctIdx?: number;
}

const g = (typeof window !== 'undefined' ? window : globalThis) as unknown as ZincateWindow;

const getState = () => g.Zincate!.State!;
const getRouter = () => g.Zincate?.Core?.router;
const getApp = () => g.Zincate?.Core?.app;
const getRegistry = () => g.Zincate?.Core?.engineRegistry;
const getToast = () => g.Zincate?.Components?.toast;
const getModal = () => g.Zincate?.Components?.modal;
const getMaxRecent = () => g.Zincate?.Config?.MAX_RECENT_EXAM_IDS || MAX_RECENT_EXAM_IDS_DEFAULT;

export function stateStorageKey(subjectId: string): string {
  return `zincate_v3_state_${subjectId}`;
}

export function sessionStorageKey(subjectId: string): string {
  return `zincate_v3_session_${subjectId}`;
}

export function getLegacyStateKeys(subjectId: string): string[] {
  const subj = getSubjectById(subjectId);
  const keys = [
    `zincate_quiz_state_v2_${subjectId}`,
    `zincate_quiz_${subjectId}_state_v1`,
    subj?.legacyStorageKey || null
  ].filter((k): k is string => Boolean(k));
  return Array.from(new Set(keys));
}

export function getLegacySessionKeys(subjectId: string): string[] {
  const subj = getSubjectById(subjectId);
  const keys = [
    `zincate_quiz_session_v2_${subjectId}`,
    `zincate_quiz_${subjectId}_session_v1`,
    subj?.legacySessionKey || null
  ].filter((k): k is string => Boolean(k));
  return Array.from(new Set(keys));
}

export function getAllStateKeys(subjectId: string): string[] {
  return Array.from(new Set([stateStorageKey(subjectId), ...getLegacyStateKeys(subjectId)]));
}

export function getAllSessionKeys(subjectId: string): string[] {
  return Array.from(new Set([sessionStorageKey(subjectId), ...getLegacySessionKeys(subjectId)]));
}

function safeParseJson<T = Record<string, unknown>>(raw: string | null): T | null {
  if (!raw || typeof raw !== 'string') return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as T) : null;
  } catch {
    return null;
  }
}

export function isQuotaExceededError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const e = err as { name?: string; code?: number };
  return e.name === 'QuotaExceededError' ||
    e.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    e.code === 22 ||
    e.code === 1014;
}

function notifyQuotaWarning(): void {
  const now = Date.now();
  if (now - lastQuotaToastAt < 8000) return;
  lastQuotaToastAt = now;
  getToast()?.showToast?.('Bộ nhớ trình duyệt đã đầy! Hãy xuất tệp sao lưu (.json) và xóa bớt dữ liệu cũ.');
}

function reclaimStorageSpace(preserveSubjectId?: string | null): void {
  try {
    const keysToDelete: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (k.startsWith('zincate_quiz_') && k !== LEGACY_GLOBAL_KEY) {
        keysToDelete.push(k);
      } else if (k.startsWith('zincate_v3_session_')) {
        const sid = k.replace('zincate_v3_session_', '');
        if (!preserveSubjectId || sid !== preserveSubjectId) {
          keysToDelete.push(k);
        }
      }
    }
    keysToDelete.forEach((k) => {
      try {
        localStorage.removeItem(k);
        syncCacheOnRemove(k);
      } catch { /* ignore */ }
    });
  } catch { /* ignore */ }
}

export function safeGetItem(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeRemoveItem(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch { /* ignore */ }
  syncCacheOnRemove(key);
}

export function safeSetItem(key: string, value: string, opts?: { preserveSubjectId?: string | null; silent?: boolean }): boolean {
  try {
    localStorage.setItem(key, value);
    syncCacheOnSet(key, value);
    return true;
  } catch (err) {
    if (isQuotaExceededError(err)) {
      reclaimStorageSpace(opts?.preserveSubjectId ?? getState().activeSubjectId);
      try {
        localStorage.setItem(key, value);
        syncCacheOnSet(key, value);
        return true;
      } catch (retryErr) {
        console.warn('QuotaExceededError persisting key:', key, retryErr);
        if (!opts?.silent) notifyQuotaWarning();
        return false;
      }
    }
    console.warn('Could not persist localStorage key:', key, err);
    return false;
  }
}

export function defaultObjectiveState(): ObjectiveSubjectState {
  return getState().defaultSubjectState();
}

export function normalizeSubjectStateObj(parsed: unknown): ObjectiveSubjectState {
  const base = defaultObjectiveState();
  if (!parsed || typeof parsed !== 'object') return base;
  const p = parsed as Record<string, unknown>;
  const settings = (p.settings && typeof p.settings === 'object') ? (p.settings as Record<string, unknown>) : {};
  const maxRecent = getMaxRecent();
  return {
    ...base,
    version: 3,
    settings: {
      instantFeedback: typeof settings.instantFeedback === 'boolean'
        ? settings.instantFeedback
        : base.settings.instantFeedback,
      shufflePractice: typeof settings.shufflePractice === 'boolean'
        ? settings.shufflePractice
        : base.settings.shufflePractice
    },
    progress: p.progress && typeof p.progress === 'object' ? (p.progress as ObjectiveSubjectState['progress']) : {},
    starred: Array.isArray(p.starred) ? p.starred.map(String) : [],
    wrongPool: Array.isArray(p.wrongPool) ? p.wrongPool.map(String) : [],
    examHistory: Array.isArray(p.examHistory) ? (p.examHistory as ObjectiveSubjectState['examHistory']) : [],
    examGenCounter: typeof p.examGenCounter === 'number' && Number.isInteger(p.examGenCounter) && p.examGenCounter >= 0
      ? p.examGenCounter
      : base.examGenCounter,
    recentExamIds: Array.isArray(p.recentExamIds)
      ? p.recentExamIds.filter((id): id is string => typeof id === 'string' && id.length > 0).slice(-maxRecent)
      : []
  };
}

function defaultHasMeaningfulState(subject: SubjectMeta | undefined, parsed: unknown): boolean {
  if (!parsed || typeof parsed !== 'object') return false;
  const p = parsed as Record<string, unknown>;
  const reg = getRegistry();
  if (reg && subject) {
    try {
      return reg.getEngineForSubject(subject).hasMeaningfulState(parsed);
    } catch { /* fallback below */ }
  }
  const hasKeys = (obj: unknown) => Boolean(obj && typeof obj === 'object' && Object.keys(obj as object).length > 0);
  const hasItems = (arr: unknown) => Boolean(Array.isArray(arr) && arr.length > 0);
  return hasKeys(p.progress) ||
    hasKeys(p.mastery) ||
    hasKeys(p.status) ||
    hasKeys(p.conceptStatus) ||
    hasKeys(p.algoStatus) ||
    hasKeys(p.exampleStatus) ||
    hasKeys(p.exStatus) ||
    hasKeys(p.notes) ||
    hasKeys(p.practicalDone) ||
    hasItems(p.starred) ||
    hasItems(p.wrongPool) ||
    hasItems(p.examHistory);
}

export function normalizeBySubject(subjectId: string, rawObj: unknown): UserSubjectProgress {
  const subj = getSubjectById(subjectId);
  const reg = getRegistry();
  if (reg && subj) {
    try {
      return reg.getEngineForSubject(subj).importState(subjectId, rawObj);
    } catch { /* fallback */ }
  }
  return normalizeSubjectStateObj(rawObj);
}

export function readSubjectStateRaw(subjectId: string): Record<string, unknown> | null {
  if (!subjectId) return null;
  ensureStorageEventListener();
  const subj = getSubjectById(subjectId);
  const canonicalKey = stateStorageKey(subjectId);
  let canonicalRaw: string | null;
  if (stateRawCache.has(canonicalKey)) {
    canonicalRaw = stateRawCache.get(canonicalKey) ?? null;
  } else {
    canonicalRaw = safeGetItem(canonicalKey);
    stateRawCache.set(canonicalKey, canonicalRaw);
  }
  const canonicalParsed = safeParseJson(canonicalRaw);

  if (canonicalParsed && defaultHasMeaningfulState(subj, canonicalParsed)) {
    return canonicalParsed;
  }

  if (legacyStateChecked.has(subjectId)) {
    return canonicalParsed;
  }

  const legacyKeys = getLegacyStateKeys(subjectId);
  for (let i = 0; i < legacyKeys.length; i++) {
    const legacyRaw = safeGetItem(legacyKeys[i]);
    const legacyParsed = safeParseJson(legacyRaw);
    if (legacyParsed && defaultHasMeaningfulState(subj, legacyParsed)) {
      const serialized = JSON.stringify(legacyParsed);
      safeSetItem(canonicalKey, serialized, { preserveSubjectId: subjectId, silent: true });
      legacyStateChecked.add(subjectId);
      return legacyParsed;
    }
  }

  if (canonicalParsed) {
    legacyStateChecked.add(subjectId);
    return canonicalParsed;
  }

  for (let i = 0; i < legacyKeys.length; i++) {
    const legacyRaw = safeGetItem(legacyKeys[i]);
    const legacyParsed = safeParseJson(legacyRaw);
    if (legacyParsed) {
      const serialized = JSON.stringify(legacyParsed);
      safeSetItem(canonicalKey, serialized, { preserveSubjectId: subjectId, silent: true });
      legacyStateChecked.add(subjectId);
      return legacyParsed;
    }
  }

  legacyStateChecked.add(subjectId);
  return null;
}

export function writeSubjectStateRaw(
  subjectId: string,
  stateObj: unknown,
  opts?: { allowPreview?: boolean }
): boolean {
  if (!subjectId) return false;
  if (!opts?.allowPreview && getState().isPreviewMode) return false;
  return safeSetItem(stateStorageKey(subjectId), JSON.stringify(stateObj), { preserveSubjectId: subjectId });
}

export function readSubjectSessionRaw(subjectId: string): Record<string, unknown> | null {
  if (!subjectId) return null;
  ensureStorageEventListener();
  const canonicalKey = sessionStorageKey(subjectId);
  let canonicalRaw: string | null;
  if (sessionRawCache.has(canonicalKey)) {
    canonicalRaw = sessionRawCache.get(canonicalKey) ?? null;
  } else {
    canonicalRaw = safeGetItem(canonicalKey);
    sessionRawCache.set(canonicalKey, canonicalRaw);
  }
  const canonicalParsed = safeParseJson(canonicalRaw);
  if (canonicalParsed) return canonicalParsed;

  if (legacySessionChecked.has(subjectId)) {
    return null;
  }

  const legacyKeys = getLegacySessionKeys(subjectId);
  for (let i = 0; i < legacyKeys.length; i++) {
    const legacyRaw = safeGetItem(legacyKeys[i]);
    const legacyParsed = safeParseJson(legacyRaw);
    if (legacyParsed) {
      safeSetItem(canonicalKey, JSON.stringify(legacyParsed), { preserveSubjectId: subjectId, silent: true });
      legacySessionChecked.add(subjectId);
      return legacyParsed;
    }
  }
  legacySessionChecked.add(subjectId);
  return null;
}

export function writeSubjectSessionRaw(
  subjectId: string,
  sessionObj: unknown,
  opts?: { allowPreview?: boolean }
): boolean {
  if (!subjectId) return false;
  if (!opts?.allowPreview && getState().isPreviewMode) return false;
  if (!sessionObj) {
    clearSubjectSession(subjectId);
    return true;
  }
  return safeSetItem(sessionStorageKey(subjectId), JSON.stringify(sessionObj), { preserveSubjectId: subjectId });
}

export function clearSubjectSession(subjectId: string): void {
  if (!subjectId) return;
  getAllSessionKeys(subjectId).forEach((k) => safeRemoveItem(k));
  safeRemoveItem(`zincate_active_session_v3_${subjectId}_practice`);
  safeRemoveItem(`zincate_active_session_v3_${subjectId}_exam`);
  sessionRawCache.delete(sessionStorageKey(subjectId));
  legacySessionChecked.delete(subjectId);
}

export function clearSubjectData(subjectId: string): void {
  if (!subjectId) return;
  const all = Array.from(new Set([...getAllStateKeys(subjectId), ...getAllSessionKeys(subjectId)]));
  all.forEach((k) => safeRemoveItem(k));
  stateRawCache.delete(stateStorageKey(subjectId));
  sessionRawCache.delete(sessionStorageKey(subjectId));
  legacyStateChecked.delete(subjectId);
  legacySessionChecked.delete(subjectId);
}

export function clearAllData(): void {
  getSubjects().forEach((s) => clearSubjectData(s.id));
  try {
    const keys: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && (k.startsWith('zincate_v3_state_') || k.startsWith('zincate_v3_session_') || k.startsWith('zincate_active_session_v3_'))) {
        keys.push(k);
      }
    }
    keys.forEach((k) => safeRemoveItem(k));
  } catch { /* ignore */ }
  clearStorageCaches();
}

export function recordQuestionAttempt(
  state: ObjectiveSubjectState,
  item: SessionItem,
  answerVal: unknown
): void {
  if (!item || !item.q) return;
  const q = item.q;
  const totalCmds = getItemCommandCount(item);
  const correctCmds = getItemCorrectCommandCount(item, answerVal);
  const isCorrect = correctCmds === totalCmds && totalCmds > 0;
  const prev = state.progress[q.id];
  const attempts = (prev?.attempts || 0) + 1;
  const correctCount = (prev?.correctCount || 0) + (isCorrect ? 1 : 0);
  const wrongCount = (prev?.wrongCount || 0) + (isCorrect ? 0 : 1);

  if (q.type === 'true_false_group') {
    state.progress[q.id] = {
      type: 'true_false_group',
      lastChoiceTF: (answerVal && typeof answerVal === 'object') ? { ...(answerVal as Record<string, boolean>) } : {},
      correctCommands: correctCmds,
      totalCommands: totalCmds,
      isCorrect,
      attempts,
      correctCount,
      wrongCount,
      updatedAt: Date.now()
    };
  } else {
    const di = typeof answerVal === 'number' ? answerVal : -1;
    const origIdx = (Array.isArray(item.optOrder) && di >= 0) ? item.optOrder[di] : di;
    state.progress[q.id] = {
      type: 'mcq',
      lastChoiceOrig: origIdx,
      correctCommands: correctCmds,
      totalCommands: totalCmds,
      isCorrect,
      attempts,
      correctCount,
      wrongCount,
      updatedAt: Date.now()
    };
  }

  const wrongIdx = state.wrongPool.indexOf(q.id);
  if (isCorrect) {
    if (wrongIdx >= 0) state.wrongPool.splice(wrongIdx, 1);
  } else if (wrongIdx === -1) {
    state.wrongPool.push(q.id);
  }
}

export function loadGlobalSettings(): GlobalSettings {
  const base = getState().defaultGlobalSettings();
  const parsed = safeParseJson<Partial<GlobalSettings>>(safeGetItem(GLOBAL_KEY))
    || safeParseJson<Partial<GlobalSettings>>(safeGetItem(LEGACY_GLOBAL_KEY));
  if (!parsed) return base;
  return {
    ...base,
    ...parsed,
    theme: parsed.theme === 'dark' ? 'dark' : 'light',
    fontScale: typeof parsed.fontScale === 'number' && parsed.fontScale >= 0.84 && parsed.fontScale <= 1.40
      ? parsed.fontScale
      : base.fontScale,
    readingLayout: parsed.readingLayout === 'vertical' ? 'vertical' : 'split'
  };
}

export function saveGlobalSettings(): void {
  safeSetItem(GLOBAL_KEY, JSON.stringify(getState().globalSettings), { silent: true });
}

export function getReducedMotion(): boolean {
  const v3 = safeGetItem(REDUCED_MOTION_KEY);
  if (v3 === '1' || v3 === '0') return v3 === '1';
  const legacy = safeGetItem(LEGACY_REDUCED_MOTION_KEY);
  if (legacy === '1' || legacy === '0') return legacy === '1';
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return false;
}

export function setReducedMotion(enabled: boolean): void {
  safeSetItem(REDUCED_MOTION_KEY, enabled ? '1' : '0', { silent: true });
}

export function getThemePack(): ThemePackId {
  const registeredIds = new Set(getThemePacks().map((p) => p.id));
  const v3 = safeGetItem(THEME_PACK_KEY);
  if (v3 && registeredIds.has(v3)) return v3;
  const legacy = safeGetItem(LEGACY_THEME_PACK_KEY);
  if (legacy && legacy !== 'clean' && registeredIds.has(legacy)) return legacy;
  return 'clean';
}

export function setThemePack(pack: ThemePackId): void {
  safeSetItem(THEME_PACK_KEY, pack, { silent: true });
}

export function getPageTransitions(): boolean {
  const v = safeGetItem(PAGE_TRANSITIONS_KEY);
  return v === null ? true : v === '1';
}

export function setPageTransitions(enabled: boolean): void {
  safeSetItem(PAGE_TRANSITIONS_KEY, enabled ? '1' : '0', { silent: true });
}

export function getThemeMode(): EffectIntensity {
  const v3 = safeGetItem(THEME_MODE_KEY);
  if (v3 === 'full' || v3 === 'static' || v3 === 'off') return v3;
  const legacyAtmo = safeGetItem(LEGACY_ATMO_MODE_KEY);
  if (legacyAtmo === 'full' || legacyAtmo === 'static' || legacyAtmo === 'off') return legacyAtmo;
  const legacyXmas = safeGetItem(LEGACY_XMAS_MODE_KEY);
  if (legacyXmas === 'full' || legacyXmas === 'static' || legacyXmas === 'off') return legacyXmas;
  if (safeGetItem(LEGACY_XMAS_THEME_KEY) === 'off') return 'off';
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'static';
  }
  return 'full';
}

export function setThemeMode(mode: EffectIntensity): void {
  safeSetItem(THEME_MODE_KEY, mode, { silent: true });
}

export function getThemeHintSeen(): boolean {
  return safeGetItem(THEME_HINT_SEEN_KEY) === '1' || safeGetItem(LEGACY_THEME_HINT_KEY) === '1';
}

export function setThemeHintSeen(seen = true): void {
  safeSetItem(THEME_HINT_SEEN_KEY, seen ? '1' : '0', { silent: true });
}

function migratePreferences(): void {
  if (!safeGetItem(GLOBAL_KEY)) {
    const legacyGlobal = safeParseJson(safeGetItem(LEGACY_GLOBAL_KEY));
    if (legacyGlobal) {
      safeSetItem(GLOBAL_KEY, JSON.stringify(legacyGlobal), { silent: true });
    }
  }
  if (!safeGetItem(REDUCED_MOTION_KEY)) {
    const legacyRM = safeGetItem(LEGACY_REDUCED_MOTION_KEY);
    if (legacyRM === '1' || legacyRM === '0') {
      safeSetItem(REDUCED_MOTION_KEY, legacyRM, { silent: true });
    }
  }
  if (!safeGetItem(THEME_PACK_KEY)) {
    const legacyPack = safeGetItem(LEGACY_THEME_PACK_KEY);
    if (legacyPack === 'xmas' || legacyPack === 'atmosphere' || legacyPack === 'kyoto-spring') {
      safeSetItem(THEME_PACK_KEY, legacyPack, { silent: true });
    }
  }
  if (!safeGetItem(THEME_MODE_KEY)) {
    const legacyMode = safeGetItem(LEGACY_ATMO_MODE_KEY) || safeGetItem(LEGACY_XMAS_MODE_KEY);
    if (legacyMode === 'full' || legacyMode === 'static' || legacyMode === 'off') {
      safeSetItem(THEME_MODE_KEY, legacyMode, { silent: true });
    } else if (safeGetItem(LEGACY_XMAS_THEME_KEY) === 'off') {
      safeSetItem(THEME_MODE_KEY, 'off', { silent: true });
    }
  }
  if (!safeGetItem(THEME_HINT_SEEN_KEY) && safeGetItem(LEGACY_THEME_HINT_KEY) === '1') {
    safeSetItem(THEME_HINT_SEEN_KEY, '1', { silent: true });
  }
}

export function migrateLegacyData(): void {
  migratePreferences();

  const subjects = getSubjects();
  subjects.forEach((subject) => {
    const targetKey = stateStorageKey(subject.id);
    const legacyKeys = getLegacyStateKeys(subject.id);
    let canonicalParsed = safeParseJson(safeGetItem(targetKey));

    if (!canonicalParsed || !defaultHasMeaningfulState(subject, canonicalParsed)) {
      for (let i = 0; i < legacyKeys.length; i++) {
        const legacyKey = legacyKeys[i];
        const legacyParsed = safeParseJson(safeGetItem(legacyKey));
        if (!legacyParsed) continue;
        if (canonicalParsed && !defaultHasMeaningfulState(subject, legacyParsed)) continue;
        safeSetItem(targetKey, JSON.stringify(legacyParsed), { silent: true });
        canonicalParsed = legacyParsed;

        if (legacyKey === subject.legacyStorageKey && !safeGetItem(GLOBAL_KEY) && legacyParsed.settings) {
          const ls = legacyParsed.settings as Record<string, unknown>;
          safeSetItem(GLOBAL_KEY, JSON.stringify({
            theme: ls.theme === 'dark' ? 'dark' : 'light',
            fontScale: typeof ls.fontScale === 'number' ? ls.fontScale : 1,
            readingLayout: 'split'
          }), { silent: true });
        }
        if (defaultHasMeaningfulState(subject, legacyParsed)) break;
      }
    }

    const targetSession = sessionStorageKey(subject.id);
    if (!safeGetItem(targetSession)) {
      const legacySessions = getLegacySessionKeys(subject.id);
      for (let i = 0; i < legacySessions.length; i++) {
        const raw = safeGetItem(legacySessions[i]);
        if (raw && safeParseJson(raw)) {
          safeSetItem(targetSession, raw, { silent: true });
          break;
        }
      }
    }
  });

  if (subjects.length > 0) {
    safeSetItem(MIGRATION_FLAG_KEY, String(Date.now()), { silent: true });
  }
}

export function initStorage(): void {
  migrateLegacyData();
  getState().globalSettings = loadGlobalSettings();
}

export function loadSubjectState(subjectId: string): ObjectiveSubjectState {
  const parsed = readSubjectStateRaw(subjectId);
  return normalizeSubjectStateObj(parsed);
}

export function saveSubjectState(subjectId: string, subjectState: ObjectiveSubjectState): boolean {
  return writeSubjectStateRaw(subjectId, subjectState);
}

export function loadSubjectSessionRaw(subjectId: string): Record<string, unknown> | null {
  return readSubjectSessionRaw(subjectId);
}

export function serializeItems(items: SessionItem[]): { id: string; optOrder?: number[] }[] {
  return items.map((it) => ({
    id: it.q.id,
    optOrder: Array.isArray(it.optOrder) ? it.optOrder : undefined
  }));
}

export function deserializeItems(rawList: unknown, bank: NormalizedObjectiveBank | null): SessionItem[] {
  if (!Array.isArray(rawList) || !bank) return [];
  const out: SessionItem[] = [];
  rawList.forEach((entry: { id?: string; optOrder?: number[] }) => {
    if (!entry || !entry.id || !bank.qMap.has(entry.id)) return;
    const q = bank.qMap.get(entry.id)!;
    if (q.type === 'true_false_group') {
      out.push({ q });
      return;
    }
    const opts = Array.isArray(q.options) ? q.options : [];
    const order = Array.isArray(entry.optOrder) && entry.optOrder.length === 4
      ? entry.optOrder.slice()
      : [0, 1, 2, 3];
    const correctIdx = order.indexOf(q.answer as number);
    if (correctIdx === -1) return;
    out.push({
      q,
      optOrder: order,
      displayOptions: order.map((origIdx) => opts[origIdx]),
      correctIdx
    });
  });
  return out;
}

export function saveSessionDrafts(): void {
  const S = getState();
  if (!S.activeSubjectId || S.isPreviewMode) return;
  const payload = {
    currentView: ['dashboard', 'practice', 'exam', 'review'].includes(S.currentRouteView)
      ? S.currentRouteView
      : 'dashboard',
    savedAt: Date.now(),
    practice: S.practice.active ? {
      active: true,
      items: serializeItems(S.practice.items),
      index: S.practice.index,
      answers: S.practice.answers,
      flagged: Array.from(S.practice.flagged),
      instant: S.practice.instant,
      submitted: S.practice.submitted,
      title: S.practice.title
    } : null,
    exam: S.exam.status !== 'setup' ? {
      status: S.exam.status,
      examCode: S.exam.examCode,
      seed: S.exam.seed,
      items: serializeItems(S.exam.items),
      index: S.exam.index,
      answers: S.exam.answers,
      flagged: Array.from(S.exam.flagged),
      durationSec: S.exam.durationSec,
      remainingSec: S.exam.remainingSec,
      startedAt: S.exam.startedAt,
      reviewFilter: S.exam.reviewFilter,
      lastResult: S.exam.lastResult
    } : null
  };
  writeSubjectSessionRaw(S.activeSubjectId, payload);
}

export function restoreSessionDrafts(subjectId: string, bank: NormalizedObjectiveBank | null): void {
  const S = getState();
  S.resetRuntimeSessions();
  const parsed = readSubjectSessionRaw(subjectId);
  if (!parsed || typeof parsed !== 'object') return;

  const prac = parsed.practice as Record<string, unknown> | undefined;
  if (prac && prac.active) {
    const items = deserializeItems(prac.items, bank);
    if (items.length > 0) {
      S.practice.active = true;
      S.practice.items = items;
      S.practice.index = Math.min(Math.max(0, Number(prac.index) || 0), items.length - 1);
      S.practice.answers = (prac.answers && typeof prac.answers === 'object') ? (prac.answers as Record<string, unknown>) : {};
      S.practice.flagged = new Set(Array.isArray(prac.flagged) ? prac.flagged.map(String) : []);
      S.practice.instant = Boolean(prac.instant);
      S.practice.submitted = Boolean(prac.submitted);
      S.practice.title = typeof prac.title === 'string' && prac.title ? prac.title : 'Phiên luyện tập';
    }
  }

  const ex = parsed.exam as Record<string, unknown> | undefined;
  if (ex && (ex.status === 'active' || ex.status === 'result')) {
    const items = deserializeItems(ex.items, bank);
    if (items.length > 0) {
      S.exam.status = String(ex.status);
      S.exam.examCode = typeof ex.examCode === 'string' ? ex.examCode : null;
      S.exam.seed = typeof ex.seed === 'number' ? ex.seed : null;
      S.exam.items = items;
      S.exam.index = Math.min(Math.max(0, Number(ex.index) || 0), items.length - 1);
      S.exam.answers = (ex.answers && typeof ex.answers === 'object') ? (ex.answers as Record<string, unknown>) : {};
      S.exam.flagged = new Set(Array.isArray(ex.flagged) ? ex.flagged.map(String) : []);
      S.exam.durationSec = Number(ex.durationSec) || 0;
      S.exam.remainingSec = typeof ex.remainingSec === 'number' ? ex.remainingSec : S.exam.durationSec;
      S.exam.startedAt = typeof ex.startedAt === 'number' ? ex.startedAt : Date.now();
      S.exam.reviewFilter = typeof ex.reviewFilter === 'string' ? ex.reviewFilter : 'all';
      S.exam.lastResult = ex.lastResult || null;
    }
  }
}

export function recordAnswer(item: SessionItem, answerVal: unknown): void {
  const S = getState();
  if (S.isPreviewMode || !S.activeSubjectId) return;
  const q = item.q;
  const prev = S.subjectState.progress[q.id] || { isCorrect: false, attempts: 0, wrongCount: 0 };

  if (q.type === 'true_false_group') {
    if (!answerVal || typeof answerVal !== 'object') return;
    const ansMap = answerVal as Record<string, boolean>;
    const totalCmds = getItemCommandCount(item);
    const correctCmds = getItemCorrectCommandCount(item, ansMap);
    const isFullyRight = correctCmds === totalCmds;
    const prevStStats = (prev.statementStats && typeof prev.statementStats === 'object')
      ? { ...prev.statementStats }
      : {};
    (q.statements || []).forEach((st) => {
      if (typeof ansMap[st.key] === 'boolean') {
        const cur = prevStStats[st.key] || { attempts: 0, correct: 0 };
        prevStStats[st.key] = {
          attempts: cur.attempts + 1,
          correct: cur.correct + (ansMap[st.key] === st.answer ? 1 : 0)
        };
      }
    });

    S.subjectState.progress[q.id] = {
      type: 'true_false_group',
      lastChoiceTF: { ...ansMap },
      correctCommands: correctCmds,
      totalCommands: totalCmds,
      isCorrect: isFullyRight,
      attempts: prev.attempts + 1,
      correctCount: (prev.correctCount || 0) + (isFullyRight ? 1 : 0),
      wrongCount: prev.wrongCount + (isFullyRight ? 0 : 1),
      statementStats: prevStStats,
      updatedAt: Date.now()
    };

    if (!isFullyRight) {
      if (!S.subjectState.wrongPool.includes(q.id)) S.subjectState.wrongPool.push(q.id);
    } else {
      const idx = S.subjectState.wrongPool.indexOf(q.id);
      if (idx !== -1) S.subjectState.wrongPool.splice(idx, 1);
    }
  } else {
    if (typeof answerVal !== 'number') return;
    const isCorrect = answerVal === item.correctIdx;
    const origChoice = Array.isArray(item.optOrder) ? item.optOrder[answerVal] : answerVal;
    const prevOptCounts = Array.isArray(prev.optionCounts) && prev.optionCounts.length === 4
      ? [...prev.optionCounts]
      : [0, 0, 0, 0];
    if (origChoice >= 0 && origChoice < 4) prevOptCounts[origChoice] += 1;

    S.subjectState.progress[q.id] = {
      lastChoiceOrig: origChoice,
      isCorrect,
      attempts: prev.attempts + 1,
      correctCount: (prev.correctCount || 0) + (isCorrect ? 1 : 0),
      wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
      optionCounts: prevOptCounts,
      updatedAt: Date.now()
    };

    if (!isCorrect) {
      if (!S.subjectState.wrongPool.includes(q.id)) S.subjectState.wrongPool.push(q.id);
    } else {
      const idx = S.subjectState.wrongPool.indexOf(q.id);
      if (idx !== -1) S.subjectState.wrongPool.splice(idx, 1);
    }
  }

  saveSubjectState(S.activeSubjectId, S.subjectState);
  getRouter()?.updateNavBadge();
}

export function toggleStar(qId: string): void {
  const S = getState();
  if (S.isPreviewMode || !S.activeSubjectId) return;
  const idx = S.subjectState.starred.indexOf(qId);
  if (idx === -1) {
    S.subjectState.starred.push(qId);
    getToast()?.showToast('Đã thêm vào danh sách câu đánh dấu sao');
    g.Zincate?.Utils?.dom?.announceSR?.('Đã đánh dấu sao câu hỏi');
  } else {
    S.subjectState.starred.splice(idx, 1);
    getToast()?.showToast('Đã bỏ đánh dấu sao');
    g.Zincate?.Utils?.dom?.announceSR?.('Đã bỏ đánh dấu sao câu hỏi');
  }
  saveSubjectState(S.activeSubjectId, S.subjectState);
  getRouter()?.updateNavBadge();
}

export function isStarred(qId: string): boolean {
  return getState().subjectState.starred.includes(qId);
}

export function buildBackupPayloadV3(): BackupPayloadV3 {
  const S = getState();
  const reg = getRegistry();
  if (S.activeSubjectId && S.activeSubject && !S.isPreviewMode) {
    const engine = reg?.getEngineForSubject(S.activeSubject);
    if (engine && engine.id === 'objective') {
      saveSubjectState(S.activeSubjectId, S.subjectState);
    }
  }

  const subjectsData: Record<string, UserSubjectProgress> = {};
  getSubjects().forEach((subj) => {
    if (reg) {
      subjectsData[subj.id] = reg.getEngineForSubject(subj).exportState(subj.id);
    } else {
      subjectsData[subj.id] = loadSubjectState(subj.id);
    }
  });

  const themeMgr = g.ZINCATE_THEME;
  const themePack = themeMgr?.getPack ? themeMgr.getPack() : getThemePack();
  const atmosphereMode = themeMgr?.getMode ? themeMgr.getMode() : getThemeMode();
  const reducedMotion = g.ZINCATE_MOTION?.isReducedMotion
    ? g.ZINCATE_MOTION.isReducedMotion()
    : getReducedMotion();
  const pageTransitions = getPageTransitions();

  return {
    format: 'zincate-study-backup-v3',
    version: 3,
    author: 'Zincate',
    exportedAt: new Date().toISOString(),
    global: {
      ...S.globalSettings,
      themePack,
      atmosphereMode,
      reducedMotion,
      pageTransitions
    },
    subjects: subjectsData
  };
}

export function exportProgressJson(): void {
  const payload = buildBackupPayloadV3();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const d = new Date();
  const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  a.href = url;
  a.download = `zincate-study-backup-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  getToast()?.showToast('Đã xuất tệp sao lưu toàn bộ môn học (.json)!');
}

function clearLegacyKeysForSubject(subjectId: string): void {
  getLegacyStateKeys(subjectId).forEach((k) => safeRemoveItem(k));
}

export function importBackupObject(parsed: Record<string, unknown>): boolean {
  const S = getState();
  const reg = getRegistry();

  const isMultiBackup =
    (parsed.format === 'zincate-study-backup-v3' || parsed.format === 'zincate-multi-quiz-v2') &&
    parsed.subjects &&
    typeof parsed.subjects === 'object';

  if (isMultiBackup) {
    if (parsed.global && typeof parsed.global === 'object') {
      const gl = parsed.global as Partial<GlobalSettings>;
      S.globalSettings = {
        theme: gl.theme === 'dark' ? 'dark' : 'light',
        fontScale: typeof gl.fontScale === 'number' ? gl.fontScale : 1,
        readingLayout: gl.readingLayout === 'vertical' ? 'vertical' : 'split'
      };
      saveGlobalSettings();

      const nextPack = (gl.themePack === 'clean' || gl.themePack === 'atmosphere' || gl.themePack === 'xmas' || gl.themePack === 'kyoto-spring') ? gl.themePack : null;
      const nextMode = (gl.atmosphereMode === 'full' || gl.atmosphereMode === 'static' || gl.atmosphereMode === 'off')
        ? gl.atmosphereMode
        : null;
      if (nextPack || nextMode) {
        if (nextPack) setThemePack(nextPack);
        if (nextMode) setThemeMode(nextMode);
        if (g.ZINCATE_THEME?.applySelection) {
          g.ZINCATE_THEME.applySelection(
            nextPack || (g.ZINCATE_THEME.getPack ? g.ZINCATE_THEME.getPack() : 'clean'),
            nextMode || (g.ZINCATE_THEME.getMode ? g.ZINCATE_THEME.getMode() : 'full'),
            true
          );
        }
      }
      if (typeof gl.pageTransitions === 'boolean') {
        setPageTransitions(gl.pageTransitions);
      }
      if (typeof gl.reducedMotion === 'boolean') {
        setReducedMotion(gl.reducedMotion);
        g.ZINCATE_MOTION?.setReducedMotion?.(gl.reducedMotion, true);
      }
    }

    const subjMap = parsed.subjects as Record<string, unknown>;
    getSubjects().forEach((subj) => {
      if (subjMap[subj.id] !== undefined) {
        clearLegacyKeysForSubject(subj.id);
        if (reg) {
          reg.getEngineForSubject(subj).importState(subj.id, subjMap[subj.id]);
        } else {
          writeSubjectStateRaw(subj.id, normalizeSubjectStateObj(subjMap[subj.id]), { allowPreview: true });
        }
      }
    });
  } else if (parsed.format === 'zincate-ppdh-toan1' || (parsed.status && typeof parsed.status === 'object' && !parsed.progress)) {
    const ppdh = getSubjectById('ppdh1');
    clearLegacyKeysForSubject('ppdh1');
    if (reg && ppdh) {
      reg.getEngineForSubject(ppdh).importState('ppdh1', parsed);
    } else {
      writeSubjectStateRaw('ppdh1', parsed, { allowPreview: true });
    }
  } else if (typeof parsed.progress === 'object') {
    const pt = getSubjectById('ptctnt');
    clearLegacyKeysForSubject('ptctnt');
    if (reg && pt) {
      reg.getEngineForSubject(pt).importState('ptctnt', parsed);
    } else {
      writeSubjectStateRaw('ptctnt', normalizeSubjectStateObj(parsed), { allowPreview: true });
    }
    const settings = parsed.settings as Record<string, unknown> | undefined;
    if (settings) {
      getApp()?.applyTheme(settings.theme === 'dark' ? 'dark' : 'light');
      if (typeof settings.fontScale === 'number') getApp()?.applyFontScale(settings.fontScale);
    }
  } else {
    return false;
  }

  if (S.activeSubjectId && S.activeSubject && reg) {
    reg.getEngineForSubject(S.activeSubject).activate(S.activeSubject);
    getRouter()?.updateNavBadge();
  }
  getApp()?.applyTheme(S.globalSettings.theme);
  getApp()?.applyFontScale(S.globalSettings.fontScale);
  getRouter()?.handleHashChange();
  return true;
}

export function importProgressJson(file: File | null | undefined): void {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON');
      const ok = importBackupObject(parsed as Record<string, unknown>);
      if (!ok) throw new Error('Invalid format');
      getModal()?.closeModal('backupModal');
      getToast()?.showToast('Đã khôi phục tiến độ học tập thành công!');
    } catch {
      getToast()?.showToast('Tệp JSON không hợp lệ hoặc bị hỏng!');
    }
  };
  reader.readAsText(file);
}

export const storageService = {
  GLOBAL_KEY,
  REDUCED_MOTION_KEY,
  THEME_PACK_KEY,
  THEME_MODE_KEY,
  PAGE_TRANSITIONS_KEY,
  THEME_HINT_SEEN_KEY,
  initStorage,
  stateStorageKey,
  sessionStorageKey,
  getLegacyStateKeys,
  getLegacySessionKeys,
  getAllStateKeys,
  getAllSessionKeys,
  safeGetItem,
  safeSetItem,
  safeRemoveItem,
  isQuotaExceededError,
  readSubjectStateRaw,
  writeSubjectStateRaw,
  readSubjectSessionRaw,
  writeSubjectSessionRaw,
  clearSubjectSession,
  clearSubjectData,
  normalizeSubjectStateObj,
  normalizeBySubject,
  loadGlobalSettings,
  saveGlobalSettings,
  getReducedMotion,
  setReducedMotion,
  getThemePack,
  setThemePack,
  getThemeMode,
  setThemeMode,
  getPageTransitions,
  setPageTransitions,
  getThemeHintSeen,
  setThemeHintSeen,
  migrateLegacyData,
  loadSubjectState,
  saveSubjectState,
  loadSubjectSessionRaw,
  serializeItems,
  deserializeItems,
  saveSessionDrafts,
  restoreSessionDrafts,
  recordAnswer,
  toggleStar,
  isStarred,
  buildBackupPayloadV3,
  exportProgressJson,
  importBackupObject,
  importProgressJson
};

if (g.Zincate?.register) {
  g.Zincate.register('Services.storage', storageService);
}
