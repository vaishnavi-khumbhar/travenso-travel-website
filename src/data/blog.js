import { PHOTOS } from '../utils/images';

/**
 * Blog posts — titles, dates and topics from travensotravel.com/blog/ (all 2025).
 * Bodies are concise, rewritten editions for the new site. Before launch,
 * migrate the full original articles from the existing CMS if preferred.
 * Visa rules change often, so visa articles point readers to confirm the
 * current position rather than stating fees or timelines.
 *
 * Block types: { h2 }, { p }, { ul: [] }, { tip }
 */

export const BLOG_CATEGORIES = ['Visa Guides', 'Corporate Travel', 'Travel Inspiration', 'Travel Tips'];

export const posts = [
  {
    slug: 'schengen-visa-guide-for-indian-travelers',
    legacySlug: 'schengen-visa',
    title: 'Schengen Visa: The Ultimate Guide for Indian Travelers in 2025',
    seoTitle: 'Schengen Visa Guide for Indian Travellers (2025)',
    date: '2025-10-01',
    category: 'Visa Guides',
    image: PHOTOS.venice,
    imageAlt: 'Rialto Bridge over the Grand Canal in Venice, Italy',
    excerpt:
      'One visa, many European countries. Here is how the Schengen short-stay visa works for Indian passport holders and how to prepare a strong application.',
    related: { visa: null, service: 'visa-assistance' },
    body: [
      { p: 'A Schengen visa lets you travel across the countries of the Schengen Area on a single short-stay visa. For Indian travellers planning a European holiday, business trip or family visit, it is usually the first and most important step.' },
      { h2: 'How the Schengen short-stay visa works' },
      { p: 'The short-stay (type C) visa generally allows stays of up to 90 days within any 180-day period across the Schengen Area. You normally apply through the consulate of the country that is your main destination — or, if your time is split evenly, the country you enter first.' },
      { h2: 'Documents most applicants prepare' },
      { ul: ['A valid passport that meets the validity and blank-page requirements', 'A completed application form and recent photographs', 'Travel insurance that meets Schengen requirements', 'Flight reservations and accommodation details', 'Proof of funds, such as recent bank statements', 'Supporting documents for your purpose of travel'] },
      { tip: 'Requirements vary by consulate and by your circumstances. Always work from the current checklist for the country you are applying to.' },
      { h2: 'Tips for a smoother application' },
      { ul: ['Apply well before your travel dates — appointment slots fill up quickly in peak season', 'Make sure your itinerary, bookings and insurance dates match each other', 'Keep your financial documents clear and consistent', 'Answer every question on the form accurately'] },
      { h2: 'How Travenso helps' },
      { p: 'Our visa team prepares a clear, case-specific checklist, reviews your documents and guides you through submission. The decision always rests with the consulate, but a complete and consistent application avoids the most common delays.' },
    ],
  },
  {
    slug: 'dubai-visa-for-indians-on-arrival',
    legacySlug: 'dubai-visa-for-indians-on-arrival',
    title: 'Dubai Visa for Indians on Arrival: A Complete 2025 Guide',
    seoTitle: 'Dubai Visa on Arrival for Indians: 2025 Guide',
    date: '2025-09-29',
    category: 'Visa Guides',
    image: PHOTOS.dubai,
    imageAlt: 'Burj Khalifa and the Dubai skyline at sunrise',
    excerpt:
      'Dubai is one of the most popular destinations for Indian travellers. Here is what to know about visa on arrival eligibility and when to apply in advance.',
    related: { visa: 'uae-visa', service: 'visa-assistance' },
    body: [
      { p: 'Dubai is a short flight from most Indian cities and a favourite for holidays, shopping trips, family visits and business travel. The first question most travellers ask is whether they need a visa before they fly.' },
      { h2: 'Visa on arrival: who may be eligible' },
      { p: 'The UAE offers visa on arrival to Indian passport holders who meet specific conditions — typically linked to holding certain valid visas or residence permits issued by other countries. Eligibility rules are set by UAE authorities and can change, so confirm your status before you travel.' },
      { h2: 'If you are not eligible on arrival' },
      { p: 'Most Indian travellers apply for a UAE tourist visa in advance. Tourist visas are available for different durations and entry types, and processing is usually done online.' },
      { ul: ['Passport valid for at least six months', 'Recent passport-size photograph', 'Confirmed return or onward ticket', 'Hotel booking or host details'] },
      { tip: 'Check the current rules on the official UAE government channels or with our team before booking non-refundable travel.' },
      { h2: 'How Travenso helps' },
      { p: 'We confirm whether you qualify for visa on arrival, and if not, we help you choose and apply for the right UAE visa — alongside flights, hotels and transfers if you need them.' },
    ],
  },
  {
    slug: 'soto-travel-corporate-travel-management',
    legacySlug: 'soto-travel-the-hidden-gem-of-corporate-travel-management',
    title: 'SOTO Travel: The Hidden Gem of Corporate Travel Management',
    seoTitle: 'SOTO Travel in Corporate Travel Management',
    date: '2025-09-27',
    category: 'Corporate Travel',
    image: PHOTOS.businessAirport,
    imageAlt: 'Silhouette of a business traveller with luggage inside an airport',
    excerpt:
      'SOTO — “Sold Outside, Ticketed Outside” — can help companies use global fare differences to manage air travel costs. Here is how it works.',
    related: { visa: null, service: 'corporate-travel-mice' },
    body: [
      { p: 'SOTO stands for “Sold Outside, Ticketed Outside”. It describes air tickets that are bought and issued outside the traveller’s country of origin — for example, an Indian traveller’s ticket purchased through an agency in Dubai.' },
      { h2: 'Why companies consider SOTO fares' },
      { p: 'Airfares vary by point of sale, currency and demand. For some routes, a ticket sold and issued in another market can cost less than the same journey bought at home. For companies with regular international travel, those differences can add up.' },
      { h2: 'The main benefits' },
      { ul: ['Potential cost savings on international routes', 'More flexibility in routing and fare options', 'Access through global travel management companies (TMCs)', 'Savings that can be redirected to hotels, flexible tickets and better itineraries'] },
      { h2: 'Who benefits most' },
      { p: 'Large corporations, SMEs with frequent international travel, travel management companies and B2B travel agencies tend to see the most value — especially for group travel to the same destination.' },
      { tip: 'Fare rules, taxes and policy compliance still apply. Compare the total cost and conditions, not just the base fare.' },
      { h2: 'How Travenso helps' },
      { p: 'Our corporate travel team can review your regular routes and travel patterns and advise where alternative fare strategies may be worth exploring, alongside policy, approvals and invoicing.' },
    ],
  },
  {
    slug: 'luxury-car-rental-guide',
    legacySlug: 'luxury-car-rental',
    title: 'The Ultimate Guide to Luxury Car Rental: Drive in Style, Comfort, and Confidence',
    seoTitle: 'Luxury Car Rental Guide: Style, Comfort & Confidence',
    date: '2025-09-24',
    category: 'Travel Tips',
    image: PHOTOS.roadCar,
    imageAlt: 'Car on an open asphalt road',
    excerpt: 'A luxury car can turn a transfer into part of the experience. What to consider when renting one for a holiday, wedding or business trip.',
    related: { visa: null, service: 'car-rentals-transfers' },
    body: [
      { p: 'The right car changes how a trip feels. Whether you are arriving for a business meeting, travelling to a wedding or touring the countryside, a comfortable, well-chosen vehicle makes every transfer part of the experience.' },
      { h2: 'When a luxury car makes sense' },
      { ul: ['Airport pickups for VIPs, clients and senior executives', 'Weddings and special occasions', 'Long scenic drives where comfort matters', 'Inbound guests who need reliable, premium transport'] },
      { h2: 'What to check before you book' },
      { ul: ['Chauffeur-driven or self-drive, and the licence requirements for each', 'Luggage space for your group', 'What is included — fuel, tolls, parking and driver allowances', 'Cancellation terms and waiting-time charges'] },
      { tip: 'Share your full schedule in advance so pickups, waiting time and multi-stop days are planned properly.' },
      { h2: 'How Travenso helps' },
      { p: 'We arrange luxury transport for inbound and outbound travellers, coordinated with your flights, hotels and itinerary.' },
    ],
  },
  {
    slug: 'visa-on-arrival-countries-for-indians',
    legacySlug: 'visa-on-arrival-countries-for-indians-in-2025',
    title: 'Visa on Arrival Countries for Indians in 2025',
    date: '2025-09-23',
    category: 'Visa Guides',
    image: PHOTOS.passportPaper,
    imageAlt: 'Open passport with travel stamps at an airport',
    excerpt: 'Planning a last-minute trip? Understand the difference between visa-free entry, visa on arrival and e-visas before you book.',
    related: { visa: null, service: 'visa-assistance' },
    body: [
      { p: 'Indian passport holders can visit a number of countries without arranging a visa before departure. These destinations are ideal for spontaneous holidays — as long as you understand the entry conditions.' },
      { h2: 'Three types of easy entry' },
      { ul: ['Visa-free entry — no visa needed for a short stay, subject to conditions', 'Visa on arrival — the visa is issued at the airport or border when you land', 'e-Visa — applied for online before travel, usually with quick processing'] },
      { h2: 'What you still need' },
      { ul: ['A passport with sufficient validity', 'A return or onward ticket', 'Hotel booking or address details', 'Proof of funds, where required', 'Any fee payable on arrival'] },
      { tip: 'Entry rules change frequently and can differ by airport. Confirm the current position with official sources or our team before you book.' },
      { h2: 'How Travenso helps' },
      { p: 'Tell us where you want to go and we will confirm the current entry route for your passport — then plan flights, stays and insurance around it.' },
    ],
  },
  {
    slug: 'corporate-travel-management-strategies',
    legacySlug: 'corporate-travel-management-strategies-for-cost-effective-seamless-business-travel',
    title: 'Corporate Travel Management: Strategies for Cost-Effective & Seamless Business Travel',
    seoTitle: 'Corporate Travel Management Strategies',
    date: '2025-09-10',
    category: 'Corporate Travel',
    image: PHOTOS.businessTerminal,
    imageAlt: 'Business travellers walking through a modern airport terminal',
    excerpt: 'How companies can plan, book and monitor business travel to control costs while keeping employees productive and safe.',
    related: { visa: null, service: 'corporate-travel-mice' },
    body: [
      { p: 'Business travel is an investment. Managed well, it builds relationships and wins business; managed poorly, it leaks budget and frustrates employees. Corporate travel management brings planning, booking, approvals and reporting together.' },
      { h2: 'Strategies that work' },
      { ul: ['Write a clear travel policy — by department, region or role', 'Use approval workflows so requests do not stall in inboxes', 'Book early and consolidate suppliers where it makes sense', 'Give employees self-booking options within spending limits', 'Sync travel spend with your accounting or ERP system', 'Review reports regularly — including travel emissions'] },
      { h2: 'Do not forget the traveller' },
      { p: 'Cost control should not come at the expense of wellbeing. Reasonable connection times, safe hotels and 24x7 support keep teams productive on the road.' },
      { h2: 'How Travenso helps' },
      { p: 'From individual trips to MICE events, our corporate desk brings together booking, policy, GST-compliant invoicing, centralised billing and priority support.' },
    ],
  },
  {
    slug: 'top-10-must-visit-destinations',
    legacySlug: 'top-10-must-visit-travel-destinations-for-2025-handpicked-by-travenso-experts',
    title: 'Top 10 Must-Visit Travel Destinations for 2025 – Handpicked by Travenso Experts',
    seoTitle: 'Top 10 Must-Visit Travel Destinations for 2025',
    date: '2025-09-03',
    category: 'Travel Inspiration',
    image: PHOTOS.greece,
    imageAlt: 'Sunset over the caldera seen from a terrace in Santorini, Greece',
    excerpt: 'From Himalayan monasteries to Aegean sunsets — ten destinations featured across Travenso’s tours and travel services.',
    related: { visa: null, service: 'holiday-tour-packages' },
    body: [
      { p: 'Looking for inspiration for your next trip? These ten destinations appear across Travenso’s tours, destination guides and traveller stories — a mix of easy short-haul escapes and bucket-list journeys.' },
      { ul: [
        'Singapore — a clean, family-friendly city with world-class attractions',
        'Greece — island-hopping, sunsets and ancient history',
        'Bhutan — monasteries, mountain valleys and a slower pace of life',
        'Malaysia — modern Kuala Lumpur, rainforests and beaches',
        'Serbia — historic Belgrade and the Danube',
        'Thailand — beaches, food and great value for families',
        'Dubai — shopping, desert experiences and short flight times',
        'The Maldives — overwater villas and honeymoon calm',
        'Europe — multi-country tours on a single Schengen visa',
        'India’s hill stations — Mahabaleshwar, Lonavala and North-East India',
      ] },
      { tip: 'The best destination depends on your season, budget and travel style. Tell us yours and we will shortlist the right fit.' },
      { h2: 'Plan with Travenso' },
      { p: 'We design itineraries around your interests and pace, and handle visas, flights, hotels, insurance, forex and transfers in one place.' },
    ],
  },
  {
    slug: 'discover-the-world-with-travenso',
    legacySlug: 'discover-the-world-with-travenso-your-trusted-travel-companion',
    title: 'Discover the World with Travenso: Your Trusted Travel Companion',
    seoTitle: 'Discover the World with Travenso',
    date: '2025-09-03',
    category: 'Travel Inspiration',
    image: PHOTOS.mapHands,
    imageAlt: 'Person holding a paper map while planning a journey',
    excerpt: 'Welcome to the Travenso Travel blog — travel guides, visa explainers and ideas for your next journey.',
    related: { visa: null, service: 'holiday-tour-packages' },
    body: [
      { p: 'Welcome to the Travenso Travel blog. Travenso Travel LLP is a Pune-based travel company that designs personalised journeys for leisure, business and education, built on 25+ years of experience.' },
      { h2: 'What you will find here' },
      { ul: ['Visa guides and explainers for Indian travellers', 'Destination ideas for holidays, honeymoons and family trips', 'Corporate travel insights for businesses', 'Practical tips on insurance, forex, SIM cards and transfers'] },
      { h2: 'Travel, made simple' },
      { p: 'Our promise is in our tagline — smart travel made simple. Whatever you are planning, our team is ready to help.' },
    ],
  },
];

export const getPost = (slug) => posts.find((p) => p.slug === slug);

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const readingTime = (post) => {
  const words = post.body
    .map((b) => b.p || b.h2 || b.tip || (b.ul || []).join(' ') || '')
    .join(' ')
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
};