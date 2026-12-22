import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('src/.vitepress/dist');
const BASE_URL = 'https://jichangrank2027.blog';
const TODAY = '2026-12-22';

function walk(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name === 'assets' || ent.name === 'pagefind' || ent.name === 'logos') continue;
      walk(full, acc);
    } else if (ent.name.endsWith('.html') && ent.name !== '404.html') {
      acc.push(full);
    }
  }
  return acc;
}

const files = walk(DIST);
const urls = files
  .map((f) => {
    const rel = path.relative(DIST, f).replace(/\\/g, '/');
    const urlPath = rel === 'index.html'
      ? '/'
      : rel.endsWith('/index.html')
        ? '/' + rel.slice(0, -'index.html'.length)
        : '/' + rel;
    return `${BASE_URL}${urlPath}`;
  })
  .sort();

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${TODAY}</lastmod>\n  </url>`).join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), xml, 'utf8');
console.log(`Generated sitemap.xml with ${urls.length} URLs.`);
