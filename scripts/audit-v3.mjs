import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('src/.vitepress/dist');
const SRC = path.resolve('src');
const FORBIDDEN_DOMAINS = ['fanqiangjichang.cc', 'jichangssr.vip', 'jctj.cc'];

export function countChineseEffectiveChars(raw) {
  const noFm = raw.replace(/^---[\s\S]*?---\r?\n?/, '');
  const noCode = noFm.replace(/```[\s\S]*?```/g, '');
  const noHtml = noCode.replace(/<[^>]+>/g, ' ');
  const noUrl = noHtml.replace(/https?:\/\/\S+/g, ' ');
  const noMdLinks = noUrl.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const zh = noMdLinks.match(/[\u4e00-\u9fa5]/g) || [];
  return zh.length;
}

function walk(dir, filterFn, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (['.vitepress', 'node_modules', 'public', 'data'].includes(ent.name)) continue;
      walk(full, filterFn, acc);
    } else if (filterFn(full, ent.name)) {
      acc.push(full);
    }
  }
  return acc;
}

const mdFiles = walk(SRC, (_, name) => name.endsWith('.md'));
const guideFiles = mdFiles.filter((f) => {
  const rel = path.relative(SRC, f).replace(/\\/g, '/');
  return rel.startsWith('guides/') && rel !== 'guides/index.md';
});

const guideStats = guideFiles.map((f) => {
  const raw = fs.readFileSync(f, 'utf8');
  const rel = path.relative(SRC, f).replace(/\\/g, '/');
  const title = raw.match(/^title:\s*(.+)$/m)?.[1]?.trim() || '';
  const zhChars = countChineseEffectiveChars(raw);
  return { file: rel, title, zhChars };
}).sort((a, b) => a.zhChars - b.zhChars);

const under5000 = guideStats.filter(g => g.zhChars < 5000);

// Count FAQs inside src/data/faqs.ts + src/data/faqs/*.ts if present
let faqCount = 0;
let faqCategories = 0;
const faqFile = path.resolve('src/data/faqs.ts');
const faqDir = path.resolve('src/data/faqs');
if (fs.existsSync(faqFile)) {
  const faqRaw = fs.readFileSync(faqFile, 'utf8');
  faqCategories = (faqRaw.match(/\bslug:\s*['"]/g) || []).length;
  faqCount += (faqRaw.match(/\bid:\s*['"]faq-/g) || []).length;
}
if (fs.existsSync(faqDir)) {
  for (const name of fs.readdirSync(faqDir)) {
    if (!name.endsWith('.ts')) continue;
    const raw = fs.readFileSync(path.join(faqDir, name), 'utf8');
    faqCount += (raw.match(/\bid:\s*['"]faq-/g) || []).length;
  }
}

// Built HTML audit
const htmlStats = {
  exists: fs.existsSync(DIST),
  pages: 0,
  uniqueTitles: 0,
  uniqueDescriptions: 0,
  uniqueCanonicals: 0,
  h1Issues: [],
  jsonLdErrors: [],
  forbiddenHits: [],
  brokenLinks: [],
  brokenImgs: [],
  missingFiles: [],
};

if (htmlStats.exists) {
  const titles = new Map();
  const descs = new Map();
  const canonicals = new Map();
  const htmlFiles = [];
  (function walkDist(d) {
    for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, ent.name);
      if (ent.isDirectory()) {
        if (['assets', 'pagefind', 'logos'].includes(ent.name)) continue;
        walkDist(full);
      } else if (ent.name.endsWith('.html') && ent.name !== '404.html') {
        htmlFiles.push(full);
      }
    }
  })(DIST);

  htmlStats.pages = htmlFiles.length;
  const targetExists = (urlPath) => {
    const clean = urlPath.split('#')[0].split('?')[0];
    if (!clean || clean === '/') return fs.existsSync(path.join(DIST, 'index.html'));
    const rel = clean.replace(/^\//, '');
    const p1 = path.join(DIST, rel);
    return (fs.existsSync(p1) && fs.statSync(p1).isFile())
      || fs.existsSync(path.join(DIST, rel, 'index.html'))
      || fs.existsSync(path.join(DIST, rel + '.html'));
  };

  for (const f of htmlFiles) {
    const rel = path.relative(DIST, f).replace(/\\/g, '/');
    const html = fs.readFileSync(f, 'utf8');
    const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() || '';
    const desc = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)?.[1]?.trim() || '';
    const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i)?.[1]?.trim() || '';
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;

    if (title) titles.set(title, [...(titles.get(title) || []), rel]);
    if (desc) descs.set(desc, [...(descs.get(desc) || []), rel]);
    if (canonical) canonicals.set(canonical, [...(canonicals.get(canonical) || []), rel]);
    if (h1Count !== 1) htmlStats.h1Issues.push(`${rel}: h1=${h1Count}`);

    for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
      try {
        JSON.parse(m[1]);
      } catch (err) {
        htmlStats.jsonLdErrors.push(`${rel}: ${err.message}`);
      }
    }
    for (const d of FORBIDDEN_DOMAINS) {
      if (html.includes(d)) htmlStats.forbiddenHits.push(`${rel}: ${d}`);
    }
    for (const m of html.matchAll(/<a[^>]+href=["'](\/[^"']*)["']/gi)) {
      const href = m[1];
      if (!href.startsWith('//') && !targetExists(href)) htmlStats.brokenLinks.push(`${rel} -> ${href}`);
    }
    for (const m of html.matchAll(/<img[^>]+src=["'](\/[^"']*)["']/gi)) {
      const src = m[1];
      if (!fs.existsSync(path.join(DIST, src.replace(/^\//, '')))) htmlStats.brokenImgs.push(`${rel} -> ${src}`);
    }
  }

  htmlStats.uniqueTitles = titles.size;
  htmlStats.uniqueDescriptions = descs.size;
  htmlStats.uniqueCanonicals = canonicals.size;
  htmlStats.dupTitles = [...titles.entries()].filter(([, v]) => v.length > 1);
  htmlStats.dupCanonicals = [...canonicals.entries()].filter(([, v]) => v.length > 1);
  htmlStats.brokenLinks = [...new Set(htmlStats.brokenLinks)];
  htmlStats.brokenImgs = [...new Set(htmlStats.brokenImgs)];

  for (const req of ['sitemap.xml', 'robots.txt', '.htaccess', 'rss.xml']) {
    if (!fs.existsSync(path.join(DIST, req))) htmlStats.missingFiles.push(req);
  }
}

const report = {
  totalMarkdownPages: mdFiles.length,
  guideArticleCount: guideStats.length,
  guidesMeeting5000Zh: guideStats.length - under5000.length,
  guidesUnder5000Count: under5000.length,
  minGuideZhChars: guideStats[0]?.zhChars ?? 0,
  avgGuideZhChars: guideStats.length
    ? Math.round(guideStats.reduce((s, g) => s + g.zhChars, 0) / guideStats.length)
    : 0,
  faqCount,
  faqCategories,
  htmlStats,
};

console.log(JSON.stringify(report, null, 2));
if (process.argv.includes('--detail')) {
  console.log('\n--- GUIDE DETAILS ---');
  for (const g of guideStats) {
    console.log(`${String(g.zhChars).padStart(5)} | ${g.file} | ${g.title}`);
  }
}
