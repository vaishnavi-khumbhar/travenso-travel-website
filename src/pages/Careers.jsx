import { useState } from 'react';
import { m } from 'framer-motion';
import {
  Headset, Stamp, Ticket, TrendingUp, Settings2, Megaphone, GraduationCap,
  ArrowDown, ArrowUpRight, MapPin, Plane, FileText, PhoneCall, UserRound, Check,
} from 'lucide-react';
import Seo from '../components/Seo';
import { Breadcrumbs } from '../components/PageParts';
import CareerForm from '../components/CareerForm';
import { Img, Reveal } from '../components/ui';
import { WordReveal } from '../components/motion';
import { paths, asset } from '../config/site';
import { PHOTOS, unsplash } from '../utils/images';
import { breadcrumbSchema } from '../utils/schema';

/*
 * Careers — Dec 2026 redesign (deliberately different from Contact):
 * light editorial hero with an arched photo + rotating badge, a scrolling
 * roles ribbon, a "job board" style list of areas we hire for (picking one
 * pre-fills the form), and a navy apply section with a floating form card.
 * No vacancies, salaries or numbers are invented.
 */

const crumbs = [
  { label: 'Home', to: paths.home },
  { label: 'Careers', to: paths.careers },
];
const ease = [0.22, 1, 0.36, 1];

const AREAS = [
  { icon: Headset, role: 'Travel Consultant', text: 'Plan holidays with travellers and build customised itineraries.' },
  { icon: Stamp, role: 'Visa Executive', text: 'Guide travellers through documents and visa applications.' },
  { icon: Ticket, role: 'Ticketing Executive', text: 'Handle flight bookings, changes and fare searches.' },
  { icon: TrendingUp, role: 'Sales & Business Development', text: 'Build relationships with travellers and corporate clients.' },
  { icon: Settings2, role: 'Operations', text: 'Coordinate hotels, transfers and on-trip support.' },
  { icon: Megaphone, role: 'Marketing', text: 'Tell the Travenso story across social media and campaigns.' },
  { icon: GraduationCap, role: 'Internship', text: 'Learn the travel business with our team — freshers welcome.' },
];

const SEND = [
  { icon: UserRound, title: 'Your details', text: 'Name, contact, the role you want and your experience.' },
  { icon: FileText, title: 'Your CV', text: 'PDF, DOC or DOCX — up to 5 MB — plus a short cover note.' },
  { icon: PhoneCall, title: 'Our HR team calls', text: 'We contact you when a suitable role opens.' },
];

function RotatingBadge() {
  return (
    <m.div
      className="absolute -bottom-2 left-0 z-20 flex h-28 w-28 items-center justify-center rounded-full bg-navy text-white shadow-2xl ring-4 ring-white sm:-left-4 sm:h-32 sm:w-32"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.7, delay: 0.8, ease }}
      aria-hidden="true"
    >
      <m.svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}>
        <defs>
          <path id="careers-badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text fontSize="8" fill="currentColor" style={{ fontWeight: 600 }}>
          <textPath href="#careers-badge-circle" textLength="228" lengthAdjust="spacing">JOIN OUR TEAM • TRAVENSO • CAREERS • </textPath>
        </text>
      </m.svg>
      <Plane className="h-7 w-7 rotate-45" />
    </m.div>
  );
}

export default function Careers() {
  const [role, setRole] = useState('');

  const pick = (r) => {
    setRole(r);
    if (typeof document !== 'undefined') document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Seo
        title="Careers — Work with Travenso Travel"
        description="Join Travenso Travel in Pune. Travel consultant, visa, ticketing, sales and operations roles — apply online with your CV."
        path={paths.careers}
        image={unsplash(PHOTOS.officeTeam, 1200, 70, 630)}
        jsonLd={[breadcrumbSchema(crumbs)]}
      />

      {/* ============ HERO: light editorial with arched photo ============ */}
      <section className="relative isolate overflow-hidden bg-white pb-16 pt-36 lg:pb-24 lg:pt-40" aria-labelledby="careers-hero-heading">
        <span className="pointer-events-none absolute inset-0 -z-10 opacity-[0.5] [background-image:radial-gradient(rgba(16,35,67,0.13)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
        <span className="pointer-events-none absolute -right-40 top-0 -z-10 h-[38rem] w-[38rem] rounded-full bg-navy-50" aria-hidden="true" />

        <div className="container-site grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <m.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Breadcrumbs items={crumbs} />
            </m.div>
            <m.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-navy px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Careers · Pune
            </m.span>
            <h1 id="careers-hero-heading" className="mt-5 font-display text-[2.6rem] leading-[1.05] text-navy sm:text-[3.4rem] lg:text-[4.1rem]">
              <WordReveal text="Your journey" delay={0.15} />
              <br />
              <span className="inline-block italic">
                <WordReveal text="starts with us." delay={0.35} />
              </span>
            </h1>
            <m.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55 }} className="mt-6 max-w-lg text-[16px] leading-7 text-charcoal/70">
              Love travel and great service? Build a career in travel with Travenso Travel. Send your CV — our HR team will contact you when a suitable role opens.
            </m.p>
            <m.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.7 }} className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#apply" className="group inline-flex items-center gap-3 rounded-full bg-navy py-1.5 pl-6 pr-1.5 text-[14px] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(16,35,67,0.9)]">
                Apply now
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy transition duration-500 group-hover:translate-y-0.5"><ArrowDown className="h-4 w-4" /></span>
              </a>
              <a href="#roles" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold text-navy ring-1 ring-navy/20 transition hover:bg-navy-50">
                See roles we hire for
              </a>
            </m.div>
          </div>

          {/* Landscape photo composition */}
          <div className="relative mx-auto w-full max-w-xl pb-8 pl-6 sm:pl-10 lg:mr-0">
            <span className="absolute bottom-0 left-0 top-8 -z-10 w-[85%] rounded-[2rem] bg-navy" aria-hidden="true" />
            <m.div
              initial={{ clipPath: 'inset(0 100% 0 0 round 28px)' }}
              animate={{ clipPath: 'inset(0 0% 0 0 round 28px)' }}
              transition={{ duration: 1.2, delay: 0.2, ease }}
              className="relative aspect-[3/2] overflow-hidden rounded-[1.75rem] border-[6px] border-white shadow-[0_40px_80px_-35px_rgba(16,35,67,0.6)]"
            >
              <m.img
                src={asset('/images/careers-team.webp')}
                alt="Travenso Travel team in a business meeting"
                width="1400"
                height="933"
                className="h-full w-full object-cover"
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.6, delay: 0.2, ease }}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#102343]/35 to-transparent" aria-hidden="true" />
            </m.div>
            <RotatingBadge />
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="absolute -right-2 -top-5 z-20 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-2xl ring-1 ring-navy/10 sm:-right-6"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white"><GraduationCap className="h-5 w-5" aria-hidden="true" /></span>
              <span>
                <span className="block text-[13.5px] font-semibold text-navy">Freshers welcome</span>
                <span className="block text-[11.5px] text-charcoal/60">Internships too</span>
              </span>
            </m.div>
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.15 }}
              className="absolute bottom-0 right-6 z-20 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[12.5px] font-semibold text-navy shadow-xl ring-1 ring-navy/10"
            >
              <FileText className="h-4 w-4" aria-hidden="true" /> Apply online with your CV
            </m.div>
          </div>
        </div>
      </section>

      {/* ============ ROLES RIBBON ============ */}
      <div className="relative z-10 -my-3 overflow-hidden py-3" aria-hidden="true">
      <div className="-mx-4 -rotate-[1.5deg] overflow-hidden bg-navy py-4 text-white shadow-xl">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap [animation-duration:32s]">
          {[0, 1].map((n) => (
            <span key={n} className="flex gap-10">
              {AREAS.map((a) => (
                <span key={a.role} className="flex items-center gap-10 font-display text-[1.35rem] italic">
                  {a.role}
                  <Plane className="h-4 w-4 rotate-45 text-white/50" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      </div>

      {/* ============ JOB BOARD: areas we hire for ============ */}
      <section id="roles" className="section-tight scroll-mt-24 bg-soft" aria-labelledby="roles-heading">
        <div className="container-site">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <span className="eyebrow">Roles we hire for</span>
              <h2 id="roles-heading" className="heading-lg mt-4"><WordReveal text="Find your place in travel" inView /></h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-sm text-[14.5px] leading-6 text-charcoal/65">Openings change through the year. Pick the area that suits you and send your CV — we keep it on file.</p>
            </Reveal>
          </div>

          <ul className="mt-10 overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-navy/[0.07]">
            {AREAS.map((a, k) => (
              <m.li
                key={a.role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: k * 0.05, ease }}
                className={k ? 'border-t border-navy/[0.07]' : ''}
              >
                <button
                  type="button"
                  onClick={() => pick(a.role)}
                  className="group relative flex w-full items-center gap-4 overflow-hidden px-5 py-5 text-left sm:gap-6 sm:px-8"
                >
                  <span className="absolute inset-0 origin-left scale-x-0 bg-navy transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" aria-hidden="true" />
                  <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-white">
                    <a.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="relative min-w-0 flex-1">
                    <span className="block font-display text-[1.2rem] leading-tight text-navy transition duration-500 group-hover:text-white sm:text-[1.35rem]">{a.role}</span>
                    <span className="mt-1 block text-[13.5px] leading-6 text-charcoal/65 transition duration-500 group-hover:text-white/75">{a.text}</span>
                  </span>
                  <span className="relative hidden items-center gap-1.5 rounded-lg bg-soft px-3 py-1.5 text-[12px] font-semibold text-navy/70 transition duration-500 group-hover:bg-white/10 group-hover:text-white md:inline-flex">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Pune office
                  </span>
                  <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-navy/15 text-navy transition duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:ring-white">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="sr-only">Apply for {a.role}</span>
                </button>
              </m.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ APPLY: navy section, floating form ============ */}
      <section id="apply" className="relative isolate scroll-mt-24 overflow-hidden bg-navy py-16 text-white sm:py-20 lg:py-24" aria-labelledby="apply-heading">
        <div className="absolute inset-0 -z-20" aria-hidden="true">
          <Img id={PHOTOS.businessTerminal} alt="" sizes="100vw" className="h-full w-full object-cover" />
        </div>
        <span className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1A33]/95 via-[#102343]/85 to-[#102343]/65" aria-hidden="true" />
        <m.span className="pointer-events-none absolute -left-32 -top-32 -z-10 h-[30rem] w-[30rem] rounded-full border border-white/10" animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }} aria-hidden="true" />
        <span className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] [background-size:48px_48px]" aria-hidden="true" />
        <div id="careers" className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] ring-1 ring-white/20">Apply online</span>
              <h2 id="apply-heading" className="mt-5 font-display text-[2.2rem] leading-tight !text-white sm:text-[2.8rem]">Send us your application</h2>
              <p className="mt-4 max-w-md text-[15.5px] leading-7 text-white/75">It takes a couple of minutes. Here is what we need from you.</p>
            </Reveal>
            <ul className="mt-8 space-y-3">
              {SEND.map((s, k) => (
                <m.li
                  key={s.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: k * 0.12, ease }}
                  className="group flex items-start gap-4 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 transition duration-500 hover:bg-white/[0.12]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-navy transition duration-500 group-hover:rotate-[-8deg]">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{s.title}</span>
                    <span className="mt-0.5 block text-[13.5px] leading-6 text-white/70">{s.text}</span>
                  </span>
                </m.li>
              ))}
            </ul>
            {role && (
              <m.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-navy">
                <Check className="h-4 w-4" aria-hidden="true" /> Applying for: {role}
              </m.p>
            )}
          </div>

          <m.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease }}
            className="relative"
          >
            <span className="absolute inset-0 -z-10 translate-x-3 translate-y-3 rotate-[2deg] rounded-[2rem] bg-white/15 ring-1 ring-white/20" aria-hidden="true" />
            <div className="rounded-[2rem] bg-white p-6 text-charcoal shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:p-9">
              <div className="flex items-center justify-between gap-4 border-b border-dashed border-navy/15 pb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-navy/50">Job application</p>
                  <h3 className="mt-1 font-display text-[1.6rem] leading-tight text-navy sm:text-[1.9rem]">Tell us about you</h3>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-white"><Plane className="h-5 w-5 rotate-45" aria-hidden="true" /></span>
              </div>
              <div className="mt-6 [&_.field-label]:!text-[11px] [&_.field-label]:!text-navy/60 [&_.field]:!rounded-xl [&_.field]:!border-navy/15 [&_.field]:!py-3.5 [&_.field:focus]:!border-navy">
                <CareerForm key={role} bare defaultPosition={role} />
              </div>
            </div>
          </m.div>
        </div>
      </section>
    </>
  );
}