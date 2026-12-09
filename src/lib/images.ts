import type { ImageMetadata } from 'astro';

/**
 * Image slots live in src/assets/placeholders/<slot>.<ext>.
 * To swap in a real photo, add a file with the SAME BASE NAME (e.g. hero.jpg).
 * A raster file always wins over the generated .svg placeholder, and the PLACEHOLDER badge
 * disappears automatically for that slot.
 */
const modules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/placeholders/*.{svg,jpg,jpeg,png,webp,avif}',
  { eager: true },
);

const bySlot = new Map<string, { image: ImageMetadata; placeholder: boolean }>();
for (const [path, mod] of Object.entries(modules)) {
  const file = path.split('/').pop()!;
  const dot = file.lastIndexOf('.');
  const slot = file.slice(0, dot);
  const isSvg = file.slice(dot + 1).toLowerCase() === 'svg';
  const existing = bySlot.get(slot);
  // Prefer raster over svg placeholder.
  if (!existing || (existing.placeholder && !isSvg)) {
    bySlot.set(slot, { image: mod.default, placeholder: isSvg });
  }
}

export function resolveImage(slot: string) {
  const hit = bySlot.get(slot);
  if (!hit) throw new Error(`Image slot "${slot}" not found in src/assets/placeholders. See IMAGES.md.`);
  return hit;
}
