/**
 * The picture shown when /reset is shared (WhatsApp, Instagram, iMessage).
 * Drawn once at build time from the page's own artwork: the night aura
 * (public/new-year/aura-night.jpg) with the studio's wordmark
 * (public/logo.png) and the programme set in the two corners its ribbon
 * leaves free. Brand colours only.
 *
 * The wordmark is the only serif here: the image renderer has no Playfair
 * Display to set a headline in, so the words are plain, as on /flash's share
 * picture.
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

import { auraForCard } from '@/components/new-year/og-art';
import { RESET_NAME, RESET_PLACES, RESET_START_DAY } from '@/components/new-year/reset';

export const alt = `${RESET_NAME}. Not a resolution. A reset. Six weeks, ${RESET_PLACES} women, one start date: ${RESET_START_DAY}.`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Brand tokens (app/globals.css)
const INK = '#1a260e';
const CREAM = '#fffcf2';

// The wordmark file is 625 x 313 with empty space above and below the
// lettering. Drawn 320 wide, the lettering sits between 53 and 119 down.
const LOGO_WIDTH = 320;
const LOGO_HEIGHT = Math.round((LOGO_WIDTH * 313) / 625);
const LOGO_TOP = 53;
const LOGO_VISIBLE = 66;

export default async function Image() {
  const [artSrc, logo] = await Promise.all([
    auraForCard('new-year/aura-night.jpg', size.width, size.height),
    readFile(join(process.cwd(), 'public/logo.png')),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  return new ImageResponse(
    (
      <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', backgroundColor: INK, color: CREAM }}>
        {/* The artwork, stretched to the card as it is to the page's hero: the ribbon runs from the upper left to the lower right */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={artSrc} alt="" width={size.width} height={size.height} style={{ position: 'absolute', top: 0, left: 0 }} />
        <div
          style={{ position: 'absolute', top: 44, right: 60, display: 'flex', width: LOGO_WIDTH, height: LOGO_VISIBLE, overflow: 'hidden' }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="" width={LOGO_WIDTH} height={LOGO_HEIGHT} style={{ marginTop: -LOGO_TOP }} />
        </div>
        <div style={{ position: 'absolute', left: 64, bottom: 36, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 22, letterSpacing: 6, color: 'rgba(255, 252, 242, 0.8)' }}>
            {RESET_NAME.toUpperCase()}
          </div>
          <div style={{ display: 'flex', marginTop: 8, fontSize: 54, letterSpacing: -1 }}>Not a resolution. A reset.</div>
          <div style={{ display: 'flex', marginTop: 6, fontSize: 25, color: 'rgba(255, 252, 242, 0.8)' }}>
            {`Six weeks. ${RESET_PLACES} women. Starts ${RESET_START_DAY}.`}
          </div>
        </div>
      </div>
    ),
    size
  );
}
