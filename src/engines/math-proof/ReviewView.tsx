/* ==========================================================================
   Zincate Math Proof Review View (Starred & Need-Review items)
   - Pillar & Chapter filter + keyword search
   - Hidden-by-default statement & solution toggle
   - Status switcher (Kẹt / Cần ôn / Vững), star toggle, progressive loading
   ========================================================================== */
import React, { useMemo, useState } from 'react';
import { MathText } from '../../components/MathText';
import { useProgressiveList } from '../../hooks/useProgressiveList';
import type { PillarId } from './Dashboard';
import type { MathProofBank, MathProofSubjectState, SubjectMeta } from '../../types/schema';

interface ReviewEntry {
  id: string;
  pillar: PillarId;
  pillarLabel: string;
  title: string;
  statement: string;
  solution?: string;
  chapter: number;
  status: string;
}

export const MathProofReviewView: React.FC<{
  subject?: SubjectMeta;
  bank: MathProofBank;
  state: MathProofSubjectState;
  onUpdateState?: (updater: (prev: MathProofSubjectState) => MathProofSubjectState) => void;
  onOpenItem?: (pillar: PillarId, chapter: number) => void;
}> = ({ subject, bank, state, onUpdateState, onOpenItem }) => {
  const [tab, setTab] = useState<'review' | 'starred'>('review');
  const [pillarFilter, setPillarFilter] = useState<PillarId | 'all'>('all');
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const [search, setSearch] = useState('');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());

  const allItems = useMemo<ReviewEntry[]>(() => [
    ...bank.concepts.map((c) => ({ id: c.id, pillar: 'concepts' as const, pillarLabel: 'Khái niệm', title: c.title, statement: c.statement, solution: c.intuition, chapter: c.chapter, status: state.conceptStatus[c.id] || '' })),
    ...bank.algorithms.map((a) => ({ id: a.id, pillar: 'algorithms' as const, pillarLabel: 'Thuật toán', title: a.title, statement: a.whenToUse, solution: a.steps.join('\n'), chapter: a.chapter, status: state.algoStatus[a.id] || '' })),
    ...bank.examples.map((e) => ({ id: e.id, pillar: 'examples' as const, pillarLabel: 'Ví dụ', title: e.title, statement: e.prompt, solution: Array.isArray(e.proof) ? e.proof.join('\n') : e.proof, chapter: e.chapter, status: state.exampleStatus[e.id] || '' })),
    ...bank.calcExercises.map((e) => ({ id: e.id, pillar: 'calc' as const, pillarLabel: 'Tính toán', title: String(e.title || e.id), statement: e.statement, solution: (e.solutionSteps || []).map((s) => `${s.label}: ${Array.isArray(s.content) ? s.content.join('\n') : s.content}`).join('\n\n'), chapter: e.chapter, status: state.exStatus[e.id] || '' })),
    ...bank.proofExercises.map((e) => ({ id: e.id, pillar: 'proof' as const, pillarLabel: 'Chứng minh', title: String(e.title || e.id), statement: e.statement, solution: (e.solutionSteps || []).map((s) => `${s.label}: ${Array.isArray(s.content) ? s.content.join('\n') : s.content}`).join('\n\n'), chapter: e.chapter, status: state.exStatus[e.id] || '' }))
  ], [bank, state]);

  const normQ = search.trim().toLowerCase();
  const filtered = useMemo(() => allItems.filter((it) => {
    if (tab === 'starred' && !state.starred.includes(it.id)) return false;
    if (tab === 'review' && it.status !== 'stuck' && it.status !== 'review') return false;
    if (pillarFilter !== 'all' && it.pillar !== pillarFilter) return false;
    if (chapterFilter !== 'all' && it.chapter !== chapterFilter) return false;
    if (normQ && !`${it.id} ${it.title} ${it.statement}`.toLowerCase().includes(normQ)) return false;
    return true;
  }), [allItems, tab, state.starred, pillarFilter, chapterFilter, normQ]);

  const progressive = useProgressiveList(filtered, 15, 15, `${tab}:${pillarFilter}:${chapterFilter}:${normQ}`);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const setStatus = (it: ReviewEntry, val: string) => {
    if (!onUpdateState) return;
    onUpdateState((p) => {
      if (it.pillar === 'concepts') return { ...p, conceptStatus: { ...p.conceptStatus, [it.id]: val } };
      if (it.pillar === 'algorithms') return { ...p, algoStatus: { ...p.algoStatus, [it.id]: val } };
      if (it.pillar === 'examples') return { ...p, exampleStatus: { ...p.exampleStatus, [it.id]: val } };
      return { ...p, exStatus: { ...p.exStatus, [it.id]: val } };
    });
  };

  const toggleStar = (id: string) => {
    if (!onUpdateState) return;
    onUpdateState((p) => {
      const has = p.starred.includes(id);
      return { ...p, starred: has ? p.starred.filter((x) => x !== id) : [...p.starred, id] };
    });
  };

  const chapterOpts = subject?.topics.map((t) => ({
    num: parseInt(String(t.id).replace(/\D/g, ''), 10) || 1,
    label: t.code
  })) || [];

  const reviewCount = allItems.filter((i) => i.status === 'stuck' || i.status === 'review').length;

  return (
    <div id="essayReviewRoot" className="panel mp-view-root">
      <div className="panel-header wrap-gap">
        <h2>Kho Ôn tập Cá nhân</h2>
        <div className="segmented" role="group">
          <button type="button" className={`seg-btn${tab === 'review' ? ' active' : ''}`} onClick={() => setTab('review')}>
            Cần ôn / Kẹt ({reviewCount})
          </button>
          <button type="button" className={`seg-btn${tab === 'starred' ? ' active' : ''}`} onClick={() => setTab('starred')}>
            Đánh dấu sao ({state.starred.length})
          </button>
        </div>
      </div>

      <div className="review-toolbar">
        <div className="review-filter-field">
          <select value={pillarFilter} onChange={(e) => setPillarFilter(e.target.value as PillarId | 'all')}>
            <option value="all">Tất cả 5 Trụ cột</option>
            <option value="concepts">Khái niệm &amp; Định lí</option>
            <option value="algorithms">Thuật toán</option>
            <option value="examples">Ví dụ &amp; Phản ví dụ</option>
            <option value="calc">Bài tập Tính toán</option>
            <option value="proof">Bài tập Chứng minh</option>
          </select>
        </div>
        {chapterOpts.length > 0 ? (
          <div className="review-filter-field">
            <select value={String(chapterFilter)} onChange={(e) => setChapterFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}>
              <option value="all">Tất cả Chương</option>
              {chapterOpts.map((c) => <option key={c.num} value={c.num}>{c.label}</option>)}
            </select>
          </div>
        ) : null}
        <div className="review-search-field">
          <input
            type="search"
            className="text-input"
            placeholder="Tìm theo từ khóa hoặc mã bài..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {!filtered.length ? (
        <div className="empty-state-box mt-16">
          <p className="muted">
            {normQ || pillarFilter !== 'all' || chapterFilter !== 'all'
              ? 'Không có mục nào khớp bộ lọc.'
              : 'Chưa có mục nào trong danh sách này.'}
          </p>
          {(normQ || pillarFilter !== 'all' || chapterFilter !== 'all') ? (
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setPillarFilter('all'); setChapterFilter('all'); setSearch(''); }}>
              Xóa bộ lọc
            </button>
          ) : (onOpenItem ? (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenItem('concepts', 'all' as unknown as number)}>
              Mở 5 Trụ cột →
            </button>
          ) : null)}
        </div>
      ) : (
        <>
          <div className="review-meta-count muted">Đang hiển thị {progressive.visibleCount} / {progressive.totalCount} mục</div>
          <div className="review-cards-list">
            {progressive.visibleItems.map((it) => {
              const isOpen = expandedIds.has(it.id);
              const isStar = state.starred.includes(it.id);
              return (
                <article key={it.id} className="panel mp-card">
                  <div className="q-meta-row">
                    <div className="q-meta-left">
                      <span className="pill pill-neutral">Ch.{it.chapter} · {it.pillarLabel} · {it.id}</span>
                    </div>
                    <div className="q-meta-right">
                      {onUpdateState ? (
                        <button type="button" className="q-icon-btn q-star-btn" aria-pressed={isStar} aria-label={isStar ? 'Bỏ sao' : 'Gắn sao'} onClick={() => toggleStar(it.id)}>
                          {isStar ? '★' : '☆'}
                        </button>
                      ) : null}
                      {onOpenItem ? (
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => onOpenItem(it.pillar, it.chapter)}>
                          Mở →
                        </button>
                      ) : null}
                    </div>
                  </div>
                  <h3 className="mp-card-title"><MathText text={it.title} inline /></h3>
                  <div className="mp-card-actions">
                    <button type="button" className="btn btn-secondary btn-sm" aria-expanded={isOpen} onClick={() => toggleExpand(it.id)}>
                      {isOpen ? 'Ẩn đề & lời giải' : 'Xem đề & lời giải'}
                    </button>
                    {onUpdateState ? (
                      <div className="segmented" role="group">
                        {(it.pillar === 'calc' || it.pillar === 'proof' ? ['stuck', 'review', 'mastered'] : ['review', 'mastered']).map((val) => (
                          <button
                            key={val}
                            type="button"
                            className={`seg-btn${it.status === val ? ' active' : ''}`}
                            onClick={() => setStatus(it, val)}
                          >
                            {val === 'stuck' ? 'Kẹt' : (val === 'review' ? 'Cần ôn' : 'Vững')}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  {isOpen ? (
                    <div className="mp-solution-panel">
                      <div className="mp-ex-statement"><MathText text={it.statement} /></div>
                      {it.solution ? (
                        <div className="mp-sol-step">
                          <strong className="mp-callout-title">Gợi ý / Lời giải</strong>
                          <MathText text={it.solution} />
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
          {progressive.hasMore ? (
            <div className="progressive-load-more" ref={progressive.sentinelRef}>
              <button type="button" className="btn btn-secondary" onClick={progressive.loadMore}>
                Tải thêm ({progressive.totalCount - progressive.visibleCount} mục còn lại)
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
};
