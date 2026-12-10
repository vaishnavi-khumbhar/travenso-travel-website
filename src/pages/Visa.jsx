import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import useClientSearchParams from '../hooks/useClientSearchParams';
import { Search, FileCheck, ClipboardCheck, Send, UserCheck } from 'lucide-react';
import Seo from '../components/Seo';
import { VIDEOS } from '../config/media';
import { PageHero, CtaBand, Pill } from '../components/PageParts';
import { VisaCard } from '../components/Cards';
import { Img, Reveal, SectionHeading, RevealGrid } from '../components/ui';
import { visas, featuredVisas, VISA_REGIONS, VISA_SUPPORT_STEPS, VISA_FAQS, VISA_HERO_IMAGE } from '../data/visas';
import { paths } from '../config/site';
import { breadcrumbSchema, itemListSchema, serviceSchema, faqSchema } from '../utils/schema';
import { unsplash, PHOTOS } from '../utils/images';

const crumbs = [
  { label: 'Home', to: paths.home },
  { label: 'Visa', to: paths.visa },
];
const STEP_ICONS = [UserCheck, ClipboardCheck, FileCheck, Send];

export default function Visa() {
  const [params, setParams] = useClientSearchParams();
  const region = params.get('region') || 'All regions';
  const q = params.get('q') || '';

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
        title="Visa Assistance Services — Country-wise Help"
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
      <PageHero
        crumbs={crumbs}
        video={VIDEOS.airportTerminal}
        eyebrow="Visa assistance"
        title="Visa help for travel, made simple"
        subtitle={`Clear checklists, careful documentation and guided applications for ${visas.length}+ countries.`}
        image={VISA_HERO_IMAGE}
        imageAlt="Open passport with colourful visa stamps"
      >
        <div className="relative mt-8 max-w-xl">
          <label htmlFor="visa-hero-search" className="sr-only">Search a country</label>
          <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/40" aria-hidden="true" />
          <input
            id="visa-hero-search"
            type="search"
            value={q}
            onChange={(e) => update('q', e.target.value)}
            placeholder="Search a country, e.g. Vietnam"
            className="h-14 w-full rounded-full bg-white pl-14 pr-5 text-[15px] text-charcoal shadow-card outline-none ring-4 ring-transparent focus:ring-gold/40"
          />
        </div>
      </PageHero>

      {!q && region === 'All regions' && (
        <section className="section pb-0" aria-labelledby="popular-visas">
          <div className="container-site">
            <SectionHeading align="left" eyebrow="Popular" id="popular-visas" title="Most requested visas" />
            <RevealGrid className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" cols={4}>
              {featuredVisas.map((v) => (
                <div key={v.slug} className="h-full"><VisaCard visa={v} />
                </div>
              ))}
            </RevealGrid>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="all-visas">
        <div className="container-site">
          <h2 id="all-visas" className="heading-md">All visa countries</h2>
          <div className="scrollbar-none -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by region">
            {VISA_REGIONS.map((r) => (
              <Pill key={r} active={region === r} onClick={() => update('region', r)}>
                {r}
              </Pill>
            ))}
          </div>
          <p className="mt-5 text-sm text-charcoal/60" aria-live="polite">
            {list.length} {list.length === 1 ? 'country' : 'countries'}
          </p>
          {list.length ? (
            <RevealGrid className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" cols={4}>
              {list.map((v) => (
                <VisaCard key={v.slug} visa={v} />
              ))}
            </RevealGrid>
          ) : (
            <div className="mt-5 rounded-3xl bg-soft p-10 text-center">
              <p className="text-lg font-semibold text-navy">“{q}” isn’t in our online list yet.</p>
              <p className="mt-2 text-charcoal/70">Ask our visa team — we may still be able to help.</p>
              <Link to={paths.contactFor(`${q} visa`)} className="btn-primary mt-6">Ask about {q || 'a country'}</Link>
            </div>
          )}
        </div>
      </section>

      <section className="section bg-soft" aria-labelledby="visa-process">
        <div className="container-site">
          <SectionHeading eyebrow="How it works" id="visa-process" title="Four simple steps" text="Every visa decision is made by the destination’s authorities. Our job is to help you submit a complete, accurate application." />
          <RevealGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" cols={4}>
            {VISA_SUPPORT_STEPS.map((s, i) => {
              const I = STEP_ICONS[i];
              return (
                <div key={s.title} className="card relative p-7">
                  <span className="absolute right-6 top-6 text-sm font-medium text-gold">Step {i + 1}</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold-soft"><I className="h-5 w-5" aria-hidden="true" /></span>
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-charcoal/70">{s.text}</p>
                </div>
              );
            })}
          </RevealGrid>
        </div>
      </section>

      <section className="section" aria-labelledby="visa-faq">
        <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal from="left" className="lg:sticky lg:top-32">
            <div className="group overflow-hidden rounded-2xl shadow-card">
              <Img id={PHOTOS.passportHands} alt="Traveller holding a passport and boarding documents" sizes="(min-width: 1024px) 480px, 100vw" maxW={1100} width={800} height={900} className="aspect-[4/4.4] w-full object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="mt-6 rounded-2xl bg-soft p-6">
              <p className="font-medium text-navy">Documents checked by specialists</p>
              <p className="mt-1 text-sm leading-6 text-charcoal/70">We review your checklist, forms and supporting papers before submission, so nothing is missed.</p>
            </div>
          </Reveal>
          <div>
          <SectionHeading align="left" eyebrow="FAQs" id="visa-faq" title="Visa questions, answered" />
          <Reveal className="mt-10 space-y-3">
            {VISA_FAQS.map((f) => (
              <details key={f.q} className="group card p-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                  {f.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-light text-lg transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-7 text-charcoal/75">{f.a}</p>
              </details>
            ))}
          </Reveal>
          </div>
        </div>
      </section>

      <CtaBand video={VIDEOS.planeTakeoff} title="Not sure which visa you need?" text="Tell us your destination and travel plans — we’ll confirm the right visa and the documents you need." cta="Ask Our Visa Team" enquiry={{ productName: 'Visa assistance', category: 'Visa assistance', variant: 'visa', title: 'Ask our visa team', image: VISA_HERO_IMAGE }} />
    </>
  );
}