import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Info,
} from 'lucide-react';
import { projects } from '../data/projects';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : undefined;

  if (!project) {
    return (
      <>
        <SeoHead
          title="Case Study Not Found | Zentro Labs"
          description="The requested project case study could not be found."
          path={`/work/${slug ?? ''}`}
        />
        <section className="bg-[#212529] py-28 text-[#E9ECEF]">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <p className="font-mono text-xs tracking-widest text-[#FB5607] uppercase">
              404 · Project Not Found
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold">
              We Couldn’t Find That Case Study
            </h1>
            <p className="mt-4 text-[#E9ECEF]/75">
              Return to our portfolio to explore our active and featured projects.
            </p>
            <Link
              to="/work"
              className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[#FB5607] px-6 py-3.5 text-sm font-semibold tracking-wider text-[#E9ECEF] uppercase"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Our Work</span>
            </Link>
          </div>
        </section>
      </>
    );
  }

  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <SeoHead
        title={`${project.name} Case Study | Zentro Labs`}
        description={project.shortOverview}
        path={`/work/${project.slug}`}
        type="article"
      />

      {/* Case Study Hero */}
      <section className="bg-editorial-grid-dark border-b border-[#E9ECEF]/15 bg-[#212529] py-16 text-[#E9ECEF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#E9ECEF]/70 uppercase transition-colors hover:text-[#FB5607]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Our Work</span>
          </Link>

          <Reveal>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="rounded-sm border border-[#E9ECEF]/20 bg-[#282D32] px-3 py-1 font-mono text-xs font-semibold text-[#FB5607]">
                PROJECT {project.number}
              </span>
              <span className="rounded-sm bg-[#8338EC] px-3 py-1 font-mono text-xs font-medium text-[#E9ECEF]">
                {project.statusLabel}
              </span>
              <span className="font-mono text-xs text-[#E9ECEF]/65">{project.category}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[#E9ECEF] sm:text-5xl lg:text-6xl">
              {project.name}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#E9ECEF]/80 sm:text-xl">
              {project.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to={`/contact?service=${encodeURIComponent(project.categories[0] ?? 'Website Development')}`}
                className="inline-flex items-center gap-2 rounded-sm bg-[#FB5607] px-6 py-3.5 text-sm font-semibold tracking-wider text-[#E9ECEF] uppercase transition-colors hover:bg-[#FB5607]/90"
              >
                <span>{project.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#E9ECEF]/25 px-6 py-3.5 text-sm font-semibold tracking-wider text-[#E9ECEF] uppercase transition-colors hover:border-[#8338EC]"
                >
                  <span>{project.liveUrlLabel ?? 'Visit Website'}</span>
                  <ExternalLink className="h-4 w-4 text-[#8338EC]" aria-hidden="true" />
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-12 overflow-hidden rounded-sm border border-[#E9ECEF]/15 bg-[#282D32]">
              <img
                src={project.coverImage}
                alt={project.coverAlt}
                className="aspect-[16/9] w-full object-cover object-top"
              />
              {project.isPlaceholderCover && (
                <div className="flex items-center gap-2 border-t border-[#E9ECEF]/10 bg-[#212529] px-5 py-3 font-mono text-xs text-[#E9ECEF]/60">
                  <Info className="h-4 w-4 shrink-0 text-[#8338EC]" aria-hidden="true" />
                  <span>Project visual preview — actual media assets can be updated anytime.</span>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Breakdown */}
      <section className="bg-[#E9ECEF] py-20 text-[#212529] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold tracking-widest text-[#8338EC] uppercase">
                Scope &amp; Deliverables
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#212529]">
                Work Showcased
              </h2>

              <ul className="mt-7 space-y-3.5">
                {project.workShowcased.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-sm border border-[#212529]/12 bg-[#F4F6F8] p-4"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#FB5607]"
                      aria-hidden="true"
                    />
                    <span className="text-base font-medium text-[#212529]">{item}</span>
                  </li>
                ))}
              </ul>

              {project.contextNote && (
                <div className="mt-6 flex items-start gap-3 rounded-sm border border-[#8338EC]/40 bg-[#F4F6F8] p-4 text-sm text-[#212529]/80">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8338EC]"
                    aria-hidden="true"
                  />
                  <span>{project.contextNote}</span>
                </div>
              )}
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-sm border border-[#212529]/15 bg-[#F4F6F8] p-7">
                <p className="font-mono text-xs font-semibold tracking-widest text-[#8338EC] uppercase">
                  Disciplines &amp; Capabilities
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#212529]">
                  Services &amp; Technologies Involved
                </h3>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.servicesAndTech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-[#212529]/15 bg-[#E9ECEF] px-3 py-1.5 font-mono text-xs font-medium text-[#212529]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.liveUrl && (
                  <div className="mt-8 border-t border-[#212529]/10 pt-6">
                    <p className="font-mono text-xs text-[#212529]/60 uppercase">
                      Live Destination
                    </p>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 font-display text-base font-bold text-[#8338EC] underline-offset-4 hover:underline"
                    >
                      <span>{project.liveUrl}</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <div className="mt-8 border-t border-[#212529]/10 pt-6">
                  <Link
                    to="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#FB5607] px-5 py-3.5 text-xs font-semibold tracking-wider text-[#E9ECEF] uppercase transition-colors hover:bg-[#FB5607]/90"
                  >
                    <span>Start a Project With Zentro Labs</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Previous / Next Navigation */}
          <div className="mt-16 grid gap-4 border-t border-[#212529]/15 pt-10 sm:grid-cols-2">
            <Link
              to={`/work/${prevProject.slug}`}
              className="group flex items-center justify-between rounded-sm border border-[#212529]/15 bg-[#F4F6F8] p-5 transition-colors hover:border-[#8338EC]"
            >
              <div>
                <p className="font-mono text-xs text-[#212529]/55 uppercase">
                  Previous Project
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#212529] group-hover:text-[#FB5607]">
                  {prevProject.name}
                </p>
              </div>
              <ArrowLeft
                className="h-5 w-5 text-[#212529]/60 group-hover:text-[#FB5607]"
                aria-hidden="true"
              />
            </Link>

            <Link
              to={`/work/${nextProject.slug}`}
              className="group flex items-center justify-between rounded-sm border border-[#212529]/15 bg-[#F4F6F8] p-5 text-right transition-colors hover:border-[#8338EC]"
            >
              <ArrowRight
                className="h-5 w-5 text-[#212529]/60 group-hover:text-[#FB5607]"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-xs text-[#212529]/55 uppercase">
                  Next Project
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#212529] group-hover:text-[#FB5607]">
                  {nextProject.name}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
