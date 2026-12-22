import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('src/.vitepress/dist');
const broken = [];
let checkedLinks = 0;
let checkedImgs = 0;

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

function targetExists(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(DIST, 'index.html'));
  const rel = clean.replace(/^\//, '');
  const p1 = path.join(DIST, rel);
  const p2 = path.join(DIST, rel, 'index.html');
  const p3 = path.join(DIST, rel + '.html');
  return fs.existsSync(p1) && fs.statSync(p1).isFile() || fs.existsSync(p2) || fs.existsSync(p3);
}

for (const f of walk(DIST)) {
  const rel = path.relative(DIST, f).replace(/\\/g, '/');
  const html = fs.readFileSync(f, 'utf8');

  for (const m of html.matchAll(/<a[^>]+href=["'](\/[^"']*)["']/gi)) {
    const href = m[1];
    if (href.startsWith('//')) continue;
    checkedLinks++;
    if (!targetExists(href)) broken.push(`[BROKEN_LINK] ${rel} -> ${href}`);
  }
  for (const m of html.matchAll(/<img[^>]+src=["'](\/[^"']*)["']/gi)) {
    const src = m[1];
    checkedImgs++;
    const filePath = path.join(DIST, src.replace(/^\//, ''));
    if (!fs.existsSync(filePath)) broken.push(`[BROKEN_IMG] ${rel} -> ${src}`);
  }
}

const uniqueBroken = [...new Set(broken)];
console.log(JSON.stringify({
  checkedLinks,
  checkedImgs,
  brokenCount: uniqueBroken.length,
  broken: uniqueBroken,
}, null, 2));

if (uniqueBroken.length > 0) process.exitCode = 1;
