import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Mail, Phone, X } from 'lucide-react';
import { Logo, SocialIcon } from './ui';
import SocialLinks from './SocialLinks';
import { useEnquiry } from './EnquiryModal';
import { Magnetic } from './motion';
import { NAV_LINKS } from '../config/site';
import { displayPhone, displayEmail, whatsappHref, emailHref, phoneHref, BUSINESS_TAGLINE } from '../config/business';

/** Pages whose hero is a full-bleed video/photo: the bar starts as see-through glass there. */
const GLASS_ROUTES = /^\/($|tours\/?$|visa\/?$|about-us\/?$|our-services\/?$|blog\/?$|contact\/?$|tours\/[^/]+\/?$|visa\/[^/]+\/?$|our-services\/[^/]+\/?$|blog\/[^/]+\/?$|privacy-policy|terms-and-conditions)/;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { openEnquiry } = useEnquiry();
  const wa = whatsappHref('Hello Travenso Travel, I would like to plan a trip.');
  const mail = emailHref();
  const tel = phoneHref();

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

  const linkCls = ({ isActive }) =>
    `group relative py-2 text-[14.5px] font-medium tracking-wide transition-colors duration-300 ${
      glass ? (isActive ? 'text-white' : 'text-white/80 hover:text-white') : isActive ? 'text-navy' : 'text-navy/65 hover:text-navy'
    }`;

  return (
    <header className={`fixed inset-x-0 top-0 ${open ? 'z-[80]' : 'z-50'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>

      {/* Slim contact strip — folds away on scroll */}
      <div className={`overflow-hidden text-[12.5px] transition-all duration-500 ${scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'} ${glass ? 'bg-transparent text-white/80' : 'bg-navy text-white/80'}`}>
        <div className={`container-site flex h-9 items-center justify-between gap-3 border-b ${glass ? 'border-white/15' : 'border-transparent'}`}>
          <div className="flex min-w-0 items-center gap-6">
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 whitespace-nowrap transition hover:text-white">
                <SocialIcon name="whatsapp" className="h-3.5 w-3.5" />
                <span className="font-medium text-white">{displayPhone()}</span>
              </a>
            ) : null}
            {mail ? (
              <a href={mail} className="hidden items-center gap-2 whitespace-nowrap transition hover:text-white md:flex"><Mail className="h-3.5 w-3.5" aria-hidden="true" />{displayEmail()}</a>
            ) : null}
            <span className="hidden tracking-[0.25em] uppercase text-white/60 lg:inline">{BUSINESS_TAGLINE}</span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <SocialLinks size="mini" />
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`relative transition-all duration-500 ${
          glass ? 'bg-gradient-to-b from-navy-950/35 to-transparent' : 'bg-white/95 shadow-[0_10px_30px_-18px_rgba(16,35,67,0.45)] backdrop-blur-xl'
        } ${scrolled ? 'py-2' : 'py-3.5'}`}
      >
        <m.span aria-hidden="true" style={{ scaleX: progress }} className={`absolute inset-x-0 bottom-0 h-[2px] origin-left ${glass ? 'bg-white/70' : 'bg-navy'}`} />
        <nav className="container-site flex items-center justify-between gap-4" aria-label="Main navigation">
          <Link
            to="/"
            aria-label="Travenso Travel — Home"
            className={`relative z-20 shrink-0 rounded-2xl bg-white transition-all duration-500 ${scrolled ? 'px-1.5 py-1' : 'px-3 py-2 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)]'}`}
          >
            <Logo className={`w-auto transition-all duration-500 ${scrolled ? 'h-10 sm:h-11' : 'h-12 sm:h-14'}`} />
          </Link>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === '/'} className={linkCls}>
                  {({ isActive }) => (
                    <>
                      {l.label}
                      <span
                        className={`absolute -bottom-0.5 left-0 h-px w-full origin-left transition-transform duration-500 ${glass ? 'bg-white' : 'bg-navy'} ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic strength={0.25} className="hidden sm:inline-flex">
              <button type="button" onClick={plan} className={`${glass ? 'btn-white' : 'btn-primary'} group !min-h-[44px] !px-6`} aria-haspopup="dialog">
                Plan Your Trip <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className={`relative inline-flex h-12 w-12 items-center justify-center rounded-full transition lg:hidden ${
                open ? 'bg-white text-navy' : glass ? 'bg-white/15 text-white ring-1 ring-white/30 backdrop-blur' : 'bg-navy text-white'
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
                {tel && (
                  <a href={tel} className="btn-ghost-light w-full"><Phone className="h-4 w-4" /> Call us</a>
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
