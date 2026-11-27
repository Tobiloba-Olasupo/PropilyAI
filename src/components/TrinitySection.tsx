'use client';

import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarCheck,
  CalendarPlus,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileSpreadsheet,
  Landmark,
  Mail,
  MapPin,
  MessageSquare,
  PhoneCall,
  Receipt,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useId, useState } from 'react';
import type { AppPage } from '../data/propilyContent';
import TrinityLogo from './TrinityLogo';

const SECTION_EASE = [0.22, 1, 0.36, 1] as const;

interface TrinitySectionProps {
  onNavigatePage?: (page: AppPage) => void;
  onOpenDemo?: () => void;
}

interface FlowNode {
  id: string;
  label: string;
  icon: LucideIcon;
  badges: LucideIcon[];
  prompt: string;
  outcome: string;
}

const LEFT_NODES: FlowNode[] = [
  {
    id: 'crm-leads',
    label: 'Leads & Scoring',
    icon: Users,
    badges: [Target, BarChart3],
    prompt: '“Following up today’s leads - who scored 70+ overnight?”',
    outcome: 'Surfaces Tom Ellis (90), Mia Chen (88) and Amara Obi (72) ready for action.',
  },
  {
    id: 'conversations',
    label: 'Calls & WhatsApp',
    icon: MessageSquare,
    badges: [PhoneCall, Mail],
    prompt: '“Summarise last night’s call with Tom Ellis on Rectory Grove.”',
    outcome: 'Pulls transcript, £3,000 pcm budget and consent notes straight from the CRM.',
  },
  {
    id: 'compliance',
    label: 'Lettings & Referencing',
    icon: Building2,
    badges: [ShieldCheck, FileCheck2],
    prompt: '“Which tenancies need Right to Rent or safety certificate renewals?”',
    outcome: 'Flags expiring certificates 30 days early and checks referencing evidence.',
  },
  {
    id: 'diaries',
    label: 'Viewings & Diaries',
    icon: CalendarCheck,
    badges: [Clock, MapPin],
    prompt: '“Confirm Saturday’s 10:30 viewing at Rectory Grove with Alex Morgan.”',
    outcome: 'Updates branch calendar slots and dispatches WhatsApp confirmations.',
  },
  {
    id: 'ledgers',
    label: 'Finance & Statements',
    icon: Landmark,
    badges: [Receipt, FileSpreadsheet],
    prompt: '“Check November rent matching and repair deductions across my portfolio.”',
    outcome: 'Confirms £2,975 collected, £186 boiler repair netted, and £2,789 payout queued.',
  },
];

const RIGHT_NODES: FlowNode[] = [
  {
    id: 'qualify',
    label: 'Ask Anything (Live Data)',
    icon: Sparkles,
    badges: [Target, CheckCircle2],
    prompt: '“Which Islington applicants match our new 2-bed flat on Rectory Grove?”',
    outcome: 'Answers directly from your live CRM records in plain English.',
  },
  {
    id: 'updates',
    label: 'Gets Work Done',
    icon: Send,
    badges: [Mail, MessageSquare],
    prompt: '“Draft a follow-up update to Sofia Marin after today’s 12:00 viewing.”',
    outcome: 'Turns a request into finished work (emails, tasks and notes) in one step.',
  },
  {
    id: 'repairs',
    label: '5-Step Repairs',
    icon: Wrench,
    badges: [ShieldAlert, FileCheck2],
    prompt: '“Check progress on MNT-00214 at Flat 2, 14 Park Lane.”',
    outcome: 'Shows Ace Heating fixed the boiler at 14:40 and linked £186 to Sarah’s statement.',
  },
  {
    id: 'book-viewings',
    label: 'Inside Your Guardrails',
    icon: CalendarPlus,
    badges: [UserCheck, Clock],
    prompt: '“Reassign Friday’s Bow Road viewing within Islington branch permissions.”',
    outcome: 'Works strictly within the permissions, branches and rules your agency sets.',
  },
  {
    id: 'reports',
    label: 'Today Brief & Analytics',
    icon: BarChart3,
    badges: [FileSpreadsheet, CheckCircle2],
    prompt: '“Brief me on leads to reply to, today’s viewings and open repairs.”',
    outcome: 'Compiles your daily brief across desktop, tablet and mobile in seconds.',
  },
];

// Card centers inside the 336px tall SVG coordinate space (5 cards x 56px + 4 gaps x 14px = 336px)
const ROW_Y = [28, 98, 168, 238, 308];

const LEFT_PATHS = ROW_Y.map(
  (y) => `M 0 ${y} C 92 ${y}, 92 168, 162 168`,
);
const RIGHT_PATHS = ROW_Y.map(
  (y) => `M 258 168 C 328 168, 328 ${y}, 420 ${y}`,
);

const MOBILE_COL_X = [44, 112, 180, 248, 316];
const MOBILE_TOP_PATHS = MOBILE_COL_X.map(
  (x) => `M ${x} 0 C ${x} 28, 180 26, 180 54`,
);
const MOBILE_BOTTOM_PATHS = MOBILE_COL_X.map(
  (x) => `M 180 0 C 180 28, ${x} 26, ${x} 54`,
);

export default function TrinitySection({ onNavigatePage, onOpenDemo }: TrinitySectionProps) {
  const uid = useId().replace(/:/g, '');
  const desktopDotGlowId = `trinity-desktop-dot-${uid}`;
  const mobileTopDotGlowId = `trinity-mobile-top-dot-${uid}`;
  const mobileBottomDotGlowId = `trinity-mobile-bottom-dot-${uid}`;
  const [activeIdx, setActiveIdx] = useState<number>(2);
  const [activeSide, setActiveSide] = useState<'left' | 'right'>('left');

  const activeNode = activeSide === 'left' ? LEFT_NODES[activeIdx] : RIGHT_NODES[activeIdx];

  return (
    <section
      id="trinity"
      className="relative overflow-hidden bg-[#020A07] py-18 text-white sm:py-24"
    >
      {/* Subtle Emerald Ambient Backdrop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[54%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#009760]/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header Matching Screenshot Hierarchy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: SECTION_EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-[46px] sm:leading-[1.08]">
            Meet Trinity, your AI agent inside Propily.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#D8EFE5] sm:text-base">
            Trinity lives on every page of the CRM like another member of your team. Ask in plain
            English from your live data and it gets the work done across leads, viewings, lettings,
            repairs and finance, strictly within the permissions and rules your agency sets.
          </p>
        </motion.div>

        {/* Desktop 3-Column Connected Hub Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.95, delay: 0.12, ease: SECTION_EASE }}
          className="mt-12 lg:mt-14"
        >
          {/* Desktop Diagram */}
          <div className="hidden lg:block">
            <div className="mb-3 grid grid-cols-[minmax(0,1fr)_360px_minmax(0,1fr)] items-center xl:grid-cols-[minmax(0,1fr)_420px_minmax(0,1fr)]">
              <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#8FF2BA]/80 uppercase">
                Records &amp; Requests Across All Pages
              </span>
              <span className="text-center font-mono text-[11px] font-semibold tracking-[0.12em] text-white/45 uppercase">
                Trinity AI Engine
              </span>
              <span className="text-right font-mono text-[11px] font-semibold tracking-[0.12em] text-[#8FF2BA]/80 uppercase">
                Autonomous CRM Actions
              </span>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_360px_minmax(0,1fr)] items-center xl:grid-cols-[minmax(0,1fr)_420px_minmax(0,1fr)]">
              {/* Left 5 Cards */}
              <div className="space-y-[14px]">
                {LEFT_NODES.map((node, idx) => {
                  const Icon = node.icon;
                  const isActive = activeSide === 'left' && activeIdx === idx;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => {
                        setActiveSide('left');
                        setActiveIdx(idx);
                      }}
                      onClick={() => {
                        setActiveSide('left');
                        setActiveIdx(idx);
                      }}
                      className={`group flex h-[56px] w-full items-center justify-between gap-3 rounded-[4px] border px-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16C784] ${
                        isActive
                          ? 'border-[#16C784]/80 bg-[#0A261B] shadow-[0_0_24px_rgba(22,199,132,0.16)]'
                          : 'border-white/12 bg-[#07150F] hover:border-[#16C784]/50 hover:bg-[#091D15]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon
                          className={`h-4 w-4 shrink-0 transition-colors ${
                            isActive ? 'text-[#49FCA6]' : 'text-[#8FF2BA]/70 group-hover:text-[#49FCA6]'
                          }`}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span className="truncate text-[14px] font-medium text-white">
                          {node.label}
                        </span>
                      </span>

                      <span className="flex shrink-0 items-center gap-1.5">
                        {node.badges.map((BadgeIcon, bIdx) => (
                          <span
                            key={bIdx}
                            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border ${
                              isActive
                                ? 'border-[#16C784]/55 bg-[#0F3526] text-[#8FF2BA]'
                                : 'border-white/12 bg-white/[0.06] text-white/75'
                            }`}
                          >
                            <BadgeIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                          </span>
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Center Curved Flow Lines + Trinity Logo Hub */}
              <div className="relative h-[336px] w-full">
                <svg
                  viewBox="0 0 420 336"
                  fill="none"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <filter id={desktopDotGlowId} x="-100%" y="-100%" width="300%" height="300%">
                      <feGaussianBlur stdDeviation="2.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Left Converging Curves */}
                  {LEFT_PATHS.map((d, idx) => {
                    const isHighlighted = activeSide === 'left' && activeIdx === idx;
                    return (
                      <g key={`left-path-${idx}`}>
                        <path
                          d={d}
                          stroke={isHighlighted ? '#16C784' : 'rgba(255,255,255,0.14)'}
                          strokeWidth={isHighlighted ? 1.8 : 1.15}
                          className="transition-all duration-300"
                        />
                        <circle
                          cx="2"
                          cy={ROW_Y[idx]}
                          r="2.4"
                          fill={isHighlighted ? '#49FCA6' : 'rgba(255,255,255,0.28)'}
                        />
                        <circle
                          r={isHighlighted ? '3.3' : '2.4'}
                          fill="#49FCA6"
                          opacity={isHighlighted ? 1 : 0.65}
                          filter={`url(#${desktopDotGlowId})`}
                        >
                          <animateMotion
                            dur={`${(3.1 + idx * 0.35).toFixed(2)}s`}
                            repeatCount="indefinite"
                            begin={`${(idx * 0.4).toFixed(2)}s`}
                            path={d}
                          />
                        </circle>
                      </g>
                    );
                  })}

                  {/* Right Diverging Curves */}
                  {RIGHT_PATHS.map((d, idx) => {
                    const isHighlighted = activeSide === 'right' && activeIdx === idx;
                    return (
                      <g key={`right-path-${idx}`}>
                        <path
                          d={d}
                          stroke={isHighlighted ? '#16C784' : 'rgba(255,255,255,0.14)'}
                          strokeWidth={isHighlighted ? 1.8 : 1.15}
                          className="transition-all duration-300"
                        />
                        <circle
                          cx="418"
                          cy={ROW_Y[idx]}
                          r="2.4"
                          fill={isHighlighted ? '#49FCA6' : 'rgba(255,255,255,0.28)'}
                        />
                        <circle
                          r={isHighlighted ? '3.3' : '2.4'}
                          fill="#49FCA6"
                          opacity={isHighlighted ? 1 : 0.65}
                          filter={`url(#${desktopDotGlowId})`}
                        >
                          <animateMotion
                            dur={`${(3.2 + idx * 0.32).toFixed(2)}s`}
                            repeatCount="indefinite"
                            begin={`${(0.6 + idx * 0.38).toFixed(2)}s`}
                            path={d}
                          />
                        </circle>
                      </g>
                    );
                  })}
                </svg>

                {/* Center Trinity Logo Box */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative flex h-[98px] w-[98px] items-center justify-center rounded-[14px] border border-[#16C784]/85 bg-[#062419] shadow-[0_0_48px_rgba(22,199,132,0.34),inset_0_0_20px_rgba(73,252,166,0.12)]">
                    {/* Left & Right Connection Terminals */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-[#020A07] bg-[#49FCA6]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -right-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-[#020A07] bg-[#49FCA6]"
                    />
                    <TrinityLogo className="h-[66px] w-[78px]" />
                  </div>
                </div>
              </div>

              {/* Right 5 Cards */}
              <div className="space-y-[14px]">
                {RIGHT_NODES.map((node, idx) => {
                  const Icon = node.icon;
                  const isActive = activeSide === 'right' && activeIdx === idx;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => {
                        setActiveSide('right');
                        setActiveIdx(idx);
                      }}
                      onClick={() => {
                        setActiveSide('right');
                        setActiveIdx(idx);
                      }}
                      className={`group flex h-[56px] w-full items-center justify-between gap-3 rounded-[4px] border px-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16C784] ${
                        isActive
                          ? 'border-[#16C784]/80 bg-[#0A261B] shadow-[0_0_24px_rgba(22,199,132,0.16)]'
                          : 'border-white/12 bg-[#07150F] hover:border-[#16C784]/50 hover:bg-[#091D15]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon
                          className={`h-4 w-4 shrink-0 transition-colors ${
                            isActive ? 'text-[#49FCA6]' : 'text-[#8FF2BA]/70 group-hover:text-[#49FCA6]'
                          }`}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span className="truncate text-[14px] font-medium text-white">
                          {node.label}
                        </span>
                      </span>

                      <span className="flex shrink-0 items-center gap-1.5">
                        {node.badges.map((BadgeIcon, bIdx) => (
                          <span
                            key={bIdx}
                            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border ${
                              isActive
                                ? 'border-[#16C784]/55 bg-[#0F3526] text-[#8FF2BA]'
                                : 'border-white/12 bg-white/[0.06] text-white/75'
                            }`}
                          >
                            <BadgeIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                          </span>
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile & Portrait Tablet Vertical Connected Flow Layout */}
          <div className="space-y-0 lg:hidden">
            <div>
              <p className="mb-3 text-center font-mono text-[11px] font-semibold tracking-[0.12em] text-[#8FF2BA]/85 uppercase sm:text-left">
                Records &amp; Requests Across All Pages
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {LEFT_NODES.map((node, idx) => {
                  const Icon = node.icon;
                  const isActive = activeSide === 'left' && activeIdx === idx;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        setActiveSide('left');
                        setActiveIdx(idx);
                      }}
                      className={`flex items-center justify-between gap-2 rounded-[4px] border px-4 py-3 text-left transition-colors ${
                        isActive
                          ? 'border-[#16C784]/80 bg-[#0A261B] shadow-[0_0_20px_rgba(22,199,132,0.14)]'
                          : 'border-white/12 bg-[#07150F] hover:border-[#16C784]/45'
                      } ${idx === LEFT_NODES.length - 1 ? 'sm:col-span-2 sm:mx-auto sm:w-1/2' : ''}`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#49FCA6]' : 'text-[#8FF2BA]/75'}`}
                          aria-hidden="true"
                        />
                        <span className="truncate text-sm font-medium text-white">{node.label}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        {node.badges.map((BadgeIcon, bIdx) => (
                          <span
                            key={bIdx}
                            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border ${
                              isActive
                                ? 'border-[#16C784]/55 bg-[#0F3526] text-[#8FF2BA]'
                                : 'border-white/12 bg-white/[0.06] text-white/75'
                            }`}
                          >
                            <BadgeIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                          </span>
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Centered Mobile & Portrait Tablet Curved Connectors + Trinity Logo Hub */}
            <div className="flex flex-col items-center">
              <div className="h-12 w-full max-w-[420px] sm:h-14">
                <svg
                  viewBox="0 0 360 54"
                  fill="none"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <filter id={mobileTopDotGlowId} x="-100%" y="-100%" width="300%" height="300%">
                      <feGaussianBlur stdDeviation="2" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  {MOBILE_TOP_PATHS.map((d, idx) => {
                    const isHighlighted = activeSide === 'left' && activeIdx === idx;
                    return (
                      <g key={`m-top-${idx}`}>
                        <path
                          d={d}
                          stroke={isHighlighted ? '#16C784' : 'rgba(255,255,255,0.16)'}
                          strokeWidth={isHighlighted ? 1.8 : 1.15}
                        />
                        <circle
                          r={isHighlighted ? '3' : '2.2'}
                          fill="#49FCA6"
                          opacity={isHighlighted ? 1 : 0.65}
                          filter={`url(#${mobileTopDotGlowId})`}
                        >
                          <animateMotion
                            dur={`${(2.8 + idx * 0.3).toFixed(2)}s`}
                            repeatCount="indefinite"
                            begin={`${(idx * 0.35).toFixed(2)}s`}
                            path={d}
                          />
                        </circle>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="relative flex h-[92px] w-[92px] items-center justify-center rounded-[14px] border border-[#16C784]/85 bg-[#062419] shadow-[0_0_48px_rgba(22,199,132,0.34),inset_0_0_20px_rgba(73,252,166,0.12)] sm:h-[98px] sm:w-[98px]">
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-[#020A07] bg-[#49FCA6]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-[#020A07] bg-[#49FCA6]"
                />
                <TrinityLogo className="h-[62px] w-[74px] sm:h-[66px] sm:w-[78px]" />
              </div>

              <div className="h-12 w-full max-w-[420px] sm:h-14">
                <svg
                  viewBox="0 0 360 54"
                  fill="none"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <filter id={mobileBottomDotGlowId} x="-100%" y="-100%" width="300%" height="300%">
                      <feGaussianBlur stdDeviation="2" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  {MOBILE_BOTTOM_PATHS.map((d, idx) => {
                    const isHighlighted = activeSide === 'right' && activeIdx === idx;
                    return (
                      <g key={`m-bot-${idx}`}>
                        <path
                          d={d}
                          stroke={isHighlighted ? '#16C784' : 'rgba(255,255,255,0.16)'}
                          strokeWidth={isHighlighted ? 1.8 : 1.15}
                        />
                        <circle
                          r={isHighlighted ? '3' : '2.2'}
                          fill="#49FCA6"
                          opacity={isHighlighted ? 1 : 0.65}
                          filter={`url(#${mobileBottomDotGlowId})`}
                        >
                          <animateMotion
                            dur={`${(2.9 + idx * 0.3).toFixed(2)}s`}
                            repeatCount="indefinite"
                            begin={`${(0.5 + idx * 0.35).toFixed(2)}s`}
                            path={d}
                          />
                        </circle>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            <div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {RIGHT_NODES.map((node, idx) => {
                  const Icon = node.icon;
                  const isActive = activeSide === 'right' && activeIdx === idx;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        setActiveSide('right');
                        setActiveIdx(idx);
                      }}
                      className={`flex items-center justify-between gap-2 rounded-[4px] border px-4 py-3 text-left transition-colors ${
                        isActive
                          ? 'border-[#16C784]/80 bg-[#0A261B] shadow-[0_0_20px_rgba(22,199,132,0.14)]'
                          : 'border-white/12 bg-[#07150F] hover:border-[#16C784]/45'
                      } ${idx === RIGHT_NODES.length - 1 ? 'sm:col-span-2 sm:mx-auto sm:w-1/2' : ''}`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#49FCA6]' : 'text-[#8FF2BA]/75'}`}
                          aria-hidden="true"
                        />
                        <span className="truncate text-sm font-medium text-white">{node.label}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        {node.badges.map((BadgeIcon, bIdx) => (
                          <span
                            key={bIdx}
                            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border ${
                              isActive
                                ? 'border-[#16C784]/55 bg-[#0F3526] text-[#8FF2BA]'
                                : 'border-white/12 bg-white/[0.06] text-white/75'
                            }`}
                          >
                            <BadgeIcon className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                          </span>
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-center font-mono text-[11px] font-semibold tracking-[0.12em] text-[#8FF2BA]/85 uppercase sm:text-left">
                Autonomous CRM Actions
              </p>
            </div>
          </div>

          {/* Interactive Plain-English Prompt Bar + Supporting Line + CTA */}
          <div className="mt-10 rounded-[3px] border border-white/12 bg-[#06150F] px-5 py-5 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-[#16C784]/40 bg-[#09291C]">
                  <TrinityLogo className="h-5 w-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#8FF2BA] sm:text-sm">
                    {activeNode.prompt}
                  </p>
                  <p className="mt-0.5 text-xs text-white/80">{activeNode.outcome}</p>
                </div>
              </div>

              <div className="flex w-full shrink-0 flex-wrap items-center gap-3 sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenDemo) {
                      onOpenDemo();
                    } else {
                      onNavigatePage?.('trinity-ai');
                    }
                  }}
                  className="group inline-flex h-[40px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-[#009760] px-5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#16C784] hover:text-[#020A07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16C784] sm:w-auto"
                >
                  <span>See Trinity in a demo</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
                {onNavigatePage && (
                  <button
                    type="button"
                    onClick={() => onNavigatePage('trinity-ai')}
                    className="inline-flex h-[40px] w-full shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] border border-white/20 px-4 text-sm font-medium text-white/90 transition-colors hover:border-[#49FCA6] hover:text-[#49FCA6] sm:w-auto"
                  >
                    Explore Trinity
                  </button>
                )}
              </div>
            </div>

            <p className="mt-4 border-t border-white/10 pt-3 text-xs text-white/70">
              Trinity remembers how you like to work, so the more your team uses it, the less you
              need to explain.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
