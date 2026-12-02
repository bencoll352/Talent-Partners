import { ArrowUpRight, Lock } from 'lucide-react';
import { SENIORITY_TIERS } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface SeniorityCoverageProps {
  onOpenCandidateDrawer: () => void;
  onOpenClientBrief: () => void;
}

export function SeniorityCoverage({
  onOpenCandidateDrawer,
  onOpenClientBrief,
}: SeniorityCoverageProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="py-20 sm:py-24 bg-white border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-8 bg-[#009DA5]" aria-hidden="true" />
              <span className="eyebrow-label text-[#007A80]">WHO WE PLACE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062B49] leading-tight">
              Coverage Across the Full Modular Seniority Range
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenClientBrief}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#007A80] hover:text-[#062B49] transition-colors cursor-pointer shrink-0"
          >
            <span>Brief a Multi-Level Mandate</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 3-Column Hairline Seniority Grid */}
        <div className="grid md:grid-cols-3 gap-px bg-[#E2E8F0] border border-[#E2E8F0] rounded-[2px] overflow-hidden">
          {SENIORITY_TIERS.map((tier) => (
            <div
              key={tier.code}
              className="bg-white p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-mono font-semibold text-[#007A80] block">
                  {tier.code}
                </span>
                <h3 className="font-heading font-bold text-xl text-[#062B49]">
                  {tier.tier}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7A828A]">
                  {tier.headline}
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {tier.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0]">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#7A828A] block mb-2.5">
                  Representative Mandates
                </span>
                <ul className="space-y-1.5 text-xs font-semibold text-[#062B49]">
                  {tier.sampleMandates.map((m) => (
                    <li key={m} className="flex items-center gap-2">
                      <span
                        className="w-1.5 h-1.5 bg-[#009DA5] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Senior Talent Confidential Registration Strip */}
        <div className="mt-8 p-6 sm:p-7 bg-[#F8F9FA] border border-[#E2E8F0] rounded-[2px] flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-10 h-10 bg-white border border-[#E2E8F0] flex items-center justify-center shrink-0 rounded-[2px]">
              <Lock className="w-4 h-4 text-[#007A80]" aria-hidden="true" />
            </div>
            <div>
              <p className="eyebrow-label text-[#007A80] mb-1">
                Senior Offsite &amp; MMC Executives
              </p>
              <h3 className="font-heading font-bold text-lg text-[#062B49]">
                Not actively looking, but open to Tier-1 Board or Plant
                Leadership mandates?
              </h3>
              <p className="text-sm text-[#475569] mt-1">
                In a compact modular market, discretion is everything. Your
                profile is never shared without explicit mandate-by-mandate
                authorisation.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCandidateDrawer}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 border-2 border-[#062B49] text-[#062B49] hover:bg-[#062B49] hover:text-white font-semibold text-sm rounded-[2px] transition-colors cursor-pointer shrink-0"
          >
            <span>Register Confidentially</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
