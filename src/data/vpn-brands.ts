import type { SourceAttribution } from './site';
import { getAffiliateBySlug, type VpnAffiliateRecord } from './vpn-affiliates';
import { BRAND_SOURCES, LOGO_MANIFEST, type BrandSourceDiff, type LogoSourceRecord } from './vpn-sources';

export interface BrandFaqItem {
  question: string;
  answer: string;
}

export interface VpnBrandRecord {
  brandId: string;
  slug: string;
  archiveNo: string;
  /** 仅前 3 家为用户指定的重点推荐顺序，不描述为独立测速排名 */
  editorialOrder?: 1 | 2 | 3;
  recommendationType: '编辑主推' | '编辑推荐' | '档案收录';
  name: string;
  englishName: string;
  shortName: string;
  logo: string;
  introduction: string;
  brandPositioning: string;
  monthlyPrice?: string;
  quarterlyPrice?: string;
  semiAnnualPrice?: string;
  annualPrice?: string;
  oneTimePrice?: string;
  traffic?: string;
  trafficMultiplier?: string;
  discountCode?: string;
  discountDescription?: string;
  routeType: string;
  protocols: string[];
  nodeRegions: string;
  deviceSupport: string[];
  clientSupport: string[];
  deviceLimit: string;
  refundPolicy: string;
  trialPolicy: string;
  features: string[];
  limitations: string[];
  officialWebsite?: string;
  affiliateUrl: string;
  reviewUrl?: string;
  sourceUrl: string;
  sourceDate: string;
  lastUpdated: string;
  sourceAttribution: SourceAttribution;
  relatedBrandIds: string[];
  brandFaqs: BrandFaqItem[];
}

export interface EnrichedVpnBrand extends VpnBrandRecord {
  affiliate: VpnAffiliateRecord;
  logoMeta: LogoSourceRecord;
  sourceDiff: BrandSourceDiff;
  detailUrl: string;
}

const RAW_BRANDS: VpnBrandRecord[] = [
  {
    brandId: 'edgenova',
    slug: 'edgenova',
    archiveNo: '01',
    editorialOrder: 1,
    recommendationType: '编辑主推',
    name: '边缘节点',
    englishName: 'EdgeNova',
    shortName: '边缘节点',
    logo: '/images/brands/edgenova.webp',
    introduction:
      '边缘节点（EdgeNova）定位高端全线 IPLC 专线机场，在本站作为 TOP 1 编辑主推展示。参考公开资料显示其提供 200+ 全球节点、全系 1x 流量倍率且不限同时在线设备数，涵盖 120GB 月付（¥22/月）、限时年付及不限时流量包，兼顾晚高峰稳定性、流媒体与 AI 服务访问。',
    brandPositioning: '全线 IPLC 专线 · 1x 透明倍率 · 不限设备数',
    monthlyPrice: '¥22/月（8折 ¥17.6/月）',
    annualPrice: '¥89/年（来源A）｜¥98/年（来源B）',
    oneTimePrice: '¥168/200GB（来源A）｜¥100/100GB（来源B）',
    traffic: '120GB/月（标准月付）',
    trafficMultiplier: '1x（全节点统一 1x，高峰不降速）',
    discountCode: 'xk808',
    discountDescription: '8 折优惠码 xk808（极界标准月付折后约 ¥17.6/月）',
    routeType: '全线 IPLC 跨境专线',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    nodeRegions: '200+ 全球节点（含香港、日本、新加坡、美国等主流地区，第三方资料）',
    deviceSupport: ['Windows', 'macOS', 'iOS', 'Android'],
    clientSupport: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '不限同时在线设备数',
    refundPolicy: '虚拟订阅商品无公开无理由退款承诺，建议先选月付标准版验证',
    trialPolicy: '不提供免费试用，首次建议以月付起步测试',
    features: [
      '全线 IPLC 专线且统一 1x 流量倍率，120GB 月付标称即实际可用流量',
      '同时覆盖月付、限时年付及不限时一次性流量包，兼顾主力与备用',
      '不限同时在线设备数，支持 Clash Verge Rev / Mihomo / Shadowrocket 等通用订阅',
      '官方注册网关内置自动线路检测跳转（2026-12-07 实测 HTTP 200）',
    ],
    limitations: [
      '不提供免费试用且无公开无理由退款承诺，首次请选月付档位实测',
      'AI 平台风控动态变化，使用 ChatGPT 时需注意避开香港节点',
      '限时年付与不限时流量包在两家参考站间存在报价差异，下单前请以官网结算页为准',
    ],
    affiliateUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
    reviewUrl: '/reviews/vpn-review-methodology-2026/',
    sourceUrl: 'https://fanqiangjichang.cc/brands/bianyuanjiedian/',
    sourceDate: '2026-12-06',
    lastUpdated: '2026-12-07',
    sourceAttribution: '商业推广',
    relatedBrandIds: ['jilianyun', 'lightyear', 'speedworld'],
    brandFaqs: [
      {
        question: '边缘节点的优惠码是什么？折后多少钱？',
        answer: '参考公开资料记录 8 折优惠码为 xk808，标准月付原价 ¥22/月（120GB），折后约 ¥17.6/月。',
      },
      {
        question: '边缘节点限时年付和不限时套餐为什么有两个报价？',
        answer: 'fanqiangjichang.cc 记录为 ¥89/年 与 ¥168/200GB，gaosuvpn.org 记录为 ¥98/年 与 ¥100/100GB。因官网入口为登录态 SPA 网关，请以实际注册后结算页显示为准。',
      },
    ],
  },
  {
    brandId: 'jilianyun',
    slug: 'jilianyun',
    archiveNo: '02',
    editorialOrder: 2,
    recommendationType: '编辑推荐',
    name: '极连云',
    englishName: 'JiLianYun',
    shortName: '极连云',
    logo: '/images/brands/jilianyun.webp',
    introduction:
      '极连云（JiLianYun）采用全 IPLC 专线（最高 2.5Gbps）配合多站 BGP 中转架构，在本站作为 TOP 2 编辑推荐展示。参考资料显示其提供 150+ 节点、1x 倍率且不限设备数，月付从 100GB（¥18/月）至 1.0TB（¥122/月）梯度完整，并有 600GB 不限时大包（¥399）。',
    brandPositioning: '全 IPLC 专线 + 多站 BGP 中转 · 100GB–1TB 全梯度',
    monthlyPrice: '¥18/月 起（100GB）',
    annualPrice: '¥172.8/年 起（另有 ¥96/年 60GB体验档）',
    oneTimePrice: '¥399 / 600GB 不限时',
    traffic: '100GB / 200GB / 500GB / 1.0TB 月付可选',
    trafficMultiplier: '1x（晚高峰不限速）',
    discountCode: 'JLY888',
    discountDescription: '专享优惠码 JLY888；长周期支持 1年8折 / 2年7折 / 3年6折',
    routeType: '全 IPLC 专线（最高 2.5Gbps）+ 多站 BGP 中转',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    nodeRegions: '150+ 全球主流地区节点（第三方资料）',
    deviceSupport: ['Windows', 'macOS', 'iOS', 'Android'],
    clientSupport: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'Stash', 'v2rayN'],
    deviceLimit: '不限同时使用客户端数量',
    refundPolicy: '明确不接受退款服务（福建、新疆地区用户下单前需谨慎评估）',
    trialPolicy: '无免费试用，建议先购 ¥18 基础月付验证',
    features: [
      '套餐梯度覆盖 100GB（¥18）至 1TB（¥122）及 600GB 不限时（¥399）',
      '全 IPLC 专线结合多站 BGP 中转，三网接入均衡且全系 1x 流量倍率',
      '不限同时在线客户端数量，原生 IP 支持主流流媒体与 AI 服务',
    ],
    limitations: [
      '明确公示不提供退款服务，且福建、新疆等特殊网络地区需谨慎下单',
      '无免费试用期，不建议初次直接购买多年付套餐',
    ],
    affiliateUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    reviewUrl: '/reviews/vpn-review-methodology-2026/',
    sourceUrl: 'https://fanqiangjichang.cc/brands/jilianyun/',
    sourceDate: '2026-12-06',
    lastUpdated: '2026-12-07',
    sourceAttribution: '商业推广',
    relatedBrandIds: ['edgenova', 'lightyear', 'kosing'],
    brandFaqs: [
      {
        question: '极连云支持退款吗？',
        answer: '根据两家参考站一致记录，极连云明确不接受退款服务，福建与新疆地区用户下单前需谨慎评估，建议先选 ¥18 基础月付测试。',
      },
      {
        question: '极连云的优惠码和长周期折扣是什么？',
        answer: '站内记录专享优惠码为 JLY888，长周期支持 1 年付 8 折（如基础档 ¥172.8/年）、2 年付 7 折、3 年付 6 折。',
      },
    ],
  },
  {
    brandId: 'lightyear',
    slug: 'lightyear',
    archiveNo: '03',
    editorialOrder: 3,
    recommendationType: '编辑推荐',
    name: '光年梯',
    englishName: 'Lightyear',
    shortName: '光年梯',
    logo: '/images/brands/lightyear.webp',
    introduction:
      '光年梯（Lightyear）主打全程 IPLC 物理专线（最高 2.5Gbps）并支持 VLESS、Trojan 与 Hysteria2 现代协议栈，在本站作为 TOP 3 编辑推荐展示。120+ 节点统一 1x 倍率且不限设备数，月付 ¥18（110GB/月）起步，并提供 ¥680/月 独享私人专线选项。',
    brandPositioning: 'VLESS / Hysteria2 现代协议 · 全程 IPLC 物理专线',
    monthlyPrice: '¥18/月 起（110GB）',
    annualPrice: '¥172.8/年 起（另有 ¥89/年 50GB/月限时档）',
    traffic: '110GB / 220GB / 450GB / 900GB 月付可选',
    trafficMultiplier: '1x（晚高峰不限速）',
    discountCode: 'GNT80',
    discountDescription: '8 折优惠码 GNT80，支持叠加 1年8折 / 2年7折 / 3年6折长周期优惠',
    routeType: '全程 IPLC 物理专线（最高 2.5Gbps）+ 可选独享私人专线',
    protocols: ['VLESS', 'Trojan', 'Hysteria2'],
    nodeRegions: '120+ 全球主流地区节点（第三方资料）',
    deviceSupport: ['Windows', 'macOS', 'iOS', 'Android'],
    clientSupport: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'sing-box', 'Hiddify'],
    deviceLimit: '不限同时在线客户端数量',
    refundPolicy: '明确标注不提供退款服务；强调无日志隐私政策与 AES-256 加密',
    trialPolicy: '无免费试用，建议从 ¥18/月入门版起步',
    features: [
      '原生支持 VLESS、Trojan 与 Hysteria2 现代协议，全面兼容 Mihomo 与 sing-box 内核',
      '入门版 ¥18 即享 110GB/月 1x 物理专线，并罕见提供 500GB/月 独享私人专线（¥680/月）',
      '8 折码 GNT80 可与长周期折扣叠加，支持 AES-256 加密与无日志策略声明',
    ],
    limitations: [
      '暂未提供一次性不限时流量包，且明确不提供退款服务',
      '使用 Hysteria2 协议需确保客户端升级至支持 Mihomo 或 sing-box 内核的新版本',
    ],
    affiliateUrl: 'https://gnt001.gntvipaff.cc/#/?code=5bgItxnH',
    reviewUrl: '/reviews/vpn-review-methodology-2026/',
    sourceUrl: 'https://fanqiangjichang.cc/brands/guangnianti/',
    sourceDate: '2026-12-06',
    lastUpdated: '2026-12-12',
    sourceAttribution: '商业推广',
    relatedBrandIds: ['edgenova', 'jilianyun', 'kosing'],
    brandFaqs: [
      {
        question: '光年梯适合哪些客户端？',
        answer: '因支持 VLESS 与 Hysteria2 协议，推荐使用 Clash Verge Rev、Mihomo、FlClash、Shadowrocket、sing-box 或 Hiddify。',
      },
    ],
  },
  {
    brandId: 'speedworld',
    slug: 'speedworld',
    archiveNo: '04',
    recommendationType: '档案收录',
    name: '速界',
    englishName: 'SpeedWorld',
    shortName: '速界',
    logo: '/images/brands/speedworld.png',
    introduction:
      '速界（SpeedWorld）主打 IEPL 企业级专线与低丢包跨服游戏/影音优化，拥有 160+ 节点，支持 Windows、macOS、移动端及 PS/Xbox 主机加速。月付、季付、半年付、年付四周期标价完整透明。',
    brandPositioning: 'IEPL 企业级专线 · 跨服游戏低丢包 · 四周期透明',
    monthlyPrice: '¥25/月（活动起步记录 ¥15/月起）',
    quarterlyPrice: '¥71/季（150GB/月档）',
    semiAnnualPrice: '¥135/半年（150GB/月档）',
    annualPrice: '¥255/年（150GB/月档）',
    traffic: '150GB / 300GB / 600GB / 1200GB 月付可选',
    trafficMultiplier: '常规以官网实时节点标注为准',
    discountCode: 'sujie888',
    discountDescription: '专享优惠码 sujie888（具体折扣比例以官网结算页为准）',
    routeType: 'IEPL 企业级专线',
    protocols: ['V2Ray', 'Trojan'],
    nodeRegions: '160+ 主流亚太与欧美节点（第三方资料）',
    deviceSupport: ['Windows', 'macOS', 'iOS', 'Android', 'Router', 'PS/Xbox'],
    clientSupport: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '不限同时在线设备数（含 PS/Xbox）',
    refundPolicy: '无公开无理由退款条款，建议首次选月付极速版试测',
    trialPolicy: '无公开免费试用',
    features: [
      '月付、季付、半年付、年付四周期报价完整公开，最高提供 1200GB/月 档位',
      'IEPL 企业级专线针对跨服游戏低丢包与 PS/Xbox 主机加速优化，不限设备数',
    ],
    limitations: [
      '暂无一次性不限时流量包，节点流量倍率需在官网节点列表确认',
      '常规极速版 ¥25/月起（gaosuvpn.org 另记录活动起步 ¥15.0/月起）',
    ],
    affiliateUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    sourceUrl: 'https://fanqiangjichang.cc/brands/sujie/',
    sourceDate: '2026-12-06',
    lastUpdated: '2026-12-07',
    sourceAttribution: '商业推广',
    relatedBrandIds: ['edgenova', 'dalaoyun', 'shandianshu'],
    brandFaqs: [
      {
        question: '速界支持哪些计费周期？',
        answer: '参考资料显示其极速版（150GB/月）公开了月付 ¥25、季付 ¥71、半年付 ¥135、年付 ¥255 四档完整周期。',
      },
    ],
  },
  {
    brandId: 'kuaili',
    slug: 'kuaili',
    archiveNo: '05',
    recommendationType: '档案收录',
    name: '快狸',
    englishName: 'KuaiLi',
    shortName: '快狸',
    logo: '/images/brands/kuaili.png',
    introduction:
      '快狸（KuaiLi）采用 BGP 三网优化中转搭配专线备份，提供 140+ 节点且不限同时在线设备数。主打新手友好与低门槛月付试错：月猩小包 50GB 仅 ¥15/月，灵狸标准版 250GB 仅 ¥35/月。',
    brandPositioning: 'BGP 三网优化中转 + 专线备份 · ¥15/月低门槛入门',
    monthlyPrice: '¥15/月 起（50GB）',
    traffic: '50GB / 100GB / 250GB / 500GB 月付可选',
    trafficMultiplier: '以官网节点实时标注为准',
    discountCode: 'kl888',
    discountDescription: '专享优惠码 kl888（具体折扣以官网结算页为准）',
    routeType: 'BGP 三网优化中转 + 专线备份',
    protocols: ['V2Ray', 'Shadowsocks'],
    nodeRegions: '140+ 节点（含美国、日本、新加坡等主流地区，第三方资料）',
    deviceSupport: ['Windows', 'macOS', 'iOS', 'Android'],
    clientSupport: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '不限同时在线设备数',
    refundPolicy: '无公开无理由退款条款，建议先购 ¥15 月猩小包测试',
    trialPolicy: '无免费试用，¥15 月付小包适合低成本试错',
    features: [
      '明确月付 ¥15 起步门槛极低，250GB 标准版 ¥35/月性价比突出',
      '一键订阅新手友好，不限设备数，BGP 中转 + 专线备份结构均衡',
    ],
    limitations: [
      '季/年付及不限时包价格需登录官网商店页实时核对',
      '非全线路纯物理专线，建议作为日常性价比方案或搭配专线备用',
    ],
    affiliateUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    sourceUrl: 'https://fanqiangjichang.cc/brands/kuaili/',
    sourceDate: '2026-12-06',
    lastUpdated: '2026-12-07',
    sourceAttribution: '商业推广',
    relatedBrandIds: ['kosing', 'yunjiexian', 'huanqiuti'],
    brandFaqs: [
      {
        question: '快狸最便宜的月付套餐是多少？',
        answer: '参考资料记录月猩小包明确月付 ¥15（50GB/月，不限设备数），另有 ¥22（100GB）、¥35（250GB）与 ¥95（500GB）月付档。',
      },
    ],
  },
  {
    brandId: 'kosing',
    slug: 'kosing',
    archiveNo: '06',
    recommendationType: '档案收录',
    name: '可信云',
    englishName: 'Kosing Cloud',
    shortName: '可信云',
    logo: '/images/brands/kosing.png',
    introduction:
      '可信云（Kosing Cloud）定位隐私优先的 IEPL 专线机场，支持 VLESS 与 Trojan 现代协议，强调无日志记录与匿名支付选项。提供 110+ 节点，月付 ¥15 起（60GB/月），并有 ¥96 轻量年付档。',
    brandPositioning: '隐私优先 · VLESS / Trojan · IEPL 专线',
    monthlyPrice: '¥15/月 起（60GB）',
    annualPrice: '¥96/年（60GB/月轻量年付档）',
    traffic: '60GB / 150GB / 300GB / 600GB 月付可选',
    trafficMultiplier: '以官网节点实时标注为准',
    discountCode: 'kxy80',
    discountDescription: '8 折优惠码 kxy80（下单前请核对适用套餐档位）',
    routeType: 'IEPL 跨境专线',
    protocols: ['VLESS', 'Trojan'],
    nodeRegions: '110+ 节点（含美国、日本、新加坡等主流地区，第三方资料）',
    deviceSupport: ['Windows', 'macOS', 'iOS', 'Android'],
    clientSupport: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '全平台支持（具体同时在线数以官网条款为准）',
    refundPolicy: '无公开无理由退款条款，强调无日志政策与匿名支付',
    trialPolicy: '无免费试用',
    features: [
      '采用 VLESS / Trojan 现代协议并支持匿名支付，注重连接隐私保护',
      'IEPL 专线明确月付 ¥15 起步，叠加 8 折码 kxy80 门槛亲民',
    ],
    limitations: [
      '同时在线设备并发数与节点倍率需在官网套餐详情确认',
    ],
    affiliateUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    sourceUrl: 'https://fanqiangjichang.cc/brands/kexinyun/',
    sourceDate: '2026-12-06',
    lastUpdated: '2026-12-09',
    sourceAttribution: '商业推广',
    relatedBrandIds: ['lightyear', 'kuaili', 'edgenova'],
    brandFaqs: [
      {
        question: '可信云支持哪些协议和优惠码？',
        answer: '支持 VLESS 与 Trojan 协议，参考资料记录 8 折优惠码为 kxy80。',
      },
    ],
  },
  {
    brandId: 'yunjiexian',
    slug: 'yunjiexian',
    archiveNo: '07',
    recommendationType: '档案收录',
    name: '云界线',
    englishName: 'YunJieXian',
    shortName: '云界线',
    logo: '/images/brands/yunjiexian.png',
    introduction:
      '云界线（YunJieXian）提供 IEPL 基础专线与 120+ 节点，采用 Shadowsocks / Trojan 协议。月付原价 ¥22 起，使用 7 折优惠码 yjx888 后约 ¥15.40/月起，定位于轻量日常浏览或第二条备用专线。',
    brandPositioning: 'IEPL 基础专线 · 7 折后 ¥15.40/月起 · 轻量备用',
    monthlyPrice: '原价 ¥22/月（7折 ¥15.40/月起）',
    traffic: '以官网实时档位为准',
    trafficMultiplier: '以官网节点实时标注为准',
    discountCode: 'yjx888',
    discountDescription: '7 折优惠码 yjx888（基础月付折后约 ¥15.40/月起）',
    routeType: 'IEPL 基础专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeRegions: '120+ 节点（含美国、日本、新加坡等主流地区，第三方资料）',
    deviceSupport: ['Windows', 'macOS', 'iOS', 'Android'],
    clientSupport: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '全平台支持（并发数以官网为准）',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    trialPolicy: '无免费试用',
    features: [
      '7 折优惠码 yjx888 折扣力度较大，折后 ¥15.40 即可接入 IEPL 基础专线',
      'Shadowsocks / Trojan 协议兼容性广，适合轻量日常与备用订阅',
      '已核实标准 HTTPS 注册网关可正常访问（2026-12-07 实测 HTTP 200）',
    ],
    limitations: [
      '具体月流量配额与长周期档位需登录官网商店页查看实时上架项',
      '定位轻量与备用场景，超大流量重度下载建议对比高配档位',
    ],
    affiliateUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    sourceUrl: 'https://fanqiangjichang.cc/brands/yunjiexian/',
    sourceDate: '2026-12-06',
    lastUpdated: '2026-12-07',
    sourceAttribution: '商业推广',
    relatedBrandIds: ['huanqiuti', 'shandianshu', 'kuaili'],
    brandFaqs: [
      {
        question: '云界线的 7 折优惠码是什么？',
        answer: '参考资料核实优惠码为 yjx888，月付原价 ¥22 折后约 ¥15.40/月起。',
      },
    ],
  },
  {
    brandId: 'dalaoyun',
    slug: 'dalaoyun',
    archiveNo: '08',
    recommendationType: '档案收录',
    name: '大佬云',
    englishName: 'DaLaoYun',
    shortName: '大佬云',
    logo: '/images/brands/dalaoyun.png',
    introduction:
      '大佬云（DaLaoYun）采用多线 IEPL 专线与多地 BGP 节点融合架构，拥有 180+ 全球节点，支持家庭与多终端同时在线共享。月付原价 ¥23 起，配合 7 折码 dly88 折后约 ¥16.10/月起。',
    brandPositioning: '多线 IEPL + 多地 BGP · 180+ 节点 · 家庭多端共享',
    monthlyPrice: '原价 ¥23/月（7折 ¥16.10/月起）',
    traffic: '以官网实时档位为准',
    trafficMultiplier: '以官网节点实时标注为准',
    discountCode: 'dly88',
    discountDescription: '7 折优惠码 dly88（月付折后约 ¥16.10/月起）',
    routeType: '多线 IEPL 专线 + 多地 BGP 节点',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeRegions: '180+ 全球主流节点（第三方资料）',
    deviceSupport: ['Windows', 'macOS', 'iOS', 'Android'],
    clientSupport: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '支持多终端同时在线使用（家庭多端共享）',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    trialPolicy: '无免费试用',
    features: [
      '180+ 全球节点覆盖面较广，支持多终端家庭共享使用',
      '多线 IEPL + 多地 BGP 架构，使用 7 折码 dly88 后仅 ¥16.10/月起',
    ],
    limitations: [
      '各档位精确月流量配额需登录官网商店页确认',
    ],
    affiliateUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    sourceUrl: 'https://fanqiangjichang.cc/brands/dalaoyun/',
    sourceDate: '2026-12-06',
    lastUpdated: '2026-12-07',
    sourceAttribution: '商业推广',
    relatedBrandIds: ['edgenova', 'speedworld', 'shandianshu'],
    brandFaqs: [
      {
        question: '大佬云的优惠码是多少？支持多设备吗？',
        answer: '参考资料核实 7 折优惠码为 dly88（月付折后约 ¥16.10/月起），支持多终端同时在线使用。',
      },
    ],
  },
  {
    brandId: 'huanqiuti',
    slug: 'huanqiuti',
    archiveNo: '09',
    recommendationType: '档案收录',
    name: '环球梯',
    englishName: 'HuanQiuTi',
    shortName: '环球梯',
    logo: '/images/brands/huanqiuti.webp',
    introduction:
      '环球梯（HuanQiuTi）采用 BGP 中转结合 IEPL 专线架构，覆盖 100+ 主流热门地区节点，定位上手简单、适合首次尝试与轻办公场景。月付原价 ¥22 起，使用 7 折码 HQ66 后约 ¥15.40/月起。',
    brandPositioning: 'BGP 中转 + IEPL 专线 · 7 折后 ¥15.40/月起 · 新手轻办公',
    monthlyPrice: '原价 ¥22/月（7折 ¥15.40/月起）',
    traffic: '以官网实时档位为准',
    trafficMultiplier: '以官网节点实时标注为准',
    discountCode: 'HQ66',
    discountDescription: '7 折优惠码 HQ66（折后约 ¥15.40/月起）',
    routeType: 'BGP 中转 + IEPL 专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeRegions: '100+ 主流热门地区节点（冷门小众国家覆盖较少，第三方资料）',
    deviceSupport: ['Windows', 'macOS', 'iOS', 'Android'],
    clientSupport: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    trialPolicy: '无免费试用',
    features: [
      '聚焦港/日/新/美等热门地区节点，导入配置门槛低',
      '配合 7 折优惠码 HQ66 后月付入门成本仅 ¥15.40 起',
    ],
    limitations: [
      '冷门小众国家节点覆盖较少，适合以主流地区为主的用户',
    ],
    affiliateUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    sourceUrl: 'https://fanqiangjichang.cc/brands/huanqiuti/',
    sourceDate: '2026-12-06',
    lastUpdated: '2026-12-07',
    sourceAttribution: '商业推广',
    relatedBrandIds: ['yunjiexian', 'kuaili', 'shenxing'],
    brandFaqs: [
      {
        question: '环球梯的 7 折优惠码是什么？',
        answer: '参考资料核实优惠码为 HQ66，原价 ¥22/月折后约 ¥15.40/月起。',
      },
    ],
  },
  {
    brandId: 'shandianshu',
    slug: 'shandianshu',
    archiveNo: '10',
    recommendationType: '档案收录',
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    shortName: '闪电鼠',
    logo: '/images/brands/shandianshu.webp',
    introduction:
      '闪电鼠（ShanDianShu）主打 IEPL 双入口冗余专线架构，降低单入口故障对日常办公与 4K 流媒体的影响。提供 110+ 节点，月付原价 ¥22 起，配合 7 折优惠码 sd88 折后约 ¥15.40/月起。',
    brandPositioning: 'IEPL 双入口冗余专线 · 7 折后 ¥15.40/月起',
    monthlyPrice: '原价 ¥22/月（7折 ¥15.40/月起）',
    traffic: '以官网实时档位为准',
    trafficMultiplier: '以官网节点实时标注为准',
    discountCode: 'sd88',
    discountDescription: '7 折优惠码 sd88（月付折后约 ¥15.40/月起）',
    routeType: 'IEPL 双入口冗余专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeRegions: '110+ 主流热门地区节点（第三方资料）',
    deviceSupport: ['Windows', 'macOS', 'iOS', 'Android'],
    clientSupport: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    trialPolicy: '无免费试用',
    features: [
      'IEPL 双入口冗余设计，单入口检修或波动时可快速切换',
      '叠加 7 折优惠码 sd88 后 ¥15.40/月起，兼顾稳定办公与 4K 观影',
    ],
    limitations: [
      '各档位精确月流量明细需在官网结算页实时查看',
    ],
    affiliateUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    sourceUrl: 'https://fanqiangjichang.cc/brands/shandianshu/',
    sourceDate: '2026-12-06',
    lastUpdated: '2026-12-07',
    sourceAttribution: '商业推广',
    relatedBrandIds: ['dalaoyun', 'yunjiexian', 'liulianyun'],
    brandFaqs: [
      {
        question: '闪电鼠的双入口专线有什么作用？',
        answer: '当单一国内入口机房维护或晚高峰拥堵时，双入口冗余设计有助于降低全线中断风险；优惠码为 sd88。',
      },
    ],
  },
  {
    brandId: 'liulianyun',
    slug: 'liulianyun',
    archiveNo: '11',
    recommendationType: '档案收录',
    name: '榴莲云',
    englishName: 'LiuLianYun',
    shortName: '榴莲云',
    logo: '/images/brands/liulianyun.png',
    introduction:
      '榴莲云（LiuLianYun）采用 IPLC / IEPL 组合专线，提供 120+ 节点，地区分布均衡，侧重高清流媒体与日常浏览。月付原价 ¥24 起，使用 7 折码 ll88 后约 ¥16.80/月起。',
    brandPositioning: 'IPLC / IEPL 组合专线 · 地区均衡 · 7 折后 ¥16.80/月起',
    monthlyPrice: '原价 ¥24/月（7折 ¥16.80/月起）',
    traffic: '以官网实时档位为准',
    trafficMultiplier: '以官网节点实时标注为准',
    discountCode: 'll88',
    discountDescription: '7 折优惠码 ll88（月付折后约 ¥16.80/月起）',
    routeType: 'IPLC / IEPL 组合专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeRegions: '120+ 均衡分布节点（含美国、日本、新加坡等主流地区，第三方资料）',
    deviceSupport: ['Windows', 'macOS', 'iOS', 'Android'],
    clientSupport: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    refundPolicy: '无公开无理由退款条款；提示官方推广入口为 HTTP 协议，请使用独立密码',
    trialPolicy: '无免费试用',
    features: [
      'IPLC / IEPL 组合专线，120+ 节点地区均衡，侧重高清流媒体观看',
      '严格保留原始 HTTP 注册入口（http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v）',
    ],
    limitations: [
      '官方推广入口为 HTTP 链接，注册时请务必使用独立随机密码与独立邮箱',
    ],
    affiliateUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    sourceUrl: 'https://fanqiangjichang.cc/brands/liulianyun/',
    sourceDate: '2026-12-06',
    lastUpdated: '2026-12-07',
    sourceAttribution: '商业推广',
    relatedBrandIds: ['shandianshu', 'shenxing', 'edgenova'],
    brandFaqs: [
      {
        question: '榴莲云的优惠码和入口注意事项是什么？',
        answer: '7 折优惠码为 ll88（月付折后约 ¥16.80/月起）；因官方入口为 HTTP 协议，注册时建议使用独立邮箱与独立密码。',
      },
    ],
  },
  {
    brandId: 'shenxing',
    slug: 'shenxing',
    archiveNo: '12',
    recommendationType: '档案收录',
    name: '神行加速',
    englishName: 'ShenXing',
    shortName: '神行加速',
    logo: '/images/brands/shenxing.png',
    introduction:
      '神行加速（ShenXing）采用 IEPL 智能选路专线，针对移动蜂窝网络与 Wi-Fi 频繁切换场景做连接优化，覆盖 100+ 主流节点。月付原价 ¥23 起，使用 7 折优惠码 sx0077 后约 ¥16.10/月起。',
    brandPositioning: 'IEPL 智能选路 · 移动网络切换优化 · 7 折后 ¥16.10/月起',
    monthlyPrice: '原价 ¥23/月（7折 ¥16.10/月起）',
    traffic: '以官网实时档位为准',
    trafficMultiplier: '以官网节点实时标注为准',
    discountCode: 'sx0077',
    discountDescription: '7 折优惠码 sx0077（月付折后约 ¥16.10/月起）',
    routeType: 'IEPL 智能选路专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeRegions: '100+ 主流热门地区节点（第三方资料）',
    deviceSupport: ['Windows', 'macOS', 'iOS', 'Android'],
    clientSupport: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '手机、平板与桌面全平台支持（并发以官网为准）',
    refundPolicy: '无公开无理由退款条款，建议先月付验证',
    trialPolicy: '无免费试用',
    features: [
      '针对手机 4G/5G 与 Wi-Fi 频繁切换场景做智能选路优化',
      '叠加 7 折优惠码 sx0077 后仅 ¥16.10/月起（网关描述标注 River VPN 线路检测）',
    ],
    limitations: [
      '冷门国家覆盖相对有限，主要适合日常主流地区移动办公与浏览',
    ],
    affiliateUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    sourceUrl: 'https://fanqiangjichang.cc/brands/shenxingjiasu/',
    sourceDate: '2026-12-06',
    lastUpdated: '2026-12-07',
    sourceAttribution: '商业推广',
    relatedBrandIds: ['huanqiuti', 'liulianyun', 'jilianyun'],
    brandFaqs: [
      {
        question: '神行加速的优惠码是什么？适合手机端吗？',
        answer: '7 折优惠码为 sx0077（折后 ¥16.10/月起），针对移动端蜂窝与 Wi-Fi 切换做了智能选路优化。',
      },
    ],
  },
];

function enrichBrand(brand: VpnBrandRecord): EnrichedVpnBrand {
  const affiliate = getAffiliateBySlug(brand.slug)!;
  const logoMeta = LOGO_MANIFEST[brand.brandId]!;
  const sourceDiff = BRAND_SOURCES[brand.brandId]!;
  return {
    ...brand,
    affiliate,
    logoMeta,
    sourceDiff,
    detailUrl: `/brands/${brand.slug}/`,
  };
}

export const VPN_BRANDS: EnrichedVpnBrand[] = RAW_BRANDS.map(enrichBrand);

export function getAllBrands(): EnrichedVpnBrand[] {
  return VPN_BRANDS;
}

export function getTop3Brands(): EnrichedVpnBrand[] {
  return VPN_BRANDS.filter((b) => typeof b.editorialOrder === 'number').sort(
    (a, b) => (a.editorialOrder ?? 99) - (b.editorialOrder ?? 99)
  );
}

export function getArchiveOnlyBrands(): EnrichedVpnBrand[] {
  return VPN_BRANDS.filter((b) => typeof b.editorialOrder !== 'number');
}

export function getBrandBySlug(slug: string): EnrichedVpnBrand | undefined {
  return VPN_BRANDS.find((b) => b.slug === slug);
}

export function getRelatedBrands(brand: EnrichedVpnBrand): EnrichedVpnBrand[] {
  return brand.relatedBrandIds
    .map((id) => VPN_BRANDS.find((b) => b.brandId === id))
    .filter((b): b is EnrichedVpnBrand => Boolean(b));
}
