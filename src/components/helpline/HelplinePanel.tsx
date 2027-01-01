import { tm } from '@/lib/tm';
import { useEffect, useRef, useState, type Dispatch, type FormEvent, type ReactNode, type SetStateAction } from 'react';
import { ArrowRight, ArrowUp, BedDouble, Bike, MapPin, MessageCircle, Mountain, RotateCcw, ScrollText, UtensilsCrossed, X } from 'lucide-react';
import { WaAnchor } from '@/components/WaAnchor';
import { waLink, XtsyMark } from '@/components/v2/primitives';
import { Link } from '@/lib/router-compat';
import { HELPLINE_ENDPOINT, HELPLINE_NAME, MAX_QUESTION_CHARS, MAX_QUESTIONS, safeHelplineLink, type HelplineCard, type HelplineReply } from '@/lib/helpline/shared';
import { routeGTMEvent } from '@/utils/gtmEventRouter';

export type ChatEntry = { role: 'user'; content: string } | ({ role: 'assistant' } & HelplineReply);

const TOPICS = [
  { icon: BedDouble, label: 'Rooms and prices', ask: 'What are the room prices?' },
  { icon: Mountain, label: 'Tours', ask: 'Show me Meghalaya tours' },
  { icon: UtensilsCrossed, label: 'TAB Bistro', ask: 'What does TAB Bistro serve?' },
  { icon: Bike, label: 'Cars and bikes', ask: 'Car and bike rental prices' },
  { icon: MapPin, label: 'Getting here', ask: 'How do I reach XTSY from Guwahati?' },
  { icon: ScrollText, label: 'Booking policy', ask: 'What is the cancellation policy?' },
];
const OFFLINE: HelplineReply = { reply: 'I could not connect just now. Please try again, or reach out to Help desk on WhatsApp directly!', desk: true };
const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-xt-crimson';

/** Bold inside one line. Text is always rendered as text, never as HTML. */
const inline = (text: string): ReactNode[] => text.split(/\*\*([^*]+)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

function Answer({ text }: { text: string }) {
  const blocks: { list: boolean; lines: string[] }[] = [];
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const list = line.startsWith('- ');
    const last = blocks[blocks.length - 1];
    if (list && last?.list) last.lines.push(line.slice(2));
    else blocks.push({ list, lines: [list ? line.slice(2) : line] });
  }
  return blocks.map((b, i) => (b.list
    ? <ul key={i} className="m-0 flex list-disc flex-col gap-1.5 pl-5 marker:text-xt-crimson">{b.lines.map((l, j) => <li key={j}>{inline(l)}</li>)}</ul>
    : <p key={i} className="m-0">{inline(b.lines[0])}</p>));
}

/** A site page opens in place; the booking page and the map open in a new tab. */
function SafeLink({ to, className, onNavigate, children }: { to: string; className: string; onNavigate: () => void; children: ReactNode }) {
  const href = safeHelplineLink(to);
  if (!href) return null;
  return href.startsWith('/')
    ? <Link to={href} onClick={onNavigate} className={className}>{children}</Link>
    : <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}

function Cards({ cards, onNavigate }: { cards: HelplineCard[]; onNavigate: () => void }) {
  return (
    <ul className="m-0 flex list-none flex-col divide-y divide-xt-line overflow-hidden rounded-2xl border border-xt-line bg-white p-0">
      {cards.map((c) => {
        const row = (
          <>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-bold leading-snug text-xt-ink">{c.title}</span>
              {c.note && <span className="mt-0.5 block text-[13px] leading-snug text-xt-mute">{c.note}</span>}
            </span>
            {c.price && (
              <span className="shrink-0 text-right">
                <span className="block text-[16px] font-bold leading-snug tabular-nums text-xt-crimson">{c.price}</span>
                {c.unit && <span className="block text-[12px] leading-snug text-xt-mute">{c.unit}</span>}
              </span>
            )}
          </>
        );
        const cls = 'flex min-h-12 items-center gap-4 px-4 py-3 no-underline';
        return <li key={c.title}>{c.to ? <SafeLink to={c.to} onNavigate={onNavigate} className={`${cls} transition-colors duration-150 hover:bg-xt-sand ${FOCUS} focus-visible:-outline-offset-2`}>{row}</SafeLink> : <div className={cls}>{row}</div>}</li>;
      })}
    </ul>
  );
}

function DeskButton({ question }: { question?: string }) {
  const text = question ? `Hi XTSY! I need help with: ${question.slice(0, 300)}` : 'Hi XTSY! I need help.';
  return (
    <WaAnchor
      href={waLink(text, 'ai-helpline')}
      onClick={() => routeGTMEvent({ eventName: 'lead_initiated', params: { lead_type: 'whatsapp', page_path: window.location.pathname, message_context: 'ai-helpline' } })}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0B6B3A] px-4 text-[14px] font-bold text-white hover:bg-[#095730] ${FOCUS}`}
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
  const lastQuestion = useRef<HTMLDivElement>(null);

  useEffect(() => { if (window.matchMedia('(min-width: 768px)').matches) input.current?.focus(); }, []);
  // Bring the latest question to the top, so a long answer is read from its first line.
  useEffect(() => { log.current?.scrollTo({ top: lastQuestion.current ? lastQuestion.current.offsetTop - 16 : 0 }); }, [entries, busy]);

  // Full screen on phones, so following a link has to reveal the page.
  const onNavigate = () => { if (window.matchMedia('(max-width: 767px)').matches) onClose(); };

  const ask = async (text: string) => {
    const question = text.trim().slice(0, MAX_QUESTION_CHARS);
    if (!question || busy) return;
    const questions = [...entries.flatMap((e) => (e.role === 'user' ? [e.content] : [])), question].slice(-MAX_QUESTIONS);
    setEntries((prev) => [...prev, { role: 'user', content: question }]);
    setDraft('');
    setBusy(true);
    let answer = OFFLINE;
    try {
      const res = await fetch(HELPLINE_ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ questions }) });
      const data = (await res.json()) as HelplineReply;
      if (data.reply) answer = data;
    } catch { /* shown as offline */ }
    // The messages live in the launcher, so an answer that arrives after closing is still there on reopening.
    setEntries((prev) => [...prev, { role: 'assistant', ...answer }]);
    setBusy(false);
  };
  const submit = (e: FormEvent) => { e.preventDefault(); void ask(draft); };
  const iconButton = `flex h-11 w-11 items-center justify-center rounded-full text-xt-ink hover:bg-xt-cream ${FOCUS}`;
  const lastUser = entries.reduce((at, e, i) => (e.role === 'user' ? i : at), -1);

  return (
    <section
      role="dialog"
      aria-label={HELPLINE_NAME}
      onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}
      className="xt fixed z-50 flex flex-col overflow-hidden bg-xt-sand max-md:right-0 max-md:top-0 max-md:h-[calc(100dvh-var(--consent-height,0px))] max-md:w-full md:bottom-[calc(var(--consent-height,0px)+24px)] md:right-4 md:h-[min(700px,calc(100dvh-var(--consent-height,0px)-48px))] md:w-[420px] md:rounded-3xl md:border md:border-xt-line md:shadow-[0_24px_60px_-20px_rgba(31,34,48,0.45)]"
    >
      <header className="flex items-center gap-3 border-b border-xt-line py-2.5 pl-4 pr-2">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-xt-crimson"><XtsyMark size={22} fill="#FFFFFF" /></span>
        <div className="min-w-0 flex-1">
          <h2 className="m-0 text-[16px] font-extrabold leading-tight text-xt-ink">{tm(HELPLINE_NAME)}</h2>
          <p className="m-0 mt-0.5 text-[13px] leading-tight text-xt-mute">Answers from xtsy.one</p>
        </div>
        {entries.length > 0 && (
          <button type="button" disabled={busy} onClick={() => { setEntries([]); input.current?.focus(); }} aria-label="Start a new chat" title="New chat" className={iconButton}>
            <RotateCcw className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        )}
        <button type="button" onClick={onClose} aria-label="Close helpline" className={iconButton}><X className="h-5 w-5" aria-hidden="true" /></button>
      </header>

      <div ref={log} role="log" aria-live="polite" className="relative flex-1 overflow-y-auto overscroll-contain px-4">
        {entries.length === 0 ? (
          <div className="flex min-h-full flex-col justify-end gap-5 py-5">
            <div className="flex flex-col gap-3">
              <p className="xt-display m-0 text-[44px] leading-none text-xt-ink">How can I help?</p>
              <p className="m-0 text-[15px] leading-relaxed text-xt-mute">Ask about stays, food, tours, rentals or a place you want to see. I cannot make or change bookings.</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {TOPICS.map(({ icon: Icon, label, ask: q }) => (
                <button key={label} type="button" onClick={() => void ask(q)} className={`flex min-h-[84px] flex-col items-start justify-between gap-2 rounded-2xl border border-xt-line bg-white p-3.5 text-left text-[15px] font-bold leading-tight text-xt-ink transition-colors duration-150 hover:border-xt-crimson ${FOCUS}`}>
                  <Icon className="h-5 w-5 text-xt-crimson" aria-hidden="true" />{label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex min-h-full flex-col gap-5 py-4">
            {entries.map((e, i) => (e.role === 'user'
              ? <div key={i} ref={i === lastUser ? lastQuestion : undefined} className="max-w-[85%] self-end whitespace-pre-wrap rounded-3xl rounded-br-lg bg-xt-crimson px-4 py-2.5 text-[15px] leading-relaxed text-white [overflow-wrap:anywhere]">{e.content}</div>
              : (
                <div key={i} className="flex flex-col gap-3 text-[15px] leading-relaxed text-xt-ink [overflow-wrap:anywhere]">
                  <Answer text={e.reply} />
                  {e.cards && <Cards cards={e.cards} onNavigate={onNavigate} />}
                  {(e.link || e.desk) && (
                    <div className="flex flex-wrap gap-2">
                      {e.link && (
                        <SafeLink to={e.link.to} onNavigate={onNavigate} className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-xt-ink px-4 py-2 text-[14px] font-bold leading-snug text-white no-underline hover:bg-xt-slate ${FOCUS}`}>
                          {e.link.label}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </SafeLink>
                      )}
                      {e.desk && <DeskButton question={(entries[i - 1] as { content?: string } | undefined)?.content} />}
                    </div>
                  )}
                  {i === entries.length - 1 && !busy && e.suggestions && (
                    <div className="flex flex-col items-start gap-2 pt-1">
                      {e.suggestions.map((s) => (
                        <button key={s} type="button" onClick={() => void ask(s)} className={`min-h-11 rounded-full border border-xt-stone bg-white px-4 py-2 text-left text-[14px] font-semibold leading-snug text-xt-ink transition-colors duration-150 hover:border-xt-crimson hover:text-xt-crimson ${FOCUS}`}>{s}</button>
                      ))}
                    </div>
                  )}
                </div>
              )))}
            {busy && (
              <div role="status" className="flex h-6 items-center gap-1.5">
                <span className="sr-only">Looking that up</span>
                {[0, 150, 300].map((d) => <span key={d} aria-hidden="true" style={{ animationDelay: `${d}ms` }} className="h-2 w-2 rounded-full bg-xt-crimson motion-safe:animate-pulse" />)}
              </div>
            )}
          </div>
        )}
      </div>

      <form onSubmit={submit} className="px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2">
        <div className="flex items-end gap-1.5 rounded-[26px] border border-xt-stone bg-white p-1 pl-4 focus-within:border-xt-crimson">
          <textarea
            ref={input}
            value={draft}
            rows={1}
            maxLength={MAX_QUESTION_CHARS}
            aria-label="Your question"
            placeholder="Ask anything about XTSY"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void ask(draft); } }}
            className="max-h-32 min-h-11 flex-1 resize-none border-0 bg-transparent py-2.5 text-[16px] leading-snug text-xt-ink placeholder:text-xt-mute focus:outline-none focus:ring-0 [field-sizing:content]"
          />
          <button type="submit" disabled={busy || !draft.trim()} aria-label="Send question" className={`flex h-11 w-11 max-md:h-12 max-md:w-12 shrink-0 items-center justify-center rounded-full bg-xt-crimson p-0 text-white hover:bg-xt-crimson-dark disabled:bg-xt-stone ${FOCUS}`}>
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <p className="m-0 mt-2 text-center text-[12px] leading-snug text-xt-mute">
          Answers can be wrong. Do not share ID or payment details. <Link to="/about/privacy-policy" onClick={onNavigate} className="text-xt-mute underline">Privacy</Link>
        </p>
      </form>
    </section>
  );
}
