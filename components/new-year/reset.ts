/**
 * The Euforyc Reset: a six-week New Year programme for women, in two options.
 * Its page is /reset (components/new-year/ResetPage.tsx); the Meta ads land
 * there.
 *
 * Every fact about the programme is in this file and nowhere else: the two
 * options and what is in them, the prices, when the six weeks start, the last
 * day to buy and the two Momence checkout links.
 *
 * While either checkout link is null, its checkout button is drawn as a marked
 * "link pending" pill, never as a link, and the page stays out of search
 * engines, the sitemap and llms.txt (RESET_HAS_PLACEHOLDERS).
 *
 * Wording: habits, routine, support and how the six weeks work. Nothing here,
 * or on the page, or in its metadata, speaks of weight, body shape, changing
 * a body, detox or before and after.
 */
import { endOf, londonLastSecond } from './clock';
import { RESET_PATH } from './paths';

export { RESET_PATH };
export const RESET_NAME = 'The Euforyc Reset';

// ---------------------------------------------------------------------------
// The two Momence checkout links. Paste each between quotes in place of null:
//   export const RESET_CHECKOUT_URL: string | null = 'https://momence.com/m/000000';
// ---------------------------------------------------------------------------
/** The Reset, £359 */
export const RESET_CHECKOUT_URL: string | null = 'https://momence.com/m/1000763';
/** The Reset Plus, £459 */
export const RESET_PLUS_CHECKOUT_URL: string | null = 'https://momence.com/m/1000764';

// ---------------------------------------------------------------------------
// Places left. Leave as null and the page says nothing about them. Set a
// number and that option's card shows "N places left"; set 0 and the card
// says "No places left" and loses its button.
// ---------------------------------------------------------------------------
export const RESET_PLACES_LEFT: number | null = null;
export const RESET_PLUS_PLACES_LEFT: number | null = null;

// ---------------------------------------------------------------------------
// The programme
// ---------------------------------------------------------------------------

export const RESET_WEEKS = 6;

// CONFIRM with Malak: is there still a cap on places? Unused for now.
export const RESET_PLACES = 20;
export const RESET_PLACES_PER_OPTION = 10;

// When the six weeks start: each customer's own first class (Momence activates
// the pack on first use, for 42 days). There is no shared start date.
export const RESET_START_RULE = 'Your six weeks start from your first class.';

// CONFIRM: is 3 January still the last day to buy?
// Last purchase: Sunday 3 January 2027, 23:59:59 London time
export const RESET_LAST_SECOND = londonLastSecond(2027, 1, 3);
export const RESET_ENDS_AT = endOf(RESET_LAST_SECOND);
export const RESET_CLOSE_DAY = 'Sunday 3 January';
export const RESET_CLOSE_DATE = 'Sunday 3 January 2027';

/** True once sign-up has closed */
export const resetEnded = (now: number = Date.now()) => now >= RESET_ENDS_AT;

// ---------------------------------------------------------------------------
// Early bird. Leave as null and the page is exactly as it is without one.
// Set it, and until the end of its `until` day (23:59:59 London time):
//   - a slim banner above the two option cards: "Book by Sunday 20 December
//     and get a free 1:1 Pilates session"
//   - the same line on both cards, above their buttons
//   - the deadline counts down to the end of the early bird, not to sign-up
//     closing
// From midnight that night the page is back as it is without one.
// `until` is a day written 'YYYY-MM-DD', no later than the day sign-up closes.
// A setting the page cannot use stops the build instead of showing anything
// wrong.
// ---------------------------------------------------------------------------
export const RESET_EARLY_BIRD: { bonus: string; until: string } | null = null; // CONFIRM: e.g. { bonus: 'a free 1:1 Pilates session', until: '2026-12-20' }

export interface ResetEarlyBird {
  /** "a free 1:1 Pilates session" */
  bonus: string;
  /** "Sunday 20 December" */
  day: string;
  /** Its last second (23:59:59 in London on its day), and the moment it is over */
  lastSecond: number;
  endsAt: number;
  /** "Book by Sunday 20 December and get a free 1:1 Pilates session" */
  line: string;
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** The early bird as the page uses it, or null when there is none */
export function resetEarlyBird(setting: { bonus: string; until: string } | null): ResetEarlyBird | null {
  if (setting === null) return null;
  const problem = (why: string) =>
    new Error(`The Euforyc Reset: RESET_EARLY_BIRD ${why} (it is ${JSON.stringify(setting)})`);

  const bonus = setting.bonus.trim();
  if (!bonus) throw problem('needs a bonus');
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(setting.until.trim());
  if (!match) throw problem("needs its last day written 'YYYY-MM-DD'");

  const [year, month, date] = match.slice(1).map(Number);
  // Noon, so the weekday is the same in London and in UTC
  const noon = new Date(Date.UTC(year, month - 1, date, 12));
  if (noon.getUTCMonth() !== month - 1 || noon.getUTCDate() !== date) throw problem('has a day that is not in the calendar');

  // A winter day: London is on GMT (clock.ts)
  const lastSecond = londonLastSecond(year, month, date);
  const endsAt = endOf(lastSecond);
  if (endsAt > RESET_ENDS_AT) throw problem(`ends after sign-up closes on ${RESET_CLOSE_DATE}`);

  const day = `${WEEKDAYS[noon.getUTCDay()]} ${date} ${MONTHS[month - 1]}`;
  return { bonus, day, lastSecond, endsAt, line: `Book by ${day} and get ${bonus}` };
}

export const RESET_EARLY_BIRD_OFFER = resetEarlyBird(RESET_EARLY_BIRD);

// ---------------------------------------------------------------------------
// Who runs the nutrition consultations. Leave as null and the page says
// nothing about it. Set a name (or a description) and both cards show one
// line under what they include: "Nutrition consultations with <name>".
// Set by the owner on 10 December 2026.
// ---------------------------------------------------------------------------
export const RESET_NUTRITION_BY: string | null = 'our in-house nutritionist';

/** "Nutrition consultations with <name>", or null while no name is set */
export function nutritionLine(name: string | null): string | null {
  const trimmed = name?.trim();
  return trimmed ? `Nutrition consultations with ${trimmed}` : null;
}

export const RESET_NUTRITION_LINE = nutritionLine(RESET_NUTRITION_BY);

// ---------------------------------------------------------------------------
// The two options
// ---------------------------------------------------------------------------

export interface ResetOption {
  id: 'reset' | 'reset-plus';
  name: string;
  /** The short name on the phone's sticky bar */
  shortName: string;
  price: number;
  /** "12 classes · 2 a week" */
  lead: string;
  /** The small tag on the card, if it has one */
  tag: string | null;
  includes: string[];
  checkoutUrl: string | null;
  placesLeft: number | null;
}

export const RESET_OPTIONS: ResetOption[] = [
  {
    id: 'reset',
    name: 'The Reset',
    shortName: 'Reset',
    price: 359,
    lead: '12 classes · 2 a week',
    tag: null,
    includes: [
      // CONFIRM with Malak: this card and The Reset Plus's say "group Pilates classes", but the
      // FAQ ("Which classes count?") says every group class counts, which takes in Barre and
      // Belly Dance. Left as they are: one of the two needs changing to match the other.
      '12 group Pilates classes (2 per week)',
      '1 private Pilates assessment',
      'Personalised movement plan',
      '3 private nutrition consultations (initial, midpoint and final)',
      'Personalised nutrition plan with ongoing adjustments',
      'Euforyc wellness journal',
      'Weekly accountability and progress tracking',
      'Exclusive community support group',
      '10% off Euforyc Sips',
    ],
    checkoutUrl: RESET_CHECKOUT_URL,
    placesLeft: RESET_PLACES_LEFT,
  },
  {
    id: 'reset-plus',
    name: 'The Reset Plus',
    shortName: 'Plus',
    price: 459,
    lead: '18 classes · 3 a week',
    tag: 'More classes + 60-minute massage',
    includes: [
      // CONFIRM with Malak: "group Pilates classes" here, "every group class" in the FAQ (see The Reset)
      '18 group Pilates classes (3 per week)',
      '1 private Pilates session (initial assessment)',
      'Personalised movement plan',
      '3 private nutrition consultations (initial, midpoint and final)',
      'Personalised nutrition plan with ongoing adjustments',
      '60-minute massage at Euforyc Skin Studio',
      'Euforyc wellness journal',
      'Weekly accountability and progress tracking',
      'Exclusive community support group',
      '10% off Euforyc Sips',
    ],
    checkoutUrl: RESET_PLUS_CHECKOUT_URL,
    placesLeft: RESET_PLUS_PLACES_LEFT,
  },
];

/** True while either checkout link is still missing */
export const RESET_HAS_PLACEHOLDERS = RESET_OPTIONS.some((option) => !option.checkoutUrl);

/** "3 places left", "1 place left", "No places left"; null when no number has been set */
export function placesLeftLabel(placesLeft: number | null): string | null {
  if (placesLeft === null) return null;
  if (placesLeft <= 0) return 'No places left';
  return `${placesLeft} ${placesLeft === 1 ? 'place' : 'places'} left`;
}

/** An option can be booked unless its places are known to be gone */
export const canBook = (option: ResetOption) => option.placesLeft === null || option.placesLeft > 0;

// ---------------------------------------------------------------------------
// The words on the page
// ---------------------------------------------------------------------------

/** "What's the difference?": the studio's own words, unchanged */
export const RESET_DIFFERENCE = [
  'Both packages offer the same level of nutritional guidance, accountability and community support. The Reset Plus provides a more immersive experience, with six additional group classes and a complimentary 60-minute massage to support recovery and overall wellbeing.',
  'The Reset is ideal for those looking to establish a balanced, sustainable routine, while The Reset Plus is designed for those wanting to dedicate more time to their movement, recovery and personal progress.',
];

export const RESET_STEPS = [
  'Choose The Reset or The Reset Plus and check out.',
  // CONFIRM: this step's wording, with Malak
  'We’ll be in touch to book your first consultation and assessment.',
  'Book your first class when you are ready. Your six weeks start from that class.',
];

export interface ResetFaq {
  question: string;
  answer: string;
}

export const RESET_FAQS: ResetFaq[] = [
  {
    question: 'Who is it for?',
    answer: `${RESET_NAME} is a six-week New Year programme for women. It is open to new clients and non-members only.`,
  },
  {
    question: 'Which classes count?',
    // CONFIRM with Malak: the two cards say "group Pilates classes", this says every group class
    answer: 'Every group class counts towards your 12 or 18 classes.',
  },
  {
    question: 'When does it start?',
    answer: `Whenever you like. Your six weeks start from your first class, so you can begin before Christmas or in January. Sign-up closes on ${RESET_CLOSE_DATE} at 23:59, UK time.`,
  },
  {
    question: 'Can beginners join?',
    answer: 'Yes. Every class is beginner friendly.',
  },
];

/** Small print: the facts above and nothing else */
export const RESET_SMALL_PRINT = [
  `${RESET_NAME} lasts six weeks from your first class.`,
  `Sign-up closes on ${RESET_CLOSE_DATE} at 23:59, UK time.`,
  'For new clients and non-members only.',
  `The Reset is £${RESET_OPTIONS[0].price}. The Reset Plus is £${RESET_OPTIONS[1].price}.`,
];

// ---------------------------------------------------------------------------
// Tracking: the data-* attributes the layout's checkout click tracking reads
// (app/(main)/layout.tsx, InitiateCheckout)
// ---------------------------------------------------------------------------

export function resetTracking(option: ResetOption, category: string = RESET_PATH) {
  return {
    'data-offer-id': `euforyc-${option.id}`,
    'data-content-name': `${RESET_NAME}: ${option.name} £${option.price}`,
    // CONFIRM: the site has no content type for a programme. This is the closest of the
    // existing ones (a pack of group classes), so the Reset is reported with the class packs.
    'data-content-type': 'euforyc_package',
    'data-content-category': category,
    'data-value': String(option.price),
    'data-currency': 'GBP',
  };
}
