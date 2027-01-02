import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeElapsedSec,
  computeRemainingSec,
  createExamClock,
  hydrateExamClock
} from '../src/utils/exam-timer.ts';

test('createExamClock creates absolute wall-clock deadline for timed exams', () => {
  const now = 1_700_000_000_000;
  const clock = createExamClock(3600, now);
  assert.equal(clock.startedAtMs, now);
  assert.equal(clock.endsAtMs, now + 3_600_000);
});

test('createExamClock returns null deadline for untimed exams', () => {
  const now = 1_700_000_000_000;
  const clock = createExamClock(0, now);
  assert.equal(clock.startedAtMs, now);
  assert.equal(clock.endsAtMs, null);
});

test('hydrateExamClock keeps ticking across tab close when endsAtMs is saved', () => {
  const start = 1_700_000_000_000;
  const endsAt = start + 600_000; // 10 minutes
  const reopenedAt = start + 240_000; // 4 minutes later while tab was closed
  const hydrated = hydrateExamClock(
    { durationSec: 600, remainingSec: 590, startedAtMs: start, endsAtMs: endsAt },
    reopenedAt
  );
  assert.equal(hydrated.endsAtMs, endsAt);
  assert.equal(hydrated.remainingSec, 360);
  assert.equal(hydrated.isExpired, false);
});

test('hydrateExamClock marks exam expired when deadline passed while tab was closed', () => {
  const start = 1_700_000_000_000;
  const endsAt = start + 600_000;
  const reopenedAt = start + 900_000; // 5 minutes past deadline
  const hydrated = hydrateExamClock(
    { durationSec: 600, remainingSec: 120, startedAtMs: start, endsAtMs: endsAt },
    reopenedAt
  );
  assert.equal(hydrated.remainingSec, 0);
  assert.equal(hydrated.isExpired, true);
});

test('hydrateExamClock remains backwards-compatible with legacy drafts lacking endsAtMs', () => {
  const now = 1_700_000_000_000;
  const hydrated = hydrateExamClock({ durationSec: 3600, remainingSec: 1234 }, now);
  assert.equal(hydrated.remainingSec, 1234);
  assert.equal(hydrated.endsAtMs, now + 1_234_000);
  assert.equal(hydrated.startedAtMs, now - (3600 - 1234) * 1000);
  assert.equal(hydrated.isExpired, false);
});

test('computeRemainingSec and computeElapsedSec clamp safely', () => {
  const start = 1_700_000_000_000;
  assert.equal(computeRemainingSec(start - 5000, start), 0);
  assert.equal(computeRemainingSec(start + 12_100, start), 13);
  assert.equal(computeElapsedSec(600, start, 0, start + 900_000), 600);
  assert.equal(computeElapsedSec(600, start, 420, start + 180_000), 180);
  assert.equal(computeElapsedSec(0, start, 0, start + 45_000), 45);
});
