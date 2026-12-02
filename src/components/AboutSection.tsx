import { ABOUT_PILLARS, COMPANY_VALUES } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface AboutSectionProps {
  onOpenClientBrief: () => void;
}

export function AboutSection({ onOpenClientBrief }: AboutSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className="py-16 sm:py-20 bg-[#F8F9FA] border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-6xl mx-auto px-6 space-y-12 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Top 12-Column Asymmetric Split: Who We Are */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 pl-4 border-l-2 border-[#009DA5] space-y-2">
            <p className="text-sm font-medium text-[#007A80]">
              About Talent Partners
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#062B49] leading-tight">
              Modular specialists who have worked inside the industry
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-base text-[#334155] leading-relaxed">
              We are headhunters first—combining direct search discipline with
              firsthand experience working inside modular construction. Most
              recruiters treat offsite like general contracting with a different
              job title. We know firsthand what happens on a factory assembly
              line, at a design-freeze meeting, and under the crane hook on
              site.
            </p>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Because we have lived the commercial and operational pressures of
              volumetric and panelised delivery, we assess candidates on what
              actually holds up in practice: line throughput, SMSTS and
              BPSS/SC site leadership, realistic Asta/P6 planning, and BOPAS or
              NHBC Accepts compliance.
            </p>

            {/* 3-Item Hairline Credibility Strip */}
            <div className="pt-4 border-t border-[#E2E8F0] grid sm:grid-cols-3 gap-6">
              {ABOUT_PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <p className="text-sm font-semibold text-[#062B49]">
                    {pillar.title}
                  </p>
                  <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenClientBrief}
                className="text-sm font-medium text-[#007A80] hover:text-[#062B49] transition-colors cursor-pointer"
              >
                Speak with a specialist partner →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Panel: Our Values */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
          <div className="px-6 py-5 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-heading text-lg font-semibold text-[#062B49]">
              Our values
            </h3>
            <p className="text-xs text-[#64748B]">
              The standards behind Get Ready: Get Set
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-px bg-[#E2E8F0]">
            {COMPANY_VALUES.map((val) => (
              <div key={val.title} className="bg-white p-6 space-y-2">
                <h4 className="font-heading text-sm font-semibold text-[#062B49]">
                  {val.title}
                </h4>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
