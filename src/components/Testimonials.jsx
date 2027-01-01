import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { ChevronLeft, ChevronRight, Volume2, VolumeX, Play, MapPin } from 'lucide-react';
import { SectionHeading } from './ui';
import { TESTIMONIALS } from '../data/company';
import { asset } from '../config/site';

const ease = [0.22, 1, 0.36, 1];
const initial = (name) => name.replace(/^Principal\s+/, '').charAt(0);

/**
 * Real traveller video reviews (shared by Travenso, Dec 2026).
 * Labels only say what the travellers themselves say in the videos.
 */
const VIDEO_REVIEWS = [
  {
    id: 'om-family',
    src: '/videos/testimonials/om-family-mussoorie.mp4',
    poster: '/videos/testimonials/om-family-mussoorie.jpg',
    name: 'Om & family',
    trip: 'Delhi · Haridwar · Mussoorie',
  },
  {
    id: 'couple',
    src: '/videos/testimonials/couple-trip.mp4',
    poster: '/videos/testimonials/couple-trip.jpg',
    name: 'Couple from Hyderabad',
    trip: 'River rafting · Mussoorie',
  },
];

/** One phone-style video card. Plays muted while on screen; tap to hear it. */
function VideoCard({ v, soundOn, onSound, className = '' }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);

  // play only while visible (saves data and battery)
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.play?.().catch(() => {});
        } else {
          el.pause?.();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = !soundOn;
    if (soundOn) {
      el.currentTime = 0;
      el.play?.().catch(() => {});
    }
  }, [soundOn]);

  return (
    <figure className={`group relative aspect-[9/16] overflow-hidden rounded-[1.75rem] bg-navy shadow-[0_40px_70px_-35px_rgba(16,35,67,0.75)] ring-[5px] ring-white ${className}`}>
      <video
        ref={ref}
        className="h-full w-full object-cover"
        src={asset(v.src)}
        poster={asset(v.poster)}
        muted
        loop
        playsInline
        preload="metadata"
        onPlaying={() => setReady(true)}
        aria-label={`Video review by ${v.name}`}
      />
      {!ready && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-navy shadow-xl"><Play className="ml-0.5 h-6 w-6" /></span>
        </span>
      )}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0B1A33]/90 to-transparent" aria-hidden="true" />
      <button
        type="button"
        onClick={onSound}
        className={`absolute bottom-4 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full shadow-lg backdrop-blur-md transition ${soundOn ? 'bg-white text-navy' : 'bg-black/35 text-white ring-1 ring-white/40 hover:bg-white hover:text-navy'}`}
        aria-label={soundOn ? `Mute ${v.name} video` : `Play ${v.name} video with sound`}
        aria-pressed={soundOn}
      >
        {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </button>
      {soundOn && (
        <span className="pointer-events-none absolute left-3 top-3 flex items-end gap-[3px] rounded-full bg-white px-2.5 py-2" aria-hidden="true">
          {[0, 1, 2, 3].map((b) => (
            <m.span key={b} className="w-[3px] rounded-full bg-navy" animate={{ height: [4, 12, 6, 10, 4] }} transition={{ duration: 0.9, repeat: Infinity, delay: b * 0.12 }} />
          ))}
        </span>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 p-4 pr-14 text-white">
        <span className="block font-display text-[1.05rem] leading-tight sm:text-[1.15rem]">{v.name}</span>
        <span className="mt-1 flex items-center gap-1.5 text-[11.5px] text-white/80">
          <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" /> {v.trip}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Testimonials — traveller video reviews beside the written reviews.
 * Written text is exactly as published on travensotravel.com; no ratings are shown.
 */
export default function Testimonials({ className = '' }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(null);
  const n = TESTIMONIALS.length;
  const go = (d) => setI((x) => (x + d + n) % n);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setTimeout(() => go(1), 7000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, paused]);
  const t = TESTIMONIALS[i];
  const toggle = (id) => setSound((s) => (s === id ? null : id));

  return (
    <section className={`section relative isolate overflow-hidden bg-soft ${className}`} aria-labelledby="testimonials-heading">
      {/* soft navy shape behind the videos */}
      <span className="pointer-events-none absolute -left-40 top-1/2 -z-10 hidden h-[34rem] w-[34rem] sm:block -translate-y-1/2 rounded-full bg-navy-50" aria-hidden="true" />
      <span className="pointer-events-none absolute -left-24 top-1/2 -z-10 hidden h-[24rem] w-[24rem] sm:block -translate-y-1/2 rounded-full border-2 border-dashed border-navy/10" aria-hidden="true" />

      <div className="container-site grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* ===== Video reviews ===== */}
        <div className="order-2 min-w-0 lg:order-1">
          {/* desktop: two staggered phone cards */}
          <div className="relative mx-auto hidden max-w-[32rem] grid-cols-2 gap-5 sm:grid">
            {VIDEO_REVIEWS.map((v, k) => (
              <m.div
                key={v.id}
                initial={{ opacity: 0, y: 50, rotate: k ? 4 : -4 }}
                whileInView={{ opacity: 1, y: 0, rotate: k ? 2 : -2 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, delay: k * 0.15, ease }}
                className={k ? 'mt-14' : ''}
              >
                <VideoCard v={v} soundOn={sound === v.id} onSound={() => toggle(v.id)} />
              </m.div>
            ))}
            <m.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-5 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-navy px-4 py-2.5 text-[12.5px] font-semibold text-white shadow-xl"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" /> Tap a video to hear our travellers
            </m.span>
          </div>

          {/* phones: full-width videos, one below the other */}
          <div className="mx-auto flex max-w-[24rem] flex-col gap-6 sm:hidden">
            {VIDEO_REVIEWS.map((v, k) => (
              <m.div
                key={v.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: k * 0.05, ease }}
              >
                <VideoCard v={v} soundOn={sound === v.id} onSound={() => toggle(v.id)} />
              </m.div>
            ))}
            <p className="-mt-2 text-center text-[12.5px] text-charcoal/60">Tap the speaker to hear our travellers</p>
          </div>
        </div>

        {/* ===== Written reviews ===== */}
        <div className="order-1 min-w-0 lg:order-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <SectionHeading align="left" eyebrow="Testimonials" id="testimonials-heading" title="What Our Travellers Say" />
          <div className="relative mt-8 min-h-[16rem] rounded-[1.75rem] bg-white p-7 shadow-soft ring-1 ring-navy/[0.06] sm:min-h-[14rem] sm:p-9" aria-live="polite">
            <span className="pointer-events-none absolute right-6 top-2 font-display text-[6.5rem] leading-none text-navy/[0.07]" aria-hidden="true">“</span>
            <span className="absolute left-7 top-0 h-1 w-12 rounded-b bg-navy sm:left-9" aria-hidden="true" />
            <AnimatePresence mode="wait" initial={false}>
              <m.figure key={t.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.55, ease }} className="relative">
                <blockquote className="break-words font-display text-[1.1rem] leading-[1.45] sm:text-[1.2rem] text-navy lg:text-[1.45rem]">“{t.text}”</blockquote>
                <figcaption className="mt-7 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy font-display text-xl text-white" aria-hidden="true">{initial(t.name)}</span>
                  <span>
                    <span className="block font-semibold text-navy">{t.name}</span>
                    <span className="block text-sm text-charcoal/55">{t.location}</span>
                  </span>
                </figcaption>
              </m.figure>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex min-w-0 items-center gap-3 sm:gap-4">
            <button type="button" onClick={() => go(-1)} className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy shadow-soft ring-1 ring-navy/10 transition hover:bg-navy hover:text-white" aria-label="Previous testimonial">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-soft transition hover:bg-navy-700" aria-label="Next testimonial">
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="relative ml-1 h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-navy/15 sm:hidden" aria-hidden="true">
              <m.span className="absolute inset-y-0 left-0 rounded-full bg-navy" animate={{ width: `${((i + 1) / n) * 100}%` }} transition={{ duration: 0.6, ease }} />
            </span>
            <div className="ml-2 hidden min-w-0 flex-1 flex-wrap items-center gap-2 sm:flex" aria-hidden="true">
              {TESTIMONIALS.map((x, k) => (
                <button
                  key={x.name}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setI(k)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? 'w-10 bg-navy' : 'w-4 bg-navy/20 hover:bg-navy/40'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}