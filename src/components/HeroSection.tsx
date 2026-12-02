import { HERO_STATS } from '../data/siteData';

interface HeroSectionProps {
  onOpenClientBrief: () => void;
  onOpenCandidateDrawer: () => void;
}

export function HeroSection({
  onOpenClientBrief,
  onOpenCandidateDrawer,
}: HeroSectionProps) {
  return (
    <section id="top" className="bg-white border-b border-[#E2E8F0]">
      <div className="max-w-6xl mx-auto px-6 py-16 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Plain-spoken modular authority */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm font-medium text-[#007A80]">
              Modular &amp; offsite recruitment
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#062B49] leading-[1.12]">
              The recruitment partners built for modular construction
            </h1>

            <p className="text-base text-[#475569] leading-relaxed">
              Get Ready: Get Set. From Modular Site Managers, Installation
              Managers, Planners, and QSs to Heads of DfMA, Plant Directors, and
              C-Suite, we recruit every specialist role across volumetric and
              panelised construction—permanent and interim.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenClientBrief}
                className="px-5 py-3 text-sm font-medium text-white bg-[#009DA5] hover:bg-[#007A80] rounded-lg transition-colors cursor-pointer"
              >
                Submit a brief
              </button>
              <button
                type="button"
                onClick={onOpenCandidateDrawer}
                className="px-5 py-3 text-sm font-medium text-[#062B49] bg-white border border-[#CBD5E1] hover:border-[#062B49] rounded-lg transition-colors cursor-pointer"
              >
                Register confidentially
              </button>
            </div>

            {/* Quiet Hairline Stat Strip */}
            <div className="pt-6 border-t border-[#E2E8F0] grid grid-cols-3 gap-4">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-xl sm:text-2xl font-semibold text-[#062B49] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Clean, unobstructed real modular build photography */}
          <div className="lg:col-span-7">
            <figure>
              <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8F9FA]">
                <img
                  src="/images/modular-hero-pavilion.jpg"
                  alt="Completed Category 1 volumetric modular pavilion with anthracite cladding, full-height glazing, and vertical timber facade"
                  width={1024}
                  height={764}
                  className="w-full aspect-[4/3] object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#64748B]">
                Category 1 volumetric pavilion — factory-fitted glazing and
                vertical timber cladding
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
