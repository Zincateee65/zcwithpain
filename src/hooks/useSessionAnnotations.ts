/* ==========================================================================
   Zincate Session Annotations Hook
   - Stores highlights & underlines keyed by questionId in session React state
   - Supports initial hydration & programmatic replacement from persisted sessions
   - Mirrors shared passage ('context') marks across sibling items in a cluster
   ========================================================================== */
import { useCallback, useState } from 'react';
import {
  addAnnotationRange,
  clearAnnotationsByTarget,
  removeAnnotationById,
  removeAnnotationsInRange,
  updateAnnotationById,
  type AnnotationTarget,
  type TextAnnotation
} from '../utils/annotations';
import type { ObjectiveSessionItem } from '../engines/objective/objective-logic';

function getAffectedQuestionIds(
  items: readonly ObjectiveSessionItem[],
  questionId: string,
  target?: AnnotationTarget
): string[] {
  if (target === 'prompt') return [questionId];
  const cur = items.find((it) => it.q.id === questionId);
  const cid = cur?.q.clusterId;
  if (!cid) return [questionId];
  const ids = new Set<string>([questionId]);
  items.forEach((it) => {
    if (it.q.clusterId === cid) ids.add(it.q.id);
  });
  return Array.from(ids);
}

export function useSessionAnnotations(
  items: readonly ObjectiveSessionItem[],
  initialMap?: Record<string, TextAnnotation[]>
) {
  const [annotationsByQ, setAnnotationsByQ] = useState<Record<string, TextAnnotation[]>>(
    () => (initialMap && typeof initialMap === 'object' ? { ...initialMap } : {})
  );

  const getAnnotations = useCallback(
    (questionId: string | undefined): TextAnnotation[] => {
      if (!questionId) return [];
      return annotationsByQ[questionId] || [];
    },
    [annotationsByQ]
  );

  const addAnnotation = useCallback(
    (questionId: string, input: Omit<TextAnnotation, 'id'>) => {
      const targetIds = getAffectedQuestionIds(items, questionId, input.target);
      setAnnotationsByQ((prev) => {
        const next = { ...prev };
        const baseList = prev[questionId] || [];
        const updatedPrimary = addAnnotationRange(baseList, input);
        next[questionId] = updatedPrimary;
        if (input.target === 'context' && targetIds.length > 1) {
          const contextMarks = updatedPrimary.filter((a) => a.target === 'context');
          targetIds.forEach((id) => {
            if (id === questionId) return;
            const otherPromptMarks = (prev[id] || []).filter((a) => a.target !== 'context');
            next[id] = [...otherPromptMarks, ...contextMarks];
          });
        }
        return next;
      });
    },
    [items]
  );

  const updateAnnotation = useCallback(
    (questionId: string, id: string, patch: Partial<Pick<TextAnnotation, 'color' | 'style'>>) => {
      const targetIds = getAffectedQuestionIds(items, questionId);
      setAnnotationsByQ((prev) => {
        const next = { ...prev };
        targetIds.forEach((qid) => {
          const list = prev[qid];
          if (!list || !list.some((a) => a.id === id)) return;
          next[qid] = updateAnnotationById(list, id, patch);
        });
        return next;
      });
    },
    [items]
  );

  const removeAnnotation = useCallback(
    (questionId: string, id: string) => {
      const targetIds = getAffectedQuestionIds(items, questionId);
      setAnnotationsByQ((prev) => {
        const next = { ...prev };
        targetIds.forEach((qid) => {
          const list = prev[qid];
          if (!list || !list.some((a) => a.id === id)) return;
          next[qid] = removeAnnotationById(list, id);
        });
        return next;
      });
    },
    [items]
  );

  const removeInRange = useCallback(
    (questionId: string, target: AnnotationTarget, start: number, end: number) => {
      const targetIds = getAffectedQuestionIds(items, questionId, target);
      setAnnotationsByQ((prev) => {
        const next = { ...prev };
        targetIds.forEach((qid) => {
          const list = prev[qid];
          if (!list || !list.length) return;
          next[qid] = removeAnnotationsInRange(list, target, start, end);
        });
        return next;
      });
    },
    [items]
  );

  const clearAnnotations = useCallback(
    (questionId: string, target?: AnnotationTarget) => {
      const clusterIds = getAffectedQuestionIds(items, questionId, 'context');
      setAnnotationsByQ((prev) => {
        const next = { ...prev };
        if (!target) {
          if (prev[questionId]?.length) {
            next[questionId] = [];
          }
          clusterIds.forEach((qid) => {
            if (qid === questionId) return;
            const list = prev[qid];
            if (!list || !list.length) return;
            next[qid] = clearAnnotationsByTarget(list, 'context');
          });
        } else {
          const targetIds = target === 'context' ? clusterIds : [questionId];
          targetIds.forEach((qid) => {
            const list = prev[qid];
            if (!list || !list.length) return;
            next[qid] = clearAnnotationsByTarget(list, target);
          });
        }
        return next;
      });
    },
    [items]
  );

  const resetAllAnnotations = useCallback(() => {
    setAnnotationsByQ({});
  }, []);

  const replaceAllAnnotations = useCallback((nextMap: Record<string, TextAnnotation[]>) => {
    setAnnotationsByQ(nextMap && typeof nextMap === 'object' ? { ...nextMap } : {});
  }, []);

  return {
    annotationsByQ,
    getAnnotations,
    addAnnotation,
    updateAnnotation,
    removeAnnotation,
    removeInRange,
    clearAnnotations,
    resetAllAnnotations,
    replaceAllAnnotations
  };
}
