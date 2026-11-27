'use client';

import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileCheck2,
  FileSignature,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { AppPage, FaqItem } from '../data/propilyContent';
import { GradientBorderCard, SubpageBottomCta, SubpageFaq } from './PageChrome';

interface LettingsCompliancePageProps {
  onOpenDemo: () => void;
  onNavigatePage?: (page: AppPage) => void;
}

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const COMPLIANCE_PARTNERS = [
  { name: 'Credas', type: 'credas' as const },
  { name: 'UK GDPR', type: 'gdpr' as const },
  { name: 'Gmail', type: 'icon' as const, logo: '/assets/aistudio/gmail_8697fc71.png' },
  { name: 'Outlook', type: 'icon' as const, logo: '/assets/aistudio/outlook_8fe6a73c.png' },
  { name: 'WhatsApp', type: 'wordmark' as const, logo: '/assets/aistudio/whatsapp_3c613795.png' },
];

const COMPLIANCE_CAPABILITIES = [
  {
    icon: FileCheck2,
    title: 'Deals & Tenancy Spine',
    desc: 'Every agreed deal creates one immutable record uniting rent, deposits, certificates, and parties.',
  },
  {
    icon: Lock,
    title: 'Hard Compliance Gates',
    desc: 'Block tenancy progression automatically whenever Right to Rent or Credas AML checks are missing.',
  },
  {
    icon: FileSignature,
    title: '4-Min Self-Hosted E-Sign',
    desc: 'Generate ASTs from approved templates and collect landlord and tenant signatures inside Propily.',
  },
  {
    icon: AlertTriangle,
    title: 'Proactive Expiry Alerts',
    desc: 'Track EPCs, Gas Safety CP12, EICR, and HMO licences months before statutory deadlines lapse.',
  },
];

const AUDIT_BARS = [
  { label: 'Right to Rent', value: '100%', width: '100%' },
  { label: 'Credas AML', value: '98.0%', width: '98%' },
  { label: 'EICR (5-Yr)', value: '96.0%', width: '96%' },
  { label: 'Gas Safety CP12', value: '94.2%', width: '94%' },
];

const AUDIT_CHECKLIST = [
  'Timestamped Deposit Evidence',
  'Credas Identity & AML Sync',
  'Self-Hosted AST Signatures',
  'Automated Renewal Reminders',
];

const STACK_ROW_ONE = [
  { name: 'Credas', type: 'credas' as const },
  { name: 'UK GDPR', type: 'gdpr' as const },
  { name: 'WhatsApp', type: 'img' as const, logo: '/assets/aistudio/whatsapp_3c613795.png' },
];

const STACK_ROW_TWO = [
  { name: 'Gmail', logo: '/assets/aistudio/gmail_8697fc71.png' },
  { name: 'Outlook', logo: '/assets/aistudio/outlook_8fe6a73c.png' },
  { name: 'Google Calendar', logo: '/assets/aistudio/gcal_a3c7ae84.png' },
  { name: 'Stripe', logo: '/assets/aistudio/stripe_224e397e.png' },
];

interface ComplianceWorkflowStep {
  id: string;
  step: string;
  icon: LucideIcon;
  label: string;
  recordTitle: string;
  gateStatus: string;
  progressPct: string;
  gateItems: { name: string; badge: string; ok: boolean }[];
  detail: string;
}

const COMPLIANCE_WORKFLOWS: ComplianceWorkflowStep[] = [
  {
    id: 'spine',
    step: '01',
    icon: FileCheck2,
    label: '01. Tenancy Spine Created',
    recordTitle: '12 Oak Lane · Emma Clarke',
    gateStatus: 'AST & DPS Linked',
    progressPct: '100%',
    gateItems: [
      { name: 'Master Tenancy Dates & Rent (£2,300 pcm)', badge: 'Locked', ok: true },
      { name: 'Deposit Protection ID (#DPS-99482)', badge: 'Stored', ok: true },
    ],
    detail:
      'Agreed offers auto-generate the master tenancy record holding property, dates, deposit scheme, and statutory files.',
  },
  {
    id: 'gate',
    step: '02',
    icon: ShieldCheck,
    label: '02. Right to Rent & AML',
    recordTitle: 'Statutory Pre-Move-In Gate',
    gateStatus: 'Hard Gate Active',
    progressPct: '85%',
    gateItems: [
      { name: 'Credas AML Biometric & Sanction Hash', badge: 'Verified', ok: true },
      { name: 'UK Right to Rent Share Code', badge: 'Verified', ok: true },
    ],
    detail:
      'Runs verifiable Credas AML and UK Right to Rent checks as hard gates before contract release is unlocked.',
  },
  {
    id: 'esign',
    step: '03',
    icon: FileSignature,
    label: '03. Self-Hosted E-Sign',
    recordTitle: '12-Month Assured Shorthold Tenancy',
    gateStatus: 'Signed in 4m 12s',
    progressPct: '100%',
    gateItems: [
      { name: 'Tenant Signature · Emma Clarke', badge: '14 Oct · 15:47', ok: true },
      { name: 'Landlord Counter-Signature · Collins', badge: '14 Oct · 15:51', ok: true },
    ],
    detail:
      'Collects tenant and landlord signatures directly inside Propily with zero per-envelope third-party fees.',
  },
  {
    id: 'expiry',
    step: '04',
    icon: AlertTriangle,
    label: '04. Expiry Renewal Queue',
    recordTitle: 'Statutory Portfolio Watch',
    gateStatus: '1 Renewal Queued',
    progressPct: '92%',
    gateItems: [
      { name: '5 Brookhill · Gas Safety CP12', badge: 'Due 14 Days', ok: false },
      { name: '12 Oak Lane · EICR 5-Year Audit', badge: 'Valid 2028', ok: true },
    ],
    detail:
      'Surfaces expiring Gas Safety CP12, EPC, EICR, and selective licences onto Today before legal deadlines hit.',
  },
];

const COMPLIANCE_FAQS: FaqItem[] = [
  {
    question: 'Can I upload existing documents and certificates?',
    answer:
      'Yes. Existing EPCs, Gas Safety (CP12), EICR reports, HMO licences, and signed ASTs can be uploaded directly onto the property or tenancy record with automatic expiry tracking.',
  },
  {
    question: 'What happens if a compliance check is missing?',
    answer:
      'Right to Rent and AML verification act as hard gates inside the tenancy workflow. Propily alerts the team and refuses to advance the tenancy to completion while mandatory checks are outstanding.',
  },
  {
    question: 'Does the e-signature cost extra?',
    answer:
      'No. Propily’s self-hosted e-signature desk is included in every branch plan with zero per-envelope fees or external third-party software subscriptions.',
  },
  {
    question: 'Do tenants and landlords see these documents?',
    answer:
      'Yes. Signed agreements, deposit protection certificates, and safety records automatically publish into the Tenant and Landlord Portals under strict role permissions.',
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

export default function LettingsCompliancePage({
  onOpenDemo,
  onNavigatePage,
}: LettingsCompliancePageProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(0);
  const [empRefVerified, setEmpRefVerified] = useState(false);
  const [expiryFilter, setExpiryFilter] = useState<'all' | 'expiring'>('all');
  const activeWorkflow = COMPLIANCE_WORKFLOWS[activeWorkflowIdx];

  return (
    <div className="overflow-x-clip bg-white">
      {/* 1. Reference-Aligned Split Hero With Compliance Gauge & Portfolio Counter */}
      <section className="bg-white pb-10 pt-10 sm:pb-14 sm:pt-14 lg:pt-16">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#009760] uppercase">
                Deals, Referencing &amp; Compliance · Audit-Ready
              </p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: HERO_EASE }}
                className="mt-3 text-balance text-[clamp(2.35rem,4.2vw,3.65rem)] leading-[1.07] font-medium tracking-tight text-black"
              >
                Run Deals &amp; Lettings Without{' '}
                <span className="text-[#009760]">Compliance Gaps.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: HERO_EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-black/75 sm:text-lg"
              >
                Unify referencing, Credas AML, Right to Rent gates, AST e-signatures, and statutory
                certificate expiries on one defensible tenancy record.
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
                    onNavigatePage ? onNavigatePage('two-way-portals') : onOpenDemo()
                  }
                  className="inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#005B3A] bg-white px-6 text-[15px] font-semibold text-[#005B3A] transition-colors duration-150 hover:bg-[#005B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B3A] sm:w-auto"
                >
                  Explore Portals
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
                      alt="Agency operations lead portrait"
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
                    />
                    <img
                      src="/src/assets/images/hero_estate_director_1795008890246.jpg"
                      alt="Compliance manager portrait"
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
                    />
                  </div>
                  <p className="text-xs font-medium text-black/65">
                    Trusted by UK lettings teams · Hard statutory gatekeeping
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Visual Column: Audit Photo + 2 Floating Widgets */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.14, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative mx-auto max-w-[540px] lg:ml-auto lg:mr-0">
                <div className="relative h-[370px] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#EEF5F1] sm:h-[430px]">
                  <img
                    src="/src/assets/images/compliance_property_audit_1795185635088.jpg"
                    alt="Property manager reviewing tenancy keys and compliance checks inside a sunlit London flat"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-left"
                  />

                  {/* Top-Left Floating Semi-Circular Statutory Audit Gauge */}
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
                        aria-label="96 percent compliance audit score arc"
                      >
                        <path
                          d="M 11 54 A 44 44 0 0 1 99 54"
                          fill="none"
                          stroke="#E5ECE8"
                          strokeWidth="12"
                          strokeLinecap="round"
                        />
                        <motion.path
                          d="M 11 54 A 44 44 0 0 1 97 44"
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

                    <p className="mt-1 text-[11px] font-medium text-black/60">Statutory Audit</p>
                    <p className="mt-0.5 font-mono text-base font-semibold text-black tabular-nums sm:text-lg">
                      96% Valid
                    </p>
                    <div className="mt-1 flex items-center justify-between text-[10.5px]">
                      <span className="text-black/55">Hard Gates</span>
                      <span className="font-semibold text-[#009760] tabular-nums">100% Active</span>
                    </div>
                  </motion.div>

                  {/* Bottom-Right Floating Active Managed Properties Card */}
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
                    <p className="text-[11px] font-medium text-black/60">Audited Tenancies</p>
                    <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-[26px]">
                      142
                    </p>
                    <p className="mt-1 text-[10.5px] font-medium text-[#009760] tabular-nums">
                      0 Missing Legal Gates
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Reference-Aligned Supported Compliance Rails Strip */}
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
              Connected Compliance Rails
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-8">
              {COMPLIANCE_PARTNERS.map((partner) => {
                if (partner.type === 'credas') {
                  return (
                    <div
                      key={partner.name}
                      className="flex h-9 items-center justify-center rounded-[3px] bg-[#3A3E42] px-3 py-1.5 opacity-85 grayscale transition-all duration-150 hover:opacity-100 hover:grayscale-0"
                    >
                      <img
                        src="/assets/aistudio/credas__1__154a0ff7.png"
                        alt="Credas"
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

                if (partner.type === 'wordmark') {
                  return (
                    <div
                      key={partner.name}
                      className="flex items-center opacity-75 grayscale transition-all duration-150 hover:opacity-100 hover:grayscale-0"
                    >
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        referrerPolicy="no-referrer"
                        className="h-5 w-auto sm:h-[22px]"
                      />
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
              Deals Progressed Cleanly, Protected By Proof
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
              With Propily Deals &amp; Compliance, every referencing check, e-signature, and safety
              expiry sits on one enforceable timeline before move-in day.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPLIANCE_CAPABILITIES.map((item, idx) => {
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

      {/* 4. Reference-Aligned Split Overview With Overlaid Compliance Gate Bars Card */}
      <section className="bg-white py-14 sm:py-22">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Workspace Photo + Overlaid Gate Overview Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative h-[380px] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#EEF5F1] sm:h-[440px]">
                <img
                  src="/src/assets/images/solutions_agency_workspace_1795008891908.jpg"
                  alt="Property compliance specialist verifying signed AST contracts and statutory records"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />

                <div className="absolute left-3.5 right-3.5 top-3.5 max-w-[360px] rounded-[3px] border border-[#CFE3D8] bg-white/95 p-4 shadow-[0_14px_32px_rgba(0,40,25,0.14)] backdrop-blur-xs sm:left-6 sm:right-auto sm:top-6 sm:w-[345px] sm:p-5">
                  <p className="text-sm font-semibold text-black">
                    Compliance Gate Overview
                  </p>
                  <div className="mt-3.5 space-y-2.5">
                    {AUDIT_BARS.map((bar, idx) => (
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
                Enforceable Pre-Move-In Gates Across Every Branch
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-black/75">
                Instead of scattering passports, EPCs, and signed tenancy contracts across shared
                folders, Propily enforces mandatory legal gates directly inside the deal spine and
                publishes verified packs automatically to clients.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {AUDIT_CHECKLIST.map((point) => (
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
                    4 mins
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Median AST Signing</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-3xl">
                    100%
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Pre-Move-In Gates</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-3xl">
                    0
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Lapsed Certificates</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Compact 2-Column Compliance Stack & Unique Hard-Gate / E-Sign Inspector Mockup */}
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
              Seamless Referencing, E-Signing &amp; Audit Sync
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
              Run Credas AML, document vaults, and branch notifications from a single integrated
              tenancy timeline with zero extra e-signature fees.
            </p>
          </motion.div>

          <div className="mt-9 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {/* Left Bento Card: Compact Compliance Stack Tiles */}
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
                    {STACK_ROW_ONE.map((item) => {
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
                      if (item.type === 'gdpr') {
                        return (
                          <div
                            key={item.name}
                            title={item.name}
                            className="flex h-11 items-center gap-1.5 rounded-[3px] border border-[#DDE5E0] bg-[#F8FBF9] px-3 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#009760]/60"
                          >
                            <UkGdprSvg className="h-5 w-5 text-[#005B3A]" />
                            <span className="text-[11px] font-semibold text-black">UK GDPR</span>
                          </div>
                        );
                      }
                      return (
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
                      );
                    })}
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
                    Verifiable Referencing &amp; Document Vaults
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-black/75">
                    Keep Credas checks, UK GDPR logs, signed leases, and deposit certificates synced
                    live across agency teams and client portals.
                  </p>
                </div>
              </GradientBorderCard>
            </motion.div>

            {/* Right Bento Card: Compact Stage Tabs + Unique Hard-Gate & E-Sign Inspector Mockup */}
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
                    {COMPLIANCE_WORKFLOWS.map((item, idx) => {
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

                  {/* Live Compliance Gate & Signature Verification Card */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeWorkflow.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: HERO_EASE }}
                    >
                      <div className="mt-3 rounded-[3px] border border-[#CFE3D8] bg-white p-3.5 shadow-[0_6px_18px_rgba(0,40,25,0.06)]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-xs font-semibold text-black">
                            {activeWorkflow.recordTitle}
                          </span>
                          <span className="shrink-0 rounded-[3px] bg-[#EAF3EE] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#005B3A]">
                            {activeWorkflow.gateStatus}
                          </span>
                        </div>

                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-[2px] bg-[#E6EEEA]">
                          <motion.div
                            initial={prefersReducedMotion ? false : { width: '0%' }}
                            animate={{ width: activeWorkflow.progressPct }}
                            transition={{ duration: 0.45, ease: HERO_EASE }}
                            className="h-full rounded-[2px] bg-[#009760]"
                          />
                        </div>

                        <div className="mt-2.5 space-y-1.5 text-[11px]">
                          {activeWorkflow.gateItems.map((row) => (
                            <div
                              key={row.name}
                              className="flex items-center justify-between gap-2 rounded-[3px] border border-[#E6EDE9] bg-[#F8FBF9] px-2.5 py-1.5"
                            >
                              <span className="truncate font-medium text-black">{row.name}</span>
                              <span
                                className={`shrink-0 rounded-[3px] px-1.5 py-0.5 font-mono text-[9.5px] font-semibold ${
                                  row.ok
                                    ? 'bg-[#EAF3EE] text-[#005B3A]'
                                    : 'bg-[#FDF3E3] text-[#9A5B00]'
                                }`}
                              >
                                {row.badge}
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

      {/* 6. Solid Dark Section: Defensible Record & Live Statutory Checklists */}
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
              The Defensible Record When Anything Is Challenged
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-[#D8EFE5] sm:text-base">
              In UK lettings, proof is everything. Propily builds a timestamped audit trail for
              every property, tenant check, and agreement.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Users,
                title: 'Defence Against Disputes',
                detail:
                  'Hold a timestamped record of every check-in inventory, photo, signed AST, and deposit deduction note in one place.',
              },
              {
                icon: ShieldCheck,
                title: 'A Shield Against Fines',
                detail:
                  'Right to Rent and AML verification act as hard gates. Nothing progresses to completion while legal checks stay incomplete.',
              },
              {
                icon: FileCheck2,
                title: 'Proof For Landlords',
                detail:
                  'Landlords see real-time compliance status, safety expiry dates, and inspection history straight from their portal.',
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
                  <div className="flex h-full flex-col rounded-[2px] bg-gradient-to-br from-[#092C20] via-[#062017] to-[#03140E] p-6 sm:p-7">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/20 bg-white/10 text-[#7AE8BE]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#D8EFE5]">{item.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Dark Two-Column Interactive Deal Spine & Expiry Snapshot */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: HERO_EASE }}
              className="rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/45 via-white/15 to-[#16C784]/55 p-[1px]"
            >
              <div className="h-full rounded-[2px] bg-gradient-to-br from-[#092C20] via-[#062017] to-[#03140E] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3.5">
                  <div>
                    <p className="text-sm font-semibold text-white">Tenancy Spine · 12 Oak Lane</p>
                    <p className="text-xs text-[#D8EFE5]/80">Emma Clarke · Agreed £2,300 pcm</p>
                  </div>
                  <span
                    className={`rounded-[3px] px-2.5 py-1 font-mono text-[10px] font-semibold ${
                      empRefVerified
                        ? 'bg-[#16C784]/25 text-[#7AE8BE]'
                        : 'bg-[#F59E0B]/20 text-[#FCD34D]'
                    }`}
                  >
                    {empRefVerified ? '4/4 Ready to Move In' : '3/4 Hard Gate Held'}
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {[
                    { name: 'Right to Rent (Share Code)', status: 'Verified', ok: true },
                    { name: 'Credas AML Identity Check', status: 'Verified', ok: true },
                    { name: 'Self-Hosted AST E-Signature', status: 'Signed · 4m', ok: true },
                  ].map((check) => (
                    <div
                      key={check.name}
                      className="flex items-center justify-between rounded-[3px] border border-white/15 bg-black/30 px-4 py-2.5"
                    >
                      <span className="text-xs font-semibold text-white sm:text-sm">
                        {check.name}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#16C784]/20 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#7AE8BE]">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        {check.status}
                      </span>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => setEmpRefVerified((prev) => !prev)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-[3px] border border-white/25 bg-black/40 px-4 py-2.5 text-left transition-colors hover:border-[#49FCA6]"
                  >
                    <span className="text-xs font-semibold text-white sm:text-sm">
                      Employment &amp; Landlord Ref
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1 font-mono text-[10px] font-semibold ${
                        empRefVerified
                          ? 'bg-[#16C784]/20 text-[#7AE8BE]'
                          : 'bg-[#F59E0B]/20 text-[#FCD34D]'
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {empRefVerified ? 'Verified (Click to reset)' : 'Verify Ref'}
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: HERO_EASE }}
              className="rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/45 via-white/15 to-[#16C784]/55 p-[1px]"
            >
              <div className="h-full rounded-[2px] bg-gradient-to-br from-[#092C20] via-[#062017] to-[#03140E] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3.5">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Statutory Expiry &amp; Renewal Watch
                    </p>
                    <p className="text-xs text-[#D8EFE5]/80">Automated Today alert queue</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setExpiryFilter('all')}
                      className={`cursor-pointer rounded-[3px] px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                        expiryFilter === 'all'
                          ? 'bg-[#16C784] text-[#020A07]'
                          : 'border border-white/20 text-[#D8EFE5] hover:border-[#49FCA6]/60'
                      }`}
                    >
                      All (4)
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpiryFilter('expiring')}
                      className={`cursor-pointer rounded-[3px] px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                        expiryFilter === 'expiring'
                          ? 'bg-[#F59E0B] text-[#020A07]'
                          : 'border border-white/20 text-[#FCD34D] hover:border-[#F59E0B]'
                      }`}
                    >
                      Due (1)
                    </button>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5 text-xs">
                  <AnimatePresence mode="popLayout">
                    {[
                      {
                        doc: 'EPC Certificate',
                        status: 'Valid',
                        exp: '14 Nov 2032',
                        expiring: false,
                        cls: 'bg-[#16C784]/20 text-[#7AE8BE]',
                      },
                      {
                        doc: 'Gas Safety (CP12)',
                        status: 'Expiring',
                        exp: 'Due in 14 days',
                        expiring: true,
                        cls: 'bg-[#F59E0B]/20 text-[#FCD34D]',
                      },
                      {
                        doc: 'EICR (Electrical)',
                        status: 'Valid',
                        exp: '08 Jun 2028',
                        expiring: false,
                        cls: 'bg-[#16C784]/20 text-[#7AE8BE]',
                      },
                      {
                        doc: 'Deposit Certificate',
                        status: 'Protected',
                        exp: 'DPS #99482',
                        expiring: false,
                        cls: 'bg-[#16C784]/20 text-[#7AE8BE]',
                      },
                    ]
                      .filter((r) => expiryFilter === 'all' || r.expiring)
                      .map((row) => (
                        <motion.div
                          key={row.doc}
                          layout
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: HERO_EASE }}
                          className="flex items-center justify-between gap-2 rounded-[3px] border border-white/15 bg-black/30 px-4 py-2.5"
                        >
                          <span className="font-semibold text-white">{row.doc}</span>
                          <span className={`rounded-[3px] px-2 py-0.5 font-mono text-[10px] font-semibold ${row.cls}`}>
                            {row.status}
                          </span>
                          <span className="font-mono text-[11px] text-[#D8EFE5] tabular-nums">
                            {row.exp}
                          </span>
                        </motion.div>
                      ))}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <SubpageFaq
        subtitle="Answers on document storage, statutory Right to Rent gates, and self-hosted e-signatures."
        items={COMPLIANCE_FAQS}
        onOpenDemo={onOpenDemo}
      />

      <SubpageBottomCta
        heading="Run every tenancy with a complete, enforceable audit trail. Never miss an expiry again."
        onOpenDemo={onOpenDemo}
      />
    </div>
  );
}
