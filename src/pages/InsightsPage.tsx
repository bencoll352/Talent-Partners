import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  Send,
} from 'lucide-react';
import {
  FEATURED_REPORTS,
  INDUSTRY_ARTICLES,
  INSIGHT_CATEGORIES,
  getCategoryPillClasses,
  type InsightCategory,
} from '../data/insightsData';

interface InsightsPageProps {
  onNavigatePath: (path: string) => void;
}

export function InsightsPage({ onNavigatePath }: InsightsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | InsightCategory
  >('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterConfirmed, setNewsletterConfirmed] = useState(false);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return INDUSTRY_ARTICLES;
    return INDUSTRY_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const featuredArticle = filteredArticles[0] ?? null;
  const gridArticles = filteredArticles.slice(1);

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setNewsletterError('Please enter a valid work email address.');
      return;
    }
    setNewsletterError(null);
    setNewsletterConfirmed(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {/* 1. Editorial Hero Banner with Full-Bleed Infrastructure Image */}
      <section className="relative min-h-[380px] sm:min-h-[420px] flex items-center overflow-hidden bg-[#062B49] border-b border-white/10">
        <img
          src="/images/insights-infrastructure.jpg"
          alt="UK heavy civil infrastructure and modular viaduct construction cranes"
          width={1024}
          height={600}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#041D32] via-[#062B49]/90 to-[#062B49]/55"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 w-full">
          <div className="inline-flex items-center gap-2 bg-[#009DA5]/20 border border-[#009DA5]/40 rounded-full px-4 py-1.5 mb-6">
            <BookOpen
              className="w-4 h-4 text-[#38C6CE]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38C6CE]">
              INFORMATION &amp; RESOURCE HUB
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.06] mb-5">
            INDUSTRY{' '}
            <span className="text-[#38C6CE] italic">INTELLIGENCE.</span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-[#CBD5E1] max-w-2xl leading-relaxed font-normal">
            Specialised market analysis, Building Safety Act commentary, and
            talent intelligence engineered for UK Construction and Modular
            &amp; Offsite leaders.
          </p>
        </div>
      </section>

      {/* 2. Main Intelligence Hub (Dark Slate/Navy Architecture) */}
      <section className="bg-[#041D32] text-white py-16 sm:py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 2A. Featured Reports Block */}
          <div className="mb-16 sm:mb-20">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38C6CE]">
                INTELLIGENCE BRIEFINGS
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white uppercase tracking-tight mt-2">
                FEATURED REPORTS
              </h2>
              <p className="text-sm sm:text-base text-[#94A3B8] mt-3 leading-relaxed">
                Deep-dive compensation benchmarks, Gateway 2 compliance notes,
                and Permanent vs. Temporary hiring frameworks across UK
                construction and offsite manufacturing.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {FEATURED_REPORTS.map((report) => (
                <article
                  key={report.slug}
                  className="bg-[#062B49] border border-white/10 hover:border-[#009DA5]/60 transition-colors rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div>
                    <span
                      className={`inline-block px-3 py-1 border rounded-full text-[11px] font-semibold uppercase tracking-wider mb-5 ${getCategoryPillClasses(
                        report.category
                      )}`}
                    >
                      {report.category}
                    </span>

                    <h3 className="font-heading text-lg sm:text-xl font-bold text-white leading-snug mb-3.5">
                      {report.title}
                    </h3>

                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {report.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-xs text-[#94A3B8]">
                      {report.readTime}
                    </span>
                    <a
                      href={`/insights/${report.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePath(`/insights/${report.slug}`);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#38C6CE] hover:text-white transition-colors"
                    >
                      <span>READ REPORT</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 2B. Market Insights / Industry Articles */}
          <div className="border-t border-white/10 pt-16 sm:pt-20">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38C6CE]">
                MARKET INSIGHTS
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white uppercase tracking-tight mt-2">
                INDUSTRY ARTICLES
              </h2>
              <p className="text-sm sm:text-base text-[#94A3B8] mt-3 leading-relaxed">
                Read our latest commentary on UK infrastructure pipelines,
                DfMA factory scale-ups, BSA compliance, and executive search
                strategy.
              </p>
            </div>

            {/* Category Filter Pills Bar */}
            <div
              role="tablist"
              aria-label="Filter industry articles by category"
              className="flex items-center gap-2.5 overflow-x-auto pb-6 mb-10 border-b border-white/10"
            >
              {INSIGHT_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`shrink-0 min-h-[40px] px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#009DA5] text-white shadow-md'
                        : 'bg-white/5 text-[#CBD5E1] hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Featured Article Split Card */}
            {featuredArticle && (
              <div className="mb-12 sm:mb-14">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8] mb-5">
                  FEATURED ARTICLE
                </p>

                <article className="group bg-[#062B49] border border-white/10 hover:border-[#009DA5]/60 transition-colors rounded-2xl overflow-hidden grid lg:grid-cols-2">
                  <a
                    href={`/insights/${featuredArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(`/insights/${featuredArticle.slug}`);
                    }}
                    className="relative min-h-[240px] sm:min-h-[340px] overflow-hidden bg-[#041D32] block"
                  >
                    <img
                      src={featuredArticle.imageSrc}
                      alt={featuredArticle.imageAlt}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="hidden lg:block absolute inset-0 bg-gradient-to-l from-[#062B49]/60 via-transparent to-transparent"
                    />
                  </a>

                  <div className="p-6 sm:p-10 flex flex-col justify-center">
                    <div className="mb-4">
                      <span
                        className={`inline-block px-3 py-1 border rounded-full text-[11px] font-semibold uppercase tracking-wider ${getCategoryPillClasses(
                          featuredArticle.category
                        )}`}
                      >
                        {featuredArticle.category}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-tight mb-4">
                      <a
                        href={`/insights/${featuredArticle.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigatePath(`/insights/${featuredArticle.slug}`);
                        }}
                        className="hover:text-[#38C6CE] transition-colors"
                      >
                        {featuredArticle.title}
                      </a>
                    </h3>

                    <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed mb-6">
                      {featuredArticle.excerpt}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#94A3B8] mb-6">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{featuredArticle.date}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{featuredArticle.readTime}</span>
                      </span>
                    </div>

                    <div>
                      <a
                        href={`/insights/${featuredArticle.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigatePath(`/insights/${featuredArticle.slug}`);
                        }}
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#38C6CE] hover:text-white transition-colors"
                      >
                        <span>READ FULL ARTICLE</span>
                        <ArrowRight
                          className="w-4 h-4"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            )}

            {/* 3-Column Industry Articles Grid */}
            {gridArticles.length > 0 && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {gridArticles.map((article) => (
                  <article
                    key={article.slug}
                    className="group bg-[#062B49]/75 border border-white/10 hover:border-[#009DA5]/60 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <a
                      href={`/insights/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePath(`/insights/${article.slug}`);
                      }}
                      className="relative h-48 w-full overflow-hidden bg-[#041D32] block"
                    >
                      <img
                        src={article.imageSrc}
                        alt={article.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#041D32]/75 via-transparent to-transparent"
                      />
                      <span className="absolute top-3.5 left-3.5 bg-[#041D32]/95 rounded-full inline-flex shadow-sm">
                        <span
                          className={`px-3 py-1 border rounded-full text-[10px] font-semibold uppercase tracking-wider ${getCategoryPillClasses(
                            article.category
                          )}`}
                        >
                          {article.category}
                        </span>
                      </span>
                    </a>

                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-heading text-base sm:text-lg font-bold text-white leading-normal mb-3">
                        <a
                          href={`/insights/${article.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigatePath(`/insights/${article.slug}`);
                          }}
                          className="hover:text-[#38C6CE] transition-colors block"
                        >
                          {article.title}
                        </a>
                      </h3>

                      <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed mb-5 flex-1">
                        {article.excerpt}
                      </p>

                      <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs text-[#94A3B8]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{article.readTime}</span>
                        </span>
                        <a
                          href={`/insights/${article.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigatePath(`/insights/${article.slug}`);
                          }}
                          className="inline-flex items-center gap-1 font-semibold text-[#38C6CE] hover:text-white transition-colors"
                        >
                          <span>Read article</span>
                          <ArrowRight
                            className="w-3.5 h-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Newsletter / Intelligence Briefing Signup Band */}
      <section className="bg-[#062B49] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-[#009DA5]/20 border border-[#009DA5]/40 rounded-full px-4 py-1.5 mb-5">
            <Mail
              className="w-3.5 h-3.5 text-[#38C6CE]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38C6CE]">
              NEWSLETTER
            </span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight mb-4">
            STAY AHEAD OF THE MARKET.
          </h2>

          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-xl mx-auto mb-8 leading-relaxed">
            Get our UK Construction and Modular &amp; Offsite talent intelligence,
            salary benchmarks, and Gateway 2 hiring updates directly to your
            inbox.
          </p>

          {newsletterConfirmed ? (
            <div className="max-w-xl mx-auto p-4 bg-[#041D32] border border-[#009DA5]/50 rounded-xl inline-flex items-center gap-3 text-left">
              <CheckCircle2
                className="w-5 h-5 text-[#38C6CE] shrink-0"
                aria-hidden="true"
              />
              <p className="text-sm text-[#E2E8F0]">
                Subscribed. Monthly UK Construction &amp; Modular briefings are
                managed directly from{' '}
                <span className="font-semibold text-white">
                  sim@talentpartnersuk.com
                </span>
                .
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="max-w-xl mx-auto space-y-2.5"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="your@company.co.uk"
                  aria-label="Work email address for market intelligence briefings"
                  className="flex-1 min-h-[48px] px-4 py-3 text-base sm:text-sm bg-white/10 border border-white/20 focus:border-[#009DA5] focus:outline-none text-white placeholder:text-[#94A3B8] rounded-xl"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer shrink-0"
                >
                  <span>SUBSCRIBE</span>
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              {newsletterError && (
                <p className="text-xs text-amber-300 text-left">
                  {newsletterError}
                </p>
              )}
            </form>
          )}

          <p className="text-xs text-[#94A3B8] mt-4">
            No spam. Unsubscribe at any time · sim@talentpartnersuk.com
          </p>
        </div>
      </section>
    </>
  );
}
