import { Link } from 'react-router-dom';
import useClientSearchParams from '../hooks/useClientSearchParams';
import { Mail, MapPin, Clock, ArrowRight, ArrowUpRight, ArrowDown, Navigation, Plane, Send } from 'lucide-react';
import { m } from 'framer-motion';
import Seo from '../components/Seo';
import { Breadcrumbs } from '../components/PageParts';
import EnquiryForm from '../components/EnquiryForm';
import { Img, Reveal, SocialIcon } from '../components/ui';
import { WordReveal, MaskReveal } from '../components/motion';
import { paths, absoluteUrl } from '../config/site';
import { PHOTOS, unsplash } from '../utils/images';
import { breadcrumbSchema } from '../utils/schema';
import {
  displayPhone, displayEmail, displayAddress, emailHref, whatsappHref, contactStatus, BUSINESS_HOURS_NOTE, mapEmbedSrc, mapDirectionsHref, MAP_ADDRESS_LABEL, SOCIAL_LINKS,
} from '../config/business';
import { TRAVEL_TYPES } from '../data/company';

const WhatsAppIcon = (props) => <SocialIcon name="whatsapp" {...props} />;

const ease = [0.22, 1, 0.36, 1];

const crumbs = [
  { label: 'Home', to: paths.home },
  { label: 'Contact Us', to: paths.contact },
];

export default function Contact() {
  const [params] = useClientSearchParams();
  const topic = (params.get('enquiry') || '').slice(0, 80);
  const type = params.get('type') || '';
  const defaults = {
    ...(topic ? { destination: topic } : {}),
    ...(TRAVEL_TYPES.includes(type) ? { travelType: type } : {}),
    ...(/^\d{4}-\d{2}-\d{2}$/.test(params.get('date') || '') ? { date: params.get('date') } : {}),
    ...(/^\d{1,3}$/.test(params.get('travellers') || '') ? { travellers: params.get('travellers') } : {}),
  };
  const productName = topic ? (/(visa|tour|planning|trip)/i.test(topic) ? topic : `${topic} trip`) : 'General travel enquiry';

  const channels = [
    { icon: WhatsAppIcon, label: 'WhatsApp us', value: displayPhone(), href: whatsappHref('Hello Travenso Travel, I have a question.'), external: true },
    { icon: Mail, label: 'Email us', value: displayEmail(), href: emailHref('Website enquiry') },
    { icon: MapPin, label: 'Visit us', value: displayAddress(), href: null },
    { icon: Clock, label: 'Office hours', value: contactStatus.hours ? BUSINESS_HOURS_NOTE : 'To be confirmed', href: null },
  ];

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Travenso Travel',
    url: absoluteUrl(paths.contact),
  };
  const wa = whatsappHref('Hello Travenso Travel, I would like to plan a trip.');

  return (
    <>
      <Seo
        title="Contact Us — Get a Travel Quote"
        description="Get in touch with Travenso Travel for tour packages, visa help and travel planning. WhatsApp or email our Pune team today."
        path={paths.contact}
        image={unsplash(PHOTOS.airplaneWindow, 1200, 70, 630)}
        jsonLd={[breadcrumbSchema(crumbs), contactSchema]}
      />

      {/* ============ HERO: photo backdrop + "contact pass" card ============ */}
      <section className="relative isolate overflow-hidden bg-navy text-white" aria-labelledby="contact-hero-heading">
        <m.div className="absolute inset-0 -z-10" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease }}>
          <Img id={PHOTOS.airplaneWindow} alt="" priority sizes="100vw" maxW={2000} className="h-full w-full object-cover" />
          <span className="absolute inset-0 bg-gradient-to-r from-[#0B1A33] via-[#102343]/85 to-[#102343]/30" aria-hidden="true" />
          <span className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B1A33]/80 to-transparent" aria-hidden="true" />
        </m.div>
        <m.svg className="pointer-events-none absolute right-[8%] top-28 hidden h-40 w-[26rem] text-white/30 lg:block" viewBox="0 0 420 160" fill="none" aria-hidden="true">
          <m.path d="M5 150 C 120 10, 260 10, 410 60" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 8" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, delay: 0.6, ease }} />
        </m.svg>

        <div className="container-site relative grid gap-10 pb-16 pt-36 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:pb-24 lg:pt-44">
          <div>
            <m.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Breadcrumbs items={crumbs} light />
            </m.div>
            <m.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white ring-1 ring-white/20 backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#25D366]" /> Contact Travenso Travel
            </m.span>
            <h1 id="contact-hero-heading" className="heading-xl mt-4 !text-white"><WordReveal text="Let’s plan your next journey" delay={0.15} /></h1>
            <m.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }} className="mt-4 max-w-lg text-[16px] leading-7 text-white/80">
              Tell us what you have in mind — a holiday, a visa or a business trip — and our team will get back to you with a customised plan.
            </m.p>
            <m.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6 }} className="mt-8 flex flex-wrap gap-3">
              <a href="#enquire" className="group inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-6 pr-1.5 text-[14px] font-semibold text-navy shadow-xl">
                Send an enquiry
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white transition duration-500 group-hover:translate-y-0.5"><ArrowDown className="h-4 w-4" /></span>
              </a>
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-[14px] font-semibold text-white shadow-xl transition hover:-translate-y-0.5">
                  <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                </a>
              )}
            </m.div>
          </div>

          {/* Contact pass — boarding-pass styled card */}
          <m.div
            initial={{ opacity: 0, y: 40, rotate: 3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease }}
            className="relative mx-auto w-full max-w-md lg:ml-auto"
          >
            <span className="absolute -inset-3 -z-10 rotate-[-4deg] rounded-[2rem] bg-white/10 ring-1 ring-white/15 backdrop-blur-sm" aria-hidden="true" />
            <div className="overflow-hidden rounded-[1.75rem] bg-white text-navy shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between bg-navy px-6 py-4 text-white">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/60">Contact pass</p>
                  <p className="mt-0.5 font-display text-[1.25rem]">Travenso Travel</p>
                </div>
                <Plane className="h-6 w-6 rotate-45" aria-hidden="true" />
              </div>
              <div className="flex items-center justify-between px-6 pt-5 text-center">
                <div className="text-left">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy/45">From</p>
                  <p className="font-display text-[1.6rem] leading-none">You</p>
                </div>
                <span className="mx-4 flex flex-1 items-center gap-2 text-navy/30" aria-hidden="true">
                  <span className="h-px flex-1 border-t-2 border-dashed border-navy/20" />
                  <m.span animate={{ x: [-6, 6, -6] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}><Plane className="h-4 w-4 rotate-45 text-navy" /></m.span>
                  <span className="h-px flex-1 border-t-2 border-dashed border-navy/20" />
                </span>
                <div className="text-right">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy/45">To</p>
                  <p className="font-display text-[1.6rem] leading-none">Pune</p>
                </div>
              </div>
              <div className="relative mt-5">
                <span className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[#0B1A33]" aria-hidden="true" />
                <span className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[#102343]" aria-hidden="true" />
                <div className="mx-6 border-t-2 border-dashed border-navy/15" />
              </div>
              <ul className="space-y-1 p-3">
                {[
                  { icon: WhatsAppIcon, label: 'WhatsApp', value: displayPhone(), href: wa, external: true, green: true },
                  { icon: Mail, label: 'Email', value: displayEmail(), href: emailHref('Website enquiry') },
                  { icon: Navigation, label: 'Office', value: 'Hadapsar, Pune', href: mapDirectionsHref(), external: true },
                ].filter((t) => t.href).map((t, k) => (
                  <m.li key={t.label} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.7 + k * 0.1 }}>
                    <a href={t.href} {...(t.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex items-center gap-3 rounded-2xl px-3 py-3 transition duration-300 hover:bg-navy-50">
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white transition duration-500 group-hover:rotate-[-8deg] ${t.green ? 'bg-[#25D366]' : 'bg-navy'}`}>
                        <t.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-navy/50">{t.label}</span>
                        <span className="block break-all text-[14.5px] font-semibold leading-snug sm:break-normal">{t.value}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-navy/40 transition duration-500 group-hover:rotate-45 group-hover:text-navy" aria-hidden="true" />
                    </a>
                  </m.li>
                ))}
              </ul>
            </div>
          </m.div>
        </div>
      </section>

      {/* ============ FORM: split card ============ */}
      <section className="section-tight bg-soft" aria-labelledby="contact-heading">
        <div className="container-site">
          <MaskReveal from="center" className="rounded-[2.25rem]">
            <div id="enquire" className="grid scroll-mt-28 overflow-hidden rounded-[2.25rem] border-2 border-navy bg-white shadow-[0_40px_80px_-45px_rgba(16,35,67,0.6)] lg:grid-cols-[0.8fr_1.2fr]">
              {/* Left: navy info panel */}
              <div className="relative isolate overflow-hidden bg-navy p-7 text-white sm:p-10">
                <Img id={PHOTOS.mapPlanning} alt="" sizes="(min-width: 1024px) 35vw, 100vw" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20" />
                <span className="absolute inset-0 -z-10 bg-gradient-to-b from-[#102343]/70 to-[#0B1A33]" aria-hidden="true" />
                <m.span className="absolute -bottom-24 -right-24 -z-10 h-72 w-72 rounded-full border border-white/10" animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: 'linear' }} aria-hidden="true" />
                <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] ring-1 ring-white/20">Get in touch</span>
                <h2 id="contact-heading" className="mt-5 font-display text-[2rem] leading-tight !text-white sm:text-[2.4rem]">We’re here to help</h2>
                <p className="mt-3 text-[15px] leading-7 text-white/75">Share a few details and our team will reply on WhatsApp or email with a plan made for you.</p>
                {topic && (
                  <p className="mt-5 rounded-xl bg-white/10 px-4 py-3 text-[13.5px] ring-1 ring-white/15">Topic: <strong className="font-semibold">{productName}</strong></p>
                )}
                <ul className="mt-8 space-y-4">
                  {channels.map((c, k) => {
                    const body = (
                      <>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15 transition duration-500 group-hover:bg-white group-hover:text-navy">
                          <c.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/50">{c.label}</span>
                          <span className="mt-0.5 block break-words text-[14px] font-medium leading-snug text-white">{c.value}</span>
                        </span>
                      </>
                    );
                    return (
                      <m.li key={c.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: k * 0.08 }}>
                        {c.href ? (
                          <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex items-start gap-3">{body}</a>
                        ) : (
                          <div className="group flex items-start gap-3">{body}</div>
                        )}
                      </m.li>
                    );
                  })}
                </ul>
                <div className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-6">
                  {[
                    ['Tours', paths.tours],
                    ['Visa', paths.visa],
                    ['Services', paths.services],
                    ['Careers', paths.careers],
                  ].map(([l, to]) => (
                    <Link key={to} to={to} className="group inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-[12.5px] font-semibold text-white ring-1 ring-white/15 transition hover:bg-white hover:text-navy">
                      {l} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Right: form */}
              <div className="p-6 sm:p-10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-navy/50">Enquiry form</p>
                    <h3 className="mt-1 font-display text-[1.75rem] leading-tight text-navy sm:text-[2rem]">{topic ? 'Send an enquiry' : 'Send us a message'}</h3>
                  </div>
                  <m.span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy sm:flex" animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} aria-hidden="true">
                    <Send className="h-5 w-5" />
                  </m.span>
                </div>
                <div className="mt-6 [&_.field-label]:!text-[11px] [&_.field-label]:!text-navy/60 [&_.field]:!rounded-2xl [&_.field]:!border-transparent [&_.field]:!bg-soft [&_.field]:!py-3.5 [&_.field:focus]:!border-navy [&_.field:focus]:!bg-white">
                  <EnquiryForm
                    key={productName}
                    bare
                    variant={topic ? 'general' : 'contact'}
                    context={{ productName, category: topic ? 'Destination / trip enquiry' : 'General enquiry' }}
                    defaults={defaults}
                  />
                </div>
              </div>
            </div>
          </MaskReveal>
        </div>
      </section>

      {/* ============ MAP ============ */}
      <section className="section-tight" aria-labelledby="map-heading">
        <div className="container-site">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <span className="eyebrow">Find us</span>
              <h2 id="map-heading" className="heading-lg mt-4"><WordReveal text="Visit our office" inView /></h2>
            </Reveal>
            <Reveal delay={0.1}>
              <a href={mapDirectionsHref()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-navy py-1.5 pl-5 pr-1.5 text-[13px] font-semibold text-white transition hover:bg-navy-700">
                Get directions <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy"><Navigation className="h-4 w-4" /></span>
              </a>
            </Reveal>
          </div>
          <Reveal from="zoom" className="relative mt-8 overflow-hidden rounded-[2rem] border-2 border-navy bg-white shadow-xl">
            <iframe
              title="Travenso Travel office location on Google Maps"
              src={mapEmbedSrc()}
              className="block h-[340px] w-full border-0 sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="p-3 sm:pointer-events-none sm:absolute sm:bottom-5 sm:left-5 sm:max-w-sm sm:p-0">
              <div className="pointer-events-auto flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-navy/10 sm:shadow-2xl">
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                  <span className="absolute inset-0 animate-ping rounded-xl bg-navy/30" aria-hidden="true" />
                  <MapPin className="relative h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-navy">Travenso Travel LLP</p>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{MAP_ADDRESS_LABEL}</p>
                  {SOCIAL_LINKS.google && (
                    <a href={SOCIAL_LINKS.google} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy hover:underline">
                      <SocialIcon name="google" className="h-4 w-4" /> View us on Google
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}