import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, absoluteUrl } from '@/config/site';

export const prerender = true;

export const GET: APIRoute = async () => {
  const stylists = await getCollection('stylists');
  const paths = [
    '/', '/services', '/stylists', '/bridal', '/gallery', '/about', '/reviews', '/contact',
    ...(site.showJoinTeam ? ['/join-our-team'] : []),
    ...stylists.map((s) => `/stylists/${s.id}`),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${absoluteUrl(p)}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
};
