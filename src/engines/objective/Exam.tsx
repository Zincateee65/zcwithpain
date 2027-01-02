/* ==========================================================================
   Zincate Objective Mock Exam View (React)
   Setup, Active (countdown timer + sticky bar + Print PDF modal), Result.
   Full keyboard shortcuts: 1-4 / A-D, ← / →, S, F
   ========================================================================== */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Palette, type PaletteSection } from '../../components/Palette';
import { ExamCountdownDisplay } from '../../components/SessionTimer';
import { QuestionCard } from './QuestionCard';
import { useSessionAnnotations } from '../../hooks/useSessionAnnotations';
import { useProgressiveList } from '../../hooks/useProgressiveList';
import { useApp } from '../../app/AppContext';
import {
  calcItemScore,
  getItemCommandCount,
  getItemCorrectCommandCount,
  getItemMaxScore,
  getSubjectBank,
  isItemFullyAnswered,
  isTrueFalseItem
} from '../../services/data-service';
import {
  loadSubjectState,
  recordQuestionAttempt,
  saveSubjectState
} from '../../services/storage-service';
import {
  clearActiveExamSession,
  loadHydratedExamSession,
  saveActiveExamSession,
  serializeObjectiveItems
} from '../../services/active-session-store';
import { generateExamCode } from '../../services/pdf-export/format-helpers';
import {
  computeElapsedSec,
  computeRemainingSec,
  createExamClock,
  createExamInstanceId
} from '../../utils/exam-timer';
import {
  LETTERS,
  appendRecentExamIds,
  assembleExamQuestions,
  assembleQuickExamQuestions,
  buildSessionItem,
  computeExamResult,
  createFreshSeed,
  getQuickExamTargetSpec,
  mulberry32,
  type ExamResultSummary,
  type ObjectiveSessionItem
} from './objective-logic';
import {
  buildSharedExamPayload,
  buildSharedQuestionPayload,
  encodeSharePayload,
  shareOrCopyUrl
} from '../../services/share-codec';
import type { NormalizedObjectiveQuestion, SubjectMeta } from '../../types/schema';

const fmtScore = (val: number): string => Number(val || 0).toFixed(2).replace('.', ',');
const fmtTime = (sec: number): string => {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

export interface ExamSessionState {
  status: 'setup' | 'active' | 'result';
  examInstanceId: string;
  examCode: string | null;
  mixMode: string;
  isQuickExam?: boolean;
  quickDurationMin?: number;
  items: ObjectiveSessionItem[];
  index: number;
  answers: Record<string, unknown>;
  flagged: Set<string>;
  durationSec: number;
  remainingSec: number;
  startedAtMs: number | null;
  endsAtMs: number | null;
  result: ExamResultSummary | null;
}

export const ObjectiveExam: React.FC<{
  subject: SubjectMeta;
  session: ExamSessionState;
  setSession: React.Dispatch<React.SetStateAction<ExamSessionState>>;
  pendingQuickExamMin?: 10 | 15 | null;
  onConsumeQuickExam?: () => void;
  onPracticeMissed?: (questions: NormalizedObjectiveQuestion[], title: string) => void;
}> = ({ subject, session, setSession, pendingQuickExamMin, onConsumeQuickExam, onPracticeMissed }) => {
  const {
    readingLayout,
    setReadingLayout,
    showToast,
    announceSR,
    stateVersion,
    bumpStateVersion,
    openConfirmModal,
    closeConfirmModal,
    openExamPdfModal,
    navigateHash
  } = useApp();
  const bank = getSubjectBank(subject.id);

  const cfg = subject.examConfig;
  const durOptions = Array.isArray(cfg.durationOptions) && cfg.durationOptions.length
    ? cfg.durationOptions
    : [45, 60, 75, 0];

  const [durationMin, setDurationMin] = useState<number>(cfg.durationMin || 60);
  const [mixMode, setMixMode] = useState<string>('matrix');
  const hydratedExam = useMemo(() => loadHydratedExamSession(subject.id), [subject.id]);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'blank' | 'flagged'>('all');
  const [eliminatedMap, setEliminatedMap] = useState<Record<string, number[]>>(
    () => (hydratedExam?.persisted.eliminatedByQuestion ? { ...hydratedExam.persisted.eliminatedByQuestion } : {})
  );
  const sessionAnn = useSessionAnnotations(session.items, hydratedExam?.persisted.annotationsByQuestion);
  const submittedIdsRef = useRef<Set<string>>(new Set());
  const remainingSecRef = useRef<number>(session.remainingSec);
  remainingSecRef.current = session.endsAtMs ? computeRemainingSec(session.endsAtMs) : session.remainingSec;

  const examSnapRef = useRef({
    session,
    eliminatedMap,
    annotationsByQ: sessionAnn.annotationsByQ
  });
  examSnapRef.current = {
    session,
    eliminatedMap,
    annotationsByQ: sessionAnn.annotationsByQ
  };

  const finishExam = useCallback((override?: ExamSessionState, reason?: 'timeout' | 'manual') => {
    const cur = override || examSnapRef.current.session;
    if (!cur || cur.status !== 'active' || !cur.items.length) return;
    const instanceId = cur.examInstanceId || cur.examCode || 'legacy';
    if (submittedIdsRef.current.has(instanceId)) return;
    submittedIdsRef.current.add(instanceId);
    closeConfirmModal();

    const nowMs = Date.now();
    const liveRemaining = cur.durationSec > 0
      ? (cur.endsAtMs ? computeRemainingSec(cur.endsAtMs, nowMs) : Math.max(0, remainingSecRef.current))
      : 0;
    const liveElapsed = computeElapsedSec(cur.durationSec, cur.startedAtMs, liveRemaining, nowMs);
    const derivedRemaining = cur.durationSec > 0
      ? Math.max(0, cur.durationSec - liveElapsed)
      : 0;

    const res = computeExamResult(subject, cur.items, cur.answers, {
      durationSec: cur.durationSec,
      remainingSec: derivedRemaining,
      mixMode: cur.mixMode,
      examCode: cur.examCode,
      isQuickExam: cur.isQuickExam,
      quickDurationMin: cur.quickDurationMin,
      getItemCommandCount,
      getItemCorrectCommandCount,
      calcItemScore,
      getItemMaxScore
    });
    const st = loadSubjectState(subject.id);
    cur.items.forEach((it) => {
      if (isItemFullyAnswered(it, cur.answers[it.q.id])) {
        recordQuestionAttempt(st, it, cur.answers[it.q.id]);
      }
    });
    st.examHistory = [res.historyEntry, ...(st.examHistory || [])].slice(0, 60);
    saveSubjectState(subject.id, st);
    clearActiveExamSession(subject.id);
    bumpStateVersion();
    setReviewFilter('all');
    setSession((p) => (p.status === 'active' && (p.examInstanceId || p.examCode || 'legacy') === instanceId
      ? { ...p, status: 'result', remainingSec: liveRemaining, result: res }
      : p));
    showToast(
      reason === 'timeout'
        ? `Hết giờ làm bài! Đã tự động nộp bài: ${fmtScore(res.score)} / ${fmtScore(res.maxScore)}đ.`
        : `Đã nộp bài: ${fmtScore(res.score)} / ${fmtScore(res.maxScore)}đ!`
    );
  }, [bumpStateVersion, closeConfirmModal, setSession, showToast, subject]);

  const handleTimerExpire = useCallback(() => {
    finishExam(examSnapRef.current.session, 'timeout');
  }, [finishExam]);

  const subjectSt = useMemo(() => {
    void stateVersion;
    return loadSubjectState(subject.id);
  }, [subject.id, stateVersion]);

  const flushExamSnapshot = useCallback(() => {
    const cur = examSnapRef.current;
    if (cur.session.status !== 'active' || !cur.session.items.length) return;
    const instanceId = cur.session.examInstanceId || cur.session.examCode || 'legacy';
    if (submittedIdsRef.current.has(instanceId)) return;
    const { questionIds, itemRefs } = serializeObjectiveItems(cur.session.items);
    if (!questionIds.length) return;
    const nowMs = Date.now();
    const liveRem = cur.session.durationSec > 0
      ? (cur.session.endsAtMs ? computeRemainingSec(cur.session.endsAtMs, nowMs) : cur.session.remainingSec)
      : 0;
    const elapsed = cur.session.durationSec > 0
      ? Math.max(0, cur.session.durationSec - liveRem)
      : computeElapsedSec(0, cur.session.startedAtMs, 0, nowMs);
    saveActiveExamSession({
      version: 3,
      subjectId: subject.id,
      mode: 'exam',
      status: 'in_progress',
      examInstanceId: cur.session.examInstanceId,
      examCode: cur.session.examCode,
      mixMode: cur.session.mixMode,
      isQuickExam: cur.session.isQuickExam,
      quickDurationMin: cur.session.quickDurationMin,
      questionIds,
      itemRefs,
      currentIndex: cur.session.index,
      answers: cur.session.answers,
      durationSec: cur.session.durationSec,
      remainingSec: liveRem,
      startedAtMs: cur.session.startedAtMs,
      endsAtMs: cur.session.endsAtMs,
      elapsedSeconds: elapsed,
      flaggedIds: Array.from(cur.session.flagged),
      eliminatedByQuestion: cur.eliminatedMap,
      annotationsByQuestion: cur.annotationsByQ,
      updatedAt: nowMs
    });
  }, [subject.id]);

  // Auto-save active exam draft whenever state changes
  useEffect(() => {
    if (session.status !== 'active') return;
    flushExamSnapshot();
  }, [
    session.status,
    session.index,
    session.answers,
    session.flagged,
    session.examCode,
    session.items,
    session.durationSec,
    eliminatedMap,
    sessionAnn.annotationsByQ,
    flushExamSnapshot
  ]);

  // Note: wall-clock `endsAtMs` is persisted on every state change & unload, no 5s tick flush needed.

  // Flush exam snapshot on beforeunload / pagehide / visibilitychange / unmount
  useEffect(() => {
    const onFlush = () => flushExamSnapshot();
    const onVis = () => {
      if (document.visibilityState === 'hidden') flushExamSnapshot();
    };
    window.addEventListener('beforeunload', onFlush);
    window.addEventListener('pagehide', onFlush);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('beforeunload', onFlush);
      window.removeEventListener('pagehide', onFlush);
      document.removeEventListener('visibilitychange', onVis);
      flushExamSnapshot();
    };
  }, [flushExamSnapshot]);

  // Keyboard shortcuts during active exam (stable listener via ref)
  useEffect(() => {
    if (session.status !== 'active') return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) return;
      if (document.querySelector('.modal-backdrop')) return;
      const curSession = examSnapRef.current.session;
      const key = e.key.toLowerCase();
      const cur = curSession.items[curSession.index];
      if (cur && !isTrueFalseItem(cur)) {
        const idx = key === '1' || key === 'a' ? 0
          : key === '2' || key === 'b' ? 1
            : key === '3' || key === 'c' ? 2
              : key === '4' || key === 'd' ? 3 : -1;
        if (idx !== -1) {
          e.preventDefault();
          setSession((p) => ({ ...p, answers: { ...p.answers, [cur.q.id]: idx } }));
          announceSR(`Đã chọn ${LETTERS[idx]}`);
          return;
        }
      }
      if (e.key === 'ArrowLeft' && curSession.index > 0) {
        e.preventDefault();
        setSession((p) => ({ ...p, index: Math.max(0, p.index - 1) }));
      } else if (e.key === 'ArrowRight' && curSession.index < curSession.items.length - 1) {
        e.preventDefault();
        setSession((p) => ({ ...p, index: Math.min(p.items.length - 1, p.index + 1) }));
      } else if (key === 's' && cur) {
        e.preventDefault();
        const st = loadSubjectState(subject.id);
        const i = st.starred.indexOf(cur.q.id);
        if (i >= 0) st.starred.splice(i, 1); else st.starred.push(cur.q.id);
        saveSubjectState(subject.id, st);
        bumpStateVersion();
      } else if (key === 'f' && cur) {
        e.preventDefault();
        setSession((p) => {
          const next = new Set(p.flagged);
          if (next.has(cur.q.id)) next.delete(cur.q.id); else next.add(cur.q.id);
          return { ...p, flagged: next };
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [announceSR, bumpStateVersion, session.status, setSession, subject.id]);

  const buildFreshExamData = (excludeCode?: string | null): Record<string, unknown> | null => {
    if (!bank) return null;
    const st = loadSubjectState(subject.id);
    const seed = createFreshSeed(true);
    const qs = assembleExamQuestions(subject, bank, st, mixMode, seed);
    if (!qs.length) return null;
    const optRng = mulberry32((seed ^ 0xA5A5A5A5) >>> 0);
    const items = qs.map((q) => buildSessionItem(q, true, optRng));
    let code = generateExamCode();
    if (excludeCode && code === excludeCode) code = generateExamCode();
    return { examCode: code, durationMin: durationMin || cfg.durationMin || 60, items };
  };

  const openPrintDialog = () => {
    openExamPdfModal({
      subject,
      hasActiveExam: session.status === 'active' && session.items.length > 0,
      getCurrentExamData: () => ({
        examCode: session.examCode || generateExamCode(),
        durationMin: Math.round((session.durationSec || (cfg.durationMin || 60) * 60) / 60),
        items: session.items
      }),
      generateNewExamData: (excludeCode) => buildFreshExamData(excludeCode)
    });
  };

  const beginExam = () => {
    if (!bank) return;
    const st = loadSubjectState(subject.id);
    const seed = createFreshSeed(true);
    const qs = assembleExamQuestions(subject, bank, st, mixMode, seed);
    if (!qs.length) {
      showToast('Ngân hàng câu hỏi chưa đủ để tạo đề!', 'warning');
      return;
    }
    const optRng = mulberry32((seed ^ 0xA5A5A5A5) >>> 0);
    const items = qs.map((q) => buildSessionItem(q, true, optRng));
    st.recentExamIds = appendRecentExamIds(st.recentExamIds, qs);
    saveSubjectState(subject.id, st);

    setEliminatedMap({});
    sessionAnn.resetAllAnnotations();
    const durSec = durationMin * 60;
    const clock = createExamClock(durSec);
    setSession({
      status: 'active',
      examInstanceId: createExamInstanceId(subject.id),
      examCode: generateExamCode(),
      mixMode,
      isQuickExam: false,
      quickDurationMin: undefined,
      items,
      index: 0,
      answers: {},
      flagged: new Set(),
      durationSec: durSec,
      remainingSec: durSec,
      startedAtMs: clock.startedAtMs,
      endsAtMs: clock.endsAtMs,
      result: null
    });
    showToast(`Bắt đầu đề thi thử ${items.length} câu (thang ${fmtScore(cfg.maxScore || 10)}đ)!`);
  };

  const launchQuickExam = useCallback((quickMinutes: 10 | 15) => {
    if (!bank) return;
    const st = loadSubjectState(subject.id);
    const seed = createFreshSeed(true);
    const qs = assembleQuickExamQuestions(subject, bank, st, mixMode, quickMinutes, seed);
    if (!qs.length) {
      showToast('Ngân hàng câu hỏi chưa đủ để tạo đề thi nhanh!', 'warning');
      return;
    }
    const optRng = mulberry32((seed ^ 0x5A5A5A5A) >>> 0);
    const items = qs.map((q) => buildSessionItem(q, true, optRng));
    setEliminatedMap({});
    sessionAnn.resetAllAnnotations();
    const durSec = quickMinutes * 60;
    const clock = createExamClock(durSec);
    setSession({
      status: 'active',
      examInstanceId: createExamInstanceId(`${subject.id}_q${quickMinutes}`),
      examCode: generateExamCode(),
      mixMode,
      isQuickExam: true,
      quickDurationMin: quickMinutes,
      items,
      index: 0,
      answers: {},
      flagged: new Set(),
      durationSec: durSec,
      remainingSec: durSec,
      startedAtMs: clock.startedAtMs,
      endsAtMs: clock.endsAtMs,
      result: null
    });
    showToast(`Bắt đầu Thi nhanh ${quickMinutes} phút (${items.length} câu, quy thang ${fmtScore(cfg.maxScore || 10)}đ)!`);
  }, [bank, cfg.maxScore, mixMode, sessionAnn, setSession, showToast, subject]);

  const startQuickExamWithGuard = useCallback((quickMinutes: 10 | 15) => {
    if (examSnapRef.current.session.status === 'active' && examSnapRef.current.session.items.length > 0) {
      openConfirmModal({
        title: `Bắt đầu Thi nhanh ${quickMinutes} phút?`,
        message: 'Bạn đang có một bài thi chưa nộp. Bắt đầu đề thi nhanh mới sẽ thay thế bài đang làm dở.',
        confirmLabel: 'Thay bằng đề thi nhanh',
        onConfirm: () => launchQuickExam(quickMinutes)
      });
      return;
    }
    launchQuickExam(quickMinutes);
  }, [launchQuickExam, openConfirmModal]);

  useEffect(() => {
    if (!pendingQuickExamMin) return;
    const mins = pendingQuickExamMin;
    onConsumeQuickExam?.();
    startQuickExamWithGuard(mins);
  }, [pendingQuickExamMin, onConsumeQuickExam, startQuickExamWithGuard]);

  const quickSpec10 = useMemo(() => getQuickExamTargetSpec(subject, 10), [subject]);
  const quickSpec15 = useMemo(() => getQuickExamTargetSpec(subject, 15), [subject]);

  const shareExamLink = useCallback(async (target: {
    items: ObjectiveSessionItem[];
    durationSec: number;
    mixMode: string;
    isQuickExam?: boolean;
    quickDurationMin?: number;
    examCode?: string | null;
  }) => {
    const payload = buildSharedExamPayload({
      subjectId: subject.id,
      durationSec: target.durationSec,
      mixMode: target.mixMode,
      isQuickExam: target.isQuickExam,
      quickDurationMin: target.quickDurationMin,
      examCode: target.examCode,
      items: target.items
    });
    const enc = encodeSharePayload(payload);
    if (!enc.ok) {
      showToast(`Đề quá lớn để nén vào link (${enc.length}/${enc.maxLength} ký tự). Hãy dùng Thi nhanh hoặc In PDF.`, 'warning');
      return;
    }
    const outcome = await shareOrCopyUrl({
      url: enc.url,
      title: `Đề thi thử ${subject.code}${target.examCode ? ` · Mã ${target.examCode}` : ''}`,
      text: `Làm cùng đề thi ${subject.title} (${target.items.length} câu).`
    });
    if (outcome === 'copied') showToast(`Đã sao chép link đề thi${target.examCode ? ` (Mã ${target.examCode})` : ''}!`);
    else if (outcome === 'shared') showToast('Đã mở chia sẻ link đề thi.');
    else if (outcome === 'failed') showToast('Không thể sao chép tự động — hãy thử lại.', 'warning');
  }, [showToast, subject.code, subject.id, subject.title]);

  const createAndShareFreshExam = useCallback(async () => {
    if (!bank) return;
    const st = loadSubjectState(subject.id);
    const seed = createFreshSeed(true);
    const qs = assembleExamQuestions(subject, bank, st, mixMode, seed);
    if (!qs.length) {
      showToast('Ngân hàng câu hỏi chưa đủ để tạo đề!', 'warning');
      return;
    }
    const optRng = mulberry32((seed ^ 0xA5A5A5A5) >>> 0);
    const items = qs.map((q) => buildSessionItem(q, true, optRng));
    const code = generateExamCode();
    await shareExamLink({
      items,
      durationSec: durationMin * 60,
      mixMode,
      examCode: code
    });
  }, [bank, durationMin, mixMode, shareExamLink, showToast, subject]);

  const shareSingleQuestion = useCallback(async (qid: string) => {
    const enc = encodeSharePayload(buildSharedQuestionPayload(subject.id, qid));
    if (!enc.ok) {
      showToast('Không thể tạo liên kết cho câu hỏi này.', 'warning');
      return;
    }
    const outcome = await shareOrCopyUrl({
      url: enc.url,
      title: `Câu hỏi ${subject.code} · ${qid}`,
      text: `Thử sức với câu hỏi ${qid} môn ${subject.title}!`
    });
    if (outcome === 'copied') showToast(`Đã sao chép link câu hỏi ${qid}!`);
    else if (outcome === 'shared') showToast('Đã chia sẻ câu hỏi.');
    else if (outcome === 'failed') showToast('Không thể sao chép liên kết.', 'warning');
  }, [showToast, subject.code, subject.id, subject.title]);

  const { unansweredIndices, flaggedIndices } = useMemo(() => {
    const u: number[] = [];
    const f: number[] = [];
    session.items.forEach((it, idx) => {
      if (!isItemFullyAnswered(it, session.answers[it.q.id])) u.push(idx);
      if (session.flagged.has(it.q.id)) f.push(idx);
    });
    return { unansweredIndices: u, flaggedIndices: f };
  }, [session.items, session.answers, session.flagged]);

  const jumpToNextUnanswered = useCallback(() => {
    if (!unansweredIndices.length) return;
    const next = unansweredIndices.find((idx) => idx > session.index) ?? unansweredIndices[0];
    setSession((p) => ({ ...p, index: next }));
    announceSR(`Chuyển tới câu chưa làm số ${next + 1}`);
  }, [unansweredIndices, session.index, setSession, announceSR]);

  const jumpToNextFlagged = useCallback(() => {
    if (!flaggedIndices.length) return;
    const next = flaggedIndices.find((idx) => idx > session.index) ?? flaggedIndices[0];
    setSession((p) => ({ ...p, index: next }));
    announceSR(`Chuyển tới câu gắn cờ số ${next + 1}`);
  }, [flaggedIndices, session.index, setSession, announceSR]);

  const requestSubmit = () => {
    const unanswered = unansweredIndices.length;
    const flaggedCount = flaggedIndices.length;
    const extraFlag = flaggedCount > 0 ? ` và ${flaggedCount} câu đang gắn cờ` : '';
    openConfirmModal({
      title: 'Kiểm tra trước khi nộp bài',
      message: unanswered > 0
        ? `Bạn còn ${unanswered} câu chưa trả lời đủ${extraFlag}. Xác nhận nộp bài và chấm điểm ngay?`
        : (flaggedCount > 0
          ? `Bạn đã trả lời đủ nhưng còn ${flaggedCount} câu đang gắn cờ. Xác nhận nộp bài ngay?`
          : 'Bạn đã hoàn thành toàn bộ câu hỏi. Xác nhận nộp bài để xem điểm?'),
      confirmLabel: 'Xác nhận nộp bài',
      secondaryAction: unanswered > 0
        ? {
          label: `Xem câu chưa làm đầu tiên (Câu ${unansweredIndices[0] + 1})`,
          onClick: () => setSession((p) => ({ ...p, index: unansweredIndices[0] }))
        }
        : (flaggedCount > 0
          ? {
            label: `Xem câu gắn cờ đầu tiên (Câu ${flaggedIndices[0] + 1})`,
            onClick: () => setSession((p) => ({ ...p, index: flaggedIndices[0] }))
          }
          : undefined),
      onConfirm: () => finishExam(undefined, 'manual')
    });
  };

  const answeredCount = useMemo(
    () => session.items.filter((it) => isItemFullyAnswered(it, session.answers[it.q.id])).length,
    [session.items, session.answers]
  );

  const resultStats = useMemo(() => {
    if (session.status !== 'result') {
      return { wrongCount: 0, blankCount: 0, missedQuestions: [] as NormalizedObjectiveQuestion[] };
    }
    let wrongCount = 0;
    let blankCount = 0;
    const missedQuestions: NormalizedObjectiveQuestion[] = [];
    session.items.forEach((it) => {
      const ans = session.answers[it.q.id];
      const answered = isItemFullyAnswered(it, ans);
      const isRight = getItemCorrectCommandCount(it, ans) === getItemCommandCount(it);
      if (!answered) {
        blankCount++;
        missedQuestions.push(it.q);
      } else if (!isRight) {
        wrongCount++;
        missedQuestions.push(it.q);
      }
    });
    return { wrongCount, blankCount, missedQuestions };
  }, [session.status, session.items, session.answers]);

  const filteredResultItems = useMemo(() => {
    if (session.status !== 'result') return [];
    return session.items
      .map((it, idx) => ({ it, idx }))
      .filter(({ it }) => {
        const ans = session.answers[it.q.id];
        if (reviewFilter === 'blank') return !isItemFullyAnswered(it, ans);
        if (reviewFilter === 'wrong') {
          return isItemFullyAnswered(it, ans) && getItemCorrectCommandCount(it, ans) < getItemCommandCount(it);
        }
        if (reviewFilter === 'flagged') return session.flagged.has(it.q.id);
        return true;
      });
  }, [session.status, session.items, session.answers, session.flagged, reviewFilter]);

  const progressiveResult = useProgressiveList(
    filteredResultItems,
    20,
    20,
    `${session.examCode || ''}:${reviewFilter}`
  );

  const toggleStarById = useCallback((qid: string) => {
    const next = loadSubjectState(subject.id);
    const i = next.starred.indexOf(qid);
    if (i >= 0) next.starred.splice(i, 1);
    else next.starred.push(qid);
    saveSubjectState(subject.id, next);
    bumpStateVersion();
  }, [subject.id, bumpStateVersion]);

  const paletteSections = useMemo<PaletteSection[] | null>(() => {
    const parts = cfg.parts || [];
    if (parts.length <= 1) return null;
    const out: PaletteSection[] = [];
    let cursor = 0;
    parts.forEach((part) => {
      const len = part.type === 'passage_cluster'
        ? (part.commandCount || part.count || 0)
        : (part.count || 0);
      if (len > 0 && cursor < session.items.length) {
        const end = Math.min(session.items.length, cursor + len);
        out.push({ title: part.shortLabel || part.label, start: cursor, end, points: part.points });
        cursor = end;
      }
    });
    return out.length > 1 ? out : null;
  }, [cfg.parts, session.items.length]);

  if (session.status === 'setup') {
    const parts = cfg.parts || [];
    return (
      <div className="panel exam-setup-card" id="examSetupView">
        <div className="exam-setup-top">
          <div>
            <span className="pill pill-accent">Đề thi thử ngẫu nhiên chuẩn Ma trận</span>
            <h2>Thi thử {subject.code} (Thang {fmtScore(cfg.maxScore || 10)} điểm)</h2>
            <p className="muted">{cfg.setupDescription || cfg.matrixTitle}</p>
          </div>
        </div>

        <div className="exam-matrix-cards">
          {parts.map((part) => (
            <div key={part.id} className="matrix-mini-card">
              <span className="pill pill-neutral">{part.shortLabel || part.label}</span>
              <strong>
                {part.type === 'true_false_group'
                  ? `${part.count} câu Đ/S`
                  : (part.type === 'passage_cluster'
                    ? `${part.clusterCount || 1} chùm · ${part.count} câu`
                    : `${part.count} câu`)}
              </strong>
              <span className="muted">{fmtScore(part.points)} điểm</span>
            </div>
          ))}
        </div>

        <div className="exam-options-row">
          <div className="field">
            <label htmlFor="examDurationSelect">Thời gian làm bài</label>
            <select id="examDurationSelect" value={durationMin} onChange={(e) => setDurationMin(Number(e.target.value))}>
              {durOptions.map((d) => (
                <option key={d} value={d}>{d === 0 ? 'Không giới hạn thời gian' : `${d} phút`}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="examDifficultyMix">Phân tầng mức độ tư duy</label>
            <select id="examDifficultyMix" value={mixMode} onChange={(e) => setMixMode(e.target.value)}>
              <option value="matrix">Chuẩn ma trận mức độ tư duy</option>
              <option value="random">Ngẫu nhiên toàn ngân hàng</option>
              <option value="hard">Tập trung Thông hiểu &amp; Vận dụng</option>
            </select>
          </div>
          <div className="field field-action">
            <div className="exam-setup-actions">
              <button type="button" className="btn btn-primary btn-lg" id="btnBeginExam" onClick={beginExam}>
                Bắt đầu làm bài thi
              </button>
              <button type="button" className="btn btn-secondary btn-lg" id="btnQuickExam10" onClick={() => startQuickExamWithGuard(10)}>
                Thi nhanh 10p ({quickSpec10.label})
              </button>
              <button type="button" className="btn btn-secondary btn-lg" id="btnQuickExam15" onClick={() => startQuickExamWithGuard(15)}>
                Thi nhanh 15p ({quickSpec15.label})
              </button>
              <button type="button" className="btn btn-outline btn-lg" id="btnExamSetupShare" onClick={() => void createAndShareFreshExam()}>
                Tạo &amp; Chia sẻ link đề
              </button>
              <button type="button" className="btn btn-outline btn-lg" id="btnExamSetupPrintPdf" onClick={openPrintDialog}>
                In / Xuất PDF đề thi
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (session.status === 'result' && session.result) {
    const res = session.result;

    return (
      <div id="examResultView">
        <div className="panel result-hero" id="examResultHero">
          <div className="score-gauge">
            <strong>{fmtScore(res.score)}</strong>
            <span>/ {fmtScore(res.maxScore)}đ</span>
          </div>
          <div className="result-hero-copy">
            <h2>
              {res.isQuickExam ? `Hoàn thành Thi nhanh ${res.quickDurationMin || 10} phút ` : 'Hoàn thành đề thi thử '}
              {subject.code}{res.examCode ? ` · Mã ${res.examCode}` : ''}
            </h2>
            {res.isQuickExam ? (
              <div className="mb-8">
                <span className="pill pill-accent">Thi nhanh {res.quickDurationMin || 10}p · Không tính vào Điểm cao nhất đề đầy đủ</span>
              </div>
            ) : null}
            <p className="muted">
              Đúng {res.correctUnits}/{res.totalUnits} {cfg.unitLabel} • Sai {resultStats.wrongCount} • Bỏ trống {resultStats.blankCount} • Thời gian: {res.elapsedSec ? fmtTime(res.elapsedSec) : 'Tự do'}
            </p>
            <div className="hero-cta">
              <button type="button" className="btn btn-primary" onClick={() => setSession((p) => ({ ...p, status: 'setup' }))}>
                Làm đề mới
              </button>
              {resultStats.missedQuestions.length > 0 && onPracticeMissed ? (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onPracticeMissed(
                    resultStats.missedQuestions,
                    `Luyện lại câu sai/bỏ trống · Đề ${res.examCode || subject.code}`
                  )}
                >
                  Luyện lại câu sai &amp; bỏ trống ({resultStats.missedQuestions.length})
                </button>
              ) : null}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => void shareExamLink({
                  items: session.items,
                  durationSec: session.durationSec,
                  mixMode: session.mixMode,
                  isQuickExam: session.isQuickExam,
                  quickDurationMin: session.quickDurationMin,
                  examCode: session.examCode
                })}
              >
                Chia sẻ link đề này
              </button>
              <button type="button" className="btn btn-outline" onClick={openPrintDialog}>
                In / Xuất PDF đề này
              </button>
            </div>
          </div>
        </div>

        <div className="panel mt-16">
          <div className="panel-header">
            <h3>Phân tích kết quả theo Chương</h3>
          </div>
          <div className="breakdown-list">
            {res.topicRows.map((row) => {
              const pct = row.totalUnits ? Math.round((row.correctUnits / row.totalUnits) * 100) : 0;
              return (
                <div key={row.topicId} className="breakdown-row">
                  <div className="breakdown-head">
                    <strong>{row.code} — {row.shortTitle}</strong>
                    <span>{row.correctUnits}/{row.totalUnits} ({pct}%) • {fmtScore(row.score)}/{fmtScore(row.maxScore)}đ</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="panel mt-16">
          <div className="panel-header wrap-gap">
            <h3>Xem lại chi tiết bài thi &amp; Giải thích</h3>
            <div className="segmented" role="group" aria-label="Lọc câu hỏi xem lại">
              {([
                { id: 'all' as const, label: `Tất cả (${session.items.length})` },
                { id: 'wrong' as const, label: `Câu sai (${resultStats.wrongCount})` },
                { id: 'blank' as const, label: `Bỏ trống (${resultStats.blankCount})` },
                { id: 'flagged' as const, label: `Gắn cờ (${session.flagged.size})` }
              ]).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`seg-btn${reviewFilter === f.id ? ' active' : ''}`}
                  aria-pressed={reviewFilter === f.id}
                  onClick={() => setReviewFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          {progressiveResult.visibleItems.length === 0 ? (
            <div className="empty-state-box">
              <p className="muted">Không có câu hỏi nào trong bộ lọc này.</p>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setReviewFilter('all')}>
                Xem tất cả ({session.items.length})
              </button>
            </div>
          ) : (
            <div className="review-stack">
              {progressiveResult.visibleItems.map(({ it, idx }) => (
                <QuestionCard
                  key={`${it.q.id}-${idx}`}
                  items={session.items}
                  index={idx}
                  answers={session.answers}
                  instantMode={false}
                  submitted
                  isExamMode
                  isStarred={subjectSt.starred.includes(it.q.id)}
                  onToggleStar={() => toggleStarById(it.q.id)}
                  onShareQuestion={() => void shareSingleQuestion(it.q.id)}
                  subject={subject}
                  readingLayout="vertical"
                  annotations={sessionAnn.getAnnotations(it.q.id)}
                  onChangeReadingLayout={setReadingLayout}
                  onJump={(ti) => setSession((p) => ({ ...p, index: ti }))}
                  onChooseMcq={() => {}}
                  onChooseTF={() => {}}
                />
              ))}
            </div>
          )}
          {progressiveResult.hasMore ? (
            <div className="progressive-load-more" ref={progressiveResult.sentinelRef}>
              <button type="button" className="btn btn-secondary" onClick={progressiveResult.loadMore}>
                Tải thêm ({progressiveResult.totalCount - progressiveResult.visibleCount} câu còn lại)
              </button>
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  // ACTIVE EXAM
  const total = session.items.length;
  const currentItem = session.items[session.index];
  const pct = total ? Math.round((answeredCount / total) * 100) : 0;
  const isStarred = currentItem ? subjectSt.starred.includes(currentItem.q.id) : false;
  const isFlagged = currentItem ? session.flagged.has(currentItem.q.id) : false;

  return (
    <div id="examActiveView" className="quiz-layout">
      <div className="quiz-main">
        <div className="exam-topbar" id="examStickyBar">
          <div className="exam-topbar-row">
            <ExamCountdownDisplay
              active={session.status === 'active'}
              durationSec={session.durationSec}
              endsAtMs={session.endsAtMs}
              remainingRef={remainingSecRef}
              onExpire={handleTimerExpire}
            />
            <div className="exam-progress-box">
              <span className="timer-label">Tiến độ làm bài</span>
              <strong className="progress-value">{answeredCount} / {total} câu</strong>
            </div>
            <div className="exam-top-actions">
              {unansweredIndices.length > 0 ? (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  id="btnJumpNextUnanswered"
                  onClick={jumpToNextUnanswered}
                >
                  Chưa làm ({unansweredIndices.length}) →
                </button>
              ) : (flaggedIndices.length > 0 ? (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  id="btnJumpNextFlagged"
                  onClick={jumpToNextFlagged}
                >
                  Gắn cờ ({flaggedIndices.length}) →
                </button>
              ) : null)}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                id="btnExamTempExit"
                onClick={() => {
                  flushExamSnapshot();
                  bumpStateVersion();
                  showToast(
                    session.durationSec > 0
                      ? 'Đã lưu nháp bài thi. Lưu ý: đồng hồ thi vẫn tiếp tục chạy.'
                      : 'Đã lưu nháp bài thi.'
                  );
                  navigateHash(`#/${subject.id}`);
                }}
              >
                Tạm thoát
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                id="btnExamActiveShare"
                onClick={() => void shareExamLink({
                  items: session.items,
                  durationSec: session.durationSec,
                  mixMode: session.mixMode,
                  isQuickExam: session.isQuickExam,
                  quickDurationMin: session.quickDurationMin,
                  examCode: session.examCode
                })}
              >
                Chia sẻ đề
              </button>
              <button type="button" className="btn btn-secondary" id="btnExamActivePrintPdf" onClick={openPrintDialog}>
                In / Xuất PDF
              </button>
              <button type="button" className="btn btn-danger" id="btnSubmitExam" onClick={requestSubmit}>
                Nộp bài chấm điểm
              </button>
            </div>
          </div>
          <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={answeredCount}>
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="question-stage" id="examQuestionStage">
          <QuestionCard
            items={session.items}
            index={session.index}
            answers={session.answers}
            instantMode={false}
            submitted={false}
            isExamMode
            isStarred={isStarred}
            isFlagged={isFlagged}
            eliminatedIndices={currentItem ? (eliminatedMap[currentItem.q.id] || []) : []}
            annotations={currentItem ? sessionAnn.getAnnotations(currentItem.q.id) : []}
            onAddAnnotation={(input) => { if (currentItem) sessionAnn.addAnnotation(currentItem.q.id, input); }}
            onUpdateAnnotation={(id, patch) => { if (currentItem) sessionAnn.updateAnnotation(currentItem.q.id, id, patch); }}
            onRemoveAnnotation={(id) => { if (currentItem) sessionAnn.removeAnnotation(currentItem.q.id, id); }}
            onRemoveAnnotationsInRange={(t, st, en) => { if (currentItem) sessionAnn.removeInRange(currentItem.q.id, t, st, en); }}
            onClearAnnotations={(t) => { if (currentItem) sessionAnn.clearAnnotations(currentItem.q.id, t); }}
            onToggleStar={() => {
              if (!currentItem) return;
              const next = loadSubjectState(subject.id);
              const i = next.starred.indexOf(currentItem.q.id);
              if (i >= 0) next.starred.splice(i, 1); else next.starred.push(currentItem.q.id);
              saveSubjectState(subject.id, next);
              bumpStateVersion();
            }}
            onToggleFlag={() => {
              if (!currentItem) return;
              setSession((p) => {
                const next = new Set(p.flagged);
                if (next.has(currentItem.q.id)) next.delete(currentItem.q.id); else next.add(currentItem.q.id);
                return { ...p, flagged: next };
              });
            }}
            onToggleEliminate={(di) => {
              if (!currentItem) return;
              setEliminatedMap((prev) => {
                const cur = prev[currentItem.q.id] || [];
                const next = cur.includes(di) ? cur.filter((x) => x !== di) : [...cur, di];
                return { ...prev, [currentItem.q.id]: next };
              });
            }}
            subject={subject}
            readingLayout={readingLayout}
            onChangeReadingLayout={setReadingLayout}
            onJump={(idx) => setSession((p) => ({ ...p, index: idx }))}
            onChooseMcq={(displayIdx, targetIdx) => {
              const idx = typeof targetIdx === 'number' ? targetIdx : session.index;
              const it = session.items[idx];
              if (!it) return;
              setSession((p) => ({ ...p, index: idx, answers: { ...p.answers, [it.q.id]: displayIdx } }));
            }}
            onChooseTF={(stKey, boolVal) => {
              const it = session.items[session.index];
              if (!it) return;
              setSession((p) => {
                const curMap = (p.answers[it.q.id] && typeof p.answers[it.q.id] === 'object')
                  ? { ...(p.answers[it.q.id] as Record<string, boolean>) }
                  : {};
                curMap[stKey] = boolVal;
                return { ...p, answers: { ...p.answers, [it.q.id]: curMap } };
              });
            }}
          />
        </div>

        <div className="quiz-nav-footer">
          <div className="footer-nav-pair">
            <button type="button" className="btn btn-secondary" disabled={session.index === 0} onClick={() => setSession((p) => ({ ...p, index: Math.max(0, p.index - 1) }))}>
              ← Câu trước
            </button>
            <button type="button" className="btn btn-primary" disabled={session.index === total - 1} onClick={() => setSession((p) => ({ ...p, index: Math.min(total - 1, p.index + 1) }))}>
              Câu tiếp →
            </button>
          </div>
          <div className="footer-mid">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              aria-pressed={isStarred}
              onClick={() => {
                if (!currentItem) return;
                const next = loadSubjectState(subject.id);
                const i = next.starred.indexOf(currentItem.q.id);
                if (i >= 0) next.starred.splice(i, 1); else next.starred.push(currentItem.q.id);
                saveSubjectState(subject.id, next);
                bumpStateVersion();
              }}
            >
              {isStarred ? '★ Đã đánh dấu sao' : '☆ Đánh dấu sao'}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              aria-pressed={isFlagged}
              onClick={() => {
                if (!currentItem) return;
                setSession((p) => {
                  const next = new Set(p.flagged);
                  if (next.has(currentItem.q.id)) next.delete(currentItem.q.id); else next.add(currentItem.q.id);
                  return { ...p, flagged: next };
                });
              }}
            >
              {isFlagged ? '⚑ Đã gắn cờ' : '⚑ Gắn cờ xem lại'}
            </button>
          </div>
        </div>
      </div>

      <aside className="quiz-sidebar" aria-label="Bảng điều hướng câu hỏi thi thử">
        <div className="panel sticky-sidebar">
          <div className="sidebar-head">
            <h3>Bảng số câu</h3>
            <span className="muted">{session.flagged.size} gắn cờ</span>
          </div>
          <Palette
            items={session.items}
            currentIndex={session.index}
            answers={session.answers}
            flagged={session.flagged}
            instant={false}
            submitted={false}
            isExamGrid
            sections={paletteSections}
            onSelect={(i) => setSession((p) => ({ ...p, index: i }))}
          />
          <button type="button" className="btn btn-danger btn-block mt-12" onClick={requestSubmit}>
            Nộp bài chấm điểm
          </button>
        </div>
      </aside>
    </div>
  );
};
