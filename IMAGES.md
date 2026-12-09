# Image slots

Every image on the site is a **slot**: a file in `src/assets/placeholders/` named `<slot>.<ext>`.

**To swap in a real photo, add a file with the same base name** (e.g. `hero.jpg` next to `hero.svg`). A raster file (`jpg`, `jpeg`, `png`, `webp`, `avif`) automatically wins over the generated `.svg`, the `PLACEHOLDER` badge for that slot disappears, and Astro generates responsive, lazy-loaded sizes at build time. You can delete the old `.svg` afterwards. No code changes needed.

The generated placeholders are plain tiles that say PLACEHOLDER, the slot name, the size, and what photo belongs there. Regenerate them any time with `node scripts/generate-placeholders.mjs` (edit the descriptions in that file).

## Brand look (taken from the salon's hiring flyer and interior photos)
Black walls and chairs, white fixtures, metallic gold, cream, plus a rose/berry floral wallpaper accent and a pink velvet chair. The site uses black + gold + cream, with gold brush-script accents. **Ask the owner for the original, full-resolution files** of the storefront and the three interior shots used on the flyer (do not crop them out of the flyer, they will be low quality) and for the **vector logo** (the header/footer wordmark in `src/components/Logo.astro` is only a text approximation). Good first picks: storefront for `about`, the long interior shot for `hero`, the pink chair / wallpaper corner for `join-team`.

> Privacy: only use photos you have the right to publish, and get written permission from any identifiable client or stylist.

| Slot (file name) | Used on | Recommended size | Subject |
|---|---|---|---|
| `hero` | Home hero (full-bleed, darkened overlay) | 2400×1600, landscape | Bright, airy salon interior or a styled-hair beauty shot. Keep the left side calm: headline sits there. |
| `intro` | Home intro | 1200×1500 (4:5) | Salon detail: chair, products, window light |
| `about` | About page | 1200×1500 (4:5) | Team or storefront in Sunset Commons |
| `bridal-banner` | Home banner, Bridal page hero | 2000×1333, landscape | Bridal updo or wedding-day moment (loose, soft focus works well under the overlay) |
| `join-team` | Join Our Team hero | 1600×1067 | Empty styling station, a clean chair ready to go |
| `contact` | (reserved) | 1600×1067 | Storefront or entrance |
| `service-hair` | Services, Home | 1200×1500 (4:5) | Cut and style result |
| `service-color` | Services, Home | 1200×1500 (4:5) | Balayage / highlights result |
| `service-bridal` | Services, Bridal | 1200×1500 (4:5) | Bridal hair detail |
| `service-nails` | Services | 1200×1500 (4:5) | Manicure / gel polish |
| `service-waxing` | Services | 1200×1500 (4:5) | Calm treatment-room detail (no people required) |
| `stylist-cheyenne` | Stylists, Home, bio page | 1200×1500 (4:5) | Portrait of Cheyenne (with her permission) |
| `stylist-tracy` | same | 1200×1500 (4:5) | Portrait of Tracy |
| `stylist-maryann` | same | 1200×1500 (4:5) | Portrait of Maryann |
| `stylist-lauren` | same | 1200×1500 (4:5) | Portrait of Lauren |
| `gallery-01` … `gallery-12` | Gallery | ~1200 px on the long edge; any ratio (masonry keeps it) | Work photos. Category is set per image in `src/content/gallery/gallery.json` (Cut, Color, Bridal, Nails). |
| `public/og-default.png` | Social sharing (Open Graph / Twitter) | 1200×630 PNG | Replace with a branded photo or run `node scripts/generate-brand-assets.mjs` |
| `public/favicon.svg`, `public/apple-touch-icon.png` | Browser tab / iOS | SVG, 180×180 PNG | Logo mark |

## Adding a gallery photo
1. Add `gallery-13.jpg` to `src/assets/placeholders/`.
2. Add an entry to `src/content/gallery/gallery.json`: `{ "image": "gallery-13", "alt": "Describe the photo", "category": "Color", "placeholder": false }`.

## Alt text
Write alt text that describes the photo for someone who cannot see it. Decorative backgrounds (hero, banner) use empty alt on purpose.
