/* ==========================================================================
   Zincate Math Proof Mock Exam View (120m CLC Generator + Past Exams + PDF)
   ========================================================================== */
import React, { useEffect, useState } from 'react';
import { MathText } from '../../components/MathText';
import { useApp } from '../../app/AppContext';
import { registerTimerStopper } from '../../core/engine-registry';
import { generateExamCode } from '../../services/pdf-export/format-helpers';
import { generateClcExam, type MathProofExamBlueprint } from './math-proof-logic';
import type { MathProofBank, MathProofSubjectState, SubjectMeta } from '../../types/schema';

const fmtTime = (sec: number): string => {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

export const MathProofExamView: React.FC<{
  subject: SubjectMeta;
  bank: MathProofBank;
  state: MathProofSubjectState;
  onUpdateState: (updater: (prev: MathProofSubjectState) => MathProofSubjectState) => void;
}> = ({ subject, bank, onUpdateState }) => {
  const { openExamPdfModal, showToast } = useApp();
  const [activeExam, setActiveExam] = useState<MathProofExamBlueprint | null>(null);
  const [remainingSec, setRemainingSec] = useState(7200);
  const [showHints, setShowHints] = useState(false);

  useEffect(() => {
    if (!activeExam) return;
    const id = window.setInterval(() => {
      setRemainingSec((r) => Math.max(0, r - 1));
    }, 1000);
    const unreg = registerTimerStopper(() => window.clearInterval(id));
    return () => { window.clearInterval(id); unreg(); };
  }, [activeExam]);

  const start = (bp: MathProofExamBlueprint) => {
    const withCode = { ...bp, examCode: generateExamCode() };
    setActiveExam(withCode);
    setRemainingSec((withCode.durationMin || 120) * 60);
    setShowHints(false);
    showToast(`Bắt đầu ${withCode.title}`);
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

  if (!activeExam) {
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
          <div className="exam-timer-box">
            <span className="timer-label">Thời gian còn lại</span>
            <strong className="timer-value">{fmtTime(remainingSec)}</strong>
          </div>
          <div className="exam-top-actions">
            <button type="button" className="btn btn-secondary" onClick={() => setShowHints((v) => !v)}>
              {showHints ? 'Ẩn hướng dẫn' : 'Hiện hướng dẫn & Rubric'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => openPrint(activeExam)}>In / Xuất PDF</button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onUpdateState((p) => ({
                  ...p,
                  examHistory: [{ date: new Date().toISOString(), title: activeExam.title }, ...(p.examHistory || [])].slice(0, 60)
                }));
                showToast('Đã lưu lượt luyện đề.');
                setActiveExam(null);
              }}
            >
              Kết thúc đề
            </button>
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
            {showHints ? (
              <div className="mp-solution-panel">
                <div className="mp-sol-step">
                  <strong>Hướng dẫn giải:</strong>
                  <MathText text={q.solutionHint} />
                </div>
                <div className="mp-rubric-box">
                  <strong>Rubric chấm điểm:</strong>
                  <ul>
                    {q.rubric.map((r, ri) => (
                      <li key={ri}><MathText text={`(${r.pts}đ) ${r.desc || r.text || ''}`} inline /></li>
                    ))}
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
