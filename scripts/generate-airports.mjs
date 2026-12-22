import fs from 'node:fs';
import path from 'node:path';
import { AIRPORTS } from '../src/data/airports.ts';

const outDir = path.resolve('src/airports');
fs.mkdirSync(outDir, { recursive: true });

for (const a of AIRPORTS) {
  const faqYaml = a.faq
    .map(f => `  - q: ${JSON.stringify(f.q)}\n    a: ${JSON.stringify(f.a)}`)
    .join('\n');

  const md = `---
title: ${a.name}（${a.nameEn}）品牌档案与套餐评测
description: ${a.name}（${a.nameEn}）独立品牌档案：涵盖公开参考套餐价格、线路定位、客户端兼容性、优缺点、适合人群、常见问题及待核验清单。
surface: archive
updatedAt: ${a.lastVerified}
faq:
${faqYaml}
---

# ${a.name}（${a.nameEn}）品牌档案

<AirportDetailView slug="${a.slug}" />

## 一、品牌简介与产品定位

${a.summary}

- **产品定位**：${a.positioning}
- **线路类型**：${a.lineType}
- **资料核验状态**：${a.verificationStatus}（最近核验：${a.lastVerified}）

## 二、套餐价格与流量说明

- **直接月付参考**：${a.monthlyPriceNote}
${a.annualPriceNote ? `- **年付折算说明**：${a.annualPriceNote}\n` : ''}- **入门流量参考**：${a.entryTraffic}
- **付款周期**：${a.billingCycles.join(' / ')}
- **优惠码线索**：${a.couponCode ? `\`${a.couponCode}\`（${a.couponNote}）` : '暂无公开优惠码'}

## 三、客户端兼容性

公开资料显示兼容以下主流客户端：${a.clients.join('、')}。安装与导入教程请前往 [客户端下载中心](/clients/) 或 [订阅导入教程](/guides/tutorials/)。

## 四、支付方式、设备限制与退款规则

- **支付方式**：${a.paymentVerified ? a.paymentMethods.join(' / ') : '待核验（请以官方结账页实时显示为准）'}
- **设备限制**：${a.deviceLimit}
- **退款规则**：${a.refundPolicy}
- **节点数量与地区**：${a.nodeCount}（地区明细：${a.regionsVerified ? a.regions.join('、') : '待核验'}）
- **测速与在线率**：${a.speedTestStatus} / ${a.uptimeStatus}

## 五、优势分析

${a.pros.map(p => `- ${p}`).join('\n')}

## 六、需要注意的地方

${a.cautions.map(c => `- ${c}`).join('\n')}

## 七、适合人群与不适合人群

### 适合人群
${a.suitableFor.map(s => `- ${s}`).join('\n')}

### 不适合人群
${a.notSuitableFor.map(s => `- ${s}`).join('\n')}

## 八、常见问题

${a.faq.map(f => `### ${f.q}\n\n${f.a}\n`).join('\n')}

## 九、最近核验记录

- **已核验项**：${a.verifiedItems.join('、')}。
- **待核验项**：${a.pendingItems.join('、')}。
- **查看全站更新日志**：[品牌资料更新记录](/airports/updates/)
`;

  const targetDir = path.join(outDir, a.slug);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.md'), md, 'utf8');
}
console.log(`Generated ${AIRPORTS.length} independent airport archive pages.`);
