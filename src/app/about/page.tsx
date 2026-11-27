import type { Metadata } from 'next';
import { AboutPageView } from '../../components/PageViews';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Propily | AI-Powered CRM Built for UK Estate Agents',
  description:
    'Meet the former estate agents behind Propily, the AI-powered estate agency software built to help UK agents handle enquiries, lettings and operations.',
  path: '/about',
  keywords: [
    'estate agency software',
    'Propily',
    'UK proptech company',
    'AI estate agency software company',
  ],
});

export default function AboutRoute() {
  return <AboutPageView />;
}
