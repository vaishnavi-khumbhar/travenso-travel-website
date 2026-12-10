import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { MapPin, Mail, ArrowUpRight, ArrowRight, Phone, Plane } from 'lucide-react';
import { Logo, SocialIcon, Reveal } from './ui';
import { FlightPath, WordReveal, Magnetic } from './motion';
import SocialLinks from './SocialLinks';
import { useEnquiry } from './EnquiryModal';
import { NAV_LINKS, paths } from '../config/site';
import { services } from '../data/services';
import { DESTINATIONS, COMPANY } from '../data/company';
import { featuredVisas } from '../data/visas';
import {
  BUSINESS_LEGAL_NAME, BUSINESS_TAGLINE, displayAddress, displayEmail, displayPhone, emailHref, whatsappHref, phoneHref,
} from '../config/business';

export default function Footer() {
  const mail = emailHref();
  const wa = whatsappHref();

  return (
    <footer className="relative bg-white text-[15px]" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>

      {/* 1. Short white CTA band */}
      <FooterCta wa={wa} mail={mail} />

      {/* 2. Navy footer card — separated from the CTA by white space */}
      <div className="px-3 pb-3 pt-6 sm:px-5 sm:pb-5 sm:pt-10">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy-950 text-white/75 sm:rounded-[2.75rem]">
          {/* decoration: dotted texture, rings, flight path, outline wordmark */}
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18] [background-image:radial-gradient(rgba(255,255,255,0.55)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[30rem] w-[30rem] animate-spinslow rounded-full border border-dashed border-white/10" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-[20rem] w-[20rem] rounded-full border border-white/[0.07]" aria-hidden="true" />
          <div className="pointer-events-none absolute -left-32 bottom-10 -z-10 h-72 w-72 rounded-full bg-navy-700/40 blur-3xl" aria-hidden="true" />

          {/* top strip: logo + tagline + socials */}
          <div className="container-site flex flex-col items-center justify-between gap-6 border-b border-white/10 py-10 text-center md:flex-row md:text-left">
            <div className="flex flex-col items-center gap-5 md:flex-row">
              <Link to="/" className="inline-block rounded-2xl bg-white px-4 py-3 shadow-lg transition duration-500 hover:-rotate-2 hover:scale-105" aria-label="Travenso Travel — Home">
                <Logo className="h-11 w-auto" eager={false} />
              </Link>
              <p className="font-display text-[1.7rem] italic leading-tight text-white/85">{BUSINESS_TAGLINE}</p>
            </div>
            <SocialLinks
              size="icon"
              className="justify-center"
              extra={wa ? [{ key: 'whatsapp', url: wa, label: 'WhatsApp', cls: 'bg-white/10' }] : []}
            />
          </div>

          {/* columns */}
          <div className="container-site grid gap-12 py-14 text-center md:grid-cols-2 md:text-left lg:grid-cols-12 lg:py-16">
            <Reveal className="flex flex-col items-center md:items-start lg:col-span-4">
              <h3 className="font-display text-[1.6rem] font-medium !text-white">About Travenso</h3>
              <p className="mx-auto mt-4 max-w-sm leading-7 md:mx-0">{COMPANY.intro}</p>
              <ul className="mx-auto mt-7 flex w-full max-w-xs flex-col items-start gap-4 md:mx-0 md:max-w-none">
                <ContactRow icon={<MapPin className="h-[18px] w-[18px]" aria-hidden="true" />} label="Office">
                  {displayAddress()}
                </ContactRow>
                <ContactRow icon={<SocialIcon name="whatsapp" className="h-[18px] w-[18px]" />} label="WhatsApp us">
                  {wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-white">{displayPhone()}</a> : displayPhone()}
                </ContactRow>
                <ContactRow icon={<Mail className="h-[18px] w-[18px]" aria-hidden="true" />} label="Email">
                  {mail ? <a href={mail} className="break-all hover:text-white">{displayEmail()}</a> : displayEmail()}
                </ContactRow>
              </ul>
            </Reveal>

            <FooterCol title="Quick links" className="lg:col-span-2" delay={0.08}>
              {NAV_LINKS.map((l) => (
                <FooterLink key={l.to} to={l.to}>{l.label}</FooterLink>
              ))}
              <FooterLink to={paths.privacy}>Privacy Policy</FooterLink>
              <FooterLink to={paths.terms}>Terms &amp; Conditions</FooterLink>
            </FooterCol>

            <FooterCol title="Travel services" className="lg:col-span-3" delay={0.16}>
              {services.slice(0, 8).map((s) => (
                <FooterLink key={s.slug} to={paths.service(s.slug)}>{s.title}</FooterLink>
              ))}
            </FooterCol>

            <FooterCol title="Destinations & visas" className="lg:col-span-3" delay={0.24}>
              {DESTINATIONS.map((d) => (
                <FooterLink key={d.name} to={paths.contactFor(d.name)}>{d.name}</FooterLink>
              ))}
              {featuredVisas.slice(0, 4).map((v) => (
                <FooterLink key={v.slug} to={paths.visaCountry(v.slug)}>{v.country} visa</FooterLink>
              ))}
            </FooterCol>
          </div>

          {/* giant outline wordmark */}
          <div className="pointer-events-none select-none overflow-hidden" aria-hidden="true">
            <m.p
              initial={{ y: '40%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.28)' }}
              className="-mb-[0.18em] text-center font-display text-[24vw] font-medium leading-none lg:text-[17rem]"
            >
              Travenso
            </m.p>
          </div>

          {/* bottom bar */}
          <div className="relative border-t border-white/10">
            <div className="container-site flex flex-col items-center justify-between gap-3 pb-28 pt-6 text-center text-sm text-white/60 md:flex-row md:pb-7 md:text-left">
              <p>© {new Date().getFullYear()} {BUSINESS_LEGAL_NAME}. All rights reserved.</p>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="group hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/70 transition hover:text-white lg:inline-flex"
              >
                Back to top
                <span className="flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-white/25 transition group-hover:-translate-y-1 group-hover:bg-white group-hover:text-navy">
                  <Plane className="h-3.5 w-3.5 -rotate-45" aria-hidden="true" />
                </span>
              </button>
              <p>
                Designed &amp; Developed by{' '}
                <a
                  href="https://www.advertisingandbrandingmarketing.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-white underline decoration-white/40 underline-offset-4 transition hover:decoration-white"
                >
                  Advertising Branding and Marketing
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Short white "Smart travel, made simple." band with the main actions. */
function FooterCta({ wa, mail }) {
  const { openEnquiry } = useEnquiry();
  const tel = phoneHref();
  return (
    <section className="relative overflow-hidden border-t border-navy/10 bg-white" aria-labelledby="footer-cta-heading">
      <div className="pointer-events-none absolute -left-16 top-1/2 h-56 w-56 -translate-y-1/2 animate-spinslow rounded-full border border-dashed border-navy/15" aria-hidden="true" />
      <FlightPath className="pointer-events-none absolute right-6 top-4 hidden h-14 w-64 opacity-70 xl:block" />
      <div className="container-site relative flex flex-col items-center gap-8 py-12 text-center sm:py-14 lg:flex-row lg:justify-between lg:text-left">
        <div>
          <Reveal>
            <span className="eyebrow justify-center lg:justify-start">Start planning</span>
          </Reveal>
          <h2 id="footer-cta-heading" className="mt-3 font-display text-[2.4rem] font-medium leading-[1.02] tracking-[-0.01em] text-navy sm:text-[3.2rem] lg:text-[3.6rem]">
            <WordReveal text="Smart travel," inView />{' '}
            <WordReveal text="made simple." inView delay={0.2} wordClass="italic text-navy-500" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-3 text-[15px] text-charcoal/65">Holidays, visas, flights, hotels and business travel — one team, 25+ years of experience.</p>
          </Reveal>
        </div>

        <Reveal delay={0.25} className="flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:flex-nowrap">
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={() => openEnquiry({ productName: 'Trip planning enquiry', category: 'Plan your trip', title: 'Plan your trip' })}
              className="btn-primary group !min-h-[54px] !px-7"
              aria-haspopup="dialog"
            >
              <Plane className="h-4 w-4" /> Plan Your Trip <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
          </Magnetic>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-outline group !min-h-[54px] !px-6">
              <SocialIcon name="whatsapp" className="h-4 w-4" /> WhatsApp Us
            </a>
          )}
          <div className="flex gap-3">
            {tel && (
              <a href={tel} className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-navy-50 text-navy transition duration-500 hover:-translate-y-1 hover:bg-navy hover:text-white" aria-label="Call Travenso Travel">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </a>
            )}
            {mail && (
              <a href={mail} className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-navy-50 text-navy transition duration-500 hover:-translate-y-1 hover:bg-navy hover:text-white" aria-label="Email Travenso Travel">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({ icon, label, children }) {
  return (
    <li className="group flex items-center gap-3 text-left">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/10 transition duration-500 group-hover:bg-white group-hover:text-navy">{icon}</span>
      <span className="flex flex-col">
        <span className="text-[11px] uppercase tracking-[0.18em] text-white/45">{label}</span>
        <span className="text-white/85">{children}</span>
      </span>
    </li>
  );
}

function FooterCol({ title, children, className = '', delay = 0 }) {
  return (
    <Reveal className={className} delay={delay}>
      <h3 className="font-display text-[1.6rem] font-medium !text-white">{title}</h3>
      <span className="mx-auto mt-3 block h-px w-10 bg-white/30 md:mx-0" aria-hidden="true" />
      <ul className="mt-5 space-y-2.5">{children}</ul>
    </Reveal>
  );
}

function FooterLink({ to, children }) {
  return (
    <li>
      <Link to={to} className="group inline-flex items-center gap-1.5 py-0.5 transition duration-300 hover:text-white md:hover:translate-x-1">
        <span className="hidden h-px w-0 bg-white transition-all duration-300 group-hover:w-3 md:inline-block" aria-hidden="true" />
        {children}
      </Link>
    </li>
  );
}