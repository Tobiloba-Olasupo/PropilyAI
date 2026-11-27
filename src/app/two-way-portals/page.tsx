import type { Metadata } from 'next';
import { TwoWayPortalsPageView } from '../../components/PageViews';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Landlord & Tenant Portal Software | Propily',
  description:
    'Give landlords and tenants their own portal for rent, repairs, statements and documents. Synced to your CRM, so fewer calls and chasers for your team.',
  path: '/two-way-portals',
  keywords: [
    'landlord and tenant portal software',
    'landlord portal software',
    'tenant portal software',
  ],
});

export default function TwoWayPortalsRoute() {
  return <TwoWayPortalsPageView />;
}
