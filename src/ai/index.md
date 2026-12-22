---
layout: dashboard
surface: ranking
title: AI 工具库（ChatGPT / Claude / Gemini / DeepSeek 等）
description: 整理 20 款主流 AI 工具官方 Logo、所属公司、主要用途、支持平台与访问指南。
schemaType: CollectionPage
---

<section class="og-section" style="padding-top: 10px; padding-bottom: 0;">
  <div class="og-eyebrow">AI TOOLS HUB</div>
  <h1 style="margin: 0 0 10px; font-size: clamp(28px, 3.6vw, 40px); font-weight: 800; color: var(--og-obsidian);">AI 工具库</h1>
  <p style="margin: 0; color: var(--og-muted); font-size: 15px;">
    汇总通用对话、AI 编程、图像视频、效率搜索与音频工具的官方产品入口。不同厂商产品标识严格对应，不伪造定价与支持地区。
  </p>
</section>

<AIToolGrid :limit="20" :show-heading="false" />
