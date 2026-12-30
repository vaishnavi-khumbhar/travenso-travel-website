import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import useClientSearchParams from '../hooks/useClientSearchParams';
import {
  Search, MapPin, ArrowUpRight, ArrowRight, Palmtree, Mountain, Landmark, Heart, Users, Compass,
  CalendarDays, BedDouble, Camera, FileCheck, X,
} from 'lucide-react';
import Seo from '../components/Seo';
import { VIDEOS } from '../config/media';
import { Breadcrumbs } from '../components/PageParts';
import { tourEnquiry } from '../components/Cards';
import { useEnquiry } from '../components/EnquiryModal';
import { Img, Reveal } from '../components/ui';
import { VideoBackground } from '../components/motion';
import { tours, TOUR_CATEGORIES } from '../data/tours';
import { paths } from '../config/site';
import { PHOTOS, unsplash } from '../utils/images';
import { breadcrumbSchema, itemListSchema } from '../utils/schema';

/*
 * Tours page — Dec 2026 redesign: cinematic hero with a rotating photo stack, sticky animated
 * filters, image-first cards that re-flow when filtered, and a "make it yours" strip.
 * No prices: every itinerary is a sample that is customised and quoted on enquiry.
 */

const crumbs = [
  { label: 'Home', to: paths.home },
  { label: 'Tours', to: paths.tours },
];
const ease = [0.22, 1, 0.36, 1];

const CAT_ICONS = { all: Compass, beach: Palmtree, nature: Mountain, city: Landmark, honeymoon: Heart, family: Users };

const CUSTOMISE = [
  { icon: CalendarDays, title: 'Change the days', text: 'Make it shorter, longer or split across two countries.' },
  { icon: BedDouble, title: 'Choose your hotels', text: '3-star to luxury — pick the stay that suits your budget.' },
  { icon: Camera, title: 'Add experiences', text: 'Swap sightseeing for adventure, shopping or slow days.' },
  { icon: FileCheck, title: 'Visa & flights', text: 'We can add flights and help with the visa paperwork.' },
];

/* ------------------------------------------------------------------ */
/*  Hero photo stack: the top card flies away every few seconds        */
/* ------------------------------------------------------------------ */
const STACK = tours.slice(0, 8);

function PhotoStack() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (STACK.length < 2) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % STACK.length), 3800);
    return () => clearInterval(t);
  }, []);
  const order = [0, 1, 2].map((k) => STACK[(i + k) % STACK.length]).filter(Boolean);
  return (
    <div className="relative mx-auto h-[25rem] w-[19rem]" aria-hidden="true">
      <AnimatePresence initial={false}>
        {order.slice().reverse().map((t, rk) => {
          const depth = order.length - 1 - rk; // 0 = front card
          return (
            <m.div
              key={t.slug}
              className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-navy shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)] ring-4 ring-white"
              initial={{ opacity: 0, scale: 0.85, y: 40, rotate: 8 }}
              animate={{ opacity: 1, scale: 1 - depth * 0.06, y: depth * -22, x: depth * 18, rotate: depth === 0 ? -3 : depth * 4 }}
              exit={{ opacity: 0, x: -260, y: 40, rotate: -22, transition: { duration: 0.7, ease } }}
              transition={{ duration: 0.8, ease }}
              style={{ zIndex: 10 - depth }}
            >
              <Img id={t.image} alt="" animate={false} sizes="320px" maxW={1200} width={640} height={840} className="h-full w-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0B1A33] to-transparent" />
              <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-white">
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">{t.region}</span>
                  <span className="mt-1 block font-display text-[1.7rem] leading-none">{t.destination}</span>
                </span>
              </span>
            </m.div>
          );
        })}
      </AnimatePresence>
      {/* floating badge */}
      <m.span
        className="absolute -left-14 top-10 z-20 flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-[12px] font-semibold text-navy shadow-xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        Fully customisable
      </m.span>
      <m.span
        className="absolute -right-10 bottom-16 z-20 flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-[12px] font-semibold text-navy shadow-xl"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <MapPin className="h-4 w-4 text-navy" /> {tours.length} destinations
      </m.span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tour card — photo on top (nothing covers it), content below         */
/* ------------------------------------------------------------------ */
function TourTile({ tour }) {
  const { openEnquiry } = useEnquiry();
  const to = paths.tour(tour.slug);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-navy/[0.07] transition duration-500 hover:-translate-y-2 hover:shadow-lift">
      <Link to={to} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden="true">
        <Img id={tour.image} alt="" ratio={0.75} sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" maxW={1600} width={960} height={720} className="img-zoom h-full w-full object-cover" />
        <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy shadow transition duration-500 group-hover:rotate-45 group-hover:bg-navy group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </Link>
      <div className="relative flex flex-1 flex-col p-6">
        <span className="absolute left-6 top-0 h-[3px] w-10 rounded-b bg-navy transition-all duration-500 group-hover:w-24" aria-hidden="true" />
        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-navy/55">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {tour.region}
        </p>
        <h3 className="mt-2 font-display text-[1.4rem] leading-tight text-navy">
          <Link to={to} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{tour.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-charcoal/70">{tour.summary}</p>
        <div className="mt-auto flex items-center gap-2 pt-6">
          <button
            type="button"
            onClick={() => openEnquiry(tourEnquiry(tour))}
            aria-haspopup="dialog"
            aria-label={`Enquire now: ${tour.title}`}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-navy px-4 text-[13px] font-semibold text-white transition hover:bg-navy-700"
          >
            Enquire Now <ArrowRight className="h-4 w-4" />
          </button>
          <Link to={to} aria-label={`View itinerary: ${tour.title}`} className="inline-flex h-11 items-center justify-center rounded-full px-5 text-[13px] font-semibold text-navy ring-1 ring-navy/15 transition hover:ring-navy">
            Itinerary
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Tours() {
  const [params, setParams] = useClientSearchParams();
  const { openEnquiry } = useEnquiry();
  const cat = params.get('category') || 'all';
  const q = params.get('q') || '';

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return tours.filter(
      (t) => (cat === 'all' || t.categories.includes(cat)) && (!s || `${t.title} ${t.destination} ${t.region} ${t.summary}`.toLowerCase().includes(s)),
    );
  }, [cat, q]);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const customTour = (name) => openEnquiry({ productName: name ? `${name} trip` : 'Custom tour', category: 'Tour package', variant: 'tour', title: name ? `Plan a ${name} trip` : 'Request a custom tour', defaults: name ? { destination: name } : undefined });

  return (
    <>
      <Seo
        title="Tour Packages & Customised Holidays"
        description="International holidays from Pune: Dubai, Thailand, Singapore, Bali, Maldives, Europe and more. Sample itineraries you can customise."
        path={paths.tours}
        image={unsplash(PHOTOS.dubai, 1200, 70, 630)}
        jsonLd={[breadcrumbSchema(crumbs), itemListSchema('Tour packages', tours.map((t) => ({ name: t.title, to: paths.tour(t.slug) })))]}
      />

      {/* ============ HERO ============ */}
      <section className="relative isolate overflow-hidden bg-navy-950" aria-labelledby="tours-heading">
        <VideoBackground clips={[VIDEOS.oceanAerial]} overlay="deep" priority />
        <span className="pointer-events-none absolute inset-0 -z-0 bg-gradient-to-r from-[#0B1A33]/90 via-[#0B1A33]/55 to-transparent" aria-hidden="true" />
        <div className="container-site relative grid items-center gap-12 pb-16 pt-36 sm:pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24 lg:pt-40">
          <div>
            <m.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
              <Breadcrumbs items={crumbs} light />
            </m.div>
            <m.h1
              id="tours-heading"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="heading-xl mt-5 !text-white"
            >
              Pick a destination, <span className="italic text-white/90">we’ll tailor the rest</span>
            </m.h1>
            <m.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25, ease }} className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Sample itineraries for the places our travellers love most. Change the days, hotels or activities — we’ll customise it for you.
            </m.p>
            <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease }} className="relative mt-8 max-w-xl">
              <label htmlFor="tour-search" className="sr-only">Search destinations</label>
              <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/40" aria-hidden="true" />
              <input
                id="tour-search"
                type="search"
                value={q}
                onChange={(e) => update('q', e.target.value)}
                placeholder="Search a destination, e.g. Bali"
                className="h-14 w-full rounded-2xl bg-white pl-12 pr-28 text-[14px] sm:pl-14 sm:pr-32 sm:text-[15px] text-charcoal shadow-[0_24px_50px_-24px_rgba(0,0,0,0.8)] outline-none ring-4 ring-white/10 placeholder:text-charcoal/40 focus:ring-white/40 sm:h-16"
              />
              <a href="#all-tours" className="absolute right-2 top-1/2 inline-flex h-10 -translate-y-1/2 items-center gap-1.5 rounded-xl bg-navy px-4 text-[13px] font-semibold text-white sm:h-12">
                {list.length} trips <ArrowRight className="h-4 w-4" />
              </a>
            </m.div>
            <m.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-6 flex flex-wrap gap-2">
              {['Dubai', 'Thailand', 'Bali', 'Maldives', 'Europe'].map((d) => (
                <li key={d}>
                  <button type="button" onClick={() => update('q', d)} className="rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-[12.5px] font-medium text-white backdrop-blur transition hover:bg-white hover:text-navy">
                    {d}
                  </button>
                </li>
              ))}
            </m.ul>
          </div>
          <m.div className="hidden lg:block" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.3, ease }}>
            <PhotoStack />
          </m.div>
        </div>
      </section>

      {/* ============ FILTERS + GRID ============ */}
      <section id="all-tours" className="section-tight scroll-mt-24 bg-soft" aria-labelledby="packages-heading">
        <h2 id="packages-heading" className="sr-only">All tour packages</h2>

        {/* filter bar (scrolls with the page) */}
        <div className="relative">
          <div className="container-site">
            <div className="flex flex-col gap-3 rounded-2xl border border-navy/10 bg-white p-2 shadow-[0_18px_40px_-28px_rgba(16,35,67,0.6)] lg:flex-row lg:items-center lg:justify-between">
              <div className="scrollbar-none flex gap-1 overflow-x-auto" role="group" aria-label="Filter by category">
                {TOUR_CATEGORIES.map((c) => {
                  const Icon = CAT_ICONS[c.id] || Compass;
                  const on = cat === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => update('category', c.id)}
                      aria-pressed={on}
                      className={`relative inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold transition ${on ? 'text-white' : 'text-navy/70 hover:text-navy'}`}
                    >
                      {on && <m.span layoutId="tour-filter" className="absolute inset-0 rounded-xl bg-navy" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                      <Icon className="relative h-4 w-4" aria-hidden="true" />
                      <span className="relative whitespace-nowrap">{c.label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="flex items-center gap-2 px-3 text-[13px] text-charcoal/60" aria-live="polite">
                Showing <strong className="text-navy">{list.length}</strong> of {tours.length}
                {(q || cat !== 'all') && (
                  <button type="button" onClick={() => setParams(new URLSearchParams(), { replace: true, preventScrollReset: true })} className="ml-1 inline-flex items-center gap-1 rounded-lg bg-navy-50 px-2.5 py-1 text-[12px] font-semibold text-navy hover:bg-navy-100">
                    <X className="h-3.5 w-3.5" /> Clear
                  </button>
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="container-site mt-8">
          {list.length ? (
            <m.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {list.map((t, k) => (
                  <m.div
                    key={t.slug}
                    layout
                    initial={{ opacity: 0, y: 40, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
                    transition={{ duration: 0.55, delay: Math.min(k, 6) * 0.05, ease }}
                  >
                    <TourTile tour={t} />
                  </m.div>
                ))}
              </AnimatePresence>
            </m.div>
          ) : (
            <div className="rounded-3xl bg-white p-10 text-center shadow-soft">
              <p className="font-display text-2xl text-navy">“{q}” isn’t in our sample list yet</p>
              <p className="mt-2 text-charcoal/70">We plan custom trips too — tell us where you want to go.</p>
              <button type="button" onClick={() => customTour(q)} className="btn-primary mt-6" aria-haspopup="dialog">Plan a custom trip</button>
            </div>
          )}

          <p className="mt-8 text-xs leading-relaxed text-charcoal/55">
            Itineraries are samples and can be changed. Pricing depends on dates, hotels and group size and is shared with your personalised quote.
          </p>
        </div>
      </section>

      {/* ============ MAKE IT YOURS ============ */}
      <section className="relative isolate overflow-hidden bg-navy py-16 text-white sm:py-20" aria-labelledby="customise-heading">
        <span className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] [background-size:48px_48px]" aria-hidden="true" />
        <div className="container-site relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          {/* photo collage */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <m.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
              className="relative aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 ring-white/15 lg:aspect-[5/5]"
            >
              <Img id={PHOTOS.mapPlanning} alt="Planning a trip with a globe, tablet and passports" sizes="(min-width: 1024px) 560px, 100vw" maxW={1600} width={1000} height={1000} className="img-zoom h-full w-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0B1A33] to-transparent" aria-hidden="true" />
            </m.div>
            <m.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease }}
              className="absolute -bottom-6 right-4 w-56 rounded-2xl bg-white p-4 text-navy shadow-2xl sm:right-[-1.5rem] sm:w-64"
            >
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-navy/50">Your trip brief</p>
              <ul className="mt-3 space-y-2 text-[13px]">
                {['Dates that suit you', 'Hotels you choose', 'Activities you like'].map((t, k) => (
                  <m.li
                    key={t}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 + k * 0.15 }}
                    className="flex items-center gap-2"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-navy text-white"><ArrowRight className="h-3 w-3" /></span>
                    {t}
                  </m.li>
                ))}
              </ul>
            </m.div>
            <m.span
              className="absolute left-4 top-4 rounded-xl bg-white/15 px-3.5 py-2 text-[12px] font-semibold text-white ring-1 ring-white/25 backdrop-blur"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              Fully customisable
            </m.span>
          </div>

          {/* content */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/70">
                <span className="h-px w-8 bg-white/60" /> Make it yours
              </span>
              <h2 id="customise-heading" className="heading-lg mt-4 !text-white">Every itinerary is a starting point</h2>
              <p className="mt-4 max-w-lg text-[15px] leading-7 text-white/75">Like a destination but not the plan? Tell us what to change and we’ll rebuild it around your dates, budget and travel style.</p>
            </Reveal>
            <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {CUSTOMISE.map((c, k) => (
                <m.li
                  key={c.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: k * 0.1, ease }}
                  className="group flex items-start gap-4 py-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 transition duration-500 group-hover:bg-white group-hover:text-navy group-hover:ring-white">
                    <c.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-[1.2rem] text-white">{c.title}</span>
                    <span className="mt-1 block text-[13.5px] leading-6 text-white/65">{c.text}</span>
                  </span>
                  <ArrowRight className="mt-3 h-4 w-4 shrink-0 text-white/30 transition duration-500 group-hover:translate-x-1 group-hover:text-white" aria-hidden="true" />
                </m.li>
              ))}
            </ul>
            <Reveal delay={0.2} className="mt-8">
              <button type="button" onClick={() => customTour()} className="btn-cta group" aria-haspopup="dialog">
                Request a Custom Tour <span className="btn-cta-dot"><ArrowUpRight className="h-4 w-4" /></span>
              </button>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}