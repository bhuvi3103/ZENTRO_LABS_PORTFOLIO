import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Layers, Sparkles, Target } from 'lucide-react';
import { siteConfig } from '../config/site';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { aboutContent } from '../data/about';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/MotionPrimitives';
import { ServiceIcon } from '../components/ServiceIcon';
import { ProjectCard } from '../components/ProjectCard';
import { CtaBanner } from '../components/CtaBanner';

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

export function HomePage() {
  const prefersReduced = useReducedMotion();
  const featuredProjects = projects.filter((p) => p.featuredOnHome);

  return (
    <>
      <SeoHead
        title="Zentro Labs | Website Development, SEO & Digital Agency in Pondicherry"
        description="Building Digital Experiences. Empowering Business Growth. Zentro Labs is a digital solutions and creative technology agency in Pondicherry specializing in website development, SEO, digital marketing, and AI solutions."
        path="/"
      />

      {/* HERO SECTION */}
      <section className="bg-editorial-grid-dark relative overflow-hidden border-b border-[#E9ECEF]/15 bg-[#212529] text-[#E9ECEF]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Copy */}
            <div className="lg:col-span-7">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: HERO_EASE }}
                className="inline-flex items-center gap-2.5 rounded-sm border border-[#E9ECEF]/15 bg-[#282D32] px-3.5 py-1.5"
              >
                <span className="h-2 w-2 rounded-full bg-[#FB5607]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-widest text-[#E9ECEF]/85 uppercase">
                  Digital Solutions &amp; Creative Technology · Pondicherry
                </span>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 1, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: HERO_EASE }}
                className="mt-6 font-display text-4xl font-bold tracking-tight text-[#E9ECEF] sm:text-5xl lg:text-6xl lg:leading-[1.06]"
              >
                Building Digital Experiences.{' '}
                <span className="text-[#FB5607]">Empowering</span> Business Growth.
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 1, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06, ease: HERO_EASE }}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-[#E9ECEF]/80 sm:text-xl"
              >
                We combine technology, creativity and strategy to help businesses build a
                stronger digital presence.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 1, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: HERO_EASE }}
                className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#FB5607] px-7 py-4 text-sm font-semibold tracking-wider text-[#E9ECEF] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FB5607]/90"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#E9ECEF]/25 bg-[#282D32]/60 px-7 py-4 text-sm font-semibold tracking-wider text-[#E9ECEF] uppercase transition-all duration-200 hover:border-[#8338EC] hover:bg-[#282D32]"
                >
                  <span>Explore Our Work</span>
                  <ArrowRight className="h-4 w-4 text-[#8338EC]" aria-hidden="true" />
                </Link>
              </motion.div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E9ECEF]/10 pt-6 font-mono text-xs text-[#E9ECEF]/60 uppercase"
              >
                <span>Strategy</span>
                <span className="text-[#FB5607]">/</span>
                <span>Creativity</span>
                <span className="text-[#8338EC]">/</span>
                <span>Technology</span>
                <span className="text-[#FB5607]">/</span>
                <span>Growth</span>
              </motion.div>
            </div>

            {/* Hero Brand Composition */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 1, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: HERO_EASE }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-sm border border-[#E9ECEF]/15 bg-[#282D32] p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-[#E9ECEF]/10 pb-4">
                  <span className="font-mono text-xs tracking-widest text-[#E9ECEF]/55 uppercase">
                    Studio Identity
                  </span>
                  <span className="rounded-sm bg-[#8338EC]/20 px-2.5 py-1 font-mono text-[11px] font-medium text-[#E9ECEF] border border-[#8338EC]/50">
                    ZENTRO LABS
                  </span>
                </div>

                <div className="my-8 flex items-center justify-center rounded-sm border border-[#E9ECEF]/10 bg-[#212529] px-8 py-12">
                  <motion.img
                    src={siteConfig.logo.src}
                    alt={siteConfig.logo.alt}
                    className="h-36 w-auto object-contain sm:h-44"
                    width={240}
                    height={180}
                    animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                    transition={
                      prefersReduced
                        ? undefined
                        : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
                    }
                  />
                </div>

                <div className="grid grid-cols-3 gap-3 text-left">
                  <div className="rounded-sm border border-[#E9ECEF]/10 bg-[#212529] p-3">
                    <Layers className="h-4 w-4 text-[#FB5607]" aria-hidden="true" />
                    <p className="mt-2 font-display text-xs font-semibold text-[#E9ECEF]">
                      Web &amp; SEO
                    </p>
                  </div>
                  <div className="rounded-sm border border-[#E9ECEF]/10 bg-[#212529] p-3">
                    <Sparkles className="h-4 w-4 text-[#8338EC]" aria-hidden="true" />
                    <p className="mt-2 font-display text-xs font-semibold text-[#E9ECEF]">
                      Creative
                    </p>
                  </div>
                  <div className="rounded-sm border border-[#E9ECEF]/10 bg-[#212529] p-3">
                    <Target className="h-4 w-4 text-[#FB5607]" aria-hidden="true" />
                    <p className="mt-2 font-display text-xs font-semibold text-[#E9ECEF]">
                      AI &amp; Tech
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SHORT AGENCY INTRO (CRISP ASH LIGHT BAND) */}
      <section className="bg-editorial-grid-light border-b border-[#212529]/15 bg-[#E9ECEF] py-20 text-[#212529] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-4">
              <p className="font-mono text-xs font-semibold tracking-widest text-[#8338EC] uppercase">
                About Zentro Labs
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#212529] sm:text-4xl">
                Built for Clarity, Craft, and Business Value.
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-8">
              <p className="text-lg leading-relaxed text-[#212529]/85 sm:text-xl">
                {aboutContent.leadDescription}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#212529]/70">
                {aboutContent.supportingDescription}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {aboutContent.pillars.map((pillar) => (
                  <div
                    key={pillar.label}
                    className="rounded-sm border border-[#212529]/15 bg-[#F4F6F8] p-5"
                  >
                    <h3 className="font-display text-base font-bold text-[#212529]">
                      {pillar.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#212529]/75">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-display text-sm font-bold tracking-wider text-[#212529] uppercase transition-colors hover:text-[#FB5607]"
                >
                  <span>Discover Our Approach</span>
                  <ArrowRight className="h-4 w-4 text-[#FB5607]" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="border-b border-[#E9ECEF]/15 bg-[#212529] py-20 text-[#E9ECEF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-semibold tracking-widest text-[#FB5607] uppercase">
                  Capabilities
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#E9ECEF] sm:text-4xl">
                  Digital Services Designed to Scale With You
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 self-start rounded-sm border border-[#E9ECEF]/20 px-5 py-3 text-xs font-semibold tracking-wider text-[#E9ECEF] uppercase transition-colors hover:border-[#FB5607] hover:text-[#FB5607] md:self-auto"
              >
                <span>View All Services</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <Link
                  to={`/services#${service.id}`}
                  className="group flex h-full flex-col rounded-sm border border-[#E9ECEF]/15 bg-[#282D32] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FB5607]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E9ECEF]/15 bg-[#212529] text-[#FB5607] transition-colors group-hover:border-[#FB5607] group-hover:bg-[#FB5607] group-hover:text-[#E9ECEF]">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-[#E9ECEF]/45">{service.number}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#E9ECEF] transition-colors group-hover:text-[#FB5607]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#E9ECEF]/70">
                    {service.shortSummary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-[#8338EC] group-hover:text-[#E9ECEF]">
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK (LIGHT EDITORIAL SURFACE FOR VISUAL CONTRAST) */}
      <section className="bg-[#E9ECEF] py-20 text-[#212529] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-semibold tracking-widest text-[#8338EC] uppercase">
                  Selected Portfolio
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#212529] sm:text-4xl">
                  Real Projects Across Web, Creative &amp; AI
                </h2>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 self-start rounded-sm border border-[#212529]/25 px-5 py-3 text-xs font-semibold tracking-wider text-[#212529] uppercase transition-colors hover:border-[#FB5607] hover:bg-[#FB5607] hover:text-[#E9ECEF] md:self-auto"
              >
                <span>View Portfolio</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.06}>
                <ProjectCard project={project} theme="light" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
