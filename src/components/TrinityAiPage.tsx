'use client';

import {
  ArrowRight,
  CalendarCheck2,
  FileCheck2,
  FileText,
  Landmark,
  Lock,
  MessageSquare,
  Minus,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { AppPage, FaqItem } from '../data/propilyContent';
import TrinityBranchChatMockup from './TrinityBranchChatMockup';
import TrinityLogo from './TrinityLogo';
import TrinityTeamChatMockup from './TrinityTeamChatMockup';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface TrinityAiPageProps {
  onOpenDemo: () => void;
  onNavigatePage?: (page: AppPage) => void;
}

interface PillarCard {
  icon: LucideIcon;
  title: string;
  description: string;
  metric: string;
}

interface WorkflowStep {
  number: string;
  icon: LucideIcon;
  module: string;
  title: string;
  summary: string;
}

interface GovernanceItem {
  icon: LucideIcon;
  title: string;
  detail: string;
}

const TRINITY_PILLARS: PillarCard[] = [
  {
    icon: Sparkles,
    title: 'Ask anything from your live CRM',
    description:
      'Ask plain-English questions across leads, viewings, tenancies, repairs and rent ledgers. Trinity reads your verified portfolio records instead of guessing.',
    metric: 'Live data across all CRM pages',
  },
  {
    icon: Send,
    title: 'Turn requests into finished admin',
    description:
      'Go beyond passive answers. Draft landlord updates, reassign Saturday viewings, log follow-up tasks and chase missing safety certificates in one click.',
    metric: 'Emails, notes & diary actions',
  },
  {
    icon: Lock,
    title: 'Work strictly inside your guardrails',
    description:
      'Branch access, role permissions and agency approval rules live on the data layer. Negotiators only see and act on records they are cleared to touch.',
    metric: 'Role & branch permissions enforced',
  },
];

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    icon: Users,
    module: 'Leads & Scoring',
    title: 'Ask in plain English on any CRM page',
    summary:
      'Mention a lead score, street name, repair ticket or landlord portfolio from wherever your team is working.',
  },
  {
    number: '02',
    icon: CalendarCheck2,
    module: 'Viewings & Diaries',
    title: 'Sync diaries, calls & matching stock',
    summary:
      'Trinity pulls call transcripts, Google or Outlook branch slots and active properties in one sweep.',
  },
  {
    number: '03',
    icon: Wrench,
    module: '5-Step Repairs & Lettings',
    title: 'Track 5-step repairs & compliance alerts',
    summary:
      'Inspect live maintenance progression, contractor attendance and expiring safety certificates in seconds.',
  },
  {
    number: '04',
    icon: Landmark,
    module: 'Finance & Today Brief',
    title: 'Reconcile rent, deductions & your Today Brief',
    summary:
      'Verify landlord statements, repair deductions and daily team priorities before the branch opens.',
  },
];

const TRINITY_MODULES = [
  'Leads & Scoring',
  'Calls & WhatsApp',
  'Viewings & Diaries',
  'Lettings & Referencing',
  '5-Step Repairs',
  'Finance & Statements',
];

const GOVERNANCE_PILLARS: GovernanceItem[] = [
  {
    icon: Lock,
    title: 'Branch-Scoped Retrieval',
    detail:
      'Branch A staff can never prompt Trinity to reveal Branch B landlords, applicants, or commercial deals.',
  },
  {
    icon: ShieldCheck,
    title: 'Financial Redaction',
    detail:
      'Agency fee margins, payroll records and restricted ledger totals stay hidden from negotiator-tier queries.',
  },
  {
    icon: FileText,
    title: 'Full Action Audit Trail',
    detail:
      'Every viewing reassignment, note, statement check and message drafted via Trinity logs the requesting user.',
  },
  {
    icon: FileCheck2,
    title: 'Learns Your Agency Style',
    detail:
      'Trinity remembers your branch tone, escalation rules and preferred summaries so staff repeat less over time.',
  },
];

const TRINITY_FAQS: FaqItem[] = [
  {
    question: 'What is the difference between the AI Receptionist and Trinity?',
    answer:
      'The 24/7 AI Receptionist handles external enquiries across calls, WhatsApp, and property portals. Trinity sits inside the CRM for your team, answering plain-English questions from live data and completing admin across leads, viewings, lettings, repairs and finance.',
  },
  {
    question: 'Does Trinity respect branch and role permissions?',
    answer:
      'Strictly. Permissions sit on the CRM data layer rather than the prompt. A negotiator in one branch cannot ask Trinity to pull another branch’s contacts, commission margins, or restricted financial ledgers.',
  },
  {
    question: 'Do negotiators need prompt training before using Trinity?',
    answer:
      'No. Staff type ordinary requests directly inside the CRM such as “Who scored 70+ overnight?”, “Check progress on MNT-00214”, or “Brief me on today’s viewings”. Trinity remembers how your team prefers updates over time.',
  },
  {
    question: 'Can Trinity execute real CRM actions or only summarise records?',
    answer:
      'Trinity both summarises multi-year timelines and executes authorised actions inside your guardrails, including drafting client follow-ups, reassigning viewings, creating tasks, and flagging expiring compliance certificates.',
  },
];

const WORKFLOW_SAMPLE_PROMPTS: { prompt: string; result: string; badge: string }[] = [
  {
    prompt: '“Who scored 70+ overnight for 2-bed flats in Islington?”',
    result: '3 qualified applicants surfaced (Tom Ellis 90/100, Mia Chen 86/100, Sophie Patel 94/100) with portal transcripts linked.',
    badge: 'Live Lead Query',
  },
  {
    prompt: '“Find the next free Saturday slot with Alex Morgan for Tom Ellis.”',
    result: 'Sat 10:30 verified free in Outlook & Google Calendar; booking confirmation and property brochure drafted for approval.',
    badge: 'Diary & Stock Sync',
  },
  {
    prompt: '“What is the latest status on #MNT-00214 and Gas Safety checks due?”',
    result: 'Ace Heating booked for 14:40 today on Flat 2 boiler job; 2 expiring CP12 certificates flagged for landlord renewal outreach.',
    badge: 'Repairs & Compliance',
  },
  {
    prompt: '“Prepare my 08:59 Today Brief and check November rent deductions.”',
    result: '£186 boiler repair netted cleanly from £2,300 rent receipt on 12 Oak Lane; landlord statement & morning brief ready.',
    badge: 'Finance & Today Brief',
  },
];

const ROLE_SCOPES = [
  {
    id: 'director',
    label: 'Agency Director',
    access: 'All branches · Full fee ledgers & HMRC export · Staff diary audit',
    note: 'Queries span multi-branch portfolios, commission margins, and client accounting totals.',
  },
  {
    id: 'manager',
    label: 'Branch Manager',
    access: 'Assigned branch only · Diary reassignment · Compliance escalations',
    note: 'Can reassign viewings, review repair quotes, and approve landlord updates within their branch.',
  },
  {
    id: 'negotiator',
    label: 'Negotiator',
    access: 'Own leads & branch viewings · Fee margins & payroll hidden',
    note: 'Drafts follow-ups and books qualified applicants cleanly while restricted ledgers remain blocked.',
  },
] as const;

export default function TrinityAiPage({ onOpenDemo, onNavigatePage }: TrinityAiPageProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(0);
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const markImgError = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  const scrollToWorkflow = () => {
    const el = document.getElementById('trinity-workflow');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#020A07] text-white">
      {/* Section 1: Dark Emerald Glow Hero Featuring Designed Trinity Logo + MacBook Air CRM Mockup */}
      <section className="relative overflow-hidden bg-[#020A07] pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pt-20">
        <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            {/* Designed Trinity Logo Alone (Clean, Enlarged, No Card Wrapper or Text) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: -8 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 1, scale: 1, y: [0, -4, 0] }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.4 }
                  : {
                      opacity: { duration: 0.45, ease: EASE_OUT },
                      scale: { duration: 0.45, ease: EASE_OUT },
                      y: { duration: 4.6, repeat: Infinity, ease: 'easeInOut' },
                    }
              }
            >
              <TrinityLogo className="mx-auto mb-5 h-16 w-20 drop-shadow-[0_12px_32px_rgba(73,252,166,0.28)] sm:h-20 sm:w-24" />
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT }}
              className="text-balance text-[clamp(2.35rem,4.5vw,4.05rem)] font-medium leading-[1.06] tracking-tight text-white"
            >
              Meet <span className="text-[#49FCA6]">Trinity</span>, your AI agent inside Propily.
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT }}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#D8EFE5] sm:text-lg"
            >
              Trinity lives on every page of the CRM like another member of your team. Ask in plain
              English from your live data and it gets work done across leads, viewings, lettings,
              repairs and finance, strictly within the permissions your agency sets.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT }}
              className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <button
                type="button"
                onClick={onOpenDemo}
                className="group inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[3px] border-2 border-[#16C784] bg-[#16C784] px-6 text-[15px] font-semibold text-[#020A07] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#49FCA6] hover:bg-[#49FCA6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49FCA6] sm:w-auto"
              >
                <span>See Trinity in a demo</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={scrollToWorkflow}
                className="inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#7AE8BE]/45 bg-[#051B12]/90 px-6 text-[15px] font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:border-[#49FCA6] hover:text-[#49FCA6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49FCA6] sm:w-auto"
              >
                See live examples
              </button>
            </motion.div>
          </div>

          {/* Centerpiece: MacBook Air Trinity CRM Mockup + Green Background Glow + Half-Bottom Blur & Blend */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.28, ease: EASE_OUT }}
            className="relative mx-auto mt-10 max-w-[1160px] pt-4 sm:mt-14"
          >
            {/* Subtle Radial Architectural Dark Grid Behind Device */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-10 -top-6 bottom-6 bg-[linear-gradient(to_right,rgba(73,252,166,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(73,252,166,0.07)_1px,transparent_1px)] bg-[size:64px_64px]"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 68% 65% at 50% 45%, #000 18%, transparent 78%)',
                maskImage:
                  'radial-gradient(ellipse 68% 65% at 50% 45%, #000 18%, transparent 78%)',
              }}
            />

            {/* Layered Green Rim & Ambient Glow Radiating Behind Laptop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -top-8 bottom-8 bg-[radial-gradient(ellipse_62%_56%_at_50%_42%,rgba(22,199,132,0.48),rgba(0,151,96,0.22)_46%,transparent_76%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[10%] top-[4%] bottom-[26%] rounded-[36px] bg-gradient-to-r from-[#16C784]/40 via-[#49FCA6]/28 to-[#009760]/42 blur-[52px]"
            />

            {/* MacBook Mockup with Bottom-Half Blur & Fade Blend into #020A07 */}
            <div className="relative overflow-hidden">
              {!imgErrors.heroMockup ? (
                <div className="relative">
                  <img
                    src="/assets/aistudio/Macbook-Air-crm.propilyai.com_2ecd21b8.png"
                    alt="Trinity AI inside Propily CRM on MacBook Air showing How can I help you today prompt workspace"
                    referrerPolicy="no-referrer"
                    onError={() => markImgError('heroMockup')}
                    className="relative z-10 block h-auto w-full select-none"
                    style={{
                      WebkitMaskImage:
                        'linear-gradient(to bottom, #000 0%, #000 46%, rgba(0,0,0,0.72) 64%, rgba(0,0,0,0.18) 84%, transparent 98%)',
                      maskImage:
                        'linear-gradient(to bottom, #000 0%, #000 46%, rgba(0,0,0,0.72) 64%, rgba(0,0,0,0.18) 84%, transparent 98%)',
                    }}
                  />

                  {/* Progressive Bottom-Half Blur Layer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[56%] backdrop-blur-[7px]"
                    style={{
                      WebkitMaskImage:
                        'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 45%, #000 88%)',
                      maskImage:
                        'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 45%, #000 88%)',
                    }}
                  />

                  {/* Deep Obsidian Bottom Melt Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[54%] bg-gradient-to-t from-[#020A07] via-[#020A07]/75 to-transparent"
                  />
                </div>
              ) : (
                <div className="flex min-h-[360px] flex-col items-center justify-center rounded-[3px] border border-[#16C784]/35 bg-[#062017] p-8 text-center">
                  <TrinityLogo className="mb-3 h-14 w-16" />
                  <p className="text-sm font-semibold text-white">
                    Propily Live CRM &amp; Trinity Agent Workspace
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Connected CRM Pages Strip (Clean Typographic List, Zero Pills) */}
          <div className="relative z-40 -mt-4 border-t border-white/12 pt-7">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-[#D8EFE5]/80">
              {TRINITY_MODULES.map((mod) => (
                <span key={mod} className="whitespace-nowrap">
                  {mod}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 3-Column Dark Feature Row (Matching Reference Middle Cards + Homepage Gradient Borders) */}
      <section className="border-t border-white/10 bg-[#05130E] py-16 sm:py-22">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-balance text-3xl font-medium tracking-tight text-white sm:text-[42px] sm:leading-[1.1]">
              Never lose hours digging through tabs for one answer.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D8EFE5] sm:text-lg">
              Every negotiator and property manager works from the same live context without leaving
              their screen.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TRINITY_PILLARS.map((card, index) => {
              const Icon = card.icon;
              const isLead = index === 0;

              if (isLead) {
                return (
                  <motion.article
                    key={card.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.08, ease: EASE_OUT }}
                    className="flex h-full flex-col justify-between rounded-[3px] bg-gradient-to-br from-[#00462D] via-[#005E3C] to-[#009760] p-7 shadow-[0_18px_40px_rgba(0,91,58,0.28)] transition-transform duration-200 hover:-translate-y-0.5 sm:p-8"
                  >
                    <div>
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-[3px] border border-white/30 bg-white/10 text-white">
                        <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <h3 className="mt-6 text-xl font-medium tracking-tight text-white sm:text-2xl">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/95 sm:text-[15px]">
                        {card.description}
                      </p>
                    </div>
                    <p className="mt-6 border-t border-white/20 pt-4 text-xs font-semibold text-[#D8EFE5]">
                      {card.metric}
                    </p>
                  </motion.article>
                );
              }

              return (
                <motion.div
                  key={card.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08, ease: EASE_OUT }}
                  className="h-full rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/45 via-white/15 to-[#16C784]/55 p-[1px] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <article className="flex h-full flex-col justify-between rounded-[2px] bg-[#062017] p-7 sm:p-8">
                    <div>
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-[3px] border border-[#16C784]/45 bg-[#092C20] text-[#49FCA6]">
                        <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <h3 className="mt-6 text-xl font-medium tracking-tight text-white sm:text-2xl">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#D8EFE5] sm:text-[15px]">
                        {card.description}
                      </p>
                    </div>
                    <p className="mt-6 border-t border-white/12 pt-4 text-xs font-semibold text-[#8FF2BA]">
                      {card.metric}
                    </p>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Merged Ask Trinity Showcase + 4-Column Divided Top-Icon Row */}
      <section
        id="trinity-workflow"
        className="border-t border-white/10 bg-[#020A07] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="text-balance text-3xl font-medium tracking-tight text-white sm:text-[42px] sm:leading-[1.1]">
              Ask Trinity across viewings, enquiries, follow-ups and leads.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D8EFE5] sm:text-lg">
              One assistant listening across every stage of your CRM, turning plain-English prompts
              into scheduled viewings, enquiry summaries and client updates.
            </p>
          </motion.div>

          {/* Centered 80% Width Artwork Without Border, Soft Vignette Blur & Blend Into #020A07 */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="relative mx-auto mt-10 w-full sm:w-[90%] lg:mt-12 lg:w-[80%]"
          >
            {!imgErrors.sceneShowcase ? (
              <div className="relative overflow-hidden">
                <img
                  src="/assets/aistudio/Neon_AI_Assistant_CRM_Hero_Scene_d2d7c364.png"
                  alt="Trinity AI assistant answering live Property CRM, Enquiries, Follow-ups and Leads prompts"
                  referrerPolicy="no-referrer"
                  onError={() => markImgError('sceneShowcase')}
                  className="block aspect-[3/2] w-full object-cover object-center select-none"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 76% 74% at 50% 50%, #000 36%, rgba(0,0,0,0.78) 60%, rgba(0,0,0,0.22) 82%, transparent 98%)',
                    maskImage:
                      'radial-gradient(ellipse 76% 74% at 50% 50%, #000 36%, rgba(0,0,0,0.78) 60%, rgba(0,0,0,0.22) 82%, transparent 98%)',
                  }}
                />
                {/* Optical Perimeter Blur Ring Like a Vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 backdrop-blur-[14px]"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 68% 66% at 50% 50%, transparent 40%, rgba(0,0,0,0.58) 68%, #000 94%)',
                    maskImage:
                      'radial-gradient(ellipse 68% 66% at 50% 50%, transparent 40%, rgba(0,0,0,0.58) 68%, #000 94%)',
                  }}
                />
                {/* Deep Vignette Color Feather Matching #020A07 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_76%_at_50%_50%,transparent_40%,rgba(2,10,7,0.48)_68%,rgba(2,10,7,0.92)_86%,#020A07_98%)]"
                />
                {/* Top & Bottom Edge Feathers */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#020A07] via-[#020A07]/60 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#020A07] via-[#020A07]/65 to-transparent"
                />
              </div>
            ) : (
              <div className="flex aspect-[3/2] flex-col items-center justify-center bg-[#062017] p-8 text-center">
                <TrinityLogo className="mb-3 h-14 w-16" />
                <p className="text-sm font-semibold text-white">
                  Ask Trinity across Property CRM, Enquiries, Follow-ups and Leads
                </p>
              </div>
            )}
          </motion.div>

          {/* Interactive Live Prompt Preview Bar Paired With Clickable Workflow Steps */}
          <div className="mx-auto mt-6 max-w-4xl rounded-[3px] border border-[#16C784]/35 bg-[#061C14] p-4 sm:p-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeWorkflowIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-5"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wide text-[#49FCA6] uppercase">
                    {WORKFLOW_SAMPLE_PROMPTS[activeWorkflowIdx].badge}
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {WORKFLOW_SAMPLE_PROMPTS[activeWorkflowIdx].prompt}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#D8EFE5]/85">
                    {WORKFLOW_SAMPLE_PROMPTS[activeWorkflowIdx].result}
                  </p>
                </div>
                <span className="shrink-0 self-start rounded-[3px] border border-[#16C784]/40 bg-[#0A2E21] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#8FF2BA] sm:self-center">
                  Step {WORKFLOW_STEPS[activeWorkflowIdx].number}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* All 4 Workflow Items in One Row (Clickable to Inspect Live Prompt Output) */}
          <div className="mt-8 grid grid-cols-1 divide-y divide-white/12 sm:grid-cols-2 sm:gap-6 sm:divide-y-0 sm:pt-4 lg:mt-10 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/12 lg:pt-2">
            {WORKFLOW_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeWorkflowIdx === idx;
              return (
                <motion.button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveWorkflowIdx(idx)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE_OUT }}
                  className={`cursor-pointer rounded-[3px] py-6 text-left transition-colors sm:p-4 lg:px-7 ${
                    isActive
                      ? 'bg-[#07241A]'
                      : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <Icon
                    className={`h-8 w-8 transition-colors ${isActive ? 'text-[#49FCA6]' : 'text-[#8FF2BA]/75'}`}
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                  <p className="mt-5 text-xs font-semibold text-[#8FF2BA] tabular-nums">
                    {step.number}. {step.module}
                  </p>
                  <h3 className="mt-1.5 text-lg font-medium text-white">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#D8EFE5]/85 sm:text-sm">
                    {step.summary}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Real Software & Agency Photography Showcase (Solid Deep Forest #051B12) */}
      <section className="border-t border-white/10 bg-[#051B12] py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-balance text-3xl font-medium tracking-tight text-white sm:text-[42px] sm:leading-[1.1]">
              Grounded in real Propily records, across every device.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D8EFE5] sm:text-lg">
              Whether a director reviews analytics at 08:59 or a negotiator answers a landlord call
              on the move, Trinity shares the same live database.
            </p>
          </motion.div>

          <div className="mt-12 space-y-8">
            {/* Split 1: Real Analytics & Portfolio Screenshot */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/50 via-white/15 to-[#16C784]/60 p-[1px]"
            >
              <div className="grid grid-cols-1 items-center gap-8 rounded-[2px] bg-[#062017] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col justify-center lg:col-span-5">
                  <p className="text-xs font-semibold text-[#8FF2BA]">
                    Live Pipeline &amp; Portfolio Reporting
                  </p>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight text-white sm:text-[32px] sm:leading-[1.14]">
                    Every branch figure checked and explained in seconds
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#D8EFE5]">
                    Ask Trinity to surface stalled lets, compare viewing-to-offer conversion across
                    branches, or reconcile collected November rent before a landlord review call.
                  </p>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => {
                        if (onNavigatePage) {
                          onNavigatePage('market-insights');
                        } else {
                          onOpenDemo();
                        }
                      }}
                      className="group inline-flex h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-[#16C784] px-5 text-sm font-semibold text-[#020A07] transition-colors hover:bg-[#49FCA6] sm:w-auto"
                    >
                      <span>Explore Reporting &amp; Insights</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <TrinityBranchChatMockup />
                </div>
              </div>
            </motion.div>

            {/* Split 2: Real Estate Agency Workspace Photography */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT }}
              className="rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/50 via-white/15 to-[#16C784]/60 p-[1px]"
            >
              <div className="grid grid-cols-1 items-center gap-8 rounded-[2px] bg-[#04150F] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
                <div className="order-2 lg:order-1 lg:col-span-7">
                  <TrinityTeamChatMockup />
                </div>

                <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-5">
                  <p className="text-xs font-semibold text-[#8FF2BA]">
                    Zero Prompt Training Required
                  </p>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight text-white sm:text-[32px] sm:leading-[1.14]">
                    Built for branch teams, from negotiator to director
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#D8EFE5]">
                    New starters ask questions on day one without memorising complex CRM filters.
                    Meanwhile, branch managers keep full oversight over diary allocations, renewals
                    and 24/7 AI Receptionist handoffs.
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <button
                      type="button"
                      onClick={() => {
                        if (onNavigatePage) {
                          onNavigatePage('ai-receptionist');
                        } else {
                          onOpenDemo();
                        }
                      }}
                      className="group inline-flex h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-[#009760] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#16C784] hover:text-[#020A07] sm:w-auto"
                    >
                      <span>Pair with 24/7 AI Receptionist</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 5: Data-Layer Permissions & Governance (Solid Obsidian Grid) */}
      <section className="border-t border-white/10 bg-[#020A07] py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-balance text-3xl font-medium tracking-tight text-white sm:text-[42px] sm:leading-[1.1]">
              Permissions live on the data, not the prompt.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D8EFE5] sm:text-lg">
              Trinity enforces your agency’s branch boundaries and role hierarchy across every query
              and autonomous CRM action.
            </p>
          </motion.div>

          {/* Interactive Role Permission Guardrail Simulator */}
          <div className="mx-auto mt-8 max-w-3xl rounded-[3px] border border-[#16C784]/35 bg-[#061C14] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <span className="text-xs font-semibold text-[#8FF2BA]">
                Inspect active data scope by role
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ROLE_SCOPES.map((role, idx) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setActiveRoleIdx(idx)}
                    className={`cursor-pointer rounded-[3px] px-3 py-1.5 text-xs font-semibold transition-colors ${
                      activeRoleIdx === idx
                        ? 'bg-[#16C784] text-[#020A07]'
                        : 'border border-white/15 bg-[#04150F] text-[#D8EFE5] hover:border-[#49FCA6]/60'
                    }`}
                  >
                    {role.label}
                  </button>
                ))}
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={ROLE_SCOPES[activeRoleIdx].id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="pt-3"
              >
                <p className="font-mono text-xs font-semibold text-white">
                  {ROLE_SCOPES[activeRoleIdx].access}
                </p>
                <p className="mt-1 text-xs text-[#D8EFE5]/80">
                  {ROLE_SCOPES[activeRoleIdx].note}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GOVERNANCE_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              const isLead = index === 0;
              return (
                <motion.div
                  key={pillar.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06, ease: EASE_OUT }}
                  className={
                    isLead
                      ? 'h-full transition-transform duration-200 hover:-translate-y-0.5'
                      : 'h-full rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/45 via-white/15 to-[#16C784]/55 p-[1px] transition-transform duration-200 hover:-translate-y-0.5'
                  }
                >
                  <article
                    className={`flex h-full flex-col justify-between p-7 ${
                      isLead
                        ? 'rounded-[3px] bg-gradient-to-br from-[#00462D] via-[#005E3C] to-[#009760] text-white shadow-[0_14px_32px_rgba(0,91,58,0.22)]'
                        : 'rounded-[2px] bg-[#062017] text-white'
                    }`}
                  >
                    <div>
                      <Icon
                        className={`h-7 w-7 ${isLead ? 'text-white' : 'text-[#8FF2BA]'}`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <h3 className="mt-6 text-lg font-medium text-white">{pillar.title}</h3>
                      <p
                        className={`mt-2.5 text-xs leading-relaxed sm:text-sm ${
                          isLead ? 'text-white/95' : 'text-[#D8EFE5]'
                        }`}
                      >
                        {pillar.detail}
                      </p>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Dark-Mode FAQ */}
      <section className="border-t border-white/10 bg-[#05130E] py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-[42px] sm:leading-[1.1]">
              Frequently asked questions.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#D8EFE5] sm:text-base">
              How Trinity works inside your branches, protects permissions, and supports staff day
              to day.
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
              <div className="flex h-full flex-col items-center justify-center rounded-[3px] bg-gradient-to-br from-[#00462D] via-[#006B44] to-[#16C784] p-8 text-center text-white sm:p-10">
                <TrinityLogo className="h-16 w-20 drop-shadow-[0_10px_22px_rgba(0,0,0,0.22)]" />

                <h3 className="mt-6 text-2xl font-medium tracking-tight text-white sm:text-[26px] sm:leading-[1.2]">
                  See Trinity on your data.
                </h3>
                <p className="mt-3 max-w-[260px] text-sm leading-relaxed text-white/95">
                  Our UK team will walk your directors and branch managers through live Trinity
                  prompts tailored to your workflow.
                </p>

                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="mt-7 w-full cursor-pointer rounded-[3px] bg-white px-6 py-3 text-sm font-semibold text-[#005B3A] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F6F9F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:max-w-[240px]"
                >
                  Book a Live Demo
                </button>
              </div>
            </motion.div>

            <div className="space-y-3.5 lg:col-span-8">
              {TRINITY_FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <motion.div
                    key={item.question}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT }}
                    className={`rounded-[3px] border px-6 transition-colors duration-150 ${
                      isOpen
                        ? 'border-[#16C784]/65 bg-[#072218] py-5'
                        : 'border-white/12 bg-[#061811] py-4.5 hover:border-[#16C784]/40'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#49FCA6]"
                    >
                      <span className="text-sm font-medium text-white sm:text-base">
                        {item.question}
                      </span>
                      <span className="shrink-0 text-[#8FF2BA]">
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
                          <p className="mt-2.5 pr-8 text-sm leading-relaxed text-[#D8EFE5]">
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

      {/* Section 7: Full-Width Bottom Conversion Banner (Full-Width Mobile CTAs) */}
      <section className="w-full bg-gradient-to-br from-[#002D1B] via-[#006640] to-[#12B87A] py-20 text-center sm:py-24">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8"
        >
          <h2 className="mx-auto max-w-4xl text-balance text-3xl font-medium tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
            Give every negotiator and manager an AI agent that gets admin done.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/95 sm:text-lg">
            Ask in plain English across your live CRM, enforce branch guardrails automatically and
            turn questions into completed work.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onOpenDemo}
              className="group inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-white px-7 py-3.5 text-[15px] font-semibold text-[#005B3A] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F6F9F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              <span>See Trinity in a demo</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => {
                if (onNavigatePage) {
                  onNavigatePage('ai-receptionist');
                } else {
                  onOpenDemo();
                }
              }}
              className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[3px] border-2 border-white/50 bg-transparent px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-150 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Explore 24/7 AI Receptionist</span>
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
