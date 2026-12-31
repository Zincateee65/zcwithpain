/* ==========================================================================
   Zincate Essay Mock Exam View (CLC Matrix / Past Exams / Custom + PDF)
   ========================================================================== */
import React, { useEffect, useState } from 'react';
import { MathText, SafeStructuredContent } from '../../components/MathText';
import { useApp } from '../../app/AppContext';
import { registerTimerStopper } from '../../core/engine-registry';
import { generateExamCode } from '../../services/pdf-export/format-helpers';
import {
  enrichEssayExamForPrint,
  formatEssayTimer,
  generateClcMatrixExam,
  generateCustomEssayExam,
  type EssayExamBlueprint
} from './essay-logic';
import type { EssayBank, EssaySubjectState, SubjectMeta } from '../../types/schema';

export interface EssayExamViewProps {
  subject: SubjectMeta;
  bank: EssayBank;
  state: EssaySubjectState;
  onUpdateState: (updater: (prev: EssaySubjectState) => EssaySubjectState) => void;
}

export const EssayExamView: React.FC<EssayExamViewProps> = ({ subject, bank, onUpdateState }) => {
  const { openExamPdfModal, showToast } = useApp();
  const [sourceFilter, setSourceFilter] = useState<'clc-moderate' | 'clc' | 'realworld' | 'all'>('clc-moderate');
  const [activeExam, setActiveExam] = useState<EssayExamBlueprint | null>(null);
  const [phase, setPhase] = useState<'setup' | 'active' | 'grading'>('setup');
  const [remainingSec, setRemainingSec] = useState(5400);
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [scores, setScores] = useState<Record<number, number>>({});

  useEffect(() => {
    if (phase !== 'active' || !activeExam || activeExam.durationSec <= 0) return;
    const id = window.setInterval(() => {
      setRemainingSec((r) => {
        if (r <= 1) {
          window.clearInterval(id);
          setPhase('grading');
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    const unreg = registerTimerStopper(() => window.clearInterval(id));
    return () => { window.clearInterval(id); unreg(); };
  }, [phase, activeExam]);

  const startExam = (bp: EssayExamBlueprint) => {
    const withCode: EssayExamBlueprint = { ...bp, examCode: generateExamCode() };
    setActiveExam(withCode);
    setRemainingSec(withCode.durationSec);
    setDrafts({});
    setScores({});
    setPhase('active');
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
    if (!activeExam) return;
    const total = Object.values(scores).reduce((s, v) => s + Number(v || 0), 0);
    onUpdateState((prev) => ({
      ...prev,
      examHistory: [
        { date: new Date().toISOString(), title: activeExam.title, score: Math.round(total * 100) / 100 },
        ...(prev.examHistory || [])
      ].slice(0, 60)
    }));
    showToast(`Đã lưu điểm tự chấm: ${total.toFixed(2).replace('.', ',')}đ`);
    setPhase('setup');
    setActiveExam(null);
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
          <div className="exam-timer-box">
            <span className="timer-label">{phase === 'active' ? 'Thời gian còn lại' : 'Chế độ tự chấm'}</span>
            <strong className="timer-value">{activeExam.durationSec > 0 ? formatEssayTimer(remainingSec) : 'Tự do'}</strong>
          </div>
          <div className="exam-top-actions">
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
