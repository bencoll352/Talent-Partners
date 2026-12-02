import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Layers,
  Lock,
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
  onOpenCandidateDrawer: () => void;
}

const SENIORITY_OPTIONS: SeniorityOption[] = [
  'C-Suite',
  'Director',
  'Senior Technical',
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

export function HiringEstimator({
  onLockConsultation,
  onOpenCandidateDrawer,
}: HiringEstimatorProps) {
  const [seniority, setSeniority] = useState<SeniorityOption>('Director');
  const [system, setSystem] =
    useState<ConstructionSystemOption>('Volumetric Steel');
  const [urgency, setUrgency] = useState<UrgencyOption>('Factory Scale-Up');

  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const result = useMemo(
    () => calculateEstimatorResult(seniority, system, urgency),
    [seniority, system, urgency]
  );

  return (
    <section
      id="leadership-talent"
      ref={ref}
      className="py-20 sm:py-24 bg-white border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[2px] w-8 bg-[#009DA5]" aria-hidden="true" />
            <span className="eyebrow-label text-[#007A80]">
              LEADERSHIP &amp; TALENT SCOPE TOOL
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062B49] leading-tight">
            Modular Hiring Scope &amp; Time-to-Hire Estimator
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Configure your mandate parameters below to generate an immediate
            search architecture recommendation, shortlist delivery window, and
            technical assessment scope.
          </p>
        </div>

        {/* Estimator Interactive Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Controls */}
          <div className="lg:col-span-6 bg-[#F8F9FA] border border-[#E2E8F0] p-6 sm:p-8 rounded-[2px] space-y-7">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-2 text-[#062B49]">
                <SlidersHorizontal className="w-4 h-4 text-[#009DA5]" aria-hidden="true" />
                <span className="eyebrow-label">Mandate Parameters</span>
              </div>
              <span className="text-xs font-mono text-[#7A828A]">
                3 VARIABLES
              </span>
            </div>

            {/* Control 1: Role Seniority */}
            <fieldset>
              <legend className="text-xs font-bold uppercase tracking-[0.12em] text-[#062B49] mb-3">
                01. Role Seniority
              </legend>
              <div className="grid sm:grid-cols-3 gap-2.5">
                {SENIORITY_OPTIONS.map((option) => {
                  const selected = seniority === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSeniority(option)}
                      className={`px-3.5 py-3 text-sm font-semibold border-2 rounded-[2px] transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#062B49] border-[#062B49] text-white'
                          : 'bg-white border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5]'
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
              <legend className="text-xs font-bold uppercase tracking-[0.12em] text-[#062B49] mb-3">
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
                      onClick={() => setSystem(option)}
                      className={`px-3.5 py-3 text-sm font-semibold border-2 rounded-[2px] transition-colors cursor-pointer text-left flex items-center justify-between ${
                        selected
                          ? 'bg-[#062B49] border-[#062B49] text-white'
                          : 'bg-white border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5]'
                      }`}
                    >
                      <span>{option}</span>
                      <span
                        className={`w-2 h-2 ${
                          selected ? 'bg-[#009DA5]' : 'bg-[#E2E8F0]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Control 3: Urgency / Mandate Trigger */}
            <fieldset>
              <legend className="text-xs font-bold uppercase tracking-[0.12em] text-[#062B49] mb-3">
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
                      onClick={() => setUrgency(option)}
                      className={`px-4 py-3 text-sm font-semibold border-2 rounded-[2px] transition-colors cursor-pointer text-left flex items-center justify-between ${
                        selected
                          ? 'bg-[#062B49] border-[#062B49] text-white'
                          : 'bg-white border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5]'
                      }`}
                    >
                      <span>{option}</span>
                      <span
                        className={`text-[11px] font-mono ${
                          selected ? 'text-[#38C6CE]' : 'text-[#7A828A]'
                        }`}
                      >
                        {selected ? 'SELECTED' : 'SELECT'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Right Live Blueprint Output */}
          <div className="lg:col-span-6 bg-[#062B49] text-white p-6 sm:p-8 rounded-[2px] border border-[#062B49] flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
                <div>
                  <span className="eyebrow-label text-[#38C6CE] block mb-1">
                    Recommended Search Architecture
                  </span>
                  <p className="text-xs text-[#CBD5E1] font-mono">
                    {seniority} // {system} // {urgency}
                  </p>
                </div>
                <Layers className="w-5 h-5 text-[#38C6CE] shrink-0" aria-hidden="true" />
              </div>

              {/* Top Output KPIs */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white/6 border border-white/15 rounded-[2px]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#38C6CE] block mb-1">
                    Recommended Model
                  </span>
                  <p className="font-heading font-bold text-lg text-white leading-snug">
                    {result.searchModel}
                  </p>
                </div>

                <div className="p-4 bg-white/6 border border-white/15 rounded-[2px]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#38C6CE] flex items-center gap-1.5 mb-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    Target Shortlist Delivery
                  </span>
                  <p className="font-heading font-bold text-lg text-white leading-snug">
                    {result.shortlistTimeline}
                  </p>
                </div>
              </div>

              {/* Mapped Pool & Assessment Depth */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#041D32] border border-white/12 rounded-[2px]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#CBD5E1] flex items-center gap-1.5 mb-1">
                    <Users className="w-3.5 h-3.5 text-[#38C6CE]" aria-hidden="true" />
                    Active Sector Pool
                  </span>
                  <p className="text-sm font-semibold text-white">
                    {result.mappedPool}
                  </p>
                </div>

                <div className="p-4 bg-[#041D32] border border-white/12 rounded-[2px]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#CBD5E1] flex items-center gap-1.5 mb-1">
                    <ShieldCheck
                      className="w-3.5 h-3.5 text-[#38C6CE]"
                      aria-hidden="true"
                    />
                    Vetting Protocol
                  </span>
                  <p className="text-sm font-semibold text-white">
                    {result.assessmentDepth}
                  </p>
                </div>
              </div>

              {/* Technical Focus Notes */}
              <div className="p-4 bg-white/5 border-l-4 border-[#009DA5] rounded-r-[2px] space-y-2">
                <span className="eyebrow-label text-[#38C6CE] block">
                  {system} Technical Evaluation Focus
                </span>
                <p className="text-sm text-[#E2E8F0] leading-relaxed">
                  {result.systemFocusNotes}
                </p>
                <p className="text-xs text-[#CBD5E1] pt-1 border-t border-white/10">
                  <strong className="text-white">First Step:</strong>{' '}
                  {result.recommendedFirstStep}
                </p>
              </div>
            </div>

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
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-4 bg-[#009DA5] hover:bg-[#007A80] text-white font-semibold text-sm rounded-[2px] transition-colors cursor-pointer"
            >
              <span>Lock In a Confidential Consultation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Senior Talent Confidential Strip */}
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
                Not actively looking, but open to Tier-1 Board or Plant Leadership mandates?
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
