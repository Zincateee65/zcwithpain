/* ==========================================================================
   Zincate Study Suite — Core TypeScript Domain Schema (Phase 2)
   Single source of truth for catalog metadata, question banks, user progress,
   v3 backup payloads, and SubjectEngine plugins.
   ========================================================================== */

export type SubjectFormat = 'objective' | 'essay' | 'math-proof';
export type SubjectGroup = 'general' | 'major';
export type SubjectStatus = 'ready' | 'coming_soon' | 'beta';
export type SubjectIconKey =
  | 'curriculum'
  | 'assessment'
  | 'book'
  | 'star'
  | 'pen'
  | 'algebra'
  | 'default';

export type CognitiveLevel = 'nhan-biet' | 'thong-hieu' | 'van-dung' | 'van-dung-cao';
export type SubjectSubView = 'dashboard' | 'practice' | 'exam' | 'review';
export type ThemeMode = 'light' | 'dark';
export type ReadingLayout = 'split' | 'vertical';
export type ThemePackId = 'clean' | 'atmosphere' | 'xmas' | 'kyoto-spring' | (string & {});
export type EffectIntensity = 'full' | 'static' | 'off';

export interface SubjectNavLabels {
  practice: string;
  exam: string;
  review: string;
}

export interface ExamPartConfig {
  id: string;
  type: 'mcq' | 'true_false_group' | 'passage_cluster' | string;
  label: string;
  shortLabel?: string;
  count: number;
  commandCount?: number;
  clusterCount?: number;
  points: number;
}

export interface DynamicMatrixSubRule {
  topic: string;
  sub: string;
  min: number;
  max: number;
  weight?: number;
}

export interface DynamicMatrixConfig {
  totalMcq: number;
  maxNonFocusTotal?: number;
  allowedClusterTopics?: string[];
  focusSubs?: DynamicMatrixSubRule[];
  nonFocusSubs?: DynamicMatrixSubRule[];
  noVdTopics?: string[];
}

export interface ExamConfig {
  durationMin: number;
  durationOptions?: number[];
  maxScore?: number;
  totalPoints?: number;
  totalItems: number;
  totalCommands: number;
  pointsPerUnit?: number;
  mcqPoints?: number;
  tfScoringScale?: number[];
  scoringUnit?: 'question' | 'command' | string;
  unitLabel: string;
  matrixTitle?: string;
  setupDescription?: string;
  parts?: ExamPartConfig[];
  dynamicMatrix?: DynamicMatrixConfig;
  diffQuotas?: Record<string, Record<string, Record<string | number, number>>>;
}

export interface TopicMeta {
  id: string;
  indexNum?: string;
  code: string;
  title: string;
  shortTitle?: string;
  focusArea?: string;
  weightLabel?: string;
  examCount?: number;
  examMcqCount?: number;
  examTfCount?: number;
  examPoints?: number;
  examRangeLabel?: string;
  examRangeShort?: string;
  examPointsRangeLabel?: string;
  highDifficultyFocus?: boolean;
  highDifficultyNote?: string;
  color?: string;
  colorVar?: string;
  description?: string;
  subs?: Record<string, string>;
}

export interface BankSummary {
  totalQuestions?: number;
  theoryTotal?: number;
  q4Total?: number;
  conceptTotal?: number;
  exTotal?: number;
  totalItems?: number;
}

export interface SubjectMeta {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  group: SubjectGroup;
  format: SubjectFormat;
  icon: SubjectIconKey;
  status: SubjectStatus;
  accent?: string;
  accentDark?: string;
  accentVar?: string;
  eyebrow?: string;
  heroTitle?: string;
  heroLead?: string;
  subUnitLabel?: string;
  examMaterialsNote?: string;
  legacyStorageKey?: string;
  legacySessionKey?: string;
  navLabels: SubjectNavLabels;
  bankSummary?: BankSummary;
  questionTypes?: string[];
  tagLabels?: Record<string, string>;
  examConfig: ExamConfig;
  topics: TopicMeta[];
  dataFiles: string[];
}

export interface CatalogPayload {
  version: number;
  subjects: SubjectMeta[];
}

/* -------------------- OBJECTIVE QUESTION BANK -------------------- */
export interface McqQuestion {
  id: string;
  type: 'mcq';
  topic: string;
  sub?: string;
  difficulty: 1 | 2 | 3 | number;
  cognitiveLevel: CognitiveLevel;
  level?: string;
  tag?: string;
  context?: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  optionRationales?: string[];
  optionFeedback?: string[];
  misconceptionTags?: (string | null)[];
  misconceptions?: (string | null)[];
  takeaway?: string;
  source?: string;
  reference?: string;
  questionSetId?: string;
}

export interface TrueFalseTaskObject {
  label?: string | null;
  listStyle?: string;
  text: string;
}

export type TrueFalseTaskItem = string | TrueFalseTaskObject;

export interface TrueFalseStatement {
  id?: string;
  key: string;
  text: string;
  answer: boolean;
  cognitiveLevel?: CognitiveLevel | string;
  explanation?: string;
  correction?: string;
  misconception?: string;
  misconceptionTag?: string;
}

export interface TrueFalseGroupQuestion {
  id: string;
  type: 'true_false_group' | 'true_false';
  topic: string;
  topics?: string[];
  sub?: string;
  difficulty: 1 | 2 | 3 | number;
  cognitiveLevel: CognitiveLevel;
  tag?: string;
  context?: string;
  tasks?: TrueFalseTaskItem[];
  prompt?: string;
  question?: string;
  statements: TrueFalseStatement[];
  takeaway?: string;
  source?: string;
}

export interface PassageSubQuestion {
  id: string;
  type?: 'mcq' | 'passage_mcq';
  topic?: string;
  sub?: string;
  difficulty?: 1 | 2 | 3 | number;
  cognitiveLevel?: CognitiveLevel;
  tag?: string;
  role?: string;
  question: string;
  options: string[];
  answer: number;
  explanation?: string;
  takeaway?: string;
  source?: string;
}

export interface PassageClusterQuestion {
  id: string;
  type: 'passage_cluster';
  topic: string;
  topics?: string[];
  sub?: string;
  difficulty: 1 | 2 | 3 | number;
  cognitiveLevel?: CognitiveLevel;
  tag?: string;
  title?: string;
  passage: string;
  source?: string;
  sourceTitle?: string;
  sourceOrg?: string;
  sourceDate?: string;
  sourceUrl?: string;
  takeaway?: string;
  questions: PassageSubQuestion[];
}

export type ObjectiveRawItem = McqQuestion | TrueFalseGroupQuestion | PassageClusterQuestion;

export interface NormalizedObjectiveQuestion {
  id: string;
  type: 'mcq' | 'true_false_group' | 'passage_mcq';
  originalType?: string;
  topic: string;
  sub?: string;
  difficulty: number;
  cognitiveLevel?: CognitiveLevel | string;
  level?: string;
  tag?: string;
  context?: string;
  tasks?: TrueFalseTaskItem[];
  question?: string;
  prompt?: string;
  options?: string[];
  answer?: number;
  explanation?: string;
  optionRationales?: string[] | null;
  misconceptionTags?: (string | null)[] | null;
  statements?: TrueFalseStatement[];
  clusterId?: string;
  clusterIndex?: number;
  clusterSize?: number;
  clusterTitle?: string;
  passage?: string;
  clusterSource?: string;
  clusterSourceTitle?: string;
  clusterSourceOrg?: string;
  clusterSourceDate?: string;
  clusterSourceUrl?: string;
  clusterTopics?: string[];
  takeaway?: string;
  source?: string;
  [key: string]: unknown;
}

export interface NormalizedTopicBucket extends TopicMeta {
  questions: NormalizedObjectiveQuestion[];
}

export interface NormalizedObjectiveBank {
  topics: NormalizedTopicBucket[];
  topicMap: Map<string, NormalizedTopicBucket>;
  allQuestions: NormalizedObjectiveQuestion[];
  qMap: Map<string, NormalizedObjectiveQuestion>;
  clusterMap: Map<string, PassageClusterQuestion>;
}

export type PreviewSamplesMap = Record<string, ObjectiveRawItem[]>;

/* -------------------- ESSAY QUESTION BANK (MATH352A) -------------------- */
export interface EssayChapterMeta {
  id: number | string;
  title: string;
  [key: string]: unknown;
}

export interface EssayTheoryItem {
  id: string;
  chapter: number;
  title: string;
  body: string;
  example?: string;
  essay: string;
  examSlot?: 'q1' | 'q23' | string;
  cluster?: string;
  requiresDomain?: boolean;
  [key: string]: unknown;
}

export interface EssayPracticalStep {
  label: string;
  content: string;
  [key: string]: unknown;
}

export interface EssayPracticalItem {
  id: string;
  title: string;
  type: 'polya' | 'intellectual' | string;
  isRealWorld?: boolean;
  difficulty: 'moderate' | 'advanced' | string;
  domain?: string;
  statement: string;
  figure?: string;
  figureCaption?: string;
  pedagogicalGuide?: {
    steps: EssayPracticalStep[];
    extension?: string;
    [key: string]: unknown;
  };
  rubric?: string[];
  [key: string]: unknown;
}

export interface EssayPastExamQuestion {
  number: number;
  points: number;
  prompt: string;
  theoryRef?: string;
  practicalRef?: string;
  [key: string]: unknown;
}

export interface EssayPastExam {
  id: string;
  title: string;
  questions: EssayPastExamQuestion[];
  [key: string]: unknown;
}

export interface EssayBank {
  chapters: EssayChapterMeta[];
  theory: EssayTheoryItem[];
  practical: EssayPracticalItem[];
  pastExams: EssayPastExam[];
}

/* -------------------- MATH PROOF BANK (MATH211A) -------------------- */
export interface MathConceptItem {
  id: string;
  chapter: number;
  type: 'definition' | 'theorem' | 'hierarchy' | string;
  title: string;
  statement: string;
  intuition: string;
  textbookRef: string;
  [key: string]: unknown;
}

export interface MathAlgorithmItem {
  id: string;
  chapter: number;
  title: string;
  whenToUse: string;
  commonMistakes: string;
  steps: string[];
  workedExample: {
    problem: string;
    solutionLines: string[];
  };
  [key: string]: unknown;
}

export interface MathExampleItem {
  id: string;
  chapter: number;
  title: string;
  prompt: string;
  example: string | string[];
  proof: string | string[];
  [key: string]: unknown;
}

export interface MathExerciseStep {
  label: string;
  content: string | string[];
}

export interface MathRubricItem {
  pts: number;
  desc?: string;
  text?: string;
  [key: string]: unknown;
}

export interface MathExerciseItem {
  id: string;
  chapter: number;
  difficulty: 'standard' | 'clc' | 'challenge' | string;
  proofKind?: 'quy-trinh' | 'ly-thuyet' | string;
  statement: string;
  solutionSteps: MathExerciseStep[];
  rubric: (string | MathRubricItem)[];
  [key: string]: unknown;
}

export interface MathPastExamQuestion {
  chapter: number;
  points: number;
  statement: string;
  solutionHint: string;
  rubric: MathRubricItem[];
  [key: string]: unknown;
}

export interface MathPastExam {
  id: string;
  title?: string;
  totalPoints?: number;
  questions: MathPastExamQuestion[];
  [key: string]: unknown;
}

export interface MathExamBankItem {
  id: string;
  slot: number;
  chapter: number;
  chapters: number[];
  points: number;
  statement: string;
  solutionHint: string;
  rubric: MathRubricItem[];
  [key: string]: unknown;
}

export interface MathProofBank {
  concepts: MathConceptItem[];
  algorithms: MathAlgorithmItem[];
  examples: MathExampleItem[];
  calcExercises: MathExerciseItem[];
  proofExercises: MathExerciseItem[];
  pastExams: MathPastExam[];
  examBank: MathExamBankItem[];
}

/* -------------------- USER PROGRESS & BACKUP V3 -------------------- */
export interface ObjectiveQuestionProgress {
  type?: 'mcq' | 'true_false_group';
  lastChoiceOrig?: number;
  lastChoiceTF?: Record<string, boolean>;
  correctCommands?: number;
  totalCommands?: number;
  isCorrect: boolean;
  attempts: number;
  correctCount?: number;
  wrongCount: number;
  optionCounts?: number[];
  statementStats?: Record<string, { attempts: number; correct: number }>;
  updatedAt?: number;
}

export interface ObjectiveExamHistoryItem {
  id?: string;
  score: number;
  maxScore?: number;
  rawScore?: number;
  rawMaxScore?: number;
  isQuickExam?: boolean;
  quickDurationMin?: number;
  correct?: number;
  total?: number;
  durationSec?: number;
  elapsedSec?: number;
  examCode?: string | null;
  completedAt?: number | string;
  [key: string]: unknown;
}

export interface ObjectiveSubjectState {
  version: number;
  settings: {
    instantFeedback: boolean;
    shufflePractice: boolean;
  };
  progress: Record<string, ObjectiveQuestionProgress>;
  starred: string[];
  wrongPool: string[];
  examHistory: ObjectiveExamHistoryItem[];
  examGenCounter: number;
  recentExamIds: string[];
}

export interface EssaySubjectState {
  version: number;
  format: 'essay';
  mastery: Record<string, 'none' | 'frame' | 'mastered'>;
  starred: string[];
  notes: Record<string, string>;
  practicalDone: Record<string, boolean>;
  practicalNotes: Record<string, string>;
  prefs: {
    answerMode: 'quick' | 'essay';
    activeRecall: boolean;
    cloze: boolean;
    showExample: boolean;
  };
  examHistory: Record<string, unknown>[];
}

export interface MathProofSubjectState {
  format: 'zincate-math-proof-v1' | string;
  conceptStatus: Record<string, 'mastered' | 'review' | string>;
  algoStatus: Record<string, 'mastered' | 'review' | string>;
  exampleStatus: Record<string, 'mastered' | 'review' | string>;
  exStatus: Record<string, 'stuck' | 'review' | 'mastered' | string>;
  starred: string[];
  notes: Record<string, string>;
  examHistory: Record<string, unknown>[];
}

export type UserSubjectProgress =
  | ObjectiveSubjectState
  | EssaySubjectState
  | MathProofSubjectState;

export interface GlobalSettings {
  theme: ThemeMode;
  fontScale: number;
  readingLayout: ReadingLayout;
  themePack?: ThemePackId;
  atmosphereMode?: EffectIntensity;
  reducedMotion?: boolean;
  pageTransitions?: boolean;
}

export interface BackupPayloadV3 {
  format: 'zincate-study-backup-v3';
  version: 3;
  author: 'Zincate';
  exportedAt: string;
  global: GlobalSettings;
  subjects: Record<string, UserSubjectProgress>;
}

/* -------------------- SUBJECT ENGINE PLUGIN CONTRACT -------------------- */
export interface SubjectDraftSummary {
  kind: 'exam' | 'practice' | string;
  route: string;
  label: string;
  answeredCount: number;
  totalCount: number;
}

export interface LobbySubjectSummary {
  totalItems: number;
  completedItems: number;
  progressCurrent: number;
  progressMax: number;
  progressPct: number;
  progressLabel: string;
  metaLabel: string;
  draft: SubjectDraftSummary | null;
}

export interface DashboardProgressMetric {
  done: number;
  total: number;
  pct: number;
  label: string;
}

export interface EnginePrintRequest {
  examData?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface SubjectEngine {
  id: SubjectFormat;
  usesCustomDom: boolean;
  loadBank: (subject: SubjectMeta, opts?: { force?: boolean }) => Promise<boolean>;
  activate: (subject: SubjectMeta) => void;
  deactivate: (subject: SubjectMeta | null) => void;
  renderView: (subject: SubjectMeta, viewName: SubjectSubView) => void;
  handleKeydown: (subject: SubjectMeta, event: KeyboardEvent, viewName: string) => boolean;
  getLobbySummary: (subject: SubjectMeta) => LobbySubjectSummary;
  getNavBadgeCount: (subject: SubjectMeta) => number;
  getDashboardProgress: (subject: SubjectMeta) => DashboardProgressMetric | null;
  exportState: (subjectId: string) => UserSubjectProgress;
  importState: (subjectId: string, raw: unknown) => UserSubjectProgress;
  resetState: (subjectId: string, subject: SubjectMeta | null) => void;
  hasMeaningfulState: (raw: unknown) => boolean;
  stopTimer: () => void;
  getPrintDocument: (subject: SubjectMeta, options: EnginePrintRequest) => unknown;
}
