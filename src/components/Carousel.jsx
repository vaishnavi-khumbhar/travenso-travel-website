import { Children, useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Lightweight, dependency-free carousel (CSS scroll-snap + arrow buttons + dots).
 * Touch/trackpad swipe works natively; no layout shift; works without JS.
 */
export default function Carousel({ children, label, itemClass = 'w-[85%] sm:w-[48%] lg:w-[31.5%]', dark = false, autoplay = 0 }) {
  const ref = useRef(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const count = Children.count(children);

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const p = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    setPages(p);
    setPage(Math.min(p - 1, Math.round(el.scrollLeft / el.clientWidth)));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure, count]);

  const go = (dir) => {
    const el = ref.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' });
    else if (dir < 0 && el.scrollLeft <= 8) el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    else el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!autoplay) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let paused = false;
    const el = ref.current;
    const stop = () => (paused = true);
    const start = () => (paused = false);
    el?.addEventListener('pointerenter', stop);
    el?.addEventListener('pointerleave', start);
    el?.addEventListener('focusin', stop);
    const t = setInterval(() => !paused && !document.hidden && go(1), autoplay);
    return () => {
      clearInterval(t);
      el?.removeEventListener('pointerenter', stop);
      el?.removeEventListener('pointerleave', start);
      el?.removeEventListener('focusin', stop);
    };
  }, [autoplay]);

  const btn = `flex h-12 w-12 items-center justify-center rounded-full shadow-card transition hover:scale-110 ${
    dark ? 'bg-white text-navy hover:bg-gold hover:text-white' : 'bg-navy text-white hover:bg-gold hover:text-white'
  }`;

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={ref}
        onScroll={measure}
        className="scrollbar-none -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-6 pt-2 sm:-mx-0 sm:px-0"
        tabIndex={0}
      >
        {Children.map(children, (child, i) => (
          <div className={`shrink-0 snap-start ${itemClass}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${count}`}>
            {child}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(-1)} className={btn} aria-label="Previous">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-1.5" aria-hidden="true">
          {Array.from({ length: pages }).map((_, i) => (
            <span key={i} className={`h-2 rounded-full transition-all duration-300 ${i === page ? `w-8 ${dark ? 'bg-white' : 'bg-navy'}` : `w-2 ${dark ? 'bg-white/40' : 'bg-navy/20'}`}`} />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} className={btn} aria-label="Next">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}