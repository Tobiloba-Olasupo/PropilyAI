import type { Metadata } from 'next';
import { ContactPageView } from '../../components/PageViews';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Propily | Book a Demo or Speak to Our Team',
  description:
    'Questions about Propily? Talk to our team or book a 40-minute demo on your own pipeline and see the AI-powered CRM, receptionist and portals in action.',
  path: '/contact',
  keywords: ['contact Propily', 'book Propily demo', 'estate agency CRM demo'],
});

export default function ContactRoute() {
  return <ContactPageView />;
}
