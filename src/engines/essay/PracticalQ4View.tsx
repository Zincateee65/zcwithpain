/* ==========================================================================
   Zincate Essay Practical Q4 View (SVG Figures + 4-step Polya GV/HS dialogue)
   ========================================================================== */
import React, { useMemo, useState } from 'react';
import { MathText, SafeStructuredContent } from '../../components/MathText';
import { useApp } from '../../app/AppContext';
import { copyQuestionText, formatEssayQ4ForReport } from '../../utils/copy-question';
import type { EssayBank, EssaySubjectState, SubjectMeta } from '../../types/schema';

export interface PracticalQ4ViewProps {
  subject?: SubjectMeta;
  bank: EssayBank;
  state: EssaySubjectState;
  onUpdateState: (updater: (prev: EssaySubjectState) => EssaySubjectState) => void;
  onSwitchToTheory: () => void;
}

export const PracticalQ4View: React.FC<PracticalQ4ViewProps> = ({
  subject,
  bank,
  state,
  onUpdateState,
  onSwitchToTheory
}) => {
  const { showToast } = useApp();
  const [typeFilter, setTypeFilter] = useState<'all' | 'polya' | 'intellectual'>('all');
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = useMemo(() => {
    return bank.practical.filter((p) => typeFilter === 'all' || p.type === typeFilter);
  }, [bank.practical, typeFilter]);

  const safeIdx = filtered.length ? Math.min(activeIdx, filtered.length - 1) : 0;
  const current = filtered[safeIdx] || null;
  const done = current ? Boolean(state.practicalDone[current.id]) : false;

  return (
    <div id="essayPracticeRoot" className="essay-view-root">
      <div className="panel essay-toolbar-panel">
        <div className="essay-toolbar-top">
          <div className="segmented" role="group" aria-label="Chuyển khu vực ôn tập">
            <button type="button" className="seg-btn" aria-pressed="false" onClick={onSwitchToTheory}>
              Lý thuyết ({bank.theory.length})
            </button>
            <button type="button" className="seg-btn active" aria-pressed="true">
              Thực hành Câu 4 ({bank.practical.length})
            </button>
          </div>
          <div className="segmented" role="group" aria-label="Lọc dạng Câu 4">
            <button type="button" className={`seg-btn${typeFilter === 'all' ? ' active' : ''}`} onClick={() => { setTypeFilter('all'); setActiveIdx(0); }}>Tất cả</button>
            <button type="button" className={`seg-btn${typeFilter === 'polya' ? ' active' : ''}`} onClick={() => { setTypeFilter('polya'); setActiveIdx(0); }}>Polya 4 bước</button>
            <button type="button" className={`seg-btn${typeFilter === 'intellectual' ? ' active' : ''}`} onClick={() => { setTypeFilter('intellectual'); setActiveIdx(0); }}>Trí tuệ chung</button>
          </div>
        </div>
      </div>

      {!current ? (
        <div className="panel"><p className="muted">Chưa có bài thực hành Câu 4.</p></div>
      ) : (
        <div className="essay-workspace-grid">
          <aside className="essay-side-col panel">
            <div className="sidebar-head">
              <h3>Bài tập ({filtered.length})</h3>
            </div>
            <div className="essay-palette-grid">
              {filtered.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`essay-pal-btn${idx === safeIdx ? ' is-current' : ''}${state.practicalDone[p.id] ? ' is-mastered' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  {p.id.replace(/^q4-0?/, '')}
                </button>
              ))}
            </div>
          </aside>

          <article className="panel essay-main-card">
            <div className="q-meta-row">
              <div className="q-meta-left">
                <span className="pill pill-neutral">{current.id.toUpperCase()}</span>
                <span className="pill pill-tag">{current.type === 'polya' ? 'G. Polya (4 bước)' : 'Hoạt động trí tuệ'}</span>
                <span className="pill pill-neutral">{current.difficulty === 'advanced' ? 'Nâng cao' : 'Mức vừa'}</span>
              </div>
              <div className="q-meta-right">
                {subject ? (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      void copyQuestionText(formatEssayQ4ForReport(subject, current)).then((ok) => {
                        if (ok) showToast(`Đã sao chép mã bài ${current.id}!`);
                      });
                    }}
                  >
                    Sao chép mã
                  </button>
                ) : null}
                <button
                  type="button"
                  className={`btn btn-sm ${done ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => onUpdateState((prev) => ({
                    ...prev,
                    practicalDone: { ...prev.practicalDone, [current.id]: !done }
                  }))}
                >
                  {done ? '✓ Đã luyện xong' : 'Đánh dấu đã luyện'}
                </button>
              </div>
            </div>

            {current.title ? <h2 className="essay-q-title"><MathText text={String(current.title)} inline /></h2> : null}
            <div className="question-context-box">
              <MathText text={current.statement} />
            </div>

            {current.figure ? (
              <figure className="essay-figure-box">
                <img
                  src={current.figure}
                  alt={current.figureCaption || `Hình minh họa ${current.id}`}
                  className="essay-figure-img"
                />
                {current.figureCaption ? (
                  <figcaption className="muted">
                    <MathText text={current.figureCaption} inline />
                  </figcaption>
                ) : null}
              </figure>
            ) : null}

            <div className="essay-steps-stack">
              {(current.pedagogicalGuide?.steps || []).map((st, idx) => (
                <div key={idx} className="essay-step-card">
                  <h4>Bước {idx + 1}: {String(st.title || '')}</h4>
                  <SafeStructuredContent html={st.content} className="essay-dlg-container" />
                </div>
              ))}
            </div>

            {Array.isArray(current.rubric) && current.rubric.length > 0 ? (
              <div className="essay-rubric-box">
                <h4>Tiêu chí chấm điểm (2,0 điểm)</h4>
                <ul>
                  {current.rubric.map((r, ri) => (
                    <li key={ri}><MathText text={r} inline /></li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="essay-note-box">
              <label htmlFor={`pnote-${current.id}`}>Ghi chú lời giải riêng</label>
              <textarea
                id={`pnote-${current.id}`}
                rows={3}
                className="text-input"
                value={state.practicalNotes[current.id] || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onUpdateState((prev) => ({
                    ...prev,
                    practicalNotes: { ...prev.practicalNotes, [current.id]: val }
                  }));
                }}
              />
            </div>

            <div className="quiz-nav-footer">
              <div className="footer-nav-pair">
                <button type="button" className="btn btn-secondary" disabled={safeIdx === 0} onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}>← Bài trước</button>
                <button type="button" className="btn btn-primary" disabled={safeIdx >= filtered.length - 1} onClick={() => setActiveIdx((i) => Math.min(filtered.length - 1, i + 1))}>Bài tiếp →</button>
              </div>
              <span className="muted">{safeIdx + 1} / {filtered.length}</span>
            </div>
          </article>
        </div>
      )}
    </div>
  );
};
