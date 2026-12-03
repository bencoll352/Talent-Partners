import { useEffect, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Handshake,
  SearchCheck,
  X,
} from 'lucide-react';
import {
  STRATEGIC_PILLARS,
  type StrategicPillarItem,
} from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface StrategicPillarsSectionProps {
  onCommissionPillar: (searchModelLabel: string) => void;
}

const PILLAR_ICONS = [SearchCheck, BarChart3, Handshake];

export function StrategicPillarsSection({
  onCommissionPillar,
}: StrategicPillarsSectionProps) {
  const [activePillar, setActivePillar] = useState<StrategicPillarItem | null>(
    null
  );
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  useEffect(() => {
    if (!activePillar) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePillar(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePillar]);

  return (
    <section
      id="pillars"
      ref={ref}
      className="py-16 sm:py-20 bg-[#062B49] text-white border-b border-white/10"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="h-[1px] w-6 bg-[#009DA5]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38C6CE]">
              OUR CORE SYSTEM
            </span>
            <span className="h-[1px] w-6 bg-[#009DA5]" aria-hidden="true" />
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            STRATEGIC <span className="text-[#38C6CE]">PILLARS.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
            Three specialised search methodologies built to target and secure
            proven talent across Modular, Offsite, and Main Contracting—from
            boardroom directors to live site delivery teams.
          </p>
        </div>

        {/* 3 White Pillar Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {STRATEGIC_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? SearchCheck;
            return (
              <article
                key={pillar.id}
                className="bg-white text-[#062B49] border border-[#E2E8F0] border-t-4 border-t-[#009DA5] rounded-xl p-7 shadow-lg flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  {/* Soft Teal Rounded Icon Tile */}
                  <div
                    className="w-12 h-12 rounded-xl bg-[#009DA5]/10 border border-[#009DA5]/25 text-[#007A80] flex items-center justify-center mx-auto sm:mx-0"
                    aria-hidden="true"
                  >
                    <Icon className="w-6 h-6" strokeWidth={1.75} />
                  </div>

                  <h3 className="font-heading text-lg font-extrabold tracking-tight text-[#062B49]">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-[#475569] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E2E8F0] space-y-5">
                  <ul className="space-y-2.5">
                    {pillar.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#334155]"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#009DA5] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => setActivePillar(pillar)}
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.08em] text-[#007A80] hover:text-[#062B49] transition-colors cursor-pointer"
                  >
                    <span>EXPLORE PILLAR DETAILS</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Key Features & Deliverables Detail Modal (Screenshot 5 Layout) */}
      {activePillar && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041D32]/80 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pillar-modal-title"
          onClick={() => setActivePillar(null)}
        >
          <div
            className="w-full max-w-2xl bg-white text-[#062B49] border border-[#E2E8F0] border-t-4 border-t-[#009DA5] rounded-xl shadow-2xl overflow-hidden my-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80]">
                  {activePillar.code} // KEY FEATURES &amp; DELIVERABLES
                </p>
                <h3
                  id="pillar-modal-title"
                  className="font-heading text-xl font-bold text-[#062B49] mt-1"
                >
                  {activePillar.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActivePillar(null)}
                className="p-2 border border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5] rounded-lg cursor-pointer"
                aria-label="Close pillar deliverables modal"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-sm text-[#475569] leading-relaxed">
                {activePillar.description}
              </p>

              <div className="border border-[#E2E8F0] rounded-xl p-5 bg-[#F8F9FA] space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#062B49] pb-3 border-b border-[#E2E8F0]">
                  KEY FEATURES &amp; DELIVERABLES
                </h4>

                <div className="space-y-4">
                  {activePillar.deliverables.map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#009DA5] shrink-0 mt-0.5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.06em] text-[#062B49]">
                          {item.title}
                        </p>
                        <p className="text-sm text-[#475569] mt-0.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F8F9FA] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#64748B]">
                Get Ready: Get Set · Modular &amp; Construction Search
              </span>
              <button
                type="button"
                onClick={() => {
                  const label = activePillar.searchModelLabel;
                  setActivePillar(null);
                  onCommissionPillar(label);
                }}
                className="px-5 py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Commission This Pillar →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
