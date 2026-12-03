import { ArrowRight, ShieldCheck } from 'lucide-react';
import { BrandIconBadge } from '../components/BrandIconBadge';
import { FaqSection } from '../components/FaqSection';
import { HeroSection } from '../components/HeroSection';
import { HomeSectorOverview } from '../components/HomeSectorOverview';
import { OperationalImpactSection } from '../components/OperationalImpactSection';
import { StrategicPillarsSection } from '../components/StrategicPillarsSection';
import { TrackRecordSection } from '../components/TrackRecordSection';
import type { PageRoute, SectorOption } from '../data/siteData';
import type { ClientBriefPrefill } from '../components/ClientBriefModal';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenClientBrief: (prefill?: ClientBriefPrefill | null) => void;
  onOpenCandidateDrawer: () => void;
}

export function HomePage({
  onNavigate,
  onOpenClientBrief,
  onOpenCandidateDrawer,
}: HomePageProps) {
  return (
    <>
      <HeroSection
        onNavigate={onNavigate}
        onOpenClientBrief={() => onOpenClientBrief(null)}
        onOpenCandidateDrawer={onOpenCandidateDrawer}
      />

      <HomeSectorOverview
        onNavigate={onNavigate}
        onOpenClientBrief={() => onOpenClientBrief(null)}
      />

      <StrategicPillarsSection
        onCommissionPillar={(searchModelLabel) =>
          onOpenClientBrief({ searchModel: searchModelLabel })
        }
      />

      <OperationalImpactSection />

      {/* Compact Exclusivity Banner with link to About Us */}
      <section
        aria-labelledby="home-exclusivity-heading"
        className="py-12 sm:py-16 bg-[#F8F9FA] border-b border-[#E2E8F0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#062B49] text-white border border-[#062B49] border-l-4 border-l-[#009DA5] rounded-xl p-6 sm:p-8 lg:p-10 shadow-md">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex items-start gap-4 sm:gap-5 max-w-3xl">
                <BrandIconBadge icon={ShieldCheck} variant="dark" size="lg" />

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38C6CE]">
                    PRINCIPLE 01 — EXCLUSIVITY
                  </p>
                  <h2
                    id="home-exclusivity-heading"
                    className="font-heading text-2xl sm:text-3xl font-bold text-white leading-snug"
                  >
                    One Organisation Per Sector. No Exceptions.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    We partner exclusively with one organisation per sub-sector
                    at any time. Your off-limits list is never a grey area and
                    your competitor intelligence stays strictly confidential.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onOpenClientBrief({
                      enquiryType: 'Sector Exclusivity & Availability Enquiry',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                >
                  <span>CHECK SECTOR AVAILABILITY</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="inline-flex items-center justify-center min-h-[36px] text-xs font-semibold text-[#38C6CE] hover:text-white transition-colors text-center"
                >
                  Learn more about Talent Partners →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrackRecordSection
        onBriefSimilarSearch={(verticalLabel: string, sector: SectorOption) =>
          onOpenClientBrief({ vertical: verticalLabel, sector })
        }
      />

      <FaqSection />
    </>
  );
}
