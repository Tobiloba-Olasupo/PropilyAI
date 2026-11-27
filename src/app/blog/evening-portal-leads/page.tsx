import type { Metadata } from 'next';
import { BlogPostPageView } from '../../../components/PageViews';
import { buildPageMetadata, getSiteUrl } from '../../../lib/seo';

const ARTICLE_TITLE = 'How 24/7 AI Captures Evening Portal Leads | Propily';
const ARTICLE_DESCRIPTION =
  'Learn how UK estate and letting agencies capture after-hours Rightmove and Zoopla enquiries, qualify applicants out of 100, and book viewings automatically.';
const ARTICLE_IMAGE = '/src/assets/images/lead_capture_agent_london_1795185635118.jpg';
const ARTICLE_PATH = '/blog/evening-portal-leads';

export const metadata: Metadata = buildPageMetadata({
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  path: ARTICLE_PATH,
  image: ARTICLE_IMAGE,
  type: 'article',
  publishedTime: '2026-10-14T09:00:00.000Z',
  authors: ['Sarah Carter'],
  keywords: [
    'estate agency AI receptionist',
    'evening portal leads',
    'Rightmove lead capture',
    'UK lettings automation',
    'Propily blog',
  ],
});

export default function SingleBlogPostRoute() {
  const siteUrl = getSiteUrl();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline:
          'Why Estate Agencies Lose 35% of Evening Portal Leads and How 24/7 AI Captures Them',
        description: ARTICLE_DESCRIPTION,
        image: `${siteUrl}${ARTICLE_IMAGE}`,
        datePublished: '2026-10-14T09:00:00.000Z',
        dateModified: '2026-10-14T09:00:00.000Z',
        author: {
          '@type': 'Person',
          name: 'Sarah Carter',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Propily',
          logo: {
            '@type': 'ImageObject',
            url: `${siteUrl}/assets/aistudio/propily-logo-primary_97bfd4c4.svg`,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${siteUrl}${ARTICLE_PATH}`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: `${siteUrl}/blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Evening Portal Leads & 24/7 AI Reception',
            item: `${siteUrl}${ARTICLE_PATH}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <BlogPostPageView />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
    </>
  );
}
