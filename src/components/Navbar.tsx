'use client';

import {
  BookOpen,
  Briefcase,
  CalendarCheck,
  ChartLineUp,
  Circuitry,
  Coins,
  FileText,
  Funnel,
  Headset,
  Info,
  PhoneCall,
  PlayCircle,
  UsersThree,
} from '@phosphor-icons/react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PLATFORM_FEATURES, type AppPage, type PlatformTabId } from '../data/propilyContent';
import type { InfoTopic } from './Modals';

interface NavbarProps {
  currentPage?: AppPage;
  onOpenDemo: () => void;
  onOpenLogin: () => void;
  onSelectModule: (tabId: PlatformTabId) => void;
  onOpenInfo: (topic: InfoTopic) => void;
  onOpenAiReceptionist?: () => void;
  onNavigatePage?: (page: AppPage) => void;
  onNavigateHomeSection?: (selector: string) => void;
}

const PAGE_HREFS: Record<AppPage, string> = {
  home: '/',
  'ai-receptionist': '/ai-receptionist',
  'trinity-ai': '/trinity-ai',
  pricing: '/pricing',
  'lead-capture': '/intelligent-lead-capture',
  'viewing-coordination': '/viewing-coordination',
  'lettings-compliance': '/lettings-compliance',
  'finance-accounting': '/automated-finance',
  'two-way-portals': '/two-way-portals',
  'market-insights': '/reporting-market-insights',
  contact: '/contact',
  about: '/about',
  blog: '/blog',
  login: '/login',
};

type DesktopDropdown = 'product' | 'resources' | 'company' | null;

const CORE_AI_ITEMS: {
  id: 'ai-receptionist' | 'trinity-ai';
  title: string;
  subtitle: string;
  href: string;
  icon: typeof Headset;
}[] = [
  {
    id: 'ai-receptionist',
    title: '24/7 AI Receptionist',
    subtitle: 'Instant voice, WhatsApp & portal enquiry handling',
    href: '/ai-receptionist',
    icon: Headset,
  },
  {
    id: 'trinity-ai',
    title: 'Trinity AI',
    subtitle: 'Internal AI assistant for negotiators & property managers',
    href: '/trinity-ai',
    icon: Circuitry,
  },
];

function getFeatureIcon(id: PlatformTabId) {
  switch (id) {
    case 'lead-capture':
      return Funnel;
    case 'viewing-coordination':
      return CalendarCheck;
    case 'lettings-compliance':
      return FileText;
    case 'finance-accounting':
      return Coins;
    case 'two-way-portals':
      return UsersThree;
    case 'market-insights':
      return ChartLineUp;
  }
}

export default function Navbar({
  currentPage = 'home',
  onOpenDemo,
  onOpenLogin,
  onSelectModule,
  onOpenInfo,
  onOpenAiReceptionist,
  onNavigatePage,
  onNavigateHomeSection,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<DesktopDropdown>(null);
  const [activeDropdown, setActiveDropdown] = useState<DesktopDropdown>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (menu: DesktopDropdown) => {
    clearCloseTimer();
    setActiveDropdown(menu);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveDropdown(null);
    }, 220);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      clearCloseTimer();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const goHome = () => {
    setActiveDropdown(null);
    setMobileOpen(false);
    if (onNavigatePage) {
      onNavigatePage('home');
      return;
    }
    if (onNavigateHomeSection) {
      onNavigateHomeSection('#top');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAiItemPick = (item: (typeof CORE_AI_ITEMS)[number]) => {
    setActiveDropdown(null);
    setMobileOpen(false);
    if (onNavigatePage) {
      onNavigatePage(item.id);
      return;
    }
    if (item.id === 'ai-receptionist' && onOpenAiReceptionist) {
      onOpenAiReceptionist();
    }
  };

  const handleFeaturePick = (tabId: PlatformTabId) => {
    setActiveDropdown(null);
    setMobileOpen(false);
    if (onNavigatePage) {
      onNavigatePage(tabId);
      return;
    }
    onSelectModule(tabId);
  };

  const handlePricingPick = () => {
    setActiveDropdown(null);
    setMobileOpen(false);
    if (onNavigatePage) {
      onNavigatePage('pricing');
      return;
    }
    onOpenInfo('pricing');
  };

  const handlePagePick = (page: AppPage, fallbackTopic?: InfoTopic) => {
    setActiveDropdown(null);
    setMobileOpen(false);
    if (onNavigatePage) {
      onNavigatePage(page);
      return;
    }
    if (fallbackTopic) {
      onOpenInfo(fallbackTopic);
    } else if (page === 'contact') {
      onOpenDemo();
    }
  };

  const handleInfoPick = (topic: InfoTopic) => {
    setActiveDropdown(null);
    setMobileOpen(false);
    onOpenInfo(topic);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
    >
      <div className="relative mx-auto flex max-w-[1340px] items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left Group: Brand Logo + Primary Navigation */}
        <div className="flex items-center gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              goHome();
            }}
            aria-label="Propily home"
            className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760]"
          >
            <img
              src="/assets/aistudio/propily-logo-primary_97bfd4c4.svg"
              alt="Propily"
              className="h-7 w-auto sm:h-[32px]"
            />
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 text-[14.5px] font-semibold text-black md:flex"
          >
            {/* 1. Product (Wide Modal Dropdown Trigger) */}
            <div
              onMouseEnter={() => openMenu('product')}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={activeDropdown === 'product'}
                onClick={() =>
                  setActiveDropdown((prev) => (prev === 'product' ? null : 'product'))
                }
                className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#009760] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760] ${
                  activeDropdown === 'product' ||
                  (currentPage !== 'home' &&
                    currentPage !== 'pricing' &&
                    currentPage !== 'blog' &&
                    currentPage !== 'about' &&
                    currentPage !== 'contact')
                    ? 'text-[#009760]'
                    : 'text-black'
                }`}
              >
                <span>Product</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    activeDropdown === 'product' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* 2. Pricing (Direct Top-Level Page Link) */}
            <a
              href={PAGE_HREFS.pricing}
              onClick={(e) => {
                e.preventDefault();
                handlePricingPick();
              }}
              onMouseEnter={() => setActiveDropdown(null)}
              className={`shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#009760] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760] ${
                currentPage === 'pricing' ? 'text-[#009760]' : 'text-black'
              }`}
            >
              Pricing
            </a>

            {/* 3. Resources (Dropdown Trigger) */}
            <div
              className="relative"
              onMouseEnter={() => openMenu('resources')}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={activeDropdown === 'resources'}
                onClick={() =>
                  setActiveDropdown((prev) => (prev === 'resources' ? null : 'resources'))
                }
                className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#009760] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760] ${
                  activeDropdown === 'resources' || currentPage === 'blog'
                    ? 'text-[#009760]'
                    : 'text-black'
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    activeDropdown === 'resources' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {activeDropdown === 'resources' && (
                <div className="absolute left-0 top-full z-50 w-[330px] pt-3">
                  <div className="divide-y divide-[#EDF2EF] rounded-[3px] border border-[#DDE5E0] bg-white px-2.5 py-1.5 shadow-[0_14px_36px_rgba(0,40,25,0.12)]">
                    <a
                      href={PAGE_HREFS.blog}
                      onClick={(e) => {
                        e.preventDefault();
                        handlePagePick('blog', 'blog');
                      }}
                      className={`flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#F4FAF7] ${
                        currentPage === 'blog' ? 'bg-[#F4FAF7]' : ''
                      }`}
                    >
                      <BookOpen
                        weight="regular"
                        size={18}
                        className="mt-0.5 shrink-0 text-[#009760]"
                        aria-hidden="true"
                      />
                      <div>
                        <p
                          className={`text-[13.5px] font-semibold ${
                            currentPage === 'blog' ? 'text-[#005B3A]' : 'text-black'
                          }`}
                        >
                          Blog
                        </p>
                        <p className="mt-0.5 text-xs font-normal text-black">
                          Agency automation playbooks &amp; UK lettings insights
                        </p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleInfoPick('tutorials')}
                      className="flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#F4FAF7]"
                    >
                      <PlayCircle
                        weight="regular"
                        size={18}
                        className="mt-0.5 shrink-0 text-[#009760]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-black">Tutorials</p>
                        <p className="mt-0.5 text-xs font-normal text-black">
                          Guided setup walkthroughs for your agency team
                        </p>
                      </div>
                    </button>

                    <a
                      href={PAGE_HREFS['lettings-compliance']}
                      onClick={(e) => {
                        e.preventDefault();
                        handleFeaturePick('lettings-compliance');
                      }}
                      className={`flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#F4FAF7] ${
                        currentPage === 'lettings-compliance' ? 'bg-[#F4FAF7]' : ''
                      }`}
                    >
                      <FileText
                        weight="regular"
                        size={18}
                        className="mt-0.5 shrink-0 text-[#009760]"
                        aria-hidden="true"
                      />
                      <div>
                        <p
                          className={`text-[13.5px] font-semibold ${
                            currentPage === 'lettings-compliance' ? 'text-[#005B3A]' : 'text-black'
                          }`}
                        >
                          Compliance &amp; AML Guide
                        </p>
                        <p className="mt-0.5 text-xs font-normal text-black">
                          Right to Rent, CP12, EICR &amp; e-signature workflows
                        </p>
                      </div>
                    </a>

                    <a
                      href={PAGE_HREFS['two-way-portals']}
                      onClick={(e) => {
                        e.preventDefault();
                        handleFeaturePick('two-way-portals');
                      }}
                      className={`flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#F4FAF7] ${
                        currentPage === 'two-way-portals' ? 'bg-[#F4FAF7]' : ''
                      }`}
                    >
                      <UsersThree
                        weight="regular"
                        size={18}
                        className="mt-0.5 shrink-0 text-[#009760]"
                        aria-hidden="true"
                      />
                      <div>
                        <p
                          className={`text-[13.5px] font-semibold ${
                            currentPage === 'two-way-portals' ? 'text-[#005B3A]' : 'text-black'
                          }`}
                        >
                          Client Portal Guides
                        </p>
                        <p className="mt-0.5 text-xs font-normal text-black">
                          Self-service overview for landlords and tenants
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Company (Dropdown Trigger) */}
            <div
              className="relative"
              onMouseEnter={() => openMenu('company')}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={activeDropdown === 'company'}
                onClick={() =>
                  setActiveDropdown((prev) => (prev === 'company' ? null : 'company'))
                }
                className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#009760] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760] ${
                  activeDropdown === 'company' ||
                  currentPage === 'about' ||
                  currentPage === 'contact'
                    ? 'text-[#009760]'
                    : 'text-black'
                }`}
              >
                <span>Company</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    activeDropdown === 'company' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {activeDropdown === 'company' && (
                <div className="absolute left-0 top-full z-50 w-[330px] pt-3">
                  <div className="divide-y divide-[#EDF2EF] rounded-[3px] border border-[#DDE5E0] bg-white px-2.5 py-1.5 shadow-[0_14px_36px_rgba(0,40,25,0.12)]">
                    <a
                      href={PAGE_HREFS.about}
                      onClick={(e) => {
                        e.preventDefault();
                        handlePagePick('about', 'about');
                      }}
                      className={`flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#F4FAF7] ${
                        currentPage === 'about' ? 'bg-[#F4FAF7]' : ''
                      }`}
                    >
                      <Info
                        weight="regular"
                        size={18}
                        className="mt-0.5 shrink-0 text-[#009760]"
                        aria-hidden="true"
                      />
                      <div>
                        <p
                          className={`text-[13.5px] font-semibold ${
                            currentPage === 'about' ? 'text-[#005B3A]' : 'text-black'
                          }`}
                        >
                          About Propily
                        </p>
                        <p className="mt-0.5 text-xs font-normal text-black">
                          Our mission &amp; UK company overview
                        </p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleInfoPick('careers')}
                      className="flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#F4FAF7]"
                    >
                      <Briefcase
                        weight="regular"
                        size={18}
                        className="mt-0.5 shrink-0 text-[#009760]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-black">Careers</p>
                        <p className="mt-0.5 text-xs font-normal text-black">
                          Open roles in London &amp; UK remote teams
                        </p>
                      </div>
                    </button>

                    <a
                      href={PAGE_HREFS.contact}
                      onClick={(e) => {
                        e.preventDefault();
                        handlePagePick('contact');
                      }}
                      className={`flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#F4FAF7] ${
                        currentPage === 'contact' ? 'bg-[#F4FAF7]' : ''
                      }`}
                    >
                      <PhoneCall
                        weight="regular"
                        size={18}
                        className="mt-0.5 shrink-0 text-[#009760]"
                        aria-hidden="true"
                      />
                      <div>
                        <p
                          className={`text-[13.5px] font-semibold ${
                            currentPage === 'contact' ? 'text-[#005B3A]' : 'text-black'
                          }`}
                        >
                          Contact Us
                        </p>
                        <p className="mt-0.5 text-xs font-normal text-black">
                          Speak with our UK specialists or book a live demo
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Right Group: Desktop Login + Demo CTAs, Mobile Book a Demo + Hamburger */}
        <div className="flex shrink-0 items-center gap-2.5 md:gap-3">
          <a
            href={PAGE_HREFS.login}
            onClick={(e) => {
              e.preventDefault();
              setActiveDropdown(null);
              onOpenLogin();
            }}
            className="hidden h-[38px] shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#005B3A] bg-white px-4.5 text-[14.5px] font-semibold text-[#005B3A] transition-colors duration-150 hover:bg-[#005B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B3A] md:inline-flex"
          >
            Login
          </a>

          <button
            type="button"
            onClick={onOpenDemo}
            className="hidden h-[38px] shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#009760] bg-[#009760] px-4.5 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:border-[#005B3A] hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760] md:inline-flex"
          >
            Book a Live Demo
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenDemo();
            }}
            className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] bg-[#009760] px-3.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760] md:hidden"
          >
            Book a Demo
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => {
                if (!prev) setMobileSection(null);
                return !prev;
              });
            }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-[#DDE5E0] bg-white text-black transition-colors hover:bg-[#F6F9F7] md:hidden"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5 text-black" /> : <Menu className="h-5 w-5 text-black" />}
          </button>
        </div>
      </div>

      {/* Desktop Full-Width Dropdown for Product (Left-Aligned Links, No Mockup, Light Dividers) */}
      {activeDropdown === 'product' && (
        <div
          onMouseEnter={() => openMenu('product')}
          onMouseLeave={scheduleClose}
          className="absolute inset-x-0 top-full z-50 hidden md:block"
        >
          <div className="mx-auto max-w-[1340px] px-4 pt-2 sm:px-6 lg:px-8">
            <div className="grid w-full grid-cols-12 overflow-hidden rounded-[3px] border border-[#DDE5E0] bg-white shadow-[0_20px_48px_rgba(0,40,25,0.14)]">
              {/* Column 1: AI Assistants (Left Side) */}
              <div className="col-span-4 border-r border-[#EDF2EF] p-6">
                <p className="text-[11px] font-semibold tracking-wider text-black uppercase">
                  AI Assistants
                </p>
                <div className="mt-2.5 divide-y divide-[#EDF2EF]">
                  {CORE_AI_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;
                    return (
                      <div key={item.id} className="py-1.5 first:pt-0 last:pb-0">
                        <a
                          href={PAGE_HREFS[item.id]}
                          onClick={(e) => {
                            e.preventDefault();
                            handleAiItemPick(item);
                          }}
                          className={`flex w-full items-start gap-3 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#F4FAF7] ${
                            isActive ? 'bg-[#F4FAF7]' : ''
                          }`}
                        >
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] bg-[#EAF3EE] text-[#009760]">
                            <Icon weight="regular" size={18} aria-hidden="true" />
                          </span>
                          <div>
                            <p
                              className={`text-[13.5px] font-semibold ${
                                isActive ? 'text-[#005B3A]' : 'text-black'
                              }`}
                            >
                              {item.title}
                            </p>
                            <p className="mt-0.5 text-xs font-normal leading-snug text-black">
                              {item.subtitle}
                            </p>
                          </div>
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Column 2: All 6 Platform Features */}
              <div className="col-span-8 p-6">
                <p className="text-[11px] font-semibold tracking-wider text-black uppercase">
                  Platform Features
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                  {PLATFORM_FEATURES.map((feature, idx) => {
                    const Icon = getFeatureIcon(feature.id);
                    const isActive = currentPage === feature.id;
                    const href = PAGE_HREFS[feature.id];
                    const hasRowDivider = idx < PLATFORM_FEATURES.length - 2;

                    return (
                      <div
                        key={feature.id}
                        className={`py-1.5 ${hasRowDivider ? 'border-b border-[#EDF2EF]' : ''}`}
                      >
                        <a
                          href={href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleFeaturePick(feature.id);
                          }}
                          className={`flex items-start gap-2.5 rounded-[3px] p-2 text-left transition-colors hover:bg-[#F4FAF7] ${
                            isActive ? 'bg-[#F4FAF7]' : ''
                          }`}
                        >
                          <Icon
                            weight="regular"
                            size={18}
                            className="mt-0.5 shrink-0 text-[#009760]"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p
                              className={`text-[13px] font-semibold leading-snug ${
                                isActive ? 'text-[#005B3A]' : 'text-black'
                              }`}
                            >
                              {feature.title}
                            </p>
                            <p className="mt-0.5 truncate text-[11px] font-normal text-black">
                              {feature.visualHeader}
                            </p>
                          </div>
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-Height Mobile Drawer Matching Screenshot Layout */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[60px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-[#E5EAE7] bg-white px-5 pb-6 pt-1 md:hidden">
          <nav
            aria-label="Mobile"
            className="flex flex-col divide-y divide-[#E5EAE7] border-b border-[#E5EAE7]"
          >
            {/* Mobile Product Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === 'product' ? null : 'product'))
                }
                aria-expanded={mobileSection === 'product'}
                className="flex w-full items-center justify-between py-4 text-left text-[22px] font-normal tracking-[-0.02em] text-black transition-colors hover:text-[#009760]"
              >
                <span>Product</span>
                <ChevronDown
                  className={`h-5 w-5 text-black transition-transform duration-150 ${
                    mobileSection === 'product' ? 'rotate-180 text-[#009760]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileSection === 'product' && (
                <div className="space-y-4 pb-4 pl-1">
                  <div>
                    <p className="px-2 py-1 text-[11px] font-semibold tracking-wider text-black/60 uppercase">
                      AI Assistants
                    </p>
                    <div className="mt-1 space-y-0.5">
                      {CORE_AI_ITEMS.map((item) => {
                        const isActive = currentPage === item.id;
                        return (
                          <a
                            key={item.id}
                            href={PAGE_HREFS[item.id]}
                            onClick={(e) => {
                              e.preventDefault();
                              handleAiItemPick(item);
                            }}
                            className={`block w-full rounded-[3px] px-2 py-2 text-left text-[15px] font-medium transition-colors hover:bg-[#F6F9F7] ${
                              isActive ? 'bg-[#F4FAF7] text-[#005B3A]' : 'text-black'
                            }`}
                          >
                            {item.title}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <p className="px-2 py-1 text-[11px] font-semibold tracking-wider text-black/60 uppercase">
                      Platform Features
                    </p>
                    <div className="mt-1 space-y-0.5">
                      {PLATFORM_FEATURES.map((feature) => {
                        const isActive = currentPage === feature.id;
                        const href = PAGE_HREFS[feature.id];
                        return (
                          <a
                            key={feature.id}
                            href={href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleFeaturePick(feature.id);
                            }}
                            className={`block w-full rounded-[3px] px-2 py-2 text-left text-[15px] font-medium transition-colors hover:bg-[#F6F9F7] ${
                              isActive ? 'bg-[#F4FAF7] text-[#005B3A]' : 'text-black'
                            }`}
                          >
                            {feature.title}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Resources Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === 'resources' ? null : 'resources'))
                }
                aria-expanded={mobileSection === 'resources'}
                className="flex w-full items-center justify-between py-4 text-left text-[22px] font-normal tracking-[-0.02em] text-black transition-colors hover:text-[#009760]"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-5 w-5 text-black transition-transform duration-150 ${
                    mobileSection === 'resources' ? 'rotate-180 text-[#009760]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileSection === 'resources' && (
                <div className="space-y-0.5 pb-4 pl-1">
                  <button
                    type="button"
                    onClick={() => handleInfoPick('tutorials')}
                    className="block w-full rounded-[3px] px-2 py-2 text-left text-[15px] font-medium text-black hover:bg-[#F6F9F7]"
                  >
                    Tutorials
                  </button>
                  <a
                    href={PAGE_HREFS['lettings-compliance']}
                    onClick={(e) => {
                      e.preventDefault();
                      handleFeaturePick('lettings-compliance');
                    }}
                    className={`block w-full rounded-[3px] px-2 py-2 text-left text-[15px] font-medium hover:bg-[#F6F9F7] ${
                      currentPage === 'lettings-compliance'
                        ? 'bg-[#F4FAF7] text-[#005B3A]'
                        : 'text-black'
                    }`}
                  >
                    Compliance &amp; AML Guide
                  </a>
                  <a
                    href={PAGE_HREFS['two-way-portals']}
                    onClick={(e) => {
                      e.preventDefault();
                      handleFeaturePick('two-way-portals');
                    }}
                    className={`block w-full rounded-[3px] px-2 py-2 text-left text-[15px] font-medium hover:bg-[#F6F9F7] ${
                      currentPage === 'two-way-portals'
                        ? 'bg-[#F4FAF7] text-[#005B3A]'
                        : 'text-black'
                    }`}
                  >
                    Client Portal Guides
                  </a>
                  <button
                    type="button"
                    onClick={() => handleInfoPick('careers')}
                    className="block w-full rounded-[3px] px-2 py-2 text-left text-[15px] font-medium text-black hover:bg-[#F6F9F7]"
                  >
                    Careers
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Pricing Link */}
            <div>
              <a
                href={PAGE_HREFS.pricing}
                onClick={(e) => {
                  e.preventDefault();
                  handlePricingPick();
                }}
                className={`flex w-full items-center justify-between py-4 text-left text-[22px] font-normal tracking-[-0.02em] transition-colors hover:text-[#009760] ${
                  currentPage === 'pricing' ? 'text-[#009760]' : 'text-black'
                }`}
              >
                <span>Pricing</span>
              </a>
            </div>

            {/* Mobile Blog Link */}
            <div>
              <a
                href={PAGE_HREFS.blog}
                onClick={(e) => {
                  e.preventDefault();
                  handlePagePick('blog', 'blog');
                }}
                className={`flex w-full items-center justify-between py-4 text-left text-[22px] font-normal tracking-[-0.02em] transition-colors hover:text-[#009760] ${
                  currentPage === 'blog' ? 'text-[#009760]' : 'text-black'
                }`}
              >
                <span>Blog</span>
              </a>
            </div>

            {/* Mobile About Link */}
            <div>
              <a
                href={PAGE_HREFS.about}
                onClick={(e) => {
                  e.preventDefault();
                  handlePagePick('about', 'about');
                }}
                className={`flex w-full items-center justify-between py-4 text-left text-[22px] font-normal tracking-[-0.02em] transition-colors hover:text-[#009760] ${
                  currentPage === 'about' ? 'text-[#009760]' : 'text-black'
                }`}
              >
                <span>About</span>
              </a>
            </div>

            {/* Mobile Contact Link */}
            <div>
              <a
                href={PAGE_HREFS.contact}
                onClick={(e) => {
                  e.preventDefault();
                  handlePagePick('contact');
                }}
                className={`flex w-full items-center justify-between py-4 text-left text-[22px] font-normal tracking-[-0.02em] transition-colors hover:text-[#009760] ${
                  currentPage === 'contact' ? 'text-[#009760]' : 'text-black'
                }`}
              >
                <span>Contact</span>
              </a>
            </div>
          </nav>

          {/* Bottom-Aligned Mobile Action Buttons: Sign In & Book a Demo */}
          <div className="mt-6 space-y-2.5 pt-4">
            <a
              href={PAGE_HREFS.login}
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="flex h-[46px] w-full items-center justify-center rounded-[3px] border border-[#DDE5E0] bg-white px-4 text-[15px] font-semibold text-black transition-colors hover:border-[#005B3A] hover:text-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B3A]"
            >
              Sign In
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDemo();
              }}
              className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#009760] px-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760]"
            >
              <span>Book a Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
