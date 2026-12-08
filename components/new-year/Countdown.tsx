'use client';

import { useEffect, useRef, useState } from 'react';

import styles from './new-year.module.css';
import { useSecondsLeft } from './useOfferClock';

const two = (value: number) => String(value).padStart(2, '0');
const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

// "5 hours 12 minutes", "9 minutes", "30 seconds"
function inWords(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) return minutes > 0 ? `${plural(hours, 'hour')} ${plural(minutes, 'minute')}` : plural(hours, 'hour');
  if (minutes > 0) return plural(minutes, 'minute');
  return plural(seconds, 'second');
}

// How often a screen reader is told the time: every half hour, then every
// five minutes in the last hour, every minute in the last ten, and at 30 and
// 10 seconds
function worthSaying(seconds: number): boolean {
  if (seconds > 3600) return seconds % 1800 === 0;
  if (seconds > 600) return seconds % 300 === 0;
  if (seconds > 60) return seconds % 60 === 0;
  return seconds === 60 || seconds === 30 || seconds === 10;
}

const UNITS = ['hours', 'minutes', 'seconds'];

/**
 * The countdown of an offer's last 48 hours: hours, minutes and seconds to
 * its real end time, by the visitor's own clock. Set in Playfair Display,
 * each figure in a cell of its own width (Playfair's figures are not all as
 * wide as each other), so the time never moves as it ticks. Until the page
 * is running the cells hold dashes: the page's HTML is built ahead of time
 * and cannot know the seconds.
 */
export default function Countdown({
  endsAt,
  shiftMs,
  until,
}: {
  endsAt: number;
  shiftMs: number;
  /** For screen readers: "until the Seven closes" */
  until: string;
}) {
  const left = useSecondsLeft(endsAt, shiftMs);
  const figures =
    left === null ? null : two(Math.min(99, Math.floor(left / 3600))) + two(Math.floor((left % 3600) / 60)) + two(left % 60);

  // The polite, throttled sentence for screen readers
  const [spoken, setSpoken] = useState('');
  const hasSpoken = useRef(false);
  useEffect(() => {
    if (left === null || left <= 0) return;
    if (hasSpoken.current && !worthSaying(left)) return;
    hasSpoken.current = true;
    setSpoken(`${inWords(left)} ${until}.`);
  }, [left, until]);

  return (
    <div className={styles.count}>
      <div role="timer" aria-label={`Time ${until}`}>
        <span className={styles.countDigits} aria-hidden="true">
          {UNITS.map((unit, index) => (
            <span key={unit} className={styles.countGroup}>
              {index > 0 && <span className={styles.countColon}>:</span>}
              <span className={styles.countPair}>
                <span className={styles.countPairDigits}>
                  {[0, 1].map((place) => (
                    <span key={place} className={styles.countDigit}>
                      {figures ? figures.charAt(index * 2 + place) : '-'}
                    </span>
                  ))}
                </span>
                <span className={styles.countUnit}>{unit}</span>
              </span>
            </span>
          ))}
        </span>
      </div>
      <p className="eu-sr-only" aria-live="polite">
        {spoken}
      </p>
    </div>
  );
}
