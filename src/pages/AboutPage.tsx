import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { aboutContent } from '../data/about';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Zentro Labs | Digital Solutions Studio in Pondicherry"
        description="Zentro Labs is a digital solutions studio in Pondicherry helping businesses establish, improve, and grow their digital presence through technology, creative design, and strategic digital solutions."
        path="/about"
      />

      {/* Editorial Header */}
      <section className="bg-editorial-grid-dark border-b border-[#E9ECEF]/15 bg-[#212529] py-20 text-[#E9ECEF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-widest text-[#FB5607] uppercase">
              About Us
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-[#E9ECEF] sm:text-5xl lg:text-6xl">
              {aboutContent.headline}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#E9ECEF]/80 sm:text-xl">
              {aboutContent.leadDescription}
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#E9ECEF]/65">
              {aboutContent.supportingDescription}
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {aboutContent.pillars.map((pillar, idx) => (
              <Reveal key={pillar.label} delay={idx * 0.06}>
                <div className="h-full rounded-sm border border-[#E9ECEF]/15 bg-[#282D32] p-7">
                  <span className="font-mono text-xs font-semibold text-[#8338EC]">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold text-[#E9ECEF]">
                    {pillar.label}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#E9ECEF]/75">
                    {pillar.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#E9ECEF] py-20 text-[#212529] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="font-mono text-xs font-semibold tracking-widest text-[#8338EC] uppercase">
                Our Approach
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#212529] sm:text-4xl">
                A Structured Five-Step Way of Working
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#212529]/75">
                Every business starts from a different stage. Our process keeps strategy,
                design, and engineering aligned so nothing is built without purpose.
              </p>
              <div className="mt-8">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#212529] px-5 py-3 text-xs font-semibold tracking-wider text-[#E9ECEF] uppercase transition-colors hover:bg-[#FB5607]"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="space-y-4 lg:col-span-8">
              {aboutContent.approachSteps.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 0.05}>
                  <div className="flex flex-col gap-4 rounded-sm border border-[#212529]/15 bg-[#F4F6F8] p-6 sm:flex-row sm:items-start sm:gap-6">
                    <div className="flex items-center gap-3 sm:w-20 sm:shrink-0">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#212529] font-mono text-sm font-bold text-[#FB5607]">
                        {item.step}
                      </span>
                    </div>
                    <div>
                      <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[#212529]">
                        <span>{item.title}</span>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#212529]/75 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-16 rounded-sm border border-[#212529]/15 bg-[#F4F6F8] p-8 sm:p-10">
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  {
                    title: 'Practical & Transparent',
                    text: 'Clear scopes, realistic timelines, and straightforward communication from discovery to launch.',
                  },
                  {
                    title: 'Professional & Budget-Friendly',
                    text: 'Agency-grade engineering and visual design structured to fit growing businesses without unnecessary overhead.',
                  },
                  {
                    title: 'Built to Evolve',
                    text: 'Clean codebases, structured SEO metadata, and modular content systems that remain easy to maintain.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-1 h-5 w-5 shrink-0 text-[#8338EC]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#212529]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#212529]/75">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
