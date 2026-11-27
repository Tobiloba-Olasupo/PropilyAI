import type { Metadata } from 'next';
import { HomePageView } from '../components/PageViews';
import { FAQS } from '../data/propilyContent';
import { buildPageMetadata } from '../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Propily | AI-Powered CRM for UK Estate & Letting Agents',
  description:
    'Propily is the AI-powered CRM for UK estate and letting agents. It answers calls and WhatsApp, books viewings and keeps every tenancy in order.',
  path: '/',
  keywords: [
    'CRM for real estate agents',
    'estate agency CRM',
    'estate agent CRM',
    'AI CRM for estate agents',
    'letting agent software',
    'AI receptionist for estate agents',
  ],
});

const faqPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <HomePageView />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
    </>
  );
}
