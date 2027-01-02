/* ==========================================================================
   Zincate Active Session Persistence v3 (Practice & Exam)
   - Dedicated localStorage keys per subject & mode:
     `zincate_active_session_v3_<subjectId>_<mode>`
   - Full auto-save & bank-guarded hydration (questionIds, optOrder, requeued
     items, currentIndex, answers, elapsedSeconds, filters, flaggedIds,
     eliminatedByQuestion, annotationsByQuestion)
   - Never clobbers exam when saving practice or vice versa; never affects
     cumulative subject progress (`zincate_v3_state_<subjectId>`).
   ========================================================================== */
import { getSubjectBank, isItemFullyAnswered } from './data-service';
import { safeGetItem, safeRemoveItem, safeSetItem } from './storage-service';
import type { NormalizedObjectiveBank } from '../types/schema';
import { getSessionItemKey, type ObjectiveSessionItem, type PracticeFilterCriteria } from '../engines/objective/objective-logic';
import type { TextAnnotation } from '../utils/annotations';

export type ActiveSessionMode = 'practice' | 'exam';
export type ActiveSessionStatus = 'in_progress' | 'completed';

export interface PersistedSessionItemRef {
  id: string;
  optOrder?: number[];
  instanceKey?: string;
  isRequeued?: boolean;
}

export interface PersistedPracticeSession {
  version: 3;
  subjectId: string;
  mode: 'practice';
  status: ActiveSessionStatus;
  title: string;
  questionIds: string[];
  itemRefs: PersistedSessionItemRef[];
  currentIndex: number;
  answers: Record<string, unknown>;
  elapsedSeconds: number;
  instant: boolean;
  submitted: boolean;
  filters: PracticeFilterCriteria;
  limit: string;
  flaggedIds: string[];
  eliminatedByQuestion: Record<string, number[]>;
  annotationsByQuestion: Record<string, TextAnnotation[]>;
  requeuedKeys: string[];
  updatedAt: number;
}

export interface PersistedExamSession {
  version: 3;
  subjectId: string;
  mode: 'exam';
  status: ActiveSessionStatus;
  examInstanceId?: string;
  examCode: string | null;
  mixMode: string;
  isQuickExam?: boolean;
  quickDurationMin?: number;
  questionIds: string[];
  itemRefs: PersistedSessionItemRef[];
  currentIndex: number;
  answers: Record<string, unknown>;
  durationSec: number;
  remainingSec: number;
  startedAtMs?: number | null;
  endsAtMs?: number | null;
  elapsedSeconds: number;
  flaggedIds: string[];
  eliminatedByQuestion: Record<string, number[]>;
  annotationsByQuestion: Record<string, TextAnnotation[]>;
  updatedAt: number;
}

export const ACTIVE_SESSION_PREFIX = 'zincate_active_session_v3_';

export function activeSessionKey(subjectId: string, mode: ActiveSessionMode): string {
  return `${ACTIVE_SESSION_PREFIX}${subjectId}_${mode}`;
}

export function countSessionAnswered(answers?: Record<string, unknown> | null): number {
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

export function serializeObjectiveItems(items: readonly ObjectiveSessionItem[]): {
  questionIds: string[];
  itemRefs: PersistedSessionItemRef[];
} {
  const questionIds: string[] = [];
  const itemRefs: PersistedSessionItemRef[] = [];
  items.forEach((it) => {
    if (!it?.q?.id) return;
    questionIds.push(it.q.id);
    itemRefs.push({
      id: it.q.id,
      optOrder: Array.isArray(it.optOrder) ? it.optOrder.slice() : undefined,
      instanceKey: it.instanceKey,
      isRequeued: it.isRequeued
    });
  });
  return { questionIds, itemRefs };
}

/**
 * Safely rehydrates ObjectiveSessionItem[] from persisted refs against the
 * current question bank. Silently skips any question IDs no longer in bank.
 */
export function rehydrateObjectiveItems(
  itemRefs: readonly PersistedSessionItemRef[] | undefined,
  questionIds: readonly string[] | undefined,
  bank: NormalizedObjectiveBank | null
): ObjectiveSessionItem[] {
  if (!bank) return [];
  const sourceRefs: PersistedSessionItemRef[] =
    Array.isArray(itemRefs) && itemRefs.length > 0
      ? itemRefs
      : (Array.isArray(questionIds) ? questionIds.map((id) => ({ id })) : []);

  const out: ObjectiveSessionItem[] = [];
  sourceRefs.forEach((entry) => {
    if (!entry || typeof entry.id !== 'string' || !bank.qMap.has(entry.id)) return;
    const q = bank.qMap.get(entry.id)!;
    if (q.type === 'true_false_group') {
      out.push({
        q,
        instanceKey: entry.instanceKey,
        isRequeued: entry.isRequeued
      });
      return;
    }
    const opts = Array.isArray(q.options) ? q.options : [];
    const validOrder =
      Array.isArray(entry.optOrder) &&
      entry.optOrder.length === opts.length &&
      entry.optOrder.every((idx) => Number.isInteger(idx) && idx >= 0 && idx < opts.length);
    const order = validOrder ? entry.optOrder!.slice() : opts.map((_, i) => i);
    const correctIdx = typeof q.answer === 'number' ? order.indexOf(q.answer) : -1;
    out.push({
      q,
      optOrder: order,
      displayOptions: order.map((origIdx) => opts[origIdx]),
      correctIdx,
      instanceKey: entry.instanceKey,
      isRequeued: entry.isRequeued
    });
  });
  return out;
}

function safeParse<T>(raw: string | null): T | null {
  if (!raw || typeof raw !== 'string') return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as T) : null;
  } catch {
    return null;
  }
}

export function saveActivePracticeSession(session: PersistedPracticeSession): boolean {
  if (!session.subjectId) return false;
  return safeSetItem(
    activeSessionKey(session.subjectId, 'practice'),
    JSON.stringify(session),
    { preserveSubjectId: session.subjectId, silent: true }
  );
}

export function loadActivePracticeSession(subjectId: string): PersistedPracticeSession | null {
  if (!subjectId) return null;
  const parsed = safeParse<PersistedPracticeSession>(
    safeGetItem(activeSessionKey(subjectId, 'practice'))
  );
  if (!parsed || parsed.mode !== 'practice') return null;
  if (parsed.status !== 'in_progress') return null;
  if (parsed.submitted === true) return null;
  if (!Array.isArray(parsed.questionIds) || parsed.questionIds.length === 0) return null;
  return parsed;
}

export function isPracticeDraftFullyAnswered(
  persisted: PersistedPracticeSession,
  items: readonly ObjectiveSessionItem[]
): boolean {
  if (!items.length) return false;
  const answers = persisted.answers || {};
  return items.every((it) => isItemFullyAnswered(it, answers[getSessionItemKey(it)]));
}

export function clearActivePracticeSession(subjectId: string): void {
  if (!subjectId) return;
  safeRemoveItem(activeSessionKey(subjectId, 'practice'));
}

export function saveActiveExamSession(session: PersistedExamSession): boolean {
  if (!session.subjectId) return false;
  return safeSetItem(
    activeSessionKey(session.subjectId, 'exam'),
    JSON.stringify(session),
    { preserveSubjectId: session.subjectId, silent: true }
  );
}

export function loadActiveExamSession(subjectId: string): PersistedExamSession | null {
  if (!subjectId) return null;
  const parsed = safeParse<PersistedExamSession>(
    safeGetItem(activeSessionKey(subjectId, 'exam'))
  );
  if (!parsed || parsed.mode !== 'exam') return null;
  if (parsed.status !== 'in_progress') return null;
  if (!Array.isArray(parsed.questionIds) || parsed.questionIds.length === 0) return null;
  return parsed;
}

export function clearActiveExamSession(subjectId: string): void {
  if (!subjectId) return;
  safeRemoveItem(activeSessionKey(subjectId, 'exam'));
}

export function clearAllActiveSessionsForSubject(subjectId: string): void {
  clearActivePracticeSession(subjectId);
  clearActiveExamSession(subjectId);
}

export function loadHydratedPracticeSession(subjectId: string): {
  persisted: PersistedPracticeSession;
  items: ObjectiveSessionItem[];
  index: number;
} | null {
  const persisted = loadActivePracticeSession(subjectId);
  if (!persisted) return null;
  const bank = getSubjectBank(subjectId);
  const items = rehydrateObjectiveItems(persisted.itemRefs, persisted.questionIds, bank);
  if (!items.length) return null;
  if (persisted.instant && isPracticeDraftFullyAnswered(persisted, items)) {
    clearActivePracticeSession(subjectId);
    return null;
  }
  const index = Math.min(Math.max(0, Number(persisted.currentIndex) || 0), items.length - 1);
  return { persisted, items, index };
}

export function loadHydratedExamSession(subjectId: string): {
  persisted: PersistedExamSession;
  items: ObjectiveSessionItem[];
  index: number;
} | null {
  const persisted = loadActiveExamSession(subjectId);
  if (!persisted) return null;
  const bank = getSubjectBank(subjectId);
  const items = rehydrateObjectiveItems(persisted.itemRefs, persisted.questionIds, bank);
  if (!items.length) return null;
  const index = Math.min(Math.max(0, Number(persisted.currentIndex) || 0), items.length - 1);
  return { persisted, items, index };
}
