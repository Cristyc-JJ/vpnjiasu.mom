import { getAllBrands, type EnrichedVpnBrand } from './vpn-brands';

export type BillingCycle = 'monthly' | 'quarterly' | 'semiannual' | 'annual' | 'onetime';

export interface VpnPlanRecord {
  planId: string;
  brandId: string;
  planName: string;
  billingCycle: BillingCycle;
  actualPrice: number;
  /** 仅针对周期性套餐折算；一次性套餐严禁折算为月付 */
  monthlyEquivalent?: number;
  monthlyTrafficGB?: number;
  totalTrafficGB?: number;
  /** 每 GB 成本 = actualPrice / totalTrafficGB */
  costPerGB?: number;
  trafficMultiplier: string;
  trafficReset: string;
  validity: string;
  deviceLimit: string;
  lineType: string;
  discountCode?: string;
  sourceUrl: string;
  sourceDate: string;
  note?: string;
}

export interface VpnPlanTier {
  planName: string;
  traffic: string;
  monthlyPrice?: string;
  quarterlyPrice?: string;
  semiAnnualPrice?: string;
  annualPrice?: string;
  oneTimePrice?: string;
  note?: string;
}

export interface VpnPlanSummaryRow {
  brand: EnrichedVpnBrand;
  monthlyPrice?: string;
  monthlyNum?: number;
  monthlyTraffic?: string;
  quarterlyPrice?: string;
  semiAnnualPrice?: string;
  annualPrice?: string;
  annualNum?: number;
  annualMonthlyTraffic?: string;
  oneTimePrice?: string;
  costPerGBBest?: number;
  traffic?: string;
  discountCode?: string;
  hasSourceDiff: boolean;
}

function calcMonthlyEq(cycle: BillingCycle, price: number): number | undefined {
  if (cycle === 'monthly') return price;
  if (cycle === 'quarterly') return Number((price / 3).toFixed(2));
  if (cycle === 'semiannual') return Number((price / 6).toFixed(2));
  if (cycle === 'annual') return Number((price / 12).toFixed(2));
  return undefined; // 一次性套餐不得计算成月付
}

function makePlan(
  planId: string,
  brandId: string,
  planName: string,
  billingCycle: BillingCycle,
  actualPrice: number,
  opts: {
    monthlyTrafficGB?: number;
    totalTrafficGB?: number;
    trafficMultiplier?: string;
    trafficReset?: string;
    validity?: string;
    deviceLimit?: string;
    lineType: string;
    discountCode?: string;
    sourceUrl: string;
    sourceDate?: string;
    note?: string;
  }
): VpnPlanRecord {
  const totalTrafficGB =
    opts.totalTrafficGB ??
    (opts.monthlyTrafficGB
      ? billingCycle === 'monthly'
        ? opts.monthlyTrafficGB
        : billingCycle === 'quarterly'
          ? opts.monthlyTrafficGB * 3
          : billingCycle === 'semiannual'
            ? opts.monthlyTrafficGB * 6
            : billingCycle === 'annual'
              ? opts.monthlyTrafficGB * 12
              : opts.monthlyTrafficGB
      : undefined);

  const costPerGB =
    totalTrafficGB && totalTrafficGB > 0
      ? Number((actualPrice / totalTrafficGB).toFixed(2))
      : undefined;

  return {
    planId,
    brandId,
    planName,
    billingCycle,
    actualPrice,
    monthlyEquivalent: calcMonthlyEq(billingCycle, actualPrice),
    monthlyTrafficGB: opts.monthlyTrafficGB,
    totalTrafficGB,
    costPerGB,
    trafficMultiplier: opts.trafficMultiplier ?? '以官网节点实时标注为准',
    trafficReset:
      opts.trafficReset ??
      (billingCycle === 'onetime' ? '一次性购买，不按月重置' : '按月重置'),
    validity:
      opts.validity ??
      (billingCycle === 'monthly'
        ? '30 天'
        : billingCycle === 'quarterly'
          ? '90 天'
          : billingCycle === 'semiannual'
            ? '180 天'
            : billingCycle === 'annual'
              ? '365 天'
              : '长期有效（不限时）'),
    deviceLimit: opts.deviceLimit ?? '以官网条款为准',
    lineType: opts.lineType,
    discountCode: opts.discountCode,
    sourceUrl: opts.sourceUrl,
    sourceDate: opts.sourceDate ?? '2026-12-06',
    note: opts.note,
  };
}

/**
 * 完整可计算套餐数据库（涵盖 12 家品牌已核实公开报价）
 */
export const ALL_PLAN_RECORDS: VpnPlanRecord[] = [
  // 01 边缘节点
  makePlan('edgenova-std-m', 'edgenova', '极界·标准套餐', 'monthly', 22, {
    monthlyTrafficGB: 120,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全线 IPLC 专线',
    discountCode: 'xk808',
    sourceUrl: 'https://fanqiangjichang.cc/brands/bianyuanjiedian/',
    note: '8折码 xk808 折后约 ¥17.6/月',
  }),
  makePlan('edgenova-lim-y-a', 'edgenova', '限时年付套餐（来源A）', 'annual', 89, {
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全线 IPLC 专线',
    sourceUrl: 'https://fanqiangjichang.cc/brands/bianyuanjiedian/',
    note: '年付标价 ¥89/年（月均 ¥7.42）；来源B记录为 ¥98/年（45GB/月）',
  }),
  makePlan('edgenova-lim-y-b', 'edgenova', '限时年付套餐（来源B）', 'annual', 98, {
    monthlyTrafficGB: 45,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全线 IPLC 专线',
    discountCode: 'xk808',
    sourceUrl: 'https://gaosuvpn.org/brands/edgenova/',
    sourceDate: '2026-12-05',
    note: '来源B标注 45GB/月，折后约 ¥78.4/年',
  }),
  makePlan('edgenova-ot-a', 'edgenova', '不限时流量套餐（来源A）', 'onetime', 168, {
    totalTrafficGB: 200,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全线 IPLC 专线',
    sourceUrl: 'https://fanqiangjichang.cc/brands/bianyuanjiedian/',
    note: '200GB 一次性；来源B记录为 ¥100/100GB',
  }),
  makePlan('edgenova-ot-b', 'edgenova', '永久不限时100G（来源B）', 'onetime', 100, {
    totalTrafficGB: 100,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全线 IPLC 专线',
    sourceUrl: 'https://gaosuvpn.org/brands/edgenova/',
    sourceDate: '2026-12-05',
  }),

  // 02 极连云
  makePlan('jilianyun-base-m', 'jilianyun', '极连云·基础套餐', 'monthly', 18, {
    monthlyTrafficGB: 100,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全 IPLC 专线 + 多站 BGP 中转',
    discountCode: 'JLY888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/jilianyun/',
  }),
  makePlan('jilianyun-base-y', 'jilianyun', '极连云·基础套餐（年付）', 'annual', 172.8, {
    monthlyTrafficGB: 100,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全 IPLC 专线 + 多站 BGP 中转',
    discountCode: 'JLY888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/jilianyun/',
  }),
  makePlan('jilianyun-pro-m', 'jilianyun', '极连云·进阶套餐', 'monthly', 32, {
    monthlyTrafficGB: 200,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全 IPLC 专线 + 多站 BGP 中转',
    discountCode: 'JLY888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/jilianyun/',
  }),
  makePlan('jilianyun-flag-m', 'jilianyun', '极连云·旗舰套餐', 'monthly', 61, {
    monthlyTrafficGB: 500,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全 IPLC 专线 + 多站 BGP 中转',
    discountCode: 'JLY888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/jilianyun/',
  }),
  makePlan('jilianyun-vip-m', 'jilianyun', '极连云·尊享套餐', 'monthly', 122, {
    monthlyTrafficGB: 1024,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全 IPLC 专线 + 多站 BGP 中转',
    discountCode: 'JLY888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/jilianyun/',
  }),
  makePlan('jilianyun-lim-y', 'jilianyun', '限时年付套餐体验', 'annual', 96, {
    monthlyTrafficGB: 60,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全 IPLC 专线 + 多站 BGP 中转',
    sourceUrl: 'https://fanqiangjichang.cc/brands/jilianyun/',
  }),
  makePlan('jilianyun-ot', 'jilianyun', '极连云·不限时套餐', 'onetime', 399, {
    totalTrafficGB: 600,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全 IPLC 专线 + 多站 BGP 中转',
    sourceUrl: 'https://fanqiangjichang.cc/brands/jilianyun/',
  }),

  // 03 光年梯
  makePlan('lightyear-in-m', 'lightyear', '光年梯 入门版', 'monthly', 18, {
    monthlyTrafficGB: 110,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全程 IPLC 物理专线',
    discountCode: 'GNT80',
    sourceUrl: 'https://fanqiangjichang.cc/brands/guangnianti/',
  }),
  makePlan('lightyear-in-y', 'lightyear', '光年梯 入门版（年付）', 'annual', 172.8, {
    monthlyTrafficGB: 110,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全程 IPLC 物理专线',
    discountCode: 'GNT80',
    sourceUrl: 'https://fanqiangjichang.cc/brands/guangnianti/',
  }),
  makePlan('lightyear-adv-m', 'lightyear', '光年梯 晋级版', 'monthly', 34, {
    monthlyTrafficGB: 220,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全程 IPLC 物理专线',
    discountCode: 'GNT80',
    sourceUrl: 'https://fanqiangjichang.cc/brands/guangnianti/',
  }),
  makePlan('lightyear-pro-m', 'lightyear', '光年梯 专业版', 'monthly', 68, {
    monthlyTrafficGB: 450,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全程 IPLC 物理专线',
    discountCode: 'GNT80',
    sourceUrl: 'https://fanqiangjichang.cc/brands/guangnianti/',
  }),
  makePlan('lightyear-ult-m', 'lightyear', '光年梯 至尊版', 'monthly', 130, {
    monthlyTrafficGB: 900,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '全程 IPLC 物理专线',
    discountCode: 'GNT80',
    sourceUrl: 'https://fanqiangjichang.cc/brands/guangnianti/',
  }),
  makePlan('lightyear-lim-y', 'lightyear', '年付限时套餐', 'annual', 89, {
    monthlyTrafficGB: 50,
    trafficMultiplier: '1x',
    trafficReset: '每 30 天按购买日重置',
    deviceLimit: '不限设备数',
    lineType: '全程 IPLC 物理专线',
    sourceUrl: 'https://fanqiangjichang.cc/brands/guangnianti/',
  }),
  makePlan('lightyear-priv-m', 'lightyear', '独享私人专线节点', 'monthly', 680, {
    monthlyTrafficGB: 500,
    trafficMultiplier: '1x',
    deviceLimit: '不限设备数',
    lineType: '独享私人 IPLC 专线',
    sourceUrl: 'https://fanqiangjichang.cc/brands/guangnianti/',
  }),

  // 04 速界
  makePlan('speedworld-1-m', 'speedworld', '极速版（月付）', 'monthly', 25, {
    monthlyTrafficGB: 150,
    deviceLimit: '不限设备数（含 PS/Xbox）',
    lineType: 'IEPL 企业级专线',
    discountCode: 'sujie888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/sujie/',
  }),
  makePlan('speedworld-1-q', 'speedworld', '极速版（季付）', 'quarterly', 71, {
    monthlyTrafficGB: 150,
    deviceLimit: '不限设备数',
    lineType: 'IEPL 企业级专线',
    discountCode: 'sujie888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/sujie/',
  }),
  makePlan('speedworld-1-s', 'speedworld', '极速版（半年付）', 'semiannual', 135, {
    monthlyTrafficGB: 150,
    deviceLimit: '不限设备数',
    lineType: 'IEPL 企业级专线',
    discountCode: 'sujie888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/sujie/',
  }),
  makePlan('speedworld-1-y', 'speedworld', '极速版（年付）', 'annual', 255, {
    monthlyTrafficGB: 150,
    deviceLimit: '不限设备数',
    lineType: 'IEPL 企业级专线',
    discountCode: 'sujie888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/sujie/',
  }),
  makePlan('speedworld-2-m', 'speedworld', '超速版（月付）', 'monthly', 50, {
    monthlyTrafficGB: 300,
    deviceLimit: '不限设备数',
    lineType: 'IEPL 企业级专线',
    discountCode: 'sujie888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/sujie/',
  }),
  makePlan('speedworld-3-m', 'speedworld', '光速版（月付）', 'monthly', 100, {
    monthlyTrafficGB: 600,
    deviceLimit: '不限设备数',
    lineType: 'IEPL 企业级专线',
    discountCode: 'sujie888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/sujie/',
  }),
  makePlan('speedworld-4-m', 'speedworld', '跃迁版（月付）', 'monthly', 200, {
    monthlyTrafficGB: 1200,
    deviceLimit: '不限设备数',
    lineType: 'IEPL 企业级专线',
    discountCode: 'sujie888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/sujie/',
  }),

  // 05 快狸
  makePlan('kuaili-1-m', 'kuaili', '月猩小包', 'monthly', 15, {
    monthlyTrafficGB: 50,
    deviceLimit: '不限设备数',
    lineType: 'BGP 三网优化中转 + 专线备份',
    discountCode: 'kl888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/kuaili/',
  }),
  makePlan('kuaili-2-m', 'kuaili', '小狸基础版', 'monthly', 22, {
    monthlyTrafficGB: 100,
    deviceLimit: '不限设备数',
    lineType: 'BGP 三网优化中转 + 专线备份',
    discountCode: 'kl888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/kuaili/',
  }),
  makePlan('kuaili-3-m', 'kuaili', '灵狸标准版', 'monthly', 35, {
    monthlyTrafficGB: 250,
    deviceLimit: '不限设备数',
    lineType: 'BGP 三网优化中转 + 专线备份',
    discountCode: 'kl888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/kuaili/',
  }),
  makePlan('kuaili-4-m', 'kuaili', '夜狸强化版', 'monthly', 95, {
    monthlyTrafficGB: 500,
    deviceLimit: '不限设备数',
    lineType: 'BGP 三网优化中转 + 专线备份',
    discountCode: 'kl888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/kuaili/',
  }),

  // 06 可信云
  makePlan('kosing-mini-m', 'kosing', '月付小流量包', 'monthly', 15, {
    monthlyTrafficGB: 60,
    lineType: 'IEPL 跨境专线',
    discountCode: 'kxy80',
    sourceUrl: 'https://fanqiangjichang.cc/brands/kexinyun/',
  }),
  makePlan('kosing-mini-y', 'kosing', '轻量年付档', 'annual', 96, {
    monthlyTrafficGB: 60,
    lineType: 'IEPL 跨境专线',
    discountCode: 'kxy80',
    sourceUrl: 'https://fanqiangjichang.cc/brands/kexinyun/',
  }),
  makePlan('kosing-base-m', 'kosing', '基础版', 'monthly', 25, {
    monthlyTrafficGB: 150,
    lineType: 'IEPL 跨境专线',
    discountCode: 'kxy80',
    sourceUrl: 'https://fanqiangjichang.cc/brands/kexinyun/',
  }),
  makePlan('kosing-std-m', 'kosing', '标准版', 'monthly', 50, {
    monthlyTrafficGB: 300,
    lineType: 'IEPL 跨境专线',
    discountCode: 'kxy80',
    sourceUrl: 'https://fanqiangjichang.cc/brands/kexinyun/',
  }),
  makePlan('kosing-pro-m', 'kosing', '专业版', 'monthly', 100, {
    monthlyTrafficGB: 600,
    lineType: 'IEPL 跨境专线',
    discountCode: 'kxy80',
    sourceUrl: 'https://fanqiangjichang.cc/brands/kexinyun/',
  }),

  // 07-12 仅公开月付起步价的品牌
  makePlan('yunjiexian-base-m', 'yunjiexian', 'IEPL 基础方案（原价）', 'monthly', 22, {
    lineType: 'IEPL 基础专线',
    discountCode: 'yjx888',
    sourceUrl: 'https://fanqiangjichang.cc/brands/yunjiexian/',
    note: '7折码 yjx888 折后约 ¥15.40/月起',
  }),
  makePlan('dalaoyun-base-m', 'dalaoyun', '多线 IEPL 起步档（原价）', 'monthly', 23, {
    deviceLimit: '支持家庭多终端共享',
    lineType: '多线 IEPL 专线 + 多地 BGP',
    discountCode: 'dly88',
    sourceUrl: 'https://fanqiangjichang.cc/brands/dalaoyun/',
    note: '7折码 dly88 折后约 ¥16.10/月起',
  }),
  makePlan('huanqiuti-base-m', 'huanqiuti', 'BGP+IEPL 入门档（原价）', 'monthly', 22, {
    lineType: 'BGP 中转 + IEPL 专线',
    discountCode: 'HQ66',
    sourceUrl: 'https://fanqiangjichang.cc/brands/huanqiuti/',
    note: '7折码 HQ66 折后约 ¥15.40/月起',
  }),
  makePlan('shandianshu-base-m', 'shandianshu', 'IEPL 双入口主线档（原价）', 'monthly', 22, {
    lineType: 'IEPL 双入口冗余专线',
    discountCode: 'sd88',
    sourceUrl: 'https://fanqiangjichang.cc/brands/shandianshu/',
    note: '7折码 sd88 折后约 ¥15.40/月起',
  }),
  makePlan('liulianyun-base-m', 'liulianyun', 'IPLC/IEPL 组合档（原价）', 'monthly', 24, {
    lineType: 'IPLC / IEPL 组合专线',
    discountCode: 'll88',
    sourceUrl: 'https://fanqiangjichang.cc/brands/liulianyun/',
    note: '7折码 ll88 折后约 ¥16.80/月起',
  }),
  makePlan('shenxing-base-m', 'shenxing', 'IEPL 智能选路档（原价）', 'monthly', 23, {
    lineType: 'IEPL 智能选路专线',
    discountCode: 'sx0077',
    sourceUrl: 'https://fanqiangjichang.cc/brands/shenxingjiasu/',
    note: '7折码 sx0077 折后约 ¥16.10/月起',
  }),
];

/** 保留兼容各品牌详情页使用的分列套餐表 */
export const BRAND_PLAN_TIERS: Record<string, VpnPlanTier[]> = {
  edgenova: [
    { planName: '极界·标准套餐', traffic: '120 GB / 月（1x 倍率）', monthlyPrice: '¥22（8折 ¥17.6）', note: '优惠码 xk808；季/半年/年付以官网结算页为准' },
    { planName: '限时年付套餐', traffic: '以官网为准（来源B标注 45GB/月）', annualPrice: '¥89/年（来源A）｜¥98/年（来源B）', note: '年付标价，非月付；两站记录存在版本差异' },
    { planName: '不限时流量套餐', traffic: '200GB（来源A）｜100GB（来源B）', oneTimePrice: '¥168/200GB（来源A）｜¥100/100GB（来源B）', note: '一次性购买、不按月重置' },
  ],
  jilianyun: [
    { planName: '极连云·基础套餐', traffic: '100 GB / 月（1x）', monthlyPrice: '¥18', annualPrice: '¥172.8', note: '1年8折 / 2年7折 / 3年6折' },
    { planName: '极连云·进阶套餐', traffic: '200 GB / 月（1x）', monthlyPrice: '¥32', annualPrice: '¥307.2' },
    { planName: '极连云·旗舰套餐', traffic: '500 GB / 月（1x）', monthlyPrice: '¥61', annualPrice: '¥585.6' },
    { planName: '极连云·尊享套餐', traffic: '1.0 TB / 月（1x）', monthlyPrice: '¥122', annualPrice: '¥1171.2' },
    { planName: '限时年付套餐体验', traffic: '60 GB / 月（1x）', annualPrice: '¥96', note: '轻量年付体验档' },
    { planName: '极连云·不限时套餐', traffic: '600 GB（一次性）', oneTimePrice: '¥399', note: '不自动重置' },
  ],
  lightyear: [
    { planName: '光年梯 入门版', traffic: '110 GB / 月（1x）', monthlyPrice: '¥18', annualPrice: '¥172.8', note: '8折码 GNT80 可叠加长周期折扣' },
    { planName: '光年梯 晋级版', traffic: '220 GB / 月（1x）', monthlyPrice: '¥34', annualPrice: '¥326.4' },
    { planName: '光年梯 专业版', traffic: '450 GB / 月（1x）', monthlyPrice: '¥68', annualPrice: '¥652.8' },
    { planName: '光年梯 至尊版', traffic: '900 GB / 月（1x）', monthlyPrice: '¥130', annualPrice: '¥1248' },
    { planName: '年付限时套餐', traffic: '50 GB / 月（1x）', annualPrice: '¥89', note: '每 30 天按购买日重置' },
    { planName: '独享私人专线节点', traffic: '500 GB / 月（1x）', monthlyPrice: '¥680', note: '私人专线独享带宽' },
  ],
  speedworld: [
    { planName: '极速版', traffic: '150 GB / 月', monthlyPrice: '¥25（活动起步记录 ¥15）', quarterlyPrice: '¥71', semiAnnualPrice: '¥135', annualPrice: '¥255', note: '优惠码 sujie888' },
    { planName: '超速版', traffic: '300 GB / 月', monthlyPrice: '¥50', quarterlyPrice: '¥142', semiAnnualPrice: '¥270', annualPrice: '¥510' },
    { planName: '光速版', traffic: '600 GB / 月', monthlyPrice: '¥100', quarterlyPrice: '¥285', semiAnnualPrice: '¥540', annualPrice: '¥1020' },
    { planName: '跃迁版', traffic: '1200 GB / 月', monthlyPrice: '¥200', quarterlyPrice: '¥570', annualPrice: '¥2040' },
  ],
  kuaili: [
    { planName: '月猩小包', traffic: '50 GB / 月', monthlyPrice: '¥15', note: '优惠码 kl888' },
    { planName: '小狸基础版', traffic: '100 GB / 月', monthlyPrice: '¥22' },
    { planName: '灵狸标准版', traffic: '250 GB / 月', monthlyPrice: '¥35' },
    { planName: '夜狸强化版', traffic: '500 GB / 月', monthlyPrice: '¥95' },
  ],
  kosing: [
    { planName: '月付小流量包', traffic: '60 GB / 月', monthlyPrice: '¥15', annualPrice: '¥96', note: '8折码 kxy80' },
    { planName: '基础版', traffic: '150 GB / 月', monthlyPrice: '¥25' },
    { planName: '标准版', traffic: '300 GB / 月', monthlyPrice: '¥50' },
    { planName: '专业版', traffic: '600 GB / 月', monthlyPrice: '¥100' },
  ],
  yunjiexian: [{ planName: 'IEPL 基础方案', traffic: '以官网实时档位为准', monthlyPrice: '¥22（7折 ¥15.40起）', note: '7折优惠码 yjx888' }],
  dalaoyun: [{ planName: '多线 IEPL 起步档', traffic: '以官网实时档位为准', monthlyPrice: '¥23（7折 ¥16.10起）', note: '7折优惠码 dly88' }],
  huanqiuti: [{ planName: 'BGP+IEPL 入门档', traffic: '以官网实时档位为准', monthlyPrice: '¥22（7折 ¥15.40起）', note: '7折优惠码 HQ66' }],
  shandianshu: [{ planName: 'IEPL 双入口主线档', traffic: '以官网实时档位为准', monthlyPrice: '¥22（7折 ¥15.40起）', note: '7折优惠码 sd88' }],
  liulianyun: [{ planName: 'IPLC/IEPL 组合档', traffic: '以官网实时档位为准', monthlyPrice: '¥24（7折 ¥16.80起）', note: '7折优惠码 ll88' }],
  shenxing: [{ planName: 'IEPL 智能选路档', traffic: '以官网实时档位为准', monthlyPrice: '¥23（7折 ¥16.10起）', note: '7折优惠码 sx0077' }],
};

export function getBrandPlanTiers(brandId: string): VpnPlanTier[] {
  return BRAND_PLAN_TIERS[brandId] ?? [];
}

export function getPlansByBrand(brandId: string): VpnPlanRecord[] {
  return ALL_PLAN_RECORDS.filter((p) => p.brandId === brandId);
}

export function getEnrichedPlanRows(): VpnPlanSummaryRow[] {
  return getAllBrands().map((brand) => {
    const brandPlans = getPlansByBrand(brand.brandId);
    const monthlyPlans = brandPlans.filter((p) => p.billingCycle === 'monthly');
    const minMonthly = monthlyPlans.length
      ? Math.min(...monthlyPlans.map((p) => p.actualPrice))
      : undefined;
    const annualPlans = brandPlans.filter((p) => p.billingCycle === 'annual');
    const minAnnual = annualPlans.length
      ? Math.min(...annualPlans.map((p) => p.actualPrice))
      : undefined;
    const annualWithTraffic = annualPlans.find((p) => typeof p.monthlyTrafficGB === 'number');
    const firstMonthlyTraffic = monthlyPlans.find((p) => typeof p.monthlyTrafficGB === 'number');
    const costPlans = brandPlans.filter((p) => typeof p.costPerGB === 'number');
    const bestCostPerGB = costPlans.length
      ? Math.min(...costPlans.map((p) => p.costPerGB!))
      : undefined;

    return {
      brand,
      monthlyPrice: brand.monthlyPrice,
      monthlyNum: minMonthly,
      monthlyTraffic: firstMonthlyTraffic?.monthlyTrafficGB
        ? `${firstMonthlyTraffic.monthlyTrafficGB} GB/月`
        : undefined,
      quarterlyPrice: brand.quarterlyPrice,
      semiAnnualPrice: brand.semiAnnualPrice,
      annualPrice: brand.annualPrice,
      annualNum: minAnnual,
      annualMonthlyTraffic: annualWithTraffic?.monthlyTrafficGB
        ? `${annualWithTraffic.monthlyTrafficGB} GB/月`
        : undefined,
      oneTimePrice: brand.oneTimePrice,
      costPerGBBest: bestCostPerGB,
      traffic: brand.traffic,
      discountCode: brand.discountCode,
      hasSourceDiff: brand.sourceDiff.hasPriceDifference,
    };
  });
}

/* ======================== 数据驱动分类专题筛选 ======================== */

export function getCheapAirports(): EnrichedVpnBrand[] {
  // 月付原价 <= ¥18 或使用公开折扣码后 <= ¥18（边缘节点使用 xk808 折后 ¥17.6/月）
  const cheapIds = new Set(['edgenova', 'jilianyun', 'lightyear', 'kuaili', 'kosing', 'yunjiexian', 'huanqiuti', 'shandianshu', 'dalaoyun', 'shenxing']);
  return getAllBrands().filter((b) => cheapIds.has(b.brandId));
}

export function getValueAirports(): EnrichedVpnBrand[] {
  // 具备明确每 GB 成本可计算且最低单价 <= ¥0.18/GB 或 1x 倍率透明计费
  const valueIds = new Set(['edgenova', 'jilianyun', 'lightyear', 'kuaili', 'speedworld', 'kosing']);
  return getAllBrands().filter((b) => valueIds.has(b.brandId));
}

export function getLargeTrafficAirports(): EnrichedVpnBrand[] {
  // 存在 >= 500GB/月 或 >= 600GB 一次性套餐记录的品牌
  const bigIds = new Set(
    ALL_PLAN_RECORDS.filter((p) => (p.monthlyTrafficGB ?? 0) >= 500 || (p.totalTrafficGB ?? 0) >= 600).map((p) => p.brandId)
  );
  return getAllBrands().filter((b) => bigIds.has(b.brandId));
}

export function getMonthlyAirports(): EnrichedVpnBrand[] {
  const monthlyIds = new Set(ALL_PLAN_RECORDS.filter((p) => p.billingCycle === 'monthly').map((p) => p.brandId));
  return getAllBrands().filter((b) => monthlyIds.has(b.brandId));
}

export function getAnnualAirports(): EnrichedVpnBrand[] {
  const annualIds = new Set(ALL_PLAN_RECORDS.filter((p) => p.billingCycle === 'annual').map((p) => p.brandId));
  return getAllBrands().filter((b) => annualIds.has(b.brandId));
}

export function getIplcAirports(): EnrichedVpnBrand[] {
  return getAllBrands().filter((b) => b.routeType.toUpperCase().includes('IPLC'));
}

export function getIeplAirports(): EnrichedVpnBrand[] {
  return getAllBrands().filter((b) => b.routeType.toUpperCase().includes('IEPL'));
}
