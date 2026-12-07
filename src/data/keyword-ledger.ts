export type SearchIntent = '商业调查' | '交易转化' | '信息科普' | '教程排错' | '导航品牌';
export type ContentStatus = '已上线基础页' | '已规划待撰写' | '待资料核验';
export type PriorityLevel = 'P0' | 'P1' | 'P2';

export interface KeywordLedgerEntry {
  keyword: string;
  searchIntent: SearchIntent;
  targetPage: string;
  targetUrl: string;
  pageType: '首页' | '推荐榜单' | '品牌档案' | '价格对比' | '深度评测' | '知识库' | '客户端教程' | '故障排查';
  parentTopic: string;
  relatedKeywords: string[];
  internalLinks: string[];
  contentStatus: ContentStatus;
  priority: PriorityLevel;
}

export interface SerpObservation {
  query: string;
  researchDate: string;
  observedSerpTypes: string[];
  competitorStructure: string;
  contentGap: string;
  differentiation: string;
}

/**
 * 主动研究 Google / Bing 搜索结果记录（2026-12-07）
 * 注：不伪造无法获取的精确月搜索量与竞争难度分值。
 */
export const SERP_OBSERVATIONS: SerpObservation[] = [
  {
    query: 'VPN推荐 2026 中文 排行榜',
    researchDate: '2026-12-07',
    observedSerpTypes: ['长文聚合榜单', 'GitHub 开源导航页', '个人测评博客'],
    competitorStructure: '多数页面采用“Top 5 排名 + 优缺点摘要 + 折合月均价 + 联盟外链”，普遍缺少资料核验标注与方法论说明。',
    contentGap: '缺乏清晰的数据来源分级（官方资料 vs 独立测试 vs 商业推广）以及对未核实指标的留白约束。',
    differentiation: '建立可核验的品牌档案库与五类来源标注，教程与商业推荐严格分离。',
  },
  {
    query: 'VPN哪个好 VPN速度 稳定性 套餐价格对比',
    researchDate: '2026-12-07',
    observedSerpTypes: ['横向对比表', '商业评测站', '视频总结'],
    competitorStructure: '常见表格将“两年付折合月均价”直接标为月付价格，导致短期用户预算判断失真。',
    contentGap: '极少有中文站点将月付、季付、半年付、年付与一次性计费周期拆分在同一对比表中。',
    differentiation: '在 /pricing/ 与首页对比表强制拆分五大计费周期并单列退款政策。',
  },
  {
    query: 'VPN客户端 VPN连接失败 WireGuard 使用教程',
    researchDate: '2026-12-07',
    observedSerpTypes: ['技术博客', '论坛问答（Reddit/CSDN）', '客户端文档'],
    competitorStructure: '信息零散分布在论坛与服务端运维帖中，桌面端与移动端权限差异（Wintun/NetworkExtension/电池优化）缺乏系统整理。',
    contentGap: '缺少结构化、无软广干扰的中文全平台客户端教程与分层排错清单。',
    differentiation: '按 Windows/macOS/Android/iOS 独立建档并配置规范 HowTo 结构化数据。',
  },
];

interface CompactRow {
  kw: string;
  intent: SearchIntent;
  page: string;
  url: string;
  type: KeywordLedgerEntry['pageType'];
  topic: string;
  rel: string[];
  links: string[];
  status: ContentStatus;
  prio: PriorityLevel;
}

const RAW_KEYWORDS: CompactRow[] = [
  // 核心商业与推荐集群 (1-18)
  { kw: 'VPN推荐', intent: '商业调查', page: '首页 / VPN推荐', url: '/vpn/', type: '推荐榜单', topic: 'VPN推荐', rel: ['2026 VPN推荐', 'VPN哪个好'], links: ['/ranking/', '/pricing/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN加速', intent: '商业调查', page: '首页', url: '/', type: '首页', topic: 'VPN加速', rel: ['VPN速度', 'VPN稳定性'], links: ['/vpn/', '/guides/vpn-speed-optimization-checklist/'], status: '已上线基础页', prio: 'P0' },
  { kw: '2026 VPN推荐', intent: '商业调查', page: '2026 VPN推荐', url: '/vpn/', type: '推荐榜单', topic: 'VPN推荐', rel: ['2026 VPN排行榜', 'VPN品牌推荐'], links: ['/ranking/', '/brands/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN排行榜', intent: '商业调查', page: '2026 VPN排行榜', url: '/ranking/', type: '推荐榜单', topic: 'VPN排行榜', rel: ['VPN品牌排名', '2026 VPN推荐'], links: ['/vpn/', '/brands/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN哪个好', intent: '商业调查', page: '2026 VPN推荐', url: '/vpn/', type: '推荐榜单', topic: 'VPN推荐', rel: ['VPN推荐', 'VPN评测'], links: ['/reviews/', '/pricing/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN品牌推荐', intent: '商业调查', page: 'VPN品牌档案', url: '/brands/', type: '品牌档案', topic: 'VPN品牌', rel: ['VPN品牌大全', 'VPN评测'], links: ['/ranking/', '/reviews/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN评测', intent: '商业调查', page: '品牌深度评测', url: '/reviews/', type: '深度评测', topic: 'VPN评测', rel: ['VPN评测方法论', 'VPN安全评测'], links: ['/reviews/vpn-review-methodology-2026/', '/brands/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN套餐价格', intent: '交易转化', page: '套餐价格对比', url: '/pricing/', type: '价格对比', topic: 'VPN价格', rel: ['VPN月付价格', 'VPN年付对比'], links: ['/vpn/', '/brands/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN品牌大全', intent: '导航品牌', page: 'VPN品牌档案', url: '/brands/', type: '品牌档案', topic: 'VPN品牌', rel: ['VPN品牌推荐', 'VPN官网入口'], links: ['/ranking/', '/pricing/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'VPN月付推荐', intent: '交易转化', page: '套餐价格对比', url: '/pricing/', type: '价格对比', topic: 'VPN价格', rel: ['VPN季付', 'VPN短期方案'], links: ['/vpn/', '/disclosure/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'VPN年付优惠', intent: '交易转化', page: '套餐价格对比', url: '/pricing/', type: '价格对比', topic: 'VPN价格', rel: ['VPN半年付', 'VPN退款政策'], links: ['/vpn/', '/pricing/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'VPN一次性套餐', intent: '交易转化', page: '套餐价格对比', url: '/pricing/', type: '价格对比', topic: 'VPN价格', rel: ['不限时VPN', '按量VPN'], links: ['/pricing/', '/vpn/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'VPN退款政策对比', intent: '商业调查', page: '套餐价格对比', url: '/pricing/', type: '价格对比', topic: 'VPN价格', rel: ['30天退款VPN', 'VPN试用'], links: ['/pricing/', '/reviews/'], status: '已上线基础页', prio: 'P1' },
  { kw: '稳定好用的VPN', intent: '商业调查', page: '2026 VPN排行榜', url: '/ranking/', type: '推荐榜单', topic: 'VPN稳定性', rel: ['VPN稳定性', '高速VPN'], links: ['/guides/vpn-speed-optimization-checklist/'], status: '已上线基础页', prio: 'P1' },
  { kw: '多设备同时在线VPN', intent: '商业调查', page: 'VPN品牌档案', url: '/brands/', type: '品牌档案', topic: 'VPN品牌', rel: ['家庭共享VPN', '不限设备VPN'], links: ['/pricing/', '/clients/'], status: '已上线基础页', prio: 'P1' },
  { kw: '中文VPN推荐', intent: '商业调查', page: '首页', url: '/', type: '首页', topic: 'VPN推荐', rel: ['中文界面VPN', '2026 VPN推荐'], links: ['/vpn/', '/clients/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'VPN安全评测标准', intent: '信息科普', page: '2026评测方法论', url: '/reviews/vpn-review-methodology-2026/', type: '深度评测', topic: 'VPN评测', rel: ['VPN隐私审计', 'RAM-only节点'], links: ['/knowledge/vpn-encryption-and-privacy/'], status: '已上线基础页', prio: 'P1' },
  { kw: '免费VPN安全吗', intent: '信息科普', page: 'VPN加密与隐私', url: '/knowledge/vpn-encryption-and-privacy/', type: '知识库', topic: 'VPN安全', rel: ['VPN隐私保护', '免费VPN风险'], links: ['/vpn/', '/editorial-policy/'], status: '已规划待撰写', prio: 'P1' },

  // 网络知识与协议集群 (19-42)
  { kw: 'VPN是什么', intent: '信息科普', page: 'VPN网络知识库', url: '/knowledge/', type: '知识库', topic: 'VPN基础', rel: ['VPN工作原理', '虚拟专用网络'], links: ['/knowledge/vpn-protocols-explained/'], status: '已规划待撰写', prio: 'P0' },
  { kw: 'VPN工作原理', intent: '信息科普', page: 'VPN协议深度解析', url: '/knowledge/vpn-protocols-explained/', type: '知识库', topic: 'VPN基础', rel: ['VPN加密隧道', 'VPN是什么'], links: ['/knowledge/vpn-encryption-and-privacy/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN协议', intent: '信息科普', page: 'VPN协议深度解析', url: '/knowledge/vpn-protocols-explained/', type: '知识库', topic: 'VPN协议', rel: ['WireGuard', 'OpenVPN', 'IKEv2'], links: ['/knowledge/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'WireGuard是什么', intent: '信息科普', page: 'VPN协议深度解析', url: '/knowledge/vpn-protocols-explained/', type: '知识库', topic: 'VPN协议', rel: ['WireGuard速度', 'ChaCha20'], links: ['/clients/windows-vpn-setup/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'WireGuard与OpenVPN区别', intent: '信息科普', page: 'VPN协议深度解析', url: '/knowledge/vpn-protocols-explained/', type: '知识库', topic: 'VPN协议', rel: ['VPN协议对比', 'TCP与UDP'], links: ['/guides/vpn-speed-optimization-checklist/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'OpenVPN TCP和UDP区别', intent: '教程排错', page: 'VPN协议深度解析', url: '/knowledge/vpn-protocols-explained/', type: '知识库', topic: 'VPN协议', rel: ['OpenVPN 443端口', 'VPN连接失败'], links: ['/guides/vpn-connection-troubleshooting/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'IKEv2协议优缺点', intent: '信息科普', page: 'VPN协议深度解析', url: '/knowledge/vpn-protocols-explained/', type: '知识库', topic: 'VPN协议', rel: ['移动网络VPN', 'MOBIKE'], links: ['/clients/ios-vpn-setup/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'VPN加密原理', intent: '信息科普', page: 'VPN加密与隐私', url: '/knowledge/vpn-encryption-and-privacy/', type: '知识库', topic: 'VPN安全', rel: ['AES-256-GCM', 'ChaCha20-Poly1305'], links: ['/knowledge/vpn-protocols-explained/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN安全', intent: '信息科普', page: 'VPN加密与隐私', url: '/knowledge/vpn-encryption-and-privacy/', type: '知识库', topic: 'VPN安全', rel: ['Kill Switch', 'DNS防泄漏'], links: ['/knowledge/dns-leak-and-routing-basics/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN隐私保护', intent: '信息科普', page: 'VPN加密与隐私', url: '/knowledge/vpn-encryption-and-privacy/', type: '知识库', topic: 'VPN隐私', rel: ['无日志政策', '独立安全审计'], links: ['/reviews/vpn-review-methodology-2026/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN无日志政策可信吗', intent: '信息科普', page: 'VPN加密与隐私', url: '/knowledge/vpn-encryption-and-privacy/', type: '知识库', topic: 'VPN隐私', rel: ['RAM-only服务器', '司法管辖区'], links: ['/reviews/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'AES-256和ChaCha20哪个快', intent: '信息科普', page: 'VPN加密与隐私', url: '/knowledge/vpn-encryption-and-privacy/', type: '知识库', topic: 'VPN加密', rel: ['AES-NI硬件加速', 'ARM设备VPN'], links: ['/guides/vpn-speed-optimization-checklist/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'DNS泄漏是什么', intent: '信息科普', page: 'DNS泄漏与路由基础', url: '/knowledge/dns-leak-and-routing-basics/', type: '知识库', topic: 'DNS与路由', rel: ['DoH与DoT', 'IPv6泄漏'], links: ['/guides/vpn-connection-troubleshooting/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN怎么检测DNS泄漏', intent: '教程排错', page: 'DNS泄漏与路由基础', url: '/knowledge/dns-leak-and-routing-basics/', type: '知识库', topic: 'DNS与路由', rel: ['DNS泄漏修复', '安全DNS'], links: ['/clients/windows-vpn-setup/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'IPv6泄漏对VPN的影响', intent: '信息科普', page: 'DNS泄漏与路由基础', url: '/knowledge/dns-leak-and-routing-basics/', type: '知识库', topic: 'DNS与路由', rel: ['关闭IPv6', '双栈路由'], links: ['/guides/vpn-connection-troubleshooting/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'VPN分流是什么意思', intent: '信息科普', page: 'DNS泄漏与路由基础', url: '/knowledge/dns-leak-and-routing-basics/', type: '知识库', topic: 'DNS与路由', rel: ['Split Tunneling', '分应用代理'], links: ['/clients/android-vpn-setup/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'Kill Switch断线保护原理', intent: '信息科普', page: 'Windows客户端教程', url: '/clients/windows-vpn-setup/', type: '客户端教程', topic: 'VPN安全', rel: ['防IP暴露', '防火墙规则'], links: ['/knowledge/vpn-encryption-and-privacy/'], status: '已上线基础页', prio: 'P1' },
  { kw: '公共Wi-Fi使用VPN必要性', intent: '信息科普', page: 'VPN加密与隐私', url: '/knowledge/vpn-encryption-and-privacy/', type: '知识库', topic: 'VPN安全', rel: ['中间人攻击防护', '加密隧道'], links: ['/clients/ios-vpn-setup/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'VPN和代理Proxy的区别', intent: '信息科普', page: 'VPN网络知识库', url: '/knowledge/', type: '知识库', topic: 'VPN基础', rel: ['SOCKS5代理', 'TUN虚拟网卡'], links: ['/clients/windows-vpn-setup/'], status: '已规划待撰写', prio: 'P1' },
  { kw: 'VPN延迟高原因分析', intent: '信息科普', page: 'VPN速度优化清单', url: '/guides/vpn-speed-optimization-checklist/', type: '故障排查', topic: 'VPN速度', rel: ['路由跳数', '物理距离'], links: ['/guides/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'VPN速度测试怎么看', intent: '信息科普', page: '2026评测方法论', url: '/reviews/vpn-review-methodology-2026/', type: '深度评测', topic: 'VPN速度', rel: ['吞吐量', '丢包率', '抖动'], links: ['/guides/vpn-speed-optimization-checklist/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'TUN模式和系统代理区别', intent: '信息科普', page: 'Windows客户端教程', url: '/clients/windows-vpn-setup/', type: '客户端教程', topic: '客户端技术', rel: ['Wintun驱动', '全局接管'], links: ['/knowledge/dns-leak-and-routing-basics/'], status: '已上线基础页', prio: 'P1' },
  { kw: '前向保密PFS是什么', intent: '信息科普', page: 'VPN加密与隐私', url: '/knowledge/vpn-encryption-and-privacy/', type: '知识库', topic: 'VPN加密', rel: ['密钥轮换', 'Curve25519'], links: ['/knowledge/vpn-protocols-explained/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'DoH和DoT与VPN冲突吗', intent: '教程排错', page: 'DNS泄漏与路由基础', url: '/knowledge/dns-leak-and-routing-basics/', type: '知识库', topic: 'DNS与路由', rel: ['浏览器安全DNS', '本地DNS劫持'], links: ['/guides/vpn-connection-troubleshooting/'], status: '已上线基础页', prio: 'P2' },

  // 客户端教程集群 (43-66)
  { kw: 'VPN客户端', intent: '导航品牌', page: '客户端教程中心', url: '/clients/', type: '客户端教程', topic: 'VPN客户端', rel: ['VPN使用教程', '全平台VPN'], links: ['/clients/windows-vpn-setup/', '/clients/ios-vpn-setup/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN使用教程', intent: '教程排错', page: '客户端教程中心', url: '/clients/', type: '客户端教程', topic: 'VPN客户端', rel: ['VPN怎么用', '新手VPN指南'], links: ['/knowledge/', '/guides/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'Windows VPN安装教程', intent: '教程排错', page: 'Windows客户端教程', url: '/clients/windows-vpn-setup/', type: '客户端教程', topic: 'Windows教程', rel: ['Win11 VPN设置', 'Wintun'], links: ['/guides/vpn-connection-troubleshooting/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'Win11 VPN连接配置', intent: '教程排错', page: 'Windows客户端教程', url: '/clients/windows-vpn-setup/', type: '客户端教程', topic: 'Windows教程', rel: ['Windows防火墙放行', 'TAP网卡'], links: ['/clients/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'Windows WireGuard配置教程', intent: '教程排错', page: 'Windows客户端教程', url: '/clients/windows-vpn-setup/', type: '客户端教程', topic: 'Windows教程', rel: ['conf导入', 'AllowedIPs'], links: ['/knowledge/vpn-protocols-explained/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'macOS VPN设置教程', intent: '教程排错', page: 'macOS客户端教程', url: '/clients/macos-vpn-setup/', type: '客户端教程', topic: 'macOS教程', rel: ['Mac VPN权限', 'Apple Silicon'], links: ['/clients/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'Mac网络扩展被阻止怎么办', intent: '教程排错', page: 'macOS客户端教程', url: '/clients/macos-vpn-setup/', type: '客户端教程', topic: 'macOS教程', rel: ['NetworkExtension', 'macOS隐私设置'], links: ['/guides/vpn-connection-troubleshooting/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'MacBook盒盖休眠VPN断线', intent: '教程排错', page: 'macOS客户端教程', url: '/clients/macos-vpn-setup/', type: '客户端教程', topic: 'macOS教程', rel: ['按需重连', 'IKEv2唤醒'], links: ['/knowledge/vpn-protocols-explained/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'Android VPN使用教程', intent: '教程排错', page: 'Android客户端教程', url: '/clients/android-vpn-setup/', type: '客户端教程', topic: 'Android教程', rel: ['安卓VPN设置', '分应用代理'], links: ['/clients/'], status: '已上线基础页', prio: 'P0' },
  { kw: '安卓手机锁屏后VPN自动断开', intent: '教程排错', page: 'Android客户端教程', url: '/clients/android-vpn-setup/', type: '客户端教程', topic: 'Android教程', rel: ['电池优化白名单', '后台保活'], links: ['/guides/vpn-connection-troubleshooting/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'Android始终开启VPN设置', intent: '教程排错', page: 'Android客户端教程', url: '/clients/android-vpn-setup/', type: '客户端教程', topic: 'Android教程', rel: ['Always-on VPN', '拦截无VPN流量'], links: ['/knowledge/vpn-encryption-and-privacy/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'iOS VPN设置教程', intent: '教程排错', page: 'iOS客户端教程', url: '/clients/ios-vpn-setup/', type: '客户端教程', topic: 'iOS教程', rel: ['iPhone VPN配置', '描述文件'], links: ['/clients/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'iPhone添加VPN描述文件失败', intent: '教程排错', page: 'iOS客户端教程', url: '/clients/ios-vpn-setup/', type: '客户端教程', topic: 'iOS教程', rel: ['NEVPNManager', 'Face ID授权'], links: ['/guides/vpn-connection-troubleshooting/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'iPad按需连接VPN规则', intent: '教程排错', page: 'iOS客户端教程', url: '/clients/ios-vpn-setup/', type: '客户端教程', topic: 'iOS教程', rel: ['Connect On Demand', 'Wi-Fi切换5G'], links: ['/clients/'], status: '已上线基础页', prio: 'P2' },
  { kw: '路由器安装VPN可行吗', intent: '信息科普', page: '客户端教程中心', url: '/clients/', type: '客户端教程', topic: 'VPN客户端', rel: ['OpenWrt WireGuard', '家庭网关VPN'], links: ['/knowledge/vpn-protocols-explained/'], status: '已规划待撰写', prio: 'P2' },
  { kw: 'Linux命令行配置WireGuard', intent: '教程排错', page: '客户端教程中心', url: '/clients/', type: '客户端教程', topic: 'VPN客户端', rel: ['wg-quick', 'systemd'], links: ['/knowledge/vpn-protocols-explained/'], status: '已规划待撰写', prio: 'P2' },
  { kw: 'VPN配置文件导入报错', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: '客户端排错', rel: ['UTF-8编码', '订阅更新失败'], links: ['/clients/'], status: '已上线基础页', prio: 'P1' },
  { kw: '如何验证VPN官方安装包安全性', intent: '信息科普', page: 'Windows客户端教程', url: '/clients/windows-vpn-setup/', type: '客户端教程', topic: 'VPN安全', rel: ['SHA256校验', '数字签名'], links: ['/knowledge/vpn-encryption-and-privacy/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'Windows多虚拟网卡冲突解决', intent: '教程排错', page: 'Windows客户端教程', url: '/clients/windows-vpn-setup/', type: '客户端教程', topic: 'Windows教程', rel: ['网卡跃点数Metric', 'Wintun冲突'], links: ['/guides/vpn-connection-troubleshooting/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'Android分应用代理白名单配置', intent: '教程排错', page: 'Android客户端教程', url: '/clients/android-vpn-setup/', type: '客户端教程', topic: 'Android教程', rel: ['银行App直连', '国内应用分流'], links: ['/knowledge/dns-leak-and-routing-basics/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'iOS切换Wi-Fi和5G时VPN卡顿', intent: '教程排错', page: 'iOS客户端教程', url: '/clients/ios-vpn-setup/', type: '客户端教程', topic: 'iOS教程', rel: ['WireGuard重连', 'IKEv2切换'], links: ['/knowledge/vpn-protocols-explained/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'macOS原生IKEv2与客户端对比', intent: '信息科普', page: 'macOS客户端教程', url: '/clients/macos-vpn-setup/', type: '客户端教程', topic: 'macOS教程', rel: ['系统自带VPN', '第三方客户端'], links: ['/clients/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'VPN订阅链接更新失败怎么办', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: '客户端排错', rel: ['TLS证书校验', '直连更新'], links: ['/guides/'], status: '已上线基础页', prio: 'P1' },
  { kw: '双开VPN或加速器冲突排查', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: '客户端排错', rel: ['游戏加速器冲突', '代理端口占用'], links: ['/clients/windows-vpn-setup/'], status: '已上线基础页', prio: 'P2' },

  // 故障排查与速度优化集群 (67-90)
  { kw: 'VPN连接失败', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: 'VPN故障排查', rel: ['VPN连不上', '握手超时'], links: ['/guides/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN连上但无法上网', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: 'VPN故障排查', rel: ['已连接无网络', 'DNS异常'], links: ['/knowledge/dns-leak-and-routing-basics/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN速度慢怎么办', intent: '教程排错', page: 'VPN速度优化清单', url: '/guides/vpn-speed-optimization-checklist/', type: '故障排查', topic: 'VPN速度', rel: ['VPN加速技巧', 'MTU优化'], links: ['/guides/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN速度', intent: '信息科普', page: 'VPN速度优化清单', url: '/guides/vpn-speed-optimization-checklist/', type: '故障排查', topic: 'VPN速度', rel: ['VPN测速', '晚高峰降速'], links: ['/ranking/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'VPN稳定性', intent: '信息科普', page: 'VPN速度优化清单', url: '/guides/vpn-speed-optimization-checklist/', type: '故障排查', topic: 'VPN稳定性', rel: ['VPN频繁掉线', '抗丢包'], links: ['/ranking/'], status: '已上线基础页', prio: 'P0' },
  { kw: 'WireGuard握手失败重试', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: 'VPN故障排查', rel: ['UDP端口阻断', '时钟不同步'], links: ['/knowledge/vpn-protocols-explained/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'VPN系统时间不同步导致失败', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: 'VPN故障排查', rel: ['TLS证书错误', 'NTP时间同步'], links: ['/clients/windows-vpn-setup/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'WireGuard MTU值设置多少合适', intent: '教程排错', page: 'VPN速度优化清单', url: '/guides/vpn-speed-optimization-checklist/', type: '故障排查', topic: 'VPN速度', rel: ['1280-1420 MTU', '分片重传'], links: ['/knowledge/vpn-protocols-explained/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'VPN晚高峰速度变慢原因', intent: '信息科普', page: 'VPN速度优化清单', url: '/guides/vpn-speed-optimization-checklist/', type: '故障排查', topic: 'VPN速度', rel: ['节点负载', '国际出口拥塞'], links: ['/guides/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'VPN端口被屏蔽怎么切换', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: 'VPN故障排查', rel: ['TCP 443', 'UDP切换TCP'], links: ['/knowledge/vpn-protocols-explained/'], status: '已上线基础页', prio: 'P1' },
  { kw: '杀毒软件拦截VPN虚拟网卡', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: 'VPN故障排查', rel: ['Defender放行', 'TUN驱动'], links: ['/clients/windows-vpn-setup/'], status: '已上线基础页', prio: 'P2' },
  { kw: '浏览器开启安全DNS导致VPN异常', intent: '教程排错', page: 'DNS泄漏与路由基础', url: '/knowledge/dns-leak-and-routing-basics/', type: '知识库', topic: 'DNS与路由', rel: ['Chrome DoH', 'DNS冲突'], links: ['/guides/vpn-connection-troubleshooting/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'VPN本地局域网设备无法访问', intent: '教程排错', page: 'DNS泄漏与路由基础', url: '/knowledge/dns-leak-and-routing-basics/', type: '知识库', topic: 'DNS与路由', rel: ['LAN绕过', '打印机局域网'], links: ['/clients/windows-vpn-setup/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'VPN断线重连频繁怎么办', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: 'VPN稳定性', rel: ['心跳保活Keepalive', '节点切换'], links: ['/guides/vpn-speed-optimization-checklist/'], status: '已上线基础页', prio: 'P1' },
  { kw: 'VPN连接后部分网页打不开', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: 'VPN故障排查', rel: ['PAC脚本残留', '浏览器缓存'], links: ['/knowledge/dns-leak-and-routing-basics/'], status: '已上线基础页', prio: 'P1' },
  { kw: '校园网/公司内网连不上VPN', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: 'VPN故障排查', rel: ['UDP限制', '443端口穿透'], links: ['/knowledge/vpn-protocols-explained/'], status: '已上线基础页', prio: 'P1' },
  { kw: '如何选择离自己最近的VPN节点', intent: '教程排错', page: 'VPN速度优化清单', url: '/guides/vpn-speed-optimization-checklist/', type: '故障排查', topic: 'VPN速度', rel: ['物理距离', '路由跳数'], links: ['/ranking/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'VPN客户端卸载残留清理', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: '客户端排错', rel: ['虚拟网卡残留', '重装客户端'], links: ['/clients/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'VPN和IPv6兼容性问题', intent: '信息科普', page: 'DNS泄漏与路由基础', url: '/knowledge/dns-leak-and-routing-basics/', type: '知识库', topic: 'DNS与路由', rel: ['IPv6禁用', '双栈隧道'], links: ['/guides/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'VPN日志怎么看报错信息', intent: '教程排错', page: 'VPN故障排查指南', url: '/guides/vpn-connection-troubleshooting/', type: '故障排查', topic: '客户端排错', rel: ['Handshake日志', 'TLS错误码'], links: ['/clients/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'VPN节点测速准确吗', intent: '信息科普', page: '2026评测方法论', url: '/reviews/vpn-review-methodology-2026/', type: '深度评测', topic: 'VPN评测', rel: ['Ping值与带宽', '真实下载速率'], links: ['/guides/vpn-speed-optimization-checklist/'], status: '已上线基础页', prio: 'P2' },
  { kw: '云巅加速指南评测标准', intent: '导航品牌', page: '内容更新政策', url: '/editorial-policy/', type: '深度评测', topic: '品牌规范', rel: ['商业推广披露', '数据来源标注'], links: ['/disclosure/', '/about/'], status: '已上线基础页', prio: 'P2' },
  { kw: 'SUMMIT VPN GUIDE', intent: '导航品牌', page: '首页', url: '/', type: '首页', topic: '品牌词', rel: ['云巅加速指南', 'vpnjiasu.mom'], links: ['/about/'], status: '已上线基础页', prio: 'P2' },
  { kw: '云巅加速', intent: '导航品牌', page: '首页', url: '/', type: '首页', topic: '品牌词', rel: ['云巅加速指南', 'VPN推荐'], links: ['/vpn/', '/ranking/'], status: '已上线基础页', prio: 'P2' },
];

export const KEYWORD_LEDGER: KeywordLedgerEntry[] = RAW_KEYWORDS.map((r) => ({
  keyword: r.kw,
  searchIntent: r.intent,
  targetPage: r.page,
  targetUrl: r.url,
  pageType: r.type,
  parentTopic: r.topic,
  relatedKeywords: r.rel,
  internalLinks: r.links,
  contentStatus: r.status,
  priority: r.prio,
}));
