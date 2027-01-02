/* ==========================================================================
   Zincate Math Proof Engine — Pure Business Logic (TypeScript, zero DOM)
   5-Pillar Architecture; zero hardcoded subject codes ("MATH211A").
   ========================================================================== */
import type {
  MathExerciseItem,
  MathProofBank,
  MathProofSubjectState,
  MathRubricItem,
  SubjectMeta
} from '../../types/schema';
import { computeRemainingSec } from '../../utils/exam-timer';

export interface MathProofExamQuestion {
  number: number;
  exerciseId: string;
  slot?: number;
  category: string;
  chapter: number;
  chapters?: number[];
  source?: string;
  points: number;
  title?: string;
  statement: string;
  solutionHint: string;
  rubric: MathRubricItem[];
}

export interface MathProofExamBlueprint {
  id: string;
  mode: string;
  title: string;
  term?: string;
  examCode?: string;
  durationMin: number;
  totalPoints: number;
  questions: MathProofExamQuestion[];
}

export interface MathProofExamDraft {
  status: 'active' | 'grading' | string;
  examInstanceId?: string;
  remainingSec: number;
  startedAtMs?: number | null;
  endsAtMs?: number | null;
  exam: MathProofExamBlueprint;
  rubricChecks?: Record<string, boolean>;
  notes?: Record<string, string>;
}

export function defaultMathProofState(): MathProofSubjectState {
  return {
    format: 'zincate-math-proof-v1',
    conceptStatus: {},
    algoStatus: {},
    exampleStatus: {},
    exStatus: {},
    starred: [],
    notes: {},
    examHistory: []
  };
}

export function normalizeMathProofState(raw: unknown): MathProofSubjectState {
  const base = defaultMathProofState();
  if (!raw || typeof raw !== 'object') return base;
  const p = raw as Record<string, unknown>;
  if (p.conceptStatus && typeof p.conceptStatus === 'object') base.conceptStatus = { ...(p.conceptStatus as MathProofSubjectState['conceptStatus']) };
  if (p.algoStatus && typeof p.algoStatus === 'object') base.algoStatus = { ...(p.algoStatus as MathProofSubjectState['algoStatus']) };
  if (p.exampleStatus && typeof p.exampleStatus === 'object') base.exampleStatus = { ...(p.exampleStatus as MathProofSubjectState['exampleStatus']) };
  if (p.exStatus && typeof p.exStatus === 'object') base.exStatus = { ...(p.exStatus as MathProofSubjectState['exStatus']) };
  if (Array.isArray(p.starred)) {
    base.starred = Array.from(new Set(p.starred.filter((x): x is string => typeof x === 'string')));
  }
  if (p.notes && typeof p.notes === 'object') base.notes = { ...(p.notes as Record<string, string>) };
  if (Array.isArray(p.examHistory)) base.examHistory = (p.examHistory as MathProofSubjectState['examHistory']).slice(0, 60);
  return base;
}

export function getMathProofBankFromRaw(raw: unknown): MathProofBank {
  const d = (raw && typeof raw === 'object' ? raw : {}) as Partial<MathProofBank>;
  return {
    concepts: Array.isArray(d.concepts) ? d.concepts : [],
    algorithms: Array.isArray(d.algorithms) ? d.algorithms : [],
    examples: Array.isArray(d.examples) ? d.examples : [],
    calcExercises: Array.isArray(d.calcExercises) ? d.calcExercises : [],
    proofExercises: Array.isArray(d.proofExercises) ? d.proofExercises : [],
    pastExams: Array.isArray(d.pastExams) ? d.pastExams : [],
    examBank: Array.isArray(d.examBank) ? d.examBank : []
  };
}

export function computeMathProofSummary(
  subject: SubjectMeta | null | undefined,
  bank: MathProofBank,
  st: MathProofSubjectState,
  draft?: MathProofExamDraft | null
) {
  const conceptTotal = bank.concepts.length || subject?.bankSummary?.conceptTotal || 0;
  const exTotal = (bank.calcExercises.length + bank.proofExercises.length) || subject?.bankSummary?.exTotal || 0;
  const totalItems = (bank.concepts.length + bank.algorithms.length + bank.examples.length + bank.calcExercises.length + bank.proofExercises.length)
    || subject?.bankSummary?.totalItems
    || (conceptTotal + exTotal);

  const masteredConcepts = Object.values(st.conceptStatus || {}).filter((v) => v === 'mastered').length;
  const masteredAlgos = Object.values(st.algoStatus || {}).filter((v) => v === 'mastered').length;
  const masteredExamples = Object.values(st.exampleStatus || {}).filter((v) => v === 'mastered').length;
  const masteredEx = Object.values(st.exStatus || {}).filter((v) => v === 'mastered').length;
  const masteredTotal = masteredConcepts + masteredAlgos + masteredExamples + masteredEx;

  const bestScore = st.examHistory.length
    ? Math.max(...st.examHistory.map((h) => Number(h.score) || 0))
    : null;

  let draftLabel: string | null = null;
  let draftAnswered = 0;
  const draftTotal = draft?.exam?.questions?.length || 0;
  if (draft && (draft.status === 'active' || draft.status === 'grading') && draftTotal > 0) {
    const noteKeys = Object.entries(draft.notes || {})
      .filter(([, v]) => String(v || '').trim().length > 0)
      .map(([k]) => k);
    const rubricKeys = Object.entries(draft.rubricChecks || {})
      .filter(([, v]) => Boolean(v))
      .map(([k]) => k.split(':')[0]);
    const answeredSet = new Set([...noteKeys, ...rubricKeys]);
    draftAnswered = Math.min(draftTotal, answeredSet.size);
    const rem = typeof draft.endsAtMs === 'number'
      ? computeRemainingSec(draft.endsAtMs)
      : (draft.remainingSec || 0);
    const mins = Math.max(0, Math.floor(rem / 60));
    draftLabel = draft.status === 'grading'
      ? `Có bài thi chờ tự chấm (${draft.exam.title})`
      : `Đang thi thử dở: ${draftAnswered}/${draftTotal} câu${draft.exam.durationMin > 0 ? ` • Còn ${mins} phút` : ''}`;
  }

  return {
    conceptTotal,
    exTotal,
    totalItems,
    masteredConcepts,
    masteredEx,
    masteredTotal,
    starredCount: st.starred.length,
    bestScore,
    draftLabel,
    draftAnswered,
    draftTotal
  };
}

export function getMathProofNavBadgeCount(st: MathProofSubjectState): number {
  const reviewC = Object.values(st.conceptStatus || {}).filter((v) => v === 'review').length;
  const reviewA = Object.values(st.algoStatus || {}).filter((v) => v === 'review').length;
  const reviewE = Object.values(st.exampleStatus || {}).filter((v) => v === 'review').length;
  const reviewEx = Object.values(st.exStatus || {}).filter((v) => v === 'stuck' || v === 'review').length;
  return reviewC + reviewA + reviewE + reviewEx;
}

export function stepContentToText(content: string | string[] | undefined): string {
  if (Array.isArray(content)) return content.join('\n');
  return String(content || '');
}

function shuffleArr<T>(arr: readonly T[]): T[] {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function scaleRubric(rubric: (string | MathRubricItem)[], targetPts: number): MathRubricItem[] {
  if (!Array.isArray(rubric) || !rubric.length) return [];
  const normalized: MathRubricItem[] = rubric.map((r) =>
    typeof r === 'string' ? { pts: 0, text: r } : { ...r }
  );
  const total = normalized.reduce((acc, r) => acc + Number(r?.pts || 0), 0);
  if (total <= 0 || Math.abs(total - targetPts) < 0.01) {
    return normalized;
  }
  const scaled = normalized.map((r) => {
    const raw = (Number(r.pts || 0) / total) * targetPts;
    return { ...r, pts: Math.max(0.25, Math.round(raw * 4) / 4) };
  });
  const newSum = scaled.reduce((acc, r) => acc + r.pts, 0);
  const diff = Math.round((targetPts - newSum) * 4) / 4;
  if (Math.abs(diff) >= 0.25 && scaled.length) {
    scaled[scaled.length - 1].pts = Math.max(0.25, Number((scaled[scaled.length - 1].pts + diff).toFixed(2)));
  }
  return scaled;
}

export function buildExamQuestion(
  item: MathExerciseItem,
  number: number,
  category: string,
  points: number
): MathProofExamQuestion {
  return {
    number,
    exerciseId: item.id,
    category,
    chapter: item.chapter,
    points,
    title: typeof item.title === 'string' ? item.title : undefined,
    statement: item.statement,
    solutionHint: (item.solutionSteps || []).map((s) => `**${s.label}:**\n${stepContentToText(s.content)}`).join('\n\n'),
    rubric: scaleRubric(item.rubric || [], points)
  };
}

export function generateClcExam(bank: MathProofBank): MathProofExamBlueprint {
  const examBank = Array.isArray(bank.examBank) ? bank.examBank : [];
  const chosen: MathProofExamQuestion[] = [];

  if (examBank.length >= 4) {
    const slotSpecs = [
      { slot: 1, points: 2.0, category: 'exam_s1_foundation' },
      { slot: 2, points: 3.0, category: 'exam_s2_group' },
      { slot: 3, points: 3.0, category: 'exam_s3_ring_ideal_ed' },
      { slot: 4, points: 2.0, category: 'exam_s4_poly_field' }
    ];
    slotSpecs.forEach((spec, idx) => {
      const pool = shuffleArr(examBank.filter((q) => q.slot === spec.slot));
      const picked = pool[0];
      if (picked) {
        chosen.push({
          number: idx + 1,
          exerciseId: picked.id,
          slot: picked.slot,
          category: spec.category,
          chapter: picked.chapter,
          chapters: Array.isArray(picked.chapters) ? picked.chapters.slice() : [picked.chapter],
          source: typeof picked.source === 'string' ? picked.source : '',
          points: spec.points,
          title: typeof picked.title === 'string' ? picked.title : undefined,
          statement: picked.statement,
          solutionHint: picked.solutionHint || '',
          rubric: scaleRubric(picked.rubric || [], spec.points)
        });
      }
    });
  } else {
    const calcList = bank.calcExercises || [];
    const proofList = bank.proofExercises || [];
    const allPool = [...calcList, ...proofList];
    const usedIds = new Set<string>();
    const q1 = shuffleArr(calcList)[0] || shuffleArr(allPool)[0];
    if (q1) { usedIds.add(q1.id); chosen.push(buildExamQuestion(q1, 1, 'slot_1', 2.0)); }
    const q2 = shuffleArr(proofList.filter((e) => e.chapter === 2 && !String(e.id || '').startsWith('ex-warm-') && !usedIds.has(e.id)))[0];
    if (q2) { usedIds.add(q2.id); chosen.push(buildExamQuestion(q2, 2, 'slot_2', 3.0)); }
    const q3 = shuffleArr(proofList.filter((e) => (e.chapter === 3 || e.chapter === 5) && !usedIds.has(e.id)))[0];
    if (q3) { usedIds.add(q3.id); chosen.push(buildExamQuestion(q3, 3, 'slot_3', 3.0)); }
    const q4 = shuffleArr(proofList.filter((e) => e.chapter === 6 && !usedIds.has(e.id)))[0];
    if (q4) { usedIds.add(q4.id); chosen.push(buildExamQuestion(q4, 4, 'slot_4', 2.0)); }
  }

  const now = new Date();
  const stamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} ${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
  return {
    id: `clc-gen-${Date.now()}`,
    mode: 'generated',
    title: `Đề thi thử chuẩn Ma trận (120 phút) — ${stamp}`,
    term: 'Sinh tự động chuẩn Ma trận',
    durationMin: 120,
    totalPoints: chosen.reduce((acc, q) => acc + q.points, 0),
    questions: chosen
  };
}
