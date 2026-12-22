import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('src/.vitepress/dist');
const FORBIDDEN_DOMAINS = ['fanqiangjichang.cc', 'jichangssr.vip', 'jctj.cc'];
const issues = [];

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
  for (const d of FORBIDDEN_DOMAINS) {
    if (html.includes(d)) issues.push(`[FORBIDDEN_REF_DOMAIN] ${rel} contains ${d}`);
  }
  const textLen = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, '')
    .length;
  if (textLen < 120) issues.push(`[THIN_OR_BLANK_PAGE] ${rel} textLen=${textLen}`);
}

console.log(JSON.stringify({
  pagesChecked: files.length,
  forbiddenDomainChecks: FORBIDDEN_DOMAINS,
  issueCount: issues.length,
  issues,
}, null, 2));

if (issues.length > 0) process.exitCode = 1;
