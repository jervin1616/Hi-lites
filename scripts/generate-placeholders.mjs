// Generates plain, clearly-labelled SVG placeholders into src/assets/placeholders.
// Run: node scripts/generate-placeholders.mjs
// Real photos: drop a file with the SAME BASE NAME (e.g. hero.jpg) next to the .svg. Raster beats SVG automatically.
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../src/assets/placeholders/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const LIGHT = { bg: '#e4dccb', fg: '#5c5046', line: '#c9bda4' };
const DARK = { bg: '#2a2623', fg: '#f6e4b4', line: '#5a5047' };

// [name, width, height, dark?, label position, "what photo goes here"]
const slots = [
  ['hero', 1920, 1280, true, 'top-right', 'Wide shot of the salon interior or storefront. Keep the left side calm for the headline.'],
  ['intro', 960, 1200, false, 'center', 'Salon detail: a styling chair, products, or window light.'],
  ['about', 960, 1200, false, 'center', 'The team together, or the storefront at Sunset Commons.'],
  ['bridal-banner', 1600, 1067, true, 'top-right', 'Bridal updo or a wedding-day moment. Soft focus works well.'],
  ['join-team', 1600, 1067, false, 'center', 'An empty styling station, clean and ready for a new stylist.'],
  ['contact', 1600, 1067, false, 'center', 'The storefront or entrance.'],
  ['service-hair', 960, 1200, false, 'center', 'A finished cut and style.'],
  ['service-color', 960, 1200, false, 'center', 'A balayage or highlights result.'],
  ['service-bridal', 960, 1200, false, 'center', 'Bridal hair detail, such as an updo.'],
  ['service-nails', 960, 1200, false, 'center', 'A manicure or gel polish close-up.'],
  ['service-waxing', 960, 1200, false, 'center', 'A calm treatment room detail. No people needed.'],
  ['stylist-cheyenne', 960, 1200, false, 'center', 'Portrait of Cheyenne (with her permission).'],
  ['stylist-tracy', 960, 1200, false, 'center', 'Portrait of Tracy (with her permission).'],
  ['stylist-maryann', 960, 1200, false, 'center', 'Portrait of Maryann (with her permission).'],
  ['stylist-lauren', 960, 1200, false, 'center', 'Portrait of Lauren (with her permission).'],
  ['gallery-01', 900, 1125, false, 'center', 'Cut. A finished haircut.'],
  ['gallery-02', 1200, 800, false, 'center', 'Color. Balayage or highlights.'],
  ['gallery-03', 900, 900, false, 'center', 'Bridal. Wedding hair.'],
  ['gallery-04', 900, 1200, false, 'center', 'Nails. A manicure.'],
  ['gallery-05', 1200, 800, false, 'center', 'Color. A before and after, or a result.'],
  ['gallery-06', 900, 900, false, 'center', 'Cut. Cut and style.'],
  ['gallery-07', 900, 1125, false, 'center', 'Bridal. A wedding-party style.'],
  ['gallery-08', 1200, 800, false, 'center', 'Nails. Gel polish.'],
  ['gallery-09', 900, 1200, false, 'center', 'Color. Highlights.'],
  ['gallery-10', 900, 900, false, 'center', "Cut. A men's cut."],
  ['gallery-11', 900, 1125, false, 'center', 'Bridal. An updo.'],
  ['gallery-12', 1200, 800, false, 'center', 'Nails. A pedicure.'],
];

// Wrap a sentence into lines of roughly `max` characters.
function wrap(text, max) {
  const out = []; let line = '';
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > max) { out.push(line); line = word; } else line = (line + ' ' + word).trim();
  }
  if (line) out.push(line);
  return out;
}
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

for (const [name, w, h, dark = false, pos = 'center', desc = ''] of slots) {
  const c = dark ? DARK : LIGHT;
  // Full-bleed backgrounds (hero/banner) get a smaller label in the right half so it clears the headline and survives cropping.
  const bg = pos === 'top-right';
  const big = Math.round(Math.min(w, h) * (bg ? 0.05 : 0.085));
  const small = Math.round(Math.min(w, h) * (bg ? 0.022 : 0.035));
  const cx = bg ? w * 0.78 : w / 2;
  const cy = bg ? h * 0.4 : h / 2;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">` +
    `<rect width="${w}" height="${h}" fill="${c.bg}"/>` +
    `<rect x="${w * 0.03}" y="${h * 0.03}" width="${w * 0.94}" height="${h * 0.94}" fill="none" stroke="${c.line}" stroke-width="${Math.max(2, w * 0.003)}" stroke-dasharray="${w * 0.02} ${w * 0.015}"/>` +
    `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${big}" letter-spacing="${big * 0.18}" fill="${c.fg}">PLACEHOLDER</text>` +
    `<text x="${cx}" y="${cy + big * 1.1}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${small}" letter-spacing="${small * 0.12}" fill="${c.fg}" opacity=".75">${name} · ${w}×${h}</text>` +
    wrap(desc, Math.round(((bg ? w * 0.36 : w * 0.8)) / (small * 0.55)))
      .map((l, i) => `<text x="${cx}" y="${cy + big * 2.3 + i * small * 1.5}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${Math.round(small * 1.15)}" fill="${c.fg}">${esc(l)}</text>`)
      .join('') +
    `</svg>\n`;
  writeFileSync(new URL(`${name}.svg`, OUT), svg);
}
console.log(`wrote ${slots.length} placeholders`);
