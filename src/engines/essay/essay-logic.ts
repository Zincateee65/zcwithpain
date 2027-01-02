/* ==========================================================================
   Zincate Essay Engine — Pure Business Logic (TypeScript, zero DOM)
   Zero hardcoded subject codes ("MATH352A") or fixed item counts ("41 câu").
   ========================================================================== */
import type {
  EssayBank,
  EssayPracticalItem,
  EssaySubjectState,
  EssayTheoryItem,
  SubjectMeta
} from '../../types/schema';
import { computeRemainingSec } from '../../utils/exam-timer';

export interface EssayExamQuestion {
  number: number;
  points: number;
  slot?: string;
  part?: string;
  prompt: string;
  theoryRef?: string;
  practicalRef?: string;
  q4Type?: string;
  cluster?: string | null;
  domain?: string | null;
  figure?: string;
  figureCaption?: string;
}

export interface EssayExamBlueprint {
  id: string;
  mode: string;
  title: string;
  meta?: string;
  examCode?: string;
  durationSec: number;
  questions: EssayExamQuestion[];
}

export interface EssayExamDraft {
  status: 'active' | 'grading' | string;
  examInstanceId?: string;
  title: string;
  durationSec: number;
  remainingSec: number;
  startedAtMs?: number | null;
  endsAtMs?: number | null;
  questions: EssayExamQuestion[];
  drafts: Record<string, string>;
  scores?: Record<string, number>;
  exam?: EssayExamBlueprint;
}

const DEFAULT_MATH_DOMAINS = [
  'Đại số và Một số yếu tố giải tích',
  'Hình học và Đo lường',
  'Thống kê và Xác suất'
];

export function defaultEssayState(): EssaySubjectState {
  return {
    version: 2,
    format: 'essay',
    mastery: {},
    starred: [],
    notes: {},
    practicalDone: {},
    practicalNotes: {},
    prefs: {
      answerMode: 'quick',
      activeRecall: false,
      cloze: false,
      showExample: true
    },
    examHistory: []
  };
}

export function normalizeEssayState(raw: unknown): EssaySubjectState {
  const base = defaultEssayState();
  if (!raw || typeof raw !== 'object') return base;
  const p = raw as Record<string, unknown>;
  if (p.mastery && typeof p.mastery === 'object') {
    Object.entries(p.mastery as Record<string, unknown>).forEach(([k, v]) => {
      if (v === 'none' || v === 'frame' || v === 'mastered') base.mastery[k] = v;
    });
  }
  if (Array.isArray(p.starred)) {
    base.starred = Array.from(new Set(p.starred.filter((x): x is string => typeof x === 'string')));
  }
  if (p.notes && typeof p.notes === 'object') {
    Object.entries(p.notes as Record<string, unknown>).forEach(([k, v]) => {
      if (typeof v === 'string') base.notes[k] = v;
    });
  }
  if (p.practicalDone && typeof p.practicalDone === 'object') {
    Object.entries(p.practicalDone as Record<string, unknown>).forEach(([k, v]) => {
      if (v) base.practicalDone[k] = true;
    });
  }
  if (p.practicalNotes && typeof p.practicalNotes === 'object') {
    Object.entries(p.practicalNotes as Record<string, unknown>).forEach(([k, v]) => {
      if (typeof v === 'string') base.practicalNotes[k] = v;
    });
  }
  if (p.prefs && typeof p.prefs === 'object') {
    const pr = p.prefs as Record<string, unknown>;
    base.prefs = {
      answerMode: pr.answerMode === 'essay' ? 'essay' : 'quick',
      activeRecall: Boolean(pr.activeRecall),
      cloze: Boolean(pr.cloze),
      showExample: pr.showExample !== false
    };
  }
  if (Array.isArray(p.examHistory)) {
    base.examHistory = (p.examHistory as EssaySubjectState['examHistory']).slice(0, 60);
  }
  return base;
}

export function getEssayBankFromRaw(raw: unknown): EssayBank {
  const d = (raw && typeof raw === 'object' ? raw : {}) as Partial<EssayBank>;
  return {
    chapters: Array.isArray(d.chapters) ? d.chapters : [],
    theory: Array.isArray(d.theory) ? d.theory : [],
    practical: Array.isArray(d.practical) ? d.practical : [],
    pastExams: Array.isArray(d.pastExams) ? d.pastExams : []
  };
}

export function formatEssayTimer(sec: number): string {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function computeEssaySummary(
  subject: SubjectMeta | null | undefined,
  bank: EssayBank,
  st: EssaySubjectState,
  draft?: EssayExamDraft | null
) {
  let theoryTotal = bank.theory.length;
  let q4Total = bank.practical.length;
  let masteredCount = 0;
  let frameCount = 0;
  let q4DoneCount = 0;

  if (theoryTotal > 0) {
    masteredCount = bank.theory.filter((q) => st.mastery[q.id] === 'mastered').length;
    frameCount = bank.theory.filter((q) => st.mastery[q.id] === 'frame').length;
    q4DoneCount = bank.practical.filter((p) => st.practicalDone[p.id]).length;
  } else {
    const sum = subject?.bankSummary || {};
    theoryTotal = sum.theoryTotal || 0;
    q4Total = sum.q4Total || 0;
    const vals = Object.values(st.mastery || {});
    masteredCount = vals.filter((v) => v === 'mastered').length;
    frameCount = vals.filter((v) => v === 'frame').length;
    q4DoneCount = Object.values(st.practicalDone || {}).filter(Boolean).length;
  }

  const bestScore = st.examHistory.length
    ? Math.max(...st.examHistory.map((h) => Number(h.score) || 0))
    : null;

  let draftLabel: string | null = null;
  let draftAnswered = 0;
  const draftTotal = draft && Array.isArray(draft.questions) ? draft.questions.length : 0;
  if (draft && draft.status === 'active' && draftTotal > 0) {
    const filled = Object.values(draft.drafts || {}).filter((v) => String(v || '').trim().length > 0).length;
    draftAnswered = filled;
    const rem = typeof draft.endsAtMs === 'number'
      ? computeRemainingSec(draft.endsAtMs)
      : draft.remainingSec;
    draftLabel = `Đang thi tự luận dở: ${filled}/${draftTotal} câu${draft.durationSec > 0 ? ` • Còn ${formatEssayTimer(rem)}` : ''}`;
  } else if (draft && draft.status === 'grading' && draftTotal > 0) {
    draftAnswered = draftTotal;
    draftLabel = `Có bài thi tự luận chờ tự chấm điểm (${draft.title})`;
  }

  return {
    theoryTotal,
    q4Total,
    masteredCount,
    frameCount,
    q4DoneCount,
    starredCount: st.starred.length,
    unmasteredCount: Math.max(0, theoryTotal - masteredCount),
    bestScore,
    draftLabel,
    draftAnswered,
    draftTotal
  };
}

function pickRandom<T>(arr: readonly T[]): T | null {
  if (!arr.length) return null;
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: readonly T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateClcMatrixExam(
  bank: EssayBank,
  sourceFilter: 'clc-moderate' | 'clc' | 'realworld' | 'all' = 'clc-moderate',
  durationMin = 90
): EssayExamBlueprint {
  const q1Pool = bank.theory.filter((q) => q.examSlot === 'q1');
  const q23Pool = bank.theory.filter((q) => q.examSlot === 'q23');

  const q1: EssayTheoryItem | null = pickRandom(q1Pool.length ? q1Pool : bank.theory);
  const q2: EssayTheoryItem | null = pickRandom(q23Pool.length ? q23Pool : bank.theory);
  const q3Candidates = q23Pool.filter((q) => !q2 || (q.id !== q2.id && q.cluster !== q2.cluster));
  const fallbackQ3 = q23Pool.filter((q) => !q2 || q.id !== q2.id);
  const q3: EssayTheoryItem | null = pickRandom(q3Candidates.length ? q3Candidates : fallbackQ3);

  const domains = shuffle(DEFAULT_MATH_DOMAINS);
  const domain2 = domains[0];
  const domain3 = domains[1];

  let q4Pool: EssayPracticalItem[] = bank.practical.slice();
  if (sourceFilter === 'clc-moderate') {
    q4Pool = q4Pool.filter((p) => p.difficulty !== 'advanced');
  } else if (sourceFilter === 'clc') {
    q4Pool = q4Pool.filter((p) => p.track === 'CLC');
  } else if (sourceFilter === 'realworld') {
    q4Pool = q4Pool.filter((p) => p.isRealWorld);
  }
  if (!q4Pool.length) q4Pool = bank.practical.slice();

  const polyaPool = q4Pool.filter((p) => p.type === 'polya');
  const intelPool = q4Pool.filter((p) => p.type === 'intellectual');
  const q4 = polyaPool.length && intelPool.length
    ? (Math.random() < 0.75 ? pickRandom(polyaPool) : pickRandom(intelPool))
    : pickRandom(q4Pool);

  const questions: EssayExamQuestion[] = [];
  if (q1) {
    questions.push({
      number: 1,
      points: 2.0,
      slot: 'q1',
      part: 'Phần I — Lý thuyết chung (8,0 điểm)',
      prompt: `${q1.title}.`,
      theoryRef: q1.id,
      cluster: null,
      domain: null
    });
  }
  if (q2) {
    questions.push({
      number: 2,
      points: 3.0,
      slot: 'q2',
      part: 'Phần I — Lý thuyết chung (8,0 điểm)',
      prompt: q2.requiresDomain
        ? `${q2.title}. Lấy ví dụ minh họa thuộc mạch kiến thức ${domain2}${q2.title.includes('Toán THPT') ? '' : ' (Toán THPT)'}.`
        : `${q2.title} (Liên hệ minh họa thuộc mạch kiến thức ${domain2}).`,
      theoryRef: q2.id,
      cluster: q2.cluster || null,
      domain: domain2
    });
  }
  if (q3) {
    questions.push({
      number: 3,
      points: 3.0,
      slot: 'q3',
      part: 'Phần I — Lý thuyết chung (8,0 điểm)',
      prompt: q3.requiresDomain
        ? `${q3.title}. Lấy ví dụ minh họa thuộc mạch kiến thức ${domain3}${q3.title.includes('Toán THPT') ? '' : ' (Toán THPT)'}.`
        : `${q3.title} (Liên hệ minh họa thuộc mạch kiến thức ${domain3}).`,
      theoryRef: q3.id,
      cluster: q3.cluster || null,
      domain: domain3
    });
  }
  if (q4) {
    const q4Directive = q4.type === 'polya'
      ? 'Hướng dẫn học sinh giải bài toán sau theo phương pháp 4 bước của G. Polya:'
      : 'Phân tích các cơ hội rèn luyện hoạt động trí tuệ chung cho học sinh thông qua việc dạy học giải bài toán sau:';
    questions.push({
      number: 4,
      points: 2.0,
      slot: 'q4',
      part: 'Phần II — Thực hành sư phạm (2,0 điểm)',
      prompt: `${q4Directive}\n\n${q4.statement}`,
      practicalRef: q4.id,
      q4Type: q4.type,
      domain: q4.domain
    });
  }

  const metaMap: Record<string, string> = {
    'clc-moderate': 'Chuẩn CLC — Mức vừa',
    clc: 'Chuẩn CLC (đầy đủ)',
    realworld: 'Chỉ bài thực tiễn',
    all: 'Tổng hợp đầy đủ'
  };

  return {
    id: `clc-${Date.now()}`,
    mode: 'clc',
    title: 'Đề thi thử chuẩn Ma trận cuối kỳ',
    meta: `Nguồn Câu 4: ${metaMap[sourceFilter] || 'Tổng hợp'}`,
    durationSec: durationMin * 60,
    questions
  };
}

export function generateCustomEssayExam(
  bank: EssayBank,
  preset: '2q-theory' | '2q-q4' | '3q',
  durationMin: number
): EssayExamBlueprint {
  const full = generateClcMatrixExam(bank, 'all', durationMin);
  let qs: EssayExamQuestion[] = [];
  let title = 'Đề luyện nhanh tùy chọn';
  if (preset === '2q-theory') {
    qs = full.questions.slice(0, 2);
    title = 'Luyện nhanh 2 câu Lý thuyết (Câu 1 + Câu 2)';
  } else if (preset === '2q-q4' && full.questions.length >= 4) {
    qs = [full.questions[1], full.questions[3]];
    title = 'Luyện nhanh 2 câu (Lý thuyết 3đ + Thực hành Câu 4)';
  } else if (full.questions.length >= 4) {
    qs = [full.questions[0], full.questions[1], full.questions[3]];
    title = 'Luyện nhanh 3 câu (Câu 1 + Câu 2 + Câu 4)';
  } else {
    qs = full.questions;
  }
  qs = qs.map((q, i) => ({ ...q, number: i + 1 }));
  return {
    id: `custom-${Date.now()}`,
    mode: 'custom',
    title,
    meta: durationMin > 0 ? `Thời lượng ${durationMin} phút` : 'Không giới hạn thời gian',
    durationSec: durationMin > 0 ? durationMin * 60 : 0,
    questions: qs
  };
}

export function enrichEssayExamForPrint(
  examObj: EssayExamBlueprint,
  bank: EssayBank,
  fallbackCode?: string | null
): Record<string, unknown> {
  const theoryMap = new Map(bank.theory.map((t) => [t.id, t]));
  const practicalMap = new Map(bank.practical.map((p) => [p.id, p]));
  const examCode = examObj.examCode || fallbackCode || String(100 + Math.floor(Math.random() * 900));

  const enrichedQuestions = examObj.questions.map((q, idx) => {
    const tRef = q.theoryRef ? theoryMap.get(q.theoryRef) : null;
    const pRef = q.practicalRef ? practicalMap.get(q.practicalRef) : null;
    const rubric: string[] = [];
    if (pRef && Array.isArray(pRef.rubric)) {
      rubric.push(...pRef.rubric);
    } else if (tRef) {
      rubric.push(`Trình bày đầy đủ ý chính & cấu trúc lý thuyết: ${tRef.title}.`);
      if (tRef.example) rubric.push('Lấy ví dụ minh họa chính xác, phù hợp mạch kiến thức.');
    }
    const solutionLines: string[] = [];
    if (tRef) {
      if (tRef.body) solutionLines.push(tRef.body);
      if (tRef.example) solutionLines.push(`Ví dụ minh họa:\n${tRef.example}`);
    } else if (pRef && pRef.pedagogicalGuide?.steps) {
      pRef.pedagogicalGuide.steps.forEach((st) => {
        solutionLines.push(`${st.title}: ${st.content}`);
      });
    }
    return {
      ...q,
      number: q.number || idx + 1,
      figure: q.figure || pRef?.figure || undefined,
      figureCaption: q.figureCaption || pRef?.figureCaption || undefined,
      rubric,
      solution: solutionLines.join('\n\n')
    };
  });

  return {
    ...examObj,
    examCode,
    durationMin: Math.round((examObj.durationSec || 5400) / 60),
    questions: enrichedQuestions
  };
}
