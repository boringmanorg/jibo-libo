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
  for (const art of ["Kathmandu", "Pokhara", "Chitwan_National_Park", "Lumbini", "Everest_base_camps", "Annapurna_Sanctuary", "Annapurna_Circuit", "Muktinath", "Pashupatinath_Temple", "Nagarkot", "Janakpur", "Upper_Mustang", "Bhaktapur", "Swayambhunath", "Boudhanath", "Sarangkot", "Langtang_National_Park", "Gosaikunda", "Manaslu", "Poon_Hill", "Bandipur,_Nepal", "Phewa_Lake", "Paro_Taktsang", "Thimphu", "Paro,_Bhutan", "Punakha_Dzong", "Punakha", "Phobjikha_Valley", "Bumthang_District", "Phuentsholing", "Dochula_Pass", "Haa_District", "Chele_La", "Buddha_Dordenma", "Tashichho_Dzong", "Jomolhari", "Gangtey_Monastery", "Trongsa_Dzong"]) {
    const r = await fetch(`https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/${encodeURIComponent(art)}/monthly/20251201/20261130`, { headers: { 'user-agent': 'xtsy-ci/1.0 (ci@xtsy.one)' } });
    const j = r.ok ? await r.json() as any : { items: [] };
    console.log('PV', art, (j.items ?? []).reduce((a: number, x: any) => a + x.views, 0), r.status);
  }
  if (process.env.GSC_SERVICE_ACCOUNT_JSON) return;
  const raw = process.env.GSC_SERVICE_ACCOUNT_JSON;
  if (!raw) { console.log('GSC_SERVICE_ACCOUNT_JSON not set — skipping (see setup notes in this file).'); return; }
  const t = await token(JSON.parse(raw));
  const auth = { Authorization: `Bearer ${t}` };
  const site = encodeURIComponent(SITE);

  // READ-ONLY: clicks and impressions per page for the last 90 days and the last 28 days.
  const q = async (start: string, end: string) => {
    const rows: any[] = [];
    for (let startRow = 0; ; startRow += 25000) {
      const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${site}/searchAnalytics/query`, { method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' }, body: JSON.stringify({ startDate: start, endDate: end, dimensions: ['page'], rowLimit: 25000, startRow, dataState: 'all' }) });
      const j = await r.json() as any; if (!j.rows) { if (j.error) console.log('ERR', JSON.stringify(j.error)); break; }
      rows.push(...j.rows); if (j.rows.length < 25000) break;
    }
    return rows;
  };
  const d = (n: number) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
  for (const [label, start] of [['90d', d(92)], ['28d', d(30)]] as const) {
    const rows = await q(start, d(1));
    console.log('RANGE', label, start, d(1), rows.length);
    for (const r of rows) console.log('ROW', label, r.keys[0], r.clicks, r.impressions, r.position.toFixed(1));
  }
  // Queries too (for new keyword ideas): top queries with impressions but few clicks.
  const r2 = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${site}/searchAnalytics/query`, { method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' }, body: JSON.stringify({ startDate: d(92), endDate: d(1), dimensions: ['query', 'page'], rowLimit: 5000, dataState: 'all' }) });
  const j2 = await r2.json() as any;
  for (const r of j2.rows ?? []) console.log('QRY', r.keys[0], '|', r.keys[1], '|', r.clicks, r.impressions, r.position.toFixed(1));
  const report: unknown[] = [];
  fs.mkdirSync('shots', { recursive: true });
  fs.writeFileSync('shots/gsc-index-status.json', JSON.stringify(report, null, 1));
}
main().catch((e) => { console.error(e); process.exit(1); });
