'use client';

import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  Check,
  Clock,
  Eye,
  FileCheck2,
  Minus,
  PhoneCall,
  Play,
  Plus,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { AppPage, PlatformTabId } from '../data/propilyContent';
import type { InfoTopic } from './Modals';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface AiReceptionistPageProps {
  onOpenDemo: () => void;
  onOpenPortal: (type: 'landlord' | 'tenant') => void;
  onNavigateHomeSection: (selector: string, tabId?: PlatformTabId) => void;
  onOpenInfo: (topic: InfoTopic) => void;
  onNavigatePage?: (page: AppPage) => void;
}

function GoogleDriveColorIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M12.2 5.5 4.2 19.3l3.9 6.7L16.1 12.2 12.2 5.5Z" fill="#0F9D58" />
      <path d="M19.8 5.5H12.2l8 13.8h7.6l-8-13.8Z" fill="#FFBA00" />
      <path d="M12.1 19.3 8.1 26h15.8l3.9-6.7H12.1Z" fill="#2684FC" />
    </svg>
  );
}

function WhatsAppIconMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 3.2C8.95 3.2 3.2 8.83 3.2 15.77c0 2.48.74 4.9 2.13 6.96L3.6 28.8l6.31-1.64a12.88 12.88 0 0 0 6.09 1.53c7.05 0 12.8-5.63 12.8-12.57C28.8 9.18 23.05 3.2 16 3.2Z"
        fill="#25D366"
      />
      <path
        d="M22.26 19.6c-.34-.17-2.01-.99-2.32-1.1-.31-.12-.54-.17-.77.17-.23.34-.88 1.1-1.08 1.33-.2.23-.4.26-.74.09-.34-.17-1.44-.53-2.74-1.68-1.01-.9-1.7-2.01-1.9-2.35-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.09-.17-.77-1.84-1.05-2.52-.28-.66-.56-.57-.77-.58h-.66c-.23 0-.6.08-.91.42-.31.34-1.2 1.16-1.2 2.83s1.23 3.29 1.4 3.52c.17.23 2.41 3.66 5.84 5.13.82.35 1.45.56 1.95.72.82.26 1.56.22 2.15.13.66-.1 2.01-.82 2.29-1.61.28-.79.28-1.47.2-1.61-.08-.14-.31-.23-.65-.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function RightmoveIconMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 4.5 5 13.7V26.5h7.6v-6.2L16 17.5l3.4 2.8v6.2H27V13.7L16 4.5Z"
        fill="none"
        stroke="#00DEB6"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ZooplaIconMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#7336F5" />
      <path
        d="M9.2 9.4h13.6v3.3L14 20.1h8.8v3.5H9.2v-3.3l8.8-7.4H9.2V9.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function OnTheMarketIconMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 3.5c-5.6 0-10.1 4.4-10.1 9.9 0 6.8 8.3 14 9.5 15a1 1 0 0 0 1.2 0c1.2-1 9.5-8.2 9.5-15 0-5.5-4.5-9.9-10.1-9.9Z"
        fill="none"
        stroke="#E45353"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="13.4" r="4.1" fill="none" stroke="#475569" strokeWidth="2.8" />
    </svg>
  );
}

type OrbitChannelId =
  | 'whatsapp'
  | 'rightmove'
  | 'onthemarket'
  | 'zoopla'
  | 'gmail'
  | 'outlook'
  | 'drive';

const ORBIT_MOBILE_CHANNELS: { name: string; id: OrbitChannelId; src?: string }[] = [
  { name: 'WhatsApp', id: 'whatsapp' },
  { name: 'Rightmove', id: 'rightmove' },
  { name: 'OnTheMarket', id: 'onthemarket' },
  { name: 'Zoopla', id: 'zoopla' },
  { name: 'Gmail', id: 'gmail', src: '/assets/aistudio/gmail_8697fc71.png' },
  { name: 'Outlook', id: 'outlook', src: '/assets/aistudio/outlook_8fe6a73c.png' },
  { name: 'Google Drive', id: 'drive' },
];

const HERO_METRICS = [
  {
    value: '0',
    title: 'Calls missed overnight',
    detail: 'Answers on your agency number 24/7.',
  },
  {
    value: '5 min',
    title: 'Call to booked viewing',
    detail: 'Qualified, scored and placed in your diary.',
  },
  {
    value: '0',
    title: 'Fields typed by hand',
    detail: 'Saved once to your central Propily CRM.',
  },
  {
    value: '100-pt',
    title: 'Live applicant scoring',
    detail: 'Ranked on budget, timeline and readiness.',
  },
];

const RECEPTIONIST_STEPS = [
  {
    number: '01',
    icon: PhoneCall,
    title: 'Answers on your own number',
    description:
      'Picks up inbound calls, WhatsApp and portal leads 24/7, identifies itself as an AI and records contact consent.',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Scored before hang-up',
    description:
      'Captures budget, move-in date, area and referencing readiness to score every caller out of 100 in real time.',
  },
  {
    number: '03',
    icon: CalendarCheck2,
    title: 'Matched & booked into real slots',
    description:
      'Pairs applicants with live stock and books straight into your Google or Outlook branch calendar without double-booking.',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Routed with zero manual typing',
    description:
      'Drops full transcripts, recordings and next actions into one CRM record so agents log in ready at 08:59.',
  },
];

const OVERNIGHT_TIMELINE = [
  {
    time: '23:47',
    title: 'Phone rings after hours',
    detail: 'Answers +44 7700 900418, states AI role and records GDPR consent.',
    active: false,
  },
  {
    time: '23:49',
    title: 'Scored before he hangs up',
    detail: 'Tom Ellis scored 90/100 with £3,000 pcm budget for Rectory Grove.',
    active: false,
  },
  {
    time: '23:50',
    title: 'Saved to one CRM record',
    detail: 'Transcript, consent log and contact profile created automatically.',
    active: false,
  },
  {
    time: '23:52',
    title: 'Matched, booked & confirmed',
    detail: '94% match found. Sat 10:30 booked with Alex Morgan via WhatsApp.',
    active: true,
  },
  {
    time: '08:59',
    title: 'Agent logs in to booked viewings',
    detail: 'Confirmed slot sits in Islington branch diary with 0 fields typed.',
    active: false,
  },
];

const RULES_CARDS = [
  {
    icon: Eye,
    title: 'Complete Transparency',
    detail:
      'The AI identifies itself as an AI assistant at the start of every call or message. It never pretends to be a human negotiator.',
    linkLabel: null,
    linkTarget: null,
  },
  {
    icon: FileCheck2,
    title: 'Consent First',
    detail:
      'It asks permission before storing personal details and logs timestamped consent directly against the applicant record.',
    linkLabel: null,
    linkTarget: null,
  },
  {
    icon: CalendarCheck2,
    title: 'Real Branch Availability',
    detail:
      'It only offers viewing slots your branch can staff, reading directly from your Viewings and Branches settings.',
    linkLabel: 'Viewings & Branches',
    linkTarget: 'viewing-coordination' as PlatformTabId,
  },
  {
    icon: Clock,
    title: 'Always On',
    detail:
      'Runs 24 hours a day, 7 days a week across evenings, weekends and bank holidays on your existing agency number.',
    linkLabel: null,
    linkTarget: null,
  },
];

const RECEPTIONIST_FAQS = [
  {
    question: 'Can an AI really answer my agency’s own phone number?',
    answer:
      'Yes. Propily answers your agency’s published branch numbers in natural, low-latency UK speech. It qualifies buyers and tenants against live stock, books real calendar slots, or logs repair tickets directly into your CRM.',
  },
  {
    question: 'Which channels does the AI receptionist cover?',
    answer:
      'One AI brain handles inbound voice calls, WhatsApp Business messaging, and instant automated WhatsApp outreach for Rightmove, Zoopla, OnTheMarket, and agency website enquiries.',
  },
  {
    question: 'What happens when someone enquires on Rightmove or Zoopla?',
    answer:
      'Within seconds of a portal enquiry arriving, Propily messages the applicant on WhatsApp, confirms their move timeline, budget, and referencing or chain readiness, scores them out of 100, and books a viewing.',
  },
  {
    question: 'What if the caller asks to speak to a person?',
    answer:
      'Propily knows its boundaries. If a caller asks for a negotiator or branch manager, it performs a warm transfer during office hours and drops a structured transcript and summary straight into your CRM Inbox.',
  },
  {
    question: 'Can we start with the AI receptionist or CRM first?',
    answer:
      'Yes. Start with the CRM on its own, add the 24/7 AI receptionist on your number, or run the entire connected operating system including client portals and accounting.',
  },
];

export default function AiReceptionistPage({
  onOpenDemo,
  onOpenPortal,
  onNavigateHomeSection,
  onNavigatePage,
}: AiReceptionistPageProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeTimelineIdx, setActiveTimelineIdx] = useState(3);
  const [leadsView, setLeadsView] = useState<'pipeline' | 'list'>('pipeline');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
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

  const markImgError = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <>
      {/* Section 1: Concentric Orbital Hero Featuring Icon-Only WhatsApp, Portals, Email & Google Drive */}
      <section className="relative overflow-hidden bg-white pb-16 pt-14 sm:pb-22 sm:pt-18 lg:pb-24 lg:pt-24">
        {/* Orbital Canvas Wrapper */}
        <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="relative mx-auto flex min-h-[450px] max-w-[1160px] flex-col items-center justify-center pb-12 pt-6 sm:min-h-[540px] sm:pb-16 lg:min-h-[600px]">
            {/* Desktop Concentric Orbit Rings (Positioned around center focal copy) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex"
            >
              {/* Inner ring framing central headline */}
              <div className="h-[530px] w-[530px] rounded-full border border-[#E2EBE6] lg:h-[590px] lg:w-[590px]" />
              {/* Middle orbit ring */}
              <div className="absolute h-[790px] w-[790px] rounded-full border border-[#E6EEEA] lg:h-[860px] lg:w-[860px]" />
              {/* Outer orbit ring */}
              <div className="absolute h-[1060px] w-[1060px] rounded-full border border-[#ECF2EF] lg:h-[1140px] lg:w-[1140px]" />
            </div>

            {/* LEFT-SIDE ORBIT NODES (Desktop md+) — Gently floating live constellation */}
            <div className="pointer-events-none absolute inset-0 hidden md:block">
              {/* Top-left inner ring: Caller avatar */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, -6, 0], x: [0, 3, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.08 },
                        scale: { duration: 0.55, delay: 0.08 },
                        y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
                        x: { duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
                      }
                }
                className="absolute left-[14%] top-[6%] lg:left-[20%] lg:top-[5%]"
              >
                <div className="h-11 w-11 overflow-hidden rounded-full border-2 border-white shadow-[0_8px_24px_rgba(0,40,25,0.12)]">
                  <img
                    src="/src/assets/images/lead_capture_agent_london_1795185635118.jpg"
                    alt="London residential applicant"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </motion.div>

              {/* Outer-left upper: WhatsApp Icon Only */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, -9, 0], x: [0, -3, 0], rotate: [-2, 2, -2] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.14 },
                        scale: { duration: 0.55, delay: 0.14 },
                        y: { duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 0.1 },
                        x: { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.1 },
                        rotate: { duration: 6.0, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                className="absolute left-[3%] top-[20%] lg:left-[7%] lg:top-[18%]"
                title="WhatsApp Business"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#DCE8E1] bg-white shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <WhatsAppIconMark className="h-7 w-7" />
                </div>
              </motion.div>

              {/* Middle-left upper: Rightmove Icon Only */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, 8, 0], x: [0, 4, 0], rotate: [1.5, -1.5, 1.5] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.2 },
                        scale: { duration: 0.55, delay: 0.2 },
                        y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 },
                        x: { duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 },
                        rotate: { duration: 5.6, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                className="absolute left-[13%] top-[33%] lg:left-[17%] lg:top-[30%]"
                title="Rightmove"
              >
                <div className="flex h-13 w-13 items-center justify-center rounded-full border border-[#DCE8E1] bg-white shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <RightmoveIconMark className="h-7 w-7" />
                </div>
              </motion.div>

              {/* Middle-left status callout */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 1, y: [0, -5, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.26 },
                        y: { duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 1.1 },
                      }
                }
                className="absolute left-[5%] top-[48%] lg:left-[9%] lg:top-[46%]"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#BFD9CB] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#005B3A] shadow-[0_8px_22px_rgba(0,40,25,0.08)]">
                  <Check className="h-3.5 w-3.5 text-[#009760]" aria-hidden="true" />
                  <span>Viewing booked</span>
                </div>
              </motion.div>

              {/* Outer-left lower: Zoopla Icon Only */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, -8, 0], x: [0, 3, 0], rotate: [-1.5, 2, -1.5] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.3 },
                        scale: { duration: 0.55, delay: 0.3 },
                        y: { duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
                        x: { duration: 6.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
                        rotate: { duration: 6.2, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                className="absolute bottom-[21%] left-[4%] lg:bottom-[20%] lg:left-[8%]"
                title="Zoopla"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#DCE8E1] bg-white shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <ZooplaIconMark className="h-7 w-7" />
                </div>
              </motion.div>

              {/* Inner-left lower: OnTheMarket Icon Only */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, 7, 0], x: [0, -3, 0], rotate: [2, -1.5, 2] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.34 },
                        scale: { duration: 0.55, delay: 0.34 },
                        y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.0 },
                        x: { duration: 5.9, repeat: Infinity, ease: 'easeInOut', delay: 1.0 },
                        rotate: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                className="absolute bottom-[9%] left-[19%] lg:bottom-[10%] lg:left-[22%]"
                title="OnTheMarket"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DCE8E1] bg-white shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <OnTheMarketIconMark className="h-6 w-6" />
                </div>
              </motion.div>

              {/* Left subtle negotiator badge */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, 5, 0], x: [0, -2, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.38 },
                        scale: { duration: 0.55, delay: 0.38 },
                        y: { duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
                        x: { duration: 6.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
                      }
                }
                className="hidden lg:block lg:absolute lg:bottom-[30%] lg:left-[19%]"
              >
                <div className="h-11 w-11 overflow-hidden rounded-full border-2 border-white shadow-[0_8px_24px_rgba(0,40,25,0.12)]">
                  <img
                    src="/src/assets/images/hero_proptech_director_1795010164518.jpg"
                    alt="Branch negotiator"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </motion.div>
            </div>

            {/* RIGHT-SIDE ORBIT NODES (Desktop md+) — Gently floating live constellation */}
            <div className="pointer-events-none absolute inset-0 hidden md:block">
              {/* Top-right inner ring: Agency director avatar */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, 6, 0], x: [0, -3, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.1 },
                        scale: { duration: 0.55, delay: 0.1 },
                        y: { duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                        x: { duration: 6.6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                      }
                }
                className="absolute right-[16%] top-[7%] lg:right-[21%] lg:top-[6%]"
              >
                <div className="h-11 w-11 overflow-hidden rounded-full border-2 border-white shadow-[0_8px_24px_rgba(0,40,25,0.12)]">
                  <img
                    src="/src/assets/images/hero_estate_director_1795008890246.jpg"
                    alt="UK estate agency director"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </motion.div>

              {/* Outer-right upper: Gmail */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, -8, 0], x: [0, 3, 0], rotate: [1.5, -2, 1.5] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.16 },
                        scale: { duration: 0.55, delay: 0.16 },
                        y: { duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 },
                        x: { duration: 6.0, repeat: Infinity, ease: 'easeInOut', delay: 0.3 },
                        rotate: { duration: 5.8, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                className="absolute right-[4%] top-[19%] lg:right-[8%] lg:top-[17%]"
                title="Gmail"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#DCE8E1] bg-white shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <img
                    src="/assets/aistudio/gmail_8697fc71.png"
                    alt="Gmail"
                    referrerPolicy="no-referrer"
                    className="h-6 w-6 object-contain"
                  />
                </div>
              </motion.div>

              {/* Middle-right upper: Outlook */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, 9, 0], x: [0, -4, 0], rotate: [-2, 1.5, -2] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.22 },
                        scale: { duration: 0.55, delay: 0.22 },
                        y: { duration: 4.9, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
                        x: { duration: 6.3, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
                        rotate: { duration: 6.1, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                className="absolute right-[14%] top-[35%] lg:right-[18%] lg:top-[33%]"
                title="Outlook"
              >
                <div className="flex h-13 w-13 items-center justify-center rounded-full border border-[#DCE8E1] bg-white shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <img
                    src="/assets/aistudio/outlook_8fe6a73c.png"
                    alt="Microsoft Outlook"
                    referrerPolicy="no-referrer"
                    className="h-7 w-7 object-contain"
                  />
                </div>
              </motion.div>

              {/* Right micro call badge */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 1, y: [0, -6, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.28 },
                        y: { duration: 5.3, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
                      }
                }
                className="hidden lg:block lg:absolute lg:right-[4%] lg:top-[44%]"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8E1] bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-black shadow-[0_8px_22px_rgba(0,40,25,0.07)]">
                  <PhoneCall className="h-3.5 w-3.5 text-[#009760]" aria-hidden="true" />
                  <span>23:47 · Live</span>
                </div>
              </motion.div>

              {/* Outer-right lower: Google Drive */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, -9, 0], x: [0, -3, 0], rotate: [1.5, -1.5, 1.5] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.32 },
                        scale: { duration: 0.55, delay: 0.32 },
                        y: { duration: 4.7, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
                        x: { duration: 6.1, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
                        rotate: { duration: 5.7, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                className="absolute bottom-[23%] right-[6%] lg:bottom-[22%] lg:right-[10%]"
                title="Google Drive"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#DCE8E1] bg-white shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <GoogleDriveColorIcon className="h-7 w-7" />
                </div>
              </motion.div>

              {/* Inner-right lower: Answered check badge */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, 6, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.36 },
                        scale: { duration: 0.55, delay: 0.36 },
                        y: { duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 1.3 },
                      }
                }
                className="absolute bottom-[10%] right-[19%] lg:bottom-[10%] lg:right-[22%]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#BFD9CB] bg-[#E8F5EF] text-[#009760] shadow-[0_10px_28px_rgba(0,40,25,0.08)]">
                  <Check className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
                </div>
              </motion.div>

              {/* Right lower portrait */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, -6, 0], x: [0, 2, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.4 },
                        scale: { duration: 0.55, delay: 0.4 },
                        y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
                        x: { duration: 6.7, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
                      }
                }
                className="hidden lg:block lg:absolute lg:bottom-[30%] lg:right-[19%]"
              >
                <div className="h-11 w-11 overflow-hidden rounded-full border-2 border-white shadow-[0_8px_24px_rgba(0,40,25,0.12)]">
                  <img
                    src="/src/assets/images/viewing_agent_doorstep_1795185636339.jpg"
                    alt="Applicant arriving for viewing"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </motion.div>
            </div>

            {/* CENTERED HERO COPY & ACTIONS */}
            <div className="relative z-10 mx-auto max-w-[600px] text-center">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="text-sm font-semibold tracking-tight text-[#009760]"
              >
                Propily AI Receptionist
              </motion.p>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT }}
                className="mt-3 text-balance text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[1.04] font-medium tracking-tight text-black"
              >
                The AI desk for{' '}
                <span className="relative z-10 inline-block text-[#009760]">
                  every enquiry.
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1 -z-10 h-[7px] rounded-full bg-[#8FF2BA]/75"
                  />
                </span>
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT }}
                className="mx-auto mt-5 max-w-[490px] text-base leading-relaxed text-black/80 sm:text-[17px]"
              >
                Propily answers calls, WhatsApp messages and portal leads 24/7 on your agency&apos;s
                own number, scores applicants out of 100 and books real branch viewings.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT }}
                className="mt-8 flex w-full flex-col items-center justify-center gap-3"
              >
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="group inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[4px] bg-[#009760] px-7 text-[15px] font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760] sm:w-auto sm:min-w-[230px]"
                >
                  <span>Book a demo</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setWalkthroughOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 py-1.5 text-sm font-semibold text-black transition-colors hover:text-[#009760] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760]"
                >
                  <Play className="h-3.5 w-3.5 fill-current text-[#009760]" aria-hidden="true" />
                  <span>Hear sample call</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </motion.div>

              {/* Mobile / Small Tablet Compact Floating Icon-Only Strip (< md where orbit rings hide) */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 md:hidden">
                {ORBIT_MOBILE_CHANNELS.map((ch, idx) => (
                  <motion.div
                    key={ch.name}
                    title={ch.name}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { y: [0, idx % 2 === 0 ? -4 : 4, 0] }
                    }
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : {
                            duration: 3.8 + (idx % 3) * 0.4,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: idx * 0.18,
                          }
                    }
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE8E1] bg-white shadow-xs"
                  >
                    {ch.id === 'whatsapp' && <WhatsAppIconMark className="h-5 w-5" />}
                    {ch.id === 'rightmove' && <RightmoveIconMark className="h-5 w-5" />}
                    {ch.id === 'onthemarket' && <OnTheMarketIconMark className="h-5 w-5" />}
                    {ch.id === 'zoopla' && <ZooplaIconMark className="h-5 w-5" />}
                    {ch.id === 'drive' && <GoogleDriveColorIcon className="h-5 w-5" />}
                    {(ch.id === 'gmail' || ch.id === 'outlook') && ch.src && (
                      <img
                        src={ch.src}
                        alt={ch.name}
                        referrerPolicy="no-referrer"
                        className="h-5 w-5 object-contain"
                      />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Centered Subheading (Featured image removed per feedback) */}
          <div className="relative z-10 mx-auto max-w-[780px] text-center">
            <h2 className="text-xl font-medium tracking-tight text-black sm:text-2xl">
              Dedicated 24/7 front desk across every channel.
            </h2>
          </div>
        </div>
      </section>

      {/* Section 2: Light Off-White Section — Standard Propily Gradient-Border Cards */}
      <section className="bg-[#EFF4F1] py-16 text-black sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-medium tracking-tight text-black sm:text-[42px] sm:leading-[1.1]">
              One phone call, followed through to a booked viewing.
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-black/75 sm:text-lg">
              Every call, WhatsApp message and portal enquiry follows the same zero-typing workflow
              on your agency&apos;s own branch number.
            </p>
          </motion.div>

          {/* 4 Light Feature Cards with Standard Propily 1px Gradient Border */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RECEPTIONIST_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                  className="group h-full rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#009760]/80 hover:via-[#9EDAC0] hover:to-[#16C784]/90 hover:shadow-[0_12px_28px_rgba(0,40,25,0.08)]"
                >
                  <article className="flex h-full flex-col justify-between rounded-[2px] bg-white p-7">
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-[4px] bg-[#005B3A] text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                      </div>
                      <h3 className="mt-9 text-lg font-semibold tracking-tight text-black">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-black/75">
                        {step.description}
                      </p>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </div>

          {/* 4-Column Quantitative Proof Row */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#D6E2DC] pt-10 lg:grid-cols-4">
            {HERO_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT }}
              >
                <p className="font-mono text-3xl font-semibold tracking-tight text-[#005B3A] tabular-nums sm:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-black">{metric.title}</p>
                <p className="mt-0.5 text-xs text-black/70 sm:text-sm">{metric.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Crisp White Section — Left Photo + Right Vertical Cards + Dark 5-Step Timeline */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-medium tracking-tight text-black sm:text-[42px] sm:leading-[1.1]">
              One AI brain across calls, WhatsApp and portals.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-black/80 sm:text-lg">
              Tom Ellis is captured once during an after-hours call, then synced across scoring,
              property matching and branch viewings.
            </p>
          </motion.div>

          {/* Top Split: Left Image + Right Vertical Stacked Feature Cards */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Side Image */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="lg:col-span-6"
            >
              <div className="h-full min-h-[300px] w-full overflow-hidden rounded-[3px] border border-[#DCE6E0] bg-[#F3F6F4] sm:min-h-[380px]">
                {!imgErrors.leadPhoto ? (
                  <img
                    src="/src/assets/images/lead_capture_agent_london_1795185635118.jpg"
                    alt="UK estate agency negotiator reviewing qualified inbound portal leads and booked branch viewings in London"
                    referrerPolicy="no-referrer"
                    onError={() => markImgError('leadPhoto')}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[#EDF4F0]">
                    <Sparkles className="h-10 w-10 text-[#009760]" aria-hidden="true" />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right Side: Two Cards Stacked Vertically with Standard Propily Gradient Border */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-6">
              {/* Card 1: Scored out of 100 before hang-up */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
                className="flex-1 rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <article className="flex h-full flex-col justify-between rounded-[2px] bg-[#F6F9F7] p-6 sm:p-7">
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#005B3A] text-white">
                        <Sparkles className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-xl font-medium tracking-tight text-black sm:text-2xl">
                          Scored out of 100 before hang-up
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-black/80 sm:text-[15px]">
                          Qualifies budget, move-in timeline, area and referencing readiness
                          naturally across voice calls, WhatsApp and Rightmove/Zoopla enquiries,
                          ranking every lead for your morning brief.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#DCE6E0] pt-4 text-xs font-medium text-[#005B3A]">
                    <span>Tom Ellis · Budget 25/25 · Timeline 20/20</span>
                    <span className="font-mono font-semibold tabular-nums">Score 90 / 100</span>
                  </div>
                </article>
              </motion.div>

              {/* Card 2: Booked into real negotiator diaries */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT }}
                className="flex-1 rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <article className="flex h-full flex-col justify-between rounded-[2px] bg-[#F6F9F7] p-6 sm:p-7">
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#009760] text-white">
                        <CalendarCheck2 className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-xl font-medium tracking-tight text-black sm:text-2xl">
                          Booked into real negotiator diaries
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-black/80 sm:text-[15px]">
                          Reads live Google Calendar and Outlook availability across every branch so
                          applicants book confirmed slots with the right negotiator without
                          double-booking.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#DCE6E0] pt-4 text-xs font-medium text-[#005B3A]">
                    <span>2-Bed Flat, Rectory Grove · Alex Morgan</span>
                    <span className="font-mono font-semibold tabular-nums">Sat 10:30 Booked</span>
                  </div>
                </article>
              </motion.div>
            </div>
          </div>

          {/* Bottom Block: Interactive Overnight Enquiry Timeline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mt-10 rounded-[6px] bg-gradient-to-br from-[#02120C] via-[#041D14] to-[#072B1D] p-7 text-white shadow-[0_18px_48px_rgba(2,18,12,0.16)] sm:p-10 lg:p-12"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#8FF2BA] uppercase">
                  <span className="h-2 w-2 rounded-full bg-[#16C784]" aria-hidden="true" />
                  <span>5 Overnight Steps · Click any step</span>
                </div>
                <h3 className="mt-3 text-2xl font-medium tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-[1.12]">
                  Overnight enquiry timeline: 23:47 call to 08:59 viewing
                </h3>
                <p className="mt-2 text-sm text-[#D8EFE5]/85">
                  Your agents log in at 08:59 with booked viewings, scored records and zero manual
                  data entry.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:flex-1 lg:justify-end">
                <div className="hidden h-px flex-1 bg-white/15 xl:block" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() =>
                    setActiveTimelineIdx((prev) => (prev + 1) % OVERNIGHT_TIMELINE.length)
                  }
                  className="inline-flex h-[42px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:border-[#8FF2BA] hover:text-[#8FF2BA]"
                >
                  Next step ({String(((activeTimelineIdx + 1) % OVERNIGHT_TIMELINE.length) + 1).padStart(2, '0')}/05)
                </button>
                <button
                  type="button"
                  onClick={() => setWalkthroughOpen(true)}
                  className="inline-flex h-[42px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[#009760] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#16C784] hover:text-[#020A07] sm:w-auto"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Replay 23:47 call</span>
                </button>
              </div>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {OVERNIGHT_TIMELINE.map((item, idx) => {
                const isSelected = activeTimelineIdx === idx;
                return (
                  <motion.button
                    key={item.time}
                    type="button"
                    onClick={() => setActiveTimelineIdx(idx)}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT }}
                    className={`flex min-h-[225px] cursor-pointer flex-col justify-between rounded-[4px] border p-6 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                      isSelected
                        ? 'border-[#16C784] bg-[#0A3525] shadow-[0_10px_28px_rgba(22,199,132,0.18)]'
                        : 'border-white/10 bg-white/[0.08] hover:bg-white/[0.12]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm font-medium text-white/75 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums ${
                            isSelected ? 'text-[#49FCA6]' : 'text-[#8FF2BA]'
                          }`}
                        >
                          {item.time}
                        </span>
                      </div>
                      <h4 className="mt-2.5 text-lg font-medium leading-snug tracking-tight text-white">
                        {item.title}
                      </h4>
                    </div>

                    <p className="mt-8 text-xs leading-relaxed text-[#D8EFE5]/85 sm:text-[13px]">
                      {item.detail}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 4: Solid Deep Forest Green Showcase — Real CRM & Field Photography Splits */}
      <section className="bg-[#051B12] py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-[42px] sm:leading-[1.1]">
              Handles portal enquiries, existing tenants and human handoffs.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#D8EFE5] sm:text-lg">
              Trained for UK residential sales and lettings teams on one shared CRM database.
            </p>
          </motion.div>

          <div className="mt-12 space-y-8">
            {/* Split 1: Portal Speed + Real Propily Leads Screenshot */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/50 via-white/15 to-[#16C784]/60 p-[1px]"
            >
              <div className="grid grid-cols-1 items-center gap-8 rounded-[2px] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col justify-center lg:col-span-5">
                  <p className="text-xs font-semibold text-[#005B3A]">
                    Portal &amp; WhatsApp Speed
                  </p>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight text-black sm:text-[32px] sm:leading-[1.14]">
                    Reply to Rightmove &amp; Zoopla leads before competitors wake up
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-black/80">
                    When an applicant enquires online after hours, Propily reaches out on WhatsApp
                    inside seconds, qualifies their budget and move date, and secures the viewing
                    automatically on your pipeline board.
                  </p>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => {
                        if (onNavigatePage) {
                          onNavigatePage('lead-capture');
                        } else {
                          onOpenDemo();
                        }
                      }}
                      className="group inline-flex h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-[#009760] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#005B3A] sm:w-auto"
                    >
                      <span>Explore Lead Capture</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  {/* Custom Sidebar-Free Colorful HTML + Tailwind Leads Pipeline Mockup (Horizontal on Mobile Too) */}
                  <div className="overflow-hidden rounded-[4px] border border-[#CFE3D8] bg-[#F2F8F5] shadow-[0_14px_34px_rgba(0,40,25,0.08)]">
                    {/* Workspace Top Bar (No Sidebar) */}
                    <div className="flex items-center justify-between gap-2 border-b border-[#DCE8E1] bg-white px-3 py-2.5 sm:px-5 sm:py-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <span className="text-xs font-semibold tracking-tight text-black sm:text-sm">
                            Leads
                          </span>
                          <span className="rounded-[3px] bg-[#E8F5EF] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#005B3A] sm:px-2 sm:text-[10px]">
                            Live sync
                          </span>
                        </div>
                        <p className="truncate text-[9.5px] text-black/60 sm:text-[11px]">
                          45 leads · 56 enquiries across 9 stages
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <div className="flex items-center rounded-[3px] border border-[#DCE8E1] bg-[#F6F9F7] p-0.5 text-[10px] font-medium sm:text-[11px]">
                          <button
                            type="button"
                            onClick={() => setLeadsView('list')}
                            className={`cursor-pointer rounded-[2px] px-2 py-1 transition-colors ${
                              leadsView === 'list'
                                ? 'bg-[#005B3A] font-semibold text-white'
                                : 'text-black/65 hover:text-black'
                            }`}
                          >
                            List
                          </button>
                          <button
                            type="button"
                            onClick={() => setLeadsView('pipeline')}
                            className={`cursor-pointer rounded-[2px] px-2 py-1 transition-colors sm:px-2.5 ${
                              leadsView === 'pipeline'
                                ? 'bg-[#005B3A] font-semibold text-white'
                                : 'text-black/65 hover:text-black'
                            }`}
                          >
                            Pipeline
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={onOpenDemo}
                          className="hidden cursor-pointer items-center gap-1 rounded-[3px] bg-[#009760] px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#005B3A] sm:inline-flex"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                          <span>Add Lead</span>
                        </button>
                      </div>
                    </div>

                    {/* Compact Single-Row Summary Metric Strip */}
                    <div className="grid grid-cols-4 gap-1.5 border-b border-[#DCE8E1] bg-[#F8FCFA] px-2.5 py-2 sm:gap-2 sm:px-5 sm:py-2.5">
                      <div className="rounded-[3px] border border-[#E2EDE7] bg-white px-1.5 py-1 sm:px-2.5 sm:py-1.5">
                        <p className="font-mono text-[11px] font-semibold text-black tabular-nums sm:text-sm">
                          41
                        </p>
                        <p className="truncate text-[8.5px] text-black/60 sm:text-[10px]">
                          Active
                        </p>
                      </div>
                      <div className="rounded-[3px] border border-[#BAE6FD] bg-[#F0F9FF] px-1.5 py-1 sm:px-2.5 sm:py-1.5">
                        <p className="font-mono text-[11px] font-semibold text-[#0369A1] tabular-nums sm:text-sm">
                          14
                        </p>
                        <p className="truncate text-[8.5px] text-[#0369A1]/80 sm:text-[10px]">
                          Instant AI
                        </p>
                      </div>
                      <div className="rounded-[3px] border border-[#FDE68A] bg-[#FFFBEB] px-1.5 py-1 sm:px-2.5 sm:py-1.5">
                        <p className="font-mono text-[11px] font-semibold text-[#B45309] tabular-nums sm:text-sm">
                          8
                        </p>
                        <p className="truncate text-[8.5px] text-[#B45309]/80 sm:text-[10px]">
                          Hot 70+
                        </p>
                      </div>
                      <div className="rounded-[3px] border border-[#A7F3D0] bg-[#ECFDF5] px-1.5 py-1 sm:px-2.5 sm:py-1.5">
                        <p className="font-mono text-[11px] font-semibold text-[#047857] tabular-nums sm:text-sm">
                          94%
                        </p>
                        <p className="truncate text-[8.5px] text-[#047857]/80 sm:text-[10px]">
                          Matched
                        </p>
                      </div>
                    </div>

                    {/* Switchable Pipeline vs List View */}
                    <AnimatePresence mode="wait">
                      {leadsView === 'list' ? (
                        <motion.div
                          key="leads-list"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                          className="divide-y divide-[#DCE8E1] bg-white p-2.5 sm:p-5"
                        >
                          {[
                            { name: 'Tom Ellis', channel: '23:47 Call · Rightmove', slot: 'Sat 10:30 · Alex Morgan', score: 90 },
                            { name: 'Sophie Patel', channel: 'Islington · Viewing Sched', slot: 'Sat 10:30 · Confirmed', score: 94 },
                            { name: 'Mia Chen', channel: '23:54 WhatsApp · Zoopla', slot: 'Pre-screened 2-bed', score: 86 },
                            { name: 'Amara Obi', channel: 'Auto-scored · £3,200 pcm', slot: 'Ready for viewing link', score: 78 },
                          ].map((row) => (
                            <div
                              key={row.name}
                              className="flex items-center justify-between gap-3 py-2.5 text-xs"
                            >
                              <div className="min-w-0">
                                <p className="truncate font-semibold text-black">{row.name}</p>
                                <p className="truncate text-[10.5px] text-black/60">{row.channel}</p>
                              </div>
                              <div className="flex shrink-0 items-center gap-2.5">
                                <span className="hidden rounded-[2px] bg-[#E8F5EF] px-2 py-0.5 text-[10px] font-medium text-[#005B3A] sm:inline-block">
                                  {row.slot}
                                </span>
                                <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#009760] font-mono text-[10px] font-bold text-[#005B3A] tabular-nums">
                                  {row.score}
                                </span>
                              </div>
                            </div>
                          ))}
                        </motion.div>
                      ) : (
                        <motion.div
                          key="leads-pipeline"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                          className="grid grid-cols-2 gap-2 p-2.5 sm:grid-cols-3 sm:gap-3 sm:p-5"
                        >
                      {/* Column 1: NEW */}
                      <div className="rounded-[3px] border border-[#DCE8E1] border-t-2 border-t-[#0EA5E9] bg-[#F9FCFE] p-1.5 sm:p-2.5">
                        <div className="mb-2 flex items-center justify-between px-0.5 sm:mb-2.5">
                          <span className="text-[9px] font-bold tracking-wide text-[#0369A1] uppercase sm:text-[10px]">
                            New
                          </span>
                          <span className="font-mono text-[9px] font-semibold text-black/60 tabular-nums sm:text-[10px]">
                            5
                          </span>
                        </div>

                        <div className="space-y-1.5 sm:space-y-2">
                          <div className="rounded-[3px] border border-[#BAE6FD] bg-white p-1.5 shadow-2xs sm:p-2.5">
                            <div className="flex items-center gap-1.5 sm:gap-2">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#005B3A] text-[8.5px] font-bold text-white sm:h-6 sm:w-6 sm:text-[10px]">
                                TE
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-[10.5px] font-semibold text-black sm:text-xs">
                                  Tom Ellis
                                </p>
                                <p className="truncate font-mono text-[8.5px] text-black/55 sm:text-[9.5px]">
                                  #1 · 23:47 call
                                </p>
                              </div>
                            </div>
                            <div className="mt-1.5 flex items-center gap-1 rounded-[2px] bg-[#F3F8F5] px-1.5 py-0.5 text-[9px] text-black/80 sm:mt-2 sm:gap-1.5 sm:px-2 sm:py-1 sm:text-[10px]">
                              <Building2
                                className="h-2.5 w-2.5 shrink-0 text-[#009760] sm:h-3 sm:w-3"
                                aria-hidden="true"
                              />
                              <span className="truncate">2 bed, Rectory Grove</span>
                            </div>
                            <div className="mt-1.5 flex items-center justify-between gap-1 sm:mt-2">
                              <div className="flex items-center gap-1">
                                <span className="rounded-[2px] bg-[#DCFCE7] px-1 py-0.5 text-[8.5px] font-semibold text-[#166534] sm:px-1.5 sm:text-[9.5px]">
                                  Strong
                                </span>
                                <span className="hidden rounded-[2px] bg-[#E0F2FE] px-1.5 py-0.5 text-[9.5px] font-semibold text-[#0369A1] sm:inline-block">
                                  Rightmove
                                </span>
                              </div>
                              <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#009760] font-mono text-[8.5px] font-bold text-[#005B3A] tabular-nums sm:h-6 sm:w-6 sm:text-[9.5px]">
                                90
                              </span>
                            </div>
                          </div>

                          <div className="rounded-[3px] border border-[#E2EAE5] bg-white p-1.5 sm:p-2.5">
                            <div className="flex items-center gap-1.5 sm:gap-2">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-[8.5px] font-bold text-white sm:h-6 sm:w-6 sm:text-[10px]">
                                MC
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-[10.5px] font-semibold text-black sm:text-xs">
                                  Mia Chen
                                </p>
                                <p className="truncate font-mono text-[8.5px] text-black/55 sm:text-[9.5px]">
                                  #2 · 23:54 WhatsApp
                                </p>
                              </div>
                            </div>
                            <div className="mt-1.5 flex items-center justify-between gap-1 sm:mt-2">
                              <span className="rounded-[2px] bg-[#F3E8FF] px-1 py-0.5 text-[8.5px] font-semibold text-[#6B21A8] sm:px-1.5 sm:text-[9.5px]">
                                Zoopla
                              </span>
                              <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#009760] font-mono text-[8.5px] font-bold text-[#005B3A] tabular-nums sm:h-6 sm:w-6 sm:text-[9.5px]">
                                86
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Column 2: QUALIFIED */}
                      <div className="rounded-[3px] border border-[#DCE8E1] border-t-2 border-t-[#F59E0B] bg-[#FFFCF5] p-1.5 sm:p-2.5">
                        <div className="mb-2 flex items-center justify-between px-0.5 sm:mb-2.5">
                          <span className="text-[9px] font-bold tracking-wide text-[#B45309] uppercase sm:text-[10px]">
                            Qualified
                          </span>
                          <span className="font-mono text-[9px] font-semibold text-black/60 tabular-nums sm:text-[10px]">
                            10
                          </span>
                        </div>

                        <div className="space-y-1.5 sm:space-y-2">
                          <div className="rounded-[3px] border border-[#FDE68A] bg-white p-1.5 shadow-2xs sm:p-2.5">
                            <div className="flex items-center gap-1.5 sm:gap-2">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B45309] text-[8.5px] font-bold text-white sm:h-6 sm:w-6 sm:text-[10px]">
                                AO
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-[10.5px] font-semibold text-black sm:text-xs">
                                  Amara Obi
                                </p>
                                <p className="truncate font-mono text-[8.5px] text-black/55 sm:text-[9.5px]">
                                  #1 · Auto-scored
                                </p>
                              </div>
                            </div>
                            <div className="mt-1.5 truncate rounded-[2px] bg-[#FEF3C7] px-1.5 py-0.5 text-[9px] font-medium text-[#92400E] sm:mt-2 sm:px-2 sm:py-1 sm:text-[10px]">
                              Budget £3,200 verified
                            </div>
                            <div className="mt-1.5 flex items-center justify-between gap-1 sm:mt-2">
                              <span className="rounded-[2px] bg-[#D1FAE5] px-1 py-0.5 text-[8.5px] font-semibold text-[#065F46] sm:px-1.5 sm:text-[9.5px]">
                                Promising
                              </span>
                              <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#F59E0B] font-mono text-[8.5px] font-bold text-[#B45309] tabular-nums sm:h-6 sm:w-6 sm:text-[9.5px]">
                                78
                              </span>
                            </div>
                          </div>

                          <div className="rounded-[3px] border border-[#E2EAE5] bg-white p-1.5 sm:p-2.5">
                            <div className="flex items-center gap-1.5 sm:gap-2">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4338CA] text-[8.5px] font-bold text-white sm:h-6 sm:w-6 sm:text-[10px]">
                                DL
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-[10.5px] font-semibold text-black sm:text-xs">
                                  Daniel Lewis
                                </p>
                                <p className="truncate font-mono text-[8.5px] text-black/55 sm:text-[9.5px]">
                                  #2 · OnTheMarket
                                </p>
                              </div>
                            </div>
                            <div className="mt-1.5 flex items-center justify-between gap-1 sm:mt-2">
                              <span className="rounded-[2px] bg-[#FEE2E2] px-1 py-0.5 text-[8.5px] font-semibold text-[#991B1B] sm:px-1.5 sm:text-[9.5px]">
                                Move May
                              </span>
                              <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#F59E0B] font-mono text-[8.5px] font-bold text-[#B45309] tabular-nums sm:h-6 sm:w-6 sm:text-[9.5px]">
                                72
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Column 3: VIEWING SCHED (Hidden on narrow mobile so columns stay horizontal & compact) */}
                      <div className="hidden rounded-[3px] border border-[#DCE8E1] border-t-2 border-t-[#009760] bg-[#F5FBF8] p-2.5 sm:block">
                        <div className="mb-2.5 flex items-center justify-between px-0.5">
                          <span className="text-[10px] font-bold tracking-wide text-[#005B3A] uppercase">
                            Viewing Sched
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-black/60 tabular-nums">
                            4
                          </span>
                        </div>

                        <div className="space-y-2">
                          <div className="rounded-[3px] border border-[#A7F3D0] bg-white p-2.5 shadow-2xs">
                            <div className="flex items-center gap-2">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#009760] text-[10px] font-bold text-white">
                                SP
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-black">
                                  Sophie Patel
                                </p>
                                <p className="font-mono text-[9.5px] text-black/55">
                                  #1 · Islington
                                </p>
                              </div>
                            </div>
                            <div className="mt-2 flex items-center gap-1.5 rounded-[2px] bg-[#DCFCE7] px-2 py-1 text-[10px] font-semibold text-[#005B3A]">
                              <CalendarCheck2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span className="truncate">Sat 10:30 · Alex Morgan</span>
                            </div>
                            <div className="mt-2 flex items-center justify-between gap-1">
                              <span className="rounded-[2px] bg-[#009760] px-1.5 py-0.5 text-[9.5px] font-semibold text-white">
                                Confirmed
                              </span>
                              <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#009760] font-mono text-[9.5px] font-bold text-[#005B3A] tabular-nums">
                                94
                              </span>
                            </div>
                          </div>

                          <div className="rounded-[3px] border border-[#E2EAE5] bg-white p-2.5">
                            <div className="flex items-center gap-2">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0284C7] text-[10px] font-bold text-white">
                                JH
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-black">
                                  Jack Harris
                                </p>
                                <p className="font-mono text-[9.5px] text-black/55">
                                  #2 · Notting Hill
                                </p>
                              </div>
                            </div>
                            <div className="mt-2 flex items-center justify-between gap-1">
                              <span className="rounded-[2px] bg-[#E0F2FE] px-1.5 py-0.5 text-[9.5px] font-semibold text-[#0369A1]">
                                Sat 11:45
                              </span>
                              <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#009760] font-mono text-[9.5px] font-bold text-[#005B3A] tabular-nums">
                                84
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Split 2: Tenant Recognition + Doorstep / Repairs Photography */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: 0.05, ease: EASE_OUT }}
              className="rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/50 via-white/15 to-[#16C784]/60 p-[1px]"
            >
              <div className="grid grid-cols-1 items-center gap-8 rounded-[2px] bg-[#062017] p-6 text-white sm:p-10 lg:grid-cols-12 lg:gap-12">
                <div className="order-2 lg:order-1 lg:col-span-7">
                  <div className="relative h-[280px] w-full overflow-hidden rounded-[3px] border border-white/15 bg-[#04150F] sm:h-[340px] lg:h-[380px]">
                    {!imgErrors.doorstepPhoto ? (
                      <img
                        src="/src/assets/images/viewing_agent_doorstep_1795185636339.jpg"
                        alt="UK letting agent greeting applicants on a residential property doorstep"
                        referrerPolicy="no-referrer"
                        onError={() => markImgError('doorstepPhoto')}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[#04150F]">
                        <Wrench className="h-10 w-10 text-[#8FF2BA]" aria-hidden="true" />
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020A07]/80 via-[#020A07]/15 to-transparent"
                    />

                    {/* Dashboard Screenshot-Cut Overlay Widget (Horizontal on Mobile & Desktop) */}
                    <div className="absolute inset-x-2.5 bottom-2.5 overflow-hidden rounded-[4px] border border-[#CFE3D8] bg-white/96 text-black shadow-[0_14px_34px_rgba(0,15,10,0.34)] backdrop-blur-xs sm:inset-x-5 sm:bottom-5">
                      <div className="flex items-center justify-between gap-2 border-b border-[#DCE8E1] bg-white px-2.5 py-1.5 sm:px-3.5 sm:py-2">
                        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                          <span className="truncate text-[10px] font-semibold text-black sm:text-xs">
                            Maintenance #MNT-00214
                          </span>
                          <span className="shrink-0 rounded-[2px] bg-[#FEF3C7] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-[#B45309] sm:text-[9.5px]">
                            01:00 Call
                          </span>
                        </div>
                        <span className="shrink-0 rounded-[2px] bg-[#DCFCE7] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#005B3A] sm:text-[9.5px]">
                          Portals Synced
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 bg-[#F6FBF8] p-2 sm:grid-cols-3 sm:gap-2 sm:p-2.5">
                        <div className="rounded-[3px] border border-[#BAE6FD] bg-white p-1.5 sm:p-2">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-[9.5px] font-semibold text-black sm:text-[11px]">
                              James · Flat 2
                            </span>
                            <span className="rounded-[2px] bg-[#E0F2FE] px-1 py-0.5 text-[8px] font-semibold text-[#0369A1] sm:text-[9px]">
                              Tenant
                            </span>
                          </div>
                          <p className="mt-1 truncate text-[8.5px] text-black/70 sm:text-[10px]">
                            No hot water · Urgent
                          </p>
                        </div>

                        <div className="rounded-[3px] border border-[#A7F3D0] bg-white p-1.5 sm:p-2">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-[9.5px] font-semibold text-black sm:text-[11px]">
                              Ace Heating
                            </span>
                            <span className="rounded-[2px] bg-[#DCFCE7] px-1 py-0.5 text-[8px] font-semibold text-[#166534] sm:text-[9px]">
                              Booked
                            </span>
                          </div>
                          <p className="mt-1 truncate text-[8.5px] text-black/70 sm:text-[10px]">
                            Engineer slot 14:40
                          </p>
                        </div>

                        <div className="hidden rounded-[3px] border border-[#E9D5FF] bg-white p-2 sm:block">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-[11px] font-semibold text-black">
                              Landlord Sarah
                            </span>
                            <span className="rounded-[2px] bg-[#F3E8FF] px-1 py-0.5 text-[9px] font-semibold text-[#6B21A8]">
                              Notified
                            </span>
                          </div>
                          <p className="mt-1 truncate text-[10px] text-black/70">
                            Warm handoff ready
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-5">
                  <p className="text-xs font-semibold text-[#8FF2BA]">
                    5-Step Repairs &amp; Warm Handoff
                  </p>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight text-white sm:text-[32px] sm:leading-[1.14]">
                    Logs tenant repairs &amp; escalates cleanly to your team
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#D8EFE5]">
                    When an existing tenant calls about a broken boiler, Propily recognises their
                    number, creates the maintenance job and updates Landlord and Tenant Portals. If
                    anyone asks for a person, it bridges the call with the full transcript ready.
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <button
                      type="button"
                      onClick={() => onOpenPortal('tenant')}
                      className="group inline-flex h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-[#009760] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#16C784] hover:text-[#020A07] sm:w-auto"
                    >
                      <span>Preview Portals</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (onNavigatePage) {
                          onNavigatePage('trinity-ai');
                        } else {
                          onNavigateHomeSection('#trinity');
                        }
                      }}
                      className="inline-flex h-[44px] w-full cursor-pointer items-center justify-center rounded-[3px] border border-white/25 bg-transparent px-5 text-sm font-semibold text-white transition-colors hover:border-[#8FF2BA] hover:text-[#8FF2BA] sm:w-auto"
                    >
                      Explore Trinity AI
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Split 3: Front Desk Team & Recordings Photography */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
              className="rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/50 via-white/15 to-[#16C784]/60 p-[1px]"
            >
              <div className="grid grid-cols-1 items-center gap-8 rounded-[2px] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col justify-center lg:col-span-5">
                  <p className="text-xs font-semibold text-[#005B3A]">
                    Full Context for Every Negotiator
                  </p>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight text-black sm:text-[32px] sm:leading-[1.14]">
                    Every call backed by transcripts, consent logs &amp; audio
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-black/80">
                    Never piece together handwritten sticky notes again. Every call recording, AI
                    summary and WhatsApp message sits chronologically inside the applicant&apos;s
                    one CRM record across every branch.
                  </p>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={onOpenDemo}
                      className="group inline-flex h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-[#005B3A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#009760] sm:w-auto"
                    >
                      <span>Book a Live Demo</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="relative h-[280px] w-full overflow-hidden rounded-[3px] border border-[#CFE3D8] bg-[#F3F6F4] sm:h-[340px] lg:h-[380px]">
                    {!imgErrors.deskPhoto ? (
                      <img
                        src="/src/assets/images/always_on_agency_desk_1795010161990.jpg"
                        alt="UK estate agency front desk team working with live Propily CRM transcripts"
                        referrerPolicy="no-referrer"
                        onError={() => markImgError('deskPhoto')}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[#EDF4F0]">
                        <PhoneCall className="h-10 w-10 text-[#009760]" aria-hidden="true" />
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020A07]/70 via-transparent to-transparent"
                    />

                    {/* Dashboard Screenshot-Cut Overlay Widget (Horizontal on Mobile & Desktop) */}
                    <div className="absolute inset-x-2.5 bottom-2.5 overflow-hidden rounded-[4px] border border-[#CFE3D8] bg-white/96 text-black shadow-[0_14px_34px_rgba(0,40,25,0.22)] backdrop-blur-xs sm:inset-x-5 sm:bottom-5">
                      <div className="flex items-center justify-between gap-2 border-b border-[#DCE8E1] bg-white px-2.5 py-1.5 sm:px-3.5 sm:py-2">
                        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                          <PhoneCall
                            className="h-3 w-3 shrink-0 text-[#009760] sm:h-3.5 sm:w-3.5"
                            aria-hidden="true"
                          />
                          <span className="truncate text-[10px] font-semibold text-black sm:text-xs">
                            Tom Ellis · Call Log
                          </span>
                          <span className="shrink-0 font-mono text-[8.5px] font-semibold text-[#005B3A] sm:text-[9.5px]">
                            02:14
                          </span>
                        </div>
                        <span className="shrink-0 rounded-[2px] bg-[#DCFCE7] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#005B3A] sm:text-[9.5px]">
                          Consent Logged
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 bg-[#F6FBF8] p-2 sm:grid-cols-3 sm:gap-2 sm:p-2.5">
                        <div className="rounded-[3px] border border-[#DCE8E1] bg-white p-1.5 sm:p-2">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-[9.5px] font-semibold text-black sm:text-[11px]">
                              AI Summary
                            </span>
                            <span className="rounded-[2px] bg-[#E8F5EF] px-1 py-0.5 text-[8px] font-semibold text-[#005B3A] sm:text-[9px]">
                              90/100
                            </span>
                          </div>
                          <p className="mt-1 truncate text-[8.5px] text-black/70 sm:text-[10px]">
                            £3,000 pcm · Sat 10:30
                          </p>
                        </div>

                        <div className="rounded-[3px] border border-[#FDE68A] bg-white p-1.5 sm:p-2">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-[9.5px] font-semibold text-black sm:text-[11px]">
                              GDPR Audit
                            </span>
                            <span className="rounded-[2px] bg-[#FEF3C7] px-1 py-0.5 text-[8px] font-semibold text-[#B45309] sm:text-[9px]">
                              Verified
                            </span>
                          </div>
                          <p className="mt-1 truncate text-[8.5px] text-black/70 sm:text-[10px]">
                            23:47 UTC · Permission
                          </p>
                        </div>

                        <div className="hidden rounded-[3px] border border-[#BAE6FD] bg-white p-2 sm:block">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-[11px] font-semibold text-black">
                              Audio &amp; CRM
                            </span>
                            <span className="rounded-[2px] bg-[#E0F2FE] px-1 py-0.5 text-[9px] font-semibold text-[#0369A1]">
                              Synced
                            </span>
                          </div>
                          <p className="mt-1 truncate text-[10px] text-black/70">
                            0 fields typed manually
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 5: Agency Rules & Guardrails on Clean Contrast Canvas */}
      <section className="bg-[#F6F9F7] py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-medium tracking-tight text-black sm:text-[44px] sm:leading-[1.1]">
              Built on your agency&apos;s rules, not ours.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-black/80">
              You choose the branches, the guardrails, the consent wording and when calls escalate
              to a person.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RULES_CARDS.map((card, index) => {
              const Icon = card.icon;
              const isFirst = index === 0;
              return (
                <motion.div
                  key={card.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06, ease: EASE_OUT }}
                  className={
                    isFirst
                      ? 'h-full transition-transform duration-200 hover:-translate-y-0.5'
                      : 'h-full rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] transition-transform duration-200 hover:-translate-y-0.5'
                  }
                >
                  <div
                    className={`flex h-full flex-col justify-between p-7 ${
                      isFirst
                        ? 'rounded-[3px] bg-gradient-to-br from-[#00462D] via-[#005E3C] to-[#009760] text-white shadow-[0_14px_32px_rgba(0,91,58,0.18)]'
                        : 'rounded-[2px] bg-white text-black'
                    }`}
                  >
                    <div>
                      <Icon
                        className={`h-7 w-7 ${isFirst ? 'text-[#8FF2BA]' : 'text-[#009760]'}`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <h3
                        className={`mt-6 text-lg font-medium ${
                          isFirst ? 'text-white' : 'text-black'
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`mt-2.5 text-xs leading-relaxed sm:text-sm ${
                          isFirst ? 'text-white/90' : 'text-black/80'
                        }`}
                      >
                        {card.linkTarget && card.linkLabel ? (
                          <>
                            It only offers viewing slots that your agency can actually staff, reading
                            directly from your{' '}
                            <button
                              type="button"
                              onClick={() => {
                                if (onNavigatePage) {
                                  onNavigatePage('viewing-coordination');
                                } else {
                                  onNavigateHomeSection('#platform-explorer', card.linkTarget!);
                                }
                              }}
                              className="cursor-pointer font-semibold text-[#005B3A] underline decoration-[#009760] underline-offset-4 hover:text-[#009760]"
                            >
                              {card.linkLabel}
                            </button>{' '}
                            settings.
                          </>
                        ) : (
                          card.detail
                        )}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: FAQ */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-medium tracking-tight text-black sm:text-[44px] sm:leading-[1.1]">
              Frequently asked questions.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-black/75 sm:text-base">
              Everything agency directors ask before switching on 24/7 AI reception.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="lg:col-span-4"
            >
              <div className="flex h-full flex-col items-center justify-center rounded-[3px] bg-gradient-to-br from-[#004A30] via-[#007A4E] to-[#16C784] p-8 text-center text-white sm:p-10">
                <PhoneCall className="h-12 w-12 text-white" aria-hidden="true" />
                <h3 className="mt-6 text-2xl font-medium tracking-tight text-white sm:text-[26px] sm:leading-[1.2]">
                  Want to hear it live?
                </h3>
                <p className="mt-3 max-w-[260px] text-sm leading-relaxed text-white/95">
                  Test a live inbound call and WhatsApp qualification flow tailored to your branch
                  stock.
                </p>

                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="mt-7 w-full cursor-pointer rounded-[3px] bg-white px-6 py-3 text-sm font-semibold text-[#005B3A] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F6F9F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:max-w-[240px]"
                >
                  Book a Demo
                </button>
              </div>
            </motion.div>

            <div className="space-y-3.5 lg:col-span-8">
              {RECEPTIONIST_FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <motion.div
                    key={item.question}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT }}
                    className={`rounded-[3px] border px-6 transition-colors duration-150 ${
                      isOpen
                        ? 'border-[#CFE3D8] bg-[#F3F6F4] py-5'
                        : 'border-[#E6EDE9] bg-[#F6F9F7] py-4.5 hover:border-[#CFE3D8]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760]"
                    >
                      <span className="text-sm font-medium text-black sm:text-base">
                        {item.question}
                      </span>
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
                          transition={{ duration: 0.25, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <p className="mt-2.5 pr-8 text-sm leading-relaxed text-black/85">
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

      {/* Section 7: Full-Width Conversion CTA Banner (Full-width mobile buttons) */}
      <section className="w-full bg-gradient-to-br from-[#002D1B] via-[#006640] to-[#12B87A] py-20 text-center sm:py-24">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8"
        >
          <h2 className="mx-auto max-w-4xl text-3xl font-medium tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
            Who answers your agency&apos;s phones tonight?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/95 sm:text-lg">
            Start with the CRM on its own, add the 24/7 AI receptionist on your number, or switch
            on the whole connected operating system.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onOpenDemo}
              className="group inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-white px-7 py-3.5 text-[15px] font-semibold text-[#005B3A] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F6F9F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              <span>Book a demo</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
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
              className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-white/50 bg-transparent px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-150 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              Talk to our team
            </button>
          </div>
        </motion.div>
      </section>

      {/* Interactive Live Call Walkthrough Modal */}
      <AnimatePresence>
        {walkthroughOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="receptionist-page-walkthrough-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
            onClick={() => setWalkthroughOpen(false)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="w-full max-w-lg rounded-[3px] border border-[#DDE5E0] bg-white p-6 shadow-2xl sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3
                    id="receptionist-page-walkthrough-title"
                    className="text-xl font-medium tracking-tight text-black"
                  >
                    AI Receptionist Live Call Walkthrough
                  </h3>
                  <p className="mt-1 text-xs text-black/75">
                    Inspect how Propily handles inbound applicant calls and existing tenant repairs.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWalkthroughOpen(false)}
                  aria-label="Close walkthrough modal"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[3px] border border-[#E2EAE5] text-black hover:bg-[#F6F9F7]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-1 rounded-[3px] border border-[#DDE5E0] bg-[#F6F9F7] p-1">
                <button
                  type="button"
                  onClick={() => setSampleScenario('enquiry')}
                  className={`cursor-pointer rounded-[3px] py-2 text-xs font-semibold transition-colors ${
                    sampleScenario === 'enquiry'
                      ? 'bg-[#005B3A] text-white'
                      : 'text-black hover:text-[#009760]'
                  }`}
                >
                  23:47 Portal Call
                </button>
                <button
                  type="button"
                  onClick={() => setSampleScenario('repair')}
                  className={`cursor-pointer rounded-[3px] py-2 text-xs font-semibold transition-colors ${
                    sampleScenario === 'repair'
                      ? 'bg-[#005B3A] text-white'
                      : 'text-black hover:text-[#009760]'
                  }`}
                >
                  01:00 Tenant Repair
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={sampleScenario}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="mt-4 space-y-3 rounded-[3px] border border-[#DDE5E0] bg-[#F6F9F7] p-4 text-xs leading-relaxed"
                >
                  {sampleScenario === 'enquiry' ? (
                    <>
                      <p className="text-black">
                        <span className="font-semibold text-[#005B3A]">AI Receptionist (23:47):</span>{' '}
                        Good evening, Harlow and Rye Lettings. I am Propily&apos;s AI assistant. With
                        your permission, this call is recorded. Are you calling about the 2-bed flat on
                        Rectory Grove?
                      </p>
                      <p className="text-black">
                        <span className="font-semibold text-black">Tom Ellis:</span> Yes, my budget is
                        £3,000 pcm, moving within a month with references ready. Can I view Saturday
                        morning?
                      </p>
                      <div className="border-t border-[#DDE5E0] pt-2.5 font-mono text-[11px] text-[#005B3A]">
                        Score 90/100 · 94% match · Viewing booked Sat 10:30 · Alex Morgan (Islington)
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="text-black">
                        <span className="font-semibold text-[#005B3A]">Propily AI (01:00):</span> Hello
                        James, I have matched your WhatsApp to Flat 2, 14 Park Lane. You mentioned the
                        boiler has no hot water, so I am raising job #MNT-00214 now.
                      </p>
                      <p className="text-black">
                        <span className="font-semibold text-black">James (Tenant):</span> Thank you, can
                        the engineer attend after 13:30 today?
                      </p>
                      <div className="border-t border-[#DDE5E0] pt-2.5 font-mono text-[11px] text-[#005B3A]">
                        Landlord Sarah notified · Ace Heating booked 14:40 · £186 netted on statement
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setWalkthroughOpen(false)}
                className="mt-5 w-full cursor-pointer rounded-[3px] bg-[#009760] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005B3A]"
              >
                Close Walkthrough
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
