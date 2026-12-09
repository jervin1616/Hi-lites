// Generates abstract, people-free SVG placeholders into src/assets/placeholders.
// Run: node scripts/generate-placeholders.mjs
// Real photos: drop a file with the SAME BASE NAME (e.g. hero.jpg) next to the .svg. Raster beats SVG automatically.
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../src/assets/placeholders/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const palettes = {
  sand: ['#F4ECDD', '#E6D8BF', '#CDB896', '#A88F6E', '#6E5B47'],
  glass: ['#E8F0EC', '#C7DAD3', '#9FBFB5', '#6E9A8F', '#3F6D64'],
  taupe: ['#EFE7DF', '#D9CCBF', '#B8A593', '#8C7B6B', '#5C5046'],
  champagne: ['#FAF3E3', '#EFDDB8', '#DFC48B', '#BFA066', '#8A6F3F'],
  ink: ['#4A4741', '#38362F', '#2B2925', '#22201D', '#171614'],
  dusk: ['#F1E4DA', '#E3C9BA', '#C9A596', '#9A7B70', '#5E463F'],
};

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function wave(w, y, amp, freq, phase, fill, h) {
  const pts = [];
  for (let x = 0; x <= w; x += w / 48) {
    pts.push(`${x.toFixed(1)},${(y + Math.sin((x / w) * Math.PI * 2 * freq + phase) * amp).toFixed(1)}`);
  }
  return `<path d="M0,${h} L${pts.join(' L')} L${w},${h} Z" fill="${fill}"/>`;
}

const motifs = {
  waves(w, h, p) {
    let s = `<rect width="${w}" height="${h}" fill="${p[0]}"/>`;
    s += `<circle cx="${w * 0.7}" cy="${h * 0.34}" r="${Math.min(w, h) * 0.14}" fill="${p[1]}"/>`;
    for (let i = 0; i < 5; i++) {
      s += wave(w, h * (0.5 + i * 0.1), h * 0.025, 1.4 + i * 0.35, rnd() * 6, p[Math.min(i + 1, 4)], h);
    }
    return s;
  },
  dunes(w, h, p) {
    let s = `<rect width="${w}" height="${h}" fill="${p[0]}"/>`;
    s += `<circle cx="${w * 0.3}" cy="${h * 0.3}" r="${Math.min(w, h) * 0.1}" fill="${p[1]}"/>`;
    for (let i = 0; i < 4; i++) {
      s += wave(w, h * (0.52 + i * 0.12), h * 0.05, 0.7 + i * 0.2, rnd() * 6, p[i + 1], h);
    }
    return s;
  },
  arches(w, h, p) {
    let s = `<rect width="${w}" height="${h}" fill="${p[0]}"/>`;
    const n = 3, aw = w / (n + 1), gap = aw / (n + 1);
    for (let i = 0; i < n; i++) {
      const x = gap + i * (aw + gap), top = h * (0.2 + i * 0.05);
      s += `<path d="M${x},${h} V${top + aw / 2} A${aw / 2},${aw / 2} 0 0 1 ${x + aw},${top + aw / 2} V${h} Z" fill="${p[i + 1]}"/>`;
    }
    return s;
  },
  shell(w, h, p) {
    const cx = w / 2, cy = h * 0.62, r = Math.min(w, h) * 0.42;
    let s = `<rect width="${w}" height="${h}" fill="${p[0]}"/>`;
    for (let i = 0; i < 7; i++) {
      const a = Math.PI + (i / 6) * Math.PI;
      s += `<path d="M${cx},${cy} L${cx + Math.cos(a) * r},${cy + Math.sin(a) * r} A${r},${r} 0 0 1 ${cx + Math.cos(a + Math.PI / 6) * r},${cy + Math.sin(a + Math.PI / 6) * r} Z" fill="${p[1 + (i % 3)]}" opacity="${0.55 + (i % 2) * 0.35}"/>`;
    }
    s += `<rect x="${cx - r * 0.18}" y="${cy}" width="${r * 0.36}" height="${r * 0.25}" rx="${r * 0.1}" fill="${p[4]}" opacity=".8"/>`;
    return s;
  },
  leaves(w, h, p) {
    let s = `<rect width="${w}" height="${h}" fill="${p[0]}"/>`;
    for (let i = 0; i < 9; i++) {
      const x = w * (0.1 + rnd() * 0.8), y = h * (0.15 + rnd() * 0.7), r = Math.min(w, h) * (0.12 + rnd() * 0.14), a = rnd() * 180;
      s += `<path transform="rotate(${a} ${x} ${y})" d="M${x},${y - r} C${x + r * 0.6},${y - r * 0.3} ${x + r * 0.6},${y + r * 0.3} ${x},${y + r} C${x - r * 0.6},${y + r * 0.3} ${x - r * 0.6},${y - r * 0.3} ${x},${y - r} Z" fill="${p[1 + (i % 4)]}" opacity="${0.5 + rnd() * 0.4}"/>`;
    }
    return s;
  },
  circles(w, h, p) {
    let s = `<rect width="${w}" height="${h}" fill="${p[0]}"/>`;
    for (let i = 0; i < 4; i++) {
      s += `<circle cx="${w * (0.25 + i * 0.17)}" cy="${h * (0.4 + (i % 2) * 0.18)}" r="${Math.min(w, h) * (0.22 - i * 0.02)}" fill="${p[1 + i]}" opacity=".72"/>`;
    }
    return s;
  },
};

// [name, width, height, motif, palette]
const slots = [
  ['hero', 1920, 1280, 'waves', 'sand'],
  ['intro', 960, 1200, 'arches', 'taupe'],
  ['about', 960, 1200, 'dunes', 'champagne'],
  ['bridal-banner', 1600, 1067, 'shell', 'dusk'],
  ['join-team', 1600, 1067, 'circles', 'glass'],
  ['contact', 1600, 1067, 'waves', 'glass'],
  ['service-hair', 960, 1200, 'dunes', 'sand'],
  ['service-color', 960, 1200, 'circles', 'dusk'],
  ['service-bridal', 960, 1200, 'shell', 'champagne'],
  ['service-nails', 960, 1200, 'leaves', 'taupe'],
  ['service-waxing', 960, 1200, 'arches', 'glass'],
  ['stylist-cheyenne', 960, 1200, 'waves', 'dusk'],
  ['stylist-tracy', 960, 1200, 'arches', 'sand'],
  ['stylist-maryann', 960, 1200, 'shell', 'champagne'],
  ['stylist-lauren', 960, 1200, 'leaves', 'glass'],
  ['gallery-01', 900, 1125, 'dunes', 'sand'],
  ['gallery-02', 1200, 800, 'waves', 'glass'],
  ['gallery-03', 900, 900, 'circles', 'dusk'],
  ['gallery-04', 900, 1200, 'shell', 'champagne'],
  ['gallery-05', 1200, 800, 'arches', 'taupe'],
  ['gallery-06', 900, 900, 'leaves', 'glass'],
  ['gallery-07', 900, 1125, 'waves', 'dusk'],
  ['gallery-08', 1200, 800, 'dunes', 'champagne'],
  ['gallery-09', 900, 1200, 'circles', 'sand'],
  ['gallery-10', 900, 900, 'arches', 'dusk'],
  ['gallery-11', 900, 1125, 'leaves', 'taupe'],
  ['gallery-12', 1200, 800, 'shell', 'glass'],
];

for (const [name, w, h, motif, pal] of slots) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">${motifs[motif](w, h, palettes[pal])}</svg>\n`;
  writeFileSync(new URL(`${name}.svg`, OUT), svg);
}
console.log(`wrote ${slots.length} placeholders`);
console.log(JSON.stringify(slots.map(([n, w, h]) => ({ n, w, h }))));
