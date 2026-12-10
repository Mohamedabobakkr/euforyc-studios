/**
 * The Euforyc Seven: 7 group classes for £70, the New Year pack. Its page is
 * /seven (components/new-year/SevenPage.tsx); the Meta ads land there.
 *
 * Every fact about the offer is in this file and nowhere else: the price,
 * the dates, who it is for, what it covers and its Momence checkout link.
 * The class names and their one-line descriptions are read from the site's
 * own class list (lib/classes.ts), the drop-in price and the studio's
 * address from lib/site.ts.
 *
 * While SEVEN_CHECKOUT_URL is null, every checkout button is drawn as a marked
 * "link pending" pill, never as a link, and the page stays out of search
 * engines, the sitemap and llms.txt (SEVEN_HAS_PLACEHOLDERS).
 */
import { getClassType } from '@/lib/classes';
import { PRICING, STUDIO } from '@/lib/site';
import { endOf, londonLastSecond } from './clock';
import { CHECKOUT_LABEL } from './labels';
import { SEVEN_PATH } from './paths';

export { SEVEN_PATH };
export const SEVEN_NAME = 'The Euforyc Seven';

// ---------------------------------------------------------------------------
// The Momence checkout link. Paste it between quotes in place of null:
//   export const SEVEN_CHECKOUT_URL: string | null = 'https://momence.com/m/000000';
// ---------------------------------------------------------------------------
export const SEVEN_CHECKOUT_URL: string | null = 'https://momence.com/m/1000761';

/** True while the checkout link is still missing */
export const SEVEN_HAS_PLACEHOLDERS = !SEVEN_CHECKOUT_URL;

// ---------------------------------------------------------------------------
// The offer
// ---------------------------------------------------------------------------

export const SEVEN_CLASSES = 7;
export const SEVEN_PRICE = 70;
/** £10 */
export const SEVEN_PER_CLASS = SEVEN_PRICE / SEVEN_CLASSES;
/**
 * £28: a single drop-in class, from the site's price list. Sculpt Mat Pilates
 * and Belly Dance are £20 (PRICING.dropIn.move), so the page says "instead of
 * up to £28" (SEVEN_MATHS).
 */
export const SEVEN_DROP_IN = PRICING.dropIn.standard;

/** The pack runs for 14 days, counted from the moment SEVEN_STARTS_ON names */
export const SEVEN_VALID_DAYS = 14;

// ---------------------------------------------------------------------------
// When the 14 days start. One switch: every line that says so (the hero's
// note, the pack card, step 2 of How it works, the small print, the page's
// description, its share picture and llms.txt) is worked out from it.
//   'purchase'      the 14 days start the day the pack is bought
//   'first-class'   the 14 days start at the first class
// ---------------------------------------------------------------------------
export const SEVEN_STARTS_ON: 'purchase' | 'first-class' = 'purchase'; // CONFIRM with Malak

export type SevenStart = 'purchase' | 'first-class';

export interface SevenStartWords {
  /** "14 days from purchase": the hero's note, the pack card, the page's description, the share picture, llms.txt */
  short: string;
  /** Step 2 of How it works */
  step: string;
  /** The small print's line */
  smallPrint: string;
}

/** The words for either setting of the switch */
export function sevenStartWords(startsOn: SevenStart): SevenStartWords {
  if (startsOn === 'first-class') {
    return {
      short: `${SEVEN_VALID_DAYS} days from your first class`,
      step: `Buy now and start whenever you’re ready: your ${SEVEN_VALID_DAYS} days begin at your first class.`,
      smallPrint: `Valid for ${SEVEN_VALID_DAYS} days from your first class.`,
    };
  }
  return {
    short: `${SEVEN_VALID_DAYS} days from purchase`,
    step: `Book your first class straight away: your ${SEVEN_VALID_DAYS} days start the day you buy.`,
    smallPrint: `Valid for ${SEVEN_VALID_DAYS} days from the day of purchase.`,
  };
}

/** The words for the switch as it is set */
export const SEVEN_START_WORDS = sevenStartWords(SEVEN_STARTS_ON);

// On sale until Sunday 31 January 2027, 23:59:59 London time
export const SEVEN_LAST_SECOND = londonLastSecond(2027, 1, 31);
export const SEVEN_ENDS_AT = endOf(SEVEN_LAST_SECOND);
export const SEVEN_END_DAY = '31 January';
export const SEVEN_END_DATE = 'Sunday 31 January 2027';

/** True once the offer's last second has passed */
export const sevenEnded = (now: number = Date.now()) => now >= SEVEN_ENDS_AT;

// ---------------------------------------------------------------------------
// The seven class types, in the order the pack is presented. Names and lines
// are the site's own (lib/classes.ts): nothing about a class is written here.
// ---------------------------------------------------------------------------

const SEVEN_CLASS_SLUGS = [
  'reformer-pilates',
  'hot-pilates',
  'red-light-hot-mat-pilates',
  'red-light-stretch-mobility',
  'sculpt-mat-pilates',
  'barre',
  'belly-dance',
];

export interface SevenClass {
  /** "01" to "07" */
  number: string;
  name: string;
  line: string;
}

export const SEVEN_CLASS_TYPES: SevenClass[] = SEVEN_CLASS_SLUGS.map((slug, index) => {
  const classType = getClassType(slug);
  if (!classType) throw new Error(`The Euforyc Seven: no class "${slug}" in lib/classes.ts`);
  return { number: String(index + 1).padStart(2, '0'), name: classType.name, line: classType.tagline };
});

// ---------------------------------------------------------------------------
// The words on the page
// ---------------------------------------------------------------------------

/** The pack card's price line: "£10 a class, instead of up to £28" */
export const SEVEN_MATHS = `£${SEVEN_PER_CLASS} a class, instead of up to £${SEVEN_DROP_IN}`;

/** The pack card's three lines */
export const SEVEN_CARD_LINES = [
  'Any group class',
  SEVEN_START_WORDS.short,
  'For non-members, one per person',
];

export const SEVEN_STEPS = [
  `Tap ${CHECKOUT_LABEL} and check out on Momence.`,
  SEVEN_START_WORDS.step,
  'Try all seven, or keep going back to your favourite.',
];

// After the pack
export const SEVEN_MEMBERSHIP_PERCENT = 50;
export const SEVEN_MEMBERSHIP_WINDOW_DAYS = 7;
export const SEVEN_AFTER = `Join any membership within ${SEVEN_MEMBERSHIP_WINDOW_DAYS} days of your pack expiring and your first month is ${SEVEN_MEMBERSHIP_PERCENT}% off. The standard 6-month minimum membership applies.`;

/** The studio, in three short lines. No number of people per class is given, on purpose. */
export const SEVEN_STUDIO_LINES = ['Women only.', 'Beginner friendly.', 'Small, intimate classes.'];
export const SEVEN_STUDIO_ADDRESS = STUDIO.addressLine;

/** Small print: the facts above and nothing else */
export const SEVEN_SMALL_PRINT = [
  `${SEVEN_NAME}: ${SEVEN_CLASSES} group classes for £${SEVEN_PRICE}. One per person.`,
  'For non-members only.',
  SEVEN_START_WORDS.smallPrint,
  `On sale until ${SEVEN_END_DATE}, 23:59 UK time.`,
  // CONFIRM: "Mommy + Me Mat Pilates" has no entry in lib/classes.ts, so its name could not be checked against the site.
  'Use it on any group class, Mommy + Me Mat Pilates included. 1:1 private sessions are not included.',
  `After your pack: ${SEVEN_MEMBERSHIP_PERCENT}% off the first month of any membership if you join within ${SEVEN_MEMBERSHIP_WINDOW_DAYS} days of the pack expiring. The standard 6-month minimum membership applies.`,
];

// ---------------------------------------------------------------------------
// Tracking: the data-* attributes the layout's checkout click tracking reads
// (app/(main)/layout.tsx, InitiateCheckout)
// ---------------------------------------------------------------------------

export const SEVEN_OFFER_ID = 'euforyc-seven';
export const SEVEN_CONTENT_NAME = `${SEVEN_NAME} ${SEVEN_CLASSES} classes £${SEVEN_PRICE}`;

export function sevenTracking(category: string = SEVEN_PATH) {
  return {
    'data-offer-id': SEVEN_OFFER_ID,
    'data-content-name': SEVEN_CONTENT_NAME,
    // CONFIRM: a pack of group classes, so it is reported with the site's other class packs
    'data-content-type': 'euforyc_package',
    'data-content-category': category,
    'data-value': String(SEVEN_PRICE),
    'data-currency': 'GBP',
  };
}
