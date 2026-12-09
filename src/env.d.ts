/// <reference types="astro/client" />

// Cloudflare bindings/vars/secrets available via `import { env } from 'cloudflare:workers'`.
declare namespace Cloudflare {
  interface Env {
    // Secrets (set in Cloudflare dashboard or `wrangler secret put`)
    RESEND_API_KEY: string;
    TURNSTILE_SECRET_KEY: string;
    GOOGLE_PLACES_API_KEY?: string;
    // Vars
    CONTACT_EMAIL: string;
    HIRING_EMAIL: string;
    FROM_EMAIL: string;
    GOOGLE_PLACE_ID?: string;
    ENABLE_GOOGLE_REVIEWS?: string;
    // Bindings
    REVIEWS_CACHE?: KVNamespace;
  }
}

interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  readonly PUBLIC_SHOW_PLACEHOLDERS?: string;
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
}
