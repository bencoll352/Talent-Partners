import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
} from 'lucide-react';
import type { ClientBriefPrefill } from '../components/ClientBriefModal';
import {
  INDUSTRY_ARTICLES,
  findInsightBySlug,
  getCategoryPillClasses,
} from '../data/insightsData';
import type { PageRoute } from '../data/siteData';

interface InsightDetailPageProps {
  slug: string;
  onNavigate: (route: PageRoute) => void;
  onNavigatePath: (path: string) => void;
  onOpenClientBrief: (prefill?: ClientBriefPrefill | null) => void;
}

export function InsightDetailPage({
  slug,
  onNavigate,
  onNavigatePath,
  onOpenClientBrief,
}: InsightDetailPageProps) {
  const resolved = findInsightBySlug(slug);

  if (!resolved) {
    return (
      <section className="py-20 bg-[#041D32] text-white min-h-[60vh] flex items-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38C6CE]">
            INSIGHTS ARCHIVE
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">
            Article or report not found
          </h1>
          <p className="text-sm sm:text-base text-[#CBD5E1]">
            Return to the Talent Partners Industry Intelligence hub to browse
            all UK Construction and Modular briefings.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/insights')}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Insights</span>
          </button>
        </div>
      </section>
    );
  }

  const { type, item } = resolved;
  const relatedArticles = INDUSTRY_ARTICLES.filter(
    (a) => a.slug !== item.slug
  ).slice(0, 3);

  return (
    <article className="bg-[#041D32] text-white border-b border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-16 sm:pb-20">
        {/* Back Link */}
        <a
          href="/insights"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/insights');
          }}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#38C6CE] hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Insights</span>
        </a>

        {/* Category Pill & Type Badge */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span
            className={`inline-block px-3.5 py-1 border rounded-full text-xs font-semibold uppercase tracking-wider ${getCategoryPillClasses(
              item.category
            )}`}
          >
            {item.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
            <FileText className="w-3.5 h-3.5 text-[#009DA5]" aria-hidden="true" />
            <span>
              {type === 'report' ? 'Intelligence Briefing' : 'Industry Article'}
            </span>
          </span>
        </div>

        {/* Title */}
        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.1] tracking-tight mb-6">
          {item.title}
        </h1>

        {/* Meta Row */}
        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#94A3B8] pb-8 mb-8 border-b border-white/10">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#009DA5]" aria-hidden="true" />
            <span>{item.date}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#009DA5]" aria-hidden="true" />
            <span>{item.readTime}</span>
          </span>
          <span>Published by Talent Partners · Get Ready: Get Set</span>
        </div>

        {/* Visual Header */}
        {type === 'article' ? (
          <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#062B49] mb-12">
            <img
              src={item.imageSrc}
              alt={item.imageAlt}
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
            />
          </div>
        ) : (
          <div className="bg-[#062B49] border border-white/10 border-l-4 border-l-[#009DA5] rounded-2xl p-6 sm:p-8 mb-12">
            <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
              {item.excerpt}
            </p>
          </div>
        )}

        {/* Narrow Reading Column */}
        <div className="max-w-3xl mx-auto space-y-10">
          {/* Key Takeaways Callout */}
          <div className="bg-[#062B49] border border-white/10 border-l-4 border-l-[#009DA5] rounded-xl p-6 space-y-3">
            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#38C6CE]">
              KEY TAKEAWAYS FOR HIRING LEADERS
            </h2>
            <ul className="space-y-2.5">
              {item.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-[#E2E8F0] leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#009DA5] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Body Sections */}
          <div className="space-y-8">
            {item.sections.map((section) => (
              <section key={section.heading} className="space-y-3.5">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#38C6CE]">
                  {section.heading}
                </h2>
                <div className="space-y-4">
                  {section.body.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-base text-[#CBD5E1] leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Bottom Conversion Band */}
          <div className="bg-[#062B49] border border-white/10 border-t-4 border-t-[#009DA5] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38C6CE]">
                DIRECT SEARCH DESK
              </p>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">
                Discuss Your Hiring Strategy
              </h2>
              <p className="text-sm text-[#CBD5E1]">
                Permanent executive search or 3–7 day temporary site cover under
                written sub-sector exclusivity.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenClientBrief({
                  sector: item.sectorFocus,
                  enquiryType: 'Insights Briefing Follow-Up',
                  summaryNote: `Following insight: ${item.title}`,
                })
              }
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer shrink-0"
            >
              <span>Submit a Brief</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Further Reading */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="font-heading text-xl font-bold text-white">
              Further Industry Intelligence
            </h2>
            <a
              href="/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/insights');
              }}
              className="text-xs font-semibold text-[#38C6CE] hover:text-white transition-colors"
            >
              View all insights →
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {relatedArticles.map((rel) => (
              <a
                key={rel.slug}
                href={`/insights/${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(`/insights/${rel.slug}`);
                }}
                className="bg-[#062B49] border border-white/10 hover:border-[#009DA5]/60 rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2.5">
                  <span
                    className={`inline-block px-2.5 py-0.5 border rounded-full text-[10px] font-semibold uppercase tracking-wider ${getCategoryPillClasses(
                      rel.category
                    )}`}
                  >
                    {rel.category}
                  </span>
                  <h3 className="font-heading text-sm font-bold text-white leading-snug line-clamp-2">
                    {rel.title}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#38C6CE]">
                  Read article →
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
