import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { SocialIcon } from './ui';
import { whatsappHref } from '../config/business';

/**
 * Right-hand floating stack, above the Travel Assistant button:
 *   back-to-top (after scrolling) → WhatsApp → [Travel Assistant]
 * WhatsApp uses the central number in src/config/business.js.
 */
export default function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const wa = whatsappHref('Hello Travenso Travel, I would like to plan a trip.');

  return (
    <div className="fixed bottom-[6.25rem] right-4 z-40 flex flex-col items-end gap-3 md:right-6">
      <AnimatePresence>
        {show && (
          <m.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            aria-label="Back to top"
            className="mr-1.5 flex h-11 w-11 items-center justify-center rounded-full bg-gold text-white shadow-card transition hover:-translate-y-1"
          >
            <ArrowUp className="h-5 w-5" />
          </m.button>
        )}
      </AnimatePresence>
      {wa && (
        <m.a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Travenso Travel on WhatsApp"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: 'spring', damping: 14 }}
          className="group relative hidden h-14 w-14 animate-pulsering items-center justify-center rounded-full bg-navy text-white shadow-card ring-4 ring-white transition hover:scale-110 md:flex"
        >
          <SocialIcon name="whatsapp" className="h-7 w-7" />
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-card transition group-hover:opacity-100 sm:block">
            Chat on WhatsApp
          </span>
        </m.a>
      )}
    </div>
  );
}