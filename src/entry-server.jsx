import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { tours, REMOVED_TOUR_SLUGS } from './data/tours';
import { visas } from './data/visas';
import { services } from './data/services';
import { posts } from './data/blog';
import { paths, BASENAME } from './config/site';

export function render(url) {
  const helmetContext = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter basename={BASENAME} location={`${BASENAME}${url}`}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );
  const { helmet } = helmetContext;
  const head = [helmet.title, helmet.priority, helmet.meta, helmet.link, helmet.script].map((x) => x.toString()).join('\n    ');
  return { html, head, htmlAttributes: helmet.htmlAttributes.toString() };
}

/** Every indexable URL — used by the prerenderer and sitemap generator. */
export function getRoutes() {
  const statics = [
    { path: paths.home, priority: 1.0, changefreq: 'weekly' },
    { path: paths.tours, priority: 0.9, changefreq: 'weekly' },
    { path: paths.visa, priority: 0.9, changefreq: 'weekly' },
    { path: paths.services, priority: 0.8, changefreq: 'monthly' },
    { path: paths.about, priority: 0.7, changefreq: 'monthly' },
    { path: paths.blog, priority: 0.7, changefreq: 'weekly' },
    { path: paths.contact, priority: 0.7, changefreq: 'yearly' },
    { path: paths.careers, priority: 0.5, changefreq: 'monthly' },
    { path: paths.privacy, priority: 0.3, changefreq: 'yearly' },
    { path: paths.terms, priority: 0.3, changefreq: 'yearly' },
  ];
  return [
    ...statics,
    ...tours.map((t) => ({ path: paths.tour(t.slug), priority: 0.8, changefreq: 'monthly' })),
    ...visas.map((v) => ({ path: paths.visaCountry(v.slug), priority: 0.7, changefreq: 'monthly' })),
    ...services.map((s) => ({ path: paths.service(s.slug), priority: 0.7, changefreq: 'monthly' })),
    ...posts.map((p) => ({ path: paths.post(p.slug), priority: 0.6, changefreq: 'yearly', lastmod: p.date })),
  ];
}

/** Old WordPress URLs → new URLs (301), generated into _redirects / vercel.json. */
export function getLegacyRedirects() {
  return [
    ...tours.filter((t) => t.legacySlug).map((t) => [`/product/${t.legacySlug}/`, paths.tour(t.slug)]),
    ...REMOVED_TOUR_SLUGS.flatMap((slug) => [[`/product/${slug}/`, paths.tours], [`/tours/${slug}/`, paths.tours]]),
    ...visas.map((v) => [`/${v.legacySlug}/`, paths.visaCountry(v.slug)]),
    ...posts.map((p) => [`/${p.legacySlug}/`, paths.post(p.slug)]),
    ['/product-category/*', paths.tours],
    ['/contact-us/', paths.contact],
    ['/services/', paths.services],
  ];
}