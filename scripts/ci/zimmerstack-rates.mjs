// Reads the public ZimmerStack booking page the way a guest sees it (no key) and records
// every room's displayed price for a few sample nights, plus the JSON the page loads.
import { chromium } from 'playwright';
import fs from 'node:fs';
const BASE = 'https://xtsy-travellers-hostel.zimmerstack.site';
const day = (d) => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10);
const stays = [[7, 8], [9, 10], [30, 31], [60, 62]];
fs.mkdirSync('out', { recursive: true });
const b = await chromium.launch();
const out = [];
for (const [a, z] of stays) {
  for (const adults of [1, 2]) {
    const p = await b.newPage({ viewport: { width: 1280, height: 2000 } });
    const json = [];
    p.on('response', async (r) => {
      const ct = r.headers()['content-type'] || '';
      if (/json/.test(ct) || /\/api\/|_next\/data|rsc/.test(r.url())) {
        try { json.push({ url: r.url(), status: r.status(), body: (await r.text()).slice(0, 20000) }); } catch {}
      }
    });
    const url = `${BASE}/book?checkIn=${day(a)}&checkOut=${day(z)}&adults=${adults}&children=0`;
    await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
    await p.waitForTimeout(4000);
    const text = await p.evaluate(() => document.body.innerText);
    const name = `${day(a)}_${day(z)}_a${adults}`;
    await p.screenshot({ path: `out/${name}.png`, fullPage: true });
    out.push({ url, text, json });
    await p.close();
  }
}
// Also the property page.
const p = await b.newPage({ viewport: { width: 1280, height: 2000 } });
await p.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
out.push({ url: BASE + '/', text: await p.evaluate(() => document.body.innerText), json: [] });
await p.screenshot({ path: 'out/home.png', fullPage: true });
fs.writeFileSync('out/rates.json', JSON.stringify(out, null, 1));
await b.close();
