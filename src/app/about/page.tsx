import type { Metadata } from 'next';
import AboutPageContent from '@/components/AboutPageContent';

export const metadata: Metadata = {
  title: 'About — Frameless Hub',
  description:
    'Frameless Hub is a creative media agency in Chennai. We help brands get seen through strategy, design, film and social media, all from one team.',
  openGraph: {
    title: 'About — Frameless Hub',
    description:
      'Frameless Hub is a creative media agency in Chennai. We help brands get seen through strategy, design, film and social media, all from one team.',
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
