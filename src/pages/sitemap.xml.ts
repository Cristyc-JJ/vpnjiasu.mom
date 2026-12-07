import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '@/data/site';
import { getAllBrands } from '@/data/vpn-brands';

interface SitemapUrl {
  loc: string;
  lastmod?: string;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  priority?: string;
}

const STATIC_ROUTES: { path: string; changefreq: SitemapUrl['changefreq']; priority: string }[] = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/vpn/', changefreq: 'weekly', priority: '0.9' },
  { path: '/ranking/', changefreq: 'weekly', priority: '0.9' },
  { path: '/brands/', changefreq: 'weekly', priority: '0.9' },
  { path: '/pricing/', changefreq: 'weekly', priority: '0.9' },
  { path: '/airport-comparison/', changefreq: 'weekly', priority: '0.9' },
  { path: '/airport-directory/', changefreq: 'weekly', priority: '0.8' },
  { path: '/cheap-airports/', changefreq: 'weekly', priority: '0.8' },
  { path: '/value-airports/', changefreq: 'weekly', priority: '0.8' },
  { path: '/large-traffic/', changefreq: 'weekly', priority: '0.8' },
  { path: '/monthly-airports/', changefreq: 'weekly', priority: '0.8' },
  { path: '/annual-airports/', changefreq: 'weekly', priority: '0.8' },
  { path: '/iplc-airports/', changefreq: 'weekly', priority: '0.8' },
  { path: '/iepl-airports/', changefreq: 'weekly', priority: '0.8' },
  { path: '/reviews/', changefreq: 'weekly', priority: '0.8' },
  { path: '/knowledge/', changefreq: 'weekly', priority: '0.8' },
  { path: '/clients/', changefreq: 'weekly', priority: '0.8' },
  { path: '/guides/', changefreq: 'weekly', priority: '0.8' },
  { path: '/methodology/', changefreq: 'monthly', priority: '0.6' },
  { path: '/data-sources/', changefreq: 'weekly', priority: '0.6' },
  { path: '/update-log/', changefreq: 'weekly', priority: '0.6' },
  { path: '/about/', changefreq: 'monthly', priority: '0.5' },
  { path: '/contact/', changefreq: 'monthly', priority: '0.5' },
  { path: '/editorial-policy/', changefreq: 'monthly', priority: '0.5' },
  { path: '/disclosure/', changefreq: 'monthly', priority: '0.5' },
  { path: '/privacy/', changefreq: 'monthly', priority: '0.4' },
  { path: '/disclaimer/', changefreq: 'monthly', priority: '0.4' },
];

export const GET: APIRoute = async () => {
  const [reviews, knowledge, clients, guides] = await Promise.all([
    getCollection('reviews'),
    getCollection('knowledge'),
    getCollection('clients'),
    getCollection('guides'),
  ]);

  const urls: SitemapUrl[] = [];
  const seen = new Set<string>();

  const pushUrl = (item: SitemapUrl) => {
    if (seen.has(item.loc)) return;
    seen.add(item.loc);
    urls.push(item);
  };

  for (const r of STATIC_ROUTES) {
    pushUrl({
      loc: `${SITE_CONFIG.domain}${r.path}`,
      lastmod: '2026-12-07',
      changefreq: r.changefreq,
      priority: r.priority,
    });
  }

  for (const brand of getAllBrands()) {
    pushUrl({
      loc: `${SITE_CONFIG.domain}${brand.detailUrl}`,
      lastmod: brand.lastUpdated,
      changefreq: 'weekly',
      priority: typeof brand.editorialOrder === 'number' ? '0.9' : '0.8',
    });
  }

  const addCollection = (
    items: Awaited<ReturnType<typeof getCollection<'reviews' | 'knowledge' | 'clients' | 'guides'>>>,
    prefix: string
  ) => {
    for (const post of items) {
      const modDate = (post.data.updatedAt ?? post.data.publishedAt).toISOString().slice(0, 10);
      pushUrl({
        loc: `${SITE_CONFIG.domain}/${prefix}/${post.id}/`,
        lastmod: modDate,
        changefreq: 'monthly',
        priority: '0.7',
      });
    }
  };

  addCollection(reviews, 'reviews');
  addCollection(knowledge, 'knowledge');
  addCollection(clients, 'clients');
  addCollection(guides, 'guides');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}${u.changefreq ? `\n    <changefreq>${u.changefreq}</changefreq>` : ''}${u.priority ? `\n    <priority>${u.priority}</priority>` : ''}
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
