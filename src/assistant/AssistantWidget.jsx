import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { Bot, X, Send, RotateCcw, ArrowRight } from 'lucide-react';
import { getEngine } from './engine';
import { SocialIcon } from '../components/ui';
import { whatsappHref, BUSINESS_NAME } from '../config/business';

/** Floating AI Travel Assistant — available on every page via <Layout>. */
export default function AssistantWidget() {
  const engine = useMemo(() => getEngine(), []);
  const [open, setOpen] = useState(false);

  // The mobile action bar opens/closes the assistant via a window event.
  useEffect(() => {
    const toggle = () => setOpen((o) => !o);
    window.addEventListener('travenso:assistant-toggle', toggle);
    return () => window.removeEventListener('travenso:assistant-toggle', toggle);
  }, []);
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('travenso:assistant-state', { detail: { open } }));
  }, [open]);
  const [state, setState] = useState(null);
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setTeaser(true), 6000);
    // The WhatsApp chat card takes this corner later on — hide the teaser then so they never overlap.
    const hide = () => setTeaser(false);
    window.addEventListener('travenso:wa-bubble', hide);
    return () => { clearTimeout(t); window.removeEventListener('travenso:wa-bubble', hide); };
  }, []);

  useEffect(() => {
    if (open && !state) {
      const s = engine.start();
      setState(s);
      setHistory(s.messages);
    }
    if (open) setTeaser(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, state, engine]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [history, typing]);

  const send = async (text) => {
    const value = text.trim();
    if (!value || !state || typing) return;
    setInput('');
    setHistory((h) => [...h, { role: 'user', text: value }]);
    setTyping(true);
    const [next] = await Promise.all([engine.reply({ ...state, history }, value), new Promise((r) => setTimeout(r, 550))]);
    setTyping(false);
    setState(next);
    setHistory((h) => [...h, ...next.messages]);
  };

  const restart = () => {
    const s = engine.start();
    setState(s);
    setHistory(s.messages);
  };

  const p = state?.profile || {};
  const brief =
    state?.step === 'summary'
      ? [
          `Hello ${BUSINESS_NAME}, I'd like help planning a trip. Here is my trip brief:`,
          '',
          `*Name:* ${p.name || '-'}`,
          `*City of residence:* ${p.city || '-'}`,
          `*Destination:* ${p.destination || '-'}`,
          ...((p.places || []).length ? [`*Places to explore:* ${p.places.join(', ')}`] : []),
          `*Travelling from:* ${p.departure || '-'}`,
          `*Preferred travel date:* ${p.dates || '-'}`,
          `*Trip duration:* ${p.duration || '-'}`,
          `*Adults:* ${p.adults || '-'}`,
          `*Children (below 12):* ${p.children || '0'}`,
          ...(p.childrenAges ? [`*Children's ages:* ${p.childrenAges}`] : []),
          `*Preferred hotel category:* ${p.hotel || '-'}`,
          `*Approx. budget per person:* ${p.budget || '-'}`,
          `*Visa assistance:* ${p.visa || '-'}`,
          ...(p.visaCount ? [`*Number of visas:* ${p.visaCount}`] : []),
          `*Holiday preferences:* ${(p.preferences || []).join(', ') || '-'}`,
          '',
          `Sent from the Travel Assistant on ${typeof window !== 'undefined' ? window.location.href : 'travensotravel.com'}`,
        ].join('\n')
      : '';
  const wa = brief && whatsappHref(brief);

  return (
    <>
      <AnimatePresence>
        {teaser && !open && (
          <m.button
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-[2.05rem] right-[14.25rem] z-40 hidden items-center gap-2 whitespace-nowrap rounded-full bg-white py-2 pl-3 pr-4 text-[12.5px] shadow-card ring-1 ring-navy/10 md:inline-flex"
          >
            {/* small chip beside the Travel Assistant button, so it never covers the WhatsApp button above */}
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-navy text-[10px] text-white" aria-hidden="true">✦</span>
            <span className="font-semibold text-navy">Need trip ideas?</span>
            <span className="text-charcoal/60">Ask me</span>
            <span className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 bg-white ring-1 ring-navy/10 [clip-path:polygon(0_0,100%_0,100%_100%)]" aria-hidden="true" />
          </m.button>
        )}
      </AnimatePresence>

      <m.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close travel assistant' : 'Open AI Travel Assistant'}
        aria-expanded={open}
        aria-controls="travel-assistant"
        className="fixed bottom-6 right-6 z-50 hidden h-14 items-center gap-2 rounded-full bg-navy pl-4 pr-5 text-sm font-semibold text-white shadow-card ring-4 ring-white transition hover:bg-navy-700 md:flex"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.96 }}
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gold text-white">
          {open ? <X className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
          {!open && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 animate-ping rounded-full bg-gold" />}
        </span>
        <span>{open ? 'Close' : 'Travel Assistant'}</span>
      </m.button>

      <AnimatePresence>
        {open && (
          <m.section
            id="travel-assistant"
            role="dialog"
            aria-label="Travenso AI Travel Assistant"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-[6.25rem] z-50 flex max-h-[min(620px,calc(100dvh-180px))] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-navy/10 md:inset-x-auto md:bottom-24 md:right-6 md:max-h-[min(620px,calc(100dvh-120px))] md:w-[390px]"
          >
            <header className="flex items-center gap-3 bg-navy px-5 py-4 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-white">
                <Bot className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <h2 className="text-sm font-semibold !text-white">Travenso Travel Assistant</h2>
                <p className="text-[11px] text-white/65">Guided planner · predefined demo responses</p>
              </div>
              <button type="button" onClick={restart} className="rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white" aria-label="Start over">
                <RotateCcw className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => setOpen(false)} className="rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white" aria-label="Close assistant">
                <X className="h-4 w-4" />
              </button>
            </header>

            <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-soft px-4 py-5" aria-live="polite">
              {history.map((msg, i) => (
                <m.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user' ? 'ml-auto rounded-br-sm bg-navy text-white' : 'rounded-bl-sm bg-white text-charcoal shadow-sm'
                  }`}
                >
                  {msg.text}
                </m.div>
              ))}
              {typing && (
                <div className="flex w-16 items-center gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-sm" aria-label="Assistant is typing">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-navy/40" style={{ animationDelay: `${d * 120}ms` }} />
                  ))}
                </div>
              )}

              {state?.step === 'summary' && !typing && (
                <div className="space-y-3 pt-1">
                  {state.suggestions?.length > 0 && (
                    <div className="rounded-2xl bg-white p-3 shadow-sm">
                      <p className="px-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal/50">Explore on our site</p>
                      <ul className="mt-1">
                        {state.suggestions.map((s) => (
                          <li key={s.to}>
                            <Link to={s.to} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-xl px-2 py-2 text-sm font-medium text-navy hover:bg-gold-light">
                              <span>
                                <span className="mr-2 rounded bg-soft px-1.5 py-0.5 text-[10px] uppercase text-charcoal/60">{s.kind}</span>
                                {s.label}
                              </span>
                              <ArrowRight className="h-4 w-4 shrink-0" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {wa ? (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn w-full !min-h-[52px] gap-2 bg-[#25D366] text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(37,211,102,0.9)] hover:bg-[#1EBE5A]"
                    >
                      <SocialIcon name="whatsapp" className="h-5 w-5" /> Send trip brief on WhatsApp
                    </a>
                  ) : (
                    <p className="rounded-xl bg-white p-3 text-center text-xs text-charcoal/60">WhatsApp enquiries are being set up.</p>
                  )}
                </div>
              )}
            </div>

            {state?.chips?.length > 0 && !typing && (
              <div className="flex max-h-[11rem] min-h-[3.75rem] shrink-0 flex-wrap content-start gap-2 overflow-y-auto border-t border-navy/10 bg-white px-4 py-3">
                {state.chips.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => send(c)}
                    className={`shrink-0 rounded-lg px-3 py-1.5 text-[12.5px] font-semibold leading-5 transition ${
                      c === 'Done' ? 'bg-navy text-white hover:bg-navy-700' : 'bg-white text-navy ring-1 ring-navy/15 hover:bg-navy hover:text-white hover:ring-navy'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            <form
              className="flex shrink-0 items-center gap-2 border-t border-navy/5 bg-white p-3"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <label htmlFor="assistant-input" className="sr-only">
                Type your answer
              </label>
              <input
                id="assistant-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={state?.step === 'summary' ? 'Ask a question…' : 'Type your answer…'}
                maxLength={300}
                autoComplete="off"
                className="field !rounded-full !py-2.5"
              />
              <button type="submit" disabled={!input.trim() || typing} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-white transition hover:bg-gold-dark disabled:opacity-40" aria-label="Send">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </m.section>
        )}
      </AnimatePresence>
    </>
  );
}