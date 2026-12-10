import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import useClientSearchParams from '../hooks/useClientSearchParams';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import { VIDEOS } from '../config/media';
import { PageHero, CtaBand, Pill } from '../components/PageParts';
import { TourCard } from '../components/Cards';
import { Reveal, SectionHeading, RevealGrid } from '../components/ui';
import { tours, TOUR_CATEGORIES } from '../data/tours';
import { DESTINATIONS } from '../data/company';
import { paths } from '../config/site';
import { PHOTOS, unsplash } from '../utils/images';
import { breadcrumbSchema, itemListSchema } from '../utils/schema';

const crumbs = [
  { label: 'Home', to: paths.home },
  { label: 'Tours', to: paths.tours },
];

export default function Tours() {
  const [params, setParams] = useClientSearchParams();
  const cat = params.get('category') || 'all';
  const q = params.get('q') || '';

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return tours.filter(
      (t) => (cat === 'all' || t.categories.includes(cat)) && (!s || `${t.title} ${t.destination} ${t.summary}`.toLowerCase().includes(s)),
    );
  }, [cat, q]);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <Seo
        title="Tour Packages & Customised Holidays"
        description="Travenso Travel tour packages: Varanasi, Ayodhya and Prayagraj spiritual and cultural tours with customised pricing — enquire for a tailored quote."
        path={paths.tours}
        image={unsplash(PHOTOS.varanasiGhats, 1200, 70, 630)}
        jsonLd={[breadcrumbSchema(crumbs), itemListSchema('Tour packages', tours.map((t) => ({ name: t.title, to: paths.tour(t.slug) })))]}
      />
      <PageHero
        crumbs={crumbs}
        video={VIDEOS.oceanAerial}
        eyebrow="Tour packages"
        title="Journeys crafted around you"
        subtitle="Spiritual and cultural journeys in Varanasi, Ayodhya and Prayagraj — every package is tailored to your dates, group and budget, with customised pricing."
        image={PHOTOS.varanasiGhats}
        imageAlt="Boats on the Ganges before the ghats of Varanasi"
      />

      <section className="section" aria-labelledby="packages-heading">
        <div className="container-site">
          <h2 id="packages-heading" className="sr-only">All tour packages</h2>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by category">
              {TOUR_CATEGORIES.map((c) => (
                <Pill key={c.id} active={cat === c.id} onClick={() => update('category', c.id)}>
                  {c.label}
                </Pill>
              ))}
            </div>
            <div className="relative w-full lg:w-80">
              <label htmlFor="tour-search" className="sr-only">Search packages</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" aria-hidden="true" />
              <input id="tour-search" type="search" value={q} onChange={(e) => update('q', e.target.value)} placeholder="Search destination or package" className="field !rounded-full !pl-11" />
            </div>
          </div>

          <p className="mt-6 text-sm text-charcoal/60" aria-live="polite">
            Showing {list.length} of {tours.length} packages
          </p>

          {list.length ? (
            <RevealGrid className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" cols={3}>
              {list.map((t) => (
                <TourCard key={t.slug} tour={t} />
              ))}
            </RevealGrid>
          ) : (
            <div className="mt-6 rounded-3xl bg-soft p-10 text-center">
              <p className="text-lg font-semibold text-navy">No packages match your search yet.</p>
              <p className="mt-2 text-charcoal/70">We design custom trips too — tell us where you want to go.</p>
              <Link to={paths.contactFor(q || 'Custom tour')} className="btn-primary mt-6">Request a custom tour</Link>
            </div>
          )}

          <p className="mt-8 text-xs leading-relaxed text-charcoal/55">
            Listed prices are as published by Travenso. Price basis, travel dates, inclusions and availability are confirmed with you at enquiry.
          </p>
        </div>
      </section>

      <section className="section bg-soft" aria-labelledby="custom-heading">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <SectionHeading
            align="left"
            eyebrow="International & custom trips"
            id="custom-heading" title="Dreaming of somewhere further?"
            text="We plan tailor-made international holidays, honeymoons, group and educational tours. Pick a destination to start your enquiry."
          />
          <Reveal className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {DESTINATIONS.map((d) => (
              <Link key={d.name} to={paths.contactFor(d.name)} className="group card flex items-center justify-between gap-2 p-4 font-semibold text-navy transition hover:-translate-y-0.5 hover:ring-gold">
                <span className="flex items-center gap-2"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-dark"><MapPin className="h-4 w-4" aria-hidden="true" /></span>{d.name}</span>
                <ArrowRight className="h-4 w-4 opacity-40 transition group-hover:translate-x-1 group-hover:opacity-100" aria-hidden="true" />
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand video={VIDEOS.tajMahal} title="Can’t find the perfect package?" text="Share your idea and our team will design an itinerary around your dates, budget and travel style." cta="Request a Custom Tour" enquiry={{ productName: 'Custom tour', category: 'Tour package', variant: 'tour', title: 'Request a custom tour' }} />
    </>
  );
}