import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  theme?: 'dark' | 'light';
}

export function ProjectCard({ project, theme = 'dark' }: ProjectCardProps) {
  const isDark = theme === 'dark';

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex h-full flex-col overflow-hidden rounded-sm border transition-colors duration-300 ${
        isDark
          ? 'border-[#E9ECEF]/15 bg-[#282D32] hover:border-[#8338EC]'
          : 'border-[#212529]/15 bg-[#F4F6F8] hover:border-[#8338EC]'
      }`}
    >
      <Link
        to={`/work/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#212529]"
        aria-label={`View case study for ${project.name}`}
      >
        <img
          src={project.coverImage}
          alt={project.coverAlt}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="rounded-sm bg-[#212529]/90 px-2.5 py-1 font-mono text-xs font-semibold text-[#E9ECEF] backdrop-blur-sm">
            {project.number}
          </span>
          <span className="rounded-sm bg-[#8338EC] px-2.5 py-1 font-mono text-[11px] font-medium text-[#E9ECEF]">
            {project.statusLabel}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p
          className={`font-mono text-xs tracking-wide ${
            isDark ? 'text-[#FB5607]' : 'text-[#8338EC]'
          }`}
        >
          {project.category}
        </p>

        <h3
          className={`mt-2 font-display text-2xl font-bold tracking-tight ${
            isDark ? 'text-[#E9ECEF]' : 'text-[#212529]'
          }`}
        >
          <Link
            to={`/work/${project.slug}`}
            className="transition-colors group-hover:text-[#FB5607]"
          >
            {project.name}
          </Link>
        </h3>

        <p
          className={`mt-3 flex-1 text-sm leading-relaxed ${
            isDark ? 'text-[#E9ECEF]/75' : 'text-[#212529]/75'
          }`}
        >
          {project.shortOverview}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.servicesAndTech.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] ${
                isDark
                  ? 'border-[#E9ECEF]/15 text-[#E9ECEF]/75'
                  : 'border-[#212529]/15 text-[#212529]/75'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div
          className={`mt-6 flex items-center justify-between border-t pt-4 ${
            isDark ? 'border-[#E9ECEF]/10' : 'border-[#212529]/10'
          }`}
        >
          <Link
            to={`/work/${project.slug}`}
            className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
              isDark
                ? 'text-[#E9ECEF] hover:text-[#FB5607]'
                : 'text-[#212529] hover:text-[#FB5607]'
            }`}
          >
            <span>View Case Study</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[#8338EC] underline-offset-4 hover:underline"
            >
              Live Site ↗
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
