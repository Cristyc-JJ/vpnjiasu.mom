import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE_CONFIG } from '@/data/site';

export async function GET(context: APIContext) {
  const [reviews, knowledge, clients, guides] = await Promise.all([
    getCollection('reviews'),
    getCollection('knowledge'),
    getCollection('clients'),
    getCollection('guides'),
  ]);

  const allItems = [
    ...reviews.map((p) => ({ ...p, prefix: 'reviews' })),
    ...knowledge.map((p) => ({ ...p, prefix: 'knowledge' })),
    ...clients.map((p) => ({ ...p, prefix: 'clients' })),
    ...guides.map((p) => ({ ...p, prefix: 'guides' })),
  ].sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());

  return rss({
    title: `${SITE_CONFIG.brandZh} · ${SITE_CONFIG.brandEn}`,
    description: SITE_CONFIG.defaultDescription,
    site: context.site ?? SITE_CONFIG.domain,
    items: allItems.map((item) => ({
      title: item.data.title,
      description: item.data.description,
      pubDate: item.data.publishedAt,
      link: `/${item.prefix}/${item.id}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
