/**
 * The one source of public/robots.txt. Write it with: npx tsx scripts/robotsTxt.ts
 *
 * Owner, 26 Dec 2026: AI training only with written permission; AI search and answer tools stay
 * welcome, because they are how assistants find and quote xtsy.one. To authorise a company, move
 * its crawler from TRAINING to ANSWERS.
 *
 * Google-Extended stays allowed: Google uses that one switch for training and for Gemini reading
 * our pages when it answers, so refusing it would also cost Gemini citations.
 */
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export const PRIVATE_PATHS = ['/admin', '/admin-login', '/all-pages', '/book', '/franchise', '/franchise-login', '/api/'];
export const SEARCH = ['Googlebot', 'Bingbot', 'DuckDuckBot', 'Applebot', 'Yandex', 'Baiduspider', 'NaverBot', 'Sogou'];
export const SOCIAL = ['Twitterbot', 'facebookexternalhit', 'LinkedInBot', 'PinterestBot'];
/** Fetch pages to search or answer a person's question, and link back. */
export const ANSWERS = [
  'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'GoogleOther',
  'Meta-ExternalFetcher', 'MistralAI-User', 'DuckAssistBot', 'YouBot',
];
/** Collect pages or pictures for AI training or resale datasets. */
export const TRAINING = [
  'GPTBot', 'ClaudeBot', 'Claude-Web', 'anthropic-ai', 'Applebot-Extended', 'Meta-ExternalAgent', 'FacebookBot', 'Amazonbot', 'cohere-ai',
  'cohere-training-data-crawler', 'Bytespider', 'CCBot', 'Diffbot', 'ImagesiftBot', 'Timpibot', 'img2dataset', 'omgili', 'webzio-extended', 'Ai2Bot', 'PanguBot',
];

const rules = (extra = '') => `Allow: /\nAllow: /places-to-visit/\n${PRIVATE_PATHS.map((p) => `Disallow: ${p}`).join('\n')}${extra}`;
const each = (bots: string[], body: (b: string) => string) => bots.map((b) => `User-agent: ${b}\n${body(b)}`).join('\n\n');

export const robotsTxt = () => `# XTSY — robots.txt
# Canonical: https://xtsy.one
#
# AI training on our text, photos or design needs written permission from XTSY Ventures Private
# Limited: admin@xtsy.one. Search engines and AI answer tools may read and quote our pages with a link.
# Terms: https://xtsy.one/about/terms-of-service

# ── Search engines ───────────────────────────────────────────────
${each(SEARCH, (b) => rules(b === 'Yandex' ? '\nCrawl-delay: 2' : ''))}

# ── Social previews (fetch only the links people share) ──────────
${each(SOCIAL, () => 'Allow: /')}

# ── AI search and answer tools (welcome) ─────────────────────────
${each(ANSWERS, () => rules())}

# ── AI training and data collection (written permission only) ────
${each(TRAINING, () => 'Disallow: /')}

# ── Default ──────────────────────────────────────────────────────
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
${rules()}

# Sitemap
Sitemap: https://xtsy.one/sitemap_index.xml
Sitemap: https://xtsy.one/sitemap.xml
`;

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) fs.writeFileSync('public/robots.txt', robotsTxt());
