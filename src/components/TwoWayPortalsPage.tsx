'use client';

import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Camera,
  CheckCircle2,
  FileText,
  Home,
  MessageSquare,
  Receipt,
  Smartphone,
  Sparkles,
  Star,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { FaqItem } from '../data/propilyContent';
import { GradientBorderCard, SubpageBottomCta, SubpageFaq } from './PageChrome';

interface TwoWayPortalsPageProps {
  onOpenDemo: () => void;
  onOpenPortal: (type: 'landlord' | 'tenant') => void;
}

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const PORTAL_CHANNELS = [
  { name: 'WhatsApp', type: 'wordmark' as const, logo: '/assets/aistudio/whatsapp_3c613795.png' },
  { name: 'Gmail', type: 'icon' as const, logo: '/assets/aistudio/gmail_8697fc71.png' },
  { name: 'Outlook', type: 'icon' as const, logo: '/assets/aistudio/outlook_8fe6a73c.png' },
  { name: 'Credas', type: 'credas' as const },
  { name: 'Stripe', type: 'icon' as const, logo: '/assets/aistudio/stripe_224e397e.png' },
];

const PORTAL_CAPABILITIES = [
  {
    icon: Receipt,
    title: 'Live Landlord Statements',
    desc: 'Owners inspect monthly rent receipts, approved repair deductions, and payout batches 24/7.',
  },
  {
    icon: Camera,
    title: 'Photo Repair Reporting',
    desc: 'Renters submit issues with mobile photos directly onto your CRM Maintenance queue.',
  },
  {
    icon: FileText,
    title: 'Self-Service Safety Vault',
    desc: 'Signed ASTs, deposit certificates, Gas Safety CP12, and EICRs stay ready to download.',
  },
  {
    icon: MessageSquare,
    title: 'Direct CRM Inbox Thread',
    desc: 'Every portal reply syncs back to the branch inbox with zero external chat fragmentation.',
  },
];

const RESOLUTION_BARS = [
  { label: 'Self-Served Docs', value: '92.4%', width: '92%' },
  { label: 'Quote Approvals', value: '88.1%', width: '88%' },
  { label: 'Photo Repairs', value: '84.6%', width: '85%' },
  { label: 'Statement Views', value: '96.0%', width: '96%' },
];

const LOOP_CHECKLIST = [
  'Live Maintenance Photo Uploads',
  '1-Tap Landlord Quote Approval',
  'Unified Branch CRM Inbox Sync',
  'Automatic Statement Publishing',
];

const STACK_ROW_ONE = [
  { name: 'WhatsApp', type: 'img' as const, logo: '/assets/aistudio/whatsapp_3c613795.png' },
  { name: 'Gmail', type: 'img' as const, logo: '/assets/aistudio/gmail_8697fc71.png' },
  { name: 'Outlook', type: 'img' as const, logo: '/assets/aistudio/outlook_8fe6a73c.png' },
];

const STACK_ROW_TWO = [
  { name: 'Google Calendar', type: 'img' as const, logo: '/assets/aistudio/gcal_a3c7ae84.png' },
  { name: 'Stripe', type: 'img' as const, logo: '/assets/aistudio/stripe_224e397e.png' },
  { name: 'Credas', type: 'credas' as const },
];

interface PortalWorkflowStep {
  id: string;
  step: string;
  icon: LucideIcon;
  label: string;
  tenantTitle: string;
  tenantBadge: string;
  landlordTitle: string;
  landlordBadge: string;
  syncNote: string;
  detail: string;
}

const PORTAL_WORKFLOWS: PortalWorkflowStep[] = [
  {
    id: 'report',
    step: '01',
    icon: Camera,
    label: '01. Photo Repair Logged',
    tenantTitle: 'Sarah J. · Boiler Pressure Fault',
    tenantBadge: '2 Photos Sent',
    landlordTitle: 'Mr. Collins · Owner Notified',
    landlordBadge: 'Live Alert',
    syncNote: 'Created CRM Maintenance Ticket #408',
    detail:
      'Tenants report boiler or plumbing issues from mobile with attached photos, creating a live maintenance ticket.',
  },
  {
    id: 'quote',
    step: '02',
    icon: Wrench,
    label: '02. Contractor Quote Synced',
    tenantTitle: 'Heating Engineer Slot · Thu 10am',
    tenantBadge: 'SMS Queued',
    landlordTitle: 'Diagnostic Quote · £104.00',
    landlordBadge: '1-Tap Approve',
    syncNote: 'Property manager synced quote directly to owner portal',
    detail:
      'Assigned property manager requests a quote and pushes itemised repair options straight to the landlord portal.',
  },
  {
    id: 'approve',
    step: '03',
    icon: CheckCircle2,
    label: '03. Landlord Approves',
    tenantTitle: 'Repair Confirmed · Keys Ready',
    tenantBadge: 'Approved',
    landlordTitle: 'Authorised £104.00 at 14:18',
    landlordBadge: 'Timestamped',
    syncNote: 'Approval saved on immutable tenancy timeline',
    detail:
      'Property owner approves contractor work in one click with a timestamped authorisation saved on the tenancy record.',
  },
  {
    id: 'statement',
    step: '04',
    icon: Receipt,
    label: '04. Statement Updates',
    tenantTitle: 'Boiler Signed Off · 100% Fixed',
    tenantBadge: 'Closed',
    landlordTitle: 'Next Payout · £1,920.00 Net',
    landlordBadge: 'PDF Ready',
    syncNote: 'Approved invoice netted onto live monthly statement',
    detail:
      'Once closed, the approved invoice nets cleanly onto the live landlord statement with zero manual reconciliation.',
  },
];

const SYNC_SIMULATOR_STAGES = [
  {
    id: 'logged',
    label: '01 Repair Logged',
    tenantTitle: 'Sarah J. · Repair: Boiler inspection',
    tenantSub: '2 photos uploaded · Job #MNT-408 queued',
    landlordTitle: 'Mr. Collins · Live portal alert',
    landlordSub: 'Awaiting heating engineer quote upload',
  },
  {
    id: 'approved',
    label: '02 Quote Approved',
    tenantTitle: 'Ace Heating · Confirmed Thu 10:00',
    tenantSub: 'SMS access reminder scheduled automatically',
    landlordTitle: 'Quote #408 Approved (£104.00)',
    landlordSub: 'Timestamped authorisation saved by owner',
  },
  {
    id: 'updated',
    label: '03 Statement Updated',
    tenantTitle: 'Boiler Signed Off · Ticket Closed',
    tenantSub: 'Completion certificate saved to tenancy vault',
    landlordTitle: 'Mark D. · Statement £1,920.00 net',
    landlordSub: 'Approved deduction synced onto payout ledger',
  },
] as const;

const PORTALS_FAQS: FaqItem[] = [
  {
    question: 'How does a landlord or tenant get a login?',
    answer:
      'As soon as a property or tenancy goes live inside Propily, secure self-service portal invites can be dispatched automatically by email or SMS with zero manual account creation.',
  },
  {
    question: 'What happens when a tenant reports a repair?',
    answer:
      'The repair request with uploaded photos enters your CRM Maintenance queue immediately, notifies the assigned property manager, and appears in real time inside the landlord’s portal.',
  },
  {
    question: 'Can landlords see the full financial breakdown?',
    answer:
      'Yes. Landlords can inspect monthly rental income, approved repair deductions, agency management fees, and downloadable payout statements anytime without calling your accounts team.',
  },
  {
    question: 'Will we still see what’s being said?',
    answer:
      'Every message exchanged in either portal lands straight inside your agency’s unified CRM Inbox, preserving a complete branch-scoped audit trail.',
  },
];

export default function TwoWayPortalsPage({
  onOpenDemo,
  onOpenPortal,
}: TwoWayPortalsPageProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(0);
  const [syncStageIdx, setSyncStageIdx] = useState(0);
  const activeWorkflow = PORTAL_WORKFLOWS[activeWorkflowIdx];
  const activeSyncStage = SYNC_SIMULATOR_STAGES[syncStageIdx];

  return (
    <div className="overflow-x-clip bg-white">
      {/* 1. Reference-Aligned Split Hero With Adoption Gauge & Interactive Client Card */}
      <section className="bg-white pb-10 pt-10 sm:pb-14 sm:pt-14 lg:pt-16">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#009760] uppercase">
                Client &amp; Landlord Portals · Live Two-Way Sync
              </p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: HERO_EASE }}
                className="mt-3 text-balance text-[clamp(2.35rem,4.2vw,3.65rem)] leading-[1.07] font-medium tracking-tight text-black"
              >
                Give Tenants and Landlords Clarity{' '}
                <span className="text-[#009760]">Without the Phone Tag.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: HERO_EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-black/75 sm:text-lg"
              >
                Connect property owners and residents directly to the same tenancy spine your branch
                uses for statements, safety documents, and photo repair approvals.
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
                  onClick={() => onOpenPortal('landlord')}
                  className="inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#005B3A] bg-white px-6 text-[15px] font-semibold text-[#005B3A] transition-colors duration-150 hover:bg-[#005B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B3A] sm:w-auto"
                >
                  Preview Landlord Portal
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
                      alt="Property manager portrait"
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
                    />
                  </div>
                  <p className="text-xs font-medium text-black/65">
                    62% fewer inbound status calls across managed portfolios
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Visual Column: Interior Photo + Adoption Gauge + Live Payout/Tenant Preview Widget */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.14, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative mx-auto max-w-[540px] lg:ml-auto lg:mr-0">
                <div className="relative h-[370px] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#EEF5F1] sm:h-[430px]">
                  <img
                    src="/src/assets/images/landlord_property_interior_1795008892193.jpg"
                    alt="Modern London apartment overlooking the skyline, managed through Propily Two-Way Portals"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />

                  {/* Top-Left Floating Semi-Circular Portal Adoption Gauge */}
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
                        aria-label="92 percent client self-service rate arc"
                      >
                        <path
                          d="M 11 54 A 44 44 0 0 1 99 54"
                          fill="none"
                          stroke="#E5ECE8"
                          strokeWidth="12"
                          strokeLinecap="round"
                        />
                        <motion.path
                          d="M 11 54 A 44 44 0 0 1 94 37"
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

                    <p className="mt-1 text-[11px] font-medium text-black/60">Self-Service Rate</p>
                    <p className="mt-0.5 font-mono text-base font-semibold text-black tabular-nums sm:text-lg">
                      92% Adoption
                    </p>
                    <div className="mt-1 flex items-center justify-between text-[10.5px]">
                      <span className="text-black/55">Call Drop</span>
                      <span className="font-semibold text-[#009760] tabular-nums">-62% Inbound</span>
                    </div>
                  </motion.div>

                  {/* Bottom-Right Interactive Landlord & Tenant Preview Widget */}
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
                    className="absolute bottom-3.5 right-3.5 w-[215px] rounded-[3px] border border-[#CFE3D8] bg-white p-3.5 shadow-[0_14px_30px_rgba(0,40,25,0.14)] sm:bottom-5 sm:right-5 sm:w-[244px]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-semibold text-black">Mr. Collins · Portfolio</p>
                      <span className="rounded-[3px] bg-[#EAF3EE] px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#005B3A]">
                        Live Sync
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-lg font-semibold tracking-tight text-black tabular-nums sm:text-xl">
                      £1,920.00 Net
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenPortal('landlord')}
                        className="cursor-pointer rounded-[3px] bg-[#009760] px-2 py-1.5 text-[10.5px] font-semibold text-white transition-colors hover:bg-[#005B3A]"
                      >
                        Landlord View
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenPortal('tenant')}
                        className="cursor-pointer rounded-[3px] border border-[#005B3A] bg-white px-2 py-1.5 text-[10.5px] font-semibold text-[#005B3A] transition-colors hover:bg-[#005B3A] hover:text-white"
                      >
                        Tenant View
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Reference-Aligned Connected Client Channels Strip */}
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
              Connected Portal Notifications
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-8">
              {PORTAL_CHANNELS.map((partner) => {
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
              Two Self-Service Portals, Zero Fragmented Updates
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
              Give tenants and landlords live access to statements, signed leases, and repair
              milestones without adding admin tickets for your team.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PORTAL_CAPABILITIES.map((item, idx) => {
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

      {/* 4. Reference-Aligned Split Overview With Overlaid Resolution Rate Bars */}
      <section className="bg-white py-14 sm:py-22">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Photo + Overlaid Portal Resolution Overview Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative h-[380px] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#EEF5F1] sm:h-[440px]">
                <img
                  src="/src/assets/images/viewing_agent_doorstep_1795185636339.jpg"
                  alt="London negotiator welcoming residents with instant portal access"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />

                <div className="absolute left-3.5 right-3.5 top-3.5 max-w-[360px] rounded-[3px] border border-[#CFE3D8] bg-white/95 p-4 shadow-[0_14px_32px_rgba(0,40,25,0.14)] backdrop-blur-xs sm:left-6 sm:right-auto sm:top-6 sm:w-[345px] sm:p-5">
                  <p className="text-sm font-semibold text-black">
                    Portal Resolution Overview
                  </p>
                  <div className="mt-3.5 space-y-2.5">
                    {RESOLUTION_BARS.map((bar, idx) => (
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
                The Two-Way Loop That Closes Communication Gaps
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-black/75">
                These are live two-way workspaces rather than static PDF folders. Repairs reported by
                residents enter Maintenance straight away, quote approvals sync back from landlords,
                and every thread remains inside your branch CRM Inbox.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {LOOP_CHECKLIST.map((point) => (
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
                    2
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Dedicated Portals</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-3xl">
                    100%
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Synced CRM Timeline</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-3xl">
                    -62%
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Status Phone Calls</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Compact 2-Column Connected Portals & Unique Two-Way Sync Card UI Mockup */}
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
              Live Portals Synced Across Maintenance &amp; Finance
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
              Trigger portal invites automatically on move-in and keep WhatsApp, email,
              referencing, and payout notifications flowing seamlessly.
            </p>
          </motion.div>

          <div className="mt-9 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {/* Left Bento Card: Compact Portal Notification Stack + Direct Portal Links */}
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
                    Two-Way Sync Across Every Channel
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-black/75">
                    Preview live landlord portfolio statements or mobile tenant repair reporting
                    directly from your browser.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenPortal('landlord')}
                      className="cursor-pointer rounded-[3px] bg-[#009760] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#005B3A]"
                    >
                      Preview Landlord Portal
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenPortal('tenant')}
                      className="cursor-pointer rounded-[3px] border border-[#005B3A] bg-white px-3.5 py-2 text-xs font-semibold text-[#005B3A] transition-colors hover:bg-[#005B3A] hover:text-white"
                    >
                      Preview Tenant Portal
                    </button>
                  </div>
                </div>
              </GradientBorderCard>
            </motion.div>

            {/* Right Bento Card: Compact Tabs + Unique Split Tenant-Landlord Live Sync Mockup */}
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
                    {PORTAL_WORKFLOWS.map((item, idx) => {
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

                  {/* Live Tenant <-> Landlord Two-Way Portal UI Mockup */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeWorkflow.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: HERO_EASE }}
                    >
                      <div className="mt-3 rounded-[3px] border border-[#CFE3D8] bg-white p-3.5 shadow-[0_6px_18px_rgba(0,40,25,0.06)]">
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          <div className="rounded-[3px] border border-[#E6EDE9] bg-[#F8FBF9] p-2.5">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[10px] font-semibold text-black/60 uppercase">
                                Tenant Portal
                              </span>
                              <span className="rounded-[3px] bg-[#EAF3EE] px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#005B3A]">
                                {activeWorkflow.tenantBadge}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-xs font-semibold text-black">
                              {activeWorkflow.tenantTitle}
                            </p>
                          </div>

                          <div className="rounded-[3px] border border-[#009760]/45 bg-[#EAF5EF] p-2.5">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[10px] font-semibold text-[#005B3A] uppercase">
                                Landlord Portal
                              </span>
                              <span className="rounded-[3px] bg-[#005B3A] px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-white">
                                {activeWorkflow.landlordBadge}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-xs font-semibold text-black">
                              {activeWorkflow.landlordTitle}
                            </p>
                          </div>
                        </div>

                        <div className="mt-2 flex items-center justify-center gap-1.5 rounded-[3px] border border-[#EDF2EF] bg-[#F6F9F7] px-2.5 py-1 text-[10.5px] font-medium text-[#005B3A]">
                          <ArrowLeftRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span className="truncate">{activeWorkflow.syncNote}</span>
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

      {/* 6. Module-Specific Depth: Distinct Portals & Interactive Two-Way Timeline Loop */}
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
              Two distinct portals. One connected system.
            </h2>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Landlord Clarity Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: HERO_EASE }}
              className="h-full"
            >
              <GradientBorderCard innerClassName="flex flex-col justify-between p-7 sm:p-8">
                <div>
                  <h3 className="text-2xl font-medium text-black">
                    Complete financial clarity for landlords.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-black/80 sm:text-base">
                    Give property owners a transparent, real-time view of their portfolio, rent
                    receipts, contractor approvals, and downloadable statements.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-black">
                    {[
                      'View every property and its full maintenance record.',
                      'Access transparent statements showing rent, fees, and deductions.',
                      'Receive instant notifications when an issue is raised or resolved.',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#009760]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onOpenPortal('landlord')}
                    className="cursor-pointer rounded-[3px] bg-[#009760] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005B3A]"
                  >
                    Preview Landlord Portal
                  </button>
                </div>
              </GradientBorderCard>
            </motion.div>

            {/* Tenant Self-Service Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: HERO_EASE }}
              className="h-full"
            >
              <GradientBorderCard innerClassName="flex flex-col justify-between p-7 sm:p-8">
                <div>
                  <h3 className="text-2xl font-medium text-black">
                    Self-service convenience for residents.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-black/80 sm:text-base">
                    Empower renters to manage their tenancy independently by logging photo repairs,
                    inspecting signed agreements, and viewing rent history anytime.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-black">
                    {[
                      'Log maintenance issues with photos and track contractor progress.',
                      'Inspect signed tenancy agreements, deposit certificates, and payment history.',
                      'Receive instant notifications when a repair slot or update is posted.',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#009760]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onOpenPortal('tenant')}
                    className="cursor-pointer rounded-[3px] bg-[#005B3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#009760]"
                  >
                    Preview Tenant Portal
                  </button>
                </div>
              </GradientBorderCard>
            </motion.div>
          </div>

          {/* Interactive Live Synced Activity Flow Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: HERO_EASE }}
            className="mt-6"
          >
            <GradientBorderCard innerClassName="p-6 sm:p-8">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h3 className="text-2xl font-medium text-black">
                    Synced live with every tenancy record.
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-black/80">
                    A repair submitted by a tenant or a quote approved by a landlord updates your
                    agency CRM and live payout statements automatically.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {SYNC_SIMULATOR_STAGES.map((stage, idx) => (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setSyncStageIdx(idx)}
                        className={`cursor-pointer rounded-[3px] border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                          syncStageIdx === idx
                            ? 'border-[#009760] bg-[#005B3A] text-white'
                            : 'border-[#DDE5E0] bg-white text-black/75 hover:border-[#009760]'
                        }`}
                      >
                        {stage.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSyncStage.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: HERO_EASE }}
                      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                    >
                      <div className="rounded-[3px] border border-[#DDE5E0] bg-white p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-black">Tenant Portal</span>
                          <ArrowLeftRight className="h-3.5 w-3.5 text-[#009760]" aria-hidden="true" />
                        </div>
                        <p className="mt-2 text-xs font-medium text-black">
                          {activeSyncStage.tenantTitle}
                        </p>
                        <p className="mt-1 text-[11px] text-black/70">{activeSyncStage.tenantSub}</p>
                      </div>

                      <div className="rounded-[3px] border border-[#009760] bg-[#EAF5EF] p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#005B3A]">Landlord Portal</span>
                          <ArrowLeftRight className="h-3.5 w-3.5 text-[#005B3A]" aria-hidden="true" />
                        </div>
                        <p className="mt-2 text-xs font-medium text-black">
                          {activeSyncStage.landlordTitle}
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-[#005B3A]">
                          {activeSyncStage.landlordSub}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </GradientBorderCard>
          </motion.div>
        </div>
      </section>

      {/* 7. Dark-Emerald Built for Every Role (3 Cards in One Row matching site card system) */}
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
              One shared platform, built for everyone on the tenancy.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D8EFE5]">
              Agents manage viewings on the move, tenants log issues in seconds, and landlords
              see every statement live.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Smartphone,
                title: 'For Agents',
                detail:
                  'Today’s viewings with directions, lead details before knocking on the door, and marking viewing outcomes from the doorstep.',
              },
              {
                icon: Home,
                title: 'For Tenants',
                detail:
                  'The portal in their pocket. A broken boiler gets logged cleanly with photos directly from their phone.',
              },
              {
                icon: Building2,
                title: 'For Landlords',
                detail:
                  'Their portfolio, statements, and approvals available anywhere. Every repair cost appears transparently in real time.',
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
        subtitle="Common questions about self-service landlord and tenant portals and real-time CRM syncing."
        items={PORTALS_FAQS}
        onOpenDemo={onOpenDemo}
      />

      <SubpageBottomCta
        heading="Give clients a premium self-service experience, without losing control of the record."
        onOpenDemo={onOpenDemo}
      />
    </div>
  );
}
