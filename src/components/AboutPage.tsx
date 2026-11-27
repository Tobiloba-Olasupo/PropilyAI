'use client';

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  GitBranch,
  Headset,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { AppPage } from '../data/propilyContent';
import { GradientBorderCard, SubpageBottomCta } from './PageChrome';

const ABOUT_EASE = [0.22, 1, 0.36, 1] as const;

interface AboutPageProps {
  onOpenDemo: () => void;
  onNavigatePage: (page: AppPage) => void;
}

const ABOUT_METRICS = [
  { value: '< 5s', label: 'Average inbound call & WhatsApp answer speed' },
  { value: '9-Stage', label: 'Connected CRM pipeline from enquiry to payout' },
  { value: '100-pt', label: 'Live applicant qualification & readiness score' },
  { value: 'UK GDPR', label: 'Strict UK & EU data residency across all branches' },
];

const PROBLEM_POINTS = [
  'Enquiries arrive across phone lines, WhatsApp, Rightmove, and Zoopla while negotiators are out on viewings.',
  'Agencies stitch together separate CRMs, voicemail logs, compliance spreadsheets, and accounting tools.',
  'Manual re-keying slows response times, drops evening leads, and leaves multi-branch directors without clear visibility.',
];

const SOLUTION_POINTS = [
  'A 24/7 AI Receptionist answers calls, WhatsApp, and portal enquiries within five seconds and books qualified viewings directly.',
  'Trinity Internal AI summarises contact history, drafts communications, and executes CRM updates strictly within user permissions.',
  'Compliance gates, two-way client portals, and regulated client accounting run on one connected branch-isolated record.',
];

const FOUNDERS = [
  {
    name: 'Sajmon Gjyzeli',
    role: 'Co-founder and CEO',
    image: '/assets/aistudio/sajmon_b696778c.jpg',
    bio: 'Co-founder of London technology consultancy NexCell Solutions. Sajmon leads Propily’s product vision, AI agent architecture, and multi-branch CRM engineering so agencies replace fragmented tools with one reliable operating system.',
  },
  {
    name: 'Margarita Damai',
    role: 'Co-founder and COO',
    image: '/assets/aistudio/margarita_893dae6b.jpg',
    bio: 'Co-founder of NexCell Solutions. Margarita oversees agency operations, UK lettings compliance workflows, and managed branch onboarding so teams go live seamlessly without operational disruption.',
  },
];

const ARCHITECTURE_PILLARS = [
  {
    icon: Headset,
    title: 'Zero Missed Enquiries',
    detail:
      'Every inbound call, WhatsApp thread, and Rightmove or Zoopla lead is answered immediately, day or night, without voicemail.',
    metric: 'Answers under 5 seconds 24/7 on your branch number',
  },
  {
    icon: GitBranch,
    title: 'Strict Branch Isolation',
    detail:
      'Multi-office agencies get clean central oversight while Branch A remains strictly walled off from Branch B at the data layer.',
    metric: 'Role & office boundaries locked on every database query',
  },
  {
    icon: Building2,
    title: 'Managed UK Onboarding',
    detail:
      'Our onboarding engineers map your workflows, install compliance templates, and migrate your live portfolio with you.',
    metric: 'Portals, calendars, and historic tenancies migrated cleanly',
  },
  {
    icon: ShieldCheck,
    title: 'Regulated Client Money',
    detail:
      'Rent reconciliation, fee splits, and landlord payout batches run through regulated client-money rails with HMRC clarity.',
    metric: 'Zero manual spreadsheets at month end or tax year close',
  },
];

export default function AboutPage({ onOpenDemo, onNavigatePage }: AboutPageProps) {
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [focusView, setFocusView] = useState<'both' | 'problem' | 'solution'>('both');

  return (
    <>
      {/* Section 1: Centered Hero + 3-Column Portrait & Stat Bento */}
      <section className="relative overflow-hidden bg-white pb-16 pt-12 sm:pb-22 sm:pt-16 lg:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/assets/aistudio/hero_background_fe5777f7.png')",
          }}
        />

        <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: ABOUT_EASE }}
              className="text-xs font-semibold tracking-wider text-[#009760] uppercase"
            >
              About Propily · London, UK
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.06, ease: ABOUT_EASE }}
              className="mt-3 text-balance text-[clamp(2.4rem,4.3vw,3.8rem)] leading-[1.08] font-medium tracking-tight text-black"
            >
              Built for agencies that{' '}
              <span className="text-[#009760]">refuse to miss</span> an enquiry.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: ABOUT_EASE }}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-black/75 sm:text-lg"
            >
              Propily replaces disconnected property software with one AI-powered operating system,
              built in London by the team at NexCell Solutions for modern UK sales and lettings
              agencies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: ABOUT_EASE }}
              className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            >
              <button
                type="button"
                onClick={onOpenDemo}
                className="group inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[3px] border-2 border-[#009760] bg-[#009760] px-6 text-base font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:border-[#005B3A] hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760] sm:w-auto"
              >
                <span>Book a Live Demo</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('contact')}
                className="inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#005B3A] bg-white px-6 text-base font-semibold text-[#005B3A] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#005B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B3A] sm:w-auto"
              >
                Talk to Us
              </button>
            </motion.div>
          </div>

          {/* 3-Column Bento Grid: Portrait | 2 Stacked Metric Tiles | Portrait */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3 lg:h-[430px]">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: ABOUT_EASE }}
              className="group h-[320px] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#F3F6F4] md:h-full"
            >
              <img
                src="/src/assets/images/compliance_property_audit_1795185635088.jpg"
                alt="Propily operations specialist reviewing UK lettings records"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.28, ease: ABOUT_EASE }}
              className="grid grid-rows-2 gap-5"
            >
              <div className="flex flex-col justify-between rounded-[3px] bg-gradient-to-br from-[#00462D] via-[#005E3C] to-[#009760] p-7 text-white transition-transform duration-200 hover:-translate-y-0.5">
                <p className="text-sm leading-relaxed text-white/90">
                  Continuous AI front-desk availability across voice, WhatsApp, and Rightmove or
                  Zoopla portal enquiries.
                </p>
                <p className="font-mono text-4xl font-semibold tracking-tight text-white tabular-nums sm:text-5xl">
                  24/7
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-[3px] bg-[#020A07] p-7 text-white transition-transform duration-200 hover:-translate-y-0.5">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-4xl font-semibold tracking-tight text-[#16C784] tabular-nums">
                    100%
                  </p>
                  <ShieldCheck className="h-6 w-6 text-[#16C784]" aria-hidden="true" />
                </div>
                <p className="text-xs leading-relaxed text-[#D8EFE5] sm:text-sm">
                  Branch-scoped access control and UK/EU data residency built straight into the data
                  layer.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.36, ease: ABOUT_EASE }}
              className="group h-[320px] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#F3F6F4] md:h-full"
            >
              <img
                src="/src/assets/images/hero_estate_director_1795008890246.jpg"
                alt="UK agency director working on Propily in a London office"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </motion.div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#009760]/55 via-[#D2E6DC] to-[#16C784]/70"
        />
      </section>

      {/* Section 2: Centered Mission Statement + 4 Metrics */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: ABOUT_EASE }}
            className="mx-auto max-w-4xl text-center"
          >
            <h2 className="text-balance text-2xl font-medium tracking-tight text-black sm:text-[34px] sm:leading-[1.28]">
              Estate agencies should never lose a landlord instruction or qualified applicant
              because staff were out on viewings. We unified AI reception, qualification, viewing
              diaries, compliance, and client accounting into one connected operating system.
            </h2>
          </motion.div>

          <div className="mt-14 grid grid-cols-2 gap-8 border-t border-[#E6EDE9] pt-12 text-center lg:grid-cols-4">
            {ABOUT_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: ABOUT_EASE }}
              >
                <p className="font-mono text-3xl font-semibold tracking-tight text-[#009760] tabular-nums sm:text-4xl">
                  {metric.value}
                </p>
                <p className="mx-auto mt-2 max-w-[210px] text-xs leading-relaxed font-medium text-black/75 sm:text-sm">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: The Problem & The Solution We Are Building (Interactive Comparison Focus) */}
      <section className="bg-[#F6F9F7] py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: ABOUT_EASE }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="text-balance text-3xl font-medium tracking-tight text-black sm:text-[44px] sm:leading-[1.1]">
              Why we built Propily to replace fragmented agency software.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-black/75 sm:text-lg">
              Working alongside UK businesses at NexCell Solutions showed us the same operational
              bottleneck inside high-street branches: revenue leaks out through disconnected tools
              and unanswered inbound demand.
            </p>

            {/* Interactive Focus Filter */}
            <div className="mt-6 inline-flex rounded-[3px] border border-[#DDE5E0] bg-white p-1">
              {(
                [
                  { id: 'both', label: 'Side by Side' },
                  { id: 'problem', label: 'Legacy Bottlenecks' },
                  { id: 'solution', label: 'Propily OS' },
                ] as const
              ).map((tab) => {
                const isSelected = focusView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFocusView(tab.id)}
                    className={`cursor-pointer rounded-[2px] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-[#005B3A] text-white'
                        : 'text-black/70 hover:text-[#005B3A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {/* The Problem */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, ease: ABOUT_EASE }}
              animate={{
                opacity: focusView === 'solution' ? 0.55 : 1,
                scale: focusView === 'problem' ? 1.01 : 1,
              }}
              className={`flex h-full cursor-pointer flex-col justify-between rounded-[3px] border p-8 transition-shadow sm:p-10 ${
                focusView === 'problem'
                  ? 'border-[#005B3A] bg-white shadow-[0_14px_34px_rgba(0,40,25,0.08)]'
                  : 'border-[#DDE5E0] bg-white'
              }`}
              onClick={() => setFocusView((prev) => (prev === 'problem' ? 'both' : 'problem'))}
            >
              <div>
                <h3 className="text-2xl font-medium tracking-tight text-black sm:text-[28px]">
                  The problem agencies face today
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-black/75 sm:text-base">
                  Property teams spend more time chasing fragmented records and missing out-of-hours
                  leads than advising landlords and closing instructions.
                </p>

                <ul className="mt-6 space-y-4">
                  {PROBLEM_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-black/85 sm:text-[15px]"
                    >
                      <XCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-black/45"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* The Solution */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: 0.1, ease: ABOUT_EASE }}
              animate={{
                opacity: focusView === 'problem' ? 0.55 : 1,
                scale: focusView === 'solution' ? 1.01 : 1,
              }}
              className={`flex h-full cursor-pointer flex-col justify-between rounded-[3px] bg-gradient-to-br from-[#00462D] via-[#005E3C] to-[#009760] p-8 text-white transition-shadow sm:p-10 ${
                focusView === 'solution'
                  ? 'ring-2 ring-[#7AE8BE] shadow-[0_18px_42px_rgba(0,91,58,0.28)]'
                  : ''
              }`}
              onClick={() => setFocusView((prev) => (prev === 'solution' ? 'both' : 'solution'))}
            >
              <div>
                <h3 className="text-2xl font-medium tracking-tight text-white sm:text-[28px]">
                  The solution we are building at Propily
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
                  One AI-native operating system built specifically around UK sales and lettings
                  workflows, branch boundaries, and client-money governance.
                </p>

                <ul className="mt-6 space-y-4">
                  {SOLUTION_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-white sm:text-[15px]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#8FF2BA]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 4: Team Behind Propily (NexCell Solutions Founders) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: ABOUT_EASE }}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <h2 className="text-balance text-3xl font-medium tracking-tight text-black sm:text-[44px] sm:leading-[1.1]">
                The team behind Propily, built out of NexCell Solutions.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-black/75 sm:text-lg">
                Founded in London by Sajmon Gjyzeli and Margarita Damai, NexCell Solutions builds
                connected CRM architectures, AI agents, and workflow automation systems that help
                teams operate without manual bottlenecks.
              </p>
            </div>

            <a
              href="https://nexcellsolutions.com/about"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-[3px] border border-[#CFE3D8] bg-[#F6F9F7] px-4 py-2.5 text-xs font-semibold text-[#005B3A] transition-colors hover:border-[#009760] hover:bg-[#EAF5EF] md:self-auto"
            >
              <span>NexCell Solutions</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            {FOUNDERS.map((founder, idx) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, delay: idx * 0.12, ease: ABOUT_EASE }}
                className="h-full"
              >
                <GradientBorderCard innerClassName="overflow-hidden p-0">
                  <div className="grid h-full grid-cols-1 sm:grid-cols-12 sm:items-stretch">
                    <div className="relative aspect-[4/4] overflow-hidden bg-[#E8F1EC] sm:col-span-5 sm:aspect-auto sm:h-full sm:min-h-[320px]">
                      <img
                        src={founder.image}
                        alt={`${founder.name}, ${founder.role} at Propily and NexCell Solutions`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-[1.03] sm:absolute sm:inset-0"
                      />
                    </div>
                    <div className="flex h-full flex-col justify-between p-6 sm:col-span-7 sm:p-8">
                      <div>
                        <h3 className="text-xl font-medium text-black sm:text-2xl">
                          {founder.name}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-[#009760]">
                          {founder.role}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-black/80">
                          {founder.bio}
                        </p>
                      </div>
                      <div className="mt-6 border-t border-[#E2EAE5] pt-4">
                        <p className="text-xs font-medium text-black/65">
                          Propily &amp; NexCell Solutions · London, UK
                        </p>
                      </div>
                    </div>
                  </div>
                </GradientBorderCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Architecture Principles Split + Interactive 2x2 Grid */}
      <section className="bg-[#F6F9F7] py-16 sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: ABOUT_EASE }}
              className="lg:col-span-5"
            >
              <h2 className="text-balance text-3xl font-medium tracking-tight text-black sm:text-[42px] sm:leading-[1.1]">
                Built around real UK agency workflows.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-black/75">
                From single high-street offices in Enfield and Camden to national multi-branch
                groups, every module inside Propily is engineered to eliminate tab-switching and
                manual chasing.
              </p>

              {/* Active Principle Spotlight Readout */}
              <div className="mt-6 rounded-[3px] border border-[#CFE3D8] bg-white p-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={ARCHITECTURE_PILLARS[activePillarIdx].title}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: ABOUT_EASE }}
                  >
                    <p className="text-xs font-semibold text-[#005B3A]">
                      {ARCHITECTURE_PILLARS[activePillarIdx].title}
                    </p>
                    <p className="mt-1 text-sm font-medium text-black">
                      {ARCHITECTURE_PILLARS[activePillarIdx].metric}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigatePage('contact')}
                  className="group inline-flex h-[46px] cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-[#009760] px-6 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760]"
                >
                  <span>Speak With Our London Team</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:col-span-7">
              {ARCHITECTURE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isSelected = activePillarIdx === idx;
                return (
                  <motion.button
                    key={pillar.title}
                    type="button"
                    onClick={() => setActivePillarIdx(idx)}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.7, delay: idx * 0.08, ease: ABOUT_EASE }}
                    whileTap={{ scale: 0.99 }}
                    className={`h-full cursor-pointer text-left transition-all duration-200 ${
                      isSelected
                        ? 'flex flex-col justify-between rounded-[3px] bg-gradient-to-br from-[#00462D] via-[#005E3C] to-[#009760] p-7 text-white shadow-[0_14px_32px_rgba(0,91,58,0.2)]'
                        : 'rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] hover:-translate-y-0.5 hover:from-[#009760]/80 hover:via-[#9EDAC0] hover:to-[#16C784]/90'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] bg-white/15 text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="mt-6">
                          <h3 className="text-xl font-medium text-white">{pillar.title}</h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                            {pillar.detail}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="flex h-full flex-col justify-between rounded-[2px] bg-[#F3F6F4] p-7">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] bg-[#EAF5EF] text-[#009760]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="mt-6">
                          <h3 className="text-xl font-medium text-black">{pillar.title}</h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-black/75">
                            {pillar.detail}
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <SubpageBottomCta
        heading="See how Propily runs across every branch of your agency."
        subtitle="Book a tailored 40-minute walkthrough with our London onboarding team and explore the live CRM."
        onOpenDemo={onOpenDemo}
      />
    </>
  );
}
