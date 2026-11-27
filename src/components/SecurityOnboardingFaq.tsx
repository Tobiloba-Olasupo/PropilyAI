'use client';

import {
  EnvelopeSimple,
  InstagramLogo,
  LinkedinLogo,
  XLogo,
} from '@phosphor-icons/react';
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Compass,
  FileCheck2,
  GitBranch,
  Lock,
  Minus,
  PhoneCall,
  Plus,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  FAQS,
  PROPILY_ENTITY_SENTENCE,
  type AppPage,
  type PlatformTabId,
} from '../data/propilyContent';
import type { InfoTopic } from './Modals';

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

interface SecurityOnboardingFaqProps {
  onOpenDemo: () => void;
  onOpenPortal: (type: 'landlord' | 'tenant') => void;
  onSelectModule?: (tabId: PlatformTabId) => void;
  onOpenInfo?: (topic: InfoTopic) => void;
  onOpenAiReceptionist?: () => void;
  onNavigatePage?: (page: AppPage) => void;
  onNavigateHomeSection?: (selector: string) => void;
}

const SECURITY_PILLARS = [
  {
    icon: GitBranch,
    title: 'Your data, kept separate',
    detail:
      'Every agency’s records are strictly isolated from every other agency on the platform. Branch and agency boundaries are enforced across every module.',
  },
  {
    icon: Lock,
    title: 'Trinity stays inside your rules',
    detail:
      'Negotiators, branch managers and Trinity AI act only within the permissions, spending limits and guardrails your agency sets.',
  },
  {
    icon: Server,
    title: 'AWS hosting & secure sign-in',
    detail:
      'Propily runs on Amazon Web Services infrastructure with encrypted authentication where credentials are never stored in readable form.',
  },
  {
    icon: ShieldCheck,
    title: 'UK GDPR compliance from day one',
    detail:
      'Every agency receives a data processing agreement during onboarding, supporting UK GDPR obligations across applicants, landlords and tenants.',
  },
];

const ONBOARDING_STAGES = [
  {
    eyebrow: 'STEP 1',
    callout: 'Choose Your Scope',
    cardTitle: 'Modular System Scope',
    cardFooter: 'Tailored to your branches · No wasted seats',
    icon: Compass,
    title: 'Start with CRM or Switch On All',
    detail:
      'Start with the CRM on its own, add the 24/7 AI receptionist, or switch on the whole operating system. You choose the modules, rules and guardrails.',
    tiles: [
      { label: 'Propily CRM', icon: Compass, active: true },
      { label: '24/7 Receptionist', icon: PhoneCall, active: true },
      { label: 'Trinity AI', icon: Zap, active: true },
      { label: 'Branch Rules', icon: Building2, active: true },
      { label: 'Viewing Diaries', icon: CalendarCheck, active: true },
      { label: 'Lettings Checks', icon: FileCheck2, active: true },
      { label: 'Client Portals', icon: Users, active: false },
      { label: 'Landlord Limits', icon: ShieldCheck, active: true },
    ],
  },
  {
    eyebrow: 'STEP 2',
    callout: 'Managed Migration',
    cardTitle: 'Stock, Contacts & Portals Connected',
    cardFooter: 'Rightmove, Zoopla & calendars synced',
    icon: SlidersHorizontal,
    title: 'We Migrate & Configure Everything',
    detail:
      'You do not configure software yourself. Our UK team imports your properties, applicants, landlords and compliance dates, and connects Google, Outlook and portals.',
    tiles: [
      { label: 'Branch Isolation', icon: Lock, active: true },
      { label: 'Right to Rent', icon: FileCheck2, active: true },
      { label: 'Gas & EICR Dates', icon: ShieldCheck, active: true },
      { label: 'Landlord Import', icon: Users, active: true },
      { label: 'Live Stock', icon: Building2, active: true },
      { label: 'AST Templates', icon: CheckCircle2, active: true },
      { label: 'Calendar Sync', icon: CalendarCheck, active: true },
      { label: 'Role Guardrails', icon: GitBranch, active: true },
    ],
  },
  {
    eyebrow: 'STEP 3',
    callout: 'Live on Own Number',
    cardTitle: '24/7 Agency Operating System',
    cardFooter: 'Desktop, tablet, phone & client portals live',
    icon: Zap,
    title: 'One Connected System From Day One',
    detail:
      'Your AI receptionist answers on your agency’s own number, Trinity works across every page, and tenants and landlords use their synced portals.',
    tiles: [
      { label: '24/7 Receptionist', icon: PhoneCall, active: true },
      { label: 'Scored Leads', icon: Compass, active: true },
      { label: 'Auto Viewings', icon: CalendarCheck, active: true },
      { label: 'Trinity AI', icon: Zap, active: true },
      { label: 'Landlord Portal', icon: Building2, active: true },
      { label: 'Tenant Portal', icon: Users, active: true },
      { label: '5-Step Repairs', icon: ShieldCheck, active: true },
      { label: 'HMRC Statements', icon: CheckCircle2, active: true },
    ],
  },
];

export default function SecurityOnboardingFaq({
  onOpenDemo,
  onOpenPortal,
  onSelectModule,
  onOpenInfo,
  onOpenAiReceptionist,
  onNavigatePage,
  onNavigateHomeSection,
}: SecurityOnboardingFaqProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeOnboardingStep, setActiveOnboardingStep] = useState<number>(0);
  const [stepProgress, setStepProgress] = useState<number>(0);
  const onboardingRef = useRef<HTMLElement | null>(null);
  const onboardingInView = useInView(onboardingRef, { amount: 0.3 });
  const currentStage = ONBOARDING_STAGES[activeOnboardingStep];

  useEffect(() => {
    if (!onboardingInView) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setStepProgress(1);
      return;
    }

    const stepDurationMs = 3400;
    const holdAtEndMs = 1500;
    let rafId = 0;
    let startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / stepDurationMs, 1);
      setStepProgress(ratio);

      if (elapsed >= stepDurationMs) {
        if (activeOnboardingStep < ONBOARDING_STAGES.length - 1) {
          setActiveOnboardingStep((prev) => prev + 1);
          setStepProgress(0);
          return;
        }
        if (elapsed >= stepDurationMs + holdAtEndMs) {
          setActiveOnboardingStep(0);
          setStepProgress(0);
          return;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    startTime = performance.now();
    rafId = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(rafId);
  }, [onboardingInView, activeOnboardingStep]);

  const handleSelectOnboardingStep = (idx: number) => {
    setActiveOnboardingStep(idx);
    setStepProgress(0);
  };

  return (
    <>
      {/* Dedicated Section: Enterprise Security & Multi-Branch Governance */}
      <section id="security" className="bg-[#020A07] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: REVEAL_EASE }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-[44px] sm:leading-[1.1]">
              One source of truth. Total control.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D8EFE5]">
              Your agency holds sensitive records on applicants, landlords and tenants. Propily is
              UK estate agency software engineered so agency data stays separate, Trinity works
              strictly within your rules and guardrails, and UK GDPR obligations are supported from
              day one.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SECURITY_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, delay: idx * 0.14, ease: REVEAL_EASE }}
                  className="h-full"
                >
                  <div className="group h-full rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/45 via-white/15 to-[#16C784]/55 p-[1px] transition-all duration-300 hover:-translate-y-1 hover:from-[#7AE8BE]/80 hover:via-white/25 hover:to-[#16C784]/90">
                    <div className="flex h-full flex-col rounded-[2px] bg-gradient-to-br from-[#092C20] via-[#062017] to-[#03140E] p-7">
                      <Icon
                        className="h-8 w-8 text-white transition-transform duration-300 group-hover:scale-105"
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                      <h3 className="mt-7 text-lg font-medium text-white">{pillar.title}</h3>
                      <p className="mt-3 text-xs leading-relaxed text-[#D8EFE5] sm:text-sm">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dedicated Section: 3-Stage Managed Onboarding */}
      <section ref={onboardingRef} id="onboarding" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          {/* Centered Top Header Matching Reference */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: REVEAL_EASE }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-medium tracking-tight text-black sm:text-[46px] sm:leading-[1.08]">
              Fully customisable. Tailored before we meet.
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-black sm:text-base">
              Start with the CRM on its own, add the 24/7 AI receptionist, or switch on the whole
              system. You choose the modules, the rules and the guardrails, and we set it up with
              you.
            </p>
          </motion.div>

          {/* Two-Column Visual + Interactive Step Timeline */}
          <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-16">
            {/* Left Composite: Agency Photo + Floating Callout + Overlapping Onboarding Grid Card */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.95, ease: REVEAL_EASE }}
              className="relative lg:col-span-6"
            >
              {/* Soft Emerald Glow Behind Bottom-Right Composite */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 right-4 h-64 w-64 rounded-full bg-[#16C784]/18 blur-3xl"
              />

              <div className="relative pb-4">
                {/* Base Real Agency Portrait (Reduced Vertical Height) */}
                <div className="relative w-[84%] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#F3F6F4] shadow-[0_14px_34px_rgba(0,40,25,0.08)] sm:w-[78%]">
                  <div className="aspect-[5/4] w-full">
                    <img
                      src="/src/assets/images/solutions_agency_workspace_1795008891908.jpg"
                      alt="Propily onboarding specialist configuring agency branches and workflows"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-left"
                    />
                  </div>
                </div>

                {/* Floating Callout Label & Curved Arrow */}
                <div className="pointer-events-none absolute right-[6%] top-[36%] z-20 flex flex-col items-end sm:right-[10%] sm:top-[37%]">
                  <span className="rounded-[3px] bg-[#8FF2BA] px-3.5 py-1.5 text-xs font-semibold text-[#020A07] shadow-[0_6px_16px_rgba(0,40,25,0.12)]">
                    {currentStage.callout}
                  </span>
                  <svg
                    viewBox="0 0 42 42"
                    className="-mt-0.5 mr-3 h-8 w-8 text-[#020A07]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M16 4C26 10 29 22 25 35"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M19 30L24.8 36L31 30.5"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Overlapping Mini Onboarding Module Board */}
                <div className="relative z-10 -mt-24 ml-auto w-[86%] sm:-mt-28 sm:w-[78%]">
                  <div className="rounded-[3px] border border-[#DCE6E0] bg-white p-5 shadow-[0_22px_48px_rgba(0,40,25,0.12)] sm:p-6">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentStage.eyebrow}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: REVEAL_EASE }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-black">
                            {currentStage.cardTitle}
                          </p>
                          <span className="font-mono text-[11px] font-medium text-[#005B3A] tabular-nums">
                            0{activeOnboardingStep + 1} / 03
                          </span>
                        </div>

                        <div className="mt-4 grid grid-cols-4 gap-2.5">
                          {currentStage.tiles.map((tile) => {
                            const TileIcon = tile.icon;
                            return (
                              <div
                                key={tile.label}
                                className={`rounded-[3px] border p-2 transition-colors ${
                                  tile.active
                                    ? 'border-[#CFE7DA] bg-[#F2FAF5]'
                                    : 'border-[#EDF2EF] bg-[#F8FAF9]'
                                }`}
                              >
                                <div
                                  className={`flex h-7 w-full items-center justify-center rounded-[2px] ${
                                    tile.active
                                      ? 'bg-[#E0F5EA] text-[#005B3A]'
                                      : 'bg-[#EEF2F0] text-black/45'
                                  }`}
                                >
                                  <TileIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                </div>
                                <p className="mt-2 truncate text-[10px] font-medium text-black">
                                  {tile.label}
                                </p>
                                <div className="mt-1 h-1.5 w-3/4 rounded-[1px] bg-[#D9E7DF]" />
                              </div>
                            );
                          })}
                        </div>

                        <div className="mt-4 flex items-center justify-between rounded-[3px] bg-[#F3F6F4] px-3 py-2">
                          <span className="text-[11px] font-medium text-black">
                            {currentStage.cardFooter}
                          </span>
                          <span className="h-2 w-10 rounded-[2px] bg-[#009760]" />
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Interactive Vertical Progress Steps + Schedule CTA */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.95, delay: 0.14, ease: REVEAL_EASE }}
              className="lg:col-span-6"
            >
              <div className="space-y-8">
                {ONBOARDING_STAGES.map((stage, idx) => {
                  const Icon = stage.icon;
                  const isCurrent = activeOnboardingStep === idx;
                  const isActivated = idx <= activeOnboardingStep;
                  const fillScale =
                    idx < activeOnboardingStep
                      ? 1
                      : idx === activeOnboardingStep
                        ? stepProgress
                        : 0;

                  return (
                    <motion.button
                      key={stage.eyebrow}
                      type="button"
                      onClick={() => handleSelectOnboardingStep(idx)}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.8, delay: 0.15 + idx * 0.14, ease: REVEAL_EASE }}
                      className="group relative flex w-full items-start gap-5 pl-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760]"
                    >
                      {/* Vertical Timeline Progress Bar Loading Downward */}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 top-0 w-[3px] overflow-hidden rounded-full bg-[#E3EAE6]"
                      >
                        <span
                          className="block h-full w-full origin-top rounded-full bg-[#020A07]"
                          style={{ transform: `scaleY(${fillScale})` }}
                        />
                      </span>

                      {/* Square Step Icon Box (Activated cumulatively as progress reaches each step) */}
                      <span
                        className={`mt-0.5 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[3px] border transition-colors duration-300 ${
                          isActivated
                            ? 'border-[#73E7A9] bg-[#8FF2BA] text-[#020A07]'
                            : 'border-[#DDE5E0] bg-white text-black/75 group-hover:border-[#009760] group-hover:text-[#005B3A]'
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                      </span>

                      <div>
                        <h3
                          className={`text-lg font-medium transition-colors sm:text-xl ${
                            isCurrent
                              ? 'text-[#005B3A]'
                              : isActivated
                                ? 'text-black'
                                : 'text-black/75 group-hover:text-[#005B3A]'
                          }`}
                        >
                          {stage.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-black/85 sm:text-[15px]">
                          {stage.detail}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-9 pl-6">
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="group inline-flex h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-[#009760] px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760]"
                >
                  <span>Build yours in a demo</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          {/* Centered Top Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: REVEAL_EASE }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-medium tracking-tight text-black sm:text-[44px] sm:leading-[1.1]">
              Questions agencies ask about Propily
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-black sm:text-base">
              Direct answers on how Propily works for UK sales and lettings agencies, after-hours
              enquiries, Trinity AI, client portals and onboarding.
            </p>
          </motion.div>

          {/* 2-Column Content: Left Gradient Support Card + Right Stacked Accordion Cards */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left Support Card */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.95, ease: REVEAL_EASE }}
              className="lg:col-span-4"
            >
              <div className="flex h-full flex-col items-center justify-center rounded-[3px] bg-gradient-to-br from-[#004A30] via-[#007A4E] to-[#16C784] p-8 text-center text-white sm:p-10">
                <svg
                  viewBox="0 0 64 64"
                  className="h-16 w-16 text-white"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M27 12c-9.9 0-18 6.9-18 15.5 0 4.5 2.2 8.6 5.8 11.4l-1.9 7.1 7.6-3.7c2.1.6 4.3.9 6.5.9 9.9 0 18-6.9 18-15.5S36.9 12 27 12Z"
                    fill="#FFFFFF"
                  />
                  <path
                    d="M46.5 26.5c4.7 2.5 7.8 6.8 7.8 11.8 0 3.7-1.7 7-4.5 9.4l1.4 5.5-5.8-2.9c-1.6.5-3.3.7-5.1.7-5.6 0-10.5-2.6-13-6.4 9-.6 16.7-6.3 18.8-14.2.3-1.3.4-2.6.4-3.9Z"
                    fill="#FFFFFF"
                    opacity="0.9"
                  />
                  <path
                    d="M24 23.2c0-1.9 1.5-3.2 3.4-3.2 1.8 0 3.2 1.1 3.2 2.8 0 1.4-.9 2.2-1.9 2.9-.9.6-1.4 1.1-1.4 2.1v.6"
                    stroke="#005B3A"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle cx="27.3" cy="32.2" r="1.6" fill="#005B3A" />
                </svg>

                <h3 className="mt-6 text-2xl font-medium tracking-tight text-white sm:text-[26px] sm:leading-[1.2]">
                  Do you have more questions?
                </h3>
                <p className="mt-3 max-w-[260px] text-sm leading-relaxed text-white/95">
                  Have more questions? Our UK team is ready to help with deployment, migration,
                  and branch setup.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    if (onNavigatePage) {
                      onNavigatePage('contact');
                    } else {
                      onOpenDemo();
                    }
                  }}
                  className="mt-7 w-full max-w-[240px] rounded-[3px] bg-white px-6 py-3 text-sm font-semibold text-black transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F6F9F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Talk to Our Team
                </button>
              </div>
            </motion.div>

            {/* Right Accordion List */}
            <div className="space-y-3.5 lg:col-span-8">
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <motion.div
                    key={item.question}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, delay: idx * 0.08, ease: REVEAL_EASE }}
                    className={`rounded-[3px] border px-6 transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#CFE3D8] bg-[#F3F6F4] py-5'
                        : 'border-[#E6EDE9] bg-[#F6F9F7] py-4.5 hover:border-[#CFE3D8]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760]"
                    >
                      <h3 className="text-sm font-medium text-black sm:text-base">
                        {item.question}
                      </h3>
                      <span className="shrink-0 text-black">
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.42, ease: REVEAL_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="mt-2.5 pr-8 text-sm leading-relaxed text-black">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Conversion Banner flush on Footer */}
      <section className="w-full bg-gradient-to-br from-[#002D1B] via-[#006640] to-[#12B87A] py-20 text-center sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.0, ease: REVEAL_EASE }}
          className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8"
        >
          <h2 className="mx-auto max-w-4xl text-3xl font-medium tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
            Who answers your phones tonight?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/95 sm:text-lg">
            Propily answers enquiries 24/7, logs repairs automatically, and turns midnight calls into
            morning viewings across UK estate and letting agencies, all from one connected system.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-white px-7 py-3.5 text-[15px] font-semibold text-[#005B3A] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F6F9F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              <span>Book a demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (onNavigatePage) {
                  onNavigatePage('contact');
                } else {
                  onOpenDemo();
                }
              }}
              className="inline-flex w-full shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-white/50 bg-transparent px-6 py-3.5 text-[15px] font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              Talk to our team
            </button>
          </div>
          <p className="mt-4 text-xs font-medium text-white/80 sm:text-sm">
            Start with the CRM, add the AI receptionist, or switch on the whole system.
          </p>
        </motion.div>
      </section>
    </>
  );
}

export function EnterpriseFooter({
  onOpenDemo,
  onOpenPortal,
  onSelectModule,
  onOpenInfo,
  onOpenAiReceptionist,
  onNavigatePage,
  onNavigateHomeSection,
}: SecurityOnboardingFaqProps) {
  const handleHomeLink = (selector: string) => {
    if (onNavigateHomeSection) {
      onNavigateHomeSection(selector);
      return;
    }
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
      <footer className="overflow-hidden bg-[#020A07] text-white">
        <div className="mx-auto max-w-[1340px] px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24">
          {/* Top 5-Column Directory */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 pb-14 sm:grid-cols-3 lg:grid-cols-5 lg:pb-16">
            <div>
              <h3 className="text-[15px] font-medium text-white">Product</h3>
              <ul className="mt-5 space-y-3.5 text-[13.5px] text-white/60">
                <li>
                  <button
                    type="button"
                    onClick={() => handleHomeLink('#platform')}
                    className="text-left transition-colors hover:text-white"
                  >
                    What it is
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenAiReceptionist) {
                        onOpenAiReceptionist();
                      } else {
                        handleHomeLink('#ai-receptionist');
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    AI receptionist
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) {
                        onNavigatePage('lead-capture');
                      } else {
                        handleHomeLink('#platform');
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    Propily CRM
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) {
                        onNavigatePage('trinity-ai');
                      } else {
                        handleHomeLink('#trinity');
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    Trinity AI
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) {
                        onNavigatePage('two-way-portals');
                      } else {
                        handleHomeLink('#portals');
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    Client Portals
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[15px] font-medium text-white">Solutions</h3>
              <ul className="mt-5 space-y-3.5 text-[13.5px] text-white/60">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) {
                        onNavigatePage('lead-capture');
                      } else {
                        onSelectModule?.('lead-capture');
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    Estate Agent CRM
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) {
                        onNavigatePage('viewing-coordination');
                      } else {
                        onSelectModule?.('viewing-coordination');
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    Viewing Coordination
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) {
                        onNavigatePage('lettings-compliance');
                      } else {
                        onSelectModule?.('lettings-compliance');
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    Lettings &amp; Compliance
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) {
                        onNavigatePage('finance-accounting');
                      } else {
                        onSelectModule?.('finance-accounting');
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    Finance &amp; HMRC
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) {
                        onNavigatePage('market-insights');
                      } else {
                        onSelectModule?.('market-insights');
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    Reporting &amp; Insights
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[15px] font-medium text-white">Resources</h3>
              <ul className="mt-5 space-y-3.5 text-[13.5px] text-white/60">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) {
                        onNavigatePage('blog');
                      } else {
                        onOpenInfo?.('blog');
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    Blog
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo?.('tutorials')}
                    className="text-left transition-colors hover:text-white"
                  >
                    Tutorials
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) {
                        onNavigatePage('pricing');
                      } else {
                        onOpenInfo?.('pricing');
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    Pricing
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPortal('landlord')}
                    className="text-left transition-colors hover:text-white"
                  >
                    Landlord Portal
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPortal('tenant')}
                    className="text-left transition-colors hover:text-white"
                  >
                    Tenant Portal
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[15px] font-medium text-white">Company</h3>
              <ul className="mt-5 space-y-3.5 text-[13.5px] text-white/60">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) {
                        onNavigatePage('about');
                      } else {
                        onOpenInfo?.('about');
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    About us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo?.('careers')}
                    className="text-left transition-colors hover:text-white"
                  >
                    Careers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleHomeLink('#security')}
                    className="text-left transition-colors hover:text-white"
                  >
                    Security &amp; UK GDPR
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleHomeLink('#faq')}
                    className="text-left transition-colors hover:text-white"
                  >
                    FAQs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) {
                        onNavigatePage('contact');
                      } else {
                        onOpenDemo();
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[15px] font-medium text-white">Contact</h3>
              <ul className="mt-5 space-y-3.5 text-[13.5px] text-white/60">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigatePage) {
                        onNavigatePage('contact');
                      } else {
                        onOpenDemo();
                      }
                    }}
                    className="text-left transition-colors hover:text-white"
                  >
                    info@propilyai.com
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleHomeLink('#top')}
                    className="text-left transition-colors hover:text-white"
                  >
                    propilyai.com
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="text-left transition-colors hover:text-white"
                  >
                    Book a demo
                  </button>
                </li>
                <li className="text-white/60">45 Fitzroy St, London W1T 6EB</li>
              </ul>
            </div>
          </div>

          {/* Horizontal Hairline Divider */}
          <div className="border-t border-white/15 py-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl space-y-2 text-[13px] leading-relaxed text-white/60">
                <p className="font-medium text-white/90">
                  One connected system. One source of truth. Total control.
                </p>
                <p className="text-white/75">{PROPILY_ENTITY_SENTENCE}</p>
                <p>
                  Propily Ltd · Company No. 17520247 · Registered in England and Wales · 4th Floor,
                  Silverstream House, 45 Fitzroy Street, London W1T 6EB.
                </p>
                <p className="text-white/60">© 2026 Propily Ltd. All rights reserved.</p>
              </div>

              {/* Clean Circular Social Icons */}
              <div className="flex items-center gap-3">
                <a
                  href="/about"
                  aria-label="Propily on LinkedIn"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigatePage) {
                      onNavigatePage('about');
                    } else {
                      onOpenInfo?.('about');
                    }
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#020A07] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#16C784]"
                >
                  <LinkedinLogo weight="bold" size={18} aria-hidden="true" />
                </a>
                <a
                  href="/blog"
                  aria-label="Propily on X"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigatePage) {
                      onNavigatePage('blog');
                    } else {
                      onOpenInfo?.('blog');
                    }
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#020A07] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#16C784]"
                >
                  <XLogo weight="bold" size={17} aria-hidden="true" />
                </a>
                <a
                  href="#top"
                  aria-label="Propily on Instagram"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenInfo?.('tutorials');
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#020A07] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#16C784]"
                >
                  <InstagramLogo weight="bold" size={18} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  aria-label="Contact Propily"
                  onClick={() => {
                    if (onNavigatePage) {
                      onNavigatePage('contact');
                    } else {
                      onOpenDemo();
                    }
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#020A07] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#16C784]"
                >
                  <EnvelopeSimple weight="bold" size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Architectural Oversized Watermark Wordmark */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none pt-4 text-center"
          >
            <p className="translate-y-[14%] text-[clamp(5.25rem,21vw,17.5rem)] leading-[0.82] font-bold tracking-[-0.04em] text-white/[0.06]">
              Propily
            </p>
          </div>
        </div>
      </footer>
  );
}
