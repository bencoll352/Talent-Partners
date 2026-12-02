import { Award, Check, FileCheck2, ShieldAlert } from 'lucide-react';
import { ACCREDITATION_PILLARS } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const PILLAR_ICONS = [Award, ShieldAlert, FileCheck2];

export function AccreditationBand() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="py-20 sm:py-24 bg-[#041D32] text-white border-b border-white/10"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[2px] w-8 bg-[#009DA5]" aria-hidden="true" />
            <span className="eyebrow-label text-[#38C6CE]">
              TECHNICAL &amp; REGULATORY ASSURANCE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Accreditation-Fluent Offsite Leadership
          </h2>
          <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
            Bankable modular delivery depends on leaders who build compliance
            into every bay, CAD model, and commercial milestone.
          </p>
        </div>

        {/* 3-Column 1px Hairline Grid */}
        <div className="grid md:grid-cols-3 gap-px bg-white/15 border border-white/15 rounded-[2px] overflow-hidden">
          {ACCREDITATION_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx];
            return (
              <div
                key={pillar.code}
                className="bg-[#062B49] p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-semibold text-[#38C6CE]">
                      {pillar.code}
                    </span>
                    <Icon
                      className="w-4 h-4 text-[#38C6CE]"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <span className="inline-block px-2.5 py-0.5 bg-[#041D32] border border-[#009DA5]/50 text-[11px] font-mono text-[#38C6CE] rounded-[2px] mb-3">
                      {pillar.badge}
                    </span>
                    <h3 className="font-heading font-bold text-xl text-white">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>

                <ul className="pt-4 border-t border-white/15 space-y-2">
                  {pillar.standards.map((std) => (
                    <li
                      key={std}
                      className="flex items-center gap-2 text-xs font-medium text-[#E2E8F0]"
                    >
                      <Check
                        className="w-3.5 h-3.5 text-[#009DA5] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{std}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-[#94A3B8] leading-relaxed">
          Assurance note: Talent Partners conducts structured technical and
          reference verification on candidate accreditation experience; formal
          system warranties and Building Safety Regulator approvals remain with
          accredited testing bodies and statutory authorities.
        </p>
      </div>
    </section>
  );
}
