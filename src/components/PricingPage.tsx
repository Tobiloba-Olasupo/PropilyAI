'use client';

import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Building2,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Database,
  FileCheck2,
  FileSignature,
  Landmark,
  Layers,
  Minus,
  PhoneCall,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { AppPage } from '../data/propilyContent';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface PricingPageProps {
  onOpenDemo: () => void;
  onNavigatePage: (page: AppPage) => void;
}

type OperationMix = 'Sales Only' | 'Lettings Only' | 'Sales & Lettings' | 'Multi-Branch Group';
type VolumeProfile = 'Core Office' | 'High Street' | 'Network';
type IncludedCategory = 'all' | 'crm' | 'ai' | 'finance';

const OPERATION_MIXES: OperationMix[] = [
  'Sales Only',
  'Lettings Only',
  'Sales & Lettings',
  'Multi-Branch Group',
];

const VOLUME_PROFILES: { id: VolumeProfile; label: string; note: string }[] = [
  { id: 'Core Office', label: 'Core Office', note: 'Single local team' },
  { id: 'High Street', label: 'High Street', note: 'Active portals' },
  { id: 'Network', label: 'Network', note: 'Multi-branch volume' },
];

const PRICING_FACTORS: {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    number: '01',
    icon: Building2,
    title: 'Active UK branches',
    description:
      'Your plan scales around active high-street offices or regional hubs with strict branch-level data isolation.',
  },
  {
    number: '02',
    icon: Briefcase,
    title: 'Sales & lettings mix',
    description:
      'Scoped around whether your teams run residential sales, full property management, or high-turn lettings.',
  },
  {
    number: '03',
    icon: Landmark,
    title: 'Managed stock scale',
    description:
      'Reflects your live managed tenancies, automated rent reconciliation, 5-step repair tickets and compliance checks.',
  },
  {
    number: '04',
    icon: PhoneCall,
    title: 'AI enquiry capacity',
    description:
      'Calibrated to your inbound calls, WhatsApp threads, portal leads, and Trinity internal CRM usage.',
  },
];

const PROOF_METRICS = [
  {
    value: '£0',
    title: 'Per-negotiator seat fees',
    detail: 'Unlimited team logins inside active branches.',
  },
  {
    value: '100%',
    title: 'Full OS included day one',
    detail: 'CRM, portals, e-sign and mobile access unlocked.',
  },
  {
    value: '40 min',
    title: 'Workflow Discovery',
    detail: 'Tailored UK proposal after one branch walkthrough.',
  },
  {
    value: '0',
    title: 'Hidden onboarding surprises',
    detail: 'Migration and compliance templates scoped upfront.',
  },
];

const ROLLOUT_TIMELINE = [
  {
    step: 'Day 1',
    title: 'Workflow Discovery call',
    detail: 'Walk through your active UK branches, sales/lettings mix, and current bottlenecks.',
  },
  {
    step: '24 hrs',
    title: 'Itemised branch proposal',
    detail: 'Receive one clear quote covering CRM licensing, AI Receptionist, and migration.',
  },
  {
    step: 'Week 1',
    title: 'Legacy CRM migration',
    detail: 'Bulk import landlords, properties, tenancies, and live compliance dates cleanly.',
  },
  {
    step: 'Week 2',
    title: 'Calendars & portals linked',
    detail: 'Connect Google/Outlook diaries, portals, self-hosted e-sign, and phone routing.',
  },
  {
    step: 'Launch',
    title: 'Live branch go-live',
    detail: 'Role-based onboarding for negotiators, property managers, and branch directors.',
  },
];

const INCLUDED_SYSTEMS: {
  icon: LucideIcon;
  category: Exclude<IncludedCategory, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  linkLabel: string;
  linkPage: AppPage;
}[] = [
  {
    icon: Layers,
    category: 'crm',
    categoryLabel: 'Core CRM',
    title: 'Lead Capture & Scoring',
    description:
      'Instant Rightmove, Zoopla and OnTheMarket triage, 100-pt qualification and unified pipeline tracking.',
    linkLabel: 'Explore Lead Capture',
    linkPage: 'lead-capture',
  },
  {
    icon: CalendarCheck2,
    category: 'crm',
    categoryLabel: 'Core CRM',
    title: 'Viewing Coordination',
    description:
      'Real negotiator calendar sync across Google and Outlook with automated confirmations and feedback.',
    linkLabel: 'Explore Viewings',
    linkPage: 'viewing-coordination',
  },
  {
    icon: FileSignature,
    category: 'finance',
    categoryLabel: 'Compliance & Sign',
    title: 'Compliance & E-Signature',
    description:
      'UK Right to Rent, EPC, Gas Safety tracking and self-hosted e-signatures with zero per-envelope fees.',
    linkLabel: 'Explore Compliance',
    linkPage: 'lettings-compliance',
  },
  {
    icon: PhoneCall,
    category: 'ai',
    categoryLabel: '24/7 AI Engine',
    title: 'AI Receptionist',
    description:
      'Answers calls and WhatsApp 24/7 on your agency number, scores applicants and books real viewings.',
    linkLabel: 'Explore AI Receptionist',
    linkPage: 'ai-receptionist',
  },
  {
    icon: Sparkles,
    category: 'ai',
    categoryLabel: '24/7 AI Engine',
    title: 'Trinity Internal AI',
    description:
      'Plain-English answers across live CRM records and automated branch admin strictly within permissions.',
    linkLabel: 'Explore Trinity AI',
    linkPage: 'trinity-ai',
  },
  {
    icon: Users,
    category: 'finance',
    categoryLabel: 'Finance & Portals',
    title: 'Two-Way Portals & Finance',
    description:
      'Live landlord statements, automated rent matching, 5-step repair threads and HMRC reporting.',
    linkLabel: 'Explore Portals',
    linkPage: 'two-way-portals',
  },
];

const COMMERCIAL_PRINCIPLES: {
  icon: LucideIcon;
  title: string;
  detail: string;
  linkLabel?: string;
  linkPage?: AppPage;
}[] = [
  {
    icon: Users,
    title: 'Zero Per-Seat Taxes',
    detail:
      'Add negotiators, Saturday viewing hosts, property managers and accounts staff across active branches at zero extra seat cost.',
  },
  {
    icon: Layers,
    title: 'Complete OS From Day One',
    detail:
      'Never locked behind artificial tiers. Even single-office agencies run portals, self-hosted e-signatures and mobile workflows.',
  },
  {
    icon: Database,
    title: 'Migration Scoped Upfront',
    detail:
      'Legacy CRM data migration, compliance templates and diary connections are priced transparently in one commercial proposal.',
  },
  {
    icon: BarChart3,
    title: 'Branch-Level Admin Control',
    detail:
      'Directors manage active offices, renewals and live enquiry capacity cleanly inside Propily Admin Billing and',
    linkLabel: 'Market Insights',
    linkPage: 'market-insights',
  },
];

const PRICING_FAQS = [
  {
    question: 'Why does Propily provide tailored quotes instead of a fixed price list?',
    answer:
      'UK estate and letting agencies vary widely in how they operate. A single-branch sales team has completely different operational needs from a multi-branch lettings group managing thousands of tenancies, compliance certificates, and high-volume portal calls. Scoping your quote ensures you never overpay for capabilities you do not run.',
  },
  {
    question: 'Do we pay per user or per negotiator seat?',
    answer:
      'Never. Propily never charges per-seat licences. Unlimited negotiators, weekend viewing staff, property managers, accountants, and branch directors can use their active branch workspace under role-based permissions.',
  },
  {
    question: 'What determines our monthly investment during Workflow Discovery?',
    answer:
      'Four practical inputs shape your proposal: active UK branch count, whether you run sales, lettings or both, the size of your managed landlord portfolio, and expected monthly AI Receptionist and Trinity conversation volume.',
  },
  {
    question: 'Can we start with the CRM first and switch on AI later?',
    answer:
      'Yes. You can deploy the core CRM, portals and self-hosted e-signatures on day one, or activate the 24/7 AI Receptionist and Trinity AI alongside them. Every component runs on the same central record.',
  },
  {
    question: 'Are setup, training, and legacy CRM data migration included in the quote?',
    answer:
      'Yes. We scope your data migration, compliance template installation, calendar integrations, and staff onboarding clearly inside one transparent commercial proposal so there are no surprise launch invoices.',
  },
];

const MOBILE_ORBIT_ICONS: { label: string; icon: LucideIcon; highlight?: boolean }[] = [
  { label: 'Branches', icon: Building2 },
  { label: 'Unlimited Staff', icon: Users, highlight: true },
  { label: 'AI Receptionist', icon: PhoneCall },
  { label: 'E-Sign', icon: FileSignature },
  { label: 'Client Accounting', icon: Landmark },
  { label: 'Reporting', icon: BarChart3 },
  { label: 'Security', icon: ShieldCheck },
];

export default function PricingPage({ onOpenDemo, onNavigatePage }: PricingPageProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [branches, setBranches] = useState(3);
  const [operationMix, setOperationMix] = useState<OperationMix>('Sales & Lettings');
  const [volumeProfile, setVolumeProfile] = useState<VolumeProfile>('High Street');
  const [activeRolloutIdx, setActiveRolloutIdx] = useState(1);
  const [includedFilter, setIncludedFilter] = useState<IncludedCategory>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const visibleSystems =
    includedFilter === 'all'
      ? INCLUDED_SYSTEMS
      : INCLUDED_SYSTEMS.filter((item) => item.category === includedFilter);

  return (
    <>
      {/* Section 1: Centered Orbital Hero (Follows AI Receptionist Hero Design — No Side Mockup) */}
      <section className="relative overflow-hidden bg-white pb-16 pt-14 sm:pb-22 sm:pt-18 lg:pb-24 lg:pt-24">
        <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="relative mx-auto flex min-h-[450px] max-w-[1160px] flex-col items-center justify-center pb-12 pt-6 sm:min-h-[540px] sm:pb-16 lg:min-h-[600px]">
            {/* Desktop Concentric Orbit Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex"
            >
              <div className="h-[530px] w-[530px] rounded-full border border-[#E2EBE6] lg:h-[590px] lg:w-[590px]" />
              <div className="absolute h-[790px] w-[790px] rounded-full border border-[#E6EEEA] lg:h-[860px] lg:w-[860px]" />
              <div className="absolute h-[1060px] w-[1060px] rounded-full border border-[#ECF2EF] lg:h-[1140px] lg:w-[1140px]" />
            </div>

            {/* LEFT-SIDE ORBIT NODES (Desktop md+) — Gently Floating Domain Constellation */}
            <div className="pointer-events-none absolute inset-0 hidden md:block">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, -7, 0], x: [0, 3, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.08 },
                        scale: { duration: 0.55, delay: 0.08 },
                        y: { duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
                        x: { duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
                      }
                }
                className="absolute left-[14%] top-[7%] lg:left-[20%] lg:top-[6%]"
                title="Branch Licensing"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DCE8E1] bg-white text-[#005B3A] shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
              </motion.div>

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
                        y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.1 },
                        x: { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.1 },
                        rotate: { duration: 6.0, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                className="absolute left-[4%] top-[22%] lg:left-[7%] lg:top-[19%]"
                title="24/7 AI Receptionist"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#DCE8E1] bg-white text-[#009760] shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <PhoneCall className="h-6 w-6" aria-hidden="true" />
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, 8, 0], x: [0, 4, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.2 },
                        scale: { duration: 0.55, delay: 0.2 },
                        y: { duration: 4.9, repeat: Infinity, ease: 'easeInOut', delay: 0.7 },
                        x: { duration: 6.1, repeat: Infinity, ease: 'easeInOut', delay: 0.7 },
                      }
                }
                className="absolute left-[13%] top-[36%] lg:left-[17%] lg:top-[33%]"
                title="Self-Hosted E-Signatures"
              >
                <div className="flex h-13 w-13 items-center justify-center rounded-full border border-[#DCE8E1] bg-white text-[#005B3A] shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <FileSignature className="h-6 w-6" aria-hidden="true" />
                </div>
              </motion.div>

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
                className="absolute left-[5%] top-[51%] lg:left-[8%] lg:top-[49%]"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#BFD9CB] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#005B3A] shadow-[0_8px_22px_rgba(0,40,25,0.08)]">
                  <Check className="h-3.5 w-3.5 text-[#009760]" aria-hidden="true" />
                  <span>£0 / negotiator seat</span>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, -7, 0], x: [0, 3, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.32 },
                        scale: { duration: 0.55, delay: 0.32 },
                        y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                        x: { duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                      }
                }
                className="absolute bottom-[18%] left-[14%] lg:bottom-[16%] lg:left-[18%]"
                title="Managed Portfolio Accounting"
              >
                <div className="flex h-13 w-13 items-center justify-center rounded-full border border-[#DCE8E1] bg-white text-[#009760] shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <Landmark className="h-6 w-6" aria-hidden="true" />
                </div>
              </motion.div>
            </div>

            {/* RIGHT-SIDE ORBIT NODES (Desktop md+) */}
            <div className="pointer-events-none absolute inset-0 hidden md:block">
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
                        y: { duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
                        x: { duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
                      }
                }
                className="absolute right-[15%] top-[8%] lg:right-[20%] lg:top-[7%]"
                title="Unlimited Staff Logins"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DCE8E1] bg-white text-[#005B3A] shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
              </motion.div>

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
                className="absolute right-[4%] top-[20%] lg:right-[8%] lg:top-[18%]"
                title="Trinity Internal AI"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#DCE8E1] bg-white text-[#009760] shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <Sparkles className="h-6 w-6" aria-hidden="true" />
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: [0, 9, 0], x: [0, -4, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.55, delay: 0.22 },
                        scale: { duration: 0.55, delay: 0.22 },
                        y: { duration: 4.9, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
                        x: { duration: 6.3, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
                      }
                }
                className="absolute right-[14%] top-[36%] lg:right-[17%] lg:top-[34%]"
                title="UK Market & Reporting"
              >
                <div className="flex h-13 w-13 items-center justify-center rounded-full border border-[#DCE8E1] bg-white text-[#005B3A] shadow-[0_10px_28px_rgba(0,40,25,0.09)]">
                  <BarChart3 className="h-6 w-6" aria-hidden="true" />
                </div>
              </motion.div>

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
                className="hidden lg:block lg:absolute lg:right-[4%] lg:top-[48%]"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8E1] bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-black shadow-[0_8px_22px_rgba(0,40,25,0.07)]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#009760]" aria-hidden="true" />
                  <span>Full OS Included</span>
                </div>
              </motion.div>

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
                        y: { duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 1.2 },
                      }
                }
                className="absolute bottom-[15%] right-[16%] lg:bottom-[14%] lg:right-[20%]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#BFD9CB] bg-[#E8F5EF] text-[#009760] shadow-[0_10px_28px_rgba(0,40,25,0.08)]">
                  <Check className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
                </div>
              </motion.div>
            </div>

            {/* CENTERED HERO COPY & ACTIONS (No Side Mockup) */}
            <div className="relative z-10 mx-auto max-w-[650px] text-center">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="text-sm font-semibold tracking-tight text-[#009760]"
              >
                Tailored UK Agency Commercials
              </motion.p>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT }}
                className="mt-3 text-balance text-[clamp(2.65rem,5.1vw,4.65rem)] leading-[1.04] font-medium tracking-tight text-black"
              >
                Pricing built around{' '}
                <span className="relative z-10 inline-block text-[#009760]">
                  your branches.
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
                className="mx-auto mt-5 max-w-[540px] text-base leading-relaxed text-black/80 sm:text-[17px]"
              >
                We don&apos;t lock agencies into rigid, one-size-fits-all tiers or per-seat software
                taxes. Every Propily proposal is scoped to your active UK branches, sales and
                lettings mix, and enquiry volume.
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
                  className="group inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-[#009760] px-7 text-[15px] font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760] sm:w-auto sm:min-w-[240px]"
                >
                  <span>Book a demo</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href="#scope-builder"
                  className="inline-flex cursor-pointer items-center gap-1.5 py-1.5 text-sm font-semibold text-black transition-colors hover:text-[#009760] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760]"
                >
                  <span>Configure your agency scope</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </motion.div>

              {/* Mobile Compact Orbital Strip (< md where concentric rings hide) */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 md:hidden">
                {MOBILE_ORBIT_ICONS.map((node, idx) => {
                  const Icon = node.icon;
                  return (
                    <motion.div
                      key={node.label}
                      title={node.label}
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
                              delay: idx * 0.16,
                            }
                      }
                      className={`flex h-11 w-11 items-center justify-center rounded-full border shadow-xs ${
                        node.highlight
                          ? 'border-[#BFD9CB] bg-[#E8F5EF] text-[#005B3A]'
                          : 'border-[#DCE8E1] bg-white text-[#009760]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="relative z-10 mx-auto max-w-[780px] text-center">
            <h2 className="text-xl font-medium tracking-tight text-black sm:text-2xl">
              Complete operating system included across every branch.
            </h2>
          </div>
        </div>
      </section>

      {/* Section 2: Off-White Canvas — 4 Propily Gradient-Border Factor Cards + Proof Metrics */}
      <section className="bg-[#EFF4F1] py-16 text-black sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-balance text-3xl font-medium tracking-tight text-black sm:text-[42px] sm:leading-[1.1]">
              What shapes your UK agency quote.
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-black/75 sm:text-lg">
              Because a boutique high-street sales office and a multi-branch lettings group run
              different workflows, your terms follow your real footprint.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING_FACTORS.map((factor, idx) => {
              const Icon = factor.icon;
              return (
                <motion.div
                  key={factor.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                  className="group h-full rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#009760]/80 hover:via-[#9EDAC0] hover:to-[#16C784]/90 hover:shadow-[0_12px_28px_rgba(0,40,25,0.08)]"
                >
                  <article className="flex h-full flex-col justify-between rounded-[2px] bg-white p-7">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-[4px] bg-[#005B3A] text-white">
                          <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#009760] tabular-nums">
                          {factor.number}
                        </span>
                      </div>
                      <h3 className="mt-8 text-lg font-semibold tracking-tight text-black">
                        {factor.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-black/75">
                        {factor.description}
                      </p>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </div>

          {/* 4-Column Quantitative Proof Row */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#D6E2DC] pt-10 lg:grid-cols-4">
            {PROOF_METRICS.map((metric, idx) => (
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

      {/* Section 3: Crisp White — Interactive Scope Builder + Stacked Principle Cards + Dark 5-Step Rollout Timeline */}
      <section id="scope-builder" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-balance text-3xl font-medium tracking-tight text-black sm:text-[42px] sm:leading-[1.1]">
              One bespoke proposal shaped around your branch footprint.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-black/80 sm:text-lg">
              Select your branch count, operation mix and enquiry volume below to scope a clear
              commercial quote during Workflow Discovery.
            </p>
          </motion.div>

          {/* Top Split: Interactive Agency Scope Builder (Left) + 2 Vertical Stack Cards (Right) */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Side: Interactive UK Agency Scope Builder */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="lg:col-span-6"
            >
              <div className="flex h-full flex-col justify-between rounded-[3px] bg-gradient-to-br from-[#020A07] via-[#041D14] to-[#00462D] p-6 text-white shadow-[0_20px_48px_rgba(0,40,25,0.18)] ring-1 ring-[#16C784]/35 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4">
                    <div>
                      <p className="text-base font-semibold text-white sm:text-lg">
                        UK Agency Scope Builder
                      </p>
                      <p className="mt-0.5 text-xs text-[#D8EFE5]/80">
                        Configure your agency footprint for a tailored commercial proposal
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#8FF2BA]">
                      No Per-Seat Fees
                    </span>
                  </div>

                  <div className="mt-6 space-y-5">
                    {/* 1. Operation Focus Selector */}
                    <div>
                      <p className="text-xs font-semibold text-[#8FF2BA]">
                        1. Agency Operation Mix
                      </p>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {OPERATION_MIXES.map((mix) => {
                          const active = operationMix === mix;
                          return (
                            <button
                              key={mix}
                              type="button"
                              onClick={() => setOperationMix(mix)}
                              className={`cursor-pointer rounded-[3px] border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                                active
                                  ? 'border-[#49FCA6] bg-[#005B3A] text-white'
                                  : 'border-white/14 bg-white/5 text-[#D8EFE5] hover:border-[#16C784]/60 hover:bg-white/10'
                              }`}
                            >
                              {mix}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2. Branch Stepper */}
                    <div className="flex items-center justify-between gap-4 rounded-[3px] border border-white/14 bg-white/5 px-4 py-3.5">
                      <div>
                        <p className="text-xs font-semibold text-white sm:text-sm">
                          Active UK Branches
                        </p>
                        <p className="text-[11px] text-[#D8EFE5]/80">
                          Unlimited staff seats &amp; isolated branch ledgers
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          aria-label="Decrease branches"
                          onClick={() => setBranches((b) => Math.max(1, b - 1))}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[3px] border border-white/20 bg-[#051B12] text-white transition-colors hover:border-[#49FCA6] hover:text-[#49FCA6]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center font-mono text-base font-semibold text-[#49FCA6] tabular-nums">
                          {branches}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase branches"
                          onClick={() => setBranches((b) => Math.min(25, b + 1))}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[3px] border border-white/20 bg-[#051B12] text-white transition-colors hover:border-[#49FCA6] hover:text-[#49FCA6]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* 3. Expected AI & Portal Volume */}
                    <div>
                      <p className="text-xs font-semibold text-[#8FF2BA]">
                        3. Expected Enquiry &amp; AI Scale
                      </p>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {VOLUME_PROFILES.map((profile) => {
                          const active = volumeProfile === profile.id;
                          return (
                            <button
                              key={profile.id}
                              type="button"
                              onClick={() => setVolumeProfile(profile.id)}
                              className={`cursor-pointer rounded-[3px] border px-2.5 py-2.5 text-left transition-colors ${
                                active
                                  ? 'border-[#49FCA6] bg-[#005B3A] text-white'
                                  : 'border-white/14 bg-white/5 text-[#D8EFE5] hover:border-[#16C784]/60 hover:bg-white/10'
                              }`}
                            >
                              <p className="text-xs font-semibold">{profile.label}</p>
                              <p className="mt-0.5 text-[10px] text-[#D8EFE5]/75">{profile.note}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Scope Summary Strip */}
                <div className="mt-6 flex flex-col justify-between gap-3 rounded-[3px] bg-gradient-to-r from-[#006640] via-[#009760] to-[#16C784] p-4 text-white sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <p className="truncate font-mono text-xs font-semibold text-white">
                      {branches} {branches === 1 ? 'Branch' : 'Branches'} · {operationMix} ·{' '}
                      {volumeProfile}
                    </p>
                    <p className="mt-0.5 text-[11px] text-white/90">
                      Itemised quote ready after a 40-minute Workflow Discovery
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[3px] bg-white px-4 py-2 text-xs font-semibold text-[#00462D] transition-colors hover:bg-[#EAF3EE]"
                  >
                    <span>Request Quote</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Right Side: Two Cards Stacked Vertically matching AI Receptionist Style */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-6">
              {/* Card 1 */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
                className="flex-1 rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <article className="flex h-full flex-col justify-between rounded-[2px] bg-[#F6F9F7] p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#005B3A] text-white">
                      <Users className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-medium tracking-tight text-black sm:text-2xl">
                        Grow staff without per-seat software taxes
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-black/80 sm:text-[15px]">
                        Traditional CRMs penalise hiring by charging every time you add a negotiator,
                        Saturday viewing host or property manager. Propily licences active branches,
                        giving every person role-based access from day one.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#DCE6E0] pt-4 text-xs font-medium text-[#005B3A]">
                    <span>
                      {branches} Active {branches === 1 ? 'Branch' : 'Branches'} · Unlimited logins
                    </span>
                    <span className="font-mono font-semibold tabular-nums">£0 / extra seat</span>
                  </div>
                </article>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT }}
                className="flex-1 rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <article className="flex h-full flex-col justify-between rounded-[2px] bg-[#F6F9F7] p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#009760] text-white">
                      <PhoneCall className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-medium tracking-tight text-black sm:text-2xl">
                        Elastic AI around peak lettings months
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-black/80 sm:text-[15px]">
                        Summer student turnarounds and spring valuation spikes never hit arbitrary
                        cutoff walls. Your AI Receptionist and Trinity workflows scale cleanly to real
                        enquiry demand with live Admin visibility.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#DCE6E0] pt-4 text-xs font-medium text-[#005B3A]">
                    <span>Profile: {volumeProfile} · Calls, WhatsApp &amp; Trinity</span>
                    <span className="font-mono font-semibold tabular-nums">Calibrated capacity</span>
                  </div>
                </article>
              </motion.div>
            </div>
          </div>

          {/* Bottom Block: Interactive Dark 5-Step Commercial & Rollout Timeline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mt-10 rounded-[6px] bg-gradient-to-br from-[#02120C] via-[#041D14] to-[#072B1D] p-7 text-white shadow-[0_18px_48px_rgba(2,18,12,0.16)] sm:p-10 lg:p-12"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-semibold text-[#8FF2BA]">
                  5 Onboarding Stages · Click any stage
                </p>
                <h3 className="mt-2.5 text-2xl font-medium tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-[1.12]">
                  From Workflow Discovery to live UK rollout
                </h3>
                <p className="mt-2 text-sm text-[#D8EFE5]/85">
                  One clear commercial proposal covering migration, integrations, and branch
                  onboarding with zero hidden setup fees.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:flex-1 lg:justify-end">
                <div className="hidden h-px flex-1 bg-white/15 xl:block" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() =>
                    setActiveRolloutIdx((prev) => (prev + 1) % ROLLOUT_TIMELINE.length)
                  }
                  className="inline-flex h-[42px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:border-[#8FF2BA] hover:text-[#8FF2BA]"
                >
                  Next stage (
                  {String(((activeRolloutIdx + 1) % ROLLOUT_TIMELINE.length) + 1).padStart(2, '0')}
                  /05)
                </button>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex h-[42px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[#009760] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#16C784] hover:text-[#020A07] sm:w-auto"
                >
                  <span>Book Discovery</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ROLLOUT_TIMELINE.map((item, idx) => {
                const isSelected = activeRolloutIdx === idx;
                return (
                  <motion.button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveRolloutIdx(idx)}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT }}
                    className={`flex min-h-[215px] cursor-pointer flex-col justify-between rounded-[4px] border p-6 text-left transition-all duration-200 hover:-translate-y-0.5 ${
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
                          {item.step}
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

      {/* Section 4: Solid Deep Forest Green Showcase — Complete Included Stack & Commercial Oversight */}
      <section className="bg-[#051B12] py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-balance text-3xl font-medium tracking-tight text-white sm:text-[42px] sm:leading-[1.1]">
              Everything included from day one, never gated behind tiers.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#D8EFE5] sm:text-lg">
              One connected operating system across sales, lettings, client accounting, and
              AI workflows.
            </p>
          </motion.div>

          <div className="mt-12 space-y-8">
            {/* Split 1: Included System Stack Interactive Showcase */}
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
                    No Stripped-Back Editions
                  </p>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight text-black sm:text-[32px] sm:leading-[1.14]">
                    Every branch unlocks portals, e-sign, finance &amp; AI together
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-black/80">
                    Whether you run one independent office or twenty regional branches, there are
                    zero feature gates holding back landlord portals, self-hosted e-signatures or
                    compliance logs.
                  </p>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={onOpenDemo}
                      className="group inline-flex h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-[#009760] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#005B3A] sm:w-auto"
                    >
                      <span>Scope Your Proposal</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                {/* Right: Filterable Included Capabilities Workspace Board */}
                <div className="lg:col-span-7">
                  <div className="overflow-hidden rounded-[4px] border border-[#CFE3D8] bg-[#F2F8F5] shadow-[0_14px_34px_rgba(0,40,25,0.08)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE8E1] bg-white px-3.5 py-2.5 sm:px-5 sm:py-3">
                      <div>
                        <p className="text-xs font-semibold text-black sm:text-sm">
                          Included Operating System Stack
                        </p>
                        <p className="text-[10.5px] text-black/60">
                          {branches} {branches === 1 ? 'Branch' : 'Branches'} · Unlimited Seats
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1 rounded-[3px] border border-[#DCE8E1] bg-[#F6F9F7] p-0.5 text-[10.5px] font-medium">
                        {(
                          [
                            { id: 'all', label: 'All (6)' },
                            { id: 'crm', label: 'Core CRM' },
                            { id: 'ai', label: 'AI Suite' },
                            { id: 'finance', label: 'Portals & Finance' },
                          ] as { id: IncludedCategory; label: string }[]
                        ).map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setIncludedFilter(tab.id)}
                            className={`cursor-pointer rounded-[2px] px-2.5 py-1 transition-colors ${
                              includedFilter === tab.id
                                ? 'bg-[#005B3A] font-semibold text-white'
                                : 'text-black/70 hover:text-black'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={includedFilter}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                        className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-2 sm:p-4"
                      >
                        {visibleSystems.map((sys) => {
                          const Icon = sys.icon;
                          return (
                            <div
                              key={sys.title}
                              className="flex flex-col justify-between rounded-[3px] border border-[#DCE8E1] bg-white p-3.5 transition-colors hover:border-[#009760]/60"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-[3px] bg-[#E8F5EF] text-[#005B3A]">
                                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                  </span>
                                  <span className="font-mono text-[10px] font-semibold text-[#009760]">
                                    Included
                                  </span>
                                </div>
                                <h4 className="mt-2.5 text-xs font-semibold text-black sm:text-sm">
                                  {sys.title}
                                </h4>
                                <p className="mt-1 text-[11px] leading-relaxed text-black/70">
                                  {sys.description}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() => onNavigatePage(sys.linkPage)}
                                className="mt-3 inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#005B3A] transition-colors hover:text-[#009760]"
                              >
                                <span>{sys.linkLabel}</span>
                                <ArrowRight className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>
                          );
                        })}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Split 2: Dark Emerald Card — Admin Billing & Proposal Summary */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: 0.05, ease: EASE_OUT }}
              className="rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/50 via-white/15 to-[#16C784]/60 p-[1px]"
            >
              <div className="grid grid-cols-1 items-center gap-8 rounded-[2px] bg-[#062017] p-6 text-white sm:p-10 lg:grid-cols-12 lg:gap-12">
                <div className="order-2 lg:order-1 lg:col-span-7">
                  <div className="overflow-hidden rounded-[4px] border border-white/15 bg-[#04150F] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.3)] sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-3.5">
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Admin Billing &amp; Branch Proposal
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#8FF2BA]">
                          Live summary: {branches} {branches === 1 ? 'Office' : 'Offices'} ·{' '}
                          {operationMix}
                        </p>
                      </div>
                      <span className="rounded-[2px] bg-[#005B3A] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#8FF2BA]">
                        Transparent Terms
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      <div className="rounded-[3px] border border-white/12 bg-white/[0.06] p-3">
                        <p className="text-[10.5px] text-[#D8EFE5]/75">Branches</p>
                        <p className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                          {branches} Active
                        </p>
                      </div>
                      <div className="rounded-[3px] border border-white/12 bg-white/[0.06] p-3">
                        <p className="text-[10.5px] text-[#D8EFE5]/75">User Seats</p>
                        <p className="mt-1 font-mono text-sm font-semibold text-[#49FCA6]">
                          Unlimited
                        </p>
                      </div>
                      <div className="rounded-[3px] border border-white/12 bg-white/[0.06] p-3">
                        <p className="text-[10.5px] text-[#D8EFE5]/75">AI Profile</p>
                        <p className="mt-1 font-mono text-sm font-semibold text-white">
                          {volumeProfile}
                        </p>
                      </div>
                      <div className="rounded-[3px] border border-white/12 bg-white/[0.06] p-3">
                        <p className="text-[10.5px] text-[#D8EFE5]/75">Migration</p>
                        <p className="mt-1 font-mono text-sm font-semibold text-[#8FF2BA]">
                          Upfront
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      {[
                        {
                          item: 'Full CRM, Client Portals & Self-Hosted E-Sign',
                          status: 'Included in branch fee',
                        },
                        {
                          item: 'Legacy CRM Data Import & UK Compliance Templates',
                          status: 'Scoped upfront before launch',
                        },
                        {
                          item: 'AI Receptionist & Trinity Token Capacity Control',
                          status: 'Monitored live in Admin Billing',
                        },
                      ].map((row) => (
                        <div
                          key={row.item}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs"
                        >
                          <div className="flex items-center gap-2 text-white">
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-[#49FCA6]"
                              aria-hidden="true"
                            />
                            <span>{row.item}</span>
                          </div>
                          <span className="font-mono text-[10.5px] text-[#8FF2BA]">
                            {row.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-5">
                  <p className="text-xs font-semibold text-[#8FF2BA]">
                    Built for Directors &amp; Finance
                  </p>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight text-white sm:text-[32px] sm:leading-[1.14]">
                    Predictable commercial terms you control in Admin Billing
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#D8EFE5]">
                    No mid-year per-user bill shock. Directors add branches cleanly, inspect AI
                    enquiry traffic per office, and sign off one clear proposal upfront.
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <button
                      type="button"
                      onClick={onOpenDemo}
                      className="group inline-flex h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-[#009760] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#16C784] hover:text-[#020A07] sm:w-auto"
                    >
                      <span>Request Commercial Quote</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigatePage('finance-accounting')}
                      className="inline-flex h-[44px] w-full cursor-pointer items-center justify-center rounded-[3px] border border-white/25 bg-transparent px-5 text-sm font-semibold text-white transition-colors hover:border-[#8FF2BA] hover:text-[#8FF2BA] sm:w-auto"
                    >
                      Explore Finance &amp; HMRC
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 5: 4 Commercial Principles on Clean Contrast Canvas (Matches Receptionist Section 5) */}
      <section className="bg-[#F6F9F7] py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-balance text-3xl font-medium tracking-tight text-black sm:text-[44px] sm:leading-[1.1]">
              Fair terms aligned to agency growth.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-black/80">
              Your quote reflects active branches, managed stock and real enquiry traffic, never an
              expanding payroll headcount.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMMERCIAL_PRINCIPLES.map((card, index) => {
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
                        {card.linkPage && card.linkLabel ? (
                          <>
                            {card.detail}{' '}
                            <button
                              type="button"
                              onClick={() => onNavigatePage(card.linkPage!)}
                              className="cursor-pointer font-semibold text-[#005B3A] underline decoration-[#009760] underline-offset-4 hover:text-[#009760]"
                            >
                              {card.linkLabel}
                            </button>{' '}
                            reports.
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

      {/* Section 6: FAQ (Matches Receptionist Section 6) */}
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
              How Propily structures commercial terms around UK branches, managed stock, and
              seasonal AI capacity.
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
                <FileCheck2 className="h-12 w-12 text-white" aria-hidden="true" />
                <h3 className="mt-6 text-2xl font-medium tracking-tight text-white sm:text-[26px] sm:leading-[1.2]">
                  Need an exact agency quote?
                </h3>
                <p className="mt-3 max-w-[260px] text-sm leading-relaxed text-white/95">
                  Walk through your branches, legacy CRM data and workflow goals in one 40-minute
                  discovery call.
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
              {PRICING_FAQS.map((item, idx) => {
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

      {/* Section 7: Full-Width Conversion CTA Banner (Matches Receptionist Section 7) */}
      <section className="w-full bg-gradient-to-br from-[#002D1B] via-[#006640] to-[#12B87A] py-20 text-center sm:py-24">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8"
        >
          <h2 className="mx-auto max-w-4xl text-balance text-3xl font-medium tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
            Tell us how your UK branches operate, and we&apos;ll tailor your quote.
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
              onClick={() => onNavigatePage('contact')}
              className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-white/50 bg-transparent px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-150 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              Talk to our team
            </button>
          </div>
        </motion.div>
      </section>
    </>
  );
}
