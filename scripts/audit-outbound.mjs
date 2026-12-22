import fs from 'node:fs';
import path from 'node:path';

const FORBIDDEN = [
  'fanqiangjichang',
  'jichangssr',
  'jctj.cc',
  'gate-rank',
  'gaterank',
  '权威机场',
  '墙外机场',
];

const hits = [];
function walkSrc(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (['dist', 'cache', 'logos'].includes(e.name)) continue;
      walkSrc(p);
    } else if (/\.(md|ts|vue|css|html|txt|mjs)$/i.test(e.name)) {
      const s = fs.readFileSync(p, 'utf8');
      for (const term of FORBIDDEN) {
        if (s.toLowerCase().includes(term.toLowerCase())) {
          hits.push(`${p}: ${term}`);
        }
      }
    }
  }
}
walkSrc('src');

const domains = new Map();
function walkDist(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (['assets', 'pagefind', 'logos'].includes(e.name)) continue;
      walkDist(p);
    } else if (e.name.endsWith('.html')) {
      const h = fs.readFileSync(p, 'utf8');
      for (const m of h.matchAll(/href=["'](https?:\/\/[^/"']+)/gi)) {
        const host = m[1].toLowerCase();
        domains.set(host, (domains.get(host) || 0) + 1);
      }
    }
  }
}
if (fs.existsSync('src/.vitepress/dist')) walkDist('src/.vitepress/dist');

console.log(JSON.stringify({
  forbiddenTermHits: hits.length,
  hits,
  uniqueOutboundHosts: domains.size,
  outboundHosts: [...domains.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([host, count]) => ({ host, count })),
}, null, 2));

if (hits.length > 0) process.exitCode = 1;
