import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowUp, X, Send } from 'lucide-react';
import { SocialIcon, Logo } from './ui';
import { whatsappHref } from '../config/business';

/** Once closed, the chat bubble stays closed while the visitor moves between pages. */
let bubbleDismissed = false;

/**
 * Right-hand floating stack, above the Travel Assistant button:
 *   back-to-top (after scrolling) → WhatsApp chat bubble → WhatsApp button → [Travel Assistant]
 *
 * WhatsApp is deliberately in WhatsApp's own green so it stands out from the navy theme.
 * A few seconds after load a WhatsApp-style chat card pops up ("typing…" then a message);
 * tapping it opens WhatsApp with a ready message. Number comes from src/config/business.js.
 */
export default function FloatingActions() {
  const [show, setShow] = useState(false);
  const [bubble, setBubble] = useState(false);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (bubbleDismissed) return undefined;
    const a = setTimeout(() => setBubble(true), 3500);
    const b = setTimeout(() => setTyping(false), 5300);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);

  const close = () => { bubbleDismissed = true; setBubble(false); };
  const wa = whatsappHref('Hello Travenso Travel, I would like to plan a trip.');
  if (!wa) return null;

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

      {/* WhatsApp-style chat card */}
      <AnimatePresence>
        {bubble && (
          <m.div
            role="dialog"
            aria-label="Chat with Travenso Travel on WhatsApp"
            initial={{ opacity: 0, y: 24, scale: 0.9, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ type: 'spring', damping: 20, stiffness: 260 }}
            className="relative w-[18rem] overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/5"
          >
            {/* header */}
            <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white p-1">
                <Logo className="h-auto w-full" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[#25D366] ring-2 ring-[#075E54]" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">Travenso Travel</span>
                <span className="block text-[11px] text-white/75">{typing ? 'typing…' : 'Travel experts · WhatsApp'}</span>
              </span>
              <button type="button" onClick={close} className="flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white" aria-label="Close chat message">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* chat area */}
            <div className="bg-[#ECE5DD] px-4 py-4 [background-image:radial-gradient(rgba(7,94,84,0.07)_1px,transparent_1px)] [background-size:14px_14px]">
              <AnimatePresence mode="wait">
                {typing ? (
                  <m.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex gap-1 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm" aria-hidden="true">
                    {[0, 1, 2].map((d) => (
                      <m.span key={d} className="h-2 w-2 rounded-full bg-gray-400" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.15 }} />
                    ))}
                  </m.div>
                ) : (
                  <m.div key="msg" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="max-w-[92%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-[13.5px] leading-snug text-gray-800 shadow-sm">
                    Hi there 👋 Planning a holiday or need a visa? Message us on WhatsApp and our travel team will help you plan it.
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="group flex items-center justify-center gap-2 bg-[#25D366] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1EBE5A]"
            >
              <SocialIcon name="whatsapp" className="h-5 w-5" />
              Start chat on WhatsApp
              <Send className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </m.div>
        )}
      </AnimatePresence>

      {/* WhatsApp button: spinning gradient ring + ripple + notification badge (desktop; mobile has it in the bottom bar) */}
      <m.a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Travenso Travel on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, type: 'spring', damping: 14 }}
        onMouseEnter={() => !bubbleDismissed && setBubble(true)}
        className="group relative hidden h-16 w-16 items-center justify-center md:flex"
      >
        <span className="absolute inset-0 animate-spin rounded-full bg-[conic-gradient(from_0deg,#25D366,#128C7E,#ffffff,#25D366)] [animation-duration:3s]" aria-hidden="true" />
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2s]" aria-hidden="true" />
        <span className="relative flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.9)] transition duration-300 group-hover:scale-110 group-hover:bg-[#1EBE5A]">
          <SocialIcon name="whatsapp" className="h-8 w-8 animate-[wiggle_2.4s_ease-in-out_infinite]" />
        </span>
        <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white" aria-hidden="true">1</span>
      </m.a>
    </div>
  );
}