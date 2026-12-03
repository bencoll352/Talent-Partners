import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Handshake,
  HardHat,
  Layers,
  Lightbulb,
  ShieldCheck,
  Star,
  Target,
} from 'lucide-react';
import { BrandIconBadge } from '../components/BrandIconBadge';
import type { ClientBriefPrefill } from '../components/ClientBriefModal';
import {
  ABOUT_PILLARS,
  COMPANY_VALUES,
  KEY_DELIVERABLES,
  SEARCH_PRINCIPLES,
  STRATEGIC_DIFFERENCES,
  type PageRoute,
} from '../data/siteData';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenClientBrief: (prefill?: ClientBriefPrefill | null) => void;
}

const ABOUT_ICONS = [Target, Building2, ClipboardCheck];
const PRINCIPLE_ICONS = [Compass, Layers];
const VALUE_ICONS = [BadgeCheck, Handshake, Star, Lightbulb, HardHat];

export function AboutPage({ onNavigate, onOpenClientBrief }: AboutPageProps) {
  return (
    <section
      aria-labelledby="about-heading"
      className="py-16 sm:py-20 bg-[#F8F9FA] border-b border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 1. ABOUT TALENT PARTNERS — Forged in Construction & Offsite */}
        <div className="space-y-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80] mb-2">
                  ABOUT TALENT PARTNERS
                </p>
                <h1
                  id="about-heading"
                  className="text-3xl sm:text-4xl font-extrabold text-[#062B49] leading-tight"
                >
                  Forged in Construction &amp; Offsite
                </h1>
                <p className="mt-2.5 text-sm sm:text-base font-medium text-[#475569]">
                  Built by construction and recruitment specialists—not
                  high-street CV brokers.
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-relaxed">
                <p>
                  Talent Partners was founded on a straightforward standard:
                  critical construction and offsite manufacturing hires cannot be
                  sourced by generalist CV forwarders. Our team has worked
                  alongside modular factories, main contractors, and site
                  delivery teams firsthand.
                </p>
                <p>
                  Whether you require permanent executive leadership or temporary
                  and contract delivery specialists, we recruit across both{' '}
                  <a
                    href="/modular-recruitment"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/modular-recruitment');
                    }}
                    className="font-semibold text-[#007A80] hover:text-[#062B49] underline underline-offset-2"
                  >
                    Modular Recruitment
                  </a>{' '}
                  and{' '}
                  <a
                    href="/construction-recruitment"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/construction-recruitment');
                    }}
                    className="font-semibold text-[#007A80] hover:text-[#062B49] underline underline-offset-2"
                  >
                    Construction Recruitment
                  </a>
                  —separating paper credentials from proven delivery under
                  pressure.
                </p>
                <p>
                  Every permanent and temporary mandate is partner-led,
                  confidential, and measured by long-term retention—ensuring the
                  people we place strengthen both factory throughput and site
                  margins.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onOpenClientBrief({
                      enquiryType: 'Sector Exclusivity & Availability Enquiry',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <span>Request Sector Exclusivity Review</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 bg-white border border-[#CBD5E1] hover:border-[#062B49] text-[#062B49] text-sm font-semibold rounded-lg transition-colors"
                >
                  Contact Our Team →
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white border border-[#E2E8F0] border-t-4 border-t-[#009DA5] rounded-xl overflow-hidden shadow-xs">
                <div className="border-b border-[#E2E8F0]">
                  <div className="h-48 sm:h-52 w-full overflow-hidden bg-[#F8F9FA]">
                    <img
                      src="/images/talent-hardhat-select.webp"
                      alt="Precision selection placing a safety hard hat on a construction talent figure"
                      width={1024}
                      height={764}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="px-6 py-2.5 bg-[#F8F9FA] border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#007A80]">
                      PRECISION SELECTION // PERMANENT &amp; TEMPORARY STAFF
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <h2 className="text-sm font-bold uppercase tracking-[0.1em] text-[#062B49] pb-4 border-b border-[#E2E8F0]">
                    KEY FEATURES &amp; DELIVERABLES
                  </h2>

                  <div className="space-y-5">
                    {KEY_DELIVERABLES.map((item) => (
                      <div key={item.title} className="flex items-start gap-3.5">
                        <CheckCircle2
                          className="w-5 h-5 text-[#009DA5] shrink-0 mt-0.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-[#062B49]">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#475569] mt-1 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Concise About Us Pillars */}
          <div className="grid sm:grid-cols-3 gap-5">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = ABOUT_ICONS[idx] ?? Target;
              return (
                <div
                  key={pillar.title}
                  className="bg-white border border-[#E2E8F0] border-t-2 border-t-[#009DA5] p-5 rounded-xl flex items-start gap-4"
                >
                  <BrandIconBadge icon={Icon} variant="navy" size="md" />
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#062B49]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1.5 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. THE STRATEGIC DIFFERENCE. */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#062B49]">
              THE STRATEGIC <span className="text-[#009DA5]">DIFFERENCE.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Talent Partners is not a transactional recruitment agency. We focus
              exclusively on reaching high-performing construction and modular
              leaders that standard job boards cannot access.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {STRATEGIC_DIFFERENCES.map((diff) => (
              <div
                key={diff.title}
                className="bg-white border border-[#E2E8F0] border-l-4 border-l-[#009DA5] rounded-xl p-6 space-y-2"
              >
                <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-[#062B49]">
                  {diff.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {diff.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Exclusivity Principles */}
        <div id="exclusivity" className="space-y-5">
          <div className="bg-[#062B49] text-white border border-[#062B49] border-l-4 border-l-[#009DA5] rounded-xl p-6 sm:p-8 lg:p-10 shadow-md">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex items-start gap-4 sm:gap-5 max-w-3xl">
                <BrandIconBadge icon={ShieldCheck} variant="dark" size="lg" />

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38C6CE]">
                    PRINCIPLE 01 — EXCLUSIVITY
                  </p>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-snug">
                    One Organisation Per Sector. No Exceptions.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    We partner exclusively with one organisation per sub-sector
                    at any time. Your off-limits list is never a grey area, your
                    competitor intelligence stays strictly confidential, and our
                    research team never splits focus between rival bids or
                    delivery programmes.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenClientBrief({
                    enquiryType: 'Sector Exclusivity & Availability Enquiry',
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer shrink-0"
              >
                <span>CHECK SECTOR AVAILABILITY</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {SEARCH_PRINCIPLES.map((principle, idx) => {
              const Icon = PRINCIPLE_ICONS[idx] ?? Compass;
              return (
                <div
                  key={principle.eyebrow}
                  className="bg-white border border-[#E2E8F0] border-t-2 border-t-[#009DA5] rounded-xl p-6 flex items-start gap-4"
                >
                  <BrandIconBadge icon={Icon} variant="navy" size="md" />
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80]">
                      {principle.eyebrow}
                    </p>
                    <h3 className="font-heading text-lg font-bold text-[#062B49]">
                      {principle.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. OUR VALUES. */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#062B49]">
              OUR <span className="text-[#009DA5]">VALUES.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {COMPANY_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[idx] ?? BadgeCheck;
              return (
                <div
                  key={val.title}
                  className="bg-white border border-[#E2E8F0] hover:border-[#009DA5] transition-colors rounded-xl p-6 text-center flex flex-col items-center space-y-3"
                >
                  <div
                    className="w-11 h-11 rounded-full bg-[#009DA5]/10 border border-[#009DA5]/25 text-[#007A80] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-[#062B49]">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
