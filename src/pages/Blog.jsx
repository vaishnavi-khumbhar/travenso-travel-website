import { useMemo } from 'react';
import useClientSearchParams from '../hooks/useClientSearchParams';
import Seo from '../components/Seo';
import { VIDEOS } from '../config/media';
import { AnimatePresence, m } from 'framer-motion';
import { RevealGrid, Reveal, Stagger, StaggerItem } from '../components/ui';
import { WordReveal, MaskReveal } from '../components/motion';
import { PageHero, CtaBand, Pill } from '../components/PageParts';
import { PostCard } from '../components/Cards';
import { posts, BLOG_CATEGORIES } from '../data/blog';
import { paths, absoluteUrl } from '../config/site';
import { PHOTOS, unsplash } from '../utils/images';
import { breadcrumbSchema } from '../utils/schema';

const crumbs = [
  { label: 'Home', to: paths.home },
  { label: 'Blog', to: paths.blog },
];

export default function Blog() {
  const [params, setParams] = useClientSearchParams();
  const cat = params.get('category') || 'All';
  const list = useMemo(() => posts.filter((p) => cat === 'All' || p.category === cat), [cat]);
  const [featured, ...rest] = list;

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
      <PageHero
        crumbs={crumbs}
        video={VIDEOS.oceanSunset}
        eyebrow="Travenso journal"
        title="Travel guides & inspiration"
        subtitle="Visa explainers, destination ideas and practical tips from the Travenso team."
        image={PHOTOS.bucketList}
        imageAlt="Person writing a travel bucket list in a notebook"
      />
      <section className="section" aria-labelledby="posts-heading">
        <div className="container-site">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <Reveal><span className="eyebrow">Latest stories</span></Reveal>
              <h2 id="posts-heading" className="heading-lg mt-4"><WordReveal text="Guides, tips & travel ideas" inView /></h2>
            </div>
            <Reveal delay={0.2}><p className="max-w-sm text-sm leading-6 text-charcoal/65">{posts.length} articles from the Travenso team — filter by topic below.</p></Reveal>
          </div>
          <Stagger className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by category">
            {['All', ...BLOG_CATEGORIES].map((c) => (
              <StaggerItem key={c}><Pill
                key={c}
                active={cat === c}
                onClick={() => {
                  const next = new URLSearchParams(params);
                  if (c === 'All') next.delete('category');
                  else next.set('category', c);
                  setParams(next, { replace: true, preventScrollReset: true });
                }}
              >
                {c}
              </Pill></StaggerItem>
            ))}
          </Stagger>
          <AnimatePresence mode="wait">
            <m.div key={cat} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
              {featured && (
                <MaskReveal from="center" className="mt-10 rounded-[1.75rem]">
                  <PostCard post={featured} featured />
                </MaskReveal>
              )}
              <RevealGrid className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" cols={3}>
                {rest.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </RevealGrid>
            </m.div>
          </AnimatePresence>
        </div>
      </section>
      <CtaBand video={VIDEOS.waterfallTimelapse} />
    </>
  );
}