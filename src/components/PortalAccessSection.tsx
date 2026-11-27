'use client';

import { ArrowRight, Building2, Home } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useRef, useState } from 'react';
import type { AppPage } from '../data/propilyContent';

const PORTAL_EASE = [0.22, 1, 0.36, 1] as const;

interface PortalAccessSectionProps {
  onOpenPortal: (type: 'landlord' | 'tenant') => void;
  onNavigatePage?: (page: AppPage) => void;
}

interface PortalFeaturePoint {
  title: string;
  description: string;
}

interface PortalSlide {
  type: 'landlord' | 'tenant';
  badge: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  features: PortalFeaturePoint[];
  ctaLabel: string;
}

const PORTAL_SLIDES: PortalSlide[] = [
  {
    type: 'landlord',
    badge: 'Landlord Portal',
    imageSrc: '/assets/aistudio/landlord__2__afa7021b.png',
    imageAlt:
      'Landlord checking rental income £14,280 and rent received notification in Propily Landlord Portal',
    title: 'Landlord portal: statements, repairs & payouts in one view.',
    description:
      'Give every landlord a clear view of their portfolio, rent collected, repair approvals within their limit, and net monthly payouts - kept current by the exact records your team works in.',
    features: [
      {
        title: 'Monthly statements & net payouts',
        description:
          'See gross rent collected, management fees, approved repairs (like Ace Heating’s £186 boiler fix) and net payouts at a glance.',
      },
      {
        title: 'Approved within your limit',
        description:
          'Review maintenance quotes or track repairs approved automatically within landlord limits without office phone tag.',
      },
      {
        title: 'Compliance & certificates in view',
        description:
          'Track Gas Safety, EICR and tenancy records for every let property, updated straight from your branch CRM.',
      },
      {
        title: 'Zero chasing calls to the office',
        description:
          'Landlords see the service being delivered on web and mobile 24/7 instead of calling your team for updates.',
      },
    ],
    ctaLabel: 'Explore Landlord Portal',
  },
  {
    type: 'tenant',
    badge: 'Tenant Portal',
    imageSrc: '/assets/aistudio/tenant__2__0f6d626d.png',
    imageAlt:
      'Tenant reporting a plumbing repair issue and viewing upcoming rent reminder in Propily Tenant Portal',
    title: 'Tenant portal: repairs tracked from report to fixed.',
    description:
      'Tenants report a repair with photos any time, follow engineer bookings from report to fixed, see every agency message and check rent dates, all synced with your agency’s Propily.',
    features: [
      {
        title: 'Report a repair with photos, any time',
        description:
          'Submit issues on web or mobile with photos attached, creating a live maintenance job in Propily with property and landlord linked.',
      },
      {
        title: 'Follow the repair from report to fixed',
        description:
          'See every stage - Reported, Approved, Booked, and Fixed - alongside confirmed engineer arrival times.',
      },
      {
        title: 'See every message from the agency',
        description:
          'All updates from your agency and contractors appear cleanly in one place rather than buried across email threads.',
      },
      {
        title: 'Check rent, payments and documents',
        description:
          'View upcoming rent dates, payment history and signed tenancy agreements anytime.',
      },
    ],
    ctaLabel: 'Explore Tenant Portal',
  },
];

export default function PortalAccessSection({
  onOpenPortal,
  onNavigatePage,
}: PortalAccessSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<'landlord' | 'tenant', boolean>>({
    landlord: false,
    tenant: false,
  });

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start 72px', 'end end'],
  });

  const rawSlide = useTransform(scrollYProgress, [0.14, 0.86], [0, 1]);
  const smoothSlide = useSpring(rawSlide, {
    stiffness: 200,
    damping: 30,
    mass: 0.55,
  });
  const slideProgress = prefersReducedMotion ? rawSlide : smoothSlide;

  const trackX = useTransform(slideProgress, [0, 1], ['0%', '-100%']);

  const scale0 = useTransform(slideProgress, [0, 1], [1, 0.9]);
  const opacity0 = useTransform(slideProgress, [0, 1], [1, 0.45]);
  const muteVeil0 = useTransform(slideProgress, [0, 1], [0, 0.28]);

  const scale1 = useTransform(slideProgress, [0, 1], [0.9, 1]);
  const opacity1 = useTransform(slideProgress, [0, 1], [0.45, 1]);
  const muteVeil1 = useTransform(slideProgress, [0, 1], [0.28, 0]);

  useMotionValueEvent(rawSlide, 'change', (latest) => {
    const nextIdx = latest >= 0.5 ? 1 : 0;
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  const scrollToSlide = (targetIdx: number) => {
    const runwayEl = runwayRef.current;
    if (!runwayEl) return;

    const stickyTopPx = window.innerWidth >= 1024 ? 72 : 64;
    const rect = runwayEl.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top;
    const viewportVisibleHeight = window.innerHeight - stickyTopPx;
    const totalScrollable = Math.max(1, runwayEl.offsetHeight - viewportVisibleHeight);
    const normalizedProgress = targetIdx === 0 ? 0.08 : 0.92;
    const targetScrollY = runwayTop - stickyTopPx + normalizedProgress * totalScrollable;

    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  const renderCardArticle = (slide: PortalSlide, stackedMobile = false) => (
    <article
      className={`relative z-10 grid h-full grid-cols-1 ${
        stackedMobile
          ? 'gap-5 px-4 py-6 sm:gap-6 sm:px-7 sm:py-8'
          : 'gap-4 px-4 py-5 sm:gap-6 sm:px-6 sm:py-7 lg:min-h-[540px] lg:grid-cols-12 lg:gap-0 lg:px-9 lg:py-10'
      }`}
    >
      {/* Left Side: Portal Preview Image + Title + Description */}
      <div className="flex flex-col justify-between lg:col-span-7 lg:border-r lg:border-[#EDF2EF] lg:pr-9">
        <div>
          <div
            className={`w-full overflow-hidden rounded-[6px] border border-[#E6EDE9] bg-[#F6F9F7] ${
              stackedMobile ? 'h-[195px] sm:h-[250px]' : 'h-[150px] sm:h-[228px] lg:h-[285px]'
            }`}
          >
            {!imgErrors[slide.type] ? (
              <img
                src={slide.imageSrc}
                alt={slide.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgErrors((prev) => ({ ...prev, [slide.type]: true }))}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-[#EDF4F0] to-[#DCE8E1]">
                {slide.type === 'landlord' ? (
                  <Building2 className="h-9 w-9 text-[#009760]" aria-hidden="true" />
                ) : (
                  <Home className="h-9 w-9 text-[#009760]" aria-hidden="true" />
                )}
              </div>
            )}
          </div>

          <div className="mt-4 sm:mt-5">
            <h3
              className={`font-medium tracking-tight text-black ${
                stackedMobile
                  ? 'text-[20px] leading-snug sm:text-2xl'
                  : 'text-[17px] leading-snug sm:text-2xl lg:text-[26px] lg:leading-[1.18]'
              }`}
            >
              {slide.title}
            </h3>
            <p
              className={`leading-relaxed text-black ${
                stackedMobile
                  ? 'mt-2.5 text-[15px]'
                  : 'mt-2 text-xs sm:mt-2.5 sm:text-sm lg:text-[15px]'
              }`}
            >
              {slide.description}
            </p>
          </div>
        </div>
      </div>

      {/* Right Side: Key Features + CTA */}
      <div className="flex flex-col justify-between lg:col-span-5 lg:pl-9">
        <div>
          <h4 className="border-b border-[#E6EDE9] pb-2.5 text-base font-medium text-black sm:pb-3 sm:text-lg">
            {slide.badge} · Key Features
          </h4>

          <div className="mt-3.5 space-y-3 sm:mt-4 sm:space-y-4">
            {slide.features.map((feature) => (
              <div key={feature.title}>
                <button
                  type="button"
                  onClick={() => onOpenPortal(slide.type)}
                  className="group inline-flex items-center gap-1.5 text-left text-[14px] font-semibold text-[#009760] transition-colors hover:text-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760] sm:text-[15px]"
                >
                  <span>{feature.title}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
                <p
                  className={`mt-0.5 text-black/85 ${
                    stackedMobile
                      ? 'text-[13.5px] leading-relaxed'
                      : 'text-[11.5px] leading-snug sm:text-[13px] sm:leading-relaxed'
                  }`}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 pt-1 sm:mt-6 sm:pt-2">
          <button
            type="button"
            onClick={() => {
              if (onNavigatePage) {
                onNavigatePage('two-way-portals');
              } else {
                onOpenPortal(slide.type);
              }
            }}
            className={`group inline-flex h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] px-5 text-sm font-semibold text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760] ${
              stackedMobile ? 'w-full sm:w-auto' : ''
            } ${
              slide.type === 'landlord'
                ? 'bg-[#009760] hover:bg-[#005B3A]'
                : 'bg-[#005B3A] hover:bg-[#009760]'
            }`}
          >
            <span>{slide.ctaLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );

  return (
    <section id="portals" className="bg-[#F6F9F7]">
      {/* Section Title Header placed BEFORE the scroll-pinned runway so it scrolls off screen before the carousel */}
      <div className="mx-auto max-w-[1340px] px-4 pt-14 pb-8 text-center sm:px-6 sm:pt-18 sm:pb-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: PORTAL_EASE }}
          className="mx-auto max-w-2xl"
        >
          <h2 className="text-3xl font-medium tracking-tight text-black sm:text-[44px] sm:leading-[1.12]">
            Tenants and landlords get their own portal.
          </h2>
          <p className="mt-3 text-base text-black sm:text-lg">
            Connected to the same record your team works in, on web and mobile. They see what they
            need, so they stop calling the office to ask.
          </p>
        </motion.div>
      </div>

      {/* Mobile & Tablet (< lg): Normal stacked vertical cards following each other */}
      <div className="mx-auto max-w-[1340px] space-y-6 px-4 pb-14 sm:px-6 sm:pb-18 lg:hidden">
        {PORTAL_SLIDES.map((slide) => (
          <div
            key={slide.type}
            className="rounded-[10px] border border-[#CFE3D8] bg-white shadow-[0_14px_36px_rgba(0,40,25,0.07)]"
          >
            {renderCardArticle(slide, true)}
          </div>
        ))}
      </div>

      {/* Desktop (lg+): Scroll-pinned runway advancing horizontal carousel before next section */}
      <div ref={runwayRef} className="relative hidden h-[235vh] lg:block">
        <div className="sticky top-[72px] flex min-h-[calc(100vh-72px)] flex-col justify-center overflow-x-clip py-6">
          {/* Full content-width slot matching max-w-[1340px] with adjacent inactive slide muted & smaller peeking at edge */}
          <div className="w-full">
            <div className="mx-auto w-full max-w-[1364px] px-5">
              <motion.div style={{ x: trackX }} className="flex items-stretch">
                {PORTAL_SLIDES.map((slide, idx) => {
                  const isActive = activeIndex === idx;
                  const cardScale = idx === 0 ? scale0 : scale1;
                  const cardOpacity = idx === 0 ? opacity0 : opacity1;
                  const veilOpacity = idx === 0 ? muteVeil0 : muteVeil1;

                  return (
                    <div key={slide.type} className="w-full shrink-0 px-3">
                      <motion.div
                        style={{
                          scale: cardScale,
                          opacity: cardOpacity,
                        }}
                        onClick={!isActive ? () => scrollToSlide(idx) : undefined}
                        className={`relative h-full origin-center rounded-[10px] border transition-shadow duration-300 ${
                          isActive
                            ? 'border-[#CFE3D8] bg-white shadow-[0_18px_46px_rgba(0,40,25,0.09)]'
                            : 'cursor-pointer border-[#DCE6E0] bg-white/95 shadow-[0_8px_24px_rgba(0,40,25,0.04)] grayscale-[30%]'
                        }`}
                      >
                        {/* Subtle mute overlay on inactive peeking slide */}
                        <motion.div
                          aria-hidden="true"
                          style={{ opacity: veilOpacity }}
                          className="pointer-events-none absolute inset-0 z-20 rounded-[10px] bg-[#EEF4F0]"
                        />

                        {renderCardArticle(slide, false)}
                      </motion.div>
                    </div>
                  );
                })}
              </motion.div>
            </div>
          </div>

          {/* Carousel Pill Indicators */}
          <div
            className="mt-5 flex items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Portal views"
          >
            {PORTAL_SLIDES.map((slide, idx) => {
              const isCurrent = activeIndex === idx;
              return (
                <button
                  key={slide.type}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show ${slide.badge}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760] ${
                    isCurrent
                      ? 'w-11 bg-[#063322]'
                      : 'w-9 bg-[#C8D3CD] hover:bg-[#9FB3A8]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
