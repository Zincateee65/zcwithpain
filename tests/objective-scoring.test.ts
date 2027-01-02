import test from 'node:test';
import assert from 'node:assert/strict';
import './test-env.ts';
import { computeExamResult } from '../src/engines/objective/objective-logic.ts';
import {
  calcItemScore,
  getItemCommandCount,
  getItemCorrectCommandCount,
  getItemMaxScore
} from '../src/services/data-service.ts';
import type { SubjectMeta } from '../src/types/schema.ts';

const ptctntSubject: SubjectMeta = {
  id: 'ptctnt',
  code: 'COMM004',
  title: 'PTCTNT',
  shortTitle: 'PTCTNT',
  subtitle: '',
  group: 'general',
  format: 'objective',
  icon: 'curriculum',
  status: 'ready',
  navLabels: { practice: '', exam: '', review: '' },
  examConfig: {
    durationMin: 60,
    maxScore: 10,
    totalItems: 2,
    totalCommands: 2,
    pointsPerUnit: 0.2,
    mcqPoints: 0.2,
    unitLabel: 'câu'
  },
  topics: [
    { id: 'chuong1', code: 'Ch.1', title: 'Chương 1' },
    { id: 'chuong2', code: 'Ch.2', title: 'Chương 2' }
  ],
  dataFiles: []
};

const dggdSubject: SubjectMeta = {
  ...ptctntSubject,
  id: 'dggd',
  code: 'COMM005',
  examConfig: {
    durationMin: 60,
    maxScore: 10,
    totalItems: 2,
    totalCommands: 5,
    pointsPerUnit: 0.2,
    mcqPoints: 0.2,
    tfScoringScale: [0, 0.1, 0.25, 0.5, 1.0],
    unitLabel: 'lệnh'
  }
};

test('MCQ grading calculates exact scores and topic breakdown', () => {
  const items = [
    {
      q: { id: 'q1', type: 'mcq' as const, topic: 'chuong1', difficulty: 1, options: ['A', 'B', 'C', 'D'], answer: 0 },
      optOrder: [2, 0, 1, 3],
      displayOptions: ['C', 'A', 'B', 'D'],
      correctIdx: 1
    },
    {
      q: { id: 'q2', type: 'mcq' as const, topic: 'chuong2', difficulty: 2, options: ['A', 'B', 'C', 'D'], answer: 3 },
      optOrder: [0, 1, 2, 3],
      displayOptions: ['A', 'B', 'C', 'D'],
      correctIdx: 3
    }
  ];
  const res = computeExamResult(ptctntSubject, items, { q1: 1, q2: 0 }, {
    durationSec: 3600,
    remainingSec: 3000,
    mixMode: 'matrix',
    examCode: 'ABC123',
    getItemCommandCount,
    getItemCorrectCommandCount,
    calcItemScore,
    getItemMaxScore
  });
  assert.equal(res.correctUnits, 1);
  assert.equal(res.totalUnits, 2);
  assert.equal(res.score, 0.2);
  assert.equal(res.maxScore, 0.4);
  assert.equal(res.elapsedSec, 600);
  assert.equal(res.topicRows.length, 2);
  assert.equal(res.topicRows[0].score, 0.2);
  assert.equal(res.topicRows[1].score, 0);
});

test('True/False progressive scale [0, 0.1, 0.25, 0.5, 1.0] scores accurately', () => {
  const tfItem = {
    q: {
      id: 'tf1',
      type: 'true_false_group' as const,
      topic: 'chuong1',
      difficulty: 3,
      statements: [
        { key: 'a', text: '1', answer: true },
        { key: 'b', text: '2', answer: false },
        { key: 'c', text: '3', answer: true },
        { key: 'd', text: '4', answer: false }
      ]
    }
  };
  assert.equal(calcItemScore(tfItem, { a: false, b: true, c: false, d: true }, dggdSubject), 0);
  assert.equal(calcItemScore(tfItem, { a: true, b: true, c: false, d: true }, dggdSubject), 0.1);
  assert.equal(calcItemScore(tfItem, { a: true, b: false, c: false, d: true }, dggdSubject), 0.25);
  assert.equal(calcItemScore(tfItem, { a: true, b: false, c: true, d: true }, dggdSubject), 0.5);
  assert.equal(calcItemScore(tfItem, { a: true, b: false, c: true, d: false }, dggdSubject), 1.0);
  assert.equal(getItemMaxScore(tfItem, dggdSubject), 1.0);
  // Unanswered scores 0
  assert.equal(calcItemScore(tfItem, undefined, dggdSubject), 0);
});

test('Passage cluster sub-questions grade independently with 0.25 pts each', () => {
  const tthcmSubject: SubjectMeta = {
    ...ptctntSubject,
    id: 'tthcm',
    examConfig: { ...ptctntSubject.examConfig, pointsPerUnit: 0.25, mcqPoints: 0.25 }
  };
  const items = [
    {
      q: { id: 'p1', type: 'passage_mcq' as const, topic: 'chuong1', clusterId: 'cl1', clusterIndex: 0, difficulty: 2, options: ['A', 'B', 'C', 'D'], answer: 2 },
      optOrder: [0, 1, 2, 3],
      displayOptions: ['A', 'B', 'C', 'D'],
      correctIdx: 2
    },
    {
      q: { id: 'p2', type: 'passage_mcq' as const, topic: 'chuong1', clusterId: 'cl1', clusterIndex: 1, difficulty: 2, options: ['A', 'B', 'C', 'D'], answer: 1 },
      optOrder: [1, 0, 2, 3],
      displayOptions: ['B', 'A', 'C', 'D'],
      correctIdx: 0
    }
  ];
  const res = computeExamResult(tthcmSubject, items, { p1: 2, p2: 0 }, {
    durationSec: 3600,
    remainingSec: 2000,
    mixMode: 'matrix',
    examCode: 'HCM01',
    getItemCommandCount,
    getItemCorrectCommandCount,
    calcItemScore,
    getItemMaxScore
  });
  assert.equal(res.score, 0.5);
  assert.equal(res.maxScore, 0.5);
  assert.equal(res.correctUnits, 2);
});
