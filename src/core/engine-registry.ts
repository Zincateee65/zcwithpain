/* ==========================================================================
   Zincate SubjectEngine Plugin Registry (TypeScript — Phase 3)
   Directly backed by pure TypeScript engine logic modules (zero globals).
   ========================================================================== */
import {
  ensureSubjectDataLoaded,
  getRawSubjectData,
  getSubjectBank,
  isSubjectReady
} from '../services/data-service';
import {
  clearActivePracticeSession,
  countSessionAnswered,
  isPracticeDraftFullyAnswered,
  loadActiveExamSession,
  loadActivePracticeSession,
  rehydrateObjectiveItems
} from '../services/active-session-store';
import { computeRemainingSec } from '../utils/exam-timer';
import {
  clearSubjectData,
  loadSubjectSessionRaw,
  loadSubjectState,
  normalizeSubjectStateObj,
  readSubjectSessionRaw,
  readSubjectStateRaw,
  writeSubjectStateRaw
} from '../services/storage-service';
import { buildObjectiveDataset } from '../services/pdf-export/objective-pdf';
import { buildEssayDataset } from '../services/pdf-export/essay-pdf';
import { buildMathProofDataset } from '../services/pdf-export/math-proof-pdf';
import {
  computeEssaySummary,
  defaultEssayState,
  getEssayBankFromRaw,
  normalizeEssayState,
  type EssayExamDraft
} from '../engines/essay/essay-logic';
import {
  computeMathProofSummary,
  defaultMathProofState,
  getMathProofBankFromRaw,
  getMathProofNavBadgeCount,
  normalizeMathProofState,
  type MathProofExamDraft
} from '../engines/math-proof/math-proof-logic';
import type {
  DashboardProgressMetric,
  EnginePrintRequest,
  EssaySubjectState,
  LobbySubjectSummary,
  MathProofSubjectState,
  SubjectDraftSummary,
  SubjectEngine,
  SubjectFormat,
  SubjectMeta,
  UserSubjectProgress
} from '../types/schema';

const engineMap = new Map<string, SubjectEngine>();
const timerStoppers = new Set<() => void>();

export function registerTimerStopper(fn: () => void): () => void {
  timerStoppers.add(fn);
  return () => {
    timerStoppers.delete(fn);
  };
}

const fmtScore = (val: number): string => Number(val || 0).toFixed(2).replace('.', ',');
const fmtTime = (sec: number): string => {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

const hasKeys = (obj: unknown): boolean => Boolean(obj && typeof obj === 'object' && Object.keys(obj as object).length > 0);
const hasItems = (arr: unknown): boolean => Boolean(Array.isArray(arr) && arr.length > 0);

function countAnswered(answers?: Record<string, unknown>): number {
  if (!answers || typeof answers !== 'object') return 0;
  return Object.values(answers).filter((val) => {
    if (val === null || val === undefined) return false;
    if (typeof val === 'number') return Number.isFinite(val);
    if (typeof val === 'boolean') return true;
    if (typeof val === 'string') return val.trim().length > 0;
    if (typeof val === 'object') return Object.keys(val as object).length > 0;
    return false;
  }).length;
}

function getObjectiveDraftSummary(subject: SubjectMeta): SubjectDraftSummary | null {
  if (!isSubjectReady(subject)) return null;

  // Prefer v3 dedicated per-mode active session store
  const activeExam = loadActiveExamSession(subject.id);
  if (activeExam && activeExam.questionIds.length > 0) {
    const answered = countSessionAnswered(activeExam.answers);
    const total = activeExam.questionIds.length;
    const rem = typeof activeExam.endsAtMs === 'number'
      ? computeRemainingSec(activeExam.endsAtMs)
      : (typeof activeExam.remainingSec === 'number' ? activeExam.remainingSec : 0);
    const dur = Number(activeExam.durationSec) || 0;
    return {
      kind: 'exam',
      route: `#/${subject.id}/exam`,
      label: `Đang thi thử dở: ${answered}/${total} câu${dur > 0 ? ` • Còn ${fmtTime(rem)}` : ''}`,
      answeredCount: answered,
      totalCount: total
    };
  }

  const activePrac = loadActivePracticeSession(subject.id);
  if (activePrac && !activePrac.submitted && activePrac.questionIds.length > 0) {
    const bank = getSubjectBank(subject.id);
    const rehydrated = bank ? rehydrateObjectiveItems(activePrac.itemRefs, activePrac.questionIds, bank) : [];
    if (activePrac.instant && rehydrated.length > 0 && isPracticeDraftFullyAnswered(activePrac, rehydrated)) {
      clearActivePracticeSession(subject.id);
      return null;
    }
    const answered = countSessionAnswered(activePrac.answers);
    const total = activePrac.questionIds.length;
    return {
      kind: 'practice',
      route: `#/${subject.id}/practice`,
      label: `Đang luyện tập dở: ${answered}/${total} câu`,
      answeredCount: answered,
      totalCount: total
    };
  }

  // Legacy fallback
  const sess = loadSubjectSessionRaw(subject.id);
  if (!sess) return null;
  const exam = sess.exam as { status?: string; items?: unknown[]; answers?: Record<string, unknown>; remainingSec?: number; durationSec?: number } | undefined;
  if (exam && exam.status === 'active' && Array.isArray(exam.items) && exam.items.length > 0) {
    const answered = countAnswered(exam.answers);
    if (answered > 0) {
      const rem = typeof exam.remainingSec === 'number' ? exam.remainingSec : 0;
      const dur = Number(exam.durationSec) || 0;
      return {
        kind: 'exam',
        route: `#/${subject.id}/exam`,
        label: `Đang thi thử dở: ${answered}/${exam.items.length} câu${dur > 0 ? ` • Còn ${fmtTime(rem)}` : ''}`,
        answeredCount: answered,
        totalCount: exam.items.length
      };
    }
  }
  const prac = sess.practice as { active?: boolean; submitted?: boolean; items?: unknown[]; answers?: Record<string, unknown> } | undefined;
  if (prac && prac.active && !prac.submitted && Array.isArray(prac.items) && prac.items.length > 0) {
    const answered = countAnswered(prac.answers);
    if (answered > 0) {
      return {
        kind: 'practice',
        route: `#/${subject.id}/practice`,
        label: `Đang luyện tập dở: ${answered}/${prac.items.length} câu`,
        answeredCount: answered,
        totalCount: prac.items.length
      };
    }
  }
  return null;
}

const objectiveEngine: SubjectEngine = {
  id: 'objective',
  usesCustomDom: false,

  loadBank(subject, opts) {
    return ensureSubjectDataLoaded(subject.id, opts);
  },

  activate() {
    // Handled by React ObjectiveEngine component lifecycle
  },

  deactivate() {
    stopAllTimers();
  },

  renderView() {
    // Handled by React ObjectiveEngine component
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
    const fullHistory = st.examHistory.filter((h) => !h.isQuickExam);
    const bestExam = fullHistory.length
      ? Math.max(...fullHistory.map((h) => Number(h.score) || 0))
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

  resetState(subjectId) {
    stopAllTimers();
    clearSubjectData(subjectId);
  },

  hasMeaningfulState(raw) {
    if (!raw || typeof raw !== 'object') return false;
    const p = raw as Record<string, unknown>;
    return hasKeys(p.progress) || hasItems(p.starred) || hasItems(p.wrongPool) || hasItems(p.examHistory);
  },

  stopTimer() {
    stopAllTimers();
  },

  getPrintDocument(subject, options: EnginePrintRequest) {
    return buildObjectiveDataset(subject, options.examData);
  }
};

function readEssayStateFor(subjectId: string): EssaySubjectState {
  const raw = readSubjectStateRaw(subjectId);
  return raw ? normalizeEssayState(raw) : defaultEssayState();
}

const essayEngine: SubjectEngine = {
  id: 'essay',
  usesCustomDom: true,

  loadBank(subject, opts) {
    return ensureSubjectDataLoaded(subject.id, opts);
  },

  activate() {},
  deactivate() { stopAllTimers(); },
  renderView() {},
  handleKeydown() { return false; },

  getLobbySummary(subject): LobbySubjectSummary {
    const bank = getEssayBankFromRaw(getRawSubjectData(subject.id));
    const st = readEssayStateFor(subject.id);
    const draft = readSubjectSessionRaw(subject.id) as EssayExamDraft | null;
    const sum = computeEssaySummary(subject, bank, st, draft);
    const totalItems = sum.theoryTotal + sum.q4Total;
    const completedItems = sum.masteredCount + sum.q4DoneCount;
    const pct = totalItems ? Math.round((completedItems / totalItems) * 100) : 0;
    return {
      totalItems,
      completedItems,
      progressCurrent: completedItems,
      progressMax: totalItems,
      progressPct: pct,
      progressLabel: `Đã vững: ${sum.masteredCount}/${sum.theoryTotal} • Câu 4: ${sum.q4DoneCount}/${sum.q4Total}`,
      metaLabel: sum.bestScore !== null
        ? `Cao nhất: ${fmtScore(sum.bestScore)}đ`
        : `${sum.starredCount} sao • ${sum.frameCount} nhớ khung`,
      draft: isSubjectReady(subject) && sum.draftLabel && sum.draftTotal > 0
        ? {
          kind: 'exam',
          route: `#/${subject.id}/exam`,
          label: sum.draftLabel,
          answeredCount: sum.draftAnswered,
          totalCount: sum.draftTotal
        }
        : null
    };
  },

  getNavBadgeCount(subject) {
    const bank = getEssayBankFromRaw(getRawSubjectData(subject.id));
    const st = readEssayStateFor(subject.id);
    if (!bank.theory.length) return Object.values(st.mastery).filter((v) => v !== 'mastered').length;
    return bank.theory.filter((q) => st.mastery[q.id] !== 'mastered').length;
  },

  getDashboardProgress(subject): DashboardProgressMetric | null {
    const bank = getEssayBankFromRaw(getRawSubjectData(subject.id));
    const st = readEssayStateFor(subject.id);
    const sum = computeEssaySummary(subject, bank, st);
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
    return readEssayStateFor(subjectId);
  },

  importState(subjectId, raw): UserSubjectProgress {
    const norm = normalizeEssayState(raw);
    writeSubjectStateRaw(subjectId, norm, { allowPreview: true });
    return norm;
  },

  resetState(subjectId) {
    stopAllTimers();
    clearSubjectData(subjectId);
    writeSubjectStateRaw(subjectId, defaultEssayState(), { allowPreview: true });
  },

  hasMeaningfulState(raw) {
    if (!raw || typeof raw !== 'object') return false;
    const p = raw as Record<string, unknown>;
    return hasKeys(p.mastery) || hasKeys(p.status) || hasItems(p.starred) || hasKeys(p.notes) || hasKeys(p.practicalDone) || hasKeys(p.practicalNotes) || hasItems(p.examHistory);
  },

  stopTimer() {
    stopAllTimers();
  },

  getPrintDocument(subject, options: EnginePrintRequest) {
    return buildEssayDataset(subject, options.examData);
  }
};

function readMathProofStateFor(subjectId: string): MathProofSubjectState {
  const raw = readSubjectStateRaw(subjectId);
  return raw ? normalizeMathProofState(raw) : defaultMathProofState();
}

const mathProofEngine: SubjectEngine = {
  id: 'math-proof',
  usesCustomDom: true,

  loadBank(subject, opts) {
    return ensureSubjectDataLoaded(subject.id, opts);
  },

  activate() {},
  deactivate() { stopAllTimers(); },
  renderView() {},
  handleKeydown() { return false; },

  getLobbySummary(subject): LobbySubjectSummary {
    const bank = getMathProofBankFromRaw(getRawSubjectData(subject.id));
    const st = readMathProofStateFor(subject.id);
    const draft = readSubjectSessionRaw(subject.id) as MathProofExamDraft | null;
    const sum = computeMathProofSummary(subject, bank, st, draft);
    const pct = sum.totalItems ? Math.round((sum.masteredTotal / sum.totalItems) * 100) : 0;
    return {
      totalItems: sum.totalItems,
      completedItems: sum.masteredTotal,
      progressCurrent: sum.masteredTotal,
      progressMax: sum.totalItems,
      progressPct: pct,
      progressLabel: `Bài CM vững: ${sum.masteredEx}/${sum.exTotal} • Định lí: ${sum.masteredConcepts}/${sum.conceptTotal}`,
      metaLabel: sum.bestScore !== null ? `Cao nhất: ${fmtScore(sum.bestScore)}đ` : `${sum.starredCount} sao`,
      draft: isSubjectReady(subject) && sum.draftLabel && sum.draftTotal > 0
        ? {
          kind: 'exam',
          route: `#/${subject.id}/exam`,
          label: sum.draftLabel,
          answeredCount: sum.draftAnswered,
          totalCount: sum.draftTotal
        }
        : null
    };
  },

  getNavBadgeCount(subject) {
    return getMathProofNavBadgeCount(readMathProofStateFor(subject.id));
  },

  getDashboardProgress(subject): DashboardProgressMetric | null {
    const bank = getMathProofBankFromRaw(getRawSubjectData(subject.id));
    const st = readMathProofStateFor(subject.id);
    const sum = computeMathProofSummary(subject, bank, st);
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
    return readMathProofStateFor(subjectId);
  },

  importState(subjectId, raw): UserSubjectProgress {
    const norm = normalizeMathProofState(raw);
    writeSubjectStateRaw(subjectId, norm, { allowPreview: true });
    return norm;
  },

  resetState(subjectId) {
    stopAllTimers();
    clearSubjectData(subjectId);
    writeSubjectStateRaw(subjectId, defaultMathProofState(), { allowPreview: true });
  },

  hasMeaningfulState(raw) {
    if (!raw || typeof raw !== 'object') return false;
    const p = raw as Record<string, unknown>;
    return hasKeys(p.conceptStatus) || hasKeys(p.algoStatus) || hasKeys(p.exampleStatus) || hasKeys(p.exStatus) || hasItems(p.starred) || hasKeys(p.notes) || hasItems(p.examHistory);
  },

  stopTimer() {
    stopAllTimers();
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
  timerStoppers.forEach((fn) => {
    try { fn(); } catch { /* ignore */ }
  });
}

export function resetAllEngines(): void {
  stopAllTimers();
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

const gw = (typeof window !== 'undefined' ? window : globalThis) as unknown as {
  Zincate?: { register?: (path: string, api: unknown) => unknown };
};
if (gw.Zincate?.register) {
  gw.Zincate.register('Core.engineRegistry', engineRegistry);
}
