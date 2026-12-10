import { Children } from 'react';
import { asset } from '../config/site';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ICONS } from './icons';
import { WordReveal } from './motion';
import { srcSetFor, unsplash } from '../utils/images';

/** Render a Lucide icon by name (data files store icon names as strings). */
export function Icon({ name, ...props }) {
  const Cmp = ICONS[name] || ICONS.Sparkles;
  return <Cmp aria-hidden="true" {...props} />;
}

/**
 * Scroll-reveal for photos: a soft curtain (clip-path) + fade as the image enters the viewport,
 * then a slow zoom on hover (CSS `.img-anim`, clipped to the image's own frame).
 * Spread onto any <m.img>. Only clip-path and opacity animate, so CSS hover scale never conflicts.
 */
export const imgReveal = {
  initial: { opacity: 0, clipPath: 'inset(14% 10% 14% 10%)' },
  whileInView: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' },
  viewport: { once: true, margin: '0px 0px -60px 0px' },
  transition: { duration: 1.25, ease: [0.76, 0, 0.24, 1] },
};

/**
 * Responsive, CLS-safe image. Width/height give the browser an aspect ratio
 * before load; `priority` is used for the LCP image only (shown immediately, no reveal).
 * Every other photo on the site animates in on scroll and zooms gently on hover.
 */
/** ratio (height ÷ width) asks the CDN for a pre-cropped image, so tall or square frames stay sharp. */
export function Img({ id, alt, sizes = '100vw', className = '', width = 1600, height = 1067, priority = false, maxW = 1920, q = 82, ratio, animate = true }) {
  const w0 = Math.min(1280, maxW);
  const props = {
    src: unsplash(id, w0, q, ratio ? Math.round(w0 * ratio) : undefined),
    srcSet: srcSetFor(id, maxW, q, ratio),
    sizes,
    alt,
    width,
    height,
    loading: priority ? 'eager' : 'lazy',
    decoding: priority ? 'sync' : 'async',
    fetchpriority: priority ? 'high' : undefined,
  };
  if (priority || !animate) return <img {...props} className={className} />;
  return <m.img {...props} {...imgReveal} className={`img-anim ${className}`} />;
}

const ease = [0.22, 1, 0.36, 1];

const OFFSETS = {
  up: { y: 60 },
  down: { y: -60 },
  left: { x: -80 },
  right: { x: 80 },
  zoom: { scale: 0.88 },
  none: {},
};

/**
 * Scroll reveal (fade + slide/zoom). `from`: up | down | left | right | zoom.
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user">.
 */
export function Reveal({ children, delay = 0, from = 'up', className = '', as = 'div', ...rest }) {
  const Cmp = m[as] || m.div;
  const off = OFFSETS[from] || OFFSETS.up;
  return (
    <Cmp
      className={className}
      initial={{ opacity: 0, filter: 'blur(6px)', ...off }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -70px 0px' }}
      transition={{ duration: 1, delay, ease }}
      {...rest}
    >
      {children}
    </Cmp>
  );
}

/** Slim editorial rule with a small node — replaces the old brush stroke (name kept for existing imports). */
export function Brush({ className = 'h-3 w-40', color = '#102343' }) {
  return (
    <svg viewBox="0 0 220 12" preserveAspectRatio="none" className={className} aria-hidden="true">
      <line x1="0" y1="6" x2="196" y2="6" stroke={color} strokeWidth="1.2" vectorEffect="non-scaling-stroke" opacity="0.55" />
      <circle cx="208" cy="6" r="4" fill="none" stroke={color} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
export const staggerChild = {
  hidden: { opacity: 0, y: 40, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
};

export function Stagger({ children, className = '', as = 'div' }) {
  const Cmp = m[as] || m.div;
  return (
    <Cmp className={className} variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -60px 0px' }}>
      {children}
    </Cmp>
  );
}
export function StaggerItem({ children, className = '', as = 'div' }) {
  const Cmp = m[as] || m.div;
  return (
    <Cmp className={className} variants={staggerChild}>
      {children}
    </Cmp>
  );
}

export function SectionHeading({ eyebrow, title, text, align = 'center', as: H = 'h2', className = '', light = false, id }) {
  const center = align === 'center';
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <Reveal>
          <span className={`eyebrow ${center ? 'justify-center' : ''} ${light ? '!text-white/80' : ''}`}>{eyebrow}</span>
        </Reveal>
      )}
      <H id={id} className={`heading-lg mt-4 text-balance ${light ? '!text-white' : ''}`}>
        {typeof title === 'string' ? <WordReveal text={title} inView /> : title}
      </H>
      {text && (
        <Reveal delay={0.15}>
          <p className={`lead mt-5 ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'} ${light ? '!text-white/80' : ''}`}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}

export function ArrowLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-navy-500 ${className}`}>
      {children}
      <ICONS.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

export function Badge({ children, tone = 'gold', className = '' }) {
  const tones = {
    gold: 'bg-gold-light text-navy',
    navy: 'bg-navy text-white',
    glass: 'bg-white/85 text-navy backdrop-blur',
    soft: 'bg-soft text-navy/80',
  };
  return <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]} ${className}`}>{children}</span>;
}

/** Inline brand icons (Lucide no longer ships brand logos). */
export function SocialIcon({ name, className = 'h-4 w-4' }) {
  const paths = {
    facebook: 'M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z',
    instagram:
      'M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM21 8.1c-.1-1.5-.4-2.8-1.5-3.9S17.1 2.8 15.6 2.7C14.1 2.6 9.9 2.6 8.4 2.7 6.9 2.8 5.6 3.1 4.5 4.2S3 6.6 3 8.1c-.1 1.5-.1 5.7 0 7.2.1 1.5.4 2.8 1.5 3.9s2.4 1.4 3.9 1.5c1.5.1 5.7.1 7.2 0 1.5-.1 2.8-.4 3.9-1.5s1.4-2.4 1.5-3.9c.1-1.5.1-5.7 0-7.2zm-2 9.2a3 3 0 0 1-1.7 1.7c-1.2.5-3.9.4-5.3.4s-4.1.1-5.3-.4A3 3 0 0 1 5 17.3c-.5-1.2-.4-3.9-.4-5.3s-.1-4.1.4-5.3A3 3 0 0 1 6.7 5c1.2-.5 3.9-.4 5.3-.4s4.1-.1 5.3.4A3 3 0 0 1 19 6.7c.5 1.2.4 3.9.4 5.3s.1 4.1-.4 5.3z',
    linkedin: 'M6.9 8.9H3.6V20h3.3V8.9zM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.6c0-3-1.6-4.9-4.2-4.9-1.5 0-2.6.8-3 1.6V8.9H10V20h3.3v-5.6c0-1.5.6-2.6 2-2.6 1.3 0 1.8 1 1.8 2.6V20h3.3v-6.4z',
    x: 'M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z',
    google:
      'M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z',
    whatsapp:
      'M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.8.6-.1 1.8-.7 2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.8 9.8 0 1 1 8.3 4.6zm0-21.6a11.8 11.8 0 0 0-10.2 17.7L.1 24l6.3-1.7A11.8 11.8 0 1 0 12 .2z',
  };
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

export function Logo({ className = 'h-11 w-auto', eager = true }) {
  return (
    <picture>
      <source srcSet={asset('/images/travenso-logo.webp')} type="image/webp" />
      <img
        src={asset('/images/travenso-logo.png')}
        alt="Travenso Travel"
        width="404"
        height="156"
        className={className}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  );
}

/**
 * Grid whose items animate in one by one AS YOU SCROLL to them
 * (each item has its own in-view trigger, so long lists animate row by row).
 */
export function RevealGrid({ children, className = '', cols = 3, as = 'div' }) {
  const Tag = as;
  let i = -1;
  return (
    <Tag className={className}>
      {Children.map(children, (child) => {
        if (!child) return child;
        i += 1;
        return (
          <m.div
            key={child.key ?? i}
            className="h-full min-w-0"
            initial={{ opacity: 0, y: 46, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -40px 0px' }}
            transition={{ duration: 0.7, delay: (i % cols) * 0.1, ease }}
          >
            {child}
          </m.div>
        );
      })}
    </Tag>
  );
}