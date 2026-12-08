import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/MotionPrimitives';
import { ProjectCard } from '../components/ProjectCard';
import { CtaBanner } from '../components/CtaBanner';

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Website & SEO' },
  { id: 'marketing', label: 'Social & Marketing' },
  { id: 'tech', label: 'Technology & AI' },
] as const;

type FilterId = (typeof FILTERS)[number]['id'];

function matchesFilter(slug: string, filter: FilterId): boolean {
  if (filter === 'all') return true;
  if (filter === 'web') return slug === 'heaven-eleven';
  if (filter === 'marketing') return slug === 'dees-cafe';
  return slug === 'field-mesh' || slug === 'heliowise';
}

export function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const visibleProjects = projects.filter((p) => matchesFilter(p.slug, activeFilter));

  return (
    <>
      <SeoHead
        title="Our Work | Zentro Labs Case Studies & Portfolio"
        description="Explore Zentro Labs projects: Heaven Eleven (Website Development & SEO), Dee's Café (Social Media Management & Creative Campaigns), Field Mesh (Software Development), and HelioWise (AI Solar Forecasting)."
        path="/work"
      />

      <section className="bg-editorial-grid-dark border-b border-[#E9ECEF]/15 bg-[#212529] py-20 text-[#E9ECEF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-widest text-[#FB5607] uppercase">
              Our Work
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-[#E9ECEF] sm:text-5xl lg:text-6xl">
              Case Studies &amp; Real Projects
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#E9ECEF]/75">
              A focused portfolio spanning client websites, local SEO, active social media
              campaigns, software engineering, and applied AI research.
            </p>
          </Reveal>

          <div
            className="mt-10 flex flex-wrap gap-2.5"
            role="group"
            aria-label="Filter projects by discipline"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`rounded-sm px-4 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase transition-colors ${
                    isActive
                      ? 'bg-[#FB5607] text-[#E9ECEF]'
                      : 'border border-[#E9ECEF]/20 bg-[#282D32] text-[#E9ECEF]/75 hover:border-[#8338EC] hover:text-[#E9ECEF]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#E9ECEF] py-20 text-[#212529] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid gap-8 md:grid-cols-2">
            {visibleProjects.map((project) => (
              <motion.div key={project.slug} layout>
                <ProjectCard project={project} theme="light" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
