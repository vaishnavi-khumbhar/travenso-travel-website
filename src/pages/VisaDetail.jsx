import { Link, useParams } from 'react-router-dom';
import { CircleCheck, Info, ArrowRight, Globe, Stamp, Clock, BadgeIndianRupee, Mail } from 'lucide-react';
import Seo from '../components/Seo';
import { VIDEOS } from '../config/media';
import { PageHero, CtaBand } from '../components/PageParts';
import { VisaCard, Flag } from '../components/Cards';
import EnquiryForm from '../components/EnquiryForm';
import { EnquiryButton } from '../components/EnquiryModal';
import { Reveal, RevealGrid } from '../components/ui';
import NotFound from './NotFound';
import { getVisa, visas, VISA_SUPPORT_STEPS, VISA_COMMON_DOCS, VISA_FAQS, VISA_HERO_IMAGE } from '../data/visas';
import { getService } from '../data/services';
import { posts } from '../data/blog';
import { paths } from '../config/site';
import { unsplash } from '../utils/images';
import { breadcrumbSchema, serviceSchema, faqSchema } from '../utils/schema';

export default function VisaDetail() {
  const { slug } = useParams();
  const visa = getVisa(slug);
  if (!visa) return <NotFound />;

  const path = paths.visaCountry(visa.slug);
  const name = `${visa.country} Visa`;
  const crumbs = [
    { label: 'Home', to: paths.home },
    { label: 'Visa', to: paths.visa },
    { label: name, to: path },
  ];
  const related = visas.filter((v) => v.region === visa.region && v.slug !== visa.slug).slice(0, 4);
  const addOns = ['travel-insurance', 'foreign-exchange', 'flight-booking'].map(getService);
  const guides = posts.filter((p) => p.related?.visa === visa.slug || (p.category === 'Visa Guides' && !p.related?.visa)).slice(0, 2);
  const faqs = VISA_FAQS.map((f) => ({ ...f, q: f.q.replace('visa approval', `${visa.country} visa approval`) }));

  const facts = [
    { icon: Globe, label: 'Region', value: visa.region },
    { icon: Stamp, label: 'Service', value: visa.visaType },
    { icon: Clock, label: 'Processing time', value: 'Confirmed at enquiry' },
    { icon: BadgeIndianRupee, label: 'Fees', value: 'Quoted at enquiry' },
  ];

  return (
    <>
      <Seo
        title={visa.iso === 'IN' ? 'India Visa Assistance for Foreign Nationals' : `${visa.country} Visa Assistance for Indians`}
        description={`Get help with your ${visa.country} visa application from Travenso Travel — requirement check, document checklist, form support and submission guidance.`}
        path={path}
        image={unsplash(VISA_HERO_IMAGE, 1200, 70, 630)}
        jsonLd={[
          breadcrumbSchema(crumbs),
          serviceSchema({
            name: `${visa.country} Visa Assistance`,
            description: `Visa documentation and application support for travel to ${visa.country}.`,
            path,
            serviceType: 'Visa assistance',
            areaServed: { '@type': 'Country', name: 'India' },
          }),
          faqSchema(faqs),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow={`${visa.region} · ${visa.visaType}`}
        title={`${visa.country} Visa Assistance`}
        subtitle={visa.note || `Planning a trip to ${visa.country}? We help you understand the current requirements and prepare a complete application.`}
        image={VISA_HERO_IMAGE}
        imageAlt="Open passport with colourful visa stamps"
      >
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <span className="rounded-xl bg-white/90 p-1.5"><Flag iso={visa.iso} country={visa.country} className="h-8 w-12" /></span>
          <EnquiryButton className="btn-cta group" enquiry={{ productName: name, category: 'Visa assistance', variant: 'visa', title: `${visa.country} visa enquiry` }}>
            Send Visa Enquiry <span className="btn-cta-dot"><Mail className="h-4 w-4" /></span>
          </EnquiryButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_420px] lg:gap-14">
          <div>
            {/* quick facts as a passport data page */}
            <Reveal className="relative overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-7">
              <span className="absolute -right-6 -top-6 h-32 w-32 rounded-full border-2 border-dashed border-white/15" aria-hidden="true" />
              <div className="flex items-center gap-4">
                <span className="overflow-hidden rounded-lg ring-2 ring-white/80"><Flag iso={visa.iso} country={visa.country} className="h-9 w-14 !rounded-none" /></span>
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.3em] text-white/55">Visa assistance</p>
                  <p className="text-xl font-semibold tracking-tight">{visa.country}</p>
                </div>
              </div>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-5 sm:grid-cols-4">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/55"><f.icon className="h-3.5 w-3.5" aria-hidden="true" />{f.label}</dt>
                    <dd className="mt-1 text-sm font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="heading-md">How we help with your {visa.country} visa</h2>
              <ol className="mt-6 space-y-4">
                {VISA_SUPPORT_STEPS.map((s, i) => (
                  <li key={s.title} className="relative flex gap-4 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-navy/[0.07]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-semibold text-white">{i + 1}</span>
                    <div>
                      <h3 className="font-semibold">{s.title}</h3>
                      <p className="mt-1 text-[15px] leading-7 text-charcoal/75">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="heading-md">Documents commonly requested</h2>
              <p className="mt-2 text-sm text-charcoal/60">A general guide only — we confirm the exact {visa.country} checklist for your nationality and purpose of travel.</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {VISA_COMMON_DOCS.map((d) => (
                  <li key={d} className="flex items-start gap-3 rounded-2xl border border-navy/5 bg-white p-4 shadow-sm">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                    <span className="text-[15px] text-charcoal/85">{d}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-12 flex gap-3 rounded-3xl bg-gold-light p-6 text-[15px] leading-7 text-charcoal/80">
              <Info className="mt-1 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
              <p>
                Visa rules, fees and processing times are set by the {visa.country} authorities and can change at any time. Approval is never guaranteed — the decision rests solely with the issuing authority.
              </p>
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="heading-md">Frequently asked questions</h2>
              <div className="mt-6 space-y-3">
                {faqs.map((f) => (
                  <details key={f.q} className="group card p-5 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                      {f.q}
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-light text-lg transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 leading-7 text-charcoal/75">{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="heading-md">Complete your travel plan</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {addOns.map((s) => (
                  <Link key={s.slug} to={paths.service(s.slug)} className="card group flex items-center justify-between p-4 text-sm font-semibold text-navy transition hover:ring-gold">
                    {s.title}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                ))}
              </div>
              {guides.length > 0 && (
                <div className="mt-6">
                  <p className="text-sm font-semibold text-charcoal/60">Helpful guides</p>
                  <ul className="mt-2 space-y-1">
                    {guides.map((g) => (
                      <li key={g.slug}>
                        <Link to={paths.post(g.slug)} className="text-sm font-medium text-navy underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-dark">{g.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>
          </div>

          <aside id="enquire" className="scroll-mt-28 lg:sticky lg:top-24 lg:self-start" aria-label={`Enquire about the ${name}`}>
            <EnquiryForm variant="visa" title={`${visa.country} visa enquiry`} subtitle="Visa:" context={{ productName: name, category: 'Visa assistance' }} compact />
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-soft pt-16" aria-labelledby="related-visas">
          <div className="container-site">
            <h2 id="related-visas" className="heading-md">Other visas in {visa.region}</h2>
            <RevealGrid className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" cols={4}>
              {related.map((v) => (
                <VisaCard key={v.slug} visa={v} />
              ))}
            </RevealGrid>
          </div>
        </section>
      )}
      <CtaBand video={VIDEOS.desertDunes} title="Travelling soon?" text="Start your visa enquiry today so there is time to prepare every document properly." cta="Email Our Visa Desk" enquiry={{ productName: name, category: 'Visa assistance', variant: 'visa', title: `${visa.country} visa enquiry`, image: VISA_HERO_IMAGE }} />
    </>
  );
}