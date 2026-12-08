export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export const aboutContent = {
  headline: 'A Creative Technology & Digital Solutions Studio Built for Real Growth.',
  leadDescription:
    'Zentro Labs is a digital solutions studio focused on helping businesses establish, improve and grow their digital presence through technology, creative design and strategic digital solutions.',
  supportingDescription:
    'Based in Pondicherry, we partner with emerging and established businesses to bridge practical engineering, thoughtful visual design, and clear digital strategy—keeping quality high and solutions accessible for growing brands.',
  pillars: [
    {
      label: 'Technology',
      detail: 'Clean engineering, responsive web architecture, automation, and applied AI.',
    },
    {
      label: 'Creativity',
      detail: 'Editorial visual presentation, brand systems, and engaging campaign content.',
    },
    {
      label: 'Strategy',
      detail: 'Search visibility, conversion-focused user journeys, and sustainable digital growth.',
    },
  ],
  approachSteps: [
    {
      step: '01',
      title: 'Understand the business.',
      description:
        'We listen closely to how your business works, who your customers are, and what outcomes matter most before proposing any tools or visuals.',
    },
    {
      step: '02',
      title: 'Identify digital opportunities.',
      description:
        'We audit your current digital footprint—from website experience to local search visibility and social presence—to pinpoint practical leverage points.',
    },
    {
      step: '03',
      title: 'Design effective solutions.',
      description:
        'We shape clear user journeys, brand-consistent layouts, and content frameworks tailored to your audience without unnecessary complexity.',
    },
    {
      step: '04',
      title: 'Build and execute.',
      description:
        'We engineer fast, responsive websites, set up SEO foundations, launch creative campaigns, or develop custom software with attention to detail.',
    },
    {
      step: '05',
      title: 'Improve and grow.',
      description:
        'Digital presence is ongoing. We refine structure, content, and technical foundations so your business continues gaining momentum over time.',
    },
  ] as ApproachStep[],
};
