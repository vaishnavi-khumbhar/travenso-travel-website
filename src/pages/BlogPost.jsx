import { Link, useParams } from 'react-router-dom';
import { Calendar, Clock, Lightbulb, ArrowRight, ArrowLeft } from 'lucide-react';
import Seo from '../components/Seo';
import { VIDEOS } from '../config/media';
import { Breadcrumbs, CtaBand } from '../components/PageParts';
import { PostCard } from '../components/Cards';
import { Img, Reveal, Brush, RevealGrid } from '../components/ui';
import EnquiryForm from '../components/EnquiryForm';
import NotFound from './NotFound';
import { getPost, posts, formatDate, readingTime } from '../data/blog';
import { getService } from '../data/services';
import { getVisa } from '../data/visas';
import { paths } from '../config/site';
import { unsplash } from '../utils/images';
import { breadcrumbSchema, articleSchema } from '../utils/schema';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;

  const path = paths.post(post.slug);
  const crumbs = [
    { label: 'Home', to: paths.home },
    { label: 'Blog', to: paths.blog },
    { label: post.title, to: path },
  ];
  const service = post.related?.service && getService(post.related.service);
  const visa = post.related?.visa && getVisa(post.related.visa);
  const more = posts.filter((p) => p.slug !== post.slug).sort((a, b) => (a.category === post.category ? -1 : 0) - (b.category === post.category ? -1 : 0)).slice(0, 3);
  const idx = posts.findIndex((p) => p.slug === post.slug);
  const prev = posts[idx + 1];
  const next = posts[idx - 1];

  return (
    <>
      <Seo
        title={post.seoTitle || post.title}
        description={post.excerpt}
        path={path}
        type="article"
        image={unsplash(post.image, 1200, 70, 630)}
        imageAlt={post.imageAlt}
        jsonLd={[breadcrumbSchema(crumbs), articleSchema(post, path)]}
      />
      <article>
        <header className="relative overflow-hidden bg-dusk pb-24 pt-36 sm:pt-40">
          <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 animate-floaty rounded-full bg-gold/15 blur-2xl" aria-hidden="true" />
          <div className="container-site relative max-w-4xl">
            <Breadcrumbs items={crumbs} light />
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-white/70">
              <span className="rounded-full bg-sunset px-3 py-1 text-xs font-semibold text-white">{post.category}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" aria-hidden="true" /><time dateTime={post.date}>{formatDate(post.date)}</time></span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" />{readingTime(post)} min read</span>
            </div>
            <h1 className="mt-4 text-3xl font-semibold leading-tight !text-white sm:text-4xl lg:text-5xl">{post.title}</h1>
            <Brush color="rgba(255,255,255,0.75)" className="mt-3 h-3 w-40" />
            <p className="mt-5 text-lg leading-relaxed text-white/80">{post.excerpt}</p>
            <p className="mt-4 font-semibold tracking-tight text-xl text-gold-soft">By Travenso Travel</p>
          </div>
        </header>
        <div className="container-site max-w-5xl">
          <div className="relative -mt-16 overflow-hidden rounded-[2rem] shadow-card ring-8 ring-white">
            <Img id={post.image} alt={post.imageAlt} priority sizes="(min-width: 1024px) 1000px, 100vw" maxW={1600} width={1600} height={800} className="aspect-[2/1] w-full object-cover" />
          </div>
        </div>

        <div className="container-site grid max-w-5xl gap-12 py-14 lg:grid-cols-[1fr_300px]">
          <div className="prose-travel max-w-none">
            {post.body.map((b, i) => {
              if (b.h2) return <Reveal key={i} as="h2" from="left">{b.h2}</Reveal>;
              if (b.p) return <Reveal key={i} as="p">{b.p}</Reveal>;
              if (b.ul) return <Reveal key={i} as="ul">{b.ul.map((li) => <li key={li}>{li}</li>)}</Reveal>;
              if (b.tip)
                return (
                  <aside key={i} className="mt-6 flex gap-3 rounded-2xl bg-gold-light p-5 text-[15px] leading-7 text-charcoal/85">
                    <Lightbulb className="mt-1 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                    <span><strong className="text-navy">Tip:</strong> {b.tip}</span>
                  </aside>
                );
              return null;
            })}
            <nav className="mt-14 grid gap-3 border-t border-navy/10 pt-8 sm:grid-cols-2" aria-label="More articles">
              {prev ? (
                <Link to={paths.post(prev.slug)} className="card group p-5 text-sm">
                  <span className="inline-flex items-center gap-1 text-xs text-charcoal/55"><ArrowLeft className="h-3.5 w-3.5" /> Previous</span>
                  <span className="mt-1 block font-semibold text-navy group-hover:text-gold-dark">{prev.title}</span>
                </Link>
              ) : <span />}
              {next && (
                <Link to={paths.post(next.slug)} className="card group p-5 text-right text-sm">
                  <span className="inline-flex items-center gap-1 text-xs text-charcoal/55">Next <ArrowRight className="h-3.5 w-3.5" /></span>
                  <span className="mt-1 block font-semibold text-navy group-hover:text-gold-dark">{next.title}</span>
                </Link>
              )}
            </nav>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start" aria-label="Related">
            {visa && (
              <Link to={paths.visaCountry(visa.slug)} className="card group block p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">Visa service</p>
                <p className="mt-2 font-semibold text-navy">{visa.country} visa assistance</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-navy group-hover:text-gold-dark">Enquire <ArrowRight className="h-4 w-4" /></span>
              </Link>
            )}
            {service && (
              <Reveal>
                <EnquiryForm variant="service" title="Need help?" subtitle="Ask about" context={{ productName: service.title, category: 'Travel service' }} extraFields={[]} compact />
              </Reveal>
            )}
          </aside>
        </div>
      </article>

      <section className="section bg-soft pt-16" aria-labelledby="more-posts">
        <div className="container-site">
          <h2 id="more-posts" className="heading-md">Keep reading</h2>
          <RevealGrid className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" cols={3}>
            {more.map((p) => <PostCard key={p.slug} post={p} />)}
          </RevealGrid>
        </div>
      </section>
      <CtaBand video={VIDEOS.desertSunset} />
    </>
  );
}