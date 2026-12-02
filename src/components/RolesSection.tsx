import { useRef } from 'react';
import type { KeyboardEvent } from 'react';
import {
  ADDITIONAL_ROLES,
  SPECIALISM_TABS,
  type SpecialismId,
} from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface RolesSectionProps {
  activeTab: SpecialismId;
  onSelectTab: (id: SpecialismId) => void;
  onBriefRole: (verticalLabel: string, roleTitle: string) => void;
}

export function RolesSection({
  activeTab,
  onSelectTab,
  onBriefRole,
}: RolesSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const currentVertical =
    SPECIALISM_TABS.find((t) => t.id === activeTab) ?? SPECIALISM_TABS[0];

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
      id="roles"
      ref={ref}
      className="py-16 sm:py-20 bg-[#F8F9FA] border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-6xl mx-auto px-6 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="max-w-2xl mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#062B49]">
            Every modular role we headhunt—from site to boardroom
          </h2>
          <p className="mt-2 text-base text-[#475569]">
            Select a practice area to inspect permanent and interim roles we
            recruit across the offsite delivery lifecycle.
          </p>
        </div>

        {/* Clean 4-Tab Bar */}
        <div
          role="tablist"
          aria-label="Modular recruitment practice areas"
          className="flex flex-wrap gap-2 border-b border-[#E2E8F0] mb-6"
        >
          {SPECIALISM_TABS.map((tab, idx) => {
            const isSelected = tab.id === activeTab;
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
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer -mb-px ${
                  isSelected
                    ? 'border-[#009DA5] text-[#062B49]'
                    : 'border-transparent text-[#64748B] hover:text-[#062B49]'
                }`}
              >
                {tab.label}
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
              className="text-sm font-medium text-[#007A80] hover:text-[#062B49] transition-colors shrink-0 cursor-pointer text-left"
            >
              Brief this team →
            </button>
          </div>

          <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-[#E2E8F0]">
            {currentVertical.roles.map((role) => (
              <div
                key={role.title}
                className="bg-white p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-heading text-base font-semibold text-[#062B49]">
                      {role.title}
                    </h3>
                  </div>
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
                    className="text-xs font-medium text-[#007A80] hover:text-[#062B49] transition-colors cursor-pointer shrink-0"
                  >
                    Brief role
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quiet Strip of Additional Covered Roles */}
        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
          <span className="font-medium text-[#062B49] mr-1">
            Also covered:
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
