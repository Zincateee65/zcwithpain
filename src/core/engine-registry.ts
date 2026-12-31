/* ==========================================================================
   Zincate SubjectEngine Plugin Registry (TypeScript — Phase 2)
   Centralized dispatch eliminating all hardcoded `isEssaySubject` /
   `isMathProofSubject` / `isCustomEngineSubject` branches across the app.
   ========================================================================== */
import {
  ensureSubjectDataLoaded,
  getRawSubjectData,
  getSubjectBank,
  isSubjectReady
} from '../services/data-service';
import {
  clearSubjectData,
  loadSubjectSessionRaw,
  loadSubjectState,
  normalizeSubjectStateObj,
  restoreSessionDrafts,
  saveSessionDrafts,
  saveSubjectState,
  writeSubjectStateRaw
} from '../services/storage-service';
import { buildObjectiveDataset } from '../services/pdf-export/objective-pdf';
import { buildEssayDataset } from '../services/pdf-export/essay-pdf';
import { buildMathProofDataset } from '../services/pdf-export/math-proof-pdf';
import type {
  DashboardProgressMetric,
  EnginePrintRequest,
  EssaySubjectState,
  LobbySubjectSummary,
  MathProofSubjectState,
  ObjectiveSubjectState,
  SubjectDraftSummary,
  SubjectEngine,
  SubjectFormat,
  SubjectMeta,
  SubjectSubView,
  UserSubjectProgress
} from '../types/schema';

interface EssayEngineGlobal {
  activate: (subject: SubjectMeta) => void;
  deactivate: () => void;
  loadEssayState: (subjectId: string) => EssaySubjectState;
  saveEssayState: (subjectId: string, state: EssaySubjectState) => void;
  normalizeEssayState: (raw: unknown) => EssaySubjectState;
  defaultEssayState: () => EssaySubjectState;
  getLobbySummary: (subjectId: string) => {
    theoryTotal: number;
    q4Total: number;
    masteredCount: number;
    frameCount: number;
    q4DoneCount: number;
    starredCount: number;
    bestScore: number | null;
    draftLabel: string | null;
  };
  getNavBadgeCount: (subjectId: string) => number;
  renderCurrentView: (viewName: SubjectSubView) => void;
  handleKeydown: (e: KeyboardEvent, viewName: string) => boolean;
  stopTimer: () => void;
  resetRuntime?: () => void;
}

interface MathProofEngineGlobal {
  activate: (subject: SubjectMeta) => void;
  deactivate: () => void;
  loadState: (subjectId: string) => MathProofSubjectState;
  saveState: (subjectId: string, state: MathProofSubjectState) => void;
  normalizeState: (raw: unknown) => MathProofSubjectState;
  defaultState: () => MathProofSubjectState;
  getLobbySummary: (subjectId: string) => {
    conceptTotal: number;
    exTotal: number;
    totalItems: number;
    masteredEx: number;
    masteredConcepts: number;
    masteredTotal: number;
    starredCount: number;
    bestScore: number | null;
    draftLabel: string | null;
  };
  getNavBadgeCount: (subjectId: string) => number;
  renderCurrentView: (viewName: SubjectSubView) => void;
  handleKeydown: (e: KeyboardEvent, viewName: string) => boolean;
  stopTimer: () => void;
  resetRuntime?: () => void;
}

interface ZincateRuntimeWindow {
  Zincate?: {
    State?: {
      activeSubjectId: string | null;
      activeSubject: SubjectMeta | null;
      activeBank: unknown;
      subjectState: ObjectiveSubjectState;
      practice: { active: boolean };
      exam: { status: string; lastResult: unknown };
      defaultSubjectState: () => ObjectiveSubjectState;
      resetRuntimeSessions: () => void;
    };
    Core?: {
      router?: { updateMainSplitContainer: (hasSplit: boolean) => void };
    };
    Features?: {
      subjects?: { dashboard?: { renderDashboard: () => void } };
      practice?: { ui?: { initFilterOptions: () => void; renderPracticeCurrent: () => void; updatePracticeMatchCount: () => void } };
      exam?: {
        engine?: { pauseExamTimer: () => void; startExamTimer: () => void };
        ui?: { renderExamCurrent: () => void; renderExamResult: () => void; renderExamSetup: () => void };
      };
      review?: { renderReviewView: () => void };
    };
    Utils?: {
      format?: {
        formatScore?: (n: number) => string;
        formatTime?: (sec: number) => string;
      };
    };
    register?: (path: string, api: unknown) => unknown;
  };
  ZINCATE_ESSAY?: EssayEngineGlobal;
  ZINCATE_MATH_PROOF?: MathProofEngineGlobal;
}

const g = (typeof window !== 'undefined' ? window : globalThis) as unknown as ZincateRuntimeWindow;
const engineMap = new Map<string, SubjectEngine>();

const fmtScore = (val: number): string => {
  const fn = g.Zincate?.Utils?.format?.formatScore;
  return fn ? fn(val) : Number(val || 0).toFixed(2).replace('.', ',');
};

const fmtTime = (sec: number): string => {
  const fn = g.Zincate?.Utils?.format?.formatTime;
  if (fn) return fn(sec);
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

const hasKeys = (obj: unknown): boolean => Boolean(obj && typeof obj === 'object' && Object.keys(obj as object).length > 0);
const hasItems = (arr: unknown): boolean => Boolean(Array.isArray(arr) && arr.length > 0);

function getObjectiveDraftSummary(subject: SubjectMeta): SubjectDraftSummary | null {
  if (!isSubjectReady(subject)) return null;
  const sess = loadSubjectSessionRaw(subject.id);
  if (!sess) return null;
  const exam = sess.exam as { status?: string; items?: unknown[]; answers?: Record<string, unknown>; remainingSec?: number; durationSec?: number } | undefined;
  if (exam && exam.status === 'active' && Array.isArray(exam.items) && exam.items.length > 0) {
    const answered = Object.keys(exam.answers || {}).length;
    const rem = typeof exam.remainingSec === 'number' ? exam.remainingSec : 0;
    const dur = Number(exam.durationSec) || 0;
    return {
      kind: 'exam',
      route: `#/${subject.id}/exam`,
      label: `Đang thi thử dở: ${answered}/${exam.items.length} câu${dur > 0 ? ` • Còn ${fmtTime(rem)}` : ''}`
    };
  }
  const prac = sess.practice as { active?: boolean; submitted?: boolean; items?: unknown[]; answers?: Record<string, unknown> } | undefined;
  if (prac && prac.active && !prac.submitted && Array.isArray(prac.items) && prac.items.length > 0) {
    const answered = Object.keys(prac.answers || {}).length;
    return {
      kind: 'practice',
      route: `#/${subject.id}/practice`,
      label: `Đang luyện tập dở: ${answered}/${prac.items.length} câu`
    };
  }
  return null;
}

const objectiveEngine: SubjectEngine = {
  id: 'objective',
  usesCustomDom: false,

  loadBank(subject, opts) {
    return ensureSubjectDataLoaded(subject.id, opts);
  },

  activate(subject) {
    const S = g.Zincate!.State!;
    const bank = getSubjectBank(subject.id);
    S.activeBank = bank;
    S.subjectState = loadSubjectState(subject.id);
    restoreSessionDrafts(subject.id, bank);
    g.Zincate?.Features?.practice?.ui?.initFilterOptions();
  },

  deactivate(subject) {
    g.Zincate?.Features?.exam?.engine?.pauseExamTimer();
    if (subject) {
      const S = g.Zincate!.State!;
      saveSubjectState(subject.id, S.subjectState);
      saveSessionDrafts();
    }
  },

  renderView(_subject, viewName) {
    const S = g.Zincate!.State!;
    const router = g.Zincate?.Core?.router;
    const examEngine = g.Zincate?.Features?.exam?.engine;
    const examUi = g.Zincate?.Features?.exam?.ui;
    const pracUi = g.Zincate?.Features?.practice?.ui;
    const dash = g.Zincate?.Features?.subjects?.dashboard;
    const revUi = g.Zincate?.Features?.review;

    if (viewName !== 'exam') examEngine?.pauseExamTimer();

    if (viewName === 'dashboard') {
      router?.updateMainSplitContainer(false);
      dash?.renderDashboard();
    } else if (viewName === 'practice') {
      const filterPanel = document.getElementById('practiceFilterPanel');
      const workspace = document.getElementById('practiceWorkspace');
      if (S.practice.active) {
        if (filterPanel) filterPanel.hidden = true;
        if (workspace) workspace.hidden = false;
        pracUi?.renderPracticeCurrent();
      } else {
        router?.updateMainSplitContainer(false);
        if (filterPanel) filterPanel.hidden = false;
        if (workspace) workspace.hidden = true;
        pracUi?.updatePracticeMatchCount();
      }
    } else if (viewName === 'exam') {
      const setup = document.getElementById('examSetupView');
      const active = document.getElementById('examActiveView');
      const result = document.getElementById('examResultView');
      if (S.exam.status === 'active') {
        if (setup) setup.hidden = true;
        if (result) result.hidden = true;
        if (active) active.hidden = false;
        examEngine?.startExamTimer();
        examUi?.renderExamCurrent();
      } else if (S.exam.status === 'result' && S.exam.lastResult) {
        router?.updateMainSplitContainer(false);
        examUi?.renderExamResult();
      } else {
        router?.updateMainSplitContainer(false);
        examUi?.renderExamSetup();
      }
    } else if (viewName === 'review') {
      router?.updateMainSplitContainer(false);
      revUi?.renderReviewView();
    }

    saveSessionDrafts();
  },

  handleKeydown() {
    return false;
  },

  getLobbySummary(subject): LobbySubjectSummary {
    const bank = getSubjectBank(subject.id);
    const totalItems = bank
      ? bank.allQuestions.length
      : ((subject.bankSummary && subject.bankSummary.totalQuestions) || 0);
    const st = loadSubjectState(subject.id);
    const completedItems = bank
      ? Object.keys(st.progress).filter((id) => bank.qMap.has(id)).length
      : Math.min(totalItems, Object.keys(st.progress || {}).length);
    const pct = totalItems ? Math.round((completedItems / totalItems) * 100) : 0;
    const bestExam = st.examHistory.length
      ? Math.max(...st.examHistory.map((h) => Number(h.score) || 0))
      : null;
    return {
      totalItems,
      completedItems,
      progressCurrent: completedItems,
      progressMax: totalItems,
      progressPct: pct,
      progressLabel: `Đã luyện: ${completedItems}/${totalItems} (${pct}%)`,
      metaLabel: bestExam !== null
        ? `Cao nhất: ${fmtScore(bestExam)}đ`
        : `${st.wrongPool.length} sai • ${st.starred.length} sao`,
      draft: getObjectiveDraftSummary(subject)
    };
  },

  getNavBadgeCount(subject) {
    const S = g.Zincate?.State;
    if (S && S.activeSubjectId === subject.id) {
      return S.subjectState.wrongPool.length;
    }
    return loadSubjectState(subject.id).wrongPool.length;
  },

  getDashboardProgress(subject): DashboardProgressMetric | null {
    const bank = getSubjectBank(subject.id);
    const total = bank
      ? bank.allQuestions.length
      : (() => {
        const raw = getRawSubjectData(subject.id);
        return Array.isArray(raw) ? raw.length : ((subject.bankSummary && subject.bankSummary.totalQuestions) || 0);
      })();
    if (total <= 0) return null;
    const st = loadSubjectState(subject.id);
    const done = bank
      ? Object.keys(st.progress).filter((id) => bank.qMap.has(id)).length
      : Math.min(total, Object.keys(st.progress || {}).length);
    return {
      done,
      total,
      pct: Math.round((done / total) * 100),
      label: 'Tiến độ ngân hàng'
    };
  },

  exportState(subjectId): UserSubjectProgress {
    return loadSubjectState(subjectId);
  },

  importState(subjectId, raw): UserSubjectProgress {
    const norm = normalizeSubjectStateObj(raw);
    writeSubjectStateRaw(subjectId, norm, { allowPreview: true });
    return norm;
  },

  resetState(subjectId, subject) {
    const S = g.Zincate!.State!;
    g.Zincate?.Features?.exam?.engine?.pauseExamTimer();
    clearSubjectData(subjectId);
    S.resetRuntimeSessions();
    S.subjectState = S.defaultSubjectState();
    if (subject) {
      saveSubjectState(subjectId, S.subjectState);
    }
  },

  hasMeaningfulState(raw) {
    if (!raw || typeof raw !== 'object') return false;
    const p = raw as Record<string, unknown>;
    return hasKeys(p.progress) || hasItems(p.starred) || hasItems(p.wrongPool) || hasItems(p.examHistory);
  },

  stopTimer() {
    g.Zincate?.Features?.exam?.engine?.pauseExamTimer();
  },

  getPrintDocument(subject, options: EnginePrintRequest) {
    return buildObjectiveDataset(subject, options.examData);
  }
};

const essayEngine: SubjectEngine = {
  id: 'essay',
  usesCustomDom: true,

  loadBank(subject, opts) {
    return ensureSubjectDataLoaded(subject.id, opts);
  },

  activate(subject) {
    const S = g.Zincate!.State!;
    S.activeBank = null;
    g.ZINCATE_ESSAY?.activate(subject);
  },

  deactivate() {
    g.ZINCATE_ESSAY?.deactivate();
  },

  renderView(_subject, viewName) {
    g.Zincate?.Core?.router?.updateMainSplitContainer(false);
    g.ZINCATE_ESSAY?.renderCurrentView(viewName);
  },

  handleKeydown(_subject, event, viewName) {
    return Boolean(g.ZINCATE_ESSAY?.handleKeydown(event, viewName));
  },

  getLobbySummary(subject): LobbySubjectSummary {
    const api = g.ZINCATE_ESSAY;
    const sum = api ? api.getLobbySummary(subject.id) : {
      theoryTotal: subject.bankSummary?.theoryTotal || 0,
      q4Total: subject.bankSummary?.q4Total || 0,
      masteredCount: 0,
      frameCount: 0,
      q4DoneCount: 0,
      starredCount: 0,
      bestScore: null,
      draftLabel: null
    };
    const pct = sum.theoryTotal ? Math.round((sum.masteredCount / sum.theoryTotal) * 100) : 0;
    return {
      totalItems: sum.theoryTotal + sum.q4Total,
      completedItems: sum.masteredCount + sum.q4DoneCount,
      progressCurrent: sum.masteredCount,
      progressMax: sum.theoryTotal,
      progressPct: pct,
      progressLabel: `Đã vững: ${sum.masteredCount}/${sum.theoryTotal} • Câu 4: ${sum.q4DoneCount}/${sum.q4Total}`,
      metaLabel: sum.bestScore !== null
        ? `Cao nhất: ${fmtScore(sum.bestScore)}đ`
        : `${sum.starredCount} sao • ${sum.frameCount} nhớ khung`,
      draft: isSubjectReady(subject) && sum.draftLabel
        ? { kind: 'exam', route: `#/${subject.id}/exam`, label: sum.draftLabel }
        : null
    };
  },

  getNavBadgeCount(subject) {
    return g.ZINCATE_ESSAY ? g.ZINCATE_ESSAY.getNavBadgeCount(subject.id) : 0;
  },

  getDashboardProgress(subject): DashboardProgressMetric | null {
    if (!g.ZINCATE_ESSAY) return null;
    const sum = g.ZINCATE_ESSAY.getLobbySummary(subject.id);
    const total = sum.theoryTotal || 0;
    const done = sum.masteredCount || 0;
    return {
      done,
      total,
      pct: total ? Math.round((done / total) * 100) : 0,
      label: 'Lý thuyết đã vững'
    };
  },

  exportState(subjectId): UserSubjectProgress {
    return g.ZINCATE_ESSAY
      ? g.ZINCATE_ESSAY.loadEssayState(subjectId)
      : (normalizeSubjectStateObj(null) as unknown as UserSubjectProgress);
  },

  importState(subjectId, raw): UserSubjectProgress {
    const api = g.ZINCATE_ESSAY;
    const norm = api ? api.normalizeEssayState(raw) : (raw as EssaySubjectState);
    writeSubjectStateRaw(subjectId, norm, { allowPreview: true });
    return norm;
  },

  resetState(subjectId, subject) {
    const api = g.ZINCATE_ESSAY;
    api?.stopTimer();
    clearSubjectData(subjectId);
    api?.resetRuntime?.();
    if (subject && api) {
      api.saveEssayState(subjectId, api.defaultEssayState());
      api.activate(subject);
    }
  },

  hasMeaningfulState(raw) {
    if (!raw || typeof raw !== 'object') return false;
    const p = raw as Record<string, unknown>;
    return hasKeys(p.mastery) ||
      hasKeys(p.status) ||
      hasItems(p.starred) ||
      hasKeys(p.starred) ||
      hasKeys(p.notes) ||
      hasKeys(p.practicalDone) ||
      hasKeys(p.practicalNotes) ||
      hasItems(p.examHistory);
  },

  stopTimer() {
    g.ZINCATE_ESSAY?.stopTimer();
  },

  getPrintDocument(subject, options: EnginePrintRequest) {
    return buildEssayDataset(subject, options.examData);
  }
};

const mathProofEngine: SubjectEngine = {
  id: 'math-proof',
  usesCustomDom: true,

  loadBank(subject, opts) {
    return ensureSubjectDataLoaded(subject.id, opts);
  },

  activate(subject) {
    const S = g.Zincate!.State!;
    S.activeBank = null;
    g.ZINCATE_MATH_PROOF?.activate(subject);
  },

  deactivate() {
    g.ZINCATE_MATH_PROOF?.deactivate();
  },

  renderView(_subject, viewName) {
    g.Zincate?.Core?.router?.updateMainSplitContainer(false);
    g.ZINCATE_MATH_PROOF?.renderCurrentView(viewName);
  },

  handleKeydown(_subject, event, viewName) {
    return Boolean(g.ZINCATE_MATH_PROOF?.handleKeydown(event, viewName));
  },

  getLobbySummary(subject): LobbySubjectSummary {
    const api = g.ZINCATE_MATH_PROOF;
    const sum = api ? api.getLobbySummary(subject.id) : {
      conceptTotal: subject.bankSummary?.conceptTotal || 0,
      exTotal: subject.bankSummary?.exTotal || 0,
      totalItems: subject.bankSummary?.totalItems || 0,
      masteredEx: 0,
      masteredConcepts: 0,
      masteredTotal: 0,
      starredCount: 0,
      bestScore: null,
      draftLabel: null
    };
    const pct = sum.exTotal ? Math.round((sum.masteredEx / sum.exTotal) * 100) : 0;
    return {
      totalItems: sum.totalItems,
      completedItems: sum.masteredEx + sum.masteredConcepts,
      progressCurrent: sum.masteredEx,
      progressMax: sum.exTotal,
      progressPct: pct,
      progressLabel: `Bài CM vững: ${sum.masteredEx}/${sum.exTotal} • Định lí: ${sum.masteredConcepts}/${sum.conceptTotal}`,
      metaLabel: sum.bestScore !== null ? `Cao nhất: ${fmtScore(sum.bestScore)}đ` : `${sum.starredCount} sao`,
      draft: isSubjectReady(subject) && sum.draftLabel
        ? { kind: 'exam', route: `#/${subject.id}/exam`, label: sum.draftLabel }
        : null
    };
  },

  getNavBadgeCount(subject) {
    return g.ZINCATE_MATH_PROOF ? g.ZINCATE_MATH_PROOF.getNavBadgeCount(subject.id) : 0;
  },

  getDashboardProgress(subject): DashboardProgressMetric | null {
    if (!g.ZINCATE_MATH_PROOF) return null;
    const sum = g.ZINCATE_MATH_PROOF.getLobbySummary(subject.id);
    const total = sum.totalItems || 0;
    const done = sum.masteredTotal || 0;
    return {
      done,
      total,
      pct: total ? Math.round((done / total) * 100) : 0,
      label: 'Mục đã thành thạo'
    };
  },

  exportState(subjectId): UserSubjectProgress {
    return g.ZINCATE_MATH_PROOF
      ? g.ZINCATE_MATH_PROOF.loadState(subjectId)
      : (normalizeSubjectStateObj(null) as unknown as UserSubjectProgress);
  },

  importState(subjectId, raw): UserSubjectProgress {
    const api = g.ZINCATE_MATH_PROOF;
    const norm = api ? api.normalizeState(raw) : (raw as MathProofSubjectState);
    writeSubjectStateRaw(subjectId, norm, { allowPreview: true });
    return norm;
  },

  resetState(subjectId, subject) {
    const api = g.ZINCATE_MATH_PROOF;
    api?.stopTimer();
    clearSubjectData(subjectId);
    api?.resetRuntime?.();
    if (subject && api) {
      api.saveState(subjectId, api.defaultState());
      api.activate(subject);
    }
  },

  hasMeaningfulState(raw) {
    if (!raw || typeof raw !== 'object') return false;
    const p = raw as Record<string, unknown>;
    return hasKeys(p.conceptStatus) ||
      hasKeys(p.algoStatus) ||
      hasKeys(p.exampleStatus) ||
      hasKeys(p.exStatus) ||
      hasItems(p.starred) ||
      hasKeys(p.notes) ||
      hasItems(p.examHistory);
  },

  stopTimer() {
    g.ZINCATE_MATH_PROOF?.stopTimer();
  },

  getPrintDocument(subject, options: EnginePrintRequest) {
    return buildMathProofDataset(subject, options.examData);
  }
};

export function registerEngine(engine: SubjectEngine): void {
  engineMap.set(engine.id, engine);
}

export function getEngine(format: SubjectFormat | string | undefined): SubjectEngine {
  if (format && engineMap.has(format)) {
    return engineMap.get(format)!;
  }
  return engineMap.get('objective')!;
}

export function getEngineForSubject(subject: SubjectMeta | null | undefined): SubjectEngine {
  const legacyFormat = (subject as unknown as { subjectFormat?: string } | null)?.subjectFormat;
  return getEngine(subject?.format || legacyFormat || 'objective');
}

export function getAllEngines(): SubjectEngine[] {
  return Array.from(engineMap.values());
}

export function stopAllTimers(): void {
  engineMap.forEach((engine) => {
    try {
      engine.stopTimer();
    } catch { /* ignore */ }
  });
}

export function resetAllEngines(): void {
  stopAllTimers();
  g.ZINCATE_ESSAY?.resetRuntime?.();
  g.ZINCATE_MATH_PROOF?.resetRuntime?.();
  const S = g.Zincate?.State;
  if (S) {
    S.resetRuntimeSessions();
    S.subjectState = S.defaultSubjectState();
    S.activeSubjectId = null;
    S.activeSubject = null;
    S.activeBank = null;
  }
}

registerEngine(objectiveEngine);
registerEngine(essayEngine);
registerEngine(mathProofEngine);

export const engineRegistry = {
  registerEngine,
  getEngine,
  getEngineForSubject,
  getAllEngines,
  stopAllTimers,
  resetAllEngines
};

if (g.Zincate?.register) {
  g.Zincate.register('Core.engineRegistry', engineRegistry);
}
