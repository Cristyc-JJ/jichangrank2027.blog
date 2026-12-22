export interface UpdateLogRecord {
  id: string;
  date: string;
  type: '品牌录入' | '套餐价格' | 'Logo核验' | '注册入口' | '状态核验';
  airportName: string;
  airportSlug?: string;
  field: string;
  before: string;
  after: string;
  status: '已核验' | '部分核验' | '待核验';
}

export const UPDATE_LOGS: UpdateLogRecord[] = [
  {
    id: 'u-20261222-01',
    date: '2026-12-22',
    type: '品牌录入',
    airportName: '边缘节点 EdgeNova 等 12 家',
    airportSlug: 'edgenova',
    field: '初始品牌档案库',
    before: '未建档',
    after: '完成 12 家品牌独立档案、推广链接与基础套餐字段导入',
    status: '部分核验',
  },
  {
    id: 'u-20261222-02',
    date: '2026-12-22',
    type: 'Logo核验',
    airportName: '全部 12 家机场品牌',
    field: '品牌 Logo 资源',
    before: '无本地资源',
    after: '完成 12/12 枚本地 WebP 品牌 Logo 入库与路径核对',
    status: '已核验',
  },
  {
    id: 'u-20261222-03',
    date: '2026-12-22',
    type: '套餐价格',
    airportName: '边缘节点 EdgeNova',
    airportSlug: 'edgenova',
    field: '月付体验价与年付折算说明',
    before: '待区分',
    after: '明确拆分限时体验月付 ¥15/月 与 45GB/月年付用券折算约 ¥5.9/月，标注折算口径',
    status: '部分核验',
  },
  {
    id: 'u-20261222-04',
    date: '2026-12-22',
    type: '注册入口',
    airportName: '全部 12 家机场品牌',
    field: '官方推广注册链接',
    before: '未录入',
    after: '完成 12 条用户提供注册入口入库，并统一启用外链 rel="sponsored noopener noreferrer"',
    status: '已核验',
  },
  {
    id: 'u-20261222-05',
    date: '2026-12-22',
    type: '状态核验',
    airportName: '客户端与 AI 工具库',
    field: '本地 Logo 与官方链接',
    before: '未建库',
    after: '收录 12 款客户端（8 款本地 Logo 已核验，4 款待补充）及 20 款 AI 工具（20 款 SVG Logo 已核验）',
    status: '已核验',
  },
  {
    id: 'u-20261222-06',
    date: '2026-12-22',
    type: '状态核验',
    airportName: '云界线等 6 家待完善品牌',
    airportSlug: 'yunjiexian',
    field: '未知参数核验状态',
    before: '未标注',
    after: '对未公开的流量配额、节点数量、测速与退款条款统一标记为「待核验」，拒绝虚构评分',
    status: '待核验',
  },
];
