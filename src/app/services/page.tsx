import type { Metadata } from 'next';
import ServicesPageContent from '@/components/ServicesPageContent';

export const metadata: Metadata = {
  title: 'Services — Frameless Hub',
  description:
    'Strategy, branding, content and growth for brands in Chennai and beyond — YouTube management, social media, video production, photography and more.',
  openGraph: {
    title: 'Services — Frameless Hub',
    description:
      'Strategy, branding, content and growth for brands in Chennai and beyond — YouTube management, social media, video production, photography and more.',
  },
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
