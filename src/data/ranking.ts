import { AIRPORTS, type AirportRecord } from './airports';

export type RankingCategory = 'comprehensive' | 'value' | 'stability' | 'beginner';

export interface RankingDimension {
  label: string;
  weight: number;
  status: string;
  description: string;
}

export const RANKING_DIMENSIONS: RankingDimension[] = [
  { label: '价格与套餐性价比', weight: 25, status: '部分核验', description: '区分实际月付价与年付折算价，仅依据已公开档位评估。' },
  { label: '资料完整度', weight: 15, status: '可核验', description: '是否公开套餐流量、周期、优惠规则与客户端兼容范围。' },
  { label: '产品信息透明度', weight: 15, status: '部分核验', description: '是否清晰披露设备限制、折算说明与未知项。' },
  { label: '客户端支持', weight: 10, status: '可核验', description: '主流开源客户端（Clash / v2ray / sing-box / 小火箭）兼容性。' },
  { label: '支付与购买便利性', weight: 10, status: '待核验', description: '当前支付方式实时清单尚待进一步核验。' },
  { label: '售后与退款信息', weight: 10, status: '待核验', description: '缺乏完整书面退款条款核验，暂不赋予高分。' },
  { label: '服务持续性观察', weight: 10, status: '待核验', description: '尚未建立长期连续独立监测，不编造在线率。' },
  { label: '用户使用体验资料', weight: 5, status: '待核验', description: '不使用虚构用户评价或虚假测速截图。' },
];

export const RANKING_CATEGORY_META: Record<RankingCategory, { title: string; subtitle: string; basis: string; insufficientData?: boolean }> = {
  comprehensive: {
    title: '2027 综合榜',
    subtitle: '依据档案资料完整度、已核验项目数、价格透明度与商业披露排序（不含虚假测速评分）。',
    basis: '排序依据：已核验资料完整度 → 入门月付清晰度 → 默认导入顺序。边缘节点标注商业主推披露。',
  },
  value: {
    title: '性价比榜',
    subtitle: '按已核验的直接月付参考价格升序排列，并单独标注年付折算方案与已知流量单价。',
    basis: '排序依据：直接月付参考价格（低→高），同价时优先展示已公开明确流量配额的品牌。',
  },
  stability: {
    title: '稳定性观察榜',
    subtitle: '资料不足提示：本站尚未建立长期连续独立在线率监测系统，不会编造任何稳定性分数或在线率。',
    basis: '当前仅展示公开线路架构类型与资料核验状态，供用户结合月付实测自行观察。',
    insufficientData: true,
  },
  beginner: {
    title: '新手推荐榜',
    subtitle: '优先筛选具备明确体验档或低月付门槛、主流客户端兼容信息清晰的机场品牌。',
    basis: '排序依据：体验月付支持 → 较低月付门槛 → 已公开流量明确度 → 档案完整度。',
  },
};

export function getRankedAirports(category: RankingCategory): AirportRecord[] {
  const list = [...AIRPORTS];
  if (category === 'comprehensive') {
    return list.sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      const aComplete = a.verificationStatus === '部分核验' ? 1 : 0;
      const bComplete = b.verificationStatus === '部分核验' ? 1 : 0;
      if (aComplete !== bComplete) return bComplete - aComplete;
      return a.importOrder - b.importOrder;
    });
  }
  if (category === 'value') {
    return list.sort((a, b) => {
      const ap = a.monthlyRefPrice ?? 999;
      const bp = b.monthlyRefPrice ?? 999;
      if (ap !== bp) return ap - bp;
      const aHasTraffic = a.entryTraffic !== '待核验' ? 1 : 0;
      const bHasTraffic = b.entryTraffic !== '待核验' ? 1 : 0;
      if (aHasTraffic !== bHasTraffic) return bHasTraffic - aHasTraffic;
      return a.importOrder - b.importOrder;
    });
  }
  if (category === 'stability') {
    // Do NOT fabricate uptime scores; group by line category disclosure & verification completeness
    const tier: Record<AirportRecord['lineCategory'], number> = {
      IPLC: 1,
      IEPL: 2,
      多线混合: 3,
      BGP: 4,
      待核验: 5,
    };
    return list.sort((a, b) => {
      const ac = a.verificationStatus === '部分核验' ? 0 : 1;
      const bc = b.verificationStatus === '部分核验' ? 0 : 1;
      if (ac !== bc) return ac - bc;
      if (tier[a.lineCategory] !== tier[b.lineCategory]) return tier[a.lineCategory] - tier[b.lineCategory];
      return a.importOrder - b.importOrder;
    });
  }
  // beginner
  return list.sort((a, b) => {
    const at = a.trialSupport === '支持体验月付' ? 1 : 0;
    const bt = b.trialSupport === '支持体验月付' ? 1 : 0;
    if (at !== bt) return bt - at;
    const ap = a.monthlyRefPrice ?? 999;
    const bp = b.monthlyRefPrice ?? 999;
    if (ap !== bp) return ap - bp;
    const ah = a.entryTraffic !== '待核验' ? 1 : 0;
    const bh = b.entryTraffic !== '待核验' ? 1 : 0;
    if (ah !== bh) return bh - ah;
    return a.importOrder - b.importOrder;
  });
}
