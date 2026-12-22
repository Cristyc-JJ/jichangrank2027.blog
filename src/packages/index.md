---
layout: dashboard
surface: ranking
title: 机场套餐价格数据库
description: 汇总 12 家机场的月付、年付折算、一次性与大流量套餐数据，明确区分直接月付价与年付折算价。
schemaType: CollectionPage
---

<section class="og-section" style="padding-top: 10px; padding-bottom: 0;">
  <div class="og-eyebrow">PACKAGES DATABASE</div>
  <h1 style="margin: 0 0 10px; font-size: clamp(28px, 3.6vw, 40px); font-weight: 800; color: var(--og-obsidian);">机场套餐价格数据库</h1>
  <p style="margin: 0; color: var(--og-muted); font-size: 15px;">
    本页数据直接来自统一套餐数据库。请特别区分「直接月付价格」与「年付总价用券折算价格」。
  </p>
</section>

<PackageTable default-category="全部" :show-heading="false" />
