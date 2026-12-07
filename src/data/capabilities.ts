export interface Capability {
  number: string;
  id: string;
  title: string;
  description: string;
  /** Short items shown on the home page columns. */
  services: string[];
  /** Matching entries in SERVICES (src/data/services.ts) for the Services page. */
  serviceIds: string[];
}

export const CAPABILITIES: Capability[] = [
  {
    number: '01',
    id: 'strategy',
    title: 'STRATEGY',
    description: 'Know who you’re talking to and what to say before anything gets made.',
    services: ['Brand Planning', 'Content Planning', 'Campaign Planning'],
    serviceIds: ['brand-strategy'],
  },
  {
    number: '02',
    id: 'branding',
    title: 'BRANDING',
    description: 'A logo, look and voice that make your brand easy to recognise and remember.',
    services: ['Logo & Brand Identity', 'Brand Guidelines', 'Packaging & Print'],
    serviceIds: ['branding-design'],
  },
  {
    number: '03',
    id: 'content',
    title: 'CONTENT',
    description: 'Videos, reels and photos made for the platforms your audience actually uses.',
    services: ['Content Creation', 'Video Production', 'Photography', 'Post Production'],
    serviceIds: ['content-creation', 'video-production', 'photography', 'post-production'],
  },
  {
    number: '04',
    id: 'growth',
    title: 'GROWTH',
    description: 'Channels and campaigns that turn views into followers, leads and sales.',
    services: ['YouTube Management', 'Social Media Management', 'Performance Marketing'],
    serviceIds: ['youtube-management', 'social-media-management', 'performance-marketing'],
  },
];
