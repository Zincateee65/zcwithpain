/* ==========================================================================
   Zincate Math Proof Review View (Starred & Need-Review items)
   ========================================================================== */
import React, { useState } from 'react';
import { MathText } from '../../components/MathText';
import type { MathProofBank, MathProofSubjectState } from '../../types/schema';

export const MathProofReviewView: React.FC<{
  bank: MathProofBank;
  state: MathProofSubjectState;
}> = ({ bank, state }) => {
  const [tab, setTab] = useState<'review' | 'starred'>('review');
  const allItems: Array<{ id: string; title: string; chapter: number; status: string }> = [
    ...bank.concepts.map((c) => ({ id: c.id, title: c.title, chapter: c.chapter, status: state.conceptStatus[c.id] || '' })),
    ...bank.algorithms.map((a) => ({ id: a.id, title: a.title, chapter: a.chapter, status: state.algoStatus[a.id] || '' })),
    ...bank.examples.map((e) => ({ id: e.id, title: e.title, chapter: e.chapter, status: state.exampleStatus[e.id] || '' })),
    ...bank.calcExercises.map((e) => ({ id: e.id, title: String(e.title || e.id), chapter: e.chapter, status: state.exStatus[e.id] || '' })),
    ...bank.proofExercises.map((e) => ({ id: e.id, title: String(e.title || e.id), chapter: e.chapter, status: state.exStatus[e.id] || '' }))
  ];

  const list = tab === 'starred'
    ? allItems.filter((it) => state.starred.includes(it.id))
    : allItems.filter((it) => it.status === 'stuck' || it.status === 'review');

  return (
    <div id="essayReviewRoot" className="panel mp-view-root">
      <div className="panel-header wrap-gap">
        <h2>Kho Ôn tập Cá nhân</h2>
        <div className="segmented" role="group">
          <button type="button" className={`seg-btn${tab === 'review' ? ' active' : ''}`} onClick={() => setTab('review')}>
            Cần ôn / Kẹt ({allItems.filter((i) => i.status === 'stuck' || i.status === 'review').length})
          </button>
          <button type="button" className={`seg-btn${tab === 'starred' ? ' active' : ''}`} onClick={() => setTab('starred')}>
            Đánh dấu sao ({state.starred.length})
          </button>
        </div>
      </div>

      {!list.length ? (
        <p className="muted mt-16">Chưa có mục nào trong danh sách này.</p>
      ) : (
        <div className="review-cards-list">
          {list.map((it) => (
            <div key={it.id} className="panel">
              <span className="pill pill-neutral">Ch.{it.chapter} · {it.id}</span>
              <div className="mt-8"><strong><MathText text={it.title} inline /></strong></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
