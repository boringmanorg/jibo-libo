import { useEffect, useRef, useState, type Dispatch, type FormEvent, type ReactNode, type SetStateAction } from 'react';
import { MessageCircle, SendHorizontal, X } from 'lucide-react';
import { WaAnchor } from '@/components/WaAnchor';
import { waLink, XtsyMark } from '@/components/v2/primitives';
import { Link } from '@/lib/router-compat';
import {
  HELPLINE_ENDPOINT, HELPLINE_NAME, MAX_QUESTION_CHARS, recentHistory, safeHelplineLink, type HelplineMessage, type HelplineReply,
} from '@/lib/helpline/shared';
import { routeGTMEvent } from '@/utils/gtmEventRouter';

/** failed: an error notice, shown to the guest but not sent back as part of the conversation. */
export type ChatEntry = HelplineMessage & { desk?: boolean; failed?: boolean };

const STARTERS = ['What are the room prices?', 'What is the cancellation policy?', 'How do I reach XTSY from Guwahati?', 'When is TAB Bistro open?'];
const OFFLINE = 'I could not connect just now. Please try again, or reach out to Help desk on WhatsApp directly!';

const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|(https:\/\/[^\s)]+[^\s).,;:!?])/g;

/** Links and bold inside one line. Text is always rendered as text, never as HTML. */
function inline(text: string, onNavigate: () => void): ReactNode[] {
  const out: ReactNode[] = [];
  let at = 0;
  for (const m of text.matchAll(TOKEN)) {
    out.push(text.slice(at, m.index));
    at = m.index + m[0].length;
    const [, label, target, bold, bare] = m;
    if (bold) { out.push(<strong key={m.index}>{bold}</strong>); continue; }
    const href = safeHelplineLink(target ?? bare);
    const cls = 'font-bold text-xt-crimson underline underline-offset-2';
    if (!href) out.push(label ?? bare);
    else if (href.startsWith('/')) out.push(<Link key={m.index} to={href} onClick={onNavigate} className={cls}>{label ?? `xtsy.one${href}`}</Link>);
    else out.push(<a key={m.index} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{label ?? new URL(href).hostname}</a>);
  }
  out.push(text.slice(at));
  return out;
}

function Answer({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  const blocks: { list: boolean; lines: string[] }[] = [];
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const list = /^[-*•]\s+/.test(line);
    const last = blocks[blocks.length - 1];
    if (list && last?.list) last.lines.push(line.replace(/^[-*•]\s+/, ''));
    else blocks.push({ list, lines: [list ? line.replace(/^[-*•]\s+/, '') : line] });
  }
  return (
    <div className="flex flex-col gap-2">
      {blocks.map((b, i) => (b.list
        ? <ul key={i} className="m-0 flex list-disc flex-col gap-1 pl-5">{b.lines.map((l, j) => <li key={j}>{inline(l, onNavigate)}</li>)}</ul>
        : <p key={i} className="m-0">{inline(b.lines[0], onNavigate)}</p>))}
    </div>
  );
}

function DeskButton({ question }: { question?: string }) {
  const text = question ? `Hi XTSY! I need help with: ${question.slice(0, 300)}` : 'Hi XTSY! I need help.';
  return (
    <WaAnchor
      href={waLink(text, 'ai-helpline')}
      onClick={() => routeGTMEvent({ eventName: 'lead_initiated', params: { lead_type: 'whatsapp', page_path: window.location.pathname, message_context: 'ai-helpline' } })}
      className="inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-[#0B6B3A] px-4 text-[14px] font-bold text-white hover:bg-[#095730]"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp Help desk
    </WaAnchor>
  );
}

export default function HelplinePanel({ entries, setEntries, busy, setBusy, onClose }: {
  entries: ChatEntry[];
  setEntries: Dispatch<SetStateAction<ChatEntry[]>>;
  busy: boolean;
  setBusy: Dispatch<SetStateAction<boolean>>;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState('');
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => { input.current?.focus(); }, []);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [entries, busy]);

  // Full screen on phones, so following a link has to reveal the page.
  const onNavigate = () => { if (window.matchMedia('(max-width: 767px)').matches) onClose(); };

  const ask = async (text: string) => {
    const question = text.trim().slice(0, MAX_QUESTION_CHARS);
    if (!question || busy) return;
    // A question that got no answer is left out, so questions and answers always alternate.
    const answered = entries.filter((e, i) => !e.failed && !entries[i + 1]?.failed);
    const history = recentHistory([...answered.map(({ role, content, proof }) => (proof ? { role, content, proof } : { role, content })), { role: 'user', content: question }]);
    setEntries((prev) => [...prev, { role: 'user', content: question }]);
    setDraft('');
    setBusy(true);
    let answer: ChatEntry;
    try {
      const res = await fetch(HELPLINE_ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: history }) });
      const data = (await res.json()) as HelplineReply;
      answer = { role: 'assistant', content: data.reply || OFFLINE, desk: data.desk, failed: !res.ok, ...(data.proof && { proof: data.proof }) };
    } catch {
      answer = { role: 'assistant', content: OFFLINE, desk: true, failed: true };
    }
    // The messages live in the launcher, so an answer that arrives after closing is still there on reopening.
    setEntries((prev) => [...prev, answer]);
    setBusy(false);
    input.current?.focus();
  };
  const submit = (e: FormEvent) => { e.preventDefault(); void ask(draft); };
  const bubble = 'max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[15px] leading-relaxed [overflow-wrap:anywhere]';

  return (
    <section
      role="dialog"
      aria-label={HELPLINE_NAME}
      onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}
      className="xt fixed z-50 flex flex-col overflow-hidden max-md:right-0 max-md:top-0 max-md:h-[calc(100dvh-var(--consent-height,0px))] max-md:w-full md:bottom-[calc(var(--consent-height,0px)+24px)] md:right-4 md:h-[min(640px,calc(100dvh-var(--consent-height,0px)-48px))] md:w-[400px] md:rounded-2xl md:border md:border-xt-line md:shadow-[0_24px_60px_-20px_rgba(31,34,48,0.5)]"
    >
      <header className="flex items-center gap-3 bg-xt-ink px-4 py-3 text-xt-paper">
        <XtsyMark size={26} fill="#F4EFE8" />
        <div className="min-w-0 flex-1">
          <h2 className="xt-display m-0 text-[24px] leading-none">{HELPLINE_NAME}</h2>
          <p className="m-0 mt-1 text-[13px] text-xt-fog">Stays, food, tours and travel questions</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close helpline" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <div ref={log} role="log" aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-4 py-4">
        <div className={`${bubble} self-start bg-white text-xt-ink`}>
          Hi! I can answer questions about XTSY rooms, prices, policies, TAB Bistro, tours and rentals. I cannot make or change bookings.
        </div>
        {entries.length === 0 && (
          <div className="flex flex-col items-start gap-2">
            {STARTERS.map((s) => (
              <button key={s} type="button" onClick={() => void ask(s)} className="min-h-11 rounded-full border border-xt-stone bg-transparent px-4 text-left text-[14px] font-semibold text-xt-ink hover:border-xt-crimson hover:text-xt-crimson">
                {s}
              </button>
            ))}
          </div>
        )}
        {entries.map((e, i) => (e.role === 'user'
          ? <div key={i} className={`${bubble} self-end whitespace-pre-wrap bg-xt-crimson text-white`}>{e.content}</div>
          : (
            <div key={i} className="flex flex-col gap-2">
              <div className={`${bubble} self-start bg-white text-xt-ink`}><Answer text={e.content} onNavigate={onNavigate} /></div>
              {e.desk && <DeskButton question={entries[i - 1]?.content} />}
            </div>
          )))}
        {busy && <div className={`${bubble} self-start bg-white text-xt-mute`}>Looking that up…</div>}
      </div>

      <form onSubmit={submit} className="border-t border-xt-line bg-white px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-3">
        <div className="flex items-end gap-2">
          <textarea
            ref={input}
            value={draft}
            rows={1}
            maxLength={MAX_QUESTION_CHARS}
            aria-label="Your question"
            placeholder="Ask about your stay"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void ask(draft); } }}
            className="max-h-32 min-h-11 flex-1 resize-none rounded-2xl border border-xt-stone bg-white px-3.5 py-2.5 text-[16px] leading-snug text-xt-ink placeholder:text-xt-mute focus:border-xt-crimson focus:outline-none [field-sizing:content]"
          />
          <button type="submit" disabled={busy || !draft.trim()} aria-label="Send question" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-xt-crimson text-white hover:bg-xt-crimson-dark disabled:bg-xt-stone">
            <SendHorizontal className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <p className="m-0 mt-2 text-[12px] leading-snug text-xt-mute">
          AI answers can be wrong. Do not share ID or payment details. <Link to="/about/privacy-policy" onClick={onNavigate} className="text-xt-mute underline">Privacy</Link>
        </p>
      </form>
    </section>
  );
}
