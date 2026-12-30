import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import useClientSearchParams from '../hooks/useClientSearchParams';
import {
  Search, FileCheck, Send, Mail, ArrowUpRight, ArrowRight, Globe2, ShieldCheck, Plane,
  Palmtree, Briefcase, GraduationCap, Users, Repeat,
} from 'lucide-react';
import Seo from '../components/Seo';
import { Breadcrumbs, Pill } from '../components/PageParts';
import { VisaCard, Flag } from '../components/Cards';
import { useEnquiry } from '../components/EnquiryModal';
import { Reveal, SectionHeading, RevealGrid } from '../components/ui';
import { visas, featuredVisas, VISA_REGIONS, VISA_FAQS, VISA_HERO_IMAGE } from '../data/visas';
import { paths } from '../config/site';
import { emailHref, displayEmail } from '../config/business';
import { breadcrumbSchema, itemListSchema, serviceSchema, faqSchema } from '../utils/schema';
import { unsplash, flagUrl } from '../utils/images';

/*
 * Visa page — light, colourful and animated (client feedback Dec 2026: "too dark, not attractive").
 * Visa data is unchanged (same countries as the old site). Every enquiry here goes to EMAIL.
 */

const crumbs = [
  { label: 'Home', to: paths.home },
  { label: 'Visa', to: paths.visa },
];
const ease = [0.22, 1, 0.36, 1];

const visaEnquiry = (country, defaults) => ({
  productName: country ? `${country} Visa` : 'Visa assistance',
  category: 'Visa assistance',
  variant: 'visa',
  title: country ? `${country} visa enquiry` : 'Ask our visa desk',
  image: VISA_HERO_IMAGE,
  ...(defaults ? { defaults } : {}),
});

/** Visa purposes — each opens the email enquiry with the purpose already chosen. */
const PURPOSE_TILES = [
  { icon: Palmtree, title: 'Tourist visa', text: 'Holidays, sightseeing and family trips.', purpose: 'Tourism' },
  { icon: Briefcase, title: 'Business visa', text: 'Meetings, conferences and trade visits.', purpose: 'Business' },
  { icon: GraduationCap, title: 'Student visa', text: 'Courses, exchanges and study tours.', purpose: 'Study' },
  { icon: Users, title: 'Visit family', text: 'Visiting relatives or friends abroad.', purpose: 'Visiting family / friends' },
  { icon: Repeat, title: 'Transit visa', text: 'Layovers that need a transit permit.', purpose: 'Transit' },
];

/* ------------------------------------------------------------------ */
/*  Hero art: an open passport that collects stamps, with flags orbiting */
/* ------------------------------------------------------------------ */
const STAMPS = [
  { code: 'DXB', label: 'Dubai', cls: 'left-[8%] top-[10%] -rotate-12' },
  { code: 'BKK', label: 'Bangkok', cls: 'right-[10%] top-[18%] rotate-6' },
  { code: 'SGN', label: 'Vietnam', cls: 'left-[14%] bottom-[16%] rotate-12' },
  { code: 'IST', label: 'Istanbul', cls: 'right-[12%] bottom-[10%] -rotate-6' },
];

function PassportArt() {
  const orbit = featuredVisas.slice(0, 6);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]" aria-hidden="true">
      {/* rotating dashed rings */}
      <div className="absolute inset-0 animate-[spin_40s_linear_infinite] rounded-full border-2 border-dashed border-navy/15" />
      <div className="absolute inset-10 animate-[spin_28s_linear_infinite_reverse] rounded-full border border-navy/10" />

      {/* flags orbiting */}
      <div className="absolute inset-0 animate-[spin_36s_linear_infinite]">
        {orbit.map((v, k) => {
          const a = (k / orbit.length) * Math.PI * 2;
          return (
            <span
              key={v.iso}
              className="absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-card ring-1 ring-navy/10"
              style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}
            >
              <span className="block h-full w-full animate-[spin_36s_linear_infinite_reverse] overflow-hidden rounded-full">
                <img src={flagUrl(v.iso, 80)} alt="" className="h-full w-full object-cover" loading="lazy" />
              </span>
            </span>
          );
        })}
      </div>

      {/* open passport */}
      <m.div
        initial={{ opacity: 0, rotate: -8, y: 30 }}
        animate={{ opacity: 1, rotate: -4, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease }}
        className="absolute inset-[18%] flex overflow-hidden rounded-[1.4rem] bg-white shadow-[0_40px_70px_-30px_rgba(20,43,80,0.55)] ring-1 ring-navy/10"
      >
        <div className="relative flex w-1/2 flex-col items-center justify-center bg-navy p-4 text-white">
          <Globe2 className="h-12 w-12 text-white/80" strokeWidth={1.2} />
          <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-white/70">Passport</span>
          <span className="absolute inset-2 rounded-[1rem] border border-white/15" />
        </div>
        <div className="relative w-1/2 bg-[repeating-linear-gradient(0deg,#F4F6FA_0_10px,#fff_10px_20px)]">
          {STAMPS.map((s, k) => (
            <m.span
              key={s.code}
              initial={{ opacity: 0, scale: 2.2 }}
              animate={{ opacity: [0, 1, 1], scale: [2.2, 0.9, 1] }}
              transition={{ duration: 0.6, delay: 1 + k * 0.55, repeat: Infinity, repeatDelay: 5 }}
              className={`absolute flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-dashed text-center leading-none ${s.cls} ${
                k % 2 ? 'border-[#C0392B] text-[#C0392B]' : 'border-navy text-navy'
              }`}
            >
              <span className="text-[11px] font-bold">{s.code}</span>
              <span className="mt-0.5 text-[6.5px] font-semibold uppercase tracking-wider">{s.label}</span>
            </m.span>
          ))}
        </div>
      </m.div>

      {/* approved chip */}
      <m.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, -8, 0] }}
        transition={{ opacity: { delay: 1.4 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute -left-2 bottom-[14%] flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-[12px] font-semibold text-navy shadow-card ring-1 ring-navy/10"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white"><FileCheck className="h-3.5 w-3.5" /></span>
        Checklist ready
      </m.span>
      <m.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.7 }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute -right-2 top-[12%] flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-[12px] font-semibold text-navy shadow-card ring-1 ring-navy/10"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-white"><Mail className="h-3.5 w-3.5" /></span>
        Email visa desk
      </m.span>
    </div>
  );
}

/** "Most requested" card — light card tinted by the country's own flag, stamp lands on hover. */
function CountryCard({ visa, index }) {
  return (
    <m.div whileHover={{ y: -8, rotate: index % 2 ? 1 : -1 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className="h-full">
      <Link
        to={paths.visaCountry(visa.slug)}
        className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-navy/[0.08] transition duration-500 hover:shadow-lift"
      >
        <div className="relative h-28 overflow-hidden sm:h-32">
          <img src={flagUrl(visa.iso, 160)} alt="" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-[2px] transition duration-700 group-hover:scale-150" loading="lazy" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/40 to-white" aria-hidden="true" />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-navy backdrop-blur">#{String(index + 1).padStart(2, '0')}</span>
          {/* stamp */}
          <span
            className="pointer-events-none absolute right-4 top-3 flex h-16 w-16 rotate-[-16deg] scale-150 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#C0392B] bg-white/70 text-center text-[8px] font-bold uppercase leading-tight tracking-[0.12em] text-[#C0392B] opacity-0 backdrop-blur-sm transition duration-500 group-hover:scale-100 group-hover:opacity-100"
            aria-hidden="true"
          >
            Travenso<br />visa desk<br />✓
          </span>
        </div>
        <div className="relative -mt-8 flex flex-1 flex-col px-5 pb-5">
          <span className="w-fit overflow-hidden rounded-xl bg-white p-1 shadow-card ring-1 ring-navy/10">
            <Flag iso={visa.iso} country={visa.country} className="h-9 w-14 !rounded-lg" />
          </span>
          <h3 className="mt-3 text-[1.15rem] font-semibold leading-tight tracking-tight text-navy">{visa.country}</h3>
          <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-charcoal/50">{visa.region}</p>
          <span className="mt-auto flex items-center justify-between pt-5 text-[13px] font-semibold text-navy">
            View checklist
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-50 transition duration-500 group-hover:rotate-45 group-hover:bg-navy group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </span>
        </div>
      </Link>
    </m.div>
  );
}

export default function Visa() {
  const [params, setParams] = useClientSearchParams();
  const { openEnquiry } = useEnquiry();
  const region = params.get('region') || 'All regions';
  const q = params.get('q') || '';
  const mail = emailHref('Visa enquiry from the Travenso website');

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return visas.filter((v) => (region === 'All regions' || v.region === region) && (!s || v.country.toLowerCase().includes(s)));
  }, [region, q]);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'All regions') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <Seo
        title="Hassle-Free Visa Assistance for International Travel"
        description={`Visa assistance from Travenso Travel for ${visas.length}+ countries including UAE, Thailand, Vietnam, Turkey and more — checklists, documentation and application support.`}
        path={paths.visa}
        image={unsplash(VISA_HERO_IMAGE, 1200, 70, 630)}
        jsonLd={[
          breadcrumbSchema(crumbs),
          serviceSchema({ name: 'Visa Assistance', description: 'Country-wise visa documentation and application support.', path: paths.visa, serviceType: 'Visa assistance' }),
          itemListSchema('Visa countries', visas.map((v) => ({ name: `${v.country} visa`, to: paths.visaCountry(v.slug) }))),
          faqSchema(VISA_FAQS),
        ]}
      />

      {/* ============ HERO (light) ============ */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-[#F4F7FC] to-[#E8EEF8] pb-14 pt-[8.75rem] lg:pb-16">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(20,43,80,0.14)_1.2px,transparent_1.2px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-32 top-24 -z-10 h-80 w-80 animate-drift rounded-full bg-sky-200/40 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-96 w-96 animate-drift rounded-full bg-navy/10 blur-3xl [animation-delay:-4s]" aria-hidden="true" />

        <div className="container-site grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <m.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }} className="min-w-0">
            <div className="inline-flex rounded-full bg-white/80 px-4 py-2 shadow-sm ring-1 ring-navy/10 backdrop-blur">
              <Breadcrumbs items={crumbs} />
            </div>
            {/* same heading font as every other page (font-display) */}
            <h1 className="heading-xl mt-5 text-navy">Hassle-Free Visa Assistance for International Travel</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/70 sm:text-lg">
              Clear checklists, careful documentation and guided applications for {visas.length}+ countries — handled by our email visa desk.
            </p>

            {/* search */}
            <div className="mt-8 max-w-xl">
              <div className="relative flex items-center rounded-full bg-white p-1.5 shadow-[0_25px_50px_-25px_rgba(20,43,80,0.45)] ring-1 ring-navy/10 transition focus-within:ring-2 focus-within:ring-navy/40">
                <label htmlFor="visa-hero-search" className="sr-only">Search a country</label>
                <Search className="pointer-events-none absolute left-6 h-5 w-5 text-navy/40" aria-hidden="true" />
                <input
                  id="visa-hero-search"
                  type="search"
                  value={q}
                  onChange={(e) => update('q', e.target.value)}
                  placeholder="Which country are you visiting?"
                  className="h-12 min-w-0 flex-1 rounded-full bg-transparent pl-12 pr-3 text-[15px] text-charcoal outline-none"
                />
                <a href="#all-visas" className="flex h-12 shrink-0 items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-white transition hover:bg-navy-700">
                  {list.length} <span className="hidden sm:inline">countries</span> <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {featuredVisas.slice(0, 5).map((v) => (
                  <Link key={v.slug} to={paths.visaCountry(v.slug)} className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3 text-[12.5px] font-medium text-navy shadow-sm ring-1 ring-navy/10 transition hover:-translate-y-0.5 hover:bg-navy hover:text-white">
                    <span className="h-6 w-6 overflow-hidden rounded-full"><img src={flagUrl(v.iso, 80)} alt="" className="h-full w-full object-cover" /></span>
                    {v.country}
                  </Link>
                ))}
              </div>
            </div>
          </m.div>

          <div className="hidden sm:block">
            <PassportArt />
          </div>
        </div>
      </section>

      {/* trust strip */}
      <section className="relative z-10 -mt-8" aria-label="Why use our visa desk">
        <div className="container-site">
          <RevealGrid className="grid gap-3 rounded-[1.75rem] bg-white p-3 shadow-card ring-1 ring-navy/[0.07] sm:grid-cols-3" cols={3}>
            {[
              [Globe2, `${visas.length}+ countries`, 'Country-wise checklists'],
              [ShieldCheck, 'Document review', 'Checked before submission'],
              [Mail, 'Email visa desk', 'Every enquiry answered by our team'],
            ].map(([I, t, d]) => (
              <div key={t} className="group flex items-center gap-4 rounded-2xl p-4 transition hover:bg-soft">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-navy group-hover:text-white"><I className="h-5 w-5" aria-hidden="true" /></span>
                <span>
                  <span className="block font-semibold text-navy">{t}</span>
                  <span className="block text-sm text-charcoal/60">{d}</span>
                </span>
              </div>
            ))}
          </RevealGrid>
        </div>
      </section>

      {/* ============ MOST REQUESTED ============ */}
      {!q && region === 'All regions' && (
        <section className="section-tight" aria-labelledby="popular-visas">
          <div className="container-site">
            <SectionHeading align="left" eyebrow="Popular" id="popular-visas" title="Most requested visas" text="Tap a country to see the checklist and send your enquiry." />
            <RevealGrid className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4" cols={4}>
              {featuredVisas.slice(0, 8).map((v, k) => (
                <CountryCard key={v.slug} visa={v} index={k} />
              ))}
            </RevealGrid>
          </div>
        </section>
      )}

      {/* ============ VISA TYPES (logo navy & white — no circles) ============ */}
      <section className="relative overflow-hidden bg-navy py-14 text-white sm:py-16 lg:py-20" aria-labelledby="visa-types">
        <span className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] [background-size:44px_44px]" aria-hidden="true" />
        <m.span
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white/[0.06] to-transparent"
          animate={{ x: ['-40%', '260%'] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        />
        <div className="container-site relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-md border border-white/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90">
              Visa types
            </span>
            <h2 id="visa-types" className="heading-lg mt-4 text-white">What is your trip for?</h2>
            <p className="mt-3 text-[15px] leading-7 text-white/75">Pick a purpose — the enquiry form opens with it already selected.</p>
          </Reveal>
          <RevealGrid className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5" cols={5}>
            {PURPOSE_TILES.map((p) => (
              <button
                key={p.title}
                type="button"
                onClick={() => openEnquiry(visaEnquiry(null, { purpose: p.purpose }))}
                aria-haspopup="dialog"
                className="group relative flex h-full flex-col items-start overflow-hidden rounded-2xl border border-white/10 bg-white p-5 last:col-span-2 md:last:col-span-1 text-left shadow-[0_18px_40px_-20px_rgba(0,0,0,0.6)] transition duration-500 hover:-translate-y-1.5"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-navy transition duration-500 group-hover:scale-x-100" aria-hidden="true" />
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy ring-1 ring-navy-100 transition duration-500 group-hover:bg-navy group-hover:text-white">
                  <p.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="mt-5 font-semibold text-navy">{p.title}</span>
                <span className="mt-1 text-[13px] leading-5 text-navy-500">{p.text}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-navy">
                  Enquire <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </button>
            ))}
          </RevealGrid>
        </div>
      </section>

      {/* ============ ALL COUNTRIES ============ */}
      <section id="all-visas" className="section-tight scroll-mt-28 bg-soft" aria-labelledby="all-visas-heading">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">A to Z</span>
              <h2 id="all-visas-heading" className="heading-md mt-2">All visa countries</h2>
            </div>
            <p className="text-sm text-charcoal/60" aria-live="polite">
              Showing <strong className="text-navy">{list.length}</strong> {list.length === 1 ? 'country' : 'countries'}
            </p>
          </div>
          <div className="scrollbar-none -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by region">
            {VISA_REGIONS.map((r) => (
              <Pill key={r} active={region === r} onClick={() => update('region', r)}>
                {r}
              </Pill>
            ))}
          </div>
          {list.length ? (
            <RevealGrid className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" cols={4}>
              {list.map((v) => (
                <VisaCard key={v.slug} visa={v} />
              ))}
            </RevealGrid>
          ) : (
            <div className="mt-7 rounded-3xl bg-white p-10 text-center shadow-soft">
              <p className="text-lg font-semibold text-navy">“{q}” isn’t in our online list yet.</p>
              <p className="mt-2 text-charcoal/70">Email our visa desk — we may still be able to help.</p>
              <button type="button" onClick={() => openEnquiry(visaEnquiry(q))} className="btn-primary mt-6"><Mail className="h-4 w-4" /> Ask about {q || 'a country'}</button>
            </div>
          )}
        </div>
      </section>

      {/* ============ FAQ + EMAIL DESK ============ */}
      <section className="section-tight bg-soft" aria-labelledby="visa-faq">
        <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal from="left" className="lg:sticky lg:top-32">
            <div className="relative overflow-hidden rounded-[2rem] bg-white p-7 shadow-card ring-1 ring-navy/[0.07]">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-navy-50" aria-hidden="true" />
              {/* animated envelope */}
              <m.div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-white" animate={{ y: [0, -6, 0], rotate: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
                <Mail className="h-7 w-7" aria-hidden="true" />
                <span className="absolute -right-1.5 -top-1.5 h-4 w-4 animate-ping rounded-full bg-emerald-400" aria-hidden="true" />
                <span className="absolute -right-1.5 -top-1.5 h-4 w-4 rounded-full bg-emerald-500 ring-2 ring-white" aria-hidden="true" />
              </m.div>
              <p className="relative mt-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-navy/50">Email visa desk</p>
              <p className="relative mt-2 text-xl font-semibold text-navy">Prefer to write to us?</p>
              <p className="relative mt-2 text-sm leading-6 text-charcoal/70">Send your destination, travel dates and number of travellers — our team replies by email.</p>
              <div className="relative mt-6 flex flex-col gap-3 [&>*]:whitespace-nowrap">
                <button type="button" onClick={() => openEnquiry(visaEnquiry())} className="btn-primary" aria-haspopup="dialog">
                  <Send className="h-4 w-4" /> Send enquiry
                </button>
                {mail ? (
                  <a href={mail} className="btn-outline">
                    <Mail className="h-4 w-4" /> {displayEmail()}
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading align="left" eyebrow="FAQs" id="visa-faq" title="Visa questions, answered" />
            <Reveal className="mt-10 space-y-3">
              {VISA_FAQS.map((f, k) => (
                <details key={f.q} className="group rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navy/[0.06] transition open:shadow-card [&_summary::-webkit-details-marker]:hidden" open={k === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                    <span>{f.q}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-50 text-lg transition group-open:rotate-45 group-open:bg-navy group-open:text-white">+</span>
                  </summary>
                  <p className="mt-3 leading-7 text-charcoal/75">{f.a}</p>
                </details>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* The footer's "Smart travel, made simple" card closes the page, so no second CTA band here. */}
    </>
  );
}