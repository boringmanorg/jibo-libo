/**
 * XTSY AI Helpline endpoint (owner, 23 Dec 2026; XTSY's own brain since 25 Dec 2026). Checks the request and
 * answers it with ./brain, on this server: no outside AI, no key, no cost per question. It never books, holds
 * or changes anything, and stores no messages.
 */
import { DESK_MESSAGE, MAX_QUESTION_CHARS, MAX_QUESTIONS, type HelplineReply } from './shared';

const MAX_BODY_BYTES = 12_000;
const WINDOW_MS = 10 * 60_000;
const PER_VISITOR = 60;
const visits = new Map<string, number[]>();

/** Simple brake on scripts, per server instance. */
export function overLimit(visitor: string, now = Date.now()): boolean {
  for (const [k, times] of visits) if (times[times.length - 1] < now - WINDOW_MS) visits.delete(k);
  const mine = (visits.get(visitor) ?? []).filter((t) => t > now - WINDOW_MS);
  if (mine.length >= PER_VISITOR) return true;
  visits.set(visitor, [...mine, now]);
  return false;
}
export const resetLimits = () => visits.clear();

export function parseQuestions(body: unknown): string[] | null {
  const raw = (body as { questions?: unknown } | null)?.questions;
  if (!Array.isArray(raw) || !raw.length || raw.length > MAX_QUESTIONS) return null;
  const out = raw.map((q) => (typeof q === 'string' ? q.trim() : ''));
  return out.every((q) => q && q.length <= MAX_QUESTION_CHARS) ? out : null;
}

function sameSite(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    // The hosting proxy may rewrite the request's own host, so the public addresses always count.
    const hosts = ['xtsy.one', 'www.xtsy.one', new URL(request.url).host, request.headers.get('host'), request.headers.get('x-forwarded-host')];
    return hosts.includes(new URL(origin).host);
  } catch { return false; }
}

const json = (body: HelplineReply, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' } });
const desk = (reply: string, status: number) => json({ reply, desk: true }, status);

export async function handleHelpline(request: Request): Promise<Response> {
  if (!sameSite(request)) return desk(DESK_MESSAGE, 403);
  const text = await request.text();
  let questions: string[] | null = null;
  if (text.length <= MAX_BODY_BYTES) { try { questions = parseQuestions(JSON.parse(text)); } catch { /* answered below */ } }
  if (!questions) return desk(DESK_MESSAGE, 400);
  if (overLimit(request.headers.get('cf-connecting-ip') ?? 'unknown')) {
    return desk('You have asked many questions in a short time. Please try again in a few minutes, or reach out to Help desk on WhatsApp directly!', 429);
  }
  try {
    const { answer } = await import('./brain/answer.server');
    return json(answer(questions));
  } catch (error) {
    console.error('[helpline]', error instanceof Error ? error.message : error);
    return desk('The helpline is not available right now. Kindly reach out to Help desk on WhatsApp directly!', 500);
  }
}
