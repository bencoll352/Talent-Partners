import {
  ArrowRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import {
  HERO_BENCHMARKS,
  HERO_BULLETS,
  type PageRoute,
} from '../data/siteData';
import { BrandIconBadge } from './BrandIconBadge';

interface HeroSectionProps {
  onNavigate: (route: PageRoute) => void;
  onOpenClientBrief: () => void;
  onOpenCandidateDrawer: () => void;
}

const BENCHMARK_ICONS = [ShieldCheck];

export function HeroSection({
  onNavigate,
  onOpenClientBrief,
  onOpenCandidateDrawer,
}: HeroSectionProps) {
  return (
    <section id="top" className="bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Modular & Construction Headhunting Authority */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80]">
              MODULAR &amp; CONSTRUCTION HEADHUNTING · PERMANENT &amp; TEMPORARY
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#062B49] leading-[1.1]">
              Precision Headhunting for Modular &amp; Construction Leaders.
            </h1>

            <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
              <span className="font-semibold text-[#062B49]">
                Get Ready: Get Set.
              </span>{' '}
              We headhunt and recruit{' '}
              <span className="font-semibold text-[#062B49]">
                Permanent and Temporary staff
              </span>{' '}
              across Modular &amp; Offsite Construction and the wider
              Construction sector—from boardroom directors and commercial teams
              to live site and factory delivery.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenClientBrief}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 text-sm font-semibold text-white bg-[#009DA5] hover:bg-[#007A80] rounded-lg transition-colors cursor-pointer"
              >
                <span>Submit a Brief</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenCandidateDrawer}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 text-sm font-semibold text-[#062B49] bg-white border border-[#CBD5E1] hover:border-[#062B49] rounded-lg transition-colors cursor-pointer"
              >
                Join Talent Network
              </button>
            </div>

            {/* Sector Coverage & Exclusivity Guarantee Bullets */}
            <ul className="pt-5 border-t border-[#E2E8F0] space-y-2.5">
              {HERO_BULLETS.map((bullet) => (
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

          {/* Right Column: Recruitment Mandate Command Card with Hero Recruitment Visual */}
          <div className="lg:col-span-6">
            <div className="bg-[#062B49] text-white rounded-xl overflow-hidden border border-[#062B49] shadow-lg">
              {/* Prominent Recruitment Hero Image */}
              <div className="relative h-56 sm:h-72 w-full overflow-hidden">
                <img
                  src="/images/hero-recruitment.webp"
                  alt="Construction and modular site leaders shaking hands in high-visibility gear"
                  width={1024}
                  height={723}
                  fetchPriority="high"
                  className="w-full h-full object-cover object-[50%_18%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-[#041D32]/20 to-[#041D32]"
                />
              </div>

              {/* Live Search & Recruitment Intelligence Header */}
              <div className="px-6 py-3.5 bg-[#041D32] border-b border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Layers
                    className="w-4 h-4 text-[#009DA5] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#E2E8F0]">
                    MANDATE TRACKER // PERMANENT &amp; TEMPORARY SEARCH
                  </span>
                </div>
              </div>

              {/* Sub-Sector Exclusivity Benchmark Card */}
              <div className="p-5 sm:p-6">
                {HERO_BENCHMARKS.map((item, idx) => {
                  const Icon = BENCHMARK_ICONS[idx] ?? ShieldCheck;
                  return (
                    <div
                      key={item.title}
                      className="p-4 bg-[#041D32]/75 border border-white/12 rounded-lg flex items-start gap-4"
                    >
                      <BrandIconBadge icon={Icon} variant="dark" size="md" />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                          <span className="font-heading text-2xl sm:text-[1.65rem] font-bold text-white tabular-nums">
                            {item.value}
                          </span>
                          <span className="text-sm font-semibold text-[#38C6CE]">
                            {item.title}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Command Card Footer */}
              <div className="px-6 py-4 bg-[#041D32] border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="text-xs font-semibold text-[#38C6CE] hover:text-white transition-colors"
                >
                  Speak with a search partner →
                </a>
                <span className="text-xs font-mono text-[#94A3B8]">
                  GET READY : GET SET
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
