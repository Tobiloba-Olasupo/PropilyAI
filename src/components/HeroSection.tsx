'use client';

import {
  ArrowRight,
  CalendarCheck,
  Check,
  PhoneCall,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { AppPage } from '../data/propilyContent';
import heroUkPropertyImg from '../assets/images/hero_uk_residential_property_1795599766410.jpg';

interface HeroSectionProps {
  onOpenDemo: () => void;
  onOpenPortal: (type: 'landlord' | 'tenant') => void;
  onNavigatePage?: (page: AppPage) => void;
}

type HeroTabId = 'receptionist' | 'crm' | 'repairs';

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const HERO_TABS: { id: HeroTabId; label: string }[] = [
  { id: 'receptionist', label: 'AI Receptionist' },
  { id: 'crm', label: 'Propily CRM' },
  { id: 'repairs', label: 'Repairs & Portals' },
];

export default function HeroSection({
  onOpenDemo,
  onOpenPortal,
  onNavigatePage,
}: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<HeroTabId>('receptionist');
  const [selectedLead, setSelectedLead] = useState<'tom' | 'mia'>('tom');
  const [bgImgError, setBgImgError] = useState(false);

  return (
    <>
      <section
        id="top"
        className="relative overflow-hidden bg-white lg:min-h-[calc(100vh-72px)]"
      >
        {/* Desktop right-half full-bleed UK architecture backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden bg-gradient-to-br from-[#022417] via-[#005B3A] to-[#009760] lg:absolute lg:inset-y-0 lg:right-0 lg:block lg:w-1/2"
        >
          {!bgImgError && (
            <img
              src={heroUkPropertyImg.src}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setBgImgError(true)}
              className="h-full w-full object-cover object-center"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-br from-[#021C12]/55 via-[#032D1E]/40 to-[#021810]/60" />
        </div>

        <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:min-h-[calc(100vh-72px)] lg:grid-cols-2">
            {/* Left Half: Pure White Content Canvas Flush With Container Start */}
            <div className="flex flex-col justify-between bg-white py-10 sm:py-12 lg:py-14 lg:pr-14">
              <div className="max-w-xl">
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.05, ease: HERO_EASE }}
                  className="text-[clamp(2.5rem,4.2vw,3.95rem)] leading-[1.06] font-medium tracking-tight text-black"
                >
                  Make your agents,{' '}
                  <span className="relative z-10 inline-block text-[#009760]">
                    agents again.
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-1 -z-10 h-[6px] rounded-full bg-[#8FF2BA]/75"
                    />
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.18, ease: HERO_EASE }}
                  className="mt-5 max-w-lg text-base leading-relaxed text-black/85 sm:text-lg"
                >
                  Propily is the AI-powered estate agency operating system that answers enquiries
                  24/7, automates operations and connects your UK agency in one place, from the first
                  call to the landlord payout.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: HERO_EASE }}
                  className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
                >
                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="inline-flex h-[48px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border-2 border-[#009760] bg-[#009760] px-6 text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#005B3A] hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760] sm:w-auto"
                  >
                    <span>Book a demo</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#ai-receptionist"
                    className="inline-flex h-[48px] w-full shrink-0 items-center justify-center whitespace-nowrap rounded-[4px] border-2 border-[#005B3A] bg-white px-6 text-[15px] font-semibold text-[#005B3A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#005B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B3A] sm:w-auto"
                  >
                    See how it works
                  </a>
                </motion.div>
              </div>

              {/* Bottom Metrics Row (Clean SaaS Figures matching reference layout) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.42, ease: HERO_EASE }}
                className="mt-10 border-t border-[#E6EDE9] pt-7 lg:mt-12"
              >
                <div className="grid max-w-lg grid-cols-3 gap-6">
                  <div>
                    <p className="font-mono text-2xl font-semibold tracking-tight text-[#005B3A] tabular-nums sm:text-[30px]">
                      24/7
                    </p>
                    <p className="mt-1 text-xs font-semibold leading-snug text-black sm:text-[13px]">
                      Enquiries answered on your number
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-semibold tracking-tight text-[#005B3A] tabular-nums sm:text-[30px]">
                      5 min
                    </p>
                    <p className="mt-1 text-xs font-semibold leading-snug text-black sm:text-[13px]">
                      Call to booked branch viewing
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-semibold tracking-tight text-[#005B3A] tabular-nums sm:text-[30px]">
                      0
                    </p>
                    <p className="mt-1 text-xs font-semibold leading-snug text-black sm:text-[13px]">
                      Fields typed by hand
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-black/65 sm:text-[13px]">
                  Start with the CRM on its own, add the AI receptionist, or switch on the whole
                  system. Built for UK estate and letting agencies.
                </p>
              </motion.div>
            </div>

            {/* Right Half: Tabbed Interactive CRM Cards */}
            <div className="relative -mx-4 flex max-h-[400px] flex-col justify-center overflow-hidden bg-gradient-to-br from-[#022417] via-[#005B3A] to-[#009760] px-4 py-6 sm:-mx-6 sm:px-8 sm:py-6 lg:mx-0 lg:max-h-none lg:bg-none lg:py-14 lg:pl-12 lg:pr-0">
              {!bgImgError && (
                <img
                  src={heroUkPropertyImg.src}
                  alt="Classic UK Victorian and Georgian residential terraced houses in morning light"
                  referrerPolicy="no-referrer"
                  onError={() => setBgImgError(true)}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center lg:hidden"
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#021C12]/55 via-[#032D1E]/40 to-[#021810]/60 lg:hidden"
              />

              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.95, delay: 0.2, ease: HERO_EASE }}
                className="relative z-10 ml-auto w-full max-w-[560px]"
              >
              {/* Top Segmented Tabs matching the SaaS reference layout */}
              <div
                className="mb-2 flex flex-wrap items-center gap-1.5 sm:mb-3 sm:gap-2"
                role="tablist"
                aria-label="Propily workspace preview"
              >
                {HERO_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`whitespace-nowrap rounded-[4px] px-2.5 py-1 text-[11px] font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FF2BA] sm:px-4 sm:py-2 sm:text-[13px] ${
                        isActive
                          ? 'bg-[#8FF2BA] text-[#020A07] shadow-[0_6px_18px_rgba(0,0,0,0.28)]'
                          : 'bg-[#021C12]/75 text-white backdrop-blur-xs hover:bg-[#021C12]/90'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Primary White SaaS Workspace Card */}
              <div className="rounded-[8px] bg-white p-3 shadow-[0_24px_60px_rgba(0,20,12,0.32)] sm:p-4 lg:p-6">
                {activeTab === 'receptionist' && (
                  <div>
                    <div className="flex items-start justify-between gap-2 border-b border-[#E6EDE9] pb-2 sm:gap-4 sm:pb-4">
                      <div>
                        <p className="text-xs font-semibold leading-tight text-black sm:text-lg">
                          Harlow and Rye Lettings · After-Hours Desk
                        </p>
                        <p className="mt-0.5 text-[10px] leading-tight text-black/65 sm:text-xs">
                          23:47 inbound call · Own agency number · Consent recorded
                        </p>
                      </div>
                      <PhoneCall
                        className="h-4 w-4 shrink-0 text-[#009760] sm:h-5 sm:w-5"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:mt-4 sm:gap-5">
                      {/* Left column inside card: Caller details */}
                      <div className="space-y-1.5 sm:space-y-3">
                        <div>
                          <p className="text-[9.5px] font-medium text-black/55 sm:text-[11px]">Caller</p>
                          <p className="mt-0.5 text-[10.5px] font-semibold leading-tight text-black sm:text-sm">
                            Tom Ellis · 2-Bed Flat, Rectory Grove
                          </p>
                        </div>
                        <div>
                          <p className="text-[9.5px] font-medium text-black/55 sm:text-[11px]">Qualification</p>
                          <p className="mt-0.5 font-mono text-[10px] font-semibold leading-tight text-[#005B3A] tabular-nums sm:text-xs">
                            Score 90 / 100 · Budget £3,000 pcm
                          </p>
                        </div>
                        <div>
                          <p className="text-[9.5px] font-medium text-black/55 sm:text-[11px]">Assigned Viewing</p>
                          <p className="mt-0.5 text-[10px] font-medium leading-tight text-black sm:text-xs">
                            Sat 10:30 · Alex Morgan (Islington)
                          </p>
                        </div>
                      </div>

                      {/* Right column inside card: Automated CRM Checklist */}
                      <div className="border-l border-[#E6EDE9] pl-2.5 sm:pl-5">
                        <p className="text-[9.5px] font-medium text-black/55 sm:text-[11px]">
                          Automated Actions
                        </p>
                        <ul className="mt-1.5 space-y-1 text-[10px] leading-tight text-black sm:mt-2.5 sm:space-y-2 sm:text-xs">
                          <li className="flex items-start gap-1.5 sm:items-center sm:gap-2">
                            <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#009760] sm:mt-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                            <span>AI disclosure &amp; call consent logged</span>
                          </li>
                          <li className="flex items-start gap-1.5 sm:items-center sm:gap-2">
                            <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#009760] sm:mt-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                            <span>Matched to 94% stock fit</span>
                          </li>
                          <li className="flex items-start gap-1.5 sm:items-center sm:gap-2">
                            <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#009760] sm:mt-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                            <span>Booked into live Google Calendar</span>
                          </li>
                          <li className="flex items-start gap-1.5 sm:items-center sm:gap-2">
                            <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#009760] sm:mt-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                            <span>WhatsApp confirmation dispatched</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#E6EDE9] pt-2 sm:mt-5 sm:pt-4">
                      <span className="text-[10px] leading-tight text-black/65 sm:text-xs">
                        Typed in once · Synced across every module
                      </span>
                      <a
                        href="/ai-receptionist"
                        onClick={(e) => {
                          if (onNavigatePage) {
                            e.preventDefault();
                            onNavigatePage('ai-receptionist');
                          }
                        }}
                        className="inline-flex shrink-0 items-center gap-1 rounded-[4px] bg-[#009760] px-2.5 py-1 text-[10.5px] font-semibold text-white transition-colors hover:bg-[#005B3A] sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs"
                      >
                        <span>Follow call</span>
                        <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                {activeTab === 'crm' && (
                  <div>
                    <div className="flex items-start justify-between gap-2 border-b border-[#E6EDE9] pb-2 sm:gap-4 sm:pb-4">
                      <div>
                        <p className="text-xs font-semibold leading-tight text-black sm:text-lg">
                          One Record CRM · Today Brief
                        </p>
                        <p className="mt-0.5 text-[10px] leading-tight text-black/65 sm:text-xs">
                          19 leads to reply · 6 viewings today · Trinity AI active
                        </p>
                      </div>
                      <Sparkles
                        className="h-4 w-4 shrink-0 text-[#009760] sm:h-5 sm:w-5"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-2.5 space-y-1.5 sm:mt-4 sm:space-y-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedLead('tom')}
                        className={`flex w-full items-center justify-between gap-2 rounded-[4px] border px-2.5 py-1.5 text-left transition-colors sm:px-3.5 sm:py-2.5 ${
                          selectedLead === 'tom'
                            ? 'border-[#009760] bg-[#F3FAF6]'
                            : 'border-[#E6EDE9] bg-white hover:border-[#CFE3D8]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[11px] font-semibold text-black sm:text-xs">
                            Tom Ellis · 2-Bed Flat, Rectory Grove
                          </p>
                          <p className="mt-0.5 truncate text-[9.5px] text-black/65 sm:text-[11px]">
                            Inbound Call 23:47 · Sat 10:30 Viewing · 12-month AST ready
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[10.5px] font-semibold text-[#005B3A] tabular-nums sm:text-xs">
                          90 / 100
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedLead('mia')}
                        className={`flex w-full items-center justify-between gap-2 rounded-[4px] border px-2.5 py-1.5 text-left transition-colors sm:px-3.5 sm:py-2.5 ${
                          selectedLead === 'mia'
                            ? 'border-[#009760] bg-[#F3FAF6]'
                            : 'border-[#E6EDE9] bg-white hover:border-[#CFE3D8]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[11px] font-semibold text-black sm:text-xs">
                            Mia Chen · 1-Bed Flat, Islington
                          </p>
                          <p className="mt-0.5 truncate text-[9.5px] text-black/65 sm:text-[11px]">
                            Rightmove WhatsApp · Pre-qualified · Matched to 3 listings
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[10.5px] font-semibold text-[#005B3A] tabular-nums sm:text-xs">
                          88 / 100
                        </span>
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#E6EDE9] pt-2 sm:mt-4 sm:pt-4">
                      <span className="text-[10px] leading-tight text-black/65 sm:text-xs">
                        {selectedLead === 'tom'
                          ? 'Trinity: AST & Right to Rent checklist queued'
                          : 'Trinity: 2 matched viewing slots drafted'}
                      </span>
                      <a
                        href="/intelligent-lead-capture"
                        onClick={(e) => {
                          e.preventDefault();
                          if (onNavigatePage) {
                            onNavigatePage('lead-capture');
                          } else {
                            onOpenDemo();
                          }
                        }}
                        className="inline-flex shrink-0 items-center gap-1 rounded-[4px] bg-[#009760] px-2.5 py-1 text-[10.5px] font-semibold text-white transition-colors hover:bg-[#005B3A] sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs"
                      >
                        <span>Explore CRM</span>
                        <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                {activeTab === 'repairs' && (
                  <div>
                    <div className="flex items-start justify-between gap-2 border-b border-[#E6EDE9] pb-2 sm:gap-4 sm:pb-4">
                      <div>
                        <p className="text-xs font-semibold leading-tight text-black sm:text-lg">
                          MNT-00214 · Flat 2, 14 Park Lane
                        </p>
                        <p className="mt-0.5 text-[10px] leading-tight text-black/65 sm:text-xs">
                          5-Step Maintenance · Tenant &amp; Landlord Portals synced live
                        </p>
                      </div>
                      <Wrench
                        className="h-4 w-4 shrink-0 text-[#009760] sm:h-5 sm:w-5"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:mt-4 sm:gap-4">
                      <div className="space-y-1.5 text-[10px] leading-tight sm:space-y-2.5 sm:text-xs">
                        <div>
                          <p className="text-[9.5px] font-medium text-black/55 sm:text-[11px]">Tenant Report</p>
                          <p className="mt-0.5 font-medium text-black">
                            James · Boiler fault at 01:00 on WhatsApp
                          </p>
                        </div>
                        <div>
                          <p className="text-[9.5px] font-medium text-black/55 sm:text-[11px]">Contractor Fix</p>
                          <p className="mt-0.5 font-medium text-black">
                            Ace Heating attended 14:40 · £186.00
                          </p>
                        </div>
                      </div>

                      <div className="border-l border-[#E6EDE9] pl-2.5 sm:pl-4">
                        <p className="text-[9.5px] font-medium text-black/55 sm:text-[11px]">
                          Landlord Statement (Sarah)
                        </p>
                        <div className="mt-1.5 space-y-1 font-mono text-[10px] tabular-nums sm:mt-2 sm:space-y-1.5 sm:text-xs">
                          <div className="flex justify-between gap-1 text-black/75">
                            <span>Rent matched</span>
                            <span>£2,975.00</span>
                          </div>
                          <div className="flex justify-between gap-1 text-black/75">
                            <span>Ace Heating netted</span>
                            <span>-£186.00</span>
                          </div>
                          <div className="flex justify-between gap-1 border-t border-[#E6EDE9] pt-1 font-semibold text-[#005B3A] sm:pt-1.5">
                            <span>Net payout</span>
                            <span>£2,789.00</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#E6EDE9] pt-2 sm:mt-5 sm:pt-4">
                      <button
                        type="button"
                        onClick={() => onOpenPortal('tenant')}
                        className="text-[10.5px] font-semibold text-[#005B3A] hover:underline sm:text-xs"
                      >
                        Preview Tenant Portal
                      </button>
                      <a
                        href="/two-way-portals"
                        onClick={(e) => {
                          e.preventDefault();
                          if (onNavigatePage) {
                            onNavigatePage('two-way-portals');
                          } else {
                            onOpenPortal('landlord');
                          }
                        }}
                        className="inline-flex shrink-0 items-center gap-1 rounded-[4px] bg-[#009760] px-2.5 py-1 text-[10.5px] font-semibold text-white transition-colors hover:bg-[#005B3A] sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs"
                      >
                        <span>Explore Portals</span>
                        <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Secondary Layered SaaS Mini-Card matching multi-card depth */}
              <div className="mt-2 flex items-center justify-between gap-2 rounded-[6px] border border-white/20 bg-[#021C12]/80 px-3 py-2 text-white backdrop-blur-xs sm:mt-3.5 sm:gap-4 sm:px-4 sm:py-3">
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-[#8FF2BA] sm:h-4 sm:w-4" aria-hidden="true" />
                  <p className="truncate text-[10.5px] text-white/95 sm:text-xs">
                    <span className="font-semibold text-white">08:59 Morning Brief:</span> 2
                    viewings booked overnight, 1 repair settled, 0 office chasers.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="shrink-0 whitespace-nowrap text-[10.5px] font-semibold text-[#8FF2BA] hover:text-white sm:text-xs"
                >
                  Book demo
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>

      {/* Dedicated Supported Ecosystem Section right after Hero */}
      <section
        aria-label="Supported ecosystem"
        className="border-y border-[#E6EDE9] bg-white py-6 sm:py-7"
      >
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <span className="shrink-0 text-center text-sm font-medium tracking-wide text-black lg:text-left">
              Supported ecosystem
            </span>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:flex-nowrap lg:justify-end lg:gap-8">
              {/* 1. UK GDPR */}
              <div className="flex h-10 shrink-0 items-center gap-2.5 rounded-[3px] border border-[#E2E6E4] bg-[#F5F6F5] px-3 opacity-85 grayscale">
                <svg
                  viewBox="0 0 40 40"
                  className="h-7 w-7 shrink-0 text-[#555A57]"
                  aria-hidden="true"
                >
                  <circle
                    cx="20"
                    cy="20"
                    r="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="20"
                    cy="20"
                    r="10.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.55"
                  />
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const cx = (20 + Math.cos(rad) * 14.2).toFixed(2);
                    const cy = (20 + Math.sin(rad) * 14.2).toFixed(2);
                    return <circle key={deg} cx={cx} cy={cy} r="1.1" fill="currentColor" />;
                  })}
                  <text
                    x="20"
                    y="22.3"
                    textAnchor="middle"
                    fontSize="6.5"
                    fontWeight="700"
                    fill="#4A4E4C"
                    fontFamily="system-ui, sans-serif"
                  >
                    GDPR
                  </text>
                </svg>
                <div className="min-w-0 leading-tight">
                  <p className="whitespace-nowrap text-xs font-semibold tracking-tight text-[#3B3F3D]">
                    UK GDPR
                  </p>
                  <p className="whitespace-nowrap text-[10px] font-normal text-[#6B706D]">
                    ICO compliant
                  </p>
                </div>
              </div>

              {/* 2. Big Idea Challenge */}
              <div className="h-10 shrink-0 overflow-hidden rounded-[3px] border border-[#E2E6E4] bg-[#E5E7E6] opacity-85 grayscale">
                <img
                  src="/assets/aistudio/big-idea-challenge__1__92e0d4c6.jpg"
                  alt="Big Idea Challenge"
                  referrerPolicy="no-referrer"
                  className="h-full w-auto object-contain"
                />
              </div>

              {/* 3. Credas */}
              <div className="flex h-10 shrink-0 items-center justify-center rounded-[3px] bg-[#3A3E42] px-3 py-1.5 opacity-85 grayscale">
                <img
                  src="/assets/aistudio/credas__1__154a0ff7.png"
                  alt="Credas"
                  referrerPolicy="no-referrer"
                  className="h-full w-auto object-contain"
                />
              </div>

              {/* 4. NexCell Solutions */}
              <div className="h-10 shrink-0 overflow-hidden rounded-[3px] bg-[#3E4347] opacity-85 grayscale">
                <img
                  src="/assets/aistudio/image_cfad116a.png"
                  alt="NexCell Solutions"
                  referrerPolicy="no-referrer"
                  className="h-full w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
