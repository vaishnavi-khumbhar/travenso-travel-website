import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { m, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, House, ArrowRight } from 'lucide-react';
import { Img, Reveal } from './ui';
import { VideoBackground, WordReveal, Magnetic } from './motion';
import { VIDEOS } from '../config/media';
import { useEnquiry } from './EnquiryModal';

/** Visible breadcrumb trail. Pair with breadcrumbSchema() for structured data. */
export function Breadcrumbs({ items, light = false }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1.5 text-xs font-medium sm:text-sm ${light ? 'text-white/80' : 'text-charcoal/60'}`}>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.to} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
              {last ? (
                <span aria-current="page" className={light ? 'text-white' : 'text-navy'}>
                  {it.label}
                </span>
              ) : (
                <Link to={it.to} className={`inline-flex items-center gap-1 transition ${light ? 'hover:text-white' : 'hover:text-navy'}`}>
                  {i === 0 && <House className="h-3.5 w-3.5" aria-hidden="true" />}
                  {it.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Inner-page hero — full-bleed cinematic photo (or Pexels video), deep navy overlay,
 * serif headline revealed word by word, breadcrumb pill. `video` takes one clip or a playlist.
 */
export function PageHero({ title, subtitle, image, imageAlt, crumbs, eyebrow, children, tall = false, video }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const clips = video ? (Array.isArray(video) ? video : [video]) : null;
  return (
    <section ref={ref} className={`relative isolate flex items-end overflow-hidden bg-navy-900 ${tall ? 'min-h-[640px] sm:min-h-[720px]' : 'min-h-[560px] sm:min-h-[620px]'}`}>
      <m.div style={{ y }} className="absolute inset-0 -z-10">
        <Img id={image} alt={imageAlt} priority sizes="100vw" className="h-full w-full animate-kenburns object-cover" />
        {clips && <VideoBackground clips={clips} overlay="none" />}
      </m.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/70 via-navy-900/40 to-navy-950/90" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_80%,rgba(8,20,39,0.55),transparent_60%)]" aria-hidden="true" />
      <m.div style={{ opacity: fade }} className="container-site relative pb-16 pt-44 sm:pb-20 sm:pt-48">
        <div className="max-w-4xl">
          {eyebrow && (
            <m.span initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="eyebrow !text-white/80">
              {eyebrow}
            </m.span>
          )}
          <h1 className="mt-4 font-display text-[2.2rem] font-medium leading-[1.02] tracking-[-0.015em] !text-white text-balance sm:text-[2.95rem] lg:text-[3.7rem]">
            {typeof title === 'string' ? <WordReveal text={title} delay={0.15} /> : title}
          </h1>
          {subtitle && (
            <m.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {subtitle}
            </m.p>
          )}
          {children && (
            <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65 }} className="mt-8 flex flex-wrap items-center gap-3">
              {children}
            </m.div>
          )}
        </div>
        {crumbs && (
          <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-12 flex items-center justify-between gap-6 border-t border-white/15 pt-6">
            <Breadcrumbs items={crumbs} light />
            <span className="hidden items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-white/60 sm:flex" aria-hidden="true">
              Scroll
              <span className="relative block h-8 w-px overflow-hidden bg-white/20"><span className="absolute inset-x-0 top-0 h-1/2 animate-scrollcue bg-white" /></span>
            </span>
          </m.div>
        )}
      </m.div>
    </section>
  );
}

/** Final CTA band used at the bottom of most pages — cinematic video, opens the enquiry popup. */
export function CtaBand({
  title = 'Your Next Great Journey Starts Here.',
  text = 'Let Travenso turn your travel dreams into seamless, unforgettable experiences.',
  cta = 'Plan Your Trip',
  enquiry = { productName: 'Trip planning enquiry', category: 'Plan your trip', title: 'Plan your trip' },
  video = VIDEOS.flightSunset,
}) {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-28 text-center sm:py-36">
      <VideoBackground clips={[video]} overlay="deep" />
      <div className="container-site relative">
        <Reveal>
          <span className="eyebrow justify-center !text-white/75">Start planning</span>
        </Reveal>
        <h2 className="mx-auto mt-5 max-w-4xl font-display text-[2.15rem] font-medium leading-[1.04] !text-white text-balance sm:text-[2.95rem] lg:text-[3.45rem]">
          <WordReveal text={title} inView />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/80 sm:text-lg">{text}</p>
        </Reveal>
        <Reveal delay={0.35} className="mt-10 flex justify-center">
          <Magnetic>
            <button type="button" onClick={() => openEnquiry(enquiry)} className="btn-white group !min-h-[56px] !px-9 text-[15px]" aria-haspopup="dialog">
              {cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}

export function Pill({ active, children, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`min-h-[42px] whitespace-nowrap rounded-full px-5 text-sm font-medium transition ${
        active ? 'bg-navy text-white shadow-gold' : 'bg-white text-navy/70 ring-1 ring-navy/15 hover:ring-navy/50 hover:text-navy'
      }`}
      {...props}
    >
      {children}
    </button>
  );
}