import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Zentro Labs"
        description="The page you requested could not be found on Zentro Labs."
        path="/404"
      />
      <section className="bg-editorial-grid-dark bg-[#212529] py-28 text-[#E9ECEF]">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#FB5607] uppercase">
            404 · Page Not Found
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
            This Page Doesn’t Exist
          </h1>
          <p className="mt-4 text-base text-[#E9ECEF]/75">
            Explore our services, case studies, or start a conversation from the home page.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[#FB5607] px-6 py-3.5 text-sm font-semibold tracking-wider text-[#E9ECEF] uppercase transition-colors hover:bg-[#FB5607]/90"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </>
  );
}
