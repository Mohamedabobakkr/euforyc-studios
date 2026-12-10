/**
 * The New Year pages (/seven and /reset): the rules that must never break.
 *
 * Both offers stop at the end of a day in London. The tests name every moment
 * in UTC and check it against the London clock, so a mistake in either shows.
 */
import { describe, expect, it } from '@jest/globals';

import sitemap from '@/app/sitemap';
import { DAY_MS, FINAL_MS, HOUR_MS, daysLeft, phaseAt, secondsLeft, timeLeftWords } from '@/components/new-year/clock';
import { hideIfEnded } from '@/components/new-year/page-helpers';
import { previewClockShiftMs } from '@/components/new-year/preview-clock';
import {
  RESET_CHECKOUT_URL,
  RESET_DIFFERENCE,
  RESET_EARLY_BIRD,
  RESET_EARLY_BIRD_OFFER,
  RESET_ENDS_AT,
  RESET_FAQS,
  RESET_HAS_PLACEHOLDERS,
  RESET_LAST_SECOND,
  RESET_NUTRITION_BY,
  RESET_NUTRITION_LINE,
  RESET_OPTIONS,
  RESET_PATH,
  RESET_PLACES,
  RESET_PLACES_PER_OPTION,
  RESET_PLUS_CHECKOUT_URL,
  RESET_SMALL_PRINT,
  RESET_START_RULE,
  RESET_STEPS,
  canBook,
  nutritionLine,
  placesLeftLabel,
  resetEarlyBird,
  resetEnded,
  resetTracking,
} from '@/components/new-year/reset';
import {
  SEVEN_AFTER,
  SEVEN_CARD_LINES,
  SEVEN_CHECKOUT_URL,
  SEVEN_CLASS_TYPES,
  SEVEN_DROP_IN,
  SEVEN_ENDS_AT,
  SEVEN_HAS_PLACEHOLDERS,
  SEVEN_LAST_SECOND,
  SEVEN_MATHS,
  SEVEN_PATH,
  SEVEN_PER_CLASS,
  SEVEN_PRICE,
  SEVEN_SMALL_PRINT,
  SEVEN_START_WORDS,
  SEVEN_STARTS_ON,
  SEVEN_STEPS,
  sevenEnded,
  sevenStartWords,
  sevenTracking,
} from '@/components/new-year/seven';
import { CLASS_TYPES } from '@/lib/classes';
import { resolveMomenceId } from '@/lib/momence-pricing';
import { SITE_URL } from '@/lib/site';

/** A moment as a London clock reads it: "Sunday 31 January 2027 at 23:59:59" */
function inLondon(moment: number): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(moment);
  const part = (type: string) => parts.find((entry) => entry.type === type)?.value ?? '';
  return `${part('weekday')} ${part('day')} ${part('month')} ${part('year')} at ${part('hour')}:${part('minute')}:${part('second')}`;
}

describe('The Euforyc Seven: on sale until Sunday 31 January 2027, 23:59:59 in London', () => {
  it('names its last second in London time', () => {
    expect(inLondon(SEVEN_LAST_SECOND)).toBe('Sunday 31 January 2027 at 23:59:59');
    expect(inLondon(SEVEN_ENDS_AT)).toBe('Monday 1 February 2027 at 00:00:00');
  });

  it('is open today and all through January', () => {
    expect(sevenEnded(Date.UTC(2026, 11, 8, 12))).toBe(false);
    expect(sevenEnded(Date.UTC(2027, 0, 31, 9))).toBe(false);
  });

  it('is still open during its last second', () => {
    expect(sevenEnded(SEVEN_LAST_SECOND)).toBe(false);
    expect(sevenEnded(SEVEN_LAST_SECOND + 999)).toBe(false);
  });

  it('is closed from midnight', () => {
    expect(sevenEnded(SEVEN_ENDS_AT)).toBe(true);
    expect(sevenEnded(SEVEN_ENDS_AT + DAY_MS)).toBe(true);
  });

  it('is £10 a class', () => {
    expect(SEVEN_PER_CLASS).toBe(10);
  });

  it('compares £10 with the dearest of its seven classes, and says "up to"', () => {
    const prices = SEVEN_CLASS_TYPES.map((classType) => CLASS_TYPES.find((entry) => entry.name === classType.name)?.price);
    expect(prices).not.toContain(undefined);
    expect(SEVEN_DROP_IN).toBe(Math.max(...(prices as number[])));
    expect(SEVEN_MATHS).toBe('£10 a class, instead of up to £28');
  });

  it('lists seven class types, numbered 01 to 07, each with a line from the site', () => {
    expect(SEVEN_CLASS_TYPES).toHaveLength(7);
    expect(SEVEN_CLASS_TYPES.map((classType) => classType.number)).toEqual(['01', '02', '03', '04', '05', '06', '07']);
    for (const classType of SEVEN_CLASS_TYPES) {
      expect(classType.name).not.toBe('');
      expect(classType.line).not.toBe('');
    }
  });

  it('says when the 14 days start from one switch, in every line that says so', () => {
    const words = [...SEVEN_CARD_LINES, ...SEVEN_STEPS, ...SEVEN_SMALL_PRINT, SEVEN_AFTER].join(' ');
    expect(SEVEN_START_WORDS).toEqual(sevenStartWords(SEVEN_STARTS_ON));
    expect(SEVEN_CARD_LINES).toContain(SEVEN_START_WORDS.short);
    expect(SEVEN_STEPS[1]).toBe(SEVEN_START_WORDS.step);
    expect(SEVEN_SMALL_PRINT).toContain(SEVEN_START_WORDS.smallPrint);
    // Nothing else on the page says when they start
    const otherwise = sevenStartWords(SEVEN_STARTS_ON === 'purchase' ? 'first-class' : 'purchase');
    for (const line of Object.values(otherwise)) expect(words).not.toContain(line);
  });

  it('counts the 14 days from purchase: today’s wording', () => {
    const words = Object.values(sevenStartWords('purchase')).join(' ');
    expect(sevenStartWords('purchase')).toEqual({
      short: '14 days from purchase',
      step: 'Book your first class straight away: your 14 days start the day you buy.',
      smallPrint: 'Valid for 14 days from the day of purchase.',
    });
    expect(words).not.toMatch(/first class you|from your first class|whenever/i);
  });

  it('counts the 14 days from the first class, when the switch says so', () => {
    const words = Object.values(sevenStartWords('first-class')).join(' ');
    expect(sevenStartWords('first-class')).toEqual({
      short: '14 days from your first class',
      step: 'Buy now and start whenever you’re ready: your 14 days begin at your first class.',
      smallPrint: 'Valid for 14 days from your first class.',
    });
    expect(words).not.toMatch(/purchase|the day you buy/i);
  });

  it('gives no number of people per class', () => {
    const words = [...SEVEN_CLASS_TYPES.map((classType) => classType.line), ...SEVEN_SMALL_PRINT].join(' ');
    expect(words).not.toMatch(/\d+\s+(women|people|per class|in a class)/i);
  });

  it('sends its value to the checkout click tracking', () => {
    expect(sevenTracking()).toEqual({
      'data-offer-id': 'euforyc-seven',
      'data-content-name': 'The Euforyc Seven 7 classes £70',
      'data-content-type': 'euforyc_package',
      'data-content-category': SEVEN_PATH,
      'data-value': '70',
      'data-currency': 'GBP',
    });
  });
});

describe('The Euforyc Reset: sign-up closes Sunday 3 January 2027, 23:59:59 in London', () => {
  it('names its last second in London time', () => {
    expect(inLondon(RESET_LAST_SECOND)).toBe('Sunday 3 January 2027 at 23:59:59');
    expect(inLondon(RESET_ENDS_AT)).toBe('Monday 4 January 2027 at 00:00:00');
  });

  it('is open today and on its last day', () => {
    expect(resetEnded(Date.UTC(2026, 11, 8, 12))).toBe(false);
    expect(resetEnded(Date.UTC(2027, 0, 3, 9))).toBe(false);
  });

  it('is still open during its last second', () => {
    expect(resetEnded(RESET_LAST_SECOND)).toBe(false);
    expect(resetEnded(RESET_LAST_SECOND + 999)).toBe(false);
  });

  it('is closed from midnight', () => {
    expect(resetEnded(RESET_ENDS_AT)).toBe(true);
    expect(resetEnded(Date.UTC(2027, 0, 4, 9))).toBe(true);
  });

  it('closes while the Seven is still on sale', () => {
    expect(sevenEnded(RESET_ENDS_AT)).toBe(false);
  });

  it('has two options, The Reset first: £359 for 12 classes and £459 for 18', () => {
    expect(RESET_OPTIONS.map((option) => [option.name, option.price, option.lead])).toEqual([
      ['The Reset', 359, '12 classes · 2 a week'],
      ['The Reset Plus', 459, '18 classes · 3 a week'],
    ]);
    expect(RESET_OPTIONS[0].includes).toHaveLength(9);
    expect(RESET_OPTIONS[1].includes).toHaveLength(10);
    expect(RESET_OPTIONS[1].includes).toContain('60-minute massage at Euforyc Skin Studio');
    expect(RESET_OPTIONS[0].includes.join(' ')).not.toMatch(/massage/i);
  });

  it('starts each customer’s six weeks from their own first class: no shared start date, no number of places', () => {
    expect(RESET_START_RULE).toBe('Your six weeks start from your first class.');
    expect(RESET_STEPS[RESET_STEPS.length - 1]).toBe('Book your first class when you are ready. Your six weeks start from that class.');
    expect(RESET_SMALL_PRINT[0]).toBe('The Euforyc Reset lasts six weeks from your first class.');
    expect(RESET_FAQS.find((faq) => faq.question === 'When does it start?')?.answer).toBe(
      'Whenever you like. Your six weeks start from your first class, so you can begin before Christmas or in January. Sign-up closes on Sunday 3 January 2027 at 23:59, UK time.'
    );
    const words = [
      ...RESET_OPTIONS.flatMap((option) => [option.name, option.lead, option.tag ?? '', ...option.includes]),
      ...RESET_DIFFERENCE,
      ...RESET_STEPS,
      ...RESET_FAQS.flatMap((faq) => [faq.question, faq.answer]),
      ...RESET_SMALL_PRINT,
    ].join(' ');
    expect(words).not.toMatch(/together|4 January|14 February|one start date|\d+ women|places/i);
  });

  it('keeps its old cap of 20 places, 10 for each option, unused for now', () => {
    expect(RESET_PLACES).toBe(RESET_PLACES_PER_OPTION * RESET_OPTIONS.length);
  });

  it('says nothing about places left until a number is set', () => {
    expect(placesLeftLabel(null)).toBeNull();
    expect(placesLeftLabel(3)).toBe('3 places left');
    expect(placesLeftLabel(1)).toBe('1 place left');
    expect(placesLeftLabel(0)).toBe('No places left');
  });

  it('takes the button off an option with no places left', () => {
    const [option] = RESET_OPTIONS;
    expect(canBook({ ...option, placesLeft: null })).toBe(true);
    expect(canBook({ ...option, placesLeft: 2 })).toBe(true);
    expect(canBook({ ...option, placesLeft: 0 })).toBe(false);
  });

  it('has no early bird until one is set, and then the page reads it from one place', () => {
    expect(resetEarlyBird(null)).toBeNull();
    expect(RESET_EARLY_BIRD_OFFER).toEqual(resetEarlyBird(RESET_EARLY_BIRD));
  });

  it('runs an early bird to the end of its day in London, with one line for the banner and the cards', () => {
    const earlyBird = resetEarlyBird({ bonus: ' a free 1:1 Pilates session ', until: '2026-12-20' });
    expect(earlyBird?.line).toBe('Book by Sunday 20 December and get a free 1:1 Pilates session');
    expect(earlyBird?.day).toBe('Sunday 20 December');
    expect(inLondon(earlyBird?.lastSecond ?? 0)).toBe('Sunday 20 December 2026 at 23:59:59');
    expect(inLondon(earlyBird?.endsAt ?? 0)).toBe('Monday 21 December 2026 at 00:00:00');
    expect(phaseAt(earlyBird?.endsAt ?? 0, Date.UTC(2026, 11, 10, 12))).toBe('open');
    expect(phaseAt(earlyBird?.endsAt ?? 0, earlyBird?.endsAt ?? 0)).toBe('ended');
  });

  it('can run an early bird up to the day sign-up closes, and no later', () => {
    expect(resetEarlyBird({ bonus: 'a bonus', until: '2027-01-03' })?.endsAt).toBe(RESET_ENDS_AT);
    expect(resetEarlyBird({ bonus: 'a bonus', until: '2027-01-02' })?.day).toBe('Saturday 2 January');
    expect(() => resetEarlyBird({ bonus: 'a bonus', until: '2027-01-04' })).toThrow(/after sign-up closes/);
  });

  it('stops the build on an early bird it cannot use', () => {
    expect(() => resetEarlyBird({ bonus: 'a bonus', until: '20 December' })).toThrow(/YYYY-MM-DD/);
    expect(() => resetEarlyBird({ bonus: 'a bonus', until: '2026-12-32' })).toThrow(/not in the calendar/);
    expect(() => resetEarlyBird({ bonus: 'a bonus', until: '2026-02-30' })).toThrow(/not in the calendar/);
    expect(() => resetEarlyBird({ bonus: '  ', until: '2026-12-20' })).toThrow(/needs a bonus/);
  });

  it('names whoever runs the nutrition consultations only once a name is set', () => {
    expect(nutritionLine(null)).toBeNull();
    expect(nutritionLine('  ')).toBeNull();
    expect(nutritionLine(' A Name ')).toBe('Nutrition consultations with A Name');
    expect(RESET_NUTRITION_LINE).toBe(nutritionLine(RESET_NUTRITION_BY));
  });

  it('asks at most four questions', () => {
    expect(RESET_FAQS.length).toBeLessThanOrEqual(4);
  });

  it('never speaks of weight, body shape, detox or before and after', () => {
    const words = [
      ...RESET_OPTIONS.flatMap((option) => [option.name, option.lead, option.tag ?? '', ...option.includes]),
      ...RESET_DIFFERENCE,
      ...RESET_STEPS,
      ...RESET_FAQS.flatMap((faq) => [faq.question, faq.answer]),
      ...RESET_SMALL_PRINT,
    ].join(' ');
    expect(words).not.toMatch(/weight|slim|tone[ds]?\b|shape|transform|detox|before and after|before-and-after|\bfat\b|\bburn/i);
  });

  it('sends each option’s value to the checkout click tracking', () => {
    expect(RESET_OPTIONS.map((option) => resetTracking(option))).toEqual([
      {
        'data-offer-id': 'euforyc-reset',
        'data-content-name': 'The Euforyc Reset: The Reset £359',
        'data-content-type': 'euforyc_package',
        'data-content-category': RESET_PATH,
        'data-value': '359',
        'data-currency': 'GBP',
      },
      {
        'data-offer-id': 'euforyc-reset-plus',
        'data-content-name': 'The Euforyc Reset: The Reset Plus £459',
        'data-content-type': 'euforyc_package',
        'data-content-category': RESET_PATH,
        'data-value': '459',
        'data-currency': 'GBP',
      },
    ]);
  });
});

describe('How long is left: plain words, then a countdown for the last 48 hours', () => {
  it('says "54 days left" on 8 December for an offer that ends with January', () => {
    expect(timeLeftWords(SEVEN_ENDS_AT, Date.UTC(2026, 11, 8, 10))).toBe('54 days left');
  });

  it('counts whole days to the end of the last day in London', () => {
    // Saturday 2 January, 23:59:59: the whole of Sunday is left
    expect(daysLeft(RESET_ENDS_AT, Date.UTC(2027, 0, 2, 23, 59, 59))).toBe(1);
    expect(daysLeft(RESET_ENDS_AT, Date.UTC(2026, 11, 8, 10))).toBe(26);
    expect(daysLeft(RESET_ENDS_AT, RESET_ENDS_AT + HOUR_MS)).toBe(0);
  });

  it('is "open" until 48 hours are left, then "final", then "ended"', () => {
    expect(phaseAt(SEVEN_ENDS_AT, SEVEN_ENDS_AT - FINAL_MS - 1)).toBe('open');
    expect(phaseAt(SEVEN_ENDS_AT, SEVEN_ENDS_AT - FINAL_MS)).toBe('final');
    expect(phaseAt(SEVEN_ENDS_AT, SEVEN_LAST_SECOND)).toBe('final');
    expect(phaseAt(SEVEN_ENDS_AT, SEVEN_ENDS_AT)).toBe('ended');
  });

  it('starts the countdown at midnight in London, two days before the end', () => {
    expect(inLondon(SEVEN_ENDS_AT - FINAL_MS)).toBe('Saturday 30 January 2027 at 00:00:00');
    expect(inLondon(RESET_ENDS_AT - FINAL_MS)).toBe('Saturday 2 January 2027 at 00:00:00');
  });

  it('never says fewer than 2 days in words: the countdown has taken over by then', () => {
    expect(timeLeftWords(SEVEN_ENDS_AT, SEVEN_ENDS_AT - FINAL_MS - 1)).toBe('2 days left');
    expect(timeLeftWords(SEVEN_ENDS_AT, SEVEN_ENDS_AT - FINAL_MS)).toBe('');
    expect(timeLeftWords(SEVEN_ENDS_AT, SEVEN_ENDS_AT + 1)).toBe('');
  });

  it('counts the seconds down to nothing and no further', () => {
    expect(secondsLeft(SEVEN_ENDS_AT, SEVEN_ENDS_AT - FINAL_MS)).toBe(48 * 3600);
    expect(secondsLeft(SEVEN_ENDS_AT, SEVEN_LAST_SECOND)).toBe(1);
    expect(secondsLeft(SEVEN_ENDS_AT, SEVEN_ENDS_AT)).toBe(0);
    expect(secondsLeft(SEVEN_ENDS_AT, SEVEN_ENDS_AT + DAY_MS)).toBe(0);
  });
});

describe('The preview clock shift: for testing the closed states, never in production', () => {
  const SHIFT = { NEW_YEAR_TEST_SHIFT_MINUTES: '90' };

  it('is nothing unless it is set', () => {
    expect(previewClockShiftMs({ NODE_ENV: 'development' })).toBe(0);
    expect(previewClockShiftMs({ NODE_ENV: 'development', NEW_YEAR_TEST_SHIFT_MINUTES: '  ' })).toBe(0);
  });

  it('moves the clock on a developer’s machine', () => {
    expect(previewClockShiftMs({ ...SHIFT, NODE_ENV: 'development' })).toBe(90 * 60_000);
    expect(previewClockShiftMs({ NODE_ENV: 'development', NEW_YEAR_TEST_SHIFT_MINUTES: '-30' })).toBe(-30 * 60_000);
  });

  it('moves the clock on a Vercel preview, which is a production build', () => {
    expect(previewClockShiftMs({ ...SHIFT, NODE_ENV: 'production', VERCEL_ENV: 'preview' })).toBe(90 * 60_000);
  });

  it('is ignored on Vercel production', () => {
    expect(previewClockShiftMs({ ...SHIFT, NODE_ENV: 'production', VERCEL_ENV: 'production' })).toBe(0);
    expect(previewClockShiftMs({ ...SHIFT, NODE_ENV: 'development', VERCEL_ENV: 'production' })).toBe(0);
  });

  it('is ignored in any other production build', () => {
    expect(previewClockShiftMs({ ...SHIFT, NODE_ENV: 'production' })).toBe(0);
    expect(previewClockShiftMs({ ...SHIFT, NODE_ENV: 'production', VERCEL_ENV: 'development' })).toBe(0);
  });

  it('ignores a value that is not a number', () => {
    expect(previewClockShiftMs({ NODE_ENV: 'development', NEW_YEAR_TEST_SHIFT_MINUTES: 'tomorrow' })).toBe(0);
    expect(previewClockShiftMs({ NODE_ENV: 'development', NEW_YEAR_TEST_SHIFT_MINUTES: 'Infinity' })).toBe(0);
  });

  it('closes the Reset, and leaves the Seven open, when moved 28 days on from 8 December', () => {
    const shift = previewClockShiftMs({ NODE_ENV: 'development', NEW_YEAR_TEST_SHIFT_MINUTES: String(28 * 24 * 60) });
    const now = Date.UTC(2026, 11, 8, 10) + shift;
    expect(resetEnded(now)).toBe(true);
    expect(sevenEnded(now)).toBe(false);
  });

  it('reaches the browser as part of the before-paint check', () => {
    expect(hideIfEnded('data-seven-ended', SEVEN_ENDS_AT, 0)).toBe(
      `if(Date.now()+0>=${SEVEN_ENDS_AT})document.documentElement.setAttribute('data-seven-ended','')`
    );
    expect(hideIfEnded('data-reset-ended', RESET_ENDS_AT, 5_400_000)).toContain(`Date.now()+5400000>=${RESET_ENDS_AT}`);
  });
});

describe('Until the Momence links are in', () => {
  it('counts a page as unfinished while any of its links is missing', () => {
    expect(SEVEN_HAS_PLACEHOLDERS).toBe(SEVEN_CHECKOUT_URL === null);
    expect(RESET_HAS_PLACEHOLDERS).toBe(RESET_CHECKOUT_URL === null || RESET_PLUS_CHECKOUT_URL === null);
  });

  it('only ever links a checkout to Momence', () => {
    for (const url of [SEVEN_CHECKOUT_URL, RESET_CHECKOUT_URL, RESET_PLUS_CHECKOUT_URL]) {
      if (url !== null) expect(url).toMatch(/^https:\/\/(www\.)?momence\.com\//);
    }
  });

  it('has every linked Momence product in the purchase value map, at the page’s own price', () => {
    // /thank-you reads a purchase's value from lib/momence-pricing.ts by the product's Momence id
    const linked: [string | null, number][] = [
      [SEVEN_CHECKOUT_URL, SEVEN_PRICE],
      ...RESET_OPTIONS.map((option): [string | null, number] => [option.checkoutUrl, option.price]),
    ];
    for (const [url, price] of linked) {
      if (url === null) continue;
      const productId = url.split('/').pop() ?? '';
      expect(resolveMomenceId(productId)?.value).toBe(price);
    }
  });

  it('keeps an unfinished or closed page out of the sitemap', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.includes(`${SITE_URL}${SEVEN_PATH}`)).toBe(!SEVEN_HAS_PLACEHOLDERS && !sevenEnded());
    expect(urls.includes(`${SITE_URL}${RESET_PATH}`)).toBe(!RESET_HAS_PLACEHOLDERS && !resetEnded());
  });
});
