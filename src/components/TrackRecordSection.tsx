import { useEffect, useState } from 'react';
import { ArrowRight, Briefcase, Factory, HardHat, X } from 'lucide-react';
import {
  MANDATE_TRACK_RECORD,
  type MandateCaseItem,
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
  const [selectedItem, setSelectedItem] = useState<MandateCaseItem | null>(
    null
  );
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  useEffect(() => {
    if (!selectedItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedItem]);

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
            Representative executive, commercial, and operational placements
            delivered across modular manufacturing, main contracting, and major
            site schemes.
          </p>
        </div>

        {/* Clean Architectural 3-Column Mandate Grid with Real Sector Photography & Badges */}
        <div className="grid md:grid-cols-3 gap-6">
          {MANDATE_TRACK_RECORD.map((item, idx) => {
            const Icon = MANDATE_ICONS[idx] ?? Briefcase;
            return (
              <article
                key={item.id}
                className="bg-[#F8F9FA] border border-[#E2E8F0] hover:border-[#009DA5] transition-colors rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="block w-full h-44 overflow-hidden border-b border-[#E2E8F0] bg-[#041D32] cursor-pointer text-left"
                    aria-label={`Inspect ${item.title} mandate project`}
                  >
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover object-center"
                    />
                  </button>

                  <div className="px-6 py-3.5 bg-white border-b border-[#E2E8F0] flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#007A80]">
                      {item.code}
                    </span>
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

      {/* Uncropped Preview Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041D32]/80 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mandate-lightbox-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-3xl bg-white border border-[#E2E8F0] rounded-xl shadow-2xl overflow-hidden my-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#007A80]">
                  {selectedItem.code}
                </p>
                <h3
                  id="mandate-lightbox-title"
                  className="font-heading text-lg font-bold text-[#062B49]"
                >
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="p-2 border border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5] rounded-lg cursor-pointer"
                aria-label="Close mandate preview"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="bg-[#041D32] flex items-center justify-center max-h-[60vh] overflow-hidden">
              <img
                src={selectedItem.imageSrc}
                alt={selectedItem.imageAlt}
                className="w-full max-h-[60vh] object-contain"
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm text-[#475569]">{selectedItem.summary}</p>
                <p className="text-xs text-[#64748B]">
                  Roles placed: {selectedItem.placedRoles.join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const item = selectedItem;
                  setSelectedItem(null);
                  onBriefSimilarSearch(item.verticalLabel, item.sector);
                }}
                className="px-4 py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer shrink-0"
              >
                Brief a Similar Search
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
