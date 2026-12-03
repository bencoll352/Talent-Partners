import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  HardHat,
  Scale,
  Users,
} from 'lucide-react';
import { BrandIconBadge } from '../components/BrandIconBadge';
import type { ClientBriefPrefill } from '../components/ClientBriefModal';
import { SearchProcessSection } from '../components/SearchProcessSection';
import { SpecialistAdvantageSection } from '../components/SpecialistAdvantageSection';
import {
  CONSTRUCTION_ADVANTAGES,
  CONSTRUCTION_MARKETS,
  CONSTRUCTION_ROLES,
  type PageRoute,
} from '../data/siteData';

interface ConstructionPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenClientBrief: (prefill?: ClientBriefPrefill | null) => void;
}

const CONSTRUCTION_ADV_ICONS = [Scale, HardHat, Users];

export function ConstructionPage({
  onNavigate,
  onOpenClientBrief,
}: ConstructionPageProps) {
  return (
    <>
      {/* 1. Construction Recruitment Hero */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80]">
                CONSTRUCTION RECRUITMENT · PERMANENT &amp; TEMPORARY
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#062B49] leading-[1.12]">
                Precision Headhunting Across Main Contracting, Civils &amp; MEP.
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
                From commercial offices, mixed-use BTR, and public frameworks to
                heavy civil infrastructure and building services—we recruit{' '}
                <span className="font-semibold text-[#062B49]">
                  Permanent leadership and Temporary / Contract operational staff
                </span>{' '}
                who protect project margin and programme.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onOpenClientBrief({
                      sector: 'Main Contracting (Commercial / Residential)',
                      vertical: 'Site Operations, Civils & MEP Delivery',
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#009DA5] hover:bg-[#007A80] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Brief a Construction Role</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="px-5 py-3 text-sm font-semibold text-[#062B49] bg-white border border-[#CBD5E1] hover:border-[#062B49] rounded-lg transition-colors"
                >
                  Contact Us
                </a>
              </div>

              <ul className="pt-5 border-t border-[#E2E8F0] space-y-2.5">
                {[
                  'Permanent Board Directors, Commercial Leads, Senior QSs & Estimators',
                  'Temporary & Contract Project, Contracts, Site (SMSTS/SC) & MEP Managers',
                  'Written Off-Limits & One-Partner-Per-Sector Exclusivity Protection',
                ].map((bullet) => (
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

            <div className="lg:col-span-6">
              <div className="bg-[#062B49] text-white border border-[#062B49] rounded-xl overflow-hidden shadow-lg">
                <div className="h-64 sm:h-76 w-full overflow-hidden bg-[#041D32]">
                  <img
                    src="/images/construction-site.webp"
                    alt="Active construction site with tower cranes representing Talent Partners Construction Recruitment"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="px-6 py-4 bg-[#041D32] border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#38C6CE]">
                    CONSTRUCTION &amp; CIVILS PRACTICE // PERM &amp; TEMP
                  </span>
                  <span className="text-xs text-[#CBD5E1]">
                    UK &amp; Europe Coverage
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Construction Markets We Serve */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80] mb-2">
              BUILT-ENVIRONMENT REACH
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062B49]">
              Construction &amp; Infrastructure Markets We Serve
            </h2>
            <p className="mt-2.5 text-base text-[#475569]">
              Partner-led direct headhunting and rapid site mobilisation across
              Tier-1 and regional contractors, developers, and specialists.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CONSTRUCTION_MARKETS.map((market) => (
              <div
                key={market.title}
                className="bg-[#F8F9FA] border border-[#E2E8F0] border-t-2 border-t-[#009DA5] rounded-xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold text-[#007A80]">
                    {market.code}
                  </span>
                  <BrandIconBadge icon={Building2} variant="navy" size="md" />
                </div>
                <h3 className="font-heading text-base font-bold text-[#062B49]">
                  {market.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {market.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THE SPECIALIST ADVANTAGE */}
      <SpecialistAdvantageSection
        heading="Why Generalist Recruiters Fail in Construction & Civils"
        subtitle="Main contracting, civil engineering, and MEP operate on tight margins and unforgiving programmes. Matching keywords on a CV is no substitute for commercial and site literacy."
        points={CONSTRUCTION_ADVANTAGES}
        icons={CONSTRUCTION_ADV_ICONS}
      />

      {/* 4. SEARCH PROCESS */}
      <SearchProcessSection sectorSubtitle="A four-stage headhunting and recruitment workflow built for Construction—securing Permanent Commercial, Pre-Construction, and Project Directors alongside vetted Temporary site teams." />

      {/* 5. Key Construction Roles (Perm & Temp) */}
      <section className="py-16 sm:py-20 bg-[#F8F9FA] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80] mb-2">
                KEY CONSTRUCTION APPOINTMENTS
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#062B49]">
                Permanent &amp; Temporary Construction Roles We Cover
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenClientBrief({
                  sector: 'Main Contracting (Commercial / Residential)',
                  vertical: 'Site Operations, Civils & MEP Delivery',
                })
              }
              className="px-5 py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer self-start md:self-auto"
            >
              Brief a Construction Requirement →
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {CONSTRUCTION_ROLES.map((role) => (
              <article
                key={role.title}
                className="bg-white border border-[#E2E8F0] hover:border-[#009DA5] transition-colors rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-base font-bold text-[#062B49]">
                      {role.title}
                    </h3>
                    <span className="px-2.5 py-0.5 bg-[#009DA5]/10 border border-[#009DA5]/25 text-[#007A80] text-[11px] font-semibold rounded">
                      {role.placementBadge}
                    </span>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {role.scope}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#64748B] tabular-nums">
                    {role.typicalPackage}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenClientBrief({
                        sector: 'Main Contracting (Commercial / Residential)',
                        vertical: role.verticalLabel,
                        roleTitle: role.title,
                        placementType:
                          role.placementBadge === 'Permanent'
                            ? 'Permanent'
                            : 'Permanent & Temporary',
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#007A80] hover:text-[#062B49] transition-colors cursor-pointer"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Brief role →</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
