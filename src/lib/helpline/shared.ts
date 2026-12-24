/** XTSY AI Helpline: wording and limits shared by the chat panel and the server handler. Browser-safe. */
export const HELPLINE_NAME = 'XTSY AI Helpline';
export const HELPLINE_ENDPOINT = '/api/public/helpline';

/** Owner's wording (23 Dec 2026) for anything outside the helpline's information. */
export const DESK_MESSAGE = 'I cannot help with this. Kindly reach out to Help desk on WhatsApp directly!';

export const MAX_QUESTION_CHARS = 600;
/** Messages of the conversation sent with each question. */
export const MAX_HISTORY = 10;

/** proof: the server's signature on an answer it wrote; the panel sends it back so the server can tell its own answers from made-up ones. */
export type HelplineMessage = { role: 'user' | 'assistant'; content: string; proof?: string };
/** desk: show the WhatsApp Help desk button under this answer. proof: see HelplineMessage. */
export type HelplineReply = { reply: string; desk: boolean; proof?: string };

/** The last few messages, always starting with a guest question. */
export function recentHistory(messages: HelplineMessage[]): HelplineMessage[] {
  const recent = messages.slice(-MAX_HISTORY);
  while (recent.length && recent[0].role !== 'user') recent.shift();
  return recent;
}

const ALLOWED_HOSTS = new Set(['xtsy.one', 'www.xtsy.one', 'xtsy-travellers-hostel.zimmerstack.site', 'wa.me', 'maps.google.com', 'maps.app.goo.gl']);

/**
 * A link the chat may show: a site path (for XTSY pages) or a full address on a known host.
 * Anything else returns null and is shown as plain text.
 */
export function safeHelplineLink(href: string): string | null {
  let url: URL;
  try { url = new URL(href, 'https://xtsy.one'); } catch { return null; }
  if (url.protocol !== 'https:' || !ALLOWED_HOSTS.has(url.hostname)) return null;
  return /^(www\.)?xtsy\.one$/.test(url.hostname) ? `${url.pathname}${url.search}${url.hash}` : url.href;
}
