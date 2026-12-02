import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Layers,
  Lock,
  SlidersHorizontal,
} from 'lucide-react';
import { HERO_BENCHMARKS, HERO_SYSTEM_COVERAGE } from '../data/siteData';

interface HeroSectionProps {
  onOpenClientBrief: () => void;
  onOpenCandidateDrawer: () => void;
}

type BlueprintTab = 'benchmarks' | 'systems' | 'scope';

export function HeroSection({
  onOpenClientBrief,
  onOpenCandidateDrawer,
}: HeroSectionProps) {
  const [blueprintTab, setBlueprintTab] = useState<BlueprintTab>('benchmarks');

  return (
    <section
      id="top"
      className="relative bg-blueprint-dark text-white border-b border-white/10 overflow-hidden"
    >
      {/* Subtle architectural CAD coordinate ticks */}
      <div
        aria-hidden="true"
        className="pointer-events-none max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative"
      >
        <div className="hidden lg:flex justify-between pt-4 text-[11px] font-mono text-[#94A3B8] tracking-widest">
          <span>GRID // TP-MMC-01</span>
          <span>DATUM: FACTORY-TO-SITE // CAT 1–5</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: High-Authority Dual-Track Entry */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#041D32] border border-white/15">
              <span className="w-2 h-2 bg-[#009DA5]" aria-hidden="true" />
              <span className="eyebrow-label text-[#38C6CE]">
                SPECIALIST OFFSITE &amp; MODULAR HEADHUNTING
              </span>
            </div>

            <div className="space-y-5">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-white leading-[1.07]">
                Precision Talent for the Future of Modular Construction.
              </h1>

              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
                <span className="font-semibold text-white">
                  Get Ready: Get Set.
                </span>{' '}
                From Modular Site Managers, Installation Managers, PMs,
                Planners, and QSs to Heads of DfMA, Factory Directors, and
                C-Suite—we cover every specialist role driving offsite delivery.
              </p>
            </div>

            {/* Dual Interactive CTA Cards */}
            <div className="grid sm:grid-cols-2 gap-4 pt-1">
              {/* Track 1: For Hiring Leaders */}
              <button
                type="button"
                onClick={onOpenClientBrief}
                className="group text-left bg-[#009DA5] hover:bg-[#007A80] text-white p-5 border border-[#009DA5] hover:border-[#007A80] modular-snap rounded-[2px] cursor-pointer focus-visible:outline-white"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="eyebrow-label text-white/90">
                    For Hiring Leaders
                  </span>
                  <Building2
                    className="w-4 h-4 text-white shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-heading font-bold text-base sm:text-[1.05rem] text-white leading-snug mb-3">
                  Commission a Retained or Executive Search
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white group-hover:translate-x-1 transition-transform">
                  <span>Open Client Brief</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>

              {/* Track 2: For Senior Talent */}
              <button
                type="button"
                onClick={onOpenCandidateDrawer}
                className="group text-left bg-[#041D32] hover:border-[#009DA5] text-white p-5 border border-white/20 modular-snap rounded-[2px] cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="eyebrow-label text-[#38C6CE]">
                    For Senior Talent
                  </span>
                  <Lock
                    className="w-4 h-4 text-[#38C6CE] shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-heading font-bold text-base sm:text-[1.05rem] text-white leading-snug mb-3">
                  Register Confidentially for Passive Opportunities
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#38C6CE] group-hover:translate-x-1 transition-transform">
                  <span>Open Talent Drawer</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            </div>

            {/* Hairline-Separated Positioning Strip (Reference Style) */}
            <div className="pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#CBD5E1]">
              <span>RESEARCH-LED HEADHUNTING</span>
              <span className="text-[#009DA5]" aria-hidden="true">
                ·
              </span>
              <span>STRICT COMPETITOR EXCLUSIVITY</span>
              <span className="text-[#009DA5]" aria-hidden="true">
                ·
              </span>
              <span>100% OFFSITE &amp; MMC FOCUS</span>
            </div>
          </div>

          {/* Right Column: Interactive Modular Sector Blueprint Card */}
          <div className="lg:col-span-5 relative">
            {/* Layered geometric backing panels echoing interlocking TP monogram */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-3 -right-3 w-full h-full border-2 border-[#009DA5] bg-[#009DA5]/12 rounded-[2px]"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-3 -left-3 w-28 h-28 bg-[#009DA5]"
            />

            <div className="relative bg-[#041D32] text-white border border-white/20 shadow-2xl rounded-[2px] overflow-hidden">
              {/* Blueprint Card Top Bar */}
              <div className="px-5 py-3.5 border-b border-white/15 flex items-center justify-between gap-3 bg-[#062B49]">
                <div className="flex items-center gap-2">
                  <Layers
                    className="w-4 h-4 text-[#38C6CE]"
                    aria-hidden="true"
                  />
                  <span className="eyebrow-label text-[#E2E8F0]">
                    Modular Sector Blueprint
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#38C6CE]">
                  LIVE BENCHMARKS
                </span>
              </div>

              {/* Featured Volumetric Build Photography */}
              <div className="relative h-44 sm:h-48 w-full overflow-hidden border-b border-white/15 bg-[#041D32]">
                <img
                  src="/images/modular-hero-pavilion.jpg"
                  alt="Completed volumetric modular pavilion with architectural glazing and vertical timber cladding"
                  width={1024}
                  height={764}
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#041D32] via-[#041D32]/35 to-transparent"
                />
                <div className="absolute top-3 right-3 px-2 py-0.5 bg-[#041D32]/90 border border-[#009DA5] text-[10px] font-mono font-semibold text-[#38C6CE] rounded-[2px]">
                  FIG 01 // VOLUMETRIC
                </div>
                <div className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold tracking-wider text-white">
                    CAT 1 VOLUMETRIC // ARCHITECTURAL SHOWCASE
                  </span>
                </div>
              </div>

              {/* Interactive View Switcher */}
              <div
                role="tablist"
                aria-label="Modular Sector Blueprint Views"
                className="grid grid-cols-3 border-b border-white/15 bg-[#062B49]"
              >
                {(
                  [
                    { id: 'benchmarks', label: 'Benchmarks' },
                    { id: 'systems', label: 'MMC Systems' },
                    { id: 'scope', label: 'Mandate Track' },
                  ] as const
                ).map((tab) => {
                  const active = blueprintTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setBlueprintTab(tab.id)}
                      className={`py-2.5 px-3 text-xs font-semibold uppercase tracking-[0.1em] border-b-2 transition-colors cursor-pointer ${
                        active
                          ? 'border-[#009DA5] text-white bg-white/8'
                          : 'border-transparent text-[#CBD5E1] hover:text-white hover:bg-white/4'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Blueprint Panel Content */}
              <div className="p-4 sm:p-5">
                {blueprintTab === 'benchmarks' && (
                  <div className="space-y-3">
                    {HERO_BENCHMARKS.map((metric) => (
                      <div
                        key={metric.code}
                        className="p-3.5 bg-white/5 border border-white/12 hover:border-[#009DA5] transition-colors rounded-[2px]"
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="font-heading font-extrabold text-2xl sm:text-[1.7rem] text-white">
                            {metric.value}
                          </span>
                          <span className="text-[11px] font-mono text-[#38C6CE]">
                            {metric.code}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#38C6CE] mt-0.5">
                          {metric.label}
                        </p>
                        <p className="text-xs text-[#CBD5E1] mt-0.5 leading-relaxed">
                          {metric.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {blueprintTab === 'systems' && (
                  <div className="space-y-3">
                    {HERO_SYSTEM_COVERAGE.map((item) => (
                      <div
                        key={item.system}
                        className="p-3.5 bg-white/5 border border-white/12 rounded-[2px]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-heading font-bold text-sm text-white">
                            {item.system}
                          </p>
                          <span className="text-[11px] font-semibold text-[#38C6CE]">
                            {item.activePool}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#CBD5E1] mt-0.5">
                          {item.category}
                        </p>
                        <p className="text-xs text-[#E2E8F0] mt-1.5 border-t border-white/10 pt-1.5">
                          {item.keyMandates}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {blueprintTab === 'scope' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-white/5 border border-white/12 rounded-[2px]">
                      <div className="flex items-center gap-2 text-[#38C6CE] mb-2">
                        <SlidersHorizontal
                          className="w-4 h-4"
                          aria-hidden="true"
                        />
                        <span className="eyebrow-label">
                          End-to-End Leadership Coverage
                        </span>
                      </div>
                      <ul className="space-y-2.5 text-xs text-[#E2E8F0]">
                        <li className="flex items-start justify-between gap-2 pb-2 border-b border-white/10">
                          <span className="font-semibold text-white">
                            01. Site &amp; Installation
                          </span>
                          <span className="text-[#CBD5E1] text-right">
                            Site Mgr, BPSS/SC, Install, PM, M&amp;E
                          </span>
                        </li>
                        <li className="flex items-start justify-between gap-2 pb-2 border-b border-white/10">
                          <span className="font-semibold text-white">
                            02. Design, DfMA &amp; Planning
                          </span>
                          <span className="text-[#CBD5E1] text-right">
                            Design Mgr, Planner, DfMA, BIM
                          </span>
                        </li>
                        <li className="flex items-start justify-between gap-2 pb-2 border-b border-white/10">
                          <span className="font-semibold text-white">
                            03. Factory &amp; Logistics
                          </span>
                          <span className="text-[#CBD5E1] text-right">
                            Plant Director, Logistics, QA/QC
                          </span>
                        </li>
                        <li className="flex items-start justify-between gap-2">
                          <span className="font-semibold text-white">
                            04. Commercial &amp; Board
                          </span>
                          <span className="text-[#CBD5E1] text-right">
                            Contracts Mgr, QS, Commercial Dir, MD
                          </span>
                        </li>
                      </ul>
                    </div>

                    <a
                      href="#leadership-talent"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] transition-colors"
                    >
                      <span>Launch Calibration Workbench</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}

                {/* Card Bottom Coordinate Bar */}
                <div className="mt-4 pt-3.5 border-t border-white/15 flex items-center justify-between text-[11px] font-mono text-[#CBD5E1]">
                  <span>VERIFIED MMC PLACEMENT DATA</span>
                  <span className="text-[#38C6CE]">GET READY : GET SET</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
