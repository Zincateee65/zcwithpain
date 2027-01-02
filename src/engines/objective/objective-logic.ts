/* ==========================================================================
   Zincate Objective Engine — Pure Business Logic (TypeScript, zero DOM)
   Filtering, smart weighted selection, dynamic matrix mock exam generator,
   grading & psychometrics.
   ========================================================================== */
import type {
  NormalizedObjectiveBank,
  NormalizedObjectiveQuestion,
  ObjectiveExamHistoryItem,
  ObjectiveQuestionProgress,
  ObjectiveSubjectState,
  SubjectMeta
} from '../../types/schema';

export const LETTERS = ['A', 'B', 'C', 'D'] as const;
export const MAX_RECENT_EXAM_IDS = 200;

export interface ObjectiveSessionItem {
  q: NormalizedObjectiveQuestion;
  optOrder?: number[];
  displayOptions?: string[];
  correctIdx?: number;
  instanceKey?: string;
  isRequeued?: boolean;
}

export function getSessionItemKey(item: ObjectiveSessionItem | null | undefined): string {
  if (!item) return '';
  return item.instanceKey || item.q.id;
}

export interface PracticeFilterCriteria {
  topic: string;
  sub: string;
  type: string;
  difficulty: string;
  cognitive: string;
  tag: string;
  status: string;
  search: string;
}

export interface PracticeUnit {
  isCluster: boolean;
  clusterId: string | null;
  items: NormalizedObjectiveQuestion[];
}

export function stripVietnamese(str: string): string {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export function createFreshSeed(useCrypto = true): number {
  if (useCrypto && typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] >>> 0;
  }
  return ((Date.now() ^ Math.floor(Math.random() * 0xFFFFFFFF)) >>> 0);
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(arr: readonly T[], rng: () => number = Math.random): T[] {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function weightedOrder<T>(
  arr: readonly T[],
  weightFn: (item: T) => number,
  rng: () => number = Math.random
): T[] {
  return arr
    .map((item) => {
      const w = Math.max(1e-6, Number(weightFn(item)) || 1e-6);
      const u = Math.max(1e-9, Math.min(1 - 1e-9, rng()));
      return { item, key: Math.pow(u, 1 / w) };
    })
    .sort((a, b) => b.key - a.key)
    .map((x) => x.item);
}

export function weightedSampleWithoutReplacement<T>(
  arr: readonly T[],
  count: number,
  weightFn: (item: T) => number,
  rng: () => number = Math.random
): T[] {
  if (count <= 0 || !arr.length) return [];
  return weightedOrder(arr, weightFn, rng).slice(0, Math.min(count, arr.length));
}

export function buildSessionItem(
  q: NormalizedObjectiveQuestion,
  shuffleOpts = true,
  rng: () => number = Math.random
): ObjectiveSessionItem {
  if (q.type === 'true_false_group') {
    return { q };
  }
  const opts = Array.isArray(q.options) ? q.options : [];
  const baseOrder = opts.map((_, i) => i);
  const optOrder = shuffleOpts ? shuffle(baseOrder, rng) : baseOrder;
  const displayOptions = optOrder.map((idx) => opts[idx]);
  const ans = typeof q.answer === 'number' ? q.answer : 0;
  const correctIdx = optOrder.indexOf(ans);
  return { q, optOrder, displayOptions, correctIdx };
}

export function matchesSearchQuery(q: NormalizedObjectiveQuestion, normQuery: string): boolean {
  if (!normQuery) return true;
  const parts: string[] = [];
  if (q.id) parts.push(q.id);
  if (q.question) parts.push(q.question);
  if (q.prompt) parts.push(q.prompt);
  if (q.context) parts.push(q.context);
  if (q.passage) parts.push(q.passage);
  if (q.clusterTitle) parts.push(q.clusterTitle);
  if (q.explanation) parts.push(q.explanation);
  if (Array.isArray(q.options)) parts.push(q.options.join(' '));
  if (Array.isArray(q.statements)) parts.push(q.statements.map((st) => st.text || '').join(' '));
  return stripVietnamese(parts.join(' ')).includes(normQuery);
}

export function filterObjectiveQuestions(
  bank: NormalizedObjectiveBank | null,
  state: ObjectiveSubjectState,
  filters: PracticeFilterCriteria
): NormalizedObjectiveQuestion[] {
  if (!bank) return [];
  const normQuery = stripVietnamese((filters.search || '').trim());
  return bank.allQuestions.filter((q) => {
    if (filters.topic !== 'all' && q.topic !== filters.topic) return false;
    if (filters.sub !== 'all') {
      const [tId, sKey] = filters.sub.split('::');
      if (q.topic !== tId || q.sub !== sKey) return false;
    }
    if (filters.type !== 'all' && q.type !== filters.type) return false;
    if (filters.difficulty !== 'all' && String(q.difficulty) !== filters.difficulty) return false;
    if (filters.cognitive !== 'all' && q.cognitiveLevel !== filters.cognitive) return false;
    if (filters.tag !== 'all' && q.tag !== filters.tag) return false;
    if (filters.status === 'unanswered' && state.progress[q.id]) return false;
    if (filters.status === 'wrong' && !state.wrongPool.includes(q.id)) return false;
    if (filters.status === 'starred' && !state.starred.includes(q.id)) return false;
    if (!matchesSearchQuery(q, normQuery)) return false;
    return true;
  });
}

export function getQuestionCorrectCount(prog: ObjectiveQuestionProgress | undefined): number {
  if (!prog) return 0;
  if (typeof prog.correctCount === 'number') return Math.max(0, prog.correctCount);
  return Math.max(0, (prog.attempts || 0) - (prog.wrongCount || 0));
}

export function groupPracticeUnits(list: NormalizedObjectiveQuestion[]): PracticeUnit[] {
  const units: PracticeUnit[] = [];
  const clusterBucket = new Map<string, NormalizedObjectiveQuestion[]>();
  list.forEach((q) => {
    if (q.clusterId) {
      if (!clusterBucket.has(q.clusterId)) {
        const arr: NormalizedObjectiveQuestion[] = [];
        clusterBucket.set(q.clusterId, arr);
        units.push({ isCluster: true, clusterId: q.clusterId, items: arr });
      }
      clusterBucket.get(q.clusterId)!.push(q);
    } else {
      units.push({ isCluster: false, clusterId: null, items: [q] });
    }
  });
  units.forEach((u) => {
    if (u.isCluster) {
      u.items.sort((a, b) => (a.clusterIndex || 0) - (b.clusterIndex || 0));
    }
  });
  return units;
}

export function orderPracticeListKeepingClusters(
  list: NormalizedObjectiveQuestion[],
  shouldShuffle: boolean,
  rng: () => number = Math.random
): NormalizedObjectiveQuestion[] {
  const units = groupPracticeUnits(list);
  const ordered = shouldShuffle ? shuffle(units, rng) : units;
  return ordered.flatMap((u) => u.items);
}

function sliceUnitsToLimit(units: PracticeUnit[], limit: number): NormalizedObjectiveQuestion[] {
  const picked: PracticeUnit[] = [];
  let total = 0;
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (total + u.items.length <= limit) {
      picked.push(u);
      total += u.items.length;
      if (total >= limit) break;
    }
  }
  if (!picked.length && units.length) picked.push(units[0]);
  return picked.flatMap((u) => u.items);
}

function calcPracticeQuestionWeight(
  q: NormalizedObjectiveQuestion,
  state: ObjectiveSubjectState,
  now: number
): number {
  const prog = state.progress[q.id];
  const inWrongPool = state.wrongPool.includes(q.id);
  if (!prog) return 0.85;
  const daysSince = prog.updatedAt ? Math.max(0, (now - prog.updatedAt) / 86400000) : 0;
  if (inWrongPool || prog.isCorrect === false) {
    return 1.0 + Math.min(0.4, (prog.wrongCount || 1) * 0.1) + Math.min(0.25, daysSince * 0.03);
  }
  const cc = Math.max(1, getQuestionCorrectCount(prog));
  const base = Math.max(0.05, 0.25 / (1 + cc));
  return base + Math.min(0.12, daysSince * 0.008);
}

function calcPracticeUnitWeight(unit: PracticeUnit, state: ObjectiveSubjectState, now: number): number {
  const ws = unit.items.map((q) => calcPracticeQuestionWeight(q, state, now));
  if (ws.length === 1) return ws[0];
  let sum = 0;
  let max = ws[0];
  for (let i = 0; i < ws.length; i++) {
    sum += ws[i];
    if (ws[i] > max) max = ws[i];
  }
  return 0.5 * (sum / ws.length) + 0.5 * max;
}

export function selectSmartPracticeQuestions(
  list: NormalizedObjectiveQuestion[],
  state: ObjectiveSubjectState,
  limit: number,
  rng: () => number = Math.random
): NormalizedObjectiveQuestion[] {
  const units = groupPracticeUnits(list).map((u) => ({
    ...u,
    unseenCount: u.items.filter((q) => !state.progress[q.id]).length
  }));
  if (limit >= list.length) {
    return shuffle(units, rng).flatMap((u) => u.items);
  }

  const totalUnseen = list.filter((q) => !state.progress[q.id]).length;
  const minNewTarget = Math.min(15, limit, totalUnseen);
  const pickedUnits: Array<PracticeUnit & { unseenCount: number }> = [];
  const pickedSet = new Set<object>();
  let pickedTotal = 0;
  let pickedNew = 0;

  if (minNewTarget > 0) {
    const unseenUnits = shuffle(units.filter((u) => u.unseenCount > 0), rng);
    for (const u of unseenUnits) {
      if (pickedNew >= minNewTarget) break;
      if (pickedTotal + u.items.length > limit) continue;
      pickedUnits.push(u);
      pickedSet.add(u);
      pickedTotal += u.items.length;
      pickedNew += u.unseenCount;
    }
    if (!pickedUnits.length && unseenUnits.length) {
      const u = unseenUnits[0];
      pickedUnits.push(u);
      pickedSet.add(u);
      pickedTotal += u.items.length;
      pickedNew += u.unseenCount;
    }
  }

  if (pickedTotal < limit) {
    const now = Date.now();
    const remaining = units.filter((u) => !pickedSet.has(u));
    const weighted = weightedOrder(remaining, (u) => calcPracticeUnitWeight(u, state, now), rng);
    for (const u of weighted) {
      if (pickedTotal >= limit) break;
      if (pickedTotal + u.items.length > limit) continue;
      pickedUnits.push(u);
      pickedSet.add(u);
      pickedTotal += u.items.length;
    }
    if (!pickedUnits.length && weighted.length) pickedUnits.push(weighted[0]);
  }

  return shuffle(pickedUnits, rng).flatMap((u) => u.items);
}

export function buildPracticeSessionItems(
  list: NormalizedObjectiveQuestion[],
  state: ObjectiveSubjectState,
  opts: {
    statusVal: string;
    limitVal: string;
    shouldShuffle: boolean;
    isCustomSet?: boolean;
    seed?: number;
  }
): ObjectiveSessionItem[] {
  const rng = mulberry32(typeof opts.seed === 'number' ? (opts.seed >>> 0) : createFreshSeed(false));
  let chosen: NormalizedObjectiveQuestion[];
  if (opts.isCustomSet) {
    chosen = orderPracticeListKeepingClusters(list, opts.shouldShuffle, rng);
  } else if (opts.statusVal === 'all' && opts.shouldShuffle) {
    const limit = opts.limitVal === 'all'
      ? list.length
      : Math.min(parseInt(opts.limitVal, 10) || list.length, list.length);
    chosen = selectSmartPracticeQuestions(list, state, limit, rng);
  } else {
    const units = groupPracticeUnits(list);
    const ordered = opts.shouldShuffle ? shuffle(units, rng) : units;
    if (opts.limitVal !== 'all') {
      const limit = Math.min(parseInt(opts.limitVal, 10) || list.length, list.length);
      chosen = sliceUnitsToLimit(ordered, limit);
    } else {
      chosen = ordered.flatMap((u) => u.items);
    }
  }
  return chosen.map((q) => buildSessionItem(q, opts.shouldShuffle, rng));
}

/* -------------------- MOCK EXAM GENERATOR -------------------- */

interface ExamSelectionContext {
  rng: () => number;
  getQuestionWeight: (q: NormalizedObjectiveQuestion) => number;
  getClusterWeight: (cl: { id: string }) => number;
}

function buildExamSelectionContext(
  subject: SubjectMeta,
  bank: NormalizedObjectiveBank,
  state: ObjectiveSubjectState,
  rng: () => number
): ExamSelectionContext {
  const recentIds = Array.isArray(state.recentExamIds) ? state.recentExamIds : [];
  const recentLen = recentIds.length;
  const recentPosMap = new Map<string, number>();
  for (let i = 0; i < recentLen; i++) recentPosMap.set(recentIds[i], i);

  const cfg = subject.examConfig || { parts: [], totalItems: 40 };
  const parts = Array.isArray(cfg.parts) ? cfg.parts : [];
  const clusterIdSlots = parts.reduce(
    (sum, part) => sum + (part.type === 'passage_cluster' ? (part.clusterCount || 1) : 0),
    0
  );
  const examSpan = Math.max(10, (cfg.totalItems || 40) + clusterIdSlots);

  const recencyMultiplier = (pos: number | undefined, isCluster: boolean): number => {
    if (pos === undefined || pos < 0) return 1.0;
    const examsAgo = Math.floor((recentLen - 1 - pos) / examSpan);
    if (isCluster) {
      if (examsAgo === 0) return 0.02;
      if (examsAgo === 1) return 0.12;
      if (examsAgo === 2) return 0.35;
      return 0.60;
    }
    if (examsAgo === 0) return 0.05;
    if (examsAgo === 1) return 0.15;
    if (examsAgo === 2) return 0.35;
    return 0.60;
  };

  const masteryMultiplier = (q: NormalizedObjectiveQuestion): number => {
    const prog = state.progress[q.id];
    if (!prog) return 1.15;
    if (state.wrongPool.includes(q.id) || prog.isCorrect === false) return 1.25;
    const cc = Math.max(1, getQuestionCorrectCount(prog));
    return Math.max(0.35, 1.0 / (1 + 0.35 * (cc - 1)));
  };

  const getQuestionWeight = (q: NormalizedObjectiveQuestion) =>
    Math.max(0.01, recencyMultiplier(recentPosMap.get(q.id), false) * masteryMultiplier(q));

  const getClusterWeight = (cl: { id: string }) => {
    const clQs = bank.allQuestions.filter((q) => q.clusterId === cl.id);
    let maxPos = recentPosMap.has(cl.id) ? recentPosMap.get(cl.id)! : -1;
    let masterySum = 0;
    clQs.forEach((q) => {
      const qp = recentPosMap.get(q.id);
      if (qp !== undefined && qp > maxPos) maxPos = qp;
      masterySum += masteryMultiplier(q);
    });
    const avgMastery = clQs.length ? masterySum / clQs.length : 1.0;
    return Math.max(0.005, recencyMultiplier(maxPos, true) * avgMastery);
  };

  return { rng, getQuestionWeight, getClusterWeight };
}

function pickRoundRobinBySub(
  candidates: NormalizedObjectiveQuestion[],
  subKeys: string[],
  targetCount: number,
  usedIds: Set<string>,
  examCtx: ExamSelectionContext
): NormalizedObjectiveQuestion[] {
  const picked: NormalizedObjectiveQuestion[] = [];
  if (targetCount <= 0 || !candidates.length) return picked;

  const buckets = new Map<string, NormalizedObjectiveQuestion[]>();
  subKeys.forEach((k) => buckets.set(k, []));
  candidates.forEach((q) => {
    if (usedIds.has(q.id)) return;
    const subKey = q.sub || 'default';
    if (!buckets.has(subKey)) buckets.set(subKey, []);
    buckets.get(subKey)!.push(q);
  });

  buckets.forEach((arr, key) => {
    if (!arr.length) return;
    buckets.set(key, weightedOrder(arr, examCtx.getQuestionWeight, examCtx.rng).reverse());
  });

  const order = shuffle(Array.from(buckets.keys()), examCtx.rng);
  let progress = true;
  while (picked.length < targetCount && progress) {
    progress = false;
    for (const sKey of order) {
      if (picked.length >= targetCount) break;
      const arr = buckets.get(sKey);
      if (arr && arr.length > 0) {
        const q = arr.pop()!;
        if (!usedIds.has(q.id)) {
          usedIds.add(q.id);
          picked.push(q);
          progress = true;
        }
      }
    }
  }
  return picked;
}

function pickMcqsForTopic(
  subject: SubjectMeta,
  topic: NormalizedObjectiveBank['topics'][number],
  count: number,
  mixMode: string,
  usedIds: Set<string>,
  examCtx: ExamSelectionContext
): NormalizedObjectiveQuestion[] {
  const pool = topic.questions.filter((q) => q.type === 'mcq');
  const subKeys = Object.keys(topic.subs || {});
  const quotasMap = subject.examConfig?.diffQuotas as Record<string, Record<string, Record<string | number, number>>> | undefined;

  if (mixMode === 'random') {
    return pickRoundRobinBySub(pool, subKeys, count, usedIds, examCtx);
  }

  const qm = quotasMap?.[mixMode]?.[topic.id];
  const n1 = qm ? (qm[1] ?? qm['1'] ?? 0) : (mixMode === 'hard' ? 0 : Math.round(count * 0.3));
  const n3 = qm ? (qm[3] ?? qm['3'] ?? 0) : (mixMode === 'hard' ? Math.round(count * 0.4) : Math.round(count * 0.2));
  const n2 = qm ? (qm[2] ?? qm['2'] ?? 0) : Math.max(0, count - n1 - n3);

  const chosen = [
    ...pickRoundRobinBySub(pool.filter((q) => q.difficulty === 1), subKeys, n1, usedIds, examCtx),
    ...pickRoundRobinBySub(pool.filter((q) => q.difficulty === 2), subKeys, n2, usedIds, examCtx),
    ...pickRoundRobinBySub(pool.filter((q) => q.difficulty === 3), subKeys, n3, usedIds, examCtx)
  ];
  if (chosen.length < count) {
    chosen.push(...pickRoundRobinBySub(pool, subKeys, count - chosen.length, usedIds, examCtx));
  }
  return chosen;
}

function randomIntInclusive(min: number, max: number, rng: () => number): number {
  const lo = Math.ceil(min);
  const hi = Math.floor(max);
  if (hi <= lo) return lo;
  return lo + Math.floor(rng() * (hi - lo + 1));
}

function allocateDifficultyCounts(count: number, ratios: [number, number, number], rng: () => number): Record<1 | 2 | 3, number> {
  const result: Record<1 | 2 | 3, number> = { 1: 0, 2: 0, 3: 0 };
  if (count <= 0) return result;
  const safe = [Math.max(0, ratios[0]), Math.max(0, ratios[1]), Math.max(0, ratios[2])];
  const sumR = safe[0] + safe[1] + safe[2];
  const norm = sumR > 0 ? safe.map((x) => x / sumR) : [1 / 3, 1 / 3, 1 / 3];
  const exact = norm.map((x) => x * count);
  const floors = exact.map((x) => Math.floor(x));
  result[1] = floors[0];
  result[2] = floors[1];
  result[3] = floors[2];
  const rem = count - (floors[0] + floors[1] + floors[2]);
  if (rem > 0) {
    const entries = ([1, 2, 3] as const)
      .filter((d) => norm[d - 1] > 0)
      .map((d) => ({ d, score: (exact[d - 1] - floors[d - 1]) + rng() * 0.35 }))
      .sort((a, b) => b.score - a.score);
    for (let i = 0; i < rem && entries.length > 0; i++) {
      result[entries[i % entries.length].d]++;
    }
  }
  return result;
}

interface DynamicSubConfig {
  topic: string;
  sub: string;
  min?: number;
  max?: number;
  weight?: number;
}

interface DynamicMatrixConfig {
  totalMcq?: number;
  maxNonFocusTotal?: number;
  noVdTopics?: string[];
  allowedClusterTopics?: string[];
  focusSubs?: DynamicSubConfig[];
  nonFocusSubs?: DynamicSubConfig[];
}

function computeDynamicSubQuotas(dm: DynamicMatrixConfig, totalTarget: number, rng: () => number) {
  const nonFocus = (dm.nonFocusSubs || []).map((entry) => ({
    topic: entry.topic,
    sub: entry.sub,
    min: entry.min || 0,
    max: typeof entry.max === 'number' ? entry.max : 2,
    count: randomIntInclusive(entry.min || 0, typeof entry.max === 'number' ? entry.max : 2, rng),
    isFocus: false
  }));

  let nonFocusTotal = nonFocus.reduce((s, it) => s + it.count, 0);
  const maxNonFocus = typeof dm.maxNonFocusTotal === 'number' ? dm.maxNonFocusTotal : Infinity;
  while (nonFocusTotal > maxNonFocus) {
    const reducible = nonFocus.filter((it) => it.count > it.min);
    if (!reducible.length) break;
    reducible[Math.floor(rng() * reducible.length)].count--;
    nonFocusTotal--;
  }

  const focus = (dm.focusSubs || []).map((entry) => ({
    topic: entry.topic,
    sub: entry.sub,
    min: entry.min || 0,
    max: typeof entry.max === 'number' ? entry.max : totalTarget,
    weight: typeof entry.weight === 'number' && entry.weight > 0 ? entry.weight : 1.0,
    count: entry.min || 0,
    isFocus: true
  }));

  let rem = totalTarget - nonFocusTotal - focus.reduce((s, it) => s + it.count, 0);
  while (rem > 0) {
    const eligible = focus.filter((it) => it.count < it.max);
    if (!eligible.length) break;
    const weightSum = eligible.reduce((s, it) => s + it.weight, 0);
    let pickVal = rng() * weightSum;
    let chosen = eligible[eligible.length - 1];
    for (const it of eligible) {
      pickVal -= it.weight;
      if (pickVal <= 0) {
        chosen = it;
        break;
      }
    }
    chosen.count++;
    rem--;
  }
  return [...focus, ...nonFocus];
}

function pickMcqsForDynamicSub(
  pool: NormalizedObjectiveQuestion[],
  count: number,
  mixMode: string,
  isFocus: boolean,
  disallowVd: boolean,
  usedIds: Set<string>,
  examCtx: ExamSelectionContext,
  rng: () => number
): NormalizedObjectiveQuestion[] {
  if (count <= 0 || !pool.length) return [];
  const avail = pool.filter((q) => !usedIds.has(q.id) && (!disallowVd || q.difficulty !== 3));
  if (!avail.length) return [];

  let picked: NormalizedObjectiveQuestion[] = [];
  if (mixMode === 'random') {
    picked = weightedSampleWithoutReplacement(avail, count, examCtx.getQuestionWeight, rng);
  } else {
    const ratios: [number, number, number] = disallowVd
      ? (mixMode === 'hard' ? [0.25, 0.75, 0] : [0.55, 0.45, 0])
      : (!isFocus
        ? (mixMode === 'hard' ? [0.15, 0.55, 0.30] : [0.45, 0.45, 0.10])
        : (mixMode === 'hard' ? [0.0, 0.35, 0.65] : [0.15, 0.50, 0.35]));
    const quotas = allocateDifficultyCounts(count, ratios, rng);
    const localUsed = new Set<string>();
    ([1, 2, 3] as const).forEach((d) => {
      if (quotas[d] <= 0) return;
      const bucket = avail.filter((q) => q.difficulty === d && !localUsed.has(q.id));
      weightedSampleWithoutReplacement(bucket, quotas[d], examCtx.getQuestionWeight, rng).forEach((q) => {
        localUsed.add(q.id);
        picked.push(q);
      });
    });
    if (picked.length < count) {
      const rest = avail.filter((q) => !localUsed.has(q.id));
      const orderedRest = mixMode === 'hard'
        ? [3, 2, 1].flatMap((d) => weightedSampleWithoutReplacement(rest.filter((q) => q.difficulty === d), rest.length, examCtx.getQuestionWeight, rng))
        : weightedSampleWithoutReplacement(rest, count - picked.length, examCtx.getQuestionWeight, rng);
      orderedRest.slice(0, count - picked.length).forEach((q) => {
        localUsed.add(q.id);
        picked.push(q);
      });
    }
  }
  picked.forEach((q) => usedIds.add(q.id));
  return picked;
}

export function assembleExamQuestions(
  subject: SubjectMeta,
  bank: NormalizedObjectiveBank,
  state: ObjectiveSubjectState,
  mixMode: string,
  seed?: number
): NormalizedObjectiveQuestion[] {
  const cfg = subject.examConfig;
  const parts = cfg.parts || [];
  const usedIds = new Set<string>();
  const usedSeed = typeof seed === 'number' ? (seed >>> 0) : createFreshSeed(true);
  const rng = mulberry32(usedSeed);
  const examCtx = buildExamSelectionContext(subject, bank, state, rng);
  const dm = (cfg as { dynamicMatrix?: DynamicMatrixConfig }).dynamicMatrix || null;
  const noVdSet = new Set(dm && Array.isArray(dm.noVdTopics) ? dm.noVdTopics : []);

  if (parts.length > 1) {
    const assembled: NormalizedObjectiveQuestion[] = [];
    parts.forEach((part) => {
      if (part.type === 'mcq') {
        let partPicked: NormalizedObjectiveQuestion[] = [];
        if (dm) {
          const quotas = computeDynamicSubQuotas(dm, part.count, rng);
          quotas.forEach((entry) => {
            const topicObj = bank.topicMap.get(entry.topic);
            const pool = topicObj ? topicObj.questions.filter((q) => q.type === 'mcq' && q.sub === entry.sub) : [];
            partPicked.push(
              ...pickMcqsForDynamicSub(pool, entry.count, mixMode, entry.isFocus, noVdSet.has(entry.topic), usedIds, examCtx, rng)
            );
          });
        } else {
          bank.topics.forEach((t) => {
            const targetMcq = typeof t.examMcqCount === 'number'
              ? t.examMcqCount
              : Math.round(((t.examCount || 0) / (cfg.totalCommands || 40)) * part.count);
            partPicked.push(...pickMcqsForTopic(subject, t, targetMcq, mixMode, usedIds, examCtx));
          });
        }
        if (partPicked.length < part.count) {
          const allMcq = bank.allQuestions.filter(
            (q) => q.type === 'mcq' && !usedIds.has(q.id) && !(noVdSet.has(q.topic) && q.difficulty === 3)
          );
          partPicked.push(...weightedSampleWithoutReplacement(allMcq, part.count - partPicked.length, examCtx.getQuestionWeight, rng));
        }
        partPicked = shuffle(partPicked.slice(0, part.count), rng);
        partPicked.forEach((q) => usedIds.add(q.id));
        assembled.push(...partPicked);
      } else if (part.type === 'true_false_group') {
        const tfPicked: NormalizedObjectiveQuestion[] = [];
        bank.topics.forEach((t) => {
          const targetTf = typeof t.examTfCount === 'number' ? t.examTfCount : 0;
          const tfPool = t.questions.filter((q) => q.type === 'true_false_group' && !usedIds.has(q.id));
          weightedSampleWithoutReplacement(tfPool, targetTf, examCtx.getQuestionWeight, rng).forEach((q) => {
            usedIds.add(q.id);
            tfPicked.push(q);
          });
        });
        if (tfPicked.length < part.count) {
          const restTf = bank.allQuestions.filter((q) => q.type === 'true_false_group' && !usedIds.has(q.id));
          weightedSampleWithoutReplacement(restTf, part.count - tfPicked.length, examCtx.getQuestionWeight, rng).forEach((q) => {
            usedIds.add(q.id);
            tfPicked.push(q);
          });
        }
        assembled.push(...shuffle(tfPicked.slice(0, part.count), rng));
      } else if (part.type === 'passage_cluster') {
        const allowedTopics = dm && Array.isArray(dm.allowedClusterTopics) ? new Set(dm.allowedClusterTopics) : null;
        const clusters = Array.from(bank.clusterMap.values()).filter(
          (cl) => !usedIds.has(cl.id) && (!allowedTopics || allowedTopics.has(cl.topic))
        );
        const chosenCl = weightedSampleWithoutReplacement(clusters, part.clusterCount || 1, examCtx.getClusterWeight, rng);
        chosenCl.forEach((cl) => {
          usedIds.add(cl.id);
          const clQs = bank.allQuestions
            .filter((q) => q.clusterId === cl.id)
            .sort((a, b) => (a.clusterIndex || 0) - (b.clusterIndex || 0));
          clQs.forEach((q) => usedIds.add(q.id));
          assembled.push(...clQs);
        });
      }
    });
    return assembled;
  }

  const pickedAll: NormalizedObjectiveQuestion[] = [];
  bank.topics.forEach((t) => {
    pickedAll.push(...pickMcqsForTopic(subject, t, t.examCount || 0, mixMode, usedIds, examCtx));
  });
  return shuffle(pickedAll, rng);
}

export function appendRecentExamIds(
  prevIds: string[] | undefined,
  pickedQuestions: NormalizedObjectiveQuestion[]
): string[] {
  const newIds: string[] = [];
  const seen = new Set<string>();
  pickedQuestions.forEach((q) => {
    if (q.id && !seen.has(q.id)) {
      seen.add(q.id);
      newIds.push(q.id);
    }
    if (q.clusterId && !seen.has(q.clusterId)) {
      seen.add(q.clusterId);
      newIds.push(q.clusterId);
    }
  });
  const prev = Array.isArray(prevIds) ? prevIds : [];
  return prev.filter((id) => !seen.has(id)).concat(newIds).slice(-MAX_RECENT_EXAM_IDS);
}

export interface TopicBreakdownRow {
  topicId: string;
  code: string;
  shortTitle: string;
  colorVar: string;
  totalItems: number;
  correctUnits: number;
  totalUnits: number;
  score: number;
  maxScore: number;
}

export interface QuickExamTargetSpec {
  quickMinutes: 10 | 15;
  mcqCount: number;
  tfCount: number;
  clusterCount: number;
  estimatedTotalItems: number;
  label: string;
}

function allocateLargestRemainder(weights: number[], total: number): number[] {
  if (!weights.length || total <= 0) return weights.map(() => 0);
  const sumW = weights.reduce((s, w) => s + Math.max(0, w), 0);
  if (sumW <= 0) {
    const base = Math.floor(total / weights.length);
    const out = weights.map(() => base);
    for (let i = 0; i < total - base * weights.length; i++) out[i]++;
    return out;
  }
  const exact = weights.map((w) => (Math.max(0, w) / sumW) * total);
  const floors = exact.map((x) => Math.floor(x));
  let rem = total - floors.reduce((s, x) => s + x, 0);
  const order = exact
    .map((x, idx) => ({ idx, frac: x - floors[idx], weight: weights[idx] }))
    .sort((a, b) => (b.frac - a.frac) || (b.weight - a.weight));
  for (let i = 0; i < rem && order.length > 0; i++) {
    floors[order[i % order.length].idx]++;
  }
  return floors;
}

export function getQuickExamTargetSpec(
  subject: SubjectMeta,
  quickMinutes: 10 | 15
): QuickExamTargetSpec {
  const cfg = subject.examConfig;
  const fullMin = Math.max(15, cfg.durationMin || 60);
  const ratio = quickMinutes / fullMin;
  const parts = Array.isArray(cfg.parts) ? cfg.parts : [];
  const tfPart = parts.find((p) => p.type === 'true_false_group');
  const clusterParts = parts.filter((p) => p.type === 'passage_cluster');
  const mcqPart = parts.find((p) => p.type === 'mcq');

  if (tfPart && mcqPart) {
    const tfCount = Math.max(1, Math.min(tfPart.count, Math.round(tfPart.count * ratio)));
    const mcqCount = Math.max(4, Math.min(mcqPart.count, Math.round(mcqPart.count * ratio)));
    return {
      quickMinutes,
      mcqCount,
      tfCount,
      clusterCount: 0,
      estimatedTotalItems: mcqCount + tfCount,
      label: `${mcqCount} MCQ + ${tfCount} Đ/S`
    };
  }

  if (clusterParts.length > 0 && mcqPart) {
    const totalFullItems = cfg.totalItems || 40;
    const perCluster = Math.max(
      1,
      Math.round((clusterParts[0].commandCount || clusterParts[0].count || 4) / (clusterParts[0].clusterCount || 1))
    );
    const targetTotal = Math.max(perCluster + 4, Math.round(totalFullItems * ratio));
    const clusterCount = 1; // Always keep 1 intact passage cluster, never split
    const mcqCount = Math.max(4, targetTotal - clusterCount * perCluster);
    return {
      quickMinutes,
      mcqCount,
      tfCount: 0,
      clusterCount,
      estimatedTotalItems: mcqCount + clusterCount * perCluster,
      label: `${mcqCount} MCQ + ${clusterCount} chùm (${perCluster} câu)`
    };
  }

  const fullItems = cfg.totalItems || 50;
  const mcqCount = Math.max(5, Math.min(fullItems, Math.round(fullItems * ratio)));
  return {
    quickMinutes,
    mcqCount,
    tfCount: 0,
    clusterCount: 0,
    estimatedTotalItems: mcqCount,
    label: `${mcqCount} câu`
  };
}

export function assembleQuickExamQuestions(
  subject: SubjectMeta,
  bank: NormalizedObjectiveBank,
  state: ObjectiveSubjectState,
  mixMode: string,
  quickMinutes: 10 | 15,
  seed?: number
): NormalizedObjectiveQuestion[] {
  const spec = getQuickExamTargetSpec(subject, quickMinutes);
  const cfg = subject.examConfig;
  const usedIds = new Set<string>();
  const usedSeed = typeof seed === 'number' ? (seed >>> 0) : createFreshSeed(true);
  const rng = mulberry32(usedSeed);
  const examCtx = buildExamSelectionContext(subject, bank, state, rng);
  const dm = (cfg as { dynamicMatrix?: DynamicMatrixConfig }).dynamicMatrix || null;
  const noVdSet = new Set(dm && Array.isArray(dm.noVdTopics) ? dm.noVdTopics : []);

  const assembled: NormalizedObjectiveQuestion[] = [];

  // 1. Proportional MCQ selection across chapters & difficulty levels
  if (spec.mcqCount > 0) {
    const topicWeights = bank.topics.map((t) => (
      typeof t.examMcqCount === 'number' ? t.examMcqCount : (t.examCount || 1)
    ));
    const topicQuotas = allocateLargestRemainder(topicWeights, spec.mcqCount);
    const quotasMap = cfg.diffQuotas as Record<string, Record<string, Record<string | number, number>>> | undefined;
    let mcqPicked: NormalizedObjectiveQuestion[] = [];

    bank.topics.forEach((t, ti) => {
      const target = topicQuotas[ti] || 0;
      if (target <= 0) return;
      const pool = t.questions.filter((q) => q.type === 'mcq' && !usedIds.has(q.id));
      if (!pool.length) return;
      const disallowVd = noVdSet.has(t.id);
      const avail = disallowVd ? pool.filter((q) => q.difficulty !== 3) : pool;
      if (!avail.length) return;

      if (mixMode === 'random') {
        const picked = pickRoundRobinBySub(avail, Object.keys(t.subs || {}), target, usedIds, examCtx);
        mcqPicked.push(...picked);
        return;
      }

      const qm = quotasMap?.[mixMode]?.[t.id];
      const w1 = qm ? (qm[1] ?? qm['1'] ?? 0) : (mixMode === 'hard' ? 0 : 0.3);
      const w2 = qm ? (qm[2] ?? qm['2'] ?? 0) : 0.5;
      const w3 = disallowVd ? 0 : (qm ? (qm[3] ?? qm['3'] ?? 0) : (mixMode === 'hard' ? 0.5 : 0.2));
      const [n1, n2, n3] = allocateLargestRemainder([w1, w2, w3], target);

      const chosen = [
        ...pickRoundRobinBySub(avail.filter((q) => q.difficulty === 1), Object.keys(t.subs || {}), n1, usedIds, examCtx),
        ...pickRoundRobinBySub(avail.filter((q) => q.difficulty === 2), Object.keys(t.subs || {}), n2, usedIds, examCtx),
        ...pickRoundRobinBySub(avail.filter((q) => q.difficulty === 3), Object.keys(t.subs || {}), n3, usedIds, examCtx)
      ];
      if (chosen.length < target) {
        chosen.push(...pickRoundRobinBySub(avail, Object.keys(t.subs || {}), target - chosen.length, usedIds, examCtx));
      }
      mcqPicked.push(...chosen);
    });

    if (mcqPicked.length < spec.mcqCount) {
      const rest = bank.allQuestions.filter(
        (q) => q.type === 'mcq' && !usedIds.has(q.id) && !(noVdSet.has(q.topic) && q.difficulty === 3)
      );
      weightedSampleWithoutReplacement(rest, spec.mcqCount - mcqPicked.length, examCtx.getQuestionWeight, rng).forEach((q) => {
        usedIds.add(q.id);
        mcqPicked.push(q);
      });
    }
    assembled.push(...shuffle(mcqPicked.slice(0, spec.mcqCount), rng));
  }

  // 2. True/False group items
  if (spec.tfCount > 0) {
    const tfPool = bank.allQuestions.filter((q) => q.type === 'true_false_group' && !usedIds.has(q.id));
    weightedSampleWithoutReplacement(tfPool, spec.tfCount, examCtx.getQuestionWeight, rng).forEach((q) => {
      usedIds.add(q.id);
      assembled.push(q);
    });
  }

  // 3. Passage clusters (ALWAYS whole intact clusters, never split)
  if (spec.clusterCount > 0) {
    const allowedTopics = dm && Array.isArray(dm.allowedClusterTopics) ? new Set(dm.allowedClusterTopics) : null;
    const clusters = Array.from(bank.clusterMap.values()).filter(
      (cl) => !usedIds.has(cl.id) && (!allowedTopics || allowedTopics.has(cl.topic))
    );
    const chosenClusters = weightedSampleWithoutReplacement(clusters, spec.clusterCount, examCtx.getClusterWeight, rng);
    chosenClusters.forEach((cl) => {
      usedIds.add(cl.id);
      const clQs = bank.allQuestions
        .filter((q) => q.clusterId === cl.id)
        .sort((a, b) => (a.clusterIndex || 0) - (b.clusterIndex || 0));
      clQs.forEach((q) => usedIds.add(q.id));
      assembled.push(...clQs);
    });
  }

  return assembled;
}

export interface ExamResultSummary {
  score: number;
  maxScore: number;
  rawScore?: number;
  rawMaxScore?: number;
  isQuickExam?: boolean;
  quickDurationMin?: number;
  correctUnits: number;
  totalUnits: number;
  elapsedSec: number;
  mode: string;
  examCode: string | null;
  topicRows: TopicBreakdownRow[];
  historyEntry: ObjectiveExamHistoryItem;
}

export function computeExamResult(
  subject: SubjectMeta,
  items: ObjectiveSessionItem[],
  answers: Record<string, unknown>,
  opts: {
    durationSec: number;
    remainingSec: number;
    mixMode: string;
    examCode: string | null;
    isQuickExam?: boolean;
    quickDurationMin?: number;
    getItemCommandCount: (it: ObjectiveSessionItem) => number;
    getItemCorrectCommandCount: (it: ObjectiveSessionItem, ans: unknown) => number;
    calcItemScore: (it: ObjectiveSessionItem, ans: unknown, subj: SubjectMeta) => number;
    getItemMaxScore: (it: ObjectiveSessionItem, subj: SubjectMeta) => number;
  }
): ExamResultSummary {
  let correctUnits = 0;
  let totalUnits = 0;
  let score = 0;
  let maxScore = 0;
  const topicMap = new Map<string, TopicBreakdownRow>();

  subject.topics.forEach((t) => {
    topicMap.set(t.id, {
      topicId: t.id,
      code: t.code,
      shortTitle: t.shortTitle || t.title,
      colorVar: t.colorVar || t.color || 'var(--primary)',
      totalItems: 0,
      correctUnits: 0,
      totalUnits: 0,
      score: 0,
      maxScore: 0
    });
  });

  items.forEach((it) => {
    const ans = answers[it.q.id];
    const cu = opts.getItemCorrectCommandCount(it, ans);
    const tu = opts.getItemCommandCount(it);
    const sc = opts.calcItemScore(it, ans, subject);
    const ms = opts.getItemMaxScore(it, subject);
    correctUnits += cu;
    totalUnits += tu;
    score += sc;
    maxScore += ms;
    const row = topicMap.get(it.q.topic);
    if (row) {
      row.totalItems += 1;
      row.correctUnits += cu;
      row.totalUnits += tu;
      row.score = Math.round((row.score + sc) * 100) / 100;
      row.maxScore = Math.round((row.maxScore + ms) * 100) / 100;
    }
  });

  const rawScore = Math.round(score * 100) / 100;
  const rawMaxScore = Math.round(maxScore * 100) / 100;
  const isQuick = Boolean(opts.isQuickExam);
  const subjectMax = Number(subject.examConfig?.maxScore) || 10;
  const finalScore = isQuick && rawMaxScore > 0
    ? Math.round((rawScore / rawMaxScore) * subjectMax * 100) / 100
    : rawScore;
  const finalMaxScore = isQuick ? subjectMax : rawMaxScore;
  const elapsedSec = opts.durationSec > 0 ? Math.max(1, opts.durationSec - Math.max(0, opts.remainingSec)) : 0;

  return {
    score: finalScore,
    maxScore: finalMaxScore,
    rawScore,
    rawMaxScore,
    isQuickExam: isQuick,
    quickDurationMin: isQuick ? opts.quickDurationMin : undefined,
    correctUnits,
    totalUnits,
    elapsedSec,
    mode: opts.mixMode,
    examCode: opts.examCode,
    topicRows: Array.from(topicMap.values()).filter((r) => r.totalItems > 0),
    historyEntry: {
      completedAt: new Date().toISOString(),
      score: finalScore,
      maxScore: finalMaxScore,
      rawScore,
      rawMaxScore,
      isQuickExam: isQuick || undefined,
      quickDurationMin: isQuick ? opts.quickDurationMin : undefined,
      correct: correctUnits,
      total: totalUnits,
      durationSec: elapsedSec,
      elapsedSec,
      mode: isQuick ? `quick-${opts.quickDurationMin || 10}` : opts.mixMode,
      examCode: opts.examCode || undefined
    }
  };
}
