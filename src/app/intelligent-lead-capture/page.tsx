import type { Metadata } from 'next';
import { LeadCapturePageView } from '../../components/PageViews';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Lead Management & Capture for Estate Agents | Propily',
  description:
    'Capture and score every enquiry from calls, WhatsApp, email and portals. Propily ranks leads automatically so agents chase the right prospects first.',
  path: '/intelligent-lead-capture',
  keywords: [
    'lead management CRM for real estate agents',
    'estate agency lead scoring',
    'property lead capture',
  ],
});

export default function IntelligentLeadCaptureRoute() {
  return <LeadCapturePageView />;
}
