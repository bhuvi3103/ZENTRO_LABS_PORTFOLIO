export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  designation: string;
  profile: string;
  skills: string[];
  featuredProjectSlugs?: string[];
  /**
   * Drop portrait image in `public/images/team/` and set `avatarUrl` (e.g. '/images/team/bhuvaneshkumar.jpg').
   * Leave empty to display the clean editorial portrait placeholder.
   */
  avatarUrl?: string;
  linkedinUrl?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'bhuvaneshkumar-s',
    name: 'Bhuvaneshkumar S',
    initials: 'BS',
    designation: 'Founder & Chief Technology Strategist',
    profile:
      'Founder of Zentro Labs, focusing on technology, creative problem-solving and digital product development.',
    skills: [
      'Creative Technology (CTech)',
      '3D Animation',
      'Web Development',
      'Artificial Intelligence',
      'Machine Learning',
      'Software Development',
      'Technical Strategy',
    ],
    featuredProjectSlugs: ['heaven-eleven', 'field-mesh', 'heliowise'],
    avatarUrl: '',
    linkedinUrl: 'https://www.linkedin.com/in/bhuvanesh-kumar-5115a7275',
  },
  {
    id: 'hariprasad-d',
    name: 'Hariprasad D',
    initials: 'HD',
    designation: 'Digital Strategy & SEO Lead',
    profile:
      'Responsible for digital strategy, search engine optimization, online visibility and digital growth initiatives at Zentro Labs.',
    skills: [
      'Digital Strategy',
      'Search Engine Optimization (SEO)',
      'Web Development',
      'Machine Learning',
      'Online Visibility',
      'Local SEO',
      'Digital Growth Initiatives',
    ],
    avatarUrl: '',
    linkedinUrl: 'https://www.linkedin.com/in/hariprasad-d-9410403b9/',
  },
];
