// Builds print/owner-questionnaire.pdf. Run: node scripts/generate-questionnaire.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright')); }
const f = (p) => readFileSync(new URL(`../node_modules/${p}`, import.meta.url)).toString('base64');

const L = (n = 1) => Array.from({ length: n }, () => '<div class="line"></div>').join('');
const q = (text, lines = 1, hint = '') => `<div class="q"><p>${text}${hint ? ` <span class="hint">${hint}</span>` : ''}</p>${L(lines)}</div>`;
const cb = (text, opts) => `<div class="q"><p>${text}</p><p class="opts">${opts.map((o) => `<span>☐ ${o}</span>`).join('')}</p></div>`;
const sec = (n, title, intro, body) => `<section class="${n === 3 ? 'long' : ''}"><h2><span>${n}</span>${title}</h2>${intro ? `<p class="intro">${intro}</p>` : ''}${body}</section>`;

const stylist = (n) => `<div class="card"><h3>${n}</h3>
<div class="row"><div>${q('Full name (or first name only on the site?)')}</div><div>${q('Title (e.g. Owner, Senior Stylist)')}</div></div>
<div class="row"><div>${q('What is ' + n + ' best known for? (specialties)')}</div><div>${q('Years of experience')}</div></div>
${q('In one sentence, ' + n + "'s approach to hair (philosophy)")}
${q('"Ask me about…" (2–3 topics clients should ask)')}
<p class="opts"><span>☐ OK to show a portrait photo</span><span>☐ Prefer no photo</span><span>☐ I will approve the bio before it goes live</span></p></div>`;

const MARK = 'data:image/png;base64,' + readFileSync(new URL('./assets/rising-tide-mark.png', import.meta.url)).toString('base64');
const CZ = (w) => readFileSync(new URL(`./assets/cinzel-${w}.woff2`, import.meta.url)).toString('base64');
const html = `<style>
@font-face{font-family:S;src:url(data:font/woff2;base64,${f('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2')})}
@font-face{font-family:K;src:url(data:font/woff2;base64,${f('@fontsource/kaushan-script/files/kaushan-script-latin-400-normal.woff2')})}
@font-face{font-family:J;font-weight:100 900;src:url(data:font/woff2;base64,${f('@fontsource-variable/jost/files/jost-latin-wght-normal.woff2')})}
@font-face{font-family:Z;font-weight:700;src:url(data:font/woff2;base64,${CZ(700)})}
@page{size:Letter;margin:.6in .65in}*{box-sizing:border-box;margin:0}
body{font-family:J;color:#151413;font-size:10.5pt;line-height:1.35}
header{background:#151413;color:#f7f2e9;padding:.3in .35in;border-bottom:3px solid #c9a24b;margin-bottom:.22in}
header .k{font-family:K;font-size:30pt;line-height:1}header .s{font-family:S;letter-spacing:.5em;text-transform:uppercase;color:#e3c37e;font-size:10pt;margin-left:2px}
header h1{font-family:S;font-weight:500;font-size:22pt;margin-top:.12in}header p{color:#d8cfc0;font-size:10pt;margin-top:4px}
.note{background:#f1e3bf;border-left:4px solid #c9a24b;padding:.1in .15in;margin-bottom:.2in;font-size:10pt}
section{margin-bottom:.2in;break-inside:avoid}section.long{break-inside:auto}
h2{font-family:S;font-weight:500;font-size:17pt;border-bottom:1px solid #c9a24b;padding-bottom:3px;margin-bottom:.1in;display:flex;gap:.12in;align-items:baseline;break-after:avoid}
h2 span{font-family:K;color:#7a5a12;font-size:15pt}
h3{font-family:S;font-weight:500;font-size:14pt;margin-bottom:4px}
.intro{color:#5c5046;font-size:9.5pt;margin-bottom:.08in}
.q{margin-bottom:.1in;break-inside:avoid}.q>p{font-weight:500;font-size:10pt}.hint{font-weight:400;color:#7a6e60;font-size:9pt}
.line{border-bottom:1px solid #b9ad98;height:.22in}
.opts{display:flex;flex-wrap:wrap;gap:.05in .22in;margin-top:3px;font-size:10pt}
.row{display:grid;grid-template-columns:1.4fr 1fr;gap:.2in}
.card{border:1px solid #c9a24b;border-radius:8px;padding:.12in .16in;margin-bottom:.12in;break-inside:avoid}
.two{display:grid;grid-template-columns:1fr 1fr;gap:0 .25in}
.pb{break-before:page}
footer{margin-top:.2in;font-size:9pt;color:#7a6e60;text-align:center}
.rtd{display:flex;align-items:center;justify-content:space-between;font-size:8.5pt;color:#5c5046;margin-bottom:.1in}
.rtd b{font-family:Z;font-weight:700;color:#0d1b2e;letter-spacing:.14em;text-transform:uppercase;font-size:8.5pt}.z{font-family:Z;font-weight:700;letter-spacing:.06em;color:#0d1b2e}.mk{height:26px;width:26px}.byfoot .mk{height:22px;width:22px}.rtd i{display:inline-flex;align-items:center;gap:7px;font-style:normal}
.byfoot{margin-top:.18in;padding-top:.1in;border-top:1px solid #c9a24b;display:flex;justify-content:center;align-items:center;gap:8px;font-size:8.5pt;color:#5c5046}
</style>
<div class="rtd"><i><img class="mk" src="${MARK}"> <b>Rising Tide Digital</b></i><span>risingtidedigital.us</span></div>
<header><div class="k">Hi-Lites</div><div class="s">Salon</div><h1>Website questions for Cheyenne</h1><p>About 30 minutes. Short answers are perfect. Skip anything you are unsure about and we will come back to it.</p></header>
<div class="note"><b>How this works:</b> the new website is built and live as a preview. The words and facts on it are placeholders until you confirm them. Nothing here will be published without your OK. We are <b>not</b> adding online booking: every visit starts with a phone call.</div>

${sec(1, 'The basics', 'These show on every page and in Google, so they need to be exactly right.', `
${q('Business name as you want it written (Hi-Lites Salon / Hi Lites Salon / other)')}
<div class="row"><div>${q('Street address, including unit (we have 925 Seaside Rd SW, Unit 8, Ocean Isle Beach, NC 28469)')}</div><div>${q('Phone for calls')}</div></div>
${cb('Can clients text this number?', ['Yes', 'No', 'Only for hiring'])}
${q('Email where client messages should go')}
${q('Email where job and booth-rent inquiries should go (kept separate on purpose)')}
${q('Your opening hours, day by day (include lunch breaks, late nights, any seasonal changes for the summer or winter)', 3, 'Our sources disagree: we have Mon–Fri 9–5, closed Sat/Sun.')}
${cb('Walk-ins and stopping by', ['Appointment only, call first', 'Call first, but happy to fit people in', 'Walk-ins welcome'])}
${q('Parking and how to find you (e.g. "next to ___ in Sunset Commons")')}`)}

${sec(2, 'Services and prices', 'We removed nails from the site. Please confirm the rest.', `
${cb('Which services should the site list?', ["Women's cut & style", "Men's cut", 'Kids’ cuts', 'Single process color', 'Highlights & balayage', 'Multi-dimensional color', 'Color correction', 'Bridal & special occasion', 'Waxing (lip, chin, full face)', 'Other: ______'])}
${cb('Prices on the website?', ['Show prices (list them below)', 'Say "Call for pricing"', 'Show "starting at" prices'])}
${q('Prices or starting prices, if you want them shown', 4)}
${q('Anything you do NOT want to be known for, or services you want to push more')}`)}

${sec(3, 'Your team', 'Four stylists are on the site. Fill in what you know. Anything left blank stays a placeholder.', ['Cheyenne', 'Tracy', 'Maryann', 'Lauren'].map(stylist).join('') + cb('Last names on the website?', ['First names only', 'Full names', 'Ask each stylist']))}

${sec(4, 'Hiring and the two open chairs', 'This feeds the Join Our Team page. We do not publish pay rates, commission percentages or rent.', `
${cb('Keep the Join Our Team page up?', ['Yes, keep it up', 'Hide it for now', 'Not sure'])}
${cb('Which arrangements are open?', ['Commission stylist', 'Booth rental', 'Both'])}
${cb('What does the salon provide? (from your flyer: check what is still true)', ['Flexible scheduling', 'Supportive and positive environment', 'Ongoing education opportunities', 'Loyal clientele and walk-in traffic', 'Booth rent and commission options', 'Shared products / supplies', 'Front desk and phone scheduling', 'Utilities and laundry', 'Other: ______'])}
${q('What kind of stylist are you looking for? (license, experience, specialties, personality)', 2)}
${q('Next step for an interested stylist (e.g. call, trial day, meet in person)', 1)}
${cb('Include "Text us" for hiring inquiries?', ['Yes', 'No'])}
${cb('Is the line "Love your work. Love your salon." okay to use on the website?', ['Yes', 'No'])}`)}

${sec(5, 'Your story and what makes you different', 'This becomes the About page, in your own words.', `
${q('How and why did Hi-Lites start in 2011? Who started it?', 3)}
${q('What do clients say they love most about you? What are you proudest of?', 2)}
${q('"Some clients have been with us for 15+ years": is that accurate? Anything similar we can say?', 1)}
${q('What does "family-friendly" mean at your salon? (kids, all ages, a relaxed atmosphere)', 1)}
${q('Anything about the building, the team or the community you want mentioned?', 2)}`)}

${sec(6, 'Bridal, events and seasonal clients', 'Bridal is a big opportunity for Ocean Isle Beach. Help us describe how you really work.', `
${q('How far ahead should a bride call? Do you do a trial? Any deposit or policy to mention?', 2)}
${q('Largest bridal party you can take, and can you style on location (venue, hotel, house)?', 1)}
${q('Venues, planners or photographers you often work with that we could mention (with permission)', 1)}
${q('Do your hours or availability change in summer or for snowbirds in winter?', 1)}`)}

${sec(7, 'Photos, logo and brand', 'Real photos make the biggest difference to the site.', `
${cb('Can you send these as original files, not screenshots?', ['Storefront photo', 'Interior photos (the three on your flyer)', 'Photos of the team', 'Photos of your work'])}
${cb('Client photos', ['I have written permission for client photos', 'I will ask clients first', 'Use no client photos'])}
${q('Your logo: please send the original file (vector / .ai / .eps / .svg / high-res PNG). Where is it?', 1)}
${q('Colors and fonts you use for your branding (the website currently uses black, gold and cream)', 1)}`)}

${sec(8, 'Your online presence', 'These help people find you on Google.', `
${cb('Google Business Profile', ['I own and manage it', 'Someone else manages it', 'Not sure / I need help'])}
${q('Facebook page and Instagram links (leave blank if none)', 2)}
${cb('Should we use the QR "leave us a review" card at the front desk?', ['Yes, print it', 'No'])}`)}

${sec(9, 'The website itself', '', `
${q('Do you already own a domain name or email? Who manages it? (e.g. hilitessalon.com)', 1)}
${q('If not, which names would you like? (first, second and third choice)', 1)}
${cb('When someone sends a message from the website, how fast do you promise to call back?', ['Same day', 'Within 1 business day', 'Within 2 business days'])}
${q('Anything on the preview site you love, hate, or want changed?', 3)}`)}
<footer>Thank you, Cheyenne. Send photos and files by email or text; answers can be a photo of these pages.</footer>
<div class="byfoot"><img class="mk" src="${MARK}"><span>Website created by <b class="z">Rising Tide Digital LLC</b> &nbsp;·&nbsp; risingtidedigital.us</span></div>`;

const b = await chromium.launch(); const p = await b.newPage();
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
await p.pdf({ path: new URL('../print/owner-questionnaire.pdf', import.meta.url).pathname, format: 'Letter', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="width:100%;font-size:7.5pt;color:#7a6e60;text-align:center;font-family:sans-serif">Created by Rising Tide Digital LLC &nbsp;·&nbsp; risingtidedigital.us &nbsp;·&nbsp; Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>', margin: { top: '0.6in', bottom: '0.6in', left: '0.65in', right: '0.65in' } });
await b.close(); console.log('ok');
