'use client';

import { MotionConfig } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';
import { PropilyUiProvider, usePropilyUi } from '../context/PropilyUiContext';
import Navbar from './Navbar';
import { EnterpriseFooter } from './SecurityOnboardingFaq';
import TrinityNavbar from './TrinityNavbar';

function ShellFrame({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const {
    currentPage,
    openDemo,
    openPortal,
    openInfo,
    jumpToModule,
    navigatePage,
    navigateHomeSection,
  } = usePropilyUi();

  const isTrinityPage = currentPage === 'trinity-ai';
  const isLoginPage = currentPage === 'login';

  return (
    <MotionConfig reducedMotion={mounted ? 'user' : 'never'}>
      <div
        className={`min-h-screen ${
          isTrinityPage
            ? 'bg-[#020A07] text-white'
            : isLoginPage
              ? 'bg-white text-black'
              : 'bg-[#F6F9F7] text-black'
        }`}
      >
        {!isLoginPage &&
          (isTrinityPage ? (
            <TrinityNavbar
              currentPage={currentPage}
              onOpenDemo={openDemo}
              onOpenLogin={() => navigatePage('login')}
              onSelectModule={jumpToModule}
              onOpenInfo={openInfo}
              onOpenAiReceptionist={() => navigatePage('ai-receptionist')}
              onNavigatePage={navigatePage}
              onNavigateHomeSection={navigateHomeSection}
            />
          ) : (
            <Navbar
              currentPage={currentPage}
              onOpenDemo={openDemo}
              onOpenLogin={() => navigatePage('login')}
              onSelectModule={jumpToModule}
              onOpenInfo={openInfo}
              onOpenAiReceptionist={() => navigatePage('ai-receptionist')}
              onNavigatePage={navigatePage}
              onNavigateHomeSection={navigateHomeSection}
            />
          ))}

        <main>{children}</main>

        {!isLoginPage && (
          <EnterpriseFooter
            onOpenDemo={openDemo}
            onOpenPortal={openPortal}
            onSelectModule={jumpToModule}
            onOpenInfo={openInfo}
            onOpenAiReceptionist={() => navigatePage('ai-receptionist')}
            onNavigatePage={navigatePage}
            onNavigateHomeSection={navigateHomeSection}
          />
        )}
      </div>
    </MotionConfig>
  );
}

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <PropilyUiProvider>
      <ShellFrame>{children}</ShellFrame>
    </PropilyUiProvider>
  );
}
