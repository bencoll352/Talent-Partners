import { useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { ArrowUpRight, Check, Layers, ShieldCheck } from 'lucide-react';
import {
  ALL_COVERED_ROLES,
  SPECIALISM_TABS,
  type SpecialismId,
} from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface SpecialismsMatrixProps {
  activeTab: SpecialismId;
  onSelectTab: (id: SpecialismId) => void;
  onBriefSpecialism: (verticalLabel: string) => void;
  onBriefRole: (verticalLabel: string, roleTitle: string) => void;
}

export function SpecialismsMatrix({
  activeTab,
  onSelectTab,
  onBriefSpecialism,
  onBriefRole,
}: SpecialismsMatrixProps) {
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
      id="specialisms"
      ref={ref}
      className="py-20 sm:py-24 bg-[#F8F9FA] border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-8 bg-[#009DA5]" aria-hidden="true" />
              <span className="eyebrow-label text-[#007A80]">
                SPECIALISMS &amp; FULL ROLE MATRIX
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062B49] leading-tight">
              Every Role Across the Offsite &amp; Modular Value Chain
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#475569] max-w-md">
            Permanent and contract/interim coverage across site delivery,
            design &amp; planning, factory operations, and commercial &amp; board
            mandates.
          </p>
        </div>

        {/* Filterable Tab Bar */}
        <div
          role="tablist"
          aria-label="Talent Partners Specialism Verticals"
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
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
                className={`text-left p-4 border-2 transition-all rounded-[2px] cursor-pointer ${
                  isSelected
                    ? 'bg-[#062B49] border-[#062B49] text-white shadow-md'
                    : 'bg-white border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`text-[11px] font-mono font-semibold ${
                      isSelected ? 'text-[#38C6CE]' : 'text-[#7A828A]'
                    }`}
                  >
                    {tab.code}
                  </span>
                  <span
                    className={`w-2 h-2 ${
                      isSelected ? 'bg-[#009DA5]' : 'bg-[#E2E8F0]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p className="font-heading font-bold text-sm sm:text-base leading-snug">
                  {tab.label}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Vertical Panel */}
        <div
          role="tabpanel"
          id={`panel-${currentVertical.id}`}
          aria-labelledby={`tab-${currentVertical.id}`}
          className="bg-white border border-[#E2E8F0] rounded-[2px] overflow-hidden shadow-xs"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Summary Column */}
            <div className="lg:col-span-4 p-6 sm:p-8 bg-[#062B49] text-white flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[#062B49]">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#38C6CE]">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span className="eyebrow-label">{currentVertical.code}</span>
                </div>
                <h3 className="text-2xl font-bold text-white leading-snug">
                  {currentVertical.headline}
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {currentVertical.summary}
                </p>

                <div className="pt-2 space-y-2.5">
                  <p className="eyebrow-label text-[#38C6CE]">
                    Core Sector Capabilities
                  </p>
                  <ul className="space-y-2">
                    {currentVertical.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-[#E2E8F0]"
                      >
                        <Check
                          className="w-4 h-4 text-[#009DA5] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-5 border-t border-white/15 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {currentVertical.systems.map((sys) => (
                    <span
                      key={sys}
                      className="px-2.5 py-1 bg-white/8 border border-white/15 text-[11px] font-mono text-[#E2E8F0] rounded-[2px]"
                    >
                      {sys}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onBriefSpecialism(currentVertical.label)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-semibold rounded-[2px] transition-colors cursor-pointer"
                >
                  <span>Brief a {currentVertical.shortLabel} Search</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Role Matrix Cards (6 Roles per Tab) */}
            <div className="lg:col-span-8 p-6 sm:p-8 bg-blueprint-white">
              <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#E2E8F0]">
                <span className="eyebrow-label text-[#062B49]">
                  Key Placed Roles &amp; Mandate Benchmarks
                </span>
                <span className="text-xs font-mono text-[#7A828A]">
                  {currentVertical.roles.length} CORE MANDATE PROFILES
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-px bg-[#E2E8F0] border border-[#E2E8F0] rounded-[2px] overflow-hidden">
                {currentVertical.roles.map((role) => (
                  <div
                    key={role.mandateCode}
                    className="bg-white hover:bg-[#F8F9FA]/80 p-5 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-mono font-semibold text-[#007A80]">
                          {role.mandateCode}
                        </span>
                        <span className="text-[11px] font-medium text-[#7A828A] text-right">
                          {role.typicalPackage}
                        </span>
                      </div>
                      <h4 className="font-heading font-bold text-lg text-[#062B49] mb-2">
                        {role.title}
                      </h4>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {role.scope}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-[#E2E8F0]">
                      <div className="flex flex-wrap gap-1.5">
                        {role.competencies.map((comp) => (
                          <span
                            key={comp}
                            className="px-2 py-0.5 bg-[#F8F9FA] border border-[#E2E8F0] text-[11px] font-medium text-[#062B49] rounded-[2px]"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onBriefRole(currentVertical.label, role.title)
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#007A80] hover:text-[#062B49] transition-colors cursor-pointer"
                      >
                        <span>Brief This Role</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Complete Modular Role Coverage Directory */}
        <div className="mt-8 bg-white border border-[#E2E8F0] rounded-[2px] overflow-hidden">
          <div className="px-6 py-4 bg-[#F8F9FA] border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="eyebrow-label text-[#007A80] block mb-0.5">
                COMPLETE ROLE COVERAGE DIRECTORY
              </span>
              <h3 className="font-heading font-bold text-lg text-[#062B49]">
                All Modular &amp; Offsite Roles We Cover — Permanent &amp; Interim
              </h3>
            </div>
            <span className="text-xs font-mono text-[#7A828A]">
              CLICK ANY ROLE TO COMMISSION A BRIEF
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E2E8F0]">
            {ALL_COVERED_ROLES.map((group) => (
              <div key={group.code} className="bg-white p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-heading font-bold text-sm text-[#062B49]">
                    {group.group}
                  </h4>
                  <span className="text-[11px] font-mono text-[#7A828A]">
                    {group.code}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.roles.map((roleName) => (
                    <button
                      key={roleName}
                      type="button"
                      onClick={() => onBriefRole(group.verticalLabel, roleName)}
                      className="px-2.5 py-1 bg-[#F8F9FA] hover:bg-[#062B49] border border-[#E2E8F0] hover:border-[#062B49] text-xs font-medium text-[#062B49] hover:text-white rounded-[2px] transition-colors cursor-pointer"
                    >
                      {roleName}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Full-Width Dark Executive & Board Search Callout Banner */}
        <div className="mt-6 bg-[#062B49] text-white border border-[#062B49] p-6 sm:p-8 rounded-[2px] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-11 h-11 bg-[#041D32] border border-white/15 flex items-center justify-center shrink-0 rounded-[2px]">
              <ShieldCheck className="w-5 h-5 text-[#38C6CE]" aria-hidden="true" />
            </div>
            <div>
              <span className="eyebrow-label text-[#38C6CE] block mb-1">
                BOARDROOM &amp; PE-BACKED PLATFORM MANDATES
              </span>
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                Executive &amp; Director Search
              </h3>
              <p className="text-sm text-[#CBD5E1] mt-1 leading-relaxed">
                Confidential retained search for Managing Directors, Chief
                Operating Officers, Commercial Directors, Contracts Directors,
                and M&amp;A leads scaling volumetric and panelised groups.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onBriefSpecialism('Executive, Commercial & Contracts')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold uppercase tracking-[0.12em] rounded-[2px] transition-colors cursor-pointer shrink-0"
          >
            <span>Commission Executive Search</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
