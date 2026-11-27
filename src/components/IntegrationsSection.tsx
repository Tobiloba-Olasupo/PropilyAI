'use client';

import { motion } from 'motion/react';

interface IntegrationItem {
  name: string;
  category: string;
  src?: string;
  showTitleWithIcon?: boolean;
  isDriveSvg?: boolean;
  isCredasMark?: boolean;
}

function GoogleDriveColorVector() {
  return (
    <svg viewBox="0 0 32 32" className="h-[22px] w-[22px] shrink-0" aria-hidden="true">
      <path d="M12.2 5.5 4.2 19.3l3.9 6.7L16.1 12.2 12.2 5.5Z" fill="#0F9D58" />
      <path d="M19.8 5.5H12.2l8 13.8h7.6l-8-13.8Z" fill="#FFBA00" />
      <path d="M12.1 19.3 8.1 26h15.8l3.9-6.7H12.1Z" fill="#2684FC" />
    </svg>
  );
}

const ROW_ONE_INTEGRATIONS: IntegrationItem[] = [
  {
    name: 'Rightmove',
    category: 'Property Portal Leads',
    src: '/assets/aistudio/rightmove_94d45507.png',
  },
  {
    name: 'Zoopla',
    category: 'Property Portal Leads',
    src: '/assets/aistudio/zoopla_78c5eab4.png',
  },
  {
    name: 'OnTheMarket',
    category: 'Property Portal Leads',
    src: '/assets/aistudio/onthemarket_d1ec4baa.png',
  },
  {
    name: 'WhatsApp Business',
    category: 'AI Receptionist Messaging',
    src: '/assets/aistudio/whatsapp_3c613795.png',
  },
  {
    name: 'CREDAS',
    category: 'Identity, AML & Right to Rent',
    src: '/assets/aistudio/credas_154a0ff7.png',
    isCredasMark: true,
    showTitleWithIcon: true,
  },
];

const ROW_TWO_INTEGRATIONS: IntegrationItem[] = [
  {
    name: 'Gmail',
    category: 'Email & Thread Sync',
    src: '/assets/aistudio/gmail_8697fc71.png',
    showTitleWithIcon: true,
  },
  {
    name: 'Google Calendar',
    category: 'Viewing Diary Sync',
    src: '/assets/aistudio/gcal_a3c7ae84.png',
    showTitleWithIcon: true,
  },
  {
    name: 'Microsoft Outlook',
    category: 'Email & Calendar Sync',
    src: '/assets/aistudio/outlook_8fe6a73c.png',
    showTitleWithIcon: true,
  },
  {
    name: 'Stripe',
    category: 'Payments & Billing',
    src: '/assets/aistudio/stripe_224e397e.png',
  },
  {
    name: 'Google Drive',
    category: 'Property & Tenancy Docs',
    isDriveSvg: true,
    showTitleWithIcon: true,
  },
];

function ESignatureBadgeVector() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0 text-[#005B3A]" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 15.5c1.5-2.5 3-2.5 4.2-.3.9 1.6 2.1.4 3.3-1.4l2.5-3.8" stroke="#009760" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MarqueeChip({ item }: { item: IntegrationItem }) {
  return (
    <div className="group/chip flex shrink-0 flex-col justify-center rounded-[3px] border border-[#DDE5E0] bg-white px-6 py-3.5 shadow-[0_2px_10px_rgba(0,40,25,0.03)] transition-all duration-200 hover:border-[#009760] hover:bg-[#F7FBF9]">
      <div className="flex h-7 items-center gap-2.5">
        {item.name === 'E-Signature' ? (
          <ESignatureBadgeVector />
        ) : item.isDriveSvg ? (
          <GoogleDriveColorVector />
        ) : item.isCredasMark ? (
          <div className="h-[22px] w-[19px] shrink-0 overflow-hidden">
            <img
              src={item.src}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="h-[22px] w-auto max-w-none object-left"
            />
          </div>
        ) : (
          <img
            src={item.src}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="h-[22px] w-auto object-contain"
          />
        )}
        {item.showTitleWithIcon && (
          <span
            className={`whitespace-nowrap text-[15px] tracking-tight text-black ${
              item.isCredasMark ? 'font-bold tracking-[0.06em]' : 'font-semibold'
            }`}
          >
            {item.name}
          </span>
        )}
      </div>
      <p className="mt-1 whitespace-nowrap text-[11px] font-normal text-black/75">
        {item.category}
      </p>
    </div>
  );
}

export default function IntegrationsSection() {
  return (
    <section id="integrations" className="overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-medium tracking-tight text-black sm:text-[44px] sm:leading-[1.1]">
            Connected to the services your agency already depends on.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-black sm:text-lg">
            Sync Rightmove, Zoopla, OnTheMarket, WhatsApp, Gmail, Google Calendar, Microsoft
            Outlook, Credas, Google Drive and Stripe in one connected workflow.
          </p>
        </motion.div>
      </div>

      {/* Dual Counter-Scrolling Integration Marquees */}
      <div className="relative mx-auto mt-12 max-w-[1440px]">
        {/* Edge Fade Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
        />

        <div className="space-y-4">
          {/* Row 1: Scrolls Left */}
          <div className="group flex overflow-hidden">
            <div className="flex w-max gap-4 pr-4 animate-marquee-left group-hover:[animation-play-state:paused]">
              {[
                ...ROW_ONE_INTEGRATIONS,
                ...ROW_ONE_INTEGRATIONS,
                ...ROW_ONE_INTEGRATIONS,
                ...ROW_ONE_INTEGRATIONS,
              ].map((item, idx) => (
                <MarqueeChip key={`${item.name}-r1-${idx}`} item={item} />
              ))}
            </div>
          </div>

          {/* Row 2: Scrolls Right */}
          <div className="group flex overflow-hidden">
            <div className="flex w-max gap-4 pr-4 animate-marquee-right group-hover:[animation-play-state:paused]">
              {[
                ...ROW_TWO_INTEGRATIONS,
                ...ROW_TWO_INTEGRATIONS,
                ...ROW_TWO_INTEGRATIONS,
                ...ROW_TWO_INTEGRATIONS,
              ].map((item, idx) => (
                <MarqueeChip key={`${item.name}-r2-${idx}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-[1340px] px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-black/75">
          Fully customisable. Start with the CRM on its own, add the AI receptionist, or switch on
          the whole system.
        </p>
      </div>
    </section>
  );
}
