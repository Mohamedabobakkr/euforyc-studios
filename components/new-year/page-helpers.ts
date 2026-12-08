/**
 * Two small things the /seven and /reset route files share.
 */

/**
 * The site's metadata helper always names a share image (the studio photo by
 * default). Next only uses a route folder's own opengraph-image.tsx and
 * twitter-image.tsx when the page names none, so the helper's choice is taken
 * out here, as /flash does.
 */
export function withoutImages<Card extends { images?: unknown }>(card: Card | null | undefined) {
  if (!card) return undefined;
  const { images: _helperImage, ...rest } = card;
  return rest;
}

/**
 * A one-line script that runs before the page is drawn. If the page's HTML
 * was built before the end time and the offer has ended since, it marks
 * <html> so CSS can hide the offer straight away, until React swaps in the
 * closed state (new-year.module.css). `shiftMs` is the preview clock shift:
 * 0 in production.
 */
export const hideIfEnded = (attribute: string, endsAt: number, shiftMs: number) =>
  `if(Date.now()+${shiftMs}>=${endsAt})document.documentElement.setAttribute('${attribute}','')`;
