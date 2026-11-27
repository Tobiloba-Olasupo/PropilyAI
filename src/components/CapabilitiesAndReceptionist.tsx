'use client';

import {
  ArrowsLeftRight,
  Certificate,
  Circuitry,
  Headset,
  IdentificationCard,
  PhoneCall,
  Play,
  ShieldCheck,
  Vault,
  X,
} from '@phosphor-icons/react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { CORE_CAPABILITIES, type AppPage, type PlatformTabId } from '../data/propilyContent';

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

interface CapabilitiesAndReceptionistProps {
  onSelectModule: (tabId: PlatformTabId) => void;
  onOpenAiReceptionist?: () => void;
  onNavigatePage?: (page: AppPage) => void;
}

const RECEPTIONIST_CARDS = [
  {
    id: 'right-branch',
    title: '23:47 · Answers on your number',
    description:
      'Picks up calls, WhatsApp and portal leads 24/7 on your agency’s own number, states it is an AI and records contact consent.',
    icon: PhoneCall,
  },
  {
    id: 'scored-before-hangup',
    title: '23:49 · Scored before hang-up',
    description:
      'Qualifies budget, move date and area in natural conversation, scoring the caller out of 100 and opening one live CRM record.',
    icon: IdentificationCard,
  },
  {
    id: 'matched-booked',
    title: '23:52 · Matched, booked, routed',
    description:
      'Matches the applicant to live stock, books into a real calendar slot and assigns the right branch and negotiator automatically.',
    icon: ShieldCheck,
  },
  {
    id: 'morning-ready',
    title: '08:59 · Zero fields typed by hand',
    description:
      'Your team arrives to booked viewings, full transcripts and caller notes, with urgent enquiries escalated to a person when needed.',
    icon: ArrowsLeftRight,
  },
];

const RECEPTIONIST_METRICS = [
  { value: '0', label: 'Calls missed' },
  { value: '5 min', label: 'Call to booked viewing' },
  { value: '0', label: 'Fields typed by hand' },
  { value: '24/7', label: 'On your own number' },
];

function renderCapabilityIcon(
  name: 'phone' | 'sparkles' | 'shield' | 'pound',
  isPrimaryCard: boolean,
) {
  const colorClass = isPrimaryCard ? 'text-white' : 'text-[#009760]';

  switch (name) {
    case 'phone':
      return <Headset weight="regular" size={34} className={colorClass} aria-hidden="true" />;
    case 'sparkles':
      return <Circuitry weight="regular" size={34} className={colorClass} aria-hidden="true" />;
    case 'shield':
      return <Certificate weight="regular" size={34} className={colorClass} aria-hidden="true" />;
    case 'pound':
      return <Vault weight="regular" size={34} className={colorClass} aria-hidden="true" />;
  }
}

export default function CapabilitiesAndReceptionist({
  onSelectModule,
  onOpenAiReceptionist,
  onNavigatePage,
}: CapabilitiesAndReceptionistProps) {
  const [workspaceImgError, setWorkspaceImgError] = useState(false);
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const [sampleScenario, setSampleScenario] = useState<'enquiry' | 'repair'>('enquiry');

  useEffect(() => {
    if (!walkthroughOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWalkthroughOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [walkthroughOpen]);

  const handleCardClick = (itemId: string, tabId: PlatformTabId) => {
    if (itemId === 'ai-receptionist') {
      if (onNavigatePage) {
        onNavigatePage('ai-receptionist');
        return;
      }
      if (onOpenAiReceptionist) {
        onOpenAiReceptionist();
        return;
      }
    }
    if (itemId === 'trinity-ai' && onNavigatePage) {
      onNavigatePage('trinity-ai');
      return;
    }
    if (itemId === 'lettings-compliance' && onNavigatePage) {
      onNavigatePage('lettings-compliance');
      return;
    }
    if (itemId === 'automated-finance' && onNavigatePage) {
      onNavigatePage('finance-accounting');
      return;
    }
    onSelectModule(tabId);
  };

  return (
    <>
      {/* Section 2: 4-Column Core Capabilities Grid */}
      <section id="platform" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: SECTION_EASE }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="text-3xl font-medium tracking-tight text-black sm:text-[46px] sm:leading-[1.1]">
              One connected system, from the first call to the landlord payout.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-black sm:text-lg">
              Every enquiry comes in through the AI receptionist, lands in the Propily CRM as one
              record, and reaches tenants and landlords through their own portals, customisable to
              your branches, rules and guardrails.
            </p>
          </motion.div>

          <div className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_CAPABILITIES.map((item, index) => {
              const isFirst = index === 0;
              const cardInner = (
                <div
                  className={`flex h-full flex-col justify-between p-7 ${
                    isFirst
                      ? 'rounded-[3px] bg-gradient-to-br from-[#00462D] via-[#005E3C] to-[#009760] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,91,58,0.22)]'
                      : 'rounded-[2px] bg-[#F3F6F4]'
                  }`}
                >
                  <div>
                    <div className="mb-5">{renderCapabilityIcon(item.iconName, isFirst)}</div>
                    <h3
                      className={`text-xl font-medium tracking-tight sm:text-[24px] ${
                        isFirst ? 'text-white' : 'text-black'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-[15px] leading-relaxed ${
                        isFirst ? 'text-white/95' : 'text-black'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => handleCardClick(item.id, item.tabId)}
                      className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] px-5 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isFirst
                          ? 'bg-[#E8F5EF] text-[#005B3A] hover:bg-white focus-visible:outline-white'
                          : 'bg-[#005B3A] text-white hover:bg-[#009760] focus-visible:outline-[#009760]'
                      }`}
                    >
                      Explore Module
                    </button>
                  </div>
                </div>
              );

              if (isFirst) {
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.85, delay: index * 0.14, ease: SECTION_EASE }}
                    className="h-full"
                  >
                    {cardInner}
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, delay: index * 0.14, ease: SECTION_EASE }}
                  className="h-full"
                >
                  <div className="group h-full rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] transition-all duration-300 hover:-translate-y-1 hover:from-[#009760]/80 hover:via-[#9EDAC0] hover:to-[#16C784]/90 hover:shadow-[0_12px_28px_rgba(0,40,25,0.08)]">
                    {cardInner}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: AI Receptionist Split + 2x2 Feature Cards + Bottom 4-Metric Strip */}
      <section
        id="ai-receptionist"
        className="bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Tall Media Card with Play Affordance and Bottom Caption */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.0, ease: SECTION_EASE }}
              className="lg:col-span-5"
            >
              <div className="group relative h-full min-h-[420px] overflow-hidden rounded-[3px] bg-[#004A30] sm:min-h-[480px]">
                {!workspaceImgError ? (
                  <img
                    src="/src/assets/images/always_on_agency_desk_1795010161990.jpg"
                    alt="UK lettings team using Propily 24/7 AI receptionist"
                    referrerPolicy="no-referrer"
                    onError={() => setWorkspaceImgError(true)}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full min-h-[420px] items-center justify-center bg-[#004A30]">
                    <PhoneCall weight="regular" size={44} className="text-[#16C784]" />
                  </div>
                )}

                {/* Bottom contrast scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10"
                />

                {/* Centered Play Walkthrough Button with Subtle Ambient Pulse */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 animate-ping rounded-full bg-[#16C784]/35 [animation-duration:2.6s]"
                  />
                  <button
                    type="button"
                    onClick={() => setWalkthroughOpen(true)}
                    aria-label="Preview live AI receptionist call walkthrough"
                    className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#16C784] text-black shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <Play weight="fill" size={24} className="ml-0.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Bottom Caption Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <h3 className="text-xl font-medium tracking-tight text-white sm:text-[26px]">
                    24/7 Front Desk Automation
                  </h3>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-white/90">
                    Every inbound call, WhatsApp message, and portal enquiry answered, scored,
                    and booked directly into your CRM.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Main Heading, Intro Copy, and 2x2 Cards */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, ease: SECTION_EASE }}
              >
                <h2 className="text-3xl font-medium tracking-tight text-black sm:text-[42px] sm:leading-[1.12]">
                  The phone rings at 23:47. Your agents log in to a booked viewing.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-black">
                  Propily does this for every call, WhatsApp and portal lead, all night, on your
                  agency’s own number. The AI receptionist answers naturally, records consent,
                  scores the applicant, matches them to live listings and books straight into a real
                  slot, with nothing typed by hand.
                </p>
              </motion.div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {RECEPTIONIST_CARDS.map((card, index) => {
                  const Icon = card.icon;
                  const isFirst = index === 0;
                  const cardInner = (
                    <div
                      className={`h-full p-5 ${
                        isFirst
                          ? 'rounded-[3px] bg-gradient-to-br from-[#00462D] via-[#005E3C] to-[#009760] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,91,58,0.2)]'
                          : 'rounded-[2px] bg-[#F3F6F4]'
                      }`}
                    >
                      <Icon
                        weight="regular"
                        size={26}
                        className={isFirst ? 'text-white' : 'text-[#009760]'}
                        aria-hidden="true"
                      />
                      <h3
                        className={`mt-3 text-[17px] font-medium ${
                          isFirst ? 'text-white' : 'text-black'
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          isFirst ? 'text-white/95' : 'text-black'
                        }`}
                      >
                        {card.description}
                      </p>
                    </div>
                  );

                  if (isFirst) {
                    return (
                      <motion.div
                        key={card.id}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, delay: 0.14 + index * 0.12, ease: SECTION_EASE }}
                        className="h-full"
                      >
                        {cardInner}
                      </motion.div>
                    );
                  }

                  return (
                    <motion.div
                      key={card.id}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.8, delay: 0.14 + index * 0.12, ease: SECTION_EASE }}
                      className="h-full"
                    >
                      <div className="group h-full rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] transition-all duration-300 hover:-translate-y-1 hover:from-[#009760]/80 hover:via-[#9EDAC0] hover:to-[#16C784]/90 hover:shadow-[0_10px_24px_rgba(0,40,25,0.07)]">
                        {cardInner}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {onOpenAiReceptionist && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: 0.36, ease: SECTION_EASE }}
                  className="mt-7 flex flex-wrap items-center gap-4"
                >
                  <button
                    type="button"
                    onClick={() => setWalkthroughOpen(true)}
                    className="group inline-flex h-[42px] items-center gap-2 rounded-[3px] bg-[#009760] px-5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760]"
                  >
                    <span>Hear a sample call walkthrough</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenAiReceptionist}
                    className="inline-flex h-[42px] items-center gap-1.5 rounded-[3px] border border-[#CFE3D8] bg-white px-4 text-sm font-semibold text-[#005B3A] transition-colors hover:border-[#009760] hover:bg-[#F3F6F4]"
                  >
                    <span>Explore AI Receptionist</span>
                  </button>
                </motion.div>
              )}
            </div>
          </div>

          {/* Bottom 4-Column Centered Metrics Strip */}
          <div className="mt-14 grid grid-cols-2 gap-8 border-t border-[#E6EDE9] pt-10 text-center lg:grid-cols-4">
            {RECEPTIONIST_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: idx * 0.14, ease: SECTION_EASE }}
              >
                <p className="font-mono text-xl font-semibold tracking-tight text-[#009760] sm:text-2xl">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs font-medium text-black sm:text-sm">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive AI Receptionist Call & Transcript Walkthrough Modal */}
      {walkthroughOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="receptionist-walkthrough-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setWalkthroughOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-[3px] border border-[#DDE5E0] bg-white p-6 shadow-xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="receptionist-walkthrough-title"
                  className="text-xl font-medium tracking-tight text-black"
                >
                  AI Receptionist Live Call Walkthrough
                </h3>
                <p className="mt-1 text-xs text-black">
                  Inspect how Propily handles inbound applicant calls and existing tenant repairs.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWalkthroughOpen(false)}
                aria-label="Close walkthrough modal"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-[#E2EAE5] text-black hover:bg-[#F6F9F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-1 rounded-[3px] border border-[#DDE5E0] bg-[#F6F9F7] p-1">
              <button
                type="button"
                onClick={() => setSampleScenario('enquiry')}
                className={`rounded-[3px] py-2 text-xs font-semibold transition-colors ${
                  sampleScenario === 'enquiry'
                    ? 'bg-[#005B3A] text-white'
                    : 'text-black hover:text-[#009760]'
                }`}
              >
                New Portal Enquiry
              </button>
              <button
                type="button"
                onClick={() => setSampleScenario('repair')}
                className={`rounded-[3px] py-2 text-xs font-semibold transition-colors ${
                  sampleScenario === 'repair'
                    ? 'bg-[#005B3A] text-white'
                    : 'text-black hover:text-[#009760]'
                }`}
              >
                Existing Tenant Repair
              </button>
            </div>

            <div className="mt-4 space-y-3 rounded-[3px] border border-[#DDE5E0] bg-[#F6F9F7] p-4 text-xs leading-relaxed">
              {sampleScenario === 'enquiry' ? (
                <>
                  <p className="text-black">
                    <span className="font-semibold text-[#005B3A]">AI Receptionist (23:47):</span>{' '}
                    Good evening, Harlow and Rye Lettings. I am Propily’s AI assistant. With your
                    permission, this call is recorded. Are you calling about the 2-bed flat on
                    Rectory Grove?
                  </p>
                  <p className="text-black">
                    <span className="font-semibold text-black">Tom Ellis:</span> Yes, my budget
                    is £3,000 pcm, moving within a month with references ready. Can I view this
                    Saturday morning?
                  </p>
                  <div className="border-t border-[#DDE5E0] pt-2.5 font-mono text-[11px] text-[#005B3A]">
                    Score 90/100 · 94% match · Viewing booked Sat 10:30 · Alex Morgan (Islington)
                  </div>
                </>
              ) : (
                <>
                  <p className="text-black">
                    <span className="font-semibold text-[#005B3A]">Propily AI (01:00):</span> Hello
                    James, I have matched your WhatsApp to Flat 2, 14 Park Lane. You mentioned
                    the boiler has no hot water, so I am raising job #MNT-00214 now.
                  </p>
                  <p className="text-black">
                    <span className="font-semibold text-black">James (Tenant):</span> Thank you, can
                    the engineer attend after 13:30 today?
                  </p>
                  <div className="border-t border-[#DDE5E0] pt-2.5 font-mono text-[11px] text-[#005B3A]">
                    Landlord Sarah notified · Ace Heating booked 14:00 · Fixed (£186 on statement)
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setWalkthroughOpen(false)}
              className="mt-5 w-full rounded-[3px] bg-[#009760] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005B3A]"
            >
              Close Walkthrough
            </button>
          </div>
        </div>
      )}
    </>
  );
}
