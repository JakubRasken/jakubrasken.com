import type { ImageMetadata } from 'astro';
import sharp from 'sharp';

const cache = new Map<string, string>();

function toHex(channel: number): string {
  return Math.max(0, Math.min(255, Math.round(channel)))
    .toString(16)
    .padStart(2, '0');
}

/**
 * Generates an inline CSS background-color + tiny blurred WebP LQIP data URI
 * at build time so large photos never flash as dark empty boxes while loading.
 */
export async function getLqipStyle(image?: ImageMetadata): Promise<string> {
  if (!image) return '';
  const fsPath = (image as ImageMetadata & { fsPath?: string }).fsPath;
  if (!fsPath) return '';

  const cached = cache.get(fsPath);
  if (cached !== undefined) return cached;

  try {
    const pipeline = sharp(fsPath).rotate();
    const [{ dominant }, buffer] = await Promise.all([
      pipeline.clone().stats(),
      pipeline.clone().resize(24, undefined, { withoutEnlargement: true }).blur(1.2).webp({ quality: 45 }).toBuffer(),
    ]);

    const hex = `#${toHex(dominant.r)}${toHex(dominant.g)}${toHex(dominant.b)}`;
    const dataUri = `data:image/webp;base64,${buffer.toString('base64')}`;
    const style = `background-color: ${hex}; background-image: url("${dataUri}"); background-size: cover; background-position: center;`;
    cache.set(fsPath, style);
    return style;
  } catch {
    cache.set(fsPath, '');
    return '';
  }
}
