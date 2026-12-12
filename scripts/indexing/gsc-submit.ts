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
  // THROWAWAY: OSRM road distance/time for the weekend-getaway pages (do not merge).
  const R: Record<string, [number, number, Record<string, [number, number]>]> = {"guwahati": [26.1445, 91.7362, {"shillong": [25.5788, 91.8933], "xtsy": [25.6025, 91.9449], "cherrapunji": [25.2702, 91.7323], "dawki": [25.1867, 92.0186], "kaziranga": [26.5775, 93.4006], "pobitora": [26.2397, 92.05], "manas": [26.6517, 90.9667], "haflong": [25.1694, 93.0167], "tezpur": [26.6338, 92.8008], "nameri": [26.93, 92.84]}], "kolkata": [22.5726, 88.3639, {"digha": [21.6266, 87.5074], "mandarmani": [21.66, 87.7], "shantiniketan": [23.68, 87.6855], "sundarbans-godkhali": [22.1167, 88.7333], "bishnupur": [23.0742, 87.32], "puri": [19.8135, 85.8312], "darjeeling": [27.041, 88.2663]}], "bangalore": [12.9716, 77.5946, {"mysore": [12.2958, 76.6394], "coorg-madikeri": [12.4244, 75.7382], "chikmagalur": [13.3153, 75.7754], "ooty": [11.4064, 76.6932], "hampi": [15.335, 76.46], "pondicherry": [11.9416, 79.8083], "wayanad-kalpetta": [11.6085, 76.083], "nandi-hills": [13.3702, 77.6835], "gokarna": [14.5479, 74.3188]}], "delhi": [28.6139, 77.209, {"agra": [27.1767, 78.0081], "jaipur": [26.9124, 75.7873], "rishikesh": [30.0869, 78.2676], "mussoorie": [30.4598, 78.0644], "nainital": [29.3803, 79.4636], "corbett-ramnagar": [29.3948, 79.1265], "shimla": [31.1048, 77.1734], "neemrana": [27.989, 76.3866]}], "mumbai": [19.076, 72.8777, {"lonavala": [18.7537, 73.4068], "alibaug": [18.6414, 72.8722], "igatpuri": [19.695, 73.56], "mahabaleshwar": [17.9307, 73.6477], "nashik": [19.9975, 73.7898], "matheran-dasturi": [18.9866, 73.2707], "kashid": [18.441, 72.91]}], "chennai": [13.0827, 80.2707, {"mahabalipuram": [12.6208, 80.1945], "pondicherry": [11.9416, 79.8083], "yelagiri": [12.5794, 78.64], "tirupati": [13.6288, 79.4192], "kanchipuram": [12.8342, 79.7036], "pulicat": [13.4167, 80.3167], "vellore": [12.9165, 79.1325]}], "hyderabad": [17.385, 78.4867, {"warangal": [17.9689, 79.5941], "srisailam": [16.0726, 78.8687], "bidar": [17.9133, 77.5301], "nagarjuna-sagar": [16.575, 79.311], "ananthagiri-hills": [17.315, 77.865], "hampi": [15.335, 76.46]}], "coimbatore": [11.0168, 76.9558, {"ooty": [11.4064, 76.6932], "coonoor": [11.353, 76.7959], "valparai": [10.327, 76.955], "munnar": [10.0889, 77.0595], "kodaikanal": [10.2381, 77.4892], "athirappilly": [10.2851, 76.57], "malampuzha": [10.83, 76.68]}]};
  for (const [city, [lat, lon, dests]] of Object.entries(R)) for (const [d, [dl, dn]] of Object.entries(dests)) {
    try {
      const r = await fetch(`https://router.project-osrm.org/route/v1/driving/${lon},${lat};${dn},${dl}?overview=false`, { headers: { 'user-agent': 'xtsy-ci/1.0' } });
      const j = await r.json() as any; const rt = j.routes?.[0];
      console.log('OSRM', city, d, rt ? (rt.distance / 1000).toFixed(0) : 'NA', rt ? (rt.duration / 3600).toFixed(1) : 'NA');
    } catch (e) { console.log('OSRM', city, d, 'ERR', String(e)); }
    await new Promise((res) => setTimeout(res, 1100));
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
