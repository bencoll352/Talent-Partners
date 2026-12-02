import { Factory, Ruler, ShieldCheck } from 'lucide-react';
import { MODULAR_ADVANTAGES } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ICONS = [Factory, Ruler, ShieldCheck];

export function ModularAdvantage() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="why-modular"
      ref={ref}
      className="py-20 sm:py-24 bg-white border-b border-[#E2E8F0]"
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

        {/* 3-Column Architectural Comparison Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {MODULAR_ADVANTAGES.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <article
                key={item.code}
                className="flex flex-col bg-[#F8F9FA] border border-[#E2E8F0] hover:border-[#009DA5] modular-snap rounded-[2px] overflow-hidden"
              >
                {/* Card Header */}
                <div className="p-6 bg-white border-b border-[#E2E8F0]">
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
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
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
      </div>
    </section>
  );
}
