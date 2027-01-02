/* ==========================================================================
   Zincate Isolated Session Timers
   Owns its own 1s interval & wall-clock sync so parent Quiz/Exam workspaces
   NEVER re-render once per second.
   ========================================================================== */
import React, { useEffect, useRef, useState } from 'react';
import { registerTimerStopper } from '../core/engine-registry';
import { computeRemainingSec } from '../utils/exam-timer';

export function formatClockMMSS(sec: number): string {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export interface PracticeElapsedBadgeProps {
  initialSec: number;
  elapsedRef: React.MutableRefObject<number>;
  active: boolean;
  flushIntervalSec?: number;
  onPeriodicFlush?: () => void;
}

export const PracticeElapsedBadge: React.FC<PracticeElapsedBadgeProps> = React.memo(({
  initialSec,
  elapsedRef,
  active,
  flushIntervalSec = 10,
  onPeriodicFlush
}) => {
  const [sec, setSec] = useState<number>(() => Math.max(0, Math.floor(initialSec || 0)));
  const flushRef = useRef(onPeriodicFlush);
  flushRef.current = onPeriodicFlush;

  useEffect(() => {
    const startVal = Math.max(0, Math.floor(initialSec || 0));
    elapsedRef.current = startVal;
    setSec(startVal);
  }, [initialSec, elapsedRef]);

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      const next = (elapsedRef.current || 0) + 1;
      elapsedRef.current = next;
      setSec(next);
      if (flushIntervalSec > 0 && next % flushIntervalSec === 0) {
        flushRef.current?.();
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [active, elapsedRef, flushIntervalSec]);

  return (
    <span className="qps-timer-pill" aria-label={`Thời gian phiên học ${formatClockMMSS(sec)}`}>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15 14" />
      </svg>
      <span>{formatClockMMSS(sec)}</span>
    </span>
  );
});
PracticeElapsedBadge.displayName = 'PracticeElapsedBadge';

export interface ExamCountdownDisplayProps {
  active: boolean;
  durationSec: number;
  endsAtMs: number | null;
  remainingRef: React.MutableRefObject<number>;
  label?: string;
  warningThresholdSec?: number;
  onExpire: () => void;
  fallbackText?: string;
  id?: string;
  timerId?: string;
}

export const ExamCountdownDisplay: React.FC<ExamCountdownDisplayProps> = React.memo(({
  active,
  durationSec,
  endsAtMs,
  remainingRef,
  label = 'Thời gian còn lại',
  warningThresholdSec = 300,
  onExpire,
  fallbackText = 'Tự do',
  id = 'examTimerBox',
  timerId = 'examTimerDisplay'
}) => {
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;
  const expiredFiredRef = useRef(false);

  const [remaining, setRemaining] = useState<number>(() => (
    durationSec > 0 && endsAtMs ? computeRemainingSec(endsAtMs) : Math.max(0, Math.floor(remainingRef.current || durationSec))
  ));

  useEffect(() => {
    expiredFiredRef.current = false;
    if (durationSec <= 0 || !endsAtMs) {
      const next = durationSec > 0 ? Math.max(0, Math.floor(remainingRef.current || durationSec)) : 0;
      setRemaining(next);
      return;
    }
    const sync = () => {
      const next = computeRemainingSec(endsAtMs);
      remainingRef.current = next;
      setRemaining((prev) => (prev === next ? prev : next));
      if (next <= 0 && active && !expiredFiredRef.current) {
        expiredFiredRef.current = true;
        onExpireRef.current();
        return true;
      }
      return false;
    };

    if (sync()) return;
    if (!active) return;

    const timer = window.setInterval(() => {
      if (sync()) window.clearInterval(timer);
    }, 1000);
    const onVis = () => {
      if (document.visibilityState === 'visible') sync();
    };
    const onFocus = () => sync();
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('focus', onFocus);
    const unreg = registerTimerStopper(() => window.clearInterval(timer));
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('focus', onFocus);
      unreg();
    };
  }, [active, durationSec, endsAtMs, remainingRef]);

  const warning = active && durationSec > 0 && remaining <= warningThresholdSec;

  return (
    <div className={`exam-timer-box${warning ? ' warning' : ''}`} id={id}>
      <span className="timer-label">{label}</span>
      <strong className="timer-value" id={timerId}>
        {durationSec > 0 ? formatClockMMSS(remaining) : fallbackText}
      </strong>
    </div>
  );
});
ExamCountdownDisplay.displayName = 'ExamCountdownDisplay';
