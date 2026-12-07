export interface TopicCategory {
  id: string;
  name: string;
  description: string;
  href: string;
  system: 'tutorial' | 'review' | 'commercial';
}

export const KNOWLEDGE_TOPICS: TopicCategory[] = [
  {
    id: 'protocols',
    name: 'VPN 协议与传输',
    description: 'WireGuard、OpenVPN、IKEv2 与现代传输协议的结构、握手开销与适用场景。',
    href: '/knowledge/vpn-protocols-explained/',
    system: 'tutorial',
  },
  {
    id: 'encryption',
    name: '加密与隐私安全',
    description: 'AES-256-GCM、ChaCha20-Poly1305、无日志政策与独立安全审计的辨析。',
    href: '/knowledge/vpn-encryption-and-privacy/',
    system: 'tutorial',
  },
  {
    id: 'dns-routing',
    name: 'DNS 与网络路由',
    description: 'DoH / DoT、DNS 泄漏检测、分流规则与跨境延迟的基本排查思路。',
    href: '/knowledge/dns-leak-and-routing-basics/',
    system: 'tutorial',
  },
];

export const CLIENT_PLATFORMS = [
  {
    id: 'windows',
    name: 'Windows',
    badge: '桌面端',
    description: '系统代理、TUN 虚拟网卡模式、防火墙放行与分流配置教程。',
    href: '/clients/windows-vpn-setup/',
  },
  {
    id: 'macos',
    name: 'macOS',
    badge: 'Apple Silicon / Intel',
    description: 'Network Extension 权限、原生与第三方客户端配置与休眠断连排查。',
    href: '/clients/macos-vpn-setup/',
  },
  {
    id: 'android',
    name: 'Android',
    badge: '移动端',
    description: 'Always-on VPN、应用分流、电池后台限制解除与稳定连接设置。',
    href: '/clients/android-vpn-setup/',
  },
  {
    id: 'ios',
    name: 'iOS / iPadOS',
    badge: '移动端',
    description: 'NEVPNManager 描述文件、按需连接规则与多网络切换稳定性优化。',
    href: '/clients/ios-vpn-setup/',
  },
];

export const TROUBLESHOOTING_ITEMS = [
  {
    title: 'VPN 连接失败 / 卡在握手阶段',
    summary: '检查本地系统时间同步、端口阻断、协议切换与防火墙策略。',
    href: '/guides/vpn-connection-troubleshooting/',
  },
  {
    title: '连接后速度明显下降或高延迟',
    summary: '定位物理距离、MTU 分片、加密套件硬件加速与高峰期拥塞问题。',
    href: '/guides/vpn-speed-optimization-checklist/',
  },
  {
    title: '已连接但无法访问特定服务',
    summary: '排查 IPv6 泄漏、本地分流规则冲突与浏览器缓存影响。',
    href: '/guides/vpn-connection-troubleshooting/#access-issues',
  },
  {
    title: 'DNS 解析异常与泄漏排查',
    summary: '理解远程 DNS 与本地 DNS 分流差异，避免域名解析被劫持。',
    href: '/knowledge/dns-leak-and-routing-basics/',
  },
  {
    title: '客户端配置文件导入与更新失败',
    summary: '排查订阅格式、编码字符、TLS 证书校验与客户端版本兼容性。',
    href: '/guides/vpn-connection-troubleshooting/#client-config',
  },
];

export const HERO_QUICK_TAGS = [
  { label: '2026 VPN 推荐', href: '/vpn/' },
  { label: '排行榜', href: '/ranking/' },
  { label: '套餐价格对比', href: '/pricing/' },
  { label: '协议与加密', href: '/knowledge/vpn-protocols-explained/' },
  { label: '客户端教程', href: '/clients/' },
  { label: '连接故障排查', href: '/guides/vpn-connection-troubleshooting/' },
];
