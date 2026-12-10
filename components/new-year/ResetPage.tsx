'use client';

import { useRef } from 'react';

import PillLink from '@/components/euforyc/PillLink';
import { CHECKOUT_LABEL, RESET_CHOOSE_LABEL } from './labels';
import { RESET_OPTIONS_ID } from './paths';
import AuraGradient from './AuraGradient';
import InsideEuforyc, { type InsideReviews } from './InsideEuforyc';
import type { Phase } from './clock';
import './new-year-ground.css';
import styles from './new-year.module.css';
import { BarCheckout, Checkout, Closed, Deadline, StickyBar, useStickyBar } from './parts';
import {
  RESET_CLOSE_DAY,
  RESET_DIFFERENCE,
  RESET_EARLY_BIRD_OFFER,
  RESET_ENDS_AT,
  RESET_FAQS,
  RESET_NAME,
  RESET_NUTRITION_LINE,
  RESET_OPTIONS,
  RESET_PATH,
  RESET_PLACES,
  RESET_PLACES_PER_OPTION,
  RESET_SMALL_PRINT,
  RESET_START_DAY,
  RESET_STEPS,
  RESET_WEEKS,
  canBook,
  placesLeftLabel,
  resetTracking,
} from './reset';
import { useOfferClock } from './useOfferClock';

/**
 * /reset: The Euforyc Reset. One goal: one of its two Momence checkouts. The
 * hero's button scrolls to the two options; every other button on the page is
 * a checkout, and nothing above the small print leads anywhere else. The
 * facts are in reset.ts.
 *
 * `server` is what the page's HTML was built with, for sign-up closing, and
 * `earlyBirdServer` the same for the early bird (reset.ts); the visitor's own
 * clock takes over as soon as the page is running. `clockShiftMs` is the
 * preview clock shift (preview-clock.ts): 0 in production. `inside` is the
 * studio's Momence reviews for "Inside Euforyc", read by the route file.
 */
export default function ResetPage({
  server,
  earlyBirdServer,
  clockShiftMs,
  inside,
}: {
  server: { phase: Phase; days: number };
  earlyBirdServer: { phase: Phase; days: number };
  clockShiftMs: number;
  inside: InsideReviews;
}) {
  const { phase, days } = useOfferClock(RESET_ENDS_AT, clockShiftMs, server);
  const live = phase !== 'ended';

  // The early bird, while it lasts: null when none is set or once it is over.
  // With none set, its clock reads a time long past and says "ended".
  const earlyBirdClock = useOfferClock(RESET_EARLY_BIRD_OFFER?.endsAt ?? 0, clockShiftMs, earlyBirdServer);
  const earlyBird = earlyBirdClock.phase !== 'ended' ? RESET_EARLY_BIRD_OFFER : null;

  const heroButton = useRef<HTMLDivElement>(null);
  const barShown = useStickyBar(heroButton, live);

  if (!live) {
    return (
      <Closed tone="night" eyebrow={RESET_NAME}>
        Sign-up for the Reset has <em>closed.</em>
      </Closed>
    );
  }

  const bookable = RESET_OPTIONS.filter(canBook);

  return (
    <div className={`${styles.root} ${styles.live} eu-on-dark`} data-tone="night" data-offer="reset" data-ny-night="">
      {/* 1. The hero: the first screen of a phone, over the aura */}
      <section className={styles.hero}>
        <div className={styles.heroTop}>
          <p className={styles.heroAside}>
            So you never have to
            <br />
            do it alone.
          </p>
        </div>

        <AuraGradient tone="night" />

        <div className={styles.heroBottom}>
          <p className={`eu-cap ${styles.eyebrow}`}>{RESET_NAME}</p>
          <h1 className={`${styles.heroTitle} ${styles.heroTitleTall}`}>
            Not a resolution. <br />A <em>reset.</em>
          </h1>
          <p className={styles.heroLine}>Six weeks. {RESET_PLACES} women. One start date.</p>
          <p className={styles.heroStart}>Starts {RESET_START_DAY}</p>
          <div className={styles.heroCta} ref={heroButton}>
            <PillLink href={`#${RESET_OPTIONS_ID}`} variant="cream" dot className="eu-btn--block">
              {RESET_CHOOSE_LABEL}
            </PillLink>
          </div>
        </div>
      </section>

      <div className={styles.column}>
        {/* 2. Three numbers */}
        <ul className={styles.numbers}>
          <li>
            <b>{RESET_WEEKS}</b>
            <span className="eu-cap">weeks</span>
          </li>
          <li>
            <b>{RESET_PLACES}</b>
            <span className="eu-cap">women</span>
          </li>
          <li>
            <b>4 Jan</b>
            <span className="eu-cap">starts Monday</span>
          </li>
        </ul>
      </div>

      {/* 3. The two options: The Reset first. Stacked on a phone, side by side from a tablet up. */}
      <section id={RESET_OPTIONS_ID} className={styles.options} aria-labelledby="reset-options">
        <h2 id="reset-options" className="eu-sr-only">
          {RESET_CHOOSE_LABEL}
        </h2>
        {earlyBird && <p className={styles.earlyBird}>{earlyBird.line}</p>}
        {RESET_OPTIONS.map((option) => {
          const plus = option.id === 'reset-plus';
          const places = placesLeftLabel(option.placesLeft);
          return (
            <article key={option.id} className={`${styles.option} ${plus ? styles.optionPlus : ''}`}>
              <div className={styles.optionHead}>
                <h3 className={styles.optionName}>{option.name}</h3>
                {option.tag && <p className={styles.optionTag}>{option.tag}</p>}
              </div>
              <p className={styles.optionPrice}>£{option.price}</p>
              <p className={styles.optionLead}>{option.lead}</p>
              <ul className={styles.optionList}>
                {option.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {RESET_NUTRITION_LINE && <p className={styles.optionNote}>{RESET_NUTRITION_LINE}</p>}
              <div className={styles.optionFoot}>
                {earlyBird && <p className={styles.optionEarly}>{earlyBird.line}</p>}
                {places && <p className={styles.optionPlaces}>{places}</p>}
                {canBook(option) && (
                  <Checkout url={option.checkoutUrl} tracking={resetTracking(option, RESET_PATH)} variant={plus ? 'cream' : 'ink'} />
                )}
              </div>
            </article>
          );
        })}
      </section>

      <div className={styles.column}>
        {/* 4. The difference, in the studio's own words */}
        <section className={styles.section}>
          <h2 className={styles.heading}>
            What’s the <em>difference?</em>
          </h2>
          {RESET_DIFFERENCE.map((paragraph) => (
            <p key={paragraph} className={styles.text}>
              {paragraph}
            </p>
          ))}
        </section>

        {/* 5. The studio itself, and what clients say about it */}
        <InsideEuforyc id="reset-inside" inside={inside} />

        {/* 6. The deadline: the early bird's while it lasts, then sign-up closing */}
        {earlyBird ? (
          <Deadline
            key="early-bird"
            label="Early bird"
            phase={earlyBirdClock.phase}
            days={earlyBirdClock.days}
            endsAt={earlyBird.endsAt}
            shiftMs={clockShiftMs}
            until="until the early bird ends"
          >
            <p className={styles.deadlineNote}>{earlyBird.line}.</p>
            <p className={styles.deadlineNote}>
              {RESET_PLACES} places. {RESET_PLACES_PER_OPTION} per option.
            </p>
          </Deadline>
        ) : (
          <Deadline
            key="sign-up"
            label={`Sign-up closes ${RESET_CLOSE_DAY}`}
            phase={phase}
            days={days}
            endsAt={RESET_ENDS_AT}
            shiftMs={clockShiftMs}
            until="until sign-up for the Reset closes"
          >
            <p className={styles.deadlineNote}>
              {RESET_PLACES} places. {RESET_PLACES_PER_OPTION} per option.
            </p>
          </Deadline>
        )}

        {/* 7. How it works */}
        <section className={styles.section}>
          <h2 className={`eu-cap ${styles.label}`}>How it works</h2>
          <ol className={styles.steps}>
            {RESET_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        {/* 8. Questions */}
        <section className={styles.section}>
          <h2 className={`eu-cap ${styles.label}`}>Questions</h2>
          <dl className={styles.faq}>
            {RESET_FAQS.map((faq) => (
              <div key={faq.question}>
                <dt>{faq.question}</dt>
                <dd>{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 9. Small print */}
        <section className={styles.section}>
          <h2 className={`eu-cap ${styles.label}`}>Small print</h2>
          <ul className={styles.terms}>
            {RESET_SMALL_PRINT.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Phones: both checkouts, once the hero's button has scrolled away */}
      {bookable.length > 0 && (
        <StickyBar show={barShown} tone="night">
          <p className={`eu-cap ${styles.barLabel}`}>{CHECKOUT_LABEL}</p>
          <div className={styles.barPair}>
            {bookable.map((option) => (
              <BarCheckout
                key={option.id}
                url={option.checkoutUrl}
                tracking={resetTracking(option, RESET_PATH)}
                ariaLabel={`${CHECKOUT_LABEL}: ${option.name}, £${option.price}`}
              >
                {option.shortName} <b>£{option.price}</b>
              </BarCheckout>
            ))}
          </div>
        </StickyBar>
      )}
    </div>
  );
}
