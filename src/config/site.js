/** Site-wide settings. SITE_URL comes from VITE_SITE_URL (see .env.example). */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://travensotravel.com').replace(/\/$/, '');
export const ENQUIRY_ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT || '';
/** Sub-folder the site is served from ('' on a custom domain, '/travenso-travel-website' on GitHub Pages). */
export const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, '');
export const asset = (p) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;
export const ASSISTANT_API_URL = import.meta.env.VITE_ASSISTANT_API_URL || '';

/** Show the package prices that are published on the current website. */
/** Prices are customised per traveller — no listed prices anywhere on the site. */
export const SHOW_LISTED_PRICES = false;

export const DEFAULT_OG_IMAGE = '/images/og-default.jpg';

/**
 * All internal URLs end with a trailing slash so they match the static
 * files written by the prerender step (e.g. /tours/index.html) and the
 * URL style already indexed for travensotravel.com.
 */
export const paths = {
  home: '/',
  about: '/about-us/',
  tours: '/tours/',
  tour: (slug) => `/tours/${slug}/`,
  visa: '/visa/',
  visaCountry: (slug) => `/visa/${slug}/`,
  services: '/our-services/',
  service: (slug) => `/our-services/${slug}/`,
  blog: '/blog/',
  post: (slug) => `/blog/${slug}/`,
  contact: '/contact/',
  careers: '/careers/',
  privacy: '/privacy-policy/',
  terms: '/terms-and-conditions/',
  contactFor: (topic) => `/contact/?enquiry=${encodeURIComponent(topic)}`,
};

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

export const NAV_LINKS = [
  { label: 'Home', to: paths.home },
  { label: 'Tours', to: paths.tours },
  { label: 'Visa', to: paths.visa },
  { label: 'About Us', to: paths.about },
  { label: 'Services', to: paths.services },
  { label: 'Blog', to: paths.blog },
  { label: 'Careers', to: paths.careers },
  { label: 'Contact Us', to: paths.contact },
];