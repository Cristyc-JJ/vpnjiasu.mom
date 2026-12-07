export const SITE_CONFIG = {
  domain: 'https://vpnjiasu.mom',
  brandZh: '云巅加速指南',
  brandEn: 'SUMMIT VPN GUIDE',
  brandShort: '云巅加速',
  visualSystem: 'SUMMIT GLASS · 雪山云巅',
  locale: 'zh-CN',
  defaultTitle:
    '2026机场推荐与VPN推荐指南：梯子推荐、机场排行榜及套餐价格对比 - 云巅加速指南',
  defaultDescription:
    '云巅加速指南提供2026机场推荐、梯子推荐、VPN推荐、机场品牌档案、套餐价格对比、深度评测及Clash客户端教程，帮助用户了解不同网络服务的线路、流量、套餐和使用特点。',
  /**
   * 正式上线索引开关：已开启 true，生成允许收录的 robots.txt 与 index, follow。
   */
  indexable: true,
  email: 'editorial@vpnjiasu.mom',
  updatedYear: 2026,
} as const;

export type SourceAttribution =
  | '官方资料'
  | '公开资料'
  | '独立测试'
  | '编辑分析'
  | '商业推广';
