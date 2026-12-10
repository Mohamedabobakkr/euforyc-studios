import Image from 'next/image';

import LoadWhenNear from '@/components/euforyc/LoadWhenNear';
import type { DeckReview, ReviewScore } from '@/components/home/types';
import styles from './new-year.module.css';

/**
 * "Inside Euforyc", on /seven and /reset: the studio itself, in four of the
 * site's own photos, and what clients say about it on Momence.
 *
 * The reviews are the homepage's: read from Momence on the server by the
 * page's route file and picked by the homepage's own rules
 * (page-helpers.ts, insideReviews). Nothing here is written for the page:
 * if Momence cannot be reached, the reviews are simply left out.
 */

export interface InsideReviews {
  score: ReviewScore | null;
  reviews: DeckReview[];
}

// The rooms and the classes in them, in the site's own words (the alt text
// each photo already has elsewhere on the site). One wide, two side by side,
// one wide.
const PHOTOS = [
  {
    src: '/about-studio.jpg',
    alt: 'The reformer studio at Euforyc Studios',
    wide: true,
  },
  {
    src: '/reformer-new.jpg',
    alt: 'A client in a pike position on a Pilates reformer at Euforyc Studios, a women-only studio in Edgware',
    wide: false,
  },
  {
    src: '/hotpilates-new.jpg',
    alt: 'The infrared-heated studio at Euforyc Studios, with oval mats on a wooden floor, arched mirrors and ceiling-mounted heaters',
    wide: false,
  },
  {
    src: '/about-redlight.jpg',
    alt: 'Three women in protective goggles kneel on red light therapy mats in the red light room at Euforyc Studios',
    wide: true,
  },
];

// The page's one column: 560px at most, less the gutters on a phone
// (--ny-measure and --eu-gutter in new-year.module.css and app/globals.css)
const SIZES_WIDE = '(max-width: 640px) calc(100vw - 40px), 560px';
const SIZES_HALF = '(max-width: 640px) calc(50vw - 23px), 277px';

export default function InsideEuforyc({ id, inside }: { id: string; inside: InsideReviews }) {
  const { score, reviews } = inside;

  return (
    <section className={styles.inside} aria-labelledby={id}>
      <h2 id={id} className={styles.heading}>
        Inside <em>Euforyc.</em>
      </h2>

      <ul className={styles.photos}>
        {PHOTOS.map((photo) => (
          <li key={photo.src} className={`${styles.photo} ${photo.wide ? styles.photoWide : ''}`}>
            {/* Drawn only as the section comes near: on a landing page the browser's own
                lazy loading would fetch them alongside the first screen */}
            <LoadWhenNear>
              <Image src={photo.src} alt={photo.alt} fill sizes={photo.wide ? SIZES_WIDE : SIZES_HALF} />
            </LoadWhenNear>
          </li>
        ))}
      </ul>

      {score && reviews.length > 0 && (
        <div className={styles.voices}>
          <p className={styles.score}>
            <b>{score.average}</b>
            <span>
              <span className="eu-stars" role="img" aria-label={`Average rating ${score.average} out of 5`}>
                ★★★★★
              </span>
              <br />
              {score.count} written reviews on Momence
              {score.allFiveStars ? ' — every single one five stars.' : '.'}
            </span>
          </p>
          <ul className={styles.reviews}>
            {reviews.map((review) => (
              <li key={review.id}>
                <figure>
                  <blockquote>“{review.comment}”</blockquote>
                  <figcaption>
                    {review.name} <i aria-hidden="true">·</i> {review.context}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
