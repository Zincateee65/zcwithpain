/* ==========================================================================
   Zincate Math Proof Engine Entry (Lazy-loaded by AppShell)
   ========================================================================== */
import React, { useCallback, useLayoutEffect, useMemo, useState } from 'react';
import { getRawSubjectData } from '../../services/data-service';
import { readSubjectStateRaw, writeSubjectStateRaw } from '../../services/storage-service';
import { useApp } from '../../app/AppContext';
import { themeManager } from '../../themes/ThemeManager';
import {
  defaultMathProofState,
  getMathProofBankFromRaw,
  normalizeMathProofState
} from './math-proof-logic';
import { MathProofDashboard, type PillarId } from './Dashboard';
import { MathProofPillarsView } from './PillarsView';
import { MathProofExamView } from './ExamView';
import { MathProofReviewView } from './ReviewView';
import type { MathProofSubjectState, SubjectMeta } from '../../types/schema';

export const MathProofEngine: React.FC<{
  subject: SubjectMeta;
  view: 'dashboard' | 'practice' | 'exam' | 'review';
}> = ({ subject, view }) => {
  const { navigateHash, bumpStateVersion, stateVersion } = useApp();

  useLayoutEffect(() => {
    themeManager.reconcileDom();
  }, [view, subject.id, stateVersion]);
  const bank = useMemo(() => getMathProofBankFromRaw(getRawSubjectData(subject.id)), [subject.id, stateVersion]);
  const [state, setState] = useState<MathProofSubjectState>(() => {
    const raw = readSubjectStateRaw(subject.id);
    return raw ? normalizeMathProofState(raw) : defaultMathProofState();
  });
  const [activePillar, setActivePillar] = useState<PillarId>('concepts');
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');

  const updateState = useCallback((updater: (prev: MathProofSubjectState) => MathProofSubjectState) => {
    setState((prev) => {
      const next = updater(prev);
      writeSubjectStateRaw(subject.id, next, { allowPreview: true });
      return next;
    });
    bumpStateVersion();
  }, [bumpStateVersion, subject.id]);

  if (view === 'dashboard') {
    return (
      <MathProofDashboard
        subject={subject}
        bank={bank}
        state={state}
        onOpenPillar={(pillar, ch = 'all') => {
          setActivePillar(pillar);
          setChapterFilter(ch);
          navigateHash(`#/${subject.id}/practice`);
        }}
      />
    );
  }

  if (view === 'practice') {
    return (
      <MathProofPillarsView
        subject={subject}
        bank={bank}
        state={state}
        activePillar={activePillar}
        setActivePillar={setActivePillar}
        chapterFilter={chapterFilter}
        setChapterFilter={setChapterFilter}
        onUpdateState={updateState}
      />
    );
  }

  if (view === 'exam') {
    return <MathProofExamView subject={subject} bank={bank} state={state} onUpdateState={updateState} />;
  }

  return (
    <MathProofReviewView
      subject={subject}
      bank={bank}
      state={state}
      onUpdateState={updateState}
      onOpenItem={(pillar, ch) => {
        setActivePillar(pillar);
        setChapterFilter(ch);
        navigateHash(`#/${subject.id}/practice`);
      }}
    />
  );
};

export default MathProofEngine;
