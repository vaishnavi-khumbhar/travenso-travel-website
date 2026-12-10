import { useEffect, useRef } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AssistantWidget from '../assistant/AssistantWidget';
import { EnquiryProvider } from '../components/EnquiryModal';
import FloatingActions from '../components/FloatingActions';
import FloatingContact from '../components/FloatingContact';
import MobileActionBar from '../components/MobileActionBar';
import { organizationSchema, websiteSchema } from '../utils/schema';
import { Logo } from '../components/ui';

/** Scroll to top on navigation, or to the #hash target (e.g. #enquire). */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }));
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/** First-load preloader: pure CSS (works in prerendered HTML, hides itself, skipped for reduced motion). */
function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="text-center">
        <Logo className="preloader__logo h-auto" />
        <div className="preloader__bar"><span /></div>
      </div>
    </div>
  );
}

/**
 * Smooth fade/slide between routes. The first page is not faded in (keeps the prerendered HTML visible),
 * but AnimatePresence keeps `initial` enabled so every scroll-reveal inside the page still animates.
 */
function PageTransition() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const first = useRef(true);
  useEffect(() => { first.current = false; }, []);
  return (
    <AnimatePresence mode="wait">
      <m.div
        key={pathname}
        initial={first.current ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
        exit={{ opacity: 0, y: -12, transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } }}
      >
        {outlet}
      </m.div>
    </AnimatePresence>
  );
}

export default function Layout() {
  return (
    <EnquiryProvider>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(organizationSchema())}</script>
        <script type="application/ld+json">{JSON.stringify(websiteSchema())}</script>
      </Helmet>
      <Preloader />
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageTransition />
      </main>
      <Footer />
      <FloatingContact />
      <FloatingActions />
      <AssistantWidget />
      <MobileActionBar />
    </EnquiryProvider>
  );
}