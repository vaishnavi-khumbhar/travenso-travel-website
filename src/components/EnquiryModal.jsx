import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { X, ShieldCheck, Headphones, BadgeIndianRupee, Clock } from 'lucide-react';
import EnquiryForm from './EnquiryForm';
import { Img, Logo } from './ui';
import { BUSINESS_TAGLINE } from '../config/business';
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
              initial={{ opacity: 0, y: 60, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
              className="relative grid max-h-[94dvh] w-full max-w-4xl grid-rows-1 overflow-hidden rounded-t-[2rem] bg-white shadow-2xl sm:rounded-[2rem] md:h-[min(760px,92dvh)] md:grid-cols-[0.9fr_1.1fr] ring-1 ring-white/20"
            >
              <button
                type="button"
                onClick={close}
                className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-card ring-1 ring-navy/10 transition duration-500 hover:rotate-90 hover:bg-navy hover:text-white"
                aria-label="Close enquiry form"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Visual side — clear, full-colour photo with a soft gradient only at the bottom */}
              <div className="relative hidden overflow-hidden bg-navy md:block">
                <Img id={cfg.image || PHOTOS.heroMaldives} alt="" animate={false} priority sizes="420px" maxW={1280} width={700} height={1000} ratio={1.4} className="absolute inset-0 h-full w-full animate-kenburns object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-navy-950/95 via-navy-950/45 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-navy-950/40 to-transparent" />
                <div className="relative flex h-full flex-col justify-between p-7">
                  <span className="inline-flex w-fit items-center rounded-2xl bg-white px-3 py-2 shadow-lg">
                    <Logo className="h-9 w-auto" eager={false} />
                  </span>
                  <div className="text-white">
                    <p className="font-display text-[1.95rem] font-medium leading-[1.02]">Your journey,<br /><span className="italic text-white/75">thoughtfully planned.</span></p>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-white/70">{BUSINESS_TAGLINE}</p>
                    <ul className="mt-7 space-y-2.5 text-sm">
                      {[
                        [ShieldCheck, 'Trusted travel planning, 25+ years'],
                        [BadgeIndianRupee, 'Transparent pricing, no hidden charges'],
                        [Headphones, '24x7 travel assistance'],
                      ].map(([I, t], k) => (
                        <m.li key={t} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + k * 0.1 }} className="flex items-center gap-3 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 ring-1 ring-white/15 backdrop-blur-md">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy">
                            <I className="h-4 w-4" aria-hidden="true" />
                          </span>
                          {t}
                        </m.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Form side */}
              <div className="min-h-0 overflow-y-auto overscroll-contain bg-white">
                {/* phones: slim photo banner instead of the side panel */}
                <div className="relative h-28 overflow-hidden md:hidden">
                  <Img id={cfg.image || PHOTOS.heroMaldives} alt="" animate={false} sizes="100vw" maxW={960} width={800} height={240} ratio={0.3} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
                </div>
                <div className="p-4 sm:p-7">
                  <div className="px-2 pb-4 pt-1 pr-12">
                    <h2 id="enquiry-modal-title" className="font-display text-[1.7rem] font-medium leading-[1.05] text-navy sm:text-[2.05rem]">
                      {cfg.title || 'Send an enquiry'}
                    </h2>
                    {cfg.intro && <p className="mt-3 text-sm leading-6 text-charcoal/65">{cfg.intro}</p>}
                    <div className="mt-4 flex flex-wrap gap-2 text-[11.5px] font-medium text-navy/75">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1.5"><Clock className="h-3.5 w-3.5" aria-hidden="true" /> We reply on WhatsApp or email</span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1.5">Customised to your trip</span>
                    </div>
                  </div>
                <EnquiryForm
                  key={cfg.productName}
                  variant={cfg.variant}
                  context={{ productName: cfg.productName, category: cfg.category }}
                  extraFields={cfg.extraFields || []}
                  defaults={cfg.defaults || {}}
                  subtitle={cfg.subtitle || 'Enquiring about'}
                  compact
                  autoFocus
                />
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