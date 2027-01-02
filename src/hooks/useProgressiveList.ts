/* ==========================================================================
   Zincate Progressive List Hook
   Renders long lists in chunks (default 20) with IntersectionObserver +
   manual "Tải thêm" fallback so initial mount and scrolling stay butter-smooth.
   ========================================================================== */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export interface ProgressiveListResult<T> {
  visibleItems: T[];
  visibleCount: number;
  totalCount: number;
  hasMore: boolean;
  loadMore: () => void;
  sentinelRef: React.RefObject<HTMLDivElement | null>;
}

export function useProgressiveList<T>(
  items: readonly T[],
  initialCount = 20,
  step = 20,
  resetKey = ''
): ProgressiveListResult<T> {
  const [visibleCount, setVisibleCount] = useState<number>(initialCount);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setVisibleCount(initialCount);
  }, [resetKey, initialCount]);

  const totalCount = items.length;
  const clampedCount = Math.min(visibleCount, totalCount);
  const hasMore = clampedCount < totalCount;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(totalCount, prev + step));
  }, [totalCount, step]);

  useEffect(() => {
    if (!hasMore) return;
    const node = sentinelRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadMore();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, loadMore, clampedCount]);

  const visibleItems = useMemo(
    () => items.slice(0, clampedCount) as T[],
    [items, clampedCount]
  );

  return {
    visibleItems,
    visibleCount: clampedCount,
    totalCount,
    hasMore,
    loadMore,
    sentinelRef
  };
}
