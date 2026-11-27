'use client';

import { CalendarCheck2, Check, History, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

type RoleKey = 'negotiator' | 'director';

interface RoleScenario {
  id: RoleKey;
  label: string;
  prompt: string;
  traces: string[];
  intro: string;
  items: Array<{
    target: string;
    outcome: string;
  }>;
  outro: string;
}

const ROLE_SCENARIOS: Record<RoleKey, RoleScenario> = {
  negotiator: {
    id: 'negotiator',
    label: 'Negotiator View',
    prompt: 'Show 2-bed flats in Fulham with keys in branch and move Dan’s Saturday viewings.',
    traces: ['Checking branch key log', 'Updating Saturday diary'],
    intro: 'Filtered without manual CRM views and synced your Saturday diary:',
    items: [
      {
        target: '14 Parsons Green Lane',
        outcome: 'keys in drawer (#12), 10:30 slot moved to Dan with applicant SMS',
      },
      {
        target: 'Flat 4, Fulham Road',
        outcome: 'vacant possession ready, 11:15 viewing confirmed on Google Calendar',
      },
      {
        target: '8 Munster Road',
        outcome: 'second viewing booked via 24/7 AI Receptionist at 12:15',
      },
    ],
    outro: 'Calendar invites and branch key alerts have been updated automatically.',
  },
  director: {
    id: 'director',
    label: 'Director View',
    prompt:
      'Summarise overnight AI Receptionist handoffs and 60-day tenancy renewals across branches.',
    traces: ['Reviewing AI handoffs', 'Checking renewal deadlines'],
    intro: 'Morning oversight summary across all cleared agency offices:',
    items: [
      {
        target: '24/7 AI Receptionist',
        outcome: '11 overnight enquiries qualified, 6 viewings booked directly',
      },
      {
        target: 'Lettings Renewals',
        outcome: '4 tenancies inside 60-day renewal window awaiting landlord terms',
      },
      {
        target: 'Manchester & Bristol',
        outcome: '1 urgent boiler call routed to approved contractor with photo proof',
      },
    ],
    outro: 'Full branch audit trail logged. Only cleared roles can access director financials.',
  },
};

export default function TrinityTeamChatMockup() {
  const [role, setRole] = useState<RoleKey>('negotiator');
  const scenario = ROLE_SCENARIOS[role];

  const toggleRole = () => {
    setRole((prev) => (prev === 'negotiator' ? 'director' : 'negotiator'));
  };

  return (
    <div
      className="flex min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-[6px] border border-white/15 bg-[#F6FAF8] text-[#142620] shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:h-[360px] lg:h-[380px]"
      style={{
        backgroundImage: 'radial-gradient(rgba(16, 63, 53, 0.13) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      {/* Top Toolbar Matching Propily CRM Chat Canvas */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-3.5 sm:px-5 sm:pt-4">
        <div className="inline-flex items-center rounded-[5px] border border-[#D7E4DD] bg-white p-0.5 text-[11px] font-semibold">
          {(['negotiator', 'director'] as const).map((key) => {
            const active = role === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setRole(key)}
                className={`cursor-pointer rounded-[4px] px-2.5 py-1 transition-colors ${
                  active
                    ? 'bg-[#103F35] text-white'
                    : 'text-[#1B3A30]/75 hover:text-[#007B51]'
                }`}
              >
                {key === 'negotiator' ? 'Negotiator' : 'Director'}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleRole}
            title="Switch branch role conversation"
            aria-label="Switch branch role conversation"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-[#D7E4DD] bg-white text-[#1B3A30] shadow-xs transition-colors hover:border-[#16C784] hover:text-[#007B51]"
          >
            <CalendarCheck2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={toggleRole}
            title="View role prompt history"
            aria-label="View role prompt history"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-[#D7E4DD] bg-white text-[#1B3A30] shadow-xs transition-colors hover:border-[#16C784] hover:text-[#007B51]"
          >
            <History className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={toggleRole}
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[6px] bg-[#16C784] px-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#10B073]"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
            <span>New chat</span>
          </button>
        </div>
      </div>

      {/* Compact Conversation Feed Fitted Cleanly Inside Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={scenario.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-1 flex-col justify-center gap-3 px-4 pb-4 pt-3 sm:px-5 sm:pb-5"
        >
          {/* User Prompt Bubble */}
          <div className="flex justify-end">
            <div className="max-w-[92%] rounded-2xl rounded-tr-[4px] bg-[#103F35] px-3.5 py-2 text-xs font-medium leading-snug text-white shadow-sm sm:max-w-[85%] sm:text-[13px]">
              {scenario.prompt}
            </div>
          </div>

          {/* Trinity Response Card */}
          <div className="max-w-[96%] rounded-[10px] border border-[#E1ECE6] bg-white p-3.5 shadow-[0_6px_20px_rgba(16,63,53,0.06)] sm:max-w-[92%] sm:p-4">
            <div className="flex flex-wrap gap-1.5">
              {scenario.traces.map((trace) => (
                <span
                  key={trace}
                  className="inline-flex items-center gap-1 rounded-full border border-[#B9EBD4] bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-medium text-[#007D53] sm:text-[11px]"
                >
                  <Check className="h-3 w-3 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                  <span>{trace}</span>
                </span>
              ))}
            </div>

            <p className="mt-2.5 text-xs font-medium text-[#182B24] sm:text-[13px]">
              {scenario.intro}
            </p>

            <ul className="mt-2 space-y-1.5 text-xs leading-snug text-[#223930] sm:text-[12.5px]">
              {scenario.items.map((item) => (
                <li key={item.target} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#103F35]" />
                  <span>
                    <span className="font-semibold text-[#00875A] underline decoration-[#00875A]/60 underline-offset-2">
                      {item.target}
                    </span>
                    {`: ${item.outcome}`}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-2.5 text-[11px] leading-snug text-[#314B40] sm:text-xs">
              {scenario.outro}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
