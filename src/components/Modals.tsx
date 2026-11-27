'use client';

import { CheckCircle2, KeyRound, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [agency, setAgency] = useState('');
  const [branches, setBranches] = useState('1');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !agency.trim()) {
      setError('Please complete your name, work email, and agency name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setEmail('');
    setAgency('');
    setBranches('1');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 h-dvh w-screen overflow-y-auto bg-white text-black"
    >
      {/* Top Bar inside Full-Viewport White Modal */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-6">
        <img
          src="/assets/aistudio/propily-logo-primary_97bfd4c4.svg"
          alt="Propily"
          className="pointer-events-auto h-7 w-auto sm:h-8"
        />
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close demo modal"
          className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#DDE5E0] bg-white text-black transition-colors hover:border-[#009760] hover:bg-[#F6F9F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Vertically & Horizontally Centered Form Container */}
      <div className="flex min-h-full w-full items-center justify-center px-4 py-20 sm:px-6">
        <div className="w-full max-w-[480px]">
          {submitted ? (
            <div className="rounded-[3px] border border-[#DDE5E0] bg-[#F6F9F7] p-8 text-center sm:p-10">
              <CheckCircle2
                className="mx-auto h-11 w-11 text-[#009760]"
                aria-hidden="true"
              />
              <h2
                id="demo-modal-title"
                className="mt-4 text-2xl font-medium tracking-tight text-black"
              >
                Demo request received
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-black/80">
                Thank you, {name}. Our UK onboarding specialist will send calendar options to{' '}
                <span className="font-semibold text-black">{email}</span> for {agency}.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-7 h-[46px] w-full rounded-[3px] bg-[#009760] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760]"
              >
                Return to Propily
              </button>
            </div>
          ) : (
            <div>
              <div className="text-center">
                <h2
                  id="demo-modal-title"
                  className="text-3xl font-medium tracking-tight text-black sm:text-[34px]"
                >
                  Book a live agency walkthrough
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-black/75 sm:text-base">
                  See how Propily answers enquiries 24/7 and runs your branch CRM in one connected
                  system.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="demo-name"
                    className="block text-xs font-semibold text-black"
                  >
                    Full Name
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Sarah Jenkins"
                    className="mt-1.5 h-[44px] w-full rounded-[3px] border border-[#CFDAD4] bg-white px-3.5 text-sm text-black outline-none transition-colors focus:border-[#009760] focus:ring-2 focus:ring-[#009760]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-email"
                    className="block text-xs font-semibold text-black"
                  >
                    Work Email
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sarah@chaseestates.co.uk"
                    className="mt-1.5 h-[44px] w-full rounded-[3px] border border-[#CFDAD4] bg-white px-3.5 text-sm text-black outline-none transition-colors focus:border-[#009760] focus:ring-2 focus:ring-[#009760]/15"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="demo-agency"
                      className="block text-xs font-semibold text-black"
                    >
                      Agency Name
                    </label>
                    <input
                      id="demo-agency"
                      type="text"
                      value={agency}
                      onChange={(e) => setAgency(e.target.value)}
                      placeholder="Chase Side Lettings Ltd"
                      className="mt-1.5 h-[44px] w-full rounded-[3px] border border-[#CFDAD4] bg-white px-3.5 text-sm text-black outline-none transition-colors focus:border-[#009760] focus:ring-2 focus:ring-[#009760]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-branches"
                      className="block text-xs font-semibold text-black"
                    >
                      Branches
                    </label>
                    <select
                      id="demo-branches"
                      value={branches}
                      onChange={(e) => setBranches(e.target.value)}
                      className="mt-1.5 h-[44px] w-full rounded-[3px] border border-[#CFDAD4] bg-white px-3 text-sm text-black outline-none transition-colors focus:border-[#009760] focus:ring-2 focus:ring-[#009760]/15"
                    >
                      <option value="1">1 Office</option>
                      <option value="2-5">2 to 5 Offices</option>
                      <option value="6+">6+ Offices</option>
                    </select>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-2 h-[48px] w-full rounded-[3px] bg-[#009760] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760]"
                >
                  Request Live Demo
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface PortalModalProps {
  isOpen: boolean;
  portalType: 'landlord' | 'tenant';
  onSwitchType: (type: 'landlord' | 'tenant') => void;
  onClose: () => void;
}

export function PortalModal({
  isOpen,
  portalType,
  onSwitchType,
  onClose,
}: PortalModalProps) {
  const [email, setEmail] = useState('');
  const [agencyCode, setAgencyCode] = useState('');
  const [error, setError] = useState('');
  const [sentLink, setSentLink] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter the email address registered with your letting agency.');
      return;
    }
    setError('');
    setSentLink(true);
  };

  const handleClose = () => {
    setSentLink(false);
    setError('');
    setEmail('');
    setAgencyCode('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md rounded-[3px] border border-[#DDE5E0] bg-white p-6 shadow-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] bg-[#005B3A] text-white">
              <KeyRound className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="portal-modal-title"
                className="text-xl font-medium tracking-tight text-black"
              >
                {portalType === 'landlord'
                  ? 'Landlord Portal Sign In'
                  : 'Tenant Portal Sign In'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close portal modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-[#E2EAE5] text-black hover:bg-[#F6F9F7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Segmented Switch */}
        <div className="mt-5 grid grid-cols-2 gap-1 rounded-[3px] border border-[#DDE5E0] bg-[#F6F9F7] p-1">
          <button
            type="button"
            onClick={() => {
              onSwitchType('landlord');
              setSentLink(false);
              setError('');
            }}
            className={`rounded-[3px] py-2 text-xs font-semibold transition-colors ${
              portalType === 'landlord'
                ? 'bg-[#005B3A] text-white'
                : 'text-black hover:text-[#009760]'
            }`}
          >
            Landlord Portal
          </button>
          <button
            type="button"
            onClick={() => {
              onSwitchType('tenant');
              setSentLink(false);
              setError('');
            }}
            className={`rounded-[3px] py-2 text-xs font-semibold transition-colors ${
              portalType === 'tenant'
                ? 'bg-[#005B3A] text-white'
                : 'text-black hover:text-[#009760]'
            }`}
          >
            Tenant Portal
          </button>
        </div>

        {sentLink ? (
          <div className="mt-5 rounded-[3px] border border-[#DDE5E0] bg-[#F6F9F7] p-5 text-center">
            <CheckCircle2
              className="mx-auto h-8 w-8 text-[#009760]"
              aria-hidden="true"
            />
            <h3 className="mt-2.5 text-base font-medium text-black">
              Secure sign-in link dispatched
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-black">
              If an active {portalType} account matches{' '}
              <span className="font-semibold text-black">{email}</span>, a one-time verified
              portal link has been sent.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-4 w-full rounded-[3px] bg-[#009760] px-4 py-2 text-xs font-semibold text-white hover:bg-[#005B3A]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label
                htmlFor="portal-email"
                className="block text-xs font-semibold text-black"
              >
                Registered Email Address
              </label>
              <input
                id="portal-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  portalType === 'landlord'
                    ? 'landlord@portfolio.co.uk'
                    : 'tenant@example.co.uk'
                }
                className="mt-1.5 w-full rounded-[3px] border border-[#CFDAD4] bg-white px-3.5 py-2.5 text-sm text-black outline-none focus:border-[#009760] focus:ring-2 focus:ring-[#009760]/15"
              />
            </div>

            <div>
              <label
                htmlFor="portal-code"
                className="block text-xs font-semibold text-black"
              >
                Agency Reference Code (Optional)
              </label>
              <input
                id="portal-code"
                type="text"
                value={agencyCode}
                onChange={(e) => setAgencyCode(e.target.value)}
                placeholder="e.g. LON-CENTRAL"
                className="mt-1.5 w-full rounded-[3px] border border-[#CFDAD4] bg-white px-3.5 py-2.5 text-sm text-black outline-none focus:border-[#009760] focus:ring-2 focus:ring-[#009760]/15"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-[3px] bg-[#009760] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005B3A]"
            >
              Continue to {portalType === 'landlord' ? 'Landlord' : 'Tenant'} Portal
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export type InfoTopic = 'blog' | 'tutorials' | 'about' | 'careers' | 'pricing';

interface InfoModalProps {
  topic: InfoTopic | null;
  onClose: () => void;
  onOpenDemo: () => void;
}

const INFO_TOPICS: Record<
  InfoTopic,
  {
    eyebrow: string;
    title: string;
    summary: string;
    items: { heading: string; detail: string; meta: string }[];
    ctaLabel: string;
  }
> = {
  blog: {
    eyebrow: 'Resources · Blog',
    title: 'Propily Insights for UK Estate & Letting Agencies',
    summary:
      'Practical playbooks on 24/7 enquiry capture, Right to Rent automation, and multi-branch client accounting.',
    items: [
      {
        heading: 'Why 42% of Rightmove Leads Go Cold After 6pm',
        detail:
          'How instant WhatsApp and voice qualification turns out-of-hours portal enquiries into confirmed morning viewings.',
        meta: '6 min read · Lead Conversion',
      },
      {
        heading: 'Eliminating Compliance Gaps Across Multi-Office Portfolios',
        detail:
          'Structuring automated 60-day alerts for CP12 Gas Safety, EICR, and Right to Rent share code renewals.',
        meta: '5 min read · Lettings Compliance',
      },
      {
        heading: 'Netting Repairs & Agency Splits Before Landlord Payouts',
        detail:
          'Connecting tenant maintenance tickets straight through to itemised statements and HMRC-ready exports.',
        meta: '7 min read · Client Accounting',
      },
    ],
    ctaLabel: 'Book a Live Walkthrough',
  },
  tutorials: {
    eyebrow: 'Resources · Tutorials',
    title: 'Product Tutorials & Implementation Walkthroughs',
    summary:
      'Short guided walkthroughs showing how agency teams deploy Propily from day one.',
    items: [
      {
        heading: '1. Configuring Your 24/7 AI Receptionist & Call Handoff',
        detail:
          'Set branch hours, caller consent prompts, tenant recognition, and warm negotiator transfer rules in under 15 minutes.',
        meta: 'Video Guide · 4 mins',
      },
      {
        heading: '2. Using Trinity AI Inside Any Contact or Tenancy Record',
        detail:
          'Ask plain-English questions across full call logs, allocate unassigned viewings, and draft renewal emails.',
        meta: 'Video Guide · 5 mins',
      },
      {
        heading: '3. Connecting Google Calendar, Outlook & Portal Feeds',
        detail:
          'Sync negotiator availability with nearest-branch routing for Rightmove and Zoopla enquiries.',
        meta: 'Setup Guide · 3 mins',
      },
    ],
    ctaLabel: 'Request Guided Onboarding',
  },
  about: {
    eyebrow: 'Company · About Propily',
    title: 'Built for Modern UK Estate & Letting Agencies',
    summary:
      'Propily Ltd (Registered in England, no. 17520247, Enfield, London EN2 6NN) builds the unified AI operating system replacing disconnected agency tools.',
    items: [
      {
        heading: 'One Connected Record from First Call to Landlord Payout',
        detail:
          'Instead of stitching together separate phone systems, CRMs, e-signature tools, and spreadsheets, Propily runs the full lifecycle in one system.',
        meta: 'Unified Architecture',
      },
      {
        heading: 'Strict Multi-Branch Isolation & UK/EU Data Residency',
        detail:
          'Every office boundary is enforced at the data layer in alignment with UK GDPR and the Data Protection Act 2018.',
        meta: 'Enterprise Governance',
      },
      {
        heading: 'Managed Migration by UK PropTech Engineers',
        detail:
          'Our specialists configure templates, import historical tenancies, and launch revenue-first modules within 5 to 7 working days.',
        meta: 'Dedicated Onboarding',
      },
    ],
    ctaLabel: 'Speak With Our Team',
  },
  careers: {
    eyebrow: 'Company · Careers',
    title: 'Build the Operating System for UK Property Agencies',
    summary:
      'We are hiring engineers, product designers, and UK lettings implementation specialists across London and hybrid teams.',
    items: [
      {
        heading: 'Senior Full-Stack Engineer (TypeScript & Voice AI)',
        detail:
          'Build low-latency call orchestration, live CRM sync, and multi-tenant branch permission systems.',
        meta: 'London / Hybrid · Engineering',
      },
      {
        heading: 'Agency Onboarding & Implementation Specialist',
        detail:
          'Lead 40-minute workflow discovery sessions and data migrations for single and multi-branch UK agencies.',
        meta: 'London / Remote UK · Operations',
      },
      {
        heading: 'Product Designer (Workflows & Client Portals)',
        detail:
          'Design high-clarity interfaces for negotiators, landlords, and tenants managing residential portfolios.',
        meta: 'London / Hybrid · Design',
      },
    ],
    ctaLabel: 'Get in Touch With Propily',
  },
  pricing: {
    eyebrow: 'Pricing · Transparent Branch & Unit Plans',
    title: 'Simple Pricing Scaled to Your Active Branches & Portfolio',
    summary:
      'Every plan includes the 24/7 AI Receptionist, Trinity AI, 9-stage CRM, compliance workflows, and both Landlord & Tenant portals with managed onboarding.',
    items: [
      {
        heading: 'Single-Branch Growth Agencies',
        detail:
          'Full AI voice and WhatsApp reception, automated viewing booking, compliance tracking, and client portals for independent offices.',
        meta: 'Per Branch + Managed Units',
      },
      {
        heading: 'Multi-Office & Regional Networks',
        detail:
          'Volume pricing with strict branch isolation, nearest-branch viewing routing, cross-office reporting, and bulk legacy CRM migration.',
        meta: 'Custom Multi-Branch Tier',
      },
      {
        heading: 'Zero Self-Setup Risk',
        detail:
          '40-minute workflow discovery and managed configuration handled directly by our UK onboarding engineers.',
        meta: 'Included in All Plans',
      },
    ],
    ctaLabel: 'Request a Portfolio Quote',
  },
};

export function InfoModal({ topic, onClose, onOpenDemo }: InfoModalProps) {
  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, onClose]);

  if (!topic) return null;

  const content = INFO_TOPICS[topic];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-[3px] border border-[#DDE5E0] bg-white p-6 shadow-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-black">{content.eyebrow}</p>
            <h2
              id="info-modal-title"
              className="mt-1 text-2xl font-medium tracking-tight text-black sm:text-[26px]"
            >
              {content.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-[#E2EAE5] text-black hover:bg-[#F6F9F7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-black">{content.summary}</p>

        <div className="mt-5 space-y-3">
          {content.items.map((item) => (
            <div
              key={item.heading}
              className="rounded-[3px] border border-[#DDE5E0] bg-[#F6F9F7] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[15px] font-medium text-black">{item.heading}</h3>
                <span className="font-mono text-[11px] font-medium text-[#005B3A]">
                  {item.meta}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-black">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-[38px] rounded-[3px] border border-[#CFDAD4] bg-white px-4 text-sm font-semibold text-black transition-colors hover:border-[#009760] hover:text-[#005B3A]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenDemo();
            }}
            className="h-[38px] rounded-[3px] bg-[#009760] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#005B3A]"
          >
            {content.ctaLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
