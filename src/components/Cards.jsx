import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, ArrowUpRight, Calendar, Clock, Tag } from 'lucide-react';
import { Img, Icon, Badge } from './ui';
import { EnquireButton } from './EnquiryModal';
import { paths, SHOW_LISTED_PRICES } from '../config/site';
import { formatINR } from '../data/tours';
import { flagUrl, flagSrcSet } from '../utils/images';
import { formatDate, readingTime } from '../data/blog';

export const tourEnquiry = (tour) => ({
  productName: tour.title,
  category: 'Tour package',
  variant: 'tour',
  title: 'Enquire about this tour',
  image: tour.image,
});

/** Tour package card — tall photo with editorial caption, highlights and two actions. */
export function TourCard({ tour, headingLevel: H = 'h3' }) {
  const to = paths.tour(tour.slug);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-navy/[0.07] transition duration-700 hover:-translate-y-2 hover:shadow-lift">
      <Link to={to} className="relative block aspect-[4/3.4] overflow-hidden" tabIndex={-1} aria-hidden="true">
        <Img id={tour.image} alt="" ratio={0.85} sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" maxW={1280} width={800} height={680} className="img-zoom h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy backdrop-blur">{tour.type}</span>
        <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/40 backdrop-blur transition duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-navy">
          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </span>
        {SHOW_LISTED_PRICES && tour.listedPrice ? (
          <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-navy shadow-card">
            <Tag className="h-3.5 w-3.5" aria-hidden="true" />
            {formatINR(tour.listedPrice)}
          </span>
        ) : null}
        <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center gap-2 text-white">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-white/90">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {tour.destination}
          </span>
          {tour.duration && (
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-navy/60 px-3 py-1 text-xs font-medium backdrop-blur">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {tour.duration}
            </span>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <H className="font-display text-[1.7rem] font-medium leading-[1.12]">
          <Link to={to} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
            {tour.title}
          </Link>
        </H>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-charcoal/70">{tour.summary}</p>
        {tour.inclusions?.length ? (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Highlights">
            {tour.inclusions.slice(0, 3).map((x) => (
              <li key={x} className="rounded-full bg-navy-50 px-3 py-1 text-[11.5px] font-medium text-navy/80">{x}</li>
            ))}
          </ul>
        ) : null}
        {!(SHOW_LISTED_PRICES && tour.listedPrice) && <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-navy/50">Customised pricing · price on request</p>}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
          <Link to={to} className="btn-outline !min-h-[46px] !px-3 !text-xs" aria-label={`View details: ${tour.title}`}>
            View Details
          </Link>
          <EnquireButton enquiry={tourEnquiry(tour)} className="btn-primary !min-h-[46px] !px-3 !text-xs" aria-label={`Enquire now: ${tour.title}`}>
            Enquire Now <ArrowRight className="h-3.5 w-3.5" />
          </EnquireButton>
        </div>
      </div>
    </article>
  );
}

export function Flag({ iso, country, className = 'h-7 w-10' }) {
  return (
    <img
      src={flagUrl(iso, 80)}
      srcSet={flagSrcSet(iso)}
      sizes="40px"
      alt={`Flag of ${country}`}
      width="40"
      height="28"
      loading="lazy"
      decoding="async"
      className={`rounded-md object-cover shadow-sm ring-1 ring-black/5 ${className}`}
    />
  );
}

export function VisaCard({ visa, dark = false }) {
  return (
    <Link
      to={paths.visaCountry(visa.slug)}
      className={`group flex min-w-0 items-center gap-4 rounded-2xl p-4 transition duration-500 hover:-translate-y-1 ${
        dark ? 'bg-white/[0.07] ring-1 ring-white/15 backdrop-blur-md hover:bg-white hover:ring-white' : 'bg-white shadow-soft ring-1 ring-navy/[0.07] hover:shadow-card hover:ring-navy/30'
      }`}
    >
      <Flag iso={visa.iso} country={visa.country} />
      <div className="min-w-0 flex-1">
        <h3 className={`truncate text-[15px] font-semibold transition ${dark ? '!text-white group-hover:!text-navy' : 'text-navy'}`}>{visa.country}</h3>
        <p className={`truncate text-xs transition ${dark ? 'text-white/60 group-hover:text-navy/60' : 'text-charcoal/55'}`}>{visa.region} · {visa.visaType}</p>
      </div>
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition duration-500 group-hover:-rotate-45 ${dark ? 'bg-white/10 text-white group-hover:bg-navy' : 'bg-navy-50 text-navy group-hover:bg-navy group-hover:text-white'}`}>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </Link>
  );
}

/** Service card — photo with number, icon disc, title, explore link. */
export function ServiceCard({ service, index = 0, withImage = true }) {
  return (
    <Link
      to={paths.service(service.slug)}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-navy/[0.07] transition duration-700 hover:-translate-y-2 hover:shadow-lift"
    >
      {withImage && (
        <div className="relative aspect-[16/11] overflow-hidden">
          <Img id={service.image} alt="" sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw" maxW={960} width={640} height={440} className="img-zoom h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
          <span className="absolute bottom-4 left-5 font-display text-5xl font-medium leading-none text-white/90" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
      )}
      <div className="relative flex flex-1 flex-col p-6">
        <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white shadow-gold transition duration-500 group-hover:rotate-[8deg] ${withImage ? 'absolute -top-6 right-6 ring-4 ring-white' : ''}`}>
          <Icon name={service.icon} className="h-5 w-5" />
        </span>
        <h3 className={`font-display text-[1.55rem] font-medium leading-tight ${withImage ? '' : 'mt-5'}`}>{service.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-charcoal/70">{service.short}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy">
          Explore & enquire <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function PostCard({ post, featured = false }) {
  const to = paths.post(post.slug);
  return (
    <article className={`group flex h-full overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-navy/[0.07] transition duration-700 hover:-translate-y-1.5 hover:shadow-lift ${featured ? 'flex-col lg:flex-row' : 'flex-col'}`}>
      <Link to={to} className={`relative block overflow-hidden ${featured ? 'aspect-[16/10] lg:aspect-auto lg:w-3/5' : 'aspect-[16/11]'}`} tabIndex={-1} aria-hidden="true">
        <Img id={post.image} alt="" sizes={featured ? '(min-width: 1024px) 760px, 100vw' : '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw'} maxW={featured ? 1600 : 960} width={800} height={550} className="img-zoom h-full w-full object-cover" />
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy backdrop-blur">{post.category}</span>
      </Link>
      <div className={`flex flex-1 flex-col p-6 sm:p-7 ${featured ? 'lg:p-12' : ''}`}>
        <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.14em] text-charcoal/55">
          <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" aria-hidden="true" /><time dateTime={post.date}>{formatDate(post.date)}</time></span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{readingTime(post)} min read</span>
        </div>
        <h3 className={`mt-4 font-display font-medium leading-[1.12] ${featured ? 'text-[2rem] sm:text-[2.6rem]' : 'text-[1.6rem]'}`}>
          <Link to={to} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{post.title}</Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-charcoal/70">{post.excerpt}</p>
        <Link to={to} className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-semibold uppercase tracking-[0.18em] text-navy" aria-label={`Read: ${post.title}`}>
          Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export { Badge };
