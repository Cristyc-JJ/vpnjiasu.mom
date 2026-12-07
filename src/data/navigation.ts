export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
}

export const HEADER_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '2026机场推荐',
    href: '/vpn/',
    children: [
      { label: '2026 机场与 VPN 推荐', href: '/vpn/', desc: 'TOP 3 编辑推荐与 12 家收录' },
      { label: '便宜机场推荐', href: '/cheap-airports/', desc: '¥15–¥18/月低门槛试错方案' },
      { label: '性价比机场', href: '/value-airports/', desc: '1x 倍率与每 GB 成本对照' },
      { label: '大流量机场', href: '/large-traffic/', desc: '500GB–1200GB/月高配方案' },
    ],
  },
  { label: '机场排行榜', href: '/ranking/' },
  {
    label: '品牌档案',
    href: '/brands/',
    children: [
      { label: '12 家品牌档案', href: '/brands/', desc: '标准品牌卡片与详情入口' },
      { label: '机场品牌大全', href: '/airport-directory/', desc: '完整品牌目录与直达注册' },
      { label: 'IPLC 专线机场', href: '/iplc-airports/', desc: '已核验 IPLC 专线品牌' },
      { label: 'IEPL 专线机场', href: '/iepl-airports/', desc: '企业级 IEPL 与双入口专线' },
    ],
  },
  {
    label: '套餐对比',
    href: '/pricing/',
    children: [
      { label: '套餐价格与成本计算', href: '/pricing/', desc: '支持筛选与每 GB 成本排序' },
      { label: '机场横向对比', href: '/airport-comparison/', desc: '最多选择 4 家品牌并列对比' },
      { label: '月付机场推荐', href: '/monthly-airports/', desc: '按月灵活订阅，拒绝捆绑' },
      { label: '年付机场推荐', href: '/annual-airports/', desc: '年付实付价与 ÷12 折合月价' },
    ],
  },
  { label: '深度评测', href: '/reviews/' },
  {
    label: '知识百科',
    href: '/knowledge/',
    children: [
      { label: '网络知识百科', href: '/knowledge/', desc: '协议、加密、DNS 与路由原理' },
      { label: '故障排查指南', href: '/guides/', desc: '连接失败、降速与配置排错' },
      { label: '测评方法与资料来源', href: '/methodology/', desc: '公开证据分级与计算规则' },
    ],
  },
  {
    label: '客户端教程',
    href: '/clients/',
    children: [
      { label: 'Windows 客户端教程', href: '/clients/windows-vpn-setup/', desc: 'Wintun 与桌面分流设置' },
      { label: 'macOS 客户端教程', href: '/clients/macos-vpn-setup/', desc: '系统网络扩展与休眠重连' },
      { label: 'Android 客户端教程', href: '/clients/android-vpn-setup/', desc: '后台保活与分应用代理' },
      { label: 'iOS 客户端教程', href: '/clients/ios-vpn-setup/', desc: '描述文件授权与按需连接' },
    ],
  },
];

export const FOOTER_COLUMNS = {
  coreNav: {
    title: '推荐与品牌',
    links: [
      { label: '2026机场推荐', href: '/vpn/' },
      { label: '机场排行榜', href: '/ranking/' },
      { label: '品牌档案', href: '/brands/' },
      { label: '套餐对比', href: '/pricing/' },
      { label: '深度评测', href: '/reviews/' },
      { label: '机场品牌大全', href: '/airport-directory/' },
    ],
  },
  knowledgeHelp: {
    title: '知识与帮助',
    links: [
      { label: '网络线路百科', href: '/knowledge/dns-leak-and-routing-basics/' },
      { label: '代理协议百科', href: '/knowledge/vpn-protocols-explained/' },
      { label: 'Clash教程', href: '/clients/windows-vpn-setup/' },
      { label: 'Shadowrocket教程', href: '/clients/ios-vpn-setup/' },
      { label: '故障排查', href: '/guides/vpn-connection-troubleshooting/' },
      { label: '常见问题', href: '/#faq-and-updates' },
    ],
  },
  legalLinks: [
    { label: '关于本站', href: '/about/' },
    { label: '编辑政策', href: '/editorial-policy/' },
    { label: '测评方法', href: '/methodology/' },
    { label: '资料来源', href: '/data-sources/' },
    { label: '商业推广披露', href: '/disclosure/' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '免责声明', href: '/disclaimer/' },
    { label: '联系我们', href: '/contact/' },
    { label: '更新日志', href: '/update-log/' },
    { label: '网站地图', href: '/sitemap-index.xml' },
    { label: 'RSS', href: '/rss.xml' },
  ],
};
