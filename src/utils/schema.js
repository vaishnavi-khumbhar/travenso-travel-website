import { absoluteUrl, SITE_URL } from '../config/site';
import {
  BUSINESS_NAME, BUSINESS_LEGAL_NAME, BUSINESS_PHONE, BUSINESS_EMAIL, BUSINESS_ADDRESS, SOCIAL_LINKS, contactStatus,
} from '../config/business';
import { unsplash } from './images';

const ORG_ID = `${SITE_URL}/#organization`;

/** TravelAgency entity. Phone/email/street are only emitted once configured (never placeholders). */
export function organizationSchema() {
  const sameAs = Object.values(SOCIAL_LINKS).filter(Boolean);
  const org = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    '@id': ORG_ID,
    name: BUSINESS_NAME,
    legalName: BUSINESS_LEGAL_NAME,
    url: `${SITE_URL}/`,
    logo: absoluteUrl('/images/travenso-logo.png'),
    image: absoluteUrl('/images/og-default.jpg'),
    slogan: 'Smart Travel Made Simple',
    description:
      'Pune-based travel company offering international and domestic tours, visa assistance, flights, hotels, corporate travel and MICE.',
    address: {
      '@type': 'PostalAddress',
      ...(contactStatus.address ? { streetAddress: BUSINESS_ADDRESS.street } : {}),
      addressLocality: BUSINESS_ADDRESS.locality,
      addressRegion: BUSINESS_ADDRESS.region,
      ...(BUSINESS_ADDRESS.postalCode ? { postalCode: BUSINESS_ADDRESS.postalCode } : {}),
      addressCountry: BUSINESS_ADDRESS.country,
    },
    areaServed: 'IN',
  };
  if (contactStatus.phone) org.telephone = BUSINESS_PHONE;
  if (contactStatus.email) org.email = BUSINESS_EMAIL;
  if (sameAs.length) org.sameAs = sameAs;
  return org;
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: BUSINESS_NAME,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      item: absoluteUrl(it.to),
    })),
  };
}

export function itemListSchema(name, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: absoluteUrl(it.to) })),
  };
}

/** TouristTrip + Offer. Price only included when published on the existing site. */
export function tourSchema(tour, path) {
  const s = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tour.title,
    description: tour.summary,
    url: absoluteUrl(path),
    image: unsplash(tour.image, 1200),
    touristType: tour.perfectFor,
    itinerary: {
      '@type': 'ItemList',
      itemListElement: tour.itinerary.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: `${d.day}: ${d.title}`, description: d.text })),
    },
    provider: { '@id': ORG_ID },
  };
  if (false && tour.listedPrice) {
    s.offers = { '@type': 'Offer', price: tour.listedPrice, priceCurrency: 'INR', url: absoluteUrl(path), seller: { '@id': ORG_ID } };
  }
  return s;
}

export function serviceSchema({ name, description, path, serviceType, areaServed }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: serviceType || name,
    url: absoluteUrl(path),
    provider: { '@id': ORG_ID },
    areaServed: areaServed || { '@type': 'Country', name: 'India' },
  };
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function articleSchema(post, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: unsplash(post.image, 1200),
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: BUSINESS_NAME, url: `${SITE_URL}/` },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: absoluteUrl(path),
    articleSection: post.category,
    inLanguage: 'en-IN',
  };
}