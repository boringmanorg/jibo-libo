import { useEffect, useState, type ComponentType } from 'react';

/** Optional contact UI never competes with the page's initial images. */
export default function DeferredFloatingWhatsApp() {
  const [Contact, setContact] = useState<ComponentType | null>(null);
  useEffect(() => {
    let cancelled = false;
    let started = false;
    let timer: number | undefined;
    const events = ['pointerdown', 'keydown'] as const;
    const cleanup = () => {
      window.removeEventListener('load', afterLoad);
      events.forEach((event) => window.removeEventListener(event, load));
      window.clearTimeout(timer);
    };
    const load = () => {
      if (started || cancelled) return;
      started = true;
      cleanup();
      void import('@/components/FloatingWhatsApp').then(({ default: Component }) => {
        if (!cancelled) setContact(() => Component);
      }).catch(() => { /* Contact links elsewhere remain usable if this optional chunk fails. */ });
    };
    const afterLoad = () => { timer = window.setTimeout(load, 1000); };
    events.forEach((event) => window.addEventListener(event, load, { once: true, passive: true }));
    if (document.readyState === 'complete') afterLoad();
    else window.addEventListener('load', afterLoad, { once: true });
    return () => { cancelled = true; cleanup(); };
  }, []);
  return Contact ? <Contact /> : null;
}
