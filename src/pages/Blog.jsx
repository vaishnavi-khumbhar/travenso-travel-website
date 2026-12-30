import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar, Clock, X } from 'lucide-react';
import useClientSearchParams from '../hooks/useClientSearchParams';
import Seo from '../components/Seo';
import { Img, Reveal } from '../components/ui';
import { WordReveal } from '../components/motion';
import { posts, BLOG_CATEGORIES, formatDate, readingTime } from '../data/blog';
import { paths, absoluteUrl } from '../config/site';
import { PHOTOS, unsplash } from '../utils/images';
import { breadcrumbSchema } from '../utils/schema';

/*
 * Blog — Dec 2026 editorial redesign: light masthead with search + topic tabs,
 * a compact featured story (image no taller than the text), two spotlight cards,
 * and an "index" list for the rest. Navy + white only.
 */

const crumbs = [
  { label: 'Home', to: paths.home },
  { label: 'Blog', to: paths.blog },
];
const ease = [0.22, 1, 0.36, 1];

const Meta = ({ post, light = false }) => (
  <p className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium uppercase tracking-[0.14em] ${light ? 'text-white/70' : 'text-charcoal/55'}`}>
    <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" aria-hidden="true" /><time dateTime={post.date}>{formatDate(post.date)}</time></span>
    <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{readingTime(post)} min read</span>
  </p>
);

const Tag = ({ children, light = false }) => (
  <span className={`inline-flex w-fit rounded-md px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] ${light ? 'bg-white/90 text-navy' : 'bg-navy-50 text-navy-600'}`}>{children}</span>
);

/** Featured story — split layout, image height follows the text column. */
function Featured({ post }) {
  const to = paths.post(post.slug);
  return (
    <m.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease }}
      className="group grid overflow-hidden rounded-[1.75rem] border-2 border-navy bg-white shadow-[0_30px_60px_-35px_rgba(16,35,67,0.55)] lg:grid-cols-[1.1fr_1fr]"
    >
      <Link to={to} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/9] overflow-hidden lg:aspect-auto lg:min-h-[20rem]">
        <Img id={post.image} alt="" sizes="(min-width: 1024px) 640px, 100vw" maxW={1600} width={1200} height={675} className="img-zoom absolute inset-0 h-full w-full object-cover" />
        <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-lg bg-navy px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white">Featured</span>
      </Link>
      <div className="flex flex-col justify-center p-7 sm:p-10">
        <Tag>{post.category}</Tag>
        <h2 className="mt-4 font-display text-[1.7rem] leading-[1.15] text-navy sm:text-[2.1rem]">
          <Link to={to} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{post.title}</Link>
        </h2>
        <p className="mt-4 line-clamp-3 text-[15px] leading-7 text-charcoal/70">{post.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <Meta post={post} />
          <Link to={to} className="inline-flex items-center gap-3 rounded-full bg-navy py-1.5 pl-5 pr-1.5 text-[13px] font-semibold text-white transition hover:bg-navy-700" aria-label={`Read: ${post.title}`}>
            Read article
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy transition duration-500 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
          </Link>
        </div>
      </div>
    </m.article>
  );
}

/** Spotlight — photo card with the title on a navy shade at the bottom. */
function Spotlight({ post, index }) {
  const to = paths.post(post.slug);
  return (
    <m.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.1, ease }}
      className="group relative h-[19rem] overflow-hidden rounded-[1.5rem] bg-navy shadow-card sm:h-[21rem]"
    >
      <Link to={to} className="absolute inset-0" aria-label={`Read: ${post.title}`}>
        <Img id={post.image} alt="" sizes="(min-width: 768px) 560px, 100vw" maxW={1200} width={900} height={600} className="img-zoom absolute inset-0 h-full w-full object-cover" />
        <span className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#0B1A33] via-[#102343]/80 to-transparent" aria-hidden="true" />
      </Link>
      <span className="pointer-events-none absolute left-5 top-5"><Tag light>{post.category}</Tag></span>
      <span className="pointer-events-none absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy transition duration-500 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6">
        <Meta post={post} light />
        <h3 className="mt-2 font-display text-[1.35rem] leading-snug !text-white sm:text-[1.5rem]">{post.title}</h3>
      </div>
    </m.article>
  );
}

/** Index row — compact editorial list item. */
function Row({ post, index }) {
  const to = paths.post(post.slug);
  return (
    <m.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.5, delay: Math.min(index, 4) * 0.06, ease }}
    >
      <Link to={to} className="group relative flex items-center gap-4 rounded-2xl p-3 transition duration-300 hover:bg-white hover:shadow-soft sm:gap-6 sm:p-4">
        <span className="relative block h-20 w-24 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-36">
          <Img id={post.image} alt="" sizes="160px" maxW={480} width={320} height={240} className="img-zoom h-full w-full object-cover" />
        </span>
        <span className="min-w-0 flex-1">
          <Tag>{post.category}</Tag>
          <span className="mt-2 block font-display text-[1.1rem] leading-snug text-navy sm:text-[1.3rem]">{post.title}</span>
          <span className="mt-1 hidden text-[13.5px] leading-6 text-charcoal/65 sm:line-clamp-1">{post.excerpt}</span>
          <span className="mt-2 block sm:hidden"><Meta post={post} /></span>
        </span>
        <span className="hidden shrink-0 text-right sm:block">
          <Meta post={post} />
        </span>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy/15 text-navy transition duration-500 group-hover:border-navy group-hover:bg-navy group-hover:text-white">
          <ArrowRight className="h-4 w-4 transition duration-500 group-hover:-rotate-45" />
        </span>
      </Link>
    </m.li>
  );
}

/** Hero decoration — the three latest articles as fanned postcards that open up on hover. */
function PostcardStack() {
  const latest = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);
  const pose = [
    { rotate: -9, x: -150, y: 18 },
    { rotate: 0, x: 0, y: 0 },
    { rotate: 9, x: 150, y: 18 },
  ];
  return (
    <m.div className="group/stack relative mx-auto hidden h-[20.5rem] w-full max-w-[34rem] lg:block" initial="rest" animate="rest" whileHover="open">
      {latest.map((p, k) => (
        <m.div
          key={p.slug}
          className="absolute left-1/2 top-0 w-48 -ml-24"
          style={{ zIndex: k === 1 ? 3 : 2 }}
          initial={{ opacity: 0, y: 60, rotate: 0, x: 0 }}
          animate={{ opacity: 1, ...pose[k] }}
          variants={{ open: { ...pose[k], x: pose[k].x * 1.18, y: pose[k].y - 10, rotate: pose[k].rotate * 0.6 } }}
          transition={{ duration: 0.8, delay: 0.3 + k * 0.12, ease }}
        >
          <m.div animate={{ y: [0, k === 1 ? -8 : -5, 0] }} transition={{ duration: 5 + k, repeat: Infinity, ease: 'easeInOut' }}>
            <Link to={paths.post(p.slug)} className="block rounded-2xl bg-white p-2.5 shadow-[0_24px_50px_-24px_rgba(16,35,67,0.6)] ring-1 ring-navy/10 transition hover:-translate-y-1 hover:ring-navy">
              <span className="block aspect-[4/4.6] overflow-hidden rounded-xl">
                <Img id={p.image} alt="" sizes="200px" maxW={600} width={384} height={442} className="h-full w-full object-cover" />
              </span>
              <span className="mt-2.5 block px-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-navy/50">{p.category}</span>
              <span className="mt-1 line-clamp-2 block px-1 pb-1 font-display text-[13.5px] leading-snug text-navy">{p.title}</span>
            </Link>
          </m.div>
        </m.div>
      ))}
    </m.div>
  );
}

export default function Blog() {
  const [params, setParams] = useClientSearchParams();
  const cat = params.get('category') || 'All';
  const q = params.get('q') || '';

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return [...posts]
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .filter((p) => (cat === 'All' || p.category === cat) && (!s || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(s)));
  }, [cat, q]);
  const [featured, ...others] = list;
  const spotlight = others.slice(0, 2);
  const index = others.slice(2);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'All') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const count = (c) => (c === 'All' ? posts.length : posts.filter((p) => p.category === c).length);

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Travenso Travel Blog',
    url: absoluteUrl(paths.blog),
    blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: absoluteUrl(paths.post(p.slug)), datePublished: p.date })),
  };

  return (
    <>
      <Seo
        title="Travel Blog — Visa Guides & Destination Ideas"
        description="Read Travenso Travel’s guides on Schengen and Dubai visas, visa-on-arrival destinations for Indians, corporate travel management and destination ideas."
        path={paths.blog}
        image={unsplash(PHOTOS.bucketList, 1200, 70, 630)}
        jsonLd={[breadcrumbSchema(crumbs), blogSchema]}
      />

      {/* ============ MASTHEAD (light) ============ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EEF2F8] to-white pb-8 pt-[8.5rem] sm:pt-[9rem] lg:pt-[9.75rem]" aria-labelledby="blog-heading">
        <div className="container-site relative">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <m.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1, ease }} className="inline-flex items-center gap-2 rounded-lg bg-navy px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">The Travenso journal</m.span>
              <h1 id="blog-heading" className="heading-xl mt-4 text-navy"><WordReveal text="Travel guides & inspiration" delay={0.15} /></h1>
              <m.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4, ease }} className="mt-4 max-w-xl text-[16px] leading-7 text-charcoal/70">
                Visa explainers, destination ideas and practical tips from the Travenso team.
              </m.p>
            </div>
            <div>
              <PostcardStack />
            </div>
          </div>

          {/* topic tabs */}
          <div className="scrollbar-none mt-6 flex gap-1 overflow-x-auto rounded-2xl border border-navy/10 bg-white p-1.5 shadow-soft sm:w-fit" role="group" aria-label="Filter by topic">
            {['All', ...BLOG_CATEGORIES].map((c) => {
              const on = cat === c;
              return (
                <button key={c} type="button" onClick={() => update('category', c)} aria-pressed={on} className={`relative inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold transition ${on ? 'text-white' : 'text-navy/65 hover:text-navy'}`}>
                  {on && <m.span layoutId="blog-tab" className="absolute inset-0 rounded-xl bg-navy" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <span className="relative whitespace-nowrap">{c}</span>
                  <span className={`relative rounded-md px-1.5 text-[11px] ${on ? 'bg-white/20 text-white' : 'bg-navy-50 text-navy/60'}`}>{count(c)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ STORIES ============ */}
      <section className="section-tight bg-white pt-4" aria-label="Articles">
        <div className="container-site">
          {list.length === 0 ? (
            <div className="rounded-3xl bg-soft p-10 text-center">
              <p className="font-display text-2xl text-navy">No articles match “{q}”</p>
              <button type="button" onClick={() => setParams(new URLSearchParams(), { replace: true, preventScrollReset: true })} className="mt-5 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-[13px] font-semibold text-white">
                <X className="h-4 w-4" /> Clear filters
              </button>
            </div>
          ) : (
            <div key={`${cat}-${q}`}>
              {featured && <Featured post={featured} />}

              {spotlight.length > 0 && (
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {spotlight.map((p, k) => <Spotlight key={p.slug} post={p} index={k} />)}
                </div>
              )}

              {index.length > 0 && (
                <div className="mt-12">
                  <Reveal className="flex items-end justify-between gap-4 border-b border-navy/10 pb-4">
                    <h2 className="font-display text-[1.6rem] text-navy sm:text-[1.9rem]">More from the journal</h2>
                    <span className="text-[13px] text-charcoal/55">{index.length} articles</span>
                  </Reveal>
                  <ul className="mt-3 divide-y divide-navy/[0.07] rounded-3xl bg-soft p-2 sm:p-3">
                    {index.map((p, k) => <Row key={p.slug} post={p} index={k} />)}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}