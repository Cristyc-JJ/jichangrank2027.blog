import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('src/.vitepress/dist');
const issues = [];
const titles = new Map();
const descs = new Map();
const canonicals = new Map();

function walk(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (['assets', 'pagefind', 'logos'].includes(ent.name)) continue;
      walk(full, acc);
    } else if (ent.name.endsWith('.html') && ent.name !== '404.html') {
      acc.push(full);
    }
  }
  return acc;
}

const files = walk(DIST);
for (const f of files) {
  const rel = path.relative(DIST, f).replace(/\\/g, '/');
  const html = fs.readFileSync(f, 'utf8');
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() || '';
  const desc = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)?.[1]?.trim() || '';
  const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i)?.[1]?.trim() || '';
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  const ldCount = (html.match(/application\/ld\+json/gi) || []).length;

  if (!title) issues.push(`[MISSING_TITLE] ${rel}`);
  if (titles.has(title)) issues.push(`[DUP_TITLE] ${rel} duplicates ${titles.get(title)}: "${title}"`);
  else titles.set(title, rel);

  if (!desc) issues.push(`[MISSING_DESC] ${rel}`);
  if (desc && descs.has(desc)) issues.push(`[DUP_DESC] ${rel} duplicates ${descs.get(desc)}`);
  else if (desc) descs.set(desc, rel);

  if (!canonical) issues.push(`[MISSING_CANONICAL] ${rel}`);
  if (canonical && canonicals.has(canonical)) issues.push(`[DUP_CANONICAL] ${rel} duplicates ${canonicals.get(canonical)}`);
  else if (canonical) canonicals.set(canonical, rel);

  if (h1Count !== 1) issues.push(`[H1_COUNT=${h1Count}] ${rel}`);
  if (ldCount === 0) issues.push(`[MISSING_SCHEMA] ${rel}`);
}

const sitemapExists = fs.existsSync(path.join(DIST, 'sitemap.xml'));
const robotsExists = fs.existsSync(path.join(DIST, 'robots.txt'));
const htaccessExists = fs.existsSync(path.join(DIST, '.htaccess'));
if (!sitemapExists) issues.push('[MISSING] sitemap.xml');
if (!robotsExists) issues.push('[MISSING] robots.txt');
if (!htaccessExists) issues.push('[MISSING] .htaccess');

console.log(JSON.stringify({
  pagesChecked: files.length,
  uniqueTitles: titles.size,
  uniqueDescriptions: descs.size,
  uniqueCanonicals: canonicals.size,
  sitemapExists,
  robotsExists,
  htaccessExists,
  issueCount: issues.length,
  issues,
}, null, 2));

if (issues.length > 0) process.exitCode = 1;
