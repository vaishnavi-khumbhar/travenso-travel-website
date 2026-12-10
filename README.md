# Travenso Travel — Production Website

React 18 · Vite 5 · React Router 6 · Tailwind CSS 3 · Framer Motion · Lucide icons · react-helmet-async
Static pre-rendering (SSG) for SEO and Core Web Vitals.

## Design (v3 — cinematic white + navy)

- **Colours:** two UI colours only — pure white `#FFFFFF` and deep navy `#102343` (with its tints and shades). No yellow or other accent colours in the UI; the official logo keeps its original yellow and navy. Tokens are in `tailwind.config.js` (legacy names such as `gold`/`flame` are navy aliases so older classes keep working).
- **Fonts:** Cormorant Garamond (editorial serif headings) + Inter (body), both self-hosted.
- **Media:** HD photos and cinematic videos from **Pexels** (free Pexels Licence — commercial use, no attribution required):
  - videos: `src/config/media.js` — each clip has its exact Pexels CDN file, a poster still and a link to its Pexels page
  - photos: `src/utils/images.js` — IDs written as `px:<pexels id>`; a few landmark photos still use Unsplash IDs (free Unsplash Licence)
- **Motion:** `src/components/motion.jsx`
  - `VideoBackground` — lazy-starting, cross-fading background video with poster fallback; pauses off-screen; poster only for reduced motion / data saver / slow 2G; portrait clips on phones
  - `WordReveal` (word-by-word headings), `MaskReveal` (image curtain reveals), `Parallax`, `ScrollFloat`, `Magnetic` (CTA hover), `CountUp`, `FlightPath`
  - CSS-only preloader with the logo, page transitions between routes, scroll progress line in the header
- **Video sections:** homepage hero (4-clip desktop playlist, 3-clip portrait playlist on phones), "Explore the world" band, Why-choose panel, Visa band, final CTA, and the heroes of Tours, Visa, About, Services, Blog, Contact and four service pages. Smaller sections use photos.
- **Popups:** `src/components/EnquiryModal.jsx`.
  - Every "Enquire" button opens a popup form carrying that exact tour, visa, service or destination name.
  - A "Plan your dream trip" popup opens automatically once per browser session after 12 seconds (not on the Contact page). Change `AUTO_POPUP_DELAY` to adjust it.
  - Esc, the close button or a click on the backdrop closes the popup.

## 1. Run it

Requires **Node.js 18+** (tested on Node 22).

```bash
npm install
npm run dev            # local dev server → http://localhost:5173
npm run build          # production build + prerender every route → dist/
npm run test:routes    # checks every built page (SEO tags, H1, links, sitemap)
npm run preview        # serve dist/ locally → http://localhost:4173
```

`npm run build` does three things:
1. `vite build` creates the client bundle.
2. `vite build --ssr` creates a server bundle.
3. `scripts/prerender.mjs` writes one fully rendered HTML file per route (94 pages), plus `404.html`, `sitemap.xml`, `robots.txt`, `_redirects` (Netlify/Cloudflare) and `vercel.json`.

Upload the whole `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, cPanel/Apache, S3 + CloudFront).

## 2. Before going live (required)

### Business contact details — ONE file
`src/config/business.js` controls every phone link, WhatsApp link, email link, form, footer, contact page and JSON-LD block.

```js
export const BUSINESS_PHONE = 'ADD_CLIENT_PHONE';   // e.g. '+91 98XXXXXXXX'
export const BUSINESS_EMAIL = 'ADD_CLIENT_EMAIL';
export const WHATSAPP_NUMBER = '';                  // optional; defaults to BUSINESS_PHONE
export const BUSINESS_ADDRESS = { street: 'ADD_CLIENT_ADDRESS', ... };
export const SOCIAL_LINKS = { facebook: '', instagram: '', linkedin: '', x: '' };
export const BUSINESS_HOURS_NOTE = 'ADD_CLIENT_BUSINESS_HOURS';
```

While a value is still a placeholder, the site shows "coming soon" text, leaves it out of structured data, and the forms show a friendly "being set up" message. Nothing breaks, and no fake details are shown.

### Site URL
Copy `.env.example` to `.env` and set `VITE_SITE_URL` (default `https://travensotravel.com`). It is used for canonical URLs, Open Graph, JSON-LD and the sitemap.

### Optional: enquiry backup endpoint
Set `VITE_ENQUIRY_ENDPOINT` to a server-side handler (your own serverless function, Formspree, Getform, or a CRM webhook). Every enquiry is also POSTed there as JSON. **Never put private API keys in `VITE_*` variables**, because those are shipped to the browser.

## 3. How enquiries work

Every tour, visa country and service page has its own form (`src/components/EnquiryForm.jsx`).

- **Validation:** name, phone (10–15 digits), email format, date not in the past, travellers 1–500, message length, plus a hidden honeypot field for spam.
- **Hidden context:** product name, category and page URL are sent as hidden fields and also included in the message text.
- **Channels:** *Enquire on WhatsApp* opens `wa.me` with a prefilled message. *Enquire by Email* opens the visitor's mail app with the subject and body prefilled. Both use the central config.
- **States:** field errors, a "not configured" message, a success message with fallback links (for blocked pop-ups), a backup-sent confirmation, and a warning if the backup fails.
- **Prefilling:** the homepage "Plan your journey" bar, the hero slides and the destination "Explore" buttons open the popup with the destination and other details already filled in. `/contact/?enquiry=…` links also prefill the Contact page form.

## 4. AI Travel Assistant

`src/assistant/` contains a floating widget, available on every page. It uses a guided flow (destination → budget → travellers → dates → preferences) with predefined answers. It is labelled as a demo and does not claim to be connected to a live AI. At the end it builds a trip brief, links to matching tour, visa or service pages, and offers WhatsApp or email hand-off.

**To connect real AI later:** set `VITE_ASSISTANT_API_URL` to your own backend. The provider key stays on your server. The request/response contract is documented at the top of `src/assistant/engine.js`. If the backend fails, the widget falls back to the local flow.

## 5. Project structure

```
src/
  config/      business.js (contacts), site.js (URLs, routes, nav)
  data/        tours, visas, services, blog, company (all content, separate from UI)
  components/  ui, Seo, Navbar, Footer, Cards, PageParts (hero, breadcrumbs, CTA), EnquiryForm
  assistant/   AssistantWidget.jsx, engine.js
  pages/       Home, About, Tours, TourDetail, Visa, VisaDetail, Services, ServiceDetail, Blog, BlogPost, Contact, NotFound
  hooks/       useClientSearchParams (hydration-safe filters)
  utils/       schema.js (JSON-LD), enquiry.js, images.js, text.js
  routes.jsx   route table   ·   entry-server.jsx  SSR + route list + legacy redirects
scripts/       prerender.mjs, verify-build.mjs, brand-assets.mjs
```

To add a tour, visa country, service or blog post, add an entry to the right file in `src/data/`. The page, internal links, sitemap entry and prerendered HTML are generated automatically.

## 6. Routes

| Page | URL |
|---|---|
| Home | `/` |
| About Us | `/about-us/` |
| Tours / Tour detail | `/tours/` · `/tours/:slug/` (8) |
| Visa / Visa detail | `/visa/` · `/visa/:country-visa/` (59) |
| Services / Service detail | `/our-services/` · `/our-services/:slug/` (12) |
| Blog / Post | `/blog/` · `/blog/:slug/` (8) |
| Contact Us | `/contact/` |

The URLs `/about-us/`, `/tours/`, `/visa/`, `/our-services/`, `/blog/` and `/contact/` match the current WordPress site. Old product, visa and blog URLs are 301-redirected to the new ones through the generated `_redirects` and `vercel.json`. On Apache or cPanel, copy those rules into `.htaccess`.

## 7. SEO

**Built in:**
- Prerendered HTML with a unique title (≤ 65 characters), meta description, canonical, robots, Open Graph and Twitter tags on every page.
- One H1 per page, semantic sections and visible breadcrumbs.
- JSON-LD:
  - `TravelAgency` and `WebSite` on every page
  - `BreadcrumbList` on inner pages
  - `TouristTrip` with `Offer` on tours (only where a price is published)
  - `Service` and `FAQPage` on visa and service pages
  - `BlogPosting`, `Blog`, `ItemList`, `AboutPage` and `ContactPage` where relevant
- `sitemap.xml` (94 URLs) and `robots.txt`.
- Dense internal linking between related tours, visas, services and guides.

**Page-specific keyword strategy (use naturally, no stuffing):**

| Page | Primary themes |
|---|---|
| Home | travel agency in Pune / India, customised holiday packages |
| Tours | domestic tour packages in India, weekend getaways from Pune/Mumbai, hill-station packages |
| Tour detail | "<destination> tour package", "<destination> trip from Pune" |
| Visa | visa assistance services in India, international visa consultants |
| Visa detail | "<country> visa for Indians", "<country> visa assistance" |
| Services | flight and hotel booking services, corporate travel management, MICE |
| Service detail | the service name + "services in Pune / India" |
| Blog | Schengen and Dubai visa guides, visa on arrival for Indians, corporate travel |
| About / Contact | brand and local searches (Travenso Travel Pune) |

**Next steps for growth:**
- Add real international packages (honeymoon, group, Europe, Southeast Asia).
- Write country-specific visa content as the client verifies requirements.
- Set up Google Business Profile, Search Console and sitemap submission.
- Collect reviews on Google.

No ranking outcome is guaranteed.

## 8. Performance (Core Web Vitals)

- Static HTML means fast first paint with no client-side data fetching.
- The hero image is the only eager, `fetchpriority="high"` image. All others are lazy-loaded with `srcset`/`sizes`, and explicit width and height prevent layout shift.
- Photos come from the Pexels CDN (`auto=compress`) and the Unsplash CDN (`auto=format`), so WebP/AVIF is served automatically and resized at the edge.
- Background videos only start when their section is near the viewport, pause when off-screen, and are skipped entirely (poster only) for reduced motion, data saver or slow 2G.
- Self-hosted Inter and Cormorant Garamond (Latin subset only, `font-display: swap`).
- Framer Motion is loaded through `LazyMotion` with `domAnimation`. Vendor code is split into separate react, router and motion chunks.
- Lucide icons are imported individually (tree-shaken).
- `prefers-reduced-motion` is respected globally.
- About 150 KB gzipped of JavaScript in total.

To self-host images later, replace `imgUrl()` in `src/utils/images.js` with your own CDN loader — every image goes through that helper. To self-host a video, save it in `public/videos/` and put its path first in that clip's `src` in `src/config/media.js`. Flags come from flagcdn.com.

## 9. Content sources and what was not invented

All content is reused from travensotravel.com (December 2026) and lightly edited for grammar and clarity.

- **Tours (8):**
  - Titles, destinations and prices are as listed on the current site.
  - The current site shows the same duration on every package ("3 hours 45 minutes"), which looks like a placeholder value, so durations are hidden ("Shared on enquiry").
  - No itineraries or inclusions are published, so none are shown. "Places to explore" lists well-known regional sights and is clearly labelled.
  - Hide all prices with `SHOW_LISTED_PRICES = false` in `src/config/site.js`.
- **Visas (59 countries):** no fees, processing times or approval guarantees, because the current site publishes none. Every page states that decisions rest with the authorities. The listed documents are labelled as a general guide.
- **Testimonials (13):** text as published on the current site. Star ratings are not shown because the current site has none. Verify the wording against the CMS before launch.
- **Blog (8 posts):** original titles and dates (2025). Article bodies are concise, rewritten editions; migrate the full originals from WordPress if preferred.
- **Company:** "23+ years", vision, mission, values, leadership and the corporate-travel features all come from the current site.
- **Contact details:** placeholders only (see section 2).

## 10. QA performed

- All 94 routes plus the 404 page built and prerendered. `npm run test:routes` passed: 4,560 internal links resolve, 436 JSON-LD blocks parse, titles and descriptions are unique, and every image has alt text.
- Headless Chrome at 375, 430, 768, 1280 and 1440 px on 13 key URLs: no horizontal overflow and no console or hydration errors.
- Forms tested on tour, visa, service, contact and the homepage widget:
  - validation messages appear
  - WhatsApp URLs contain the product name, category and page URL
  - the email `mailto` link is correct
  - success, endpoint-failure, endpoint-success and not-configured states all display
- Assistant flow tested end to end, including the free-text FAQ. Mobile menu navigation tested.
- Popups tested:
  - auto popup after 12 s, shown only once per session
  - Esc, close button and backdrop all close it
  - tour card popup carries the product name into the WhatsApp message
  - destination and journey-bar popups arrive prefilled
  - visa and service hero buttons, and the navbar "Plan Your Trip", all open the right popup
  - the popup's mobile layout works
