/* ==========================================================================
   Zincate PDF Export — Shared TypeScript Interfaces
   ========================================================================== */
import type { SubjectFormat, SubjectMeta, TrueFalseTaskItem } from '../../types/schema';

export type PrintContentMode = 'exam-only' | 'exam-with-key' | 'exam-with-explanations';

export interface PrintDatasetBase {
  format: SubjectFormat;
  subjectId: string;
  subjectCode: string;
  subjectTitle: string;
  examCode: string;
  durationMin: number;
  materialsNote: string;
  maxScore: number;
  examTitle: string;
  examMode: string;
  tfScoringScale: number[] | null;
}

export interface PrintMcqItem {
  type: 'mcq' | 'passage_mcq';
  number: number;
  context: string;
  question: string;
  options: string[];
  correctIdx: number;
  correctLetter: string;
  explanation: string;
}

export interface PrintClusterGroup {
  passage: string;
  source: string;
  sourceTitle: string;
  sourceOrg: string;
  sourceDate: string;
  startNum: number;
  endNum: number;
  questions: PrintMcqItem[];
}

export interface PrintTrueFalseStatement {
  key: string;
  text: string;
  answer: boolean;
  explanation: string;
  correction: string;
}

export interface PrintTrueFalseGroup {
  type: 'true_false_group';
  number: number;
  context: string;
  tasks: TrueFalseTaskItem[];
  prompt: string;
  statements: PrintTrueFalseStatement[];
  takeaway: string;
}

export interface ObjectivePrintDataset extends PrintDatasetBase {
  format: 'objective';
  mcqs: PrintMcqItem[];
  clusters: PrintClusterGroup[];
  tfGroups: PrintTrueFalseGroup[];
  allMcqs: PrintMcqItem[];
  allItems: (PrintMcqItem | PrintTrueFalseGroup)[];
  hasMultipleParts: boolean;
  part1Points: number | null;
  part2Points: number | null;
}

export interface EssayPrintQuestion {
  number: number;
  points: number;
  part: string;
  promptHtml: string;
  statementText: string;
  figureUrl: string;
  figureCaption: string;
  rubricLines: string[];
  answerHtml: string;
  exampleHtml: string;
  steps: { label: string; content?: string }[];
  extensionHtml: string;
}

export interface EssayPrintDataset extends PrintDatasetBase {
  format: 'essay';
  questions: EssayPrintQuestion[];
}

export interface MathProofPrintQuestion {
  number: number;
  label: string;
  points: number;
  statement: string;
  solutionHint: string;
  rubric: (string | { pts: number; desc?: string; text?: string })[];
}

export interface MathProofPrintDataset extends PrintDatasetBase {
  format: 'math-proof';
  questions: MathProofPrintQuestion[];
}

export type PrintDataset = ObjectivePrintDataset | EssayPrintDataset | MathProofPrintDataset;

export interface PrintOptions {
  mode?: PrintContentMode;
}

export interface PrintModalContext {
  subject?: SubjectMeta;
  hasActiveExam?: boolean;
  getCurrentExamData?: () => Record<string, unknown> | null;
  generateNewExamData?: (excludeCode?: string | null) => Record<string, unknown> | null;
  openModalFn?: () => void;
  closeModalFn?: () => void;
  onToast?: (msg: string) => void;
}
