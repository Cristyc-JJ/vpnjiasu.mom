import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '@/data/site';

export const GET: APIRoute = () => {
  const body = SITE_CONFIG.indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_CONFIG.domain}/sitemap-index.xml\nSitemap: ${SITE_CONFIG.domain}/sitemap.xml\n`
    : `User-agent: *\nDisallow: /\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
