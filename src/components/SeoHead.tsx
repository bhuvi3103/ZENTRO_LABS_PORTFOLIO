import { useEffect } from 'react';
import { siteConfig } from '../config/site';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  type = 'website',
  structuredData,
}: SeoHeadProps) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${siteConfig.productionDomain}${normalizedPath === '/' ? '/' : normalizedPath}`;
  const imageUrl = `${siteConfig.productionDomain}${siteConfig.logo.src}`;

  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', imageUrl);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const existingScript = document.getElementById('zentro-structured-data');
    if (existingScript) {
      existingScript.remove();
    }

    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Zentro Labs',
      url: siteConfig.productionDomain,
      logo: imageUrl,
      description:
        'Zentro Labs is a digital solutions and creative technology agency in Pondicherry offering website development, e-commerce, SEO, digital marketing, branding, business automation, and AI solutions.',
      areaServed: {
        '@type': 'City',
        name: 'Pondicherry',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Pondicherry',
        addressCountry: 'IN',
      },
      sameAs: [
        siteConfig.social.instagramUrl,
        siteConfig.social.linkedinUrl,
      ].filter(Boolean),
    };

    const payload = structuredData
      ? Array.isArray(structuredData)
        ? [orgSchema, ...structuredData]
        : [orgSchema, structuredData]
      : orgSchema;

    const script = document.createElement('script');
    script.id = 'zentro-structured-data';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(payload);
    document.head.appendChild(script);
  }, [title, description, canonicalUrl, imageUrl, type, structuredData]);

  return null;
}
