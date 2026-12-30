import Layout from './layouts/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Tours from './pages/Tours';
import TourDetail from './pages/TourDetail';
import Visa from './pages/Visa';
import VisaDetail from './pages/VisaDetail';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import Careers from './pages/Careers';
import NotFound from './pages/NotFound';
import Legal from './pages/Legal';

/**
 * Route table. Detail routes are data-driven (:slug) — adding an entry to
 * src/data/*.js creates the page, its sitemap entry and its prerendered HTML.
 */
export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about-us', element: <About /> },
      { path: 'tours', element: <Tours /> },
      { path: 'tours/:slug', element: <TourDetail /> },
      { path: 'visa', element: <Visa /> },
      { path: 'visa/:slug', element: <VisaDetail /> },
      { path: 'our-services', element: <Services /> },
      { path: 'our-services/:slug', element: <ServiceDetail /> },
      { path: 'blog', element: <Blog /> },
      { path: 'blog/:slug', element: <BlogPost /> },
      { path: 'contact', element: <Contact /> },
      { path: 'careers', element: <Careers /> },
      { path: 'privacy-policy', element: <Legal type="privacy" /> },
      { path: 'terms-and-conditions', element: <Legal type="terms" /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];