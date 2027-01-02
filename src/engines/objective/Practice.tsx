/* ==========================================================================
   Zincate Objective Practice View / QuizWorkspace (React)
   - Session Telemetry Top Bar (Back + Mode Title | Segmented Progress | Accuracy + Focus (Z) + Filter)
   - QuestionCard with Elimination Mode, 3-Tab Diagnosis, Takeaway & Requeue (+3)
   - Keyboard-First Footer & Shortcuts (1-4, Shift+1-4, ←/→, Enter, S, F, Z)
   - QuestionPaletteSidebar (Timer, 3 Mini Scorecards, 1-click Filter, 5-col Grid)
   ========================================================================== */
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { getSessionItemStatus } from '../../components/Palette';
import { QuestionPaletteSidebar } from '../../components/QuestionPaletteSidebar';
import { QuestionCard } from './QuestionCard';
import { useSessionAnnotations } from '../../hooks/useSessionAnnotations';
import { useApp } from '../../app/AppContext';
import { themeManager } from '../../themes/ThemeManager';
import {
  calcItemScore,
  getItemCommandCount,
  getItemCorrectCommandCount,
  getItemMaxScore,
  getSubjectBank,
  isClusterComplete,
  isClusterRevealed,
  isItemFullyAnswered,
  isPassageItem,
  isTrueFalseItem,
  isTrueFalseRevealed
} from '../../services/data-service';
import {
  loadSubjectState,
  recordQuestionAttempt,
  saveSubjectState
} from '../../services/storage-service';
import {
  clearActivePracticeSession,
  countSessionAnswered,
  loadHydratedPracticeSession,
  saveActivePracticeSession,
  serializeObjectiveItems
} from '../../services/active-session-store';
import {
  LETTERS,
  buildPracticeSessionItems,
  buildSessionItem,
  filterObjectiveQuestions,
  getSessionItemKey,
  type ObjectiveSessionItem,
  type PracticeFilterCriteria
} from './objective-logic';
import {
  buildSharedPracticeFilterPayload,
  buildSharedPracticeListPayload,
  encodeSharePayload
} from '../../services/share-codec';
import { ShareButton, buildQuestionShareLink, type ShareLinkResult } from '../../components/ShareButton';
import type { NormalizedObjectiveQuestion, SubjectMeta } from '../../types/schema';
import type { AnnotationTarget, TextAnnotation } from '../../utils/annotations';

const EMPTY_NUM_ARR: number[] = [];
const EMPTY_ANN_ARR: TextAnnotation[] = [];
const COMPACT_SEGMENTS_THRESHOLD = 40;

const fmtScore = (val: number): string => Number(val || 0).toFixed(2).replace('.', ',');

export interface PracticeSessionState {
  active: boolean;
  items: ObjectiveSessionItem[];
  index: number;
  answers: Record<string, unknown>;
  flagged: Set<string>;
  instant: boolean;
  submitted: boolean;
  title: string;
}

export interface ObjectivePracticeProps {
  subject: SubjectMeta;
  session: PracticeSessionState;
  setSession: React.Dispatch<React.SetStateAction<PracticeSessionState>>;
  initialTopic?: string | null;
  onConsumeInitialTopic?: () => void;
  externalCustomSet?: { questions: NormalizedObjectiveQuestion[]; title: string } | null;
  onConsumeCustomSet?: () => void;
}

const DEFAULT_FILTERS: PracticeFilterCriteria = {
  topic: 'all',
  sub: 'all',
  type: 'all',
  difficulty: 'all',
  cognitive: 'all',
  tag: 'all',
  status: 'all',
  search: ''
};

export const ObjectivePractice: React.FC<ObjectivePracticeProps> = ({
  subject,
  session,
  setSession,
  initialTopic,
  onConsumeInitialTopic,
  externalCustomSet,
  onConsumeCustomSet
}) => {
  const { readingLayout, setReadingLayout, showToast, announceSR, stateVersion, bumpStateVersion, openConfirmModal, navigateHash, themePack, themeMode, theme } = useApp();

  useLayoutEffect(() => {
    if (!session.active) {
      themeManager.reconcileDom();
    }
  }, [subject.id, session.active, stateVersion, themePack, themeMode, theme]);
  const bank = getSubjectBank(subject.id);

  const hydratedOnMount = useMemo(() => loadHydratedPracticeSession(subject.id), [subject.id]);

  const [filters, setFilters] = useState<PracticeFilterCriteria>(() =>
    hydratedOnMount?.persisted.filters
      ? { ...DEFAULT_FILTERS, ...hydratedOnMount.persisted.filters }
      : DEFAULT_FILTERS
  );
  const [limit, setLimit] = useState(() => hydratedOnMount?.persisted.limit || '20');
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const initialSt = useMemo(() => loadSubjectState(subject.id), [subject.id]);
  const [instantFeedback, setInstantFeedback] = useState(initialSt.settings.instantFeedback);
  const [shufflePractice, setShufflePractice] = useState(initialSt.settings.shufflePractice);

  // Active workspace UI states (hydrated from persisted v3 session if present)
  const [focusMode, setFocusMode] = useState(false);
  const [initialElapsedSec, setInitialElapsedSec] = useState(() => Number(hydratedOnMount?.persisted.elapsedSeconds) || 0);
  const elapsedSecRef = useRef<number>(Number(hydratedOnMount?.persisted.elapsedSeconds) || 0);
  const [eliminatedMap, setEliminatedMap] = useState<Record<string, number[]>>(
    () => (hydratedOnMount?.persisted.eliminatedByQuestion ? { ...hydratedOnMount.persisted.eliminatedByQuestion } : {})
  );
  const [requeuedKeys, setRequeuedKeys] = useState<Set<string>>(
    () => new Set(hydratedOnMount?.persisted.requeuedKeys || [])
  );
  const sessionAnn = useSessionAnnotations(session.items, hydratedOnMount?.persisted.annotationsByQuestion);

  // Reset focus mode when exiting session
  useEffect(() => {
    if (!session.active) {
      setFocusMode(false);
    }
  }, [session.active]);

  // Sync user Focus Mode (key Z) with ThemeManager so ambient effects pause ONLY in Focus Mode
  useEffect(() => {
    themeManager.setFocusMode(focusMode);
  }, [focusMode]);

  useEffect(() => {
    return () => {
      themeManager.setFocusMode(false);
    };
  }, []);

  // Apply topic pre-filter from Dashboard
  useEffect(() => {
    if (!initialTopic) return;
    setFilters({ ...DEFAULT_FILTERS, topic: initialTopic });
    setSession((s) => ({ ...s, active: false }));
    onConsumeInitialTopic?.();
  }, [initialTopic, onConsumeInitialTopic, setSession]);

  // Launch custom review practice set
  useEffect(() => {
    if (!externalCustomSet || !externalCustomSet.questions.length) return;
    const st = loadSubjectState(subject.id);
    const items = buildPracticeSessionItems(externalCustomSet.questions, st, {
      statusVal: 'all',
      limitVal: 'all',
      shouldShuffle: shufflePractice,
      isCustomSet: true
    });
    elapsedSecRef.current = 0;
    setInitialElapsedSec(0);
    setEliminatedMap({});
    setRequeuedKeys(new Set());
    sessionAnn.resetAllAnnotations();
    setSession({
      active: true,
      items,
      index: 0,
      answers: {},
      flagged: new Set(),
      instant: instantFeedback,
      submitted: false,
      title: externalCustomSet.title
    });
    onConsumeCustomSet?.();
  }, [externalCustomSet, instantFeedback, onConsumeCustomSet, setSession, shufflePractice, subject.id]);

  // Keep latest mutable ref for zero-loss flush on beforeunload / unmount / temp exit
  const snapshotRef = useRef({
    session,
    filters,
    limit,
    eliminatedMap,
    requeuedKeys,
    annotationsByQ: sessionAnn.annotationsByQ
  });
  snapshotRef.current = {
    session,
    filters,
    limit,
    eliminatedMap,
    requeuedKeys,
    annotationsByQ: sessionAnn.annotationsByQ
  };

  const flushPracticeSnapshot = useCallback(() => {
    const cur = snapshotRef.current;
    if (!cur.session.items.length || cur.session.submitted) return;
    if (
      cur.session.instant &&
      cur.session.items.every((it) => isItemFullyAnswered(it, cur.session.answers[getSessionItemKey(it)]))
    ) {
      clearActivePracticeSession(subject.id);
      return;
    }
    const { questionIds, itemRefs } = serializeObjectiveItems(cur.session.items);
    if (!questionIds.length) return;
    saveActivePracticeSession({
      version: 3,
      subjectId: subject.id,
      mode: 'practice',
      status: 'in_progress',
      title: cur.session.title || 'Luyện tập tổng hợp',
      questionIds,
      itemRefs,
      currentIndex: cur.session.index,
      answers: cur.session.answers,
      elapsedSeconds: elapsedSecRef.current || 0,
      instant: cur.session.instant,
      submitted: cur.session.submitted,
      filters: cur.filters,
      limit: cur.limit,
      flaggedIds: Array.from(cur.session.flagged),
      eliminatedByQuestion: cur.eliminatedMap,
      annotationsByQuestion: cur.annotationsByQ,
      requeuedKeys: Array.from(cur.requeuedKeys),
      updatedAt: Date.now()
    });
  }, [subject.id]);

  // Auto-save immediately whenever answers, index, flags, eliminations, requeues, or annotations change
  useEffect(() => {
    if (session.submitted) {
      clearActivePracticeSession(subject.id);
      bumpStateVersion();
      return;
    }
    if (!session.items.length) return;
    if (
      session.instant &&
      session.items.every((it) => isItemFullyAnswered(it, session.answers[getSessionItemKey(it)]))
    ) {
      clearActivePracticeSession(subject.id);
      React.startTransition(() => bumpStateVersion());
      return;
    }
    flushPracticeSnapshot();
  }, [
    session.items,
    session.index,
    session.answers,
    session.flagged,
    session.instant,
    session.submitted,
    session.title,
    eliminatedMap,
    requeuedKeys,
    sessionAnn.annotationsByQ,
    filters,
    limit,
    subject.id,
    flushPracticeSnapshot,
    bumpStateVersion
  ]);

  // Flush before browser reload/close/pagehide/hidden and on component unmount
  useEffect(() => {
    const onFlush = () => flushPracticeSnapshot();
    const onVis = () => { if (document.visibilityState === 'hidden') flushPracticeSnapshot(); };
    window.addEventListener('beforeunload', onFlush);
    window.addEventListener('pagehide', onFlush);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('beforeunload', onFlush);
      window.removeEventListener('pagehide', onFlush);
      document.removeEventListener('visibilitychange', onVis);
      flushPracticeSnapshot();
    };
  }, [flushPracticeSnapshot]);

  const currentSt = useMemo(() => {
    void stateVersion;
    return loadSubjectState(subject.id);
  }, [subject.id, stateVersion]);

  const matched = useMemo(
    () => (session.active ? [] : filterObjectiveQuestions(bank, currentSt, filters)),
    [bank, currentSt, filters, session.active]
  );

  const advancedActiveCount = useMemo(() => {
    let n = 0;
    if (filters.search.trim()) n++;
    if (filters.sub !== 'all') n++;
    if (filters.type !== 'all') n++;
    if (filters.difficulty !== 'all') n++;
    if (filters.cognitive !== 'all') n++;
    if (filters.tag !== 'all') n++;
    if (filters.status !== 'all') n++;
    return n;
  }, [filters]);

  const subOptions = useMemo(() => {
    if (!bank) return [];
    const list = filters.topic === 'all' ? bank.topics : bank.topics.filter((t) => t.id === filters.topic);
    const out: Array<{ value: string; label: string }> = [];
    list.forEach((t) => {
      Object.entries(t.subs || {}).forEach(([k, lbl]) => {
        const cnt = t.questions.filter((q) => q.sub === k).length;
        out.push({
          value: `${t.id}::${k}`,
          label: filters.topic === 'all' ? `[${t.code}] ${lbl} (${cnt})` : `${lbl} (${cnt} câu)`
        });
      });
    });
    return out;
  }, [bank, filters.topic]);

  const launchFreshSession = () => {
    const st = loadSubjectState(subject.id);
    const items = buildPracticeSessionItems(matched, st, {
      statusVal: filters.status,
      limitVal: limit,
      shouldShuffle: shufflePractice
    });
    const topicObj = bank?.topicMap.get(filters.topic);
    const title = topicObj ? `${topicObj.code} — ${topicObj.shortTitle}` : 'Luyện tập tổng hợp';
    clearActivePracticeSession(subject.id);
    elapsedSecRef.current = 0;
    setInitialElapsedSec(0);
    setEliminatedMap({});
    setRequeuedKeys(new Set());
    sessionAnn.resetAllAnnotations();
    setSession({
      active: true,
      items,
      index: 0,
      answers: {},
      flagged: new Set(),
      instant: instantFeedback,
      submitted: false,
      title
    });
    bumpStateVersion();
    showToast(`Bắt đầu phiên luyện ${items.length} câu!`);
  };

  const getExistingDraftInfo = () => {
    if (session.items.length > 0 && !session.submitted) {
      return {
        title: session.title || 'Luyện tập tổng hợp',
        index: session.index,
        total: session.items.length,
        answered: countSessionAnswered(session.answers),
        fromMemory: true
      };
    }
    const hydrated = loadHydratedPracticeSession(subject.id);
    if (hydrated) {
      return {
        title: hydrated.persisted.title || 'Luyện tập tổng hợp',
        index: hydrated.index,
        total: hydrated.items.length,
        answered: countSessionAnswered(hydrated.persisted.answers),
        fromMemory: false,
        hydrated
      };
    }
    return null;
  };

  const resumeSavedSession = () => {
    if (session.items.length > 0 && !session.submitted) {
      setSession((p) => ({ ...p, active: true }));
      return;
    }
    const hydrated = loadHydratedPracticeSession(subject.id);
    if (!hydrated) return;
    const savedSec = Number(hydrated.persisted.elapsedSeconds) || 0;
    elapsedSecRef.current = savedSec;
    setInitialElapsedSec(savedSec);
    setEliminatedMap(hydrated.persisted.eliminatedByQuestion ? { ...hydrated.persisted.eliminatedByQuestion } : {});
    setRequeuedKeys(new Set(hydrated.persisted.requeuedKeys || []));
    sessionAnn.replaceAllAnnotations(hydrated.persisted.annotationsByQuestion || {});
    if (hydrated.persisted.filters) {
      setFilters({ ...DEFAULT_FILTERS, ...hydrated.persisted.filters });
    }
    if (hydrated.persisted.limit) {
      setLimit(hydrated.persisted.limit);
    }
    setSession({
      active: true,
      items: hydrated.items,
      index: hydrated.index,
      answers: { ...(hydrated.persisted.answers || {}) },
      flagged: new Set(hydrated.persisted.flaggedIds || []),
      instant: Boolean(hydrated.persisted.instant),
      submitted: Boolean(hydrated.persisted.submitted),
      title: hydrated.persisted.title || 'Luyện tập tổng hợp'
    });
  };

  const discardSavedSession = () => {
    const info = getExistingDraftInfo();
    const doClear = () => {
      clearActivePracticeSession(subject.id);
      elapsedSecRef.current = 0;
      setInitialElapsedSec(0);
      setEliminatedMap({});
      setRequeuedKeys(new Set());
      sessionAnn.resetAllAnnotations();
      setSession({
        active: false,
        items: [],
        index: 0,
        answers: {},
        flagged: new Set(),
        instant: instantFeedback,
        submitted: false,
        title: 'Luyện tập'
      });
      bumpStateVersion();
      showToast('Đã hủy phiên luyện tập đang dở.');
    };
    if (info && info.answered > 0) {
      openConfirmModal({
        title: 'Hủy phiên luyện tập đang dở?',
        message: `Bạn đang làm dở ${info.answered}/${info.total} câu. Hủy phiên này sẽ xóa trạng thái phiên hiện tại (không ảnh hưởng tiến độ tích lũy).`,
        confirmLabel: 'Hủy phiên cũ',
        onConfirm: doClear
      });
    } else {
      doClear();
    }
  };

  const startSession = () => {
    if (!matched.length) {
      showToast('Không có câu hỏi nào phù hợp bộ lọc.', 'warning');
      return;
    }
    const existing = getExistingDraftInfo();
    if (existing && existing.answered > 0) {
      openConfirmModal({
        title: 'Tạo phiên luyện tập mới?',
        message: `Bạn đang làm dở ${existing.answered}/${existing.total} câu. Tạo phiên mới sẽ thay thế phiên hiện tại?`,
        confirmLabel: 'Tạo phiên mới',
        onConfirm: launchFreshSession
      });
      return;
    }
    launchFreshSession();
  };

  const commitQuestionProgress = (item: ObjectiveSessionItem, ansVal: unknown) => {
    const st = loadSubjectState(subject.id);
    recordQuestionAttempt(st, item, ansVal);
    saveSubjectState(subject.id, st);
    React.startTransition(() => bumpStateVersion());
  };

  const handleChooseMcq = (displayIdx: number, targetIndex?: number) => {
    const idx = typeof targetIndex === 'number' ? targetIndex : session.index;
    const item = session.items[idx];
    if (!item || isTrueFalseItem(item) || session.submitted) return;
    const itemKey = getSessionItemKey(item);
    if (session.instant) {
      if (isPassageItem(item)) {
        if (isClusterComplete(session.items, item.q.clusterId || '', session.answers)) return;
      } else if (typeof session.answers[itemKey] === 'number') {
        return;
      }
    }
    const nextAnswers = { ...session.answers, [itemKey]: displayIdx };
    setSession((prev) => ({ ...prev, index: idx, answers: { ...prev.answers, [itemKey]: displayIdx } }));
    // Clear elimination mark on the chosen option if it had been crossed out
    setEliminatedMap((prev) => {
      const cur = prev[itemKey];
      if (!cur || !cur.includes(displayIdx)) return prev;
      return { ...prev, [itemKey]: cur.filter((x) => x !== displayIdx) };
    });
    if (session.instant) {
      if (isPassageItem(item)) {
        if (isClusterComplete(session.items, item.q.clusterId || '', nextAnswers)) {
          session.items
            .filter((it) => it.q.clusterId === item.q.clusterId)
            .forEach((sib) => commitQuestionProgress(sib, nextAnswers[getSessionItemKey(sib)]));
        }
      } else {
        commitQuestionProgress(item, displayIdx);
      }
    }
    announceSR(`Đã chọn đáp án ${LETTERS[displayIdx] || displayIdx + 1}`);
  };

  const handleChooseTF = (stKey: string, boolVal: boolean) => {
    const item = session.items[session.index];
    if (!item || session.submitted) return;
    const itemKey = getSessionItemKey(item);
    const curMap = (session.answers[itemKey] && typeof session.answers[itemKey] === 'object')
      ? { ...(session.answers[itemKey] as Record<string, boolean>) }
      : {};
    if (session.instant && isItemFullyAnswered(item, curMap)) return;
    curMap[stKey] = boolVal;
    setSession((prev) => ({ ...prev, answers: { ...prev.answers, [itemKey]: curMap } }));
    if (session.instant && isItemFullyAnswered(item, curMap)) {
      commitQuestionProgress(item, curMap);
    }
  };

  const handleToggleEliminate = (displayIdx: number) => {
    const item = session.items[session.index];
    if (!item || isTrueFalseItem(item) || session.submitted) return;
    const itemKey = getSessionItemKey(item);
    const ans = session.answers[itemKey];
    const isRev = session.instant && (
      isPassageItem(item)
        ? isClusterRevealed(session.items, item, session.answers, session.instant, session.submitted)
        : typeof ans === 'number'
    );
    if (isRev) return;

    setEliminatedMap((prev) => {
      const cur = prev[itemKey] || [];
      const exists = cur.includes(displayIdx);
      const next = exists ? cur.filter((x) => x !== displayIdx) : [...cur, displayIdx];
      return { ...prev, [itemKey]: next };
    });
  };

  const handleRequeueWrong = () => {
    const item = session.items[session.index];
    if (!item) return;
    const itemKey = getSessionItemKey(item);
    if (requeuedKeys.has(itemKey)) return;

    const retryItem: ObjectiveSessionItem = {
      ...buildSessionItem(item.q, shufflePractice),
      instanceKey: `${item.q.id}__retry_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      isRequeued: true
    };

    setSession((prev) => {
      const insertAt = Math.min(prev.items.length, prev.index + 3);
      const nextItems = prev.items.slice();
      nextItems.splice(insertAt, 0, retryItem);
      return { ...prev, items: nextItems };
    });
    setRequeuedKeys((prev) => {
      const next = new Set(prev);
      next.add(itemKey);
      return next;
    });
    showToast('Đã hẹn nhắc lại câu này sau 3 câu!');
  };

  const toggleStar = () => {
    const item = session.items[session.index];
    if (!item) return;
    const st = loadSubjectState(subject.id);
    const i = st.starred.indexOf(item.q.id);
    if (i >= 0) {
      st.starred.splice(i, 1);
      announceSR('Đã bỏ đánh dấu sao');
    } else {
      st.starred.push(item.q.id);
      announceSR('Đã đánh dấu sao');
    }
    saveSubjectState(subject.id, st);
    bumpStateVersion();
  };

  const toggleFlag = () => {
    const item = session.items[session.index];
    if (!item) return;
    setSession((prev) => {
      const next = new Set(prev.flagged);
      if (next.has(item.q.id)) next.delete(item.q.id);
      else next.add(item.q.id);
      return { ...prev, flagged: next };
    });
  };

  const startNewSessionSetup = useCallback(() => {
    clearActivePracticeSession(subject.id);
    elapsedSecRef.current = 0;
    setInitialElapsedSec(0);
    setEliminatedMap({});
    setRequeuedKeys(new Set());
    sessionAnn.resetAllAnnotations();
    setSession({
      active: false,
      items: [],
      index: 0,
      answers: {},
      flagged: new Set(),
      instant: instantFeedback,
      submitted: false,
      title: 'Luyện tập'
    });
    bumpStateVersion();
  }, [bumpStateVersion, instantFeedback, sessionAnn.resetAllAnnotations, setSession, subject.id]);

  const completePracticeNow = useCallback((toastMsg: string) => {
    clearActivePracticeSession(subject.id);
    setSession((prev) => (prev.submitted ? prev : { ...prev, submitted: true }));
    React.startTransition(() => bumpStateVersion());
    showToast(toastMsg);
    announceSR('Đã kết thúc phiên luyện tập');
  }, [announceSR, bumpStateVersion, setSession, showToast, subject.id]);

  const submitBatch = () => {
    openConfirmModal({
      title: 'Nộp bài phiên luyện tập',
      message: `Chấm điểm và lưu kết quả cho ${session.items.length} câu hỏi trong phiên này?`,
      confirmLabel: 'Nộp bài & Chấm điểm',
      onConfirm: () => {
        session.items.forEach((it) => {
          const k = getSessionItemKey(it);
          if (isItemFullyAnswered(it, session.answers[k])) {
            commitQuestionProgress(it, session.answers[k]);
          }
        });
        completePracticeNow('Đã nộp bài và lưu kết quả phiên luyện tập!');
      }
    });
  };

  const finishPracticeSession = () => {
    if (allAnswered) {
      completePracticeNow('Đã hoàn thành phiên luyện tập!');
      return;
    }
    const unanswered = Math.max(0, session.items.length - answeredItemCount);
    openConfirmModal({
      title: 'Kết thúc phiên luyện tập?',
      message: `Bạn đã trả lời ${answeredItemCount}/${session.items.length} câu (còn ${unanswered} câu chưa làm). Kết quả các câu đã trả lời đã được lưu.`,
      confirmLabel: 'Kết thúc phiên',
      onConfirm: () => completePracticeNow('Đã kết thúc phiên luyện tập.')
    });
  };

  const retryWrongFromSession = () => {
    if (!wrongSessionQuestions.length) return;
    const st = loadSubjectState(subject.id);
    const items = buildPracticeSessionItems(wrongSessionQuestions, st, {
      statusVal: 'all',
      limitVal: 'all',
      shouldShuffle: shufflePractice,
      isCustomSet: true
    });
    clearActivePracticeSession(subject.id);
    elapsedSecRef.current = 0;
    setInitialElapsedSec(0);
    setEliminatedMap({});
    setRequeuedKeys(new Set());
    sessionAnn.resetAllAnnotations();
    setSession({
      active: true,
      items,
      index: 0,
      answers: {},
      flagged: new Set(),
      instant: instantFeedback,
      submitted: false,
      title: `Ôn lại ${wrongSessionQuestions.length} câu sai`
    });
    bumpStateVersion();
    showToast(`Bắt đầu ôn lại ${wrongSessionQuestions.length} câu sai!`);
  };

  const keyHandlersRef = useRef({
    session,
    handleChooseMcq,
    handleToggleEliminate,
    toggleStar,
    toggleFlag
  });
  keyHandlersRef.current = {
    session,
    handleChooseMcq,
    handleToggleEliminate,
    toggleStar,
    toggleFlag
  };

  // Keyboard shortcuts (1-4, Shift+1-4, ←/→, Enter when answered, S, F, Z)
  useEffect(() => {
    if (!session.active) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) return;
      if (document.querySelector('.modal-backdrop')) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const { session: curSession, handleChooseMcq: choose, handleToggleEliminate: elim, toggleStar: star, toggleFlag: flag } = keyHandlersRef.current;
      const key = e.key.toLowerCase();
      const currentItem = curSession.items[curSession.index];

      // Shift + 1..4 => Toggle elimination
      if (e.shiftKey && currentItem && !isTrueFalseItem(currentItem)) {
        const elimIdx = e.code === 'Digit1' || e.key === '!' ? 0
          : e.code === 'Digit2' || e.key === '@' ? 1
            : e.code === 'Digit3' || e.key === '#' ? 2
              : e.code === 'Digit4' || e.key === '$' ? 3 : -1;
        if (elimIdx !== -1) {
          e.preventDefault();
          elim(elimIdx);
          return;
        }
      }

      // 1..4 or A..D => Select MCQ option
      if (!e.shiftKey && currentItem && !isTrueFalseItem(currentItem)) {
        const idx = key === '1' || key === 'a' ? 0
          : key === '2' || key === 'b' ? 1
            : key === '3' || key === 'c' ? 2
              : key === '4' || key === 'd' ? 3 : -1;
        if (idx !== -1) {
          e.preventDefault();
          choose(idx);
          return;
        }
      }

      if (e.key === 'ArrowLeft' && curSession.index > 0) {
        e.preventDefault();
        setSession((p) => ({ ...p, index: Math.max(0, p.index - 1) }));
      } else if (e.key === 'ArrowRight' && curSession.index < curSession.items.length - 1) {
        e.preventDefault();
        setSession((p) => ({ ...p, index: Math.min(p.items.length - 1, p.index + 1) }));
      } else if (e.key === 'Enter' && tag !== 'button' && tag !== 'a' && currentItem && curSession.index < curSession.items.length - 1) {
        const curKey = getSessionItemKey(currentItem);
        const curAns = curSession.answers[curKey];
        const isRev = curSession.submitted || (
          curSession.instant && (
            isTrueFalseItem(currentItem)
              ? isTrueFalseRevealed(currentItem, curAns, curSession.instant, curSession.submitted)
              : (isPassageItem(currentItem)
                ? isClusterRevealed(curSession.items, currentItem, curSession.answers, curSession.instant, curSession.submitted)
                : typeof curAns === 'number')
          )
        );
        if (isRev) {
          e.preventDefault();
          setSession((p) => ({ ...p, index: Math.min(p.items.length - 1, p.index + 1) }));
        }
      } else if (key === 's' && !e.shiftKey) {
        e.preventDefault();
        star();
      } else if (key === 'f' && !e.shiftKey) {
        e.preventDefault();
        flag();
      } else if (key === 'z' && !e.shiftKey) {
        e.preventDefault();
        setFocusMode((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [session.active, setSession]);

  // Accuracy & per-item telemetry statuses (memoized — MUST run before early return)
  const {
    itemStatuses,
    accuracyPct,
    batchSummary,
    answeredItemCount,
    correctItemCount,
    wrongItemCount,
    partialItemCount,
    pendingAnsweredCount,
    allAnswered,
    wrongSessionQuestions
  } = useMemo(() => {
    if (!session.active) {
      return {
        itemStatuses: [] as ReturnType<typeof getSessionItemStatus>[],
        accuracyPct: null as number | null,
        batchSummary: null as { score: number; maxScore: number; right: number; cmds: number } | null,
        answeredItemCount: 0,
        correctItemCount: 0,
        wrongItemCount: 0,
        partialItemCount: 0,
        pendingAnsweredCount: 0,
        allAnswered: false,
        wrongSessionQuestions: [] as NormalizedObjectiveQuestion[]
      };
    }
    const statuses = session.items.map((it) =>
      getSessionItemStatus(it, session.items, session.answers, session.instant, session.instant ? false : session.submitted)
    );
    let gradedCommands = 0;
    let correctCommands = 0;
    let answeredCnt = 0;
    let correctCnt = 0;
    let wrongCnt = 0;
    let partialCnt = 0;
    let pendingCnt = 0;
    const wrongSeen = new Set<string>();
    const wrongQs: NormalizedObjectiveQuestion[] = [];
    session.items.forEach((it, idx) => {
      const k = getSessionItemKey(it);
      const answered = isItemFullyAnswered(it, session.answers[k]);
      if (answered) answeredCnt++;
      const st = statuses[idx];
      if (st === 'correct') correctCnt++;
      else if (st === 'wrong') wrongCnt++;
      else if (st === 'partial') partialCnt++;
      else if (st === 'answered') pendingCnt++;
      if (answered && (st === 'wrong' || st === 'partial') && !wrongSeen.has(it.q.id)) {
        wrongSeen.add(it.q.id);
        wrongQs.push(it.q);
      }
      if (st === 'correct' || st === 'wrong' || st === 'partial') {
        gradedCommands += getItemCommandCount(it);
        correctCommands += getItemCorrectCommandCount(it, session.answers[k]);
      }
    });
    const acc = gradedCommands > 0 ? Math.round((correctCommands / gradedCommands) * 100) : null;
    let summary: { score: number; maxScore: number; right: number; cmds: number } | null = null;
    if (session.submitted) {
      let score = 0; let maxScore = 0; let right = 0; let cmds = 0;
      session.items.forEach((it) => {
        const k = getSessionItemKey(it);
        if (session.instant && !isItemFullyAnswered(it, session.answers[k])) return;
        score += calcItemScore(it, session.answers[k], subject);
        maxScore += getItemMaxScore(it, subject);
        right += getItemCorrectCommandCount(it, session.answers[k]);
        cmds += getItemCommandCount(it);
      });
      summary = { score, maxScore, right, cmds };
    }
    return {
      itemStatuses: statuses,
      accuracyPct: acc,
      batchSummary: summary,
      answeredItemCount: answeredCnt,
      correctItemCount: correctCnt,
      wrongItemCount: wrongCnt,
      partialItemCount: partialCnt,
      pendingAnsweredCount: pendingCnt,
      allAnswered: session.items.length > 0 && answeredCnt === session.items.length,
      wrongSessionQuestions: wrongQs
    };
  }, [session.active, session.items, session.answers, session.instant, session.submitted, subject]);

  const handleSelectPaletteIndex = useCallback((i: number) => {
    setSession((p) => ({ ...p, index: i }));
  }, [setSession]);

  const buildSingleQuestionShare = useCallback(
    (qid: string): ShareLinkResult => buildQuestionShareLink(subject, qid),
    [subject]
  );

  const currentQidRef = useRef<string | null>(null);
  currentQidRef.current = session.items[session.index]?.q.id ?? null;

  const handleAddAnnotation = useCallback((input: Omit<TextAnnotation, 'id'>) => {
    const qid = currentQidRef.current;
    if (qid) sessionAnn.addAnnotation(qid, input);
  }, [sessionAnn.addAnnotation]);
  const handleUpdateAnnotation = useCallback((id: string, patch: Partial<Pick<TextAnnotation, 'color' | 'style'>>) => {
    const qid = currentQidRef.current;
    if (qid) sessionAnn.updateAnnotation(qid, id, patch);
  }, [sessionAnn.updateAnnotation]);
  const handleRemoveAnnotation = useCallback((id: string) => {
    const qid = currentQidRef.current;
    if (qid) sessionAnn.removeAnnotation(qid, id);
  }, [sessionAnn.removeAnnotation]);
  const handleRemoveAnnotationsInRange = useCallback((t: AnnotationTarget, st: number, en: number) => {
    const qid = currentQidRef.current;
    if (qid) sessionAnn.removeInRange(qid, t, st, en);
  }, [sessionAnn.removeInRange]);
  const handleClearAnnotations = useCallback((t?: AnnotationTarget) => {
    const qid = currentQidRef.current;
    if (qid) sessionAnn.clearAnnotations(qid, t);
  }, [sessionAnn.clearAnnotations]);
  const handleShareCurrentQuestion = useCallback((): ShareLinkResult => {
    const qid = currentQidRef.current;
    return qid ? buildSingleQuestionShare(qid) : null;
  }, [buildSingleQuestionShare]);

  const buildFilterSetShare = useCallback((): ShareLinkResult => {
    const topicObj = bank?.topicMap.get(filters.topic);
    const title = topicObj ? `${topicObj.code} — ${topicObj.shortTitle}` : `Luyện tập ${subject.code}`;
    // If personal status filter is active, encode explicit matched IDs so recipient gets exact same questions
    const useExplicit = filters.status !== 'all' || (matched.length > 0 && matched.length <= 80);
    if (useExplicit && matched.length > 0) {
      const enc = encodeSharePayload(buildSharedPracticeListPayload(subject.id, title, matched.map((q) => q.id)));
      if (enc.ok) {
        return { url: enc.url, title: `Phần luyện ${subject.code}`, text: `${title} (${matched.length} câu)` };
      }
      if (filters.status !== 'all') {
        return { error: `Danh sách quá lớn (${matched.length} câu, tối đa ~${enc.maxApproxItems} câu/link). Hãy lọc bớt theo chương trước khi chia sẻ.` };
      }
    }
    const encFilter = encodeSharePayload(buildSharedPracticeFilterPayload(subject.id, title, filters, limit));
    if (!encFilter.ok) {
      return { error: 'Bộ lọc quá dài để nén vào liên kết.' };
    }
    return { url: encFilter.url, title: `Phần luyện ${subject.code}`, text: title };
  }, [bank, filters, limit, matched, subject.code, subject.id]);

  const buildActiveSessionShare = useCallback((): ShareLinkResult => {
    const uniqueIds = session.items.filter((it) => !it.isRequeued).map((it) => it.q.id);
    if (!uniqueIds.length) return null;
    const enc = encodeSharePayload(buildSharedPracticeListPayload(subject.id, session.title, uniqueIds));
    if (!enc.ok) {
      return { error: `Bộ câu quá lớn để nén vào liên kết (${uniqueIds.length} câu, tối đa ~${enc.maxApproxItems} câu/link).` };
    }
    return {
      url: enc.url,
      title: `Phần luyện ${subject.code}: ${session.title}`,
      text: `Luyện tập cùng bộ ${uniqueIds.length} câu.`
    };
  }, [session.items, session.title, subject.code, subject.id]);

  if (!session.active) {
    const qTypes = Array.isArray(subject.questionTypes) ? subject.questionTypes : ['mcq'];
    const resumableDraft = getExistingDraftInfo();
    return (
      <div className="panel filter-panel" id="practiceFilterPanel">
        {resumableDraft ? (
          <div className="resume-session-banner" role="region" aria-label="Khôi phục phiên luyện tập đang dở">
            <div className="resume-session-info">
              <span className="pill pill-accent">Phiên đang dở</span>
              <div className="resume-session-copy">
                <strong>{resumableDraft.title}</strong>
                <span className="muted">
                  Câu {resumableDraft.index + 1}/{resumableDraft.total} · Đã làm {resumableDraft.answered}/{resumableDraft.total} câu
                </span>
              </div>
            </div>
            <div className="resume-session-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={resumeSavedSession}
              >
                Tiếp tục phiên đang dở (Câu {resumableDraft.index + 1}/{resumableDraft.total} · đã làm {resumableDraft.answered} câu) →
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={discardSavedSession}
              >
                Hủy phiên cũ
              </button>
            </div>
          </div>
        ) : null}
        <div className="filter-header">
          <div>
            <h2>Luyện tập theo Chương &amp; Nhóm kiến thức</h2>
            <p className="muted" id="practiceMatchCount">
              Tìm thấy <strong>{matched.length}</strong> câu hỏi phù hợp với bộ lọc hiện tại.
            </p>
          </div>
          <div className="filter-toggles">
            <label className="toggle-chip" htmlFor="chkInstantFeedback">
              <input
                type="checkbox"
                id="chkInstantFeedback"
                checked={instantFeedback}
                onChange={(e) => {
                  setInstantFeedback(e.target.checked);
                  const st = loadSubjectState(subject.id);
                  st.settings.instantFeedback = e.target.checked;
                  saveSubjectState(subject.id, st);
                }}
              />
              <span>Xem đáp án ngay</span>
            </label>
            <label className="toggle-chip" htmlFor="chkShufflePractice">
              <input
                type="checkbox"
                id="chkShufflePractice"
                checked={shufflePractice}
                onChange={(e) => {
                  setShufflePractice(e.target.checked);
                  const st = loadSubjectState(subject.id);
                  st.settings.shufflePractice = e.target.checked;
                  saveSubjectState(subject.id, st);
                }}
              />
              <span>Xáo câu &amp; đáp án</span>
            </label>
          </div>
        </div>

        {/* TIER 1: Quick Filter Bar */}
        <div className="practice-quick-bar">
          <div className="field">
            <label htmlFor="filterTopic">Chương</label>
            <select
              id="filterTopic"
              value={filters.topic}
              onChange={(e) => setFilters((f) => ({ ...f, topic: e.target.value, sub: 'all' }))}
            >
              <option value="all">Tất cả {bank?.topics.length || 0} Chương ({bank?.allQuestions.length || 0} câu)</option>
              {bank?.topics.map((t) => (
                <option key={t.id} value={t.id}>{t.code} — {t.shortTitle} ({t.questions.length} câu)</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="filterLimit">Số câu / phiên</label>
            <select id="filterLimit" value={limit} onChange={(e) => setLimit(e.target.value)}>
              <option value="10">10 câu</option>
              <option value="20">20 câu</option>
              <option value="30">30 câu</option>
              <option value="50">50 câu</option>
              <option value="all">Tất cả khớp lọc</option>
            </select>
          </div>
          <div className="field field-action">
            <div className="practice-start-actions">
              <button
                type="button"
                className="btn btn-primary btn-block"
                id="btnStartPracticeSession"
                onClick={startSession}
              >
                Bắt đầu phiên luyện
              </button>
              <ShareButton
                className="btn btn-outline btn-sm btn-block"
                disabled={!matched.length}
                label={`Chia sẻ bộ câu (${matched.length})`}
                getShareLink={buildFilterSetShare}
              />
            </div>
          </div>
        </div>

        {/* TIER 2: Collapsible Advanced Filters Accordion */}
        <div className="practice-advanced-wrap">
          <button
            type="button"
            className="practice-advanced-toggle"
            aria-expanded={advancedOpen}
            aria-controls="practiceAdvancedDrawer"
            onClick={() => setAdvancedOpen((v) => !v)}
          >
            <span>
              Bộ lọc nâng cao
              {advancedActiveCount > 0 ? <span className="filter-count-badge">{advancedActiveCount}</span> : null}
            </span>
            <span aria-hidden="true">{advancedOpen ? '▲' : '▼'}</span>
          </button>

          {advancedOpen ? (
            <div className="filter-grid practice-advanced-drawer" id="practiceAdvancedDrawer">
              <div className="field field-search">
                <label htmlFor="filterSearch">Tìm theo từ khóa</label>
                <input
                  type="search"
                  id="filterSearch"
                  className="text-input"
                  placeholder="Nhập từ khóa câu hỏi, đáp án..."
                  value={filters.search}
                  onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
                />
              </div>
              <div className="field">
                <label htmlFor="filterSub">Nhóm kiến thức</label>
                <select id="filterSub" value={filters.sub} onChange={(e) => setFilters((f) => ({ ...f, sub: e.target.value }))}>
                  <option value="all">Tất cả nhóm kiến thức</option>
                  {subOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
              {qTypes.length > 1 ? (
                <div className="field">
                  <label htmlFor="filterType">Dạng câu hỏi</label>
                  <select id="filterType" value={filters.type} onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value }))}>
                    <option value="all">Tất cả dạng câu hỏi</option>
                    {qTypes.map((tp) => {
                      const val = tp === 'passage_cluster' ? 'passage_mcq' : tp;
                      const lbl = tp === 'passage_cluster' ? 'Chùm ngữ liệu' : (tp === 'true_false_group' ? 'Đúng/Sai 4 ý' : 'Trắc nghiệm MCQ');
                      return <option key={val} value={val}>{lbl}</option>;
                    })}
                  </select>
                </div>
              ) : null}
              <div className="field">
                <label htmlFor="filterDifficulty">Độ khó</label>
                <select id="filterDifficulty" value={filters.difficulty} onChange={(e) => setFilters((f) => ({ ...f, difficulty: e.target.value }))}>
                  <option value="all">Tất cả độ khó</option>
                  <option value="1">Mức 1 — Cơ bản</option>
                  <option value="2">Mức 2 — Trung bình</option>
                  <option value="3">Mức 3 — Nâng cao</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="filterCognitive">Mức độ nhận thức</label>
                <select id="filterCognitive" value={filters.cognitive} onChange={(e) => setFilters((f) => ({ ...f, cognitive: e.target.value }))}>
                  <option value="all">Tất cả mức nhận thức</option>
                  <option value="nhan-biet">Nhận biết</option>
                  <option value="thong-hieu">Thông hiểu</option>
                  <option value="van-dung">Vận dụng</option>
                  <option value="van-dung-cao">Vận dụng cao</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="filterTag">Nhãn chuyên đề</label>
                <select id="filterTag" value={filters.tag} onChange={(e) => setFilters((f) => ({ ...f, tag: e.target.value }))}>
                  <option value="all">Tất cả nhãn chuyên đề</option>
                  {Object.entries(subject.tagLabels || {}).map(([k, lbl]) => (
                    <option key={k} value={k}>{lbl}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="filterStatus">Trạng thái học</label>
                <select id="filterStatus" value={filters.status} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}>
                  <option value="all">Tất cả câu</option>
                  <option value="unanswered">Chưa làm</option>
                  <option value="wrong">Đã làm sai</option>
                  <option value="starred">Đã đánh dấu sao</option>
                </select>
              </div>
              {advancedActiveCount > 0 ? (
                <div className="field field-action">
                  <button
                    type="button"
                    className="btn btn-secondary btn-block"
                    onClick={() => setFilters((f) => ({ ...DEFAULT_FILTERS, topic: f.topic }))}
                  >
                    Xóa lọc nâng cao
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  const total = session.items.length;
  const currentItem = session.items[session.index];
  const currentKey = getSessionItemKey(currentItem);
  const isStarred = currentItem ? currentSt.starred.includes(currentItem.q.id) : false;
  const isFlagged = currentItem ? session.flagged.has(currentItem.q.id) : false;

  return (
    <div className={`quiz-workspace${focusMode ? ' is-focus-mode' : ''}`} id="practiceWorkspace">
      {/* 1. Session Telemetry Bar */}
      <header className="quiz-telemetry-bar" aria-label="Thanh trạng thái phiên luyện tập">
        <div className="telemetry-left">
          <button
            type="button"
            className="telemetry-back-btn"
            onClick={() => {
              flushPracticeSnapshot();
              bumpStateVersion();
              navigateHash(`#/${subject.id}`);
            }}
            title="Tạm thoát về Tổng quan môn học (giữ nguyên phiên đang dở)"
          >
            <span aria-hidden="true">←</span>
            <span className="telemetry-mode-name">{session.title}</span>
          </button>
        </div>

        <div className="telemetry-center" role="navigation" aria-label="Tiến độ từng câu hỏi">
          <div className="telemetry-mobile-progress" aria-hidden="true">
            <span className="telemetry-mobile-label">Câu {session.index + 1} / {session.items.length}</span>
            <div className="telemetry-mobile-track">
              <div
                className="telemetry-mobile-fill"
                style={{ width: `${Math.round(((session.index + 1) / Math.max(1, session.items.length)) * 100)}%` }}
              />
            </div>
          </div>
          {session.items.length > COMPACT_SEGMENTS_THRESHOLD ? (
            <div className="telemetry-compact-progress">
              <div className="tcp-meta">
                <span>Câu {session.index + 1} / {total}</span>
                <span>{allAnswered ? `Hoàn thành ${total}/${total}` : `Đã làm ${answeredItemCount}/${total}`}</span>
              </div>
              <div
                className="tcp-track"
                role="progressbar"
                aria-label="Tiến độ phiên luyện tập"
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={answeredItemCount}
              >
                {correctItemCount > 0 ? (
                  <span className="tcp-seg is-correct" style={{ width: `${(correctItemCount / total) * 100}%` }} />
                ) : null}
                {partialItemCount > 0 ? (
                  <span className="tcp-seg is-partial" style={{ width: `${(partialItemCount / total) * 100}%` }} />
                ) : null}
                {wrongItemCount > 0 ? (
                  <span className="tcp-seg is-wrong" style={{ width: `${(wrongItemCount / total) * 100}%` }} />
                ) : null}
                {pendingAnsweredCount > 0 ? (
                  <span className="tcp-seg is-answered" style={{ width: `${(pendingAnsweredCount / total) * 100}%` }} />
                ) : null}
              </div>
            </div>
          ) : (
            <div className={`telemetry-segments${session.items.length > 25 ? ' is-dense' : ''}`}>
              {session.items.map((it, idx) => {
                const st = itemStatuses[idx];
                const isCur = idx === session.index;
                const segCls = [
                  'telemetry-seg',
                  `seg-${st}`,
                  isCur ? 'is-current' : ''
                ].filter(Boolean).join(' ');
                return (
                  <button
                    key={`${getSessionItemKey(it)}-${idx}`}
                    type="button"
                    className={segCls}
                    aria-label={`Chuyển đến câu ${idx + 1}`}
                    aria-current={isCur ? 'step' : undefined}
                    title={`Câu ${idx + 1}`}
                    onClick={() => setSession((p) => ({ ...p, index: idx }))}
                  />
                );
              })}
            </div>
          )}
        </div>

        <div className="telemetry-right">
          <span
            className={`telemetry-accuracy-pill${accuracyPct !== null && accuracyPct >= 70 ? ' is-high' : (accuracyPct !== null && accuracyPct < 50 ? ' is-low' : '')}`}
            aria-label={accuracyPct !== null ? `Độ chính xác ${accuracyPct}%` : 'Chưa có dữ liệu độ chính xác'}
          >
            Độ chính xác {accuracyPct !== null ? `${accuracyPct}%` : '—'}
          </span>

          <button
            type="button"
            className={`btn btn-secondary btn-sm focus-toggle-btn${focusMode ? ' is-active' : ''}`}
            aria-pressed={focusMode}
            title="Bật/tắt Chế độ Tập trung (Phím Z)"
            onClick={() => setFocusMode((v) => !v)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="3" />
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
            </svg>
            <span>Tập trung <kbd className="inline-kbd">Z</kbd></span>
          </button>

          <ShareButton
            className="btn btn-outline btn-sm"
            label="Chia sẻ bộ câu"
            getShareLink={buildActiveSessionShare}
          />

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              if (session.submitted) {
                startNewSessionSetup();
                return;
              }
              flushPracticeSnapshot();
              bumpStateVersion();
              setSession((p) => ({ ...p, active: false }));
            }}
          >
            Đổi bộ lọc
          </button>
        </div>
      </header>

      <div className={`quiz-layout${focusMode ? ' is-focus-layout' : ''}`}>
        <div className="quiz-main">
          {batchSummary ? (
            <div className="result-banner" role="status">
              <strong>
                Kết quả phiên luyện: {batchSummary.right}/{batchSummary.cmds} {subject.examConfig.unitLabel} đúng ({fmtScore(batchSummary.score)} / {fmtScore(batchSummary.maxScore)}đ{accuracyPct !== null ? ` · ${accuracyPct}%` : ''})
              </strong>
              <div className="result-banner-actions">
                <button type="button" className="btn btn-primary btn-sm" onClick={startNewSessionSetup}>
                  Luyện phiên mới
                </button>
                {wrongSessionQuestions.length > 0 ? (
                  <button type="button" className="btn btn-secondary btn-sm" onClick={retryWrongFromSession}>
                    Ôn lại {wrongSessionQuestions.length} câu sai
                  </button>
                ) : null}
                <button type="button" className="btn btn-outline btn-sm" onClick={() => navigateHash(`#/${subject.id}`)}>
                  Về tổng quan
                </button>
              </div>
            </div>
          ) : null}

          <div className="question-stage" id="pracQuestionStage">
            <QuestionCard
              items={session.items}
              index={session.index}
              answers={session.answers}
              instantMode={session.instant}
              submitted={session.submitted}
              subject={subject}
              readingLayout={readingLayout}
              isExamMode={false}
              isStarred={isStarred}
              isFlagged={isFlagged}
              eliminatedIndices={eliminatedMap[currentKey] || EMPTY_NUM_ARR}
              isRequeuedDone={requeuedKeys.has(currentKey)}
              annotations={currentItem ? sessionAnn.getAnnotations(currentItem.q.id) : EMPTY_ANN_ARR}
              onAddAnnotation={handleAddAnnotation}
              onUpdateAnnotation={handleUpdateAnnotation}
              onRemoveAnnotation={handleRemoveAnnotation}
              onRemoveAnnotationsInRange={handleRemoveAnnotationsInRange}
              onClearAnnotations={handleClearAnnotations}
              onToggleStar={toggleStar}
              onToggleFlag={toggleFlag}
              getShareLink={currentItem ? handleShareCurrentQuestion : undefined}
              onToggleEliminate={handleToggleEliminate}
              onRequeueWrong={session.submitted ? undefined : handleRequeueWrong}
              onChangeReadingLayout={setReadingLayout}
              onJump={handleSelectPaletteIndex}
              onChooseMcq={handleChooseMcq}
              onChooseTF={handleChooseTF}
            />
          </div>

          {/* 4. Keyboard-First Footer */}
          <div className="quiz-nav-footer qf-bar">
            <button
              type="button"
              className="btn btn-secondary qf-prev-btn"
              disabled={session.index === 0}
              onClick={() => setSession((p) => ({ ...p, index: Math.max(0, p.index - 1) }))}
            >
              ← Câu trước
            </button>

            <div className="quiz-kbd-hints" aria-hidden="true">
              <span><kbd>1-4</kbd> Chọn</span>
              <span className="kbd-dot">·</span>
              <span><kbd>→</kbd> Tiếp</span>
              <span className="kbd-dot">·</span>
              <span><kbd>Z</kbd> Tập trung</span>
            </div>

            {!session.submitted && allAnswered ? (
              session.instant ? (
                <button
                  id="btnFooterFinishPractice"
                  type="button"
                  className="btn btn-primary qf-next-btn"
                  onClick={finishPracticeSession}
                >
                  Kết thúc phiên ✓
                </button>
              ) : (
                <button
                  id="btnFooterSubmitPractice"
                  type="button"
                  className="btn btn-primary qf-next-btn"
                  onClick={submitBatch}
                >
                  Nộp bài ✓
                </button>
              )
            ) : (session.submitted && session.index === total - 1 ? (
              <button
                id="btnFooterNewPractice"
                type="button"
                className="btn btn-primary qf-next-btn"
                onClick={startNewSessionSetup}
              >
                Phiên mới →
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary qf-next-btn"
                disabled={session.index === total - 1}
                onClick={() => setSession((p) => ({ ...p, index: Math.min(total - 1, p.index + 1) }))}
              >
                Câu tiếp →
              </button>
            ))}
          </div>
        </div>

        {/* 5. QuestionPaletteSidebar (Hidden cleanly in Focus Mode) */}
        {!focusMode ? (
          <QuestionPaletteSidebar
            items={session.items}
            currentIndex={session.index}
            answers={session.answers}
            flagged={session.flagged}
            instant={session.instant}
            submitted={session.instant ? false : session.submitted}
            initialElapsedSec={initialElapsedSec}
            elapsedRef={elapsedSecRef}
            timerActive={session.active && !session.submitted && !(session.instant && allAnswered)}
            onPeriodicFlush={flushPracticeSnapshot}
            onSelect={handleSelectPaletteIndex}
            footerAction={
              !session.submitted ? (
                !session.instant ? (
                  <button
                    id="btnSubmitPractice"
                    type="button"
                    className="btn btn-primary btn-block mt-12"
                    onClick={submitBatch}
                  >
                    {allAnswered ? `Nộp bài chấm điểm (${total}/${total})` : 'Nộp bài chấm điểm'}
                  </button>
                ) : (
                  <button
                    id="btnFinishPractice"
                    type="button"
                    className={`btn ${allAnswered ? 'btn-primary' : 'btn-outline'} btn-block mt-12`}
                    onClick={finishPracticeSession}
                  >
                    Kết thúc phiên luyện tập
                  </button>
                )
              ) : (
                <button
                  id="btnNewPracticeSession"
                  type="button"
                  className="btn btn-primary btn-block mt-12"
                  onClick={startNewSessionSetup}
                >
                  Luyện phiên mới
                </button>
              )
            }
          />
        ) : null}
      </div>
    </div>
  );
};

export const QuizWorkspace = ObjectivePractice;
