import { Link } from 'react-router-dom';
import { Compass, ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import { Reveal } from '../components/ui';
import { paths } from '../config/site';

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="The page you are looking for could not be found." path="/404/" noindex />
      <section className="flex min-h-[80vh] items-center bg-soft pt-32">
        <Reveal className="container-site max-w-2xl text-center">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold-light text-navy">
            <Compass className="h-9 w-9" aria-hidden="true" />
          </span>
          <p className="mt-6 font-display text-7xl font-medium text-navy">404</p>
          <h1 className="heading-lg mt-2">This page took a detour</h1>
          <p className="lead mt-4">The page may have moved. Let’s get you back on route.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn-primary">Back to Home</Link>
            <Link to={paths.tours} className="btn-outline">Tour Packages <ArrowRight className="h-4 w-4" /></Link>
            <Link to={paths.visa} className="btn-outline">Visa Services</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}