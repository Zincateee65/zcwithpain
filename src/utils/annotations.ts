/* ==========================================================================
   Zincate Text Annotations — Pure Data Model & Non-Overlapping Range Logic
   Supports theme-adaptive + 4 personal highlight colors, 2.5px underlines,
   and full-question zones (context, prompt, option-0..3, tf-0..3, task-*).
   ========================================================================== */

export type HighlightColorKey = 'theme' | 'amber' | 'mint' | 'sky' | 'rose';
export type AnnotationStyle = 'highlight' | 'underline';
export type AnnotationTarget = string;
export type BrushTool = 'none' | 'highlight' | 'underline';

export interface TextAnnotation {
  id: string;
  target: AnnotationTarget;
  start: number;
  end: number;
  style: AnnotationStyle;
  color: HighlightColorKey;
}

export const HIGHLIGHT_COLORS: ReadonlyArray<{
  key: HighlightColorKey;
  label: string;
}> = [
  { key: 'theme', label: 'Theo Theme' },
  { key: 'amber', label: 'Vàng hổ phách' },
  { key: 'mint', label: 'Xanh bạc hà' },
  { key: 'sky', label: 'Xanh da trời' },
  { key: 'rose', label: 'Hồng phấn' }
];

const PREF_STORAGE_KEY = 'zincate_preferred_highlight_color';
const VALID_COLORS = new Set<string>(['theme', 'amber', 'mint', 'sky', 'rose']);

let annSeq = 0;
export function createAnnotationId(): string {
  annSeq += 1;
  return `ann_${Date.now().toString(36)}_${annSeq}`;
}

export function loadPreferredHighlightColor(): HighlightColorKey {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return 'theme';
    const raw = window.localStorage.getItem(PREF_STORAGE_KEY);
    if (raw && VALID_COLORS.has(raw)) return raw as HighlightColorKey;
  } catch {
    // Ignore storage errors (private mode / restricted sandbox)
  }
  return 'theme';
}

export function savePreferredHighlightColor(color: HighlightColorKey): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(PREF_STORAGE_KEY, color);
    }
  } catch {
    // Ignore storage errors
  }
}

function normalizeAndMerge(list: TextAnnotation[]): TextAnnotation[] {
  const valid = list
    .filter((a) => a.end > a.start)
    .sort((a, b) => (a.target === b.target ? a.start - b.start : a.target.localeCompare(b.target)));

  const merged: TextAnnotation[] = [];
  for (const item of valid) {
    const prev = merged[merged.length - 1];
    if (
      prev &&
      prev.target === item.target &&
      prev.style === item.style &&
      prev.color === item.color &&
      prev.end >= item.start
    ) {
      merged[merged.length - 1] = { ...prev, end: Math.max(prev.end, item.end) };
    } else {
      merged.push(item);
    }
  }
  return merged;
}

/**
 * Adds an annotation range, cleanly splitting/trimming any overlapping ranges
 * on the same target so annotations never nest or corrupt offsets.
 */
export function addAnnotationRange(
  existing: readonly TextAnnotation[],
  input: Omit<TextAnnotation, 'id'>
): TextAnnotation[] {
  if (input.end <= input.start) return existing.slice();

  const next: TextAnnotation[] = [];
  for (const a of existing) {
    if (a.target !== input.target || a.end <= input.start || a.start >= input.end) {
      next.push(a);
      continue;
    }
    if (a.start < input.start) {
      next.push({ ...a, id: createAnnotationId(), end: input.start });
    }
    if (a.end > input.end) {
      next.push({ ...a, id: createAnnotationId(), start: input.end });
    }
  }

  next.push({
    ...input,
    id: createAnnotationId()
  });

  return normalizeAndMerge(next);
}

/**
 * Carves out (removes) any annotated segments intersecting [start, end) on target.
 */
export function removeAnnotationsInRange(
  existing: readonly TextAnnotation[],
  target: AnnotationTarget,
  start: number,
  end: number
): TextAnnotation[] {
  if (end <= start) return existing.slice();
  const next: TextAnnotation[] = [];
  for (const a of existing) {
    if (a.target !== target || a.end <= start || a.start >= end) {
      next.push(a);
      continue;
    }
    if (a.start < start) {
      next.push({ ...a, id: createAnnotationId(), end: start });
    }
    if (a.end > end) {
      next.push({ ...a, id: createAnnotationId(), start: end });
    }
  }
  return normalizeAndMerge(next);
}

export function updateAnnotationById(
  existing: readonly TextAnnotation[],
  id: string,
  patch: Partial<Pick<TextAnnotation, 'color' | 'style'>>
): TextAnnotation[] {
  const updated = existing.map((a) => (a.id === id ? { ...a, ...patch } : a));
  return normalizeAndMerge(updated);
}

export function removeAnnotationById(
  existing: readonly TextAnnotation[],
  id: string
): TextAnnotation[] {
  return existing.filter((a) => a.id !== id);
}

export function clearAnnotationsByTarget(
  existing: readonly TextAnnotation[],
  target?: AnnotationTarget
): TextAnnotation[] {
  if (!target) return [];
  return existing.filter((a) => a.target !== target);
}

export function hasOverlapInRange(
  existing: readonly TextAnnotation[],
  target: AnnotationTarget,
  start: number,
  end: number
): boolean {
  return existing.some((a) => a.target === target && a.start < end && a.end > start);
}
