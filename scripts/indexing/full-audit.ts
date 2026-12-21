/** Read-only: inspects every sitemap URL in Google Search Console and fetches it live. Prints base64 gzip JSON. */
import crypto from 'crypto';
import fs from 'fs';
import zlib from 'zlib';
const SITE = process.env.GSC_SITE_URL || 'sc-domain:xtsy.one';
const b64url = (b: Buffer | string) => Buffer.from(b).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
async function token(sa: { client_email: string; private_key: string }) {
  const now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = b64url(JSON.stringify({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/webmasters', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }));
  const sig = b64url(crypto.createSign('RSA-SHA256').update(`${head}.${claim}`).sign(sa.private_key));
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${head}.${claim}.${sig}` }) });
  return ((await r.json()) as { access_token: string }).access_token;
}
async function main() {
  const t = await token(JSON.parse(process.env.GSC_SERVICE_ACCOUNT_JSON!));
  const auth = { Authorization: `Bearer ${t}` };
  const site = encodeURIComponent(SITE);
  const out: Record<string, unknown> = {};
  const sm = await (await fetch(`https://www.googleapis.com/webmasters/v3/sites/${site}/sitemaps`, { headers: auth })).json();
  out.sitemaps = sm;
  // live sitemap files
  const live: Record<string, string> = {};
  const idx = await (await fetch('https://xtsy.one/sitemap_index.xml')).text();
  const maps = [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urls: { url: string; map: string }[] = [];
  for (const m of maps) {
    const r = await fetch(m); const x = await r.text(); live[m] = `${r.status} ${r.headers.get('content-type')} ${x.length}`;
    for (const u of x.matchAll(/<loc>([^<]+)<\/loc>/g)) if (!u[1].match(/\.(jpe?g|png|webp)$/)) urls.push({ url: u[1], map: m.split('/').pop()! });
  }
  out.liveSitemaps = live; out.urlCount = urls.length;
  const rows: unknown[] = [];
  let i = 0;
  async function work() {
    while (i < urls.length) {
      const { url, map } = urls[i++];
      let st = 0, loc = '', canon = '', robots = '', xr = '', title = '';
      try {
        const r = await fetch(url, { redirect: 'manual', headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' } });
        st = r.status; loc = r.headers.get('location') || ''; xr = r.headers.get('x-robots-tag') || '';
        if (st === 200) { const h = await r.text(); canon = (h.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/) || [])[1] || ''; robots = (h.match(/<meta[^>]+name="robots"[^>]+content="([^"]+)"/) || [])[1] || ''; title = (h.match(/<title>([^<]*)/) || [])[1] || ''; }
      } catch (e) { st = -1; }
      let g: Record<string, unknown> = {};
      for (let a = 0; a < 3; a++) {
        const r = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', { method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' }, body: JSON.stringify({ inspectionUrl: url, siteUrl: SITE }) });
        if (r.status === 429) { await new Promise((s) => setTimeout(s, 20000)); continue; }
        const j = await r.json() as { inspectionResult?: { indexStatusResult?: Record<string, unknown> }; error?: { message: string } };
        g = j.inspectionResult?.indexStatusResult ?? { err: j.error?.message }; break;
      }
      rows.push({ url, map, st, loc, canon, robots, xr, tl: title.length, v: g.verdict, cov: g.coverageState, idx: g.indexingState, fetch: g.pageFetchState, rob: g.robotsTxtState, crawl: g.lastCrawlTime, gc: g.googleCanonical, uc: g.userCanonical, ref: (g.referringUrls as string[] | undefined)?.length ?? 0, sm: (g.sitemap as string[] | undefined)?.length ?? 0, err: g.err });
    }
  }
  await Promise.all([work(), work(), work(), work()]);
  out.rows = rows;
  const z = zlib.gzipSync(JSON.stringify(out)).toString('base64');
  console.log('BEGIN'); for (let k = 0; k < z.length; k += 4000) console.log(z.slice(k, k + 4000)); console.log('END');
}
main().catch((e) => { console.error(e); process.exit(1); });
