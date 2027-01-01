// Prints how many page views the published site has had. Run with `npm run visits`.
import { COUNTER_API, COUNTER_HOST, COUNTER_NAMESPACE, TOTAL_KEY, pageKey } from '../src/lib/analytics.ts';

const BASE = '/AmericaUnwrapped';
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function count(key) {
  for (;;) {
    const response = await fetch(`${COUNTER_API}/get/${COUNTER_NAMESPACE}/${key}`);
    if (response.status === 429) {
      await pause(Number(response.headers.get('retry-after') ?? 10) * 1000);
      continue;
    }
    if (response.status === 404) return 0;
    if (!response.ok) throw new Error(`The counter answered ${response.status} for ${key}`);
    return (await response.json()).value;
  }
}

const sitemap = await fetch(`https://${COUNTER_HOST}${BASE}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`Could not read the sitemap (${sitemap.status})`);
const paths = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => new URL(match[1]).pathname.slice(BASE.length) || '/',
);

console.log(`Page views in all: ${await count(TOTAL_KEY)}`);
console.log(`Checking ${paths.length} pages, which takes a few minutes...`);
const rows = [];
for (const path of paths) {
  const views = await count(pageKey(path));
  if (views > 0) rows.push([views, path]);
  await pause(350);
}
for (const [views, path] of rows.sort((a, b) => b[0] - a[0])) console.log(`${String(views).padStart(6)}  ${path}`);
if (rows.length === 0) console.log('No page views yet.');
