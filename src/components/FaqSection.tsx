import { FAQ_ITEMS } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function FaqSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="faq"
      ref={ref}
      className="py-16 sm:py-20 bg-[#F8F9FA] border-b border-[#E2E8F0]"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-base ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80]">
              FAQ
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062B49]">
              Straight answers on how we work
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Exclusivity, sector reach, and permanent or interim search models.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {FAQ_ITEMS.map((item) => (
              <div key={item.question} className="py-6 space-y-2">
                <h3 className="font-heading text-base font-bold text-[#062B49]">
                  {item.question}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
