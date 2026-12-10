import { PHOTOS } from '../utils/images';

/**
 * Tour packages — migrated from travensotravel.com (all 13 products, Dec 2026):
 * title, duration, "perfect for", inclusions, exclusions and day-wise itinerary.
 * No prices are shown: every package is priced on request (customised pricing).
 * The Maharashtra / Mahabaleshwar packages were removed at the client's request (Dec 2026).
 */

export const TOUR_CATEGORIES = [
  { id: 'all', label: 'All packages' },
  { id: 'spiritual', label: 'Spiritual & heritage' },
  { id: 'family', label: 'Family' },
  { id: 'weekend', label: 'Short trips' },
];

const STANDARD_EXCLUSIONS = ['Flights or trains', 'Lunch and dinner', 'Monument entry fees', 'GST'];

const VARANASI_ITINERARY = [
  { day: 'Day 1', title: 'Arrival & Ganga Aarti', text: 'Arrival and hotel transfer, then the evening Ganga Aarti at Dashashwamedh Ghat.' },
  { day: 'Day 2', title: 'Sunrise on the Ganges', text: 'Sunrise boat ride; Kashi Vishwanath, Sankat Mochan and Annapurna Temple; heritage walk.' },
  { day: 'Day 3', title: 'Sarnath excursion', text: 'Excursion to Sarnath — Dhamek Stupa, Sarnath Museum and Chaukhandi Stupa — then an evening at leisure on the ghats.' },
  { day: 'Day 4', title: 'BHU & departure', text: 'BHU campus and Bharat Mata Temple, local shopping and departure.' },
];

export const tours = [
  /* ---------------- Uttar Pradesh ---------------- */
  {
    slug: 'best-of-varanasi',
    title: 'Best of Varanasi',
    destination: 'Varanasi',
    region: 'Uttar Pradesh, India',
    categories: ['spiritual'],
    duration: '3 Nights / 4 Days',
    image: 'px:18435639',
    imageAlt: 'Colourful boats moored beside the ancient ghats of Varanasi',
    summary: 'Four days in Varanasi with a 3-star hotel, guided transfers, sunrise and sunset ghat visits and optional walking tours.',
    perfectFor: 'First-time visitors and short-trip travellers who want a spiritual and cultural experience.',
    inclusions: ['3-star hotel', 'Transfers and sightseeing', 'Sunrise and sunset ghat visits', 'Optional Assi Ghat visit and walking tours'],
    itinerary: VARANASI_ITINERARY,
  },
  {
    slug: 'classic-varanasi-spiritual-experience',
    title: 'Classic Varanasi Spiritual Experience',
    destination: 'Varanasi',
    region: 'Uttar Pradesh, India',
    categories: ['spiritual', 'weekend'],
    duration: '3 Nights / 4 Days',
    image: 'px:31660221',
    imageAlt: 'Travellers on a boat on the Ganges with the ghats of Varanasi behind',
    summary: 'A guided journey through Varanasi’s lanes, ghats and temples — with the evening Ganga Aarti and a sunrise boat ride on the Ganges.',
    perfectFor: 'Spiritual travellers and heritage lovers who want a guided Varanasi experience.',
    inclusions: ['Hotel with breakfast', 'Private air-conditioned transfers', 'Local sightseeing', 'Boat ride on the Ganges'],
    itinerary: VARANASI_ITINERARY,
  },
  {
    slug: 'budget-day-trip-varanasi-experience',
    title: 'Budget Day-Trip Varanasi Experience',
    destination: 'Varanasi',
    region: 'Uttar Pradesh, India',
    categories: ['spiritual', 'weekend'],
    duration: '2 Nights / 3 Days',
    image: 'px:12112985',
    imageAlt: 'Waterfront ghats along the Ganges in Varanasi',
    summary: 'A compact, budget-friendly Varanasi trip with modest stays, temple and ghat visits and air-conditioned transport.',
    perfectFor: 'Solo travellers or couples who want a short, low-key temple stay.',
    inclusions: ['Budget hotel with breakfast', 'Local temple and ghat sightseeing', 'Private or shared A/C vehicle'],
    itinerary: VARANASI_ITINERARY,
  },
  {
    slug: 'luxury-varanasi-retreat',
    title: 'Luxury Varanasi Retreat',
    destination: 'Varanasi',
    region: 'Uttar Pradesh, India',
    categories: ['spiritual'],
    duration: '3 Nights / 4 Days',
    image: 'px:8112519',
    imageAlt: 'The ghats of Varanasi glowing at sunset',
    summary: 'A premium spiritual journey with flights from metro cities, 3–4 star hotels, private transfers, VIP temple darshan assistance and optional gourmet dining.',
    perfectFor: 'Travellers who want comfort, exclusivity and a premium spiritual experience.',
    inclusions: ['Flights from metro cities', '3–4 star hotel stay', 'Private transfers and sightseeing', 'VIP temple darshan assistance', 'Optional gourmet meals'],
    itinerary: VARANASI_ITINERARY,
  },
  {
    slug: 'varanasi-ayodhya-prayagraj-cultural-yatra',
    title: 'Varanasi–Ayodhya–Prayagraj Cultural Yatra',
    destination: 'Ayodhya, Prayagraj & Varanasi',
    region: 'Uttar Pradesh, India',
    categories: ['spiritual', 'family'],
    duration: '6 Nights / 7 Days',
    image: 'px:16747088',
    imageAlt: 'Temple on the banks of the Ganges at sunrise',
    summary: 'A seven-day spiritual and cultural circuit through Ayodhya, Prayagraj and Varanasi with private transfers, guided sightseeing and hotel stays.',
    perfectFor: 'Pilgrims and culture lovers who want a multi-city spiritual circuit.',
    inclusions: ['Hotel stays in all three cities', 'Private transfers and guided sightseeing', 'Heritage and spiritual experiences'],
    itinerary: [
      { day: 'Ayodhya', title: 'Ram Janmabhoomi', text: 'Ram Janmabhoomi and the temples of Ayodhya.' },
      { day: 'Prayagraj', title: 'Sangam', text: 'Sangam, Akshayavat and Anand Bhavan.' },
      { day: 'Varanasi', title: 'Kashi', text: 'Kashi temples, the ghats and Sarnath.' },
    ],
  },
].map((t) => ({ type: 'Domestic', country: 'India', exclusions: STANDARD_EXCLUSIONS, legacySlug: t.slug, ...t }));

/** Old product URLs of removed packages → redirect to the tours page. */
export const REMOVED_TOUR_SLUGS = [
  'mahabaleshwar-classic-tour', 'mahabaleshwar-weekend-recharge-package', 'mahabaleshwar-panchgani-pratapgarh-tour',
  'mahabaleshwar-lonavala-adventure-combo', 'mahabaleshwar-lonavala-family-tour', 'lonavala-family-adventure-tour',
  'lonavala-khandala-explorer', 'weekend-escape-to-lonavala',
];

export const getTour = (slug) => tours.find((t) => t.slug === slug);

export const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);