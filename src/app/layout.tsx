import type { Metadata } from 'next';
import { Instrument_Sans, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import AppShell from '../components/AppShell';
import { PROPILY_ENTITY_SENTENCE } from '../data/propilyContent';
import { DEFAULT_OG_IMAGE, getSiteUrl } from '../lib/seo';
import './globals.css';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument-sans',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500', '600'],
  display: 'swap',
});

const siteUrl = getSiteUrl();
const defaultOgUrl = `${siteUrl}${DEFAULT_OG_IMAGE}`;

const ENTITY_DESCRIPTION = PROPILY_ENTITY_SENTENCE;

const HOME_META_DESCRIPTION =
  'Propily is the AI-powered CRM for UK estate and letting agents. It answers calls and WhatsApp, books viewings and keeps every tenancy in order.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Propily | AI-Powered CRM for UK Estate & Letting Agents',
    template: '%s | Propily',
  },
  description: HOME_META_DESCRIPTION,
  keywords: [
    'CRM for real estate agents',
    'estate agency CRM',
    'estate agent CRM',
    'AI CRM for estate agents',
    'letting agent software',
    'AI receptionist for estate agents',
  ],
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
  openGraph: {
    title: 'Propily | AI-Powered CRM for UK Estate & Letting Agents',
    description: HOME_META_DESCRIPTION,
    url: siteUrl,
    siteName: 'Propily',
    type: 'website',
    locale: 'en_GB',
    images: [
      {
        url: defaultOgUrl,
        width: 1200,
        height: 630,
        alt: 'Propily AI Operating System for UK Estate and Letting Agencies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Propily | AI-Powered CRM for UK Estate & Letting Agents',
    description: HOME_META_DESCRIPTION,
    images: [defaultOgUrl],
  },
};

const structuredDataGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Propily',
      url: siteUrl,
      inLanguage: 'en-GB',
      description: ENTITY_DESCRIPTION,
    },
    {
      '@type': 'Organization',
      name: 'Propily',
      legalName: 'Propily Ltd',
      url: siteUrl,
      logo: `${siteUrl}/assets/aistudio/propily-logo-primary_97bfd4c4.svg`,
      email: 'info@propilyai.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '4th Floor, Silverstream House, 45 Fitzroy Street',
        addressLocality: 'London',
        postalCode: 'W1T 6EB',
        addressCountry: 'GB',
      },
      description: ENTITY_DESCRIPTION,
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Propily',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: siteUrl,
      description: ENTITY_DESCRIPTION,
      offers: {
        '@type': 'Offer',
        priceCurrency: 'GBP',
        availability: 'https://schema.org/OnlineOnly',
      },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#F6F9F7] text-black antialiased selection:bg-[#009760]/15 selection:text-[#005B3A]"
      >
        <AppShell>{children}</AppShell>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
        />
      </body>
    </html>
  );
}
