import type { Metadata } from 'next';
import ContactPageContent from '@/components/ContactPageContent';

export const metadata: Metadata = {
  title: 'Contact — Frameless Hub',
  description:
    'Tell us what you’re working on. Email, WhatsApp or send a quick brief — we reply within 24–48 hours. Frameless Hub, Chennai.',
  openGraph: {
    title: 'Contact — Frameless Hub',
    description:
      'Tell us what you’re working on. Email, WhatsApp or send a quick brief — we reply within 24–48 hours. Frameless Hub, Chennai.',
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
