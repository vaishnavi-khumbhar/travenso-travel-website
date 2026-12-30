import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Target, Eye, Quote, Award, ChevronDown, Handshake } from 'lucide-react';
import Seo from '../components/Seo';
import { VIDEOS } from '../config/media';
import { Breadcrumbs } from '../components/PageParts';
import { Img, Icon, Reveal, imgReveal } from '../components/ui';
import { WordReveal, VideoBackground } from '../components/motion';
import { COMPANY, LEADERSHIP } from '../data/company';
import { paths, absoluteUrl, asset } from '../config/site';
import { PHOTOS, unsplash } from '../utils/images';
import { breadcrumbSchema } from '../utils/schema';
import { BUSINESS_LEGAL_NAME } from '../config/business';

/*
 * About — Dec 2026 premium redesign. Order (client): leadership first, then our story,
 * vision & mission, and values. Navy + white only. Hero: handshake video.
 */

const crumbs = [
  { label: 'Home', to: paths.home },
  { label: 'About Us', to: paths.about },
];
const ease = [0.22, 1, 0.36, 1];
/** Pexels 8112186 — close-up of two people shaking hands in an office (free Pexels licence). */
const HERO_IMAGE = 'px:8112186';

/** Short lines for each value (the value names come from the company profile). */
const VALUE_TEXT = {
  'Dependable service': 'Clear communication and support from your first enquiry until you are back home.',
  Transparency: 'Detailed inclusions and honest advice, so there are no surprises along the way.',
  'High standards of quality': 'Carefully chosen hotels, partners and experiences for every itinerary.',
  Personalisation: 'Every plan is shaped around your pace, interests and budget.',
  Safety: 'Trusted partners and on-trip support that keep you looked after.',
};

/* ------------------------------------------------------------------ */
/*  Leadership card — same layout for every leader                     */
/* ------------------------------------------------------------------ */
function LeaderCard({ person, index }) {
  const [open, setOpen] = useState(false);
  const paras = person.bio || [person.summary];
  return (
    <m.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.9, delay: index * 0.15, ease }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_60px_-35px_rgba(16,35,67,0.55)] ring-1 ring-navy/10"
    >
      {/* navy header with portrait */}
      <div className="relative overflow-hidden bg-navy px-7 pb-0 pt-8 sm:px-9">
        <span className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] [background-size:36px_36px]" aria-hidden="true" />
        <span className="pointer-events-none absolute right-6 top-5 select-none font-display text-[4.5rem] leading-none text-white/[0.08] sm:text-[5.5rem]" aria-hidden="true">
          {person.name.split(' ').map((w) => w[0]).join('')}
        </span>
        <div className="relative flex items-end gap-5 sm:gap-7">
          <div className="relative shrink-0">
            <span className="absolute -inset-2 translate-x-3 translate-y-3 rounded-[1.4rem] border-2 border-white/30 transition duration-700 group-hover:translate-x-1.5 group-hover:translate-y-1.5" aria-hidden="true" />
            <div className="relative h-44 w-36 overflow-hidden rounded-[1.25rem] bg-white ring-4 ring-white sm:h-52 sm:w-44">
              <TeamPhoto person={person} />
            </div>
          </div>
          <div className="min-w-0 pb-6">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-white/60">{person.role}</p>
            <h3 className="mt-2 font-display text-[1.7rem] leading-tight !text-white sm:text-[2rem]">{person.name}</h3>
            <m.span className="mt-3 block h-0.5 rounded-full bg-white/70" initial={{ width: 0 }} whileInView={{ width: 48 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }} aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <p className="text-[15px] leading-7 text-charcoal/80">{paras[0]}</p>
        <AnimatePresence initial={false}>
          {open && paras.slice(1).map((para) => (
            <m.p key={para} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden pt-4 text-[15px] leading-7 text-charcoal/80">
              {para}
            </m.p>
          ))}
        </AnimatePresence>
        {paras.length > 1 && (
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mt-3 inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-navy hover:underline">
            {open ? 'Show less' : 'Read more'} <ChevronDown className={`h-4 w-4 transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        )}

        <p className="mt-7 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-navy/50">Areas of focus</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {person.focus.map((f, i) => (
            <m.li key={f} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }} className="rounded-lg bg-navy-50 px-3 py-1.5 text-[13px] font-medium text-navy ring-1 ring-navy/10">
              {f}
            </m.li>
          ))}
        </ul>

        <div className="mt-auto pt-7" />
        <blockquote className="relative overflow-hidden rounded-2xl bg-navy px-6 py-5 pt-6 text-white">
          <Quote className="absolute right-4 top-3 h-10 w-10 text-white/10" aria-hidden="true" />
          <p className="relative font-display text-[1.15rem] italic leading-snug">{person.motto}</p>
        </blockquote>
      </div>
    </m.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Rotating circular badge for the story section                      */
/* ------------------------------------------------------------------ */
function CircleBadge() {
  const text = `${COMPANY.yearsExperience} YEARS · SMART TRAVEL MADE SIMPLE · `;
  return (
    <div className="relative h-32 w-32" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite]">
        <defs><path id="about-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
        <text className="fill-navy text-[9.5px] font-semibold uppercase tracking-[0.2em]"><textPath href="#about-circle">{text}</textPath></text>
      </svg>
      <span className="absolute inset-[30%] flex items-center justify-center rounded-full bg-navy text-white"><Award className="h-6 w-6" /></span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Values — list on the left, animated detail panel on the right      */
/* ------------------------------------------------------------------ */
function Values() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const list = COMPANY.values;
  useEffect(() => {
    if (paused || list.length < 2) return undefined;
    const t = setTimeout(() => setActive((x) => (x + 1) % list.length), 4200);
    return () => clearTimeout(t);
  }, [active, paused, list.length]);
  const v = list[active];
  return (
    <section className="relative isolate overflow-hidden bg-white py-16 sm:py-20" aria-labelledby="values-heading">
      <div className="container-site relative">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">What we stand for</span>
          <h2 id="values-heading" className="heading-lg mt-4">Our values</h2>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <ul className="divide-y divide-navy/10 border-y border-navy/10">
            {list.map((item, k) => {
              const on = k === active;
              return (
                <li key={item.title}>
                  <button type="button" onClick={() => setActive(k)} onMouseEnter={() => setActive(k)} aria-pressed={on} className="group flex w-full items-center gap-4 py-4 text-left sm:py-5">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 transition duration-500 ${on ? 'bg-navy text-white ring-navy' : 'bg-navy-50 text-navy/70 ring-navy/10'}`}>
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <span className={`flex-1 font-display text-[1.35rem] leading-tight transition duration-500 sm:text-[1.7rem] ${on ? 'text-navy' : 'text-navy/40 group-hover:text-navy/70'}`}>{item.title}</span>
                    <span className="relative h-px w-10 overflow-hidden bg-navy/15" aria-hidden="true">
                      {on && <span key={`bar-${active}-${paused}`} className="absolute inset-0 origin-left bg-navy" style={{ animation: paused ? 'none' : 'hero-timer 4.2s linear forwards', transform: paused ? 'scaleX(1)' : undefined }} />}
                    </span>
                  </button>
                  {/* mobile: text under the active item */}
                  <AnimatePresence initial={false}>
                    {on && (
                      <m.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden pb-4 pl-[3.75rem] text-[14px] leading-6 text-charcoal/70 lg:hidden">
                        {VALUE_TEXT[item.title]}
                      </m.p>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          <div className="relative hidden h-[22rem] lg:block">
            {/* stacked "cards" behind for depth */}
            <span className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-navy/10" aria-hidden="true" />
            <span className="absolute inset-0 translate-x-2 translate-y-2 rounded-[2rem] bg-navy/20" aria-hidden="true" />
              <m.div
                key={v.title}
                initial={{ opacity: 0, y: 24, rotate: -1.5 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.5, ease }}
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[2rem] bg-navy p-10 text-white shadow-2xl"
              >
                <span className="pointer-events-none absolute -bottom-10 -right-6 text-white/[0.06]" aria-hidden="true"><Icon name={v.icon} className="h-64 w-64" /></span>
                <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-navy"><Icon name={v.icon} className="h-7 w-7" /></span>
                <div className="relative">
                  <h3 className="font-display text-[2.2rem] leading-tight !text-white">{v.title}</h3>
                  <p className="mt-3 max-w-sm text-[16px] leading-7 text-white/75">{VALUE_TEXT[v.title]}</p>
                </div>
              </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  const aboutPage = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Travenso Travel',
    url: absoluteUrl(paths.about),
    mainEntity: {
      '@type': 'TravelAgency',
      name: BUSINESS_LEGAL_NAME,
      employee: LEADERSHIP.map((p) => ({ '@type': 'Person', name: p.name, jobTitle: p.role })),
    },
  };

  return (
    <>
      <Seo
        title="About Us — 25+ Years of Travel Expertise"
        description="Travenso Travel LLP is a Pune-based travel company creating handcrafted journeys for individuals, families, corporates and colleges, backed by 25+ years of experience."
        path={paths.about}
        image={unsplash(PHOTOS.sunsetFriends, 1200, 70, 630)}
        jsonLd={[breadcrumbSchema(crumbs), aboutPage]}
      />
      {/* ============ HERO: handshake photo right, content left on navy ============ */}
      <section className="relative isolate overflow-hidden bg-navy" aria-labelledby="about-hero-heading">
        <m.div className="absolute inset-y-0 right-0 w-full lg:w-[58%]" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease }}>
          <Img id={HERO_IMAGE} alt="Two business partners shaking hands in an office" priority sizes="(min-width: 1024px) 58vw, 100vw" maxW={2000} width={1600} height={1067} className="h-full w-full object-cover" />
          <span className="absolute inset-0 bg-gradient-to-t from-[#0B1A33] via-[#102343]/85 to-[#102343]/35 lg:bg-gradient-to-r lg:from-[#102343] lg:via-[#102343]/55 lg:to-transparent" aria-hidden="true" />
          <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0B1A33] to-transparent" aria-hidden="true" />
        </m.div>
        <div className="container-site relative flex min-h-[600px] items-end pb-14 pt-40 sm:min-h-[660px] lg:items-center lg:pb-20 lg:pt-36">
          <div className="max-w-xl lg:max-w-3xl">
            <m.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
              <Breadcrumbs items={crumbs} light />
            </m.div>
            <m.span initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1, ease }} className="mt-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/70">
              <span className="h-px w-8 bg-white/60" /> About Travenso
            </m.span>
            <h1 id="about-hero-heading" className="mt-4 font-display text-[2.2rem] leading-[1.12] !text-white sm:text-[2.6rem] lg:text-[2.6rem] xl:text-[2.8rem]">
              <span className="block lg:whitespace-nowrap"><WordReveal text="We don’t just plan trips." delay={0.2} /></span>
              <span className="block lg:whitespace-nowrap"><WordReveal text="We craft experiences for a lifetime." delay={0.45} /></span>
            </h1>
            <m.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease }} className="mt-5 max-w-xl text-[15.5px] leading-7 text-white/80 sm:text-base">
              {COMPANY.intro}
            </m.p>
            <m.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8, ease }} className="mt-8 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-navy shadow-xl">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white"><Award className="h-5 w-5" aria-hidden="true" /></span>
                <span>
                  <span className="block font-display text-2xl leading-none">{COMPANY.yearsExperience}</span>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy/55">Years of experience</span>
                </span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-[13px] font-semibold text-white backdrop-blur">
                <Handshake className="h-5 w-5" aria-hidden="true" /> Trusted travel partner, Pune
              </span>
            </m.div>
          </div>
        </div>
      </section>

      {/* ============ LEADERSHIP (first) ============ */}
      <section className="section-tight overflow-hidden bg-soft" aria-labelledby="leadership-heading">
        <div className="container-site">
          <Reveal>
            <span className="eyebrow">Our leadership</span>
            <h2 id="leadership-heading" className="heading-lg mt-4 lg:whitespace-nowrap"><WordReveal text="The people behind your journeys" inView /></h2>
            <p className="mt-3 text-[15.5px] leading-7 text-charcoal/70 lg:whitespace-nowrap">Experienced leaders who personally oversee every partnership, process and traveller experience at Travenso Travel.</p>
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {LEADERSHIP.map((p, k) => <LeaderCard key={p.name} person={p} index={k} />)}
          </div>
        </div>
      </section>

      {/* ============ OUR STORY ============ */}
      <section className="section-tight overflow-hidden" aria-labelledby="story-heading">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <m.div
              className="overflow-hidden rounded-[2rem] shadow-card"
              initial={{ clipPath: 'inset(0 100% 0 0 round 2rem)' }}
              whileInView={{ clipPath: 'inset(0 0% 0 0 round 2rem)' }}
              viewport={{ once: true, margin: '0px 0px -80px 0px' }}
              transition={{ duration: 1.1, ease }}
            >
              <m.img {...imgReveal} src={asset('/images/about-team.jpg')} alt="Travenso Travel team in a business meeting around a conference table" width="1024" height="585" loading="lazy" decoding="async" className="img-anim block aspect-[4/3] w-full object-cover" />
            </m.div>
            <m.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4, ease }}
              className="absolute -bottom-8 left-4 flex items-center gap-4 rounded-2xl border-2 border-navy bg-white p-4 pr-6 shadow-card sm:left-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white"><Award className="h-6 w-6" aria-hidden="true" /></span>
              <div>
                <p className="font-display text-3xl leading-none text-navy"><CountUp to={parseInt(COMPANY.yearsExperience, 10)} suffix="+" /></p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy/55">Years of experience</p>
              </div>
            </m.div>
            <div className="absolute -right-3 -top-10 hidden rounded-full bg-white p-2 shadow-card sm:block">
              <CircleBadge />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <Reveal><span className="eyebrow">Our story</span></Reveal>
            <h2 id="story-heading" className="heading-lg mt-4"><WordReveal text="A premium travel brand, built on experience" inView /></h2>
            <div className="relative mt-6 space-y-5 border-l-2 border-navy/15 pl-6">
              {COMPANY.story.map((p, i) => (
                <m.p key={p} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.12, ease }} className="relative text-[16px] leading-8 text-charcoal/80">
                  <span className="absolute -left-[1.95rem] top-3 h-3 w-3 rounded-full border-2 border-navy bg-white" aria-hidden="true" />
                  {p}
                </m.p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ VISION & MISSION ============ */}
      <section className="section-tight overflow-hidden bg-soft" aria-labelledby="purpose-heading">
        <div className="container-site">
          <Reveal className="text-center">
            <span className="eyebrow justify-center">Our purpose</span>
            <h2 id="purpose-heading" className="heading-lg mt-4">Vision &amp; mission</h2>
          </Reveal>
          <div className="mx-auto mt-10 grid max-w-4xl overflow-hidden rounded-[2rem] border-2 border-navy shadow-[0_30px_60px_-35px_rgba(16,35,67,0.55)] md:grid-cols-2">
            {[
              { icon: Eye, word: 'Vision', title: 'Our vision', text: COMPANY.vision, dark: true },
              { icon: Target, word: 'Mission', title: 'Our mission', text: COMPANY.mission, dark: false },
            ].map((b, i) => (
              <m.article
                key={b.title}
                initial={{ opacity: 0, x: i ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                transition={{ duration: 0.8, delay: i * 0.1, ease }}
                className={`group relative overflow-hidden p-7 sm:p-10 ${b.dark ? 'bg-navy text-white' : 'bg-white text-navy'}`}
              >
                <span className={`pointer-events-none absolute bottom-3 right-5 select-none font-display text-[3.5rem] leading-none sm:text-[4.5rem] ${b.dark ? 'text-white/[0.07]' : 'text-navy/[0.06]'}`} aria-hidden="true">{b.word}</span>
                <span className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition duration-700 group-hover:rotate-[360deg] ${b.dark ? 'bg-white text-navy' : 'bg-navy text-white'}`}>
                  <b.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className={`relative mt-6 font-display text-[1.8rem] sm:text-[2.1rem] ${b.dark ? '!text-white' : 'text-navy'}`}>{b.title}</h3>
                <m.span className={`relative mt-3 block h-0.5 rounded-full ${b.dark ? 'bg-white/70' : 'bg-navy'}`} initial={{ width: 0 }} whileInView={{ width: 56 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }} aria-hidden="true" />
                <p className={`relative mt-5 max-w-sm pb-10 text-[16px] leading-7 ${b.dark ? 'text-white/80' : 'text-charcoal/80'}`}>{b.text}</p>
              </m.article>
            ))}
          </div>
          <Reveal from="zoom" className="mx-auto mt-6 max-w-4xl">
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-center sm:px-12 sm:py-16">
              <VideoBackground clips={[VIDEOS.riceFields]} overlay="deep" className="-z-10" />
              <Quote className="mx-auto h-7 w-7 text-white/50" aria-hidden="true" />
              <p className="relative mx-auto mt-4 max-w-2xl font-display text-[1.4rem] italic leading-tight !text-white sm:text-[1.9rem]"><WordReveal text={COMPANY.theme} inView stagger={0.05} /></p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ VALUES ============ */}
      <Values />
    </>
  );
}

/** Team photo; falls back to initials if the image file is missing. */
function TeamPhoto({ person }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed || !person.photo) {
    return (
      <span className="flex h-full w-full items-center justify-center bg-navy text-4xl font-semibold text-white" aria-hidden="true">
        {person.name.split(' ').map((w) => w[0]).join('')}
      </span>
    );
  }
  return (
    <m.img
      ref={ref}
      {...imgReveal}
      src={asset(person.photo)}
      alt={`${person.name}, ${person.role} at Travenso Travel`}
      width="320"
      height="360"
      loading="lazy"
      onError={() => setFailed(true)}
      className="img-anim h-full w-full object-cover object-top"
    />
  );
}

/** Counts up from 0 when it scrolls into view (renders the final number for SEO / no-JS). */
function CountUp({ to, suffix = '', duration = 1.6 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - start) / (duration * 1000));
        setVal(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      setVal(0);
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);
  return <span ref={ref} className="tabular-nums">{val}{suffix}</span>;
}