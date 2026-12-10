import type { ReactNode } from 'react';

import PillLink from '@/components/euforyc/PillLink';
import FooterSwap from './FooterSwap';
import { CHECKOUT_LABEL } from './labels';
import { SEVEN_CHECKOUT_URL, SEVEN_PATH, sevenTracking } from './seven';

/**
 * The footer's button on /seven: the Seven's checkout, the same as the page's
 * own (Momence, a new tab, the same tracking). `data-ny-checkout` lets the
 * phone's sticky bar step aside while it is on screen, as it does for the
 * page's buttons (parts.tsx, useStickyBar). Until the checkout link is in,
 * the footer keeps its usual button.
 */
export default function SevenFooterCta({ usual }: { usual: ReactNode }) {
  if (!SEVEN_CHECKOUT_URL) return usual;
  return (
    <FooterSwap offer="seven" usual={usual}>
      <PillLink
        href={SEVEN_CHECKOUT_URL}
        variant="cream"
        dot
        stretchMobile
        target="_blank"
        rel="noopener noreferrer"
        data-ny-checkout=""
        {...sevenTracking(SEVEN_PATH)}
      >
        {CHECKOUT_LABEL}
      </PillLink>
    </FooterSwap>
  );
}
