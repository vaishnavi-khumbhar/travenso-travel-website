import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Mail, Plane, X } from 'lucide-react';
import { Logo, SocialIcon } from './ui';
import SocialLinks from './SocialLinks';
import { useEnquiry } from './EnquiryModal';
import { Magnetic } from './motion';
import { NAV_LINKS } from '../config/site';
import { displayPhone, displayEmail, whatsappHref, emailHref, BUSINESS_TAGLINE } from '../config/business';

/** Pages whose hero is a full-bleed video/photo: the bar starts as see-through glass there. */
/** Slow ticker in the top bar — what we do, not offers or claims. */
const TICKER = ['International holidays', 'Visa assistance', 'Flights', 'Hotels', 'Cruises', 'Corporate travel & MICE', 'Travel insurance', 'Forex'];

const GLASS_ROUTES = /^\/($|tours\/?$|about-us\/?$|our-services\/?$|contact\/?$|tours\/[^/]+\/?$|visa\/[^/]+\/?$|our-services\/[^/]+\/?$|blog\/[^/]+\/?$|privacy-policy|terms-and-conditions)/;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);
  const { pathname } = useLocation();
  const { openEnquiry } = useEnquiry();
  const wa = whatsappHref('Hello Travenso Travel, I would like to plan a trip.');
  const mail = emailHref();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const plan = () =>
    openEnquiry({ productName: 'Trip planning enquiry', category: 'Plan your trip', title: 'Plan your trip', intro: 'Share a few details and our team will design your itinerary.' });

  const glass = GLASS_ROUTES.test(pathname) && !scrolled && !open;
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  return (
    <header className={`fixed inset-x-0 top-0 ${open ? 'z-[80]' : 'z-50'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>

      {/* Top bar — WhatsApp chip, a slow service ticker and socials; folds away on scroll */}
      <div className={`overflow-hidden text-[12.5px] transition-all duration-500 ${scrolled ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100'} ${glass ? 'bg-transparent' : 'bg-navy'} text-white/85`}>
        <div className="container-site flex h-11 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 whitespace-nowrap rounded-full bg-white/10 py-1 pl-1 pr-3 ring-1 ring-white/20 backdrop-blur transition hover:bg-[#25D366] hover:ring-[#25D366]">
                <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <SocialIcon name="whatsapp" className="h-3.5 w-3.5" />
                </span>
                <span className="font-semibold text-white">{displayPhone()}</span>
              </a>
            ) : null}
            {mail ? (
              <a href={mail} className="hidden items-center gap-2 whitespace-nowrap rounded-full py-1 pl-1 pr-3 transition hover:bg-white/10 md:flex">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20"><Mail className="h-3 w-3" aria-hidden="true" /></span>
                {displayEmail()}
              </a>
            ) : null}
          </div>
          <div className="relative hidden min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)] lg:block" aria-hidden="true">
            <div className="flex w-max animate-marquee gap-8 whitespace-nowrap text-[11.5px] uppercase tracking-[0.22em] text-white/60 [animation-duration:40s]">
              {[0, 1].map((n) => (
                <span key={n} className="flex gap-8">
                  {TICKER.map((t) => <span key={t} className="flex items-center gap-8">{t}<Plane className="h-3 w-3 rotate-45 text-white/40" /></span>)}
                </span>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <SocialLinks size="mini" />
          </div>
        </div>
      </div>

      {/* Main bar — a floating capsule: glass over hero videos, solid white once you scroll */}
      <div className={`relative transition-all duration-500 ${scrolled ? 'pt-2' : 'pt-1'}`}>
        <nav className="container-site" aria-label="Main navigation">
          <div
            className={`relative flex items-center justify-between gap-4 rounded-full py-1.5 pl-1.5 pr-1.5 transition-all duration-500 ${
              glass ? 'bg-white/10 ring-1 ring-white/25 backdrop-blur-xl' : 'bg-white/95 shadow-[0_18px_40px_-20px_rgba(16,35,67,0.45)] ring-1 ring-navy/10 backdrop-blur-xl'
            }`}
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-8 -bottom-px h-[2px] overflow-hidden rounded-full">
              <m.span style={{ scaleX: progress }} className={`absolute inset-0 origin-left ${glass ? 'bg-white/80' : 'bg-navy'}`} />
            </span>
            <Link to="/" aria-label="Travenso Travel — Home" className="relative z-20 shrink-0 rounded-full bg-white px-4 py-1.5 shadow-sm transition-all duration-500">
              <Logo className={`w-auto transition-all duration-500 ${scrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-12'}`} />
            </Link>

            <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1" onMouseLeave={() => setHover(null)}>
              {NAV_LINKS.map((l) => {
                const active = l.to === '/' ? pathname === '/' : pathname.startsWith(l.to);
                const lit = hover ? hover === l.to : active;
                return (
                  <li key={l.to} className="relative" onMouseEnter={() => setHover(l.to)}>
                    {lit && (
                      <m.span layoutId="nav-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} className={`absolute inset-0 rounded-full ${glass ? 'bg-white' : 'bg-navy'}`} aria-hidden="true" />
                    )}
                    <NavLink
                      to={l.to}
                      end={l.to === '/'}
                      className={`relative z-10 block whitespace-nowrap rounded-full px-2.5 py-2.5 text-[13.5px] font-medium transition-colors duration-300 xl:px-4 xl:text-[14px] 2xl:px-5 ${
                        lit ? (glass ? 'text-navy' : 'text-white') : glass ? 'text-white/85' : 'text-navy/70'
                      }`}
                    >
                      {l.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <Magnetic strength={0.25} className="hidden sm:inline-flex">
                <button type="button" onClick={plan} className={`group btn !min-h-[50px] gap-3 whitespace-nowrap py-1.5 pl-4 pr-1.5 font-semibold xl:pl-5 ${glass ? 'bg-white text-navy' : 'bg-navy text-white'}`} aria-haspopup="dialog">
                  Plan Your Trip
                  <span className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45 ${glass ? 'bg-navy text-white' : 'bg-white text-navy'}`}>
                    <Plane className="h-4 w-4" />
                  </span>
                </button>
              </Magnetic>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className={`relative inline-flex h-12 w-12 items-center justify-center rounded-full transition lg:hidden ${
                  open ? 'bg-white text-navy' : glass ? 'bg-white text-navy' : 'bg-navy text-white'
                }`}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                <span className="relative block h-3.5 w-5" aria-hidden="true">
                  <span className={`absolute left-0 h-[1.5px] w-5 rounded bg-current transition-all duration-500 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                  <span className={`absolute left-0 top-1.5 h-[1.5px] rounded bg-current transition-all duration-300 ${open ? 'w-0 opacity-0' : 'w-3.5'}`} />
                  <span className={`absolute left-0 h-[1.5px] w-5 rounded bg-current transition-all duration-500 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
                </span>
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile menu — full-height navy sheet */}
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-navy text-white lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 44px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full border border-white/10" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-10 top-[40%] h-48 w-48 rounded-full border border-white/10" aria-hidden="true" />
            <div className="flex items-center justify-between px-5 pt-4">
              <span className="rounded-2xl bg-white px-2.5 py-1.5"><Logo className="h-10 w-auto" /></span>
              <button type="button" onClick={() => setOpen(false)} className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="mt-6 flex-1 overflow-y-auto px-6">
              {NAV_LINKS.map((l, i) => (
                <m.li key={l.to} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + 0.06 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="border-b border-white/10">
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) => `flex items-center justify-between py-4 font-display text-[2rem] leading-none ${isActive ? 'text-white' : 'text-white/70'}`}
                  >
                    <span><span className="mr-3 align-middle font-sans text-xs tracking-widest text-white/40">0{i + 1}</span>{l.label}</span>
                    <ArrowRight className="h-5 w-5 opacity-50" />
                  </NavLink>
                </m.li>
              ))}
            </ul>
            <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="space-y-3 p-6" style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
              <button type="button" onClick={() => { setOpen(false); plan(); }} className="btn-white w-full">Plan Your Trip <ArrowRight className="h-4 w-4" /></button>
              <div className="grid grid-cols-2 gap-3">
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-ghost-light w-full"><SocialIcon name="whatsapp" className="h-4 w-4" /> WhatsApp</a>
                )}
                {mail && (
                  <a href={mail} className="btn-ghost-light w-full"><Mail className="h-4 w-4" /> Email us</a>
                )}
              </div>
              <p className="pt-2 text-center text-xs uppercase tracking-[0.3em] text-white/50">{BUSINESS_TAGLINE}</p>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}