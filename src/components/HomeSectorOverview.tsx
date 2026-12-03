import { ArrowRight, CheckCircle2, Factory, HardHat } from 'lucide-react';
import { SECTOR_SPECIALISMS, type PageRoute } from '../data/siteData';
import { BrandIconBadge } from './BrandIconBadge';

interface HomeSectorOverviewProps {
  onNavigate: (route: PageRoute) => void;
  onOpenClientBrief: () => void;
}

export function HomeSectorOverview({
  onNavigate,
  onOpenClientBrief,
}: HomeSectorOverviewProps) {
  return (
    <section
      aria-labelledby="home-sectors-heading"
      className="py-12 sm:py-16 lg:py-20 bg-[#F8F9FA] border-b border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80] mb-2">
            TWO SPECIALIST RECRUITMENT PRACTICES
          </p>
          <h2
            id="home-sectors-heading"
            className="text-2xl sm:text-3xl font-bold text-[#062B49]"
          >
            Modular &amp; Construction Recruitment — Permanent &amp; Temporary
            Staff
          </h2>
          <p className="mt-2.5 text-base text-[#475569] leading-relaxed">
            Explore our two dedicated practices across offsite manufacturing and
            wider UK &amp; European construction—covering permanent leadership
            searches and rapid temporary site placements.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {SECTOR_SPECIALISMS.map((sector) => {
            const SectorIcon = sector.id === 'modular' ? Factory : HardHat;
            return (
              <article
                key={sector.id}
                className="bg-white border border-[#E2E8F0] border-t-4 border-t-[#009DA5] rounded-xl overflow-hidden flex flex-col justify-between shadow-xs"
              >
                <div>
                  <a
                    href={sector.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(sector.route);
                    }}
                    className="block relative h-52 sm:h-64 w-full overflow-hidden bg-[#041D32] border-b border-[#E2E8F0] group"
                  >
                    <img
                      src={sector.imageSrc}
                      alt={sector.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#041D32]/65 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-1 bg-[#062B49]/90 border border-white/20 text-[11px] font-mono font-semibold uppercase tracking-wider text-white rounded">
                        {sector.code}
                      </span>
                      <span className="px-2.5 py-1 bg-[#009DA5] text-white text-xs font-semibold rounded">
                        {sector.staffingBadge}
                      </span>
                    </div>
                  </a>

                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#062B49]">
                        {sector.title}
                      </h3>
                      <BrandIconBadge
                        icon={SectorIcon}
                        variant="navy"
                        size="md"
                      />
                    </div>

                    <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                      {sector.summary}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {sector.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#334155]"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#009DA5] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 bg-[#F8F9FA] border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={onOpenClientBrief}
                    className="inline-flex items-center justify-center sm:justify-start min-h-[40px] text-xs sm:text-sm font-semibold text-[#062B49] hover:text-[#007A80] transition-colors cursor-pointer"
                  >
                    Submit a Brief
                  </button>
                  <a
                    href={sector.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(sector.route);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors"
                  >
                    <span>{sector.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
