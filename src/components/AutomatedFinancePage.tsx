'use client';

import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Check,
  CheckCircle2,
  FileCheck2,
  Landmark,
  Receipt,
  ShieldAlert,
  Sparkles,
  Star,
  Wallet,
  X,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { AppPage, FaqItem } from '../data/propilyContent';
import { GradientBorderCard, SubpageBottomCta, SubpageFaq } from './PageChrome';

interface AutomatedFinancePageProps {
  onOpenDemo: () => void;
  onNavigatePage?: (page: AppPage) => void;
}

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const FINANCE_PARTNERS = [
  { name: 'Stripe', type: 'icon' as const, logo: '/assets/aistudio/stripe_224e397e.png' },
  { name: 'NexCell Solutions', type: 'nexcell' as const, logo: '/assets/aistudio/image_cfad116a.png' },
  { name: 'UK GDPR', type: 'gdpr' as const },
  { name: 'Gmail', type: 'icon' as const, logo: '/assets/aistudio/gmail_8697fc71.png' },
  { name: 'Outlook', type: 'icon' as const, logo: '/assets/aistudio/outlook_8fe6a73c.png' },
];

const FINANCE_CAPABILITIES = [
  {
    icon: Banknote,
    title: 'Automatic Rent Matching',
    desc: 'Reconcile incoming bank transfers automatically to the matching tenancy, landlord, and branch.',
  },
  {
    icon: Wallet,
    title: 'Maintenance Netting',
    desc: 'Deduct approved contractor invoices cleanly before calculating final landlord settlements.',
  },
  {
    icon: Receipt,
    title: 'Instant Landlord Statements',
    desc: 'Publish live itemised statements showing gross rent, management fees, and payouts in one place.',
  },
  {
    icon: FileCheck2,
    title: 'Export-Ready HMRC Ledgers',
    desc: 'Generate clean HMRC schedules and annual property tax packs straight from live branch ledgers.',
  },
];

const LEDGER_BARS = [
  { label: 'Rent Reconciled', value: '99.4%', width: '99%' },
  { label: 'Payouts Approved', value: '96.2%', width: '96%' },
  { label: 'Fees Netted', value: '100%', width: '100%' },
  { label: 'HMRC Exported', value: '92.5%', width: '93%' },
];

const FINANCE_CHECKLIST = [
  'Bank Feed Reference Matching',
  'Unmatched Payment Flagging',
  'Role-Locked Admin Margins',
  'Regulated Client-Money Separation',
];

const STACK_ROW_ONE = [
  { name: 'Stripe', logo: '/assets/aistudio/stripe_224e397e.png' },
  { name: 'Gmail', logo: '/assets/aistudio/gmail_8697fc71.png' },
  { name: 'Outlook', logo: '/assets/aistudio/outlook_8fe6a73c.png' },
];

const STACK_ROW_TWO = [
  { name: 'Google Calendar', type: 'img' as const, logo: '/assets/aistudio/gcal_a3c7ae84.png' },
  { name: 'WhatsApp', type: 'img' as const, logo: '/assets/aistudio/whatsapp_3c613795.png' },
  { name: 'Credas', type: 'credas' as const },
];

interface FinanceWorkflowStep {
  id: string;
  step: string;
  icon: LucideIcon;
  label: string;
  headerTitle: string;
  headerBadge: string;
  lineA: string;
  valA: string;
  lineB: string;
  valB: string;
  netLabel: string;
  netValue: string;
  detail: string;
}

const FINANCE_WORKFLOWS: FinanceWorkflowStep[] = [
  {
    id: 'read',
    step: '01',
    icon: Banknote,
    label: '01. Read Incoming Rent',
    headerTitle: 'BANK REF: TEN-OAK12 · Sarah J.',
    headerBadge: 'Auto-Matched',
    lineA: 'Gross Monthly Rent Cleared',
    valA: '+£2,300.00',
    lineB: 'Tenancy Ledger · 12 Oak Lane',
    valB: 'Synced 08:02',
    netLabel: 'Allocated Tenancy Receipt',
    netValue: '£2,300.00',
    detail:
      'Matches incoming tenant bank transfers against live tenancy references and rental schedules automatically.',
  },
  {
    id: 'flag',
    step: '02',
    icon: ShieldAlert,
    label: '02. Flag Unmatched Refs',
    headerTitle: 'Transfer Without Tenancy Ref',
    headerBadge: 'Review Held',
    lineA: 'Incoming Faster Payment',
    valA: '£2,100.00',
    lineB: 'Suggested Tenancy · 7 Church View',
    valB: 'Needs Confirm',
    netLabel: 'Protected Client Suspense',
    netValue: '£2,100.00 Held',
    detail:
      'Holds transfers missing a clear tenancy reference for fast manual review so money is never mis-assigned.',
  },
  {
    id: 'net',
    step: '03',
    icon: Wallet,
    label: '03. Net Fee & Repairs',
    headerTitle: 'Payout Settlement · Mr. Collins',
    headerBadge: 'Ready to Pay',
    lineA: 'Management Commission (12%)',
    valA: '-£276.00',
    lineB: 'Closed Plumbing Invoice #408',
    valB: '-£104.00',
    netLabel: 'Net Landlord Payout',
    netValue: '£1,920.00',
    detail:
      'Subtracts agency management commission and closed contractor invoices cleanly from the gross rent figure.',
  },
  {
    id: 'hmrc',
    step: '04',
    icon: FileCheck2,
    label: '04. HMRC Statement Export',
    headerTitle: 'FY Landlord & Branch Schedule',
    headerBadge: 'Export Ready',
    lineA: 'Reconciled Rental Gross (Branch)',
    valA: '£148,320.00',
    lineB: 'Verified Fees & Contractor Receipts',
    valB: '£15,780.00',
    netLabel: 'NRLS & HMRC Schedule Pack',
    netValue: 'CSV + PDF',
    detail:
      'Compiles verified branch totals, landlord summaries, and NRLS-ready tax figures directly from daily entries.',
  },
];

const SPLIT_PRESETS = [
  {
    id: 'oak',
    label: '12 Oak Lane · £2,300',
    gross: '£2,300.00',
    grossSub: 'Cleared tenant standing order',
    fee: '-£276.00',
    feeSub: '12% agency management fee',
    repair: '-£104.00',
    repairSub: 'Plumbing invoice #408 netted',
    net: '£1,920.00',
    netSub: 'Ready for 1-click batch payout',
  },
  {
    id: 'park',
    label: 'Flat 2 Park Lane · £2,975',
    gross: '£2,975.00',
    grossSub: 'Cleared tenant rent receipt',
    fee: '-£297.50',
    feeSub: '10% agency management fee',
    repair: '-£186.00',
    repairSub: 'Boiler repair #MNT-214 netted',
    net: '£2,491.50',
    netSub: 'Ready for 1-click batch payout',
  },
  {
    id: 'high',
    label: '45 High St · £1,800',
    gross: '£1,800.00',
    grossSub: 'Cleared tenant rent receipt',
    fee: '-£180.00',
    feeSub: '10% agency management fee',
    repair: '£0.00',
    repairSub: 'No contractor deductions due',
    net: '£1,620.00',
    netSub: 'Ready for 1-click batch payout',
  },
] as const;

const ACCESS_ROLES = [
  {
    id: 'admin',
    tab: 'Admin',
    role: 'Admin (Agency Owner)',
    scope: 'Full Agency Ledgers & HMRC',
    summary: 'Sees all branch ledgers, management fee margins, contractor deductions, and annual HMRC NRLS schedules.',
    allowed: true,
  },
  {
    id: 'accounts',
    tab: 'Accounts',
    role: 'Accounts & Branch Manager',
    scope: 'Assigned Branch Finance Only',
    summary: 'Reconciles daily bank lines, reviews unmatched suspense items, and approves branch landlord payout runs.',
    allowed: true,
  },
  {
    id: 'negotiator',
    tab: 'Negotiator',
    role: 'Agent (Negotiator)',
    scope: 'No Fee or Margin Access',
    summary: 'Agency commission splits, client bank balances, and HMRC exports stay blocked from negotiator seats.',
    allowed: false,
  },
  {
    id: 'landlord',
    tab: 'Landlord',
    role: 'Landlord (Portal View)',
    scope: 'Own Property Statements Only',
    summary: 'Inspects own portfolio gross rent, approved repair receipts, and itemised PDF payout statements 24/7.',
    allowed: true,
  },
] as const;

const FINANCE_FAQS: FaqItem[] = [
  {
    question: 'How does Propily handle maintenance deductions?',
    answer:
      'Approved contractor invoices linked to a tenancy are automatically netted off from the landlord’s gross rental settlement before calculating the final payout batch.',
  },
  {
    question: 'Can an agent see what the agency earns on a tenancy?',
    answer:
      'No. Agent roles have zero access to client accounting, agency fee splits, or HMRC statements. Finance visibility is strictly scoped to Admin and Branch Managers.',
  },
  {
    question: 'How are unmatched payments handled?',
    answer:
      'If an incoming bank transfer arrives without a recognised tenancy reference, Propily flags it inside Bank Feed Matching for manual review so nothing is ever silently mis-assigned.',
  },
  {
    question: 'Do I need to build my HMRC return from scratch?',
    answer:
      'No. Because rent, management fees, and repair deductions are reconciled continuously on the same ledger, annual HMRC and landlord tax statements export cleanly at year end.',
  },
];

function UkGdprSvg({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.8" />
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
        fill="currentColor"
        fontFamily="system-ui, sans-serif"
      >
        GDPR
      </text>
    </svg>
  );
}

export default function AutomatedFinancePage({
  onOpenDemo,
  onNavigatePage,
}: AutomatedFinancePageProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(0);
  const [splitPresetIdx, setSplitPresetIdx] = useState(0);
  const [matchedMissingPayment, setMatchedMissingPayment] = useState(false);
  const [activeAccessRoleIdx, setActiveAccessRoleIdx] = useState(0);

  const activeWorkflow = FINANCE_WORKFLOWS[activeWorkflowIdx];
  const activeSplit = SPLIT_PRESETS[splitPresetIdx];
  const activeAccessRole = ACCESS_ROLES[activeAccessRoleIdx];

  return (
    <div className="overflow-x-clip bg-white">
      {/* 1. Reference-Aligned Split Hero With Reconciliation Gauge & Rent Counter */}
      <section className="bg-white pb-10 pt-10 sm:pb-14 sm:pt-14 lg:pt-16">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#009760] uppercase">
                Finance, Statements &amp; HMRC · Regulated Rail
              </p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: HERO_EASE }}
                className="mt-3 text-balance text-[clamp(2.35rem,4.2vw,3.65rem)] leading-[1.07] font-medium tracking-tight text-black"
              >
                From Rent Received to{' '}
                <span className="text-[#009760]">Landlord Paid Automatically.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: HERO_EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-black/75 sm:text-lg"
              >
                Reconcile tenant transfers, net off management fees and contractor invoices, and
                compile export-ready HMRC statements on one branch-scoped ledger.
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
                    onNavigatePage ? onNavigatePage('lettings-compliance') : onOpenDemo()
                  }
                  className="inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#005B3A] bg-white px-6 text-[15px] font-semibold text-[#005B3A] transition-colors duration-150 hover:bg-[#005B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B3A] sm:w-auto"
                >
                  Explore Compliance
                </button>
              </motion.div>

              {/* Trust Rating Strip Below CTAs */}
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
                      alt="Agency finance lead portrait"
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
                    Zero client money custody · Regulated account rails
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Visual Column: Finance Director Photo + 2 Floating Widgets */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.14, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative mx-auto max-w-[540px] lg:ml-auto lg:mr-0">
                <div className="relative h-[370px] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#EEF5F1] sm:h-[430px]">
                  <img
                    src="/src/assets/images/hero_estate_director_1795008890246.jpg"
                    alt="Agency finance director reviewing automated rent reconciliations in a London office"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />

                  {/* Top-Left Floating Semi-Circular Bank Feed Reconciliation Gauge */}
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
                        aria-label="99.4 percent bank feed reconciliation arc"
                      >
                        <path
                          d="M 11 54 A 44 44 0 0 1 99 54"
                          fill="none"
                          stroke="#E5ECE8"
                          strokeWidth="12"
                          strokeLinecap="round"
                        />
                        <motion.path
                          d="M 11 54 A 44 44 0 0 1 98 48"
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

                    <p className="mt-1 text-[11px] font-medium text-black/60">Bank Feed Match</p>
                    <p className="mt-0.5 font-mono text-base font-semibold text-black tabular-nums sm:text-lg">
                      99.4% Reconciled
                    </p>
                    <div className="mt-1 flex items-center justify-between text-[10.5px]">
                      <span className="text-black/55">Payout Batch</span>
                      <span className="font-semibold text-[#009760] tabular-nums">1-Click</span>
                    </div>
                  </motion.div>

                  {/* Bottom-Right Floating Rent Received Counter */}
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
                    <p className="text-[11px] font-medium text-black/60">Rent Received</p>
                    <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-[26px]">
                      £148,320
                    </p>
                    <p className="mt-1 text-[10.5px] font-medium text-[#009760] tabular-nums">
                      +4.2% cleared this month
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Reference-Aligned Supported Banking & Ledger Strip */}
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
              Connected Finance Ecosystem
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-8">
              {FINANCE_PARTNERS.map((partner) => {
                if (partner.type === 'nexcell') {
                  return (
                    <div
                      key={partner.name}
                      className="h-8 overflow-hidden rounded-[3px] bg-[#3E4347] opacity-85 grayscale transition-all duration-150 hover:opacity-100 hover:grayscale-0"
                    >
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-auto object-contain"
                      />
                    </div>
                  );
                }

                if (partner.type === 'gdpr') {
                  return (
                    <div
                      key={partner.name}
                      className="flex items-center gap-2 rounded-[3px] border border-[#DDE5E0] bg-white px-2.5 py-1.5 opacity-80 grayscale"
                    >
                      <UkGdprSvg className="h-5 w-5 text-[#4A4E4C]" />
                      <span className="text-xs font-semibold tracking-tight text-black/80">
                        UK GDPR
                      </span>
                    </div>
                  );
                }

                return (
                  <div
                    key={partner.name}
                    className="flex items-center gap-2 opacity-75 grayscale transition-all duration-150 hover:opacity-100 hover:grayscale-0"
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      referrerPolicy="no-referrer"
                      className="h-5 w-5 object-contain"
                    />
                    <span className="text-sm font-semibold tracking-tight text-black/80">
                      {partner.name}
                    </span>
                  </div>
                );
              })}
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
              Automated Reconciliation, Clear Client Accounting
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
              With Propily Finance, incoming transfers, management commissions, repair invoices,
              and HMRC tax packs remain aligned continuously.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FINANCE_CAPABILITIES.map((item, idx) => {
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

      {/* 4. Reference-Aligned Split Overview With Overlaid Ledger Bars Card */}
      <section className="bg-white py-14 sm:py-22">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Photo + Overlaid Reconciliation Overview Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative h-[380px] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#EEF5F1] sm:h-[440px]">
                <img
                  src="/src/assets/images/hero_proptech_director_1795010164518.jpg"
                  alt="Managing director checking branch financial totals and landlord payout schedules"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />

                <div className="absolute left-3.5 right-3.5 top-3.5 max-w-[360px] rounded-[3px] border border-[#CFE3D8] bg-white/95 p-4 shadow-[0_14px_32px_rgba(0,40,25,0.14)] backdrop-blur-xs sm:left-6 sm:right-auto sm:top-6 sm:w-[345px] sm:p-5">
                  <p className="text-sm font-semibold text-black">
                    Ledger Reconciliation Overview
                  </p>
                  <div className="mt-3.5 space-y-2.5">
                    {LEDGER_BARS.map((bar, idx) => (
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
                Client Accounting Built Straight Onto Your Tenancy Spine
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-black/75">
                Instead of exporting CSVs between CRM, spreadsheet, and accounting tools at month
                end, Propily matches bank lines directly to tenancies and tracks every deposit and
                arrears item in real time.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {FINANCE_CHECKLIST.map((point) => (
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
                    99.4%
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Auto-Matched Feeds</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-3xl">
                    1-Click
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Landlord Payouts</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-3xl">
                    0
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Manual Spreadsheets</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Compact 2-Column Banking Stack & Unique Reconciliation Waterfall UI Mockup */}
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
              Seamless Banking Rails &amp; Automated Ledgers
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
              Keep regulated client accounts, landlord statements, contractor deductions, and year-end
              HMRC exports connected without re-keying figures.
            </p>
          </motion.div>

          <div className="mt-9 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {/* Left Bento Card: Compact Banking Rail Tiles */}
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
                          className="h-5 w-auto max-w-[76px] object-contain"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2.5 sm:ml-6">
                    {STACK_ROW_TWO.map((item) => {
                      if (item.type === 'credas') {
                        return (
                          <div
                            key={item.name}
                            title={item.name}
                            className="flex h-11 items-center justify-center rounded-[3px] border border-[#2C3135] bg-[#3A3E42] px-3.5 transition-transform duration-150 hover:-translate-y-0.5"
                          >
                            <img
                              src="/assets/aistudio/credas__1__154a0ff7.png"
                              alt="Credas"
                              referrerPolicy="no-referrer"
                              className="h-4 w-auto object-contain"
                            />
                          </div>
                        );
                      }
                      return (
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
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 pt-1">
                  <h3 className="text-base font-semibold text-black sm:text-lg">
                    Connected Client Accounts &amp; Payouts
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-black/75">
                    Reconcile daily transfers, generate statement emails through Gmail or Outlook, and
                    sync net payouts live into Landlord Portals.
                  </p>
                </div>
              </GradientBorderCard>
            </motion.div>

            {/* Right Bento Card: Compact Tabs + Unique Financial Reconciliation Receipt UI */}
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
                    {FINANCE_WORKFLOWS.map((item, idx) => {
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

                  {/* Live Reconciliation Waterfall Mockup */}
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
                            {activeWorkflow.headerTitle}
                          </span>
                          <span className="shrink-0 rounded-[3px] bg-[#EAF3EE] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#005B3A]">
                            {activeWorkflow.headerBadge}
                          </span>
                        </div>

                        <div className="mt-2 space-y-1 text-[11px]">
                          <div className="flex items-center justify-between px-1 py-0.5 text-black/75">
                            <span>{activeWorkflow.lineA}</span>
                            <span className="font-mono font-semibold text-black tabular-nums">
                              {activeWorkflow.valA}
                            </span>
                          </div>
                          <div className="flex items-center justify-between px-1 py-0.5 text-black/75">
                            <span>{activeWorkflow.lineB}</span>
                            <span className="font-mono font-semibold text-black tabular-nums">
                              {activeWorkflow.valB}
                            </span>
                          </div>
                          <div className="mt-1 flex items-center justify-between rounded-[3px] border border-[#009760] bg-[#EAF5EF] px-2.5 py-1.5 font-semibold text-[#005B3A]">
                            <span>{activeWorkflow.netLabel}</span>
                            <span className="font-mono tabular-nums">{activeWorkflow.netValue}</span>
                          </div>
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

      {/* 6. Module-Specific Depth: Interactive Split Calculator + Bank Feed Matching & RBAC HMRC Scope */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: HERO_EASE }}
          >
            <GradientBorderCard innerClassName="p-7 sm:p-10">
              <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
                <div>
                  <h2 className="text-2xl font-medium tracking-tight text-black sm:text-3xl">
                    The exact mathematical split. No manual calculation.
                  </h2>
                  <p className="mt-1 text-xs text-black/65">
                    Inspect a live tenancy calculation across gross rent, fee, repair netting, and net payout
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {SPLIT_PRESETS.map((preset, idx) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSplitPresetIdx(idx)}
                      className={`cursor-pointer rounded-[3px] border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                        splitPresetIdx === idx
                          ? 'border-[#009760] bg-[#005B3A] text-white'
                          : 'border-[#DDE5E0] bg-white text-black/75 hover:border-[#009760]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSplit.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: HERO_EASE }}
                  className="mt-7 grid grid-cols-1 items-center gap-4 text-center md:grid-cols-7"
                >
                  <div className="rounded-[3px] border border-[#DDE5E0] bg-white p-4 md:col-span-1">
                    <p className="text-xs font-semibold text-black/70">Rent Received</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-black tabular-nums">
                      {activeSplit.gross}
                    </p>
                    <p className="mt-0.5 text-[11px] text-black/65">{activeSplit.grossSub}</p>
                  </div>
                  <span className="font-mono text-2xl font-semibold text-[#009760]">-</span>
                  <div className="rounded-[3px] border border-[#DDE5E0] bg-white p-4 md:col-span-1">
                    <p className="text-xs font-semibold text-black/70">Management Fee</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-black tabular-nums">
                      {activeSplit.fee}
                    </p>
                    <p className="mt-0.5 text-[11px] text-black/65">{activeSplit.feeSub}</p>
                  </div>
                  <span className="font-mono text-2xl font-semibold text-[#009760]">-</span>
                  <div className="rounded-[3px] border border-[#DDE5E0] bg-white p-4 md:col-span-1">
                    <p className="text-xs font-semibold text-black/70">Maintenance</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-black tabular-nums">
                      {activeSplit.repair}
                    </p>
                    <p className="mt-0.5 text-[11px] text-black/65">{activeSplit.repairSub}</p>
                  </div>
                  <span className="font-mono text-2xl font-semibold text-[#009760]">=</span>
                  <div className="rounded-[3px] border border-[#009760] bg-[#EAF5EF] p-4 md:col-span-1">
                    <p className="text-xs font-semibold text-[#005B3A]">Landlord Payout</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#005B3A] tabular-nums">
                      {activeSplit.net}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#005B3A]">
                      {activeSplit.netSub}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </GradientBorderCard>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Interactive Bank Feed Matching Card */}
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
                    <p className="text-sm font-semibold text-black">Live Bank Feed Matching</p>
                    <p className="text-xs text-black/65">
                      Click the flagged deposit to match it to a tenancy
                    </p>
                  </div>
                  <span
                    className={`rounded-[3px] px-2.5 py-1 font-mono text-[10px] font-semibold ${
                      matchedMissingPayment
                        ? 'bg-[#EAF3EE] text-[#005B3A]'
                        : 'bg-[#FDF3E3] text-[#9A5B00]'
                    }`}
                  >
                    {matchedMissingPayment ? '4 Matched · 0 Review' : '3 Matched · 1 Review'}
                  </span>
                </div>

                <div className="mt-4 divide-y divide-[#EDF2EF] rounded-[3px] border border-[#DDE5E0] bg-white px-4">
                  {[
                    {
                      amount: '£2,300.00 · Sarah J.',
                      address: '12 Oak Lane',
                      status: 'MATCHED',
                      statusClass: 'bg-[#EAF3EE] text-[#005B3A]',
                    },
                    {
                      amount: '£1,800.00 · Mark D.',
                      address: '45 High Street',
                      status: 'MATCHED',
                      statusClass: 'bg-[#EAF3EE] text-[#005B3A]',
                    },
                    {
                      amount: '£1,250.00 · Emily R.',
                      address: '7 Church View',
                      status: 'MATCHED',
                      statusClass: 'bg-[#EAF3EE] text-[#005B3A]',
                    },
                  ].map((row) => (
                    <div key={row.amount} className="flex items-center justify-between gap-3 py-3">
                      <div>
                        <p className="text-sm font-semibold text-black tabular-nums">{row.amount}</p>
                        <p className="text-xs text-black/70">{row.address}</p>
                      </div>
                      <span
                        className={`rounded-[3px] px-2.5 py-1 font-mono text-[10px] font-semibold ${row.statusClass}`}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}

                  <div className="flex items-center justify-between gap-3 py-3">
                    <div>
                      <p className="text-sm font-semibold text-black tabular-nums">
                        {matchedMissingPayment
                          ? '£2,100.00 · Bank Deposit #BK-8821'
                          : '£2,100.00 · Bank Deposit #BK-8821'}
                      </p>
                      <p className="text-xs text-black/70">
                        {matchedMissingPayment
                          ? 'Matched · 84 High Street tenancy ledger'
                          : 'Reference missing · Hold in protected suspense'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMatchedMissingPayment((prev) => !prev)}
                      className={`cursor-pointer rounded-[3px] px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                        matchedMissingPayment
                          ? 'bg-[#EAF3EE] text-[#005B3A] hover:bg-[#D5EBE0]'
                          : 'bg-[#FDF3E3] text-[#9A5B00] ring-1 ring-[#D97706]/40 hover:bg-[#FDE68A]/50'
                      }`}
                    >
                      {matchedMissingPayment ? 'Matched · High St' : 'Reconcile £2,100'}
                    </button>
                  </div>
                </div>
              </GradientBorderCard>
            </motion.div>

            {/* Interactive Accounting & HMRC Access Scope Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: HERO_EASE }}
              className="h-full"
            >
              <GradientBorderCard innerClassName="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE5E0] pb-3.5">
                    <div>
                      <p className="text-sm font-semibold text-black">
                        Accounting &amp; HMRC Access Scope
                      </p>
                      <p className="text-xs text-black/65">
                        Select a role to inspect exact ledger visibility
                      </p>
                    </div>
                    <span className="rounded-[3px] bg-[#EAF3EE] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#005B3A]">
                      RBAC Locked
                    </span>
                  </div>

                  {/* Role Selector Pills */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {ACCESS_ROLES.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveAccessRoleIdx(idx)}
                        className={`cursor-pointer rounded-[3px] border px-3 py-1 text-xs font-semibold transition-colors ${
                          activeAccessRoleIdx === idx
                            ? 'border-[#009760] bg-[#005B3A] text-white'
                            : 'border-[#DDE5E0] bg-white text-black/75 hover:border-[#009760]'
                        }`}
                      >
                        {item.tab}
                      </button>
                    ))}
                  </div>

                  <div className="mt-3.5 space-y-2.5">
                    {ACCESS_ROLES.map((item, idx) => {
                      const isSelected = activeAccessRoleIdx === idx;
                      return (
                        <button
                          key={item.role}
                          type="button"
                          onClick={() => setActiveAccessRoleIdx(idx)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-[3px] border px-4 py-2.5 text-left transition-colors ${
                            isSelected
                              ? 'border-[#009760] bg-[#EAF5EF]'
                              : 'border-[#DDE5E0] bg-white hover:border-[#009760]/60'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-semibold text-black">{item.role}</p>
                            <p className="mt-0.5 text-xs text-black/70">{item.scope}</p>
                          </div>
                          <span
                            className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${
                              item.allowed
                                ? 'bg-[#EAF3EE] text-[#009760]'
                                : 'bg-[#FCEAEA] text-[#B42318]'
                            }`}
                          >
                            {item.allowed ? (
                              <Check className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <X className="h-4 w-4" aria-hidden="true" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeAccessRole.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: HERO_EASE }}
                      className="mt-3 rounded-[3px] border border-[#CFE3D8] bg-white px-3.5 py-2.5 text-xs text-black/80"
                    >
                      <span className="font-semibold text-[#005B3A]">{activeAccessRole.tab} scope: </span>
                      {activeAccessRole.summary}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </GradientBorderCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. Dark-Emerald Regulated Foundation (3 Cards in 1 Row matching site card system) */}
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
              Zero client money risk. Built on a regulated foundation.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D8EFE5]">
              Propily is delivered alongside regulated banking rails. We reconcile, split, and
              instruct while money stays strictly in your regulated accounts.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldAlert,
                title: 'No Payments Licence Needed',
                detail:
                  'Propily never holds, touches, or pools client money directly, keeping client deposits and rent ring-fenced.',
              },
              {
                icon: Landmark,
                title: 'Money Stays in Your Accounts',
                detail:
                  'Funds move strictly between your agency’s own regulated accounts and landlords while Propily handles calculation and audit.',
              },
              {
                icon: FileCheck2,
                title: 'You Retain Legal Duties',
                detail:
                  'Complete client money protection audit trails, bank feed timestamps, and itemised deduction notes ready on demand.',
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
                  className="group rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/45 via-white/15 to-[#16C784]/55 p-[1px] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#7AE8BE]/80 hover:via-white/25 hover:to-[#16C784]/90"
                >
                  <div className="flex h-full flex-col rounded-[2px] bg-gradient-to-br from-[#092C20] via-[#062017] to-[#03140E] p-7">
                    <Icon className="h-8 w-8 text-white" strokeWidth={1.65} aria-hidden="true" />
                    <h3 className="mt-7 text-xl font-medium text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#D8EFE5]">{item.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <SubpageFaq
        subtitle="Everything finance directors and agency owners ask about reconciliation, deductions, and HMRC exports."
        items={FINANCE_FAQS}
        onOpenDemo={onOpenDemo}
      />

      <SubpageBottomCta
        heading="Stop chasing spreadsheets. Let Propily reconcile, split, and pay."
        onOpenDemo={onOpenDemo}
      />
    </div>
  );
}
