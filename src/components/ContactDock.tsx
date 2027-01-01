import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import HelplineLauncher from '@/components/helpline/HelplineLauncher';

/** The two ways to reach XTSY from any page: the AI Helpline and the WhatsApp desk. */
export default function ContactDock() {
  return (
    <>
      <FloatingWhatsApp />
      {/* After the WhatsApp button, so the open chat covers it. */}
      <HelplineLauncher />
    </>
  );
}
