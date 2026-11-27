'use client';

import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  PhoneCall,
  User,
} from 'lucide-react';
import Link from 'next/link';

interface BlogPostPageProps {
  onOpenDemo: () => void;
}

const DEMO_BLOG_POST_IMAGE = '/src/assets/images/lead_capture_agent_london_1795185635118.jpg';

const KEY_TAKEAWAYS = [
  'Over 35% of Rightmove, Zoopla, and OnTheMarket enquiries arrive after 6pm or across weekends when branch phones switch to voicemail.',
  'Propily answers calls on your own agency number 24/7, records AI disclosure and contact consent, and scores applicants out of 100 in real time.',
  'Qualified buyers and tenants book directly into live Google or Outlook negotiator diaries while every field syncs to one single CRM record.',
];

const RELATED_MODULES = [
  {
    title: '24/7 AI Receptionist',
    description: 'Answer every inbound call, WhatsApp message, and portal enquiry on your own number.',
    href: '/ai-receptionist',
  },
  {
    title: 'Trinity Internal AI',
    description: 'Ask plain-English questions across live CRM records and delegate daily admin inside branch guardrails.',
    href: '/trinity-ai',
  },
  {
    title: 'Two-Way Client Portals',
    description: 'Give landlords real-time financial statements and tenants photo-backed repair tracking.',
    href: '/two-way-portals',
  },
];

export default function BlogPostPage({ onOpenDemo }: BlogPostPageProps) {
  return (
    <>
      {/* Article Header & Breadcrumb */}
      <article className="bg-white">
        <header className="relative overflow-hidden border-b border-[#E6EDE9] bg-white pb-12 pt-10 sm:pb-16 sm:pt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-65"
            style={{
              backgroundImage: "url('/assets/aistudio/hero_background_fe5777f7.png')",
            }}
          />

          <div className="relative mx-auto max-w-[880px] px-4 sm:px-6 lg:px-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#005B3A] transition-colors hover:text-[#009760]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to all articles</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="rounded-[3px] border border-[#CFE3D8] bg-[#F3FAF6] px-2.5 py-0.5 text-xs font-medium text-[#005B3A]">
                AI Receptionist
              </span>
              <span className="rounded-[3px] border border-[#CFE3D8] bg-[#F3FAF6] px-2.5 py-0.5 text-xs font-medium text-[#005B3A]">
                Lead Capture
              </span>
            </div>

            <h1 className="mt-4 text-[clamp(2rem,3.8vw,3.15rem)] leading-[1.1] font-medium tracking-tight text-black">
              Why Estate Agencies Lose 35% of Evening Portal Leads and How 24/7 AI Captures Them
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-black/80 sm:text-lg">
              When Rightmove, Zoopla, and OnTheMarket enquiries arrive after 6pm, next-morning
              callbacks are already too late. Here is how instant qualification locks in real
              branch viewings automatically.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E6EDE9] pt-5 text-xs font-medium text-black/75 sm:text-sm">
              <span className="inline-flex items-center gap-1.5 text-black">
                <User className="h-4 w-4 text-[#009760]" aria-hidden="true" />
                <span>Sarah Carter, Head of Agency Operations</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarCheck className="h-4 w-4 text-[#009760]" aria-hidden="true" />
                <time dateTime="2026-10-14">14 October 2026</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#009760]" aria-hidden="true" />
                <span>6 min read</span>
              </span>
            </div>
          </div>
        </header>

        {/* Featured Editorial Photo & Main Body */}
        <div className="mx-auto max-w-[880px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-[#DDE5E0] bg-[#EEF4F0]">
            <img
              src={DEMO_BLOG_POST_IMAGE}
              alt="UK estate agency negotiator reviewing qualified leads in London"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Executive Summary Card */}
          <div className="mt-10 rounded-[4px] border border-[#CFE3D8] bg-[#F6FAF8] p-6 sm:p-7">
            <h2 className="text-base font-semibold text-[#005B3A] sm:text-lg">
              Key operational takeaways
            </h2>
            <ul className="mt-4 space-y-3">
              {KEY_TAKEAWAYS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-black sm:text-[15px]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#009760]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Long-Form Editorial Content */}
          <div className="mt-10 space-y-8 text-[15.5px] leading-[1.75] text-black sm:text-[17px]">
            <section>
              <h2 className="text-2xl font-medium tracking-tight text-black sm:text-[28px]">
                The 6pm gap costing UK branches their best applicants
              </h2>
              <p className="mt-3">
                Over a third of UK residential lettings and sales enquiries arrive between 6pm and
                9am, or across busy Saturday afternoons when every negotiator is out on back-to-back
                viewings. High-intent renters and buyers browse Rightmove, Zoopla, and OnTheMarket
                from home after work and expect an immediate answer while a property is fresh in
                their mind.
              </p>
              <p className="mt-4">
                Traditional agencies rely on shared branch email inboxes or out-of-hours answerphones
                that promise a callback the following morning. By 9:30am, motivated applicants have
                already confirmed two viewings with the first agency that answered their call or
                WhatsApp message, leaving late callbacks going straight to voicemail.
              </p>
            </section>

            {/* Metric Strip Inside Article */}
            <div className="grid grid-cols-1 gap-4 rounded-[4px] border border-[#DDE5E0] bg-white p-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-2xl font-semibold text-[#005B3A] tabular-nums">0</p>
                <p className="mt-1 text-xs font-semibold text-black">
                  Inbound calls missed overnight
                </p>
              </div>
              <div className="border-t border-[#EDF2EF] pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                <p className="font-mono text-2xl font-semibold text-[#005B3A] tabular-nums">
                  5 min
                </p>
                <p className="mt-1 text-xs font-semibold text-black">
                  First ring to confirmed branch viewing
                </p>
              </div>
              <div className="border-t border-[#EDF2EF] pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                <p className="font-mono text-2xl font-semibold text-[#005B3A] tabular-nums">0</p>
                <p className="mt-1 text-xs font-semibold text-black">
                  CRM fields typed manually by staff
                </p>
              </div>
            </div>

            <section>
              <h2 className="text-2xl font-medium tracking-tight text-black sm:text-[28px]">
                One inbound call, qualified and booked before breakfast
              </h2>
              <p className="mt-3">
                With Propily, every branch keeps its existing phone number and WhatsApp Business
                channel. When an applicant calls at 23:47 about a two-bedroom flat, the AI
                receptionist picks up immediately, states clearly that it is an AI assistant acting
                for the agency, records UK GDPR consent to store contact details, and runs a natural
                qualification conversation.
              </p>
              <p className="mt-4">
                Within seconds of hanging up, Propily writes the full call transcript, scoring
                breakdown (budget, move-in timeline, referencing readiness, and intent out of 100),
                and matched property shortlist onto one single CRM record. If the applicant scores
                above your branch threshold, Propily checks live negotiator availability in Google
                Calendar or Outlook and books a real viewing slot on the spot.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium tracking-tight text-black sm:text-[28px]">
                Typed in once, connected through to landlord payouts
              </h2>
              <p className="mt-3">
                What separates an integrated operating system from standalone chatbots is what
                happens after the viewing is booked. Because Propily stores enquiries, viewings,
                referencing, e-signatures, compliance checks, maintenance, and client accounting in
                one shared database, nobody re-keys Tom Ellis&apos;s name or budget across five
                disconnected tools.
              </p>
              <p className="mt-4">
                At 08:59 the next morning, negotiators open their Today Brief to find confirmed
                viewings in their diary, instant WhatsApp confirmations sent to applicants, and
                Trinity AI summaries ready for any caller who needs a human follow-up.
              </p>
            </section>
          </div>

          {/* Inline Callout Strip */}
          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[4px] border border-[#009760]/30 bg-[#021C12] p-6 text-white sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-start gap-3.5">
              <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#8FF2BA]" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-medium text-white">
                  Hear Propily qualify an after-hours enquiry live
                </h3>
                <p className="mt-1 text-sm text-white/80">
                  Start with the CRM alone, add the 24/7 AI receptionist, or deploy across every
                  branch.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-[#009760] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#16C784] hover:text-[#020A07] sm:w-auto"
            >
              <span>Book a demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Related Modules */}
          <div className="mt-14 border-t border-[#E6EDE9] pt-10">
            <h2 className="text-xl font-medium tracking-tight text-black sm:text-2xl">
              Explore connected Propily modules
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {RELATED_MODULES.map((mod) => (
                <Link
                  key={mod.href}
                  href={mod.href}
                  className="group flex flex-col justify-between rounded-[4px] border border-[#DDE5E0] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#009760]"
                >
                  <div>
                    <h3 className="text-base font-semibold text-black group-hover:text-[#005B3A]">
                      {mod.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-black/75 sm:text-sm">
                      {mod.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#005B3A]">
                    <span>Explore module</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Bottom Full-Width CTA Section */}
      <section className="w-full bg-gradient-to-br from-[#002D1B] via-[#006640] to-[#12B87A] py-20 text-center sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <h2 className="mx-auto max-w-3xl text-3xl font-medium tracking-tight text-white sm:text-5xl lg:leading-[1.08]">
            Turn tonight&apos;s missed calls into tomorrow&apos;s viewings
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/95 sm:text-lg">
            Book a walkthrough with our London team to see how Propily runs reception, CRM,
            lettings compliance, and portals in one place.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-white px-7 py-3.5 text-[15px] font-semibold text-[#005B3A] transition-colors hover:bg-[#F6F9F7] sm:w-auto"
            >
              <span>Book a demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              href="/blog"
              className="inline-flex w-full shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-white/50 bg-transparent px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
            >
              Read more articles
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
