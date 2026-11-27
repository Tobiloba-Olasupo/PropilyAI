'use client';

import { ArrowRight, ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';

interface BlogPageProps {
  onOpenDemo: () => void;
}

interface BlogArticle {
  id: string;
  featured?: boolean;
  title: string;
  excerpt: string;
  author: string;
  readTime: string;
  date: string;
  image: string;
  imageAlt: string;
  tags: string[];
  body: string[];
}

const ARTICLES: BlogArticle[] = [
  {
    id: 'evening-portal-leads',
    featured: true,
    title: 'Why Estate Agencies Lose 35% of Evening Portal Leads and How 24/7 AI Captures Them',
    excerpt:
      'When Rightmove and Zoopla enquiries arrive after 6pm, next-morning callbacks are already too late. Here is how instant qualification locks in viewings automatically.',
    author: 'Sarah Carter',
    readTime: '6 Min Read',
    date: '14 Oct 2026',
    image: '/src/assets/images/lead_capture_agent_london_1795185635118.jpg',
    imageAlt: 'Estate agent handling qualified London leads outdoors',
    tags: ['AI Receptionist', 'Lead Capture'],
    body: [
      'Over a third of UK residential lettings and sales enquiries arrive between 6pm and 9am, or across weekend afternoons when negotiators are out on back-to-back viewings.',
      'Traditional branches rely on shared email inboxes that go untouched until the following morning. By 9:30am, motivated applicants have already arranged viewings with the first agency that replied.',
      'Propily responds inside five seconds across inbound voice calls, WhatsApp Business, and portal forms. It checks real branch calendar availability, verifies budget and move-in dates, assigns a 100-point score, and confirms the viewing directly inside your CRM.',
    ],
  },
  {
    id: 'airtight-compliance-audit',
    title: 'Building an Airtight Lettings Audit Trail for Right to Rent and CP12',
    excerpt:
      'How hard compliance gates protect high-street branches from statutory fines and deposit disputes.',
    author: 'James Reed',
    readTime: '5 Min Read',
    date: '09 Oct 2026',
    image: '/src/assets/images/compliance_property_audit_1795185635088.jpg',
    imageAlt: 'Property manager auditing tenancy compliance certificates',
    tags: ['Compliance', 'Lettings'],
    body: [
      'Missing a Gas Safety certificate renewal or misplacing Right to Rent verification creates immediate statutory exposure for an estate agency.',
      'Inside Propily, mandatory legal checks operate as stage gates inside the tenancy workflow rather than passive reminder notes. Agreements cannot move to completion until verified documentation and e-signatures are recorded.',
    ],
  },
  {
    id: 'smart-viewing-routing',
    title: 'Cutting No-Shows by Half With Automated Calendar & WhatsApp Confirmations',
    excerpt:
      'Connecting branch negotiator calendars directly to Google and Outlook keeps viewing diaries full and accurate.',
    author: 'Priya Shah',
    readTime: '4 Min Read',
    date: '03 Oct 2026',
    image: '/src/assets/images/viewing_agent_doorstep_1795185636339.jpg',
    imageAlt: 'Negotiator greeting applicants outside a terraced property',
    tags: ['Viewings', 'Calendar'],
    body: [
      'Double-booked viewings and silent no-shows drain hours from every branch week. Automated WhatsApp confirmations and 2-hour pre-viewing reminders eliminate guesswork without negotiators sending manual texts.',
      'When an applicant reschedules, Propily updates Google or Outlook instantly and opens the slot back up to the team.',
    ],
  },
  {
    id: 'quiet-phone-lines-portals',
    title: 'How Two-Way Landlord and Tenant Portals Quiet Your Branch Phone Line',
    excerpt:
      'When landlords inspect real-time statements and tenants report photo-backed repairs online, routine chase calls drop dramatically.',
    author: 'Daniel Brooks',
    readTime: '5 Min Read',
    date: '27 Sep 2026',
    image: '/src/assets/images/landlord_property_interior_1795008892193.jpg',
    imageAlt: 'Modern London flat managed through Propily Client Portals',
    tags: ['Portals', 'Operations'],
    body: [
      'Most inbound branch calls from existing clients ask two predictable questions: has rent arrived, or what is happening with that repair?',
      'Connecting landlord and tenant portals directly to your live CRM means contractor quotes, tenant photos, and monthly statements stay synchronised in real time.',
    ],
  },
  {
    id: 'market-intel-pricing',
    title: 'Using Live Local Market Intel to Evidence Rental Pricing to Landlords',
    excerpt:
      'Replace guesswork with live comparable stock velocity across every postcode your agency serves.',
    author: 'Hannah Evans',
    readTime: '4 Min Read',
    date: '19 Sep 2026',
    image: '/src/assets/images/market_insights_london_view_1795185635289.jpg',
    imageAlt: 'Agency leadership reviewing London market data',
    tags: ['Market Intel', 'Analytics'],
    body: [
      'Overpriced stock stalls enquiries and frustrates landlords. Propily Market Intel compares time-on-market and achieved monthly rent across nearby comparable units so managers can evidence pricing recommendations clearly.',
    ],
  },
  {
    id: 'multi-branch-data-isolation',
    title: 'Scaling Multi-Branch Estate Agencies Without Data Leakage Across Offices',
    excerpt:
      'Why data-layer branch boundaries matter for both human negotiators and internal AI assistants.',
    author: 'Sarah Carter',
    readTime: '6 Min Read',
    date: '11 Sep 2026',
    image: '/src/assets/images/solutions_agency_workspace_1795008891908.jpg',
    imageAlt: 'Multi-branch agency workspace',
    tags: ['Security', 'Trinity AI'],
    body: [
      'Multi-office agencies need group owners to view every branch while ensuring Branch A never inspects Branch B’s pipeline or financials. Propily enforces branch scoping directly on the underlying records, including every Trinity AI summary.',
    ],
  },
  {
    id: 'client-accounting-hmrc',
    title: 'Eliminating Month-End Spreadsheet Reconciliation for Lettings Teams',
    excerpt:
      'Automated bank feed matching and netted contractor deductions keep landlord payout runs accurate.',
    author: 'David Collins',
    readTime: '5 Min Read',
    date: '04 Sep 2026',
    image: '/src/assets/images/hero_estate_director_1795008890246.jpg',
    imageAlt: 'Agency finance director reviewing client accounting',
    tags: ['Finance', 'Accounting'],
    body: [
      'Client accounting breaks down when rent receipts, repair invoices, and management fees live in separate spreadsheets. Reconciling everything on one tenancy ledger prepares landlord statements and HMRC exports automatically.',
    ],
  },
];

const DEMO_BLOG_POST_HREF = '/blog/evening-portal-leads';

export default function BlogPage({ onOpenDemo }: BlogPageProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const featuredArticle = ARTICLES[0];
  const sideArticle = ARTICLES[1];
  const secondaryArticles = showAll ? ARTICLES.slice(2) : ARTICLES.slice(2, 5);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* Top Blog Header & Newsletter Subscribe Strip */}
      <section className="relative overflow-hidden bg-white pb-14 pt-12 sm:pb-16 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/assets/aistudio/hero_background_fe5777f7.png')",
          }}
        />

        <div className="relative mx-auto max-w-[1340px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mx-auto max-w-3xl text-[clamp(2.35rem,4.2vw,3.65rem)] leading-[1.08] font-medium tracking-tight text-black">
            Latest Articles From the <span className="text-[#009760]">Propily Team</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-black sm:text-lg">
            Stay ahead with AI front-desk playbooks, UK compliance guides, and operational
            insights for estate agencies.
          </p>

          <form
            onSubmit={handleSubscribe}
            className="mx-auto mt-7 flex max-w-md items-center rounded-[3px] border border-[#CFE3D8] bg-white p-1.5 shadow-[0_6px_20px_rgba(0,40,25,0.06)]"
          >
            <Mail className="ml-2.5 h-4 w-4 shrink-0 text-[#009760]" aria-hidden="true" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder="Enter your agency email..."
              aria-label="Email address for newsletter"
              className="h-9 min-w-0 flex-1 bg-transparent px-3 text-sm text-black placeholder:text-black/45 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe to newsletter"
              className="inline-flex h-9 w-10 shrink-0 items-center justify-center rounded-[3px] bg-[#009760] text-white transition-colors hover:bg-[#005B3A]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          {subscribed ? (
            <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#005B3A]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Subscribed. New UK agency playbooks will arrive monthly.
            </p>
          ) : (
            <p className="mt-2.5 text-xs text-black/65">Unsubscribe at any time.</p>
          )}
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#009760]/55 via-[#D2E6DC] to-[#16C784]/70"
        />
      </section>

      {/* Main Articles Bento Grid (2+1 Top Row + 3-Col Grid Below) */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          {/* Row 1: Featured 2-Col Card + Side 1-Col Card */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Featured Article Card */}
            <article className="group lg:col-span-8">
              <div className="h-full rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#009760]/80 hover:via-[#9EDAC0] hover:to-[#16C784]/90">
                <Link
                  href={DEMO_BLOG_POST_HREF}
                  className="flex h-full w-full flex-col justify-between rounded-[2px] bg-white p-5 text-left sm:p-6"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[3px] bg-[#EEF4F0]">
                      <img
                        src={featuredArticle.image}
                        alt={featuredArticle.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-left transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <span className="absolute left-3 top-3 rounded-[3px] bg-[#020A07] px-2.5 py-1 text-[11px] font-semibold text-white">
                        Featured
                      </span>
                    </div>

                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-black/75">
                          {featuredArticle.author} · {featuredArticle.readTime}
                        </p>
                        <h2 className="mt-1.5 text-xl font-medium tracking-tight text-black transition-colors group-hover:text-[#005B3A] sm:text-2xl">
                          {featuredArticle.title}
                        </h2>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-black">
                          {featuredArticle.excerpt}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="mt-1 h-5 w-5 shrink-0 text-[#009760] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#EDF2EF] pt-4">
                    {featuredArticle.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[3px] border border-[#DDE5E0] bg-[#F6F9F7] px-2.5 py-0.5 text-[11px] font-medium text-black"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="ml-auto font-mono text-[11px] text-black/70">
                      {featuredArticle.date}
                    </span>
                  </div>
                </Link>
              </div>
            </article>

            {/* Right Top Side Article */}
            <article className="group lg:col-span-4">
              <div className="h-full rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#009760]/80 hover:via-[#9EDAC0] hover:to-[#16C784]/90">
                <Link
                  href={DEMO_BLOG_POST_HREF}
                  className="flex h-full w-full flex-col justify-between rounded-[2px] bg-white p-5 text-left"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[3px] bg-[#EEF4F0]">
                      <img
                        src={sideArticle.image}
                        alt={sideArticle.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="mt-5 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-black/75">
                          {sideArticle.author} · {sideArticle.readTime}
                        </p>
                        <h3 className="mt-1.5 text-lg font-medium leading-snug text-black transition-colors group-hover:text-[#005B3A]">
                          {sideArticle.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-black sm:text-sm">
                          {sideArticle.excerpt}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-[#009760] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#EDF2EF] pt-4">
                    {sideArticle.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[3px] border border-[#DDE5E0] bg-[#F6F9F7] px-2.5 py-0.5 text-[11px] font-medium text-black"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="ml-auto font-mono text-[11px] text-black/70">
                      {sideArticle.date}
                    </span>
                  </div>
                </Link>
              </div>
            </article>
          </div>

          {/* Row 2+: 3-Column Standard Article Cards */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {secondaryArticles.map((article) => (
              <article key={article.id} className="group">
                <div className="h-full rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#009760]/80 hover:via-[#9EDAC0] hover:to-[#16C784]/90">
                  <Link
                    href={DEMO_BLOG_POST_HREF}
                    className="flex h-full w-full flex-col justify-between rounded-[2px] bg-white p-5 text-left"
                  >
                    <div>
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-[#EEF4F0]">
                        <img
                          src={article.image}
                          alt={article.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>

                      <div className="mt-4 flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-medium text-black/75">
                            {article.author} · {article.readTime}
                          </p>
                          <h3 className="mt-1.5 text-lg font-medium leading-snug text-black transition-colors group-hover:text-[#005B3A]">
                            {article.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-black sm:text-sm">
                            {article.excerpt}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 text-[#009760] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#EDF2EF] pt-4">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[3px] border border-[#DDE5E0] bg-[#F6F9F7] px-2.5 py-0.5 text-[11px] font-medium text-black"
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="ml-auto font-mono text-[11px] text-black/70">
                        {article.date}
                      </span>
                    </div>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex h-[44px] items-center justify-center rounded-[3px] border-2 border-[#005B3A] bg-white px-6 text-sm font-semibold text-[#005B3A] transition-colors hover:bg-[#005B3A] hover:text-white"
            >
              {showAll ? 'Show Fewer Articles' : 'Load More Articles'}
            </button>
          </div>
        </div>
      </section>

      {/* Bottom Centered Conversion Section */}
      <section className="border-t border-[#E6EDE9] bg-[#F6F9F7] py-16 text-center sm:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <h2 className="mx-auto max-w-2xl text-3xl font-medium tracking-tight text-black sm:text-[46px] sm:leading-[1.1]">
            Join UK agencies transforming their operations
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-black">
            Schedule a discovery walkthrough with our London team to talk workflows, branch setup,
            and live AI call qualification.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center sm:flex-row">
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#009760] px-7 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760] sm:w-auto"
            >
              <span>Book a Live Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
