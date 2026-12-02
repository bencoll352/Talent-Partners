import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import {
  calculateEstimatorResult,
  type ConstructionSystemOption,
  type SeniorityOption,
  type UrgencyOption,
} from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export interface EstimatorConsultationPayload {
  seniority: SeniorityOption;
  system: ConstructionSystemOption;
  urgency: UrgencyOption;
  searchModel: string;
}

interface HiringEstimatorProps {
  onLockConsultation: (payload: EstimatorConsultationPayload) => void;
}

const SENIORITY_OPTIONS: SeniorityOption[] = [
  'C-Suite',
  'Director',
  'Project & Site Mgmt',
  'Design, QS & Planning',
];

const SYSTEM_OPTIONS: ConstructionSystemOption[] = [
  'Volumetric Steel',
  'CLT & Timber',
  'Panelised LGS',
  'MEP Pods',
];

const URGENCY_OPTIONS: UrgencyOption[] = [
  'Confidential Replacement',
  'Factory Scale-Up',
  'Project Mobilisation',
];

export function HiringEstimator({ onLockConsultation }: HiringEstimatorProps) {
  const [seniority, setSeniority] = useState<SeniorityOption>('Director');
  const [system, setSystem] =
    useState<ConstructionSystemOption>('Volumetric Steel');
  const [urgency, setUrgency] = useState<UrgencyOption>('Factory Scale-Up');

  // Embedded quick-capture calibration form state
  const [quickName, setQuickName] = useState('');
  const [quickEmail, setQuickEmail] = useState('');
  const [quickOrg, setQuickOrg] = useState('');
  const [quickRole, setQuickRole] = useState('');
  const [quickError, setQuickError] = useState<string | null>(null);
  const [quickRef, setQuickRef] = useState<string | null>(null);

  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const result = useMemo(
    () => calculateEstimatorResult(seniority, system, urgency),
    [seniority, system, urgency]
  );

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!quickName.trim() || !quickOrg.trim()) {
      setQuickError('Please provide your name and organisation.');
      return;
    }
    if (
      !quickEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quickEmail.trim())
    ) {
      setQuickError('Please provide a valid work email address.');
      return;
    }
    setQuickError(null);
    const code = Math.floor(100 + Math.random() * 899);
    setQuickRef(`TP-CAL-${code}`);
  };

  return (
    <section
      id="leadership-talent"
      ref={ref}
      className="py-20 sm:py-24 bg-blueprint-dark text-white border-b border-white/10"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Centered Header (Reference Calibration Workbench Style) */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="eyebrow-label text-[#38C6CE] block mb-3">
            INTERACTIVE BENCHMARKING
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Modular Talent Calibration Tool
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
            Configure your mandate across seniority, MMC construction system,
            and hiring trigger for an instant scarcity rating, shortlist
            timeline, and technical vetting brief.
          </p>
        </div>

        {/* 2-Column Split Calibration Panel */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Card: Configure Search */}
          <div className="lg:col-span-6 bg-[#041D32] border border-white/15 p-6 sm:p-8 rounded-[2px] flex flex-col justify-between space-y-7">
            <div className="space-y-7">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-white">
                    <SlidersHorizontal
                      className="w-4 h-4 text-[#38C6CE]"
                      aria-hidden="true"
                    />
                    <h3 className="font-heading font-bold text-lg text-white">
                      Configure Search
                    </h3>
                  </div>
                  <p className="text-xs text-[#CBD5E1] mt-1">
                    Select parameters to calibrate the modular leadership
                    market.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-[#38C6CE]">
                  3 VARIABLES
                </span>
              </div>

              {/* Control 1: Role Seniority */}
              <fieldset>
                <legend className="text-xs font-bold uppercase tracking-[0.12em] text-[#E2E8F0] mb-3">
                  01. Role Tier / Function
                </legend>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {SENIORITY_OPTIONS.map((option) => {
                    const selected = seniority === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setSeniority(option);
                          setQuickRef(null);
                        }}
                        className={`px-3.5 py-3 text-sm font-semibold border rounded-[2px] transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#009DA5] border-[#009DA5] text-white'
                            : 'bg-[#062B49] border-white/15 text-[#E2E8F0] hover:border-[#009DA5]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Control 2: Construction System */}
              <fieldset>
                <legend className="text-xs font-bold uppercase tracking-[0.12em] text-[#E2E8F0] mb-3">
                  02. Construction System
                </legend>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {SYSTEM_OPTIONS.map((option) => {
                    const selected = system === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setSystem(option);
                          setQuickRef(null);
                        }}
                        className={`px-3.5 py-3 text-sm font-semibold border rounded-[2px] transition-colors cursor-pointer text-left flex items-center justify-between ${
                          selected
                            ? 'bg-[#009DA5] border-[#009DA5] text-white'
                            : 'bg-[#062B49] border-white/15 text-[#E2E8F0] hover:border-[#009DA5]'
                        }`}
                      >
                        <span>{option}</span>
                        <span
                          className={`w-2 h-2 ${
                            selected ? 'bg-white' : 'bg-white/25'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Control 3: Hiring Urgency & Context */}
              <fieldset>
                <legend className="text-xs font-bold uppercase tracking-[0.12em] text-[#E2E8F0] mb-3">
                  03. Hiring Urgency &amp; Context
                </legend>
                <div className="grid gap-2.5">
                  {URGENCY_OPTIONS.map((option) => {
                    const selected = urgency === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setUrgency(option);
                          setQuickRef(null);
                        }}
                        className={`px-4 py-3 text-sm font-semibold border rounded-[2px] transition-colors cursor-pointer text-left flex items-center justify-between ${
                          selected
                            ? 'bg-[#009DA5] border-[#009DA5] text-white'
                            : 'bg-[#062B49] border-white/15 text-[#E2E8F0] hover:border-[#009DA5]'
                        }`}
                      >
                        <span>{option}</span>
                        <span className="text-[11px] font-mono text-white/90">
                          {selected ? 'ACTIVE' : 'SELECT'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1]">
              <span>Full mandate specification required?</span>
              <button
                type="button"
                onClick={() =>
                  onLockConsultation({
                    seniority,
                    system,
                    urgency,
                    searchModel: result.searchModel,
                  })
                }
                className="inline-flex items-center gap-1 font-semibold text-[#38C6CE] hover:text-white cursor-pointer"
              >
                <span>Open Full Client Brief Modal</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Card: Calibration Result + Quick Lead Capture */}
          <div className="lg:col-span-6 bg-[#041D32] border border-[#009DA5]/60 p-6 sm:p-8 rounded-[2px] flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
                <div>
                  <h3 className="font-heading font-bold text-lg text-[#38C6CE]">
                    Calibration Result
                  </h3>
                  <p className="text-xs text-[#CBD5E1] mt-0.5 font-mono">
                    {seniority} // {system} // {urgency}
                  </p>
                </div>
                <Layers
                  className="w-5 h-5 text-[#38C6CE] shrink-0"
                  aria-hidden="true"
                />
              </div>

              {/* Scarcity, Timeline & Model KPIs */}
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="p-3.5 bg-[#062B49] border border-white/15 rounded-[2px]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#38C6CE] flex items-center gap-1 mb-1">
                    <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                    Scarcity Rating
                  </span>
                  <p className="font-heading font-bold text-base text-white">
                    {result.scarcityRating}
                  </p>
                </div>

                <div className="p-3.5 bg-[#062B49] border border-white/15 rounded-[2px]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#38C6CE] flex items-center gap-1 mb-1">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    Shortlist Window
                  </span>
                  <p className="font-heading font-bold text-base text-white">
                    {result.shortlistTimeline}
                  </p>
                </div>

                <div className="p-3.5 bg-[#062B49] border border-white/15 rounded-[2px]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#38C6CE] flex items-center gap-1 mb-1">
                    <Users className="w-3 h-3" aria-hidden="true" />
                    Mapped Pool
                  </span>
                  <p className="text-xs font-semibold text-white leading-snug">
                    {result.mappedPool}
                  </p>
                </div>
              </div>

              {/* Search Model & Technical Focus */}
              <div className="p-4 bg-[#062B49] border-l-4 border-[#009DA5] rounded-r-[2px] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="eyebrow-label text-[#38C6CE]">
                    {result.searchModel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#CBD5E1]">
                    <ShieldCheck
                      className="w-3.5 h-3.5 text-[#38C6CE]"
                      aria-hidden="true"
                    />
                    {system} Focus
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">
                  {result.systemFocusNotes}
                </p>
                <p className="text-xs text-[#CBD5E1] pt-1 border-t border-white/10">
                  <strong className="text-white">Recommended Step 1:</strong>{' '}
                  {result.recommendedFirstStep}
                </p>
              </div>
            </div>

            {/* Embedded Confidential Shortlist & Calibration Brief Form */}
            <div className="pt-4 border-t border-white/15">
              {quickRef ? (
                <div className="p-4 bg-[#062B49] border border-[#009DA5] rounded-[2px] flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#38C6CE] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs sm:text-sm space-y-1">
                    <p className="font-bold text-white">
                      Calibration Brief Logged — {quickRef}
                    </p>
                    <p className="text-[#CBD5E1]">
                      Thank you, {quickName}. A Managing Partner will send your{' '}
                      {system} market availability map within 4 business hours.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleQuickSubmit}
                  noValidate
                  className="space-y-3"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-white">
                    Request Confidential Shortlist &amp; Calibration Brief
                  </p>

                  <div className="grid sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      aria-label="Your Name"
                      value={quickName}
                      onChange={(e) => setQuickName(e.target.value)}
                      placeholder="Your Name *"
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-[#062B49] border border-white/20 text-white placeholder:text-[#94A3B8] focus:border-[#009DA5] focus:outline-none rounded-[2px]"
                    />
                    <input
                      type="email"
                      aria-label="Work Email"
                      value={quickEmail}
                      onChange={(e) => setQuickEmail(e.target.value)}
                      placeholder="Work Email *"
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-[#062B49] border border-white/20 text-white placeholder:text-[#94A3B8] focus:border-[#009DA5] focus:outline-none rounded-[2px]"
                    />
                    <input
                      type="text"
                      aria-label="Organisation"
                      value={quickOrg}
                      onChange={(e) => setQuickOrg(e.target.value)}
                      placeholder="Organisation *"
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-[#062B49] border border-white/20 text-white placeholder:text-[#94A3B8] focus:border-[#009DA5] focus:outline-none rounded-[2px]"
                    />
                    <input
                      type="text"
                      aria-label="Target Role Title"
                      value={quickRole}
                      onChange={(e) => setQuickRole(e.target.value)}
                      placeholder="Target Role Title"
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-[#062B49] border border-white/20 text-white placeholder:text-[#94A3B8] focus:border-[#009DA5] focus:outline-none rounded-[2px]"
                    />
                  </div>

                  {quickError && (
                    <p className="text-xs text-[#FCA5A5]">{quickError}</p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] transition-colors cursor-pointer"
                    >
                      <span>Send Calibration Request</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
