import type { Metadata } from 'next';
import { TrinityAiPageView } from '../../components/PageViews';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Trinity AI Assistant for Estate Agents | Propily',
  description:
    'Trinity is the AI assistant inside Propily. Ask in plain English to find leads, book viewings, chase paperwork and run reports across sales and lettings.',
  path: '/trinity-ai',
  keywords: ['AI assistant for estate agents', 'AI for estate agents', 'Trinity AI'],
});

export default function TrinityAiRoute() {
  return <TrinityAiPageView />;
}
