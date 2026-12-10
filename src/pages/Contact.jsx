import { Link } from 'react-router-dom';
import useClientSearchParams from '../hooks/useClientSearchParams';
import { Mail, MapPin, Clock, ArrowRight, Navigation, Briefcase, GraduationCap, FileText } from 'lucide-react';
import { m } from 'framer-motion';
import Seo from '../components/Seo';
import { VIDEOS } from '../config/media';
import { PageHero } from '../components/PageParts';
import EnquiryForm from '../components/EnquiryForm';
import CareerForm from '../components/CareerForm';
import { Img, Reveal, SocialIcon, imgReveal, Stagger, StaggerItem } from '../components/ui';
import { WordReveal, MaskReveal } from '../components/motion';
import { paths, absoluteUrl, asset } from '../config/site';
import { PHOTOS, unsplash } from '../utils/images';
import { breadcrumbSchema } from '../utils/schema';
import {
  displayPhone, displayEmail, displayAddress, emailHref, whatsappHref, contactStatus, BUSINESS_HOURS_NOTE, mapEmbedSrc, mapDirectionsHref, MAP_ADDRESS_LABEL, SOCIAL_LINKS,
} from '../config/business';
import { TRAVEL_TYPES } from '../data/company';

const WhatsAppIcon = (props) => <SocialIcon name="whatsapp" {...props} />;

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
        description="Get in touch with Travenso Travel for tour packages, visa help and travel planning. WhatsApp or email our Pune team today. Careers: apply with your CV."
        path={paths.contact}
        image={unsplash(PHOTOS.airplaneWindow, 1200, 70, 630)}
        jsonLd={[breadcrumbSchema(crumbs), contactSchema]}
      />
      <PageHero
        crumbs={crumbs}
        video={VIDEOS.travellerLake}
        eyebrow="Contact us"
        title="Let’s plan your next journey"
        subtitle="Tell us what you have in mind — a holiday, a visa, a business trip — and our team will get back to you."
        image={PHOTOS.airplaneWindow}
        imageAlt="Airplane wing above the clouds seen through the window"
      />

      <section className="section" aria-labelledby="contact-heading">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal><span className="eyebrow">Get in touch</span></Reveal>
            <h2 id="contact-heading" className="heading-lg mt-4"><WordReveal text="We’re here to help" inView /></h2>
            <Reveal delay={0.15}><p className="lead mt-4">Send an enquiry using the form, or reach us directly. Every enquiry goes to the same Travenso team.</p></Reveal>
            <Stagger as="ul" className="mt-8 space-y-4">
              {channels.map((c) => {
                const inner = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-navy group-hover:text-white">
                      <c.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-charcoal/50">{c.label}</span>
                      <span className="mt-0.5 block font-semibold text-navy">{c.value}</span>
                    </span>
                  </>
                );
                return (
                  <StaggerItem as="li" key={c.label}>
                    {c.href ? (
                      <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group card flex items-center gap-4 p-4 transition duration-500 hover:translate-x-2 hover:shadow-card hover:ring-navy/30">{inner}</a>
                    ) : (
                      <div className="group card flex items-center gap-4 p-4 transition duration-500 hover:translate-x-2 hover:shadow-card">{inner}</div>
                    )}
                  </StaggerItem>
                );
              })}
            </Stagger>
            {wa && (
              <Reveal delay={0.2}>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6">
                  <SocialIcon name="whatsapp" className="h-5 w-5" /> WhatsApp Us
                </a>
              </Reveal>
            )}
            <Reveal from="zoom" className="mt-10 rounded-3xl bg-soft p-6">
              <p className="text-sm font-semibold text-navy">Looking for something specific?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  ['Tour packages', paths.tours],
                  ['Visa countries', paths.visa],
                  ['All services', paths.services],
                  ['Travel guides', paths.blog],
                ].map(([l, to]) => (
                  <Link key={to} to={to} className="group inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-medium text-navy ring-1 ring-navy/10 transition duration-300 hover:-translate-y-0.5 hover:bg-navy hover:text-white">
                    {l} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>

          <MaskReveal from="center" className="rounded-[2rem]">
          <div id="enquire" className="scroll-mt-28">
            <EnquiryForm
              key={productName}
              variant={topic ? 'general' : 'contact'}
              title={topic ? 'Send an enquiry' : 'Send us a message'}
              subtitle="Topic:"
              context={{ productName, category: topic ? 'Destination / trip enquiry' : 'General enquiry' }}
              defaults={defaults}
            />
          </div>
          </MaskReveal>
        </div>
      </section>

      <section id="careers" className="section scroll-mt-28 bg-soft" aria-labelledby="careers-heading">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal><span className="eyebrow">Careers</span></Reveal>
            <h2 id="careers-heading" className="heading-lg mt-4"><WordReveal text="Work with Travenso Travel" inView /></h2>
            <div className="group mt-6 overflow-hidden rounded-2xl shadow-card">
              <m.img
                  {...imgReveal}
                  src={asset('/images/careers-team.webp')}
                  alt="Travenso Travel team in a business meeting"
                  width="1400"
                  height="933"
                  loading="lazy"
                  decoding="async"
                  className="img-anim block aspect-[3/2] w-full object-cover"
                />
            </div>
            <Reveal><p className="lead mt-6">We are always happy to hear from people who love travel and great service. Share your details and upload your CV — our HR team will contact you when a suitable role opens.</p></Reveal>
            <Stagger as="ul" className="mt-8 space-y-4">
              {[
                [Briefcase, 'Roles we hire for', 'Travel consultants, visa and ticketing executives, sales, operations and marketing.'],
                [GraduationCap, 'Freshers welcome', 'Internships and entry-level roles for candidates keen to build a career in travel.'],
                [FileText, 'What to send', 'Your CV as a PDF or Word file (up to 5 MB) and a short cover note.'],
              ].map(([I, t, d]) => (
                <StaggerItem as="li" key={t} className="group flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-navy shadow-soft ring-1 ring-navy/5 transition duration-500 group-hover:bg-navy group-hover:text-white"><I className="h-5 w-5" aria-hidden="true" /></span>
                  <span>
                    <span className="block font-medium text-navy">{t}</span>
                    <span className="mt-0.5 block text-sm leading-6 text-charcoal/70">{d}</span>
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <Reveal from="right">
            <CareerForm />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="map-heading">
        <div className="container-site">
          <Reveal className="text-center">
            <span className="eyebrow justify-center">Find us</span>
            <h2 id="map-heading" className="heading-lg mt-4"><WordReveal text="Visit our office" inView /></h2>
          </Reveal>
          <Reveal from="zoom" className="relative mt-10 overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-navy/10">
            <iframe
              title="Travenso Travel office location on Google Maps"
              src={mapEmbedSrc()}
              className="block h-[360px] w-full border-0 sm:h-[440px] lg:h-[480px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="p-3 sm:pointer-events-none sm:absolute sm:bottom-6 sm:left-6 sm:max-w-sm sm:p-0">
              <div className="pointer-events-auto rounded-2xl bg-white/95 p-5 sm:shadow-2xl ring-1 ring-navy/10 backdrop-blur">
                <div className="flex items-start gap-3">
                  <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sunset text-white">
                    <span className="absolute inset-0 animate-ping rounded-full bg-gold/40" aria-hidden="true" />
                    <MapPin className="relative h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-navy">Travenso Travel LLP</p>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{MAP_ADDRESS_LABEL}</p>
                  </div>
                </div>
                <a href={mapDirectionsHref()} target="_blank" rel="noopener noreferrer" className="btn-navy mt-4 w-full justify-center !py-2.5 text-sm">
                  <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
                </a>
                {SOCIAL_LINKS.google && (
                  <a href={SOCIAL_LINKS.google} target="_blank" rel="noopener noreferrer" className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy ring-1 ring-navy/15 transition hover:bg-gold-light hover:ring-gold">
                    <SocialIcon name="google" className="h-4 w-4 text-navy" /> View us on Google
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}