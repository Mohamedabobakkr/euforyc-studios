/**
 * Testing the closed states of /seven and /reset: moving the clock, never in
 * production. The same rule as the flash sale's clock (lib/flash-sale.ts).
 *
 * NEW_YEAR_TEST_SHIFT_MINUTES is a plain shift of the real clock: the pages
 * read the time as now plus that many minutes (minus, if negative). It is
 * honoured only on a Vercel preview deployment or a developer's machine
 * (`next dev`). On Vercel production it is ignored completely, and so it is
 * in any other production build, wherever it runs.
 *
 * Read on the server only (the two page.tsx files), which hand the result to
 * the page as a number. The sitemap and llms.txt never use it.
 *
 *   NEW_YEAR_TEST_SHIFT_MINUTES=80000 npm run dev    about 55 days on: both pages closed
 *   NEW_YEAR_TEST_SHIFT_MINUTES=40000 npm run dev    about 28 days on: /reset closed, /seven open
 */
type Env = Record<string, string | undefined>;

export function previewClockShiftMs(env: Env = process.env): number {
  if (env.VERCEL_ENV === 'production') return 0;
  const localDev = env.NODE_ENV !== 'production';
  if (env.VERCEL_ENV !== 'preview' && !localDev) return 0;

  const raw = (env.NEW_YEAR_TEST_SHIFT_MINUTES ?? '').trim();
  if (!raw) return 0;
  const minutes = Number(raw);
  return Number.isFinite(minutes) ? Math.round(minutes * 60_000) : 0;
}

/** The time as the two pages read it on the server: the real time, plus the preview shift where one is allowed */
export const newYearNow = (env: Env = process.env) => Date.now() + previewClockShiftMs(env);
