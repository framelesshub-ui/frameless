export interface Project {
  id?: string;
  slug: string;
  client: string;
  title: string;
  category: 'Branding' | 'Content' | 'YouTube' | 'Campaigns';
  displayCategory: string;
  logo?: string;
  thumbnail?: string;
  video?: string;
  videoEmbedUrl?: string;
  channelUrl?: string;
  youtubeUrl?: string;
  instagramUrl?: string;
  socialHandle?: string;
  featured: boolean;
  year: string;
  overview: string;
  deliverables: string[];
  gallery?: string[];
  verifiedResult?: string;
  services?: string[];
  tagline?: string;
  stats?: { label: string; value: string }[];
  gridSpan?: string;
}

export const WORK_FILTERS = ['All', 'YouTube', 'Content', 'Branding'] as const;
export type WorkFilter = (typeof WORK_FILTERS)[number];
export type ProjectCategory = WorkFilter;

export const projects: Project[] = [
  {
    slug: 'birlas-parvai',
    client: 'Birlas Parvai',
    logo: '/media/clients/birlas-parvai.png',
    title: 'YouTube editing & social growth',
    category: 'YouTube',
    displayCategory: 'YouTube / Production',
    thumbnail: 'https://i.ytimg.com/vi/Tt-_PByi6KM/hq720.jpg',
    videoEmbedUrl: 'https://www.youtube.com/embed/Tt-_PByi6KM',
    youtubeUrl: 'https://www.youtube.com/@birlasparvai',
    channelUrl: 'https://www.youtube.com/@birlasparvai',
    socialHandle: '@birlasparvai',
    featured: true,
    year: '2026',
    overview:
      'Tamil Nadu’s automotive channel for cars, bikes and honest reviews. We edit their long-form videos, cut Shorts and Reels, and manage their social media.',
    deliverables: [
      'YouTube Editing',
      'Shorts & Reels',
      'Social Media Management',
    ],
    verifiedResult: '5.2M+ Views',
  },
  {
    slug: 'supratha-wellness',
    client: 'Supratha Wellness',
    logo: '/media/clients/supratha-wellness.png',
    title: 'YouTube video editing',
    category: 'YouTube',
    displayCategory: 'YouTube / Content',
    thumbnail: 'https://i.ytimg.com/vi/b_g430s1Jr4/hq720.jpg',
    videoEmbedUrl: 'https://www.youtube.com/embed/b_g430s1Jr4',
    youtubeUrl: 'https://www.youtube.com/@SuprathaWellness',
    channelUrl: 'https://www.youtube.com/@SuprathaWellness',
    socialHandle: '@SuprathaWellness',
    featured: true,
    year: '2026',
    overview:
      'A health channel covering Ayurveda, allopathy, homeopathy, acupuncture and everyday wellness. We turn expert conversations into clear, easy-to-watch videos.',
    deliverables: [
      'YouTube Video Editing',
    ],
    verifiedResult: '3.2M+ Views',
  },
  {
    slug: 'frameless-media',
    client: 'Frameless Media',
    logo: '/media/clients/frameless-media.png',
    title: 'Content production & social media',
    category: 'Content',
    displayCategory: 'Media / Production',
    thumbnail: 'https://i.ytimg.com/vi/iZa8A_V4z7Y/hq720.jpg',
    videoEmbedUrl: 'https://www.youtube.com/embed/iZa8A_V4z7Y',
    instagramUrl: 'https://www.instagram.com/frameless._/',
    youtubeUrl: 'https://www.youtube.com/@Framelessmediatamil',
    socialHandle: '@frameless._',
    featured: true,
    year: '2026',
    overview:
      'A Tamil cinema channel with interviews, public reactions and entertainment. We produce, edit and manage their content across YouTube and Instagram.',
    deliverables: [
      'Content Production',
      'Video Editing',
      'Social Media Management',
    ],
    verifiedResult: '2.4M+ Views',
  },
  {
    slug: 'ora-kitchen',
    client: 'ORA Kitchen',
    logo: '/media/clients/ora-kitchen.png',
    title: 'Brand identity & social media',
    category: 'Branding',
    displayCategory: 'Branding',
    instagramUrl: 'https://www.instagram.com/orakitchen.official/',
    socialHandle: '@orakitchen.official',
    featured: true,
    year: '2026',
    overview:
      'A catering brand for corporate events, weddings, parties and special occasions. We built their brand identity and create and manage their social media.',
    deliverables: [
      'Branding',
      'Social Media Marketing',
      'Content Creation',
      'Social Media Management',
    ],
    verifiedResult: 'Full brand identity launched',
  },
];

export const getFeaturedProjects = (): Project[] => {
  return projects.filter((p) => p.featured);
};

export const getProjectBySlug = (slug: string): Project | undefined => {
  if (slug === 'ora-kitchen-branding') slug = 'ora-kitchen';
  return projects.find((p) => p.slug === slug);
};

export const getNextProject = (currentSlug: string): Project => {
  const currentIndex = projects.findIndex((p) => p.slug === currentSlug);
  const nextIndex = (currentIndex + 1) % projects.length;
  return projects[nextIndex];
};

export const portfolioProjects = projects;
export const getFeaturedProject = (): Project => projects[0];
export const WORK_CATEGORIES = WORK_FILTERS;
