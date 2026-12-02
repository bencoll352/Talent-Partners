import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Expand, Layers, X } from 'lucide-react';
import {
  PROJECT_SHOWCASE,
  type ConstructionSystemOption,
  type ProjectShowcaseItem,
  type SpecialismId,
} from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface SectorShowcaseProps {
  onSelectSpecialism: (id: SpecialismId) => void;
  onBriefProject: (
    verticalLabel: string,
    system: ConstructionSystemOption
  ) => void;
}

export function SectorShowcase({
  onSelectSpecialism,
  onBriefProject,
}: SectorShowcaseProps) {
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
      id="delivery-showcase"
      ref={ref}
      className="py-20 sm:py-24 bg-[#F8F9FA] border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-8 bg-[#009DA5]" aria-hidden="true" />
              <span className="eyebrow-label text-[#007A80]">
                OFFSITE DELIVERY IN PRACTICE
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062B49] leading-tight">
              Built by the Modular Leaders We Place
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#475569] max-w-md">
            From architectural glazed pavilions to multi-storey volumetric
            headquarters and turnkey site deployments—our mandates power real
            factory-to-site assets.
          </p>
        </div>

        {/* 3-Column Architectural Showcase Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {PROJECT_SHOWCASE.map((item) => (
            <article
              key={item.id}
              className="group bg-white border border-[#E2E8F0] hover:border-[#009DA5] modular-snap rounded-[2px] overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Image Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#041D32] border-b border-[#E2E8F0]">
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#062B49]/70 via-transparent to-transparent"
                  />

                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#062B49]/90 border border-[#009DA5] text-[11px] font-mono font-semibold text-[#38C6CE] rounded-[2px]">
                    {item.code}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 hover:bg-[#009DA5] text-[#062B49] hover:text-white text-xs font-semibold rounded-[2px] border border-[#E2E8F0] hover:border-[#009DA5] transition-colors cursor-pointer"
                    aria-label={`Inspect ${item.title} build photography`}
                  >
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Inspect Build</span>
                  </button>
                </div>

                {/* Card Copy */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[#007A80]">
                    <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider">
                      {item.systemTag}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-xl text-[#062B49] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              {/* Placed Roles & Action Footer */}
              <div className="px-6 pb-6 pt-4 border-t border-[#E2E8F0] space-y-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#7A828A] block mb-2">
                    Leadership Mandates Behind Delivery
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.placedRoles.map((role) => (
                      <span
                        key={role}
                        className="px-2.5 py-1 bg-[#F8F9FA] border border-[#E2E8F0] text-[11px] font-medium text-[#062B49] rounded-[2px]"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <a
                    href="#specialisms"
                    onClick={() => onSelectSpecialism(item.specialismId)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#062B49] hover:text-[#007A80] transition-colors"
                  >
                    <span>Explore Vertical</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onBriefProject(item.specialismLabel, item.briefSystem)
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#007A80] hover:text-[#062B49] transition-colors cursor-pointer"
                  >
                    <span>Brief Similar Search</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full-Resolution Build Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041D32]/85 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="showcase-lightbox-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-4xl bg-white border-t-4 border-[#009DA5] shadow-2xl rounded-[2px] overflow-hidden my-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#062B49] text-white flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow-label text-[#38C6CE] block mb-1">
                  {selectedItem.code} // {selectedItem.systemTag}
                </span>
                <h3
                  id="showcase-lightbox-title"
                  className="font-heading font-bold text-xl text-white"
                >
                  {selectedItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="p-2 border border-white/20 text-white hover:border-[#009DA5] rounded-[2px] cursor-pointer"
                aria-label="Close build inspection modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#041D32] flex items-center justify-center max-h-[60vh] overflow-hidden border-b border-[#E2E8F0]">
              <img
                src={selectedItem.imageSrc}
                alt={selectedItem.imageAlt}
                className="w-full max-h-[60vh] object-contain"
              />
            </div>

            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-[#007A80]">
                  SPECIFICATION: {selectedItem.specLabel}
                </span>
                <span className="font-mono text-[#7A828A]">
                  VERTICAL: {selectedItem.specialismLabel}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                {selectedItem.summary}
              </p>

              <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedItem.placedRoles.map((role) => (
                    <span
                      key={role}
                      className="px-2.5 py-1 bg-[#F8F9FA] border border-[#E2E8F0] text-xs font-semibold text-[#062B49] rounded-[2px]"
                    >
                      {role}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const item = selectedItem;
                    setSelectedItem(null);
                    onBriefProject(item.specialismLabel, item.briefSystem);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold uppercase tracking-[0.1em] rounded-[2px] cursor-pointer shrink-0"
                >
                  <span>Commission Search for This System</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
