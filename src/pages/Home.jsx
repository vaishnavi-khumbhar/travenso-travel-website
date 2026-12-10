import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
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
        description="Travenso Travel plans customised international and domestic holidays, visa assistance, flights, hotels and corporate travel from Pune — backed by 25+ years of experience."
        path="/"
        jsonLd={[itemListSchema('Featured tour packages', tours.slice(0, 4).map((t) => ({ name: t.title, to: paths.tour(t.slug) })))]}
      />
      <CinematicHero />
      <EnquiryBar />
      <Intro />
      <Destinations />
      <ExploreBand />
      <FeaturedTours />
      <ServicesShowcase />
      <TripTypes />
      <WhyChoose />
      <VisaSection />
      <Testimonials className="py-14 sm:py-16 lg:py-20" />
      <Stories />
      <Marquee />
      <CtaBand />
    </>
  );
}

/* ================================================================== */
/*  1. Cinematic video hero                                            */
/* ================================================================== */

/** Headlines and taglines from the original travensotravel.com hero. */
const SLIDES = [
  { kicker: 'Smart Travel Made Simple', title: 'Explore More. Experience More.', text: 'Discover extraordinary destinations and thoughtfully curated travel experiences with Travenso Travel.' },
  { kicker: 'With Innovation, Insight & Integrity', title: 'Redefining Travel Experiences', text: 'Personalised journeys for leisure, business and education — planned by experts with 25+ years of experience.' },
  { kicker: 'Powered by Vision, Value & Versatility', title: 'Explore The World With Us', text: 'From weekend getaways to international holidays, handcrafted around your budget, interests and pace.' },
  { kicker: 'Rooted in Experience, Empathy & Excellence', title: 'Crafting Memories Beyond Borders', text: 'Tours, visas, flights, hotels and more — every detail handled so you can simply enjoy the journey.' },
  { kicker: 'Driven by Collaboration, Care & Commitment', title: 'Trusted Partnerships, Seamless Adventures', text: 'A trusted network of hotels, airlines and experience providers, with 24x7 assistance while you travel.' },
];

const FLOATING = [
  { id: PHOTOS.overwaterVillas, alt: 'Overwater villas above a turquoise lagoon', cls: 'right-[4%] top-[22%] w-44 rotate-[5deg]', d: 0.9 },
  { id: PHOTOS.santoriniSunset, alt: 'Sunset over Santorini', cls: 'right-[17%] top-[48%] w-36 -rotate-[6deg]', d: 1.1 },
  { id: PHOTOS.singaporeNight, alt: 'Singapore skyline at night', cls: 'right-[3%] top-[64%] w-40 rotate-[3deg]', d: 1.3 },
];

function CinematicHero() {
  const [i, setI] = useState(0);
  const { openEnquiry } = useEnquiry();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const floatY = useTransform(scrollYProgress, [0, 1], [0, -160]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, []);

  const s = SLIDES[i];
  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-950" aria-label="Welcome to Travenso Travel">
      <h1 className="sr-only">Travenso Travel — tours, visa assistance and travel services from Pune</h1>

      <m.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <VideoBackground clips={HERO_DESKTOP} mobileClips={HERO_MOBILE} clipSeconds={8} priority overlay="none" />
      </m.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/75 via-navy-950/35 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/50 via-transparent to-navy-950/80" aria-hidden="true" />

      {/* floating travel imagery (desktop) */}
      <m.div style={{ y: floatY }} className="pointer-events-none absolute inset-0 -z-[5] hidden xl:block" aria-hidden="true">
        {FLOATING.map((f, k) => (
          <m.div
            key={f.id}
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: f.d + 0.8, ease }}
            className={`absolute ${f.cls}`}
          >
            <div className="animate-drift overflow-hidden rounded-2xl border-[5px] border-white/90 shadow-lift" style={{ animationDelay: `${k * 1.4}s` }}>
              <Img id={f.id} alt="" animate={false} ratio={1.2} sizes="180px" maxW={640} width={300} height={360} className="aspect-[5/6] w-full object-cover" />
            </div>
          </m.div>
        ))}
      </m.div>

      <m.div style={{ opacity: fade }} className="container-site relative pb-40 pt-40 sm:pb-44">
        <div className="max-w-3xl">
          <m.p initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.6, ease }} className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.32em] text-white backdrop-blur-md">
            <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping rounded-full bg-white/70" /><span className="relative h-2 w-2 rounded-full bg-white" /></span>
            {BUSINESS_TAGLINE}
          </m.p>

          <div className="relative mt-7 min-h-[8.5rem] sm:min-h-[11rem] lg:min-h-[13rem]" aria-live="polite">
            <AnimatePresence mode="wait">
              <m.p key={i} exit={{ opacity: 0, y: -24, transition: { duration: 0.4 } }} className="font-display text-[3rem] font-medium leading-[0.98] tracking-[-0.02em] text-white sm:text-[4.4rem] lg:text-[5.6rem]">
                <WordReveal text={s.title} delay={i === 0 ? 1.7 : 0.1} stagger={0.08} />
              </m.p>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <m.p key={`t${i}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.7, delay: i === 0 ? 2.1 : 0.45, ease }} className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {s.kicker !== BUSINESS_TAGLINE && <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.3em] text-white/60">{s.kicker}</span>}
              {s.text}
            </m.p>
          </AnimatePresence>

          <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 2.3, ease }} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Magnetic>
              <Link to={paths.tours} className="btn-white group !min-h-[56px] !px-8 text-[15px]">
                Explore Packages <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Magnetic>
              <button type="button" className="btn-ghost-light group !min-h-[56px] !px-8 text-[15px]" aria-haspopup="dialog" onClick={() => openEnquiry({ productName: 'Trip planning enquiry', category: 'Plan your trip', title: 'Plan your trip' })}>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-navy transition group-hover:bg-navy group-hover:text-white"><Plane className="h-3.5 w-3.5" /></span>
                Plan Your Trip
              </button>
            </Magnetic>
          </m.div>

          <div className="mt-12 flex gap-2" role="tablist" aria-label="Headlines">
            {SLIDES.map((sl, k) => (
              <button key={sl.title} type="button" role="tab" aria-selected={k === i} aria-label={sl.title} onClick={() => setI(k)} className="group relative h-6 w-10">
                <span className="absolute inset-x-0 top-1/2 block h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/30">
                  {k === i && <m.span className="absolute inset-y-0 left-0 bg-white" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 6.5, ease: 'linear' }} />}
                </span>
              </button>
            ))}
          </div>
        </div>
      </m.div>

      {/* scroll cue */}
      <div className="absolute bottom-32 right-6 hidden flex-col items-center gap-3 text-white/70 md:flex lg:right-10" aria-hidden="true">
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
  const popular = ['Singapore', 'Dubai', 'Thailand', 'Bhutan', 'Varanasi'];

  return (
    <section aria-labelledby="quick-enquiry" className="relative z-10 -mt-16 pb-0 sm:-mt-20">
      <div className="container-site">
        <m.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease }} className="rounded-[2rem] bg-white p-5 shadow-lift ring-1 ring-navy/[0.06] sm:p-7">
          <form onSubmit={onSubmit} noValidate>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <h2 id="quick-enquiry" className="font-display text-[1.9rem] font-medium leading-none text-navy sm:text-[2.2rem]">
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
                    {[...DESTINATIONS.map((d) => d.name), 'Dubai', 'Thailand', 'Maldives', 'Europe', 'Varanasi', 'Ayodhya'].map((d) => <option key={d} value={d} />)}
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
  { to: tours.length, suffix: '', label: 'Ready-to-tailor packages' },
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
              <Img id={PHOTOS.varanasiSunset} alt="The ghats of Varanasi at sunset" animate={false} ratio={1.2} sizes="(min-width: 1024px) 260px, 40vw" maxW={960} width={500} height={600} className="h-full w-full object-cover" />
            </MaskReveal>
          </div>
          <ScrollFloat distance={50} className="absolute -bottom-8 left-6 sm:left-10">
            <div className="flex items-center gap-4 rounded-2xl bg-white p-4 pr-7 shadow-lift ring-1 ring-navy/5">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white"><Award className="h-6 w-6" aria-hidden="true" /></span>
              <div>
                <p className="font-display text-[2.4rem] leading-none text-navy">{COMPANY.yearsExperience}</p>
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
            <p className="mt-6 font-display text-[1.55rem] italic leading-snug text-navy-500">{COMPANY.theme}</p>
            <p className="lead mt-6">{COMPANY.intro}</p>
            <p className="mt-4 leading-7 text-charcoal/70">{COMPANY.story[0]}</p>
            <p className="mt-4 leading-7 text-charcoal/70">{COMPANY.story[1]}</p>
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
              <p className="font-display text-[3.6rem] font-medium leading-none text-navy sm:text-[4.4rem]">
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
  return (
    <section className="section py-14 sm:py-16 lg:py-20 bg-soft" aria-labelledby="destinations-heading">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading align="left" eyebrow="Destinations" id="destinations-heading" title="Where Will You Go Next?" text="Hand-picked places our travellers love — tell us which one is calling you." />
          <Reveal>
            <Link to={paths.tours} className="btn-outline group shrink-0">
              All Packages <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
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
                <h3 className={`font-display font-medium leading-none !text-white ${k === 0 ? 'text-[3rem] sm:text-[4rem]' : 'text-[2.3rem]'}`}>{d.name}</h3>
                <p className="mt-2 text-sm text-white/80">{d.tagline}</p>
                <button
                  type="button"
                  onClick={() => openEnquiry({ productName: `${d.name} trip`, category: 'Destination enquiry', title: `Plan your ${d.name} trip`, defaults: { destination: d.name }, image: d.image })}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white ring-1 ring-white/40 backdrop-blur transition duration-500 hover:bg-white hover:text-navy md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus:translate-y-0 md:focus:opacity-100"
                  aria-haspopup="dialog"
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
        <h2 id="explore-heading" className="mx-auto mt-6 max-w-5xl font-display text-[3rem] font-medium leading-[0.98] !text-white sm:text-[4.6rem] lg:text-[6rem]">
          <WordReveal text="Explore The World With Us" inView stagger={0.09} />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-xl text-base text-white/80 sm:text-lg">From weekend getaways to international holidays, handcrafted around your budget, interests and pace.</p>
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
/*  6. Featured tour packages with category filters                    */
/* ================================================================== */

function FeaturedTours() {
  const [cat, setCat] = useState('all');
  const list = useMemo(() => (cat === 'all' ? tours : tours.filter((t) => t.categories?.includes(cat))), [cat]);
  return (
    <section className="section py-14 sm:py-16 lg:py-20" aria-labelledby="tours-heading">
      <div className="container-site">
        <SectionHeading eyebrow="Our packages" id="tours-heading" title="Popular Tour Packages" text="Spiritual and cultural journeys in Varanasi, Ayodhya and Prayagraj — tailored to your dates and group. Every package is customised and priced on request." />
        <Reveal className="mt-10 flex justify-center">
          <div className="scrollbar-none flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter packages">
            {TOUR_CATEGORIES.map((c) => (
              <Pill key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</Pill>
            ))}
          </div>
        </Reveal>
        <m.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {list.map((t, k) => (
              <m.div key={t.slug} layout initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.6, delay: k * 0.05, ease }} className="h-full">
                <TourCard tour={t} />
              </m.div>
            ))}
          </AnimatePresence>
        </m.div>
        <Reveal className="mt-10 text-center">
          <Link to={paths.tours} className="btn-outline group">
            View All Packages <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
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
              <p className="font-display text-[1.9rem] leading-tight text-white">{s.title}</p>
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
          {services.map((sv, k) => (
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
                  <span className={`block font-display text-[1.35rem] font-medium leading-tight transition duration-500 sm:text-[2rem] ${hover === k ? 'text-white lg:translate-x-3' : 'text-white/70 group-hover:text-white'}`}>{sv.title}</span>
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
  { title: 'Honeymoon', icon: Heart, image: PHOTOS.overwaterVillas, alt: 'Overwater villas above a turquoise lagoon' },
  { title: 'Spiritual Tours', icon: Mountain, image: PHOTOS.varanasiGhats, alt: 'Colourful boats moored beside the ghats of Varanasi', to: paths.tours },
  { title: 'Family Holiday', icon: Users, image: PHOTOS.familyShore, alt: 'Family holding hands on the seashore' },
  { title: 'Group Tours', icon: Compass, image: PHOTOS.friendsWall, alt: 'Group of friends sitting together on a wall' },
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
              <h3 className="font-display text-[2.1rem] font-medium leading-none !text-white">{t.title}</h3>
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
              <VideoBackground clips={[VIDEOS.keralaVertical]} overlay="light" />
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
              <span className="absolute right-8 top-8 font-display text-[2.6rem] leading-none text-navy/10 transition group-hover:text-white/15" aria-hidden="true">0{k + 1}</span>
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-navy/15 text-navy transition duration-500 group-hover:border-white/30 group-hover:text-white">
                <Icon name={w.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-7 font-display text-[1.7rem] font-medium leading-tight transition group-hover:!text-white">{w.title}</h3>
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
    if (!s) return featuredVisas;
    return visas.filter((v) => v.country.toLowerCase().includes(s)).slice(0, 8);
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
  const words = ['Singapore', 'Greece', 'Bhutan', 'India', 'Malaysia', 'Serbia', 'Dubai', 'Thailand', 'Maldives', 'Europe'];
  return (
    <div className="overflow-hidden border-y border-navy/10 bg-white py-6" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {[...words, ...words].map((w, k) => (
          <span key={k} className={`flex items-center gap-12 font-display text-[3.2rem] font-medium leading-none sm:text-[4.2rem] ${k % 2 ? 'text-outline text-navy' : 'text-navy'}`}>
            {w} <Globe className="h-6 w-6 text-navy/30" />
          </span>
        ))}
      </div>
    </div>
  );
}