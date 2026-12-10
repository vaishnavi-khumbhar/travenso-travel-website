/**
 * ============================================================
 *  CENTRAL BUSINESS CONTACT CONFIGURATION
 * ============================================================
 *  Every phone link, WhatsApp link, email link, enquiry form,
 *  footer, contact page and JSON-LD block on the website reads
 *  from THIS file. Change a value here and it updates everywhere.
 *
 *  Replace the ADD_CLIENT_* placeholders with the client-approved
 *  details before going live. Do not invent contact details.
 *
 *  BUSINESS_PHONE: international format, e.g. "+91 98XXXXXXXX"
 *  WhatsApp uses the same number unless WHATSAPP_NUMBER is set.
 * ============================================================
 */

export const BUSINESS_NAME = 'Travenso Travel';
export const BUSINESS_LEGAL_NAME = 'Travenso Travel LLP';
export const BUSINESS_TAGLINE = 'Smart Travel Made Simple';

export const BUSINESS_PHONE = '+91 91565 41919';
/** Optional second number (shown on Contact page and footer). Leave empty to hide. */
export const BUSINESS_PHONE_2 = '';
export const BUSINESS_EMAIL = 'hello@travensotravel.com';
/** Job applications (HR form with CV upload) are emailed here via FormSubmit.co. */
export const CAREERS_EMAIL = 'hello@travensotravel.com';
/** Optional — leave empty to use BUSINESS_PHONE for WhatsApp. */
export const WHATSAPP_NUMBER = '';

export const BUSINESS_ADDRESS = {
  street: '315C, Amanora Chambers, Magarpatta Road, Hadapsar',
  locality: 'Pune',
  region: 'Maharashtra',
  postalCode: '411028',
  country: 'IN',
};

/** Leave a value empty to hide that icon. */
export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/travensotravel',
  instagram: 'https://www.instagram.com/travensotravel/',
  linkedin: 'https://www.linkedin.com/company/travenso-travel',
  google: 'https://share.google/ShKiXSsqvBA0Xh5Qo', // Google Business Profile
  x: '',
};

/**
 * Office location for the Contact page map (Google Maps embed — no API key needed).
 * Points at the building; change MAP_QUERY if the office moves.
 */
export const MAP_QUERY = 'Amanora Chambers, Magarpatta Road, Hadapsar, Pune 411028';
// (map pin points at the building; the full office address below includes the unit number)
export const MAP_ADDRESS_LABEL = '315C, Amanora Chambers, Magarpatta Road, Hadapsar, Pune 411028';
export const mapEmbedSrc = () => `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=16&output=embed`;
export const mapDirectionsHref = () => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`;

export const BUSINESS_HOURS_NOTE = 'ADD_CLIENT_BUSINESS_HOURS';

/* ---------- helpers (do not edit below) ---------- */

const isPlaceholder = (v) => !v || /^ADD_CLIENT_/i.test(String(v));

export const contactStatus = {
  phone: !isPlaceholder(BUSINESS_PHONE),
  email: !isPlaceholder(BUSINESS_EMAIL),
  whatsapp: !isPlaceholder(WHATSAPP_NUMBER || BUSINESS_PHONE),
  address: !isPlaceholder(BUSINESS_ADDRESS.street),
  hours: !isPlaceholder(BUSINESS_HOURS_NOTE),
};

const digits = (v) => String(v || '').replace(/[^\d]/g, '');

export const phoneHref = () => (contactStatus.phone ? `tel:+${digits(BUSINESS_PHONE)}` : null);

export const whatsappHref = (message = '') => {
  if (!contactStatus.whatsapp) return null;
  const n = digits(WHATSAPP_NUMBER || BUSINESS_PHONE);
  return `https://wa.me/${n}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
};

export const emailHref = (subject = '', body = '') => {
  if (!contactStatus.email) return null;
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const qs = params.toString().replace(/\+/g, '%20');
  return `mailto:${BUSINESS_EMAIL}${qs ? `?${qs}` : ''}`;
};

export const phone2Href = () => (BUSINESS_PHONE_2 ? `tel:+${digits(BUSINESS_PHONE_2)}` : null);

export const displayPhone = () => (contactStatus.phone ? BUSINESS_PHONE : 'Phone number coming soon');
export const displayEmail = () => (contactStatus.email ? BUSINESS_EMAIL : 'Email address coming soon');
export const displayAddress = () =>
  contactStatus.address
    ? `${BUSINESS_ADDRESS.street}, ${[BUSINESS_ADDRESS.locality, BUSINESS_ADDRESS.postalCode].filter(Boolean).join(' ')}`
    : `${BUSINESS_ADDRESS.locality}, ${BUSINESS_ADDRESS.region}, India`;