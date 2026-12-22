export const SITE_META = {
  domain: 'https://jichangrank2027.blog',
  brandName: '2027机场榜',
  brandEn: 'JICHANG RANK 2027',
  slogan: '让每一次机场选择，都有数据和依据。',
  description: '2027机场榜是面向中文用户的全量机场排行榜、机场推荐、机场评测与套餐数据比较平台。汇总机场品牌资料、月付/年付套餐、客户端与AI工具指南，商业推广关系明确披露。',
  lastVerifiedDate: '2026-12-22',
  edition: 'V1.0',
  contactNote: '资料勘误与收录核验说明见「关于本站」页面。'
} as const;

export const NAV_ITEMS = [
  { label: '首页', href: '/' },
  {
    label: '机场排行榜',
    href: '/rankings/',
    children: [
      { label: '2027综合榜', href: '/rankings/' },
      { label: '性价比榜', href: '/rankings/value/' },
      { label: '稳定性榜', href: '/rankings/stability/' },
      { label: '新手推荐榜', href: '/rankings/beginner/' },
      { label: '便宜机场榜', href: '/rankings/budget/' },
      { label: '月付机场榜', href: '/rankings/monthly/' },
      { label: '年付机场榜', href: '/rankings/annual/' },
      { label: '2026年度总结', href: '/rankings/2026-summary/' },
    ],
  },
  {
    label: '机场品牌',
    href: '/airports/',
    children: [
      { label: '全部品牌', href: '/airports/' },
      { label: '主推品牌', href: '/airports/edgenova/' },
      { label: '品牌对比', href: '/airports/compare/' },
      { label: '品牌更新记录', href: '/airports/updates/' },
    ],
  },
  {
    label: '套餐价格',
    href: '/packages/',
    children: [
      { label: '套餐总览', href: '/packages/' },
      { label: '月付套餐', href: '/packages/monthly/' },
      { label: '年付套餐', href: '/packages/annual/' },
      { label: '大流量套餐', href: '/packages/large-traffic/' },
      { label: '性价比比较', href: '/packages/compare/' },
    ],
  },
  {
    label: '机场评测',
    href: '/reviews/',
    children: [
      { label: '独立品牌评测', href: '/reviews/' },
      { label: '机场选购指南', href: '/reviews/buying-guide/' },
      { label: '评测标准', href: '/reviews/standards/' },
    ],
  },
  {
    label: '客户端与AI',
    href: '/clients/',
    children: [
      { label: 'Windows客户端', href: '/clients/windows/' },
      { label: 'macOS客户端', href: '/clients/macos/' },
      { label: 'Android客户端', href: '/clients/android/' },
      { label: 'iOS客户端', href: '/clients/ios/' },
      { label: 'AI工具库', href: '/ai/' },
    ],
  },
  {
    label: '知识中心',
    href: '/guides/',
    children: [
      { label: '知识中心总览 (70篇)', href: '/guides/' },
      { label: '2027 完整选购指南', href: '/guides/2027-buying-guide/' },
      { label: '客户端订阅导入教程', href: '/guides/tutorials/' },
      { label: '购买与退款规则', href: '/guides/refund-guide/' },
      { label: 'AI 工具访问指南', href: '/guides/chatgpt-access-guide/' },
      { label: 'FAQ 常见问题 (150题)', href: '/faq/' },
    ],
  },
  {
    label: '关于本站',
    href: '/about/',
    children: [
      { label: '品牌与独立声明', href: '/about/' },
      { label: '评测与评分标准', href: '/reviews/standards/' },
      { label: '品牌资料更新记录', href: '/airports/updates/' },
      { label: 'RSS 订阅源', href: '/rss.xml' },
    ],
  },
] as const;
