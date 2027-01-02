/* ==========================================================================
   Zincate Essay Mock Exam View (CLC Matrix / Past Exams / Custom + PDF)
   Persists drafts automatically with wall-clock deadline (`endsAtMs`) so
   reloading or closing the tab never loses typed answers or pauses the clock.
   ========================================================================== */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MathText, SafeStructuredContent } from '../../components/MathText';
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
import {
  enrichEssayExamForPrint,
  formatEssayTimer,
  generateClcMatrixExam,
  generateCustomEssayExam,
  type EssayExamBlueprint,
  type EssayExamDraft
} from './essay-logic';
import type { EssayBank, EssaySubjectState, SubjectMeta } from '../../types/schema';

export interface EssayExamViewProps {
  subject: SubjectMeta;
  bank: EssayBank;
  state: EssaySubjectState;
  onUpdateState: (updater: (prev: EssaySubjectState) => EssaySubjectState) => void;
}

interface HydratedEssayState {
  activeExam: EssayExamBlueprint | null;
  phase: 'setup' | 'active' | 'grading';
  examInstanceId: string;
  startedAtMs: number | null;
  endsAtMs: number | null;
  remainingSec: number;
  drafts: Record<number, string>;
  scores: Record<number, number>;
}

function hydrateEssayExam(subjectId: string): HydratedEssayState {
  const raw = readSubjectSessionRaw(subjectId) as EssayExamDraft | null;
  if (raw && (raw.status === 'active' || raw.status === 'grading') && Array.isArray(raw.questions) && raw.questions.length > 0) {
    const bp: EssayExamBlueprint = raw.exam || {
      id: raw.examInstanceId || `restored-${Date.now()}`,
      mode: 'restored',
      title: raw.title || 'Đề thi tự luận',
      durationSec: Number(raw.durationSec) || 0,
      questions: raw.questions
    };
    const clock = hydrateExamClock({
      durationSec: Number(raw.durationSec) || bp.durationSec || 0,
      remainingSec: Number(raw.remainingSec) || 0,
      startedAtMs: raw.startedAtMs,
      endsAtMs: raw.endsAtMs
    });
    const drafts: Record<number, string> = {};
    if (raw.drafts && typeof raw.drafts === 'object') {
      Object.entries(raw.drafts).forEach(([k, v]) => { drafts[Number(k)] = String(v ?? ''); });
    }
    const scores: Record<number, number> = {};
    if (raw.scores && typeof raw.scores === 'object') {
      Object.entries(raw.scores).forEach(([k, v]) => { scores[Number(k)] = Number(v) || 0; });
    }
    const phase: 'active' | 'grading' = raw.status === 'grading' || clock.isExpired ? 'grading' : 'active';
    return {
      activeExam: bp,
      phase,
      examInstanceId: raw.examInstanceId || createExamInstanceId(subjectId),
      startedAtMs: clock.startedAtMs,
      endsAtMs: clock.endsAtMs,
      remainingSec: clock.remainingSec,
      drafts,
      scores
    };
  }
  return {
    activeExam: null,
    phase: 'setup',
    examInstanceId: '',
    startedAtMs: null,
    endsAtMs: null,
    remainingSec: 5400,
    drafts: {},
    scores: {}
  };
}

export const EssayExamView: React.FC<EssayExamViewProps> = ({ subject, bank, onUpdateState }) => {
  const { openExamPdfModal, openConfirmModal, showToast, navigateHash, bumpStateVersion } = useApp();
  const [sourceFilter, setSourceFilter] = useState<'clc-moderate' | 'clc' | 'realworld' | 'all'>('clc-moderate');

  const init = useRef<HydratedEssayState | null>(null);
  if (init.current === null) init.current = hydrateEssayExam(subject.id);

  const [activeExam, setActiveExam] = useState<EssayExamBlueprint | null>(init.current.activeExam);
  const [phase, setPhase] = useState<'setup' | 'active' | 'grading'>(init.current.phase);
  const [examInstanceId, setExamInstanceId] = useState<string>(init.current.examInstanceId);
  const [startedAtMs, setStartedAtMs] = useState<number | null>(init.current.startedAtMs);
  const [endsAtMs, setEndsAtMs] = useState<number | null>(init.current.endsAtMs);
  const [remainingSec, setRemainingSec] = useState<number>(init.current.remainingSec);
  const [drafts, setDrafts] = useState<Record<number, string>>(init.current.drafts);
  const [scores, setScores] = useState<Record<number, number>>(init.current.scores);
  const savedInstanceRef = useRef<Set<string>>(new Set());

  const snapRef = useRef({ activeExam, phase, examInstanceId, startedAtMs, endsAtMs, remainingSec, drafts, scores });
  snapRef.current = { activeExam, phase, examInstanceId, startedAtMs, endsAtMs, remainingSec, drafts, scores };

  const flushDraft = useCallback(() => {
    const s = snapRef.current;
    if ((s.phase !== 'active' && s.phase !== 'grading') || !s.activeExam) return;
    if (savedInstanceRef.current.has(s.examInstanceId)) return;
    const stringDrafts: Record<string, string> = {};
    Object.entries(s.drafts).forEach(([k, v]) => { stringDrafts[String(k)] = v; });
    const numScores: Record<string, number> = {};
    Object.entries(s.scores).forEach(([k, v]) => { numScores[String(k)] = v; });
    const liveRem = s.activeExam.durationSec > 0
      ? (s.endsAtMs ? computeRemainingSec(s.endsAtMs) : s.remainingSec)
      : 0;
    const payload: EssayExamDraft = {
      status: s.phase,
      examInstanceId: s.examInstanceId,
      title: s.activeExam.title,
      durationSec: s.activeExam.durationSec,
      remainingSec: liveRem,
      startedAtMs: s.startedAtMs,
      endsAtMs: s.endsAtMs,
      questions: s.activeExam.questions,
      drafts: stringDrafts,
      scores: numScores,
      exam: s.activeExam
    };
    writeSubjectSessionRaw(subject.id, payload, { allowPreview: true });
  }, [subject.id]);

  // Auto-save whenever draft state changes
  useEffect(() => {
    if (phase === 'active' || phase === 'grading') {
      flushDraft();
    }
  }, [phase, activeExam, drafts, scores, examInstanceId, startedAtMs, endsAtMs, flushDraft]);

  // Flush on pagehide / visibilitychange / beforeunload / unmount
  useEffect(() => {
    const onFlush = () => flushDraft();
    const onVis = () => {
      if (document.visibilityState === 'hidden') flushDraft();
    };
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

  // Wall-clock countdown timer
  useEffect(() => {
    if (phase !== 'active' || !activeExam || activeExam.durationSec <= 0 || !endsAtMs) return;
    const syncClock = () => {
      const rem = computeRemainingSec(endsAtMs);
      setRemainingSec((prev) => (prev === rem ? prev : rem));
      if (rem <= 0) {
        setPhase('grading');
        showToast('Hết giờ làm bài! Chuyển sang chế độ tự chấm điểm.');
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

  const startExam = (bp: EssayExamBlueprint) => {
    const withCode: EssayExamBlueprint = { ...bp, examCode: generateExamCode() };
    const clock = createExamClock(withCode.durationSec);
    setActiveExam(withCode);
    setExamInstanceId(createExamInstanceId(subject.id));
    setStartedAtMs(clock.startedAtMs);
    setEndsAtMs(clock.endsAtMs);
    setRemainingSec(withCode.durationSec);
    setDrafts({});
    setScores({});
    setPhase('active');
    bumpStateVersion();
    showToast(`Bắt đầu ${withCode.title}`);
  };

  const openPrint = (bp?: EssayExamBlueprint | null) => {
    openExamPdfModal({
      subject,
      hasActiveExam: Boolean(bp || activeExam),
      getCurrentExamData: () => {
        const target = bp || activeExam;
        return target ? enrichEssayExamForPrint(target, bank, target.examCode) : null;
      },
      generateNewExamData: (exclude) => {
        const fresh = generateClcMatrixExam(bank, sourceFilter, subject.examConfig?.durationMin || 90);
        let code = generateExamCode();
        if (exclude && code === exclude) code = generateExamCode();
        return enrichEssayExamForPrint({ ...fresh, examCode: code }, bank, code);
      }
    });
  };

  const saveGraded = () => {
    if (!activeExam || savedInstanceRef.current.has(examInstanceId)) return;
    savedInstanceRef.current.add(examInstanceId);
    const total = Object.values(scores).reduce((s, v) => s + Number(v || 0), 0);
    const elapsedSec = computeElapsedSec(activeExam.durationSec, startedAtMs, remainingSec);
    onUpdateState((prev) => ({
      ...prev,
      examHistory: [
        {
          date: new Date().toISOString(),
          title: activeExam.title,
          examCode: activeExam.examCode,
          score: Math.round(total * 100) / 100,
          durationSec: elapsedSec
        },
        ...(prev.examHistory || [])
      ].slice(0, 60)
    }));
    clearSubjectSession(subject.id);
    bumpStateVersion();
    showToast(`Đã lưu điểm tự chấm: ${total.toFixed(2).replace('.', ',')}đ`);
    setPhase('setup');
    setActiveExam(null);
    setEndsAtMs(null);
    setStartedAtMs(null);
  };

  const discardDraft = () => {
    openConfirmModal({
      title: 'Hủy bài thi đang làm?',
      message: 'Toàn bộ dàn ý đang nhập cho đề này sẽ bị xóa.',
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

  if (phase === 'setup' || !activeExam) {
    return (
      <div id="essayExamRoot" className="essay-view-root">
        <div className="panel exam-setup-card">
          <span className="pill pill-accent">Phòng thi Tự luận chuẩn Ma trận (2–3–3–2)</span>
          <h2>Thi thử {subject.code} ({subject.examConfig?.durationMin || 90} phút)</h2>
          <div className="exam-options-row">
            <div className="field">
              <label htmlFor="essaySourceFilter">Nguồn bài thực hành Câu 4</label>
              <select id="essaySourceFilter" value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value as typeof sourceFilter)}>
                <option value="clc-moderate">Chuẩn CLC — Mức vừa</option>
                <option value="clc">Chuẩn CLC (đầy đủ)</option>
                <option value="realworld">Chỉ bài thực tiễn</option>
                <option value="all">Tổng hợp đầy đủ</option>
              </select>
            </div>
            <div className="field field-action">
              <div className="exam-setup-actions">
                <button type="button" className="btn btn-primary btn-lg" onClick={() => startExam(generateClcMatrixExam(bank, sourceFilter, subject.examConfig?.durationMin || 90))}>
                  Sinh đề thi chuẩn 4 câu
                </button>
                <button type="button" className="btn btn-secondary btn-lg" onClick={() => startExam(generateCustomEssayExam(bank, '2q-q4', 45))}>
                  Luyện nhanh 2 câu (45p)
                </button>
                <button type="button" className="btn btn-outline btn-lg" onClick={() => openPrint(null)}>
                  In / Xuất PDF đề thi
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="panel mt-16">
          <div className="panel-header">
            <h3>Đề thi thật các năm ({bank.pastExams.length})</h3>
          </div>
          <div className="history-list">
            {bank.pastExams.map((ex) => (
              <div key={ex.id} className="history-row">
                <strong>{ex.title}</strong>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => startExam({
                    id: ex.id,
                    mode: 'past',
                    title: ex.title,
                    durationSec: (subject.examConfig?.durationMin || 90) * 60,
                    questions: ex.questions.map((q, idx) => ({
                      number: q.number || idx + 1,
                      points: q.points,
                      prompt: q.prompt,
                      theoryRef: q.theoryRef || undefined,
                      practicalRef: q.practicalRef || undefined
                    }))
                  })}
                >
                  Làm đề này →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="essayExamRoot" className="essay-view-root">
      <div className="exam-topbar">
        <div className="exam-topbar-row">
          <div className={`exam-timer-box${phase === 'active' && activeExam.durationSec > 0 && remainingSec <= 300 ? ' warning' : ''}`}>
            <span className="timer-label">{phase === 'active' ? 'Thời gian còn lại' : 'Chế độ tự chấm'}</span>
            <strong className="timer-value">{activeExam.durationSec > 0 ? formatEssayTimer(remainingSec) : 'Tự do'}</strong>
          </div>
          <div className="exam-top-actions">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                flushDraft();
                bumpStateVersion();
                showToast(
                  phase === 'active' && activeExam.durationSec > 0
                    ? 'Đã lưu nháp. Lưu ý: đồng hồ thi vẫn tiếp tục chạy.'
                    : 'Đã lưu nháp bài thi tự luận.'
                );
                navigateHash(`#/${subject.id}`);
              }}
            >
              Tạm thoát
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={discardDraft}>
              Hủy đề
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => openPrint(activeExam)}>In / Xuất PDF</button>
            {phase === 'active' ? (
              <button type="button" className="btn btn-danger" onClick={() => setPhase('grading')}>Hoàn thành &amp; Tự chấm</button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={saveGraded}>Lưu kết quả</button>
            )}
          </div>
        </div>
      </div>

      <div className="essay-exam-questions">
        {activeExam.questions.map((q) => {
          const pRef = q.practicalRef ? bank.practical.find((p) => p.id === q.practicalRef) : null;
          const tRef = q.theoryRef ? bank.theory.find((t) => t.id === q.theoryRef) : null;
          return (
            <article key={q.number} className="panel essay-main-card">
              <div className="q-meta-row">
                <span className="pill pill-neutral">Câu {q.number} ({q.points.toFixed(1).replace('.', ',')}đ)</span>
                {q.part ? <span className="pill pill-tag">{q.part}</span> : null}
              </div>
              <SafeStructuredContent html={q.prompt} className="question-stem" />
              {pRef?.figure ? (
                <figure className="essay-figure-box">
                  <img src={pRef.figure} alt={pRef.figureCaption || pRef.id} className="essay-figure-img" />
                </figure>
              ) : null}
              <textarea
                rows={5}
                className="text-input"
                placeholder="Ghi dàn ý hoặc bài làm của bạn..."
                value={drafts[q.number] || ''}
                onChange={(e) => setDrafts((d) => ({ ...d, [q.number]: e.target.value }))}
              />
              {phase === 'grading' ? (
                <div className="essay-grading-box">
                  <label htmlFor={`score-${q.number}`}>Điểm tự chấm (0 – {q.points})</label>
                  <input
                    id={`score-${q.number}`}
                    type="number"
                    min={0}
                    max={q.points}
                    step={0.25}
                    className="text-input"
                    value={scores[q.number] ?? 0}
                    onChange={(e) => setScores((s) => ({ ...s, [q.number]: Math.min(q.points, Math.max(0, Number(e.target.value) || 0)) }))}
                  />
                  {tRef ? <SafeStructuredContent html={tRef.body} className="essay-structured-html mt-12" /> : null}
                  {pRef?.rubric ? (
                    <ul className="mt-12">
                      {pRef.rubric.map((r, ri) => <li key={ri}><MathText text={r} inline /></li>)}
                    </ul>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
};
