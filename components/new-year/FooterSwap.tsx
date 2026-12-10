import type { ReactNode } from 'react';

import styles from './footer-cta.module.css';

/**
 * The footer's two buttons on a New Year page: `children` is the page's own,
 * `usual` the footer's "Book a class". CSS shows one (footer-cta.module.css).
 */
export default function FooterSwap({
  offer,
  usual,
  children,
}: {
  offer: 'seven' | 'reset';
  usual: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <span className={styles.offer} data-for={offer}>
        {children}
      </span>
      <span className={styles.usual} data-for={offer}>
        {usual}
      </span>
    </>
  );
}
