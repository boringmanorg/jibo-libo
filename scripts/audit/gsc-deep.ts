/**
 * On-demand Search Console detail (search-console.yml with the `public_key` input):
 *  - every page + query pair, every page and every query for the last 28 days and the 28 before;
 *  - the index status of every sitemap page (URL Inspection API, read-only).
 * The repo is public, so nothing is printed or saved in the clear: the result is encrypted to the
 * RSA public key given with the run, and only the person who started it can open it.
 */
import { constants, createCipheriv, createSign, publicEncrypt, randomBytes } from 'node:crypto';
import fs from 'node:fs';
import { gzipSync } from 'node:zlib';

const OUT = process.env.OUT_DIR || 'gsc-deep';
const SITE = process.env.GSC_SITE || 'sc-domain:xtsy.one';
const key = JSON.parse(process.env.GSC_SERVICE_ACCOUNT_JSON || '{}');
const pub = Buffer.from(process.env.PUBLIC_KEY_B64 || '', 'base64').toString();
const b64 = (s: string | Buffer) => Buffer.from(s).toString('base64url');

async function token() {
  const now = Math.floor(Date.now() / 1000);
  const body = `${b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${b64(JSON.stringify({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }))}`;
  const jwt = `${body}.${createSign('RSA-SHA256').update(body).sign(key.private_key).toString('base64url')}`;
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }) });
  if (!r.ok) throw new Error(`token: HTTP ${r.status}`);
  return ((await r.json()) as { access_token: string }).access_token;
}

const day = (back: number) => new Date(Date.now() - back * 86400e3).toISOString().slice(0, 10);

async function main() {
  if (!key.client_email || !pub.includes('PUBLIC KEY')) throw new Error('needs the Search Console secret and a public key');
  const headers = { authorization: `Bearer ${await token()}`, 'content-type': 'application/json' };
  const rows = async (dimensions: string[], from: number, to: number) => {
    const all: unknown[] = [];
    for (let startRow = 0; startRow < 100000; startRow += 25000) {
      const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`, { method: 'POST', headers, body: JSON.stringify({ startDate: day(from), endDate: day(to), dimensions, rowLimit: 25000, startRow }) });
      if (!r.ok) throw new Error(`query: HTTP ${r.status}`);
      const got = ((await r.json()) as { rows?: { keys: string[]; clicks: number; impressions: number; position: number }[] }).rows ?? [];
      all.push(...got.map((x) => [...x.keys, x.clicks, x.impressions, +x.position.toFixed(1)]));
      if (got.length < 25000) break;
    }
    return all;
  };
  const data: Record<string, unknown> = {
    pageQuery: await rows(['page', 'query'], 29, 2), pages: await rows(['page'], 29, 2), queries: await rows(['query'], 29, 2),
    pagesBefore: await rows(['page'], 57, 30), device: await rows(['device'], 29, 2), appearance: await rows(['searchAppearance'], 29, 2),
  };

  const paths = new Set<string>();
  for (const f of fs.readdirSync('public')) {
    if (!/^sitemap-.+\.xml$/.test(f) || f === 'sitemap-images.xml') continue;
    for (const m of fs.readFileSync(`public/${f}`, 'utf8').matchAll(/<loc>(https:\/\/xtsy\.one[^<]*)<\/loc>/g)) paths.add(m[1] as string);
  }
  const todo = [...paths];
  const index: unknown[] = [];
  let failed = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let u = todo.pop(); u; u = todo.pop()) {
      const r = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', { method: 'POST', headers, body: JSON.stringify({ inspectionUrl: u, siteUrl: SITE, languageCode: 'en-IN' }) }).catch(() => null);
      if (!r?.ok) { failed++; continue; }
      const i = ((await r.json()) as { inspectionResult?: { indexStatusResult?: Record<string, unknown>; richResultsResult?: { verdict?: string; detectedItems?: { richResultType: string; items?: { issues?: { issueMessage: string; severity: string }[] }[] }[] } } }).inspectionResult;
      const s = i?.indexStatusResult ?? {};
      index.push({ u, v: s.verdict, c: s.coverageState, t: s.lastCrawlTime, g: s.googleCanonical, uc: s.userCanonical, r: (s.referringUrls as string[] | undefined)?.length ?? 0, rich: i?.richResultsResult?.detectedItems?.map((d) => [d.richResultType, ...(d.items ?? []).flatMap((x) => x.issues ?? []).map((x) => `${x.severity}: ${x.issueMessage}`)]) });
    }
  }));
  data.index = index;
  data.inspectFailed = failed;

  const aes = randomBytes(32), iv = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', aes, iv);
  const body = Buffer.concat([c.update(gzipSync(JSON.stringify(data))), c.final()]);
  const wrapped = publicEncrypt({ key: pub, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, aes);
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(`${OUT}/deep.json`, JSON.stringify({ k: wrapped.toString('base64'), iv: iv.toString('base64'), tag: c.getAuthTag().toString('base64'), d: body.toString('base64') }));
  console.log(`done: ${index.length} pages inspected, ${failed} failed; result encrypted`);
}
main().catch((e) => { console.error(String(e).slice(0, 300)); process.exit(1); });
