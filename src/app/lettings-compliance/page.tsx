import type { Metadata } from 'next';
import { LettingsCompliancePageView } from '../../components/PageViews';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Lettings & Compliance Management Software | Propily',
  description:
    'Manage tenancies, rent and renewals, and track gas, EPC, EICR and right to rent checks. Propily flags deadlines before certificates lapse.',
  path: '/lettings-compliance',
  keywords: [
    'lettings management software',
    'UK lettings compliance software',
    'tenancy management CRM',
  ],
});

export default function LettingsComplianceRoute() {
  return <LettingsCompliancePageView />;
}
