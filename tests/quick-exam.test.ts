import test from 'node:test';
import assert from 'node:assert/strict';
import './test-env.ts';
import {
  assembleQuickExamQuestions,
  buildSessionItem,
  computeExamResult,
  getQuickExamTargetSpec
} from '../src/engines/objective/objective-logic.ts';
import {
  calcItemScore,
  getItemCommandCount,
  getItemCorrectCommandCount,
  getItemMaxScore,
  normalizeQuestionList
} from '../src/services/data-service.ts';
import type { ObjectiveRawItem, ObjectiveSubjectState, SubjectMeta } from '../src/types/schema.ts';

function emptyState(): ObjectiveSubjectState {
  return {
    version: 3,
    settings: { instantFeedback: true, shufflePractice: true },
    progress: {},
    starred: [],
    wrongPool: [],
    examHistory: [],
    examGenCounter: 0,
    recentExamIds: []
  };
}

function makeMcq(id: string, topic: string, difficulty: 1 | 2 | 3): ObjectiveRawItem {
  return {
    id,
    type: 'mcq',
    topic,
    sub: 's1',
    difficulty,
    cognitiveLevel: difficulty === 1 ? 'nhan-biet' : difficulty === 2 ? 'thong-hieu' : 'van-dung',
    question: `Question ${id}`,
    options: ['A', 'B', 'C', 'D'],
    answer: 0,
    explanation: 'exp'
  };
}

test('ptctnt quick exam scales proportionally and normalizes score to 10.0', () => {
  const subject: SubjectMeta = {
    id: 'ptctnt', code: 'COMM004', title: 'PTCTNT', shortTitle: 'PTCTNT', subtitle: '',
    group: 'general', format: 'objective', icon: 'curriculum', status: 'ready',
    navLabels: { practice: '', exam: '', review: '' },
    examConfig: { durationMin: 60, maxScore: 10, totalItems: 50, totalCommands: 50, pointsPerUnit: 0.2, mcqPoints: 0.2, unitLabel: 'câu' },
    topics: [
      { id: 'chuong1', code: 'Ch1', title: 'Ch1', examCount: 15 },
      { id: 'chuong2', code: 'Ch2', title: 'Ch2', examCount: 20 },
      { id: 'chuong3', code: 'Ch3', title: 'Ch3', examCount: 15 }
    ],
    dataFiles: []
  };
  const raw: ObjectiveRawItem[] = [];
  ['chuong1', 'chuong2', 'chuong3'].forEach((t) => {
    for (let i = 1; i <= 30; i++) raw.push(makeMcq(`${t}-${i}`, t, ((i % 3) + 1) as 1 | 2 | 3));
  });
  const bank = normalizeQuestionList(raw, subject);
  const spec10 = getQuickExamTargetSpec(subject, 10);
  const spec15 = getQuickExamTargetSpec(subject, 15);
  assert.equal(spec10.estimatedTotalItems, 8);
  assert.equal(spec15.estimatedTotalItems, 13);

  const qs = assembleQuickExamQuestions(subject, bank, emptyState(), 'matrix', 10, 12345);
  assert.equal(qs.length, 8);
  // Every chapter should be represented in proportional 15-20-15 allocation
  assert.ok(qs.filter((q) => q.topic === 'chuong1').length >= 1);
  assert.ok(qs.filter((q) => q.topic === 'chuong2').length >= 2);
  assert.ok(qs.filter((q) => q.topic === 'chuong3').length >= 1);

  const items = qs.map((q) => buildSessionItem(q, false));
  const answers: Record<string, number> = {};
  // Answer half correctly
  items.slice(0, 4).forEach((it) => { answers[it.q.id] = 0; });
  items.slice(4).forEach((it) => { answers[it.q.id] = 1; });

  const res = computeExamResult(subject, items, answers, {
    durationSec: 600,
    remainingSec: 300,
    mixMode: 'matrix',
    examCode: 'Q10ABC',
    isQuickExam: true,
    quickDurationMin: 10,
    getItemCommandCount,
    getItemCorrectCommandCount,
    calcItemScore,
    getItemMaxScore
  });
  assert.equal(res.score, 5); // 4/8 scaled to 10.00
  assert.equal(res.maxScore, 10);
  assert.equal(res.historyEntry.isQuickExam, true);
  assert.equal(res.historyEntry.quickDurationMin, 10);
});

test('tthcm quick exam never splits passage clusters', () => {
  const subject: SubjectMeta = {
    id: 'tthcm', code: 'POLI202', title: 'TTHCM', shortTitle: 'TTHCM', subtitle: '',
    group: 'general', format: 'objective', icon: 'book', status: 'ready',
    navLabels: { practice: '', exam: '', review: '' },
    examConfig: {
      durationMin: 60, maxScore: 10, totalItems: 40, totalCommands: 40, pointsPerUnit: 0.25, mcqPoints: 0.25, unitLabel: 'câu',
      parts: [
        { id: 'part1', type: 'mcq', label: 'MCQ', count: 32, commandCount: 32, points: 8 },
        { id: 'part2', type: 'passage_cluster', clusterCount: 1, label: 'Cl1', count: 4, commandCount: 4, points: 1 },
        { id: 'part3', type: 'passage_cluster', clusterCount: 1, label: 'Cl2', count: 4, commandCount: 4, points: 1 }
      ],
      dynamicMatrix: { totalMcq: 32, allowedClusterTopics: ['chuong1'] }
    },
    topics: [{ id: 'chuong1', code: 'Ch1', title: 'Ch1', examCount: 20 }],
    dataFiles: []
  };
  const raw: ObjectiveRawItem[] = [];
  for (let i = 1; i <= 20; i++) raw.push(makeMcq(`m-${i}`, 'chuong1', ((i % 3) + 1) as 1 | 2 | 3));
  raw.push({
    id: 'cl-1',
    type: 'passage_cluster',
    topic: 'chuong1',
    difficulty: 2,
    title: 'Đoạn trích 1',
    passage: 'Nội dung ngữ liệu',
    questions: [0, 1, 2, 3].map((k) => ({
      id: `cl-1-q${k}`,
      question: `Sub ${k}`,
      options: ['A', 'B', 'C', 'D'],
      answer: 0
    }))
  });
  const bank = normalizeQuestionList(raw, subject);
  const qs = assembleQuickExamQuestions(subject, bank, emptyState(), 'matrix', 15, 77);
  const clQs = qs.filter((q) => q.clusterId === 'cl-1');
  assert.equal(clQs.length, 4, 'Passage cluster must remain completely intact (all 4 sub-questions)');
  assert.deepEqual(clQs.map((q) => q.clusterIndex), [0, 1, 2, 3]);
});

test('dggd quick exam includes both MCQ and True/False group items and scales score to 10', () => {
  const subject: SubjectMeta = {
    id: 'dggd', code: 'COMM005', title: 'DGGD', shortTitle: 'DGGD', subtitle: '',
    group: 'general', format: 'objective', icon: 'assessment', status: 'ready',
    navLabels: { practice: '', exam: '', review: '' },
    examConfig: {
      durationMin: 60, maxScore: 10, totalItems: 38, totalCommands: 47, pointsPerUnit: 0.2, mcqPoints: 0.2,
      tfScoringScale: [0, 0.1, 0.25, 0.5, 1.0], unitLabel: 'lệnh',
      parts: [
        { id: 'part1', type: 'mcq', label: 'MCQ', count: 35, commandCount: 35, points: 7 },
        { id: 'part2', type: 'true_false_group', label: 'TF', count: 3, commandCount: 12, points: 3 }
      ]
    },
    topics: [{ id: 'chuong1', code: 'Ch1', title: 'Ch1', examMcqCount: 35, examCount: 35 }],
    dataFiles: []
  };
  const raw: ObjectiveRawItem[] = [];
  for (let i = 1; i <= 20; i++) raw.push(makeMcq(`d-${i}`, 'chuong1', ((i % 3) + 1) as 1 | 2 | 3));
  raw.push({
    id: 'tf-1',
    type: 'true_false_group',
    topic: 'chuong1',
    difficulty: 3,
    cognitiveLevel: 'van-dung',
    statements: [
      { key: 'a', text: 's1', answer: true },
      { key: 'b', text: 's2', answer: false },
      { key: 'c', text: 's3', answer: true },
      { key: 'd', text: 's4', answer: false }
    ]
  });
  const bank = normalizeQuestionList(raw, subject);
  const qs = assembleQuickExamQuestions(subject, bank, emptyState(), 'matrix', 10, 9);
  assert.equal(qs.filter((q) => q.type === 'true_false_group').length, 1);
  assert.equal(qs.filter((q) => q.type === 'mcq').length, 6);
  const items = qs.map((q) => buildSessionItem(q, false));
  const answers: Record<string, unknown> = {};
  items.forEach((it) => {
    if (it.q.type === 'true_false_group') {
      answers[it.q.id] = { a: true, b: false, c: true, d: false };
    } else {
      answers[it.q.id] = 0;
    }
  });
  const res = computeExamResult(subject, items, answers, {
    durationSec: 600,
    remainingSec: 200,
    mixMode: 'matrix',
    examCode: 'DGGD10',
    isQuickExam: true,
    quickDurationMin: 10,
    getItemCommandCount,
    getItemCorrectCommandCount,
    calcItemScore,
    getItemMaxScore
  });
  assert.equal(res.score, 10);
  assert.equal(res.maxScore, 10);
  assert.equal(res.rawMaxScore, 2.2); // 6*0.2 + 1.0
});
