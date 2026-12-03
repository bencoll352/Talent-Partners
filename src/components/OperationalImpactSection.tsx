import {
  BarChart3,
  Clock,
  PoundSterling,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import { OPERATIONAL_IMPACT_ITEMS } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const IMPACT_ICONS = [
  Clock,
  UserCheck,
  PoundSterling,
  Users,
  TrendingUp,
  BarChart3,
];

export function OperationalImpactSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="impact"
      ref={ref}
      className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80]">
            OPERATIONAL IMPACT
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#062B49]">
            How We Transform Your Business
          </h2>
          <p className="text-sm sm:text-base text-[#475569]">
            Measurable search outcomes that protect project margins, factory
            throughput, and leadership stability.
          </p>
        </div>

        {/* 6-Card 3x2 Impact Grid (Screenshot 4 Pattern in Brand Teal/Navy) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {OPERATIONAL_IMPACT_ITEMS.map((item, idx) => {
            const Icon = IMPACT_ICONS[idx] ?? Clock;
            return (
              <article
                key={item.title}
                className="bg-white border border-[#E2E8F0] hover:border-[#009DA5] transition-colors rounded-xl p-6 flex items-start gap-4"
              >
                <div
                  className="w-10 h-10 rounded-full bg-[#009DA5]/10 border border-[#009DA5]/25 text-[#007A80] flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-[#062B49]">
                    {item.title}
                  </h3>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#007A80] tabular-nums">
                    {item.metric}
                  </p>
                  <p className="text-sm text-[#475569] leading-relaxed pt-0.5">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
