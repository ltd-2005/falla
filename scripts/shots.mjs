// Screenshots: node scripts/shots.mjs <base-url> <out-folder> <width> <page[@scroll,scroll...]> ...   scroll is 0..1 of the page or a px value
import { chromium } from 'playwright-core';
import fs from 'fs';
const [base, out, width, ...jobs] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const phone = +width < 700, b = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'] });
await Promise.all([0, 1, 2].map(async (w) => { for (let i = w; i < jobs.length; i += 3) {
  const [pg, sc = '0'] = jobs[i].split('@'), c = await b.newContext({ viewport: { width: +width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone }), p = await c.newPage(); const err = [];
  p.on('pageerror', (e) => err.push(e.message)); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text()) && err.push(m.text()));
  await p.addInitScript(() => { sessionStorage.falla ??= '1'; }); await p.goto(`${base}/${pg}.html`); await p.waitForTimeout(3500);
  for (const s of sc.split(',')) { await p.evaluate((s) => { const H = document.documentElement.scrollHeight - innerHeight; scrollTo(0, +s <= 1 ? H * s : +s); }, s); await p.waitForTimeout(3200); await p.screenshot({ path: `${out}/${pg}-${String(s).padStart(6, '0')}.png`, timeout: 60000 }); }
  const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (err.length || over > 0) console.log(pg, 'overflow', over, [...new Set(err)].slice(0, 4)); await c.close(); } }));
await b.close();
