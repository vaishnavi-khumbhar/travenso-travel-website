import { useEffect, useId, useRef, useState } from 'react';
import { m, useInView, animate, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';

export const ease = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------ */
/*  Motion preferences                                                 */
/* ------------------------------------------------------------------ */

/** true when the visitor asked for reduced motion or a lighter page (data saver / slow 2G). */
export function useLitePreference() {
  const [lite, setLite] = useState(true); // SSR + first paint: poster only
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const c = navigator.connection;
    const slow = c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''));
    setLite(Boolean(reduce || slow));
  }, []);
  return lite;
}

function useIsMobile(query = '(max-width: 767px)') {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, [query]);
  return mobile;
}

/* ------------------------------------------------------------------ */
/*  Cinematic video background                                         */
/* ------------------------------------------------------------------ */

/**
 * Full-bleed background video with:
 *  - instant poster image (also the only thing shown for reduced motion / data saver)
 *  - lazy start: the <video> is only created when the section scrolls near the viewport
 *  - pause when off-screen (saves battery and bandwidth)
 *  - optional playlist with cross-fades (`clipSeconds` caps how long each clip plays)
 *  - separate portrait playlist for phones (`mobileClips`)
 *
 * clips: [{ src, poster, label }]
 */
const srcList = (c) => (Array.isArray(c.src) ? c.src : [c.src]);
const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/**
 * Raw HTML for the first hero clip, so the <video> is already in the prerendered page and the
 * browser starts downloading it while the HTML is still parsing — before any JavaScript runs.
 * Written as an HTML string because React does not print the `muted` attribute on the server,
 * and browsers only autoplay muted videos.
 * Phones pick the portrait file through <source media>, desktops the landscape file.
 */
function heroVideoHtml(desk, mob) {
  const sources = [
    ...(mob ? srcList(mob).map((s) => `<source src="${esc(s)}" type="video/mp4" media="(max-width: 767px)">`) : []),
    ...srcList(desk).map((s) => `<source src="${esc(s)}" type="video/mp4">`),
  ].join('');
  return `<video class="absolute inset-0 h-full w-full object-cover" style="opacity:0;transition:opacity 1s ease-out" muted autoplay playsinline preload="auto" disablepictureinpicture>${sources}</video>`;
}

export function VideoBackground({ clips, mobileClips, clipSeconds = 9, className = '', overlay = 'navy', priority = false, children }) {
  const wrap = useRef(null);
  const heroBox = useRef(null);
  const lite = useLitePreference();
  const mobile = useIsMobile();
  const list = mobile && mobileClips?.length ? mobileClips : clips;
  const near = useInView(wrap, { margin: '250px 0px 250px 0px' });
  const [armed, setArmed] = useState(false);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState({});
  const vids = useRef([]);
  // the first hero clip is rendered as static HTML; keep that markup identical on every render
  const [heroHtml] = useState(() => (priority ? heroVideoHtml(clips[0], mobileClips?.[0]) : ''));

  useEffect(() => { if (near && !lite) setArmed(true); }, [near, lite]);

  const next = () => {
    if (list.length < 2) return;
    setActive((a) => {
      const n = (a + 1) % list.length;
      const v = vids.current[n];
      if (v) { try { v.currentTime = 0; } catch { /* not loaded yet */ } }
      return n;
    });
  };
  const nextRef = useRef(next);
  nextRef.current = next;
  const activeRef = useRef(active);
  activeRef.current = active;

  // wire up the prerendered hero <video> (it may already be playing before React hydrates)
  useEffect(() => {
    if (!priority || !heroBox.current) return undefined;
    const v = heroBox.current.querySelector('video');
    if (!v) return undefined;
    vids.current[0] = v;
    v.muted = true;
    const markReady = () => setReady((r) => (r[0] ? r : { ...r, 0: true }));
    const onTime = () => {
      if (activeRef.current !== 0 || list.length < 2) return;
      const limit = Math.min(clipSeconds, (v.duration || clipSeconds) - 0.8);
      if (v.currentTime >= limit) nextRef.current();
    };
    const onEnded = () => { if (activeRef.current === 0) nextRef.current(); };
    if (v.readyState >= 3) markReady();
    v.addEventListener('canplay', markReady);
    v.addEventListener('playing', markReady);
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('ended', onEnded);
    v.loop = list.length < 2;
    return () => {
      v.removeEventListener('canplay', markReady);
      v.removeEventListener('playing', markReady);
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('ended', onEnded);
    };
  }, [priority, list.length, clipSeconds]);

  // show/hide the prerendered hero video
  useEffect(() => {
    const v = priority && vids.current[0];
    if (!v) return;
    v.style.opacity = active === 0 && ready[0] && !lite ? '1' : '0';
  }, [priority, active, ready, lite]);

  // play the active clip while on screen, pause the rest (and everything for reduced motion / data saver)
  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && near && !lite) {
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [active, near, armed, list, lite]);

  const onTime = (i) => (e) => {
    if (i !== active || list.length < 2) return;
    const v = e.currentTarget;
    const limit = Math.min(clipSeconds, (v.duration || clipSeconds) - 0.8);
    if (v.currentTime >= limit) next();
  };

  const overlays = {
    navy: 'bg-gradient-to-b from-navy-950/55 via-navy-900/30 to-navy-950/70',
    deep: 'bg-gradient-to-b from-navy-950/75 via-navy-900/55 to-navy-950/85',
    light: 'bg-gradient-to-b from-white/10 via-transparent to-navy-950/50',
    none: '',
  };

  return (
    <div ref={wrap} className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* posters — the active one stays visible until its video has frames */}
      {list.map((c, i) => c.poster && (i === active || i === (active + 1) % list.length) && (
        <img
          key={`p-${c.poster}`}
          src={c.poster}
          alt=""
          loading={priority && i === 0 ? 'eager' : 'lazy'}
          fetchpriority={priority && i === 0 ? 'high' : undefined}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ${i === active ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      {priority && <div ref={heroBox} className="absolute inset-0" dangerouslySetInnerHTML={{ __html: heroHtml }} />}
      {armed &&
        list.map((c, i) => (priority && i === 0 ? null : (
          <video
            key={srcList(c)[0]}
            ref={(el) => { vids.current[i] = el; }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-out ${i === active && ready[i] ? 'opacity-100' : 'opacity-0'}`}
            muted
            playsInline
            loop={list.length < 2}
            autoPlay={i === 0}
            preload={i === active || i === (active + 1) % list.length ? 'auto' : 'none'}
            poster={c.poster || undefined}
            onCanPlay={() => setReady((r) => (r[i] ? r : { ...r, [i]: true }))}
            onTimeUpdate={onTime(i)}
            onEnded={i === active ? next : undefined}
            disablePictureInPicture
          >
            {srcList(c).map((s) => <source key={s} src={s} type="video/mp4" />)}
          </video>
        )))}
      {overlay !== 'none' && <div className={`absolute inset-0 ${overlays[overlay] || overlay}`} />}
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Text                                                               */
/* ------------------------------------------------------------------ */

/** Word-by-word masked reveal. Renders real text (SEO/a11y safe). */
export function WordReveal({ text, as: Tag = 'span', className = '', delay = 0, stagger = 0.06, inView = false, wordClass = '' }) {
  const words = String(text).split(' ');
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -60px 0px' } }
    : { initial: 'hidden', animate: 'show' };
  const MTag = m[Tag] || m.span;
  return (
    <MTag className={className} {...trigger} variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}>
      {words.map((w, k) => (
        <span key={`${w}-${k}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <m.span
            className={`inline-block will-change-transform ${wordClass}`}
            variants={{ hidden: { y: '110%', rotate: 3 }, show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease } } }}
          >
            {w}
            {k < words.length - 1 ? ' ' : ''}
          </m.span>
        </span>
      ))}
    </MTag>
  );
}

/* ------------------------------------------------------------------ */
/*  Images                                                             */
/* ------------------------------------------------------------------ */

/** Wraps an image (or anything) in a curtain-style clip-path reveal on scroll. */
export function MaskReveal({ children, className = '', from = 'bottom', delay = 0 }) {
  const clips = {
    bottom: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'],
    left: ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)'],
    right: ['inset(0% 0% 0% 100%)', 'inset(0% 0% 0% 0%)'],
    center: ['inset(18% 18% 18% 18% round 2rem)', 'inset(0% 0% 0% 0% round 0rem)'],
  };
  const [a, b] = clips[from] || clips.bottom;
  return (
    <m.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: a }}
      whileInView={{ clipPath: b }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 1.3, delay, ease: [0.76, 0, 0.24, 1] }}
    >
      <m.div
        className="h-full w-full"
        initial={{ scale: 1.25 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        transition={{ duration: 1.6, delay, ease }}
      >
        {children}
      </m.div>
    </m.div>
  );
}

/** Moves its child vertically as the section scrolls past (subtle parallax). */
export function Parallax({ children, className = '', speed = 0.15, scale = 1 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-speed * 100}%`, `${speed * 100}%`]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <m.div style={{ y, scale }} className="h-full w-full will-change-transform">
        {children}
      </m.div>
    </div>
  );
}

/** Translates an element on scroll without clipping it (for floating decorative cards). */
export function ScrollFloat({ children, className = '', distance = 80 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <m.div ref={ref} style={{ y }} className={className}>
      {children}
    </m.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Interaction                                                        */
/* ------------------------------------------------------------------ */

/** Magnetic hover: the element leans toward the pointer (desktop pointers only). */
export function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });
  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <m.div ref={ref} style={{ x: sx, y: sy }} onPointerMove={onMove} onPointerLeave={reset} className={`inline-flex ${className}`}>
      {children}
    </m.div>
  );
}

/** Animated number that counts up once when scrolled into view. */
export function CountUp({ to, suffix = '', className = '', duration = 2.2, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' });
  const [val, setVal] = useState(to);
  useEffect(() => {
    if (!inView) return undefined;
    const c = animate(0, to, { duration, delay, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, duration, delay]);
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {val}
      {suffix}
    </span>
  );
}

/** Thin animated route line with a small plane — decorative. */
export function FlightPath({ className = '', light = false }) {
  const uid = `fp${useId().replace(/:/g, '')}`;
  const stroke = light ? 'rgba(255,255,255,0.55)' : 'rgba(16,35,67,0.35)';
  const fill = light ? '#fff' : '#102343';
  return (
    <svg className={className} viewBox="0 0 400 120" fill="none" aria-hidden="true">
      <path id={uid} d="M6 108 C 90 20, 210 130, 394 14" stroke={stroke} strokeWidth="1.5" strokeDasharray="4 8" className="animate-dash" />
      <circle cx="6" cy="108" r="4" fill={fill} />
      <circle cx="394" cy="14" r="4" fill={fill} />
      <g>
        <path d="M-10 0 L10 0 M2 -7 L10 0 L2 7 M-7 -5 L-3 0 L-7 5" stroke={fill} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
          <mpath href={`#${uid}`} />
        </animateMotion>
      </g>
    </svg>
  );
}