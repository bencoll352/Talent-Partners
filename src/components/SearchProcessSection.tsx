import { useState } from 'react';
import { Compass, ShieldCheck, Target, Users } from 'lucide-react';
import type { MethodologyStage } from '../data/siteData';
import { BrandIconBadge } from './BrandIconBadge';

interface SearchProcessSectionProps {
  stages: MethodologyStage[];
  sectorSubtitle: string;
  imageAlt?: string;
  badgeLabel?: string;
}

const STAGE_ICONS = [Compass, Target, Users, ShieldCheck];

export function SearchProcessSection({
  stages,
  sectorSubtitle,
  imageAlt = 'Crane lifting wooden talent blocks representing building high-performing permanent and temporary teams',
  badgeLabel = 'BUILDING HIGH-PERFORMING TEAMS // PERMANENT & TEMPORARY',
}: SearchProcessSectionProps) {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      id="process"
      className="py-12 sm:py-16 lg:py-20 bg-white border-b border-[#E2E8F0] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-center mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80] mb-2">
              SEARCH PROCESS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062B49]">
              Get Ready: Get Set — How We Execute Every Mandate
            </h2>
            <p className="mt-2.5 text-base text-[#475569] leading-relaxed">
              {sectorSubtitle}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-[#E2E8F0] border-t-4 border-t-[#009DA5] rounded-xl overflow-hidden shadow-xs">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#062B49]">
                <img
                  src="/images/talent-crane-blocks.webp"
                  alt={imageAlt}
                  width={1024}
                  height={571}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="px-4 py-2.5 bg-[#041D32] text-white flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#38C6CE]">
                  {badgeLabel}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stages.map((stage, idx) => {
            const isSelected = activeStage === idx;
            const Icon = STAGE_ICONS[idx] ?? Compass;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={`text-left bg-[#F8F9FA] border border-t-2 rounded-xl p-6 transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'border-[#009DA5] border-t-[#009DA5] bg-white shadow-xs'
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
    </section>
  );
}
