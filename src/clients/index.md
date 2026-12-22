---
layout: dashboard
surface: ranking
title: 机场客户端下载与推荐中心
description: 汇总 12 款主流代理客户端（Clash Verge Rev、Shadowrocket、Stash、v2rayN、v2rayNG、sing-box、Hiddify 等）的官方下载渠道与平台兼容性。
schemaType: CollectionPage
---

<section class="og-section" style="padding-top: 10px; padding-bottom: 0;">
  <div class="og-eyebrow">CLIENT CENTER</div>
  <h1 style="margin: 0 0 10px; font-size: clamp(28px, 3.6vw, 40px); font-weight: 800; color: var(--og-obsidian);">机场客户端下载与推荐中心</h1>
  <p style="margin: 0; color: var(--og-muted); font-size: 15px;">
    客户端是免费或商店正版软件，必须配合机场订阅链接使用。全部下载入口均指向 GitHub 官方发布页或 App Store 官方页面。
  </p>
</section>

<ClientGrid default-platform="全部" :limit="12" :show-heading="false" />
