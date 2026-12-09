# Hi-Lites Salon website

Astro (SSR on Cloudflare Workers) + Tailwind CSS v4 + TypeScript. Content pages are pre-rendered to static HTML at build time for speed; only the form and optional reviews endpoints run on the server.

**No online booking, by design.** Every call to action is a `tel:` link or the "Send a Message" form, which states it is not a booking and that the salon will call back.

## Local development

```bash
npm install
cp .env.example .dev.vars   # then edit; Wrangler/Cloudflare reads this file locally. Never commit it.
npm run dev                 # http://localhost:4321
npm run check               # type check
npm run build && npm run preview
```

Node 22+. `.dev.vars` defaults to Cloudflare's always-passing **test** Turnstile keys, so the form works locally. Without a real `RESEND_API_KEY` the email step returns an error (expected).

## Environment variables

| Name | Kind | Where | Purpose |
|---|---|---|---|
| `RESEND_API_KEY` | **secret** | Cloudflare secret | Sends email via Resend |
| `TURNSTILE_SECRET_KEY` | **secret** | Cloudflare secret | Server-side Turnstile verification |
| `GOOGLE_PLACES_API_KEY` | **secret** (optional) | Cloudflare secret | Live Google reviews feed |
| `CONTACT_EMAIL` | var | `wrangler.jsonc` | Where client messages and bridal inquiries go |
| `HIRING_EMAIL` | var | `wrangler.jsonc` | Where Join Our Team inquiries go (kept separate on purpose) |
| `FROM_EMAIL` | var | `wrangler.jsonc` | Sender, e.g. `Hi-Lites Website <website@yourdomain.com>` (domain must be verified in Resend) |
| `GOOGLE_PLACE_ID`, `ENABLE_GOOGLE_REVIEWS` | var (optional) | `wrangler.jsonc` | Live reviews feed |
| `PUBLIC_SITE_URL` | **build** var | Cloudflare build settings | Canonical URLs, sitemap, schema |
| `PUBLIC_TURNSTILE_SITE_KEY` | **build** var | Cloudflare build settings | Public Turnstile site key (not secret) |
| `PUBLIC_ALLOW_INDEXING` | **build** var | Cloudflare build settings | Search engines are **blocked by default** (noindex + `robots.txt` Disallow). Set to `true` only at launch |
| `PUBLIC_SHOW_PLACEHOLDERS` | **build** var | Cloudflare build settings | `false` strips every PLACEHOLDER badge at once |

Secrets are never committed. Variables in `wrangler.jsonc` are not secret (email addresses are fine).

## Deploy: GitHub → Cloudflare (auto-deploy on push to `main`)

1. **Push to GitHub**: this repo is `jervin1616/Hi-lites`. Merge the working branch into `main`.
2. **Resend** (resend.com): add and verify your sending domain, then create an API key.
3. **Turnstile** (Cloudflare dashboard → Turnstile): add a widget for your domain (and `*.workers.dev` for previews). Copy the **site key** and **secret key**.
4. **Create the Worker from Git**: Cloudflare dashboard → *Workers & Pages* → *Create* → *Import a repository* → pick `jervin1616/Hi-lites`.
   - Production branch: `main`. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
   - Worker name must match `name` in `wrangler.jsonc` (`hi-lites-salon`).
5. **Build variables** (Settings → Build → Variables and secrets): `PUBLIC_SITE_URL`, `PUBLIC_TURNSTILE_SITE_KEY`, and optionally `PUBLIC_SHOW_PLACEHOLDERS=false` when real content is in.
6. **Runtime secrets** (Settings → Variables and Secrets), or from a terminal: 
   ```bash
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put TURNSTILE_SECRET_KEY
   ```
7. Edit `CONTACT_EMAIL`, `HIRING_EMAIL`, `FROM_EMAIL` in `wrangler.jsonc`, commit and push. Cloudflare rebuilds and deploys.
8. **Custom domain**: Worker → Settings → Domains & Routes → Add custom domain. Then update `PUBLIC_SITE_URL`.
9. KV namespaces (`SESSION`, `REVIEWS_CACHE`) are created automatically on first deploy.

Manual deploy from your machine: `npm run deploy` (after `npx wrangler login`).

## Design system

Matched to the salon's hiring flyer: black `#151413`, metallic gold (`#C9A24B`, `#E3C37E`, with `#7A5A12` for gold *text* on cream so it passes AA), warm cream, brush-script accents (Kaushan Script, used only at large sizes), Cormorant Garamond headings and Jost body. Tokens live in `src/styles/global.css` (`@theme`). Dark sections use the `.on-dark` class; `.script`, `.ribbon`, `.gold-frame`, `.rule-gold` and `.floral` are the brand utilities. Fonts are self-hosted.

## Editing content (no code changes)

| What | File |
|---|---|
| Name, phone, address, hours, social links, Google reviews URL, rating, SEO titles/descriptions, nav, feature switches | `src/config/site.ts` |
| Stylists (add a 5th/6th = add one file) | `src/content/stylists/<name>.md` (copy an existing one; the Markdown body is the bio; `photo: stylist-<name>` is an image slot) |
| Services and prices | `src/content/services/*.json`. Add `"price": "$65"` to an item to show a price; otherwise "Call for pricing" |
| Reviews | `src/content/reviews/reviews.json` |
| FAQs | `src/content/faqs/faqs.json` |
| Gallery | `src/content/gallery/gallery.json` (+ images, see `IMAGES.md`) |
| Photos | `src/assets/placeholders/` — see `IMAGES.md` |

### Switch the Join Our Team page off
Set `showJoinTeam: false` in `src/config/site.ts`. The page 404s, the homepage/stylists/about callouts, footer and menu links vanish, and it drops out of the sitemap.

### Reviews format
`src/content/reviews/reviews.json` is an array:
```json
[
  { "author": "Jane D.", "rating": 5, "text": "Exact text copied from Google.", "source": "Google", "date": "March 2026" }
]
```
`author` = first name + last initial; `source` = `"Google"` or `"Facebook"`; `date` optional. Reviews with `"placeholder": true` show a PLACEHOLDER badge, so remove that field when swapping in real ones. Only publish reviews exactly as written; never edit or invent them. Once the owner confirms real numbers, set `rating: { value, count }` in `site.ts` to add the star total and `AggregateRating` schema.

### Placeholder badges
Badges appear on placeholder photos, bios, reviews and unconfirmed facts. Strip them all at once with `PUBLIC_SHOW_PLACEHOLDERS=false` (build variable). Badges on images disappear automatically when you replace the image.

## Forms

`/api/contact` (Cloudflare Worker route) handles all three forms (message, bridal, join). Protection: Cloudflare Turnstile (loaded only when someone interacts with the form), server-side validation and length limits, a honeypot field, and a same-origin check. Emails are sent with Resend; the join form goes to `HIRING_EMAIL`, others to `CONTACT_EMAIL`.

## Optional: live Google reviews feed (off by default)

The curated `reviews.json` stays the main source. The feed is a bonus.

1. Google Cloud: enable **Places API (New)** and create an API key restricted to that API.
2. `npx wrangler secret put GOOGLE_PLACES_API_KEY`
3. Set `GOOGLE_PLACE_ID` and `ENABLE_GOOGLE_REVIEWS` to `"true"` in `wrangler.jsonc`.
4. Set `googleReviewsFeed: true` in `src/config/site.ts`.

`/api/google-reviews` calls Place Details (`reviews` field), caches the result for 24 hours in KV (`REVIEWS_CACHE`) and the `/reviews` page shows it with "Reviews from Google" attribution. **Limits:** Google returns at most 5 reviews. Google's terms restrict how long review content may be stored, so check the current Places API policy before enabling it; shorten the TTL in `src/pages/api/google-reviews.ts` if needed. Nothing is scraped.

## Quality checks performed

Lighthouse (mobile, local preview): Performance 99–100, Accessibility 100, Best Practices 100, SEO 100 on Home, Services, Contact, Gallery. axe-core (WCAG 2.2 AA) reports no violations on any page at desktop and mobile widths. Re-run after replacing placeholder images with real photos; heavy photos can lower Performance, so export them at the sizes in `IMAGES.md`.

## Project structure

```
src/config/site.ts     business details & switches
src/content/           stylists, services, reviews, faqs, gallery
src/components/        UI building blocks
src/pages/             routes (pages are prerendered; api/ routes run on Cloudflare)
src/styles/global.css  design tokens (colors, type) & motion
scripts/               placeholder + brand asset generators
wrangler.jsonc         Cloudflare config
TODO.md                everything to confirm with the owner
```
