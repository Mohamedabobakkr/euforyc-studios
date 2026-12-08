/**
 * The aura artwork, prepared for a share picture (the two opengraph-image.tsx
 * files). Server only: it reads the file and uses sharp, as the site's image
 * tool does.
 *
 * A share picture is a PNG, and film grain is what makes a PNG heavy: the
 * full-size artwork gives a card of over 1 MB, more than some messaging apps
 * will show. Shrunk to an eighth of the card's size the grain averages away
 * and only the ribbon is left; the card's renderer scales that back up,
 * smooth, and the card comes out at about a third of the weight.
 */
import { join } from 'node:path';
import sharp from 'sharp';

/** `file` is a path under public/, for example "new-year/aura-day.jpg". Returns a data URL. */
export async function auraForCard(file: string, width: number, height: number): Promise<string> {
  const small = await sharp(join(process.cwd(), 'public', file))
    // Stretched to the card's shape, as the artwork is to the page's hero
    .resize(Math.round(width / 8), Math.round(height / 8), { fit: 'fill' })
    .jpeg({ quality: 92 })
    .toBuffer();
  return `data:image/jpeg;base64,${small.toString('base64')}`;
}
