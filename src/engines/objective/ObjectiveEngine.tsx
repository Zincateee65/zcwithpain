/* ==========================================================================
   Zincate Objective Engine Entry (Lazy-loaded by AppShell)
   Hydrates in-progress practice & exam sessions per subject from
   `active-session-store` on mount and whenever `subject.id` changes.
   ========================================================================== */
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ObjectiveDashboard } from './Dashboard';
import { ObjectivePractice, type PracticeSessionState } from './Practice';
import { ObjectiveExam, type ExamSessionState } from './Exam';
import { ObjectiveReview } from './Review';
import { useApp } from '../../app/AppContext';
import { themeManager } from '../../themes/ThemeManager';
import { getSubjectBank } from '../../services/data-service';
import { loadSubjectState } from '../../services/storage-service';
import {
  loadHydratedExamSession,
  loadHydratedPracticeSession
} from '../../services/active-session-store';
import { createExamClock, createExamInstanceId, hydrateExamClock } from '../../utils/exam-timer';
import { generateExamCode } from '../../services/pdf-export/format-helpers';
import type { NormalizedObjectiveQuestion, SubjectMeta } from '../../types/schema';

export interface ObjectiveEngineProps {
  subject: SubjectMeta;
  view: 'dashboard' | 'practice' | 'exam' | 'review';
}

function buildInitialPracticeSession(subjectId: string): PracticeSessionState {
  const hydrated = loadHydratedPracticeSession(subjectId);
  if (hydrated) {
    return {
      active: true,
      items: hydrated.items,
      index: hydrated.index,
      answers: { ...(hydrated.persisted.answers || {}) },
      flagged: new Set(hydrated.persisted.flaggedIds || []),
      instant: Boolean(hydrated.persisted.instant),
      submitted: Boolean(hydrated.persisted.submitted),
      title: hydrated.persisted.title || 'Luyện tập tổng hợp'
    };
  }
  return {
    active: false,
    items: [],
    index: 0,
    answers: {},
    flagged: new Set(),
    instant: true,
    submitted: false,
    title: 'Luyện tập'
  };
}

function buildInitialExamSession(subject: SubjectMeta): ExamSessionState {
  const hydrated = loadHydratedExamSession(subject.id);
  if (hydrated) {
    const clock = hydrateExamClock({
      durationSec: hydrated.persisted.durationSec,
      remainingSec: hydrated.persisted.remainingSec,
      startedAtMs: hydrated.persisted.startedAtMs,
      endsAtMs: hydrated.persisted.endsAtMs,
      updatedAt: hydrated.persisted.updatedAt
    });
    return {
      status: 'active',
      examInstanceId: hydrated.persisted.examInstanceId || createExamInstanceId(subject.id),
      examCode: hydrated.persisted.examCode,
      mixMode: hydrated.persisted.mixMode || 'matrix',
      isQuickExam: Boolean(hydrated.persisted.isQuickExam),
      quickDurationMin: hydrated.persisted.quickDurationMin,
      items: hydrated.items,
      index: hydrated.index,
      answers: { ...(hydrated.persisted.answers || {}) },
      flagged: new Set(hydrated.persisted.flaggedIds || []),
      durationSec: hydrated.persisted.durationSec,
      remainingSec: clock.remainingSec,
      startedAtMs: clock.startedAtMs,
      endsAtMs: clock.endsAtMs,
      result: null
    };
  }
  const dur = (subject.examConfig?.durationMin || 60) * 60;
  return {
    status: 'setup',
    examInstanceId: '',
    examCode: null,
    mixMode: 'matrix',
    items: [],
    index: 0,
    answers: {},
    flagged: new Set(),
    durationSec: dur,
    remainingSec: dur,
    startedAtMs: null,
    endsAtMs: null,
    result: null
  };
}

export const ObjectiveEngine: React.FC<ObjectiveEngineProps> = ({ subject, view }) => {
  const { navigateHash, stateVersion, resetSeq, pendingLaunch, setPendingLaunch, clearPendingLaunch } = useApp();
  const prevSubjectIdRef = useRef(subject.id);
  const prevResetSeqRef = useRef(resetSeq);

  useLayoutEffect(() => {
    themeManager.reconcileDom();
  }, [view, subject.id, stateVersion]);

  const [practiceSession, setPracticeSession] = useState<PracticeSessionState>(
    () => buildInitialPracticeSession(subject.id)
  );

  const [examSession, setExamSession] = useState<ExamSessionState>(
    () => buildInitialExamSession(subject)
  );

  // Re-hydrate sessions when switching between subjects directly
  useEffect(() => {
    if (prevSubjectIdRef.current === subject.id) return;
    prevSubjectIdRef.current = subject.id;
    setPracticeSession(buildInitialPracticeSession(subject.id));
    setExamSession(buildInitialExamSession(subject));
  }, [subject]);

  // Reset in-memory sessions when user resets progress from BackupModal
  useEffect(() => {
    if (prevResetSeqRef.current === resetSeq) return;
    prevResetSeqRef.current = resetSeq;
    setPracticeSession(buildInitialPracticeSession(subject.id));
    setExamSession(buildInitialExamSession(subject));
  }, [resetSeq, subject]);

  const [initialTopic, setInitialTopic] = useState<string | null>(null);
  const [reviewTab, setReviewTab] = useState<'wrong' | 'starred'>('wrong');
  const [customSet, setCustomSet] = useState<{ questions: NormalizedObjectiveQuestion[]; title: string } | null>(null);
  const [pendingQuickMin, setPendingQuickMin] = useState<10 | 15 | null>(null);

  // Consume shared-link launch requests (exam, practice, or topic jump)
  useEffect(() => {
    if (!pendingLaunch || pendingLaunch.subjectId !== subject.id) return;
    if (pendingLaunch.kind === 'exam') {
      const clock = createExamClock(pendingLaunch.durationSec);
      setExamSession({
        status: 'active',
        examInstanceId: createExamInstanceId(`${subject.id}_shared`),
        examCode: pendingLaunch.examCode || generateExamCode(),
        mixMode: pendingLaunch.mixMode || 'matrix',
        isQuickExam: Boolean(pendingLaunch.isQuickExam),
        quickDurationMin: pendingLaunch.quickDurationMin,
        items: pendingLaunch.items,
        index: 0,
        answers: {},
        flagged: new Set(),
        durationSec: pendingLaunch.durationSec,
        remainingSec: pendingLaunch.durationSec,
        startedAtMs: clock.startedAtMs,
        endsAtMs: clock.endsAtMs,
        result: null
      });
      clearPendingLaunch();
    } else if (pendingLaunch.kind === 'practice') {
      setPracticeSession({
        active: true,
        items: pendingLaunch.items,
        index: 0,
        answers: {},
        flagged: new Set(),
        instant: true,
        submitted: false,
        title: pendingLaunch.title
      });
      clearPendingLaunch();
    } else if (pendingLaunch.kind === 'topic') {
      setInitialTopic(pendingLaunch.topicId);
      clearPendingLaunch();
    } else if (pendingLaunch.kind === 'quick-exam' && view === 'exam') {
      setPendingQuickMin(pendingLaunch.minutes);
      clearPendingLaunch();
    }
  }, [pendingLaunch, subject.id, view, clearPendingLaunch]);

  if (view === 'dashboard') {
    return (
      <ObjectiveDashboard
        subject={subject}
        onStartTopicPractice={(topicId) => {
          setInitialTopic(topicId);
          navigateHash(`#/${subject.id}/practice`);
        }}
        onStartTopicWrongPractice={(topicId) => {
          const bank = getSubjectBank(subject.id);
          const st = loadSubjectState(subject.id);
          const topic = bank?.topicMap.get(topicId);
          if (!topic) return;
          const wrongSet = new Set(st.wrongPool);
          const wrongQs = topic.questions.filter((q) => wrongSet.has(q.id));
          if (!wrongQs.length) {
            setInitialTopic(topicId);
            navigateHash(`#/${subject.id}/practice`);
            return;
          }
          setCustomSet({
            questions: wrongQs,
            title: `Ôn câu sai · ${topic.code}`
          });
          navigateHash(`#/${subject.id}/practice`);
        }}
        onStartQuickExam={(minutes) => {
          setPendingLaunch({ kind: 'quick-exam', subjectId: subject.id, minutes });
          navigateHash(`#/${subject.id}/exam`);
        }}
        onOpenReviewTab={(tab) => {
          setReviewTab(tab);
          navigateHash(`#/${subject.id}/review`);
        }}
      />
    );
  }

  if (view === 'practice') {
    return (
      <ObjectivePractice
        key={subject.id}
        subject={subject}
        session={practiceSession}
        setSession={setPracticeSession}
        initialTopic={initialTopic}
        onConsumeInitialTopic={() => setInitialTopic(null)}
        externalCustomSet={customSet}
        onConsumeCustomSet={() => setCustomSet(null)}
      />
    );
  }

  if (view === 'exam') {
    return (
      <ObjectiveExam
        key={subject.id}
        subject={subject}
        session={examSession}
        setSession={setExamSession}
        pendingQuickExamMin={pendingQuickMin}
        onConsumeQuickExam={() => setPendingQuickMin(null)}
        onPracticeMissed={(qs, title) => {
          setCustomSet({ questions: qs, title });
          navigateHash(`#/${subject.id}/practice`);
        }}
      />
    );
  }

  return (
    <ObjectiveReview
      subject={subject}
      activeTab={reviewTab}
      setActiveTab={setReviewTab}
      onPracticeSet={(qs, title) => {
        setCustomSet({ questions: qs, title });
        navigateHash(`#/${subject.id}/practice`);
      }}
    />
  );
};

export default ObjectiveEngine;
