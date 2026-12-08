export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortSummary: string;
  description: string;
  businessValue: string;
  deliverables: string[];
  iconName:
    | 'Globe'
    | 'ShoppingBag'
    | 'Share2'
    | 'Megaphone'
    | 'Search'
    | 'Palette'
    | 'Workflow'
    | 'Cpu';
}

export const services: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    shortSummary: 'Fast, responsive, conversion-ready websites built for real business clarity.',
    description:
      'Custom-engineered business websites, landing pages, and digital storefronts designed with clean architecture, responsive layouts, and modern performance standards.',
    businessValue:
      'Establishes credibility at first impression and turns curious visitors into direct enquiries across mobile, tablet, and desktop.',
    deliverables: [
      'Custom responsive UI & architecture',
      'Mobile-first speed & accessibility',
      'WhatsApp & enquiry integrations',
      'Clean maintainable codebase',
    ],
    iconName: 'Globe',
  },
  {
    id: 'ecommerce-solutions',
    number: '02',
    title: 'E-commerce Solutions',
    shortSummary: 'Structured product catalogues and friction-free buying journeys.',
    description:
      'Online product showcases, structured category navigation, and practical ordering flows—including WhatsApp-assisted checkout and scalable storefront foundations.',
    businessValue:
      'Makes it effortless for customers to browse collections, compare products, and place orders without complex friction.',
    deliverables: [
      'Product catalogue & collection pages',
      'Clear product presentation',
      'WhatsApp or checkout order flows',
      'Easy-to-update inventory data',
    ],
    iconName: 'ShoppingBag',
  },
  {
    id: 'social-media-management',
    number: '03',
    title: 'Social Media Management',
    shortSummary: 'Consistent brand storytelling, reels, and audience-focused content.',
    description:
      'End-to-end Instagram and social channel management covering content planning, reels, visual creatives, and consistent brand communication.',
    businessValue:
      'Keeps your brand active, recognizable, and top-of-mind with local and digital audiences through purposeful visual storytelling.',
    deliverables: [
      'Content calendars & strategy',
      'Reels & short-form video direction',
      'Feed creatives & brand presentation',
      'Promotional campaign assets',
    ],
    iconName: 'Share2',
  },
  {
    id: 'digital-marketing',
    number: '04',
    title: 'Digital Marketing',
    shortSummary: 'Targeted campaigns designed to reach the right customers sustainably.',
    description:
      'Strategic digital campaigns that connect creative messaging with clear audience targeting to support launches, seasonal promotions, and brand awareness.',
    businessValue:
      'Expands reach beyond word-of-mouth with practical, budget-friendly campaigns aligned to real business priorities.',
    deliverables: [
      'Campaign strategy & creative assets',
      'Launch & seasonal promo planning',
      'Conversion-oriented landing pages',
      'Consistent cross-channel messaging',
    ],
    iconName: 'Megaphone',
  },
  {
    id: 'seo',
    number: '05',
    title: 'Search Engine Optimization (SEO)',
    shortSummary: 'Technical foundations and local search visibility that compounds over time.',
    description:
      'On-page SEO, local search optimization, semantic page structure, metadata, sitemaps, and structured data (JSON-LD) built directly into the web foundation.',
    businessValue:
      'Helps customers actively searching for your products or services in Pondicherry and beyond discover your business organically.',
    deliverables: [
      'Local SEO & search intent alignment',
      'Technical SEO & structured data',
      'Metadata, canonicals & XML sitemaps',
      'Clean semantic HTML hierarchy',
    ],
    iconName: 'Search',
  },
  {
    id: 'branding-creative-design',
    number: '06',
    title: 'Branding & Creative Design',
    shortSummary: 'Cohesive visual identities, design systems, and marketing collateral.',
    description:
      'Thoughtful visual systems, typography pairing, colour direction, digital posters, and brand presentation that elevate how businesses look online.',
    businessValue:
      'Builds instant visual trust and differentiates growing businesses from generic templates and crowded feeds.',
    deliverables: [
      'Digital brand guidelines & systems',
      'UI/UX visual direction',
      'Campaign & promotional creatives',
      'Consistent cross-platform identity',
    ],
    iconName: 'Palette',
  },
  {
    id: 'business-automation',
    number: '07',
    title: 'Business Automation',
    shortSummary: 'Practical workflows that reduce repetitive manual work and response delays.',
    description:
      'Streamlined enquiry routing, structured data workflows, WhatsApp-ready lead capture, and custom digital utilities tailored to day-to-day operations.',
    businessValue:
      'Saves operational time, reduces manual errors, and helps small and growing teams respond to customers faster.',
    deliverables: [
      'Enquiry & lead-routing workflows',
      'Structured content & data pipelines',
      'Custom internal web utilities',
      'Process simplification',
    ],
    iconName: 'Workflow',
  },
  {
    id: 'ai-technology-solutions',
    number: '08',
    title: 'AI & Technology Solutions',
    shortSummary: 'Applied machine learning, forecasting dashboards, and custom software.',
    description:
      'Purpose-built software engineering, machine learning modeling, data analytics dashboards, and intelligent tools designed around real technical problems.',
    businessValue:
      'Turns raw operational or environmental data into clear visual insights and reliable software capabilities.',
    deliverables: [
      'Machine learning model development',
      'Forecasting & analytics dashboards',
      'Custom web & software engineering',
      'Data visualization interfaces',
    ],
    iconName: 'Cpu',
  },
];
