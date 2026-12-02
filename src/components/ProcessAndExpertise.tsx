import { useMemo, useState } from 'react';
import {
  EXPERTISE_POINTS,
  METHODOLOGY_STAGES,
  calculateEstimatorResult,
  type SectorOption,
  type SeniorityOption,
  type UrgencyOption,
} from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export interface EstimatorConsultationPayload {
  seniority: SeniorityOption;
  sector: SectorOption;
  urgency: UrgencyOption;
  searchModel: string;
}

interface ProcessAndExpertiseProps {
  onLockConsultation: (payload: EstimatorConsultationPayload) => void;
}

const SENIORITY_OPTIONS: SeniorityOption[] = [
  'C-Suite',
  'Director',
  'Project & Site Mgmt',
  'Commercial, Design & Planning',
];

const SECTOR_OPTIONS: SectorOption[] = [
  'Modular & Volumetric Offsite',
  'Main Contracting (Commercial / Residential)',
  'Civil Engineering & Infrastructure',
  'MEP & Building Services',
];

const URGENCY_OPTIONS: UrgencyOption[] = [
  'Project Mobilisation',
  'Factory & Regional Scale-Up',
  'Confidential Replacement',
];

export function ProcessAndExpertise({
  onLockConsultation,
}: ProcessAndExpertiseProps) {
  const [seniority, setSeniority] = useState<SeniorityOption>('Director');
  const [sector, setSector] = useState<SectorOption>(
    'Modular & Volumetric Offsite'
  );
  const [urgency, setUrgency] = useState<UrgencyOption>('Project Mobilisation');
  const [activeStage, setActiveStage] = useState(0);

  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const result = useMemo(
    () => calculateEstimatorResult(seniority, sector, urgency),
    [seniority, sector, urgency]
  );

  return (
    <section
      id="process"
      ref={ref}
      className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0] scroll-mt-24"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* 1. Why Generalist Recruiters Fail in Construction & Offsite */}
        <div className="bg-[#062B49] text-white rounded-xl overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38C6CE] mb-2">
              THE SPECIALIST ADVANTAGE
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Why Generalist Recruiters Fail in Construction &amp; Offsite
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#CBD5E1] max-w-3xl">
              Whether scaling a factory production line or protecting commercial
              margin on a major build, mis-hires cost programmes months—not
              days.
            </p>
          </div>

          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {EXPERTISE_POINTS.map((point) => (
              <div key={point.title} className="p-6 sm:p-8 space-y-2">
                <h3 className="font-heading text-base font-bold text-white">
                  {point.title}
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {point.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Calm 4-Step "Get Ready: Get Set" Search Process */}
        <div>
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80] mb-2">
              SEARCH PROCESS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062B49]">
              Get Ready: Get Set — How We Execute Every Mandate
            </h2>
            <p className="mt-2 text-base text-[#475569]">
              A four-stage headhunting process built for technical vetting,
              strict off-limits protection, and 96% 12-month retention.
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
                      <span className="font-semibold text-[#007A80]">
                        {stage.step}
                      </span>
                      <span>{stage.timeline}</span>
                    </div>
                    <h3 className="font-heading text-base font-bold text-[#062B49]">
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

        {/* 3. Compact Scope & Time-to-Hire Estimator (#estimator) */}
        <div
          id="estimator"
          className="scroll-mt-28 bg-[#F8F9FA] border border-[#E2E8F0] rounded-xl p-6 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80] mb-1">
                SCOPE ESTIMATOR
              </p>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#062B49]">
                Hiring Scope &amp; Time-to-Hire Estimator
              </h3>
              <p className="text-sm text-[#475569] mt-1">
                Select your role tier, construction sector, and urgency for an
                immediate search model and shortlist timeline.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onLockConsultation({
                  seniority,
                  sector,
                  urgency,
                  searchModel: result.searchModel,
                })
              }
              className="px-5 py-3 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer shrink-0 self-start lg:self-auto"
            >
              Discuss This Mandate →
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4 py-6 border-b border-[#E2E8F0]">
            <div>
              <label
                htmlFor="est-seniority"
                className="block text-xs font-semibold text-[#062B49] mb-1.5"
              >
                Role Seniority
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
                htmlFor="est-sector"
                className="block text-xs font-semibold text-[#062B49] mb-1.5"
              >
                Sector / Build System
              </label>
              <select
                id="est-sector"
                value={sector}
                onChange={(e) => setSector(e.target.value as SectorOption)}
                className="w-full px-3.5 py-2.5 text-sm text-[#062B49] bg-white border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
              >
                {SECTOR_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="est-urgency"
                className="block text-xs font-semibold text-[#062B49] mb-1.5"
              >
                Hiring Urgency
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
              <p className="text-xs font-medium text-[#7A828A]">
                Recommended search model
              </p>
              <p className="text-sm font-bold text-[#062B49] mt-1">
                {result.searchModel}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#7A828A]">
                Target shortlist window
              </p>
              <p className="text-sm font-bold text-[#007A80] mt-1 tabular-nums">
                {result.shortlistTimeline}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#7A828A]">
                Technical &amp; commercial vetting focus
              </p>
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
