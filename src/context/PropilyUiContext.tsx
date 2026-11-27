'use client';

import { usePathname, useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DemoModal,
  InfoModal,
  PortalModal,
  type InfoTopic,
} from '../components/Modals';
import type { AppPage, PlatformTabId } from '../data/propilyContent';

export const PAGE_PATHS: Record<AppPage, string> = {
  home: '/',
  'ai-receptionist': '/ai-receptionist',
  'trinity-ai': '/trinity-ai',
  pricing: '/pricing',
  'lead-capture': '/intelligent-lead-capture',
  'viewing-coordination': '/viewing-coordination',
  'lettings-compliance': '/lettings-compliance',
  'finance-accounting': '/automated-finance',
  'two-way-portals': '/two-way-portals',
  'market-insights': '/reporting-market-insights',
  contact: '/contact',
  about: '/about',
  blog: '/blog',
  login: '/login',
};

export function getPageFromPathname(pathname: string): AppPage {
  const normalized = (pathname || '/').replace(/\/+$/, '') || '/';
  if (normalized === '/blog' || normalized.startsWith('/blog/')) {
    return 'blog';
  }
  const match = (Object.entries(PAGE_PATHS) as [AppPage, string][]).find(
    ([, path]) => path === normalized,
  );
  return match ? match[0] : 'home';
}

interface PropilyUiContextValue {
  currentPage: AppPage;
  activePlatformTab: PlatformTabId;
  setActivePlatformTab: (tabId: PlatformTabId) => void;
  scrollSignal: { tabId: PlatformTabId; seq: number } | null;
  openDemo: () => void;
  openPortal: (type: 'landlord' | 'tenant') => void;
  openInfo: (topic: InfoTopic) => void;
  navigatePage: (page: AppPage) => void;
  jumpToModule: (tabId: PlatformTabId) => void;
  navigateHomeSection: (selector: string, tabId?: PlatformTabId) => void;
}

const PropilyUiContext = createContext<PropilyUiContextValue | null>(null);

export function PropilyUiProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const currentPage = getPageFromPathname(pathname || '/');

  const [activePlatformTab, setActivePlatformTab] =
    useState<PlatformTabId>('lead-capture');
  const [scrollSignal, setScrollSignal] = useState<{
    tabId: PlatformTabId;
    seq: number;
  } | null>(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [portalModalOpen, setPortalModalOpen] = useState(false);
  const [portalType, setPortalType] = useState<'landlord' | 'tenant'>('landlord');
  const [infoTopic, setInfoTopic] = useState<InfoTopic | null>(null);

  const openDemo = useCallback(() => {
    setDemoModalOpen(true);
  }, []);

  const openPortal = useCallback((type: 'landlord' | 'tenant') => {
    setPortalType(type);
    setPortalModalOpen(true);
  }, []);

  const openInfo = useCallback((topic: InfoTopic) => {
    setInfoTopic(topic);
  }, []);

  const navigatePage = useCallback(
    (page: AppPage) => {
      const targetPath = PAGE_PATHS[page];
      if ((pathname || '/') !== targetPath) {
        router.push(targetPath);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [pathname, router],
  );

  const jumpToModule = useCallback(
    (tabId: PlatformTabId) => {
      setActivePlatformTab(tabId);
      if (currentPage !== 'home') {
        router.push('/');
        window.setTimeout(() => {
          setScrollSignal((prev) => ({ tabId, seq: (prev?.seq ?? 0) + 1 }));
        }, 120);
        return;
      }
      setScrollSignal((prev) => ({ tabId, seq: (prev?.seq ?? 0) + 1 }));
    },
    [currentPage, router],
  );

  const navigateHomeSection = useCallback(
    (selector: string, tabId?: PlatformTabId) => {
      if (tabId) {
        jumpToModule(tabId);
        return;
      }

      const scrollTarget = () => {
        if (selector === '#top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.querySelector(selector);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (currentPage !== 'home') {
        router.push('/');
        window.setTimeout(scrollTarget, 120);
      } else {
        scrollTarget();
      }
    },
    [currentPage, jumpToModule, router],
  );

  const value = useMemo<PropilyUiContextValue>(
    () => ({
      currentPage,
      activePlatformTab,
      setActivePlatformTab,
      scrollSignal,
      openDemo,
      openPortal,
      openInfo,
      navigatePage,
      jumpToModule,
      navigateHomeSection,
    }),
    [
      currentPage,
      activePlatformTab,
      scrollSignal,
      openDemo,
      openPortal,
      openInfo,
      navigatePage,
      jumpToModule,
      navigateHomeSection,
    ],
  );

  return (
    <PropilyUiContext.Provider value={value}>
      {children}

      <DemoModal isOpen={demoModalOpen} onClose={() => setDemoModalOpen(false)} />

      <PortalModal
        isOpen={portalModalOpen}
        portalType={portalType}
        onSwitchType={setPortalType}
        onClose={() => setPortalModalOpen(false)}
      />

      <InfoModal
        topic={infoTopic}
        onClose={() => setInfoTopic(null)}
        onOpenDemo={() => setDemoModalOpen(true)}
      />
    </PropilyUiContext.Provider>
  );
}

export function usePropilyUi(): PropilyUiContextValue {
  const ctx = useContext(PropilyUiContext);
  if (!ctx) {
    throw new Error('usePropilyUi must be used inside PropilyUiProvider');
  }
  return ctx;
}
