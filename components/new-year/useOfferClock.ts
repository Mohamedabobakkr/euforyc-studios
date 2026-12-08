'use client';

import { useCallback, useSyncExternalStore } from 'react';

import { FINAL_MS, daysLeft, phaseAt, secondsLeft, type Phase } from './clock';

// The clock checks shared by /seven and /reset. Everything is worked out from
// the visitor's own clock against the offer's end time in London; `shiftMs`
// is the preview clock shift (preview-clock.ts) and is 0 in production.

/** setTimeout cannot wait longer than this */
const LONGEST_TIMEOUT = 2 ** 31 - 1000;

/**
 * Where the offer stands ("open", "final" for its last 48 hours, "ended") and
 * the whole days it has left. `server` is what the page's HTML was built
 * with (it can be a few minutes old); the browser's own answer replaces it as
 * soon as the page is running.
 */
export function useOfferClock(endsAt: number, shiftMs: number, server: { phase: Phase; days: number }) {
  // Tells React to look at the clock again: at the start of the last 48 hours,
  // at the end itself, every 30 seconds, and whenever the tab comes back to
  // the front (phones pause timers)
  const subscribe = useCallback(
    (onChange: () => void) => {
      const remaining = endsAt - (Date.now() + shiftMs);
      if (remaining <= 0) return () => {};
      const moments = [remaining - FINAL_MS, remaining]
        .filter((wait) => wait > 0 && wait < LONGEST_TIMEOUT)
        .map((wait) => setTimeout(onChange, wait + 50));
      const tick = setInterval(onChange, 30_000);
      document.addEventListener('visibilitychange', onChange);
      return () => {
        moments.forEach(clearTimeout);
        clearInterval(tick);
        document.removeEventListener('visibilitychange', onChange);
      };
    },
    [endsAt, shiftMs]
  );

  const phase = useSyncExternalStore(
    subscribe,
    () => phaseAt(endsAt, Date.now() + shiftMs),
    () => server.phase
  );
  const days = useSyncExternalStore(
    subscribe,
    () => daysLeft(endsAt, Date.now() + shiftMs),
    () => server.days
  );
  return { phase, days };
}

// Looks at the clock every second, and whenever the tab comes back to the front
function subscribeEverySecond(onChange: () => void) {
  const tick = setInterval(onChange, 1000);
  document.addEventListener('visibilitychange', onChange);
  return () => {
    clearInterval(tick);
    document.removeEventListener('visibilitychange', onChange);
  };
}

// The page's HTML is built ahead of time, so it cannot know the seconds left
const unknownOnServer = () => null;

/** Whole seconds to the end, for the countdown; null until the page is running */
export function useSecondsLeft(endsAt: number, shiftMs: number): number | null {
  return useSyncExternalStore(subscribeEverySecond, () => secondsLeft(endsAt, Date.now() + shiftMs), unknownOnServer);
}
