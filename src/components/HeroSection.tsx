import { HERO_RECENT_MANDATES, HERO_STATS } from '../data/siteData';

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
      <div className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Specialist Headhunting Authority */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-medium text-[#007A80]">
              Specialist modular recruitment &amp; headhunting
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#062B49] leading-[1.12]">
              Headhunting the leaders and site teams behind modular
              construction
            </h1>

            <p className="text-base text-[#475569] leading-relaxed">
              Get Ready: Get Set. We are specialist headhunters who have worked
              inside modular construction. From Modular Site Managers,
              Installation Managers, Planners, and QSs to Plant Directors and
              C-Suite, we recruit proven offsite talent—permanent and interim.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenClientBrief}
                className="px-5 py-3 text-sm font-medium text-white bg-[#009DA5] hover:bg-[#007A80] rounded-lg transition-colors cursor-pointer"
              >
                Brief a search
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

          {/* Right Column: Institutional Headhunting Mandate Dossier Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#062B49] text-white rounded-xl overflow-hidden border border-[#E2E8F0]">
              {/* Subtle Sector Header Image Strip Blending into Navy */}
              <div className="relative h-32 w-full overflow-hidden">
                <img
                  src="/images/modular-hero-pavilion.jpg"
                  alt="Completed modular pavilion representing the offsite construction sector Talent Partners recruits into"
                  width={1024}
                  height={764}
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#062B49]/25 via-[#062B49]/65 to-[#062B49]"
                />
              </div>

              {/* Card Header */}
              <div className="px-6 pt-2 pb-4 border-b border-white/10 flex items-baseline justify-between gap-4">
                <h2 className="font-heading text-base font-semibold text-white">
                  Recent headhunting mandates
                </h2>
                <span className="text-xs text-[#CBD5E1]">
                  Permanent &amp; interim
                </span>
              </div>

              {/* Clean 4-Row Hairline Mandate List */}
              <div className="divide-y divide-white/10">
                {HERO_RECENT_MANDATES.map((item) => (
                  <div
                    key={item.roles}
                    className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">
                        {item.roles}
                      </p>
                      <p className="text-xs text-[#CBD5E1] mt-0.5">
                        {item.context}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#38C6CE] tabular-nums shrink-0">
                      {item.outcome}
                    </span>
                  </div>
                ))}
              </div>

              {/* Card Footer */}
              <div className="px-6 py-4 bg-[#041D32] border-t border-white/10 flex items-center justify-between">
                <a
                  href="#roles"
                  className="text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors"
                >
                  Explore all 24+ roles we recruit →
                </a>
                <span className="text-xs text-[#94A3B8]">
                  Get Ready: Get Set
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
