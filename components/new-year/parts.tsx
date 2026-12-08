'use client';

import { useEffect, useState, type ReactNode, type RefObject } from 'react';

import PillLink from '@/components/euforyc/PillLink';
import { CHECKOUT_LABEL } from './labels';
import type { AuraTone } from './AuraGradient';
import Countdown from './Countdown';
import type { Phase } from './clock';
import styles from './new-year.module.css';

// The pieces /seven and /reset share: the checkout button, the deadline
// moment, the phone's sticky bar and the closed state.

type Tracking = Record<string, string>;

/**
 * A checkout button: a pill link to Momence, opened like every other checkout
 * on the site, carrying the data-* attributes the layout's click tracking
 * reads. While its link is missing it is a marked placeholder, never a link.
 *
 * `data-ny-checkout` is how the sticky bar knows a checkout button of the
 * page itself is on screen (useStickyBar).
 */
export function Checkout({
  url,
  tracking,
  variant,
  label = CHECKOUT_LABEL,
}: {
  url: string | null;
  tracking: Tracking;
  /** "ink" on a light surface, "cream" on a dark one */
  variant: 'ink' | 'cream';
  label?: string;
}) {
  return (
    <div className={styles.checkout} data-ny-checkout>
      {url ? (
        <PillLink href={url} variant={variant} dot className="eu-btn--block" target="_blank" rel="noopener noreferrer" {...tracking}>
          {label}
        </PillLink>
      ) : (
        <span className={`${styles.pending} ${variant === 'cream' ? styles.pendingOnDark : ''}`} data-placeholder="checkout-link">
          Checkout link pending
          <small>Placeholder</small>
        </span>
      )}
    </div>
  );
}

/**
 * The deadline, as a moment of its own. Far out it is plain words ("54 days
 * left"); in the last 48 hours it is a running countdown. Both are the real
 * time to the offer's end, and nothing else on the page counts down.
 */
export function Deadline({
  label,
  phase,
  days,
  endsAt,
  shiftMs,
  until,
  children,
}: {
  /** "Available until 31 January" */
  label: string;
  phase: Phase;
  days: number;
  endsAt: number;
  shiftMs: number;
  /** For screen readers: "until the Seven closes" */
  until: string;
  /** A line under the time, if the page has one */
  children?: ReactNode;
}) {
  return (
    <section className={styles.deadline}>
      <h2 className={`eu-cap ${styles.deadlineLabel}`}>{label}</h2>
      <div className={styles.deadlineTime}>
        {phase === 'final' ? (
          <Countdown endsAt={endsAt} shiftMs={shiftMs} until={until} />
        ) : (
          <p className={styles.deadlineWords}>{days} days left</p>
        )}
      </div>
      {children}
    </section>
  );
}

/**
 * When the phone's sticky bar shows: once the hero's own button has scrolled
 * off the top of the screen, and only while no checkout button of the page
 * itself is on screen (or about to be: the bar is on its way out before a
 * card's button arrives, so it never covers one).
 */
export function useStickyBar(heroButton: RefObject<HTMLElement | null>, live: boolean): boolean {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const button = heroButton.current;
    if (!live || !button) return;

    let pastHero = false;
    const onScreen = new Set<Element>();
    const update = () => setShow(pastHero && onScreen.size === 0);

    const heroObserver = new IntersectionObserver(([entry]) => {
      pastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      update();
    });
    heroObserver.observe(button);

    // The bar and its gap are about 90px tall: a button counts as on screen
    // from a little further down than that
    const checkoutObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? onScreen.add(entry.target) : onScreen.delete(entry.target)));
        update();
      },
      { rootMargin: '0px 0px 120px 0px' }
    );
    document.querySelectorAll('[data-ny-checkout]').forEach((checkout) => checkoutObserver.observe(checkout));

    return () => {
      heroObserver.disconnect();
      checkoutObserver.disconnect();
    };
  }, [heroButton, live]);

  return show;
}

/**
 * The phone's sticky bar. Off screen and `visibility: hidden` until it shows,
 * so it holds no focus and covers nothing while it is away. `data-bookbar`
 * lets the footer keep its last line clear of it (components/Footer.module.css).
 */
export function StickyBar({ show, tone, children }: { show: boolean; tone: AuraTone; children: ReactNode }) {
  return (
    <div className={`${styles.bar} ${show ? styles.barShow : ''}`} data-tone={tone} data-bookbar>
      {children}
    </div>
  );
}

/** A checkout link on the sticky bar, or a small marked placeholder while its link is missing */
export function BarCheckout({
  url,
  tracking,
  children,
  ariaLabel,
}: {
  url: string | null;
  tracking: Tracking;
  children: ReactNode;
  ariaLabel?: string;
}) {
  if (!url) {
    return (
      <span className={styles.barPending} data-placeholder="checkout-link">
        Link pending
      </span>
    );
  }
  return (
    <a className={styles.barGo} href={url} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} {...tracking}>
      {children}
    </a>
  );
}

/** After the end time: one plain statement and one way on. No checkout buttons. */
export function Closed({ tone, eyebrow, children }: { tone: AuraTone; eyebrow: string; children: ReactNode }) {
  return (
    <div className={`${styles.root} ${tone === 'night' ? 'eu-on-dark' : ''}`} data-tone={tone} data-ny-night={tone === 'night' ? '' : undefined}>
      <section className={styles.closed}>
        <p className={`eu-cap ${styles.eyebrow}`}>{eyebrow}</p>
        <h1 className={styles.closedTitle}>{children}</h1>
        <div className={styles.closedCta}>
          <PillLink href="/offers" variant={tone === 'night' ? 'cream' : 'ink'} dot stretchMobile>
            See current offers
          </PillLink>
        </div>
      </section>
    </div>
  );
}
