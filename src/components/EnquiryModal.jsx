import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { X, Plane, Route, Stamp, MessageCircle } from 'lucide-react';
import EnquiryForm from './EnquiryForm';
import { Img, Logo } from './ui';
import { PHOTOS } from '../utils/images';

/**
 * Site-wide enquiry popup.
 *   const { openEnquiry } = useEnquiry();
 *   openEnquiry({ productName, category, variant, extraFields, defaults, image })
 * Every "Enquire" button on the site uses this, so each popup carries the
 * exact tour / visa / service name into the WhatsApp or email message.
 */
const EnquiryCtx = createContext({ openEnquiry: () => {} });
export const useEnquiry = () => useContext(EnquiryCtx);

const AUTO_POPUP_DELAY = 5000; // 5 seconds after every page load / refresh
// Shown once per page load: a refresh shows it again, moving between pages does not.
let autoPopupDone = false;

export function EnquiryProvider({ children }) {
  const [cfg, setCfg] = useState(null);
  const { pathname } = useLocation();
  const lastFocus = useRef(null);

  const openEnquiry = useCallback((c) => {
    lastFocus.current = typeof document !== 'undefined' ? document.activeElement : null;
    setCfg({ variant: 'general', category: 'General enquiry', ...c });
    autoPopupDone = true;
  }, []);
  const close = useCallback(() => {
    setCfg(null);
    lastFocus.current?.focus?.();
  }, []);

  // Close when navigating to another page.
  useEffect(() => setCfg(null), [pathname]);

  // Auto popup 5s after the site loads (not on the contact page).
  useEffect(() => {
    if (autoPopupDone || pathname.startsWith('/contact')) return undefined;
    const t = setTimeout(() => {
      openEnquiry({
        productName: 'Trip planning enquiry',
        category: 'Website popup',
        title: 'Plan your dream trip',
        intro: 'Tell us where you want to go — our travel experts will craft a plan around you.',
        auto: true,
      });
    }, AUTO_POPUP_DELAY);
    return () => clearTimeout(t);
  }, [pathname, openEnquiry]);

  useEffect(() => {
    if (!cfg) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [cfg, close]);

  return (
    <EnquiryCtx.Provider value={{ openEnquiry }}>
      {children}
      <AnimatePresence>
        {cfg && (
          <m.div
            key="enquiry-modal"
            className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-md" onClick={close} aria-hidden="true" />
            <m.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="enquiry-modal-title"
              initial={{ opacity: 0, y: 80, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 60, scale: 0.96 }}
              transition={{ type: 'spring', damping: 26, stiffness: 240 }}
              className="relative grid max-h-[94dvh] w-full max-w-[68rem] grid-rows-[auto_1fr] overflow-hidden rounded-t-[2rem] bg-white shadow-[0_50px_100px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/20 sm:rounded-[2.25rem] md:h-[min(780px,92dvh)] md:grid-cols-[1fr_1.05fr] md:grid-rows-1"
            >
              <button
                type="button"
                onClick={close}
                className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-card ring-1 ring-navy/10 transition duration-500 hover:rotate-90 hover:bg-navy hover:text-white"
                aria-label="Close enquiry form"
              >
                <X className="h-5 w-5" />
              </button>

              {/* ===== Desktop: large photo box filling the navy panel ===== */}
              <div className="relative hidden bg-navy p-3 md:block">
                <m.div
                  initial={{ clipPath: 'inset(8% 8% 8% 8% round 28px)', opacity: 0 }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full overflow-hidden rounded-[1.75rem]"
                >
                  <Img id={cfg.image || PHOTOS.heroMaldives} alt="" animate={false} priority sizes="(min-width: 768px) 560px, 100vw" maxW={1600} q={90} width={1000} height={1250} ratio={1.25} className="absolute inset-0 h-full w-full animate-kenburns object-cover" />
                  <span className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0B1A33]/50 to-transparent" aria-hidden="true" />
                  <span className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#0B1A33]/95 via-[#0B1A33]/55 to-transparent" aria-hidden="true" />

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                    <span className="inline-flex items-center rounded-2xl bg-white px-3 py-2 shadow-lg">
                      <Logo className="h-8 w-auto" eager={false} />
                    </span>
                    <m.span
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.7 }}
                      className="mr-1 hidden items-center gap-2 rounded-full bg-white/15 px-3.5 py-2 text-[12px] font-semibold text-white ring-1 ring-white/30 backdrop-blur-md lg:flex"
                    >
                      <Plane className="h-3.5 w-3.5 rotate-45" aria-hidden="true" /> Plan with Travenso
                    </m.span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <m.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="font-display text-[1.7rem] leading-[1.1]">
                      Your journey,<br /><span className="italic text-white/80">thoughtfully planned.</span>
                    </m.p>
                    <ul className="mt-4 flex flex-wrap gap-2 text-[12px]">
                      {[
                        [Route, 'Customised itineraries'],
                        [Stamp, 'Visa & documentation help'],
                        [MessageCircle, 'Reply on WhatsApp or email'],
                      ].map(([I, t], k) => (
                        <m.li key={t} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 + k * 0.08 }} className="flex items-center gap-2 rounded-full bg-white/15 py-1 pl-1 pr-3 ring-1 ring-white/20 backdrop-blur-md">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-navy">
                            <I className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          {t}
                        </m.li>
                      ))}
                    </ul>
                  </div>
                </m.div>
              </div>

              {/* ===== Phones: compact navy header ===== */}
              <div className="relative isolate flex items-center gap-4 overflow-hidden bg-navy px-5 pb-5 pt-6 pr-16 text-white md:hidden">
                <span className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-white/30" aria-hidden="true" />
                <span className="pointer-events-none absolute -right-10 -top-10 -z-10 h-40 w-40 rounded-full border-2 border-dashed border-white/10" aria-hidden="true" />
                <div className="relative h-24 w-28 shrink-0 rounded-2xl bg-white/20 p-1 ring-1 ring-white/25">
                  <div className="relative h-full w-full overflow-hidden rounded-xl">
                    <Img id={cfg.image || PHOTOS.heroMaldives} alt="" animate={false} sizes="160px" maxW={480} q={90} width={160} height={200} ratio={1.25} className="h-full w-full object-cover" />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-white/60">Quick enquiry</p>
                  <p className="mt-1 font-display text-[1.35rem] leading-tight">Your journey, <span className="italic text-white/75">planned.</span></p>
                </div>
              </div>

              {/* ===== Form side ===== */}
              <div className="min-h-0 overflow-y-auto overscroll-contain bg-white">
                <div className="p-5 sm:p-8">
                  <div className="relative pb-5 md:pr-12">
                    <p className="hidden text-[11px] font-semibold uppercase tracking-[0.22em] text-navy/50 md:block">Quick enquiry</p>
                    <h2 id="enquiry-modal-title" className="font-display text-[1.6rem] leading-[1.1] text-navy sm:text-[2.1rem] md:mt-1">
                      {cfg.title || 'Send an enquiry'}
                    </h2>
                    {cfg.intro && <p className="mt-2.5 text-[14px] leading-6 text-charcoal/65">{cfg.intro}</p>}
                    <m.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="mt-4 flex items-center gap-3 rounded-2xl border-2 border-dashed border-navy/15 bg-navy-50/50 p-3"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                        <Plane className="h-4 w-4 rotate-45" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-navy/50">{cfg.subtitle || 'Enquiring about'}</span>
                        <span className="block truncate text-[14.5px] font-semibold text-navy">{cfg.productName}</span>
                      </span>
                    </m.div>
                  </div>
                  <div className="border-t border-navy/10 pt-5 [&_.field-label]:!text-[11px] [&_.field-label]:!tracking-[0.12em] [&_.field-label]:!text-navy/60 [&_.field]:!rounded-2xl [&_.field]:!border-transparent [&_.field]:!bg-soft [&_.field]:!py-3.5 [&_.field:focus]:!border-navy [&_.field:focus]:!bg-white [&_.field:hover]:!bg-navy-50/60 [&_button[type=submit]]:!bg-[#25D366] [&_button[type=submit]]:!min-h-[54px] [&_button[type=submit]]:!rounded-2xl [&_button[type=submit]]:!shadow-[0_16px_30px_-14px_rgba(37,211,102,0.8)] [&_.btn-navy]:!min-h-[54px] [&_.btn-navy]:!rounded-2xl [&_.btn-navy]:!shadow-[0_16px_30px_-14px_rgba(16,35,67,0.8)] [&_fieldset_button]:!rounded-full [&_fieldset_button]:!px-3.5 [&_fieldset_button]:!py-2">
                    <EnquiryForm
                      key={cfg.productName}
                      bare
                      variant={cfg.variant}
                      context={{ productName: cfg.productName, category: cfg.category }}
                      extraFields={cfg.extraFields || []}
                      defaults={cfg.defaults || {}}
                      places={cfg.places || []}
                      sectioned
                      autoFocus
                    />
                  </div>
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </EnquiryCtx.Provider>
  );
}

/** Button that opens the enquiry popup for a specific product / service. */
export function EnquireButton({ enquiry, className = 'btn-gold', children, ...rest }) {
  const { openEnquiry } = useEnquiry();
  return (
    <button type="button" className={className} onClick={() => openEnquiry(enquiry)} aria-haspopup="dialog" {...rest}>
      {children}
    </button>
  );
}

/** Alias kept for components that use the longer name. */
export const EnquiryButton = EnquireButton;