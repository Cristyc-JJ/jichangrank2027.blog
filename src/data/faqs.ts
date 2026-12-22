import { FAQ_PART1 } from './faqs/part1';
import { FAQ_PART2 } from './faqs/part2';

export interface FaqCategory {
  slug: string;
  title: string;
  desc: string;
}

export interface FaqItem {
  id: string;
  category: string;
  q: string;
  direct: string;
  detail: string;
  action: string;
  guideHref: string;
  guideLabel: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    slug: 'airport-basics',
    title: '机场基础认知',
    desc: '解释什么是机场服务、订阅、代理规则、协议名词、倍率与常见入门概念。',
  },
  {
    slug: 'purchase',
    title: '机场选购',
    desc: '面向新手与进阶用户的需求评估、试错逻辑、稳定性判断与避坑要点。',
  },
  {
    slug: 'pricing',
    title: '机场套餐',
    desc: '拆解月付/季付/年付、折算单价、流量规划、重置规则、优惠码与设备边界。',
  },
  {
    slug: 'nodes-lines',
    title: '机场线路与节点',
    desc: '说明 IPLC、IEPL、BGP、中转与直连的区别，以及节点地区、倍率与延迟常识。',
  },
  {
    slug: 'clients',
    title: '机场客户端',
    desc: '覆盖 Clash Verge Rev、Shadowrocket、Stash、v2rayN、v2rayNG、Hiddify 与 sing-box 选型与配置。',
  },
  {
    slug: 'subscription',
    title: '机场订阅',
    desc: '解析订阅链接导入、自动更新、格式转换、失效排查与多设备同步方法。',
  },
  {
    slug: 'troubleshooting',
    title: '机场连接故障',
    desc: '按步骤排查节点有延迟打不开网页、连接超时、无法更新订阅、DNS 异常与流量异常消耗。',
  },
  {
    slug: 'payment',
    title: '机场支付与售后',
    desc: '说明结账复核、退款条款阅读、凭证留存、客服工单沟通与周期变更注意事项。',
  },
  {
    slug: 'security',
    title: '机场安全与风险',
    desc: '防范仿冒钓鱼入口、订阅链接泄露、公共 Wi-Fi 风险、账号共用风控与隐私保护原则。',
  },
  {
    slug: '2027-guide',
    title: '2027机场选购与比较',
    desc: '结合 2027机场榜收录标准、商业披露规则、待核验项说明与 EdgeNova 价格口径对比。',
  },
];

export const FAQ_ITEMS: FaqItem[] = [...FAQ_PART1, ...FAQ_PART2];
