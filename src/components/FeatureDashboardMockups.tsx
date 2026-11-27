'use client';

import {
  BarChart3,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Coins,
  FileCheck2,
  Funnel,
  MessageSquare,
  PhoneCall,
  Plus,
  Search,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import type { ReactNode } from 'react';
import type { PlatformTabId } from '../data/propilyContent';

interface ShellProps {
  tabTitle: string;
  activeNav: PlatformTabId;
  branchLabel?: string;
  children: ReactNode;
}

function ScoreRing({ score }: { score: number }) {
  const radius = 10;
  const circumferenceNum = 2 * Math.PI * radius;
  const circumference = circumferenceNum.toFixed(2);
  const offset = (circumferenceNum - (score / 100) * circumferenceNum).toFixed(2);
  const strokeColor = score >= 80 ? '#009760' : '#D97706';

  return (
    <div className="relative flex h-7 w-7 shrink-0 items-center justify-center">
      <svg className="h-7 w-7 -rotate-90" viewBox="0 0 26 26" aria-hidden="true">
        <circle
          cx="13"
          cy="13"
          r={radius}
          fill="none"
          stroke="#E6EDE9"
          strokeWidth="2.5"
        />
        <circle
          cx="13"
          cy="13"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute font-mono text-[8.5px] font-bold text-black tabular-nums">
        {score}
      </span>
    </div>
  );
}

const RAIL_ITEMS: { id: PlatformTabId; icon: typeof Funnel; label: string }[] = [
  { id: 'lead-capture', icon: Funnel, label: 'Leads' },
  { id: 'viewing-coordination', icon: CalendarCheck, label: 'Viewings' },
  { id: 'lettings-compliance', icon: ShieldCheck, label: 'Compliance' },
  { id: 'finance-accounting', icon: Coins, label: 'Finance' },
  { id: 'two-way-portals', icon: MessageSquare, label: 'Portals' },
  { id: 'market-insights', icon: BarChart3, label: 'Analytics' },
];

function DashboardWindowShell({
  tabTitle,
  activeNav,
  branchLabel = 'Harlow and Rye · Live',
  children,
}: ShellProps) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[3px] border border-[#CFE3D8] bg-white shadow-[0_14px_34px_rgba(0,40,25,0.08)]">
      {/* Minimal Browser Chrome + Active Propily Tab (matching reference style) */}
      <div className="flex shrink-0 items-end justify-between border-b border-[#E3EBE6] bg-[#F5F8F6] px-3 pt-2">
        <div className="flex items-center gap-3">
          <div className="mb-2 flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
          </div>

          <div className="flex items-center gap-2 rounded-t-[3px] border border-b-0 border-[#E3EBE6] bg-white px-3 py-1.5">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[2px] bg-[#009760] text-[8px] font-bold text-white">
              p
            </span>
            <span className="text-[11px] font-semibold tracking-tight text-black">
              {tabTitle}
            </span>
          </div>
        </div>

        <div className="mb-1.5 hidden items-center gap-2 sm:flex">
          <div className="flex items-center gap-1.5 rounded-[3px] border border-[#DDE5E0] bg-white px-2.5 py-0.5 text-[10px] text-black/60">
            <Search className="h-2.5 w-2.5" aria-hidden="true" />
            <span>Search CRM...</span>
          </div>
          <span className="rounded-[3px] bg-[#E8F4ED] px-2 py-0.5 text-[10px] font-medium text-[#005B3A]">
            {branchLabel}
          </span>
        </div>
      </div>

      {/* App Body: Compact Propily Left Icon Rail + Main Screen Content */}
      <div className="flex min-h-0 flex-1 bg-[#F8FBF9]">
        <aside
          aria-hidden="true"
          className="hidden w-11 shrink-0 flex-col items-center gap-1.5 border-r border-[#E6EDE9] bg-white py-3 sm:flex"
        >
          {RAIL_ITEMS.map((item) => {
            const Icon = item.icon;
            const isCurrent = item.id === activeNav;
            return (
              <div
                key={item.id}
                title={item.label}
                className={`flex h-7 w-7 items-center justify-center rounded-[3px] ${
                  isCurrent
                    ? 'bg-[#E6F4EC] text-[#005B3A]'
                    : 'text-black/40'
                }`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
              </div>
            );
          })}
        </aside>

        <div className="min-w-0 flex-1 overflow-hidden p-3.5 sm:p-4 lg:p-5">
          {children}
        </div>
      </div>
    </div>
  );
}

/* 1. Intelligent Lead Capture - Matches crm-propilyai-leads */
function LeadCaptureScreen() {
  const columns = [
    {
      name: 'NEW & SCORED',
      count: 19,
      accent: 'border-t-[#009760]',
      dot: 'bg-[#009760]',
      cards: [
        {
          initials: 'TE',
          name: 'Tom Ellis',
          added: '23:47 · AI Phone',
          property: '2-bed flat · Rectory Grove',
          source: 'Direct Call',
          tag: 'Matched 94%',
          score: 90,
        },
        {
          initials: 'MC',
          name: 'Mia Chen',
          added: '28m ago · WhatsApp',
          property: '1-bed flat · Islington',
          source: 'Rightmove',
          tag: 'Strong',
          score: 88,
        },
      ],
    },
    {
      name: 'QUALIFIED',
      count: 10,
      accent: 'border-t-[#EAB308]',
      dot: 'bg-[#EAB308]',
      cards: [
        {
          initials: 'AO',
          name: 'Amara Obi',
          added: '2h ago · Call',
          property: '2-bed house · Hackney',
          source: 'Zoopla',
          tag: 'Pre-checked',
          score: 84,
        },
        {
          initials: 'CE',
          name: 'Clara Evans',
          added: 'Yesterday',
          property: '2-bed terraced · N1',
          source: 'Gmail',
          tag: 'Promising',
          score: 76,
        },
      ],
    },
    {
      name: 'VIEWING BOOKED',
      count: 6,
      accent: 'border-t-[#16C784]',
      dot: 'bg-[#16C784]',
      cards: [
        {
          initials: 'TE',
          name: 'Tom Ellis',
          added: 'Sat 10:30 · AI Booked',
          property: 'Rectory Grove · Alex Morgan',
          source: 'Calendar Synced',
          tag: 'Confirmed',
          score: 90,
        },
        {
          initials: 'DW',
          name: 'Dan Webb',
          added: 'Fri 15:30',
          property: '3-bed house · Bow Road',
          source: 'OnTheMarket',
          tag: 'Booked',
          score: 81,
        },
      ],
    },
  ];

  return (
    <DashboardWindowShell tabTitle="propily · Leads" activeNav="lead-capture">
      <div className="flex h-full flex-col justify-between gap-2.5">
        {/* Screen Header */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-black sm:text-[15px]">Leads</h4>
            <p className="text-[10px] text-black/65">Harlow and Rye · Typed in once, synced everywhere</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#063322] px-2.5 py-1 text-[10px] font-semibold text-white">
            <Plus className="h-3 w-3" aria-hidden="true" /> Add Lead
          </span>
        </div>

        {/* Summary Metrics Strip */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Leads to reply', value: '19' },
            { label: 'Hot leads (70+)', value: '10' },
            { label: 'Booked overnight', value: '2' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-[3px] border border-[#DDE5E0] bg-white px-2.5 py-1.5"
            >
              <p className="text-[9.5px] text-black/65">{stat.label}</p>
              <p className="font-mono text-xs font-semibold text-black tabular-nums sm:text-sm">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* 3-Column Pipeline Board */}
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-3">
          {columns.map((col, colIdx) => (
            <div
              key={col.name}
              className={`flex flex-col rounded-[3px] border border-[#DDE5E0] border-t-2 ${col.accent} bg-white/80 p-2 ${
                colIdx === 2 ? 'hidden sm:flex' : ''
              }`}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[9.5px] font-semibold tracking-wide text-black">
                  <span className={`h-1.5 w-1.5 rounded-full ${col.dot}`} />
                  {col.name}
                </span>
                <span className="font-mono text-[9.5px] font-semibold text-black/60">
                  {col.count}
                </span>
              </div>

              <div className="space-y-1.5">
                {col.cards.map((card) => (
                  <div
                    key={card.name}
                    className="rounded-[3px] border border-[#E2EAE5] bg-white p-2 shadow-[0_1px_4px_rgba(0,40,25,0.03)]"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#063322] text-[8px] font-semibold text-white">
                          {card.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[10.5px] font-semibold text-black">
                            {card.name}
                          </p>
                          <p className="truncate text-[8.5px] text-black/60">{card.added}</p>
                        </div>
                      </div>
                      <ScoreRing score={card.score} />
                    </div>
                    <p className="mt-1.5 truncate rounded-[2px] bg-[#F3F6F4] px-1.5 py-1 text-[9px] text-black">
                      {card.property}
                    </p>
                    <div className="mt-1.5 flex items-center justify-between gap-1">
                      <span className="rounded-[2px] bg-[#E8F5EF] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#005B3A]">
                        {card.tag}
                      </span>
                      <span className="truncate text-[8.5px] text-black/60">{card.source}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardWindowShell>
  );
}

/* 2. Smart Viewing Coordination - Matches crm-propilyai-viewings */
function ViewingCoordinationScreen() {
  const branches = [
    {
      name: 'Islington & Rectory Grove',
      viewings: 6,
      unassigned: '0 today',
      nextSlot: '10:30 · Tom Ellis (Alex Morgan)',
      agents: '4 / 5',
      load: '78%',
    },
    {
      name: 'Park Lane & Mayfair',
      viewings: 5,
      unassigned: '0 today',
      nextSlot: '12:00 · Sofia Marin',
      agents: '3 / 4',
      load: '72%',
    },
    {
      name: 'Shoreditch & Hackney',
      viewings: 3,
      unassigned: '0 today',
      nextSlot: '15:30 · Dan Webb',
      agents: '2 / 3',
      load: '64%',
    },
  ];

  return (
    <DashboardWindowShell
      tabTitle="propily · Viewings"
      activeNav="viewing-coordination"
      branchLabel="Google & Outlook Synced"
    >
      <div className="flex h-full flex-col justify-between gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-black sm:text-[15px]">Viewings</h4>
            <p className="text-[10px] text-black/65">Agency overview · Tue, 24 Nov 2026</p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="rounded-[3px] border border-[#DDE5E0] bg-white px-2 py-1 text-[9.5px] font-medium text-black">
              Daily limit: 8/agent
            </span>
            <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#063322] px-2.5 py-1 text-[10px] font-semibold text-white">
              <Plus className="h-3 w-3" aria-hidden="true" /> Schedule viewing
            </span>
          </div>
        </div>

        {/* 4 KPI Strip */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { label: 'Viewings today', value: '14' },
            { label: 'Unassigned', value: '0' },
            { label: 'Starting soon', value: '3' },
            { label: 'Synced calendars', value: '100%' },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-[3px] border border-[#DDE5E0] bg-white px-2.5 py-1.5"
            >
              <p className="text-[9.5px] text-black/65">{kpi.label}</p>
              <p className="font-mono text-xs font-semibold text-black tabular-nums sm:text-sm">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {/* Branches Table */}
        <div className="flex-1 overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-white p-3">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-black">Branches</p>
              <p className="text-[9.5px] text-black/60">Prioritised by urgency &amp; route proximity</p>
            </div>
            <span className="rounded-[3px] bg-[#F3F6F4] px-2 py-0.5 text-[9.5px] font-medium text-black/70">
              All branches balanced
            </span>
          </div>

          <div className="divide-y divide-[#EDF2EF]">
            <div className="grid grid-cols-12 pb-1.5 text-[9px] font-semibold text-black/55">
              <span className="col-span-5">Branch</span>
              <span className="col-span-2 text-center">Viewings</span>
              <span className="col-span-2 hidden text-center sm:block">Agents</span>
              <span className="col-span-3 text-right">Status</span>
            </div>
            {branches.map((branch) => (
              <div
                key={branch.name}
                className="grid grid-cols-12 items-center py-2 text-[10.5px]"
              >
                <div className="col-span-5 flex items-center gap-2 pr-1">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[3px] bg-[#EAF4EE] text-[#005B3A]">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-black">{branch.name}</p>
                    <p className="truncate text-[9px] text-black/60">Next: {branch.nextSlot}</p>
                  </div>
                </div>
                <div className="col-span-2 text-center font-mono font-semibold text-black tabular-nums">
                  {branch.viewings}
                </div>
                <div className="col-span-2 hidden text-center font-mono text-black/75 sm:block">
                  {branch.agents}
                </div>
                <div className="col-span-5 flex items-center justify-end gap-1.5 sm:col-span-3">
                  <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#E8F5EF] px-2 py-0.5 text-[9px] font-semibold text-[#005B3A]">
                    <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" /> On track
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardWindowShell>
  );
}

/* 3. Lettings & Compliance - Matches crm-propilyai-contacts table structure */
function LettingsComplianceScreen() {
  const records = [
    {
      property: '2-Bed Flat, Rectory Grove',
      tenant: 'Tom Ellis · 12-month AST',
      cert: 'CP12 & EICR Valid · Renews 30d early',
      aml: 'Credas & Right to Rent ✓',
      status: 'Signed in 4m',
      tone: 'green' as const,
    },
    {
      property: 'Flat 2, 14 Park Lane',
      tenant: 'James · Managed Tenancy',
      cert: 'Gas Safety renewal due in 30d',
      aml: 'Right to Rent ✓',
      status: 'Renewal Booked',
      tone: 'amber' as const,
    },
    {
      property: '12 Amwell Street, N1',
      tenant: 'Chloe Bennett · Referencing',
      cert: 'EPC Rating B · Valid',
      aml: 'Credas AML Passed',
      status: 'Portal Active',
      tone: 'green' as const,
    },
  ];

  return (
    <DashboardWindowShell
      tabTitle="propily · Compliance"
      activeNav="lettings-compliance"
      branchLabel="UK GDPR Vault"
    >
      <div className="flex h-full flex-col justify-between gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-black sm:text-[15px]">
              Lettings &amp; Statutory Compliance
            </h4>
            <p className="text-[10px] text-black/65">
              144 managed units · Certificates, Right to Rent &amp; E-Signatures
            </p>
          </div>
          <span className="rounded-[3px] bg-[#063322] px-2.5 py-1 text-[10px] font-semibold text-white">
            + Verify Tenant
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Portfolio Valid', value: '98.6%' },
            { label: 'AML Verified', value: '100%' },
            { label: 'Alerts Queued', value: '2 Units' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-[3px] border border-[#DDE5E0] bg-white px-2.5 py-1.5"
            >
              <p className="text-[9.5px] text-black/65">{item.label}</p>
              <p className="font-mono text-xs font-semibold text-black tabular-nums sm:text-sm">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="flex-1 overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-white p-3">
          <div className="grid grid-cols-12 border-b border-[#EDF2EF] pb-1.5 text-[9px] font-semibold text-black/55">
            <span className="col-span-5">Property &amp; Tenancy</span>
            <span className="col-span-4">Statutory Certificates</span>
            <span className="col-span-3 text-right">Status</span>
          </div>
          <div className="divide-y divide-[#EDF2EF]">
            {records.map((rec) => (
              <div
                key={rec.property}
                className="grid grid-cols-12 items-center py-2.5 text-[10.5px]"
              >
                <div className="col-span-5 pr-2">
                  <p className="truncate font-semibold text-black">{rec.property}</p>
                  <p className="truncate text-[9px] text-black/65">{rec.tenant}</p>
                </div>
                <div className="col-span-4 pr-2">
                  <p className="truncate font-medium text-black">{rec.cert}</p>
                  <p className="truncate text-[9px] text-[#005B3A]">{rec.aml}</p>
                </div>
                <div className="col-span-3 flex justify-end">
                  <span
                    className={`rounded-[3px] px-2 py-0.5 text-[9px] font-semibold ${
                      rec.tone === 'green'
                        ? 'bg-[#E8F5EF] text-[#005B3A]'
                        : 'bg-[#FEF3C7] text-[#92400E]'
                    }`}
                  >
                    {rec.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardWindowShell>
  );
}

/* 4. Automated Finance - Minimal chart + ledger inspired by reference screenshot */
function AutomatedFinanceScreen() {
  const weeks = [
    { label: 'W1', height: '42%' },
    { label: 'W2', height: '56%' },
    { label: 'W3', height: '48%' },
    { label: 'W4', height: '66%' },
    { label: 'W5', height: '61%' },
    { label: 'W6', height: '78%' },
    { label: 'W7', height: '72%' },
    { label: 'W8', height: '92%', highlight: true },
  ];

  return (
    <DashboardWindowShell
      tabTitle="propily · Finance"
      activeNav="finance-accounting"
      branchLabel="Alongside Client Account"
    >
      <div className="flex h-full flex-col justify-between gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-black sm:text-[15px]">
              Finance &amp; Rent Tracking
            </h4>
            <p className="text-[10px] text-black/65">
              Rent, arrears &amp; landlord reporting · Updated 12m ago
            </p>
          </div>
          <span className="rounded-[3px] border border-[#DDE5E0] bg-white px-2.5 py-1 text-[10px] font-semibold text-black">
            HMRC Export
          </span>
        </div>

        {/* 3 Clean KPI Tiles */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-[3px] border border-[#DDE5E0] bg-white px-3 py-2">
            <p className="text-[9.5px] text-black/65">Gross rent matched</p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-black tabular-nums sm:text-base">
              £312,450
            </p>
          </div>
          <div className="rounded-[3px] border border-[#DDE5E0] bg-white px-3 py-2">
            <p className="text-[9.5px] text-black/65">On-time collection</p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-[#005B3A] tabular-nums sm:text-base">
              99.4%
            </p>
          </div>
          <div className="rounded-[3px] border border-[#DDE5E0] bg-white px-3 py-2">
            <p className="text-[9.5px] text-black/65">Net payouts queued</p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-black tabular-nums sm:text-base">
              £268,910
            </p>
          </div>
        </div>

        {/* Bottom: Clean Bar Chart Card + Settled Rows */}
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-12">
          <div className="flex flex-col justify-between rounded-[3px] border border-[#DDE5E0] bg-white p-3 sm:col-span-6">
            <p className="text-[10.5px] font-medium text-black/75">
              Rent reconciled, last 8 weeks
            </p>
            <div className="mt-2 flex h-24 items-end gap-1.5">
              {weeks.map((w) => (
                <div key={w.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <div
                    className={`w-full rounded-[2px] ${
                      w.highlight ? 'bg-[#063322]' : 'bg-[#D6E6DD]'
                    }`}
                    style={{ height: w.height }}
                  />
                  <span className="font-mono text-[8px] text-black/55">{w.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[3px] border border-[#DDE5E0] bg-white p-3 sm:col-span-6">
            <p className="text-[10.5px] font-semibold text-black">Recent landlord payouts</p>
            <div className="divide-y divide-[#EDF2EF]">
              {[
                { name: 'Flat 2, 14 Park Lane (Sarah)', net: '£2,789.00', note: '£2,975 rent · £186 Ace Heating' },
                { name: 'Rectory Grove Portfolio', net: '£6,840.00', note: 'Mgmt fee netted · HMRC ready' },
                { name: 'Harlow and Rye Lettings', net: '£14,280.00', note: 'Statement sent to Landlord Portal' },
              ].map((row) => (
                <div key={row.name} className="flex items-center justify-between py-1.5 text-[10px]">
                  <div className="min-w-0 pr-2">
                    <p className="truncate font-medium text-black">{row.name}</p>
                    <p className="truncate text-[8.5px] text-black/60">{row.note}</p>
                  </div>
                  <span className="shrink-0 font-mono font-semibold text-[#005B3A]">
                    {row.net}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardWindowShell>
  );
}

/* 5. Two-Way Client Portals - Matches crm-propilyai-communications split view */
function TwoWayPortalsScreen() {
  return (
    <DashboardWindowShell
      tabTitle="propily · Client Portals"
      activeNav="two-way-portals"
      branchLabel="Shared Tenancy Record"
    >
      <div className="flex h-full flex-col justify-between gap-2.5">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-black sm:text-[15px]">
              Landlord &amp; Tenant Portals
            </h4>
            <p className="text-[10px] text-black/65">
              Tenant repairs, compliance certificates &amp; landlord updates synced live
            </p>
          </div>
          <span className="rounded-[3px] bg-[#E8F5EF] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#005B3A]">
            -64% Calls
          </span>
        </div>

        {/* Channel Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 border-b border-[#E6EDE9] pb-2 text-[10px] font-medium">
          {[
            { name: 'Portal Messages', active: true },
            { name: 'Tenant Repairs (4)', active: false },
            { name: 'Landlord Statements', active: false },
            { name: 'WhatsApp', active: false },
          ].map((t) => (
            <span
              key={t.name}
              className={`rounded-[3px] px-2.5 py-1 ${
                t.active ? 'bg-[#063322] text-white' : 'bg-white text-black/70 border border-[#E2EAE5]'
              }`}
            >
              {t.name}
            </span>
          ))}
        </div>

        {/* Split Inbox & Synced Ticket View */}
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-12">
          <div className="divide-y divide-[#EDF2EF] rounded-[3px] border border-[#DDE5E0] bg-white sm:col-span-5">
            {[
              {
                initials: 'JM',
                title: 'James · MNT-00214',
                snippet: 'Boiler broken · Flat 2, 14 Park Lane',
                badge: '2',
                selected: true,
              },
              {
                initials: 'SR',
                title: 'Sarah (Landlord Portal)',
                snippet: 'Approved £186 Ace Heating · Payout £2,789',
                badge: '1',
                selected: false,
              },
              {
                initials: 'TE',
                title: 'Tom Ellis (Tenant Portal)',
                snippet: '12-month AST signed in 4 minutes',
                badge: '',
                selected: false,
              },
            ].map((thread) => (
              <div
                key={thread.title}
                className={`flex items-center justify-between gap-2 p-2.5 ${
                  thread.selected ? 'bg-[#F1F9F4]' : ''
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E3F3EA] text-[9px] font-semibold text-[#005B3A]">
                    {thread.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-semibold text-black">{thread.title}</p>
                    <p className="truncate text-[9px] text-black/60">{thread.snippet}</p>
                  </div>
                </div>
                {thread.badge && (
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#009760] text-[8.5px] font-bold text-white">
                    {thread.badge}
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-[3px] border border-[#DDE5E0] bg-white p-3 sm:col-span-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#EDF2EF] pb-2">
                <div className="flex items-center gap-2">
                  <Wrench className="h-3.5 w-3.5 text-[#009760]" aria-hidden="true" />
                  <p className="text-[11px] font-semibold text-black">
                    MNT-00214 · Flat 2, 14 Park Lane
                  </p>
                </div>
                <span className="rounded-[2px] bg-[#E8F5EF] px-1.5 py-0.5 text-[9px] font-semibold text-[#005B3A]">
                  Fixed · £186
                </span>
              </div>
              <p className="mt-2 rounded-[3px] bg-[#F6F9F7] p-2 text-[10px] leading-relaxed text-black">
                Reported 01:00 via WhatsApp, triaged by AI, approved within Sarah’s limit, and
                fixed by Ace Heating at 14:40. £186 netted cleanly off £2,975 rent (£2,789 payout).
              </p>
            </div>

            <div className="mt-2 flex items-center justify-between rounded-[3px] border border-[#CFE3D8] bg-[#F2FAF5] px-2.5 py-1.5 text-[9.5px] font-medium text-[#005B3A]">
              <span>Reported → Approved → Booked → Fixed</span>
              <span className="font-mono font-semibold">SYNCED BOTH PORTALS</span>
            </div>
          </div>
        </div>
      </div>
    </DashboardWindowShell>
  );
}

/* 6. Reporting & Market Insights - Matches crm-propilyai-analytics */
function ReportingInsightsScreen() {
  const funnelSteps = [
    { label: 'New Enquiries', count: 142, width: '96%' },
    { label: 'AI Qualified', count: 118, width: '82%' },
    { label: 'Property Matched', count: 104, width: '74%' },
    { label: 'Viewing Scheduled', count: 96, width: '68%' },
    { label: 'Converted / Let Agreed', count: 28, width: '36%' },
  ];

  return (
    <DashboardWindowShell
      tabTitle="propily · Analytics"
      activeNav="market-insights"
      branchLabel="Last 30 days"
    >
      <div className="flex h-full flex-col justify-between gap-2.5">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-black sm:text-[15px]">
              Today Brief &amp; Analytics
            </h4>
            <p className="text-[10px] text-black/65">
              Alex Morgan · Harlow and Rye · Enquiries, viewings &amp; market intel
            </p>
          </div>
          <span className="rounded-[3px] border border-[#DDE5E0] bg-white px-2.5 py-1 text-[10px] font-medium text-black">
            Last 30 days
          </span>
        </div>

        {/* Top 4 KPI Tiles */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { label: 'Pipeline value', value: '£128,400' },
            { label: 'Enquiry-to-viewing', value: '68.4%' },
            { label: 'Avg void period', value: '4.1 days' },
            { label: 'Lets agreed', value: '28' },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-[3px] border border-[#DDE5E0] bg-white px-2.5 py-1.5"
            >
              <p className="text-[9.5px] text-black/65">{kpi.label}</p>
              <p className="font-mono text-xs font-semibold text-black tabular-nums sm:text-sm">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {/* Lead Volume Curve + Conversion Funnel */}
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-12">
          <div className="flex flex-col justify-between rounded-[3px] border border-[#DDE5E0] bg-white p-3 sm:col-span-6">
            <div className="flex items-center justify-between">
              <p className="text-[10.5px] font-semibold text-black">Lead volume</p>
              <span className="font-mono text-[9.5px] font-semibold text-[#009760]">
                +14.2% MoM
              </span>
            </div>
            <svg viewBox="0 0 240 86" className="mt-1 h-24 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="lead-area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#009760" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#009760" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="20" x2="240" y2="20" stroke="#EEF2EF" strokeWidth="1" />
              <line x1="0" y1="46" x2="240" y2="46" stroke="#EEF2EF" strokeWidth="1" />
              <line x1="0" y1="72" x2="240" y2="72" stroke="#EEF2EF" strokeWidth="1" />
              <path
                d="M0 64 C 45 58, 78 36, 120 32 C 162 28, 195 22, 240 16 L 240 82 L 0 82 Z"
                fill="url(#lead-area-grad)"
              />
              <path
                d="M0 64 C 45 58, 78 36, 120 32 C 162 28, 195 22, 240 16"
                fill="none"
                stroke="#006A43"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="flex flex-col justify-between rounded-[3px] border border-[#DDE5E0] bg-white p-3 sm:col-span-6">
            <p className="text-[10.5px] font-semibold text-black">Conversion funnel</p>
            <div className="mt-1.5 space-y-2">
              {funnelSteps.map((step) => (
                <div key={step.label}>
                  <div className="flex items-center justify-between text-[9.5px]">
                    <span className="text-black">{step.label}</span>
                    <span className="font-mono font-semibold text-black tabular-nums">
                      {step.count}
                    </span>
                  </div>
                  <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EDF2EF]">
                    <div
                      className="h-full rounded-full bg-[#009760]"
                      style={{ width: step.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardWindowShell>
  );
}

export default function FeatureDashboardMockup({ tabId }: { tabId: PlatformTabId }) {
  switch (tabId) {
    case 'lead-capture':
      return <LeadCaptureScreen />;
    case 'viewing-coordination':
      return <ViewingCoordinationScreen />;
    case 'lettings-compliance':
      return <LettingsComplianceScreen />;
    case 'finance-accounting':
      return <AutomatedFinanceScreen />;
    case 'two-way-portals':
      return <TwoWayPortalsScreen />;
    case 'market-insights':
      return <ReportingInsightsScreen />;
  }
}
