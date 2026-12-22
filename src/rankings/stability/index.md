---
layout: dashboard
surface: ranking
title: 稳定性观察榜
description: 稳定机场推荐与稳定性观察榜。由于缺乏长期连续独立在线率监测数据，本站不编造稳定性分数，仅展示线路架构与资料核验状态。
schemaType: CollectionPage
---

<section class="og-section" style="padding-top: 10px; padding-bottom: 0;">
  <div class="og-eyebrow">STABILITY OBSERVATION</div>
  <h1 style="margin: 0 0 10px; font-size: clamp(28px, 3.6vw, 40px); font-weight: 800; color: var(--og-obsidian);">稳定性观察榜（资料不足透明说明）</h1>
  <p style="margin: 0; color: var(--og-muted); font-size: 15px; max-width: 780px;">
    重要声明：本站目前尚未建立跨运营商的长期连续监测探针，因此<strong>拒绝编造任何在线率、丢包率或稳定性分数</strong>。本页仅按公开线路架构类型及档案核验状态归类，建议结合月付自行实测。
  </p>
</section>

<RankingBoard default-category="stability" :show-tabs="true" :show-filters="true" heading="按线路定位与核验状态观察" />
