/* ==========================================================================
   Zincate Data Service (TypeScript — Phase 2)
   Fetch-based JSON catalog & lazy per-subject bank loader with RAM caching,
   question-bank normalizer, item predicates, and scoring math.
   ========================================================================== */
import type {
  CatalogPayload,
  NormalizedObjectiveBank,
  NormalizedObjectiveQuestion,
  ObjectiveRawItem,
  PassageClusterQuestion,
  PreviewSamplesMap,
  SubjectMeta
} from '../types/schema';

interface ZincateGlobal {
  Zincate?: {
    Config?: { TF_KEYS?: string[] };
    State?: { activeSubject?: SubjectMeta | null };
    register?: (path: string, api: unknown) => unknown;
  };
  QUIZ_DATA?: Record<string, unknown>;
  QUIZ_SUBJECTS?: SubjectMeta[];
  QUIZ_PREVIEW_SAMPLES?: PreviewSamplesMap;
}

const g = (typeof window !== 'undefined' ? window : globalThis) as unknown as ZincateGlobal;

const TF_KEYS: string[] = (g.Zincate?.Config?.TF_KEYS && g.Zincate.Config.TF_KEYS.length === 4)
  ? g.Zincate.Config.TF_KEYS
  : ['a', 'b', 'c', 'd'];

export const SUBJECTS: SubjectMeta[] = [];
export const SUBJECT_MAP = new Map<string, SubjectMeta>();
export const BANK_CACHE = new Map<string, NormalizedObjectiveBank>();

const RAW_DATA_CACHE = new Map<string, unknown>();
const LOADED_SUBJECTS = new Set<string>();
const SUBJECT_LOAD_PROMISES = new Map<string, Promise<boolean>>();

let catalogLoaded = false;
let catalogPromise: Promise<SubjectMeta[]> | null = null;
let previewSamplesCache: PreviewSamplesMap | null = null;
let previewSamplesPromise: Promise<PreviewSamplesMap> | null = null;

function ensureQuizDataBucket(): Record<string, unknown> {
  if (!g.QUIZ_DATA || typeof g.QUIZ_DATA !== 'object') {
    g.QUIZ_DATA = {};
  }
  return g.QUIZ_DATA;
}

function normalizeSubjectMeta(raw: SubjectMeta): SubjectMeta {
  const legacyFormat = (raw as unknown as { subjectFormat?: SubjectMeta['format'] }).subjectFormat;
  const format = raw.format || legacyFormat || 'objective';
  const group = raw.group || (String(raw.code || '').trim().toUpperCase().startsWith('MATH') ? 'major' : 'general');
  const totalItems = (raw.examConfig && raw.examConfig.totalItems) || 50;
  const navLabels = raw.navLabels || {
    practice: format === 'objective' ? 'Luyện theo Chương' : 'Ôn theo Chương',
    exam: format === 'objective' ? `Thi thử ${totalItems} câu` : `Thi thử ${(raw.examConfig && raw.examConfig.durationMin) || 90}p`,
    review: format === 'objective' ? 'Câu sai & Sao' : 'Cần ôn & Sao'
  };
  const dataFiles = Array.isArray(raw.dataFiles) ? raw.dataFiles : [];
  return {
    ...raw,
    format,
    group,
    icon: raw.icon || 'default',
    navLabels,
    dataFiles
  };
}

const OFFLINE_CACHE_NAME = 'zincate-data-v1';
const OFFLINE_SUBJECTS_KEY = 'zincate_v3_offline_cached_subjects';

function readOfflineSubjectIds(): Set<string> {
  try {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(OFFLINE_SUBJECTS_KEY) : null;
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.filter((x): x is string => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function markSubjectOfflineCached(subjectId: string): void {
  try {
    if (typeof window === 'undefined') return;
    const set = readOfflineSubjectIds();
    if (set.has(subjectId)) return;
    set.add(subjectId);
    window.localStorage.setItem(OFFLINE_SUBJECTS_KEY, JSON.stringify(Array.from(set)));
  } catch { /* ignore */ }
}

export function isSubjectOfflineCached(subjectId: string): boolean {
  if (!subjectId) return false;
  if (LOADED_SUBJECTS.has(subjectId)) return true;
  return readOfflineSubjectIds().has(subjectId);
}

export async function fetchJson<T>(relativePath: string): Promise<T> {
  const canCache = typeof caches !== 'undefined';
  const reqUrl = typeof window !== 'undefined' && window.location
    ? new URL(relativePath, window.location.href).href
    : relativePath;

  try {
    const res = await fetch(relativePath, { cache: 'no-cache' });
    if (!res.ok) {
      throw new Error(`Không thể tải "${relativePath}" (HTTP ${res.status})`);
    }
    if (canCache) {
      try {
        const clone = res.clone();
        caches.open(OFFLINE_CACHE_NAME).then((c) => c.put(reqUrl, clone)).catch(() => undefined);
      } catch { /* ignore */ }
    }
    return (await res.json()) as T;
  } catch (err) {
    if (canCache) {
      try {
        const cached = (await caches.match(reqUrl)) || (await caches.match(relativePath));
        if (cached) {
          return (await cached.json()) as T;
        }
      } catch { /* ignore */ }
    }
    throw err;
  }
}

export function loadCatalog(opts?: { force?: boolean }): Promise<SubjectMeta[]> {
  if (catalogLoaded && !opts?.force) {
    return Promise.resolve(SUBJECTS);
  }
  if (catalogPromise && !opts?.force) {
    return catalogPromise;
  }
  catalogPromise = fetchJson<CatalogPayload>('data/catalog.json')
    .then((payload) => {
      if (!payload || !Array.isArray(payload.subjects)) {
        throw new Error('Dữ liệu catalog.json không hợp lệ (thiếu danh sách subjects).');
      }
      const normalized = payload.subjects.map(normalizeSubjectMeta);
      SUBJECTS.splice(0, SUBJECTS.length, ...normalized);
      SUBJECT_MAP.clear();
      normalized.forEach((s) => SUBJECT_MAP.set(s.id, s));
      g.QUIZ_SUBJECTS = SUBJECTS;
      catalogLoaded = true;
      return SUBJECTS;
    })
    .catch((err) => {
      catalogPromise = null;
      throw err;
    });
  return catalogPromise;
}

export function isCatalogLoaded(): boolean {
  return catalogLoaded;
}

export function getSubjects(): SubjectMeta[] {
  return SUBJECTS;
}

export function getSubjectById(subjectId: string | null | undefined): SubjectMeta | undefined {
  if (!subjectId) return undefined;
  return SUBJECT_MAP.get(subjectId);
}

export function loadPreviewSamples(opts?: { force?: boolean }): Promise<PreviewSamplesMap> {
  if (previewSamplesCache && !opts?.force) {
    return Promise.resolve(previewSamplesCache);
  }
  if (previewSamplesPromise && !opts?.force) {
    return previewSamplesPromise;
  }
  previewSamplesPromise = fetchJson<PreviewSamplesMap>('data/preview_samples.json')
    .then((data) => {
      previewSamplesCache = data && typeof data === 'object' ? data : {};
      g.QUIZ_PREVIEW_SAMPLES = previewSamplesCache;
      return previewSamplesCache;
    })
    .catch((err) => {
      previewSamplesPromise = null;
      throw err;
    });
  return previewSamplesPromise;
}

export function getPreviewSamples(subjectId: string): ObjectiveRawItem[] {
  const map = previewSamplesCache || g.QUIZ_PREVIEW_SAMPLES;
  const list = map && map[subjectId];
  return Array.isArray(list) ? list : [];
}

export function hasPreviewSamples(subjectId: string): boolean {
  return getPreviewSamples(subjectId).length > 0;
}

export function getRawSubjectData<T = unknown>(subjectId: string): T | null {
  if (RAW_DATA_CACHE.has(subjectId)) {
    return RAW_DATA_CACHE.get(subjectId) as T;
  }
  const mirror = g.QUIZ_DATA && g.QUIZ_DATA[subjectId];
  return (mirror !== undefined ? mirror : null) as T | null;
}

export function isSubjectDataLoaded(subjectId: string): boolean {
  if (LOADED_SUBJECTS.has(subjectId)) return true;
  const subject = SUBJECT_MAP.get(subjectId);
  if (!subject) return false;
  const data = getRawSubjectData(subjectId);
  if (!data) return false;
  if (subject.format === 'essay') {
    const d = data as { theory?: unknown[] };
    return Boolean(Array.isArray(d.theory) && d.theory.length > 0);
  }
  if (subject.format === 'math-proof') {
    const d = data as { concepts?: unknown[]; calcExercises?: unknown[]; proofExercises?: unknown[] };
    return Boolean(
      Array.isArray(d.concepts) && d.concepts.length > 0 &&
      Array.isArray(d.calcExercises) && d.calcExercises.length > 0 &&
      Array.isArray(d.proofExercises) && d.proofExercises.length > 0
    );
  }
  return Array.isArray(data) && data.length > 0;
}

export function ensureSubjectDataLoaded(subjectId: string, opts?: { force?: boolean }): Promise<boolean> {
  const subject = SUBJECT_MAP.get(subjectId);
  if (!subject) return Promise.resolve(false);
  if (opts?.force) {
    LOADED_SUBJECTS.delete(subjectId);
    SUBJECT_LOAD_PROMISES.delete(subjectId);
    RAW_DATA_CACHE.delete(subjectId);
    BANK_CACHE.delete(subjectId);
  }
  if (isSubjectDataLoaded(subjectId)) {
    LOADED_SUBJECTS.add(subjectId);
    return Promise.resolve(true);
  }
  if (SUBJECT_LOAD_PROMISES.has(subjectId)) {
    return SUBJECT_LOAD_PROMISES.get(subjectId)!;
  }
  if (!Array.isArray(subject.dataFiles) || subject.dataFiles.length === 0) {
    return Promise.resolve(false);
  }

  const loadPromise = Promise.all(subject.dataFiles.map((file) => fetchJson<unknown>(file)))
    .then((chunks) => {
      const bucket = ensureQuizDataBucket();
      if (chunks.every((c) => Array.isArray(c))) {
        const merged = (chunks as ObjectiveRawItem[][]).flat();
        RAW_DATA_CACHE.set(subjectId, merged);
        bucket[subjectId] = merged;
      } else {
        const mergedObj: Record<string, unknown> = {};
        for (const chunk of chunks) {
          if (chunk && typeof chunk === 'object' && !Array.isArray(chunk)) {
            Object.assign(mergedObj, chunk as Record<string, unknown>);
          }
        }
        RAW_DATA_CACHE.set(subjectId, mergedObj);
        bucket[subjectId] = mergedObj;
      }
      LOADED_SUBJECTS.add(subjectId);
      markSubjectOfflineCached(subjectId);
      BANK_CACHE.delete(subjectId);
      SUBJECT_LOAD_PROMISES.delete(subjectId);
      return true;
    })
    .catch((err) => {
      SUBJECT_LOAD_PROMISES.delete(subjectId);
      throw err;
    });

  SUBJECT_LOAD_PROMISES.set(subjectId, loadPromise);
  return loadPromise;
}

export function collectRawSubjectItems(subject: SubjectMeta): ObjectiveRawItem[] {
  const data = getRawSubjectData(subject.id);
  if (Array.isArray(data)) {
    return data as ObjectiveRawItem[];
  }
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;
    const raw: ObjectiveRawItem[] = [];
    subject.topics.forEach((t) => {
      if (Array.isArray(obj[t.id])) {
        (obj[t.id] as ObjectiveRawItem[]).forEach((q) => {
          raw.push({ ...q, topic: q.topic || t.id } as ObjectiveRawItem);
        });
      }
    });
    return raw;
  }
  return [];
}

export function normalizeQuestionList(rawList: ObjectiveRawItem[], subject: SubjectMeta): NormalizedObjectiveBank {
  const items: NormalizedObjectiveQuestion[] = [];
  const qMap = new Map<string, NormalizedObjectiveQuestion>();
  const clusterMap = new Map<string, PassageClusterQuestion>();
  const topicBuckets = new Map<string, NormalizedObjectiveQuestion[]>();
  const defaultTopic = (subject.topics[0] && subject.topics[0].id) || 'chuong1';

  subject.topics.forEach((t) => topicBuckets.set(t.id, []));

  rawList.forEach((entry) => {
    if (!entry || !entry.id) return;

    if (entry.type === 'passage_cluster' && Array.isArray(entry.questions)) {
      const clusterObj: PassageClusterQuestion = {
        ...entry,
        type: 'passage_cluster',
        topic: entry.topic || defaultTopic,
        topics: Array.isArray(entry.topics) && entry.topics.length ? entry.topics : [entry.topic || defaultTopic]
      };
      clusterMap.set(clusterObj.id, clusterObj);
      const totalInCluster = entry.questions.length;
      entry.questions.forEach((subQ, idx) => {
        const normalizedSub: NormalizedObjectiveQuestion = {
          ...subQ,
          type: 'passage_mcq',
          topic: subQ.topic || clusterObj.topic,
          sub: subQ.sub || clusterObj.sub || '',
          difficulty: Number(subQ.difficulty || clusterObj.difficulty || 2),
          cognitiveLevel: subQ.cognitiveLevel || (Number(subQ.difficulty || clusterObj.difficulty || 2) === 1 ? 'nhan-biet' : (Number(subQ.difficulty || clusterObj.difficulty || 2) === 2 ? 'thong-hieu' : 'van-dung')),
          tag: subQ.tag || clusterObj.tag || 'chum-ngu-lieu',
          clusterId: clusterObj.id,
          clusterIndex: idx,
          clusterSize: totalInCluster,
          clusterTitle: clusterObj.title || '',
          passage: clusterObj.passage || '',
          clusterSource: clusterObj.source || '',
          clusterSourceTitle: clusterObj.sourceTitle || '',
          clusterSourceOrg: clusterObj.sourceOrg || '',
          clusterSourceDate: clusterObj.sourceDate || '',
          clusterSourceUrl: clusterObj.sourceUrl || '',
          clusterTopics: clusterObj.topics,
          takeaway: subQ.takeaway || clusterObj.takeaway || ''
        };
        items.push(normalizedSub);
        qMap.set(normalizedSub.id, normalizedSub);
        if (topicBuckets.has(normalizedSub.topic)) {
          topicBuckets.get(normalizedSub.topic)!.push(normalizedSub);
        }
      });
      return;
    }

    if ((entry.type === 'true_false_group' || entry.type === 'true_false') && Array.isArray(entry.statements)) {
      const normalizedTF: NormalizedObjectiveQuestion = {
        ...entry,
        originalType: entry.type,
        type: 'true_false_group',
        prompt: entry.prompt || entry.question || 'Xác định tính Đúng hoặc Sai cho từng nhận định:',
        topic: entry.topic || defaultTopic,
        difficulty: Number(entry.difficulty || 3),
        cognitiveLevel: entry.cognitiveLevel || 'van-dung',
        statements: entry.statements.map((st, idx) => ({
          id: st.id || st.key || TF_KEYS[idx] || String(idx + 1),
          key: st.key || st.id || TF_KEYS[idx] || String(idx + 1),
          text: st.text || '',
          answer: Boolean(st.answer),
          cognitiveLevel: st.cognitiveLevel || '',
          explanation: st.explanation || '',
          correction: st.correction || '',
          misconception: st.misconceptionTag || st.misconception || ''
        }))
      };
      items.push(normalizedTF);
      qMap.set(normalizedTF.id, normalizedTF);
      if (topicBuckets.has(normalizedTF.topic)) {
        topicBuckets.get(normalizedTF.topic)!.push(normalizedTF);
      }
      return;
    }

    // Default: MCQ
    const mcq = entry as unknown as {
      difficulty?: number;
      cognitiveLevel?: string;
      optionRationales?: string[];
      optionFeedback?: string[];
      misconceptionTags?: (string | null)[];
      misconceptions?: (string | null)[];
      [key: string]: unknown;
    };
    const diff = Number(mcq.difficulty || 1);
    const normalizedMcq: NormalizedObjectiveQuestion = {
      ...mcq,
      id: entry.id,
      type: 'mcq',
      topic: entry.topic || defaultTopic,
      difficulty: diff,
      cognitiveLevel: mcq.cognitiveLevel || (diff === 1 ? 'nhan-biet' : (diff === 2 ? 'thong-hieu' : 'van-dung')),
      optionRationales: Array.isArray(mcq.optionRationales)
        ? mcq.optionRationales
        : (Array.isArray(mcq.optionFeedback) ? mcq.optionFeedback : null),
      misconceptionTags: Array.isArray(mcq.misconceptionTags)
        ? mcq.misconceptionTags
        : (Array.isArray(mcq.misconceptions) ? mcq.misconceptions : null)
    };
    items.push(normalizedMcq);
    qMap.set(normalizedMcq.id, normalizedMcq);
    if (topicBuckets.has(normalizedMcq.topic)) {
      topicBuckets.get(normalizedMcq.topic)!.push(normalizedMcq);
    }
  });

  const topics = subject.topics.map((t) => ({
    ...t,
    questions: topicBuckets.get(t.id) || []
  }));

  return {
    topics,
    topicMap: new Map(topics.map((t) => [t.id, t])),
    allQuestions: items,
    qMap,
    clusterMap
  };
}

export function getSubjectBank(subjectId: string): NormalizedObjectiveBank | null {
  const subject = SUBJECT_MAP.get(subjectId);
  if (!subject || subject.format !== 'objective') return null;
  if (!isSubjectDataLoaded(subjectId)) return null;
  if (!BANK_CACHE.has(subjectId)) {
    const raw = collectRawSubjectItems(subject);
    BANK_CACHE.set(subjectId, normalizeQuestionList(raw, subject));
  }
  return BANK_CACHE.get(subjectId) || null;
}

export function isSubjectReady(subject: SubjectMeta | null | undefined): boolean {
  if (!subject || subject.status !== 'ready') return false;
  if (Array.isArray(subject.dataFiles) && subject.dataFiles.length > 0) {
    return true;
  }
  return isSubjectDataLoaded(subject.id);
}

interface SessionItemLike {
  q?: NormalizedObjectiveQuestion;
  correctIdx?: number;
  instanceKey?: string;
  isRequeued?: boolean;
}

export function isTrueFalseItem(item: SessionItemLike | null | undefined): boolean {
  return Boolean(item && item.q && item.q.type === 'true_false_group');
}

export function isPassageItem(item: SessionItemLike | null | undefined): boolean {
  return Boolean(item && item.q && item.q.type === 'passage_mcq');
}

export function getItemCommandCount(item: SessionItemLike | null | undefined): number {
  if (!item || !item.q) return 0;
  if (item.q.type === 'true_false_group') {
    return Array.isArray(item.q.statements) ? item.q.statements.length : 4;
  }
  return 1;
}

export function getItemAnsweredCommandCount(item: SessionItemLike | null | undefined, ansVal: unknown): number {
  if (!item || !item.q) return 0;
  if (item.q.type === 'true_false_group') {
    if (!ansVal || typeof ansVal !== 'object') return 0;
    const map = ansVal as Record<string, unknown>;
    return (item.q.statements || []).filter((st) => typeof map[st.key] === 'boolean').length;
  }
  return typeof ansVal === 'number' ? 1 : 0;
}

export function isItemFullyAnswered(item: SessionItemLike | null | undefined, ansVal: unknown): boolean {
  return getItemAnsweredCommandCount(item, ansVal) === getItemCommandCount(item);
}

export function getItemCorrectCommandCount(item: SessionItemLike | null | undefined, ansVal: unknown): number {
  if (!item || !item.q) return 0;
  if (item.q.type === 'true_false_group') {
    if (!ansVal || typeof ansVal !== 'object') return 0;
    const map = ansVal as Record<string, unknown>;
    return (item.q.statements || []).reduce((sum, st) => (
      map[st.key] === st.answer ? sum + 1 : sum
    ), 0);
  }
  return typeof ansVal === 'number' && ansVal === item.correctIdx ? 1 : 0;
}

export function getClusterSiblings(items: SessionItemLike[], clusterId: string | undefined): { it: SessionItemLike; idx: number }[] {
  if (!Array.isArray(items) || !clusterId) return [];
  const siblings: { it: SessionItemLike; idx: number }[] = [];
  items.forEach((it, idx) => {
    if (it && it.q && it.q.clusterId === clusterId) {
      siblings.push({ it, idx });
    }
  });
  return siblings;
}

export function isClusterComplete(items: SessionItemLike[], clusterId: string | undefined, answers: Record<string, unknown> | undefined): boolean {
  const siblings = getClusterSiblings(items, clusterId).filter(({ it }) => !it.isRequeued);
  if (!siblings.length) return false;
  return siblings.every(({ it }) => Boolean(it.q && typeof (answers && answers[it.instanceKey || it.q.id]) === 'number'));
}

export function isClusterRevealed(
  items: SessionItemLike[],
  item: SessionItemLike | null | undefined,
  answers: Record<string, unknown> | undefined,
  instantMode: boolean,
  submitted: boolean
): boolean {
  if (submitted) return true;
  if (!instantMode || !item || !item.q || !item.q.clusterId) return false;
  if (item.isRequeued && item.instanceKey) {
    return typeof (answers && answers[item.instanceKey]) === 'number';
  }
  return isClusterComplete(items, item.q.clusterId, answers);
}

export function isTrueFalseRevealed(
  item: SessionItemLike | null | undefined,
  ansVal: unknown,
  instantMode: boolean,
  submitted: boolean
): boolean {
  if (submitted) return true;
  if (!instantMode) return false;
  return isItemFullyAnswered(item, ansVal);
}

export function getSubjectPointsPerUnit(subject?: SubjectMeta | null): number {
  const s = subject || g.Zincate?.State?.activeSubject;
  if (s && s.examConfig && typeof s.examConfig.pointsPerUnit === 'number') {
    return s.examConfig.pointsPerUnit;
  }
  return 0.2;
}

export function calcScoreFromUnits(correctUnits: number, subject?: SubjectMeta | null): number {
  const ppu = getSubjectPointsPerUnit(subject);
  return Math.round(correctUnits * ppu * 100) / 100;
}

export function getItemMaxScore(item: SessionItemLike | null | undefined, subject?: SubjectMeta | null): number {
  const subj = subject || g.Zincate?.State?.activeSubject;
  const cfg = (subj && subj.examConfig) || undefined;
  if (item && item.q && item.q.type === 'true_false_group') {
    if (cfg && Array.isArray(cfg.tfScoringScale) && cfg.tfScoringScale.length > 0) {
      return Math.round(Number(cfg.tfScoringScale[cfg.tfScoringScale.length - 1] || 0) * 100) / 100;
    }
    return Math.round(getItemCommandCount(item) * getSubjectPointsPerUnit(subj) * 100) / 100;
  }
  const mcqPts = cfg && typeof cfg.mcqPoints === 'number' ? cfg.mcqPoints : getSubjectPointsPerUnit(subj);
  return Math.round(mcqPts * 100) / 100;
}

export function calcItemScore(item: SessionItemLike | null | undefined, ansVal: unknown, subject?: SubjectMeta | null): number {
  const subj = subject || g.Zincate?.State?.activeSubject;
  const cfg = (subj && subj.examConfig) || undefined;
  const correctCmds = getItemCorrectCommandCount(item, ansVal);
  if (item && item.q && item.q.type === 'true_false_group') {
    if (cfg && Array.isArray(cfg.tfScoringScale) && cfg.tfScoringScale.length > 0) {
      const idx = Math.max(0, Math.min(correctCmds, cfg.tfScoringScale.length - 1));
      return Math.round(Number(cfg.tfScoringScale[idx] || 0) * 100) / 100;
    }
    return Math.round(correctCmds * getSubjectPointsPerUnit(subj) * 100) / 100;
  }
  const mcqPts = cfg && typeof cfg.mcqPoints === 'number' ? cfg.mcqPoints : getSubjectPointsPerUnit(subj);
  return correctCmds > 0 ? Math.round(mcqPts * 100) / 100 : 0;
}

export function getSubLabel(topicId: string, subKey: string, subjectObj?: SubjectMeta | null): string {
  const subj = subjectObj || g.Zincate?.State?.activeSubject;
  if (!subj) return subKey || '';
  const t = subj.topics.find((x) => x.id === topicId);
  if (t && t.subs && t.subs[subKey]) return t.subs[subKey];
  return subKey || '';
}

export function getTagLabel(tagKey: string, subjectObj?: SubjectMeta | null): string {
  const subj = subjectObj || g.Zincate?.State?.activeSubject;
  if (subj && subj.tagLabels && subj.tagLabels[tagKey]) return subj.tagLabels[tagKey];
  return tagKey || '';
}

export const dataService = {
  SUBJECTS,
  SUBJECT_MAP,
  BANK_CACHE,
  fetchJson,
  loadCatalog,
  isCatalogLoaded,
  getSubjects,
  getSubjectById,
  loadPreviewSamples,
  getPreviewSamples,
  hasPreviewSamples,
  getRawSubjectData,
  collectRawSubjectItems,
  normalizeQuestionList,
  isSubjectDataLoaded,
  ensureSubjectDataLoaded,
  getSubjectBank,
  isSubjectReady,
  isTrueFalseItem,
  isPassageItem,
  getItemCommandCount,
  getItemAnsweredCommandCount,
  isItemFullyAnswered,
  getItemCorrectCommandCount,
  getClusterSiblings,
  isClusterComplete,
  isClusterRevealed,
  isTrueFalseRevealed,
  getSubjectPointsPerUnit,
  calcScoreFromUnits,
  getItemMaxScore,
  calcItemScore,
  getSubLabel,
  getTagLabel
};

if (g.Zincate?.register) {
  g.Zincate.register('Services.data', dataService);
}
