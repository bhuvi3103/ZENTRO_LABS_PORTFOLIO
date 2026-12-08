import { Link } from 'react-router-dom';
import { ArrowUpRight, User } from 'lucide-react';
import { LinkedInIcon } from '../components/BrandIcons';
import { teamMembers } from '../data/team';
import { projects } from '../data/projects';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/MotionPrimitives';
import { CtaBanner } from '../components/CtaBanner';

export function TeamPage() {
  return (
    <>
      <SeoHead
        title="Our Team | Zentro Labs Leadership & Specialists"
        description="Meet the Zentro Labs team: Bhuvaneshkumar S (Founder & Chief Technology Strategist) and Hariprasad D (Digital Strategy & SEO Lead)."
        path="/team"
      />

      <section className="bg-editorial-grid-dark border-b border-[#E9ECEF]/15 bg-[#212529] py-20 text-[#E9ECEF] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-widest text-[#FB5607] uppercase">
              Our Team
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-[#E9ECEF] sm:text-5xl lg:text-6xl">
              Technology, Strategy &amp; Creative Execution Under One Roof.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#E9ECEF]/75">
              Zentro Labs brings together engineering depth and digital growth strategy to
              help businesses build lasting online presence.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#E9ECEF] py-20 text-[#212529] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {teamMembers.map((member, index) => {
              const linkedProjects = member.featuredProjectSlugs
                ? projects.filter((p) => member.featuredProjectSlugs?.includes(p.slug))
                : [];

              return (
                <Reveal key={member.id} delay={index * 0.08}>
                  <article className="flex h-full flex-col overflow-hidden rounded-sm border border-[#212529]/15 bg-[#F4F6F8] transition-colors duration-300 hover:border-[#8338EC]">
                    {/* Consistent Portrait Area */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#212529]/15 bg-[#212529]">
                      {member.avatarUrl ? (
                        <img
                          src={member.avatarUrl}
                          alt={`${member.name} — ${member.designation}`}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="bg-editorial-grid-dark flex h-full w-full flex-col items-center justify-center px-6 text-center">
                          <div className="flex h-24 w-24 items-center justify-center rounded-sm border border-[#8338EC] bg-[#282D32]">
                            <span className="font-display text-3xl font-bold text-[#E9ECEF]">
                              {member.initials}
                            </span>
                          </div>
                          <div className="mt-4 inline-flex items-center gap-2 rounded-sm border border-[#E9ECEF]/15 bg-[#282D32] px-3 py-1 font-mono text-[11px] text-[#E9ECEF]/65">
                            <User className="h-3.5 w-3.5 text-[#FB5607]" aria-hidden="true" />
                            <span>Portrait coming soon</span>
                          </div>
                        </div>
                      )}
                      <span className="absolute top-4 left-4 rounded-sm bg-[#FB5607] px-3 py-1 font-mono text-xs font-semibold text-[#E9ECEF]">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-7 sm:p-8">
                      <p className="font-mono text-xs font-semibold tracking-wider text-[#8338EC] uppercase">
                        {member.designation}
                      </p>
                      <h2 className="mt-2 font-display text-3xl font-bold text-[#212529]">
                        {member.name}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-[#212529]/80">
                        {member.profile}
                      </p>

                      {/* Skills */}
                      <div className="mt-6 border-t border-[#212529]/10 pt-5">
                        <h3 className="font-mono text-xs font-semibold tracking-wider text-[#212529]/60 uppercase">
                          Skills &amp; Expertise
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {member.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-sm border border-[#212529]/15 bg-[#E9ECEF] px-3 py-1 font-mono text-xs text-[#212529]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Featured Projects if applicable */}
                      {linkedProjects.length > 0 && (
                        <div className="mt-6 border-t border-[#212529]/10 pt-5">
                          <h3 className="font-mono text-xs font-semibold tracking-wider text-[#212529]/60 uppercase">
                            Featured Projects
                          </h3>
                          <div className="mt-3 flex flex-wrap gap-2.5">
                            {linkedProjects.map((project) => (
                              <Link
                                key={project.slug}
                                to={`/work/${project.slug}`}
                                className="inline-flex items-center gap-1.5 rounded-sm bg-[#212529] px-3.5 py-2 font-mono text-xs font-medium text-[#E9ECEF] transition-colors hover:bg-[#FB5607]"
                              >
                                <span>{project.name}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* LinkedIn placeholder / link */}
                      {member.linkedinUrl !== undefined && (
                        <div className="mt-6 border-t border-[#212529]/10 pt-5">
                          {member.linkedinUrl ? (
                            <a
                              href={member.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-sm border border-[#212529]/20 px-4 py-2.5 font-mono text-xs font-semibold text-[#212529] uppercase transition-colors hover:border-[#8338EC] hover:text-[#8338EC]"
                            >
                              <LinkedInIcon className="h-4 w-4 text-[#8338EC]" />
                              <span>LinkedIn Profile</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-2 rounded-sm border border-dashed border-[#212529]/25 px-4 py-2.5 font-mono text-xs text-[#212529]/60">
                              <LinkedInIcon className="h-4 w-4 text-[#8338EC]" />
                              <span>LinkedIn Profile — Coming Soon</span>
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
