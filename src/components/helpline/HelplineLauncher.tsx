import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { isHiddenPath } from '@/components/FloatingWhatsApp';
import { HELPLINE_NAME } from '@/lib/helpline/shared';
import { useLocation } from '@/lib/router-compat';
import type { ChatEntry } from './HelplinePanel';

const HelplinePanel = lazy(() => import('./HelplinePanel'));

/** Button above the WhatsApp one, or beside it on computers so it stays clear of the hostel sign on the homepage. The chat itself loads on the first tap and keeps its messages while the visitor moves between pages. */
export default function HelplineLauncher() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<ChatEntry[]>([]);
  /** Kept here with the messages: a question may still be waiting for its answer when the chat is closed and reopened. */
  const [busy, setBusy] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setOpen(false);
    window.setTimeout(() => button.current?.focus(), 0);
  }, []);

  if (isHiddenPath(pathname)) return null;
  return (
    <>
      {!open && (
        <button
          ref={button}
          type="button"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          className="fixed max-md:bottom-[max(148px,calc(var(--consent-height,0px)+16px))] right-4 z-40 flex h-12 items-center gap-2 rounded-full bg-xt-crimson px-4 text-[14px] font-bold text-white shadow-lg transition-colors duration-200 hover:bg-xt-crimson-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-xt-crimson md:bottom-[max(92px,calc(var(--consent-height,0px)+16px))] xl:bottom-[max(28px,calc(var(--consent-height,0px)+16px))] xl:right-[84px]"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span aria-hidden="true">Ask XTSY™ AI</span>
          <span className="sr-only">Open {HELPLINE_NAME}</span>
        </button>
      )}
      {open && (
        <Suspense fallback={null}>
          <HelplinePanel entries={entries} setEntries={setEntries} busy={busy} setBusy={setBusy} onClose={close} />
        </Suspense>
      )}
    </>
  );
}
