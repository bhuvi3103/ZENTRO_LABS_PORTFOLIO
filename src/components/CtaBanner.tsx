import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/site';
import { Reveal } from './MotionPrimitives';

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
}

export function CtaBanner({
  eyebrow = 'Ready When You Are',
  title = 'Have a Project in Mind? Let’s Build Something Great.',
  description = 'Whether you are launching your first website, strengthening local search visibility in Pondicherry, or exploring AI and automation, we build thoughtful, budget-friendly solutions.',
  primaryLabel = 'Start a Project',
  primaryTo = '/contact',
}: CtaBannerProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Zentro Labs, I would like to discuss starting a project.'
  );

  return (
    <section className="border-t border-[#E9ECEF]/15 bg-[#212529] py-20 text-[#E9ECEF] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-sm border border-[#E9ECEF]/15 bg-[#282D32] p-8 sm:p-12 lg:p-16">
            <div
              className="pointer-events-none absolute top-0 right-0 h-1 w-48 bg-[#FB5607]"
              aria-hidden="true"
            />
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs font-semibold tracking-widest text-[#FB5607] uppercase">
                  {eyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#E9ECEF] sm:text-4xl lg:text-5xl">
                  {title}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E9ECEF]/75 sm:text-lg">
                  {description}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                <Link
                  to={primaryTo}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#FB5607] px-6 py-3.5 text-sm font-semibold tracking-wider text-[#E9ECEF] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FB5607]/90 lg:w-full lg:max-w-xs"
                >
                  <span>{primaryLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#E9ECEF]/25 px-6 py-3.5 text-sm font-semibold tracking-wider text-[#E9ECEF] uppercase transition-colors hover:border-[#8338EC] hover:text-[#E9ECEF] lg:w-full lg:max-w-xs"
                >
                  <MessageCircle className="h-4 w-4 text-[#FB5607]" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
