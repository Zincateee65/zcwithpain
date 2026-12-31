/* ==========================================================================
   Zincate Isolated UI/UX Preview Mode (Zero localStorage writes)
   ========================================================================== */
import React, { useMemo, useState } from 'react';
import { QuestionCard } from './QuestionCard';
import { useSessionAnnotations } from '../../hooks/useSessionAnnotations';
import { useApp } from '../../app/AppContext';
import {
  calcItemScore,
  getItemCommandCount,
  getItemCorrectCommandCount,
  getItemMaxScore,
  getPreviewSamples,
  isClusterComplete,
  isItemFullyAnswered,
  isPassageItem,
  normalizeQuestionList
} from '../../services/data-service';
import { buildSessionItem } from './objective-logic';
import type { SubjectMeta } from '../../types/schema';

const fmtScore = (val: number): string => Number(val || 0).toFixed(2).replace('.', ',');

export const PreviewView: React.FC<{ subject: SubjectMeta }> = ({ subject }) => {
  const { navigateHash, readingLayout, setReadingLayout } = useApp();
  const normalized = useMemo(() => {
    const raw = getPreviewSamples(subject.id);
    return normalizeQuestionList(raw, subject);
  }, [subject]);

  const initialItems = useMemo(
    () => normalized.allQuestions.map((q) => buildSessionItem(q, false)),
    [normalized]
  );
  const clusters = useMemo(
    () => Array.from(normalized.clusterMap.values()),
    [normalized]
  );

  const [mode, setMode] = useState<'instant' | 'exam'>('instant');
  const [submitted, setSubmitted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const sessionAnn = useSessionAnnotations(initialItems);

  if (!initialItems.length) {
    return (
      <div className="panel">
        <p className="muted">Chưa có mẫu xem trước cho học phần {subject.code}.</p>
        <button type="button" className="btn btn-secondary" onClick={() => navigateHash('#/')}>← Về chọn môn</button>
      </div>
    );
  }

  const handleReset = () => {
    setSubmitted(false);
    setIndex(0);
    setAnswers({});
    sessionAnn.resetAllAnnotations();
  };

  let summary: { right: number; cmds: number; pts: number; maxPts: number } | null = null;
  if (mode === 'exam' && submitted) {
    let right = 0; let cmds = 0; let pts = 0; let maxPts = 0;
    initialItems.forEach((it) => {
      cmds += getItemCommandCount(it);
      right += getItemCorrectCommandCount(it, answers[it.q.id]);
      pts += calcItemScore(it, answers[it.q.id], subject);
      maxPts += getItemMaxScore(it, subject);
    });
    summary = { right, cmds, pts: Math.round(pts * 100) / 100, maxPts: Math.round(maxPts * 100) / 100 };
  }

  return (
    <>
      <div className="preview-banner" id="previewBanner">
        <div className="preview-banner-info">
          <div className="preview-banner-tags">
            <span className="pill pill-tag">Chế độ xem trước UI/UX</span>
            <span className="pill pill-neutral">{subject.code} • {subject.title}</span>
            <span className="pill pill-status-warn">Không ghi vào localStorage</span>
          </div>
          <strong>
            {subject.id === 'dggd'
              ? 'Xem trước: Câu hỏi Đúng/Sai tình huống sư phạm (4 lệnh / câu)'
              : 'Xem trước: Chùm câu hỏi gắn ngữ liệu đánh số (Split-Reading)'}
          </strong>
          <p className="muted">Trải nghiệm đầy đủ tương tác giao diện mà không ảnh hưởng tiến độ thật.</p>
        </div>

        <div className="preview-banner-controls">
          <div className="segmented" role="group" aria-label="Chế độ xem trước">
            <button
              type="button"
              className={`seg-btn${mode === 'instant' ? ' active' : ''}`}
              aria-pressed={mode === 'instant'}
              onClick={() => { setMode('instant'); setSubmitted(false); }}
            >
              Xem đáp án ngay
            </button>
            <button
              type="button"
              className={`seg-btn${mode === 'exam' ? ' active' : ''}`}
              aria-pressed={mode === 'exam'}
              onClick={() => { setMode('exam'); setSubmitted(false); }}
            >
              Giả lập Thi thử
            </button>
          </div>
          {mode === 'exam' && !submitted ? (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setSubmitted(true)}>
              Chấm điểm mẫu
            </button>
          ) : null}
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>Làm lại mẫu</button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => navigateHash('#/')}>← Quay về Chọn môn</button>
        </div>
      </div>

      {clusters.length > 1 ? (
        <div className="preview-cluster-switcher">
          <span className="muted">Chọn chùm mẫu:</span>
          {clusters.map((cl, idx) => {
            const cur = initialItems[index];
            const isCur = cur?.q.clusterId === cl.id;
            return (
              <button
                key={cl.id}
                type="button"
                className={`btn btn-sm ${isCur ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => {
                  const ti = initialItems.findIndex((it) => it.q.clusterId === cl.id);
                  if (ti >= 0) setIndex(ti);
                }}
              >
                {cl.title || `Chùm ${idx + 1}`}
              </button>
            );
          })}
        </div>
      ) : null}

      {summary ? (
        <div className="result-banner">
          <strong>
            Kết quả chấm mẫu ({subject.code}): {summary.right}/{summary.cmds} {subject.examConfig.unitLabel} đúng ({fmtScore(summary.pts)} / {fmtScore(summary.maxPts)}đ)
          </strong>
        </div>
      ) : null}

      <div className="question-stage" id="previewStage">
        <QuestionCard
          items={initialItems}
          index={index}
          answers={answers}
          instantMode={mode === 'instant'}
          submitted={submitted}
          isExamMode={mode === 'exam'}
          subject={subject}
          readingLayout={readingLayout}
          annotations={initialItems[index] ? sessionAnn.getAnnotations(initialItems[index].q.id) : []}
          onAddAnnotation={(input) => { const cur = initialItems[index]; if (cur) sessionAnn.addAnnotation(cur.q.id, input); }}
          onUpdateAnnotation={(id, patch) => { const cur = initialItems[index]; if (cur) sessionAnn.updateAnnotation(cur.q.id, id, patch); }}
          onRemoveAnnotation={(id) => { const cur = initialItems[index]; if (cur) sessionAnn.removeAnnotation(cur.q.id, id); }}
          onRemoveAnnotationsInRange={(t, st, en) => { const cur = initialItems[index]; if (cur) sessionAnn.removeInRange(cur.q.id, t, st, en); }}
          onClearAnnotations={(t) => { const cur = initialItems[index]; if (cur) sessionAnn.clearAnnotations(cur.q.id, t); }}
          onChangeReadingLayout={setReadingLayout}
          onJump={setIndex}
          onChooseMcq={(displayIdx, targetIdx) => {
            const idx = typeof targetIdx === 'number' ? targetIdx : index;
            const it = initialItems[idx];
            if (!it || submitted) return;
            if (mode === 'instant') {
              if (isPassageItem(it)) {
                if (isClusterComplete(initialItems, it.q.clusterId || '', answers)) return;
              } else if (typeof answers[it.q.id] === 'number') return;
            }
            setIndex(idx);
            setAnswers((prev) => ({ ...prev, [it.q.id]: displayIdx }));
          }}
          onChooseTF={(stKey, boolVal) => {
            const it = initialItems[index];
            if (!it || submitted) return;
            const prev = (answers[it.q.id] && typeof answers[it.q.id] === 'object')
              ? { ...(answers[it.q.id] as Record<string, boolean>) }
              : {};
            if (mode === 'instant' && isItemFullyAnswered(it, prev)) return;
            prev[stKey] = boolVal;
            setAnswers((p) => ({ ...p, [it.q.id]: prev }));
          }}
        />
      </div>

      {initialItems.length > 1 ? (
        <div className="quiz-nav-footer">
          <div className="footer-nav-pair">
            <button type="button" className="btn btn-secondary" disabled={index === 0} onClick={() => setIndex((i) => Math.max(0, i - 1))}>
              ← Câu trước
            </button>
            <button type="button" className="btn btn-primary" disabled={index === initialItems.length - 1} onClick={() => setIndex((i) => Math.min(initialItems.length - 1, i + 1))}>
              Câu tiếp →
            </button>
          </div>
          <div className="muted">Mẫu {index + 1} / {initialItems.length}</div>
        </div>
      ) : null}
    </>
  );
};

export default PreviewView;
