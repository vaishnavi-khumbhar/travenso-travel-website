import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, m, useScroll, useTransform } from 'framer-motion';
import { MapPin, Calendar, Users, Compass, Search, ArrowRight, ArrowUpRight, Award, Plane, Heart, Briefcase, GraduationCap, Mountain, Globe, Play } from 'lucide-react';
import Seo from '../components/Seo';
import Testimonials from '../components/Testimonials';
import { Img, Icon, Reveal, SectionHeading, SocialIcon } from '../components/ui';
import { TourCard, VisaCard, PostCard } from '../components/Cards';
import { CtaBand, Pill } from '../components/PageParts';
import { useEnquiry } from '../components/EnquiryModal';
import { VideoBackground, WordReveal, MaskReveal, ScrollFloat, Magnetic, CountUp, FlightPath, ease } from '../components/motion';
import { paths } from '../config/site';
import { BUSINESS_TAGLINE } from '../config/business';
import { PHOTOS } from '../utils/images';
import { VIDEOS, HERO_DESKTOP, HERO_MOBILE } from '../config/media';
import { DESTINATIONS, WHY_CHOOSE, COMPANY } from '../data/company';
import { services } from '../data/services';
import { tours, TOUR_CATEGORIES } from '../data/tours';
import { visas, featuredVisas } from '../data/visas';
import { posts } from '../data/blog';
import { itemListSchema } from '../utils/schema';

export default function Home() {
  return (
    <>
      <Seo
        rawTitle="Travenso Travel | Tours, Visas & Corporate Travel from Pune"
        description="Travenso Travel plans customised international holidays, visa assistance, flights, hotels and corporate travel from Pune — backed by 25+ years of experience."
        path="/"
        jsonLd={[itemListSchema('Popular international holidays', tours.slice(0, 6).map((t) => ({ name: t.title, to: paths.tour(t.slug) })))]}
      />
      <CinematicHero />
      <EnquiryBar />
      <Intro />
      <Destinations />
      <ExploreBand />
      <ServicesShowcase />
      <TripTypes />
      <WhyChoose />
      <VisaSection />
      <Testimonials className="py-14 sm:py-16 lg:py-20" />
      <Stories />
      <Marquee />
    </>
  );
}

/* ================================================================== */
/*  1. Cinematic video hero                                            */
/* ================================================================== */

/**
 * Hero — "boarding pass" concept: the headline's destination word and the glass boarding pass
 * on the right change together (Dubai → Thailand → …). Both open that destination's itinerary.
 */
const AIRPORTS = {
  Dubai: 'DXB', Thailand: 'HKT', Singapore: 'SIN', Vietnam: 'HAN', Bali: 'DPS', Malaysia: 'KUL', Maldives: 'MLE',
  'Sri Lanka': 'CMB', Mauritius: 'MRU', Switzerland: 'ZRH', Japan: 'NRT', Greece: 'ATH', Turkey: 'IST',
};
const TOUR_TRIPS = tours.filter((t) => AIRPORTS[t.destination]).slice(0, 8);
/** Safety net: if the tour data has no matching international trips, build the pass from the destination list. */
const HERO_TRIPS = TOUR_TRIPS.length
  ? TOUR_TRIPS
  : DESTINATIONS.filter((d) => AIRPORTS[d.name]).map((d) => ({ slug: d.name, title: `${d.name} holiday`, destination: d.name, image: d.image, duration: 'Customised', missing: true }));

/** Solid paper-ticket style pass (opaque, so the hero video never shows through), with real notches cut by a mask. */
const TICKET_MASK =
  'radial-gradient(circle at 0 calc(100% - 64px), transparent 11px, #000 11.5px) left / 51% 100% no-repeat, radial-gradient(circle at 100% calc(100% - 64px), transparent 11px, #000 11.5px) right / 51% 100% no-repeat';

function BoardingPass({ trip, onPlan }) {
  return (
    <div className="relative w-[18rem] text-navy drop-shadow-[0_35px_45px_rgba(0,0,0,0.45)]">
      <div className="overflow-hidden rounded-[1.5rem] bg-white" style={{ WebkitMask: TICKET_MASK, mask: TICKET_MASK }}>
        {/* header band */}
        <div className="flex items-center justify-between bg-navy px-5 py-3 text-white">
          <span className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.28em]"><Plane className="h-3.5 w-3.5" /> Boarding pass</span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">Travenso</span>
        </div>
        <AnimatePresence mode="wait">
          <m.div key={trip.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease }} className="px-5 pb-4 pt-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-navy/45">From</p>
                <p className="text-[1.75rem] font-bold leading-none tracking-tight">PNQ</p>
                <p className="mt-1 text-[11px] text-charcoal/60">Pune</p>
              </div>
              <div className="relative mx-2 mb-6 h-9 flex-1" aria-hidden="true">
                <svg viewBox="0 0 120 40" className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="none">
                  <path d="M2 36 Q60 -8 118 36" stroke="rgba(20,43,80,0.35)" strokeWidth="1.2" strokeDasharray="3 4" />
                </svg>
                <m.span className="absolute" initial={{ left: '0%', top: '70%' }} animate={{ left: ['0%', '45%', '86%'], top: ['70%', '-12%', '70%'] }} transition={{ duration: 3.2, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.6 }}>
                  <Plane className="h-4 w-4 rotate-45 text-navy" />
                </m.span>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-navy/45">To</p>
                <p className="text-[1.75rem] font-bold leading-none tracking-tight">{AIRPORTS[trip.destination]}</p>
                <p className="mt-1 text-[11px] text-charcoal/60">{trip.destination}</p>
              </div>
            </div>
            <div className="mt-4 overflow-hidden rounded-xl">
              <Img id={trip.image} alt="" animate={false} ratio={0.42} sizes="300px" maxW={640} width={600} height={252} className="aspect-[12/5] w-full object-cover" />
            </div>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
              <div><dt className="uppercase tracking-[0.16em] text-navy/45">Trip</dt><dd className="mt-0.5 font-semibold">{String(trip.duration || 'Customised').replace(' Nights / ', 'N/').replace(' Days', 'D')}</dd></div>
              <div><dt className="uppercase tracking-[0.16em] text-navy/45">Class</dt><dd className="mt-0.5 font-semibold">Custom</dd></div>
              <div><dt className="uppercase tracking-[0.16em] text-navy/45">Date</dt><dd className="mt-0.5 font-semibold">Your pick</dd></div>
            </dl>
          </m.div>
        </AnimatePresence>
        {/* stub: barcode + action (fixed 64px so the notches line up with the perforation) */}
        <div className="flex h-16 items-center justify-between gap-3 border-t-2 border-dashed border-navy/15 bg-navy-50/60 px-5">
          <span className="flex h-7 w-20 gap-[2px]" aria-hidden="true">
            {Array.from({ length: 22 }, (_, k) => <span key={k} className="h-full bg-navy/80" style={{ width: (k * 7) % 3 === 0 ? 3 : 1 }} />)}
          </span>
          <button type="button" onClick={onPlan} className="group inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-navy-700">
            Plan this trip <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function CinematicHero() {
  const [i, setI] = useState(0);
  const { openEnquiry } = useEnquiry();
  const navigate = useNavigate();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const passY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % Math.max(HERO_TRIPS.length, 1)), 4500);
    return () => clearInterval(t);
  }, []);

  const trip = HERO_TRIPS[i % Math.max(HERO_TRIPS.length, 1)];
  if (!trip) return null;
  const planTrip = () => openEnquiry({ productName: trip.title, category: 'Tour enquiry', title: `Plan your ${trip.destination} trip`, defaults: { destination: trip.destination }, image: trip.image });

  return (
    <section ref={ref} className="relative isolate flex min-h-[78svh] items-center overflow-hidden bg-navy-950 lg:min-h-[86svh]" aria-label="Welcome to Travenso Travel">
      <h1 className="sr-only">Travenso Travel — international holidays, visa assistance and travel services from Pune</h1>

      <m.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <VideoBackground clips={HERO_DESKTOP} mobileClips={HERO_MOBILE} clipSeconds={8} priority overlay="none" />
      </m.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/85 via-navy-950/45 to-navy-950/10" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/60 via-transparent to-navy-950/85" aria-hidden="true" />
      {/* soft world-grid glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_65%)]" aria-hidden="true" />

      <m.div style={{ opacity: fade }} className="container-site relative grid items-center gap-10 pb-28 pt-36 lg:grid-cols-[1fr_auto] lg:gap-16 lg:pb-28 lg:pr-24">
        <div className="max-w-2xl">
          <m.span initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4, ease }} className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 py-1.5 pl-1.5 pr-4 text-[12px] font-medium text-white backdrop-blur-md">
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-navy">25+ yrs</span>
            {BUSINESS_TAGLINE}
          </m.span>

          <h2 className="mt-5 text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[2.8rem] lg:text-[3.3rem]">
            <WordReveal text="Explore more." delay={0.6} stagger={0.08} />
            <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
              <WordReveal text="Experience" delay={0.85} stagger={0.08} />
              <span className="relative inline-flex h-[1.2em] items-center overflow-hidden rounded-full bg-white pl-1.5 pr-5 text-navy shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]" aria-live="polite">
                <AnimatePresence mode="wait">
                  <m.span key={trip.slug} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.5, ease }} className="inline-flex items-center gap-3">
                    <span className="h-[0.95em] w-[0.95em] overflow-hidden rounded-full">
                      <Img id={trip.image} alt="" animate={false} ratio={1} sizes="80px" maxW={160} width={80} height={80} className="h-full w-full object-cover" />
                    </span>
                    {trip.destination}
                  </m.span>
                </AnimatePresence>
              </span>
            </span>
          </h2>

          <m.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.2, ease }} className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/85 sm:text-base">
            International holidays, visas, flights and hotels — planned by one team around your dates, budget and pace.
          </m.p>

          <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.4, ease }} className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Magnetic>
              <Link to={paths.tours} className="btn-cta group">
                Explore Packages
                <span className="btn-cta-dot"><ArrowUpRight className="h-4 w-4" /></span>
              </Link>
            </Magnetic>
            <Magnetic>
              <button type="button" className="btn-cta-glass group" aria-haspopup="dialog" onClick={() => openEnquiry({ productName: 'Trip planning enquiry', category: 'Plan your trip', title: 'Plan your trip' })}>
                <span className="btn-cta-dot !bg-white !text-navy"><Plane className="h-4 w-4" /></span>
                Plan Your Trip
              </button>
            </Magnetic>
          </m.div>

          <m.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.7 }} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-white/80">
            {[[`${tours.length}`, 'destinations'], [`${visas.length}+`, 'visa countries'], ['24×7', 'travel support']].map(([v, l], k) => (
              <li key={l} className="flex items-center gap-2">
                {k > 0 && <span className="mr-4 hidden h-4 w-px bg-white/25 sm:block" aria-hidden="true" />}
                <span className="text-base font-semibold text-white">{v}</span> {l}
              </li>
            ))}
          </m.ul>
        </div>

        {/* boarding pass (large screens) */}
        <m.div style={{ y: passY }} initial={{ opacity: 0, x: 60, rotate: 6 }} animate={{ opacity: 1, x: 0, rotate: 3 }} transition={{ duration: 1.1, delay: 0.9, ease }} className="hidden lg:block">
          <div className="animate-drift">
            <BoardingPass trip={trip} onPlan={() => (trip.missing ? planTrip() : navigate(paths.tour(trip.slug)))} />
          </div>
        </m.div>
      </m.div>

      {/* scroll cue */}
      <div className="absolute bottom-32 right-6 hidden flex-col items-center gap-3 text-white/70 md:flex lg:hidden" aria-hidden="true">
        <span className="text-[10px] uppercase tracking-[0.35em] [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative block h-14 w-px overflow-hidden bg-white/25"><span className="absolute inset-x-0 top-0 h-1/2 animate-scrollcue bg-white" /></span>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  2. Travel enquiry bar (prefills the existing enquiry popup)        */
/* ================================================================== */

const QUICK_TYPES = [
  { label: 'Holiday', value: 'Holiday / Leisure', icon: Plane },
  { label: 'Honeymoon', value: 'Honeymoon', icon: Heart },
  { label: 'Family', value: 'Family trip', icon: Users },
  { label: 'Group', value: 'Group tour', icon: Compass },
  { label: 'Corporate', value: 'Corporate / MICE', icon: Briefcase },
  { label: 'Visa', value: 'Visa only', icon: Award },
];

function EnquiryBar() {
  const { openEnquiry } = useEnquiry();
  const [v, setV] = useState({ destination: '', travelType: 'Holiday / Leisure', date: '', travellers: '2' });
  const [error, setError] = useState('');
  const set = (k) => (e) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    setError('');
  };
  const step = (d) => setV((s) => ({ ...s, travellers: String(Math.min(500, Math.max(1, (Number(s.travellers) || 1) + d))) }));
  const onSubmit = (e) => {
    e.preventDefault();
    const d = v.destination.trim();
    if (!d) {
      setError('Tell us where you would like to go.');
      document.getElementById('hw-destination')?.focus();
      return;
    }
    openEnquiry({
      productName: `${d} trip`,
      category: 'Destination enquiry',
      title: `Plan your ${d} trip`,
      defaults: { destination: d, travelType: v.travelType, date: v.date, travellers: v.travellers },
    });
  };

  const cell = 'group relative flex items-center gap-3 px-5 py-4 transition duration-300 hover:bg-navy-50/70 focus-within:bg-navy-50';
  const iconWrap = 'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy/15 text-navy transition duration-500 group-focus-within:border-navy group-focus-within:bg-navy group-focus-within:text-white';
  const lbl = 'block text-[10.5px] font-semibold uppercase tracking-[0.22em] text-navy/50';
  const inp = 'mt-0.5 w-full bg-transparent text-[15px] font-medium text-navy outline-none placeholder:font-normal placeholder:text-charcoal/40';
  const popular = ['Dubai', 'Thailand', 'Singapore', 'Vietnam', 'Bali', 'Malaysia'];

  return (
    <section aria-labelledby="quick-enquiry" className="relative z-10 -mt-16 pb-0 sm:-mt-20">
      <div className="container-site">
        <m.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease }} className="rounded-[2rem] bg-white p-5 shadow-lift ring-1 ring-navy/[0.06] sm:p-7">
          <form onSubmit={onSubmit} noValidate>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <h2 id="quick-enquiry" className="font-display text-[1.56rem] font-medium leading-none text-navy sm:text-[1.8rem]">
                Plan your <span className="italic text-navy-500">journey</span>
              </h2>
              <div className="scrollbar-none -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1" role="radiogroup" aria-label="Type of trip">
                {QUICK_TYPES.map((t) => {
                  const active = v.travelType === t.value;
                  return (
                    <button
                      key={t.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setV((s) => ({ ...s, travelType: t.value }))}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-medium transition duration-300 ${
                        active ? 'bg-navy text-white shadow-gold' : 'text-navy/65 ring-1 ring-navy/10 hover:text-navy hover:ring-navy/40'
                      }`}
                    >
                      <t.icon className="h-3.5 w-3.5" aria-hidden="true" /> {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 grid overflow-hidden rounded-2xl ring-1 ring-navy/10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto]">
              <div className={`${cell} border-b border-navy/10 md:border-r lg:border-b-0`}>
                <span className={iconWrap}><MapPin className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                <div className="min-w-0 flex-1">
                  <label htmlFor="hw-destination" className={lbl}>Destination</label>
                  <input id="hw-destination" list="hw-destinations" value={v.destination} onChange={set('destination')} placeholder="Where would you like to go?" className={inp} aria-invalid={error ? 'true' : undefined} aria-describedby={error ? 'hw-error' : undefined} />
                  <datalist id="hw-destinations">
                    {[...new Set([...DESTINATIONS.map((d) => d.name), 'Thailand', 'Vietnam', 'Bali', 'Sri Lanka', 'Mauritius', 'Europe', 'Switzerland', 'Japan'])].map((d) => <option key={d} value={d} />)}
                  </datalist>
                </div>
              </div>
              <div className={`${cell} border-b border-navy/10 lg:border-b-0 lg:border-r`}>
                <span className={iconWrap}><Calendar className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                <div className="min-w-0 flex-1">
                  <label htmlFor="hw-date" className={lbl}>Travel date</label>
                  <input id="hw-date" type="date" value={v.date} onChange={set('date')} className={inp} />
                </div>
              </div>
              <div className={`${cell} border-b border-navy/10 md:border-b-0 md:border-r`}>
                <span className={iconWrap}><Users className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                <div className="min-w-0 flex-1">
                  <label htmlFor="hw-travellers" className={lbl}>Travellers</label>
                  <div className="mt-0.5 flex items-center gap-2">
                    <button type="button" onClick={() => step(-1)} className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full ring-1 ring-navy/15 font-semibold text-navy transition hover:bg-navy hover:text-white active:scale-90" aria-label="Fewer travellers">−</button>
                    <input id="hw-travellers" type="number" min="1" max="500" inputMode="numeric" value={v.travellers} onChange={set('travellers')} className={`${inp} !mt-0 w-10 text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none`} />
                    <button type="button" onClick={() => step(1)} className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full ring-1 ring-navy/15 font-semibold text-navy transition hover:bg-navy hover:text-white active:scale-90" aria-label="More travellers">+</button>
                  </div>
                </div>
              </div>
              <button type="submit" className="group relative flex min-h-[76px] items-center justify-center gap-2.5 overflow-hidden bg-navy px-9 text-[15px] font-medium text-white transition hover:bg-navy-700" aria-haspopup="dialog">
                <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-sweep bg-gradient-to-r from-transparent via-white/25 to-transparent" aria-hidden="true" />
                <Search className="relative h-5 w-5" />
                <span className="relative">Enquire Now</span>
                <ArrowRight className="relative h-4 w-4 transition group-hover:translate-x-1" />
              </button>
            </div>

            {error && (
              <m.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }} transition={{ duration: 0.45 }} id="hw-error" role="alert" className="mt-3 text-sm font-medium text-red-600">
                {error}
              </m.p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-navy/50">Popular</span>
              {popular.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => { setV((s) => ({ ...s, destination: p })); setError(''); }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition duration-300 ${v.destination === p ? 'bg-navy text-white' : 'bg-navy-50 text-navy/75 hover:bg-navy-100'}`}
                >
                  {p}
                </button>
              ))}
              <span className="ml-auto hidden items-center gap-1.5 text-xs text-charcoal/55 md:inline-flex">
                <SocialIcon name="whatsapp" className="h-3.5 w-3.5 text-navy" /> Quick enquiry, not a live booking — we reply on WhatsApp or email.
              </span>
            </div>
          </form>
        </m.div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  3. Editorial intro + counters                                      */
/* ================================================================== */

const STATS = [
  { to: 25, suffix: '+', label: 'Years of experience' },
  { to: visas.length, suffix: '+', label: 'Visa countries assisted' },
  { to: services.length, suffix: '', label: 'Travel services' },
  { to: tours.length, suffix: '', label: 'Destinations planned' },
];

function Intro() {
  return (
    <section className="section py-14 sm:py-16 lg:py-20 overflow-hidden" aria-labelledby="welcome-heading">
      <div className="container-site grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="relative order-2 lg:order-1">
          <div className="grid grid-cols-12 gap-4">
            <MaskReveal className="col-span-7 row-span-2 h-[26rem] rounded-[2rem] shadow-lift sm:h-[34rem]">
              <Img id={PHOTOS.islandAerial} alt="Aerial view of an island resort in the Maldives" animate={false} ratio={1.4} sizes="(min-width: 1024px) 360px, 58vw" maxW={1280} width={700} height={980} className="h-full w-full object-cover" />
            </MaskReveal>
            <MaskReveal from="left" delay={0.2} className="col-span-5 mt-16 h-48 rounded-[2rem] shadow-card sm:h-60">
              <Img id={PHOTOS.parthenon} alt="Columns of the Parthenon in Athens under a blue sky" animate={false} ratio={1.1} sizes="(min-width: 1024px) 260px, 40vw" maxW={960} width={500} height={560} className="h-full w-full object-cover" />
            </MaskReveal>
            <MaskReveal from="right" delay={0.35} className="col-span-5 h-56 rounded-[2rem] shadow-card sm:h-64">
              <Img id={PHOTOS.dubaiMarina} alt="Yachts in Dubai Marina in the morning light" animate={false} ratio={1.2} sizes="(min-width: 1024px) 260px, 40vw" maxW={960} width={500} height={600} className="h-full w-full object-cover" />
            </MaskReveal>
          </div>
          <ScrollFloat distance={50} className="absolute -bottom-8 left-6 sm:left-10">
            <div className="flex items-center gap-4 rounded-2xl bg-white p-4 pr-7 shadow-lift ring-1 ring-navy/5">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white"><Award className="h-6 w-6" aria-hidden="true" /></span>
              <div>
                <p className="font-display text-[1.97rem] leading-none text-navy">{COMPANY.yearsExperience}</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">Years of experience</p>
              </div>
            </div>
          </ScrollFloat>
          <div className="absolute -right-6 -top-8 hidden h-28 w-28 animate-spinslow rounded-full border border-dashed border-navy/25 lg:block" aria-hidden="true" />
        </div>

        <div className="order-1 lg:order-2">
          <Reveal><span className="eyebrow">Who we are</span></Reveal>
          <h2 id="welcome-heading" className="heading-lg mt-4">
            <WordReveal text="Welcome to Travenso Travel" inView />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 font-display text-[1.27rem] italic leading-snug text-navy-500">{COMPANY.theme}</p>
            <p className="lead mt-6">{COMPANY.intro}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-9 flex flex-wrap items-center gap-6">
            <Magnetic>
              <Link to={paths.about} className="btn-primary group">
                Read Our Story <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <FlightPath className="hidden h-14 w-48 sm:block" />
          </Reveal>
        </div>
      </div>

      <div className="container-site mt-14 sm:mt-16">
        <div className="grid grid-cols-2 gap-y-10 border-y border-navy/10 py-10 md:grid-cols-4 md:divide-x md:divide-navy/10">
          {STATS.map((st, k) => (
            <Reveal key={st.label} delay={k * 0.1} className="px-4 text-center md:px-6">
              <p className="font-display text-[2.95rem] font-medium leading-none text-navy sm:text-[3.61rem]">
                <CountUp to={st.to} suffix={st.suffix} delay={k * 0.12} />
              </p>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-charcoal/55">{st.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  4. Destinations — asymmetric editorial grid                        */
/* ================================================================== */

const DEST_LAYOUT = [
  'md:col-span-7 md:row-span-2 h-[24rem] md:h-auto',
  'md:col-span-5 h-[19rem]',
  'md:col-span-5 h-[19rem]',
  'md:col-span-4 h-[22rem]',
  'md:col-span-4 h-[22rem]',
  'md:col-span-4 h-[22rem]',
];

function Destinations() {
  const { openEnquiry } = useEnquiry();
  const navigate = useNavigate();
  return (
    <section className="section py-14 sm:py-16 lg:py-20 bg-soft" aria-labelledby="destinations-heading">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading align="left" eyebrow="Destinations" id="destinations-heading" title="Where Will You Go Next?" text="Hand-picked places our travellers love — tell us which one is calling you." />
          <Reveal>
            <Link to={paths.tours} className="btn-outline group shrink-0">
              All {tours.length} Destinations <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-12 md:gap-5">
          {DESTINATIONS.map((d, k) => (
            <m.div
              key={d.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -60px 0px' }}
              transition={{ duration: 0.9, delay: (k % 3) * 0.1, ease }}
              className={`group relative overflow-hidden rounded-[2rem] shadow-card ${DEST_LAYOUT[k] || 'md:col-span-4 h-[22rem]'}`}
            >
              <Img id={d.image} alt={d.alt} sizes={k === 0 ? '(min-width: 768px) 700px, 100vw' : '(min-width: 768px) 420px, 100vw'} maxW={k === 0 ? 1920 : 1280} width={900} height={700} className="img-zoom absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent transition duration-700 group-hover:from-navy-950/95" />
              <span className="absolute left-6 top-6 font-display text-lg text-white/80">0{k + 1}</span>
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <h3 className={`font-display font-medium leading-none !text-white ${k === 0 ? 'text-[2.46rem] sm:text-[3.28rem]' : 'text-[1.89rem]'}`}>{d.name}</h3>
                <p className="mt-2 text-sm text-white/80">{d.tagline}</p>
                <button
                  type="button"
                  onClick={() => {
                    const t = tours.find((x) => x.destination === d.name);
                    if (t) navigate(paths.tour(t.slug));
                    else openEnquiry({ productName: `${d.name} trip`, category: 'Destination enquiry', title: `Plan your ${d.name} trip`, defaults: { destination: d.name }, image: d.image });
                  }}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white ring-1 ring-white/40 backdrop-blur transition duration-500 hover:bg-white hover:text-navy md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus:translate-y-0 md:focus:opacity-100"
                >
                  Explore {d.name} <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  5. Full-bleed cinematic statement band                             */
/* ================================================================== */

function ExploreBand() {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="relative isolate flex min-h-[60vh] items-center overflow-hidden bg-navy-950 py-20 lg:min-h-[70vh]" aria-labelledby="explore-heading">
      <VideoBackground clips={[VIDEOS.paradiseBeach, VIDEOS.snowMountains]} clipSeconds={9} overlay="deep" />
      <div className="container-site relative text-center">
        <Reveal><span className="eyebrow justify-center !text-white/75">Powered by vision, value & versatility</span></Reveal>
        <h2 id="explore-heading" className="mx-auto mt-6 max-w-5xl font-display text-[2.46rem] font-medium leading-[0.98] !text-white sm:text-[3.77rem] lg:text-[4.92rem]">
          <WordReveal text="Explore The World With Us" inView stagger={0.09} />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-xl text-base text-white/80 sm:text-lg">International holidays handcrafted around your budget, interests and pace.</p>
        </Reveal>
        <Reveal delay={0.35} className="mt-10 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <button type="button" onClick={() => openEnquiry({ productName: 'Trip planning enquiry', category: 'Plan your trip', title: 'Plan your trip' })} className="btn-white group" aria-haspopup="dialog">
              <Play className="h-4 w-4 fill-current" /> Start Planning
            </button>
          </Magnetic>
          <Link to={paths.services} className="btn-ghost-light">Our Services</Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  7. Services — interactive list with image preview                  */
/* ================================================================== */

function ServicesShowcase() {
  const [hover, setHover] = useState(0);
  const s = services[hover];
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20" aria-labelledby="services-heading">
      <div className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full border border-white/[0.06]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-20 top-40 h-[22rem] w-[22rem] rounded-full border border-white/[0.06]" aria-hidden="true" />
      <div className="container-site relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading light align="left" eyebrow="Our services" id="services-heading" title="Everything Your Journey Needs" text="From the first idea to the flight home — handled by one team." />
          <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift lg:block">
            <AnimatePresence mode="popLayout" initial={false}>
              <m.div key={s.slug} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease }} className="absolute inset-0">
                <Img id={s.image} alt={s.imageAlt} sizes="560px" maxW={1280} width={800} height={600} className="h-full w-full object-cover" />
              </m.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="font-display text-[1.56rem] leading-tight text-white">{s.title}</p>
              <p className="mt-1 text-sm text-white/75">{s.short}</p>
            </div>
          </div>
          <Reveal className="mt-8">
            <Link to={paths.services} className="btn-white group">
              View All Services <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <ul className="border-t border-white/15">
          {services.slice(0, 6).map((sv, k) => (
            <m.li
              key={sv.slug}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -40px 0px' }}
              transition={{ duration: 0.7, delay: (k % 6) * 0.05, ease }}
              className="border-b border-white/15"
            >
              <Link
                to={paths.service(sv.slug)}
                onMouseEnter={() => setHover(k)}
                onFocus={() => setHover(k)}
                className="group flex items-center gap-5 py-5 transition sm:py-6"
              >
                <span className="w-8 shrink-0 text-xs tabular-nums text-white/40">{String(k + 1).padStart(2, '0')}</span>
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl lg:hidden">
                  <Img id={sv.image} alt="" sizes="56px" maxW={400} width={56} height={56} className="h-full w-full object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block font-display text-[1.11rem] font-medium leading-tight transition duration-500 sm:text-[1.64rem] ${hover === k ? 'text-white lg:translate-x-3' : 'text-white/70 group-hover:text-white'}`}>{sv.title}</span>
                  <span className="mt-1 block text-sm text-white/55 lg:hidden">{sv.short}</span>
                </span>
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 transition duration-500 ${hover === k ? 'bg-white text-navy ring-white lg:-rotate-45' : 'text-white ring-white/25'}`}>
                  <Icon name={sv.icon} className="h-[18px] w-[18px]" />
                </span>
              </Link>
            </m.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  8. Trip types — horizontal strip                                   */
/* ================================================================== */

const TRIP_TYPES = [
  { title: 'Honeymoon', icon: Heart, image: PHOTOS.overwaterVillas, alt: 'Overwater villas above a turquoise lagoon', to: `${paths.tours}?category=honeymoon` },
  { title: 'Adventure & Nature', icon: Mountain, image: PHOTOS.mountainGroup, alt: 'Group of travellers on a mountain trail', to: `${paths.tours}?category=nature` },
  { title: 'Family Holiday', icon: Users, image: PHOTOS.familyShore, alt: 'Family holding hands on the seashore', to: `${paths.tours}?category=family` },
  { title: 'Friends & Groups', icon: Compass, image: PHOTOS.friendsWall, alt: 'Group of friends sitting together on a wall', to: paths.service('holiday-tour-packages') },
  { title: 'Corporate & MICE', icon: Briefcase, image: PHOTOS.conferenceStage, alt: 'Speaker addressing a large conference audience', to: paths.service('corporate-travel-mice') },
  { title: 'Educational Tours', icon: GraduationCap, image: PHOTOS.studentGroup, alt: 'Students with backpacks walking together on a study trip', to: paths.service('student-educational-travel') },
];

function TripTypes() {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="section py-14 sm:py-16 lg:py-20 overflow-hidden" aria-labelledby="trip-types-heading">
      <div className="container-site">
        <SectionHeading eyebrow="What we do" id="trip-types-heading" title="Journeys for Every Traveller" text="Honeymoons, group tours, corporate retreats or a quick getaway — we build every plan around you." />
      </div>
      <div className="scrollbar-none mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-6 lg:px-[max(2rem,calc((100vw_-_1280px)/2_+_2rem))]">
        {TRIP_TYPES.map((t, k) => (
          <m.article
            key={t.title}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: k * 0.08, ease }}
            className={`group relative h-[30rem] w-[78vw] shrink-0 snap-start overflow-hidden rounded-[2rem] shadow-card sm:w-[22rem] ${k % 2 ? 'sm:mt-12' : ''}`}
          >
            <Img id={t.image} alt={t.alt} ratio={1.4} sizes="360px" maxW={960} width={600} height={840} className="img-zoom h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy"><t.icon className="h-5 w-5" aria-hidden="true" /></span>
              <h3 className="font-display text-[1.72rem] font-medium leading-none !text-white">{t.title}</h3>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {t.to ? (
                  <Link to={t.to} className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:underline">
                    View <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : null}
                <button
                  type="button"
                  onClick={() => openEnquiry({ productName: `${t.title} trip`, category: 'Trip type enquiry', title: `Plan a ${t.title.toLowerCase()} trip`, image: t.image })}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white ring-1 ring-white/35 backdrop-blur transition hover:bg-white hover:text-navy"
                  aria-haspopup="dialog"
                >
                  Enquire <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </m.article>
        ))}
      </div>
    </section>
  );
}

/* ================================================================== */
/*  9. Why choose us                                                   */
/* ================================================================== */

function WhyChoose() {
  return (
    <section className="section py-14 sm:py-16 lg:py-20 bg-soft" aria-labelledby="why-heading">
      <div className="container-site grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading align="left" eyebrow="Why Travenso" id="why-heading" title="Travel Planning You Can Trust" text={COMPANY.mission} />
          <MaskReveal from="center" className="relative mt-10 aspect-[4/5] rounded-[2rem] shadow-lift">
            <div className="relative h-full w-full bg-navy-900">
              <VideoBackground clips={[VIDEOS.baliBeachVertical]} overlay="light" />
            </div>
          </MaskReveal>
        </div>
        <div className="grid gap-px self-center overflow-hidden rounded-[2rem] bg-navy/10 sm:grid-cols-2">
          {WHY_CHOOSE.map((w, k) => (
            <m.div
              key={w.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: (k % 2) * 0.1, ease }}
              className="group relative bg-white p-8 transition duration-500 hover:bg-navy sm:p-10"
            >
              <span className="absolute right-8 top-8 font-display text-[2.13rem] leading-none text-navy/10 transition group-hover:text-white/15" aria-hidden="true">0{k + 1}</span>
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-navy/15 text-navy transition duration-500 group-hover:border-white/30 group-hover:text-white">
                <Icon name={w.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-7 font-display text-[1.39rem] font-medium leading-tight transition group-hover:!text-white">{w.title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-charcoal/70 transition group-hover:text-white/75">{w.text}</p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  10. Visa — video backdrop + live country search                    */
/* ================================================================== */

function VisaSection() {
  const [q, setQ] = useState('');
  const { openEnquiry } = useEnquiry();
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return featuredVisas.slice(0, 4);
    return visas.filter((v) => v.country.toLowerCase().includes(s)).slice(0, 4);
  }, [q]);
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-16 sm:py-20" aria-labelledby="visa-heading">
      <VideoBackground clips={[VIDEOS.planeLanding]} overlay="deep" />
      <div className="container-site relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading light align="left" eyebrow="Visa assistance" id="visa-heading" title={`Visa Support for ${visas.length}+ Countries`} text="Clear checklists, careful documentation and guided applications — so your paperwork is ready before you are." />
          <Reveal delay={0.2} className="relative mt-9">
            <label htmlFor="visa-search" className="sr-only">Search a country</label>
            <Search className="pointer-events-none absolute left-6 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/45" aria-hidden="true" />
            <input id="visa-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a country, e.g. Thailand" className="h-16 w-full rounded-full bg-white pl-16 pr-6 text-[15px] text-charcoal shadow-lift outline-none ring-4 ring-white/10 placeholder:text-charcoal/40 focus:ring-white/40" />
          </Reveal>
          <Reveal delay={0.3} className="mt-6 flex flex-wrap gap-3">
            <Link to={paths.visa} className="btn-white group">All Countries <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
            <button type="button" className="btn-ghost-light" aria-haspopup="dialog" onClick={() => openEnquiry({ productName: 'Visa assistance', category: 'Visa assistance', variant: 'visa', title: 'Ask our visa team' })}>
              Ask Our Visa Team
            </button>
          </Reveal>
          <p className="mt-6 text-xs leading-5 text-white/55">Visa decisions are made by the destination’s authorities; we help you prepare a complete, correct application.</p>
        </div>
        <div>
          <div className="grid gap-3 sm:grid-cols-2" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              {results.map((v, k) => (
                <m.div key={v.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, delay: k * 0.03 }}>
                  <VisaCard visa={v} dark />
                </m.div>
              ))}
            </AnimatePresence>
          </div>
          {results.length === 0 && (
            <div className="rounded-3xl bg-white/10 p-6 text-white/90 ring-1 ring-white/15 backdrop-blur">
              <p>We couldn’t find “{q}” in our list — our visa team may still be able to help.</p>
              <button type="button" className="btn-white mt-4 !min-h-[44px]" onClick={() => openEnquiry({ productName: `${q} visa`, category: 'Visa assistance', variant: 'visa', title: `Ask about a ${q} visa` })}>
                Ask about {q}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  11. Travel stories (blog)                                          */
/* ================================================================== */

function Stories() {
  const latest = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);
  return (
    <section className="section py-14 sm:py-16 lg:py-20" aria-labelledby="stories-heading">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading align="left" eyebrow="Travel stories" id="stories-heading" title="Guides & Inspiration" text="Visa guides, travel tips and destination ideas from the Travenso team." />
          <Reveal>
            <Link to={paths.blog} className="btn-outline group shrink-0">Read the Blog <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {latest.map((p, k) => (
            <Reveal key={p.slug} delay={k * 0.1} className={k === 1 ? 'md:mt-12' : ''}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  12. Destination marquee                                            */
/* ================================================================== */

function Marquee() {
  const words = tours.slice(0, 12).map((t) => t.destination);
  return (
    <div className="overflow-hidden border-y border-navy/10 bg-white py-6" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {[...words, ...words].map((w, k) => (
          <span key={k} className={`flex items-center gap-12 font-display text-[2.62rem] font-medium leading-none sm:text-[3.44rem] ${k % 2 ? 'text-outline text-navy' : 'text-navy'}`}>
            {w} <Globe className="h-6 w-6 text-navy/30" />
          </span>
        ))}
      </div>
    </div>
  );
}