/* ==========================================================================
   Zincate Reusable Question Palette Component
   Supports 5-column grids, 1-click filtering (all/wrong/flagged), and
   multi-part exam section headers.
   ========================================================================== */
import React from 'react';
import {
  getItemAnsweredCommandCount,
  getItemCommandCount,
  getItemCorrectCommandCount,
  isClusterComplete,
  isClusterRevealed,
  isItemFullyAnswered,
  isPassageItem,
  isTrueFalseItem,
  isTrueFalseRevealed
} from '../services/data-service';
import { getSessionItemKey, type ObjectiveSessionItem } from '../engines/objective/objective-logic';

export type PaletteFilterMode = 'all' | 'wrong' | 'flagged';

export interface PaletteSection {
  title: string;
  start: number;
  end: number;
  points?: number;
}

export interface PaletteProps {
  id?: string;
  items: ObjectiveSessionItem[];
  currentIndex: number;
  answers: Record<string, unknown>;
  flagged: Set<string>;
  instant: boolean;
  submitted: boolean;
  isExamGrid?: boolean;
  filterMode?: PaletteFilterMode;
  sections?: PaletteSection[] | null;
  onSelect: (index: number) => void;
}

export type ItemVisualStatus = 'unanswered' | 'answered' | 'partial' | 'correct' | 'wrong';

export function getSessionItemStatus(
  item: ObjectiveSessionItem,
  items: ObjectiveSessionItem[],
  answers: Record<string, unknown>,
  instant: boolean,
  submitted: boolean
): ItemVisualStatus {
  const key = getSessionItemKey(item);
  const ans = answers[key];
  const tf = isTrueFalseItem(item);
  const passage = isPassageItem(item);

  const isRevealed = submitted || (
    instant && (
      tf
        ? isTrueFalseRevealed(item, ans, instant, submitted)
        : (passage ? isClusterRevealed(items, item, answers, instant, submitted) : typeof ans === 'number')
    )
  );

  if (isRevealed) {
    const cmdCount = getItemCommandCount(item);
    const correctCmds = getItemCorrectCommandCount(item, ans);
    if (correctCmds === cmdCount && cmdCount > 0) return 'correct';
    if (correctCmds > 0) return 'partial';
    return 'wrong';
  }

  const full = isItemFullyAnswered(item, ans);
  const partial = getItemAnsweredCommandCount(item, ans) > 0 && !full;
  if (full || (passage && isClusterComplete(items, item.q.clusterId || '', answers))) {
    return 'answered';
  }
  if (partial) return 'partial';
  return 'unanswered';
}

function getButtonMeta(
  item: ObjectiveSessionItem,
  index: number,
  currentIndex: number,
  items: ObjectiveSessionItem[],
  answers: Record<string, unknown>,
  flagged: Set<string>,
  instant: boolean,
  submitted: boolean
): { cls: string; aria: string; status: ItemVisualStatus; isFlagged: boolean } {
  const isCurrent = index === currentIndex;
  const isFlagged = flagged.has(item.q.id);
  const status = getSessionItemStatus(item, items, answers, instant, submitted);
  const classes = ['pal-btn'];
  const statusParts: string[] = [];

  if (isCurrent) {
    classes.push('current');
    statusParts.push('đang xem');
  }

  if (status === 'correct') {
    classes.push('correct');
    statusParts.push('đúng');
  } else if (status === 'partial') {
    classes.push('partial');
    statusParts.push('đúng một phần');
  } else if (status === 'wrong') {
    classes.push('wrong');
    const ans = answers[getSessionItemKey(item)];
    statusParts.push(getItemAnsweredCommandCount(item, ans) > 0 ? 'sai' : 'bỏ trống');
  } else if (status === 'answered') {
    classes.push('answered');
    statusParts.push('đã chọn');
  } else {
    statusParts.push('chưa làm');
  }

  if (isFlagged) {
    classes.push('flagged');
    statusParts.push('gắn cờ');
  }
  if (item.isRequeued) {
    classes.push('is-requeued');
    statusParts.push('nhắc lại');
  }

  return {
    cls: classes.join(' '),
    aria: `Câu ${index + 1}: ${statusParts.join(', ')}`,
    status,
    isFlagged
  };
}

export const Palette: React.FC<PaletteProps> = React.memo(({
  id,
  items,
  currentIndex,
  answers,
  flagged,
  instant,
  submitted,
  isExamGrid = false,
  filterMode = 'all',
  sections = null,
  onSelect
}) => {
  const gridCls = `palette-grid${isExamGrid ? ' exam-palette' : ''}`;

  const renderSlice = (start: number, end: number) => {
    const entries = items
      .slice(start, end)
      .map((item, offset) => {
        const idx = start + offset;
        const meta = getButtonMeta(item, idx, currentIndex, items, answers, flagged, instant, submitted);
        return { item, idx, ...meta };
      })
      .filter((entry) => {
        if (filterMode === 'wrong') return entry.status === 'wrong' || entry.status === 'partial';
        if (filterMode === 'flagged') return entry.isFlagged;
        return true;
      });

    if (!entries.length) {
      return (
        <div className="palette-empty-state">
          {filterMode === 'wrong'
            ? 'Chưa có câu làm sai nào.'
            : 'Chưa có câu gắn cờ nào.'}
        </div>
      );
    }

    return (
      <div className={gridCls}>
        {entries.map(({ item, idx, cls, aria, isFlagged }) => (
          <button
            key={`${getSessionItemKey(item)}-${idx}`}
            type="button"
            className={cls}
            aria-label={aria}
            aria-current={idx === currentIndex ? 'true' : undefined}
            title={aria}
            onClick={() => onSelect(idx)}
          >
            <span>{idx + 1}</span>
            {isFlagged ? <span className="pal-flag-dot" aria-hidden="true" /> : null}
          </button>
        ))}
      </div>
    );
  };

  if (sections && sections.length > 1) {
    return (
      <div className="palette-container" id={id}>
        {sections.map((sec, si) => {
          const alreadyHasPts = /\d+[.,]?\d*\s*đ(?:\)|$|\s|•)/i.test(sec.title);
          return (
            <div key={si} className="palette-section">
              <div className="palette-section-title">
                <span>{sec.title}</span>
                {typeof sec.points === 'number' && !alreadyHasPts ? (
                  <span className="palette-section-pts">{sec.points.toFixed(1).replace('.', ',')}đ</span>
                ) : null}
              </div>
              {renderSlice(sec.start, sec.end)}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="palette-container" id={id}>
      {renderSlice(0, items.length)}
    </div>
  );
});
Palette.displayName = 'Palette';
