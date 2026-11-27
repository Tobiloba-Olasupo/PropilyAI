'use client';

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  PLATFORM_FEATURES,
  type AppPage,
  type PlatformFeature,
  type PlatformTabId,
} from '../data/propilyContent';
import FeatureDashboardMockup from './FeatureDashboardMockups';

interface PlatformExplorerProps {
  activeTab: PlatformTabId;
  scrollSignal?: { tabId: PlatformTabId; seq: number } | null;
  onSelectTab: (tabId: PlatformTabId) => void;
  onOpenDemo: () => void;
  onNavigatePage?: (page: AppPage) => void;
}

interface FeatureCardBodyProps {
  feature: PlatformFeature;
  onLearnMore: () => void;
}

function FeatureCardBody({
  feature,
  onLearnMore,
}: FeatureCardBodyProps) {
  return (
    <div className="flex h-full flex-col-reverse lg:flex-row">
      {/* Left / Bottom on Mobile: 65% Desktop Width Real Propily CRM Dashboard Screen Mockup */}
      <div className="relative flex min-h-0 w-full flex-1 flex-col justify-center overflow-hidden bg-[#F2F7F4] p-3 sm:p-5 lg:h-full lg:w-[65%] lg:flex-none lg:p-6">
        <img
          src={feature.visualBackground}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-45"
        />

        <div className="relative z-10 h-full w-full">
          <FeatureDashboardMockup tabId={feature.id} />
        </div>
      </div>

      {/* Right / Top on Mobile: 35% Desktop Width Padded Text Column (Text at Top, Button at Bottom) */}
      <div className="flex w-full shrink-0 flex-col justify-between bg-gradient-to-br from-[#00462D] via-[#005B3A] to-[#008C59] p-5 sm:p-7 lg:h-full lg:w-[35%] lg:flex-none lg:p-9">
        <div>
          <h3 className="text-[22px] font-medium tracking-tight text-white sm:text-[26px] sm:leading-[1.18]">
            {feature.title}
          </h3>
          <p className="mt-2.5 text-[15px] leading-relaxed text-white sm:mt-3.5 sm:text-[15px]">
            {feature.description}
          </p>
        </div>

        <div className="mt-4 pt-2 lg:mt-auto lg:pt-4">
          <button
            type="button"
            onClick={onLearnMore}
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-white bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white hover:text-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PlatformExplorer({
  activeTab,
  scrollSignal,
  onSelectTab,
  onOpenDemo,
  onNavigatePage,
}: PlatformExplorerProps) {
  const prefersReducedMotion = useReducedMotion();
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(() => {
    const idx = PLATFORM_FEATURES.findIndex((f) => f.id === activeTab);
    return idx >= 0 ? idx : 0;
  });

  const totalCards = PLATFORM_FEATURES.length;

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start 110px', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIndex = Math.min(
      totalCards - 1,
      Math.max(0, Math.round(latest * (totalCards - 1))),
    );
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex);
      onSelectTab(PLATFORM_FEATURES[nextIndex].id);
    }
  });

  const scrollToCardIndex = (index: number) => {
    setActiveIndex(index);
    onSelectTab(PLATFORM_FEATURES[index].id);

    const runwayEl = runwayRef.current;
    if (!runwayEl) return;

    const stickyTopPx =
      window.innerWidth >= 1024 ? 132 : window.innerWidth >= 640 ? 104 : 84;
    const rect = runwayEl.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top;
    const totalScrollable = Math.max(
      1,
      runwayEl.offsetHeight - (window.innerHeight - stickyTopPx),
    );
    const targetScrollY =
      runwayTop - stickyTopPx + (index / (totalCards - 1)) * totalScrollable;

    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!scrollSignal) return;
    const idx = PLATFORM_FEATURES.findIndex((f) => f.id === scrollSignal.tabId);
    if (idx >= 0) {
      scrollToCardIndex(idx);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollSignal?.seq]);

  return (
    <section
      id="platform-explorer"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header & Description */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-medium tracking-tight text-black sm:text-[46px] sm:leading-[1.1]">
            Typed in once. Connected across every module.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-black sm:text-lg">
            Six separate tools leave gaps between them. Propily runs on one database, so a name
            captured on a call at midnight is the same name on the lead, viewing, deal, tenancy,
            repair and landlord statement.
          </p>
        </div>

        {/* Unified Mobile + Desktop Sticky Bottom-of-Screen Vertical Slide-Up Deck */}
        <div
          ref={runwayRef}
          className="relative mt-10 h-[340vh] sm:mt-12 sm:h-[320vh] lg:h-[320vh]"
        >
          <div className="sticky top-[84px] sm:top-[104px] lg:top-[132px]">
            <div className="relative h-[640px] w-full sm:h-[630px] lg:h-[490px]">
              {PLATFORM_FEATURES.map((feature, index) => {
                const isVisibleInStack = index <= activeIndex;

                return (
                  <motion.article
                    key={feature.id}
                    initial={false}
                    animate={{
                      y: isVisibleInStack ? '0vh' : '85vh',
                      opacity: isVisibleInStack ? 1 : 0,
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            y: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
                            opacity: { duration: 0.45, ease: 'easeOut' },
                          }
                    }
                    style={{
                      zIndex: index + 1,
                      pointerEvents: index === activeIndex ? 'auto' : 'none',
                    }}
                    className="absolute inset-0 h-full w-full overflow-hidden rounded-[3px] bg-[#F3F7F4]"
                  >
                    <FeatureCardBody
                      feature={feature}
                      onLearnMore={() => {
                        onSelectTab(feature.id);
                        if (onNavigatePage) {
                          onNavigatePage(feature.id);
                          return;
                        }
                        onOpenDemo();
                      }}
                    />
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
