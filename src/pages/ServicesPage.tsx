import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { services } from '../data/services';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/MotionPrimitives';
import { ServiceIcon } from '../components/ServiceIcon';
import { CtaBanner } from '../components/CtaBanner';

export function ServicesPage() {
  return (
    <>
      <SeoHead
        title="Services | Website Development, SEO & Digital Marketing — Zentro Labs"
        description="Explore Zentro Labs services: Website Development, E-commerce Solutions, Social Media Management, Digital Marketing, SEO, Branding, Business Automation, and AI & Technology Solutions in Pondicherry."
        path="/services"
      />

      <section className="bg-editorial-grid-dark border-b border-[#E9ECEF]/15 bg-[#212529] py-20 text-[#E9ECEF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-widest text-[#FB5607] uppercase">
              Services
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-[#E9ECEF] sm:text-5xl lg:text-6xl">
              Professional Digital Solutions, Tailored to Your Stage of Growth.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#E9ECEF]/75">
              We position our work to be professional, thoughtful, and budget-friendly—giving
              businesses strong technical foundations and creative execution without agency
              bloat.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#E9ECEF] py-20 text-[#212529] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={(index % 2) * 0.06}>
                <article
                  id={service.id}
                  className="flex h-full scroll-mt-24 flex-col rounded-sm border border-[#212529]/15 bg-[#F4F6F8] p-7 transition-colors duration-300 hover:border-[#8338EC] sm:p-8"
                >
                  <div className="flex items-center justify-between border-b border-[#212529]/10 pb-5">
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#212529] text-[#FB5607]">
                        <ServiceIcon name={service.iconName} className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#8338EC]">
                          SERVICE {service.number}
                        </span>
                        <h2 className="font-display text-2xl font-bold text-[#212529]">
                          {service.title}
                        </h2>
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-[#212529]/85">
                    {service.description}
                  </p>

                  <div className="mt-5 rounded-sm border-l-2 border-[#FB5607] bg-[#E9ECEF]/70 p-4">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#212529]/60 uppercase">
                      Business Value
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#212529]/85">
                      {service.businessValue}
                    </p>
                  </div>

                  <ul className="mt-6 flex-1 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#212529]/80"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#8338EC]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 border-t border-[#212529]/10 pt-5">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 rounded-sm bg-[#212529] px-5 py-3 text-xs font-semibold tracking-wider text-[#E9ECEF] uppercase transition-colors hover:bg-[#FB5607]"
                    >
                      <span>Enquire About {service.title}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
