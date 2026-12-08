/**
 * The picture shown when /seven is shared (WhatsApp, Instagram, iMessage).
 * Drawn once at build time from the page's own artwork: the day aura
 * (public/new-year/aura-day.jpg) with the offer set in the two corners its
 * ribbon leaves free. Brand colours only.
 *
 * The image renderer has no Playfair Display to set a headline in, so the
 * words are plain, as on /flash's share picture.
 */
import { ImageResponse } from 'next/og';

import { auraForCard } from '@/components/new-year/og-art';
import { SEVEN_CLASSES, SEVEN_END_DAY, SEVEN_NAME, SEVEN_PRICE, SEVEN_VALID_DAYS } from '@/components/new-year/seven';

export const alt = `${SEVEN_NAME}: ${SEVEN_CLASSES} classes for £${SEVEN_PRICE} at Euforyc Studios. Available until ${SEVEN_END_DAY}.`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Brand tokens (app/globals.css)
const INK = '#1a260e';
const CREAM = '#fffcf2';
const SAGE = '#3d4a33';

export default async function Image() {
  const artSrc = await auraForCard('new-year/aura-day.jpg', size.width, size.height);

  return new ImageResponse(
    (
      <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', backgroundColor: CREAM, color: INK }}>
        {/* The artwork, stretched to the card as it is to the page's hero: the ribbon runs from the upper left to the lower right */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={artSrc} alt="" width={size.width} height={size.height} style={{ position: 'absolute', top: 0, left: 0 }} />
        <div style={{ position: 'absolute', top: 56, right: 64, display: 'flex', fontSize: 22, letterSpacing: 6 }}>
          EUFORYC STUDIOS
        </div>
        <div style={{ position: 'absolute', left: 64, bottom: 40, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 22, letterSpacing: 6, color: SAGE }}>{SEVEN_NAME.toUpperCase()}</div>
          <div style={{ display: 'flex', marginTop: 8, fontSize: 64, letterSpacing: -1 }}>
            {`${SEVEN_CLASSES} classes for £${SEVEN_PRICE}`}
          </div>
          <div style={{ display: 'flex', marginTop: 6, fontSize: 25, color: SAGE }}>
            {`${SEVEN_VALID_DAYS} days from purchase. Available until ${SEVEN_END_DAY}.`}
          </div>
        </div>
      </div>
    ),
    size
  );
}
