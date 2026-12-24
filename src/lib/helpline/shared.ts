/** XTSY AI Helpline: wording, limits and types shared by the chat panel and the server. Browser-safe. */
export const HELPLINE_NAME = 'XTSY AI Helpline';
export const HELPLINE_ENDPOINT = '/api/public/helpline';

/** Owner's wording (23 Dec 2026) for anything outside the helpline's information. */
export const DESK_MESSAGE = 'I cannot help with this. Kindly reach out to Help desk on WhatsApp directly!';

export const MAX_QUESTION_CHARS = 600;
/** The guest's own questions sent along, so "and for 3 nights?" is understood. Answers are never sent back. */
export const MAX_QUESTIONS = 6;

export type HelplineCard = { title: string; note?: string; price?: string; unit?: string; to?: string };
/** desk: show the WhatsApp Help desk button. link: the main page or booking button. suggestions: tappable next questions. */
export type HelplineReply = { reply: string; desk: boolean; cards?: HelplineCard[]; link?: { label: string; to: string }; suggestions?: string[] };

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
