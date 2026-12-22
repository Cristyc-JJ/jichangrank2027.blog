---
layout: dashboard
surface: ranking
title: Android 机场客户端推荐
description: 筛选适用于 Android 手机和平板的 Clash Meta、v2rayNG、sing-box (SFA)、Hiddify、NekoBox 与 Surfboard 客户端。
schemaType: CollectionPage
---

<section class="og-section" style="padding-top: 10px; padding-bottom: 0;">
  <div class="og-eyebrow">ANDROID CLIENTS</div>
  <h1 style="margin: 0 0 10px; font-size: clamp(28px, 3.6vw, 40px); font-weight: 800; color: var(--og-obsidian);">Android 机场客户端推荐</h1>
  <p style="margin: 0; color: var(--og-muted); font-size: 15px;">主流安卓手机优先选择 <code>arm64-v8a.apk</code>，不确定架构时可下载通用包。</p>
</section>

<ClientGrid default-platform="Android" :limit="12" :show-heading="false" />
