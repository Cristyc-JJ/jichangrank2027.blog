import fs from 'node:fs';
import path from 'node:path';

const HOST = 'jichangrank2027.blog';
const KEY = '79b2506d662d4ebc8ddb914b17e6de55';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('src/.vitepress/dist/sitemap.xml');

const sitemapXml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());

console.log(`Checking live key file: ${KEY_LOCATION}`);
const keyRes = await fetch(KEY_LOCATION);
const keyText = (await keyRes.text()).trim();
console.log(`Key file HTTP ${keyRes.status}, body="${keyText}"`);
if (!keyRes.ok || keyText !== KEY) {
  console.error('Key file is not yet live or does not match. Wait for Cloudflare Pages deploy to finish, then re-run: node scripts/submit-indexnow.mjs');
  process.exit(1);
}

console.log(`Submitting ${urlList.length} URLs to IndexNow...`);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
const body = await res.text();
if (body) console.log('Body:', body);
if (res.status !== 200 && res.status !== 202) process.exit(1);
