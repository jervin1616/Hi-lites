# Owner confirmation checklist

Everything below is unverified (from public research) or still a placeholder. Search the code for `TODO` and the on-page `PLACEHOLDER` badges.

## Business facts (`src/config/site.ts`)
- [x] **Address**: the salon's own hiring flyer says "925-8 Seaside Road, Ocean Isle Beach, NC 28469", which matches. Still confirm the "SW" in the street line.
- [ ] **Map coordinates** (`address.geo`) and the **parking note**.
- [ ] **Hours**: Mon–Fri 9–5, closed Sat/Sun is from conflicting sources.
- [ ] **Phone**: (910) 579-2899.
- [ ] **Prices**: add `price` to items in `src/content/services/*.json`, or leave as "Call for pricing".
- [ ] **Services list**: confirm every service and add or remove items.
- [ ] **Rating**: confirm real number and count (about 4.8–4.9, 47+ reviews), then set `rating` in `site.ts`.
- [ ] **Social links** (Facebook, Instagram) in `site.ts`.
- [ ] **Google reviews URL** (`googleReviewsUrl`) for "Read more reviews on Google".
- [ ] **Claims in copy**: "some clients 15+ years", "established 2011", "family-friendly".

## Team
- [ ] Stylist **last names** (if wanted), **titles**, **specialties**, real **80–120 word bios**, and **years of experience** (`src/content/stylists/*.md`). Remove `placeholder: true` when done.
- [ ] **Portrait photos** for Cheyenne, Tracy, Maryann, Lauren (with their permission).

## Join Our Team
- [ ] **Does the page stay?** (`showJoinTeam` in `site.ts`).
- [ ] **Hiring email address** (`HIRING_EMAIL`).
- [ ] **Commission terms** and **booth rental terms**: intentionally **not** on the site ("Call to discuss terms").
- [ ] **What the salon provides** for each arrangement (placeholder lists in `src/pages/join-our-team.astro`).
- [ ] Confirm the "Why Hi-Lites" copy.

## Content and media
- [ ] Real **photos** for every slot (`IMAGES.md`) and the gallery (categories + alt text).
- [ ] **About page story** in the owner's words (`src/pages/about.astro`).
- [ ] **Real reviews** (see README, "Reviews format").
- [ ] FAQ answers, especially "walk-ins" and "parking".

## Launch
- [ ] **Domain** and `PUBLIC_SITE_URL`.
- [ ] **Contact email** (`CONTACT_EMAIL`) and a verified Resend sender (`FROM_EMAIL`).
- [ ] Real Turnstile keys and Resend key in Cloudflare.
- [ ] Set `PUBLIC_SHOW_PLACEHOLDERS=false` once nothing is placeholder.
- [ ] Google Business Profile: match name, address, phone and hours to the site.

## Reviews (added from owner-pasted Google text)
- [ ] **Star ratings per review**: the paste did not include star counts, so all 12 are set to `5` in `src/content/reviews/reviews.json`. Confirm each against Google and correct any that differ.
- [ ] Facebook reviews: owner is pasting these next.
- [ ] Reviews were pasted verbatim (typos included). Dates were omitted because Google only gave relative dates ("a year ago"); add exact dates if wanted.
- [ ] Left out on purpose: entries with no text, one spam-looking entry ("Berks County House Buyers"), and one critical review naming a stylist. Owner decision; if you show a star total, take it from Google's real aggregate, not from this curated set.
- [ ] Facebook reviews added (3 with text). Facebook uses "recommends", not stars, so they show a "Recommends" label instead of a star rating. Omitted: 2 recommendations with no text (Michael M., Melissa M. S.). Mary S.'s review says "all three girls"; likely an older review (the team is now four).
- [ ] Facebook page shows "96% recommend (17 reviews)". Confirm and decide whether to display it; it can't feed `AggregateRating` schema (that needs star values).

## From the hiring flyer (owner-made, used as brand + copy source)
- [ ] Join page "What we offer" list (flexible scheduling, supportive environment, ongoing education, loyal clientele & walk-in traffic, booth rent & commission) is taken from the flyer. Confirm it is still accurate and that "Text us" (sms link to the salon number) is wanted.
- [ ] Flyer says "Call, Text or Stop By" and mentions walk-in traffic; the FAQ now says call or stop by. Confirm the owner is comfortable with that vs. strictly phone-only.
- [ ] Send the original photo files and the vector logo (see IMAGES.md). Replace the text wordmark in `src/components/Logo.astro`.
- [ ] The tagline "Love your work. Love your salon." is from the flyer; confirm it may be used on the site.
