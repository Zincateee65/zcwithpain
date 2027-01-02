/* ==========================================================================
   Zincate Essay Review View (Starred, Unmastered Theory & Unpracticed Q4)
   - Chapter filter & keyword search
   - Hidden-by-default answers (click to reveal)
   - Mastery buttons, star toggle, progressive loading & jump to practice
   ========================================================================== */
import React, { useMemo, useState } from 'react';
import { MathText, SafeStructuredContent } from '../../components/MathText';
import { useProgressiveList } from '../../hooks/useProgressiveList';
import type { EssayBank, EssaySubjectState } from '../../types/schema';

export interface EssayReviewViewProps {
  bank: EssayBank;
  state: EssaySubjectState;
  onUpdateState: (updater: (prev: EssaySubjectState) => EssaySubjectState) => void;
  onOpenTheory?: (chapter: number, itemId: string) => void;
  onOpenQ4?: () => void;
}

export const EssayReviewView: React.FC<EssayReviewViewProps> = ({
  bank,
  state,
  onUpdateState,
  onOpenTheory,
  onOpenQ4
}) => {
  const [tab, setTab] = useState<'unmastered' | 'starred' | 'q4'>('unmastered');
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const [search, setSearch] = useState('');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());

  const normQ = search.trim().toLowerCase();

  const theoryList = useMemo(() => {
    if (tab === 'q4') return [];
    return bank.theory.filter((q) => {
      if (tab === 'starred' && !state.starred.includes(q.id)) return false;
      if (tab === 'unmastered' && state.mastery[q.id] === 'mastered') return false;
      if (chapterFilter !== 'all' && q.chapter !== chapterFilter) return false;
      if (normQ && !`${q.id} ${q.title} ${q.body || ''}`.toLowerCase().includes(normQ)) return false;
      return true;
    });
  }, [bank.theory, tab, state.starred, state.mastery, chapterFilter, normQ]);

  const q4List = useMemo(() => {
    if (tab !== 'q4') return [];
    return bank.practical.filter((p) => {
      if (state.practicalDone[p.id]) return false;
      if (normQ && !`${p.id} ${p.title || ''} ${p.statement}`.toLowerCase().includes(normQ)) return false;
      return true;
    });
  }, [bank.practical, tab, state.practicalDone, normQ]);

  const progTheory = useProgressiveList(theoryList, 15, 15, `${tab}:${chapterFilter}:${normQ}`);
  const progQ4 = useProgressiveList(q4List, 15, 15, `${tab}:${normQ}`);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleStar = (id: string) => {
    onUpdateState((p) => {
      const has = p.starred.includes(id);
      return { ...p, starred: has ? p.starred.filter((x) => x !== id) : [...p.starred, id] };
    });
  };

  const unmasteredCount = bank.theory.filter((q) => state.mastery[q.id] !== 'mastered').length;
  const q4LeftCount = bank.practical.filter((p) => !state.practicalDone[p.id]).length;

  return (
    <div id="essayReviewRoot" className="panel essay-view-root">
      <div className="panel-header wrap-gap">
        <h2>Kho Ôn tập Tự luận</h2>
        <div className="segmented" role="group" aria-label="Chọn danh sách ôn tập">
          <button type="button" className={`seg-btn${tab === 'unmastered' ? ' active' : ''}`} onClick={() => setTab('unmastered')}>
            Chưa vững ({unmasteredCount})
          </button>
          <button type="button" className={`seg-btn${tab === 'starred' ? ' active' : ''}`} onClick={() => setTab('starred')}>
            Đánh dấu sao ({state.starred.length})
          </button>
          <button type="button" className={`seg-btn${tab === 'q4' ? ' active' : ''}`} onClick={() => setTab('q4')}>
            Câu 4 chưa luyện ({q4LeftCount})
          </button>
        </div>
      </div>

      <div className="review-toolbar">
        {tab !== 'q4' ? (
          <div className="review-filter-field">
            <label htmlFor="essayReviewCh" className="sr-only">Lọc theo Chương</label>
            <select id="essayReviewCh" value={String(chapterFilter)} onChange={(e) => setChapterFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}>
              <option value="all">Tất cả {bank.chapters.length} Chương</option>
              {bank.chapters.map((ch) => <option key={ch.id} value={ch.id}>Chương {ch.id}: {ch.title}</option>)}
            </select>
          </div>
        ) : null}
        <div className="review-search-field">
          <label htmlFor="essayReviewSearch" className="sr-only">Tìm kiếm</label>
          <input
            id="essayReviewSearch"
            type="search"
            className="text-input"
            placeholder="Tìm theo từ khóa hoặc mã câu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {tab === 'q4' ? (
        !q4List.length ? (
          <div className="empty-state-box">
            <p className="muted">{normQ ? 'Không có bài Câu 4 nào khớp từ khóa.' : 'Tuyệt vời! Bạn đã luyện xong toàn bộ bài thực hành Câu 4.'}</p>
            {normQ ? (
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSearch('')}>Xóa tìm kiếm</button>
            ) : (onOpenQ4 ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={onOpenQ4}>Mở Phòng luyện Câu 4 →</button>
            ) : null)}
          </div>
        ) : (
          <>
            <div className="review-cards-list">
              {progQ4.visibleItems.map((p) => (
                <article key={p.id} className="panel">
                  <div className="q-meta-row">
                    <span className="pill pill-neutral">{p.id.toUpperCase()}</span>
                    <div className="q-meta-right">
                      {onOpenQ4 ? (
                        <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenQ4}>Mở phòng luyện →</button>
                      ) : null}
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onUpdateState((prev) => ({
                          ...prev,
                          practicalDone: { ...prev.practicalDone, [p.id]: true }
                        }))}
                      >
                        Đánh dấu đã luyện
                      </button>
                    </div>
                  </div>
                  <strong><MathText text={p.title || p.statement} inline /></strong>
                </article>
              ))}
            </div>
            {progQ4.hasMore ? (
              <div className="progressive-load-more" ref={progQ4.sentinelRef}>
                <button type="button" className="btn btn-secondary" onClick={progQ4.loadMore}>
                  Tải thêm ({progQ4.totalCount - progQ4.visibleCount} bài còn lại)
                </button>
              </div>
            ) : null}
          </>
        )
      ) : (
        !theoryList.length ? (
          <div className="empty-state-box">
            <p className="muted">{normQ || chapterFilter !== 'all' ? 'Không có câu lý thuyết nào khớp bộ lọc.' : 'Không có mục nào trong danh sách này.'}</p>
            {(normQ || chapterFilter !== 'all') ? (
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setChapterFilter('all'); setSearch(''); }}>Xóa bộ lọc</button>
            ) : null}
          </div>
        ) : (
          <>
            <div className="review-meta-count muted">Đang hiển thị {progTheory.visibleCount} / {progTheory.totalCount} câu</div>
            <div className="review-cards-list">
              {progTheory.visibleItems.map((q) => {
                const isOpen = revealedIds.has(q.id);
                const m = state.mastery[q.id] || 'none';
                const isStar = state.starred.includes(q.id);
                return (
                  <article key={q.id} className="panel essay-main-card">
                    <div className="q-meta-row">
                      <div className="q-meta-left">
                        <span className="pill pill-neutral">Chương {q.chapter} • {q.id}</span>
                      </div>
                      <div className="q-meta-right">
                        <button type="button" className="q-icon-btn q-star-btn" aria-pressed={isStar} aria-label={isStar ? 'Bỏ sao' : 'Gắn sao'} onClick={() => toggleStar(q.id)}>
                          {isStar ? '★' : '☆'}
                        </button>
                        {onOpenTheory ? (
                          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onOpenTheory(q.chapter, q.id)}>
                            Luyện →
                          </button>
                        ) : null}
                      </div>
                    </div>
                    <strong><MathText text={q.title} inline /></strong>
                    <div className="mp-card-actions">
                      <button type="button" className="btn btn-secondary btn-sm" aria-expanded={isOpen} onClick={() => toggleReveal(q.id)}>
                        {isOpen ? 'Ẩn đáp án' : 'Hiện đáp án'}
                      </button>
                      <div className="segmented" role="group" aria-label="Đánh giá mức độ">
                        <button type="button" className={`seg-btn${m === 'none' ? ' active' : ''}`} onClick={() => onUpdateState((p) => ({ ...p, mastery: { ...p.mastery, [q.id]: 'none' } }))}>Chưa nắm</button>
                        <button type="button" className={`seg-btn${m === 'frame' ? ' active' : ''}`} onClick={() => onUpdateState((p) => ({ ...p, mastery: { ...p.mastery, [q.id]: 'frame' } }))}>Nhớ khung</button>
                        <button type="button" className={`seg-btn${m === 'mastered' ? ' active' : ''}`} onClick={() => onUpdateState((p) => ({ ...p, mastery: { ...p.mastery, [q.id]: 'mastered' } }))}>Đã vững</button>
                      </div>
                    </div>
                    {isOpen ? (
                      <div className="mp-solution-panel">
                        <SafeStructuredContent html={q.body} className="essay-structured-html" />
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
            {progTheory.hasMore ? (
              <div className="progressive-load-more" ref={progTheory.sentinelRef}>
                <button type="button" className="btn btn-secondary" onClick={progTheory.loadMore}>
                  Tải thêm ({progTheory.totalCount - progTheory.visibleCount} câu còn lại)
                </button>
              </div>
            ) : null}
          </>
        )
      )}
    </div>
  );
};
