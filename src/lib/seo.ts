import type { Metadata } from 'next';

export const DEFAULT_OG_IMAGE = '/src/assets/images/solutions_agency_workspace_1795008891908.jpg';

export interface SitemapRouteEntry {
  path: string;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
  priority: number;
}

export const SITEMAP_ROUTES: SitemapRouteEntry[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/ai-receptionist', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/trinity-ai', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/pricing', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/intelligent-lead-capture', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/viewing-coordination', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/lettings-compliance', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/automated-finance', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/two-way-portals', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/reporting-market-insights', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/blog/evening-portal-leads', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.75 },
];

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords: string[];
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  authors?: string[];
}

export function getSiteUrl(): string {
  const rawUrl =
    process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || 'https://propilyai.com';
  return rawUrl.endsWith('/') ? rawUrl.slice(0, -1) : rawUrl;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  publishedTime,
  authors,
}: PageSeoInput): Metadata {
  const siteUrl = getSiteUrl();
  const absoluteImage = image.startsWith('http') ? image : `${siteUrl}${image}`;

  return {
    title: {
      absolute: title,
    },
    description,
    keywords,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    },
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'Propily',
      type,
      locale: 'en_GB',
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && authors ? { authors } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteImage],
    },
  };
}

