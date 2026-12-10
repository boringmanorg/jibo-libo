#!/usr/bin/env node
/**
 * Keeps every price on the site equal to ZimmerStack (owner, 5 Dec 2026: "as per ZimmerStack rates
 * everywhere for all rooms; ZimmerStack might have smart pricing").
 *
 * 1. Reads the "From ₹…" rate of each room type on the public ZimmerStack booking page.
 * 2. If a rate differs from src/properties/xtsyHostel.ts (the site's single rate source), updates it there.
 * 3. Rewrites the same old amount where copy states it next to a room or bed word (₹450 → ₹499), in
 *    src/**\/*.ts(x) and public/llms*.txt, so text written by hand follows too.
 * Prints a summary; the workflow opens a pull request for the owner when anything changed.
 *
 * Usage: node scripts/zimmerstack/price-sync.mjs [saved-page.html]   (no file: fetches the live page)
 * No dependencies, so CI runs it without installing packages.
 */
import fs from 'node:fs';
import path from 'node:path';

const URL_ = process.env.ZIMMERSTACK_URL || 'https://xtsy-travellers-hostel.zimmerstack.site/';
const RATES_FILE = 'src/properties/xtsyHostel.ts';
const SUMMARY = process.env.GITHUB_STEP_SUMMARY;
const say = (s) => { console.log(s); if (SUMMARY) fs.appendFileSync(SUMMARY, s + '\n'); };

const html = process.argv[2] ? fs.readFileSync(process.argv[2], 'utf8') : await (await fetch(URL_, { headers: { 'User-Agent': 'xtsy-price-sync' } })).text();
const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&#8377;|&#x20b9;/gi, '₹').replace(/\s+/g, ' ');

// Room types and current rates from the site's rate file.
const src = fs.readFileSync(RATES_FILE, 'utf8');
const rooms = [...src.matchAll(/id: '([a-z0-9-]+)', name: '([^']+)'[\s\S]*?rate: rupees\((\d+)\)/g)].map((m) => ({ id: m[1], name: m[2], site: Number(m[3]) }));
if (rooms.length < 5) { say(`::error::Could not read room rates from ${RATES_FILE}`); process.exit(1); }

// Rate on ZimmerStack: the first ₹ amount after the room's name. Longer names first, so
// "Bed in 6 Bed Mixed Dormitory" is not matched inside another name.
const found = {};
for (const r of [...rooms].sort((a, b) => b.name.length - a.name.length)) {
  const i = text.indexOf(r.name);
  if (i < 0) continue;
  const m = text.slice(i + r.name.length, i + r.name.length + 400).match(/₹\s?([\d,]{3,7})/);
  if (m) found[r.id] = Number(m[1].replace(/,/g, ''));
}
const missing = rooms.filter((r) => !(r.id in found));
if (missing.length) {
  say(`::warning::ZimmerStack page did not show a rate for: ${missing.map((r) => r.name).join(', ')}. Nothing changed.`);
  process.exit(0);
}
const bad = rooms.filter((r) => found[r.id] < 100 || found[r.id] > 100000);
if (bad.length) { say(`::error::Implausible ZimmerStack rates: ${bad.map((r) => `${r.name} ₹${found[r.id]}`).join(', ')}`); process.exit(1); }

const changes = rooms.filter((r) => found[r.id] !== r.site).map((r) => ({ ...r, zs: found[r.id] }));
say(`### ZimmerStack price check\n\n| Room | Site | ZimmerStack |\n| --- | --- | --- |\n${rooms.map((r) => `| ${r.name} | ₹${r.site} | ₹${found[r.id]}${found[r.id] !== r.site ? ' ⚠️' : ''} |`).join('\n')}\n`);
if (!changes.length) { say('All rates match. Nothing to change.'); process.exit(0); }

// 1. The rate file.
let out = src;
for (const c of changes) {
  out = out.replace(new RegExp(`(id: '${c.id}'[\\s\\S]*?rate: rupees\\()${c.site}(\\))`), `$1${c.zs}$2`);
}
fs.writeFileSync(RATES_FILE, out);
// The reading the rate tests compare against.
fs.writeFileSync('scripts/zimmerstack/last-read.json', JSON.stringify({ read: new Date().toISOString().slice(0, 10), source: process.argv[2] ? 'file' : URL_, rates: Object.fromEntries(rooms.map((r) => [r.id, found[r.id]])) }, null, 2) + '\n');

// 2. Copy that states an old rate next to a room word. One pass, so swapped rates cannot collide.
const fmt = (n) => n.toLocaleString('en-IN');
const byOld = new Map(changes.map((c) => [c.site, c.zs]));
const amount = new RegExp(`(₹\\s?|Rs\\.?\\s?|INR\\s?)(${changes.map((c) => `${fmt(c.site).replace(',', ',?')}`).join('|')})(?!\\d|,\\d)`, 'g');
const ROOM_WORD = /dorm|bed|room|king|triple|suite|hostel|stay|experience by xtsy|glass|per night|\/night|a night/i;
const NOT_ROOM = /GST ?\(|decoration|bus|fare|taxi|cab|scooty|homestay|guest ?house|\/day|per day|per person|crore|lakh/i;
const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(ts|tsx)$/.test(e.name)) files.push(p); } };
walk('src');
walk('tests');
files.push('public/llms.txt', 'public/llms-full.txt');
const skip = /src\/properties\/|Reviews?|reviewSnapshot|menu/i;
let edited = 0;
for (const f of files.filter((f) => !skip.test(f) && fs.existsSync(f))) {
  const s = fs.readFileSync(f, 'utf8');
  const t = s.replace(amount, (m, cur, num, at) => {
    const near = s.slice(Math.max(0, at - 90), at + m.length + 60);
    if (!ROOM_WORD.test(near)) return m;
    // Same figure, different thing: a fee, fare or another place's price right next to it.
    if (NOT_ROOM.test(s.slice(Math.max(0, at - 14), at + m.length + 12))) return m;
    const next = byOld.get(Number(num.replace(/,/g, '')));
    return next ? `${cur}${num.includes(',') || next >= 1000 ? fmt(next) : next}` : m;
  });
  if (t !== s) { fs.writeFileSync(f, t); edited++; }
}
say(`Updated ${changes.length} rate(s) in ${RATES_FILE} and the stated price in ${edited} other file(s), tests included. Review the diff before merging; a test that lists retired prices may need the new rate removed from its list.`);
