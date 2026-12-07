export interface LogoSourceRecord {
  brandId: string;
  logoPath: string;
  width: number;
  height: number;
  format: 'webp' | 'png';
  hasAlpha: boolean;
  chosenFrom: 'gaosuvpn.org' | 'fanqiangjichang.cc';
  sourceUrl: string;
}

export interface BrandSourceDiff {
  brandId: string;
  sourceAUrl: string;
  sourceADate: string;
  sourceBUrl: string;
  sourceBDate: string;
  hasPriceDifference: boolean;
  diffSummary?: string;
}

export const LOGO_MANIFEST: Record<string, LogoSourceRecord> = {
  edgenova: {
    brandId: 'edgenova',
    logoPath: '/images/brands/edgenova.webp',
    width: 1122,
    height: 1402,
    format: 'webp',
    hasAlpha: false,
    chosenFrom: 'gaosuvpn.org',
    sourceUrl: 'https://gaosuvpn.org/images/brands/edgenova.png',
  },
  jilianyun: {
    brandId: 'jilianyun',
    logoPath: '/images/brands/jilianyun.webp',
    width: 474,
    height: 474,
    format: 'webp',
    hasAlpha: false,
    chosenFrom: 'gaosuvpn.org',
    sourceUrl: 'https://gaosuvpn.org/images/brands/jlyvip.webp',
  },
  lightyear: {
    brandId: 'lightyear',
    logoPath: '/images/brands/lightyear.webp',
    width: 640,
    height: 640,
    format: 'webp',
    hasAlpha: false,
    chosenFrom: 'gaosuvpn.org',
    sourceUrl: 'https://gaosuvpn.org/images/brands/gntvip.jpg',
  },
  speedworld: {
    brandId: 'speedworld',
    logoPath: '/images/brands/speedworld.png',
    width: 1024,
    height: 884,
    format: 'png',
    hasAlpha: true,
    chosenFrom: 'gaosuvpn.org',
    sourceUrl: 'https://gaosuvpn.org/images/brands/speedworld.png',
  },
  kuaili: {
    brandId: 'kuaili',
    logoPath: '/images/brands/kuaili.png',
    width: 493,
    height: 507,
    format: 'png',
    hasAlpha: true,
    chosenFrom: 'gaosuvpn.org',
    sourceUrl: 'https://gaosuvpn.org/images/brands/kuaili.png',
  },
  kosing: {
    brandId: 'kosing',
    logoPath: '/images/brands/kosing.png',
    width: 639,
    height: 637,
    format: 'png',
    hasAlpha: true,
    chosenFrom: 'gaosuvpn.org',
    sourceUrl: 'https://gaosuvpn.org/images/brands/kosing.png',
  },
  yunjiexian: {
    brandId: 'yunjiexian',
    logoPath: '/images/brands/yunjiexian.png',
    width: 1254,
    height: 1254,
    format: 'png',
    hasAlpha: true,
    chosenFrom: 'gaosuvpn.org',
    sourceUrl: 'https://gaosuvpn.org/images/brands/yunjiexian.png',
  },
  dalaoyun: {
    brandId: 'dalaoyun',
    logoPath: '/images/brands/dalaoyun.png',
    width: 1254,
    height: 1254,
    format: 'png',
    hasAlpha: true,
    chosenFrom: 'gaosuvpn.org',
    sourceUrl: 'https://gaosuvpn.org/images/brands/dalaoyun.png',
  },
  huanqiuti: {
    brandId: 'huanqiuti',
    logoPath: '/images/brands/huanqiuti.webp',
    width: 640,
    height: 640,
    format: 'webp',
    hasAlpha: false,
    chosenFrom: 'gaosuvpn.org',
    sourceUrl: 'https://gaosuvpn.org/images/brands/huanqiuti.jpg',
  },
  shandianshu: {
    brandId: 'shandianshu',
    logoPath: '/images/brands/shandianshu.webp',
    width: 640,
    height: 640,
    format: 'webp',
    hasAlpha: false,
    chosenFrom: 'gaosuvpn.org',
    sourceUrl: 'https://gaosuvpn.org/images/brands/shandianshu.jpg',
  },
  liulianyun: {
    brandId: 'liulianyun',
    logoPath: '/images/brands/liulianyun.png',
    width: 1254,
    height: 1254,
    format: 'png',
    hasAlpha: true,
    chosenFrom: 'gaosuvpn.org',
    sourceUrl: 'https://gaosuvpn.org/images/brands/liulianyun.png',
  },
  shenxing: {
    brandId: 'shenxing',
    logoPath: '/images/brands/shenxing.png',
    width: 1254,
    height: 1254,
    format: 'png',
    hasAlpha: true,
    chosenFrom: 'gaosuvpn.org',
    sourceUrl: 'https://gaosuvpn.org/images/brands/shenxing.png',
  },
};

export const BRAND_SOURCES: Record<string, BrandSourceDiff> = {
  edgenova: {
    brandId: 'edgenova',
    sourceAUrl: 'https://fanqiangjichang.cc/brands/bianyuanjiedian/',
    sourceADate: '2026-12-06',
    sourceBUrl: 'https://gaosuvpn.org/brands/edgenova/',
    sourceBDate: '2026-12-05',
    hasPriceDifference: true,
    diffSummary:
      '两站均确认标准月付 ¥22（120GB，8折码 xk808 折后 ¥17.6）；差异在于限时年付与不限时包：fanqiangjichang.cc 记录 ¥89/年 与 ¥168/200GB，gaosuvpn.org 记录 ¥98/年（45GB/月）与 ¥100/100GB。官网未登录态无法核实实时现价，已并列保留双方记录。',
  },
  jilianyun: {
    brandId: 'jilianyun',
    sourceAUrl: 'https://fanqiangjichang.cc/brands/jilianyun/',
    sourceADate: '2026-12-06',
    sourceBUrl: 'https://gaosuvpn.org/brands/jlyvip/',
    sourceBDate: '2026-12-05',
    hasPriceDifference: false,
  },
  lightyear: {
    brandId: 'lightyear',
    sourceAUrl: 'https://fanqiangjichang.cc/brands/guangnianti/',
    sourceADate: '2026-12-06',
    sourceBUrl: 'https://gaosuvpn.org/brands/gntvip/',
    sourceBDate: '2026-12-05',
    hasPriceDifference: false,
  },
  speedworld: {
    brandId: 'speedworld',
    sourceAUrl: 'https://fanqiangjichang.cc/brands/sujie/',
    sourceADate: '2026-12-06',
    sourceBUrl: 'https://gaosuvpn.org/brands/speedworld/',
    sourceBDate: '2026-12-05',
    hasPriceDifference: true,
    diffSummary:
      '两站常规四档（¥25/¥50/¥100/¥200 月付及季/半年/年付）完全一致；gaosuvpn.org 另记录有活动起步价 ¥15.0/月起。',
  },
  kuaili: {
    brandId: 'kuaili',
    sourceAUrl: 'https://fanqiangjichang.cc/brands/kuaili/',
    sourceADate: '2026-12-06',
    sourceBUrl: 'https://gaosuvpn.org/brands/kuaili/',
    sourceBDate: '2026-12-05',
    hasPriceDifference: false,
  },
  kosing: {
    brandId: 'kosing',
    sourceAUrl: 'https://fanqiangjichang.cc/brands/kexinyun/',
    sourceADate: '2026-12-06',
    sourceBUrl: 'https://gaosuvpn.org/brands/kosing/',
    sourceBDate: '2026-12-05',
    hasPriceDifference: false,
  },
  yunjiexian: {
    brandId: 'yunjiexian',
    sourceAUrl: 'https://fanqiangjichang.cc/brands/yunjiexian/',
    sourceADate: '2026-12-06',
    sourceBUrl: 'https://gaosuvpn.org/brands/yunjiexian/',
    sourceBDate: '2026-12-05',
    hasPriceDifference: false,
  },
  dalaoyun: {
    brandId: 'dalaoyun',
    sourceAUrl: 'https://fanqiangjichang.cc/brands/dalaoyun/',
    sourceADate: '2026-12-06',
    sourceBUrl: 'https://gaosuvpn.org/brands/dalaoyun/',
    sourceBDate: '2026-12-05',
    hasPriceDifference: false,
  },
  huanqiuti: {
    brandId: 'huanqiuti',
    sourceAUrl: 'https://fanqiangjichang.cc/brands/huanqiuti/',
    sourceADate: '2026-12-06',
    sourceBUrl: 'https://gaosuvpn.org/brands/huanqiuti/',
    sourceBDate: '2026-12-05',
    hasPriceDifference: false,
  },
  shandianshu: {
    brandId: 'shandianshu',
    sourceAUrl: 'https://fanqiangjichang.cc/brands/shandianshu/',
    sourceADate: '2026-12-06',
    sourceBUrl: 'https://gaosuvpn.org/brands/shandianshu/',
    sourceBDate: '2026-12-05',
    hasPriceDifference: false,
  },
  liulianyun: {
    brandId: 'liulianyun',
    sourceAUrl: 'https://fanqiangjichang.cc/brands/liulianyun/',
    sourceADate: '2026-12-06',
    sourceBUrl: 'https://gaosuvpn.org/brands/liulianyun/',
    sourceBDate: '2026-12-05',
    hasPriceDifference: false,
  },
  shenxing: {
    brandId: 'shenxing',
    sourceAUrl: 'https://fanqiangjichang.cc/brands/shenxingjiasu/',
    sourceADate: '2026-12-06',
    sourceBUrl: 'https://gaosuvpn.org/brands/shenxing/',
    sourceBDate: '2026-12-05',
    hasPriceDifference: false,
  },
};
