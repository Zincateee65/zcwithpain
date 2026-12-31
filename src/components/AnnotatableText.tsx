/* ==========================================================================
   Zincate AnnotatableText — React Floating Highlight & Underline Engine
   - Zero document.execCommand, zero raw DOM mutation
   - 100% KaTeX-safe (never splits .katex / .math-inline / .math-block)
   - Floating mini toolbar on desktop mouse & mobile touch-hold selection
   - Click-to-edit popover on existing annotations (recolor, swap style, delete)
   ========================================================================== */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { MathText, type MathTextProps } from './MathText';
import {
  HIGHLIGHT_COLORS,
  hasOverlapInRange,
  loadPreferredHighlightColor,
  savePreferredHighlightColor,
  type AnnotationStyle,
  type AnnotationTarget,
  type HighlightColorKey,
  type TextAnnotation
} from '../utils/annotations';

export interface AnnotatableTextProps extends Omit<MathTextProps, 'annotations' | 'onAnnotationClick'> {
  target: AnnotationTarget;
  annotations: readonly TextAnnotation[];
  enabled?: boolean;
  onAddAnnotation?: (input: Omit<TextAnnotation, 'id'>) => void;
  onUpdateAnnotation?: (id: string, patch: Partial<Pick<TextAnnotation, 'color' | 'style'>>) => void;
  onRemoveAnnotation?: (id: string) => void;
  onRemoveInRange?: (target: AnnotationTarget, start: number, end: number) => void;
}

interface SelectionPopoverState {
  kind: 'selection';
  start: number;
  end: number;
  hasOverlap: boolean;
  top: number;
  left: number;
  placement: 'above' | 'below';
}

interface EditPopoverState {
  kind: 'edit';
  annotation: TextAnnotation;
  top: number;
  left: number;
  placement: 'above' | 'below';
}

type PopoverState = SelectionPopoverState | EditPopoverState | null;

const IGNORE_SELECTOR = '.math-inline, .math-block, .katex, [data-ann-ignore="true"]';

function isIgnoredTextNode(node: Node, root: HTMLElement): boolean {
  let cur: Node | null = node.parentNode;
  while (cur && cur !== root) {
    if (cur.nodeType === Node.ELEMENT_NODE) {
      const el = cur as HTMLElement;
      if (el.matches(IGNORE_SELECTOR)) return true;
    }
    cur = cur.parentNode;
  }
  return false;
}

function computeSelectionInContainer(
  containerEl: HTMLElement
): { start: number; end: number; rect: DOMRect } | null {
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;

  const range = sel.getRangeAt(0);
  if (!containerEl.contains(range.commonAncestorContainer)) return null;

  const walker = document.createTreeWalker(containerEl, NodeFilter.SHOW_TEXT);
  let acc = 0;
  let selStart = Number.POSITIVE_INFINITY;
  let selEnd = -1;
  const nodeRange = document.createRange();

  let current = walker.nextNode();
  while (current) {
    if (!isIgnoredTextNode(current, containerEl)) {
      const text = current.nodeValue || '';
      const len = text.length;
      if (len > 0) {
        nodeRange.selectNodeContents(current);
        // Check intersection with selection range
        const startsAfterNode = range.compareBoundaryPoints(Range.END_TO_START, nodeRange) >= 0;
        const endsBeforeNode = range.compareBoundaryPoints(Range.START_TO_END, nodeRange) <= 0;

        if (!startsAfterNode && !endsBeforeNode) {
          const localStart = range.startContainer === current ? range.startOffset : 0;
          const localEnd = range.endContainer === current ? range.endOffset : len;
          if (localEnd > localStart) {
            if (acc + localStart < selStart) selStart = acc + localStart;
            if (acc + localEnd > selEnd) selEnd = acc + localEnd;
          }
        }
        acc += len;
      }
    }
    current = walker.nextNode();
  }

  if (!Number.isFinite(selStart) || selEnd <= selStart) return null;

  const rect = range.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return null;
  return { start: selStart, end: selEnd, rect };
}

function computePopoverCoords(rect: DOMRect): { top: number; left: number; placement: 'above' | 'below' } {
  const margin = 12;
  const centerX = rect.left + rect.width / 2;
  const clampedX = Math.max(132, Math.min(window.innerWidth - 132, centerX));
  const preferAbove = rect.top > 96;
  return {
    left: clampedX,
    top: preferAbove ? Math.max(margin, rect.top - 10) : Math.min(window.innerHeight - margin, rect.bottom + 10),
    placement: preferAbove ? 'above' : 'below'
  };
}

export const AnnotatableText: React.FC<AnnotatableTextProps> = ({
  target,
  annotations,
  enabled = true,
  onAddAnnotation,
  onUpdateAnnotation,
  onRemoveAnnotation,
  onRemoveInRange,
  text,
  className,
  ...mathProps
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const [popover, setPopover] = useState<PopoverState>(null);
  const [preferredColor, setPreferredColor] = useState<HighlightColorKey>(() => loadPreferredHighlightColor());

  const targetAnnotations = useMemo(
    () => annotations.filter((a) => a.target === target),
    [annotations, target]
  );

  // Sync preferred color across multiple AnnotatableText instances in same page
  useEffect(() => {
    const onPrefSync = (e: Event) => {
      const detail = (e as CustomEvent<HighlightColorKey>).detail;
      if (detail) setPreferredColor(detail);
    };
    window.addEventListener('zincate:hl-color-change', onPrefSync);
    return () => window.removeEventListener('zincate:hl-color-change', onPrefSync);
  }, []);

  const updatePreferredColor = useCallback((color: HighlightColorKey) => {
    setPreferredColor(color);
    savePreferredHighlightColor(color);
    window.dispatchEvent(new CustomEvent('zincate:hl-color-change', { detail: color }));
  }, []);

  // Close popover if text changes (switching questions)
  useEffect(() => {
    setPopover(null);
  }, [text]);

  const inspectSelection = useCallback(() => {
    if (!enabled || !onAddAnnotation) return;
    const el = containerRef.current;
    if (!el) return;
    const computed = computeSelectionInContainer(el);
    if (!computed) {
      setPopover((prev) => (prev?.kind === 'selection' ? null : prev));
      return;
    }
    const coords = computePopoverCoords(computed.rect);
    const overlap = hasOverlapInRange(targetAnnotations, target, computed.start, computed.end);
    setPopover({
      kind: 'selection',
      start: computed.start,
      end: computed.end,
      hasOverlap: overlap,
      ...coords
    });
  }, [enabled, onAddAnnotation, target, targetAnnotations]);

  // Debounced selectionchange listener (crucial for mobile touch-hold selection handles)
  useEffect(() => {
    if (!enabled || !onAddAnnotation) return;
    let timer: number | null = null;
    const onSelChange = () => {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        inspectSelection();
      }, 150);
    };
    document.addEventListener('selectionchange', onSelChange);
    return () => {
      if (timer !== null) window.clearTimeout(timer);
      document.removeEventListener('selectionchange', onSelChange);
    };
  }, [enabled, inspectSelection, onAddAnnotation]);

  // Dismiss popover on outside click, Escape, or scroll
  useEffect(() => {
    if (!popover) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      const targetNode = e.target as Node | null;
      if (popoverRef.current && targetNode && popoverRef.current.contains(targetNode)) return;
      if (popover.kind === 'edit') {
        setPopover(null);
      } else if (containerRef.current && targetNode && !containerRef.current.contains(targetNode)) {
        setPopover(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopover(null);
    };
    const onScroll = () => setPopover(null);

    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown, { passive: true });
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [popover]);

  const handleAnnotationClick = useCallback((ann: TextAnnotation, anchorEl: HTMLElement) => {
    if (!enabled) return;
    const rect = anchorEl.getBoundingClientRect();
    const coords = computePopoverCoords(rect);
    setPopover({
      kind: 'edit',
      annotation: ann,
      ...coords
    });
  }, [enabled]);

  const clearBrowserSelection = () => {
    try {
      window.getSelection()?.removeAllRanges();
    } catch {
      // ignore
    }
  };

  const applySelectionStyle = (style: AnnotationStyle, colorOverride?: HighlightColorKey) => {
    if (!popover || popover.kind !== 'selection' || !onAddAnnotation) return;
    const color = colorOverride || preferredColor;
    onAddAnnotation({
      target,
      start: popover.start,
      end: popover.end,
      style,
      color
    });
    clearBrowserSelection();
    setPopover(null);
  };

  const removeSelectionOverlap = () => {
    if (!popover || popover.kind !== 'selection' || !onRemoveInRange) return;
    onRemoveInRange(target, popover.start, popover.end);
    clearBrowserSelection();
    setPopover(null);
  };

  const renderPopover = () => {
    if (!popover || typeof document === 'undefined') return null;

    const stylePos: React.CSSProperties = {
      left: `${popover.left}px`,
      top: `${popover.top}px`
    };

    const content = popover.kind === 'selection' ? (
      <div
        ref={popoverRef}
        className={`ann-popover is-${popover.placement}`}
        style={stylePos}
        role="toolbar"
        aria-label="Công cụ đánh dấu văn bản"
        onMouseDown={(e) => e.preventDefault()}
      >
        <div className="ann-popover-actions">
          <button
            type="button"
            className={`ann-tool-btn is-hl-btn color-${preferredColor}`}
            onClick={() => applySelectionStyle('highlight')}
            title="Highlight đoạn đã chọn"
          >
            <span className={`ann-tool-swatch color-${preferredColor}`} aria-hidden="true" />
            <span>Highlight</span>
          </button>
          <button
            type="button"
            className={`ann-tool-btn is-ul-btn color-${preferredColor}`}
            onClick={() => applySelectionStyle('underline')}
            title="Gạch chân đoạn đã chọn"
          >
            <span className={`ann-u-glyph color-${preferredColor}`} aria-hidden="true">U</span>
            <span>Gạch chân</span>
          </button>
          {popover.hasOverlap && onRemoveInRange ? (
            <button
              type="button"
              className="ann-tool-btn is-danger"
              onClick={removeSelectionOverlap}
              title="Xóa đánh dấu trong vùng chọn"
            >
              <span>Xóa</span>
            </button>
          ) : null}
        </div>
        <div className="ann-color-strip" role="radiogroup" aria-label="Chọn màu đánh dấu">
          {HIGHLIGHT_COLORS.map((c) => {
            const isAct = preferredColor === c.key;
            return (
              <button
                key={c.key}
                type="button"
                role="radio"
                aria-checked={isAct}
                aria-label={c.label}
                title={c.label}
                className={`ann-color-dot color-${c.key}${isAct ? ' is-active' : ''}`}
                onClick={() => updatePreferredColor(c.key)}
              >
                {c.key === 'theme' ? <span className="ann-theme-sparkle" aria-hidden="true">✦</span> : null}
              </button>
            );
          })}
        </div>
      </div>
    ) : (
      <div
        ref={popoverRef}
        className={`ann-popover is-edit is-${popover.placement}`}
        style={stylePos}
        role="toolbar"
        aria-label="Chỉnh sửa đánh dấu"
        onMouseDown={(e) => e.preventDefault()}
      >
        <div className="ann-color-strip" role="radiogroup" aria-label="Đổi màu đánh dấu">
          {HIGHLIGHT_COLORS.map((c) => {
            const isAct = popover.annotation.color === c.key;
            return (
              <button
                key={c.key}
                type="button"
                role="radio"
                aria-checked={isAct}
                aria-label={`Đổi sang màu ${c.label}`}
                title={c.label}
                className={`ann-color-dot color-${c.key}${isAct ? ' is-active' : ''}`}
                onClick={() => {
                  updatePreferredColor(c.key);
                  onUpdateAnnotation?.(popover.annotation.id, { color: c.key });
                  setPopover((prev) =>
                    prev && prev.kind === 'edit'
                      ? { ...prev, annotation: { ...prev.annotation, color: c.key } }
                      : prev
                  );
                }}
              >
                {c.key === 'theme' ? <span className="ann-theme-sparkle" aria-hidden="true">✦</span> : null}
              </button>
            );
          })}
        </div>
        <div className="ann-popover-actions">
          <button
            type="button"
            className="ann-tool-btn"
            onClick={() => {
              const nextStyle: AnnotationStyle = popover.annotation.style === 'highlight' ? 'underline' : 'highlight';
              onUpdateAnnotation?.(popover.annotation.id, { style: nextStyle });
              setPopover((prev) =>
                prev && prev.kind === 'edit'
                  ? { ...prev, annotation: { ...prev.annotation, style: nextStyle } }
                  : prev
              );
            }}
          >
            {popover.annotation.style === 'highlight' ? '↔ Gạch chân' : '↔ Highlight'}
          </button>
          <button
            type="button"
            className="ann-tool-btn is-danger"
            onClick={() => {
              onRemoveAnnotation?.(popover.annotation.id);
              setPopover(null);
            }}
          >
            Xóa
          </button>
        </div>
      </div>
    );

    return ReactDOM.createPortal(content, document.body);
  };

  return (
    <div
      ref={containerRef}
      className={`annotatable-text${className ? ` ${className}` : ''}`}
      data-ann-target={target}
      onMouseUp={() => {
        if (enabled && onAddAnnotation) {
          window.setTimeout(inspectSelection, 10);
        }
      }}
      onTouchEnd={() => {
        if (enabled && onAddAnnotation) {
          window.setTimeout(inspectSelection, 180);
        }
      }}
    >
      <MathText
        {...mathProps}
        text={text}
        annotations={targetAnnotations}
        onAnnotationClick={enabled ? handleAnnotationClick : undefined}
      />
      {renderPopover()}
    </div>
  );
};
