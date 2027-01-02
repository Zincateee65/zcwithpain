/* ==========================================================================
   Zincate QuestionPaletteSidebar — Clean Practice Sidebar (Memoized)
   - Header: "Bảng câu hỏi" + isolated session timer pill + "X/N đã làm"
   - Zero 1s parent re-renders thanks to <PracticeElapsedBadge>
   ========================================================================== */
import React, { useMemo, useState } from 'react';
import { Palette, getSessionItemStatus, type PaletteFilterMode } from './Palette';
import { PracticeElapsedBadge } from './SessionTimer';
import { isItemFullyAnswered } from '../services/data-service';
import { getSessionItemKey, type ObjectiveSessionItem } from '../engines/objective/objective-logic';

export interface QuestionPaletteSidebarProps {
  items: ObjectiveSessionItem[];
  currentIndex: number;
  answers: Record<string, unknown>;
  flagged: Set<string>;
  instant: boolean;
  submitted: boolean;
  initialElapsedSec: number;
  elapsedRef: React.MutableRefObject<number>;
  timerActive: boolean;
  onPeriodicFlush?: () => void;
  onSelect: (index: number) => void;
  footerAction?: React.ReactNode;
}

export const QuestionPaletteSidebar: React.FC<QuestionPaletteSidebarProps> = React.memo(({
  items,
  currentIndex,
  answers,
  flagged,
  instant,
  submitted,
  initialElapsedSec,
  elapsedRef,
  timerActive,
  onPeriodicFlush,
  onSelect,
  footerAction
}) => {
  const [filterMode, setFilterMode] = useState<PaletteFilterMode>('all');

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let answered = 0;
    let flaggedCount = 0;

    items.forEach((it) => {
      const key = getSessionItemKey(it);
      if (isItemFullyAnswered(it, answers[key])) answered++;
      if (flagged.has(it.q.id)) flaggedCount++;

      const status = getSessionItemStatus(it, items, answers, instant, submitted);
      if (status === 'correct') correct++;
      else if (status === 'wrong' || status === 'partial') wrong++;
    });

    const total = items.length;
    const remaining = Math.max(0, total - answered);
    const pct = total ? Math.round((answered / total) * 100) : 0;
    return { total, answered, correct, wrong, remaining, flaggedCount, pct };
  }, [items, answers, flagged, instant, submitted]);

  return (
    <aside className="quiz-sidebar" aria-label="Bảng câu hỏi luyện tập">
      <div className="panel sticky-sidebar qps-panel">
        <div className="qps-header">
          <div className="qps-header-top">
            <h3 className="qps-title">Bảng câu hỏi</h3>
            <div className="qps-header-meta">
              <PracticeElapsedBadge
                initialSec={initialElapsedSec}
                elapsedRef={elapsedRef}
                active={timerActive}
                onPeriodicFlush={onPeriodicFlush}
              />
              <span className="qps-done-count">{stats.answered}/{stats.total} đã làm</span>
            </div>
          </div>
          <div
            className="qps-progress-track"
            role="progressbar"
            aria-label="Tiến độ phiên học"
            aria-valuemin={0}
            aria-valuemax={stats.total}
            aria-valuenow={stats.answered}
          >
            <div className="qps-progress-fill" style={{ width: `${stats.pct}%` }} />
          </div>
        </div>

        <div className="qps-scorecards" aria-label="Thống kê nhanh phiên học">
          <div className="qps-scorecard is-correct">
            <strong className="qps-score-val">{stats.correct}</strong>
            <span className="qps-score-lbl">Đúng</span>
          </div>
          <div className="qps-scorecard is-wrong">
            <strong className="qps-score-val">{stats.wrong}</strong>
            <span className="qps-score-lbl">Sai</span>
          </div>
          <div className="qps-scorecard is-remaining">
            <strong className="qps-score-val">{stats.remaining}</strong>
            <span className="qps-score-lbl">Còn lại</span>
          </div>
        </div>

        <div className="qps-filter-bar" role="tablist" aria-label="Lọc nhanh câu hỏi">
          <button
            type="button"
            role="tab"
            aria-selected={filterMode === 'all'}
            className={`qps-filter-btn${filterMode === 'all' ? ' is-active' : ''}`}
            onClick={() => setFilterMode('all')}
          >
            Tất cả
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filterMode === 'wrong'}
            className={`qps-filter-btn${filterMode === 'wrong' ? ' is-active' : ''}`}
            onClick={() => setFilterMode('wrong')}
          >
            Sai ({stats.wrong})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filterMode === 'flagged'}
            className={`qps-filter-btn${filterMode === 'flagged' ? ' is-active' : ''}`}
            onClick={() => setFilterMode('flagged')}
          >
            Gắn cờ{stats.flaggedCount > 0 ? ` (${stats.flaggedCount})` : ''}
          </button>
        </div>

        <Palette
          items={items}
          currentIndex={currentIndex}
          answers={answers}
          flagged={flagged}
          instant={instant}
          submitted={submitted}
          filterMode={filterMode}
          onSelect={onSelect}
        />

        <div className="qps-legend" aria-label="Chú thích trạng thái câu hỏi">
          <span className="qps-legend-item">
            <i className="dot" aria-hidden="true" />
            Chưa làm
          </span>
          <span className="qps-legend-item">
            <i className="dot dot-correct" aria-hidden="true" />
            Đúng
          </span>
          <span className="qps-legend-item">
            <i className="dot dot-wrong" aria-hidden="true" />
            Sai
          </span>
          <span className="qps-legend-item">
            <i className="dot dot-flag" aria-hidden="true" />
            Gắn cờ
          </span>
        </div>

        {footerAction}
      </div>
    </aside>
  );
});
QuestionPaletteSidebar.displayName = 'QuestionPaletteSidebar';
