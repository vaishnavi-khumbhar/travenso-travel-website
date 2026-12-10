import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { m } from 'framer-motion';
import { Target, Eye, ArrowRight, Quote, Award } from 'lucide-react';
import Seo from '../components/Seo';
import { VIDEOS } from '../config/media';
import { PageHero } from '../components/PageParts';
import Testimonials from '../components/Testimonials';
import { Img, Icon, Reveal, SectionHeading, RevealGrid, imgReveal, Stagger, StaggerItem } from '../components/ui';
import { WordReveal, VideoBackground } from '../components/motion';
import { COMPANY, LEADERSHIP, WHY_CHOOSE } from '../data/company';
import { services } from '../data/services';
import { paths, absoluteUrl, asset } from '../config/site';
import { PHOTOS, unsplash } from '../utils/images';
import { breadcrumbSchema } from '../utils/schema';
import { BUSINESS_LEGAL_NAME } from '../config/business';

const crumbs = [
  { label: 'Home', to: paths.home },
  { label: 'About Us', to: paths.about },
];

export default function About() {
  const aboutPage = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Travenso Travel',
    url: absoluteUrl(paths.about),
    mainEntity: {
      '@type': 'TravelAgency',
      name: BUSINESS_LEGAL_NAME,
      employee: LEADERSHIP.map((p) => ({ '@type': 'Person', name: p.name, jobTitle: p.role })),
    },
  };

  return (
    <>
      <Seo
        title="About Us — 25+ Years of Travel Expertise"
        description="Travenso Travel LLP is a Pune-based travel company creating handcrafted journeys for individuals, families, corporates and colleges, backed by 25+ years of experience."
        path={paths.about}
        image={unsplash(PHOTOS.sunsetFriends, 1200, 70, 630)}
        jsonLd={[breadcrumbSchema(crumbs), aboutPage]}
      />
      <PageHero
        crumbs={crumbs}
        video={VIDEOS.waterfallCliff}
        eyebrow="About Travenso"
        title="We don’t just plan trips. We craft experiences for a lifetime."
        subtitle={COMPANY.intro}
        image={PHOTOS.sunsetFriends}
        imageAlt="Friends with arms around each other watching a sunset"
        tall
      />

      <section className="section-tight" aria-labelledby="story-heading">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal><span className="eyebrow">Our story</span></Reveal>
            <h2 id="story-heading" className="heading-lg mt-4"><WordReveal text="A premium travel brand, built on experience" inView /></h2>
            <Stagger>
              {COMPANY.story.map((p) => (
                <StaggerItem key={p} as="p" className="mt-5 text-[16.5px] leading-8 text-charcoal/80">{p}</StaggerItem>
              ))}
            </Stagger>
          </div>
          <Reveal delay={0.1} className="group relative mb-14">
            <m.div
              className="overflow-hidden rounded-[2rem] shadow-card"
              initial={{ clipPath: 'inset(0 0 100% 0 round 2rem)' }}
              whileInView={{ clipPath: 'inset(0 0 0% 0 round 2rem)' }}
              viewport={{ once: true, margin: '0px 0px -80px 0px' }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <m.img
                  {...imgReveal}
                  src={asset('/images/about-team.jpg')}
                  alt="Travenso Travel team in a business meeting around a conference table"
                  width="1024"
                  height="585"
                  loading="lazy"
                  decoding="async"
                  className="img-anim block aspect-[1024/585] w-full object-cover"
                />
            </m.div>
            <div className="absolute -bottom-14 left-4 flex items-center gap-4 rounded-2xl bg-navy p-5 text-white shadow-card sm:left-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10"><Award className="h-6 w-6 text-white" aria-hidden="true" /></span>
              <div>
                <p className="text-3xl font-semibold text-white"><CountUp to={parseInt(COMPANY.yearsExperience, 10)} suffix="+" /></p>
                <p className="text-xs uppercase tracking-wider text-white/70">Years of global experience</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="section-tight relative overflow-hidden bg-soft" aria-label="Vision and mission">
        <div className="container-site relative">
          <SectionHeading eyebrow="Our purpose" title="Vision & mission" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              { icon: Eye, no: '01', title: 'Our vision', text: COMPANY.vision },
              { icon: Target, no: '02', title: 'Our mission', text: COMPANY.mission },
            ].map((b, i) => (
              <m.article
                key={b.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-full overflow-hidden rounded-2xl border border-navy/10 bg-white p-8 shadow-soft transition duration-500 hover:-translate-y-2 hover:border-navy/30 hover:shadow-card sm:p-10"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-navy transition-transform duration-500 ease-out group-hover:scale-x-100" aria-hidden="true" />
                <span className="absolute right-8 top-7 text-sm font-medium tracking-[0.2em] text-navy/30">{b.no}</span>
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <span className="absolute inset-0 animate-ping rounded-full bg-navy/10 [animation-duration:2.6s]" aria-hidden="true" />
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-navy text-white transition duration-700 group-hover:rotate-[360deg] group-hover:scale-110">
                    <b.icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="relative mt-6 font-display text-[2rem] font-medium text-navy sm:text-[2.3rem]"><WordReveal text={b.title} inView /></h3>
                <m.span
                  className="relative mt-3 block h-0.5 rounded-full bg-navy transition-all duration-500 group-hover:!w-24"
                  initial={{ width: 0 }}
                  whileInView={{ width: 56 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 + i * 0.15 }}
                  aria-hidden="true"
                />
                <p className="relative mt-5 text-[17px] leading-8 text-charcoal/80">{b.text}</p>
              </m.article>
            ))}
          </div>
          <Reveal from="zoom" className="mt-6">
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-20 text-center sm:px-12 sm:py-28">
              <VideoBackground clips={[VIDEOS.riceFields]} overlay="deep" className="-z-10" />
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full animate-sweep bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />
              <Quote className="mx-auto h-7 w-7 text-white/50" aria-hidden="true" />
              <p className="relative mx-auto mt-4 max-w-3xl font-display text-[1.9rem] italic leading-tight !text-white sm:text-[2.8rem]"><WordReveal text={COMPANY.theme} inView stagger={0.05} /></p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-tight" aria-labelledby="values-heading">
        <div className="container-site">
          <SectionHeading eyebrow="What we stand for" id="values-heading" title="Our values" />
          <RevealGrid className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5" cols={5}>
            {COMPANY.values.map((v, i) => (
              <div key={v.title} className="group relative flex h-full flex-col items-center overflow-hidden rounded-3xl bg-white px-5 pb-7 pt-9 text-center shadow-card ring-1 ring-navy/10 transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-dusk transition duration-500 group-hover:scale-y-100" aria-hidden="true" />
                <span className="absolute left-4 top-3 font-serif text-sm font-semibold text-navy/50 transition group-hover:text-white/60">{String(i + 1).padStart(2, '0')}</span>
                <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-light text-flame ring-8 ring-gold-light/50 transition duration-500 group-hover:bg-sunset group-hover:text-white group-hover:ring-white/10">
                  <Icon name={v.icon} className="h-7 w-7" />
                </span>
                <h3 className="relative mt-5 text-[15px] font-semibold leading-snug text-navy transition group-hover:!text-white sm:text-base">{v.title}</h3>
                <span className="relative mt-3 h-1 w-8 rounded-full bg-navy transition-all duration-500 group-hover:w-14 group-hover:bg-white" aria-hidden="true" />
              </div>
            ))}
          </RevealGrid>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-tight bg-white" aria-labelledby="leadership-heading">
        <div className="container-site">
          <SectionHeading eyebrow="Our leadership" id="leadership-heading" title="The people behind your journeys" text="Experienced leaders who personally oversee every partnership, process and traveller experience at Travenso Travel." />
          <div className="mt-12 space-y-8">
            {LEADERSHIP.map((p, idx) => (
              <m.article
                key={p.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -80px 0px' }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`group grid overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-soft transition duration-500 hover:shadow-card ${idx % 2 ? 'lg:grid-cols-[1fr_320px]' : 'lg:grid-cols-[320px_1fr]'}`}
              >
                <div className={`flex items-center justify-center bg-white px-8 pb-2 pt-8 lg:py-10 ${idx % 2 ? 'lg:order-2' : ''}`}>
                  <m.div
                    initial={{ opacity: 0, scale: 0.92, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="h-72 w-56 overflow-hidden rounded-2xl border-4 border-navy bg-white shadow-card">
                      <TeamPhoto person={p} />
                    </div>
                    <div className="mt-5 text-center lg:hidden">
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-navy/60">{p.role}</p>
                      <p className="mt-1 text-xl font-semibold text-navy">{p.name}</p>
                    </div>
                  </m.div>
                </div>
                <div className="flex flex-col px-6 pb-7 pt-4 sm:px-9 sm:pb-9 lg:p-10">
                  <div className="hidden lg:block">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-navy/60">{p.role}</p>
                    <h3 className="mt-2 font-display text-[2.3rem] font-medium text-navy"><WordReveal text={p.name} inView /></h3>
                    <m.span
                      className="mt-4 block h-0.5 rounded-full bg-navy"
                      initial={{ width: 0 }}
                      whileInView={{ width: 56 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="sr-only lg:hidden">{p.name}</h3>
                  {(p.bio ? [p.bio[0]] : [p.summary]).map((para, i) => (
                    <m.p
                      key={i}
                      className={`${i === 0 ? 'mt-0 lg:mt-6' : 'mt-5'} text-[15px] leading-7 text-charcoal/80 sm:text-[15.5px]`}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
                    >
                      {para}
                    </m.p>
                  ))}
                  <div className="mt-7 border-t border-navy/10 pt-6">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-charcoal/50">Areas of focus</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {p.focus.map((f, i) => (
                        <m.li
                          key={f}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: 0.35 + i * 0.07 }}
                          className="rounded-full border border-navy/15 bg-soft px-4 py-2 text-sm text-navy"
                        >
                          {f}
                        </m.li>
                      ))}
                    </ul>
                  </div>
                  <blockquote className="mt-6 flex gap-3 rounded-xl border-l-2 border-navy bg-gold-light/70 px-5 py-4 text-[15px] italic leading-7 text-navy">
                    <Quote className="mt-1 h-4 w-4 shrink-0 text-navy/50" aria-hidden="true" />
                    <span>{p.motto}</span>
                  </blockquote>
                </div>
              </m.article>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section-tight bg-soft" aria-labelledby="why-about-heading">
        <div className="container-site">
          <SectionHeading eyebrow="Why choose us" id="why-about-heading" title="Why travellers choose Travenso" />
          <RevealGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" cols={3}>
            {WHY_CHOOSE.map((w, i) => (
              <div key={w.title} className="group relative h-full overflow-hidden rounded-3xl bg-white p-8 shadow-card ring-1 ring-navy/10 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:ring-navy/30">
                <span className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-sunset transition duration-500 group-hover:scale-x-100" aria-hidden="true" />
                <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-gold-soft shadow-lg transition duration-500 group-hover:bg-sunset group-hover:text-white">
                  <Icon name={w.icon} className="h-7 w-7" />
                </span>
                <h3 className="relative mt-6 font-display text-[1.6rem] font-medium text-navy">{w.title}</h3>
                <p className="relative mt-2 text-[15px] leading-7 text-charcoal/70">{w.text}</p>
              </div>
            ))}
          </RevealGrid>
          <Reveal className="mt-12 rounded-[2rem] bg-white p-8 shadow-card ring-1 ring-navy/10">
            <h3 className="font-display text-[1.8rem] font-medium">What we offer</h3>
            <Stagger as="ul" className="mt-4 flex flex-wrap gap-2">
              {services.map((s) => (
                <StaggerItem as="li" key={s.slug}>
                  <Link to={paths.service(s.slug)} className="inline-flex items-center gap-1 rounded-full bg-soft px-4 py-2 text-sm font-medium text-navy ring-1 ring-navy/10 transition hover:bg-navy hover:text-white">
                    {s.title} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </div>
      </section>

      <Testimonials className="!py-12 sm:!py-14 lg:!py-16" />
    </>
  );
}

/** Team photo; falls back to initials if the image file is missing. */
function TeamPhoto({ person }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed || !person.photo) {
    return (
      <span className="flex h-full w-full items-center justify-center bg-navy text-4xl font-semibold text-white" aria-hidden="true">
        {person.name.split(' ').map((w) => w[0]).join('')}
      </span>
    );
  }
  return (
    <m.img
      ref={ref}
      {...imgReveal}
      src={asset(person.photo)}
      alt={`${person.name}, ${person.role} at Travenso Travel`}
      width="320"
      height="360"
      loading="lazy"
      onError={() => setFailed(true)}
      className="img-anim h-full w-full object-cover object-top"
    />
  );
}

/** Counts up from 0 when it scrolls into view (renders the final number for SEO / no-JS). */
function CountUp({ to, suffix = '', duration = 1.6 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - start) / (duration * 1000));
        setVal(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      setVal(0);
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);
  return <span ref={ref} className="tabular-nums">{val}{suffix}</span>;
}