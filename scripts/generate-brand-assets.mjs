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
const script = font('@fontsource/kaushan-script/files/kaushan-script-latin-400-normal.woff2');
const sans = font('@fontsource-variable/jost/files/jost-latin-wght-normal.woff2');
const faces = `
@font-face{font-family:S;src:url(data:font/woff2;base64,${serif})}
@font-face{font-family:S;font-style:italic;src:url(data:font/woff2;base64,${serifIt})}
@font-face{font-family:K;src:url(data:font/woff2;base64,${script})}
@font-face{font-family:J;font-weight:100 900;src:url(data:font/woff2;base64,${sans})}`;

const og = `<style>${faces}*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#151413;position:relative;overflow:hidden;font-family:J;color:#F7F2E9}
.c{position:absolute;left:0;right:0;top:92px;text-align:center}
.k{font-family:K;font-size:176px;line-height:1}
.s{font-family:S;font-size:66px;letter-spacing:.5em;text-transform:uppercase;color:#E3C37E;margin-top:-6px;padding-left:.5em}
.t{font-size:30px;margin-top:38px;color:#D8CFC0}
.b{position:absolute;left:0;right:0;bottom:0;height:78px;background:#C9A24B;color:#151413;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:600;letter-spacing:.08em}
.line{position:absolute;left:60px;right:60px;top:40px;bottom:40px;border:1px solid rgba(201,162,75,.55)}</style>
<div class="line"></div><div class="c"><div class="k">Hi-Lites</div><div class="s">Salon</div><div class="t">Color · Cuts · Bridal · Ocean Isle Beach, NC</div></div><div class="b">CALL (910) 579-2899</div>`;

const icon = `<style>${faces}*{margin:0}body{width:180px;height:180px;background:#151413;display:grid;place-items:center}
span{font-family:K;font-size:118px;color:#E3C37E;line-height:1;margin-top:-6px}</style><span>H</span>`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(og); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'public/og-default.png' });
await p.setViewportSize({ width: 180, height: 180 });
await p.setContent(icon); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'public/apple-touch-icon.png' });
await b.close();
console.log('ok');
