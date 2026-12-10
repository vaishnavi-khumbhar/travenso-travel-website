import { SocialIcon } from './ui';
import { SOCIAL_LINKS } from '../config/business';

/**
 * Brand-coloured social buttons, driven by SOCIAL_LINKS in src/config/business.js.
 * Used in the top bar and the footer, so both always show the same networks.
 * A network with an empty URL is hidden automatically.
 */
const NETWORKS = {
  facebook: { label: 'Facebook', cls: 'bg-white/10' },
  instagram: { label: 'Instagram', cls: 'bg-white/10' },
  linkedin: { label: 'LinkedIn', cls: 'bg-white/10' },
  x: { label: 'X', cls: 'bg-white/10' },
  google: { label: 'Google', cls: 'bg-white/10' },
};

export const activeSocials = () =>
  Object.entries(SOCIAL_LINKS)
    .filter(([key, url]) => url && NETWORKS[key])
    .map(([key, url]) => ({ key, url, ...NETWORKS[key] }));

/** size="sm": compact pills with labels (top bar). size="lg": round icon buttons with labels on wider screens (footer). */
export default function SocialLinks({ size = 'sm', className = '', extra = [] }) {
  const items = [...extra, ...activeSocials()];
  if (!items.length) return null;

  // Small monochrome icons (top bar).
  if (size === 'mini') {
    return (
      <ul className={`flex items-center gap-1.5 ${className}`}>
        {items.map((s) => (
          <li key={s.key}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`Follow Travenso Travel on ${s.label}`} title={s.label}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-navy shadow-sm transition hover:-translate-y-0.5 hover:bg-gold-light">
              <SocialIcon name={s.key} className="h-3.5 w-3.5" />
            </a>
          </li>
        ))}
      </ul>
    );
  }

  // Round icon-only buttons with a hover tooltip (used in the footer).
  if (size === 'icon') {
    return (
      <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
        {items.map((s) => (
          <li key={s.key}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.key === 'whatsapp' ? 'Chat with Travenso Travel on WhatsApp' : `Follow Travenso Travel on ${s.label}`}
              className={`${s.cls} group relative flex h-12 w-12 items-center justify-center rounded-full text-white ring-1 ring-white/20 transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-navy`}
            >
              <SocialIcon name={s.key} className="h-5 w-5 transition duration-500 group-hover:rotate-[360deg]" />
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-navy opacity-0 shadow-card transition duration-300 group-hover:-top-10 group-hover:opacity-100">
                {s.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    );
  }
  const sm = size === 'sm';
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {items.map((s) => (
        <li key={s.key}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow Travenso Travel on ${s.label}`}
            className={`${s.cls} group relative flex items-center gap-1.5 overflow-hidden rounded-full font-semibold text-white shadow-[0_4px_12px_-4px_rgba(16,35,67,0.45)] ring-2 ring-white/70 transition duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-lg hover:brightness-110 ${
              sm ? 'h-8 pl-1 pr-3.5 text-[13px]' : 'h-10 pl-1.5 pr-4 text-sm'
            }`}
          >
            <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-all duration-700 group-hover:left-full" aria-hidden="true" />
            <span className={`relative flex items-center justify-center rounded-full bg-white/20 transition duration-300 group-hover:rotate-[360deg] group-hover:bg-white/30 ${sm ? 'h-6 w-6' : 'h-7 w-7'}`}>
              <SocialIcon name={s.key} className={sm ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
            </span>
            <span className="relative">{s.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}