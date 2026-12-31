import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, m, useScroll, useTransform } from 'framer-motion';
import { MapPin, Calendar, Users, Compass, Search, ArrowRight, ArrowUpRight, Award, Plane, Heart, Briefcase, GraduationCap, Mountain, Globe, Play, Baby, User, Palmtree, Landmark, ChevronLeft, ChevronRight, Mail, Clock, PlaneTakeoff, BedDouble, Wallet, Star, CalendarRange } from 'lucide-react';
import Seo from '../components/Seo';
import Testimonials from '../components/Testimonials';
import { Img, Icon, Reveal, SectionHeading, SocialIcon } from '../components/ui';
import { TourCard, VisaCard, PostCard } from '../components/Cards';
import { CtaBand, Pill } from '../components/PageParts';
import { useEnquiry } from '../components/EnquiryModal';
import { VideoBackground, WordReveal, MaskReveal, ScrollFloat, Magnetic, CountUp, FlightPath, ease } from '../components/motion';
import { paths } from '../config/site';
import { BUSINESS_TAGLINE } from '../config/business';
import { PHOTOS, flagUrl } from '../utils/images';
import { VIDEOS, HERO_DESKTOP, HERO_MOBILE } from '../config/media';
import { DESTINATIONS, WHY_CHOOSE, COMPANY } from '../data/company';
import { services } from '../data/services';
import { tours, TOUR_CATEGORIES } from '../data/tours';
import { visas, featuredVisas } from '../data/visas';
import { posts, formatDate, readingTime } from '../data/blog';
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

          <h2 className="mt-5 font-display text-[2.4rem] font-normal leading-[1.1] tracking-[-0.02em] text-white sm:text-[3.1rem] lg:text-[3.6rem]">
            <WordReveal text="Explore more." delay={0.6} stagger={0.08} />
            <span className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-3 md:flex-nowrap md:whitespace-nowrap">
              <WordReveal text="Experience" delay={0.85} stagger={0.08} />
              {/* Destination chip: photo in a spinning logo-gold ring, name in gold italic, timer line for the next destination */}
              <span className="relative inline-flex shrink-0 items-center gap-2.5 overflow-hidden rounded-2xl border border-white/25 bg-white/10 py-1 pl-1 pr-4 text-[0.82em] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.8)] backdrop-blur-md" aria-live="polite">
                <span className="relative flex h-[1.05em] w-[1.05em] shrink-0 items-center justify-center overflow-hidden rounded-xl">
                  <span className="absolute -inset-1/2 animate-[spin_3.5s_linear_infinite] bg-[conic-gradient(from_0deg,#FFFFFF,transparent_35%,#FFFFFF_60%,transparent_85%)]" aria-hidden="true" />
                  <span className="relative h-[calc(100%-4px)] w-[calc(100%-4px)] overflow-hidden rounded-[10px] bg-navy">
                    <AnimatePresence mode="wait">
                      <m.span key={trip.slug} initial={{ scale: 1.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease }} className="block h-full w-full">
                        <Img id={trip.image} alt="" animate={false} ratio={1} sizes="80px" maxW={160} width={80} height={80} className="h-full w-full object-cover" />
                      </m.span>
                    </AnimatePresence>
                  </span>
                </span>
                <span className="relative inline-flex h-[1.1em] items-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    <m.span key={trip.slug} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.5, ease }} className="whitespace-nowrap italic text-white">
                      {trip.destination}
                    </m.span>
                  </AnimatePresence>
                </span>
                <span key={`t-${trip.slug}`} className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-white/80 animate-[hero-timer_4.5s_linear_forwards]" aria-hidden="true" />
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

const HOTEL_TIERS = ['3 Star', '4 Star', '5 Star', 'Luxury'];
const DEPARTURE_CITIES = ['Pune', 'Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Ahmedabad', 'Nagpur', 'Goa'];
const BUDGET_SUGGESTIONS = ['₹25,000', '₹40,000', '₹50,000', '₹75,000', '₹1,00,000', '₹1,50,000', '₹2,00,000+'];

/** Small − / + stepper used for days, adults and children. */
function Stepper({ id, value, onChange, min = 0, max = 99, label }) {
  const n = Number(value) || 0;
  const btn = 'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-[15px] font-semibold text-navy transition hover:bg-navy hover:text-white active:scale-90 disabled:opacity-30';
  return (
    <div className="mt-1 flex items-center gap-2">
      <button type="button" onClick={() => onChange(String(Math.max(min, n - 1)))} disabled={n <= min} className={btn} aria-label={`Fewer ${label}`}>−</button>
      <input id={id} type="number" min={min} max={max} inputMode="numeric" value={value} onChange={(e) => onChange(e.target.value)} className="w-10 bg-transparent text-center text-[16px] font-semibold text-navy outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none" />
      <button type="button" onClick={() => onChange(String(Math.min(max, n + 1)))} disabled={n >= max} className={btn} aria-label={`More ${label}`}>+</button>
    </div>
  );
}

const PLAN_STEPS = [
  { id: 'where', label: 'Where & when', icon: MapPin, hint: 'Where would you like to go, and when?' },
  { id: 'who', label: 'Travellers', icon: Users, hint: 'Who is travelling with you?' },
  { id: 'stay', label: 'Stay & budget', icon: BedDouble, hint: 'Last step — your stay and budget, then get your quote.' },
];

/**
 * Plan-your-journey — a slim 3-step trip planner (one row per step) instead of a tall form.
 * Collects the client's questionnaire fields and opens the enquiry pre-filled.
 */
function EnquiryBar() {
  const { openEnquiry } = useEnquiry();
  const [stepIx, setStepIx] = useState(0);
  const [dir, setDir] = useState(1);
  const [v, setV] = useState({ destination: '', travelType: 'Holiday / Leisure', date: '', duration: '5', departureCity: '', departureOther: '', travellers: '2', children: '0', childrenAges: '', hotel: '', budget: '' });
  const [error, setError] = useState('');
  const put = (k, val) => {
    setV((s) => ({ ...s, [k]: val }));
    if (k === 'destination') setError('');
  };
  const set = (k) => (e) => put(k, e.target.value);
  const hasKids = Number(v.children) > 0;
  const last = stepIx === PLAN_STEPS.length - 1;

  const go = (to) => {
    if (to > stepIx && stepIx === 0 && !v.destination.trim()) {
      setError('Tell us where you would like to go.');
      document.getElementById('hw-destination')?.focus();
      return;
    }
    setDir(to > stepIx ? 1 : -1);
    setStepIx(to);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!last) return go(stepIx + 1);
    const d = v.destination.trim();
    if (!d) return go(0);
    openEnquiry({
      productName: `${d} trip`,
      category: 'Destination enquiry',
      title: `Plan your ${d} trip`,
      defaults: {
        destination: d, travelType: v.travelType, date: v.date, duration: v.duration, departureCity: v.departureCity === 'Other' ? (v.departureOther.trim() || 'Other') : v.departureCity,
        travellers: v.travellers, children: v.children, childrenAges: hasKids ? v.childrenAges : '', hotel: v.hotel, budget: v.budget,
      },
    });
    return undefined;
  };

  const cell = 'group relative flex min-h-[62px] items-center gap-3 bg-white px-3.5 py-2.5 transition duration-300 hover:bg-navy-50/60 focus-within:bg-navy-50 sm:min-h-[76px] sm:px-5 sm:py-3';
  const ic = 'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy transition duration-500 group-focus-within:bg-navy group-focus-within:text-white sm:h-10 sm:w-10';
  const icHalf = `${ic} max-sm:hidden`;
  const lbl = 'block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] text-navy/55';
  const inp = 'mt-0.5 w-full bg-transparent text-[15px] font-medium text-navy outline-none placeholder:font-normal placeholder:text-charcoal/40';
  const chip = (on) => `inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[12px] font-semibold transition ${on ? 'bg-navy text-white' : 'bg-navy-50 text-navy/75 hover:bg-navy-100'}`;
  const grid = 'grid grid-cols-2 gap-px bg-navy/10';
  const popular = ['Dubai', 'Thailand', 'Singapore', 'Vietnam', 'Bali', 'Malaysia'];

  const steps = {
    where: (
      <div className={`${grid} md:grid-cols-[1.5fr_1fr_1fr_1fr]`}>
        <div className={`${cell} col-span-2 md:col-span-1`}>
          <span className={ic}><MapPin className="h-[18px] w-[18px]" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <label htmlFor="hw-destination" className={lbl}>Destination</label>
            <input id="hw-destination" list="hw-destinations" value={v.destination} onChange={set('destination')} placeholder="Where would you like to go?" className={inp} aria-invalid={error ? 'true' : undefined} aria-describedby={error ? 'hw-error' : undefined} />
            <datalist id="hw-destinations">
              {[...new Set([...tours.map((t) => t.destination), ...DESTINATIONS.map((d) => d.name)])].map((d) => <option key={d} value={d} />)}
            </datalist>
          </div>
        </div>
        <div className={cell}>
          <span className={icHalf}><Calendar className="h-[18px] w-[18px]" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <label htmlFor="hw-date" className={lbl}>Preferred date</label>
            <input id="hw-date" type="date" value={v.date} onChange={set('date')} className={inp} />
          </div>
        </div>
        <div className={cell}>
          <span className={icHalf}><Clock className="h-[18px] w-[18px]" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <label htmlFor="hw-duration" className={lbl}>Duration (days)</label>
            <Stepper id="hw-duration" value={v.duration} onChange={(x) => put('duration', x)} min={1} max={60} label="days" />
          </div>
        </div>
        <div className={`${cell} col-span-2 md:col-span-1`}>
          <span className={ic}><PlaneTakeoff className="h-[18px] w-[18px]" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <label htmlFor="hw-departure" className={lbl}>Departure city</label>
            {v.departureCity === 'Other' ? (
              <div className="flex items-center gap-2">
                <input id="hw-departure" autoFocus value={v.departureOther} onChange={set('departureOther')} placeholder="Type your city" className={inp} />
                <button type="button" onClick={() => setV((x) => ({ ...x, departureCity: '', departureOther: '' }))} className="mt-0.5 shrink-0 rounded-md bg-navy-50 px-2 py-1 text-[11px] font-semibold text-navy hover:bg-navy-100" aria-label="Back to city list">List</button>
              </div>
            ) : (
              <select id="hw-departure" value={v.departureCity} onChange={set('departureCity')} className={`${inp} cursor-pointer appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23102343' stroke-width='2.5'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")] bg-[length:12px] bg-[right_center] bg-no-repeat pr-5 ${v.departureCity ? '' : '!font-normal !text-charcoal/40'}`}>
                <option value="">Select city</option>
                {DEPARTURE_CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                <option value="Other">Other</option>
              </select>
            )}
          </div>
        </div>
      </div>
    ),
    who: (
      <div className={`${grid} md:grid-cols-[1fr_1fr_1.4fr]`}>
        <div className={cell}>
          <span className={icHalf}><Users className="h-[18px] w-[18px]" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <label htmlFor="hw-adults" className={lbl}>Adults</label>
            <Stepper id="hw-adults" value={v.travellers} onChange={(x) => put('travellers', x)} min={1} max={500} label="adults" />
          </div>
        </div>
        <div className={cell}>
          <span className={icHalf}><Baby className="h-[18px] w-[18px]" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <label htmlFor="hw-children" className={lbl}>Children (below 12)</label>
            <Stepper id="hw-children" value={v.children} onChange={(x) => put('children', x)} min={0} max={20} label="children" />
          </div>
        </div>
        <div className={`${cell} col-span-2 md:col-span-1 ${hasKids ? '' : '[&>*]:opacity-50'}`}>
          <span className={ic}><CalendarRange className="h-[18px] w-[18px]" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <label htmlFor="hw-ages" className={lbl}>Children’s ages</label>
            <input id="hw-ages" value={hasKids ? v.childrenAges : ''} onChange={set('childrenAges')} disabled={!hasKids} placeholder={hasKids ? 'e.g. 4, 9' : 'Only if travelling with children'} className={`${inp} disabled:cursor-not-allowed`} />
          </div>
        </div>
      </div>
    ),
    stay: (
      <div className={`${grid} md:grid-cols-[1.25fr_1.25fr_1fr]`}>
        <div className={`${cell} col-span-2 md:col-span-1`}>
          <span className={ic}><Compass className="h-[18px] w-[18px]" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <span className={lbl}>Trip type</span>
            <div className="mt-1.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Trip type">
              {QUICK_TYPES.filter((t) => t.label !== 'Visa').map((t) => (
                <button key={t.value} type="button" role="radio" aria-checked={v.travelType === t.value} onClick={() => put('travelType', t.value)} className={chip(v.travelType === t.value)}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={`${cell} col-span-2 md:col-span-1`}>
          <span className={ic}><BedDouble className="h-[18px] w-[18px]" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <span className={lbl}>Preferred hotel category</span>
            <div className="mt-1.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Preferred hotel category">
              {HOTEL_TIERS.map((h) => (
                <button key={h} type="button" role="radio" aria-checked={v.hotel === h} onClick={() => put('hotel', v.hotel === h ? '' : h)} className={chip(v.hotel === h)}>
                  {h !== 'Luxury' && <Star className={`h-3 w-3 ${v.hotel === h ? 'fill-white' : 'fill-navy/40'}`} aria-hidden="true" />}
                  {h}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={`${cell} col-span-2 md:col-span-1`}>
          <span className={ic}><Wallet className="h-[18px] w-[18px]" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <label htmlFor="hw-budget" className={lbl}>Budget per person</label>
            <input id="hw-budget" list="hw-budgets" value={v.budget} onChange={set('budget')} placeholder="Approx. amount" className={inp} />
            <datalist id="hw-budgets">
              {BUDGET_SUGGESTIONS.map((b) => <option key={b} value={b} />)}
            </datalist>
          </div>
        </div>
      </div>
    ),
  };

  const current = PLAN_STEPS[stepIx];

  return (
    <section aria-labelledby="quick-enquiry" className="relative z-10 -mt-16 pb-0 sm:-mt-20">
      <div className="container-site">
        <m.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease }} className="relative overflow-hidden rounded-[1.75rem] border-2 border-[#102343] bg-white p-3.5 shadow-[0_30px_60px_-30px_rgba(16,35,67,0.55)] sm:p-5">
          <span className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full border-[18px] border-navy/[0.04]" aria-hidden="true" />
          <form onSubmit={onSubmit} noValidate className="relative">
            {/* header: title + step tabs */}
            <div className="flex flex-col gap-3 px-1 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 id="quick-enquiry" className="font-display text-[1.45rem] leading-none text-navy sm:text-[1.65rem]">
                  Plan your <span className="italic text-navy-500">journey</span>
                </h2>
                <AnimatePresence mode="wait" initial={false}>
                  <m.p key={current.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="mt-1.5 text-[12.5px] text-charcoal/60">
                    {current.hint}
                  </m.p>
                </AnimatePresence>
              </div>
              <div className="flex gap-1 rounded-xl bg-navy-50 p-1" role="tablist" aria-label="Trip planner steps">
                {PLAN_STEPS.map((st, k) => {
                  const on = k === stepIx;
                  const done = k < stepIx;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => go(k)}
                      className={`relative inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-[12.5px] font-semibold transition lg:flex-none ${on ? 'text-white' : done ? 'text-navy' : 'text-navy/55 hover:text-navy'}`}
                    >
                      {on && <m.span layoutId="hw-step" className="absolute inset-0 rounded-lg bg-navy" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                      <st.icon className="relative h-3.5 w-3.5" aria-hidden="true" />
                      <span className="relative whitespace-nowrap max-sm:hidden">{st.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* progress */}
            <div className="mt-3 h-[3px] overflow-hidden rounded bg-navy/10 sm:mt-4" aria-hidden="true">
              <m.div className="h-full rounded bg-navy" animate={{ width: `${((stepIx + 1) / PLAN_STEPS.length) * 100}%` }} transition={{ duration: 0.5, ease }} />
            </div>

            {/* step body + action */}
            <div className="mt-3 grid overflow-hidden rounded-2xl border border-navy/15 bg-white sm:mt-4 lg:grid-cols-[1fr_auto]">
              <div className="relative min-w-0 overflow-hidden">
                <AnimatePresence mode="wait" initial={false} custom={dir}>
                  <m.div
                    key={current.id}
                    custom={dir}
                    initial={{ opacity: 0, x: dir * 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: dir * -40 }}
                    transition={{ duration: 0.35, ease }}
                    role="tabpanel"
                    aria-label={current.label}
                  >
                    {steps[current.id]}
                  </m.div>
                </AnimatePresence>
              </div>
              <div className="flex items-center gap-2 border-t border-navy/10 bg-navy-50/60 p-2 lg:border-l lg:border-t-0">
                {stepIx > 0 && (
                  <button type="button" onClick={() => go(stepIx - 1)} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-navy/15 bg-white text-navy sm:h-14 sm:w-14 transition hover:border-navy hover:bg-navy hover:text-white" aria-label="Previous step">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                )}
                <button
                  type="submit"
                  className="group relative flex h-12 flex-1 items-center justify-between sm:h-14 gap-4 overflow-hidden rounded-xl bg-gradient-to-r from-[#102343] to-[#27406B] pl-6 pr-1.5 text-[15px] font-semibold text-white shadow-[0_16px_32px_-16px_rgba(16,35,67,0.9)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_36px_-14px_rgba(16,35,67,0.95)] lg:min-w-[14rem]"
                  aria-haspopup={last ? 'dialog' : undefined}
                >
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-sweep bg-gradient-to-r from-transparent via-white/20 to-transparent" aria-hidden="true" />
                  <span className="relative text-left leading-tight">
                    {last ? 'Get My Quote' : 'Next step'}
                    <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-white/60">{last ? 'Customised for you' : PLAN_STEPS[stepIx + 1]?.label}</span>
                  </span>
                  <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-white text-navy transition duration-500 group-hover:translate-x-0.5 sm:h-11 sm:w-11">
                    <ArrowRight className="h-4 w-4 transition duration-500 group-hover:-rotate-45" />
                  </span>
                </button>
              </div>
            </div>

            {error && (
              <m.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }} transition={{ duration: 0.45 }} id="hw-error" role="alert" className="mt-3 text-sm font-medium text-red-600">
                {error}
              </m.p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2 px-1 text-sm">
              <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-navy/50">Popular</span>
              {popular.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => { put('destination', p); if (stepIx !== 0) go(0); }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition duration-300 ${v.destination === p ? 'bg-navy text-white' : 'bg-navy-50 text-navy/75 hover:bg-navy-100'}`}
                >
                  {p}
                </button>
              ))}
              <span className="ml-auto hidden items-center gap-1.5 text-xs text-charcoal/55 md:inline-flex">
                <SocialIcon name="whatsapp" className="h-3.5 w-3.5 text-navy" /> A quote request, not a booking.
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
                <p className="font-display text-[1.95rem] leading-none text-navy">{COMPANY.yearsExperience}</p>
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
            <p className="mt-6 font-display text-[1.25rem] italic leading-snug text-navy-500">{COMPANY.theme}</p>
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
              <p className="font-display text-[2.95rem] font-medium leading-none text-navy sm:text-[3.6rem]">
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

function Destinations() {
  const { openEnquiry } = useEnquiry();
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = DESTINATIONS.length;

  // Auto-advance like a slideshow; pauses while the visitor is hovering or focused inside.
  useEffect(() => {
    if (paused || n < 2) return undefined;
    const t = setTimeout(() => setActive((x) => (x + 1) % n), 5000);
    return () => clearTimeout(t);
  }, [active, paused, n]);

  const go = (d) => {
    const t = d.tour && tours.find((x) => x.destination === d.tour);
    if (t) navigate(paths.tour(t.slug));
    else openEnquiry({ productName: `${d.name} trip`, category: 'Destination enquiry', title: `Plan your ${d.name} trip`, defaults: { destination: d.name }, image: d.image });
  };

  return (
    <section className="section-tight bg-soft" aria-labelledby="destinations-heading">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading align="left" eyebrow="Destinations" id="destinations-heading" title="Where Will You Go Next?" text="Hand-picked places our travellers love — tell us which one is calling you." />
          <Reveal>
            <Link to={paths.tours} className="btn-outline group shrink-0">
              All {tours.length} Destinations <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <m.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -80px 0px' }}
          transition={{ duration: 0.9, ease }}
          className="mt-10 flex flex-col gap-2.5 md:h-[32rem] md:flex-row md:gap-3"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {DESTINATIONS.map((d, k) => {
            const on = k === active;
            return (
              <div
                key={d.name}
                className={`group relative min-h-0 min-w-0 overflow-hidden rounded-[1.75rem] shadow-card transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? 'flex-[5] max-md:flex-none max-md:bg-[#0B1A33]' : 'flex-[1] max-md:h-16 max-md:flex-none'}`}
                onMouseEnter={() => setActive(k)}
              >
                <Img id={d.image} alt={d.alt} sizes="(min-width: 768px) 800px, 100vw" maxW={1600} width={1200} height={800} className={`absolute inset-0 h-full w-full object-cover transition duration-[1.6s] ${on ? 'scale-105 max-md:h-56 max-md:scale-100' : 'scale-125'}`} />
                {/* Navy shade only behind the text: photo stays clear on top, content stays readable at the bottom */}
                <div className={`absolute inset-0 transition duration-700 ${on ? 'bg-transparent' : 'bg-[#102343]/45 group-hover:bg-[#102343]/30 md:bg-[#102343]/15 md:group-hover:bg-transparent'}`} aria-hidden="true" />
                <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1A33] via-[#102343]/80 to-transparent transition-all duration-700 ${on ? 'h-[62%] opacity-100 max-md:!bottom-auto max-md:!top-[11.25rem] max-md:!h-[2.8rem] max-md:from-[#0B1A33] max-md:via-[#0B1A33]/40' : 'h-full opacity-0 md:h-[55%] md:opacity-100'}`} aria-hidden="true" />

                {/* Collapsed state: flag + name (vertical on desktop) */}
                <button
                  type="button"
                  onClick={() => setActive(k)}
                  aria-label={`Show ${d.name}`}
                  aria-expanded={on}
                  className={`absolute inset-0 flex items-center gap-3 px-5 text-left transition duration-500 md:flex-col md:items-center md:justify-end md:gap-2.5 md:px-2 md:pb-8 md:text-center ${on ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
                >
                  <img src={flagUrl(d.iso, 80)} alt="" width="32" height="24" loading="lazy" className="h-6 w-8 shrink-0 rounded-[4px] object-cover shadow ring-1 ring-white/40 transition duration-500 group-hover:-translate-y-1" />
                  <span className="font-display text-xl leading-tight text-white md:text-[15px] lg:text-lg">{d.short || d.name}</span>
                  <span className="hidden h-px w-6 bg-white/50 transition-all duration-500 group-hover:w-10 md:block" aria-hidden="true" />
                </button>

                {/* Expanded state */}
                <div className={`absolute inset-x-0 bottom-0 p-6 transition duration-700 sm:p-8 ${on ? 'translate-y-0 opacity-100 delay-200 max-md:relative max-md:!pt-[14.75rem]' : 'pointer-events-none translate-y-6 opacity-0'}`}>
                  <span className="inline-flex items-center gap-2 rounded-lg bg-white/15 py-1 pl-1 pr-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white ring-1 ring-white/30 backdrop-blur">
                    <img src={flagUrl(d.iso, 80)} alt="" width="28" height="20" loading="lazy" className="h-5 w-7 rounded-[4px] object-cover" />
                    {d.short || d.name}
                  </span>
                  <h3 className="mt-3 font-display text-[2.1rem] leading-none !text-white sm:text-[2.8rem] lg:text-[3.2rem]">{d.name}</h3>
                  <p className="mt-2 max-w-md text-sm text-white/85 sm:text-[15px]">{d.tagline}</p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <button type="button" onClick={() => go(d)} tabIndex={on ? 0 : -1} className="btn-cta group/b !min-h-[44px] !text-[13px]">
                      Explore {d.short || d.name}
                      <span className="btn-cta-dot !h-8 !w-8"><ArrowUpRight className="h-4 w-4" /></span>
                    </button>
                    <button
                      type="button"
                      tabIndex={on ? 0 : -1}
                      onClick={() => openEnquiry({ productName: `${d.name} trip`, category: 'Destination enquiry', title: `Plan your ${d.name} trip`, defaults: { destination: d.name }, image: d.image })}
                      className="btn !min-h-[44px] border border-white/40 bg-white/10 px-5 text-[13px] font-semibold text-white backdrop-blur hover:bg-white hover:text-navy"
                    >
                      Enquire
                    </button>
                  </div>
                  {/* progress line to the next destination */}
                  <span className="mt-6 block h-[3px] w-full overflow-hidden rounded bg-white/20" aria-hidden="true">
                    {on && <span key={`p-${active}-${paused}`} className="block h-full origin-left bg-white" style={{ animation: paused ? 'none' : 'hero-timer 5s linear forwards', transform: paused ? 'scaleX(1)' : undefined }} />}
                  </span>
                </div>
              </div>
            );
          })}
        </m.div>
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
    <section className="relative isolate mb-4 flex min-h-[60vh] items-center overflow-hidden bg-navy-950 py-24 sm:mb-6 sm:py-28 lg:min-h-[70vh] lg:py-32" aria-labelledby="explore-heading">
      <VideoBackground clips={[VIDEOS.paradiseBeach, VIDEOS.snowMountains]} clipSeconds={9} overlay="deep" />
      <div className="container-site relative text-center">
        <Reveal><span className="eyebrow justify-center !text-white/75">Powered by vision, value & versatility</span></Reveal>
        <h2 id="explore-heading" className="mx-auto mt-6 max-w-5xl font-display text-[2.45rem] font-medium leading-[0.98] !text-white sm:text-[3.75rem] lg:text-[4.9rem]">
          <WordReveal text="Explore The World With Us" inView stagger={0.09} />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-xl text-base text-white/80 sm:text-lg">International holidays handcrafted around your budget, interests and pace.</p>
        </Reveal>
        <Reveal delay={0.35} className="mt-10 flex flex-wrap justify-center gap-3 pb-4 sm:pb-8">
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
    <section className="relative mt-4 overflow-hidden bg-navy py-16 text-white sm:mt-6 sm:py-20" aria-labelledby="services-heading">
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
              <p className="font-display text-[1.55rem] leading-tight text-white">{s.title}</p>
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
                  <span className={`block font-display text-[1.1rem] font-medium leading-tight transition duration-500 sm:text-[1.65rem] ${hover === k ? 'text-white lg:translate-x-3' : 'text-white/70 group-hover:text-white'}`}>{sv.title}</span>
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
  { title: 'Honeymoon Trips', icon: Heart, image: PHOTOS.honeymoonGlow, alt: 'Couple embracing in golden light by the water', text: 'Romantic stays, private moments and slow days for two.', to: `${paths.tours}?category=honeymoon` },
  { title: 'Family Trips', icon: Baby, image: PHOTOS.familyShore, alt: 'Family holding hands on the seashore', text: 'Easy-paced plans with something for every age.', to: `${paths.tours}?category=family` },
  { title: 'Group Trips', icon: Users, image: PHOTOS.groupSummit, alt: 'Group of friends on a mountain top', text: 'Friends, clubs and communities — one plan for everyone.', to: paths.service('holiday-tour-packages') },
  { title: 'Solo Trips', icon: User, image: PHOTOS.mapTraveller, alt: 'Traveller pointing at a map', text: 'Your pace, your route — with our team a message away.' },
  { title: 'Beach Holidays', icon: Palmtree, image: PHOTOS.tropicalBeach, alt: 'Tropical beach with palms and clear water', text: 'Islands, lagoons and sunsets on the sand.', to: `${paths.tours}?category=beach` },
  { title: 'Cultural & Heritage Trips', icon: Landmark, image: PHOTOS.parthenon, alt: 'Columns of the Parthenon in Athens', text: 'Old towns, monuments, food and local traditions.', to: `${paths.tours}?category=city` },
  { title: 'Corporate Trips', icon: Briefcase, image: PHOTOS.conferenceStage, alt: 'Speaker addressing a large conference audience', text: 'Offsites, conferences and incentive travel, handled end to end.', to: paths.service('corporate-travel-mice') },
];

/** Trip types — a swipeable card rail (photo + floating white info panel) with arrows and a progress bar. */
function TripTypes() {
  const { openEnquiry } = useEnquiry();
  const rail = useRef(null);
  const [progress, setProgress] = useState(0);
  const onScroll = () => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };
  const nudge = (dir) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector('article');
    el.scrollBy({ left: dir * ((card?.offsetWidth || 320) + 20), behavior: 'smooth' });
  };
  const enquire = (t) => openEnquiry({ productName: t.title, category: 'Trip type enquiry', title: `Plan: ${t.title}`, image: t.image });

  return (
    <section className="section-tight overflow-hidden" aria-labelledby="trip-types-heading">
      <div className="container-site flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading align="left" eyebrow="What we do" id="trip-types-heading" title="Journeys for Every Traveller" text="Honeymoons, family holidays, solo escapes or a company offsite — we build every plan around you." />
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => nudge(-1)} aria-label="Previous trip types" className="flex h-12 w-12 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition hover:bg-navy hover:text-white disabled:opacity-40" disabled={progress <= 0.01}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => nudge(1)} aria-label="Next trip types" className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white transition hover:bg-navy-700 disabled:opacity-40" disabled={progress >= 0.99}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={rail}
        onScroll={onScroll}
        className="scrollbar-none mt-8 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-12 pt-6 sm:scroll-px-6 sm:px-6 lg:scroll-px-[max(2rem,calc((100vw_-_1280px)/2_+_2rem))] lg:px-[max(2rem,calc((100vw_-_1280px)/2_+_2rem))]"
      >
        {TRIP_TYPES.map((t, k) => (
          <m.article
            key={t.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: Math.min(k, 4) * 0.08, ease }}
            className="group relative flex w-[78vw] max-w-[20rem] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-navy/[0.06] transition duration-500 hover:-translate-y-2 hover:shadow-lift sm:w-[19rem]"
          >
            {/* Photo on top — fully visible, nothing covers it */}
            <div className="relative h-60 shrink-0 overflow-hidden sm:h-64">
              <Img id={t.image} alt={t.alt} ratio={1.1} sizes="320px" maxW={960} width={640} height={560} className="img-zoom absolute inset-0 h-full w-full object-cover" />
              <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy shadow-lg transition duration-500 group-hover:bg-navy group-hover:text-white">
                <t.icon className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            {/* Content below the photo */}
            <div className="relative flex flex-1 flex-col p-5 sm:p-6">
              <span className="absolute left-5 top-0 h-[3px] w-10 rounded-b bg-navy transition-all duration-500 group-hover:w-20 sm:left-6" aria-hidden="true" />
              <h3 className="font-display text-[1.35rem] leading-tight text-navy">{t.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-5 text-charcoal/65">{t.text}</p>
              <div className="mt-auto flex items-center gap-2 pt-5">
                <button type="button" onClick={() => enquire(t)} aria-haspopup="dialog" className="inline-flex h-10 items-center gap-2 rounded-full bg-navy pl-4 pr-1 text-[12.5px] font-semibold text-white transition hover:bg-navy-700">
                  Enquire <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy transition duration-500 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
                </button>
                {t.to && (
                  <Link to={t.to} className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-navy ring-1 ring-navy/15 transition hover:ring-navy">
                    View <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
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
    <section className="section-tight overflow-hidden bg-soft" aria-labelledby="why-heading">
      <div className="container-site grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-14">
        {/* Left: heading + cards */}
        <div>
          <SectionHeading align="left" eyebrow="Why Travenso" id="why-heading" title="Travel Planning You Can Trust" text={COMPANY.mission} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5">
            {WHY_CHOOSE.map((w, k) => (
              <m.div
                key={w.title}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                transition={{ duration: 0.7, delay: (k % 2) * 0.12 + Math.floor(k / 2) * 0.05, ease }}
              >
                <div className="group relative h-full overflow-hidden rounded-[1.5rem] bg-white p-6 shadow-soft ring-1 ring-navy/[0.06] transition duration-500 hover:-translate-y-1.5 hover:shadow-lift sm:p-7">
                  {/* navy fill rises from the bottom on hover */}
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-navy transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" aria-hidden="true" />
                  <span className="absolute left-6 top-0 h-1 w-10 rounded-b bg-navy transition-all duration-500 group-hover:w-20 sm:left-7" aria-hidden="true" />
                  <div className="relative flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy ring-1 ring-navy/10 transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-white/10 group-hover:text-white group-hover:ring-white/25">
                      <Icon name={w.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-[1.25rem] leading-tight text-navy transition duration-500 group-hover:!text-white">{w.title}</h3>
                      <p className="mt-2 text-[14px] leading-6 text-charcoal/70 transition duration-500 group-hover:text-white/80">{w.text}</p>
                    </div>
                  </div>
                </div>
              </m.div>
            ))}
          </div>
        </div>

        {/* Right: sea video (shorter), stays in view while scrolling */}
        <div className="lg:sticky lg:top-28 lg:mt-14">
          <MaskReveal from="center" className="relative aspect-[16/10] rounded-[2rem] shadow-lift sm:aspect-[16/9] lg:aspect-auto lg:h-[30rem]">
            <div className="relative h-full w-full bg-navy-900">
              <VideoBackground clips={[VIDEOS.baliBeachVertical]} overlay="light" />
            </div>
          </MaskReveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  10. Visa — video backdrop + live country search                    */
/* ================================================================== */

/** Home visa teaser — only the five countries the client wants to promote. */
const VISA_PICKS = [
  { name: 'France', iso: 'fr', tag: 'Schengen visa', city: 'Paris' },
  { name: 'Spain', iso: 'es', tag: 'Schengen visa', city: 'Madrid' },
  { name: 'Italy', iso: 'it', tag: 'Schengen visa', city: 'Rome' },
  { name: 'United Arab Emirates', iso: 'ae', tag: 'UAE visa', city: 'Dubai', slug: 'uae-visa' },
  { name: 'Switzerland', iso: 'ch', tag: 'Schengen visa', city: 'Zurich' },
];

function VisaSection() {
  const { openEnquiry } = useEnquiry();
  const navigate = useNavigate();
  const ask = (c) => openEnquiry({ productName: `${c.name} visa`, category: 'Visa assistance', variant: 'visa', title: `Ask about a ${c.name} visa`, defaults: { destination: c.name } });
  const open = (c) => {
    const v = c.slug && visas.find((x) => x.slug === c.slug);
    if (v) navigate(paths.visaCountry(v.slug));
    else ask(c);
  };
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-16 sm:py-20" aria-labelledby="visa-heading">
      <VideoBackground clips={[VIDEOS.planeLanding]} overlay="deep" />
      <div className="container-site relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
        <div>
          <SectionHeading light align="left" eyebrow="Visa assistance" id="visa-heading" title={`Visa Support for ${visas.length}+ Countries`} text="Clear checklists, careful documentation and guided applications — so your paperwork is ready before you are." />
          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
            <Link to={paths.visa} className="btn-cta group">
              All Countries <span className="btn-cta-dot"><ArrowRight className="h-4 w-4" /></span>
            </Link>
            <button type="button" className="btn-cta-glass group" aria-haspopup="dialog" onClick={() => openEnquiry({ productName: 'Visa assistance', category: 'Visa assistance', variant: 'visa', title: 'Ask our visa team' })}>
              <span className="btn-cta-dot !bg-white !text-navy"><Mail className="h-4 w-4" /></span> Ask Our Visa Team
            </button>
          </Reveal>
          <p className="mt-6 max-w-md text-xs leading-5 text-white/55">Visa decisions are made by the destination’s authorities; we help you prepare a complete, correct application.</p>
        </div>

        <ul className="mx-auto grid w-full max-w-xl gap-2.5 sm:grid-cols-2 lg:mr-0" aria-label="Popular visa destinations">
          {VISA_PICKS.map((c, k) => (
            <m.li
              key={c.iso}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: k * 0.09, ease }}
              className={k === VISA_PICKS.length - 1 ? 'sm:col-span-2' : ''}
            >
              <button
                type="button"
                onClick={() => open(c)}
                aria-haspopup={c.slug ? undefined : 'dialog'}
                className="group relative flex w-full items-center gap-3 overflow-hidden rounded-xl bg-white p-2 pr-3 text-left shadow-[0_16px_32px_-20px_rgba(0,0,0,0.7)] transition duration-500 hover:-translate-y-1"
              >
                {/* perforated ticket edge */}
                <span className="pointer-events-none absolute inset-y-2 left-[4.35rem] border-l-2 border-dashed border-navy/10" aria-hidden="true" />
                <span className="relative h-10 w-[3.5rem] shrink-0 overflow-hidden rounded-lg ring-1 ring-navy/10">
                  <img src={flagUrl(c.iso, 160)} alt="" width="56" height="40" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition duration-1000 group-hover:translate-x-full" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1 pl-2">
                  <span className="block font-display text-[1rem] leading-tight text-navy">{c.name}</span>
                  <span className="mt-0.5 inline-flex items-center rounded bg-navy-50 px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-navy-600">{c.tag}</span>
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-white transition duration-500 group-hover:rotate-[-45deg]">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            </m.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  11. Travel stories (blog)                                          */
/* ================================================================== */

function Stories() {
  const latest = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);
  const [lead, ...rest] = latest;
  if (!lead) return null;
  return (
    <section className="section-tight overflow-hidden bg-soft" aria-labelledby="stories-heading">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading align="left" eyebrow="Travel stories" id="stories-heading" title="Guides & Inspiration" text="Visa guides, travel tips and destination ideas from the Travenso team." />
          <Reveal>
            <Link to={paths.blog} className="btn-outline group shrink-0">Read the Blog <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          {/* Lead story: full image with the title on a navy shade */}
          <m.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="group relative min-h-[24rem] overflow-hidden rounded-[1.75rem] bg-navy shadow-card lg:min-h-[32rem]"
          >
            <Link to={paths.post(lead.slug)} className="absolute inset-0" aria-label={`Read: ${lead.title}`}>
              <Img id={lead.image} alt="" sizes="(min-width: 1024px) 700px, 100vw" maxW={1600} width={1200} height={900} className="img-zoom absolute inset-0 h-full w-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#0B1A33] via-[#102343]/75 to-transparent" aria-hidden="true" />
            </Link>
            <span className="absolute left-5 top-5 rounded-lg bg-white/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy backdrop-blur">{lead.category}</span>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-9">
              <p className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.16em] text-white/70">
                <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" aria-hidden="true" /><time dateTime={lead.date}>{formatDate(lead.date)}</time></span>
                <span>{readingTime(lead)} min read</span>
              </p>
              <h3 className="mt-3 max-w-xl font-display text-[1.6rem] leading-[1.15] !text-white sm:text-[2.1rem]">{lead.title}</h3>
              <p className="mt-3 line-clamp-2 max-w-lg text-sm leading-6 text-white/75">{lead.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-navy transition duration-500 group-hover:gap-3">
                Read article <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </m.article>

          {/* Two side stories */}
          <div className="grid gap-5">
            {rest.map((p, k) => (
              <m.article
                key={p.slug}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 + k * 0.12, ease }}
                className="group relative flex overflow-hidden rounded-[1.5rem] bg-white shadow-soft ring-1 ring-navy/[0.07] transition duration-500 hover:-translate-y-1 hover:shadow-lift max-sm:flex-col"
              >
                <Link to={paths.post(p.slug)} tabIndex={-1} aria-hidden="true" className="relative block shrink-0 overflow-hidden max-sm:aspect-[16/9] sm:w-[42%]">
                  <Img id={p.image} alt="" sizes="(min-width: 640px) 260px, 100vw" maxW={800} width={600} height={500} className="img-zoom absolute inset-0 h-full w-full object-cover" />
                </Link>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="w-fit rounded-md bg-navy-50 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy-600">{p.category}</span>
                  <h3 className="mt-3 font-display text-[1.2rem] leading-snug text-navy">
                    <Link to={paths.post(p.slug)} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{p.title}</Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-5 text-charcoal/65">{p.excerpt}</p>
                  <p className="mt-auto flex items-center justify-between gap-3 pt-4 text-[11px] uppercase tracking-[0.14em] text-charcoal/50">
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white transition duration-500 group-hover:rotate-[-45deg]"><ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                  </p>
                </div>
              </m.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  12. Destination marquee                                            */
/* ================================================================== */

/** Two crossed ribbons drifting in opposite directions — a navy one with photos, a light one with outlined names. */
function Marquee() {
  const items = tours.slice(0, 12);
  const names = items.map((t) => t.destination);
  return (
    <div className="relative overflow-hidden bg-white py-16 sm:py-20" aria-hidden="true">
      {/* back ribbon: light, outlined names, moves right */}
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[3.5deg] border-y border-navy/15 bg-[#EEF1F6] py-2.5">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap [animation-direction:reverse] [animation-duration:55s]">
          {[...names, ...names].map((w, k) => (
            <span key={k} className="flex items-center gap-10 text-[13px] font-semibold uppercase leading-none tracking-[0.3em] text-navy/70 sm:text-[15px]">
              {w}<span className="h-1.5 w-1.5 rotate-45 bg-navy/40" />
            </span>
          ))}
        </div>
      </div>
      {/* front ribbon: navy, photo chips, moves left */}
      <div className="relative -mx-[5%] -rotate-[2.5deg] bg-navy py-3.5 shadow-[0_24px_50px_-28px_rgba(11,26,51,0.9)]">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
          {[...items, ...items].map((t, k) => (
            <span key={k} className="flex items-center gap-8">
              <span className="flex items-center gap-3">
                <span className="h-9 w-12 overflow-hidden rounded-lg ring-1 ring-white/30">
                  <Img id={t.image} alt="" animate={false} sizes="60px" maxW={160} width={96} height={72} className="h-full w-full object-cover" />
                </span>
                <span className="font-display text-[1.6rem] leading-none text-white sm:text-[2rem]">{t.destination}</span>
              </span>
              <Plane className="h-5 w-5 rotate-45 text-white/70" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}