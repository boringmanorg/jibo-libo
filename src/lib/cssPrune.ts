/**
 * Keeps only the stylesheet rules a rendered page can use on its first screen.
 *
 * The full stylesheet (164 KB) used to travel inside every page ahead of its content, costing a
 * phone several network round trips before anything could paint (visitor data, 1–8 Dec 2026:
 * first paint 3.7 s at the 75th percentile). A rule is dropped only when it needs a class that is
 * nowhere in the page's HTML and not on the caller's always-keep list; everything else (element,
 * attribute and :root rules, @font-face, @property, used @keyframes) stays, in the original order,
 * so the cascade is unchanged. The complete stylesheet still loads afterwards.
 *
 * Plain text in, plain text out: no DOM and no Node APIs, so it runs in the server runtime.
 */

type Node =
  | { kind: 'raw'; text: string }
  | { kind: 'keyframes'; text: string; name: string }
  | { kind: 'group'; prelude: string; children: Node[] }
  | { kind: 'rule'; selectors: { text: string; needs: string[] }[]; body: string };

const GROUP = /^@(?:media|supports|layer|container|scope)\b/i;

/** Index just past the structure that opens at `i` (string, parenthesis or bracket aware scan). */
function scan(css: string, from: number, stop: (c: string) => boolean): number {
  let depth = 0;
  for (let i = from; i < css.length; i++) {
    const c = css[i] as string;
    if (c === '\\') { i++; continue; }
    if (c === '"' || c === "'") {
      for (i++; i < css.length && css[i] !== c; i++) if (css[i] === '\\') i++;
      continue;
    }
    if (c === '/' && css[i + 1] === '*') {
      const end = css.indexOf('*/', i + 2);
      i = end < 0 ? css.length : end + 1;
      continue;
    }
    if (c === '(' || c === '[') { depth++; continue; }
    if (c === ')' || c === ']') { if (depth > 0) depth--; continue; }
    if (depth === 0 && stop(c)) return i;
  }
  return css.length;
}

/** End of the block whose "{" is at `open`: index of the matching "}". */
function blockEnd(css: string, open: number): number {
  let level = 0;
  let i = open;
  while (i < css.length) {
    i = scan(css, i, (c) => c === '{' || c === '}');
    if (i >= css.length) return css.length;
    if (css[i] === '{') level++;
    else if (--level === 0) return i;
    i++;
  }
  return css.length;
}

function splitTop(text: string, sep: string): string[] {
  const out: string[] = [];
  let start = 0;
  for (;;) {
    const i = scan(text, start, (c) => c === sep);
    out.push(text.slice(start, i));
    if (i >= text.length) return out;
    start = i + 1;
  }
}

const unescape = (v: string) => v.replace(/\\([0-9a-fA-F]{1,6})\s?|\\(.)/g, (_m, hex: string | undefined, ch: string | undefined) => (hex ? String.fromCodePoint(parseInt(hex, 16)) : (ch ?? '')));

/** Classes a selector cannot match without. Classes inside :not(), multi-choice :is()/:where() and […] are not required. */
export function requiredClasses(selector: string): string[] {
  const out: string[] = [];
  for (let i = 0; i < selector.length; i++) {
    const c = selector[i] as string;
    if (c === '\\') { i++; continue; }
    if (c === '(' || c === '[') {
      const close = c === '(' ? ')' : ']';
      const start = i;
      let depth = 1;
      for (i++; i < selector.length && depth > 0; i++) {
        const d = selector[i];
        if (d === '\\') i++;
        else if (d === c) depth++;
        else if (d === close) depth--;
      }
      // :where(.a>b) / :is(.a .b) with a single alternative still needs its classes.
      if (c === '(' && /:(?:where|is)$/i.test(selector.slice(0, start))) {
        const inner = selector.slice(start + 1, i - 1);
        if (splitTop(inner, ',').length === 1) out.push(...requiredClasses(inner));
      }
      i--;
      continue;
    }
    if (c !== '.') continue;
    const m = /^(?:\\[0-9a-fA-F]{1,6}\s?|\\.|[\w-]|[^\x00-\x7f])+/.exec(selector.slice(i + 1));
    if (!m) continue;
    out.push(unescape(m[0]));
    i += m[0].length;
  }
  return out;
}

function parse(css: string): Node[] {
  const nodes: Node[] = [];
  let i = 0;
  while (i < css.length) {
    const at = scan(css, i, (c) => c === '{' || c === ';' || c === '}');
    if (at >= css.length) { const rest = css.slice(i); if (rest.trim()) nodes.push({ kind: 'raw', text: rest }); break; }
    if (css[at] !== '{') { // statement such as "@layer a,b;" (a stray "}" is passed through)
      nodes.push({ kind: 'raw', text: css.slice(i, at + 1) });
      i = at + 1;
      continue;
    }
    const end = blockEnd(css, at);
    const prelude = css.slice(i, at).trim();
    const body = css.slice(at + 1, end);
    const text = css.slice(i, end + 1);
    i = end + 1;
    if (GROUP.test(prelude)) nodes.push({ kind: 'group', prelude, children: parse(body) });
    else if (/^@(?:-webkit-)?keyframes\b/i.test(prelude)) nodes.push({ kind: 'keyframes', text, name: prelude.replace(/^@(?:-webkit-)?keyframes\s+/i, '').trim() });
    else if (prelude.startsWith('@')) nodes.push({ kind: 'raw', text });
    else nodes.push({ kind: 'rule', body, selectors: splitTop(prelude, ',').map((s) => ({ text: s.trim(), needs: requiredClasses(s) })) });
  }
  return nodes;
}

function emit(nodes: Node[], has: (cls: string) => boolean, keyframes: Node[]): string {
  let out = '';
  for (const n of nodes) {
    if (n.kind === 'raw') out += n.text;
    else if (n.kind === 'keyframes') { keyframes.push(n); out += `\u0000${keyframes.length - 1}\u0000`; }
    else if (n.kind === 'group') {
      const inner = emit(n.children, has, keyframes);
      if (inner) out += `${n.prelude}{${inner}}`;
    } else {
      const keep = n.selectors.filter((s) => s.needs.every(has));
      if (keep.length) out += `${keep.map((s) => s.text).join(',')}{${n.body}}`;
    }
  }
  return out;
}

let parsedFor = '';
let parsed: Node[] = [];

const decodeAttr = (v: string) => v.replace(/&amp;/g, '&').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");

/** Every class name used by the HTML's elements. */
export function htmlClasses(html: string): Set<string> {
  const out = new Set<string>();
  for (const m of html.matchAll(/\sclass="([^"]*)"/g)) for (const t of decodeAttr(m[1] ?? '').split(/\s+/)) if (t) out.add(t);
  return out;
}

/**
 * The stylesheet reduced to what `html` uses. `alwaysKeep` lists classes that appear only after
 * the page starts up (e.g. the consent banner) and must be styled without waiting.
 * Returns the full stylesheet unchanged if anything goes wrong.
 */
export function pruneCss(css: string, html: string, alwaysKeep?: ReadonlySet<string>): string {
  try {
    if (parsedFor !== css) { parsed = parse(css); parsedFor = css; }
    const used = htmlClasses(html);
    const keyframes: Node[] = [];
    const body = emit(parsed, (c) => used.has(c) || !!alwaysKeep?.has(c), keyframes);
    // Keyframes last-resolved: kept only when an animation or theme variable still names them.
    const out = body.replace(/\u0000(\d+)\u0000/g, (_m, idx: string) => {
      const k = keyframes[Number(idx)];
      if (!k || k.kind !== 'keyframes') return '';
      const name = k.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`[:\\s,]${name}(?![\\w-])`).test(body) ? k.text : '';
    });
    return out.length < css.length ? out : css;
  } catch {
    return css;
  }
}
