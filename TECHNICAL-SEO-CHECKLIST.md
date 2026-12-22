# TECHNICAL-SEO-CHECKLIST.md｜Google / Bing 技术 SEO 核查清单

- [x] `robots.txt` 放行抓取并声明 `Sitemap: https://jichangrank2027.blog/sitemap.xml`
- [x] `sitemap.xml` 自动生成，仅含规范 Canonical URL，无 404/重复
- [x] 每页唯一 `<title>`、`<meta name="description">`、绝对 `<link rel="canonical">`
- [x] 每页唯一主要 `<h1>` 与合理 `H2/H3` 层次
- [x] JSON-LD 结构化数据（`Organization`、`WebSite`、`BreadcrumbList`、`Article`、`FAQPage`）且通过 `JSON.parse` 语法校验
- [x] `rss.xml` 自动生成（`scripts/generate-rss.mjs`）
- [x] IndexNow key 静态文件已放置于 `src/public/`（待生产部署并获站长授权后再提交变更 URL）
- [x] Pagefind 中文全文检索覆盖全部新增文章与 FAQ 页面
- [x] Apache `.htaccess` 部署配置（UTF-8、尾斜线 301、Gzip、缓存与 404）
- [ ] Google Search Console / Bing Webmaster Tools 在线验证与收录监控（需上线生产域名后在后台执行）
