import { ArrowRight, Briefcase, Factory, HardHat } from 'lucide-react';
import {
  MANDATE_TRACK_RECORD,
  type SectorOption,
} from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { BrandIconBadge } from './BrandIconBadge';

interface TrackRecordSectionProps {
  onBriefSimilarSearch: (verticalLabel: string, sector: SectorOption) => void;
}

const MANDATE_ICONS = [Factory, Briefcase, HardHat];

export function TrackRecordSection({
  onBriefSimilarSearch,
}: TrackRecordSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="track-record"
      ref={ref}
      className="py-16 sm:py-20 bg-[#F8F9FA] border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80] mb-2">
            RECRUITMENT TRACK RECORD
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#062B49]">
            Recent Mandates &amp; Recruitment Delivery Across Construction
          </h2>
          <p className="mt-2.5 text-base text-[#475569]">
            Representative permanent and temporary placements delivered across
            modular manufacturing, main contracting, and major site schemes.
          </p>
        </div>

        {/* Clean Architectural 3-Column Mandate Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {MANDATE_TRACK_RECORD.map((item, idx) => {
            const Icon = MANDATE_ICONS[idx] ?? Briefcase;
            return (
              <article
                key={item.id}
                className="bg-[#F8F9FA] border border-[#E2E8F0] border-t-2 border-t-[#009DA5] hover:border-[#009DA5] transition-colors rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="px-6 py-4 bg-white border-b border-[#E2E8F0] flex items-center justify-between gap-3">
                    <div className="space-y-1.5 min-w-0">
                      <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#007A80] block">
                        {item.code}
                      </span>
                      <span className="inline-block px-2 py-0.5 bg-[#009DA5]/10 border border-[#009DA5]/25 text-[#007A80] text-[11px] font-semibold rounded">
                        {item.placementType}
                      </span>
                    </div>
                    <BrandIconBadge icon={Icon} variant="navy" size="md" />
                  </div>

                  <div className="p-6 space-y-2.5">
                    <h3 className="font-heading text-lg font-bold text-[#062B49]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#E2E8F0] bg-white space-y-4">
                  <div>
                    <p className="text-xs font-medium text-[#7A828A] mb-2">
                      Representative roles placed
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.placedRoles.map((role) => (
                        <span
                          key={role}
                          className="px-2.5 py-1 bg-[#F8F9FA] border border-[#E2E8F0] text-xs font-medium text-[#062B49] rounded-md"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onBriefSimilarSearch(item.verticalLabel, item.sector)
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#007A80] hover:text-[#062B49] transition-colors cursor-pointer"
                  >
                    <span>Brief a Similar Search</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
