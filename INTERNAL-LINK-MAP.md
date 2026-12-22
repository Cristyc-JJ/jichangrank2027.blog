# INTERNAL-LINK-MAP.md｜全站内链集群架构

核心层级结构：

`首页 (/)` → `核心排行榜 (/rankings/*)` → `品牌档案 (/airports/*)` → `套餐数据库 (/packages/*)` → `知识中心 (/guides/*)` → `FAQ 中心 (/faq/*)`

### 规则约束
1. 每篇知识中心文章至少包含：
   - 面包屑返回上级栏目 `/guides/`
   - 至少 2 篇同专题或跨专题相关知识文章内链
   - 至少 1 个相关排行榜/套餐/品牌入口
   - 至少 1 个相关 FAQ 专题入口
2. 禁止出现无入口孤立页面，每次构建后通过 `scripts/audit-links.mjs` 与 `bing-blog-seo/scripts/check.mjs` 验证 `reachable == html`。
3. 商业注册链接统一添加 `rel="sponsored noopener noreferrer"`，与站内知识内链严格区分。
