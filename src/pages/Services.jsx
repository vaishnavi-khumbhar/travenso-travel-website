import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ArrowRight, CircleCheck } from 'lucide-react';
import Seo from '../components/Seo';
import { VIDEOS } from '../config/media';
import { PageHero, CtaBand } from '../components/PageParts';
import { ServiceCard } from '../components/Cards';
import { Img, Reveal, SectionHeading, RevealGrid, imgReveal } from '../components/ui';
import { services, getService } from '../data/services';
import { paths, asset } from '../config/site';
import { PHOTOS, unsplash } from '../utils/images';
import { breadcrumbSchema, itemListSchema } from '../utils/schema';

const crumbs = [
  { label: 'Home', to: paths.home },
  { label: 'Services', to: paths.services },
];

export default function Services() {
  const corporate = getService('corporate-travel-mice');
  return (
    <>
      <Seo
        title="Travel Services — Flights, Hotels, Visas & MICE"
        description="One team for your whole journey: holidays, visas, flights, hotels, cruises, corporate travel and MICE, insurance, forex, transfers and SIM cards."
        path={paths.services}
        image={unsplash(PHOTOS.businessTerminal, 1200, 70, 630)}
        jsonLd={[breadcrumbSchema(crumbs), itemListSchema('Travel services', services.map((s) => ({ name: s.title, to: paths.service(s.slug) })))]}
      />
      <PageHero
        crumbs={crumbs}
        video={VIDEOS.resortAerial}
        eyebrow="Our services"
        title="Everything your journey needs"
        subtitle="Honeymoons, group tours, corporate retreats or a quick getaway — our team builds every plan around you, and handles the details in one place."
        image={PHOTOS.businessTerminal}
        imageAlt="Travellers walking through a bright airport terminal"
      />

      <section className="section" aria-labelledby="all-services">
        <div className="container-site">
          <SectionHeading eyebrow="Services" id="all-services" title="Choose a service to enquire" text="Each service has its own enquiry form, so our team knows exactly what you need." />
          <RevealGrid className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" cols={4}>
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </RevealGrid>
        </div>
      </section>

      {/* Why choose us (from the original Services page) */}
      <section className="section-tight overflow-hidden bg-white" aria-labelledby="services-why-heading">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <m.div
            className="group relative mx-auto w-full max-w-xl pb-6 pr-6"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <m.span
              className="absolute bottom-0 right-0 top-10 left-10 rounded-2xl bg-navy"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.25 }}
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl border-4 border-white shadow-card">
              <m.img
                {...imgReveal}
                src={asset('/images/careers-team.webp')}
                alt="Travenso Travel consultants planning a client itinerary"
                width="1400"
                height="933"
                loading="lazy"
                decoding="async"
                className="img-anim block aspect-[3/2] w-full object-cover"
              />
            </div>
            <m.div
              className="absolute -bottom-2 left-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-card sm:left-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white"><CircleCheck className="h-5 w-5" aria-hidden="true" /></span>
              <span className="text-sm font-medium text-navy">Expert-crafted itineraries</span>
            </m.div>
          </m.div>

          <div>
            <Reveal from="right">
              <span className="eyebrow">Why choose us</span>
              <h2 id="services-why-heading" className="heading-lg mt-3">Why Choose Us</h2>
              <p className="lead mt-5">
                At Travenso Travel LLP, we offer a complete range of travel services designed to meet the needs of every type of traveler. Whether you&apos;re planning a luxurious honeymoon, an adventurous group tour, a corporate retreat, or a weekend getaway, our team of experts is here to craft the perfect itinerary just for you.
              </p>
            </Reveal>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {['Luxurious honeymoons', 'Adventurous group tours', 'Corporate retreats', 'Weekend getaways'].map((t, i) => (
                <m.li
                  key={t}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3 rounded-xl border border-navy/10 bg-soft px-4 py-3 text-[15px] text-navy"
                >
                  <CircleCheck className="h-5 w-5 shrink-0 text-navy" aria-hidden="true" /> {t}
                </m.li>
              ))}
            </ul>
            <Reveal delay={0.3}>
              <Link to={paths.contact} className="btn-navy mt-8">
                Contact Us <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-soft" aria-labelledby="corporate-heading">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="overflow-hidden rounded-[2rem] shadow-card">
            <Img id={PHOTOS.businessAirport} alt="Business traveller with luggage inside an airport" sizes="(min-width: 1024px) 600px, 100vw" maxW={1280} width={800} height={600} className="aspect-[4/3] w-full object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">For businesses</span>
            <h2 id="corporate-heading" className="heading-lg mt-3">Corporate travel, managed end to end</h2>
            <p className="lead mt-4">{corporate.intro}</p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {corporate.helpWith.slice(0, 8).map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-charcoal/80">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" /> {f}
                </li>
              ))}
            </ul>
            <Link to={paths.service(corporate.slug)} className="btn-navy mt-8">Enquire for your company <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      <CtaBand video={VIDEOS.cruise} />
    </>
  );
}