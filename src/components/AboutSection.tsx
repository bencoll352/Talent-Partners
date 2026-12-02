import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  Compass,
  Layers,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { ABOUT_PILLARS, SEARCH_PRINCIPLES } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { BrandIconBadge } from './BrandIconBadge';

interface AboutSectionProps {
  onCheckAvailability: () => void;
}

const ABOUT_ICONS = [Target, Building2, ClipboardCheck];
const PRINCIPLE_ICONS = [Compass, Layers];

export function AboutSection({ onCheckAvailability }: AboutSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className="py-16 sm:py-20 bg-[#F8F9FA] border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Top Narrative: About Talent Partners */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80]">
              ABOUT TALENT PARTNERS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062B49] leading-tight">
              Built by Construction &amp; Recruitment Specialists—Not
              High-Street CV Brokers.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-base text-[#334155] leading-relaxed">
              Talent Partners is a partner-led executive search and technical
              recruitment consultancy dedicated to the built environment.
              Whether a client is scaling a precision offsite manufacturing
              facility or delivering major traditional construction, civils, or
              residential schemes, we combine deep sector fluency with proactive
              headhunting to reach high-performing leaders who are never active
              on job boards.
            </p>

            {/* 3 Concise About Us Pillars with Navy Icon Badges & Teal Top Hairline */}
            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              {ABOUT_PILLARS.map((pillar, idx) => {
                const Icon = ABOUT_ICONS[idx] ?? Target;
                return (
                  <div
                    key={pillar.title}
                    className="bg-white border border-[#E2E8F0] border-t-2 border-t-[#009DA5] p-5 rounded-xl space-y-3"
                  >
                    <BrandIconBadge icon={Icon} variant="navy" size="md" />
                    <div>
                      <h3 className="font-heading text-sm font-bold text-[#062B49]">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Featured Exclusivity Callout Block (#exclusivity) */}
        <div id="exclusivity" className="scroll-mt-28 space-y-5">
          <div className="bg-[#062B49] text-white border border-[#062B49] border-l-4 border-l-[#009DA5] rounded-xl p-6 sm:p-8 lg:p-10 shadow-md">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex items-start gap-4 sm:gap-5 max-w-3xl">
                <BrandIconBadge icon={ShieldCheck} variant="dark" size="lg" />

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#009DA5]">
                    PRINCIPLE 01 — EXCLUSIVITY
                  </p>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-snug">
                    One Organisation Per Sector. No Exceptions.
                  </h3>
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
                onClick={onCheckAvailability}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer shrink-0"
              >
                <span>CHECK SECTOR AVAILABILITY</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Two Matching Compact Principle Badges */}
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
                    <h4 className="font-heading text-lg font-bold text-[#062B49]">
                      {principle.title}
                    </h4>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
