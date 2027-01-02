import test from 'node:test';
import assert from 'node:assert/strict';
import { installMockBrowserEnv } from './test-env.ts';
import type { ObjectiveRawItem, SubjectMeta } from '../src/types/schema.ts';

installMockBrowserEnv();

const {
  MAX_SHARE_URL_LENGTH,
  buildSharedExamPayload,
  buildSharedPracticeFilterPayload,
  buildSharedPracticeListPayload,
  buildSharedQuestionPayload,
  decodeShareToken,
  encodeSharePayload,
  lehmerToPerm,
  permToLehmer,
  resolveSharedPayload
} = await import('../src/services/share-codec.ts');
const { normalizeQuestionList } = await import('../src/services/data-service.ts');

const subject: SubjectMeta = {
  id: 'ptctnt', code: 'COMM004', title: 'PTCTNT', shortTitle: 'PTCTNT', subtitle: '',
  group: 'general', format: 'objective', icon: 'curriculum', status: 'ready',
  navLabels: { practice: '', exam: '', review: '' },
  examConfig: { durationMin: 60, maxScore: 10, totalItems: 50, totalCommands: 50, pointsPerUnit: 0.2, unitLabel: 'câu' },
  topics: [{ id: 'chuong1', code: 'Ch1', title: 'Ch1' }, { id: 'chuong2', code: 'Ch2', title: 'Ch2' }],
  dataFiles: []
};

function makeBank(count = 60) {
  const raw: ObjectiveRawItem[] = [];
  for (let i = 1; i <= count; i++) {
    const ch = i <= 30 ? 'chuong1' : 'chuong2';
    raw.push({
      id: `ptctnt-${ch}-q${String(i).padStart(3, '0')}`,
      type: 'mcq',
      topic: ch,
      difficulty: ((i % 3) + 1) as 1 | 2 | 3,
      cognitiveLevel: 'thong-hieu',
      question: `Câu hỏi ${i}`,
      options: [`A${i}`, `B${i}`, `C${i}`, `D${i}`],
      answer: i % 4,
      explanation: `Giải thích ${i}`
    });
  }
  return normalizeQuestionList(raw, subject);
}

test('permToLehmer and lehmerToPerm round-trip all 24 4-option permutations', () => {
  const perms: number[][] = [];
  const seen = new Set<number>();
  const gen = (cur: number[], rest: number[]) => {
    if (!rest.length) { perms.push(cur); return; }
    for (let i = 0; i < rest.length; i++) {
      gen([...cur, rest[i]], [...rest.slice(0, i), ...rest.slice(i + 1)]);
    }
  };
  gen([], [0, 1, 2, 3]);
  assert.equal(perms.length, 24);
  for (const p of perms) {
    const idx = permToLehmer(p);
    assert.ok(idx !== undefined && idx >= 0 && idx < 24);
    assert.equal(seen.has(idx), false);
    seen.add(idx);
    assert.deepEqual(lehmerToPerm(idx, 4), p);
  }
});

test('50-question shuffled exam encodes under MAX_SHARE_URL_LENGTH and preserves exact order & options', () => {
  const bank = makeBank(60);
  const items = bank.allQuestions.slice(0, 50).map((q, idx) => {
    const optOrder = lehmerToPerm(idx % 24, 4)!;
    const opts = q.options!;
    return {
      q,
      optOrder,
      displayOptions: optOrder.map((o) => opts[o]),
      correctIdx: optOrder.indexOf(q.answer!)
    };
  });
  const payload = buildSharedExamPayload({
    subjectId: 'ptctnt',
    durationSec: 3600,
    mixMode: 'matrix',
    examCode: 'AB123',
    items
  });

  // Verify zero personal data in payload
  const json = JSON.stringify(payload);
  assert.equal(json.includes('answers'), false);
  assert.equal(json.includes('score'), false);
  assert.equal(json.includes('progress'), false);

  const enc = encodeSharePayload(payload, { baseUrl: 'https://example.github.io/zincate/' });
  assert.equal(enc.ok, true);
  if (!enc.ok) return;
  assert.ok(enc.length < MAX_SHARE_URL_LENGTH, `Expected < ${MAX_SHARE_URL_LENGTH}, got ${enc.length}`);
  assert.ok(enc.length < 1500, `Expected compact 50Q exam < 1500 chars, got ${enc.length}`);

  const dec = decodeShareToken(enc.token);
  assert.equal(dec.ok, true);
  if (!dec.ok) return;

  const resolved = resolveSharedPayload(dec.payload, bank);
  assert.equal(resolved.ok, true);
  if (!resolved.ok || resolved.kind !== 'exam') return;

  assert.equal(resolved.payload.dur, 3600);
  assert.equal(resolved.items.length, 50);
  for (let i = 0; i < 50; i++) {
    assert.equal(resolved.items[i].q.id, items[i].q.id);
    assert.deepEqual(resolved.items[i].optOrder, items[i].optOrder);
    assert.deepEqual(resolved.items[i].displayOptions, items[i].displayOptions);
    assert.equal(resolved.items[i].correctIdx, items[i].correctIdx);
  }
});

test('single question and practice list/filter round-trip cleanly', () => {
  const bank = makeBank(30);
  const qPayload = buildSharedQuestionPayload('ptctnt', bank.allQuestions[3].id);
  const qEnc = encodeSharePayload(qPayload);
  assert.equal(qEnc.ok, true);
  if (qEnc.ok) {
    const qDec = decodeShareToken(qEnc.token);
    assert.equal(qDec.ok, true);
    if (qDec.ok) {
      const res = resolveSharedPayload(qDec.payload, bank);
      assert.equal(res.ok, true);
      if (res.ok && res.kind === 'question') {
        assert.equal(res.item.q.id, bank.allQuestions[3].id);
      }
    }
  }

  const pList = buildSharedPracticeListPayload('ptctnt', 'Bộ ôn sai', [bank.allQuestions[5].id, bank.allQuestions[1].id]);
  const pEnc = encodeSharePayload(pList);
  assert.equal(pEnc.ok, true);
  if (pEnc.ok) {
    const pDec = decodeShareToken(pEnc.token);
    assert.equal(pDec.ok, true);
    if (pDec.ok) {
      const res = resolveSharedPayload(pDec.payload, bank);
      assert.equal(res.ok, true);
      if (res.ok && res.kind === 'practice') {
        assert.deepEqual(res.items.map((it) => it.q.id), [bank.allQuestions[5].id, bank.allQuestions[1].id]);
      }
    }
  }

  const pFilter = buildSharedPracticeFilterPayload('ptctnt', 'Chương 1', { topic: 'chuong1', status: 'wrong' }, '10');
  const fEnc = encodeSharePayload(pFilter);
  assert.equal(fEnc.ok, true);
  if (fEnc.ok) {
    const fDec = decodeShareToken(fEnc.token);
    assert.equal(fDec.ok, true);
    if (fDec.ok) {
      const res = resolveSharedPayload(fDec.payload, bank);
      assert.equal(res.ok, true);
      if (res.ok && res.kind === 'practice') {
        assert.equal(res.items.length, 10);
        assert.ok(res.items.every((it) => it.q.topic === 'chuong1'));
      }
    }
  }
});

test('corrupted token and changed bank return explicit errors without silent fallback', () => {
  assert.deepEqual(decodeShareToken('invalid!!!'), { ok: false, error: 'corrupted' });
  const bank = makeBank(5);
  const enc = encodeSharePayload(buildSharedQuestionPayload('ptctnt', bank.allQuestions[0].id));
  assert.equal(enc.ok, true);
  if (enc.ok) {
    // Flip a character in the payload body
    const tampered = `${enc.token.slice(0, -2)}XX`;
    assert.deepEqual(decodeShareToken(tampered), { ok: false, error: 'corrupted' });
  }

  // Bank changed: missing ID must fail with bank_changed
  const missingPayload = buildSharedQuestionPayload('ptctnt', 'deleted-question-999');
  const res = resolveSharedPayload(missingPayload, bank);
  assert.equal(res.ok, false);
  if (!res.ok) {
    assert.equal(res.error, 'bank_changed');
    assert.deepEqual(res.missingIds, ['deleted-question-999']);
  }
});

test('oversized practice list returns too_long without silently truncating', () => {
  const hugeIds = Array.from({ length: 450 }, (_, i) => `very_long_unique_question_identifier_prefix_${i}_xyz`);
  const payload = buildSharedPracticeListPayload('ptctnt', 'Toàn bộ', hugeIds);
  const enc = encodeSharePayload(payload);
  assert.equal(enc.ok, false);
  if (!enc.ok) {
    assert.equal(enc.error, 'too_long');
    assert.ok(enc.length > MAX_SHARE_URL_LENGTH);
  }
});
