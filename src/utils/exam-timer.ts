/* ==========================================================================
   Zincate Exam Wall-Clock Timer Utility (Pure TypeScript, zero DOM)
   Tracks absolute deadlines (`endsAtMs`) so closing the tab, locking a phone,
   or throttling background timers never pauses or drifts an active exam clock.
   Fully backwards-compatible with legacy drafts storing only `remainingSec`.
   ========================================================================== */

export interface ExamClockState {
  startedAtMs: number;
  endsAtMs: number | null;
}

export interface HydratedExamClock extends ExamClockState {
  remainingSec: number;
  isExpired: boolean;
}

export interface SavedExamClockInput {
  durationSec?: number;
  remainingSec?: number;
  startedAtMs?: number | null;
  endsAtMs?: number | null;
  updatedAt?: number;
}

export function createExamInstanceId(prefix = 'exam'): string {
  const rand = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}_${rand}`;
}

export function createExamClock(durationSec: number, nowMs: number = Date.now()): ExamClockState {
  const dur = Number(durationSec) || 0;
  if (dur <= 0) {
    return { startedAtMs: nowMs, endsAtMs: null };
  }
  return {
    startedAtMs: nowMs,
    endsAtMs: nowMs + Math.round(dur) * 1000
  };
}

export function computeRemainingSec(
  endsAtMs: number | null | undefined,
  nowMs: number = Date.now()
): number {
  if (typeof endsAtMs !== 'number' || !Number.isFinite(endsAtMs)) {
    return 0;
  }
  return Math.max(0, Math.ceil((endsAtMs - nowMs) / 1000));
}

export function hydrateExamClock(
  saved: SavedExamClockInput,
  nowMs: number = Date.now()
): HydratedExamClock {
  const durationSec = Math.max(0, Number(saved.durationSec) || 0);
  if (durationSec <= 0) {
    const startedAtMs = typeof saved.startedAtMs === 'number' && Number.isFinite(saved.startedAtMs)
      ? saved.startedAtMs
      : nowMs;
    return { startedAtMs, endsAtMs: null, remainingSec: 0, isExpired: false };
  }

  if (typeof saved.endsAtMs === 'number' && Number.isFinite(saved.endsAtMs)) {
    const remainingSec = computeRemainingSec(saved.endsAtMs, nowMs);
    const startedAtMs = typeof saved.startedAtMs === 'number' && Number.isFinite(saved.startedAtMs)
      ? saved.startedAtMs
      : saved.endsAtMs - durationSec * 1000;
    return {
      startedAtMs,
      endsAtMs: saved.endsAtMs,
      remainingSec,
      isExpired: remainingSec <= 0
    };
  }

  // Legacy fallback: draft only stored `remainingSec` (no `endsAtMs`).
  const rawRem = typeof saved.remainingSec === 'number' && Number.isFinite(saved.remainingSec)
    ? Math.max(0, Math.min(durationSec, Math.ceil(saved.remainingSec)))
    : durationSec;
  const endsAtMs = nowMs + rawRem * 1000;
  const startedAtMs = typeof saved.startedAtMs === 'number' && Number.isFinite(saved.startedAtMs)
    ? saved.startedAtMs
    : nowMs - Math.max(0, durationSec - rawRem) * 1000;
  return {
    startedAtMs,
    endsAtMs,
    remainingSec: rawRem,
    isExpired: rawRem <= 0
  };
}

export function computeElapsedSec(
  durationSec: number,
  startedAtMs: number | null | undefined,
  remainingSec: number,
  nowMs: number = Date.now()
): number {
  const dur = Math.max(0, Number(durationSec) || 0);
  if (dur > 0) {
    if (typeof startedAtMs === 'number' && Number.isFinite(startedAtMs)) {
      return Math.min(dur, Math.max(1, Math.round((nowMs - startedAtMs) / 1000)));
    }
    return Math.min(dur, Math.max(1, dur - Math.max(0, Math.floor(remainingSec || 0))));
  }
  if (typeof startedAtMs === 'number' && Number.isFinite(startedAtMs)) {
    return Math.max(0, Math.round((nowMs - startedAtMs) / 1000));
  }
  return 0;
}
