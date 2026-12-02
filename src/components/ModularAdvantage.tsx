import { CheckCircle2, Factory, Ruler, ShieldCheck } from 'lucide-react';
import { HIRING_CHALLENGES, MODULAR_ADVANTAGES } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ICONS = [Factory, Ruler, ShieldCheck];

export function ModularAdvantage() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="why-modular"
      ref={ref}
      className="py-20 sm:py-24 bg-[#F8F9FA] border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[2px] w-8 bg-[#009DA5]" aria-hidden="true" />
            <span className="eyebrow-label text-[#007A80]">
              THE MODULAR ADVANTAGE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062B49] leading-tight">
            Why Generalist Construction Recruiters Fail in MMC
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Offsite manufacturing is not traditional contracting in a shed.
            Appointing site-centric leaders into a fixed-overhead factory
            environment erodes margin, stalls takt flow, and jeopardises lender
            confidence.
          </p>
        </div>

        {/* 3-Column Architectural Comparison Grid (1px Hairline Structural Dividers) */}
        <div className="grid lg:grid-cols-3 gap-px bg-[#E2E8F0] border border-[#E2E8F0] rounded-[2px] overflow-hidden">
          {MODULAR_ADVANTAGES.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <article
                key={item.code}
                className="flex flex-col bg-white hover:bg-[#FDFDFE] transition-colors"
              >
                {/* Card Header */}
                <div className="p-6 sm:p-7 border-b border-[#E2E8F0]">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-[11px] font-mono font-semibold text-[#7A828A]">
                      {item.code}
                    </span>
                    <div className="w-9 h-9 bg-[#062B49] text-[#38C6CE] flex items-center justify-center rounded-[2px]">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#062B49]">
                    {item.title}
                  </h3>
                </div>

                {/* Contrast Body: Generalist Risk vs Modular Standard */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5 bg-[#F8F9FA]/50">
                  <div className="space-y-4">
                    <div className="pl-3.5 border-l-2 border-[#CBD5E1]">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A828A] mb-1">
                        Traditional Hiring Failure
                      </p>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {item.traditionalFailure}
                      </p>
                    </div>

                    <div className="pl-3.5 border-l-2 border-[#009DA5]">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#007A80] mb-1">
                        Talent Partners Standard
                      </p>
                      <p className="text-sm font-medium text-[#062B49] leading-relaxed">
                        {item.modularStandard}
                      </p>
                    </div>
                  </div>

                  {/* Architectural Spec Footer */}
                  <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#7A828A] font-medium">
                        {item.metricsLabel}
                      </span>
                      <span className="font-mono font-semibold text-[#062B49]">
                        {item.metricsValue}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 bg-white border border-[#E2E8F0] text-[11px] font-medium text-[#062B49] rounded-[2px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 2-Column Diagnostic Table: THE HIRING CHALLENGE vs TALENT PARTNERS' APPROACH */}
        <div className="mt-16 bg-white border border-[#E2E8F0] rounded-[2px] overflow-hidden">
          <div className="px-6 py-5 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F8F9FA]">
            <div>
              <span className="eyebrow-label text-[#007A80] block mb-1">
                THE HIRING CHALLENGE
              </span>
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#062B49]">
                Why Critical Modular &amp; Offsite Roles Stay Open
              </h3>
            </div>
            <span className="text-xs font-mono text-[#7A828A]">
              5 SECTOR DIAGNOSTIC GATES
            </span>
          </div>

          <div className="hidden md:grid md:grid-cols-2 border-b border-[#E2E8F0] bg-white">
            <div className="px-6 py-3 text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#7A828A] border-r border-[#E2E8F0]">
              THE CHALLENGE
            </div>
            <div className="px-6 py-3 text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#007A80]">
              TALENT PARTNERS&apos; APPROACH
            </div>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {HIRING_CHALLENGES.map((row) => (
              <div
                key={row.code}
                className="grid md:grid-cols-2 hover:bg-[#F8F9FA]/70 transition-colors"
              >
                <div className="px-6 py-5 md:border-r border-[#E2E8F0] flex items-start gap-3">
                  <span className="text-[11px] font-mono font-semibold text-[#7A828A] shrink-0 pt-0.5">
                    {row.code}
                  </span>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {row.challenge}
                  </p>
                </div>
                <div className="px-6 py-5 flex items-start gap-3 bg-[#F8F9FA]/40 md:bg-transparent">
                  <CheckCircle2
                    className="w-4 h-4 text-[#009DA5] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-[#062B49] leading-relaxed">
                    {row.approach}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
