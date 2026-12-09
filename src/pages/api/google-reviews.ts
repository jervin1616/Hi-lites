import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

/**
 * OPTIONAL live Google reviews feed. OFF by default.
 * Enable with: ENABLE_GOOGLE_REVIEWS=true, GOOGLE_PLACE_ID (var), GOOGLE_PLACES_API_KEY (secret),
 * a REVIEWS_CACHE KV binding, and `googleReviewsFeed: true` in src/config/site.ts.
 * Uses the official Places API (New) Place Details. No scraping. Returns at most 5 reviews.
 */
const TTL = 60 * 60 * 24;
const KEY = 'google-reviews:v1';

export const GET: APIRoute = async () => {
  const off = () => new Response('Not found', { status: 404 });
  if (env.ENABLE_GOOGLE_REVIEWS !== 'true' || !env.GOOGLE_PLACES_API_KEY || !env.GOOGLE_PLACE_ID) return off();

  const headers = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=3600' };
  const cached = await env.REVIEWS_CACHE?.get(KEY);
  if (cached) return new Response(cached, { headers });

  const r = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(env.GOOGLE_PLACE_ID)}`, {
    headers: {
      'X-Goog-Api-Key': env.GOOGLE_PLACES_API_KEY,
      'X-Goog-FieldMask': 'reviews,rating,userRatingCount,googleMapsUri',
    },
  });
  if (!r.ok) return new Response(JSON.stringify({ error: 'upstream' }), { status: 502, headers: { 'content-type': 'application/json' } });
  const p = (await r.json()) as {
    rating?: number; userRatingCount?: number; googleMapsUri?: string;
    reviews?: { rating: number; relativePublishTimeDescription?: string; text?: { text: string }; authorAttribution?: { displayName: string; uri?: string } }[];
  };
  const body = JSON.stringify({
    attribution: 'Reviews from Google',
    mapsUri: p.googleMapsUri ?? null,
    rating: p.rating ?? null,
    count: p.userRatingCount ?? null,
    reviews: (p.reviews ?? []).slice(0, 5).map((v) => ({
      author: v.authorAttribution?.displayName ?? 'Google user',
      authorUri: v.authorAttribution?.uri ?? null,
      rating: v.rating,
      when: v.relativePublishTimeDescription ?? '',
      text: v.text?.text ?? '',
    })),
  });
  await env.REVIEWS_CACHE?.put(KEY, body, { expirationTtl: TTL });
  return new Response(body, { headers });
};
