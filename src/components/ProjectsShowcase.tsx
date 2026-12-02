import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  PROJECT_SHOWCASE,
  type ConstructionSystemOption,
  type ProjectShowcaseItem,
} from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ProjectsShowcaseProps {
  onBriefProject: (
    verticalLabel: string,
    system: ConstructionSystemOption
  ) => void;
}

export function ProjectsShowcase({ onBriefProject }: ProjectsShowcaseProps) {
  const [selectedItem, setSelectedItem] = useState<ProjectShowcaseItem | null>(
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
      id="builds"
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
            Built by the teams we place
          </h2>
          <p className="mt-2 text-base text-[#475569]">
            Real factory-to-site projects delivered by the Design Managers,
            Site Managers, Installation leads, and Directors we recruit.
          </p>
        </div>

        {/* Clean 3-Column Photo Grid — zero overlaid text or stickers */}
        <div className="grid md:grid-cols-3 gap-6">
          {PROJECT_SHOWCASE.map((item) => (
            <article key={item.id} className="flex flex-col space-y-3">
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="block w-full overflow-hidden rounded-xl border border-[#E2E8F0] hover:border-[#009DA5] transition-colors bg-[#F8F9FA] cursor-pointer text-left"
                aria-label={`Inspect ${item.title}`}
              >
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  className="w-full aspect-[16/10] object-cover object-center"
                />
              </button>

              <div className="space-y-1.5">
                <h3 className="font-heading text-base font-semibold text-[#062B49]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.summary}
                </p>
                <p className="text-xs text-[#64748B] pt-1">
                  {item.placedRoles.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Clean Uncropped Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041D32]/80 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="showcase-lightbox-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-3xl bg-white border border-[#E2E8F0] rounded-xl shadow-2xl overflow-hidden my-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
              <div>
                <h3
                  id="showcase-lightbox-title"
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
                aria-label="Close build preview"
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
                  Key roles: {selectedItem.placedRoles.join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const item = selectedItem;
                  setSelectedItem(null);
                  onBriefProject(item.verticalLabel, item.briefSystem);
                }}
                className="px-4 py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer shrink-0"
              >
                Brief similar role
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
