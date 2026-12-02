import { useState } from 'react';
import { ArrowRight, BookOpen, X } from 'lucide-react';
import { INSIGHTS_ARTICLES, type InsightArticle } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface InsightsSectionProps {
  onOpenClientBrief: () => void;
}

export function InsightsSection({ onOpenClientBrief }: InsightsSectionProps) {
  const [selectedArticle, setSelectedArticle] =
    useState<InsightArticle | null>(null);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="insights"
      ref={ref}
      className="py-20 sm:py-24 bg-blueprint-light border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-8 bg-[#009DA5]" aria-hidden="true" />
              <span className="eyebrow-label text-[#007A80]">
                SECTOR INTELLIGENCE &amp; BRIEFINGS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062B49] leading-tight">
              Market Intelligence Across Volumetric &amp; MMC Leadership
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#475569] max-w-md">
            Field notes from retained searches across UK and European modular
            factories, DfMA engineering hubs, and turnkey offsite developments.
          </p>
        </div>

        {/* 3 Briefing Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {INSIGHTS_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-[#E2E8F0] hover:border-[#009DA5] p-6 sm:p-7 modular-snap rounded-[2px] flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
                  <span className="eyebrow-label text-[#007A80]">
                    {article.category}
                  </span>
                  <span className="text-[11px] font-mono text-[#7A828A]">
                    {article.readTime}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-[#062B49] leading-snug">
                  {article.title}
                </h3>

                <p className="text-sm text-[#475569] leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#E2E8F0]">
                <p className="text-xs text-[#062B49] bg-[#F8F9FA] border-l-2 border-[#009DA5] px-3 py-2">
                  <strong className="font-semibold">Executive Takeaway:</strong>{' '}
                  {article.keyTakeaway}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#062B49] hover:text-[#007A80] transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Read Full Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Insight Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041D32]/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-modal-title"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="w-full max-w-2xl bg-white border-t-4 border-[#009DA5] shadow-2xl rounded-[2px] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-start justify-between gap-4 sticky top-0 bg-white">
              <div>
                <span className="eyebrow-label text-[#007A80] block mb-1">
                  {selectedArticle.code} // {selectedArticle.category}
                </span>
                <h3
                  id="insight-modal-title"
                  className="font-heading font-bold text-xl sm:text-2xl text-[#062B49]"
                >
                  {selectedArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="p-2 border border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5] rounded-[2px] cursor-pointer"
                aria-label="Close briefing"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {selectedArticle.body.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-base text-[#334155] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className="p-4 bg-[#F8F9FA] border-l-4 border-[#009DA5] rounded-r-[2px]">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#007A80] mb-1">
                  Key Takeaway
                </p>
                <p className="text-sm font-semibold text-[#062B49]">
                  {selectedArticle.keyTakeaway}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F8F9FA] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#7A828A]">
                Published by Talent Partners Modular Research Desk
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedArticle(null);
                  onOpenClientBrief();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold uppercase tracking-[0.1em] rounded-[2px] cursor-pointer"
              >
                <span>Discuss This Mandate Area</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
