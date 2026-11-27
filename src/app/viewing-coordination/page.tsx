import type { Metadata } from 'next';
import { ViewingCoordinationPageView } from '../../components/PageViews';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Property Viewing Management & Scheduling | Propily',
  description:
    'Book viewings into real slots across every branch and diary. Propily matches applicants to live stock, plans routes and sends confirmations.',
  path: '/viewing-coordination',
  keywords: [
    'property viewing management software',
    'viewing scheduling software',
    'estate agent diary software',
  ],
});

export default function ViewingCoordinationRoute() {
  return <ViewingCoordinationPageView />;
}
