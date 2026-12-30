import { PHOTOS } from '../utils/images';

/**
 * Holiday packages — top international destinations for Indian travellers (Dec 2026 client brief:
 * "anything and everything outside India"; the old Varanasi / Maharashtra packages were removed).
 * Each package is a GENERIC sample itinerary (4N/5D or 5N/6D) that the visitor can customise
 * through the enquiry form beside it. No prices are shown: every trip is priced on request.
 */

export const TOUR_CATEGORIES = [
  { id: 'all', label: 'All destinations' },
  { id: 'beach', label: 'Beaches & islands' },
  { id: 'nature', label: 'Mountains & nature' },
  { id: 'city', label: 'City & shopping' },
  { id: 'honeymoon', label: 'Honeymoon' },
  { id: 'family', label: 'Family' },
];

const INCLUSIONS = ['Hotel stay with daily breakfast', 'Airport transfers', 'Sightseeing as per the itinerary', 'Visa assistance (where required)'];
const EXCLUSIONS = ['Flights (we can add them)', 'Visa fees', 'Lunch and dinner unless mentioned', 'Personal expenses and optional tours', 'GST and TCS as applicable'];

/** Day list helper: [['Title', 'Text'], …] → itinerary entries. */
const days = (list) => list.map(([title, text], i) => ({ day: `Day ${i + 1}`, title, text }));

export const tours = [
  {
    slug: 'dubai-holiday', title: 'Dubai Highlights', destination: 'Dubai', region: 'United Arab Emirates',
    categories: ['city', 'family', 'honeymoon'], duration: '4 Nights / 5 Days', image: PHOTOS.dubai,
    imageAlt: 'Burj Khalifa and the Dubai skyline at sunrise',
    summary: 'Skyscrapers, desert dunes and world-class shopping — the classic first international holiday.',
    perfectFor: 'Families, couples and first-time international travellers.',
    itinerary: days([
      ['Arrival & Marina Dhow Cruise', 'Arrive in Dubai and check in. Evening dinner cruise on a traditional dhow along Dubai Marina.'],
      ['Dubai city tour & Burj Khalifa', 'Old Dubai, Al Fahidi, the gold and spice souks, Dubai Frame; evening at Burj Khalifa and the Dubai Mall fountain show.'],
      ['Desert safari', 'Free morning for shopping. Afternoon dune bashing, camel ride and barbecue dinner with a show at a desert camp.'],
      ['Abu Dhabi day trip', 'Sheikh Zayed Grand Mosque and the Abu Dhabi city drive, or a theme park (Ferrari World / Warner Bros.) — your choice.'],
      ['Departure', 'Last-minute shopping and transfer to the airport.'],
    ]),
  },
  {
    slug: 'thailand-holiday', title: 'Thailand: Phuket & Krabi', destination: 'Thailand', region: 'Thailand',
    categories: ['beach', 'honeymoon', 'family'], duration: '5 Nights / 6 Days', image: 'px:39240185',
    imageAlt: 'Longtail boats in a turquoise lagoon beside limestone cliffs, Thailand',
    summary: 'Island-hopping, limestone cliffs and lively evenings across Phuket and Krabi.',
    perfectFor: 'Couples, friends and beach lovers.',
    itinerary: days([
      ['Arrival in Phuket', 'Arrive in Phuket, check in and relax on the beach. Evening at Patong.'],
      ['Phi Phi Islands tour', 'Full-day speedboat tour to Phi Phi, Maya Bay viewpoint, snorkelling and beach time.'],
      ['Phuket city tour', 'Big Buddha, Wat Chalong, Karon viewpoint and Old Phuket Town.'],
      ['Transfer to Krabi', 'Drive to Krabi and check in. Evening at Ao Nang beach.'],
      ['Krabi 4-Islands tour', 'Longtail boat to Phra Nang Cave Beach, Tup Island, Chicken Island and Poda Island.'],
      ['Departure', 'Transfer to Krabi or Phuket airport.'],
    ]),
  },
  {
    slug: 'singapore-holiday', title: 'Singapore City & Sentosa', destination: 'Singapore', region: 'Singapore',
    categories: ['city', 'family'], duration: '4 Nights / 5 Days', image: PHOTOS.singapore,
    imageAlt: 'Marina Bay Sands lit up at sunset over the water in Singapore',
    summary: 'Clean, safe and packed with attractions — Gardens by the Bay, Sentosa and Universal Studios.',
    perfectFor: 'Families with children and first-time travellers.',
    itinerary: days([
      ['Arrival & Night Safari', 'Arrive and check in. Evening Night Safari tram ride.'],
      ['City tour & Gardens by the Bay', 'Merlion Park, Chinatown, Little India; Gardens by the Bay and the Supertree light show.'],
      ['Sentosa Island', 'Cable car to Sentosa, S.E.A. Aquarium and the Wings of Time show.'],
      ['Universal Studios Singapore', 'Full day at Universal Studios — or the Singapore Zoo and River Wonders.'],
      ['Departure', 'Shopping on Orchard Road and transfer to the airport.'],
    ]),
  },
  {
    slug: 'vietnam-holiday', title: 'Vietnam: Hanoi, Ha Long & Da Nang', destination: 'Vietnam', region: 'Vietnam',
    categories: ['nature', 'honeymoon'], duration: '5 Nights / 6 Days', image: 'px:6877795',
    // From the client's Vietnam questionnaire — shown as "places to explore" in the enquiry form and assistant.
    places: ['Hanoi', 'Ha Long Bay', 'Da Nang', 'Hoi An', 'Ho Chi Minh City', 'Phu Quoc', 'Ninh Binh', 'Sapa'],
    imageAlt: 'Aerial view of limestone islands and floating villages in Ha Long Bay, Vietnam',
    summary: 'Ha Long Bay cruise, the Golden Bridge at Ba Na Hills and the lantern-lit old town of Hoi An.',
    perfectFor: 'Couples and nature lovers looking for something new.',
    itinerary: days([
      ['Arrival in Hanoi', 'Arrive and check in. Evening walk around Hoan Kiem Lake and the Old Quarter.'],
      ['Ha Long Bay cruise', 'Day cruise among the limestone islands with lunch, cave visit and kayaking.'],
      ['Hanoi city tour & fly to Da Nang', 'Ho Chi Minh Mausoleum area, Temple of Literature; evening flight to Da Nang.'],
      ['Ba Na Hills', 'Cable car to Ba Na Hills, the Golden Bridge and the French Village.'],
      ['Hoi An', 'Marble Mountains and the UNESCO-listed old town of Hoi An by lantern light.'],
      ['Departure', 'Transfer to Da Nang airport.'],
    ]),
  },
  {
    slug: 'bali-holiday', title: 'Bali Island Escape', destination: 'Bali', region: 'Indonesia',
    categories: ['beach', 'honeymoon', 'nature'], duration: '5 Nights / 6 Days', image: 'px:4961669',
    imageAlt: 'Traveller at the temple gates of Pura Lempuyang in Bali',
    summary: 'Temples, rice terraces, waterfalls and beach clubs — Bali’s best in one easy trip.',
    perfectFor: 'Honeymooners, couples and friends.',
    itinerary: days([
      ['Arrival in Bali', 'Arrive and check in at Kuta or Seminyak. Evening at leisure.'],
      ['Ubud tour', 'Tegallalang rice terraces, the Monkey Forest, Ubud market and a coffee plantation.'],
      ['Kintamani & waterfalls', 'View of Mount Batur and the lake, Tirta Empul temple and a waterfall stop.'],
      ['Nusa Penida day trip', 'Fast boat to Nusa Penida — Kelingking Beach, Broken Beach and Angel’s Billabong.'],
      ['Uluwatu & beach day', 'Water sports at Nusa Dua, Uluwatu temple at sunset and the Kecak fire dance.'],
      ['Departure', 'Transfer to the airport.'],
    ]),
  },
  {
    slug: 'malaysia-holiday', title: 'Malaysia: Kuala Lumpur & Langkawi', destination: 'Malaysia', region: 'Malaysia',
    categories: ['city', 'beach', 'family'], duration: '5 Nights / 6 Days', image: PHOTOS.malaysia,
    imageAlt: 'The Petronas Towers illuminated at night in Kuala Lumpur, Malaysia',
    summary: 'City sights of Kuala Lumpur, Genting Highlands and the island beaches of Langkawi.',
    perfectFor: 'Families and couples who want city plus beach.',
    itinerary: days([
      ['Arrival in Kuala Lumpur', 'Arrive and check in. Evening at the Petronas Twin Towers and KLCC park.'],
      ['City tour & Batu Caves', 'Batu Caves, King’s Palace, Independence Square; KL Tower views.'],
      ['Genting Highlands', 'Cable car to Genting Highlands and the theme parks, then back to KL.'],
      ['Fly to Langkawi', 'Short flight to Langkawi, check in and relax on Cenang Beach.'],
      ['Langkawi island tour', 'SkyCab cable car and Sky Bridge, or an island-hopping boat tour.'],
      ['Departure', 'Transfer to Langkawi airport.'],
    ]),
  },
  {
    slug: 'maldives-holiday', title: 'Maldives Resort Stay', destination: 'Maldives', region: 'Maldives',
    categories: ['beach', 'honeymoon'], duration: '4 Nights / 5 Days', image: PHOTOS.overwaterVillas,
    imageAlt: 'Overwater bungalows above a turquoise lagoon',
    summary: 'Overwater villas, turquoise lagoons and slow days — the ultimate honeymoon.',
    perfectFor: 'Honeymooners and couples.',
    itinerary: days([
      ['Arrival & resort transfer', 'Arrive in Malé and transfer to your resort by speedboat or seaplane.'],
      ['Resort day', 'Beach and pool time; snorkelling on the house reef.'],
      ['Island experiences', 'Optional sunset cruise, dolphin watching or a sandbank picnic.'],
      ['Leisure & spa', 'Spa, water sports or simply relaxing in your villa.'],
      ['Departure', 'Transfer back to Malé airport.'],
    ]),
  },
  {
    slug: 'sri-lanka-holiday', title: 'Sri Lanka: Kandy, Nuwara Eliya & Bentota', destination: 'Sri Lanka', region: 'Sri Lanka',
    categories: ['nature', 'family', 'beach'], duration: '5 Nights / 6 Days', image: 'px:34218650',
    imageAlt: 'Aerial view of the Nine Arches Bridge in lush greenery, Ella, Sri Lanka',
    summary: 'Hill country, tea estates and golden beaches — close to home and easy to plan.',
    perfectFor: 'Families and nature lovers.',
    itinerary: days([
      ['Arrival & Kandy', 'Arrive in Colombo, drive to Kandy via the Pinnawala elephant orphanage.'],
      ['Kandy city tour', 'Temple of the Sacred Tooth Relic, Kandy Lake and the Royal Botanical Gardens.'],
      ['Nuwara Eliya', 'Drive through tea country with a tea-factory visit; Gregory Lake.'],
      ['Bentota', 'Drive to the south coast. Madu River boat safari and a turtle hatchery.'],
      ['Colombo', 'Galle Face Green, Gangaramaya Temple and shopping.'],
      ['Departure', 'Transfer to the airport.'],
    ]),
  },
  {
    slug: 'mauritius-holiday', title: 'Mauritius Beach Holiday', destination: 'Mauritius', region: 'Mauritius',
    categories: ['beach', 'honeymoon'], duration: '5 Nights / 6 Days', image: 'px:17937827',
    imageAlt: 'Aerial view of Le Morne Brabant and its beach in Mauritius',
    summary: 'Lagoons, waterfalls and the Seven Coloured Earth on a laid-back island holiday.',
    perfectFor: 'Honeymooners and couples.',
    itinerary: days([
      ['Arrival', 'Arrive and transfer to your beach hotel.'],
      ['North tour', 'Port Louis, Caudan Waterfront, Pamplemousses garden and Grand Baie.'],
      ['Île aux Cerfs', 'Catamaran or speedboat day at Île aux Cerfs with water sports.'],
      ['South tour', 'Grand Bassin, Black River Gorges, Chamarel waterfall and the Seven Coloured Earth.'],
      ['Leisure', 'Day at leisure — optional undersea walk or dolphin trip.'],
      ['Departure', 'Transfer to the airport.'],
    ]),
  },
  {
    slug: 'bhutan-holiday', title: 'Bhutan: Thimphu, Punakha & Paro', destination: 'Bhutan', region: 'Bhutan',
    categories: ['nature', 'family'], duration: '5 Nights / 6 Days', image: PHOTOS.bhutan,
    imageAlt: 'Paro Taktsang (Tiger’s Nest) monastery on a cliff in Bhutan',
    summary: 'Monasteries, mountain passes and the Tiger’s Nest hike in the happiest kingdom.',
    perfectFor: 'Nature lovers, families and slow travellers.',
    itinerary: days([
      ['Arrival in Paro, drive to Thimphu', 'Arrive in Paro and drive to Thimphu. Evening at leisure.'],
      ['Thimphu sightseeing', 'Buddha Dordenma, the Memorial Chorten, Tashichho Dzong and the craft bazaar.'],
      ['Punakha', 'Drive over Dochula Pass to Punakha Dzong and the suspension bridge.'],
      ['Back to Paro', 'Return to Paro; Rinpung Dzong and the National Museum.'],
      ['Tiger’s Nest hike', 'Hike to Paro Taktsang (Tiger’s Nest) monastery.'],
      ['Departure', 'Transfer to Paro airport.'],
    ]),
  },
  {
    slug: 'georgia-holiday', title: 'Georgia: Tbilisi & Kazbegi', destination: 'Georgia', region: 'Georgia',
    categories: ['nature', 'honeymoon'], duration: '5 Nights / 6 Days', image: 'px:36049008',
    imageAlt: 'Gergeti Trinity Church with Mount Kazbek behind, Georgia',
    summary: 'Old-town charm, Caucasus mountains and wine country — Europe-like, closer to home.',
    perfectFor: 'Couples and friends looking for an offbeat trip.',
    itinerary: days([
      ['Arrival in Tbilisi', 'Arrive and check in. Evening walk through the old town.'],
      ['Tbilisi city tour', 'Narikala Fortress by cable car, the sulphur baths area, Bridge of Peace.'],
      ['Kazbegi', 'Drive the Georgian Military Highway via Ananuri to Gudauri and Gergeti Trinity Church.'],
      ['Mtskheta', 'UNESCO-listed Mtskheta — Jvari Monastery and Svetitskhoveli Cathedral.'],
      ['Kakheti wine region', 'Sighnaghi, the "city of love", and a winery visit.'],
      ['Departure', 'Transfer to the airport.'],
    ]),
  },
  {
    slug: 'kazakhstan-holiday', title: 'Kazakhstan: Almaty Mountains', destination: 'Kazakhstan', region: 'Kazakhstan',
    categories: ['nature'], duration: '4 Nights / 5 Days', image: 'px:34293571',
    imageAlt: 'Aerial view of Big Almaty Lake surrounded by snow-capped mountains',
    summary: 'Snow peaks, alpine lakes and canyons, all within easy reach of Almaty.',
    perfectFor: 'Young travellers, friends and nature lovers.',
    itinerary: days([
      ['Arrival in Almaty', 'Arrive and check in. Evening at Kok Tobe hill by cable car.'],
      ['Shymbulak & Medeu', 'Cable car to Shymbulak mountain resort and the Medeu high-altitude rink.'],
      ['Big Almaty Lake', 'Turquoise Big Almaty Lake in the Tian Shan mountains; city tour in the evening.'],
      ['Charyn Canyon', 'Day trip to Charyn Canyon and the Valley of Castles.'],
      ['Departure', 'Shopping at the Green Bazaar and transfer to the airport.'],
    ]),
  },
  {
    slug: 'azerbaijan-holiday', title: 'Azerbaijan: Baku & Gabala', destination: 'Azerbaijan', region: 'Azerbaijan',
    categories: ['city', 'nature'], duration: '4 Nights / 5 Days', image: 'px:33971100',
    imageAlt: 'Baku skyline with the Flame Towers, Azerbaijan',
    summary: 'The old walled city of Baku, the Flame Towers and the green mountains of Gabala.',
    perfectFor: 'Couples and friends looking for a short, easy trip.',
    itinerary: days([
      ['Arrival in Baku', 'Arrive and check in. Evening on the Baku Boulevard by the Caspian Sea.'],
      ['Baku city tour', 'Old City (Icherisheher), Maiden Tower, Highland Park and the Flame Towers view.'],
      ['Gabala', 'Day trip to Gabala — cable car to the mountains and Nohur Lake.'],
      ['Absheron tour', 'Fire temple Ateshgah and the burning hillside of Yanar Dag.'],
      ['Departure', 'Transfer to the airport.'],
    ]),
  },
  {
    slug: 'turkey-holiday', title: 'Turkey: Istanbul & Cappadocia', destination: 'Turkey', region: 'Türkiye',
    categories: ['city', 'honeymoon'], duration: '5 Nights / 6 Days', image: PHOTOS.cappadocia,
    imageAlt: 'Hot-air balloons over the valleys of Cappadocia, Turkey',
    summary: 'Historic Istanbul and the fairy-chimney valleys of Cappadocia.',
    perfectFor: 'Couples and culture lovers.',
    itinerary: days([
      ['Arrival in Istanbul', 'Arrive and check in. Evening at leisure.'],
      ['Istanbul old city', 'Hagia Sophia, the Blue Mosque, Topkapi Palace and the Grand Bazaar.'],
      ['Bosphorus cruise', 'Bosphorus cruise and the Spice Bazaar; evening at Taksim and Istiklal Street.'],
      ['Fly to Cappadocia', 'Short flight to Cappadocia; Göreme Open-Air Museum.'],
      ['Cappadocia', 'Optional sunrise hot-air balloon ride; underground city and valley walks.'],
      ['Departure', 'Flight back to Istanbul for your onward journey.'],
    ]),
  },
  {
    slug: 'greece-holiday', title: 'Greece: Athens & Santorini', destination: 'Greece', region: 'Greece',
    categories: ['beach', 'honeymoon'], duration: '5 Nights / 6 Days', image: PHOTOS.greece,
    imageAlt: 'Sunset over the caldera seen from a terrace in Santorini, Greece',
    summary: 'Ancient Athens and the white-washed villages and sunsets of Santorini.',
    perfectFor: 'Honeymooners and couples.',
    itinerary: days([
      ['Arrival in Athens', 'Arrive and check in. Evening in Plaka.'],
      ['Athens city tour', 'The Acropolis and Parthenon, Acropolis Museum and Syntagma Square.'],
      ['Ferry to Santorini', 'Ferry or flight to Santorini and check in.'],
      ['Santorini island tour', 'Oia village, Fira and the famous caldera sunset.'],
      ['Beaches & leisure', 'Red Beach, Perissa black-sand beach or a caldera boat cruise.'],
      ['Departure', 'Transfer to the airport.'],
    ]),
  },
  {
    slug: 'switzerland-holiday', title: 'Switzerland Alpine Highlights', destination: 'Switzerland', region: 'Switzerland',
    categories: ['nature', 'honeymoon', 'family'], duration: '5 Nights / 6 Days', image: 'px:14699769',
    imageAlt: 'Lauterbrunnen village in the Swiss Alps',
    summary: 'Lakes, snow peaks and scenic trains — Lucerne, Interlaken and Mount Titlis.',
    perfectFor: 'Families and honeymooners.',
    itinerary: days([
      ['Arrival in Zurich, on to Lucerne', 'Arrive in Zurich and travel to Lucerne. Chapel Bridge and the old town.'],
      ['Mount Titlis', 'Rotair cable car to Mount Titlis, the Cliff Walk and the glacier.'],
      ['Interlaken', 'Train to Interlaken; Lake Brienz or Lake Thun cruise.'],
      ['Jungfraujoch', 'Train to Jungfraujoch, the "Top of Europe" (optional), or Grindelwald First.'],
      ['Lauterbrunnen & Zurich', 'Lauterbrunnen valley and Staubbach Falls; back to Zurich.'],
      ['Departure', 'Transfer to Zurich airport.'],
    ]),
  },
  {
    slug: 'europe-holiday', title: 'Europe: Paris, Switzerland & Italy', destination: 'Europe', region: 'France · Switzerland · Italy',
    categories: ['city', 'honeymoon', 'family'], duration: '6 Nights / 7 Days', image: PHOTOS.europe,
    imageAlt: 'Classic European city scene',
    summary: 'Three countries in one trip — the Eiffel Tower, the Swiss Alps and Venice.',
    perfectFor: 'First-time Europe travellers and families.',
    itinerary: days([
      ['Arrival in Paris', 'Arrive and check in. Evening Seine river cruise.'],
      ['Paris city tour', 'Eiffel Tower, Arc de Triomphe, Champs-Élysées and the Louvre (outside).'],
      ['Disneyland or Versailles', 'Choose Disneyland Paris or the Palace of Versailles.'],
      ['To Switzerland', 'High-speed train to Switzerland; evening in Lucerne or Interlaken.'],
      ['Swiss Alps', 'Mount Titlis or Jungfraujoch excursion.'],
      ['To Venice', 'Train to Italy; gondola ride and St Mark’s Square in Venice.'],
      ['Departure', 'Transfer to the airport.'],
    ]),
  },
  {
    slug: 'japan-holiday', title: 'Japan: Tokyo, Mt Fuji & Kyoto', destination: 'Japan', region: 'Japan',
    categories: ['city', 'nature'], duration: '5 Nights / 6 Days', image: 'px:3408353',
    imageAlt: 'Chureito Pagoda with snow-capped Mount Fuji behind, Japan',
    summary: 'Neon Tokyo, Mount Fuji views and the temples of Kyoto by bullet train.',
    perfectFor: 'Couples and culture lovers.',
    itinerary: days([
      ['Arrival in Tokyo', 'Arrive and check in. Evening at Shibuya Crossing.'],
      ['Tokyo city tour', 'Senso-ji temple in Asakusa, Meiji Shrine, Harajuku and Tokyo Skytree.'],
      ['Mount Fuji', 'Day trip to the Fuji Five Lakes area, Chureito Pagoda and Lake Kawaguchi.'],
      ['Bullet train to Kyoto', 'Shinkansen to Kyoto; Fushimi Inari Shrine and Gion.'],
      ['Kyoto & Nara', 'Kinkaku-ji (Golden Pavilion), Arashiyama bamboo grove; deer park in Nara.'],
      ['Departure', 'Transfer to Osaka (Kansai) airport.'],
    ]),
  },
  {
    slug: 'south-africa-holiday', title: 'South Africa: Cape Town & Safari', destination: 'South Africa', region: 'South Africa',
    categories: ['nature', 'family'], duration: '6 Nights / 7 Days', image: 'px:32555593',
    imageAlt: 'Table Mountain and the Atlantic Ocean, Cape Town, South Africa',
    summary: 'Table Mountain, the Cape Peninsula, the Winelands and a big-game safari.',
    perfectFor: 'Families and wildlife lovers.',
    itinerary: days([
      ['Arrival in Cape Town', 'Arrive and check in. Evening at the V&A Waterfront.'],
      ['Table Mountain & city', 'Cable car up Table Mountain, Bo-Kaap and Signal Hill.'],
      ['Cape Peninsula', 'Chapman’s Peak drive, Cape of Good Hope and the penguins at Boulders Beach.'],
      ['Winelands', 'Stellenbosch and Franschhoek wine estates.'],
      ['Safari', 'Fly to the Kruger area or drive to a game reserve for an evening game drive.'],
      ['Safari day', 'Morning and evening game drives in search of the Big Five.'],
      ['Departure', 'Transfer to the airport.'],
    ]),
  },
  {
    slug: 'australia-holiday', title: 'Australia: Sydney & Gold Coast', destination: 'Australia', region: 'Australia',
    categories: ['city', 'beach', 'family'], duration: '6 Nights / 7 Days', image: 'px:2434267',
    imageAlt: 'Aerial view of the Sydney Opera House and harbour, Australia',
    summary: 'Sydney Harbour, the Blue Mountains and the theme parks and beaches of the Gold Coast.',
    perfectFor: 'Families and first-time long-haul travellers.',
    itinerary: days([
      ['Arrival in Sydney', 'Arrive and check in. Evening at Circular Quay.'],
      ['Sydney city tour', 'Sydney Opera House, Harbour Bridge, Bondi Beach and a harbour cruise.'],
      ['Blue Mountains', 'Day trip to the Blue Mountains, the Three Sisters and Scenic World.'],
      ['Fly to Gold Coast', 'Short flight to the Gold Coast; evening at Surfers Paradise.'],
      ['Theme park', 'Full day at Warner Bros. Movie World, Sea World or Dreamworld.'],
      ['Gold Coast leisure', 'SkyPoint observation deck and beach time.'],
      ['Departure', 'Transfer to the airport.'],
    ]),
  },
].map((t) => ({ type: 'International', country: t.region, inclusions: INCLUSIONS, exclusions: EXCLUSIONS, ...t }));

/** Old product URLs of removed packages → redirect to the tours page. */
export const REMOVED_TOUR_SLUGS = [
  'mahabaleshwar-classic-tour', 'mahabaleshwar-weekend-recharge-package', 'mahabaleshwar-panchgani-pratapgarh-tour',
  'mahabaleshwar-lonavala-adventure-combo', 'mahabaleshwar-lonavala-family-tour', 'lonavala-family-adventure-tour',
  'lonavala-khandala-explorer', 'weekend-escape-to-lonavala',
  // Domestic (Varanasi) packages removed Dec 2026 — the site now promotes international holidays only.
  'best-of-varanasi', 'classic-varanasi-spiritual-experience', 'budget-day-trip-varanasi-experience',
  'luxury-varanasi-retreat', 'varanasi-ayodhya-prayagraj-cultural-yatra',
];

export const getTour = (slug) => tours.find((t) => t.slug === slug);

export const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);