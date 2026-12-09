// Renders public/og-default.png (1200x630) and public/apple-touch-icon.png (180x180).
// Requires Playwright (preinstalled in the dev container): node scripts/generate-brand-assets.mjs
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright')); }
import { readFileSync } from 'node:fs';

const font = (f) => readFileSync(new URL(`../node_modules/${f}`, import.meta.url)).toString('base64');
const serif = font('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2');
const serifIt = font('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2');
const sans = font('@fontsource-variable/jost/files/jost-latin-wght-normal.woff2');
const faces = `
@font-face{font-family:S;src:url(data:font/woff2;base64,${serif})}
@font-face{font-family:S;font-style:italic;src:url(data:font/woff2;base64,${serifIt})}
@font-face{font-family:J;font-weight:100 900;src:url(data:font/woff2;base64,${sans})}`;

const og = `<style>${faces}*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#EFE6D6;position:relative;overflow:hidden;font-family:J}
svg{position:absolute;inset:0}.c{position:absolute;left:84px;top:150px;color:#22201D}
.e{font-size:22px;letter-spacing:.24em;text-transform:uppercase;color:#3F6D64;font-weight:500}
h1{font-family:S;font-weight:500;font-size:150px;line-height:.95;margin-top:18px}h1 i{color:#3F6D64}
p{font-size:34px;margin-top:26px;color:#5C5046}</style>
<svg width="1200" height="630" viewBox="0 0 1200 630"><path d="M0 520 Q150 470 300 520 T600 520 T900 520 T1200 520 V630 H0Z" fill="#CDB896" opacity=".5"/><path d="M0 560 Q150 515 300 560 T600 560 T900 560 T1200 560 V630 H0Z" fill="#9FBFB5" opacity=".8"/><path d="M0 600 Q150 560 300 600 T600 600 T900 600 T1200 600 V630 H0Z" fill="#3F6D64"/><circle cx="980" cy="190" r="110" fill="#E2D4BC"/></svg>
<div class="c"><div class="e">Ocean Isle Beach, NC · Since 2011</div><h1>Hi-Lites <i>Salon</i></h1><p>Color · Cuts · Bridal · (910) 579-2899</p></div>`;

const icon = `<style>${faces}*{margin:0}body{width:180px;height:180px;background:#22201D;display:grid;place-items:center}
span{font-family:S;font-style:italic;font-size:130px;color:#FAF6EE;line-height:1}</style><span>H</span>`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(og); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'public/og-default.png' });
await p.setViewportSize({ width: 180, height: 180 });
await p.setContent(icon); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'public/apple-touch-icon.png' });
await b.close();
console.log('ok');
