'use client';

import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  GitBranch,
  Hash,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { AppPage, FaqItem } from '../data/propilyContent';
import { GradientBorderCard, SubpageBottomCta, SubpageFaq } from './PageChrome';

interface ReportingInsightsPageProps {
  onOpenDemo: () => void;
  onNavigatePage?: (page: AppPage) => void;
}

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const INSIGHT_PARTNERS = [
  { name: 'Rightmove', showLabel: false, logo: '/assets/aistudio/rightmove_94d45507.png', sizeClass: 'h-5 w-auto sm:h-[22px]' },
  { name: 'Zoopla', showLabel: false, logo: '/assets/aistudio/zoopla_78c5eab4.png', sizeClass: 'h-4 w-auto sm:h-[18px]' },
  { name: 'OnTheMarket', showLabel: false, logo: '/assets/aistudio/onthemarket_d1ec4baa.png', sizeClass: 'h-5 w-auto sm:h-[22px]' },
  { name: 'WhatsApp', showLabel: false, logo: '/assets/aistudio/whatsapp_3c613795.png', sizeClass: 'h-5 w-auto sm:h-[22px]' },
  { name: 'Gmail', showLabel: true, logo: '/assets/aistudio/gmail_8697fc71.png', sizeClass: 'h-5 w-5 object-contain' },
  { name: 'Outlook', showLabel: true, logo: '/assets/aistudio/outlook_8fe6a73c.png', sizeClass: 'h-5 w-5 object-contain' },
];

const REPORTING_CAPABILITIES = [
  {
    icon: Clock,
    title: 'Operational Branch SLA',
    desc: 'Track response speed against 4-hour targets, viewing ratios, and pipeline bottlenecks weekly.',
  },
  {
    icon: GitBranch,
    title: 'Executive BI Overview',
    desc: 'Compare closed revenue, active pipeline, commission, and negotiator totals side by side.',
  },
  {
    icon: TrendingUp,
    title: 'Market Intel Benchmarking',
    desc: 'Cross-check active instructions against postcode letting speed and achievable rental value.',
  },
  {
    icon: ShieldCheck,
    title: 'Role-Based Data Scopes',
    desc: 'Keep agency-wide margins restricted to Owners while managers see their own branch scope.',
  },
];

const CONVERSION_BARS = [
  { label: 'Islington · SLA Met', value: '96.4%', width: '96%' },
  { label: 'Lead to Viewing', value: '68.0%', width: '68%' },
  { label: 'Viewing to Offer', value: '42.5%', width: '43%' },
  { label: 'Board PDF Exports', value: '100%', width: '100%' },
];

const ANALYTICS_CHECKLIST = [
  '4-Hour Response SLA Tracking',
  'Multi-Branch League Tables',
  '1-Click PDF & CSV Board Packs',
  'Postcode Rent Speed Benchmarks',
];

const STACK_ROW_ONE = [
  { name: 'Rightmove', logo: '/assets/aistudio/rightmove_94d45507.png' },
  { name: 'Zoopla', logo: '/assets/aistudio/zoopla_78c5eab4.png' },
  { name: 'OnTheMarket', logo: '/assets/aistudio/onthemarket_d1ec4baa.png' },
  { name: 'WhatsApp', logo: '/assets/aistudio/whatsapp_3c613795.png' },
];

const STACK_ROW_TWO = [
  { name: 'Gmail', logo: '/assets/aistudio/gmail_8697fc71.png' },
  { name: 'Outlook', logo: '/assets/aistudio/outlook_8fe6a73c.png' },
  { name: 'Google Calendar', logo: '/assets/aistudio/gcal_a3c7ae84.png' },
  { name: 'Stripe', logo: '/assets/aistudio/stripe_224e397e.png' },
];

interface ReportingWorkflowStep {
  id: string;
  step: string;
  icon: LucideIcon;
  label: string;
  chartTitle: string;
  chartBadge: string;
  bars: { name: string; pct: string; val: string }[];
  detail: string;
}

const REPORTING_WORKFLOWS: ReportingWorkflowStep[] = [
  {
    id: 'sla',
    step: '01',
    icon: Clock,
    label: '01. Track 4-Hr SLA',
    chartTitle: 'First-Response SLA Speed',
    chartBadge: '2.4 hrs Branch Avg',
    bars: [
      { name: 'Islington N1', pct: '92%', val: '2.1h' },
      { name: 'Clapham SW4', pct: '84%', val: '2.4h' },
      { name: 'Shoreditch E1', pct: '76%', val: '2.8h' },
    ],
    detail:
      'Measures elapsed time from portal, WhatsApp, or phone arrival to first verified negotiator response.',
  },
  {
    id: 'leagues',
    step: '02',
    icon: GitBranch,
    label: '02. Compare Branch Leagues',
    chartTitle: 'Active Commission Pipeline',
    chartBadge: '12 Deals Closed',
    bars: [
      { name: 'Clapham Branch', pct: '94%', val: '£58.4k' },
      { name: 'Islington Branch', pct: '82%', val: '£49.1k' },
      { name: 'Harlow Branch', pct: '68%', val: '£40.8k' },
    ],
    detail:
      'Ranks Islington, Clapham, Shoreditch, and Harlow side by side across active deals, weighted value, and won deals.',
  },
  {
    id: 'intel',
    step: '03',
    icon: TrendingUp,
    label: '03. Benchmark Local Rents',
    chartTitle: 'Postcode Rental Velocity',
    chartBadge: '+15% vs Market',
    bars: [
      { name: '45 High St (£1,800)', pct: '95%', val: '9 Days' },
      { name: 'N1 Area Benchmark', pct: '78%', val: '14 Days' },
      { name: '12 Oak Ln (£2,300)', pct: '48%', val: 'Above' },
    ],
    detail:
      'Compares active listings against local postcode velocity so managers bring hard market proof to landlord reviews.',
  },
  {
    id: 'export',
    step: '04',
    icon: FileSpreadsheet,
    label: '04. Board PDF & CSV Export',
    chartTitle: 'Executive Pack Summary',
    chartBadge: 'Q3 Ready',
    bars: [
      { name: 'Lead Conversion', pct: '68%', val: '68%' },
      { name: 'Portal SLA Compliance', pct: '96%', val: '96%' },
      { name: 'Net Fee Attainment', pct: '99%', val: '99%' },
    ],
    detail:
      'Packages revenue, conversion funnels, and branch league comparisons over any date range ready for board meetings.',
  },
];

const SLA_PERIOD_METRICS = {
  week: [
    { label: 'Response Time', sub: 'Target: 4 hours', value: '1.9 hrs', badgeClass: 'bg-[#EAF3EE] text-[#005B3A]' },
    { label: 'Lead to Viewing Rate', sub: 'Branch average', value: '71%', badgeClass: 'bg-[#EAF3EE] text-[#005B3A]' },
    { label: 'No-Shows', sub: 'Automated SMS guard', value: '1', badgeClass: 'bg-[#EAF3EE] text-[#005B3A]' },
    { label: 'Deals Converted', sub: 'Leads to completed deals', value: '4', badgeClass: 'bg-[#EAF3EE] text-[#009760]' },
  ],
  month: [
    { label: 'Response Time', sub: 'Target: 4 hours', value: '2.4 hrs', badgeClass: 'bg-[#EAF3EE] text-[#005B3A]' },
    { label: 'Lead to Viewing Rate', sub: 'Branch average', value: '68%', badgeClass: 'bg-[#EAF3EE] text-[#005B3A]' },
    { label: 'No-Shows', sub: 'Automated SMS guard', value: '4', badgeClass: 'bg-[#FDF3E3] text-[#9A5B00]' },
    { label: 'Deals Converted', sub: 'Leads to completed deals', value: '12', badgeClass: 'bg-[#EAF3EE] text-[#009760]' },
  ],
  quarter: [
    { label: 'Response Time', sub: 'Target: 4 hours', value: '2.2 hrs', badgeClass: 'bg-[#EAF3EE] text-[#005B3A]' },
    { label: 'Lead to Viewing Rate', sub: 'Branch average', value: '69%', badgeClass: 'bg-[#EAF3EE] text-[#005B3A]' },
    { label: 'No-Shows', sub: 'Automated SMS guard', value: '11', badgeClass: 'bg-[#EAF3EE] text-[#005B3A]' },
    { label: 'Deals Converted', sub: 'Leads to completed deals', value: '37', badgeClass: 'bg-[#EAF3EE] text-[#009760]' },
  ],
} as const;

const COMPARABLE_BENCHMARKS = [
  {
    id: 'oak',
    address: '12 Oak Lane',
    spec: '2 Bed · £2,300 pcm',
    badge: 'Above Market',
    badgeClass: 'bg-[#FDF3E3] text-[#9A5B00]',
    recommendation:
      '12 Oak Lane sits 15% above postcode comparables. Adjusting pricing toward £2,050 pcm protects time-on-market and boosts viewing requests.',
  },
  {
    id: 'high',
    address: '45 High Street',
    spec: '2 Bed · £1,800 pcm',
    badge: 'Letting Fast',
    badgeClass: 'bg-[#EAF3EE] text-[#005B3A]',
    recommendation:
      '45 High Street sits squarely inside peak N1 demand (9-day median let). Hold £1,800 pcm and prioritise 85+ pre-scored applicants for first viewings.',
  },
] as const;

const REPORTING_FAQS: FaqItem[] = [
  {
    question: 'How does the 4-hour response SLA work?',
    answer:
      'Every branch tracks average response time from enquiry arrival across voice, WhatsApp, and portals against your 4-hour SLA benchmark, flagging delays immediately in operational Analytics.',
  },
  {
    question: 'Can I export the Business Intelligence view?',
    answer:
      'Yes. Bring revenue, pipeline value, branch comparisons, and negotiator leagues together over any date range and print directly to PDF or export to CSV for board meetings.',
  },
  {
    question: 'How does Market Intel help with pricing?',
    answer:
      'Market Intel compares your live stock against comparable properties letting in the same postcode, highlighting units priced above or below local letting velocity.',
  },
  {
    question: 'Can an agent see the agency’s revenue?',
    answer:
      'No. Financials and Business Intelligence remain locked to Admin and scoped branch management. Negotiators only see their own individual pipeline and SLA metrics.',
  },
];

export default function ReportingInsightsPage({
  onOpenDemo,
  onNavigatePage,
}: ReportingInsightsPageProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(0);
  const [activePeriod, setActivePeriod] = useState<'week' | 'month' | 'quarter'>('month');
  const [selectedComparableIdx, setSelectedComparableIdx] = useState(0);

  const activeWorkflow = REPORTING_WORKFLOWS[activeWorkflowIdx];
  const activeBenchmark = COMPARABLE_BENCHMARKS[selectedComparableIdx];

  return (
    <div className="overflow-x-clip bg-white">
      {/* 1. Reference-Aligned Split Hero With SLA Gauge & Conversion Counter */}
      <section className="bg-white pb-10 pt-10 sm:pb-14 sm:pt-14 lg:pt-16">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#009760] uppercase">
                Analytics &amp; Market Reports · Multi-Branch BI
              </p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: HERO_EASE }}
                className="mt-3 text-balance text-[clamp(2.35rem,4.2vw,3.65rem)] leading-[1.07] font-medium tracking-tight text-black"
              >
                Total Clarity on Agency Revenue,{' '}
                <span className="text-[#009760]">SLAs &amp; Pricing.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: HERO_EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-black/75 sm:text-lg"
              >
                Combine live operational Analytics, multi-branch Business Intelligence, and local
                Market Intel benchmarking on one executive screen.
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
                    onNavigatePage ? onNavigatePage('finance-accounting') : onOpenDemo()
                  }
                  className="inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#005B3A] bg-white px-6 text-[15px] font-semibold text-[#005B3A] transition-colors duration-150 hover:bg-[#005B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B3A] sm:w-auto"
                >
                  Explore Finance
                </button>
              </motion.div>

              {/* Trust Rating Strip */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.25, ease: HERO_EASE }}
                className="mt-8 space-y-2.5"
              >
                <div className="flex items-center gap-1.5">
                  <div
                    className="flex items-center gap-0.5 text-[#F59E0B]"
                    aria-label="4.9 out of 5 stars"
                  >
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
                      alt="Operations lead portrait"
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
                    />
                    <img
                      src="/src/assets/images/hero_estate_director_1795008890246.jpg"
                      alt="Branch manager portrait"
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
                    />
                  </div>
                  <p className="text-xs font-medium text-black/65">
                    3 reporting layers across single and multi-branch teams
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Visual Column: London Market Photo + 2 Floating Widgets */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.14, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative mx-auto max-w-[540px] lg:ml-auto lg:mr-0">
                <div className="relative h-[370px] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#EEF5F1] sm:h-[430px]">
                  <img
                    src="/src/assets/images/market_insights_london_view_1795185635289.jpg"
                    alt="Agency director reviewing live branch performance and London lettings market analytics"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-left"
                  />

                  {/* Top-Left Floating Semi-Circular SLA Benchmark Gauge */}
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
                    className="absolute left-3.5 top-3.5 w-[186px] rounded-[3px] border border-[#CFE3D8] bg-white p-3.5 shadow-[0_14px_30px_rgba(0,40,25,0.14)] sm:left-5 sm:top-5 sm:w-[210px]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <svg
                        viewBox="0 0 110 62"
                        className="h-[50px] w-[96px]"
                        aria-label="Response SLA speed benchmark arc"
                      >
                        <path
                          d="M 11 54 A 44 44 0 0 1 99 54"
                          fill="none"
                          stroke="#E5ECE8"
                          strokeWidth="12"
                          strokeLinecap="round"
                        />
                        <motion.path
                          d="M 11 54 A 44 44 0 0 1 95 40"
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

                    <p className="mt-1 text-[11px] font-medium text-black/60">Branch Response SLA</p>
                    <p className="mt-0.5 font-mono text-base font-semibold text-black tabular-nums sm:text-lg">
                      2.4 hrs Avg
                    </p>
                    <div className="mt-1 flex items-center justify-between text-[10.5px]">
                      <span className="text-black/55">Benchmark &lt; 4h</span>
                      <span className="font-semibold text-[#009760] tabular-nums">+28% MoM</span>
                    </div>
                  </motion.div>

                  {/* Bottom-Right Floating Lead-to-Viewing Counter */}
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
                    className="absolute bottom-3.5 right-3.5 w-[178px] rounded-[3px] border border-[#CFE3D8] bg-white p-3.5 shadow-[0_14px_30px_rgba(0,40,25,0.14)] sm:bottom-5 sm:right-5 sm:w-[198px]"
                  >
                    <p className="text-[11px] font-medium text-black/60">Lead-to-Viewing</p>
                    <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-[26px]">
                      68%
                    </p>
                    <p className="mt-1 text-[10.5px] font-medium text-[#009760] tabular-nums">
                      Peak 68 qualified leads · Apr
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Reference-Aligned Connected Reporting Sources Strip */}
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
              Connected Data Sources
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 sm:gap-x-9">
              {INSIGHT_PARTNERS.map((partner) => (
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

      {/* 3. Reference-Aligned Centered 4-Card Capability Grid */}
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
              Live Operational KPIs, Executive BI &amp; Market Intel
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
              With Propily Reporting, agency directors stop stitching spreadsheets together and gain
              instant clarity from source enquiry right down to net margin.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REPORTING_CAPABILITIES.map((item, idx) => {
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

      {/* 4. Reference-Aligned Split Overview With Overlaid Conversion Bars Card */}
      <section className="bg-white py-14 sm:py-22">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Workspace Photo + Overlaid Conversion Bars Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative h-[380px] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#EEF5F1] sm:h-[440px]">
                <img
                  src="/assets/aistudio/redd-francisco-5U_28ojjgms-unsplash_597aa6a9.jpg"
                  alt="London real estate team collaborating around executive branch reporting"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />

                <div className="absolute left-3.5 right-3.5 top-3.5 max-w-[360px] rounded-[3px] border border-[#CFE3D8] bg-white/95 p-4 shadow-[0_14px_32px_rgba(0,40,25,0.14)] backdrop-blur-xs sm:left-6 sm:right-auto sm:top-6 sm:w-[345px] sm:p-5">
                  <p className="text-sm font-semibold text-black">
                    Branch Conversion Overview
                  </p>
                  <div className="mt-3.5 space-y-2.5">
                    {CONVERSION_BARS.map((bar, idx) => (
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
                See Where Pipeline Converts, Where It Stalls, and Why
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-black/75">
                Every enquiry, viewing outcome, deal commission, and local postcode rental speed sits
                in real time so branch managers run weekly reviews in seconds instead of preparing
                manual spreadsheet packs.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {ANALYTICS_CHECKLIST.map((point) => (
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
                    4 hr
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">SLA Target Tracked</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-3xl">
                    3
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Reporting Layers</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-3xl">
                    1-Click
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">PDF &amp; CSV Exports</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Compact 2-Column Attribution Stack & Unique Live Multi-Branch BI Chart Mockup */}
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
              Unified Portal Attribution &amp; Boardroom Exports
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
              Attribute every completed instruction back to Rightmove, Zoopla, OnTheMarket, or direct
              calls and print boardroom summaries cleanly.
            </p>
          </motion.div>

          <div className="mt-9 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {/* Left Bento Card: Compact Source Tiles */}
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
                    {STACK_ROW_ONE.map((item) => (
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
                    {STACK_ROW_TWO.map((item) => (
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
                    Full-Funnel Source &amp; Channel Attribution
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-black/75">
                    Measure Rightmove, Zoopla, OnTheMarket, WhatsApp, and payment speed in one live
                    executive feed without manual spreadsheets.
                  </p>
                </div>
              </GradientBorderCard>
            </motion.div>

            {/* Right Bento Card: Compact Tabs + Unique Multi-Branch BI Chart Mockup */}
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
                    {REPORTING_WORKFLOWS.map((item, idx) => {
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

                  {/* Live Multi-Branch BI Chart UI Mockup */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeWorkflow.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: HERO_EASE }}
                    >
                      <div className="mt-3 rounded-[3px] border border-[#CFE3D8] bg-white p-3.5 shadow-[0_6px_18px_rgba(0,40,25,0.06)]">
                        <div className="flex items-center justify-between gap-2 border-b border-[#EDF2EF] pb-2">
                          <span className="truncate text-xs font-semibold text-black">
                            {activeWorkflow.chartTitle}
                          </span>
                          <span className="shrink-0 rounded-[3px] bg-[#EAF3EE] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#005B3A] tabular-nums">
                            {activeWorkflow.chartBadge}
                          </span>
                        </div>

                        <div className="mt-2.5 space-y-2 text-[11px]">
                          {activeWorkflow.bars.map((bar) => (
                            <div key={bar.name} className="grid grid-cols-12 items-center gap-2">
                              <span className="col-span-5 truncate font-medium text-black/80">
                                {bar.name}
                              </span>
                              <div className="col-span-5 h-2 overflow-hidden rounded-[2px] bg-[#E6EEEA]">
                                <motion.div
                                  initial={prefersReducedMotion ? false : { width: '0%' }}
                                  animate={{ width: bar.pct }}
                                  transition={{ duration: 0.45, ease: HERO_EASE }}
                                  className="h-full rounded-[2px] bg-[#009760]"
                                />
                              </div>
                              <span className="col-span-2 text-right font-mono text-[10.5px] font-semibold text-black tabular-nums">
                                {bar.val}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-1">
                        <h3 className="text-base font-semibold text-black sm:text-lg">
                          {activeWorkflow.label}
                        </h3>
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

      {/* 6. Module-Specific Depth: Business Intelligence 3-Column Grid + Interactive Market Intel Benchmark */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: HERO_EASE }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-balance text-3xl font-medium tracking-tight text-black sm:text-[42px] sm:leading-[1.1]">
              Business Intelligence &amp; Market Intel Pricing
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-black/75 sm:text-base">
              See agency-wide headline numbers, branch league comparisons, and local rental price
              benchmarks side by side.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Hash,
                title: 'The Headline Numbers',
                detail:
                  'Track closed revenue, pipeline value, expected weighted value, deals won, commission, and active deals across every office.',
              },
              {
                icon: GitBranch,
                title: 'Branch Comparison',
                detail:
                  'Inspect active pipeline, expected value, and won revenue side by side per branch so performance gaps stand out fast.',
              },
              {
                icon: BarChart3,
                title: 'Agent League',
                detail:
                  'Review exact closed deals, viewing ratios, and response SLA performance per negotiator across any chosen date range.',
              },
            ].map((item, idx) => {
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
                  <GradientBorderCard innerClassName="p-6 sm:p-7">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] bg-[#005B3A] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-black">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-black/75">{item.detail}</p>
                  </GradientBorderCard>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Local Market Pricing & Operational Metrics Comparison */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: HERO_EASE }}
              className="h-full"
            >
              <GradientBorderCard innerClassName="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE5E0] pb-3.5">
                  <div>
                    <p className="text-sm font-semibold text-black">Operational SLA Metrics</p>
                    <p className="text-xs text-black/65">Switch reporting window to inspect branch speed</p>
                  </div>
                  <div className="flex gap-1">
                    {(
                      [
                        { id: 'week', label: 'This Week' },
                        { id: 'month', label: 'This Month' },
                        { id: 'quarter', label: 'Quarter' },
                      ] as const
                    ).map((period) => (
                      <button
                        key={period.id}
                        type="button"
                        onClick={() => setActivePeriod(period.id)}
                        className={`cursor-pointer rounded-[3px] px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                          activePeriod === period.id
                            ? 'bg-[#005B3A] text-white'
                            : 'border border-[#DDE5E0] bg-white text-black/70 hover:border-[#009760]'
                        }`}
                      >
                        {period.label}
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePeriod}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: HERO_EASE }}
                    className="mt-4 divide-y divide-[#EDF2EF] rounded-[3px] border border-[#DDE5E0] bg-white px-4"
                  >
                    {SLA_PERIOD_METRICS[activePeriod].map((metric) => (
                      <div key={metric.label} className="flex items-center justify-between gap-4 py-3">
                        <div>
                          <p className="text-sm font-semibold text-black">{metric.label}</p>
                          <p className="text-xs text-black/70">{metric.sub}</p>
                        </div>
                        <span
                          className={`rounded-[3px] px-3 py-1 font-mono text-xs font-semibold tabular-nums ${metric.badgeClass}`}
                        >
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </GradientBorderCard>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: HERO_EASE }}
              className="h-full"
            >
              <GradientBorderCard innerClassName="p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-[#DDE5E0] pb-3.5">
                  <div>
                    <p className="text-sm font-semibold text-black">
                      Local Market Pricing Benchmark
                    </p>
                    <p className="text-xs text-black/65">Select a listing to inspect pricing advice</p>
                  </div>
                  <span className="rounded-[3px] bg-[#EAF3EE] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#005B3A]">
                    Market Intel
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {COMPARABLE_BENCHMARKS.map((row, idx) => {
                    const isSelected = selectedComparableIdx === idx;
                    return (
                      <button
                        key={row.id}
                        type="button"
                        onClick={() => setSelectedComparableIdx(idx)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[3px] border p-3.5 text-left transition-colors ${
                          isSelected
                            ? 'border-[#009760] bg-[#EAF5EF]'
                            : 'border-[#DDE5E0] bg-white hover:border-[#009760]/60'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-black">{row.address}</p>
                          <p className="text-xs text-black/70">{row.spec}</p>
                        </div>
                        <span
                          className={`rounded-[3px] px-2.5 py-1 font-mono text-[11px] font-semibold ${row.badgeClass}`}
                        >
                          {row.badge}
                        </span>
                      </button>
                    );
                  })}

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeBenchmark.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: HERO_EASE }}
                      className="rounded-[3px] border border-[#009760] bg-white p-3.5"
                    >
                      <p className="text-xs font-semibold text-[#005B3A]">
                        Pricing Recommendation · {activeBenchmark.address}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-black/80">
                        {activeBenchmark.recommendation}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </GradientBorderCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. Dark-Emerald Role-Based Visibility (3 Cards matching site card system) */}
      <section className="bg-black py-16 text-white sm:py-22">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: HERO_EASE }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-balance text-3xl font-medium tracking-tight text-white sm:text-[42px] sm:leading-[1.1]">
              The right numbers, visible only to the right people.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D8EFE5]">
              Propily’s role-based access ensures that sensitive financial and operational data
              stays strictly scoped.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                role: 'Admin (Owner)',
                detail:
                  'Sees the whole business. All branches, all leads, all finances, and every reporting layer agency-wide.',
              },
              {
                role: 'Manager (Branch)',
                detail:
                  'Sees the full operational picture for their assigned branch only: their leads, viewings, metrics, and branch finance.',
              },
              {
                role: 'Agent (Negotiator)',
                detail:
                  'Financials and Business Intelligence stay closed to negotiators. They see their own SLA metrics, not margins or HMRC ledgers.',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.role}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: HERO_EASE }}
                className="group rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/45 via-white/15 to-[#16C784]/55 p-[1px] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7AE8BE]/80 hover:via-white/25 hover:to-[#16C784]/90"
              >
                <div className="flex h-full flex-col rounded-[2px] bg-gradient-to-br from-[#092C20] via-[#062017] to-[#03140E] p-7">
                  <ShieldCheck className="h-7 w-7 text-white" strokeWidth={1.65} aria-hidden="true" />
                  <h3 className="mt-6 text-xl font-medium text-white">{item.role}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#D8EFE5]">{item.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SubpageFaq
        subtitle="How operational analytics, executive Business Intelligence, and Market Intel work across single and multi-branch agencies."
        items={REPORTING_FAQS}
        onOpenDemo={onOpenDemo}
      />

      <SubpageBottomCta
        heading="See what’s working, what’s stalling, and what the market is doing."
        onOpenDemo={onOpenDemo}
      />
    </div>
  );
}
