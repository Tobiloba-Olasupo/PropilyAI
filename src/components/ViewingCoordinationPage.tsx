'use client';

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  Smartphone,
  Star,
  Users,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { AppPage, FaqItem } from '../data/propilyContent';
import { GradientBorderCard, SubpageBottomCta, SubpageFaq } from './PageChrome';

interface ViewingCoordinationPageProps {
  onOpenDemo: () => void;
  onNavigatePage?: (page: AppPage) => void;
}

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const DIARY_CHANNELS = [
  {
    name: 'Google Calendar',
    logo: '/assets/aistudio/gcal_a3c7ae84.png',
    showLabel: true,
    sizeClass: 'h-5 w-5 object-contain',
  },
  {
    name: 'Outlook',
    logo: '/assets/aistudio/outlook_8fe6a73c.png',
    showLabel: true,
    sizeClass: 'h-5 w-5 object-contain',
  },
  {
    name: 'WhatsApp',
    logo: '/assets/aistudio/whatsapp_3c613795.png',
    showLabel: false,
    sizeClass: 'h-5 w-auto sm:h-[22px]',
  },
  {
    name: 'Rightmove',
    logo: '/assets/aistudio/rightmove_94d45507.png',
    showLabel: false,
    sizeClass: 'h-5 w-auto sm:h-[22px]',
  },
  {
    name: 'Zoopla',
    logo: '/assets/aistudio/zoopla_78c5eab4.png',
    showLabel: false,
    sizeClass: 'h-4 w-auto sm:h-[18px]',
  },
];

const VIEWING_CAPABILITIES = [
  {
    icon: Calendar,
    title: 'Two-Way Calendar Sync',
    desc: 'Sync live with Google Calendar and Outlook to block personal conflicts and protect every slot.',
  },
  {
    icon: Clock,
    title: 'Negotiator Daily Limits',
    desc: 'Set daily viewing caps per negotiator so Saturday boards balance automatically across teams.',
  },
  {
    icon: MapPin,
    title: 'Today’s Route Clustering',
    desc: 'Group doorstep viewings by street and postcode cluster before negotiators leave the office.',
  },
  {
    icon: Smartphone,
    title: 'Pocket Doorstep Updates',
    desc: 'Tap Completed, Rescheduled, or Offer Expected outside the property to update your CRM live.',
  },
];

const BRANCH_LOAD_BARS = [
  { label: 'Islington · Alex M.', value: '6 / 8', width: '75%' },
  { label: 'Clapham · Sarah C.', value: '7 / 8', width: '88%' },
  { label: 'Shoreditch · Hannah R.', value: '5 / 8', width: '63%' },
  { label: 'Harlow · David P.', value: '4 / 8', width: '50%' },
];

const CALENDAR_CHECKLIST = [
  'Google & Outlook Clash Blocking',
  'Postcode Nearest-Branch Matching',
  'Automated SMS & WhatsApp Reminders',
  'Live Key & Access Log Tracking',
];

const STACK_ROW_ONE = [
  { name: 'Google Calendar', logo: '/assets/aistudio/gcal_a3c7ae84.png' },
  { name: 'Outlook', logo: '/assets/aistudio/outlook_8fe6a73c.png' },
  { name: 'Gmail', logo: '/assets/aistudio/gmail_8697fc71.png' },
  { name: 'WhatsApp', logo: '/assets/aistudio/whatsapp_3c613795.png' },
];

const STACK_ROW_TWO = [
  { name: 'Rightmove', logo: '/assets/aistudio/rightmove_94d45507.png' },
  { name: 'Zoopla', logo: '/assets/aistudio/zoopla_78c5eab4.png' },
  { name: 'OnTheMarket', logo: '/assets/aistudio/onthemarket_d1ec4baa.png' },
];

interface ExecutionWorkflowStep {
  id: string;
  step: string;
  icon: LucideIcon;
  label: string;
  diaryOwner: string;
  blockedSlot: string;
  openSlot: string;
  capStatus: string;
  detail: string;
}

const EXECUTION_STEPS: ExecutionWorkflowStep[] = [
  {
    id: 'slots',
    step: '01',
    icon: CalendarCheck2,
    label: '01. Verify Branch Slots',
    diaryOwner: 'Islington · Google Calendar',
    blockedSlot: '10:00-10:30 · Personal Clash Blocked',
    openSlot: '10:30-11:00 · 2-Bed Rectory Grove Open',
    capStatus: '0 Clashes',
    detail:
      'Reads live Google Calendar, Outlook, and property viewing windows before offering any appointment.',
  },
  {
    id: 'board',
    step: '02',
    icon: Building2,
    label: '02. Protect Daily Caps',
    diaryOwner: 'Alex Morgan · Sat Diary',
    blockedSlot: 'Max Limit Enforced: 8 Viewings/Day',
    openSlot: 'Slot 6/8 Assigned · Tom Ellis (90/100)',
    capStatus: '6 / 8 Used',
    detail:
      'Drops booked viewings straight onto the branch diary while enforcing daily limits per negotiator.',
  },
  {
    id: 'route',
    step: '03',
    icon: MapPin,
    label: '03. Street Clustering',
    diaryOwner: 'N1 Route Optimiser',
    blockedSlot: 'Excluded: Clapham SW4 (+42 min drive)',
    openSlot: 'Clustered: Rectory Grove + Amwell St',
    capStatus: '0.4 mi Apart',
    detail:
      'Matches applicants to nearby streets and picks the closest office automatically for key or drop-in visits.',
  },
  {
    id: 'outcome',
    step: '04',
    icon: Smartphone,
    label: '04. Doorstep Outcome',
    diaryOwner: 'Negotiator Mobile Sync',
    blockedSlot: 'Previous: Scheduled Saturday Viewing',
    openSlot: 'Logged: Offer Submitted £2,300 pcm',
    capStatus: 'Synced Live',
    detail:
      'Negotiators log viewing outcomes from mobile outside the door, moving applicants straight toward referencing.',
  },
];

const VIEWINGS_FAQS: FaqItem[] = [
  {
    question: 'Can I see every branch’s viewings?',
    answer:
      'Agency owners and Admins can filter across every branch diary, while Branch Managers and Negotiators only access viewings scoped strictly to their assigned office.',
  },
  {
    question: 'What happens if a viewing is rescheduled?',
    answer:
      'Rescheduling updates the CRM appointment, notifies the applicant via SMS or WhatsApp automatically, and syncs the updated slot immediately to Google Calendar or Outlook.',
  },
  {
    question: 'How does the Property Map help with viewings and office visits?',
    answer:
      'Propily plots live instructions alongside a Today’s Route planner so agents cluster doorstep slots by street. For office drop-ins, postcode lookup picks your nearest open branch.',
  },
  {
    question: 'Does the system integrate with my current calendar?',
    answer:
      'Yes. Propily supports real-time two-way sync with Google Calendar and Microsoft Outlook Calendar so staff availability and booked slots never clash.',
  },
];

export default function ViewingCoordinationPage({
  onOpenDemo,
  onNavigatePage,
}: ViewingCoordinationPageProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(0);
  const [heroAssigned, setHeroAssigned] = useState(false);
  const [mapMode, setMapMode] = useState<'listings' | 'route'>('route');
  const [mapImgError, setMapImgError] = useState(false);

  const activeWorkflow = EXECUTION_STEPS[activeWorkflowIdx];

  return (
    <div className="overflow-x-clip bg-white">
      {/* 1. Reference-Aligned Split Hero With Viewing Load Gauge & Confirmed Slots Card */}
      <section className="bg-white pb-10 pt-10 sm:pb-14 sm:pt-14 lg:pt-16">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#009760] uppercase">
                Smart Viewing Coordination · Branch Calendar Sync
              </p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: HERO_EASE }}
                className="mt-3 text-balance text-[clamp(2.35rem,4.2vw,3.65rem)] leading-[1.07] font-medium tracking-tight text-black"
              >
                Coordinate Every Viewing, Sync Diaries, and{' '}
                <span className="text-[#009760]">Route Negotiators.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: HERO_EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-black/75 sm:text-lg"
              >
                Start the morning on desktop, cluster street routes on the property map, and log
                doorstep outcomes from your pocket with two-way Google Calendar and Outlook sync.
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
                  onClick={() => (onNavigatePage ? onNavigatePage('lead-capture') : onOpenDemo())}
                  className="inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#005B3A] bg-white px-6 text-[15px] font-semibold text-[#005B3A] transition-colors duration-150 hover:bg-[#005B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B3A] sm:w-auto"
                >
                  Explore Lead Capture
                </button>
              </motion.div>

              {/* Agency Trust Rating Strip Below CTAs */}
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
                      alt="Branch manager portrait"
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
                    />
                  </div>
                  <p className="text-xs font-medium text-black/65">
                    Synced two-way with Google &amp; Outlook across UK branches
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Visual Column: Doorstep Viewing Photo + 2 Floating Dashboard Widgets */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.14, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative mx-auto max-w-[540px] lg:ml-auto lg:mr-0">
                <div className="relative h-[370px] overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-[#EEF5F1] sm:h-[430px]">
                  <img
                    src="/src/assets/images/viewing_agent_doorstep_1795185636339.jpg"
                    alt="London negotiator welcoming qualified applicants outside residential property for scheduled viewing"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />

                  {/* Top-Left Floating Semi-Circular Daily Load & Slot Card */}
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
                        aria-label="75 percent daily viewing capacity arc"
                      >
                        <path
                          d="M 11 54 A 44 44 0 0 1 99 54"
                          fill="none"
                          stroke="#E5ECE8"
                          strokeWidth="12"
                          strokeLinecap="round"
                        />
                        <motion.path
                          d="M 11 54 A 44 44 0 0 1 85 26"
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

                    <p className="mt-1 text-[11px] font-medium text-black/60">Daily Agent Cap</p>
                    <p className="mt-0.5 font-mono text-base font-semibold text-black tabular-nums sm:text-lg">
                      6 / 8 Slots
                    </p>
                    <div className="mt-1 flex items-center justify-between text-[10.5px]">
                      <span className="text-black/55">Islington Diary</span>
                      <span className="font-semibold text-[#009760] tabular-nums">0 Clashes</span>
                    </div>
                  </motion.div>

                  {/* Bottom-Right Floating Interactive Assignment / Viewings Counter Widget */}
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
                    className="absolute bottom-3.5 right-3.5 w-[195px] rounded-[3px] border border-[#CFE3D8] bg-white p-3.5 shadow-[0_14px_30px_rgba(0,40,25,0.14)] sm:bottom-5 sm:right-5 sm:w-[215px]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-medium text-black/60">Sat 10:30 · N1</p>
                      <span className="font-mono text-[10.5px] font-semibold text-[#009760] tabular-nums">
                        Score 90
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xl font-semibold tracking-tight text-black tabular-nums sm:text-2xl">
                      342 Viewings
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#EDF2EF] pt-2">
                      <span className="truncate text-[10.5px] font-medium text-black/75">
                        {heroAssigned ? 'Alex Morgan Synced' : 'Rectory Grove Flat'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setHeroAssigned((prev) => !prev)}
                        className={`shrink-0 cursor-pointer rounded-[3px] px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                          heroAssigned
                            ? 'bg-[#EAF3EE] text-[#005B3A]'
                            : 'bg-[#005B3A] text-white hover:bg-[#009760]'
                        }`}
                      >
                        {heroAssigned ? 'Assigned' : 'Assign'}
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Connected Calendars & Portals Bar */}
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
              Connected Diaries &amp; Portals
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 sm:gap-x-9">
              {DIARY_CHANNELS.map((partner) => (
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

      {/* 3. Centered 4-Card Capability Grid */}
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
              Smart Scheduling, Effortless Branch Execution
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
              Define branch hours, weekly templates, and negotiator daily limits once. Every AI or
              team booking verifies real-time diary slots automatically.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VIEWING_CAPABILITIES.map((item, idx) => {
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

      {/* 4. Split Branch Diary Overview Showcase */}
      <section className="bg-white py-14 sm:py-22">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Photo + Overlaid HTML+Tailwind Branch Capacity Card */}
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
                  alt="Branch director overseeing multi-office viewing calendars and daily negotiator caps"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />

                <div className="absolute left-3.5 right-3.5 top-3.5 max-w-[360px] rounded-[3px] border border-[#CFE3D8] bg-white/95 p-4 shadow-[0_14px_32px_rgba(0,40,25,0.14)] backdrop-blur-xs sm:left-6 sm:right-auto sm:top-6 sm:w-[345px] sm:p-5">
                  <p className="text-sm font-semibold text-black">Branch Diary Load Overview</p>
                  <div className="mt-3.5 space-y-2.5">
                    {BRANCH_LOAD_BARS.map((bar, idx) => (
                      <div key={bar.label} className="grid grid-cols-12 items-center gap-2 text-xs">
                        <span className="col-span-6 truncate font-medium text-black/75">
                          {bar.label}
                        </span>
                        <div className="col-span-4 h-2 overflow-hidden rounded-[2px] bg-[#E6EEEA]">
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

            {/* Right Narrative + 2x2 Checklist + 3-Stat Row */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <h2 className="text-balance text-3xl font-medium tracking-tight text-black sm:text-[40px] sm:leading-[1.12]">
                You Set the Branch Hours. Propily Protects Every Slot.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-black/75">
                Prevent overlapping doorstep visits and frantic afternoon rescheduling. Every AI and
                negotiator booking respects travel gaps, Google or Outlook personal commitments, and
                per-agent daily viewing ceilings.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {CALENDAR_CHECKLIST.map((point) => (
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
                    2-Way
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Google &amp; Outlook</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-3xl">
                    8 / Day
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Protected Agent Cap</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-black tabular-nums sm:text-3xl">
                    0
                  </p>
                  <p className="mt-1 text-xs font-medium text-black/65">Overbooked Slots</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Compact 2-Column Calendars & Unique Live Diary Conflict UI Mockup */}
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
              Seamless Diary Sync &amp; Viewing Automation
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
              Keep personal diaries, portal appointments, and street itineraries synchronised in
              four automated stages from booking to offer.
            </p>
          </motion.div>

          <div className="mt-9 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {/* Left Bento Card: Compact Diary Stack Tiles */}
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
                        className="flex h-11 min-w-[54px] items-center justify-center rounded-[3px] border border-[#DDE5E0] bg-[#F8FBF9] px-3 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#009760]/60"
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
                    {STACK_ROW_TWO.map((item) => (
                      <div
                        key={item.name}
                        title={item.name}
                        className="flex h-11 min-w-[68px] items-center justify-center rounded-[3px] border border-[#DDE5E0] bg-[#F8FBF9] px-3 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#009760]/60"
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
                </div>

                <div className="mt-4 pt-1">
                  <h3 className="text-base font-semibold text-black sm:text-lg">
                    Google Calendar, Outlook &amp; UK Portals
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-black/75">
                    Switch smoothly between personal Mine views and full-branch Team calendars without
                    switching software tabs.
                  </p>
                </div>
              </GradientBorderCard>
            </motion.div>

            {/* Right Bento Card: Compact Tabs + Unique Interactive Branch Diary Mockup */}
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
                    {EXECUTION_STEPS.map((item, idx) => {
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

                  {/* Live Branch Diary & Slot Availability UI Mockup */}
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
                          <span className="text-xs font-semibold text-black">
                            {activeWorkflow.diaryOwner}
                          </span>
                          <span className="rounded-[3px] bg-[#EAF3EE] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#005B3A] tabular-nums">
                            {activeWorkflow.capStatus}
                          </span>
                        </div>

                        <div className="mt-2.5 space-y-2 text-[11px]">
                          <div className="flex items-center justify-between rounded-[3px] border border-[#E6EDE9] bg-[#F6F9F7] px-3 py-1.5 text-black/65">
                            <span className="truncate">{activeWorkflow.blockedSlot}</span>
                            <span className="shrink-0 font-mono text-[10px] font-semibold text-[#9A5B00]">
                              Guarded
                            </span>
                          </div>
                          <div className="flex items-center justify-between rounded-[3px] border border-[#009760] bg-[#EAF5EF] px-3 py-1.5 font-semibold text-[#005B3A]">
                            <span className="truncate">{activeWorkflow.openSlot}</span>
                            <span className="shrink-0 font-mono text-[10px]">Confirmed</span>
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

      {/* 6. Solid Dark Section: Property Map & Today's Route Live CRM Screen */}
      <section className="bg-black py-16 text-white sm:py-22">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <p className="text-xs font-semibold tracking-wider text-[#7AE8BE] uppercase">
                Property Map &amp; Today’s Route
              </p>
              <h2 className="mt-2.5 text-balance text-3xl font-medium tracking-tight text-white sm:text-[40px] sm:leading-[1.1]">
                Route Every Negotiator by Street, Not Guesswork
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#D8EFE5]">
                Stop wasting afternoon drive time zig-zagging across postcodes. Switch between
                Available Listings and Today’s Route on the Property Map to inspect clusters and
                direct office visits to your nearest branch.
              </p>

              {/* Interactive Map Mode Switcher */}
              <div className="mt-6 rounded-[3px] border border-[#16C784]/35 bg-[#061C14] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#8FF2BA]">
                    Live Map Filter Mode
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setMapMode('route')}
                      className={`cursor-pointer rounded-[3px] px-3 py-1 text-xs font-semibold transition-colors ${
                        mapMode === 'route'
                          ? 'bg-[#16C784] text-[#020A07]'
                          : 'border border-white/15 bg-[#04150F] text-[#D8EFE5] hover:border-[#49FCA6]/60'
                      }`}
                    >
                      Today’s Route
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapMode('listings')}
                      className={`cursor-pointer rounded-[3px] px-3 py-1 text-xs font-semibold transition-colors ${
                        mapMode === 'listings'
                          ? 'bg-[#16C784] text-[#020A07]'
                          : 'border border-white/15 bg-[#04150F] text-[#D8EFE5] hover:border-[#49FCA6]/60'
                      }`}
                    >
                      Available Listings
                    </button>
                  </div>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={mapMode}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: HERO_EASE }}
                    className="mt-2.5 font-mono text-xs text-white/90"
                  >
                    {mapMode === 'route'
                      ? 'Clustered N1 Itinerary: 10:30 Rectory Grove -> 11:15 Amwell St (0.4 mi gap)'
                      : '38 Live Branch Instructions · Filter by postcode, nearest open office & key tag'}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  {
                    title: 'Street-Level Viewing Clustering',
                    detail:
                      'Inspect every property pin across London alongside booked slots before assigning negotiators.',
                  },
                  {
                    title: 'Nearest-Branch Office Drop-Ins',
                    detail:
                      'Applicants enter their postcode and Propily assigns them cleanly to your closest office.',
                  },
                ].map((pt) => (
                  <div
                    key={pt.title}
                    className="rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/45 via-white/15 to-[#16C784]/55 p-[1px]"
                  >
                    <div className="rounded-[2px] bg-gradient-to-br from-[#092C20] via-[#062017] to-[#03140E] p-4">
                      <p className="text-sm font-semibold text-white">{pt.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#D8EFE5]">{pt.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: HERO_EASE }}
              className="lg:col-span-6"
            >
              <div className="rounded-[3px] bg-gradient-to-br from-[#7AE8BE]/50 via-white/20 to-[#16C784]/60 p-[1px] shadow-[0_18px_46px_rgba(0,0,0,0.45)]">
                <div className="overflow-hidden rounded-[2px] bg-[#062017] p-2.5 sm:p-3">
                  <div className="overflow-hidden rounded-[2px] bg-[#EEF5F1]">
                    {!mapImgError ? (
                      <img
                        src="/assets/aistudio/Macbook-Air-crm.propilyai.com__4__1a0747b0.png"
                        alt="Propily Property Map showing London listing pins and Today's Route itinerary planner"
                        referrerPolicy="no-referrer"
                        onError={() => setMapImgError(true)}
                        className="block h-auto w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex min-h-[300px] items-center justify-center bg-[#062017] p-6 text-white">
                        <MapPin className="h-9 w-9 text-[#49FCA6]" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. Three Viewing Formats Synced */}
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
              In Person, Virtual, or Open House. Every Format Synced.
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-black/70 sm:text-base">
              Pick the appointment mode that matches the instruction while branches, calendars, and
              applicant reminders stay aligned automatically.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: HERO_EASE }}
              className="h-full"
            >
              <GradientBorderCard innerClassName="flex h-full flex-col justify-between p-7">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] bg-[#005B3A] text-white">
                    <Home className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-medium text-black">In-Person Viewing</h3>
                  <p className="mt-2 text-sm leading-relaxed text-black/75">
                    Doorstep property tours with key log verification, automated applicant SMS, and
                    one-tap mobile outcomes.
                  </p>
                </div>
                <div className="mt-6 rounded-[3px] border border-[#DDE5E0] bg-white p-3.5 text-xs">
                  <p className="font-semibold text-black">10:30 · 2-Bed Flat, Rectory Grove</p>
                  <p className="mt-1 text-[11px] font-medium text-[#009760]">
                    Keys #12 · Tom Ellis Confirmed
                  </p>
                </div>
              </GradientBorderCard>
            </motion.div>

            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08, ease: HERO_EASE }}
              className="flex h-full flex-col justify-between rounded-[3px] bg-gradient-to-br from-[#00462D] via-[#00643F] to-[#009760] p-7 text-white shadow-[0_18px_44px_rgba(0,70,45,0.2)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/25 bg-white/10 text-[#8FF2BA]">
                  <Video className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-medium text-white">Virtual Walkthrough</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  Instant video tours for relocating or overseas renters with automatic join links
                  and live negotiator calendar holds.
                </p>
              </div>
              <div className="mt-6 rounded-[3px] bg-white p-3.5 text-xs text-black shadow-sm">
                <p className="font-semibold text-black">12:00 · 1-Bed Flat, Amwell Street</p>
                <p className="mt-1 text-[11px] font-medium text-[#009760]">
                  Video walkthrough link sent to Sofia Marin
                </p>
              </div>
            </motion.article>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.16, ease: HERO_EASE }}
              className="h-full"
            >
              <GradientBorderCard innerClassName="flex h-full flex-col justify-between p-7">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] bg-[#005B3A] text-white">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-medium text-black">Open House Block</h3>
                  <p className="mt-2 text-sm leading-relaxed text-black/75">
                    Manage busy Saturday release blocks from a single window with individual check-ins
                    and instant feedback scores.
                  </p>
                </div>
                <div className="mt-6 rounded-[3px] border border-[#DDE5E0] bg-white p-3.5 text-xs">
                  <p className="font-semibold text-black">Sat 11:00-13:00 · 3-Bed Terrace</p>
                  <p className="mt-1 text-[11px] font-medium text-[#009760]">
                    8 Pre-Scored Applicants Confirmed
                  </p>
                </div>
              </GradientBorderCard>
            </motion.div>
          </div>
        </div>
      </section>

      <SubpageFaq
        subtitle="Questions from lettings directors and branch managers on scheduling, calendars, and postcode routing."
        items={VIEWINGS_FAQS}
        onOpenDemo={onOpenDemo}
      />

      <SubpageBottomCta
        heading="Stop the back and forth. Start booking viewings flawlessly."
        onOpenDemo={onOpenDemo}
      />
    </div>
  );
}
