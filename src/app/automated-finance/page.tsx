import type { Metadata } from 'next';
import { AutomatedFinancePageView } from '../../components/PageViews';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Estate Agency Finance & Accounting Software | Propily',
  description:
    'Automate rent matching, landlord payouts and statements in one system. Propily nets fees and repairs and keeps your records HMRC ready.',
  path: '/automated-finance',
  keywords: [
    'real estate management accounting software',
    'accounting software for real estate company',
    'estate agency accounting software',
  ],
});

export default function AutomatedFinanceRoute() {
  return <AutomatedFinancePageView />;
}
