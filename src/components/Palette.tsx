/* ==========================================================================
   Zincate Reusable Question Palette Component
   Supports flat grids and multi-part exam section headers.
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
import type { ObjectiveSessionItem } from '../engines/objective/objective-logic';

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
  sections?: PaletteSection[] | null;
  onSelect: (index: number) => void;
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
): { cls: string; aria: string } {
  const isCurrent = index === currentIndex;
  const ans = answers[item.q.id];
  const isFlagged = flagged.has(item.q.id);
  const classes = ['pal-btn'];
  const statusParts: string[] = [];

  if (isCurrent) {
    classes.push('current');
    statusParts.push('đang xem');
  }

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
    if (correctCmds === cmdCount && cmdCount > 0) {
      classes.push('correct');
      statusParts.push('đúng');
    } else if (correctCmds > 0) {
      classes.push('partial');
      statusParts.push(`đúng ${correctCmds}/${cmdCount}`);
    } else {
      classes.push('wrong');
      statusParts.push(getItemAnsweredCommandCount(item, ans) > 0 ? 'sai' : 'bỏ trống');
    }
  } else {
    const full = isItemFullyAnswered(item, ans);
    const partial = getItemAnsweredCommandCount(item, ans) > 0 && !full;
    if (full || (passage && isClusterComplete(items, item.q.clusterId || '', answers))) {
      classes.push('answered');
      statusParts.push('đã chọn');
    } else if (partial) {
      classes.push('partial');
      statusParts.push('đang chọn dở');
    } else {
      statusParts.push('chưa làm');
    }
  }

  if (isFlagged) {
    classes.push('flagged');
    statusParts.push('gắn cờ');
  }

  return {
    cls: classes.join(' '),
    aria: `Câu ${index + 1}: ${statusParts.join(', ')}`
  };
}

export const Palette: React.FC<PaletteProps> = ({
  id,
  items,
  currentIndex,
  answers,
  flagged,
  instant,
  submitted,
  isExamGrid = false,
  sections = null,
  onSelect
}) => {
  const gridCls = `palette-grid${isExamGrid ? ' exam-palette' : ''}`;

  const renderSlice = (start: number, end: number) => (
    <div className={gridCls}>
      {items.slice(start, end).map((item, offset) => {
        const idx = start + offset;
        const { cls, aria } = getButtonMeta(item, idx, currentIndex, items, answers, flagged, instant, submitted);
        return (
          <button
            key={`${item.q.id}-${idx}`}
            type="button"
            className={cls}
            aria-label={aria}
            aria-current={idx === currentIndex ? 'true' : undefined}
            onClick={() => onSelect(idx)}
          >
            {idx + 1}
          </button>
        );
      })}
    </div>
  );

  if (sections && sections.length > 1) {
    return (
      <div className="palette-container" id={id}>
        {sections.map((sec, si) => (
          <div key={si} className="palette-section">
            <div className="palette-section-title">
              <span>{sec.title}</span>
              {typeof sec.points === 'number' ? <span className="palette-section-pts">{sec.points.toFixed(1).replace('.', ',')}đ</span> : null}
            </div>
            {renderSlice(sec.start, sec.end)}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="palette-container" id={id}>
      {renderSlice(0, items.length)}
    </div>
  );
};
