---
layout: dashboard
surface: ranking
title: 性价比机场排行榜
description: 性价比机场与便宜机场推荐榜单，按直接月付参考价格升序排列，严格区分直接月付价与年付总价折算价。
schemaType: CollectionPage
---

<section class="og-section" style="padding-top: 10px; padding-bottom: 0;">
  <div class="og-eyebrow">VALUE RANKING</div>
  <h1 style="margin: 0 0 10px; font-size: clamp(28px, 3.6vw, 40px); font-weight: 800; color: var(--og-obsidian);">性价比机场排行榜（月付参考价排序）</h1>
  <p style="margin: 0; color: var(--og-muted); font-size: 15px; max-width: 780px;">
    本页按公开核验的「直接月付参考价」由低到高排序。边缘节点 ¥5.9/月 属于 45GB/月 年付用券折算价格，并非直接月付价，已在卡片中单独标注。
  </p>
</section>

<RankingBoard default-category="value" :show-tabs="true" :show-filters="true" heading="按直接月付参考价排序" />
