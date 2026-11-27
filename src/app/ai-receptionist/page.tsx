import type { Metadata } from 'next';
import { AiReceptionistPageView } from '../../components/PageViews';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'AI Receptionist for Estate & Letting Agents | Propily',
  description:
    "Propily's AI receptionist answers calls and WhatsApp messages, books viewings with the right branch and logs every conversation in your CRM. Book a demo.",
  path: '/ai-receptionist',
  keywords: [
    'AI receptionist for estate agents',
    'AI receptionist for letting agents',
    'AI call answering for estate agents',
  ],
});

export default function AiReceptionistRoute() {
  return <AiReceptionistPageView />;
}
