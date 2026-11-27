'use client';

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck2,
  CheckCircle2,
  FileCheck2,
  Filter,
  GitBranch,
  Home,
  Layers,
  MessageSquare,
  PhoneIncoming,
  ShieldCheck,
  Star,
  TrendingUp,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useRef, useState } from 'react';
import type { AppPage, FaqItem } from '../data/propilyContent';
import { GradientBorderCard, SubpageBottomCta, SubpageFaq } from './PageChrome';

interface IntelligentLeadCapturePageProps {
  onOpenDemo: () => void;
  onNavigatePage?: (page: AppPage) => void;
}

interface PipelineStageItem {
  num: string;
  title: string;
  shortLabel: string;
  icon: LucideIcon;
  automation: string;
  trigger: string;
  sampleLead: string;
  sampleAction: string;
}

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const CHANNEL_PARTNERS = [
  { name: 'Rightmove', logo: '/assets/aistudio/rightmove_94d45507.png', showLabel: false, sizeClass: 'h-5 w-auto sm:h-[22px]' },
  { name: 'Zoopla', logo: '/assets/aistudio/zoopla_78c5eab4.png', showLabel: false, sizeClass: 'h-4 w-auto sm:h-[18px]' },
  { name: 'OnTheMarket', logo: '/assets/aistudio/onthemarket_d1ec4baa.png', showLabel: false, sizeClass: 'h-5 w-auto sm:h-[22px]' },
  { name: 'WhatsApp', logo: '/assets/aistudio/whatsapp_3c613795.png', showLabel: false, sizeClass: 'h-5 w-auto sm:h-[22px]' },
  { name: 'Gmail', logo: '/assets/aistudio/gmail_8697fc71.png', showLabel: true, sizeClass: 'h-5 w-5 object-contain' },
  { name: 'Outlook', logo: '/assets/aistudio/outlook_8fe6a73c.png', showLabel: true, sizeClass: 'h-5 w-5 object-contain' },
];

const CORE_CAPABILITIES = [
  {
    icon: TrendingUp,
    title: '100-Point Lead Scoring',
    desc: 'Score applicants automatically out of 100 on budget alignment, move speed, and referencing readiness.',
  },
  {
    icon: Zap,
    title: 'Sub-5 Second Intake',
    desc: 'Capture phone calls, WhatsApp threads, and UK portal leads instantaneously onto one branch queue.',
  },
  {
    icon: Layers,
    title: 'Zero-Duplicate Merging',
    desc: 'Combine repeat enquiries across phone, email, and Rightmove into a single verified applicant timeline.',
  },
  {
    icon: ShieldCheck,
    title: 'Branch-Scoped Routing',
    desc: 'Route enquiries strictly to the right branch office and negotiator based on property postcode and diary load.',
  },
];

const OVERVIEW_CHECKLIST = [
  'Instant Multi-Channel Capture',
  'Unified Applicant Profiles',
  'Weighted 100-Point Scoring',
  'Auto-Pause Nurture Flows',
];

const OVERVIEW_BARS = [
  { label: 'New Enquiries', value: '94.2%', width: '94%' },
  { label: 'Qualified 70+', value: '76.8%', width: '77%' },
  { label: 'Matched Stock', value: '68.4%', width: '68%' },
  { label: 'Viewing Booked', value: '52.0%', width: '52%' },
];

const INTEGRATION_ROW_ONE = [
  { name: 'Rightmove', logo: '/assets/aistudio/rightmove_94d45507.png' },
  { name: 'Zoopla', logo: '/assets/aistudio/zoopla_78c5eab4.png' },
  { name: 'OnTheMarket', logo: '/assets/aistudio/onthemarket_d1ec4baa.png' },
  { name: 'WhatsApp', logo: '/assets/aistudio/whatsapp_3c613795.png' },
];

const INTEGRATION_ROW_TWO = [
  { name: 'Gmail', logo: '/assets/aistudio/gmail_8697fc71.png' },
  { name: 'Outlook', logo: '/assets/aistudio/outlook_8fe6a73c.png' },
  { name: 'Google Calendar', logo: '/assets/aistudio/gcal_a3c7ae84.png' },
  { name: 'Stripe', logo: '/assets/aistudio/stripe_224e397e.png' },
];

const AUTOMATION_WORKFLOWS = [
  {
    id: 'intake',
    label: '01. Sub-5s Portal Capture',
    icon: PhoneIncoming,
    channel: 'Rightmove + Voice AI',
    applicant: 'Tom Ellis · Clapham SW4',
    score: 90,
    budget: '£2,250 pcm · 2 Bed',
    statusTag: '00:04s Captured',
    detail: '23:47 Rightmove & inbound call enquiries land immediately in your active branch queue.',
    bullets: ['GDPR recording disclosure logged', 'Instant Clapham postcode branch route'],
  },
  {
    id: 'dedupe',
    label: '02. Contact Deduplication',
    icon: GitBranch,
    channel: 'Phone + WhatsApp + Portal',
    applicant: 'Sarah Mitchell · Clapham',
    score: 84,
    budget: 'Merged 3 Enquiry Threads',
    statusTag: '0 Duplicates',
    detail: 'Matches phone numbers, portal emails, and WhatsApp handles onto one single timeline.',
    bullets: ['Combined 23:47 Call + 07:12 WhatsApp', 'Single branch record assigned to Alex M.'],
  },
  {
    id: 'scoring',
    label: '03. 100-Pt Intent Scoring',
    icon: TrendingUp,
    channel: 'Affordability & Speed',
    applicant: 'Mia Chen · Islington N1',
    score: 94,
    budget: '£1,950 pcm · 14-Day Move',
    statusTag: 'Hot Lead (70+)',
    detail: 'Weights affordability ratio, move window, and viewing readiness before morning handoff.',
    bullets: ['Income 3.4x verified · Zero chain', 'Priority morning brief flagged'],
  },
  {
    id: 'diary',
    label: '04. Direct Diary Booking',
    icon: CalendarCheck2,
    channel: 'Google & Outlook Sync',
    applicant: 'Tom Ellis · Rectory Grove',
    score: 90,
    budget: 'Sat 10:30 Confirmed',
    statusTag: 'Calendar Locked',
    detail: 'Offers verified branch viewing slots inside Google and Outlook calendars automatically.',
    bullets: ['Assigned to Alex Morgan · Keys #12', 'SMS confirmation & nurture auto-paused'],
  },
];

const NINE_QUALIFYING_STAGES: PipelineStageItem[] = [
  {
    num: '01',
    title: 'New Enquiry Captured',
    shortLabel: 'Captured',
    icon: PhoneIncoming,
    automation: 'Under 5s omnichannel ingestion',
    trigger:
      'Phone call, WhatsApp message, Rightmove, Zoopla, OnTheMarket or web form lands in your branch queue instantly.',
    sampleLead: 'Tom Ellis · 23:47 Inbound Call',
    sampleAction: 'Captured on agency number with GDPR recording notice',
  },
  {
    num: '02',
    title: 'Contact Deduplicated',
    shortLabel: 'Deduplicated',
    icon: Layers,
    automation: 'Zero re-keying single contact record',
    trigger:
      'Duplicate phone numbers, portal emails and WhatsApp handles merge onto one clean branch contact timeline.',
    sampleLead: 'Sarah Mitchell · Phone + Rightmove',
    sampleAction: 'Merged 2 threads onto single Clapham applicant record',
  },
  {
    num: '03',
    title: 'AI Qualified Conversation',
    shortLabel: 'Qualified',
    icon: MessageSquare,
    automation: 'Structured UK affordability intake',
    trigger:
      'Captures consent, budget ceiling, preferred bedrooms, move-in timeframe, pets, chain status and Agreement in Principle.',
    sampleLead: 'Mia Chen · WhatsApp Thread',
    sampleAction: 'Confirmed £1,950 pcm budget & 14-day move-in window',
  },
  {
    num: '04',
    title: '100-Point Live Scoring',
    shortLabel: 'Scored',
    icon: TrendingUp,
    automation: 'Real-time budget & intent ranking',
    trigger:
      'Every applicant receives a transparent 0 to 100 score weighting affordability ratio, move speed, and viewing readiness.',
    sampleLead: 'Tom Ellis · Score 90 / 100',
    sampleAction: 'Ranked Hot Lead (70+) for Islington morning brief',
  },
  {
    num: '05',
    title: 'AI Property Matched',
    shortLabel: 'Matched',
    icon: Home,
    automation: 'Alternative instruction recommendations',
    trigger:
      'Matches verified criteria to primary listings and surfaces similar active branch homes if the first flat goes under offer.',
    sampleLead: 'Kailas Wadje · Camden & SW4',
    sampleAction: 'Matched The Pavement (£2,200) & 66 Paul Street',
  },
  {
    num: '06',
    title: 'Automated Nurturing',
    shortLabel: 'Nurtured',
    icon: Filter,
    automation: 'Branch-paced follow-up & auto-pause',
    trigger:
      'Sends timely WhatsApp and email check-ins to quieter portal leads and halts automatically the instant they reply.',
    sampleLead: 'Amara Obi · Hackney, E8',
    sampleAction: 'Sent 2 comparable Hackney listings within 40 seconds',
  },
  {
    num: '07',
    title: 'Viewing Scheduled',
    shortLabel: 'Viewing Booked',
    icon: CalendarCheck2,
    automation: 'Direct Google & Outlook diary slot',
    trigger:
      'Books qualified prospects directly into real branch availability windows and updates negotiator calendars live.',
    sampleLead: 'Tom Ellis · Sat 10:30 Slot',
    sampleAction: 'Assigned to Alex Morgan · SMS reminder queued',
  },
  {
    num: '08',
    title: 'Offer & Referencing',
    shortLabel: 'Referencing',
    icon: ShieldCheck,
    automation: 'Credas AML & Right to Rent checks',
    trigger:
      'Converts viewing outcomes straight into accepted offers with verifiable UK Right to Rent, AML and income referencing.',
    sampleLead: 'Rectory Grove · Offer £2,975 pcm',
    sampleAction: 'Identity, Right to Rent & employment verified',
  },
  {
    num: '09',
    title: 'Tenancy or Sale Agreed',
    shortLabel: 'Agreed',
    icon: FileCheck2,
    automation: '4-minute self-hosted e-signature',
    trigger:
      'Generates the 12-month AST or sales memo, collects e-signatures inside Propily, and activates landlord and tenant portals.',
    sampleLead: '2-Bed Flat, Rectory Grove',
    sampleAction: 'AST signed in 4 mins · Tenant Portal activated',
  },
];

const LEAD_CAPTURE_FAQS: FaqItem[] = [
  {
    question: 'Which portals and channels flow into Intelligent Lead Capture?',
    answer:
      'Every inbound enquiry from Rightmove, Zoopla, OnTheMarket, your agency website forms, WhatsApp Business, Gmail or Outlook, and inbound phone calls enters the same 9-stage pipeline automatically with zero manual re-keying.',
  },
  {
    question: 'How is the 100-point lead score calculated?',
    answer:
      'Propily scores each applicant out of 100 based on verified budget alignment, preferred move-in timeframe, affordability or Agreement in Principle status, referencing readiness, and viewing commitment.',
  },
  {
    question: 'Do follow-up sequences stop automatically when a viewing is booked?',
    answer:
      'Yes. As soon as an applicant books a viewing or replies to a negotiator, automated nurturing pauses immediately and shifts them to viewing confirmation and reminder workflows.',
  },
  {
    question: 'Are multi-branch leads routed to the correct office automatically?',
    answer:
      'Yes. Leads are matched to the property’s assigned branch or the applicant’s postcode radius so Branch A never sees or chases Branch B’s pipeline.',
  },
];

export default function IntelligentLeadCapturePage({
  onOpenDemo,
  onNavigatePage,
}: IntelligentLeadCapturePageProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const stagesRunwayRef = useRef<HTMLDivElement | null>(null);
  const mobileCarouselRef = useRef<HTMLDivElement | null>(null);

  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(0);

  const totalStages = NINE_QUALIFYING_STAGES.length;

  const { scrollYProgress } = useScroll({
    target: stagesRunwayRef,
    offset: ['start 88px', 'end end'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.5,
  });
  const carouselDriver = prefersReducedMotion ? scrollYProgress : smoothScroll;
  const trackX = useTransform(carouselDriver, [0.04, 0.94], ['0%', '-64%']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.min(1, Math.max(0, (latest - 0.04) / 0.9));
    const nextIdx = Math.min(totalStages - 1, Math.max(0, Math.round(clamped * (totalStages - 1))));
    if (nextIdx !== activeStageIdx) {
      setActiveStageIdx(nextIdx);
    }
  });

  const scrollToDesktopStage = (idx: number) => {
    setActiveStageIdx(idx);
    const runwayEl = stagesRunwayRef.current;
    if (!runwayEl) return;

    const stickyTopPx = 88;
    const rect = runwayEl.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top;
    const totalScrollable = Math.max(1, runwayEl.offsetHeight - (window.innerHeight - stickyTopPx));
    const normalized = 0.05 + (idx / (totalStages - 1)) * 0.88;
    const targetY = runwayTop - stickyTopPx + normalized * totalScrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const scrollMobileToStage = (idx: number) => {
    const clamped = Math.min(totalStages - 1, Math.max(0, idx));
    setActiveStageIdx(clamped);
    const track = mobileCarouselRef.current;
    if (!track) return;
    const child = track.children[clamped] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    }
  };

  const activeStage = NINE_QUALIFYING_STAGES[activeStageIdx];
  const activeWorkflow = AUTOMATION_WORKFLOWS[activeWorkflowIdx];

  return (
    <div className="overflow-x-clip bg-white">
      {/* 1. Reference-Aligned Split Hero With Floating Gauge & Leads Card */}
      <section className="bg-white pb-10 pt-10 sm:pb-14 sm:pt-14 lg:pt-16">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#009760] uppercase">
                Intelligent Lead Capture · Seamless Portal Sync
              </p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: HERO_EASE }}
                className="mt-3 text-balance text-[clamp(2.35rem,4.2vw,3.65rem)] leading-[1.07] font-medium tracking-tight text-black"
              >
                Capture Every Lead, Automate Intake, and{' '}
                <span className="text-[#009760]">Book Viewings.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: HERO_EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-black/75 sm:text-lg"
              >
                Unify inbound calls, WhatsApp messages, and Rightmove or Zoopla enquiries into one
                automated 9-stage branch pipeline that scores every applicant before morning handoff.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18, ease: HERO_EASE }}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5"
              >
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[3px] border-2 border-[#009760] bg-[#009760] px-6 text-[15px] font-semibold text-white transition-colors duration-150 hover:border-[#005B3A] hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760] sm:w-auto"
                >
                  <span>Book a Live Demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigatePage ? onNavigatePage('viewing-coordination') : onOpenDemo()
                  }
                  className="inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#005B3A] bg-white px-6 text-[15px] font-semibold text-[#005B3A] transition-colors duration-150 hover:bg-[#005B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B3A] sm:w-auto"
                >
                  Explore Viewing Diary
                </button>
              </motion.div>

              {/* Trust Rating + Team Avatars Below CTAs */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.25, ease: HERO_EASE }}
                className="mt-8 space-y-2.5"
              >
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5 text-[#F59E0B]" aria-label="4.9 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="ml-1 font-mono text-sm font-semibold text-black tabular-nums">
                    4.9
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <img
                      src="/assets/aistudio/sajmon_b696778c.jpg"
                      alt="Agency director portrait"
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
                    />
                    <img
                      src="/assets/aistudio/margarita_893dae6b.jpg"
                      alt="Agency operations lead portrait"
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
                    />
                    <img
                      src="/src/assets/images/hero_estate_director_1795008890246.jpg"
                      alt="Branch negotiator portrait"
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
                    />
                  </div>
                  <p className="text-xs font-medium text-black/65">
                    Trusted by UK sales &amp; lettings branches · Under 5s intake
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Visual Column: Human Agency Image + 2 Floating Dashboard Widgets */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.14, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative mx-auto max-w-[540px] lg:ml-auto lg:mr-0">
                <div className="relative h-[370px] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#EEF5F1] sm:h-[430px]">
                  <img
                    src="/src/assets/images/always_on_agency_desk_1795010161990.jpg"
                    alt="Estate agency specialist qualifying incoming enquiries at branch desk"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />

                  {/* Top-Left Floating Semi-Circular Lead Score Widget */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1, y: 0 }
                        : { opacity: 1, y: [0, -5, 0] }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.45 }
                        : {
                            opacity: { duration: 0.55, delay: 0.25, ease: HERO_EASE },
                            y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
                          }
                    }
                    className="absolute left-3.5 top-3.5 w-[184px] rounded-[3px] border border-[#CFE3D8] bg-white p-3.5 shadow-[0_14px_30px_rgba(0,40,25,0.14)] sm:left-5 sm:top-5 sm:w-[205px]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <svg
                        viewBox="0 0 110 62"
                        className="h-[50px] w-[96px]"
                        aria-label="90 out of 100 readiness arc"
                      >
                        <path
                          d="M 11 54 A 44 44 0 0 1 99 54"
                          fill="none"
                          stroke="#E5ECE8"
                          strokeWidth="12"
                          strokeLinecap="round"
                        />
                        <motion.path
                          d="M 11 54 A 44 44 0 0 1 93 34"
                          fill="none"
                          stroke="#005B3A"
                          strokeWidth="12"
                          strokeLinecap="round"
                          initial={prefersReducedMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.9, delay: 0.35, ease: HERO_EASE }}
                        />
                      </svg>
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#DDE5E0] text-black/60">
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>

                    <p className="mt-1 text-[11px] font-medium text-black/60">Lead Score Readiness</p>
                    <p className="mt-0.5 font-mono text-base font-semibold text-black tabular-nums sm:text-lg">
                      90 / 100
                    </p>
                    <div className="mt-1 flex items-center justify-between text-[10.5px]">
                      <span className="text-black/55">Hot applicant</span>
                      <span className="font-semibold text-[#009760] tabular-nums">+15% Speed</span>
                    </div>
                  </motion.div>

                  {/* Bottom-Right Floating Qualified Leads Counter Widget */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1, y: 0 }
                        : { opacity: 1, y: [0, 5, 0] }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.45 }
                        : {
                            opacity: { duration: 0.55, delay: 0.34, ease: HERO_EASE },
                            y: { duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 1.0 },
                          }
                    }
                    className="absolute bottom-3.5 right-3.5 w-[176px] rounded-[3px] border border-[#CFE3D8] bg-white p-3.5 shadow-[0_14px_30px_rgba(0,40,25,0.14)] sm:bottom-5 sm:right-5 sm:w-[196px]"
                  >
                    <p className="text-[11px] font-medium text-black/60">Qualified Enquiries</p>
                    <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-[26px]">
                      469
                    </p>
                    <p className="mt-1 text-[10.5px] font-medium text-[#009760] tabular-nums">
                      +28% from last month
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Reference-Aligned Supported Enquiry Channels Bar */}
      <section className="bg-white pb-12 sm:pb-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: HERO_EASE }}
          className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col items-center justify-between gap-5 rounded-[3px] border border-[#DDE5E0] bg-[#F3F6F4] px-6 py-5 lg:flex-row lg:px-10">
            <p className="shrink-0 text-sm font-medium text-black/80">
              Connected Enquiry Channels
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 sm:gap-x-9">
              {CHANNEL_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="flex items-center gap-2 opacity-75 grayscale transition-all duration-150 hover:opacity-100 hover:grayscale-0"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    referrerPolicy="no-referrer"
                    className={partner.sizeClass}
                  />
                  {partner.showLabel && (
                    <span className="text-sm font-semibold tracking-tight text-black/80">
                      {partner.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. Reference-Aligned Centered 4-Column Feature Grid */}
      <section className="bg-[#F6F9F7] py-12 sm:py-16">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: HERO_EASE }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-balance text-3xl font-medium tracking-tight text-black sm:text-[42px] sm:leading-[1.12]">
              Smart Qualification, Faster Agency Conversion
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
              With Propily Lead Capture, every call, WhatsApp chat, and portal alert is enriched,
              scored, and matched automatically so negotiators focus only on viewing-ready movers.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_CAPABILITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: HERO_EASE }}
                  className="h-full"
                >
                  <GradientBorderCard innerClassName="flex flex-col justify-between p-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] bg-[#005B3A] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div className="mt-6">
                      <h3 className="text-base font-semibold text-black">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-black/75">{item.desc}</p>
                    </div>
                  </GradientBorderCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Reference-Aligned Split Overview With Overlaid Pipeline Bar Card */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Image With Floating Lead Pipeline Overview Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative h-[380px] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#EEF5F1] sm:h-[430px]">
                <img
                  src="/src/assets/images/lead_capture_agent_london_1795185635118.jpg"
                  alt="London negotiator working through qualified applicant list on Propily"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />

                {/* Overlaid HTML+Tailwind Pipeline Overview Card */}
                <div className="absolute left-3.5 right-3.5 top-3.5 max-w-[360px] rounded-[3px] border border-[#CFE3D8] bg-white/95 p-4 shadow-[0_14px_32px_rgba(0,40,25,0.14)] backdrop-blur-xs sm:left-6 sm:right-auto sm:top-6 sm:w-[340px] sm:p-5">
                  <p className="text-sm font-semibold text-black">
                    Lead Pipeline Overview
                  </p>
                  <div className="mt-3.5 space-y-2.5">
                    {OVERVIEW_BARS.map((bar, idx) => (
                      <div key={bar.label} className="grid grid-cols-12 items-center gap-2 text-xs">
                        <span className="col-span-5 truncate font-medium text-black/75">
                          {bar.label}
                        </span>
                        <div className="col-span-5 h-2 overflow-hidden rounded-[2px] bg-[#E6EEEA]">
                          <motion.div
                            initial={prefersReducedMotion ? false : { scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.65, delay: 0.1 + idx * 0.08, ease: HERO_EASE }}
                            className="h-full origin-left rounded-[2px] bg-[#009760]"
                            style={{ width: bar.width }}
                          />
                        </div>
                        <span className="col-span-2 text-right font-mono text-[11px] font-semibold text-black tabular-nums">
                          {bar.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Narrative + 2x2 Checklist + 3-Stat Strip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <h2 className="text-balance text-3xl font-medium tracking-tight text-black sm:text-[40px] sm:leading-[1.12]">
                Applicant-First Capture Built Around UK Agencies
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-black/75">
                Instead of letting evening enquiries wait in unlogged voicemail or shared email
                inboxes, Propily dedupes contacts automatically, verifies affordability criteria,
                and moves viewing-ready buyers and tenants to the front of your diary.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {OVERVIEW_CHECKLIST.map((point) => (
                  <div key={point} className="flex items-center gap-2.5 text-sm font-medium text-black">
                    <CheckCircle2
                      className="h-4.5 w-4.5 shrink-0 text-[#005B3A]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-9 grid max-w-lg grid-cols-3 gap-6 border-t border-[#E6EDE9] pt-7">
                <div>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-3xl">
                    &lt; 5s
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Portal &amp; Call Intake</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-3xl">
                    9
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Synced CRM Stages</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-3xl">
                    0
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Manual Re-Keying</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Compact 2-Column Stack + Unique Interactive Intake & Scoring Mockup */}
      <section className="bg-[#F6F9F7] py-14 sm:py-18">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: HERO_EASE }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-balance text-3xl font-medium tracking-tight text-black sm:text-[42px] sm:leading-[1.12]">
              Seamless Integrations With Your Agency Stack
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
              Connect UK portals, communication channels, calendars, and scoring cleanly inside one
              unified applicant queue.
            </p>
          </motion.div>

          <div className="mt-9 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {/* Left Bento Card: Compact Channel Tile Matrix */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: HERO_EASE }}
              className="h-full"
            >
              <GradientBorderCard innerClassName="flex flex-col justify-between p-5 sm:p-6">
                <div className="flex flex-col items-center justify-center gap-2.5 rounded-[3px] border border-[#DDE5E0] bg-white px-4 py-5">
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    {INTEGRATION_ROW_ONE.map((item) => (
                      <div
                        key={item.name}
                        title={item.name}
                        className="flex h-11 min-w-[66px] items-center justify-center rounded-[3px] border border-[#DDE5E0] bg-[#F8FBF9] px-3 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#009760]/60"
                      >
                        <img
                          src={item.logo}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="h-4.5 w-auto max-w-[82px] object-contain"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2.5 sm:ml-6">
                    {INTEGRATION_ROW_TWO.map((item) => (
                      <div
                        key={item.name}
                        title={item.name}
                        className="flex h-11 min-w-[54px] items-center justify-center rounded-[3px] border border-[#DDE5E0] bg-[#F8FBF9] px-3 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#009760]/60"
                      >
                        <img
                          src={item.logo}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="h-5 w-auto max-w-[74px] object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-1">
                  <h3 className="text-base font-semibold text-black sm:text-lg">
                    Connected Portals &amp; Branch Calendars
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-black/75">
                    Sync Rightmove, Zoopla, OnTheMarket, WhatsApp, Gmail, Outlook, and Google
                    Calendar without brittle third-party plugins.
                  </p>
                </div>
              </GradientBorderCard>
            </motion.div>

            {/* Right Bento Card: Compact Stage Tabs + Unique Live Applicant Scoring Mockup */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: HERO_EASE }}
              className="h-full"
            >
              <GradientBorderCard innerClassName="flex flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="grid grid-cols-2 gap-2">
                    {AUTOMATION_WORKFLOWS.map((item, idx) => {
                      const Icon = item.icon;
                      const isActive = activeWorkflowIdx === idx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveWorkflowIdx(idx)}
                          className={`flex cursor-pointer items-center gap-2 rounded-[3px] border px-2.5 py-2 text-left text-xs font-semibold transition-all duration-150 ${
                            isActive
                              ? 'border-[#009760] bg-[#005B3A] text-white'
                              : 'border-[#DDE5E0] bg-white text-black/80 hover:border-[#009760]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Lead Intake & Score Card Mockup */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeWorkflow.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: HERO_EASE }}
                    >
                      <div className="mt-3 rounded-[3px] border border-[#CFE3D8] bg-white p-3.5 shadow-[0_6px_18px_rgba(0,40,25,0.06)]">
                        <div className="flex items-center justify-between gap-2 border-b border-[#EDF2EF] pb-2.5">
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-black sm:text-sm">
                              {activeWorkflow.applicant}
                            </p>
                            <p className="text-[11px] text-black/65">{activeWorkflow.channel}</p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <span className="rounded-[3px] bg-[#EAF3EE] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#005B3A]">
                              {activeWorkflow.statusTag}
                            </span>
                            <span className="rounded-[3px] bg-[#005B3A] px-2 py-0.5 font-mono text-xs font-semibold text-white tabular-nums">
                              {activeWorkflow.score}/100
                            </span>
                          </div>
                        </div>

                        <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {activeWorkflow.bullets.map((pt) => (
                            <div
                              key={pt}
                              className="flex items-center gap-1.5 rounded-[3px] border border-[#E6EDE9] bg-[#F8FBF9] px-2.5 py-1.5 text-[11px] font-medium text-black"
                            >
                              <CheckCircle2
                                className="h-3.5 w-3.5 shrink-0 text-[#009760]"
                                aria-hidden="true"
                              />
                              <span className="truncate">{pt}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-semibold text-black sm:text-lg">
                            {activeWorkflow.label}
                          </h3>
                          <span className="font-mono text-xs font-semibold text-[#009760]">
                            {activeWorkflow.budget}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-black/75">
                          {activeWorkflow.detail}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </GradientBorderCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Solid Black High-Contrast Section: Scroll-Driven Vertical Carousel for ALL 9 Stages */}
      <section id="nine-stages-qualifying" className="bg-black text-white">
        <div className="mx-auto max-w-[1340px] px-4 pb-6 pt-16 text-center sm:px-6 sm:pb-8 sm:pt-22 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#7AE8BE] uppercase">
            All 9 Stages of Lead Qualification
          </p>
          <h2 className="mx-auto mt-2.5 max-w-3xl text-balance text-3xl font-medium tracking-tight text-white sm:text-[44px] sm:leading-[1.1]">
            From first call to signed tenancy in nine connected stages
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-[#D8EFE5] sm:text-lg">
            Scroll down to advance cleanly through all nine pipeline stages, or click any stage icon
            to inspect live branch triggers and actions.
          </p>
        </div>

        {/* Desktop (lg+): Vertical Scroll Runway */}
        <div ref={stagesRunwayRef} className="relative hidden h-[290vh] lg:block">
          <div className="sticky top-[88px] flex min-h-[calc(100vh-88px)] flex-col justify-center overflow-x-clip py-8">
            <div className="mx-auto w-full max-w-[1340px] px-4 sm:px-6 lg:px-8">
              <div className="relative mx-auto mb-8 max-w-5xl">
                <div
                  aria-hidden="true"
                  className="absolute left-0 right-0 top-[14px] h-[2px] bg-white/15"
                />
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-[14px] h-[2px] bg-[#16C784] transition-all duration-300"
                  style={{ width: `${(activeStageIdx / (totalStages - 1)) * 100}%` }}
                />

                <div className="relative grid grid-cols-9 gap-1">
                  {NINE_QUALIFYING_STAGES.map((stage, idx) => {
                    const Icon = stage.icon;
                    const isActive = idx === activeStageIdx;
                    const isPassed = idx <= activeStageIdx;
                    return (
                      <button
                        key={stage.num}
                        type="button"
                        onClick={() => scrollToDesktopStage(idx)}
                        className="group flex cursor-pointer flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16C784]"
                      >
                        <Icon
                          className={`h-7 w-7 transition-all duration-200 ${
                            isActive
                              ? 'scale-125 text-[#7AE8BE]'
                              : isPassed
                                ? 'text-[#16C784]'
                                : 'text-white/40 group-hover:text-[#7AE8BE]'
                          }`}
                          strokeWidth={isActive ? 2.1 : 1.65}
                          aria-hidden="true"
                        />
                        <span
                          className={`mt-2.5 font-mono text-[10px] font-bold tabular-nums ${
                            isActive ? 'text-[#7AE8BE]' : 'text-white/55'
                          }`}
                        >
                          {stage.num}
                        </span>
                        <span
                          className={`mt-0.5 text-[11px] font-semibold transition-colors ${
                            isActive ? 'text-white' : 'text-white/60 group-hover:text-white'
                          }`}
                        >
                          {stage.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="overflow-hidden py-3">
                <motion.div style={{ x: trackX }} className="flex w-max items-stretch gap-5">
                  {NINE_QUALIFYING_STAGES.map((stage, idx) => {
                    const Icon = stage.icon;
                    const isActive = idx === activeStageIdx;
                    return (
                      <button
                        key={stage.num}
                        type="button"
                        onClick={() => scrollToDesktopStage(idx)}
                        className={`flex w-[340px] shrink-0 cursor-pointer flex-col justify-between rounded-[3px] p-[1px] text-left transition-all duration-200 xl:w-[365px] ${
                          isActive
                            ? 'bg-gradient-to-br from-[#7AE8BE] via-[#16C784] to-[#009760] shadow-[0_18px_40px_rgba(22,199,132,0.22)]'
                            : 'bg-gradient-to-br from-[#7AE8BE]/35 via-white/15 to-[#16C784]/45 hover:from-[#7AE8BE]/70'
                        }`}
                      >
                        <div className="flex h-full w-full flex-col justify-between rounded-[2px] bg-gradient-to-br from-[#092C20] via-[#062017] to-[#03140E] p-6">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <Icon
                                className={`h-7 w-7 transition-colors ${
                                  isActive ? 'text-[#7AE8BE]' : 'text-[#7AE8BE]/75'
                                }`}
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                              <span className="font-mono text-xs font-semibold text-white/65 tabular-nums">
                                Stage {stage.num}
                              </span>
                            </div>

                            <h3 className="mt-4 text-lg font-medium tracking-tight text-white">
                              {stage.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-[#D8EFE5]">
                              {stage.trigger}
                            </p>
                          </div>

                          <div className="mt-5 border-t border-white/15 pt-3.5">
                            <p className="text-[11px] font-semibold text-[#7AE8BE]">
                              {stage.automation}
                            </p>
                            <p className="mt-1 text-xs font-medium text-white">{stage.sampleLead}</p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet (< lg): Clean Responsive Swipe Carousel */}
        <div className="mx-auto max-w-[1340px] px-4 pb-16 sm:px-6 lg:hidden">
          <div className="mb-5 flex items-center justify-between gap-3">
            <p className="text-xs font-semibold text-[#7AE8BE]">
              Stage {activeStage.num} · {activeStage.title}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous qualification stage"
                onClick={() => scrollMobileToStage(activeStageIdx - 1)}
                disabled={activeStageIdx === 0}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[3px] border border-white/25 bg-[#092C20] text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next qualification stage"
                onClick={() => scrollMobileToStage(activeStageIdx + 1)}
                disabled={activeStageIdx === totalStages - 1}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[3px] border border-white/25 bg-[#092C20] text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between gap-2 overflow-x-auto pb-2">
            {NINE_QUALIFYING_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeStageIdx;
              return (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => scrollMobileToStage(idx)}
                  className="flex shrink-0 cursor-pointer flex-col items-center px-2 py-1 text-center"
                >
                  <Icon
                    className={`h-6 w-6 transition-transform ${
                      isActive ? 'scale-115 text-[#7AE8BE]' : 'text-white/50'
                    }`}
                    strokeWidth={isActive ? 2 : 1.6}
                    aria-hidden="true"
                  />
                  <span
                    className={`mt-1 font-mono text-[10px] font-semibold ${
                      isActive ? 'text-[#7AE8BE]' : 'text-white/55'
                    }`}
                  >
                    {stage.num}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            ref={mobileCarouselRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
          >
            {NINE_QUALIFYING_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeStageIdx;
              return (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className={`flex w-[84vw] max-w-[340px] shrink-0 cursor-pointer snap-start flex-col justify-between rounded-[3px] p-[1px] text-left ${
                    isActive
                      ? 'bg-gradient-to-br from-[#7AE8BE] via-[#16C784] to-[#009760]'
                      : 'bg-gradient-to-br from-[#7AE8BE]/35 via-white/15 to-[#16C784]/45'
                  }`}
                >
                  <div className="flex h-full w-full flex-col justify-between rounded-[2px] bg-gradient-to-br from-[#092C20] via-[#062017] to-[#03140E] p-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon
                          className="h-7 w-7 text-[#7AE8BE]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-xs font-semibold text-white/60">
                          Stage {stage.num}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-medium text-white">{stage.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#D8EFE5]">{stage.trigger}</p>
                    </div>
                    <div className="mt-4 w-full border-t border-white/15 pt-3">
                      <p className="text-[11px] font-semibold text-[#7AE8BE]">{stage.automation}</p>
                      <p className="mt-0.5 text-xs font-medium text-white">{stage.sampleLead}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Related Propily Modules Row */}
      <section className="border-t border-[#EDF2EF] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-medium tracking-tight text-black sm:text-3xl">
              More ways to use Propily
            </h2>
            {onNavigatePage && (
              <button
                type="button"
                onClick={() => onNavigatePage('trinity-ai')}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#005B3A] hover:text-[#009760]"
              >
                <span>Explore Trinity AI</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                page: 'ai-receptionist' as AppPage,
                title: '24/7 AI Receptionist',
                desc: 'Answer every inbound call out of hours, run GDPR disclosure, and score callers in real time.',
                image: '/src/assets/images/lead_capture_agent_london_1795185635118.jpg',
                alt: 'Letting negotiator answering inbound property calls cleanly',
              },
              {
                page: 'viewing-coordination' as AppPage,
                title: 'Viewings Coordination',
                desc: 'Sync Google and Outlook branch diaries to convert 70+ scored leads straight into viewing slots.',
                image: '/src/assets/images/viewing_agent_doorstep_1795185636339.jpg',
                alt: 'Agent greeting applicants outside London home before viewing',
              },
              {
                page: 'trinity-ai' as AppPage,
                title: 'Trinity AI Workspace',
                desc: 'Ask plain-English questions across morning hot leads, stuck deals, and portfolio performance.',
                image: '/src/assets/images/solutions_agency_workspace_1795008891908.jpg',
                alt: 'Estate agency operations coordinator working with Propily platform',
              },
            ].map((card, idx) => (
              <motion.button
                key={card.title}
                type="button"
                onClick={() => (onNavigatePage ? onNavigatePage(card.page) : onOpenDemo())}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: HERO_EASE }}
                className="group flex cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#EEF5F1]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-4 text-lg font-medium text-black group-hover:text-[#005B3A]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-black/75">{card.desc}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <SubpageFaq
        subtitle="Common questions on multi-channel capture, 100-point applicant scoring, and all 9 CRM stages."
        items={LEAD_CAPTURE_FAQS}
        onOpenDemo={onOpenDemo}
      />

      <SubpageBottomCta
        heading="Capture every enquiry and convert more viewings automatically."
        onOpenDemo={onOpenDemo}
      />
    </div>
  );
}
