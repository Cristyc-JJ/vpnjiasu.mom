export interface VpnAffiliateRecord {
  slug: string;
  brandZh: string;
  registerUrl: string;
  registerUrls?: string[];
  inviteCode: string;
  scheme: 'https' | 'http';
  gatewayStatus: 'HTTP 200 可访问（线路检测页）';
  observedTitle: string;
  checkedAt: string;
  rel: 'nofollow sponsored noopener noreferrer';
}

/**
 * 12 家机场品牌官方推广注册入口（Single Source of Truth）
 * 严格保留用户提供的原始域名、协议（含榴莲云 HTTP 入口）与邀请码，不得串用或擅自改写。
 * 实测时间：2026-12-07，全部 12 个入口均返回 HTTP 200。
 */
export const VPN_AFFILIATES: Record<string, VpnAffiliateRecord> = {
  edgenova: {
    slug: 'edgenova',
    brandZh: '边缘节点',
    registerUrl: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    registerUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    inviteCode: 'WWiIvxL9',
    scheme: 'https',
    gatewayStatus: 'HTTP 200 可访问（线路检测页）',
    observedTitle: 'edgenova 线路检测',
    checkedAt: '2026-12-07',
    rel: 'nofollow sponsored noopener noreferrer',
  },
  jilianyun: {
    slug: 'jilianyun',
    brandZh: '极连云',
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    inviteCode: 'Uc4Y2yl5',
    scheme: 'https',
    gatewayStatus: 'HTTP 200 可访问（线路检测页）',
    observedTitle: '线路检测',
    checkedAt: '2026-12-07',
    rel: 'nofollow sponsored noopener noreferrer',
  },
  lightyear: {
    slug: 'lightyear',
    brandZh: '光年梯',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=5bgItxnH',
    inviteCode: '5bgItxnH',
    scheme: 'https',
    gatewayStatus: 'HTTP 200 可访问（线路检测页）',
    observedTitle: '线路检测',
    checkedAt: '2026-12-12',
    rel: 'nofollow sponsored noopener noreferrer',
  },
  speedworld: {
    slug: 'speedworld',
    brandZh: '速界',
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    inviteCode: 'HOJbbjuY',
    scheme: 'https',
    gatewayStatus: 'HTTP 200 可访问（线路检测页）',
    observedTitle: '速界 线路检测',
    checkedAt: '2026-12-07',
    rel: 'nofollow sponsored noopener noreferrer',
  },
  kuaili: {
    slug: 'kuaili',
    brandZh: '快狸',
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    inviteCode: '531W9eSU',
    scheme: 'https',
    gatewayStatus: 'HTTP 200 可访问（线路检测页）',
    observedTitle: '快狸 线路检测',
    checkedAt: '2026-12-07',
    rel: 'nofollow sponsored noopener noreferrer',
  },
  kosing: {
    slug: 'kosing',
    brandZh: '可信云',
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    inviteCode: 'R2ekQaIx',
    scheme: 'https',
    gatewayStatus: 'HTTP 200 可访问（线路检测页）',
    observedTitle: '可信云 线路检测',
    checkedAt: '2026-12-09',
    rel: 'nofollow sponsored noopener noreferrer',
  },
  yunjiexian: {
    slug: 'yunjiexian',
    brandZh: '云界线',
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    inviteCode: 'XSJTV7XT',
    scheme: 'https',
    gatewayStatus: 'HTTP 200 可访问（线路检测页）',
    observedTitle: '云界线 线路检测',
    checkedAt: '2026-12-07',
    rel: 'nofollow sponsored noopener noreferrer',
  },
  dalaoyun: {
    slug: 'dalaoyun',
    brandZh: '大佬云',
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    inviteCode: 'LqIwc3Nf',
    scheme: 'https',
    gatewayStatus: 'HTTP 200 可访问（线路检测页）',
    observedTitle: '大佬云线路检测',
    checkedAt: '2026-12-07',
    rel: 'nofollow sponsored noopener noreferrer',
  },
  huanqiuti: {
    slug: 'huanqiuti',
    brandZh: '环球梯',
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    inviteCode: '1T3PsUTF',
    scheme: 'https',
    gatewayStatus: 'HTTP 200 可访问（线路检测页）',
    observedTitle: '环球梯线路线路检测',
    checkedAt: '2026-12-07',
    rel: 'nofollow sponsored noopener noreferrer',
  },
  shandianshu: {
    slug: 'shandianshu',
    brandZh: '闪电鼠',
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    inviteCode: 'EfJpujr9',
    scheme: 'https',
    gatewayStatus: 'HTTP 200 可访问（线路检测页）',
    observedTitle: '闪电鼠线路检测',
    checkedAt: '2026-12-07',
    rel: 'nofollow sponsored noopener noreferrer',
  },
  liulianyun: {
    slug: 'liulianyun',
    brandZh: '榴莲云',
    registerUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    inviteCode: 'cFwn3C3v',
    scheme: 'http',
    gatewayStatus: 'HTTP 200 可访问（线路检测页）',
    observedTitle: '榴莲云线路检测',
    checkedAt: '2026-12-07',
    rel: 'nofollow sponsored noopener noreferrer',
  },
  shenxing: {
    slug: 'shenxing',
    brandZh: '神行加速',
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    inviteCode: '5L345JjO',
    scheme: 'https',
    gatewayStatus: 'HTTP 200 可访问（线路检测页）',
    observedTitle: '线路检测',
    checkedAt: '2026-12-07',
    rel: 'nofollow sponsored noopener noreferrer',
  },
};

export function getAffiliateBySlug(slug: string): VpnAffiliateRecord | undefined {
  return VPN_AFFILIATES[slug];
}
