'use client';

import { usePropilyUi } from '../context/PropilyUiContext';
import AboutPage from './AboutPage';
import AiReceptionistPage from './AiReceptionistPage';
import AutomatedFinancePage from './AutomatedFinancePage';
import BlogPage from './BlogPage';
import BlogPostPage from './BlogPostPage';
import CapabilitiesAndReceptionist from './CapabilitiesAndReceptionist';
import ContactPage from './ContactPage';
import HeroSection from './HeroSection';
import IntegrationsSection from './IntegrationsSection';
import IntelligentLeadCapturePage from './IntelligentLeadCapturePage';
import LettingsCompliancePage from './LettingsCompliancePage';
import LoginPage from './LoginPage';
import PlatformExplorer from './PlatformExplorer';
import PortalAccessSection from './PortalAccessSection';
import PricingPage from './PricingPage';
import ReportingInsightsPage from './ReportingInsightsPage';
import SecurityOnboardingFaq from './SecurityOnboardingFaq';
import TrinityAiPage from './TrinityAiPage';
import TrinitySection from './TrinitySection';
import TwoWayPortalsPage from './TwoWayPortalsPage';
import ViewingCoordinationPage from './ViewingCoordinationPage';

export function HomePageView() {
  const {
    activePlatformTab,
    setActivePlatformTab,
    scrollSignal,
    openDemo,
    openPortal,
    openInfo,
    jumpToModule,
    navigatePage,
    navigateHomeSection,
  } = usePropilyUi();

  return (
    <>
      <HeroSection
        onOpenDemo={openDemo}
        onOpenPortal={openPortal}
        onNavigatePage={navigatePage}
      />

      <CapabilitiesAndReceptionist
        onSelectModule={jumpToModule}
        onOpenAiReceptionist={() => navigatePage('ai-receptionist')}
        onNavigatePage={navigatePage}
      />

      <TrinitySection onNavigatePage={navigatePage} onOpenDemo={openDemo} />

      <PlatformExplorer
        activeTab={activePlatformTab}
        scrollSignal={scrollSignal}
        onSelectTab={setActivePlatformTab}
        onOpenDemo={openDemo}
        onNavigatePage={navigatePage}
      />

      <PortalAccessSection onOpenPortal={openPortal} onNavigatePage={navigatePage} />

      <IntegrationsSection />

      <SecurityOnboardingFaq
        onOpenDemo={openDemo}
        onOpenPortal={openPortal}
        onSelectModule={jumpToModule}
        onOpenInfo={openInfo}
        onOpenAiReceptionist={() => navigatePage('ai-receptionist')}
        onNavigatePage={navigatePage}
        onNavigateHomeSection={navigateHomeSection}
      />
    </>
  );
}

export function AiReceptionistPageView() {
  const { openDemo, openPortal, navigateHomeSection, openInfo, navigatePage } =
    usePropilyUi();
  return (
    <AiReceptionistPage
      onOpenDemo={openDemo}
      onOpenPortal={openPortal}
      onNavigateHomeSection={navigateHomeSection}
      onOpenInfo={openInfo}
      onNavigatePage={navigatePage}
    />
  );
}

export function TrinityAiPageView() {
  const { openDemo, navigatePage } = usePropilyUi();
  return <TrinityAiPage onOpenDemo={openDemo} onNavigatePage={navigatePage} />;
}

export function PricingPageView() {
  const { openDemo, navigatePage } = usePropilyUi();
  return <PricingPage onOpenDemo={openDemo} onNavigatePage={navigatePage} />;
}

export function LeadCapturePageView() {
  const { openDemo, navigatePage } = usePropilyUi();
  return <IntelligentLeadCapturePage onOpenDemo={openDemo} onNavigatePage={navigatePage} />;
}

export function ViewingCoordinationPageView() {
  const { openDemo, navigatePage } = usePropilyUi();
  return <ViewingCoordinationPage onOpenDemo={openDemo} onNavigatePage={navigatePage} />;
}

export function LettingsCompliancePageView() {
  const { openDemo, navigatePage } = usePropilyUi();
  return <LettingsCompliancePage onOpenDemo={openDemo} onNavigatePage={navigatePage} />;
}

export function AutomatedFinancePageView() {
  const { openDemo, navigatePage } = usePropilyUi();
  return <AutomatedFinancePage onOpenDemo={openDemo} onNavigatePage={navigatePage} />;
}

export function TwoWayPortalsPageView() {
  const { openDemo, openPortal } = usePropilyUi();
  return <TwoWayPortalsPage onOpenDemo={openDemo} onOpenPortal={openPortal} />;
}

export function ReportingInsightsPageView() {
  const { openDemo, navigatePage } = usePropilyUi();
  return <ReportingInsightsPage onOpenDemo={openDemo} onNavigatePage={navigatePage} />;
}

export function ContactPageView() {
  const { openDemo } = usePropilyUi();
  return <ContactPage onOpenDemo={openDemo} />;
}

export function AboutPageView() {
  const { openDemo, navigatePage } = usePropilyUi();
  return <AboutPage onOpenDemo={openDemo} onNavigatePage={navigatePage} />;
}

export function BlogPageView() {
  const { openDemo } = usePropilyUi();
  return <BlogPage onOpenDemo={openDemo} />;
}

export function BlogPostPageView() {
  const { openDemo } = usePropilyUi();
  return <BlogPostPage onOpenDemo={openDemo} />;
}

export function LoginPageView() {
  const { navigatePage } = usePropilyUi();
  return <LoginPage onNavigateHome={() => navigatePage('home')} />;
}
