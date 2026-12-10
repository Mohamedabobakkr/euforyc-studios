/**
 * /seven: The Euforyc Seven, 7 group classes for £70. The Meta ads for the
 * New Year pack land here, on phones.
 *
 * The offer itself (price, dates, terms, the Momence checkout link) is in
 * components/new-year/seven.ts; the page is components/new-year/SevenPage.tsx.
 *
 * Kept out of search engines, the sitemap and llms.txt until its checkout
 * link is in, and again once the offer has closed.
 */
import type { Metadata } from 'next';

import SevenPage from '@/components/new-year/SevenPage';
import { daysLeft, phaseAt } from '@/components/new-year/clock';
import { hideIfEnded, insideReviews, withoutImages } from '@/components/new-year/page-helpers';
import { newYearNow, previewClockShiftMs } from '@/components/new-year/preview-clock';
import {
  SEVEN_CLASSES,
  SEVEN_CONTENT_NAME,
  SEVEN_END_DATE,
  SEVEN_ENDS_AT,
  SEVEN_HAS_PLACEHOLDERS,
  SEVEN_NAME,
  SEVEN_OFFER_ID,
  SEVEN_PATH,
  SEVEN_PRICE,
  SEVEN_START_WORDS,
  sevenEnded,
} from '@/components/new-year/seven';
import { pageMetadata } from '@/lib/site';
import { getReviews } from '@/lib/studio-data';

// Rebuilt every five minutes, so the page's HTML switches to its closed state
// on its own soon after the end time, with no redeploy. In the browser the
// switch is immediate (SevenPage checks the clock itself). The Momence reviews
// it shows are cached for six hours at the source (lib/studio-data.ts).
export const revalidate = 300;

export function generateMetadata(): Metadata {
  const shared = pageMetadata({
    title: `${SEVEN_NAME}: ${SEVEN_CLASSES} classes for £${SEVEN_PRICE}`,
    description: `${SEVEN_CLASSES} group classes for £${SEVEN_PRICE} at Euforyc Studios, Edgware. Explore all seven class types and find the one that feels like yours. ${SEVEN_START_WORDS.short}. Available until ${SEVEN_END_DATE}.`,
    path: SEVEN_PATH,
    // Not indexed until the checkout link is in place, or once the offer has closed
    noindex: SEVEN_HAS_PLACEHOLDERS || sevenEnded(newYearNow()),
  });
  return {
    ...shared,
    openGraph: withoutImages(shared.openGraph) as Metadata['openGraph'],
    twitter: withoutImages(shared.twitter) as Metadata['twitter'],
  };
}

export default async function SevenRoute() {
  // The preview clock shift: 0 in production (components/new-year/preview-clock.ts)
  const clockShiftMs = previewClockShiftMs();
  const now = newYearNow();
  // "Inside Euforyc": the homepage's Momence reviews
  const { reviews } = await getReviews();

  return (
    <>
      {/* Hides the offer before the first paint if it has ended since this HTML was built */}
      <script dangerouslySetInnerHTML={{ __html: hideIfEnded('data-seven-ended', SEVEN_ENDS_AT, clockShiftMs) }} />
      {/* Read by the site's pixel code (app/(main)/layout.tsx) for the ViewContent event */}
      <div
        id="page-content-meta"
        hidden
        data-content-name={SEVEN_CONTENT_NAME}
        data-content-type="offer"
        data-content-category={SEVEN_PATH}
        data-content-ids={SEVEN_OFFER_ID}
        data-value={SEVEN_PRICE}
        data-currency="GBP"
      />
      <SevenPage
        server={{ phase: phaseAt(SEVEN_ENDS_AT, now), days: daysLeft(SEVEN_ENDS_AT, now) }}
        clockShiftMs={clockShiftMs}
        inside={insideReviews(reviews)}
      />
    </>
  );
}
