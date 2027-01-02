import test from 'node:test';
import assert from 'node:assert/strict';
import { installMockBrowserEnv } from './test-env.ts';

const env = installMockBrowserEnv();

const {
  readSubjectStateRaw,
  normalizeSubjectStateObj,
  safeSetItem,
  importBackupObject,
  stateStorageKey
} = await import('../src/services/storage-service.ts');
const {
  loadActiveExamSession,
  saveActiveExamSession,
  clearActiveExamSession
} = await import('../src/services/active-session-store.ts');
const { hydrateExamClock } = await import('../src/utils/exam-timer.ts');

test('legacy v2/v1 state migrates seamlessly to zincate_v3_*', () => {
  env.store.clear();
  const legacyPayload = {
    version: 2,
    progress: {
      'c1-001': { isCorrect: true, attempts: 2, wrongCount: 1, lastChoiceOrig: 0 }
    },
    starred: ['c1-001'],
    wrongPool: [],
    examHistory: [{ score: 8.4, maxScore: 10, correct: 42, total: 50 }]
  };
  env.store.set('zincate_quiz_state_v2_ptctnt', JSON.stringify(legacyPayload));

  const read = readSubjectStateRaw('ptctnt');
  assert.ok(read);
  const norm = normalizeSubjectStateObj(read);
  assert.equal(norm.version, 3);
  assert.equal(norm.starred[0], 'c1-001');
  assert.equal(norm.examHistory[0].score, 8.4);
  assert.ok(env.store.has(stateStorageKey('ptctnt')));
});

test('QuotaExceededError reclaims legacy keys and retries write', () => {
  env.store.clear();
  env.setQuotaLimit(null);
  env.store.set('zincate_quiz_old_junk', '{"x":1}');
  env.store.set('zincate_v3_session_other', '{"y":2}');
  // Set quota limit equal to current size so new key triggers QuotaExceededError
  env.setQuotaLimit(2);

  const ok = safeSetItem('zincate_v3_state_ptctnt', '{"ok":true}', { preserveSubjectId: 'ptctnt', silent: true });
  env.setQuotaLimit(null);
  assert.equal(ok, true);
  assert.equal(env.store.get('zincate_v3_state_ptctnt'), '{"ok":true}');
  assert.equal(env.store.has('zincate_quiz_old_junk'), false);
});

test('old PersistedExamSession without endsAtMs/examInstanceId hydrates safely', () => {
  env.store.clear();
  saveActiveExamSession({
    version: 3,
    subjectId: 'ptctnt',
    mode: 'exam',
    status: 'in_progress',
    examCode: 'OLD99',
    mixMode: 'matrix',
    questionIds: ['c1-001', 'c1-002'],
    itemRefs: [{ id: 'c1-001', optOrder: [0, 1, 2, 3] }, { id: 'c1-002', optOrder: [1, 0, 2, 3] }],
    currentIndex: 1,
    answers: { 'c1-001': 2 },
    durationSec: 3600,
    remainingSec: 1800,
    elapsedSeconds: 1800,
    flaggedIds: ['c1-002'],
    eliminatedByQuestion: {},
    annotationsByQuestion: {},
    updatedAt: Date.now() - 60_000
  });

  const loaded = loadActiveExamSession('ptctnt');
  assert.ok(loaded);
  assert.equal(loaded.examCode, 'OLD99');
  const clock = hydrateExamClock({
    durationSec: loaded.durationSec,
    remainingSec: loaded.remainingSec,
    startedAtMs: loaded.startedAtMs,
    endsAtMs: loaded.endsAtMs
  });
  assert.equal(clock.remainingSec, 1800);
  assert.equal(clock.isExpired, false);
  clearActiveExamSession('ptctnt');
  assert.equal(loadActiveExamSession('ptctnt'), null);
});

test('importBackupObject rejects invalid payload and accepts legacy v1 ptctnt payload', () => {
  assert.equal(importBackupObject({ hello: 'world' }), false);
  const ok = importBackupObject({
    progress: { 'c1-005': { isCorrect: false, attempts: 1, wrongCount: 1 } },
    starred: ['c1-005'],
    wrongPool: ['c1-005']
  });
  assert.equal(ok, true);
  const norm = normalizeSubjectStateObj(readSubjectStateRaw('ptctnt'));
  assert.equal(norm.wrongPool[0], 'c1-005');
});
