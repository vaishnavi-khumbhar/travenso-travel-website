import { PHOTOS } from '../utils/images';

/** Company content — sourced from travensotravel.com (home and /about-us/), lightly edited for clarity. */

export const COMPANY = {
  yearsExperience: '25+',
  intro:
    'Travenso Travel LLP is a Pune-based travel company that designs personalised journeys for leisure, business and education. With 25+ years of experience, we create seamless and memorable trips.',
  story: [
    'Travenso is a team of travel experts creating handcrafted travel plans for individuals, families, corporates and colleges — across the globe.',
    'Whether it is a holiday, a business trip or an educational tour, we aim to make travel safe, creative and good value, without breaking the bank.',
    'We are dedicated to redefining modern travel: we do not just plan trips, we craft experiences for a lifetime.',
  ],
  vision: 'To be the most trusted travel partner, creating inspiring journeys that connect people, cultures and dreams across the globe.',
  mission: 'To deliver customised, value-driven travel experiences through exceptional service, expert planning and deep local knowledge.',
  theme: 'Empowering global travel through innovation, personalisation and trust.',
  values: [
    { title: 'Dependable service', icon: 'HeartHandshake' },
    { title: 'Transparency', icon: 'Eye' },
    { title: 'High standards of quality', icon: 'Gem' },
    { title: 'Personalisation', icon: 'Heart' },
    { title: 'Safety', icon: 'ShieldCheck' },
  ],
};

export const LEADERSHIP = [
  {
    name: 'Gaurav Saxena',
    role: 'Chief Business Officer',
    photo: '/images/team/gaurav-saxena.webp',
    summary: 'Leads growth and partnerships.',
    bio: [
      'Gaurav leads growth and partnerships at Travenso Travel, bringing a rare blend of strategic vision and on-the-ground execution to every engagement. He has worked across diverse markets in Africa, the Middle East, and Asia, helping clients—from families to fast-moving enterprises—travel smarter, safer, and more cost-effectively. At Travenso, Gaurav focuses on three pillars: building trusted partner ecosystems, engineering friction-free operations, and embedding technology that turns data into clear decisions.',
      'His background spans enterprise travel programs, leisure product design, and visa facilitation at scale. Gaurav is hands-on with supplier negotiations and service-level governance, ensuring that airlines, hotels, DMCs, and ground teams deliver consistently—from the first quote to post-trip support. He champions transparent pricing and clear communication, believing that reliability is the first step toward long-term relationships.',
    ],
    focus: ['Strategic partnerships', 'Corporate travel programmes', 'Visa and compliance solutions', 'CRM and analytics adoption'],
    motto: 'Plan with clarity. Execute with care. Deliver with integrity.',
  },
  {
    name: 'Pankaj Bele',
    role: 'Chief Operating Officer',
    photo: '/images/team/pankaj-bele.webp',
    summary: 'Leads day-to-day execution.',
    bio: [
      'Pankaj leads day-to-day execution at Travenso Travel, turning strategy into smooth, reliable service across every booking and itinerary. He builds sturdy operating systems—clear SOPs, well-trained teams, and dependable vendor networks—so that airlines, hotels, DMCs, transport partners, and ground handlers deliver exactly what’s promised, on time, every time. Pankaj’s north star is consistency: predictable SLAs, proactive communication, and tight quality control from first quote to post-trip support.',
      'With a calm, detail-first approach, he orchestrates the moving parts that make travel feel effortless. He standardizes processes for ticketing, reservations and visa coordination, deploys CRM and workflow automation, and invests in training so every traveller receives the same high standard of care.',
    ],
    focus: ['Operations strategy', 'Supplier and DMC management', 'Service delivery and SLAs', 'Risk and exception handling'],
    motto: 'Plan precisely. Communicate early. Deliver consistently.',
  },
];

export const WHY_CHOOSE = [
  { title: 'Customized Travel', icon: 'Route', text: 'Tailor-made itineraries that fit your budget, interests, goals and pace.' },
  { title: 'Global Reach', icon: 'Globe', text: 'International holidays planned end to end, from short getaways to multi-country tours.' },
  { title: 'Transparent Pricing', icon: 'BadgeIndianRupee', text: 'Detailed inclusions and no hidden charges.' },
  { title: '24x7 Assistance', icon: 'Headphones', text: 'Round-the-clock travel concierge support while you are on the move.' },
  { title: 'Technology-Driven Services', icon: 'Cpu', text: 'Fast booking, real-time confirmations and automated document handling.' },
  { title: 'Trusted Network', icon: 'Network', text: 'Partnerships with hotels, airlines and experience providers.' },
];

/** Destination tiles shown on the current homepage. Explore → enquiry with destination prefilled. */
export const DESTINATIONS = [
  // Home "Where will you go next?" — client's top 5 (Dec 30, 2026), in this order.
  // `tour` = destination of the sample itinerary to open; without one, the card opens an enquiry.
  { name: 'France', iso: 'fr', tour: 'Europe', tagline: 'Paris, the Riviera & wine country', image: 'px:1308940', alt: 'Aerial view of Paris with the Eiffel Tower' },
  { name: 'Spain', iso: 'es', tagline: 'Barcelona, Madrid & sunny coasts', image: 'px:29957183', alt: 'La Sagrada Familia in Barcelona against a clear blue sky' },
  { name: 'Italy', iso: 'it', tour: 'Europe', tagline: 'Rome, Venice & the Amalfi Coast', image: 'px:532263', alt: 'The Colosseum in Rome on a sunny day' },
  { name: 'United Arab Emirates', short: 'UAE', iso: 'ae', tour: 'Dubai', tagline: 'Dubai skyline, desert safaris & Abu Dhabi', image: PHOTOS.dubai, alt: 'Burj Khalifa and the Dubai skyline at sunrise' },
  { name: 'Switzerland', iso: 'ch', tour: 'Switzerland', tagline: 'Alps, lakes & scenic train journeys', image: 'px:14699769', alt: 'Snow-capped Swiss Alps above a mountain village' },
];

/**
 * Testimonials published on travensotravel.com. Text is kept as published
 * (minor punctuation joins only). The current site shows no star ratings,
 * so none are displayed. Verify against the CMS before launch.
 */
export const TESTIMONIALS = [
  { name: 'Meenal Deshpande', location: 'Pune, Maharashtra', text: 'Travenso organised our Europe tour flawlessly. Everything was curated to perfection, from visa support to local experiences.' },
  { name: 'Nisha Rathi', location: 'Mumbai, Maharashtra', text: 'I applied for a Schengen visa through Travenso. The document checklist was crystal clear, and I got the visa approved in just 5 working days!' },
  { name: 'Sameer & Anushka Joshi', location: 'Pune, Maharashtra', text: 'My honeymoon to the Maldives was unforgettable — Travenso booked us into a gorgeous water villa and took care of every little surprise. 10/10!' },
  { name: 'Saurabh Malhotra', location: 'Delhi', text: 'They helped us with last-minute flight changes at 2 a.m. — what I call customer-first service. Highly reliable travel partner.' },
  { name: 'Principal M. Iyer', location: 'Pune, Maharashtra', text: 'Our school’s Singapore study tour was managed end-to-end by Travenso — safety, planning, and documentation were handled professionally.' },
  { name: 'Rachana Patel', location: 'Surat, Gujarat', text: 'Travenso handled our entire staff’s Dubai visa and hotel booking with absolute professionalism. Great for MICE events!' },
  { name: 'Sheetal Khedekar', location: 'Sambhaji Nagar, Maharashtra', text: 'From insurance to sim cards, flights to cabs — they thought of everything for our Thailand family vacation. Hassle-free planning!' },
  { name: 'Tanaya Roy', location: 'Punjab', text: 'Travenso’s team genuinely listens and plans based on your travel style. I loved the offbeat destinations they suggested in North-East India.' },
  { name: 'Krutika Pandit', location: 'Bhopal', text: 'Great attention to detail and excellent communication throughout our Europe tour planning. Would book again!' },
  { name: 'Alex Mokoena', location: 'Durban', text: 'Travenso provided customised group tours for our clients from South Africa. Smooth logistics and great hospitality.' },
  { name: 'Smita Vaidya', location: 'Lucknow', text: 'My daughter’s UK student visa process was handled end-to-end by Travenso. They even helped us with forex and insurance!' },
  { name: 'Tushar & Prerna', location: 'Pune, Maharashtra', text: 'We used Travenso for a bulk hotel booking for our wedding guests. Great coordination and on-time execution.' },
  { name: 'Karan Solanki', location: 'Nagpur, Maharashtra', text: 'I trust Travenso for all my visa needs. They’ve helped me with Dubai, Schengen, UK, and Thailand so far — all approved smoothly.' },
];

export const TRAVEL_TYPES = ['Holiday / Leisure', 'Honeymoon', 'Family trip', 'Group tour', 'Corporate / MICE', 'Educational / Student', 'Visa only'];