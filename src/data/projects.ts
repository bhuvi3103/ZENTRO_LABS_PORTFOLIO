export interface ProjectItem {
  slug: string;
  number: string;
  name: string;
  category: string;
  categories: string[];
  statusLabel: string;
  shortOverview: string;
  description: string;
  contextNote?: string;
  workShowcased: string[];
  servicesAndTech: string[];
  coverImage: string;
  coverAlt: string;
  isPlaceholderCover?: boolean;
  liveUrl?: string;
  liveUrlLabel?: string;
  ctaLabel: string;
  featuredOnHome: boolean;
}

/**
 * Easy-to-update project portfolio records.
 * To swap a project image, place the file in `public/images/projects/`
 * and update `coverImage` (and set `isPlaceholderCover: false`).
 */
export const projects: ProjectItem[] = [
  {
    slug: 'heaven-eleven',
    number: '01',
    name: 'Heaven Eleven',
    category: 'Website Development | SEO | Digital Presence',
    categories: ['Website Development', 'SEO', 'Digital Presence'],
    statusLabel: 'Client Project',
    shortOverview:
      'A Pondicherry-based customised gifting brand founded by Janani, built with a structured product catalogue, WhatsApp ordering flow, and technical SEO.',
    description:
      'Heaven Eleven is a Pondicherry-based customised gifting brand founded by Janani. Zentro Labs developed its official digital storefront to present curated gifting collections clearly, simplify customer ordering via WhatsApp, and build strong local search visibility.',
    workShowcased: [
      'Official website development',
      'Product catalogue and collection pages',
      'Product presentation',
      'WhatsApp ordering integration',
      'Local SEO',
      'Search engine optimization',
      'Technical SEO and structured data',
    ],
    servicesAndTech: [
      'Website Development',
      'Product Catalogue Architecture',
      'WhatsApp Integration',
      'Local SEO',
      'Technical SEO & Structured Data',
    ],
    coverImage: '/images/projects/heaven-eleven.png',
    coverAlt: 'Heaven Eleven official website storefront built by Zentro Labs',
    isPlaceholderCover: false,
    liveUrl: 'https://heaveneleven.in/',
    liveUrlLabel: 'Visit Live Website',
    ctaLabel: 'Build a Website Like This',
    featuredOnHome: true,
  },
  {
    slug: 'dees-cafe',
    number: '02',
    name: "Dee's Café",
    category: 'Social Media Management | Digital Marketing | Creative Campaigns',
    categories: ['Social Media Management', 'Digital Marketing', 'Creative Campaigns'],
    statusLabel: 'Active Client',
    shortOverview:
      "A café brand working with Zentro Labs to strengthen its digital presence, Instagram communication, reels, and food-focused creative campaigns.",
    description:
      "Dee's Café is an active Zentro Labs client focused on building a cohesive, engaging digital presence. Our collaboration centres on consistent Instagram page management, visual storytelling around café ambience and food, reels, and promotional campaign creatives.",
    workShowcased: [
      'Instagram page management',
      'Creative promotional content',
      'Reels and video content',
      'Café ambience and food-focused creatives',
      'Promotional campaigns',
      'Social media content strategy',
      'Digital brand presentation',
    ],
    servicesAndTech: [
      'Social Media Management',
      'Instagram Strategy',
      'Reels & Video Content',
      'Creative Campaigns',
      'Digital Brand Presentation',
    ],
    coverImage: '/images/projects/dees-cafe-cover.svg',
    coverAlt: "Dee's Café social media management and creative campaigns visual placeholder",
    isPlaceholderCover: true,
    ctaLabel: 'Discuss Social Media Management',
    featuredOnHome: true,
  },
  {
    slug: 'field-mesh',
    number: '03',
    name: 'Field Mesh',
    category: 'Technology | Software Development',
    categories: ['Technology', 'Software Development'],
    statusLabel: 'Technology Project',
    shortOverview:
      'A technology and software development project by Zentro Labs. Detailed project specifications can be updated directly as documentation is finalized.',
    description:
      'Field Mesh is a technology and software development project within the Zentro Labs portfolio. This case study entry is structured to be easily updated as verified technical documentation and visual assets are added.',
    contextNote:
      'Project specifications and feature documentation are currently being finalized and will be updated shortly.',
    workShowcased: [
      'Technology architecture & software development',
      'Modular engineering foundation (editable upon verification)',
    ],
    servicesAndTech: ['Technology', 'Software Development'],
    coverImage: '/images/projects/field-mesh-cover.svg',
    coverAlt: 'Field Mesh technology and software development project visual placeholder',
    isPlaceholderCover: true,
    ctaLabel: 'Discuss a Software Project',
    featuredOnHome: true,
  },
  {
    slug: 'heliowise',
    number: '04',
    name: 'HelioWise',
    category: 'Artificial Intelligence | Machine Learning | Solar Energy',
    categories: ['Artificial Intelligence', 'Machine Learning', 'Solar Energy'],
    statusLabel: 'AI & ML Project',
    shortOverview:
      'An AI-powered solar energy forecasting project combining machine learning models, weather context, and interactive forecasting visualization.',
    description:
      'HelioWise is an AI-powered solar energy forecasting project exploring how machine learning models and weather-related data can support clearer renewable energy forecasting through a dedicated analytics and visualization dashboard.',
    workShowcased: [
      'Solar energy forecasting',
      'Machine learning model development',
      'Weather-related forecasting context',
      'Data analytics and visualization',
      'Forecasting dashboard',
      'Renewable energy technology',
    ],
    servicesAndTech: [
      'Artificial Intelligence',
      'Machine Learning',
      'Data Analytics & Visualization',
      'Forecasting Dashboard',
      'Solar Energy Context',
    ],
    coverImage: '/images/projects/heliowise-cover.svg',
    coverAlt: 'HelioWise AI-powered solar energy forecasting dashboard visual placeholder',
    isPlaceholderCover: true,
    ctaLabel: 'Explore AI & Data Solutions',
    featuredOnHome: true,
  },
];
