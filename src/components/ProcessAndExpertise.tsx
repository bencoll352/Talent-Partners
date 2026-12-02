import { useMemo, useState } from 'react';
import {
  EXPERTISE_POINTS,
  METHODOLOGY_STAGES,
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

interface ProcessAndExpertiseProps {
  onLockConsultation: (payload: EstimatorConsultationPayload) => void;
}

const SENIORITY_OPTIONS: SeniorityOption[] = [
  'Project & Site Mgmt',
  'Design, QS & Planning',
  'Director',
  'C-Suite',
];

const SYSTEM_OPTIONS: ConstructionSystemOption[] = [
  'Volumetric Steel',
  'CLT & Timber',
  'Panelised LGS',
  'MEP Pods',
];

const URGENCY_OPTIONS: UrgencyOption[] = [
  'Project Mobilisation',
  'Factory Scale-Up',
  'Confidential Replacement',
];

export function ProcessAndExpertise({
  onLockConsultation,
}: ProcessAndExpertiseProps) {
  const [seniority, setSeniority] = useState<SeniorityOption>(
    'Project & Site Mgmt'
  );
  const [system, setSystem] =
    useState<ConstructionSystemOption>('Volumetric Steel');
  const [urgency, setUrgency] = useState<UrgencyOption>('Project Mobilisation');
  const [activeStage, setActiveStage] = useState(0);

  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const result = useMemo(
    () => calculateEstimatorResult(seniority, system, urgency),
    [seniority, system, urgency]
  );

  return (
    <section
      id="process"
      ref={ref}
      className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-6xl mx-auto px-6 space-y-14 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* 1. Deep Navy Modular Expertise Block */}
        <div className="bg-[#062B49] text-white rounded-xl overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-white/10">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">
              Why hiring managers use a specialist modular headhunter
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#CBD5E1] max-w-2xl">
              Offsite manufacturing runs on factory throughput, early design
              freeze, and accredited compliance—not traditional site guesswork.
            </p>
          </div>

          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {EXPERTISE_POINTS.map((point) => (
              <div key={point.title} className="p-6 sm:p-8 space-y-2">
                <h3 className="font-heading text-base font-semibold text-white">
                  {point.title}
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {point.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Calm 4-Step "Get Ready: Get Set" Process */}
        <div>
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#062B49]">
              Get Ready: Get Set — how we run every search
            </h2>
            <p className="mt-2 text-base text-[#475569]">
              A four-stage process built for speed, discretion, and 96%
              12-month retention.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {METHODOLOGY_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`text-left bg-white border rounded-xl p-6 transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                    isSelected
                      ? 'border-[#009DA5]'
                      : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="space-y-3">
                    <div
                      className={`h-[2px] w-8 ${
                        isSelected ? 'bg-[#009DA5]' : 'bg-[#E2E8F0]'
                      }`}
                    />
                    <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] tabular-nums">
                      <span className="font-medium text-[#007A80]">
                        {stage.step}
                      </span>
                      <span>{stage.timeline}</span>
                    </div>
                    <h3 className="font-heading text-base font-semibold text-[#062B49]">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {stage.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Compact Scope & Shortlist Estimator */}
        <div className="bg-[#F8F9FA] border border-[#E2E8F0] rounded-xl p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
            <div>
              <h3 className="font-heading text-xl font-semibold text-[#062B49]">
                Search scope &amp; timeline estimator
              </h3>
              <p className="text-sm text-[#475569] mt-1">
                Select your role tier, construction system, and urgency for an
                immediate shortlist timeline.
              </p>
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
              className="px-5 py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer shrink-0 self-start lg:self-auto"
            >
              Discuss this mandate
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4 py-6 border-b border-[#E2E8F0]">
            <div>
              <label
                htmlFor="est-seniority"
                className="block text-xs font-medium text-[#475569] mb-1.5"
              >
                Role tier
              </label>
              <select
                id="est-seniority"
                value={seniority}
                onChange={(e) =>
                  setSeniority(e.target.value as SeniorityOption)
                }
                className="w-full px-3.5 py-2.5 text-sm text-[#062B49] bg-white border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
              >
                {SENIORITY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="est-system"
                className="block text-xs font-medium text-[#475569] mb-1.5"
              >
                Modular system
              </label>
              <select
                id="est-system"
                value={system}
                onChange={(e) =>
                  setSystem(e.target.value as ConstructionSystemOption)
                }
                className="w-full px-3.5 py-2.5 text-sm text-[#062B49] bg-white border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
              >
                {SYSTEM_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="est-urgency"
                className="block text-xs font-medium text-[#475569] mb-1.5"
              >
                Hiring urgency
              </label>
              <select
                id="est-urgency"
                value={urgency}
                onChange={(e) => setUrgency(e.target.value as UrgencyOption)}
                className="w-full px-3.5 py-2.5 text-sm text-[#062B49] bg-white border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
              >
                {URGENCY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-6 grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-[#64748B]">Recommended model</p>
              <p className="text-sm font-semibold text-[#062B49] mt-1">
                {result.searchModel}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Typical shortlist window</p>
              <p className="text-sm font-semibold text-[#007A80] mt-1 tabular-nums">
                {result.shortlistTimeline}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Key technical vetting</p>
              <p className="text-sm text-[#475569] mt-1 leading-relaxed">
                {result.vettingFocus}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
