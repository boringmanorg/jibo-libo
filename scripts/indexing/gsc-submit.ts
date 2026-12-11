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

// THROWAWAY READ-ONLY CHECK (branch ops/seo-aeo-check). Do not merge.
const WIKI = ["Shillong","Meghalaya","Cherrapunji","Dawki","Mawlynnong","Umngot_River","Living_root_bridge","Nohkalikai_Falls","Umiam_Lake","Elephant_Falls","Shillong_Peak","Mawsynram","Jowai","Krem_Liat_Prah","Siju_Cave","Nartiang_monoliths","Balpakram_National_Park","Mawphlang","Kongthong","Wangala","Shad_Suk_Mynsiem","Nongkrem_dance","Seven_Sisters_Falls","Laitlum_Canyons","Krang_Suri_Falls","Guwahati","Kamakhya_Temple","Kaziranga_National_Park","Majuli","Manas_National_Park","Tawang","Tawang_Monastery","Sela_Pass","Bum_La_Pass","Ziro","Ziro_Festival_of_Music","Mechuka","Dirang","Hornbill_Festival","Dzükou_Valley","Kohima","Khonoma","Loktak_Lake","Aizawl","Unakoti","Neermahal","Munnar","Alappuzha","Kumarakom","Thekkady","Varkala","Wayanad_district","Kochi","Ooty","Kodaikanal","Meenakshi_Temple","Rameswaram","Kanyakumari","Mahabalipuram","Puducherry","Chitwan_National_Park","Nagarkot","Bhaktapur","Upper_Mustang","Poon_Hill","Sarangkot","Langtang_National_Park","Phobjikha_Valley","Dochula_Pass","Haa_District","Bumthang_District","Phuentsholing","Kathmandu","Pokhara","Lumbini","Paro_Taktsang","Thimphu","Punakha_Dzong","Muktinath","Everest_base_camps","Annapurna_Sanctuary","Sikkim","Gangtok","Darjeeling"];
const UAS: Record<string, string> = {
  browser: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
  Googlebot: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  Bingbot: 'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)',
  GPTBot: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)',
  'OAI-SearchBot': 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot)',
  'ChatGPT-User': 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot',
  ClaudeBot: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)',
  'Claude-SearchBot': 'Mozilla/5.0 (compatible; Claude-SearchBot/1.0; +https://www.anthropic.com)',
  PerplexityBot: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)',
  'Google-Extended': 'Mozilla/5.0 (compatible; Google-Extended)',
  'Applebot': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)',
};
const PAGES = ['/', '/guides/meghalaya-travel-guide', '/destinations/meghalaya/cherrapunji/nohkalikai-falls', '/stays/best-hostel-in-shillong', '/guides/nepal-trip-from-india'];

async function main() {
  // 1. Wikipedia monthly pageviews (demand trend proxy): Dec 2024 .. Nov 2026.
  for (const art of WIKI) {
    const r = await fetch(`https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/${encodeURIComponent(art)}/monthly/20241201/20261130`, { headers: { 'user-agent': 'xtsy-ci/1.0 (ci@xtsy.one)' } });
    const j = r.ok ? await r.json() as any : { items: [] };
    console.log('WIKI', art, r.status, (j.items ?? []).map((x: any) => `${x.timestamp.slice(0, 6)}:${x.views}`).join(','));
  }
  // 2. Can search and AI crawlers fetch the live site?
  for (const p of ['/robots.txt', '/llms.txt', '/llms-full.txt', '/sitemap_index.xml']) {
    const r = await fetch(`https://xtsy.one${p}`, { headers: { 'user-agent': UAS.browser } });
    const t = await r.text();
    console.log('FILE', p, r.status, t.length);
    if (p === '/robots.txt') for (const l of t.split('\n')) console.log('ROBOTS', l);
    if (p === '/llms.txt') console.log('LLMS_HEAD', JSON.stringify(t.slice(0, 1500)));
  }
  for (const [name, ua] of Object.entries(UAS)) for (const p of PAGES) {
    try {
      const r = await fetch(`https://xtsy.one${p}`, { headers: { 'user-agent': ua, accept: 'text/html' }, redirect: 'manual' });
      const t = await r.text();
      const ld = (t.match(/application\/ld\+json/g) ?? []).length;
      const types = [...new Set([...t.matchAll(/"@type":\s*"([A-Za-z]+)"/g)].map((m) => m[1]))].join('/');
      const h1 = (t.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) ?? [])[1]?.replace(/<[^>]+>/g, '').slice(0, 60);
      console.log('UA', name, p, r.status, t.length, `ld=${ld}`, `types=${types}`, `robots=${(t.match(/<meta name="robots" content="([^"]+)"/) ?? [])[1] ?? '-'}`, `xrt=${r.headers.get('x-robots-tag') ?? '-'}`, `cf=${r.headers.get('cf-mitigated') ?? '-'}`, `h1=${h1 ?? '-'}`);
    } catch (e) { console.log('UA', name, p, 'ERR', String(e)); }
  }

  const raw = process.env.GSC_SERVICE_ACCOUNT_JSON;
  if (!raw) { console.log('GSC_SERVICE_ACCOUNT_JSON not set'); return; }
  const t = await token(JSON.parse(raw));
  const auth = { Authorization: `Bearer ${t}`, 'Content-Type': 'application/json' };
  const site = encodeURIComponent(SITE);
  const d = (n: number) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
  const q = async (tag: string, body: Record<string, unknown>) => {
    const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${site}/searchAnalytics/query`, { method: 'POST', headers: auth, body: JSON.stringify({ rowLimit: 5000, dataState: 'all', ...body }) });
    const j = await r.json() as any;
    if (j.error) console.log('ERR', tag, JSON.stringify(j.error));
    for (const row of j.rows ?? []) console.log(tag, row.keys.join(' | '), '|', row.clicks, row.impressions, row.position.toFixed(1));
  };
  // READ-ONLY Search Analytics. Last 28 days vs the 28 before.
  await q('Q28', { startDate: d(30), endDate: d(3), dimensions: ['query'] });
  await q('QPREV', { startDate: d(58), endDate: d(31), dimensions: ['query'] });
  await q('P28', { startDate: d(30), endDate: d(3), dimensions: ['page'] });
  await q('PPREV', { startDate: d(58), endDate: d(31), dimensions: ['page'] });
  await q('QP90', { startDate: d(93), endDate: d(3), dimensions: ['query', 'page'] });
  await q('APPEAR', { startDate: d(93), endDate: d(3), dimensions: ['searchAppearance'] });
  await q('COUNTRY', { startDate: d(30), endDate: d(3), dimensions: ['country'], rowLimit: 15 });
  await q('WEEK', { startDate: d(120), endDate: d(3), dimensions: ['date'] });
}

main().catch((e) => { console.error(e); process.exit(1); });
