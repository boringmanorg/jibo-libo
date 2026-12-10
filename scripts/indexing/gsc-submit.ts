/**
 * Google Search Console via the official API (service account):
 *  1. (Re)submits every sitemap in the sitemap index.
 *  2. Runs the URL Inspection API on the priority pages and prints their
 *     index status (verdict, coverage, last crawl, Google-selected canonical).
 *
 * Google's Indexing API is NOT used: Google only allows it for JobPosting and
 * BroadcastEvent pages; using it for hostel/travel pages breaks their policy.
 *
 * Setup (one time):
 *  - Google Cloud: create a service account, enable "Google Search Console API",
 *    create a JSON key.
 *  - Search Console → Settings → Users and permissions → add the service
 *    account email as an Owner of the property (sc-domain:xtsy.one or https://xtsy.one/).
 *  - GitHub → Settings → Secrets → GSC_SERVICE_ACCOUNT_JSON = the JSON key;
 *    optional GSC_SITE_URL (default "sc-domain:xtsy.one").
 */
import crypto from 'crypto';
import fs from 'fs';

const SITE = process.env.GSC_SITE_URL || 'sc-domain:xtsy.one';
const PRIORITY = ['/', '/stays/best-hostel-in-shillong', '/cheap-hostels-shillong', '/stays/experience-by-xtsy', '/tours/plan-trip-with-ai', '/tours', '/tours/meghalaya-tour-packages', '/guides/things-to-do-in-meghalaya', '/tab-bistro', '/stays/pet-friendly', '/stays/female-travellers', '/stays/workation', '/guides/hostels-in-shillong-today', '/guides/shillong-dormitory'];

const b64url = (b: Buffer | string) => Buffer.from(b).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');

async function token(sa: { client_email: string; private_key: string }): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = b64url(JSON.stringify({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/webmasters', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }));
  const sig = b64url(crypto.createSign('RSA-SHA256').update(`${head}.${claim}`).sign(sa.private_key));
  const res = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${head}.${claim}.${sig}` }) });
  const j = await res.json() as { access_token?: string; error?: string };
  if (!j.access_token) throw new Error(`token error: ${JSON.stringify(j)}`);
  return j.access_token;
}

async function main() {
  for (const p of ['/8-day-meghalaya-itinerary', '/bike-trip-cherrapunji', '/meghalaya-villages', '/3-day-assam-trip', '/meghalaya-in-december', '/places-to-visit-in-meghalaya', '/guides/8-day-meghalaya-itinerary']) {
    for (const ua of ['Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)', 'Mozilla/5.0']) {
      const r = await fetch(`https://xtsy.one${p}`, { redirect: 'manual', headers: { 'user-agent': ua } });
      const html = r.status === 200 ? await r.text() : '';
      console.log('LIVE', p, ua.slice(0, 20), r.status, r.headers.get('location') ?? '', /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1] ?? '', /<meta name="robots" content="([^"]+)"/.exec(html)?.[1] ?? '');
    }
  }
  if (process.env.GSC_SERVICE_ACCOUNT_JSON) return;
  const raw = process.env.GSC_SERVICE_ACCOUNT_JSON;
  if (!raw) { console.log('GSC_SERVICE_ACCOUNT_JSON not set — skipping (see setup notes in this file).'); return; }
  const t = await token(JSON.parse(raw));
  const auth = { Authorization: `Bearer ${t}` };
  const site = encodeURIComponent(SITE);

  // READ-ONLY check (throwaway branch): what Search Console currently holds for each sitemap.
  const list = await (await fetch(`https://www.googleapis.com/webmasters/v3/sites/${site}/sitemaps`, { headers: auth })).json() as { sitemap?: Record<string, any>[] };
  for (const m of list.sitemap ?? []) {
    const c = (m.contents ?? []).map((x: any) => `${x.type} submitted=${x.submitted} indexed=${x.indexed ?? '-'}`).join('; ');
    console.log(`SM ${m.path} | submitted ${m.lastSubmitted} | read ${m.lastDownloaded ?? 'never'} | pending ${m.isPending} | errors ${m.errors} warnings ${m.warnings} | ${c}`);
  }
  const report: unknown[] = [];
  // Every page in the live sitemaps (as in the repo on this branch), inspected one by one.
  const maps2 = [...fs.readFileSync('public/sitemap_index.xml', 'utf8').matchAll(/<loc>https:\/\/xtsy\.one\/([^<]+)<\/loc>/g)].map((m) => `public/${m[1]}`);
  const urls = [...new Set(maps2.flatMap((f) => fs.existsSync(f) ? [...fs.readFileSync(f, 'utf8').matchAll(/<url>\s*<loc>([^<]+)<\/loc>/g)].map((m) => m[1]) : []))];
  console.log('TOTAL', urls.length);
  urls.splice(0, urls.length, ...['/guides/8-day-meghalaya-itinerary','/guides/bike-trip-cherrapunji','/guides/bike-trip-ziro','/guides/corporate-retreat-gangtok','/guides/corporate-retreat-kaziranga','/guides/honeymoon-package-shillong','/guides/meghalaya-tour-package-7-days','/guides/meghalaya-villages','/guides/places-to-visit-in-meghalaya','/guides/weekend-meghalaya-trip','/tours/tri-nation-himalayan-motorbike-expedition','/tours/xtsy-solo-traveller-pass-meghalaya','/tours/sikkim-peaceful-winter-retreat'].map((p) => `https://xtsy.one${p}`));
  const tally: Record<string, number> = {};
  for (const u of urls) {
    let s: Record<string, any> = {};
    for (let a = 0; a < 3; a++) {
      const r = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', { method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' }, body: JSON.stringify({ inspectionUrl: u, siteUrl: SITE }) });
      if (r.status === 429) { await new Promise((res) => setTimeout(res, 20000)); continue; }
      const j = await r.json() as any;
      s = j.inspectionResult?.indexStatusResult ?? { coverageState: `API ${r.status} ${j.error?.message ?? ''}` };
      break;
    }
    const k = String(s.coverageState ?? 'unknown');
    tally[k] = (tally[k] ?? 0) + 1;
    console.log('CANON', u.replace('https://xtsy.one', ''), '| google:', s.googleCanonical ?? '-', '| user:', s.userCanonical ?? '-', '| refs:', (s.referringUrls ?? []).slice(0, 3).join(','));
    if (s.verdict !== 'PASS') console.log('NOTIDX', k, '|', u.replace('https://xtsy.one', ''), '|', s.lastCrawlTime ?? 'never crawled');
  }
  for (const [k, n] of Object.entries(tally)) console.log('TALLY', n, k);
  fs.mkdirSync('shots', { recursive: true });
  fs.writeFileSync('shots/gsc-index-status.json', JSON.stringify(report, null, 1));
}
main().catch((e) => { console.error(e); process.exit(1); });
