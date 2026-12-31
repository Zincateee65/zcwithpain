/* ==========================================================================
   Zincate Essay Review View (Starred & Unmastered Theory Items)
   ========================================================================== */
import React, { useState } from 'react';
import { MathText } from '../../components/MathText';
import type { EssayBank, EssaySubjectState } from '../../types/schema';

export const EssayReviewView: React.FC<{
  bank: EssayBank;
  state: EssaySubjectState;
  onUpdateState: (updater: (prev: EssaySubjectState) => EssaySubjectState) => void;
}> = ({ bank, state, onUpdateState }) => {
  const [tab, setTab] = useState<'unmastered' | 'starred'>('unmastered');
  const list = bank.theory.filter((q) => {
    if (tab === 'starred') return state.starred.includes(q.id);
    return state.mastery[q.id] !== 'mastered';
  });

  return (
    <div id="essayReviewRoot" className="panel essay-view-root">
      <div className="panel-header wrap-gap">
        <h2>Kho Ôn tập Tự luận</h2>
        <div className="segmented" role="group">
          <button type="button" className={`seg-btn${tab === 'unmastered' ? ' active' : ''}`} onClick={() => setTab('unmastered')}>
            Chưa vững ({bank.theory.filter((q) => state.mastery[q.id] !== 'mastered').length})
          </button>
          <button type="button" className={`seg-btn${tab === 'starred' ? ' active' : ''}`} onClick={() => setTab('starred')}>
            Đánh dấu sao ({state.starred.length})
          </button>
        </div>
      </div>

      {!list.length ? (
        <p className="muted mt-16">Không có mục nào trong danh sách này.</p>
      ) : (
        <div className="review-cards-list">
          {list.map((q) => (
            <div key={q.id} className="panel">
              <div className="q-meta-row">
                <span className="pill pill-neutral">Chương {q.chapter} • {q.id}</span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onUpdateState((p) => ({
                    ...p,
                    mastery: { ...p.mastery, [q.id]: 'mastered' }
                  }))}
                >
                  Đánh dấu đã vững
                </button>
              </div>
              <strong><MathText text={q.title} inline /></strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
