import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  MANDATE_TRACK_RECORD,
  type ConstructionSystemOption,
  type MandateCaseItem,
} from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface TrackRecordSectionProps {
  onBriefTeam: (
    verticalLabel: string,
    system: ConstructionSystemOption
  ) => void;
}

export function TrackRecordSection({ onBriefTeam }: TrackRecordSectionProps) {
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
      className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-6xl mx-auto px-6 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#062B49]">
            Real mandates. Real teams placed
          </h2>
          <p className="mt-2 text-base text-[#475569]">
            How we staff live modular schemes from factory design freeze through
            site installation and handover.
          </p>
        </div>

        {/* 3-Column Mandate Case Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {MANDATE_TRACK_RECORD.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="block w-full h-44 overflow-hidden border-b border-[#E2E8F0] bg-[#F8F9FA] cursor-pointer text-left"
                  aria-label={`Inspect ${item.title} mandate project`}
                >
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover object-center"
                  />
                </button>

                <div className="p-6 space-y-3">
                  <h3 className="font-heading text-base font-semibold text-[#062B49]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.outcome}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#E2E8F0] space-y-4">
                <div>
                  <p className="text-xs text-[#64748B] mb-2">Roles placed</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.placedRoles.map((role) => (
                      <span
                        key={role}
                        className="px-2.5 py-1 bg-[#F8F9FA] border border-[#E2E8F0] text-xs text-[#062B49] rounded-md"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onBriefTeam(item.verticalLabel, item.briefSystem)
                  }
                  className="text-xs font-medium text-[#007A80] hover:text-[#062B49] transition-colors cursor-pointer"
                >
                  Brief a similar team →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Uncropped Preview Lightbox */}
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
                <h3
                  id="mandate-lightbox-title"
                  className="font-heading text-lg font-semibold text-[#062B49]"
                >
                  {selectedItem.title}
                </h3>
                <p className="text-xs text-[#64748B]">
                  {selectedItem.specLabel}
                </p>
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
                <p className="text-sm text-[#475569]">{selectedItem.outcome}</p>
                <p className="text-xs text-[#64748B]">
                  Roles placed: {selectedItem.placedRoles.join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const item = selectedItem;
                  setSelectedItem(null);
                  onBriefTeam(item.verticalLabel, item.briefSystem);
                }}
                className="px-4 py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer shrink-0"
              >
                Brief a similar team
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
