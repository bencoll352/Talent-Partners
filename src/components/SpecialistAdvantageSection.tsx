import type { LucideIcon } from 'lucide-react';
import type { ExpertisePoint } from '../data/siteData';
import { BrandIconBadge } from './BrandIconBadge';

interface SpecialistAdvantageSectionProps {
  heading: string;
  subtitle: string;
  points: ExpertisePoint[];
  icons: LucideIcon[];
}

export function SpecialistAdvantageSection({
  heading,
  subtitle,
  points,
  icons,
}: SpecialistAdvantageSectionProps) {
  return (
    <section
      aria-labelledby="specialist-advantage-heading"
      className="py-16 sm:py-20 bg-[#F8F9FA] border-b border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#062B49] text-white rounded-xl overflow-hidden shadow-md">
          <div className="p-6 sm:p-8 lg:p-10 border-b border-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38C6CE] mb-2">
              THE SPECIALIST ADVANTAGE
            </p>
            <h2
              id="specialist-advantage-heading"
              className="text-2xl sm:text-3xl font-bold text-white"
            >
              {heading}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#CBD5E1] max-w-3xl leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {points.map((point, idx) => {
              const Icon = icons[idx] ?? icons[0];
              return (
                <div key={point.title} className="p-6 sm:p-8 space-y-3.5">
                  <BrandIconBadge icon={Icon} variant="dark" size="md" />
                  <h3 className="font-heading text-base font-bold text-white">
                    {point.title}
                  </h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {point.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
