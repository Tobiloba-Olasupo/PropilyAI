import type { Metadata } from 'next';
import { PricingPageView } from '../../components/PageViews';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Propily Pricing | Estate Agency CRM & Software',
  description:
    'See Propily pricing for UK estate and letting agencies. Start with the CRM, add the AI receptionist or run the full system. Book a demo for a quote.',
  path: '/pricing',
  keywords: [
    'estate agency CRM pricing',
    'Propily pricing',
    'letting agency software pricing',
  ],
});

export default function PricingRoute() {
  return <PricingPageView />;
}
