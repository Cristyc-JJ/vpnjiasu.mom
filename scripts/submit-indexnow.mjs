import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const HOST = 'vpnjiasu.mom';
const KEY = 'dff6fe62f51e4303bd8e7e443f504409';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const SITEMAP_PATH = resolve(process.cwd(), 'dist', 'sitemap.xml');

function extractUrlsFromSitemap(xml) {
  const matches = [...xml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)];
  return [...new Set(matches.map((m) => m[1].trim()))];
}

async function main() {
  const xml = readFileSync(SITEMAP_PATH, 'utf8');
  const urlList = extractUrlsFromSitemap(xml);

  if (urlList.length === 0) {
    console.error('No URLs found in dist/sitemap.xml');
    process.exit(1);
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`Submitting ${urlList.length} URLs to IndexNow (${ENDPOINT})...`);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log(`HTTP ${res.status} ${res.statusText}`);
  if (text) console.log(text);

  if (res.status !== 200 && res.status !== 202) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
