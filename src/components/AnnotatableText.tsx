/* ==========================================================================
   Zincate AnnotatableText — React Floating Highlight & Underline Engine
   - Zero document.execCommand, zero raw DOM mutation
   - 100% KaTeX-safe & Table-safe (walks Text nodes inside data-annotate-zone)
   - Quick Brush Mode (mouseup/touchend auto-applies & clears selection to dodge Edge Mini Menu)
   - Compact 1-row Floating Popover positioned BELOW selection by default (dodging Edge Mini Menu)
   - Keyboard shortcuts H (Highlight) & U (Underline) while text is selected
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
  type BrushTool,
  type HighlightColorKey,
  type TextAnnotation
} from '../utils/annotations';

export interface AnnotatableTextProps extends Omit<MathTextProps, 'annotations' | 'onAnnotationClick'> {
  target: AnnotationTarget;
  annotations: readonly TextAnnotation[];
  enabled?: boolean;
  brushTool?: BrushTool;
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

const IGNORE_SELECTOR = '.math-inline, .math-block, .katex, [data-ann-ignore="true"], [data-no-annotate="true"]';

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

/**
 * Defaults to BELOW the selection (rect.bottom + 10px) to completely avoid
 * Microsoft Edge Mini Menu (which always appears above selected text).
 * Flips above ONLY when near the bottom edge of the viewport (< 72px remaining).
 */
function computePopoverCoords(rect: DOMRect): { top: number; left: number; placement: 'above' | 'below' } {
  const margin = 12;
  const centerX = rect.left + rect.width / 2;
  const clampedX = Math.max(150, Math.min(window.innerWidth - 150, centerX));
  const spaceBelow = window.innerHeight - rect.bottom;
  const preferBelow = spaceBelow >= 72;
  return {
    left: clampedX,
    top: preferBelow
      ? Math.min(window.innerHeight - margin, rect.bottom + 10)
      : Math.max(margin, rect.top - 10),
    placement: preferBelow ? 'below' : 'above'
  };
}

const TrashIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const HighlighterIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 11l-6 6v3h9l3-3" />
    <path d="M22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4" />
  </svg>
);

export const AnnotatableText: React.FC<AnnotatableTextProps> = ({
  target,
  annotations,
  enabled = true,
  brushTool = 'none',
  onAddAnnotation,
  onUpdateAnnotation,
  onRemoveAnnotation,
  onRemoveInRange,
  text,
  className,
  inline = false,
  ...mathProps
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const [popover, setPopover] = useState<PopoverState>(null);
  const [preferredColor, setPreferredColor] = useState<HighlightColorKey>(() => loadPreferredHighlightColor());

  const targetAnnotations = useMemo(
    () => annotations.filter((a) => a.target === target),
    [annotations, target]
  );

  // Sync preferred color across all AnnotatableText & QuestionCard header instances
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

  // Close popover if text changes or brush mode activates
  useEffect(() => {
    setPopover(null);
  }, [text, brushTool]);

  const clearBrowserSelection = useCallback(() => {
    try {
      window.getSelection()?.removeAllRanges();
    } catch {
      // ignore
    }
  }, []);

  const applyImmediateBrush = useCallback((): boolean => {
    if (!enabled || !onAddAnnotation || brushTool === 'none') return false;
    const el = containerRef.current;
    if (!el) return false;
    const computed = computeSelectionInContainer(el);
    if (!computed) return false;

    onAddAnnotation({
      target,
      start: computed.start,
      end: computed.end,
      style: brushTool,
      color: preferredColor
    });
    clearBrowserSelection();
    setPopover(null);
    return true;
  }, [brushTool, clearBrowserSelection, enabled, onAddAnnotation, preferredColor, target]);

  const inspectSelection = useCallback(() => {
    if (!enabled || !onAddAnnotation) return;
    if (brushTool !== 'none') {
      // In Brush Mode, never show floating popover; apply immediately on release
      return;
    }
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
  }, [brushTool, enabled, onAddAnnotation, target, targetAnnotations]);

  // Debounced selectionchange listener (for mobile touch-hold selection handles when brush is OFF)
  useEffect(() => {
    if (!enabled || !onAddAnnotation || brushTool !== 'none') return;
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
  }, [brushTool, enabled, inspectSelection, onAddAnnotation]);

  const applySelectionStyle = useCallback((style: AnnotationStyle, colorOverride?: HighlightColorKey) => {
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
  }, [clearBrowserSelection, onAddAnnotation, popover, preferredColor, target]);

  // Keyboard shortcuts H (Highlight) & U (Underline) while a selection popover is open
  useEffect(() => {
    if (!popover || popover.kind !== 'selection') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'h') {
        e.preventDefault();
        e.stopPropagation();
        applySelectionStyle('highlight');
      } else if (k === 'u') {
        e.preventDefault();
        e.stopPropagation();
        applySelectionStyle('underline');
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [applySelectionStyle, popover]);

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
        className={`ann-popover is-compact is-${popover.placement}`}
        style={stylePos}
        role="toolbar"
        aria-label="Công cụ đánh dấu văn bản"
        onMouseDown={(e) => e.preventDefault()}
      >
        <button
          type="button"
          className={`ann-icon-btn is-hl-btn color-${preferredColor}`}
          onClick={() => applySelectionStyle('highlight')}
          title="Highlight (Phím H)"
          aria-label="Highlight (Phím H)"
        >
          <span className={`ann-tool-swatch color-${preferredColor}`} aria-hidden="true" />
          <HighlighterIcon />
        </button>
        <button
          type="button"
          className={`ann-icon-btn is-ul-btn color-${preferredColor}`}
          onClick={() => applySelectionStyle('underline')}
          title="Gạch chân (Phím U)"
          aria-label="Gạch chân (Phím U)"
        >
          <span className={`ann-u-glyph color-${preferredColor}`} aria-hidden="true">U</span>
        </button>
        <span className="ann-sep" aria-hidden="true" />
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
        {popover.hasOverlap && onRemoveInRange ? (
          <>
            <span className="ann-sep" aria-hidden="true" />
            <button
              type="button"
              className="ann-icon-btn is-danger"
              onClick={removeSelectionOverlap}
              title="Xóa đánh dấu"
              aria-label="Xóa đánh dấu"
            >
              <TrashIcon />
            </button>
          </>
        ) : null}
      </div>
    ) : (
      <div
        ref={popoverRef}
        className={`ann-popover is-compact is-edit is-${popover.placement}`}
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
        <span className="ann-sep" aria-hidden="true" />
        <button
          type="button"
          className="ann-icon-btn"
          title={popover.annotation.style === 'highlight' ? 'Đổi sang Gạch chân' : 'Đổi sang Highlight'}
          aria-label={popover.annotation.style === 'highlight' ? 'Đổi sang Gạch chân' : 'Đổi sang Highlight'}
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
          {popover.annotation.style === 'highlight'
            ? <span className={`ann-u-glyph color-${popover.annotation.color}`} aria-hidden="true">U</span>
            : <HighlighterIcon />}
        </button>
        <button
          type="button"
          className="ann-icon-btn is-danger"
          title="Xóa đánh dấu"
          aria-label="Xóa đánh dấu"
          onClick={() => {
            onRemoveAnnotation?.(popover.annotation.id);
            setPopover(null);
          }}
        >
          <TrashIcon />
        </button>
      </div>
    );

    return ReactDOM.createPortal(content, document.body);
  };

  const handleMouseUp = () => {
    if (!enabled || !onAddAnnotation) return;
    if (brushTool !== 'none') {
      applyImmediateBrush();
      return;
    }
    window.setTimeout(inspectSelection, 10);
  };

  const handleTouchEnd = () => {
    if (!enabled || !onAddAnnotation) return;
    if (brushTool !== 'none') {
      window.setTimeout(applyImmediateBrush, 40);
      return;
    }
    window.setTimeout(inspectSelection, 180);
  };

  const wrapperClass = `annotatable-text${className ? ` ${className}` : ''}`;

  if (inline) {
    return (
      <span
        ref={(el) => { containerRef.current = el; }}
        className={wrapperClass}
        data-annotate-zone={target}
        onMouseUp={handleMouseUp}
        onTouchEnd={handleTouchEnd}
      >
        <MathText
          {...mathProps}
          inline
          text={text}
          annotations={targetAnnotations}
          onAnnotationClick={enabled ? handleAnnotationClick : undefined}
        />
        {renderPopover()}
      </span>
    );
  }

  return (
    <div
      ref={(el) => { containerRef.current = el; }}
      className={wrapperClass}
      data-annotate-zone={target}
      onMouseUp={handleMouseUp}
      onTouchEnd={handleTouchEnd}
    >
      <MathText
        {...mathProps}
        inline={false}
        text={text}
        annotations={targetAnnotations}
        onAnnotationClick={enabled ? handleAnnotationClick : undefined}
      />
      {renderPopover()}
    </div>
  );
};
