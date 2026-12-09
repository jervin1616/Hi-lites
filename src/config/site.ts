/**
 * SINGLE SOURCE OF TRUTH for business details, navigation, SEO and feature switches.
 * Edit here; nothing business-specific is hardcoded in components.
 * Anything marked TODO is unconfirmed and listed in /TODO.md.
 */

const env = import.meta.env;

export const site = {
  name: 'Hi-Lites Salon',
  legalAlias: 'Hi Lites Salon',
  tagline: 'Color, cuts and bridal hair in Ocean Isle Beach',
  description:
    'Family-friendly, full-service hair salon in Ocean Isle Beach, NC, serving Brunswick County since 2011. Color, cuts, bridal hair, nails and waxing.',
  established: 2011,

  /** Production URL. Override at build time with PUBLIC_SITE_URL. TODO: confirm domain. */
  url: (env.PUBLIC_SITE_URL as string | undefined) || 'https://hilitessalon.com',

  phone: {
    display: '(910) 579-2899',
    href: 'tel:+19105792899',
  },

  // Matches the salon's own hiring flyer ("925-8 Seaside Road, Ocean Isle Beach, NC 28469"). Older listings show
  // "6810 Beach Dr SW, Ste E". TODO(owner): confirm "SW" and Unit 8 formatting.
  address: {
    street: '925 Seaside Rd SW, Unit 8',
    city: 'Ocean Isle Beach',
    region: 'NC',
    postalCode: '28469',
    country: 'US',
    landmark: 'Sunset Commons Shopping Center',
    geo: { lat: 33.9087, lng: -78.4337 }, // TODO(owner): verify coordinates
    parkingNote: 'Free parking is available in the Sunset Commons lot right outside our door.', // TODO: confirm
  },

  // TODO(owner): hours conflict across listings. Confirm before launch.
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00', label: '9:00 AM – 5:00 PM' },
  ] as { days: string[]; opens: string; closes: string; label: string }[],
  closedDays: ['Saturday', 'Sunday'],
  hoursNote: 'Appointments are made by phone.',

  /** Social links. Leave '' to hide. TODO(owner). */
  social: {
    facebook: '',
    instagram: '',
  },

  /** "Read more reviews on Google" target. TODO(owner): paste the Google Business reviews URL. */
  googleReviewsUrl: 'https://share.google/Rl9V7cnprnHbfjQvi', // TODO(owner): confirm this opens the Google reviews / write-a-review page
  /** Google Maps link used for "Get directions" (works without an API key). */
  mapsQuery: '925 Seaside Rd SW Unit 8, Ocean Isle Beach, NC 28469',

  /**
   * Only fill in after the owner confirms real numbers. While null, NO AggregateRating schema
   * is emitted and no star total is displayed as fact.
   * Example: { value: 4.9, count: 47 }
   */
  rating: null as null | { value: number; count: number },

  /** Show the Join Our Team page, nav item, homepage callout and sitemap entry. Flip to false when the chairs fill. */
  showJoinTeam: true,

  /**
   * Optional live Google reviews block on /reviews (calls /api/google-reviews).
   * OFF by default. Also requires ENABLE_GOOGLE_REVIEWS=true + secrets. See README.
   */
  googleReviewsFeed: false,

  /**
   * Search engines are BLOCKED unless PUBLIC_ALLOW_INDEXING=true is set at build time.
   * Keeps the preview/staging site (and its placeholders) out of Google. Flip it on at launch.
   */
  allowIndexing: env.PUBLIC_ALLOW_INDEXING === 'true',

  /** Dev-only PLACEHOLDER badges. Set PUBLIC_SHOW_PLACEHOLDERS=false to strip every one at once. */
  showPlaceholderBadges: env.PUBLIC_SHOW_PLACEHOLDERS !== 'false',

  /** Public Turnstile site key. Defaults to Cloudflare's always-passes TEST key. */
  turnstileSiteKey: (env.PUBLIC_TURNSTILE_SITE_KEY as string | undefined) || '1x00000000000000000000AA',

  nav: [
    { label: 'Services', href: '/services' },
    { label: 'Stylists', href: '/stylists' },
    { label: 'Bridal', href: '/bridal' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'About', href: '/about' },
    { label: 'Reviews', href: '/reviews' },
    { label: 'Contact', href: '/contact' },
  ],

  /** Areas served, used for local SEO copy and schema. */
  areasServed: ['Ocean Isle Beach', 'Sunset Beach', 'Holden Beach', 'Calabash', 'Shallotte', 'Brunswick County'],

  seo: {
    titleTemplate: '%s | Hi-Lites Salon',
    defaultTitle: 'Hair Salon in Ocean Isle Beach, NC | Hi-Lites Salon',
    ogImage: '/og-default.png',
    pages: {
      home: {
        title: 'Hair Salon in Ocean Isle Beach, NC',
        description:
          'Hi-Lites Salon in Ocean Isle Beach, NC: expert hair color, cuts and bridal styling since 2011. Serving Sunset Beach, Holden Beach and Shallotte. (910) 579-2899',
      },
      services: {
        title: 'Hair Color, Cuts & Nails, Ocean Isle Beach',
        description:
          'Highlights, balayage, color correction, cuts, bridal hair, manicures, pedicures and waxing at Hi-Lites Salon in Ocean Isle Beach. Call (910) 579-2899.',
      },
      stylists: {
        title: 'Meet Our Ocean Isle Beach Stylists',
        description:
          'Meet Cheyenne, Tracy, Maryann and Lauren, the stylists at Hi-Lites Salon in Ocean Isle Beach, NC. Personal, listen-first hair care for Brunswick County clients.',
      },
      bridal: {
        title: 'Bridal Hair in Ocean Isle Beach, NC',
        description:
          'Wedding and bridal party hair in Ocean Isle Beach, NC. Trials, day-of styling and special occasion hair near Sunset Beach, Holden Beach and Calabash. Call to plan.',
      },
      gallery: {
        title: 'Hair Color, Cut & Bridal Gallery',
        description:
          'See color, cuts, bridal styling and nails from Hi-Lites Salon in Ocean Isle Beach, NC. Browse the gallery, then call (910) 579-2899 to talk about your look.',
      },
      about: {
        title: 'About Our Ocean Isle Beach Salon',
        description:
          'Hi-Lites Salon has served Ocean Isle Beach and Brunswick County since 2011: a family-friendly, team-oriented salon built on listening and long-term clients.',
      },
      reviews: {
        title: 'Client Reviews, Ocean Isle Beach Salon',
        description:
          'Read what clients say about Hi-Lites Salon in Ocean Isle Beach, NC: patient stylists, great color and cuts, and a clean, welcoming salon. Call (910) 579-2899.',
      },
      join: {
        title: 'Stylist Jobs & Booth Rent, Ocean Isle Beach',
        description:
          'Hi-Lites Salon in Ocean Isle Beach, NC is hiring experienced stylists, with commission and booth rent options. See both paths and send an inquiry.',
      },
      contact: {
        title: 'Contact & Visit, Ocean Isle Beach Salon',
        description:
          'Call Hi-Lites Salon at (910) 579-2899 or send a message. 925 Seaside Rd SW, Unit 8, Ocean Isle Beach, NC, near Sunset Beach, Holden Beach and Shallotte.',
      },
    },
  },
} as const;

export type Site = typeof site;

export function absoluteUrl(path = '/') {
  return new URL(path, site.url).toString();
}

export function fullAddress() {
  const a = site.address;
  return `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`;
}

export function mapsDirectionsUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapsQuery)}`;
}
export function mapsEmbedUrl() {
  return `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`;
}
