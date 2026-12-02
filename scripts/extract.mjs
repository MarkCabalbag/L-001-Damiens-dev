// Extraction script (Section 2). Usage: node scripts/extract.mjs <start-url>
import * as cheerio from 'cheerio';
import fs from 'node:fs/promises';
import path from 'node:path';

const START = process.argv[2] || 'https://www.damiensplumbingservices.com.au/';
const ORIGIN = new URL(START).origin;
const OUT = 'extracted';
const MAX_PAGES = 40;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA = 'Mozilla/5.0 (compatible; SiteRebuildBot/1.0)';

await fs.mkdir(`${OUT}/pages`, { recursive: true });
await fs.mkdir(`${OUT}/images`, { recursive: true });
await fs.mkdir(`${OUT}/brand`, { recursive: true });
await fs.mkdir(`${OUT}/badges`, { recursive: true });

async function get(url, binary = false) {
  const res = await fetch(url, { headers: { 'user-agent': UA }, redirect: 'follow' });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return binary ? Buffer.from(await res.arrayBuffer()) : await res.text();
}

// 1. Collect URLs from the sitemap, else follow links
const queue = new Set([START]);
try {
  const sm = await get(`${ORIGIN}/sitemap.xml`);
  const $s = cheerio.load(sm, { xmlMode: true });
  $s('loc').each((_, el) => {
    const u = $s(el).text().trim();
    if (u.startsWith(ORIGIN) && !/\.(xml|jpg|png|pdf)$/i.test(u)) queue.add(u);
  });
  console.log('sitemap urls:', queue.size);
} catch (e) {
  console.log('no sitemap:', e.message);
}

const seen = new Set();
const pages = [];
const images = new Map(); // url -> {page, alt}
const failed = [];
const todo = [...queue];

while (todo.length && seen.size < MAX_PAGES) {
  const url = todo.shift().split('#')[0];
  if (seen.has(url)) continue;
  seen.add(url);
  try {
    await sleep(1100);
    const html = await get(url);
    const $ = cheerio.load(html);
    const slug = new URL(url).pathname.replace(/^\/|\/$/g, '') || 'home';
    const title = $('title').text().trim();
    const desc = $('meta[name=description]').attr('content') || '';
    $('script,style,noscript').remove();
    const lines = [];
    $('h1,h2,h3,h4,p,li,a.btn,address').each((_, el) => {
      const t = $(el).text().replace(/\s+/g, ' ').trim();
      if (!t) return;
      const tag = el.tagName.toLowerCase();
      lines.push(/^h\d$/.test(tag) ? `${'#'.repeat(+tag[1])} ${t}` : tag === 'li' ? `- ${t}` : t);
    });
    const dedup = lines.filter((l, i) => l !== lines[i - 1]);
    await fs.writeFile(
      `${OUT}/pages/${slug.replace(/\//g, '__')}.md`,
      `---\nurl: ${url}\ntitle: ${title}\ndescription: ${desc}\n---\n\n${dedup.join('\n\n')}\n`
    );
    pages.push({ url, slug, title });
    $('img').each((_, el) => {
      const srcset = $(el).attr('srcset');
      let src = $(el).attr('data-src') || $(el).attr('src');
      if (srcset) {
        const best = srcset.split(',').map((s) => s.trim().split(/\s+/)).sort((a, b) => parseInt(b[1] || 0) - parseInt(a[1] || 0))[0];
        if (best?.[0]) src = best[0];
      }
      if (!src || src.startsWith('data:')) return;
      const abs = new URL(src, url).href;
      if (!images.has(abs)) images.set(abs, { page: url, alt: $(el).attr('alt') || '' });
    });
    $('a[href]').each((_, el) => {
      try {
        const u = new URL($(el).attr('href'), url);
        u.hash = '';
        if (u.origin === ORIGIN && !/\.(jpg|jpeg|png|pdf|webp|svg)$/i.test(u.pathname) && !seen.has(u.href)) todo.push(u.href);
      } catch {}
    });
    console.log('ok', url);
  } catch (e) {
    failed.push(`${url} :: ${e.message}`);
    console.log('FAIL', url, e.message);
  }
}

// 2. Download images
const inventory = [];
for (const [url, meta] of images) {
  try {
    await sleep(500);
    const buf = await get(url, true);
    const name = path.basename(new URL(url).pathname).replace(/[^\w.\-]/g, '_') || `img-${inventory.length}`;
    const isLogo = /logo/i.test(name) || /logo/i.test(meta.alt);
    const dir = isLogo ? 'brand' : /badge|member|master/i.test(name + meta.alt) ? 'badges' : 'images';
    await fs.writeFile(`${OUT}/${dir}/${name}`, buf);
    inventory.push({ file: `${dir}/${name}`, url, bytes: buf.length, page: meta.page, alt: meta.alt });
  } catch (e) {
    failed.push(`${url} :: ${e.message}`);
  }
}

await fs.writeFile(`${OUT}/manifest.json`, JSON.stringify({ pages, inventory, failed }, null, 2));
console.log(`DONE pages=${pages.length} images=${inventory.length} failed=${failed.length}`);
