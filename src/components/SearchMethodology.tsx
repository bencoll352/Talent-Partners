import { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { METHODOLOGY_STAGES } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface SearchMethodologyProps {
  onOpenClientBrief: () => void;
}

export function SearchMethodology({ onOpenClientBrief }: SearchMethodologyProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const activeStage = METHODOLOGY_STAGES[activeIndex];

  return (
    <section
      id="methodology"
      ref={ref}
      className="py-20 sm:py-24 bg-blueprint-light text-[#062B49] border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-8 bg-[#009DA5]" aria-hidden="true" />
              <span className="eyebrow-label text-[#007A80]">
                4-STAGE PRECISION SEARCH METHODOLOGY
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062B49] leading-tight">
              Get Ready: Get Set — Modular Assembly Sequence
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#475569] max-w-md">
            Every search operates like a controlled manufacturing programme—clear
            freeze gates, documented tolerances, and zero guesswork.
          </p>
        </div>

        {/* Horizontal Interactive Assembly Timeline */}
        <div
          role="tablist"
          aria-label="4-Stage Search Methodology"
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 relative"
        >
          {METHODOLOGY_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`group relative text-left p-5 border-2 transition-all rounded-[2px] cursor-pointer ${
                  isActive
                    ? 'bg-[#062B49] text-white border-[#062B49] shadow-lg'
                    : 'bg-white text-[#062B49] border-[#E2E8F0] hover:border-[#009DA5]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`font-mono text-xs font-bold px-2 py-0.5 rounded-[2px] ${
                      isActive
                        ? 'bg-[#041D32] text-[#38C6CE]'
                        : 'bg-[#F8F9FA] text-[#007A80] border border-[#E2E8F0]'
                    }`}
                  >
                    STAGE {stage.step}
                  </span>
                  <span
                    className={`text-[11px] font-mono ${
                      isActive
                        ? 'text-[#38C6CE] font-semibold'
                        : 'text-[#7A828A]'
                    }`}
                  >
                    {stage.timeline}
                  </span>
                </div>

                <p
                  className={`eyebrow-label mb-1.5 ${
                    isActive ? 'text-[#38C6CE]' : 'text-[#007A80]'
                  }`}
                >
                  {stage.phaseTag}
                </p>

                <h3
                  className={`font-heading font-bold text-base leading-snug ${
                    isActive ? 'text-white' : 'text-[#062B49]'
                  }`}
                >
                  {stage.title.replace(/^Get (Ready|Set) — /, '')}
                </h3>

                {/* Interlocking bottom notch indicator */}
                <div
                  className={`mt-4 h-[3px] w-full transition-colors ${
                    isActive
                      ? 'bg-[#009DA5]'
                      : 'bg-[#E2E8F0] group-hover:bg-[#009DA5]/60'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Interlocking Detail Module */}
        <div
          role="tabpanel"
          className="mt-6 bg-white text-[#062B49] border border-[#E2E8F0] border-t-4 border-t-[#009DA5] p-6 sm:p-8 lg:p-10 rounded-[2px] shadow-sm"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Stage Summary */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-1 bg-[#062B49] text-[#38C6CE] font-mono text-xs font-bold rounded-[2px]">
                  {activeStage.step} // {activeStage.phaseTag}
                </span>
                <span className="text-xs font-mono font-semibold text-[#007A80]">
                  WINDOW: {activeStage.timeline}
                </span>
              </div>

              <h3 className="text-2xl sm:text-[1.65rem] font-extrabold text-[#062B49] leading-snug">
                {activeStage.title}
              </h3>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {activeStage.summary}
              </p>

              <div className="p-4 bg-[#F8F9FA] border border-[#E2E8F0] rounded-[2px] space-y-2">
                <div className="flex items-center gap-2 text-[#007A80]">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span className="eyebrow-label">Factory Equivalent Gate</span>
                </div>
                <p className="text-sm font-semibold text-[#062B49]">
                  {activeStage.factoryAnalogy}
                </p>
              </div>
            </div>

            {/* Right Deliverables & Checkpoint */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6 lg:border-l lg:border-[#E2E8F0] lg:pl-8">
              <div>
                <p className="eyebrow-label text-[#062B49] mb-4">
                  Stage Deliverables &amp; Governance
                </p>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {activeStage.deliverables.map((item) => (
                    <div
                      key={item}
                      className="p-4 bg-[#F8F9FA] border border-[#E2E8F0] rounded-[2px] flex items-start gap-2.5"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#009DA5] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-[#062B49] leading-snug font-medium">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#7A828A] block">
                    Mandatory Client Checkpoint
                  </span>
                  <span className="text-sm font-bold text-[#062B49]">
                    {activeStage.clientCheckpoint}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onOpenClientBrief}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-semibold rounded-[2px] transition-colors cursor-pointer shrink-0"
                >
                  <span>Initiate Stage 01 Calibration</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
