import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeading, Img } from './ui';
import { TESTIMONIALS } from '../data/company';
import { PHOTOS } from '../utils/images';

const ease = [0.22, 1, 0.36, 1];
const initial = (name) => name.replace(/^Principal\s+/, '').charAt(0);

/**
 * Client reviews — one large editorial quote at a time with a progress rail.
 * Text is exactly as published on travensotravel.com; no ratings are shown (none were published).
 */
export default function Testimonials({ className = '' }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.length;
  const go = (d) => setI((x) => (x + d + n) % n);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setTimeout(() => go(1), 7000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, paused]);
  const t = TESTIMONIALS[i];

  return (
    <section className={`section relative overflow-hidden bg-soft ${className}`} aria-labelledby="testimonials-heading">
      <div className="container-site grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative hidden lg:block">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-lift">
            <Img id={PHOTOS.lakesidePier} alt="Travellers watching the sunset from a lakeside pier" ratio={1.25} sizes="480px" maxW={1280} width={800} height={1000} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
            <p className="absolute bottom-8 left-8 right-8 font-display text-[1.65rem] italic leading-tight text-white">“Crafting memories beyond borders.”</p>
          </div>
          <div className="absolute -right-8 -top-8 flex h-32 w-32 animate-spinslow items-center justify-center rounded-full border border-navy/15" aria-hidden="true">
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <defs><path id="tm-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
              <text className="fill-navy text-[9px] uppercase tracking-[0.3em]"><textPath href="#tm-circle">Travenso · Travellers · Stories · </textPath></text>
            </svg>
          </div>
        </div>

        <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <SectionHeading align="left" eyebrow="Testimonials" id="testimonials-heading" title="What Our Travellers Say" />
          <div className="relative mt-10 min-h-[17rem] sm:min-h-[15rem]" aria-live="polite">
            <span className="pointer-events-none absolute -left-2 -top-10 font-display text-[7.4rem] leading-none text-navy/[0.07]" aria-hidden="true">“</span>
            <AnimatePresence mode="wait" initial={false}>
              <m.figure key={t.name} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.6, ease }} className="relative">
                <blockquote className="font-display text-[1.35rem] font-medium leading-[1.3] text-navy sm:text-[1.65rem]">“{t.text}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy font-display text-xl text-white" aria-hidden="true">{initial(t.name)}</span>
                  <span>
                    <span className="block font-semibold text-navy">{t.name}</span>
                    <span className="block text-sm text-charcoal/55">{t.location}</span>
                  </span>
                </figcaption>
              </m.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center gap-5">
            <button type="button" onClick={() => go(-1)} className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy shadow-soft ring-1 ring-navy/10 transition hover:bg-navy hover:text-white" aria-label="Previous testimonial">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-soft transition hover:bg-navy-700" aria-label="Next testimonial">
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="flex flex-1 items-center gap-3">
              <span className="text-sm font-semibold tabular-nums text-navy">{String(i + 1).padStart(2, '0')}</span>
              <span className="relative h-px flex-1 overflow-hidden bg-navy/15">
                <m.span className="absolute inset-y-0 left-0 bg-navy" animate={{ width: `${((i + 1) / n) * 100}%` }} transition={{ duration: 0.6, ease }} />
              </span>
              <span className="text-sm tabular-nums text-charcoal/50">{String(n).padStart(2, '0')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}