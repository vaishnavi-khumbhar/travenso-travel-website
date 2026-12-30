import { Link, useParams } from 'react-router-dom';
import { MapPin, Tag, Compass, CircleCheck, CircleX, Info, ArrowRight, CalendarDays, Heart } from 'lucide-react';
import Seo from '../components/Seo';
import { VIDEOS } from '../config/media';
import { PageHero, CtaBand } from '../components/PageParts';
import { TourCard, tourEnquiry } from '../components/Cards';
import EnquiryForm from '../components/EnquiryForm';
import { EnquiryButton } from '../components/EnquiryModal';
import { Reveal, Brush, RevealGrid } from '../components/ui';
import NotFound from './NotFound';
import { getTour, tours, formatINR } from '../data/tours';
import { getService } from '../data/services';
import { paths, SHOW_LISTED_PRICES } from '../config/site';
import { unsplash } from '../utils/images';
import { breadcrumbSchema, tourSchema } from '../utils/schema';
import { clip } from '../utils/text';

export default function TourDetail() {
  const { slug } = useParams();
  const tour = getTour(slug);
  if (!tour) return <NotFound />;

  const path = paths.tour(tour.slug);
  const crumbs = [
    { label: 'Home', to: paths.home },
    { label: 'Tours', to: paths.tours },
    { label: tour.title, to: path },
  ];
  const related = tours.filter((t) => t.slug !== tour.slug && t.categories.some((c) => tour.categories.includes(c))).slice(0, 3);
  const relatedServices = ['hotel-reservations', 'car-rentals-transfers', 'holiday-tour-packages'].map(getService);
  const showPrice = SHOW_LISTED_PRICES && tour.listedPrice;

  const facts = [
    { icon: MapPin, label: 'Destination', value: tour.destination },
    { icon: Compass, label: 'Region', value: tour.region },
    { icon: CalendarDays, label: 'Itinerary', value: 'Sample · customisable' },
    { icon: Tag, label: 'Pricing', value: 'Customised for you' },
  ];

  return (
    <>
      <Seo
        title={`${tour.title} Package`}
        description={clip(`${tour.title}: ${tour.summary}`)}
        path={path}
        image={unsplash(tour.image, 1200, 70, 630)}
        imageAlt={tour.imageAlt}
        jsonLd={[breadcrumbSchema(crumbs), tourSchema(tour, path)]}
      />
      <PageHero crumbs={crumbs} title={tour.title} subtitle={tour.summary} image={tour.image} imageAlt={tour.imageAlt}>
        <EnquiryButton className="btn-white" enquiry={tourEnquiry(tour)}>
          Customise This Trip <ArrowRight className="h-4 w-4" />
        </EnquiryButton>
        {showPrice && (
          <span className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white/15 px-5 text-sm font-semibold text-white backdrop-blur">
            {tour.originalPrice && <s className="font-normal text-white/60">{formatINR(tour.originalPrice)}</s>}
            {formatINR(tour.listedPrice)} <span className="font-normal text-white/70">per person</span>
          </span>
        )}
      </PageHero>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_420px] lg:gap-14">
          <div className="min-w-0">
            <Reveal className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="rounded-2xl bg-soft p-4 ring-1 ring-navy/5">
                  <f.icon className="h-5 w-5 text-flame" aria-hidden="true" />
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-charcoal/50">{f.label}</p>
                  <p className="mt-0.5 text-sm font-semibold text-navy">{f.value}</p>
                </div>
              ))}
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="heading-md">Trip overview</h2>
              <Brush className="mt-1 h-2.5 w-28" />
              <p className="mt-4 text-[16.5px] leading-8 text-charcoal/80">{tour.summary}</p>
              <p className="mt-5 flex items-start gap-3 rounded-2xl bg-gold-light p-4 text-[15.5px] text-charcoal/85">
                <Heart className="mt-0.5 h-5 w-5 shrink-0 text-flame" aria-hidden="true" />
                <span><strong className="text-navy">Perfect for:</strong> {tour.perfectFor}</span>
              </p>
            </Reveal>

            {/* Day-wise itinerary timeline */}
            <Reveal className="mt-12">
              <h2 className="heading-md">Sample day-wise itinerary</h2>
              <Brush className="mt-1 h-2.5 w-28" />
              <p className="mt-3 text-[15px] text-charcoal/70">This is our standard plan. Want more days, a different hotel or other activities? Use the form to customise it.</p>
              <ol className="relative mt-7 space-y-6 border-l-2 border-dashed border-gold/60 pl-8">
                {tour.itinerary.map((d, i) => (
                  <li key={d.day + i} className="relative">
                    <span className="absolute -left-[3.05rem] top-0 flex h-10 w-10 items-center justify-center rounded-full bg-sunset text-sm font-semibold text-white shadow-gold ring-4 ring-white">
                      {i + 1}
                    </span>
                    <div className="card p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-card">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-flame">{d.day}</p>
                      <h3 className="mt-1 text-lg font-semibold">{d.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-7 text-charcoal/75">{d.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* Inclusions / exclusions */}
            <Reveal className="mt-12 grid gap-5 sm:grid-cols-2">
              <div className="rounded-3xl bg-gold-light p-6 ring-1 ring-navy/10">
                <h2 className="text-lg font-semibold">Usually included</h2>
                <ul className="mt-4 space-y-3">
                  {tour.inclusions.map((x) => (
                    <li key={x} className="flex items-start gap-2.5 text-[15px] text-charcoal/85">
                      <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" /> {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl bg-soft p-6 ring-1 ring-navy/10">
                <h2 className="text-lg font-semibold">Not included</h2>
                <ul className="mt-4 space-y-3">
                  {tour.exclusions.map((x) => (
                    <li key={x} className="flex items-start gap-2.5 text-[15px] text-charcoal/85">
                      <CircleX className="mt-0.5 h-5 w-5 shrink-0 text-navy/50" aria-hidden="true" /> {x}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal className="mt-8 flex gap-3 rounded-2xl bg-soft p-5 text-sm leading-6 text-charcoal/70">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-flame" aria-hidden="true" />
              <p>Pricing is customised for every traveller. Travel dates, hotels and your final quote are confirmed with you at enquiry.</p>
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="heading-md">Add to your trip</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {relatedServices.map((s) => (
                  <Link key={s.slug} to={paths.service(s.slug)} className="card group flex items-center justify-between p-4 text-sm font-semibold text-navy transition hover:ring-gold">
                    {s.title}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>

          <aside id="enquire" className="scroll-mt-28 lg:sticky lg:top-28 lg:self-start" aria-label="Enquire about this tour">
            <EnquiryForm variant="tour" title="Customise this itinerary" subtitle="Package:" context={{ productName: tour.title, category: 'Tour package' }} places={tour.places || []} compact />
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-soft pt-16" aria-labelledby="related-tours">
          <div className="container-site">
            <h2 id="related-tours" className="heading-lg">You May Also Like</h2>
            <RevealGrid className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" cols={3}>
              {related.map((t) => (
                <TourCard key={t.slug} tour={t} />
              ))}
            </RevealGrid>
          </div>
        </section>
      )}
      <CtaBand video={VIDEOS.riceTerraces} />
    </>
  );
}