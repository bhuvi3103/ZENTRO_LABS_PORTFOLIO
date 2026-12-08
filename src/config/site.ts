/**
 * Central site configuration for Zentro Labs.
 * Update production domain, contact channels, and social links here.
 * Leave unverified external handles empty until ready so no fake details are displayed.
 */
export const siteConfig = {
  brandName: 'ZENTRO LABS',
  tagline: 'Strategy. Creativity. Technology. Growth.',
  location: 'Pondicherry, India',
  productionDomain: 'https://zentrolabs.in',
  logo: {
    src: '/images/zentro-labs-logo.png',
    alt: 'Zentro Labs official logo',
  },
  palette: {
    orange: '#FB5607',
    violet: '#8338EC',
    dark: '#212529',
    light: '#E9ECEF',
  },
  contact: {
    /**
     * WhatsApp number in international format without '+' or spaces (e.g. '919876543210').
     * When set, WhatsApp CTAs and the Contact form generate direct wa.me links to this number.
     * When left empty, the Contact form still builds a ready-to-send WhatsApp enquiry message.
     */
    whatsappNumber: '',
    whatsappDisplay: 'WhatsApp enquiry available',
    /**
     * Business email address (e.g. 'hello@zentrolabs.in').
     */
    email: '',
    emailPlaceholder: 'Available via project enquiry form',
    /**
     * Optional Formspree / webhook endpoint (e.g. 'https://formspree.io/f/your-id').
     * If configured, form submissions also POST JSON here alongside the WhatsApp flow.
     */
    formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  },
  social: {
    instagramUrl: '',
    instagramHandle: '@zentrolabs (link coming soon)',
    linkedinUrl: '',
    linkedinLabel: 'Zentro Labs on LinkedIn',
    githubUrl: '',
  },
  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Our Work', path: '/work' },
    { label: 'Our Team', path: '/team' },
    { label: 'Contact', path: '/contact' },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  if (digits) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
