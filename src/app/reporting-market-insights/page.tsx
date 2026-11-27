import type { Metadata } from 'next';
import { ReportingInsightsPageView } from '../../components/PageViews';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Estate Agency Reporting & Market Insights | Propily',
  description:
    'Make smarter agency decisions. Track leads, viewings, lettings and income on live dashboards, with market insights to price and win instructions.',
  path: '/reporting-market-insights',
  keywords: [
    'estate agency reporting software',
    'estate agency market insights',
    'property CRM analytics',
  ],
});

export default function ReportingMarketInsightsRoute() {
  return <ReportingInsightsPageView />;
}
