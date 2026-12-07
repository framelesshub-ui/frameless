import type { Metadata } from 'next';
import WorkPageContent from '@/components/WorkPageContent';

export const metadata: Metadata = {
  title: 'Projects — Frameless Hub',
  description:
    'Selected work by Frameless Hub: YouTube channels, content and brand identities for Birlas Parvai, Supratha Wellness, Frameless Media and ORA Kitchen.',
  openGraph: {
    title: 'Projects — Frameless Hub',
    description:
      'Selected work by Frameless Hub: YouTube channels, content and brand identities for Birlas Parvai, Supratha Wellness, Frameless Media and ORA Kitchen.',
  },
};

export default function WorkPage() {
  return <WorkPageContent />;
}
