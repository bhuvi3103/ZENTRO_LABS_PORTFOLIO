import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/site';
import { projects } from '../data/projects';

export function Footer() {
  const year = new Date().getFullYear();
  const quickWhatsappUrl = buildWhatsAppUrl(
    'Hello Zentro Labs, I would like to discuss a digital project for my business.'
  );

  return (
    <footer className="border-t border-[#E9ECEF]/15 bg-[#212529] text-[#E9ECEF]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block" aria-label="Zentro Labs Home">
              <img
                src={siteConfig.logo.src}
                alt={siteConfig.logo.alt}
                className="h-14 w-auto object-contain"
                width={185}
                height={140}
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#E9ECEF]/75">
              Digital solutions and creative technology agency helping businesses build a
              stronger digital presence through strategy, creativity, and engineering.
            </p>
            <p className="mt-4 font-mono text-xs tracking-wider text-[#FB5607] uppercase">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-[#E9ECEF]/50 uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[#E9ECEF]/80 transition-colors hover:text-[#FB5607]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Selected Work */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-[#E9ECEF]/50 uppercase">
              Selected Work
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    to={`/work/${project.slug}`}
                    className="group inline-flex items-center gap-2 text-[#E9ECEF]/80 transition-colors hover:text-[#FB5607]"
                  >
                    <span className="font-mono text-xs text-[#8338EC]">{project.number}</span>
                    <span>{project.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-[#E9ECEF]/50 uppercase">
              Connect
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#E9ECEF]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FB5607]" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8338EC]" aria-hidden="true" />
                {siteConfig.contact.email ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-[#FB5607]"
                  >
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <Link to="/contact" className="hover:text-[#FB5607]">
                    Send enquiry via Contact page
                  </Link>
                )}
              </li>
              <li>
                <a
                  href={quickWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#E9ECEF]/20 px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors hover:border-[#FB5607] hover:text-[#FB5607]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FB5607]" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E9ECEF]/10 pt-8 text-xs text-[#E9ECEF]/55 sm:flex-row sm:items-center">
          <p>© {year} Zentro Labs. All rights reserved.</p>
          <p className="font-mono">
            Pondicherry · Website Development · SEO · Creative Technology
          </p>
        </div>
      </div>
    </footer>
  );
}
