import { useMemo, useState } from 'react';
import {
  Briefcase,
  Clock,
  Compass,
  Factory,
  HardHat,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  Users,
} from 'lucide-react';
import {
  EXPERTISE_POINTS,
  METHODOLOGY_STAGES,
  calculateEstimatorResult,
  type PlacementTypeOption,
  type SectorOption,
  type SeniorityOption,
  type UrgencyOption,
} from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { BrandIconBadge } from './BrandIconBadge';

export interface EstimatorConsultationPayload {
  seniority: SeniorityOption;
  sector: SectorOption;
  placementType: PlacementTypeOption;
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

const PLACEMENT_OPTIONS: PlacementTypeOption[] = [
  'Permanent',
  'Temporary / Contract',
  'Permanent & Temporary',
];

const URGENCY_OPTIONS: UrgencyOption[] = [
  'Project Mobilisation',
  'Factory & Regional Scale-Up',
  'Confidential Replacement',
];

const EXPERTISE_ICONS = [Factory, Scale, HardHat];
const STAGE_ICONS = [Compass, Target, Users, ShieldCheck];

export function ProcessAndExpertise({
  onLockConsultation,
}: ProcessAndExpertiseProps) {
  const [seniority, setSeniority] = useState<SeniorityOption>('Director');
  const [sector, setSector] = useState<SectorOption>(
    'Modular & Volumetric Offsite'
  );
  const [placementType, setPlacementType] =
    useState<PlacementTypeOption>('Permanent');
  const [urgency, setUrgency] = useState<UrgencyOption>('Project Mobilisation');
  const [activeStage, setActiveStage] = useState(0);

  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const result = useMemo(
    () =>
      calculateEstimatorResult(seniority, sector, urgency, placementType),
    [seniority, sector, urgency, placementType]
  );

  return (
    <section
      id="process"
      ref={ref}
      className="py-16 sm:py-20 bg-[#F8F9FA] border-b border-[#E2E8F0] scroll-mt-24"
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
            {EXPERTISE_POINTS.map((point, idx) => {
              const Icon = EXPERTISE_ICONS[idx] ?? Factory;
              return (
                <div key={point.title} className="p-6 sm:p-8 space-y-3.5">
                  <BrandIconBadge icon={Icon} variant="dark" size="md" />
                  <h3 className="font-heading text-base font-bold text-white">
                    {point.title}
                  </h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {point.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Calm 4-Step "Get Ready: Get Set" Search Process */}
        <div>
          <div className="grid lg:grid-cols-12 gap-8 items-center mb-8">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80] mb-2">
                SEARCH PROCESS
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#062B49]">
                Get Ready: Get Set — How We Execute Every Mandate
              </h2>
              <p className="mt-2.5 text-base text-[#475569] leading-relaxed">
                A four-stage headhunting and recruitment workflow built for
                permanent and temporary placements—combining technical vetting,
                strict off-limits protection, and 96% 12-month retention.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E2E8F0] border-t-4 border-t-[#009DA5] rounded-xl overflow-hidden shadow-xs">
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#062B49]">
                  <img
                    src="/images/talent-crane-blocks.webp"
                    alt="Crane lifting wooden talent blocks representing building high-performing modular and construction teams"
                    width={1024}
                    height={571}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="px-4 py-2.5 bg-[#041D32] text-white flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#38C6CE]">
                    BUILDING HIGH-PERFORMING TEAMS // PERMANENT &amp; TEMPORARY
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {METHODOLOGY_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              const Icon = STAGE_ICONS[idx] ?? Compass;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`text-left bg-white border border-t-2 rounded-xl p-6 transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                    isSelected
                      ? 'border-[#009DA5] border-t-[#009DA5]'
                      : 'border-[#E2E8F0] border-t-[#009DA5]/50 hover:border-[#009DA5]'
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <BrandIconBadge icon={Icon} variant="navy" size="md" />
                      <span className="text-xs text-[#64748B] tabular-nums">
                        {stage.timeline}
                      </span>
                    </div>

                    <p className="text-[11px] font-mono font-semibold text-[#007A80] tabular-nums">
                      STAGE {stage.step}
                    </p>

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
          className="scroll-mt-28 bg-white border border-[#E2E8F0] border-t-2 border-t-[#009DA5] rounded-xl p-6 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
            <div className="flex items-start gap-4">
              <BrandIconBadge
                icon={SlidersHorizontal}
                variant="navy"
                size="lg"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80] mb-1">
                  SCOPE ESTIMATOR
                </p>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#062B49]">
                  Hiring Scope &amp; Time-to-Hire Estimator
                </h3>
                <p className="text-sm text-[#475569] mt-1">
                  Select your role tier, construction sector, placement type, and
                  urgency for an immediate search model and shortlist timeline.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onLockConsultation({
                  seniority,
                  sector,
                  placementType,
                  urgency,
                  searchModel: result.searchModel,
                })
              }
              className="px-5 py-3 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer shrink-0 self-start lg:self-auto"
            >
              Discuss This Mandate →
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-b border-[#E2E8F0]">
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
                htmlFor="est-placement"
                className="block text-xs font-semibold text-[#062B49] mb-1.5"
              >
                Placement Type
              </label>
              <select
                id="est-placement"
                value={placementType}
                onChange={(e) =>
                  setPlacementType(e.target.value as PlacementTypeOption)
                }
                className="w-full px-3.5 py-2.5 text-sm text-[#062B49] bg-white border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
              >
                {PLACEMENT_OPTIONS.map((opt) => (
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
              <p className="text-xs font-medium text-[#7A828A] flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-[#009DA5]" aria-hidden="true" />
                <span>Recommended search model</span>
              </p>
              <p className="text-sm font-bold text-[#062B49] mt-1">
                {result.searchModel}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#7A828A] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#009DA5]" aria-hidden="true" />
                <span>Target shortlist window</span>
              </p>
              <p className="text-sm font-bold text-[#007A80] mt-1 tabular-nums">
                {result.shortlistTimeline}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#7A828A] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#009DA5]" aria-hidden="true" />
                <span>Technical &amp; commercial vetting focus</span>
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
