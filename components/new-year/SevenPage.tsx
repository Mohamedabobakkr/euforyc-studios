'use client';

import { useRef } from 'react';

import { CHECKOUT_LABEL } from './labels';
import AuraGradient from './AuraGradient';
import InsideEuforyc, { type InsideReviews } from './InsideEuforyc';
import type { Phase } from './clock';
import styles from './new-year.module.css';
import { BarCheckout, Checkout, Closed, StickyBar, useStickyBar } from './parts';
import {
  SEVEN_AFTER,
  SEVEN_CARD_LINES,
  SEVEN_CHECKOUT_URL,
  SEVEN_CLASS_TYPES,
  SEVEN_CLASSES,
  SEVEN_END_DAY,
  SEVEN_ENDS_AT,
  SEVEN_MATHS,
  SEVEN_NAME,
  SEVEN_PATH,
  SEVEN_PRICE,
  SEVEN_SMALL_PRINT,
  SEVEN_START_WORDS,
  SEVEN_STEPS,
  SEVEN_STUDIO_ADDRESS,
  SEVEN_STUDIO_LINES,
  sevenTracking,
} from './seven';
import { useOfferClock } from './useOfferClock';

/**
 * /seven: The Euforyc Seven. One goal: the Momence checkout. Every button on
 * the page is that checkout, and nothing above the small print leads anywhere
 * else. The facts are in seven.ts.
 *
 * `server` is what the page's HTML was built with; the visitor's own clock
 * takes over as soon as the page is running. `clockShiftMs` is the preview
 * clock shift (preview-clock.ts): 0 in production. `inside` is the studio's
 * Momence reviews for "Inside Euforyc", read by the route file.
 */
export default function SevenPage({
  server,
  clockShiftMs,
  inside,
}: {
  server: { phase: Phase; days: number };
  clockShiftMs: number;
  inside: InsideReviews;
}) {
  // Only whether the offer is still on: /seven shows no time left. Its end
  // date is in the hero's note and the small print.
  const { phase } = useOfferClock(SEVEN_ENDS_AT, clockShiftMs, server);
  const live = phase !== 'ended';

  const heroButton = useRef<HTMLDivElement>(null);
  const barShown = useStickyBar(heroButton, live);

  if (!live) {
    return (
      <Closed tone="day" eyebrow={SEVEN_NAME}>
        The Seven has <em>closed.</em>
      </Closed>
    );
  }

  const tracking = sevenTracking(SEVEN_PATH);

  return (
    <div className={`${styles.root} ${styles.live}`} data-tone="day" data-offer="seven">
      {/* 1. The hero: the first screen of a phone, over the aura */}
      <section className={styles.hero}>
        <div className={styles.heroTop}>
          <p className={styles.heroAside}>
            I found my angel number
            <br />
            at Euforyc.
          </p>
        </div>

        <AuraGradient tone="day">
          <p className={styles.angel}>777</p>
        </AuraGradient>

        <div className={styles.heroBottom}>
          <p className={styles.heroLead}>Start your new year with 7 new habits.</p>
          <p className={`eu-cap ${styles.eyebrow}`}>{SEVEN_NAME}</p>
          <h1 className={styles.heroTitle}>
            {SEVEN_CLASSES} classes for <em>£{SEVEN_PRICE}</em>
          </h1>
          <p className={styles.heroLine}>Explore all seven class types and find the one that feels like yours.</p>
          <div className={styles.heroCta} ref={heroButton}>
            <Checkout url={SEVEN_CHECKOUT_URL} tracking={tracking} variant="ink" />
          </div>
          <p className={`eu-cap ${styles.heroNote}`}>
            <span>{SEVEN_START_WORDS.short}</span> <i aria-hidden="true">·</i>{' '}
            <span>Available until {SEVEN_END_DAY}</span>
          </p>
        </div>
      </section>

      <div className={styles.column}>
        {/* 2. The pack */}
        <section className={styles.pack} aria-labelledby="seven-pack">
          <div className={styles.packHead}>
            <h2 id="seven-pack" className={styles.packTitle}>
              <span className="eu-cap">The Euforyc</span> <em>Seven</em>
            </h2>
            <p className={styles.packPrice}>
              <b>£{SEVEN_PRICE}</b>
              <span className="eu-cap">{SEVEN_CLASSES} classes</span>
            </p>
          </div>
          <p className={styles.packMaths}>{SEVEN_MATHS}</p>
          <ul className={styles.packLines}>
            {SEVEN_CARD_LINES.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <Checkout url={SEVEN_CHECKOUT_URL} tracking={tracking} variant="ink" />
        </section>

        {/* 3. The seven class types */}
        <section className={styles.section}>
          <h2 className={styles.heading}>
            Seven ways to <em>move.</em>
          </h2>
          <ol className={styles.classes}>
            {SEVEN_CLASS_TYPES.map((classType) => (
              <li key={classType.name}>
                <span className={styles.classNumber} aria-hidden="true">
                  {classType.number}
                </span>
                <h3 className={styles.className}>{classType.name}</h3>
                <p className={styles.classLine}>{classType.line}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 4. The studio itself, and what clients say about it */}
        <InsideEuforyc id="seven-inside" inside={inside} />

        {/* 5. How it works */}
        <section className={styles.section}>
          <h2 className={`eu-cap ${styles.label}`}>How it works</h2>
          <ol className={styles.steps}>
            {SEVEN_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        {/* 6. After the pack */}
        <section className={styles.section}>
          <h2 className={styles.heading}>
            And <em>after?</em>
          </h2>
          <p className={styles.text}>{SEVEN_AFTER}</p>
        </section>

        {/* 7. The studio */}
        <section className={styles.section}>
          <h2 className={`eu-cap ${styles.label}`}>The studio</h2>
          <ul className={styles.statement}>
            {SEVEN_STUDIO_LINES.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className={styles.address}>{SEVEN_STUDIO_ADDRESS}</p>
        </section>

        {/* 8. Small print */}
        <section className={styles.section}>
          <h2 className={`eu-cap ${styles.label}`}>Small print</h2>
          <ul className={styles.terms}>
            {SEVEN_SMALL_PRINT.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Phones: the offer, its price and the checkout, once the hero's button has scrolled away */}
      <StickyBar show={barShown} tone="day">
        <p className={styles.barOffer}>
          <span className="eu-cap">{SEVEN_NAME}</span>
          <b>£{SEVEN_PRICE}</b>
        </p>
        <BarCheckout url={SEVEN_CHECKOUT_URL} tracking={tracking}>
          {CHECKOUT_LABEL}
        </BarCheckout>
      </StickyBar>
    </div>
  );
}
