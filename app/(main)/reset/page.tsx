/**
 * /reset: The Euforyc Reset, a six-week New Year programme for women, in two
 * options. The Meta ads for the programme land here, on phones.
 *
 * The programme itself (the two options, prices, dates, places, the two
 * Momence checkout links) is in components/new-year/reset.ts; the page is
 * components/new-year/ResetPage.tsx.
 *
 * Kept out of search engines, the sitemap and llms.txt until both checkout
 * links are in, and again once sign-up has closed.
 */
import type { Metadata, Viewport } from 'next';

import ResetPage from '@/components/new-year/ResetPage';
import { daysLeft, phaseAt } from '@/components/new-year/clock';
import { hideIfEnded, insideReviews, withoutImages } from '@/components/new-year/page-helpers';
import { newYearNow, previewClockShiftMs } from '@/components/new-year/preview-clock';
import {
  RESET_CLOSE_DATE,
  RESET_EARLY_BIRD_OFFER,
  RESET_ENDS_AT,
  RESET_HAS_PLACEHOLDERS,
  RESET_NAME,
  RESET_OPTIONS,
  RESET_PATH,
  RESET_PLACES,
  RESET_START_DATE,
  resetEnded,
} from '@/components/new-year/reset';
import { pageMetadata } from '@/lib/site';
import { getReviews } from '@/lib/studio-data';

// Rebuilt every five minutes, so the page's HTML switches to its closed state
// on its own soon after sign-up closes, with no redeploy. In the browser the
// switch is immediate (ResetPage checks the clock itself). The Momence reviews
// it shows are cached for six hours at the source (lib/studio-data.ts).
export const revalidate = 300;

const TITLE = `${RESET_NAME}: a six-week New Year programme`;

export function generateMetadata(): Metadata {
  const shared = pageMetadata({
    title: TITLE,
    description: `Not a resolution. A reset. Six weeks, ${RESET_PLACES} women, one start date: ${RESET_START_DATE} at Euforyc Studios, Edgware. Two options, from £${RESET_OPTIONS[0].price}. Sign-up closes ${RESET_CLOSE_DATE}.`,
    path: RESET_PATH,
    // Not indexed until both checkout links are in place, or once sign-up has closed
    noindex: RESET_HAS_PLACEHOLDERS || resetEnded(newYearNow()),
  });
  return {
    ...shared,
    openGraph: withoutImages(shared.openGraph) as Metadata['openGraph'],
    twitter: withoutImages(shared.twitter) as Metadata['twitter'],
  };
}

// The browser's own bars take the page's ink (--eu-ink)
export const viewport: Viewport = {
  themeColor: '#1a260e',
};

export default async function ResetRoute() {
  // The preview clock shift: 0 in production (components/new-year/preview-clock.ts)
  const clockShiftMs = previewClockShiftMs();
  const now = newYearNow();
  // With no early bird set, a time long past: its clock says "ended"
  const earlyBirdEndsAt = RESET_EARLY_BIRD_OFFER?.endsAt ?? 0;
  // "Inside Euforyc": the homepage's Momence reviews
  const { reviews } = await getReviews();

  return (
    <>
      {/* Hides the programme before the first paint if sign-up has closed since this HTML was built */}
      <script dangerouslySetInnerHTML={{ __html: hideIfEnded('data-reset-ended', RESET_ENDS_AT, clockShiftMs) }} />
      {/* Read by the site's pixel code (app/(main)/layout.tsx) for the ViewContent event.
          No value: the page holds two prices. Each checkout button carries its own. */}
      <div id="page-content-meta" hidden data-content-name={TITLE} data-content-type="offer" data-content-category={RESET_PATH} />
      <ResetPage
        server={{ phase: phaseAt(RESET_ENDS_AT, now), days: daysLeft(RESET_ENDS_AT, now) }}
        earlyBirdServer={{ phase: phaseAt(earlyBirdEndsAt, now), days: daysLeft(earlyBirdEndsAt, now) }}
        clockShiftMs={clockShiftMs}
        inside={insideReviews(reviews)}
      />
    </>
  );
}
