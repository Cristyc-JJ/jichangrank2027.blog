---
layout: dashboard
surface: ranking
title: macOS 机场客户端推荐
description: 筛选适用于 macOS (Apple Silicon / Intel) 的 Clash Verge Rev、Stash、v2rayN、sing-box 与 Hiddify 客户端。
schemaType: CollectionPage
---

<section class="og-section" style="padding-top: 10px; padding-bottom: 0;">
  <div class="og-eyebrow">MACOS CLIENTS</div>
  <h1 style="margin: 0 0 10px; font-size: clamp(28px, 3.6vw, 40px); font-weight: 800; color: var(--og-obsidian);">macOS 机场客户端推荐</h1>
  <p style="margin: 0; color: var(--og-muted); font-size: 15px;">M1–M4 芯片 Mac 请下载 <code>aarch64.dmg / arm64.dmg</code>；老款 Intel Mac 请下载 <code>x64.dmg</code>。</p>
</section>

<ClientGrid default-platform="macOS" :limit="12" :show-heading="false" />
