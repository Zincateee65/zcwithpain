/* ==========================================================================
   Zincate Objective Engine Entry (Lazy-loaded by AppShell)
   ========================================================================== */
import React, { useLayoutEffect, useState } from 'react';
import { ObjectiveDashboard } from './Dashboard';
import { ObjectivePractice, type PracticeSessionState } from './Practice';
import { ObjectiveExam, type ExamSessionState } from './Exam';
import { ObjectiveReview } from './Review';
import { useApp } from '../../app/AppContext';
import { themeManager } from '../../themes/ThemeManager';
import type { NormalizedObjectiveQuestion, SubjectMeta } from '../../types/schema';

export interface ObjectiveEngineProps {
  subject: SubjectMeta;
  view: 'dashboard' | 'practice' | 'exam' | 'review';
}

export const ObjectiveEngine: React.FC<ObjectiveEngineProps> = ({ subject, view }) => {
  const { navigateHash, stateVersion } = useApp();

  useLayoutEffect(() => {
    themeManager.reconcileDom();
  }, [view, subject.id, stateVersion]);

  const [practiceSession, setPracticeSession] = useState<PracticeSessionState>({
    active: false,
    items: [],
    index: 0,
    answers: {},
    flagged: new Set(),
    instant: true,
    submitted: false,
    title: 'Luyện tập'
  });

  const [examSession, setExamSession] = useState<ExamSessionState>({
    status: 'setup',
    examCode: null,
    mixMode: 'matrix',
    items: [],
    index: 0,
    answers: {},
    flagged: new Set(),
    durationSec: (subject.examConfig?.durationMin || 60) * 60,
    remainingSec: (subject.examConfig?.durationMin || 60) * 60,
    result: null
  });

  const [initialTopic, setInitialTopic] = useState<string | null>(null);
  const [reviewTab, setReviewTab] = useState<'wrong' | 'starred'>('wrong');
  const [customSet, setCustomSet] = useState<{ questions: NormalizedObjectiveQuestion[]; title: string } | null>(null);

  if (view === 'dashboard') {
    return (
      <ObjectiveDashboard
        subject={subject}
        onStartTopicPractice={(topicId) => {
          setInitialTopic(topicId);
          navigateHash(`#/${subject.id}/practice`);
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
        subject={subject}
        session={examSession}
        setSession={setExamSession}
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
