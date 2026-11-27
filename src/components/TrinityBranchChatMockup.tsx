'use client';

import { CalendarCheck2, Check, History, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

type ScenarioKey = 'conversion' | 'arrears';

interface BranchScenario {
  id: ScenarioKey;
  prompt: string;
  traces: string[];
  intro: string;
  rows: Array<{
    name: string;
    detail: string;
  }>;
  outro: string;
}

const SCENARIOS: Record<ScenarioKey, BranchScenario> = {
  conversion: {
    id: 'conversion',
    prompt:
      'Compare viewing-to-offer conversion and November rent collected across all branches.',
    traces: ['Checking branch KPIs', 'Reconciling November rent'],
    intro: 'Live November performance across your active branches:',
    rows: [
      {
        name: 'Manchester Central',
        detail: '41% viewing-to-offer (18 lets agreed, £148,400 collected)',
      },
      {
        name: 'Bristol Harbour',
        detail: '38% viewing-to-offer (15 lets agreed, £116,900 collected)',
      },
      {
        name: 'Leeds North',
        detail: '34% viewing-to-offer (12 lets agreed, 2 stalled lets)',
      },
    ],
    outro:
      'Leeds North has two flats awaiting feedback after second viewings. Ready for statements?',
  },
  arrears: {
    id: 'arrears',
    prompt: 'Flag branches with overdue rent or unapproved repair quotes this week.',
    traces: ['Scanning branch ledgers', 'Checking 5-step repairs'],
    intro: 'Exception summary across your active offices:',
    rows: [
      {
        name: 'Leeds North',
        detail: '£2,450 overdue across 2 tenancies, polite SMS drafts ready',
      },
      {
        name: 'Manchester Central',
        detail: '99.1% rent collected, 1 boiler quote awaiting landlord sign-off',
      },
      {
        name: 'Bristol Harbour',
        detail: '100% November rent reconciled, all certificates valid',
      },
    ],
    outro: 'One-click approval drafts are staged in your branch outbox whenever ready.',
  },
};

export default function TrinityBranchChatMockup() {
  const [activeScenario, setActiveScenario] = useState<ScenarioKey>('conversion');
  const scenario = SCENARIOS[activeScenario];

  const handleToggleScenario = () => {
    setActiveScenario((prev) => (prev === 'conversion' ? 'arrears' : 'conversion'));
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
      <div className="flex items-center justify-between gap-2 px-4 pt-3.5 sm:px-5 sm:pt-4">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#103F35]/80">
          <span className="h-2 w-2 rounded-full bg-[#16C784]" aria-hidden="true" />
          <span>Trinity Branch Analyst</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleScenario}
            title="Switch branch comparison view"
            aria-label="Switch branch comparison view"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-[#D7E4DD] bg-white text-[#1B3A30] shadow-xs transition-colors hover:border-[#16C784] hover:text-[#007B51]"
          >
            <CalendarCheck2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleToggleScenario}
            title="View previous branch query"
            aria-label="View previous branch query"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] border border-[#D7E4DD] bg-white text-[#1B3A30] shadow-xs transition-colors hover:border-[#16C784] hover:text-[#007B51]"
          >
            <History className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleToggleScenario}
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[6px] bg-[#16C784] px-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#10B073]"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
            <span>Switch query</span>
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

            <ol className="mt-2 space-y-1.5 text-xs leading-snug text-[#223930] sm:text-[12.5px]">
              {scenario.rows.map((row, index) => (
                <li key={row.name} className="flex items-start gap-1.5">
                  <span className="shrink-0 font-medium text-[#355447] tabular-nums">
                    {index + 1}.
                  </span>
                  <span>
                    <span className="font-semibold text-[#00875A] underline decoration-[#00875A]/60 underline-offset-2">
                      {row.name}
                    </span>
                    {`: ${row.detail}`}
                  </span>
                </li>
              ))}
            </ol>

            <p className="mt-2.5 text-[11px] leading-snug text-[#314B40] sm:text-xs">
              {scenario.outro}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
