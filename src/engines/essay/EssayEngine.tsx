/* ==========================================================================
   Zincate Essay Engine Entry (Lazy-loaded by AppShell)
   ========================================================================== */
import React, { useCallback, useLayoutEffect, useMemo, useState } from 'react';
import { getRawSubjectData } from '../../services/data-service';
import { readSubjectStateRaw, writeSubjectStateRaw } from '../../services/storage-service';
import { useApp } from '../../app/AppContext';
import { themeManager } from '../../themes/ThemeManager';
import { defaultEssayState, getEssayBankFromRaw, normalizeEssayState } from './essay-logic';
import { EssayDashboard } from './Dashboard';
import { TheoryView } from './TheoryView';
import { PracticalQ4View } from './PracticalQ4View';
import { EssayExamView } from './ExamView';
import { EssayReviewView } from './ReviewView';
import type { EssaySubjectState, SubjectMeta } from '../../types/schema';

export const EssayEngine: React.FC<{
  subject: SubjectMeta;
  view: 'dashboard' | 'practice' | 'exam' | 'review';
}> = ({ subject, view }) => {
  const { navigateHash, bumpStateVersion, stateVersion } = useApp();

  useLayoutEffect(() => {
    themeManager.reconcileDom();
  }, [view, subject.id, stateVersion]);
  const bank = useMemo(() => getEssayBankFromRaw(getRawSubjectData(subject.id)), [subject.id, stateVersion]);
  const [state, setState] = useState<EssaySubjectState>(() => {
    const raw = readSubjectStateRaw(subject.id);
    return raw ? normalizeEssayState(raw) : defaultEssayState();
  });
  const [practiceTab, setPracticeTab] = useState<'theory' | 'q4'>('theory');
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const [focusTheoryId, setFocusTheoryId] = useState<string | null>(null);

  const updateState = useCallback((updater: (prev: EssaySubjectState) => EssaySubjectState) => {
    setState((prev) => {
      const next = updater(prev);
      writeSubjectStateRaw(subject.id, next, { allowPreview: true });
      return next;
    });
    bumpStateVersion();
  }, [bumpStateVersion, subject.id]);

  if (view === 'dashboard') {
    return (
      <EssayDashboard
        subject={subject}
        bank={bank}
        state={state}
        onOpenChapter={(ch) => {
          setChapterFilter(ch);
          setPracticeTab('theory');
          navigateHash(`#/${subject.id}/practice`);
        }}
        onOpenQ4={() => {
          setPracticeTab('q4');
          navigateHash(`#/${subject.id}/practice`);
        }}
      />
    );
  }

  if (view === 'practice') {
    return practiceTab === 'q4' ? (
      <PracticalQ4View
        subject={subject}
        bank={bank}
        state={state}
        onUpdateState={updateState}
        onSwitchToTheory={() => setPracticeTab('theory')}
      />
    ) : (
      <TheoryView
        subject={subject}
        bank={bank}
        state={state}
        initialChapter={chapterFilter}
        initialItemId={focusTheoryId}
        onConsumeInitialItem={() => setFocusTheoryId(null)}
        onUpdateState={updateState}
        onSwitchToQ4={() => setPracticeTab('q4')}
      />
    );
  }

  if (view === 'exam') {
    return <EssayExamView subject={subject} bank={bank} state={state} onUpdateState={updateState} />;
  }

  return (
    <EssayReviewView
      bank={bank}
      state={state}
      onUpdateState={updateState}
      onOpenTheory={(ch, id) => {
        setChapterFilter(ch);
        setFocusTheoryId(id);
        setPracticeTab('theory');
        navigateHash(`#/${subject.id}/practice`);
      }}
      onOpenQ4={() => {
        setPracticeTab('q4');
        navigateHash(`#/${subject.id}/practice`);
      }}
    />
  );
};

export default EssayEngine;
