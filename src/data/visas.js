import { PHOTOS } from '../utils/images';

/**
 * Visa products — the country list published on travensotravel.com/visa/ (Dec 2026).
 * The current site lists every product as "Visa Online" and publishes NO fees,
 * processing times or document lists — so none are stated here. Specific
 * requirements, fees and timelines are confirmed with each enquiry.
 * (Turkey appeared twice on the old page; it is listed once here.)
 */

export const VISA_REGIONS = [
  'All regions',
  'Middle East',
  'Asia',
  'Africa',
  'Europe & Central Asia',
  'Americas & Caribbean',
  'Oceania',
];

const raw = [
  ['Angola', 'AO', 'Africa'],
  ['Antigua and Barbuda', 'AG', 'Americas & Caribbean'],
  ['Armenia', 'AM', 'Europe & Central Asia'],
  ['Bahrain', 'BH', 'Middle East'],
  ['Benin', 'BJ', 'Africa'],
  ['Botswana', 'BW', 'Africa'],
  ['Burkina Faso', 'BF', 'Africa'],
  ['Burundi', 'BI', 'Africa'],
  ['Cambodia', 'KH', 'Asia'],
  ['Cameroon', 'CM', 'Africa'],
  ["Côte d'Ivoire (Ivory Coast)", 'CI', 'Africa', 'cote-divoire-ivory-coast', 'cote-divoire'],
  ['Democratic Republic of the Congo', 'CD', 'Africa', 'democratic-republic-of-the-congo', 'dr-congo'],
  ['Djibouti', 'DJ', 'Africa'],
  ['Egypt', 'EG', 'Africa'],
  ['Equatorial Guinea', 'GQ', 'Africa'],
  ['Ethiopia', 'ET', 'Africa'],
  ['Gabon', 'GA', 'Africa'],
  ['Georgia', 'GE', 'Europe & Central Asia'],
  ['Guinea', 'GN', 'Africa'],
  ['Hong Kong', 'HK', 'Asia'],
  ['India', 'IN', 'Asia'],
  ['Indonesia', 'ID', 'Asia'],
  ['Israel', 'IL', 'Middle East'],
  ['Kazakhstan', 'KZ', 'Europe & Central Asia'],
  ['Kenya', 'KE', 'Africa'],
  ['Kyrgyzstan', 'KG', 'Europe & Central Asia'],
  ['Laos', 'LA', 'Asia'],
  ['Madagascar', 'MG', 'Africa'],
  ['Malawi', 'MW', 'Africa'],
  ['Moldova', 'MD', 'Europe & Central Asia'],
  ['Morocco', 'MA', 'Africa'],
  ['Mozambique', 'MZ', 'Africa'],
  ['Myanmar', 'MM', 'Asia'],
  ['Namibia', 'NA', 'Africa'],
  ['Nigeria', 'NG', 'Africa'],
  ['Oman', 'OM', 'Middle East'],
  ['Papua New Guinea', 'PG', 'Oceania'],
  ['Qatar', 'QA', 'Middle East'],
  ['Russia', 'RU', 'Europe & Central Asia'],
  ['Saint Kitts and Nevis', 'KN', 'Americas & Caribbean'],
  ['São Tomé and Príncipe', 'ST', 'Africa', 'sao-tome-and-principe'],
  ['Saudi Arabia', 'SA', 'Middle East'],
  ['Seychelles', 'SC', 'Africa'],
  ['Sierra Leone', 'SL', 'Africa'],
  ['South Sudan', 'SS', 'Africa'],
  ['Sri Lanka', 'LK', 'Asia'],
  ['Suriname', 'SR', 'Americas & Caribbean'],
  ['Taiwan', 'TW', 'Asia'],
  ['Tajikistan', 'TJ', 'Europe & Central Asia'],
  ['Tanzania', 'TZ', 'Africa'],
  ['Thailand', 'TH', 'Asia'],
  ['Togo', 'TG', 'Africa'],
  ['Turkey', 'TR', 'Europe & Central Asia'],
  ['Uganda', 'UG', 'Africa'],
  ['United Arab Emirates', 'AE', 'Middle East', 'united-arab-emirates', 'uae'],
  ['Uzbekistan', 'UZ', 'Europe & Central Asia'],
  ['Vietnam', 'VN', 'Asia'],
  ['Zambia', 'ZM', 'Africa'],
  ['Zimbabwe', 'ZW', 'Africa'],
];

const slugify = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/\(.*?\)/g, '')
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

// Most-requested visas for Indian travellers first (shown on Home and the Visa page).
const FEATURED = ['AE', 'TH', 'VN', 'TR', 'ID', 'LK', 'GE', 'HK'];

export const visas = raw.map(([name, iso, region, legacyBase, shortSlug]) => {
  const base = shortSlug || slugify(name);
  return {
    slug: `${base}-visa`,
    legacySlug: `${legacyBase || slugify(name)}-visa-online`,
    country: name,
    iso,
    region,
    visaType: 'Visa Online',
    featured: FEATURED.includes(iso),
    note:
      iso === 'IN'
        ? 'For foreign nationals planning to visit India.'
        : null,
  };
});

export const featuredVisas = FEATURED.map((iso) => visas.find((v) => v.iso === iso));

export const getVisa = (slug) => visas.find((v) => v.slug === slug);

/** Shared, non-country-specific content used on every visa detail page. */
export const VISA_SUPPORT_STEPS = [
  { title: 'Share your plan', text: 'Tell us your destination, travel dates, purpose of visit and nationality.' },
  { title: 'Get your checklist', text: 'We confirm the current requirements and give you a clear document checklist for your case.' },
  { title: 'Documents & form review', text: 'We review your documents and help you complete the application correctly.' },
  { title: 'Submission & updates', text: 'We guide the submission and keep you updated until the authority issues its decision.' },
];

export const VISA_COMMON_DOCS = [
  'Passport with sufficient validity and blank pages',
  'Recent passport-size photograph to the required specification',
  'Completed application form',
  'Travel itinerary or flight reservation',
  'Accommodation details',
  'Financial documents, where requested',
];

export const VISA_FAQS = [
  {
    q: 'Do you guarantee visa approval?',
    a: 'No. Every visa decision is made solely by the destination country’s authorities. We help you prepare a complete, accurate application, which is the best way to avoid delays.',
  },
  {
    q: 'How long does processing take?',
    a: 'Processing times are set by the issuing authority and can change with the season and visa type. We share the current timeline when you enquire.',
  },
  {
    q: 'What are the fees?',
    a: 'Fees depend on the visa type, your nationality and the authority’s current charges. We give you a clear quote — government fees and our service charges — before you proceed.',
  },
  {
    q: 'Which documents do I need?',
    a: 'Requirements differ by country, nationality and purpose of travel. The list on this page is only a general guide; we confirm the exact checklist for your case.',
  },
];

export const VISA_HERO_IMAGE = PHOTOS.passportStamps;