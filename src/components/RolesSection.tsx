import { useRef } from 'react';
import type { KeyboardEvent } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Factory,
  HardHat,
  Ruler,
} from 'lucide-react';
import {
  ADDITIONAL_ROLES,
  SECTOR_SPECIALISMS,
  SPECIALISM_TABS,
  type SectorOption,
  type SpecialismId,
} from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { BrandIconBadge } from './BrandIconBadge';

interface RolesSectionProps {
  activeTab: SpecialismId;
  onSelectTab: (id: SpecialismId) => void;
  onBriefRole: (verticalLabel: string, roleTitle: string) => void;
  onBriefSector: (verticalLabel: string, sector: SectorOption) => void;
}

const TAB_ICONS: Record<SpecialismId, typeof Briefcase> = {
  executive: Briefcase,
  'commercial-design': Ruler,
  'modular-ops': Factory,
  'site-civils-mep': HardHat,
};

export function RolesSection({
  activeTab,
  onSelectTab,
  onBriefRole,
  onBriefSector,
}: RolesSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const roleMatrixRef = useRef<HTMLDivElement | null>(null);

  const currentVertical =
    SPECIALISM_TABS.find((t) => t.id === activeTab) ?? SPECIALISM_TABS[0];

  const handleExploreSectorRoles = (tabId: SpecialismId) => {
    onSelectTab(tabId);
    roleMatrixRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % SPECIALISM_TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + SPECIALISM_TABS.length) % SPECIALISM_TABS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = SPECIALISM_TABS.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const target = SPECIALISM_TABS[nextIndex];
    onSelectTab(target.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="specialisms"
      ref={ref}
      className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0] scroll-mt-24"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80] mb-2">
            TWO CORE SECTOR SPECIALISMS
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#062B49]">
            Modular &amp; Construction Headhunting — Permanent &amp; Temporary
            Staff
          </h2>
          <p className="mt-2.5 text-base text-[#475569]">
            We operate two dedicated practice arms—Modular &amp; Offsite
            Construction and Construction &amp; Civil Engineering—placing both{' '}
            <span className="font-semibold text-[#062B49]">
              Permanent and Temporary / Contract
            </span>{' '}
            professionals across every discipline.
          </p>
        </div>

        {/* 2 Dedicated Sector Specialisms Showcase */}
        <div className="grid lg:grid-cols-2 gap-6 mb-14">
          {SECTOR_SPECIALISMS.map((sector) => {
            const SectorIcon = sector.id === 'modular' ? Factory : HardHat;
            return (
              <article
                key={sector.id}
                className="bg-[#F8F9FA] border border-[#E2E8F0] border-t-4 border-t-[#009DA5] rounded-xl overflow-hidden flex flex-col justify-between shadow-xs"
              >
                <div>
                  {/* Framed Sector Visual */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#041D32] border-b border-[#E2E8F0]">
                    <img
                      src={sector.imageSrc}
                      alt={sector.imageAlt}
                      className="w-full h-full object-cover object-center"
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
                  </div>

                  {/* Body */}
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

                {/* Actions */}
                <div className="px-6 sm:px-7 py-4 bg-white border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleExploreSectorRoles(sector.defaultTab)}
                    className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#062B49] bg-[#F8F9FA] border border-[#CBD5E1] hover:border-[#062B49] rounded-lg transition-colors cursor-pointer"
                  >
                    Explore Sector Roles
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onBriefSector(sector.verticalLabel, sector.sectorOption)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Brief This Sector</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Role Coverage Matrix Header */}
        <div
          ref={roleMatrixRef}
          className="pt-8 border-t border-[#E2E8F0] max-w-3xl mb-6 scroll-mt-24"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80] mb-1.5">
            ROLE COVERAGE MATRIX
          </p>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#062B49]">
            Permanent &amp; Temporary / Contract Appointments Across Both
            Sectors
          </h3>
        </div>

        {/* Clean 4-Tab Bar with Branded Vertical Icons */}
        <div
          role="tablist"
          aria-label="Construction and Modular recruitment verticals"
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6"
        >
          {SPECIALISM_TABS.map((tab, idx) => {
            const isSelected = tab.id === activeTab;
            const Icon = TAB_ICONS[tab.id];
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => onSelectTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-start gap-3 ${
                  isSelected
                    ? 'bg-[#062B49] border-[#062B49] text-white'
                    : 'bg-white border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5]'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected
                      ? 'bg-[#009DA5]/20 border border-[#009DA5]/40 text-[#38C6CE]'
                      : 'bg-[#062B49] text-[#38C6CE]'
                  }`}
                  aria-hidden="true"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <span
                    className={`text-[11px] font-mono font-semibold block mb-0.5 ${
                      isSelected ? 'text-[#38C6CE]' : 'text-[#7A828A]'
                    }`}
                  >
                    {tab.code}
                  </span>
                  <span className="font-heading text-sm font-bold leading-snug block">
                    {tab.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Practice Panel */}
        <div
          role="tabpanel"
          id={`panel-${currentVertical.id}`}
          aria-labelledby={`tab-${currentVertical.id}`}
          className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden"
        >
          <div className="p-6 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#475569] max-w-2xl leading-relaxed">
              {currentVertical.summary}
            </p>
            <button
              type="button"
              onClick={() => onBriefRole(currentVertical.label, '')}
              className="text-sm font-semibold text-[#007A80] hover:text-[#062B49] transition-colors shrink-0 cursor-pointer text-left"
            >
              Brief this vertical →
            </button>
          </div>

          <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-[#E2E8F0]">
            {currentVertical.roles.map((role) => (
              <div
                key={role.title}
                className="bg-white p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <h4 className="font-heading text-base font-bold text-[#062B49]">
                    {role.title}
                  </h4>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {role.scope}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#E2E8F0]/70">
                  <span className="text-xs text-[#64748B] tabular-nums">
                    {role.typicalPackage}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onBriefRole(currentVertical.label, role.title)
                    }
                    className="text-xs font-semibold text-[#007A80] hover:text-[#062B49] transition-colors cursor-pointer shrink-0"
                  >
                    Brief role →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Covered Roles Strip */}
        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
          <span className="font-semibold text-[#062B49] mr-1">
            Also covered (Perm &amp; Temp):
          </span>
          {ADDITIONAL_ROLES.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onBriefRole(item.verticalLabel, item.title)}
              className="px-2.5 py-1 bg-white border border-[#E2E8F0] hover:border-[#009DA5] text-[#062B49] rounded-md transition-colors cursor-pointer"
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
