import type { Metadata } from 'next';
import { BlogPageView } from '../../components/PageViews';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Blog & Insights | Propily',
  description:
    'Playbooks on 24/7 AI reception, multi-branch UK compliance, automated client accounting, and residential agency operations.',
  path: '/blog',
  keywords: ['estate agency blog', 'UK lettings automation', 'Propily insights'],
});

export default function BlogRoute() {
  return <BlogPageView />;
}
