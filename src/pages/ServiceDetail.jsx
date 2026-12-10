import { Link, useParams } from 'react-router-dom';
import { CircleCheck, ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import { VIDEOS } from '../config/media';

/** Cinematic hero clips for the services where footage fits; the rest use their photo. */
const SERVICE_VIDEO = {
  'cruise-booking': VIDEOS.cruiseOpenSea,
};
import { PageHero, CtaBand } from '../components/PageParts';
import { ServiceCard, VisaCard, TourCard } from '../components/Cards';
import EnquiryForm from '../components/EnquiryForm';
import { EnquiryButton } from '../components/EnquiryModal';
import { Reveal, Icon, RevealGrid } from '../components/ui';
import NotFound from './NotFound';
import { getService, services } from '../data/services';
import { featuredVisas } from '../data/visas';
import { tours } from '../data/tours';
import { WHY_CHOOSE } from '../data/company';
import { paths } from '../config/site';
import { unsplash } from '../utils/images';
import { breadcrumbSchema, serviceSchema } from '../utils/schema';
import { clip } from '../utils/text';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFound />;

  const path = paths.service(service.slug);
  const crumbs = [
    { label: 'Home', to: paths.home },
    { label: 'Services', to: paths.services },
    { label: service.title, to: path },
  ];
  const related = service.related.map(getService).filter(Boolean);
  const idx = services.findIndex((s) => s.slug === service.slug);

  return (
    <>
      <Seo
        title={`${service.title} Services`}
        description={clip(`${service.intro} Enquire with Travenso Travel.`)}
        path={path}
        image={unsplash(service.image, 1200, 70, 630)}
        imageAlt={service.imageAlt}
        jsonLd={[breadcrumbSchema(crumbs), serviceSchema({ name: service.title, description: service.intro, path })]}
      />
      <PageHero crumbs={crumbs} video={SERVICE_VIDEO[service.slug]} eyebrow="Travel service" title={service.title} subtitle={service.short} image={service.image} imageAlt={service.imageAlt}>
        <EnquiryButton className="btn-white mt-7" enquiry={{ productName: service.title, category: 'Travel service', variant: 'service', extraFields: service.extraFields, title: `${service.title} enquiry`, image: service.image }}>Enquire Now <ArrowRight className="h-4 w-4" /></EnquiryButton>
      </PageHero>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_420px] lg:gap-14">
          <div>
            <Reveal className="flex items-start gap-5">
              <span className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gold-light text-navy sm:flex">
                <Icon name={service.icon} className="h-7 w-7" />
              </span>
              <div>
                <h2 className="heading-md">About this service</h2>
                <p className="mt-4 text-[16.5px] leading-8 text-charcoal/80">{service.intro}</p>
              </div>
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="heading-md">{service.slug === 'corporate-travel-mice' ? 'Key features for businesses' : 'What we can help with'}</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.helpWith.map((h) => (
                  <li key={h} className="flex items-start gap-3 rounded-2xl border border-navy/5 bg-white p-4 shadow-sm">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                    <span className="text-[15px] text-charcoal/85">{h}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="heading-md">Why plan with Travenso</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {WHY_CHOOSE.slice(0, 4).map((w) => (
                  <div key={w.title} className="flex gap-4 rounded-2xl bg-soft p-5">
                    <Icon name={w.icon} className="h-6 w-6 shrink-0 text-gold-dark" />
                    <div>
                      <h3 className="font-semibold">{w.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-charcoal/70">{w.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {service.slug === 'visa-assistance' && (
              <Reveal className="mt-12">
                <div className="flex items-end justify-between gap-4">
                  <h2 className="heading-md">Popular visa countries</h2>
                  <Link to={paths.visa} className="text-sm font-semibold text-navy hover:text-gold-dark">All countries →</Link>
                </div>
                <RevealGrid className="mt-6 grid gap-3 sm:grid-cols-2" cols={2}>
                  {featuredVisas.slice(0, 6).map((v) => <VisaCard key={v.slug} visa={v} />)}
                </RevealGrid>
              </Reveal>
            )}
            {service.slug === 'holiday-tour-packages' && (
              <Reveal className="mt-12">
                <div className="flex items-end justify-between gap-4">
                  <h2 className="heading-md">Featured packages</h2>
                  <Link to={paths.tours} className="text-sm font-semibold text-navy hover:text-gold-dark">All tours →</Link>
                </div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {tours.slice(0, 2).map((t) => <TourCard key={t.slug} tour={t} />)}
                </div>
              </Reveal>
            )}
          </div>

          <aside id="enquire" className="scroll-mt-28 lg:sticky lg:top-24 lg:self-start" aria-label={`Enquire about ${service.title}`}>
            <EnquiryForm
              variant="service"
              title={`${service.title} enquiry`}
              subtitle="Service:"
              context={{ productName: service.title, category: 'Travel service' }}
              extraFields={service.extraFields}
              compact
            />
          </aside>
        </div>
      </section>

      <section className="section bg-soft pt-16" aria-labelledby="related-services">
        <div className="container-site">
          <h2 id="related-services" className="heading-md">Related services</h2>
          <RevealGrid className="mt-8 grid gap-5 sm:grid-cols-3" cols={3}>
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} index={services.indexOf(s)} />
            ))}
          </RevealGrid>
          <p className="mt-8 text-sm text-charcoal/60">
            Service {idx + 1} of {services.length} · <Link to={paths.services} className="font-semibold text-navy hover:text-gold-dark">View all services</Link>
          </p>
        </div>
      </section>
      <CtaBand video={VIDEOS.countryRoad} />
    </>
  );
}