/* ==========================================================================
   Zincate Math Proof Mock Exam View (120m CLC Generator + Past Exams + PDF)
   Persists drafts automatically with wall-clock deadline (`endsAtMs`),
   per-question scratchpad notes, and interactive rubric self-grading.
   ========================================================================== */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MathText } from '../../components/MathText';
import { useApp } from '../../app/AppContext';
import { registerTimerStopper } from '../../core/engine-registry';
import { generateExamCode } from '../../services/pdf-export/format-helpers';
import {
  clearSubjectSession,
  readSubjectSessionRaw,
  writeSubjectSessionRaw
} from '../../services/storage-service';
import {
  computeElapsedSec,
  computeRemainingSec,
  createExamClock,
  createExamInstanceId,
  hydrateExamClock
} from '../../utils/exam-timer';
import { generateClcExam, type MathProofExamBlueprint, type MathProofExamDraft } from './math-proof-logic';
import type { MathProofBank, MathProofSubjectState, SubjectMeta } from '../../types/schema';

const fmtTime = (sec: number): string => {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
const fmtScore = (val: number): string => Number(val || 0).toFixed(2).replace('.', ',');

interface HydratedMathProofExam {
  activeExam: MathProofExamBlueprint | null;
  phase: 'setup' | 'active' | 'grading';
  examInstanceId: string;
  startedAtMs: number | null;
  endsAtMs: number | null;
  remainingSec: number;
  notes: Record<string, string>;
  rubricChecks: Record<string, boolean>;
}

function hydrateMathProofExam(subjectId: string): HydratedMathProofExam {
  const raw = readSubjectSessionRaw(subjectId) as MathProofExamDraft | null;
  if (raw && (raw.status === 'active' || raw.status === 'grading') && raw.exam && Array.isArray(raw.exam.questions) && raw.exam.questions.length > 0) {
    const durSec = (raw.exam.durationMin || 120) * 60;
    const clock = hydrateExamClock({
      durationSec: durSec,
      remainingSec: raw.remainingSec,
      startedAtMs: raw.startedAtMs,
      endsAtMs: raw.endsAtMs
    });
    return {
      activeExam: raw.exam,
      phase: raw.status === 'grading' || clock.isExpired ? 'grading' : 'active',
      examInstanceId: raw.examInstanceId || createExamInstanceId(subjectId),
      startedAtMs: clock.startedAtMs,
      endsAtMs: clock.endsAtMs,
      remainingSec: clock.remainingSec,
      notes: raw.notes && typeof raw.notes === 'object' ? { ...raw.notes } : {},
      rubricChecks: raw.rubricChecks && typeof raw.rubricChecks === 'object' ? { ...raw.rubricChecks } : {}
    };
  }
  return {
    activeExam: null,
    phase: 'setup',
    examInstanceId: '',
    startedAtMs: null,
    endsAtMs: null,
    remainingSec: 7200,
    notes: {},
    rubricChecks: {}
  };
}

export const MathProofExamView: React.FC<{
  subject: SubjectMeta;
  bank: MathProofBank;
  state: MathProofSubjectState;
  onUpdateState: (updater: (prev: MathProofSubjectState) => MathProofSubjectState) => void;
}> = ({ subject, bank, onUpdateState }) => {
  const { openExamPdfModal, openConfirmModal, showToast, navigateHash, bumpStateVersion } = useApp();

  const init = useRef<HydratedMathProofExam | null>(null);
  if (init.current === null) init.current = hydrateMathProofExam(subject.id);

  const [activeExam, setActiveExam] = useState<MathProofExamBlueprint | null>(init.current.activeExam);
  const [phase, setPhase] = useState<'setup' | 'active' | 'grading'>(init.current.phase);
  const [examInstanceId, setExamInstanceId] = useState<string>(init.current.examInstanceId);
  const [startedAtMs, setStartedAtMs] = useState<number | null>(init.current.startedAtMs);
  const [endsAtMs, setEndsAtMs] = useState<number | null>(init.current.endsAtMs);
  const [remainingSec, setRemainingSec] = useState<number>(init.current.remainingSec);
  const [notes, setNotes] = useState<Record<string, string>>(init.current.notes);
  const [rubricChecks, setRubricChecks] = useState<Record<string, boolean>>(init.current.rubricChecks);
  const [showHints, setShowHints] = useState(init.current.phase === 'grading');
  const savedInstanceRef = useRef<Set<string>>(new Set());

  const snapRef = useRef({ activeExam, phase, examInstanceId, startedAtMs, endsAtMs, remainingSec, notes, rubricChecks });
  snapRef.current = { activeExam, phase, examInstanceId, startedAtMs, endsAtMs, remainingSec, notes, rubricChecks };

  const flushDraft = useCallback(() => {
    const s = snapRef.current;
    if ((s.phase !== 'active' && s.phase !== 'grading') || !s.activeExam) return;
    if (savedInstanceRef.current.has(s.examInstanceId)) return;
    const durSec = (s.activeExam.durationMin || 120) * 60;
    const liveRem = durSec > 0 ? (s.endsAtMs ? computeRemainingSec(s.endsAtMs) : s.remainingSec) : 0;
    const draft: MathProofExamDraft = {
      status: s.phase,
      examInstanceId: s.examInstanceId,
      remainingSec: liveRem,
      startedAtMs: s.startedAtMs,
      endsAtMs: s.endsAtMs,
      exam: s.activeExam,
      notes: s.notes,
      rubricChecks: s.rubricChecks
    };
    writeSubjectSessionRaw(subject.id, draft, { allowPreview: true });
  }, [subject.id]);

  useEffect(() => {
    if (phase === 'active' || phase === 'grading') {
      flushDraft();
    }
  }, [phase, activeExam, notes, rubricChecks, examInstanceId, startedAtMs, endsAtMs, flushDraft]);

  useEffect(() => {
    const onFlush = () => flushDraft();
    const onVis = () => { if (document.visibilityState === 'hidden') flushDraft(); };
    window.addEventListener('beforeunload', onFlush);
    window.addEventListener('pagehide', onFlush);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('beforeunload', onFlush);
      window.removeEventListener('pagehide', onFlush);
      document.removeEventListener('visibilitychange', onVis);
      flushDraft();
    };
  }, [flushDraft]);

  useEffect(() => {
    if (phase !== 'active' || !activeExam || !endsAtMs) return;
    const syncClock = () => {
      const rem = computeRemainingSec(endsAtMs);
      setRemainingSec((prev) => (prev === rem ? prev : rem));
      if (rem <= 0) {
        setPhase('grading');
        setShowHints(true);
        showToast('Hết giờ làm bài! Chuyển sang chế độ tự chấm Rubric.');
        return true;
      }
      return false;
    };
    if (syncClock()) return;
    const id = window.setInterval(() => {
      if (syncClock()) window.clearInterval(id);
    }, 1000);
    const onVis = () => { if (document.visibilityState === 'visible') syncClock(); };
    const onFocus = () => syncClock();
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('focus', onFocus);
    const unreg = registerTimerStopper(() => window.clearInterval(id));
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('focus', onFocus);
      unreg();
    };
  }, [phase, activeExam, endsAtMs, showToast]);

  const selfScore = useMemo(() => {
    if (!activeExam) return 0;
    let sum = 0;
    activeExam.questions.forEach((q) => {
      (q.rubric || []).forEach((r, ri) => {
        if (rubricChecks[`${q.number}:${ri}`]) sum += Number(r.pts || 0);
      });
    });
    return Math.round(sum * 100) / 100;
  }, [activeExam, rubricChecks]);

  const start = (bp: MathProofExamBlueprint) => {
    const withCode = { ...bp, examCode: generateExamCode() };
    const durSec = (withCode.durationMin || 120) * 60;
    const clock = createExamClock(durSec);
    setActiveExam(withCode);
    setExamInstanceId(createExamInstanceId(subject.id));
    setStartedAtMs(clock.startedAtMs);
    setEndsAtMs(clock.endsAtMs);
    setRemainingSec(durSec);
    setNotes({});
    setRubricChecks({});
    setShowHints(false);
    setPhase('active');
    bumpStateVersion();
    showToast(`Bắt đầu ${withCode.title}`);
  };

  const finishAndSave = () => {
    if (!activeExam || savedInstanceRef.current.has(examInstanceId)) return;
    savedInstanceRef.current.add(examInstanceId);
    const durSec = (activeExam.durationMin || 120) * 60;
    const elapsedSec = computeElapsedSec(durSec, startedAtMs, remainingSec);
    const hasChecks = Object.values(rubricChecks).some(Boolean);
    onUpdateState((p) => ({
      ...p,
      examHistory: [
        {
          date: new Date().toISOString(),
          title: activeExam.title,
          examCode: activeExam.examCode,
          score: hasChecks ? selfScore : undefined,
          durationSec: elapsedSec
        },
        ...(p.examHistory || [])
      ].slice(0, 60)
    }));
    clearSubjectSession(subject.id);
    bumpStateVersion();
    showToast(hasChecks ? `Đã lưu điểm tự chấm: ${fmtScore(selfScore)}đ` : 'Đã lưu lượt luyện đề.');
    setPhase('setup');
    setActiveExam(null);
    setEndsAtMs(null);
    setStartedAtMs(null);
  };

  const discardDraft = () => {
    openConfirmModal({
      title: 'Hủy đề thi đang làm?',
      message: 'Toàn bộ ghi chú nháp và tick Rubric đang dở sẽ bị xóa.',
      confirmLabel: 'Hủy đề này',
      onConfirm: () => {
        savedInstanceRef.current.add(examInstanceId);
        clearSubjectSession(subject.id);
        bumpStateVersion();
        setPhase('setup');
        setActiveExam(null);
        setEndsAtMs(null);
        setStartedAtMs(null);
      }
    });
  };

  const openPrint = (bp?: MathProofExamBlueprint | null) => {
    openExamPdfModal({
      subject,
      hasActiveExam: Boolean(bp || activeExam),
      getCurrentExamData: () => {
        const target = bp || activeExam;
        return target ? ({ ...target } as unknown as Record<string, unknown>) : null;
      },
      generateNewExamData: (exclude) => {
        const fresh = generateClcExam(bank);
        let code = generateExamCode();
        if (exclude && code === exclude) code = generateExamCode();
        return { ...fresh, examCode: code } as unknown as Record<string, unknown>;
      }
    });
  };

  if (phase === 'setup' || !activeExam) {
    return (
      <div id="essayExamRoot" className="mp-view-root">
        <div className="panel exam-setup-card">
          <span className="pill pill-accent">Đề thi thử chuẩn Ma trận 4 câu lớn (10,0 điểm)</span>
          <h2>Thi thử {subject.code} ({subject.examConfig?.durationMin || 120} phút)</h2>
          <div className="exam-setup-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={() => start(generateClcExam(bank))}>
              Sinh đề thi chuẩn 120 phút
            </button>
            <button type="button" className="btn btn-secondary btn-lg" onClick={() => openPrint(null)}>
              In / Xuất PDF đề thi
            </button>
          </div>
        </div>

        <div className="panel mt-16">
          <div className="panel-header">
            <h3>Kho đề thi thật ({bank.pastExams.length} đề)</h3>
          </div>
          <div className="history-list">
            {bank.pastExams.map((pe) => (
              <div key={pe.id} className="history-row">
                <strong>{pe.title || pe.id}</strong>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => start({
                    id: pe.id,
                    mode: 'past',
                    title: pe.title || pe.id,
                    durationMin: subject.examConfig?.durationMin || 120,
                    totalPoints: pe.totalPoints || 10,
                    questions: pe.questions.map((q, idx) => ({
                      number: idx + 1,
                      exerciseId: `${pe.id}-q${idx + 1}`,
                      category: 'past',
                      chapter: q.chapter,
                      points: q.points,
                      statement: q.statement,
                      solutionHint: q.solutionHint,
                      rubric: q.rubric
                    }))
                  })}
                >
                  Mở đề →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="essayExamRoot" className="mp-view-root">
      <div className="exam-topbar">
        <div className="exam-topbar-row">
          <div className={`exam-timer-box${phase === 'active' && remainingSec <= 300 ? ' warning' : ''}`}>
            <span className="timer-label">{phase === 'active' ? 'Thời gian còn lại' : 'Tự chấm Rubric'}</span>
            <strong className="timer-value">{phase === 'active' ? fmtTime(remainingSec) : `${fmtScore(selfScore)} / ${fmtScore(activeExam.totalPoints || 10)}đ`}</strong>
          </div>
          <div className="exam-top-actions">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                flushDraft();
                bumpStateVersion();
                showToast(
                  phase === 'active'
                    ? 'Đã lưu nháp. Lưu ý: đồng hồ thi vẫn tiếp tục chạy.'
                    : 'Đã lưu nháp bài thi.'
                );
                navigateHash(`#/${subject.id}`);
              }}
            >
              Tạm thoát
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={discardDraft}>
              Hủy đề
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowHints((v) => !v)}>
              {showHints ? 'Ẩn hướng dẫn' : 'Hiện hướng dẫn & Rubric'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => openPrint(activeExam)}>In / Xuất PDF</button>
            {phase === 'active' ? (
              <button type="button" className="btn btn-danger" onClick={() => { setPhase('grading'); setShowHints(true); }}>
                Hoàn thành &amp; Tự chấm
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={finishAndSave}>
                Lưu kết quả
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mp-cards-stack">
        {activeExam.questions.map((q) => (
          <article key={q.number} className="panel mp-card">
            <div className="q-meta-row">
              <span className="pill pill-neutral">Câu {q.number} ({q.points.toFixed(1).replace('.', ',')}đ)</span>
              <span className="pill pill-tag">Chương {q.chapter}</span>
            </div>
            {q.title ? <h3 className="mp-card-title"><MathText text={q.title} inline /></h3> : null}
            <div className="mp-ex-statement"><MathText text={q.statement} /></div>
            <div className="essay-note-box">
              <label htmlFor={`mp-note-${q.number}`}>Nháp / Ý tưởng chứng minh câu {q.number}</label>
              <textarea
                id={`mp-note-${q.number}`}
                rows={4}
                className="text-input"
                placeholder="Ghi phác thảo chứng minh, bổ đề cần dùng..."
                value={notes[String(q.number)] || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  setNotes((prev) => ({ ...prev, [String(q.number)]: val }));
                }}
              />
            </div>
            {showHints || phase === 'grading' ? (
              <div className="mp-solution-panel">
                <div className="mp-sol-step">
                  <strong>Hướng dẫn giải:</strong>
                  <MathText text={q.solutionHint} />
                </div>
                <div className="mp-rubric-box">
                  <strong>Rubric chấm điểm (tick ý đã đạt để tự tính điểm):</strong>
                  <ul>
                    {q.rubric.map((r, ri) => {
                      const rk = `${q.number}:${ri}`;
                      const checked = Boolean(rubricChecks[rk]);
                      return (
                        <li key={ri}>
                          <label className="mp-rubric-check-label">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={(e) => setRubricChecks((prev) => ({ ...prev, [rk]: e.target.checked }))}
                            />
                            <MathText text={`(${r.pts}đ) ${r.desc || r.text || ''}`} inline />
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
};
