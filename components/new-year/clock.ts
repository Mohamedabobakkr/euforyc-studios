/**
 * The clock the two New Year pages share (/seven and /reset).
 *
 * Both offers stop at the end of a day in London, in January. The UK is on
 * GMT (UTC+0) all winter, so London time and UTC are the same and an end
 * time can be written straight as Date.UTC.
 *
 * Urgency on these pages is only ever the real deadline: how long is left is
 * worked out from the offer's own end time and the clock, and from nothing
 * else.
 */

export const HOUR_MS = 60 * 60 * 1000;
export const DAY_MS = 24 * HOUR_MS;

/** In the last 48 hours the plain words ("54 days left") give way to a running countdown */
export const FINAL_MS = 48 * HOUR_MS;

/**
 * 23:59:59 on a winter day in London: the last second an offer can be bought.
 * `month` is 1 for January.
 */
export const londonLastSecond = (year: number, month: number, day: number) =>
  Date.UTC(year, month - 1, day, 23, 59, 59);

/** The moment an offer is over: the second after its last second (midnight in London) */
export const endOf = (lastSecond: number) => lastSecond + 1000;

/** "open" until the last 48 hours, then "final", then "ended" */
export type Phase = 'open' | 'final' | 'ended';

export function phaseAt(endsAt: number, now: number): Phase {
  const remaining = endsAt - now;
  if (remaining <= 0) return 'ended';
  return remaining <= FINAL_MS ? 'final' : 'open';
}

/**
 * Whole days left. An offer ends at the end of a UK day, so this is also the
 * number of calendar days left in the UK. Never less than 0.
 */
export const daysLeft = (endsAt: number, now: number) => Math.max(0, Math.floor((endsAt - now) / DAY_MS));

/**
 * "54 days left": how long an offer has, in plain words, while it is still
 * more than 48 hours away. Empty after that: the last 48 hours are shown as
 * a countdown, and an offer that has ended says so itself.
 */
export function timeLeftWords(endsAt: number, now: number): string {
  return phaseAt(endsAt, now) === 'open' ? `${daysLeft(endsAt, now)} days left` : '';
}

/** Whole seconds left, never less than 0 */
export const secondsLeft = (endsAt: number, now: number) => Math.max(0, Math.floor((endsAt - now) / 1000));
