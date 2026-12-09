// Builds print/review-card.pdf + print/review-qr.png (QR -> site.googleReviewsUrl). Run: node scripts/generate-review-card.mjs
import QRCode from 'qrcode';
import { readFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright')); }

const url = readFileSync(new URL('../src/config/site.ts', import.meta.url), 'utf8').match(/googleReviewsUrl: '([^']+)'/)[1];
mkdirSync(new URL('../print/', import.meta.url), { recursive: true });
await QRCode.toFile(new URL('../print/review-qr.png', import.meta.url).pathname, url, { width: 1000, margin: 2, color: { dark: '#22201D', light: '#FFFFFF' } });
const qr = await QRCode.toDataURL(url, { width: 800, margin: 1, color: { dark: '#22201D', light: '#FFFFFF' } });
const f = (p) => readFileSync(new URL(`../node_modules/${p}`, import.meta.url)).toString('base64');
const html = `<style>
@font-face{font-family:S;src:url(data:font/woff2;base64,${f('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2')})}
@font-face{font-family:S;font-style:italic;src:url(data:font/woff2;base64,${f('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2')})}
@font-face{font-family:K;src:url(data:font/woff2;base64,${f('@fontsource/kaushan-script/files/kaushan-script-latin-400-normal.woff2')})}
@font-face{font-family:J;font-weight:100 900;src:url(data:font/woff2;base64,${f('@fontsource-variable/jost/files/jost-latin-wght-normal.woff2')})}
@page{size:5in 7in;margin:0}*{margin:0;box-sizing:border-box}
body{width:5in;height:7in;background:#151413;font-family:J;color:#F7F2E9;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:.5in}
.e{font-family:K;font-size:30pt;color:#F7F2E9}.e2{font-family:S;font-size:12pt;letter-spacing:.5em;text-transform:uppercase;color:#E3C37E;margin-top:-4pt;padding-left:.5em}
h1{font-family:S;font-weight:500;font-size:40pt;line-height:1;margin:.3in 0 .1in}h1 i{font-family:K;font-style:normal;color:#E3C37E;font-size:34pt}
img{width:3in;height:3in;border-radius:14px;margin:.2in 0;background:#fff;padding:6px}
p{font-size:14pt;color:#CFC6B8;line-height:1.35}b{color:#F7F2E9}body{border:2px solid #C9A24B}</style>
<div class="e">Hi-Lites</div><div class="e2">Salon</div><h1>Loved your <i>visit?</i></h1><img src="${qr}"/><p><b>Scan to leave us a review.</b><br>It takes a minute and means a lot.</p>`;
const b = await chromium.launch(); const p = await b.newPage();
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
await p.pdf({ path: new URL('../print/review-card.pdf', import.meta.url).pathname, width: '5in', height: '7in', printBackground: true });
await p.setViewportSize({ width: 480, height: 672 }); await p.screenshot({ path: new URL('../print/review-card-preview.png', import.meta.url).pathname });
await b.close(); console.log('ok', url);
