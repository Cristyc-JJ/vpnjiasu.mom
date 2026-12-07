import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '@/data/site';

/**
 * 兼容 /sitemap.xml 直接访问，避免 Cloudflare Pages 上请求 /sitemap.xml 返回 404。
 * 指向 @astrojs/sitemap 生成的站点地图子文件 sitemap-0.xml。
 */
export const GET: APIRoute = () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_CONFIG.domain}/sitemap-0.xml</loc>
  </sitemap>
</sitemapindex>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
