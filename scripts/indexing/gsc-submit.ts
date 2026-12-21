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

// THROWAWAY READ-ONLY AUDIT, 21 Dec 2026 (do not merge). No submissions, no writes.
const TRENDING = ['christmas-in-shillong','meghalaya-permit-for-tourists','mechuka-travel-guide','haa-valley-bhutan','pashupatinath-temple-guide','janakpur-dham-guide','chitwan-national-park-guide','poon-hill-trek','kathmandu-to-pokhara'].map((s) => `/guides/${s}`);
const DISCOVERY = ['where-to-travel-in-india-right-now','places-to-visit-in-india-in-december','places-to-visit-in-india-in-january','places-to-visit-in-india-in-winter','new-year-trips-in-india','long-weekends-2027-india-trips','best-solo-trips-in-india','best-trips-for-couples-in-india','weekend-getaways-from-guwahati','weekend-getaways-from-kolkata','weekend-getaways-from-delhi','weekend-getaways-from-bangalore','hostels-in-shillong-compared'].map((s) => `/guides/${s}`);
const MERGED = ["nohkalikai-falls-guide", "nohkalikai-falls-meghalaya", "wei-sawdong-falls-guide", "wei-sawdong-falls-meghalaya", "rainbow-falls-guide", "mawsmai-cave-cherrapunji", "krang-suri-falls-guide", "krang-suri-falls-meghalaya", "dawki-umngot-river-guide", "dawki-river-travel-guide", "dawki-guide", "elephant-falls-guide", "elephant-falls-shillong", "laitlum-canyons-guide", "laitlum-canyons-shillong", "umiam-lake-shillong", "mawphlang-sacred-forest", "shillong-peak-viewpoint", "mawlynnong-guide", "mawlynnong-cleanest-village", "cherrapunji-guide", "cherrapunji-travel-guide", "shillong-guide", "shillong-travel-guide", "shnongpdeng-camping", "shnongpdeng-camping-guide", "places-to-visit-meghalaya", "waterfalls-in-meghalaya", "meghalaya-itinerary-planning", "2-day-meghalaya-itinerary", "3-day-meghalaya-trip", "4-day-meghalaya-trip", "living-root-bridge-trek", "guwahati-to-shillong-transport"].map((s) => `/guides/${s}`);
const CORE = ['/', '/stays', '/stays/best-hostel-in-shillong', '/stays/experience-by-xtsy', '/tab-bistro', '/tours', '/tours/meghalaya-tour-packages', '/guides/things-to-do-in-meghalaya', '/guides/meghalaya-travel-guide', '/rentals'];
const iso = (d: Date) => d.toISOString().slice(0, 10);
const day = (n: number) => { const d = new Date(); d.setUTCDate(d.getUTCDate() - n); return iso(d); };

async function main() {
  const sa = JSON.parse(process.env.GSC_SERVICE_ACCOUNT_JSON || '{}');
  if (!sa.client_email) { console.log('NO GSC SECRET'); }
  const tok = sa.client_email ? await token(sa) : '';
  const H = { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json' };
  const site = encodeURIComponent(SITE);
  const q = async (body: any) => {
    const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${site}/searchAnalytics/query`, { method: 'POST', headers: H, body: JSON.stringify(body) });
    const j = await r.json() as any; if (!r.ok) console.log('QERR', JSON.stringify(j).slice(0, 300)); return j.rows || [];
  };
  const out: any = {};
  if (tok) {
    // Latest date with data.
    const daily = await q({ startDate: day(100), endDate: day(0), dimensions: ['date'], rowLimit: 200 });
    out.daily = daily.map((r: any) => [r.keys[0], r.clicks, r.impressions, +r.position.toFixed(1)]);
    const last = daily.length ? daily[daily.length - 1].keys[0] : day(3);
    const end = new Date(last + 'T00:00:00Z');
    const back = (n: number) => { const d = new Date(end); d.setUTCDate(d.getUTCDate() - n); return iso(d); };
    out.lastDate = last;
    const W = { cur: [back(27), last], prev: [back(55), back(28)] };
    out.windows = W;
    for (const [k, [a, b]] of Object.entries(W)) {
      const t = await q({ startDate: a, endDate: b, rowLimit: 1 });
      out[`total_${k}`] = t[0] ? { clicks: t[0].clicks, impressions: t[0].impressions, ctr: +(t[0].ctr * 100).toFixed(2), position: +t[0].position.toFixed(1) } : null;
    }
    const [a, b] = W.cur;
    const rows = (r: any[]) => r.map((x: any) => [x.keys.join(' | '), x.clicks, x.impressions, +(x.ctr * 100).toFixed(1), +x.position.toFixed(1)]);
    out.queries = rows(await q({ startDate: a, endDate: b, dimensions: ['query'], rowLimit: 250 }));
    out.pages = rows(await q({ startDate: a, endDate: b, dimensions: ['page'], rowLimit: 250 }));
    out.pagesPrev = rows(await q({ startDate: W.prev[0], endDate: W.prev[1], dimensions: ['page'], rowLimit: 250 }));
    out.devices = rows(await q({ startDate: a, endDate: b, dimensions: ['device'] }));
    out.countries = rows(await q({ startDate: a, endDate: b, dimensions: ['country'], rowLimit: 10 }));
    out.appearance = rows(await q({ startDate: a, endDate: b, dimensions: ['searchAppearance'] }));
    out.newPages = rows(await q({ startDate: back(9), endDate: last, dimensions: ['page'], rowLimit: 100, dimensionFilterGroups: [{ filters: [{ dimension: 'page', operator: 'includingRegex', expression: 'places-to-visit-in-india|where-to-travel|weekend-getaways|new-year-trips|long-weekends|best-solo|best-trips-for|best-family|hostels-in-shillong-compared|christmas-in-shillong|meghalaya-permit|mechuka|haa-valley|pashupatinath|janakpur|chitwan|poon-hill|kathmandu-to-pokhara' }] }] }));
    out.brandZostel = rows(await q({ startDate: a, endDate: b, dimensions: ['query'], rowLimit: 100, dimensionFilterGroups: [{ filters: [{ dimension: 'query', operator: 'includingRegex', expression: 'zostel|hostel|dorm|backpack' }] }] }));
    out.bistro = rows(await q({ startDate: a, endDate: b, dimensions: ['query'], rowLimit: 60, dimensionFilterGroups: [{ filters: [{ dimension: 'page', operator: 'contains', expression: 'tab-bistro' }] }] }));
    // Sitemaps.
    const sm = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${site}/sitemaps`, { headers: H }).then((r) => r.json()) as any;
    out.sitemaps = (sm.sitemap || []).map((x: any) => ({ path: x.path, lastSubmitted: x.lastSubmitted, lastDownloaded: x.lastDownloaded, errors: x.errors, warnings: x.warnings, contents: x.contents }));
    // URL inspection.
    const inspect = async (p: string) => {
      const r = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', { method: 'POST', headers: H, body: JSON.stringify({ inspectionUrl: `https://xtsy.one${p}`, siteUrl: SITE }) });
      const j = await r.json() as any; const x = j.inspectionResult?.indexStatusResult;
      return x ? [p, x.verdict, x.coverageState, x.lastCrawlTime?.slice(0, 10) ?? '-', x.googleCanonical ?? '-'] : [p, 'ERR', JSON.stringify(j).slice(0, 120)];
    };
    out.inspect = {};
    for (const [k, list] of Object.entries({ core: CORE, trending: TRENDING, discovery: DISCOVERY, merged: MERGED })) {
      out.inspect[k] = [];
      for (const p of list) { out.inspect[k].push(await inspect(p)); await new Promise((r) => setTimeout(r, 300)); }
    }
  }
  // Live checks (status + key tags) as browser and as crawlers.
  const live: any[] = [];
  const grab = async (p: string, ua = UAS.browser) => {
    try { const r = await fetch(`https://xtsy.one${p}`, { headers: { 'user-agent': ua }, redirect: 'manual' }); const t = r.status === 200 ? await r.text() : '';
      return { p, s: r.status, loc: r.headers.get('location') || '', title: (t.match(/<title>([^<]*)/) || [])[1] || '', desc: (t.match(/name="description" content="([^"]*)/) || [])[1] || '', ld: (t.match(/application\/ld\+json/g) || []).length, types: [...new Set([...t.matchAll(/"@type":"([A-Za-z]+)"/g)].map((m) => m[1]))].slice(0, 14).join(','), robots: (t.match(/name="robots" content="([^"]*)/) || [])[1] || '', canon: (t.match(/rel="canonical" href="([^"]*)/) || [])[1] || '', bytes: t.length, h1: ((t.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '').replace(/<[^>]+>/g, '').slice(0, 90) }; }
    catch (e) { return { p, s: 'ERR ' + String(e).slice(0, 60) }; }
  };
  for (const p of [...CORE, ...TRENDING, ...DISCOVERY, '/xtsy-vs-zostel', '/guides/nohkalikai-falls-guide', '/guides/tab-bistro-by-xtsy-restaurant']) live.push(await grab(p));
  out.live = live;
  out.bots = [];
  for (const [n, ua] of Object.entries(UAS)) for (const p of ['/', '/guides/where-to-travel-in-india-right-now', '/stays/best-hostel-in-shillong']) { const g = await grab(p, ua); out.bots.push([n, p, g.s, g.bytes]); }
  for (const f of ['/robots.txt', '/llms.txt', '/llms-full.txt', '/sitemap-guides.xml']) {
    const r = await fetch(`https://xtsy.one${f}`, { headers: { 'user-agent': UAS.browser } }); const t = await r.text();
    out[f] = { s: r.status, bytes: t.length, urls: (t.match(/<loc>/g) || []).length, head: f === '/robots.txt' ? t.slice(0, 3000) : t.slice(0, 200), hasDiscovery: t.includes('where-to-travel-in-india-right-now') };
  }
  // Sitemap URL total.
  let total = 0; const idx = await (await fetch('https://xtsy.one/sitemap_index.xml')).text();
  for (const m of idx.matchAll(/<loc>([^<]+)<\/loc>/g)) { const t = await (await fetch(m[1])).text(); const n = (t.match(/<url>/g) || []).length; total += n; console.log('SITEMAP', m[1], n); }
  out.sitemapTotal = total;
  // PageSpeed (mobile) for 3 pages, no key: may be rate limited.
  out.psi = [];
  for (const p of ['/', '/tab-bistro', '/guides/where-to-travel-in-india-right-now']) {
    try { const j = await (await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent('https://xtsy.one' + p)}&strategy=mobile&category=performance&category=seo`)).json() as any;
      const L = j.lighthouseResult; const C = j.loadingExperience?.metrics || {};
      out.psi.push({ p, perf: L?.categories?.performance?.score, seo: L?.categories?.seo?.score, lcp: L?.audits?.['largest-contentful-paint']?.displayValue, cls: L?.audits?.['cumulative-layout-shift']?.displayValue, tbt: L?.audits?.['total-blocking-time']?.displayValue, field: { lcp: C.LARGEST_CONTENTFUL_PAINT_MS?.category, inp: C.INTERACTION_TO_NEXT_PAINT?.category, cls: C.CUMULATIVE_LAYOUT_SHIFT_SCORE?.category }, err: j.error?.message?.slice(0, 120) });
    } catch (e) { out.psi.push({ p, err: String(e).slice(0, 80) }); }
  }
  console.log('AUDIT_JSON_START');
  const b64 = Buffer.from(JSON.stringify(out)).toString('base64');
  for (let i = 0; i < b64.length; i += 4000) console.log('B64 ' + b64.slice(i, i + 4000));
  console.log('AUDIT_JSON_END');
}

main().catch((e) => { console.error(e); process.exit(1); });
