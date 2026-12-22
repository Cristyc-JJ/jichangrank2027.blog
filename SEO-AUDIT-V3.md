# SEO-AUDIT-V3.md｜jichangrank2027.blog V3.0 全站审计基线

审计时间：`2026-12-22`  
审计脚本：`scripts/audit-v3.mjs`、`C:\Users\Administrator\.gemini\config\skills\bing-blog-seo\scripts\check.mjs`

## 一、可用 SEO 技能与工具盘点

实际已安装并可用：
- `bing-blog-seo`（含 `scripts/check.mjs`、`scripts/overlap.mjs`）
- `seo-audit`、`schema`、`site-architecture`、`content-strategy`、`ai-seo`、`copywriting`
- 项目内置脚本：`scripts/audit-seo.mjs`、`scripts/audit-links.mjs`、`scripts/audit-content.mjs`、`scripts/audit-v3.mjs`

未安装 / 未调用：外部付费 SEO 插件（如 Ahrefs / Semrush API），严禁虚构调用结果。

## 二、基线实测数据（改造前）

- 总 Markdown 页面数：`45`
- 知识中心文章数：`7` 篇（全部 `< 5000` 中文字符，均值 `274`，最短 `152`）
- 结构化 FAQ 数据库题量：`0`（仅 `/faq/` 页内 5 条简短问答）
- 唯一 Title：`45 / 45`（重复：`0`）
- 唯一 Description：`45 / 45`（重复：`0`）
- 唯一 Canonical：`45 / 45`（重复：`0`）
- H1 异常：`0`
- JSON-LD 语法错误：`0`
- 内部死链：`0`
- 本地图片 404：`0`
- 参考来源域名残留：`0`
- 缺失文件：`rss.xml`（V3.0 新增）、IndexNow key（V3.0 新增）

## 三、核心改造方向

1. 保留现有 12 家机场档案、原始推广链接与 V2.0 Obsidian Glass 视觉系统。
2. 扩充 50 篇原创深度知识文章（五大专题，每专题 10 篇，有效中文正文均 ≥5000 字符），对现有 7 篇短文执行 **B 类深度扩写升级**（保留原 URL，避免产生 404 或重复意图）。
3. 扩充 150 个以上独立答案 FAQ 问题库（10 大分类页面 `/faq/<slug>/` + 聚合搜索中心 `/faq/`）。
4. 补充 `/rankings/budget/`、`/rankings/monthly/`、`/rankings/annual/` 排名子页。
5. 增加 `rss.xml` 自动生成与静态 IndexNow key 文件（不主动推送生产 URL）。
