import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('src/.vitepress/dist');
const SRC = path.resolve('src');
const BASE_URL = 'https://jichangrank2027.blog';

function escapeXml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function collectGuides(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) collectGuides(full, acc);
    else if (ent.name === 'index.md') {
      const rel = path.relative(SRC, full).replace(/\\/g, '/');
      if (rel === 'guides/index.md') continue;
      const raw = fs.readFileSync(full, 'utf8');
      const title = raw.match(/^title:\s*(.+)$/m)?.[1]?.trim() || rel;
      const desc = raw.match(/^description:\s*(.+)$/m)?.[1]?.trim() || '';
      const updated = raw.match(/^updatedAt:\s*(.+)$/m)?.[1]?.trim() || '2026-12-22';
      const url = `${BASE_URL}/${rel.replace(/index\.md$/, '')}`;
      acc.push({ title, desc, updated, url });
    }
  }
  return acc;
}

const items = collectGuides(path.join(SRC, 'guides'))
  .sort((a, b) => b.updated.localeCompare(a.updated))
  .slice(0, 60);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>2027机场榜｜机场知识中心与评测更新</title>
    <link>${BASE_URL}/</link>
    <description>汇总机场推荐、机场排行榜、套餐价格比较、客户端配置、故障排查与机场 FAQ 知识库。</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date('2026-12-22T06:00:00Z').toUTCString()}</lastBuildDate>
    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${items.map(i => `    <item>
      <title>${escapeXml(i.title)}</title>
      <link>${escapeXml(i.url)}</link>
      <guid>${escapeXml(i.url)}</guid>
      <description>${escapeXml(i.desc)}</description>
      <pubDate>${new Date(`${i.updated}T00:00:00Z`).toUTCString()}</pubDate>
    </item>`).join('\n')}
  </channel>
</rss>
`;

fs.writeFileSync(path.join(DIST, 'rss.xml'), xml, 'utf8');
console.log(`Generated rss.xml with ${items.length} items.`);
