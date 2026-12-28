import type { ImageMetadata } from 'astro';

// Reuse a srcset candidate for large originals. Resampling smaller, flat-color
// PNGs can make their fallback substantially heavier.
export function fallbackWidth(image: ImageMetadata, target: number) {
  return image.width > 1920 ? target : image.width;
}
