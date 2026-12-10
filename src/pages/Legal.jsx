import { Link } from 'react-router-dom';
import { MapPin, Mail, Globe, ShieldCheck, FileText, ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import { PageHero } from '../components/PageParts';
import { Reveal, SocialIcon } from '../components/ui';
import { LEGAL } from '../data/legal';
import { paths } from '../config/site';
import { PHOTOS, unsplash } from '../utils/images';
import { breadcrumbSchema } from '../utils/schema';
import { absoluteUrl } from '../config/site';

/** Privacy Policy and Terms & Conditions — content lives in src/data/legal.js. */
export default function Legal({ type }) {
  const doc = LEGAL[type];
  const other = LEGAL[type === 'privacy' ? 'terms' : 'privacy'];
  const path = `/${doc.slug}/`;
  const crumbs = [
    { label: 'Home', to: paths.home },
    { label: doc.title, to: path },
  ];
  const c = doc.contact;
  const Icon = type === 'privacy' ? ShieldCheck : FileText;

  return (
    <>
      <Seo
        title={doc.seoTitle}
        description={doc.description}
        path={path}
        image={unsplash(PHOTOS.passportPaper, 1200, 70, 630)}
        jsonLd={[
          breadcrumbSchema(crumbs),
          { '@context': 'https://schema.org', '@type': 'WebPage', name: doc.title, url: absoluteUrl(path), description: doc.description },
        ]}
      />
      <PageHero crumbs={crumbs} eyebrow="Legal" title={doc.title} subtitle={doc.intro} image={PHOTOS.passportPaper} imageAlt="Open passport with travel stamps at an airport" />

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[260px_1fr] lg:gap-16">
          {/* Table of contents */}
          <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="On this page">
            <div className="card p-6">
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-flame">
                <Icon className="h-4 w-4" aria-hidden="true" /> On this page
              </p>
              <ol className="mt-4 space-y-2 text-[15px]">
                {doc.sections.map((s, i) => (
                  <li key={s.h}>
                    <a href={`#section-${i + 1}`} className="flex gap-2 text-charcoal/75 transition hover:text-navy">
                      <span className="font-semibold text-gold-deep">{i + 1}.</span> {s.h}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#contact" className="flex gap-2 text-charcoal/75 transition hover:text-navy">
                    <span className="font-semibold text-gold-deep">•</span> Contact Us
                  </a>
                </li>
              </ol>
              <Link to={`/${other.slug}/`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-flame">
                Read our {other.title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>

          <article className="max-w-3xl">
            {doc.sections.map((s, i) => (
              <Reveal key={s.h} as="section" className="scroll-mt-32 border-b border-navy/5 pb-8 pt-2 [&:not(:first-child)]:mt-8" id={`section-${i + 1}`}>
                <h2 className="flex items-baseline gap-3 text-2xl font-semibold">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sunset text-base text-white shadow-gold">{i + 1}</span>
                  {s.h}
                </h2>
                {s.p?.map((t) => (
                  <p key={t} className="mt-4 text-[16.5px] leading-8 text-charcoal/80">{t}</p>
                ))}
                {s.ul && (
                  <ul className="prose-travel">
                    {s.ul.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                )}
              </Reveal>
            ))}

            <Reveal as="section" id="contact" className="mt-10 scroll-mt-32 rounded-[2rem] bg-dusk p-8 text-white shadow-card sm:p-10">
              <h2 className="font-semibold tracking-tight text-[2.15rem] !text-white">Contact Us</h2>
              <p className="mt-2 text-lg font-semibold text-gold-soft">{c.name}</p>
              <ul className="mt-5 space-y-3 text-[16px]">
                <li className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-soft" aria-hidden="true" />{c.address}</li>
                <li className="flex gap-3"><Mail className="mt-1 h-5 w-5 shrink-0 text-gold-soft" aria-hidden="true" /><a href={`mailto:${c.email}`} className="hover:text-gold-soft">{c.email}</a></li>
                <li className="flex gap-3"><SocialIcon name="whatsapp" className="mt-1 h-5 w-5 shrink-0 text-white" /><a href={`https://wa.me/${c.phone.replace(/[^\d]/g, '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp Us: {c.phone}</a></li>
                <li className="flex gap-3"><Globe className="mt-1 h-5 w-5 shrink-0 text-gold-soft" aria-hidden="true" /><a href={`https://${c.website}`} className="hover:text-gold-soft">{c.website}</a></li>
              </ul>
            </Reveal>
          </article>
        </div>
      </section>
    </>
  );
}