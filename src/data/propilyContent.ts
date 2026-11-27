export interface CapabilityItem {
  id: string;
  tabId: PlatformTabId;
  title: string;
  description: string;
  iconName: 'phone' | 'sparkles' | 'shield' | 'pound';
}

export type PlatformTabId =
  | 'lead-capture'
  | 'viewing-coordination'
  | 'lettings-compliance'
  | 'finance-accounting'
  | 'two-way-portals'
  | 'market-insights';

export type AppPage =
  | 'home'
  | 'ai-receptionist'
  | 'trinity-ai'
  | 'pricing'
  | 'lead-capture'
  | 'viewing-coordination'
  | 'lettings-compliance'
  | 'finance-accounting'
  | 'two-way-portals'
  | 'market-insights'
  | 'contact'
  | 'about'
  | 'blog'
  | 'login';

export interface PlatformFeature {
  id: PlatformTabId;
  title: string;
  description: string;
  visualHeader: string;
  visualSubheader: string;
  visualMetrics: { label: string; value: string }[];
  visualRows: {
    title: string;
    detail: string;
    badgeText: string;
  }[];
  visualFooter: string;
  visualBackground: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROPILY_ENTITY_SENTENCE =
  'Propily is the AI-powered estate agency operating system for UK residential sales and lettings, connecting a 24/7 AI receptionist, the Propily CRM with Trinity AI, 5-step maintenance, and tenant and landlord portals on one database.';

export const PARTNER_MARKS = [
  'NatWest Accelerator',
  'Barclays Eagle Labs',
  'LMU Big Idea Challenge',
  'Rightmove & Zoopla',
  'UK GDPR Compliant',
];

export const CORE_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'ai-receptionist',
    tabId: 'lead-capture',
    title: '24/7 AI Receptionist',
    description:
      'Answers calls and WhatsApp on your agency’s own number after hours, records consent, qualifies and scores the caller, and books real viewings.',
    iconName: 'phone',
  },
  {
    id: 'trinity-ai',
    tabId: 'viewing-coordination',
    title: 'Propily CRM with Trinity',
    description:
      'One record from the first call to the landlord’s payout. Ask Trinity in plain English on any page to act across leads, viewings, lettings and repairs.',
    iconName: 'sparkles',
  },
  {
    id: 'lettings-compliance',
    tabId: 'lettings-compliance',
    title: 'Lettings, Compliance & Repairs',
    description:
      'Right to Rent, AML, built-in e-signatures, compliance renewals and 5-step maintenance from tenant report to contractor fix and statement.',
    iconName: 'shield',
  },
  {
    id: 'automated-finance',
    tabId: 'finance-accounting',
    title: 'Portals & Landlord Payouts',
    description:
      'Tenants and landlords get their own web and mobile portals synced live, while rent is matched, fees and repairs netted, and HMRC figures prepared.',
    iconName: 'pound',
  },
];

export const PLATFORM_FEATURES: PlatformFeature[] = [
  {
    id: 'lead-capture',
    title: 'Intelligent Lead Capture & Matching',
    description:
      'Every call, WhatsApp message, email and Rightmove, Zoopla or OnTheMarket enquiry lands in one inbox. Applicants are scored out of 100 for budget, timeline and intent, matched to live stock, and followed up automatically.',
    visualHeader: 'Communications & Lead Scoring',
    visualSubheader: 'Phone, WhatsApp, Gmail & Portal enquiries scored 0–100',
    visualMetrics: [
      { label: 'Tom Ellis Score', value: '90 / 100' },
      { label: 'Stock Match', value: '94% Fit' },
    ],
    visualRows: [
      {
        title: 'Tom Ellis · 2-Bed Flat, Rectory Grove',
        detail: 'Inbound call at 23:47 · Budget £3,000 pcm · Matched & viewing booked Sat 10:30',
        badgeText: 'Booked · Score 90',
      },
      {
        title: 'Mia Chen · 1-Bed Flat, Islington',
        detail: 'Rightmove WhatsApp · Budget 25/25, timeline 20/20 · Confirmed for Saturday',
        badgeText: 'Qualified · Score 88',
      },
      {
        title: 'Amara Obi · 2-Bed House, Hackney',
        detail: 'Portal enquiry · Auto-replied in 40 seconds with matched listings',
        badgeText: 'Nurturing · Score 72',
      },
    ],
    visualFooter: 'Tom is typed in once, then appears across leads, matching, deals and tenancies',
    visualBackground: '/assets/aistudio/Mint_Halftone_Terraced_Skyline_6ef477ff.png',
  },
  {
    id: 'viewing-coordination',
    title: 'Viewings, Calendar & Pocket Diary',
    description:
      'Book viewings into real calendar slots across every branch and negotiator diary. Assign Alex Morgan or the right branch team from one board, sync two-way with Google or Outlook, and run viewings from your phone.',
    visualHeader: 'Branch Calendar & Route Sync',
    visualSubheader: 'Desktop, tablet and phone · Google & Outlook synced',
    visualMetrics: [
      { label: 'Today’s Viewings', value: '6 Booked' },
      { label: 'Booked by AI', value: '2 Overnight' },
    ],
    visualRows: [
      {
        title: '10:30 · Tom Ellis · 2-Bed Flat, Rectory Grove',
        detail: 'Booked by AI receptionist · Assigned to Alex Morgan (Islington branch)',
        badgeText: 'Score 90 · Confirmed',
      },
      {
        title: '12:00 · Sofia Marin · 1-Bed Flat, Amwell Street',
        detail: 'In-person viewing · Two-way synced to Google Calendar & mobile app',
        badgeText: 'Google Synced',
      },
      {
        title: '15:30 · Dan Webb · 3-Bed House, Bow Road',
        detail: 'Follow-up viewing · Reschedules update applicant & branch diary together',
        badgeText: 'Outlook Synced',
      },
    ],
    visualFooter: 'Start the day on desktop, plan the week on tablet, work viewings from your pocket',
    visualBackground: '/assets/aistudio/Mint_Halftone_London_Townhouses_982fc08f.png',
  },
  {
    id: 'lettings-compliance',
    title: 'Deals, Referencing & Compliance',
    description:
      'Move cleanly from accepted offer to signed 12-month AST with Right to Rent, AML and referencing recorded with evidence. Built-in self-hosted e-signatures complete in minutes, and safety certificates renew 30 days early.',
    visualHeader: 'Referencing, Contracting & Compliance',
    visualSubheader: 'Right to Rent, AML, self-hosted e-sign & certificates',
    visualMetrics: [
      { label: 'AST Signed In', value: '4 mins' },
      { label: 'Renewal Lead Time', value: '30 Days Early' },
    ],
    visualRows: [
      {
        title: 'Tom Ellis · 2-Bed Flat, Rectory Grove (£2,975 pcm)',
        detail: 'Right to Rent, AML & referencing passed · 12-month AST signed in 4 minutes',
        badgeText: 'Checks Passed',
      },
      {
        title: 'Flat 2, 14 Park Lane · Gas Safety & EICR',
        detail: 'Renewal booked 30 days ahead of expiry with zero shared-folder guesswork',
        badgeText: 'On Time',
      },
      {
        title: '12 Amwell Street · Tenancy Contracting',
        detail: 'Agreement issued directly from the deal; Tenant Portal login dispatched',
        badgeText: 'Portal Live',
      },
    ],
    visualFooter: 'One record from offer and checks through to active tenancy and compliance',
    visualBackground: '/assets/aistudio/Mint_Victorian_Terrace_Panorama_059e9dfc.png',
  },
  {
    id: 'finance-accounting',
    title: 'Finance, Statements & HMRC',
    description:
      'Rent matched, management fees and approved repairs netted off automatically, and landlords paid cleanly. Prepare transparent monthly statements and HMRC-ready figures alongside your client bank account, without spreadsheet reconciliation.',
    visualHeader: 'Rent Matching & Landlord Payouts',
    visualSubheader: 'Automated netting of fees & repairs · HMRC ready',
    visualMetrics: [
      { label: 'Rent Collected', value: '£2,975.00' },
      { label: 'Net Landlord Payout', value: '£2,789.00' },
    ],
    visualRows: [
      {
        title: 'Flat 2, 14 Park Lane · November Settlement',
        detail: '£2,975 rent matched · £186 Ace Heating boiler repair netted off',
        badgeText: 'Paid £2,789.00',
      },
      {
        title: 'Harlow and Rye Portfolio · Monthly Payout Run',
        detail: 'Rent matched across managed tenancies, replacing Rent_Nov_FINAL_v3.xlsx',
        badgeText: 'Reconciled',
      },
      {
        title: 'HMRC & Landlord Tax Figures',
        detail: 'Itemised rent, fees and repair deductions ready for reporting',
        badgeText: 'HMRC Ready',
      },
    ],
    visualFooter: 'Every repair invoice flows straight through to the landlord’s payout statement',
    visualBackground: '/assets/aistudio/Mint_London_Skyline_in_Halftone_ef55659d.png',
  },
  {
    id: 'two-way-portals',
    title: '5-Step Repairs & Client Portals',
    description:
      'Something breaks and Propily handles the rest: reported on any channel, logged by AI, approved by the landlord, fixed by the contractor and settled on the statement. Tenants and landlords track everything in their own portals with zero chasing calls.',
    visualHeader: '5-Step Maintenance & Portal Sync',
    visualSubheader: 'Report → AI Log → Landlord Approve → Contractor Fix → Statement',
    visualMetrics: [
      { label: 'Report to Fixed', value: '13 Hours' },
      { label: 'Office Chasing Calls', value: '0 Calls' },
    ],
    visualRows: [
      {
        title: 'MNT-00214 · Flat 2, 14 Park Lane · Boiler Broken',
        detail: 'Reported at 01:00 on WhatsApp · Triaged by AI · Ace Heating fixed 14:40',
        badgeText: 'Fixed · £186',
      },
      {
        title: 'Tenant Portal · James · Live Repair Tracker',
        detail: 'Follows Reported → Approved → Booked → Fixed, messages & rent dates',
        badgeText: 'Tenant Synced',
      },
      {
        title: 'Landlord Portal · Sarah · Approval & Payout',
        detail: 'Approved within landlord limit · £186 netted cleanly on November statement',
        badgeText: 'Landlord Synced',
      },
    ],
    visualFooter: 'Tenant, landlord, contractor and branch team stay aligned on one repair record',
    visualBackground: '/assets/aistudio/Mint_Halftone_London_Skyline_ace3b437.png',
  },
  {
    id: 'market-insights',
    title: 'Today Brief, Analytics & Trinity',
    description:
      'Start every day briefed on what needs you first: leads to reply to, AI-booked viewings, hot leads and open repairs. Compare branch performance alongside market intel, or ask Trinity in plain English for an instant report.',
    visualHeader: 'Today Brief & Agency Analytics',
    visualSubheader: 'Live priorities, branch pipelines & Trinity automation',
    visualMetrics: [
      { label: 'Enquiries This Week', value: '+18%' },
      { label: 'Hot Leads (70+)', value: '10 Active' },
    ],
    visualRows: [
      {
        title: 'Today Brief · Alex Morgan · Islington Branch',
        detail: '19 leads to reply (+3 overnight) · 6 viewings today (2 booked by AI)',
        badgeText: 'Briefed',
      },
      {
        title: 'Channel Attribution · Phone, WhatsApp & Portals',
        detail: 'Track enquiry-to-viewing conversion across Rightmove, Zoopla & direct calls',
        badgeText: 'Live Feed',
      },
      {
        title: 'Ask Trinity: “Following up today’s leads”',
        detail: 'Summarises hot applicants and drafts follow-ups within your agency rules',
        badgeText: 'Trinity Active',
      },
    ],
    visualFooter: 'Desktop, tablet and mobile app keeps every negotiator working from live data',
    visualBackground: '/assets/aistudio/Mint_Halftone_Victorian_Streetscape_1f4044ee.png',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What is Propily?',
    answer:
      'Propily is an AI-powered CRM and management platform for UK estate and letting agencies, combining an AI receptionist, an in-app AI assistant called Trinity, and tools for leads, viewings, lettings, compliance, finance and reporting. It replaces six disconnected tools with one database.',
  },
  {
    question: 'Can we start with just the CRM or add modules gradually?',
    answer:
      'Yes. Propily is fully customisable: you can start with the CRM on its own, add the 24/7 AI receptionist, or switch on the whole operating system. You choose the modules, rules and guardrails that fit your agency.',
  },
  {
    question: 'How does the AI receptionist handle calls after hours?',
    answer:
      'When a call, WhatsApp or portal enquiry arrives at night, Propily answers on your agency’s own number, states that it is an AI, records contact consent, scores the applicant out of 100 against live stock, and books the viewing directly into a real branch calendar slot.',
  },
  {
    question: 'What can Trinity do inside Propily?',
    answer:
      'Trinity lives on every page of the CRM like another member of your team. Ask in plain English and it answers from live agency data and executes tasks across leads, viewings, lettings, repairs and finance, strictly within your agency’s permissions and guardrails.',
  },
  {
    question: 'How does Propily handle maintenance and landlord statements?',
    answer:
      'Every repair runs the same five steps: reported via call, WhatsApp or the Tenant Portal, triaged by AI, approved by the landlord within their limit, fixed by the contractor, and netted onto the landlord’s monthly statement automatically.',
  },
  {
    question: 'Do tenants and landlords get their own portals?',
    answer:
      'Yes. Tenants and landlords each get web and mobile portals connected to the exact same CRM record your team works in, so tenants report repairs with photos and track progress, while landlords check statements, compliance and payouts without calling the office.',
  },
  {
    question: 'Does Propily hold client money?',
    answer:
      'No. Propily matches rent, nets management fees and repairs, and prepares landlord payout statements and HMRC-ready records alongside your existing client account, keeping banking under your agency’s control.',
  },
  {
    question: 'Who built Propily and how do we get started?',
    answer:
      'Propily was founded by two former UK estate agents, Sajmon Gjyzeli and Margarita Damai, who lived the missed calls and paperwork first-hand. Book a tailored demo and our team will shape the rollout around your branches and workflows.',
  },
];
