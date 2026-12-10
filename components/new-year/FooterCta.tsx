'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

import PillLink from '@/components/euforyc/PillLink';
import FooterSwap from './FooterSwap';
import { RESET_CHOOSE_LABEL } from './labels';
import { RESET_OPTIONS_ID, RESET_PATH, SEVEN_PATH } from './paths';

// The Seven's checkout reads seven.ts, and seven.ts the site's whole class
// list: a chunk of its own, fetched on /seven only
const SevenFooterCta = dynamic(() => import('./SevenFooterCta'));

/**
 * The button at the top of the site's footer (components/Footer.tsx), which
 * is `children`: "Book a class". On every page but two it is left exactly as
 * it is. On the New Year pages it leads where the page does, while the offer
 * is live:
 *   /seven   the Seven's checkout, "Get offer now"
 *   /reset   "Choose your Reset", to the two options on the page
 */
export default function NewYearFooterCta({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (pathname === SEVEN_PATH) return <SevenFooterCta usual={children} />;

  if (pathname === RESET_PATH) {
    return (
      <FooterSwap offer="reset" usual={children}>
        <PillLink href={`#${RESET_OPTIONS_ID}`} variant="cream" dot stretchMobile>
          {RESET_CHOOSE_LABEL}
        </PillLink>
      </FooterSwap>
    );
  }

  return children;
}
