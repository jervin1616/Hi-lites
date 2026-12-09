import type { APIRoute } from 'astro';
import { absoluteUrl, site } from '@/config/site';

export const prerender = true;

export const GET: APIRoute = () =>
  new Response(
    site.allowIndexing
      ? `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`
      : `User-agent: *\nDisallow: /\n`,
    {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
